import { createMoney, fromMinor, toMajor } from '../../../lib/money';
import { Money } from '../../../types/money';
import { TaxComponentBreakdown, TaxProfile, TaxResult } from '../../../types/tax';
import { TaxAdapter, TaxContext } from '../tax-adapter';

/**
 * Australia — ATO resident income tax + Medicare levy.
 *
 * TAX-YEAR CONVENTION: adapter `taxYear` names the calendar year in which
 * the Australian financial year STARTS. taxYear 2026 = FY2026–27
 * (1 Jul 2026 – 30 Jun 2027); taxYear 2024 = FY2024–25. The 2026–27
 * resident scale carries the legislated 15% first band (Treasury Laws
 * Amendment (Personal Income Tax Cuts) Act 2025); FY2024–25 and FY2025–26
 * used 16%. 2025 is not a supported year in the registry.
 *
 * Profile assumptions (documented, matching the verified Sydney flagship):
 *  - Australian resident for tax purposes, single, employment income only.
 *  - Low income tax offset (LITO) modelled; non-refundable, does not
 *    reduce the Medicare levy.
 *  - Medicare levy modelled with the single low-income threshold and
 *    10% shade-in.
 *  - Medicare Levy Surcharge (MLS) is EXCLUDED: the profile assumes
 *    appropriate private hospital cover (or otherwise no MLS liability).
 *  - No HELP/HECS repayment, no private-health-insurance rebate.
 *  - Employer superannuation guarantee (12% in 2026–27) is paid on top of
 *    salary and is never deducted from take-home pay here.
 */

interface AustraliaParams {
  /** Resident scale: cumulative tax at `floor`, then `rate` above it. */
  bands: { floor: number; base: number; rate: number }[];
  medicareThreshold: number;
  medicarePhaseInLimit: number;
}

const PARAMS: Record<2024 | 2026, AustraliaParams> = {
  // FY2026–27: 15% first band (legislated cut from 16%).
  2026: {
    bands: [
      { floor: 0, base: 0, rate: 0 },
      { floor: 18200, base: 0, rate: 0.15 },
      { floor: 45000, base: 4020, rate: 0.3 },
      { floor: 135000, base: 31020, rate: 0.37 },
      { floor: 190000, base: 51370, rate: 0.45 },
    ],
    medicareThreshold: 28011,
    medicarePhaseInLimit: 35013,
  },
  // FY2024–25: revised Stage 3, 16% first band.
  2024: {
    bands: [
      { floor: 0, base: 0, rate: 0 },
      { floor: 18200, base: 0, rate: 0.16 },
      { floor: 45000, base: 4288, rate: 0.3 },
      { floor: 135000, base: 31288, rate: 0.37 },
      { floor: 190000, base: 51638, rate: 0.45 },
    ],
    medicareThreshold: 26000,
    medicarePhaseInLimit: 32500,
  },
};

/** Low income tax offset: max $700, 5% taper $37,500–$45,000, then 1.5%. */
function lito(taxable: number): number {
  if (taxable <= 37500) return 700;
  if (taxable <= 45000) return 700 - 0.05 * (taxable - 37500);
  return Math.max(0, 325 - 0.015 * (taxable - 45000));
}

export class AustraliaTaxAdapter implements TaxAdapter {
  id = 'au';
  name = 'Australia ATO Tax Engine';

  public supports(context: TaxContext): boolean {
    return context.countryId === 'AU';
  }

  public calculate(grossCompensation: Money, profile: TaxProfile, context: TaxContext): TaxResult {
    const grossMinor = grossCompensation.amountMinor;
    const grossMajor = toMajor(grossCompensation);

    const requestedYear = profile.taxYear || context.taxYear || 2026;
    const taxYear: 2024 | 2026 = requestedYear <= 2024 ? 2024 : 2026;
    const p = PARAMS[taxYear];

    // Resident income tax, less LITO (non-refundable).
    let band = p.bands[0];
    for (const b of p.bands) {
      if (grossMajor >= b.floor) band = b;
    }
    const grossTax = band.base + (grossMajor - band.floor) * band.rate;
    const incomeTax = Math.max(0, grossTax - lito(grossMajor));

    // Medicare levy: 2%, with low-income threshold and 10% shade-in.
    let medicareLevy = 0;
    if (grossMajor > p.medicarePhaseInLimit) {
      medicareLevy = grossMajor * 0.02;
    } else if (grossMajor > p.medicareThreshold) {
      medicareLevy = Math.min(grossMajor * 0.02, (grossMajor - p.medicareThreshold) * 0.1);
    }

    const federalTaxMinor = Math.round(incomeTax * 100);
    const medicareMinor = Math.round(medicareLevy * 100);
    const totalTaxMinor = federalTaxMinor + medicareMinor;
    const netIncomeMinor = Math.max(0, grossMinor - totalTaxMinor);

    const evidenceRef = taxYear === 2024 ? 'ato-individual-rates-2024' : 'au-ato-tax-2026';
    const taxRuleVersion = taxYear === 2024 ? 'ATO-2024.3' : 'AU-ATO-2026.2';

    const components: TaxComponentBreakdown[] = [
      {
        id: 'au-income-tax',
        name: 'Australian Resident Income Tax (after LITO)',
        authority: 'Australian Taxation Office (ATO)',
        category: 'federal',
        amount: fromMinor(federalTaxMinor, 'AUD'),
        effectiveRate: federalTaxMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
      {
        id: 'au-medicare-levy',
        name: 'Medicare Levy (2.0%)',
        authority: 'Services Australia / ATO',
        category: 'social_contribution',
        amount: fromMinor(medicareMinor, 'AUD'),
        effectiveRate: medicareMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
    ];

    // Marginal rate: band rate + LITO taper + Medicare where it applies.
    const litoTaper =
      grossMajor > 37500 && grossMajor <= 45000
        ? 0.05
        : grossMajor > 45000 && grossMajor < 66667
          ? 0.015
          : 0;
    const medicareMarginal =
      grossMajor > p.medicarePhaseInLimit ? 0.02 : grossMajor > p.medicareThreshold ? 0.1 : 0;
    const marginalTaxRate = band.rate + litoTaper + medicareMarginal;

    return {
      status: 'CALCULATED',
      grossIncome: grossCompensation,
      taxableIncome: grossCompensation,
      deductions: createMoney(0, 'AUD'),
      federalTax: fromMinor(federalTaxMinor, 'AUD'),
      stateTax: createMoney(0, 'AUD'),
      localTax: createMoney(0, 'AUD'),
      socialContributions: fromMinor(medicareMinor, 'AUD'),
      totalTax: fromMinor(totalTaxMinor, 'AUD'),
      totalDeductionsAndTaxes: fromMinor(totalTaxMinor, 'AUD'),
      netIncome: fromMinor(netIncomeMinor, 'AUD'),
      monthlyNetIncome: fromMinor(Math.round(netIncomeMinor / 12), 'AUD'),
      biweeklyNetIncome: fromMinor(Math.round(netIncomeMinor / 26), 'AUD'),
      effectiveTaxRate: totalTaxMinor / (grossMinor || 1),
      marginalTaxRate,
      components,
      taxRuleVersion,
      evidenceSourceIds:
        taxYear === 2024 ? ['ato-individual-rates-2024', 'ato-medicare-levy-2024'] : [evidenceRef],
    };
  }
}
