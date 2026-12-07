import { createMoney, fromMinor, toMajor } from '../../../lib/money';
import { Money } from '../../../types/money';
import { TaxComponentBreakdown, TaxProfile, TaxResult } from '../../../types/tax';
import { TaxAdapter, TaxContext } from '../tax-adapter';

export class NewZealandTaxAdapter implements TaxAdapter {
  id = 'nz';
  name = 'New Zealand Inland Revenue (IRD) & ACC Engine';

  public supports(context: TaxContext): boolean {
    return context.countryId === 'NZ';
  }

  public calculate(grossCompensation: Money, profile: TaxProfile, context: TaxContext): TaxResult {
    const grossMinor = grossCompensation.amountMinor;
    const grossMajor = toMajor(grossCompensation);

    // Effective-period rule selection
    const requestedYear = profile.taxYear || context.taxYear || 2026;
    const taxYear = requestedYear <= 2024 ? 2024 : requestedYear === 2025 ? 2025 : 2026;
    const isHistorical2024 = taxYear === 2024;

    // 1. IRD PAYE Personal Income Tax Brackets (Revised Thresholds)
    // 0 to $15,600: 10.5%
    // $15,601 to $53,500: 17.5%
    // $53,501 to $78,100: 30%
    // $78,101 to $180,000: 33%
    // Over $180,000: 39%
    let incomeTax = 0;
    if (grossMajor <= 15600) {
      incomeTax = grossMajor * 0.105;
    } else if (grossMajor <= 53500) {
      incomeTax = 15600 * 0.105 + (grossMajor - 15600) * 0.175;
    } else if (grossMajor <= 78100) {
      incomeTax = 15600 * 0.105 + (53500 - 15600) * 0.175 + (grossMajor - 53500) * 0.30;
    } else if (grossMajor <= 180000) {
      incomeTax =
        15600 * 0.105 +
        (53500 - 15600) * 0.175 +
        (78100 - 53500) * 0.30 +
        (grossMajor - 78100) * 0.33;
    } else {
      incomeTax =
        15600 * 0.105 +
        (53500 - 15600) * 0.175 +
        (78100 - 53500) * 0.30 +
        (180000 - 78100) * 0.33 +
        (grossMajor - 180000) * 0.39;
    }
    const federalTaxMinor = Math.round(incomeTax * 100);

    // 2. ACC Earner's Levy. 2026/27: 1.75% incl. GST (PAYE deduction rate),
    // max liable earnings NZ$156,641 (audit 7 Dec 2026; was stale 1.60%).
    const accRate = taxYear === 2026 ? 0.0175 : 0.016;
    const accCap = taxYear === 2026 ? 156641 : 142283;
    const accLiable = Math.min(grossMajor, accCap);
    const accMinor = Math.round(accLiable * accRate * 100);

    const socialContributionsMinor = accMinor;
    const totalTaxMinor = federalTaxMinor;
    const totalDeductionsMinor = totalTaxMinor + socialContributionsMinor;
    const netIncomeMinor = Math.max(0, grossMinor - totalDeductionsMinor);

    const evidenceRef = taxYear === 2024 ? 'ird-tax-rates-2024-2026' : `nz-ird-tax-${taxYear}`;

    const components: TaxComponentBreakdown[] = [
      {
        id: 'nz-ird-paye',
        name: 'Inland Revenue PAYE Income Tax',
        authority: 'Inland Revenue Department (Te Tari Taake)',
        category: 'federal',
        amount: fromMinor(federalTaxMinor, 'NZD'),
        effectiveRate: federalTaxMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
      {
        id: 'nz-acc-levy',
        name: `ACC Earner's Levy (${taxYear === 2026 ? '1.75%' : '1.60%'})`,
        authority: 'Accident Compensation Corporation (ACC)',
        category: 'social_contribution',
        amount: fromMinor(accMinor, 'NZD'),
        effectiveRate: accMinor / (grossMinor || 1),
        evidenceRefId: isHistorical2024 ? 'acc-earners-levy-2024' : evidenceRef,
      },
    ];

    const taxRuleVersion = isHistorical2024 ? 'IRD-2024.2' : taxYear === 2026 ? 'NZ-IRD-2026.2' : `NZ-IRD-${taxYear}.1`;

    return {
      status: 'CALCULATED',
      grossIncome: grossCompensation,
      taxableIncome: grossCompensation,
      deductions: createMoney(0, 'NZD'),
      federalTax: fromMinor(federalTaxMinor, 'NZD'),
      stateTax: createMoney(0, 'NZD'),
      localTax: createMoney(0, 'NZD'),
      socialContributions: fromMinor(accMinor, 'NZD'),
      totalTax: fromMinor(totalTaxMinor, 'NZD'),
      totalDeductionsAndTaxes: fromMinor(totalDeductionsMinor, 'NZD'),
      netIncome: fromMinor(netIncomeMinor, 'NZD'),
      monthlyNetIncome: fromMinor(Math.round(netIncomeMinor / 12), 'NZD'),
      biweeklyNetIncome: fromMinor(Math.round(netIncomeMinor / 26), 'NZD'),
      effectiveTaxRate: totalDeductionsMinor / (grossMinor || 1),
      marginalTaxRate: (grossMajor > 180000 ? 0.39 : grossMajor > 78100 ? 0.33 : 0.30) + (grossMajor < accCap ? accRate : 0),
      components,
      taxRuleVersion,
      evidenceSourceIds: [evidenceRef],
    };
  }
}
