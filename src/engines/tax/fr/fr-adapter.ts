import { createMoney, fromMinor, toMajor } from '../../../lib/money';
import { Money } from '../../../types/money';
import { TaxComponentBreakdown, TaxProfile, TaxResult } from '../../../types/tax';
import { TaxAdapter, TaxContext } from '../tax-adapter';

/**
 * France — DGFiP impôt sur le revenu + URSSAF cotisations engine (VERIFIED).
 *
 * Income tax follows the statutory DGFiP computation end to end:
 * - Employee cotisations at the statutory non-cadre rates: CSG/CRDS 9.7%
 *   on 98.25% of gross (capped at 4× PASS), assurance vieillesse 6.90%
 *   capped at the PASS + 0.40% uncapped, Agirc-Arrco retraite
 *   complémentaire (T1 4.01% / T2 9.72%, CEG included) and CET
 *   (0.14% / 0.21%).
 * - Revenu net imposable = gross − deductible cotisations (the
 *   non-deductible CSG/CRDS share, 2.9 points of the 98.25% base, is added
 *   back) − the 10% abattement for frais professionnels (per-year floor
 *   and ceiling).
 * - Quotient familial: the barème is applied per part and multiplied by
 *   the number of parts — 1 part single, 2 parts married joint filing,
 *   +0.5 per child for the first two children and +1 from the third;
 *   head-of-household is treated as a parent isolé (case T: the first
 *   child counts a full part). The plafonnement du quotient familial caps
 *   the advantage at the per-year amount per additional half-part
 *   (€1,807 for 2025 income), with the higher parent-isolé cap for the
 *   first child's full part (€4,262 for 2025 income).
 * - Décote (single / joint-filing amounts and thresholds) is applied
 *   after the cap, then the €61 collection threshold.
 * - The resulting impôt is what the prélèvement à la source withholds
 *   across the year for a single-salary household.
 *
 * Parameter sets are keyed by the site's tax year, which follows the
 * finance-law year: 2024 = Loi de finances 2024 (barème for 2023 income),
 * 2025 = LF 2025 (2024 income), 2026 = LF 2026 (2025 income, barème
 * revalued +0.9%, PASS €48,060 per the arrêté of 22 December 2025).
 *
 * Documented limitations: cadre-specific employee items are not separated
 * (APEC 0.024% is not modeled; at €65,000 it is worth ≈ €16/year, and the
 * modeled cotisations are the statutory non-cadre schedule), the
 * contribution exceptionnelle sur les hauts revenus (CEHR) above
 * €250,000 of revenu fiscal de référence is not modeled, and individual
 * frais réels, tax credits and reductions are out of scope.
 *
 * Verification: the barème + quotient familial + plafonnement + décote
 * pipeline reproduces the official service-public.gouv.fr worked examples
 * to the cent (single, €30,000 imposable → €2,103.99; couple + 1 enfant,
 * €60,000 → €3,410.00; couple + 1 enfant, €90,000 → €11,400.98 after the
 * cap). Full-pipeline outputs are locked in the golden-vector suite.
 */

interface FrYearParams {
  pass: number;
  brackets: Array<{ upTo: number; rate: number }>; // rate in percent, per part
  qfCapPerHalfPart: number;
  parentIsoleCap: number; // cap for the first child's full part (case T)
  decoteSingle: number;
  decoteCouple: number;
  abattementMin: number;
  abattementMax: number;
}

const FR_PARAMS: Record<number, FrYearParams> = {
  2024: {
    pass: 46368,
    brackets: [
      { upTo: 11294, rate: 0 },
      { upTo: 28797, rate: 11 },
      { upTo: 82341, rate: 30 },
      { upTo: 177106, rate: 41 },
      { upTo: Infinity, rate: 45 },
    ],
    qfCapPerHalfPart: 1759,
    parentIsoleCap: 4149,
    decoteSingle: 873,
    decoteCouple: 1444,
    abattementMin: 495,
    abattementMax: 14171,
  },
  2025: {
    pass: 47100,
    brackets: [
      { upTo: 11497, rate: 0 },
      { upTo: 29315, rate: 11 },
      { upTo: 83823, rate: 30 },
      { upTo: 180294, rate: 41 },
      { upTo: Infinity, rate: 45 },
    ],
    qfCapPerHalfPart: 1791,
    parentIsoleCap: 4224,
    decoteSingle: 889,
    decoteCouple: 1470,
    abattementMin: 504,
    abattementMax: 14426,
  },
  2026: {
    pass: 48060,
    brackets: [
      { upTo: 11600, rate: 0 },
      { upTo: 29579, rate: 11 },
      { upTo: 84577, rate: 30 },
      { upTo: 181917, rate: 41 },
      { upTo: Infinity, rate: 45 },
    ],
    qfCapPerHalfPart: 1807,
    parentIsoleCap: 4262,
    decoteSingle: 897,
    decoteCouple: 1483,
    abattementMin: 509,
    abattementMax: 14555,
  },
};

const baremePerPart = (incomePerPart: number, params: FrYearParams): number => {
  let tax = 0;
  let lower = 0;
  for (const b of params.brackets) {
    if (incomePerPart <= lower) break;
    tax += (Math.min(incomePerPart, b.upTo) - lower) * (b.rate / 100);
    lower = b.upTo;
  }
  return tax;
};

const taxForParts = (taxableIncome: number, parts: number, params: FrYearParams): number =>
  baremePerPart(taxableIncome / parts, params) * parts;

interface QuotientResult {
  parts: number;
  baseParts: number;
}

const quotientParts = (profile: TaxProfile): QuotientResult => {
  const children = Math.max(0, Math.floor(profile.dependentsCount || 0));
  if (profile.filingStatus === 'married_filing_jointly') {
    let parts = 2;
    for (let i = 0; i < children; i++) parts += i < 2 ? 0.5 : 1;
    return { parts, baseParts: 2 };
  }
  if (profile.filingStatus === 'head_of_household') {
    // Parent isolé (case T): the first child counts one full part.
    let parts = 1;
    for (let i = 0; i < children; i++) parts += i === 0 ? 1 : i === 1 ? 0.5 : 1;
    return { parts, baseParts: 1 };
  }
  let parts = 1;
  for (let i = 0; i < children; i++) parts += i < 2 ? 0.5 : 1;
  return { parts, baseParts: 1 };
};

export class FranceTaxAdapter implements TaxAdapter {
  id = 'fr';
  name = 'France DGFiP & URSSAF Statutory Tax Engine';

  public supports(context: TaxContext): boolean {
    return context.countryId === 'FR';
  }

  public calculate(grossCompensation: Money, profile: TaxProfile, context: TaxContext): TaxResult {
    const grossMinor = grossCompensation.amountMinor;
    const grossMajor = toMajor(grossCompensation);

    // Effective-period rule selection (finance-law year convention)
    const requestedYear = profile.taxYear || context.taxYear || 2026;
    const taxYear = requestedYear <= 2024 ? 2024 : requestedYear === 2025 ? 2025 : 2026;
    const isHistorical2024 = taxYear === 2024;
    const params = FR_PARAMS[taxYear];
    const PASS = params.pass;

    // 1. Cotisations salariales (statutory non-cadre schedule)
    // CSG / CRDS: 9.7% on 98.25% of gross (base capped at 4x PASS)
    const csgBase = Math.min(grossMajor, 4 * PASS) * 0.9825;
    const csgMinor = Math.round(csgBase * 0.097 * 100);
    // Non-deductible share of CSG/CRDS (2.4 + 0.5 points) — added back for net imposable
    const nonDeductibleCsgMajor = csgBase * 0.029;

    // Assurance vieillesse: 6.90% capped at PASS + 0.40% uncapped
    const vieillesseMinor = Math.round((Math.min(grossMajor, PASS) * 0.069 + grossMajor * 0.004) * 100);

    // Agirc-Arrco retraite complémentaire (cotisation + CEG): T1 4.01% to 1x PASS, T2 9.72% to 8x PASS
    const t1Base = Math.min(grossMajor, PASS);
    const t2Base = Math.max(0, Math.min(grossMajor, 8 * PASS) - PASS);
    const agircMinor = Math.round((t1Base * 0.0401 + t2Base * 0.0972) * 100);

    // CET (contribution d'équilibre technique): 0.14% T1 / 0.21% T2
    const cetMinor = Math.round((t1Base * 0.0014 + t2Base * 0.0021) * 100);

    const socialContributionsMinor = csgMinor + vieillesseMinor + agircMinor + cetMinor;

    // 2. Revenu net imposable: gross − deductible cotisations − 10% abattement
    const netImposableBeforeAbattement = Math.max(
      0,
      grossMajor - socialContributionsMinor / 100 + nonDeductibleCsgMajor
    );
    const standardDeduction = Math.min(
      params.abattementMax,
      Math.max(params.abattementMin, netImposableBeforeAbattement * 0.1)
    );
    const taxableIncomeMajor = Math.max(0, netImposableBeforeAbattement - standardDeduction);

    // 3. Impôt sur le revenu: barème × quotient familial, plafonnement, décote
    const { parts, baseParts } = quotientParts(profile);
    let incomeTax = taxForParts(taxableIncomeMajor, parts, params);

    if (parts > baseParts && incomeTax > 0) {
      const isParentIsole = profile.filingStatus === 'head_of_household';
      // Reference computation: the tax at the base parts (1 or 2). The
      // advantage of every additional part is capped — for a parent isolé,
      // the advantage of the first child's full part (child half-part +
      // isolé majoration) is capped at the higher parent-isolé amount
      // (€4,262 for 2025 income), and any further half-parts at the
      // standard per-half-part cap.
      const referenceTax = taxForParts(taxableIncomeMajor, baseParts, params);
      const advantage = referenceTax - incomeTax;
      let maxAdvantage: number;
      if (isParentIsole) {
        const extraHalfPartsBeyondFirstChild = Math.max(0, (parts - 2) * 2);
        maxAdvantage = params.parentIsoleCap + params.qfCapPerHalfPart * extraHalfPartsBeyondFirstChild;
      } else {
        maxAdvantage = params.qfCapPerHalfPart * (parts - baseParts) * 2;
      }
      if (advantage > maxAdvantage) {
        incomeTax = referenceTax - maxAdvantage;
      }
    }

    // Décote: forfait − 45.25% of the tax, when the tax is under the
    // forfait / 0.4525 threshold (single vs joint filing amounts).
    const isJoint = profile.filingStatus === 'married_filing_jointly';
    const decoteForfait = isJoint ? params.decoteCouple : params.decoteSingle;
    if (incomeTax > 0 && incomeTax < decoteForfait / 0.4525) {
      incomeTax = Math.max(0, incomeTax - (decoteForfait - incomeTax * 0.4525));
    }

    // Seuil de recouvrement: tax under €61 is not collected.
    if (incomeTax > 0 && incomeTax < 61) incomeTax = 0;

    const federalTaxMinor = Math.round(incomeTax * 100);
    const totalTaxMinor = federalTaxMinor;
    const totalDeductionsMinor = totalTaxMinor + socialContributionsMinor;
    const netIncomeMinor = Math.max(0, grossMinor - totalDeductionsMinor);

    // Marginal rate: the barème bracket the per-part quotient falls into.
    const quotient = taxableIncomeMajor / parts;
    let marginal = 0;
    for (const b of params.brackets) {
      if (quotient > 0 && quotient <= b.upTo) {
        marginal = b.rate / 100;
        break;
      }
      marginal = b.rate / 100;
    }

    const evidenceRef = taxYear === 2024 ? 'dgfip-bareme-ir-2024' : `fr-dgfip-tax-${taxYear}`;

    const components: TaxComponentBreakdown[] = [
      {
        id: 'fr-impot-revenu',
        name: 'Impôt sur le Revenu (Prélèvement à la Source)',
        authority: 'Direction Générale des Finances Publiques (DGFiP)',
        category: 'federal',
        amount: fromMinor(federalTaxMinor, 'EUR'),
        effectiveRate: federalTaxMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
      {
        id: 'fr-csg-crds',
        name: 'CSG / CRDS (9.7% sur 98.25% du brut)',
        authority: 'URSSAF',
        category: 'social_contribution',
        amount: fromMinor(csgMinor, 'EUR'),
        effectiveRate: csgMinor / (grossMinor || 1),
        evidenceRefId: isHistorical2024 ? 'urssaf-taux-cotisations-2024' : evidenceRef,
      },
      {
        id: 'fr-vieillesse',
        name: 'Assurance Vieillesse (6.90% plafonné + 0.40%)',
        authority: 'URSSAF / CNAV',
        category: 'social_contribution',
        amount: fromMinor(vieillesseMinor, 'EUR'),
        effectiveRate: vieillesseMinor / (grossMinor || 1),
        evidenceRefId: isHistorical2024 ? 'urssaf-taux-cotisations-2024' : evidenceRef,
      },
      {
        id: 'fr-agirc-arrco',
        name: 'Retraite Complémentaire Agirc-Arrco & CET',
        authority: 'Agirc-Arrco',
        category: 'social_contribution',
        amount: fromMinor(agircMinor + cetMinor, 'EUR'),
        effectiveRate: (agircMinor + cetMinor) / (grossMinor || 1),
        evidenceRefId: isHistorical2024 ? 'urssaf-taux-cotisations-2024' : evidenceRef,
      },
    ];

    const taxRuleVersion = isHistorical2024 ? 'DGFiP-2024.1' : `FR-DGFIP-${taxYear}.1`;

    return {
      status: 'CALCULATED',
      grossIncome: grossCompensation,
      taxableIncome: fromMinor(Math.round(taxableIncomeMajor * 100), 'EUR'),
      deductions: fromMinor(Math.round(standardDeduction * 100), 'EUR'),
      federalTax: fromMinor(federalTaxMinor, 'EUR'),
      stateTax: createMoney(0, 'EUR'),
      localTax: createMoney(0, 'EUR'),
      socialContributions: fromMinor(socialContributionsMinor, 'EUR'),
      totalTax: fromMinor(totalTaxMinor, 'EUR'),
      totalDeductionsAndTaxes: fromMinor(totalDeductionsMinor, 'EUR'),
      netIncome: fromMinor(netIncomeMinor, 'EUR'),
      monthlyNetIncome: fromMinor(Math.round(netIncomeMinor / 12), 'EUR'),
      biweeklyNetIncome: fromMinor(Math.round(netIncomeMinor / 26), 'EUR'),
      effectiveTaxRate: totalDeductionsMinor / (grossMinor || 1),
      marginalTaxRate: marginal,
      components,
      taxRuleVersion,
      evidenceSourceIds: [evidenceRef],
    };
  }
}
