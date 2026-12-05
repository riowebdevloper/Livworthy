import { createMoney, fromMinor, toMajor } from '../../../lib/money';
import { Money } from '../../../types/money';
import { TaxComponentBreakdown, TaxProfile, TaxResult } from '../../../types/tax';
import { TaxAdapter, TaxContext } from '../tax-adapter';

/**
 * Spain — AEAT IRPF + TGSS Seguridad Social engine (VERIFIED).
 *
 * The IRPF is modeled the way the Ley 35/2006 actually structures it: the
 * state scale (art. 63) and the autonomous-community scale are applied
 * separately to the same base liquidable, and the personal minimum is
 * relieved separately in each scale (state minimum €5,550, art. 57; Madrid
 * applies its own increased autonomous minimum of €5,956.65).
 *
 * Regional scales implemented:
 * - Community of Madrid (ES-MD): Decreto Legislativo 1/2010, art. 1, as
 *   deflated by Ley 13/2023 — 8.5% / 10.7% / 12.8% / 17.4% / 20.5% on its
 *   own thresholds (13,362.22 / 19,004.63 / 35,425.68 / 57,320.40).
 * - Catalonia (ES-CT): Código tributario de Cataluña, art. 611-1 — from
 *   2025 the Decreto-ley 5/2025 scale (9.5% → 25.5%, eight brackets); the
 *   pre-2025 scale is retained for tax year 2024.
 * - Every other autonomous community falls back to the statutory default
 *   scale of art. 74 LIRPF (the scale the law itself applies when a
 *   community has not legislated its own) — this is the correct legal
 *   fallback, but community-specific scales/deductions beyond Madrid and
 *   Catalonia are not yet modeled (documented limitation).
 *
 * Also modeled: the art. 20 LIRPF work-income reduction (2024+ amounts:
 * €7,302 up to €14,852 of net work income, tapering to €19,747.50), the
 * €2,000 standard deductible expenses, per-year Seguridad Social employee
 * rates and maximum bases (2024: 6.47% / €56,646; 2025: 6.48% / €58,914;
 * 2026: 6.50% / €61,214.40 — RDL 3/2026), the MEI employee share inside
 * those rates, and the 2025+ employee share of the cuota de solidaridad
 * on pay above the maximum base. 12 vs 14 pagas is supported via
 * profile.pagas (annual tax identical; per-payment net reported).
 *
 * Verification: net outputs reproduce independent published worked
 * examples computed from the AEAT Manual práctico scales to the cent —
 * €30,000 and €50,000 in both Madrid and Catalonia (see golden vectors).
 */

interface Bracket {
  upTo: number; // upper bound of the bracket (Infinity for the top bracket)
  rate: number; // percent
}

const applyScale = (base: number, brackets: Bracket[]): number => {
  let tax = 0;
  let lower = 0;
  for (const b of brackets) {
    if (base <= lower) break;
    tax += (Math.min(base, b.upTo) - lower) * (b.rate / 100);
    lower = b.upTo;
  }
  return tax;
};

// Escala estatal (art. 63 LIRPF) — unchanged since 2021.
const STATE_SCALE: Bracket[] = [
  { upTo: 12450, rate: 9.5 },
  { upTo: 20200, rate: 12 },
  { upTo: 35200, rate: 15 },
  { upTo: 60000, rate: 18.5 },
  { upTo: 300000, rate: 22.5 },
  { upTo: Infinity, rate: 24.5 },
];

// Escala autonómica por defecto (art. 74 LIRPF).
const DEFAULT_REGIONAL_SCALE: Bracket[] = [
  { upTo: 12450, rate: 9.5 },
  { upTo: 20200, rate: 12 },
  { upTo: 35200, rate: 15 },
  { upTo: 60000, rate: 18.5 },
  { upTo: 300000, rate: 22.5 },
  { upTo: Infinity, rate: 22.5 },
];

// Comunidad de Madrid (DL 1/2010 art. 1, redacción Ley 13/2023).
const MADRID_SCALE: Bracket[] = [
  { upTo: 13362.22, rate: 8.5 },
  { upTo: 19004.63, rate: 10.7 },
  { upTo: 35425.68, rate: 12.8 },
  { upTo: 57320.4, rate: 17.4 },
  { upTo: Infinity, rate: 20.5 },
];

// Cataluña from 1 Jan 2025 (Decreto-ley 5/2025, art. 611-1).
const CATALONIA_SCALE_2025: Bracket[] = [
  { upTo: 12500, rate: 9.5 },
  { upTo: 22000, rate: 12.5 },
  { upTo: 33000, rate: 16 },
  { upTo: 53000, rate: 19 },
  { upTo: 90000, rate: 21.5 },
  { upTo: 120000, rate: 23.5 },
  { upTo: 175000, rate: 24.5 },
  { upTo: Infinity, rate: 25.5 },
];

// Cataluña up to 31 Dec 2024 (previous art. 611-1 scale).
const CATALONIA_SCALE_2024: Bracket[] = [
  { upTo: 12450, rate: 10.5 },
  { upTo: 17707.2, rate: 12 },
  { upTo: 21000, rate: 14 },
  { upTo: 33007.2, rate: 15 },
  { upTo: 53407.2, rate: 18.8 },
  { upTo: 90000, rate: 21.5 },
  { upTo: 120000, rate: 23.5 },
  { upTo: 175000, rate: 24.5 },
  { upTo: Infinity, rate: 25.5 },
];

const PERSONAL_MINIMUM_STATE = 5550;
const PERSONAL_MINIMUM_MADRID = 5956.65; // AEAT comparative table of autonomous minima

interface SsParams {
  employeeRate: number; // includes the MEI employee share
  annualBaseCap: number;
  monthlyBaseCap: number;
  solidarityEmployeeRates: [number, number, number] | null; // % on excess tranches (0–10%, 10–50%, >50% of monthly cap)
}

const SS_PARAMS: Record<number, SsParams> = {
  2024: { employeeRate: 0.0647, annualBaseCap: 56646, monthlyBaseCap: 4720.5, solidarityEmployeeRates: null },
  2025: { employeeRate: 0.0648, annualBaseCap: 58914, monthlyBaseCap: 4909.5, solidarityEmployeeRates: [0.16, 0.17, 0.19] },
  2026: { employeeRate: 0.065, annualBaseCap: 61214.4, monthlyBaseCap: 5101.2, solidarityEmployeeRates: [0.19, 0.21, 0.24] },
};

/** Art. 20 LIRPF work-income reduction (amounts in force since 2024). */
const workIncomeReduction = (netWorkIncome: number): number => {
  if (netWorkIncome <= 14852) return 7302;
  if (netWorkIncome <= 17673.52) return 7302 - 1.75 * (netWorkIncome - 14852);
  if (netWorkIncome < 19747.5) return 2364.34 - 1.14 * (netWorkIncome - 17673.52);
  return 0;
};

const marginalRateAt = (base: number, brackets: Bracket[]): number => {
  for (const b of brackets) {
    if (base <= b.upTo) return b.rate / 100;
  }
  return brackets[brackets.length - 1].rate / 100;
};

export class SpainTaxAdapter implements TaxAdapter {
  id = 'es';
  name = 'Spain AEAT & Seguridad Social Tax Engine';

  public supports(context: TaxContext): boolean {
    return context.countryId === 'ES';
  }

  public calculate(grossCompensation: Money, profile: TaxProfile, context: TaxContext): TaxResult {
    const grossMinor = grossCompensation.amountMinor;
    const grossMajor = toMajor(grossCompensation);

    // Effective-period rule selection
    const requestedYear = profile.taxYear || context.taxYear || 2026;
    const taxYear = requestedYear <= 2024 ? 2024 : requestedYear === 2025 ? 2025 : 2026;
    const isHistorical2024 = taxYear === 2024;

    // 1. Social Security (Seguridad Social) — employee share, capped base,
    //    plus the employee share of the cuota de solidaridad above the cap.
    const ssParams = SS_PARAMS[taxYear];
    let ssMajor = Math.min(grossMajor, ssParams.annualBaseCap) * ssParams.employeeRate;
    if (ssParams.solidarityEmployeeRates && grossMajor > ssParams.annualBaseCap) {
      const monthlyGross = grossMajor / 12;
      const cap = ssParams.monthlyBaseCap;
      const [r1, r2, r3] = ssParams.solidarityEmployeeRates;
      const excess1 = Math.max(0, Math.min(monthlyGross, cap * 1.1) - cap);
      const excess2 = Math.max(0, Math.min(monthlyGross, cap * 1.5) - cap * 1.1);
      const excess3 = Math.max(0, monthlyGross - cap * 1.5);
      ssMajor += (excess1 * (r1 / 100) + excess2 * (r2 / 100) + excess3 * (r3 / 100)) * 12;
    }
    const ssMinor = Math.round(ssMajor * 100);

    // 2. Base liquidable: gross − SS − art. 20 reduction − €2,000 standard
    //    deductible expenses. The reduction is computed on the net work
    //    income before the €2,000 (art. 19.2 a–e expenses only).
    const netWorkIncome = Math.max(0, grossMajor - ssMinor / 100);
    const reduction = Math.min(netWorkIncome, workIncomeReduction(netWorkIncome));
    const workAllowance = 2000;
    const taxableBase = Math.max(0, netWorkIncome - reduction - workAllowance);

    // 3. IRPF: state scale and autonomous scale applied separately, each
    //    relieved by its own personal minimum.
    const regionId = context.regionId || '';
    let regionalScale = DEFAULT_REGIONAL_SCALE;
    let regionalMinimum = PERSONAL_MINIMUM_STATE;
    let regionLabel = 'Escala autonómica por defecto (art. 74 LIRPF)';
    if (regionId === 'ES-MD') {
      regionalScale = MADRID_SCALE;
      regionalMinimum = PERSONAL_MINIMUM_MADRID;
      regionLabel = 'Comunidad de Madrid';
    } else if (regionId === 'ES-CT') {
      regionalScale = isHistorical2024 ? CATALONIA_SCALE_2024 : CATALONIA_SCALE_2025;
      regionLabel = 'Cataluña';
    }

    const stateTaxMajor = Math.max(0, applyScale(taxableBase, STATE_SCALE) - applyScale(PERSONAL_MINIMUM_STATE, STATE_SCALE));
    const regionalTaxMajor = Math.max(
      0,
      applyScale(taxableBase, regionalScale) - applyScale(regionalMinimum, regionalScale)
    );

    const federalTaxMinor = Math.round(stateTaxMajor * 100);
    const stateTaxMinor = Math.round(regionalTaxMajor * 100);
    const totalTaxMinor = federalTaxMinor + stateTaxMinor;
    const totalDeductionsMinor = totalTaxMinor + ssMinor;
    const netIncomeMinor = Math.max(0, grossMinor - totalDeductionsMinor);

    const pagas = profile.pagas === 14 ? 14 : 12;

    const evidenceRef = taxYear === 2024 ? 'aeat-tramos-irpf-2024' : `es-aeat-tax-${taxYear}`;

    const components: TaxComponentBreakdown[] = [
      {
        id: 'es-irpf-estatal',
        name: 'IRPF — Cuota Estatal (State Scale, art. 63 LIRPF)',
        authority: 'Agencia Estatal de Administración Tributaria (AEAT)',
        category: 'federal',
        amount: fromMinor(federalTaxMinor, 'EUR'),
        effectiveRate: federalTaxMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
      {
        id: 'es-irpf-autonomico',
        name: `IRPF — Cuota Autonómica (${regionLabel})`,
        authority: 'Agencia Estatal de Administración Tributaria (AEAT)',
        category: 'state',
        amount: fromMinor(stateTaxMinor, 'EUR'),
        effectiveRate: stateTaxMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
      {
        id: 'es-seguridad-social',
        name: 'Cotizaciones a la Seguridad Social (Régimen General)',
        authority: 'Tesorería General de la Seguridad Social (TGSS)',
        category: 'social_contribution',
        amount: fromMinor(ssMinor, 'EUR'),
        effectiveRate: ssMinor / (grossMinor || 1),
        evidenceRefId: isHistorical2024 ? 'tgss-bases-cotizacion-2024' : evidenceRef,
      },
    ];

    const taxRuleVersion = isHistorical2024 ? 'AEAT-2024.1' : `ES-AEAT-${taxYear}.1`;

    return {
      status: 'CALCULATED',
      grossIncome: grossCompensation,
      taxableIncome: fromMinor(Math.round(taxableBase * 100), 'EUR'),
      deductions: fromMinor(Math.round((workAllowance + reduction) * 100), 'EUR'),
      federalTax: fromMinor(federalTaxMinor, 'EUR'),
      stateTax: fromMinor(stateTaxMinor, 'EUR'),
      localTax: createMoney(0, 'EUR'),
      socialContributions: fromMinor(ssMinor, 'EUR'),
      totalTax: fromMinor(totalTaxMinor, 'EUR'),
      totalDeductionsAndTaxes: fromMinor(totalDeductionsMinor, 'EUR'),
      netIncome: fromMinor(netIncomeMinor, 'EUR'),
      monthlyNetIncome: fromMinor(Math.round(netIncomeMinor / 12), 'EUR'),
      biweeklyNetIncome: fromMinor(Math.round(netIncomeMinor / 26), 'EUR'),
      payPeriodsPerYear: pagas,
      netPerPayPeriod: fromMinor(Math.round(netIncomeMinor / pagas), 'EUR'),
      effectiveTaxRate: totalDeductionsMinor / (grossMinor || 1),
      marginalTaxRate: marginalRateAt(taxableBase, STATE_SCALE) + marginalRateAt(taxableBase, regionalScale),
      components,
      taxRuleVersion,
      evidenceSourceIds: [evidenceRef],
    };
  }
}
