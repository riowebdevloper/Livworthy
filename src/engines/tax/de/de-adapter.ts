import { createMoney, fromMinor, toMajor } from '../../../lib/money';
import { Money } from '../../../types/money';
import { TaxComponentBreakdown, TaxProfile, TaxResult } from '../../../types/tax';
import { TaxAdapter, TaxContext } from '../tax-adapter';

/**
 * Germany — wage tax (Lohnsteuer) per BMF Programmablaufplan (PAP),
 * Steuerklasse I, plus statutory social insurance (employee share).
 *
 * Profile assumptions: single, childless employee aged 23+, no church tax,
 * non-Saxony, statutory health insurance at the average Zusatzbeitrag,
 * childless long-term-care surcharge included. No child discounts, private
 * insurance, Saxony PV split, company car or other PAP special cases.
 *
 * Wage-tax path (PAP): taxable income (zvE) = gross
 *   − Arbeitnehmer-Pauschbetrag (€1,230)
 *   − Sonderausgaben-Pauschbetrag (€36)
 *   − Vorsorgepauschale (pension part + health/care part, with the
 *     unemployment part counting only inside the €1,900 cap from 2026;
 *     pre-2026 the Mindestvorsorgepauschale comparison applies instead).
 * The §32a tariff is then applied to zvE — never to gross — and truncated
 * to full euros. Solidarity surcharge: min(5.5% of wage tax,
 * 11.9% of wage tax above the Freigrenze).
 *
 * Supported tax years: 2024 and 2026 (registry).
 */

interface GermanyParams {
  kvCap: number; // health / long-term-care ceiling
  rvCap: number; // pension / unemployment ceiling
  zusatzbeitrag: number; // average supplementary contribution (total)
  pvEmployeeRate: number; // long-term care, childless employee share
  soliFreigrenze: number;
  tariff: (zvE: number) => number;
}

const PARAMS: Record<2024 | 2026, GermanyParams> = {
  2026: {
    kvCap: 69750,
    rvCap: 101400,
    zusatzbeitrag: 0.029,
    pvEmployeeRate: 0.024, // 1.8% + 0.6% childless surcharge
    soliFreigrenze: 20350,
    tariff: (x) => {
      if (x <= 12348) return 0;
      if (x <= 17799) {
        const y = (x - 12348) / 10000;
        return (914.51 * y + 1400) * y;
      }
      if (x <= 69878) {
        const z = (x - 17799) / 10000;
        return (173.1 * z + 2397) * z + 1034.87;
      }
      if (x <= 277825) return 0.42 * x - 11135.63;
      return 0.45 * x - 19470.38;
    },
  },
  2024: {
    kvCap: 62100,
    rvCap: 90600,
    zusatzbeitrag: 0.017,
    pvEmployeeRate: 0.023, // 1.7% + 0.6% childless surcharge
    soliFreigrenze: 18130,
    tariff: (x) => {
      if (x <= 11784) return 0;
      if (x <= 17005) {
        const y = (x - 11784) / 10000;
        return (995.21 * y + 1400) * y;
      }
      if (x <= 66760) {
        const z = (x - 17005) / 10000;
        return (208.85 * z + 2397) * z + 1015.51;
      }
      if (x <= 277825) return 0.42 * x - 10636.31;
      return 0.45 * x - 18971.06;
    },
  },
};

export class GermanyTaxAdapter implements TaxAdapter {
  id = 'de';
  name = 'Germany BMF Lohnsteuer & Social Insurance Engine';

  public supports(context: TaxContext): boolean {
    return context.countryId === 'DE';
  }

  public calculate(grossCompensation: Money, profile: TaxProfile, context: TaxContext): TaxResult {
    const grossMinor = grossCompensation.amountMinor;
    const grossMajor = toMajor(grossCompensation);

    const requestedYear = profile.taxYear || context.taxYear || 2026;
    const taxYear: 2024 | 2026 = requestedYear <= 2024 ? 2024 : 2026;
    const p = PARAMS[taxYear];

    // 1. Social contributions (employee share).
    const kvEmployeeRate = 0.073 + p.zusatzbeitrag / 2;
    const health = Math.min(grossMajor, p.kvCap) * kvEmployeeRate;
    const care = Math.min(grossMajor, p.kvCap) * p.pvEmployeeRate;
    const pension = Math.min(grossMajor, p.rvCap) * 0.093;
    const unemployment = Math.min(grossMajor, p.rvCap) * 0.013;
    const social = health + care + pension + unemployment;

    // 2. Vorsorgepauschale (PAP). Health part uses the reduced 7.0% rate
    //    (no Krankengeld claim) plus half the Zusatzbeitrag.
    const vspPension = Math.min(grossMajor, p.rvCap) * 0.093;
    const vspHealthCare =
      Math.min(grossMajor, p.kvCap) * (0.07 + p.zusatzbeitrag / 2 + p.pvEmployeeRate);
    let vorsorgepauschale: number;
    if (taxYear === 2026) {
      // Unemployment part counts only within the €1,900 cap shared with
      // the health/care part. Mindestvorsorgepauschale abolished 2026.
      const vspUnemployment = Math.min(grossMajor, p.rvCap) * 0.013;
      vorsorgepauschale = Math.ceil(
        vspPension +
          Math.max(vspHealthCare, Math.min(1900, vspHealthCare + vspUnemployment)),
      );
    } else {
      // Pre-2026: Mindestvorsorgepauschale — health/care part is at least
      // 12% of gross, capped at €1,900; no unemployment part.
      vorsorgepauschale = Math.ceil(
        vspPension + Math.max(vspHealthCare, Math.min(0.12 * grossMajor, 1900)),
      );
    }

    // 3. Taxable income and §32a tariff (truncated to full euros).
    const zvE = Math.max(0, Math.floor(grossMajor - 1230 - 36 - vorsorgepauschale));
    const wageTax = Math.floor(Math.max(0, p.tariff(zvE)));

    // 4. Solidarity surcharge with Freigrenze and Milderungszone cap.
    const soli = Math.min(
      0.055 * wageTax,
      0.119 * Math.max(0, wageTax - p.soliFreigrenze),
    );

    const wageTaxMinor = Math.round(wageTax * 100);
    const soliMinor = Math.round(soli * 100);
    const socialMinor = Math.round(social * 100);
    const totalTaxMinor = wageTaxMinor + soliMinor;
    const totalDeductionsMinor = totalTaxMinor + socialMinor;
    const netIncomeMinor = Math.max(0, grossMinor - totalDeductionsMinor);

    const evidenceRef = taxYear === 2024 ? 'bzst-lohnsteuer-2024' : 'de-bmf-tax-2026';
    const taxRuleVersion = taxYear === 2024 ? 'BZSt-2024.2' : 'DE-BMF-2026.2';

    const components: TaxComponentBreakdown[] = [
      {
        id: 'de-einkommensteuer',
        name: 'German Wage Tax (Lohnsteuer, Steuerklasse I)',
        authority: 'Bundesministerium der Finanzen (BMF)',
        category: 'federal',
        amount: fromMinor(wageTaxMinor, 'EUR'),
        effectiveRate: wageTaxMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
      {
        id: 'de-solidaritaetszuschlag',
        name: 'Solidarity Surcharge (Solidaritätszuschlag)',
        authority: 'Bundesministerium der Finanzen (BMF)',
        category: 'federal',
        amount: fromMinor(soliMinor, 'EUR'),
        effectiveRate: soliMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
      {
        id: 'de-sozialversicherung',
        name: 'Social Security (Health, Pension, Care & Unemployment)',
        authority: 'Deutsche Rentenversicherung / GKV',
        category: 'social_contribution',
        amount: fromMinor(socialMinor, 'EUR'),
        effectiveRate: socialMinor / (grossMinor || 1),
        evidenceRefId: taxYear === 2024 ? 'gkv-beitragssaetze-2024' : evidenceRef,
      },
    ];

    // Marginal rate on the next euro of gross: tariff slope on zvE (zvE
    // rises by less than €1 per €1 gross while the Vorsorgepauschale is
    // still growing) plus social rates below their ceilings.
    const tariffSlope = (p.tariff(zvE + 100) - p.tariff(zvE)) / 100;
    const vspSlope =
      (grossMajor < p.rvCap ? 0.093 : 0) +
      (grossMajor < p.kvCap ? 0.07 + p.zusatzbeitrag / 2 + p.pvEmployeeRate : 0);
    const socialSlope =
      (grossMajor < p.kvCap ? kvEmployeeRate + p.pvEmployeeRate : 0) +
      (grossMajor < p.rvCap ? 0.093 + 0.013 : 0);
    const soliFactor =
      wageTax <= p.soliFreigrenze
        ? 0
        : 0.119 * (wageTax - p.soliFreigrenze) < 0.055 * wageTax
          ? 0.119
          : 0.055;
    const marginalTaxRate =
      tariffSlope * Math.max(0, 1 - vspSlope) * (1 + soliFactor) + socialSlope;

    return {
      status: 'CALCULATED',
      grossIncome: grossCompensation,
      taxableIncome: fromMinor(zvE * 100, 'EUR'),
      deductions: fromMinor(Math.round((grossMajor - zvE) * 100), 'EUR'),
      federalTax: fromMinor(totalTaxMinor, 'EUR'),
      stateTax: createMoney(0, 'EUR'),
      localTax: createMoney(0, 'EUR'),
      socialContributions: fromMinor(socialMinor, 'EUR'),
      totalTax: fromMinor(totalTaxMinor, 'EUR'),
      totalDeductionsAndTaxes: fromMinor(totalDeductionsMinor, 'EUR'),
      netIncome: fromMinor(netIncomeMinor, 'EUR'),
      monthlyNetIncome: fromMinor(Math.round(netIncomeMinor / 12), 'EUR'),
      biweeklyNetIncome: fromMinor(Math.round(netIncomeMinor / 26), 'EUR'),
      effectiveTaxRate: totalDeductionsMinor / (grossMinor || 1),
      marginalTaxRate,
      components,
      taxRuleVersion,
      evidenceSourceIds: [evidenceRef],
    };
  }
}
