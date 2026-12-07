import { createMoney, fromMinor, toMajor } from '../../../lib/money';
import { Money } from '../../../types/money';
import { TaxComponentBreakdown, TaxProfile, TaxResult } from '../../../types/tax';
import { TaxAdapter, TaxContext } from '../tax-adapter';

export class SingaporeTaxAdapter implements TaxAdapter {
  id = 'sg';
  name = 'Singapore IRAS Tax Engine';

  public supports(context: TaxContext): boolean {
    return context.countryId === 'SG';
  }

  public calculate(grossCompensation: Money, profile: TaxProfile, context: TaxContext): TaxResult {
    const grossMinor = grossCompensation.amountMinor;
    const grossMajor = toMajor(grossCompensation);

    // Effective-period rule selection
    const requestedYear = profile.taxYear || context.taxYear || 2026;
    const taxYear = requestedYear <= 2024 ? 2024 : requestedYear === 2025 ? 2025 : 2026;
    const isHistorical2024 = taxYear === 2024;

    // Singapore IRAS Resident Tax Brackets (YA 2024 onwards, incl. the
    // 23% band S$500k–S$1M and 24% above S$1M — CORRECTED 7 Dec 2026).
    const bands: Array<[number, number]> = [
      [20000, 0], [30000, 0.02], [40000, 0.035], [80000, 0.07],
      [120000, 0.115], [160000, 0.15], [200000, 0.18], [240000, 0.19],
      [280000, 0.195], [320000, 0.20], [500000, 0.22], [1000000, 0.23],
      [Infinity, 0.24],
    ];
    const taxOn = (chargeable: number) => {
      let tax = 0;
      let prev = 0;
      let marginal = 0;
      for (const [cap, rate] of bands) {
        if (chargeable > prev) {
          tax += (Math.min(chargeable, cap) - prev) * rate;
          marginal = rate;
          prev = cap;
        } else break;
      }
      return { tax, marginal };
    };

    // CPF (citizens/PRs only, opt-in profile.singaporeCitizenPr):
    // employee 20% (age ≤55) of Ordinary Wages up to the OW ceiling
    // (S$6,800/mo 2024, S$7,400 2025, S$8,000 2026), salary assumed paid
    // evenly as OW. Employee CPF is deductible (CPF Relief); Earned
    // Income Relief S$1,000 (below 55) applies to tax residents.
    const owCeilingMonthly = taxYear === 2024 ? 6800 : taxYear === 2025 ? 7400 : 8000;
    const monthlyWage = grossMajor / 12;
    const cpfEmployee = profile.singaporeCitizenPr
      ? Math.min(monthlyWage, owCeilingMonthly) * 12 * 0.20
      : 0;
    const earnedIncomeRelief = Math.min(1000, grossMajor);
    const chargeable = Math.max(0, grossMajor - cpfEmployee - earnedIncomeRelief);
    const { tax, marginal } = taxOn(chargeable);

    const federalTaxMinor = Math.round(tax * 100);
    const cpfMinor = Math.round(cpfEmployee * 100);
    const totalTaxMinor = federalTaxMinor;
    const netIncomeMinor = Math.max(0, grossMinor - totalTaxMinor - cpfMinor);

    const evidenceRef = taxYear === 2024 ? 'iras-tax-rates-2024' : `sg-iras-tax-${taxYear}`;

    const components: TaxComponentBreakdown[] = [
      {
        id: 'sg-iras-income-tax',
        name: 'Inland Revenue Authority of Singapore (IRAS) Resident Tax',
        authority: 'Inland Revenue Authority of Singapore (IRAS)',
        category: 'federal',
        amount: fromMinor(federalTaxMinor, 'SGD'),
        effectiveRate: federalTaxMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
      ...(cpfMinor > 0
        ? [
            {
              id: 'sg-cpf-employee',
              name: 'CPF Employee Contribution (Citizen/PR, 20% of OW)',
              authority: 'Central Provident Fund Board (CPF)',
              category: 'social_contribution' as const,
              amount: fromMinor(cpfMinor, 'SGD'),
              effectiveRate: cpfMinor / (grossMinor || 1),
              evidenceRefId: evidenceRef,
            },
          ]
        : []),
    ];

    const taxRuleVersion = isHistorical2024 ? 'IRAS-YA2024' : `SG-IRAS-YA${taxYear}.2`;

    return {
      status: 'CALCULATED',
      grossIncome: grossCompensation,
      taxableIncome: fromMinor(Math.round(chargeable * 100), 'SGD'),
      deductions: fromMinor(Math.round((cpfEmployee + earnedIncomeRelief) * 100), 'SGD'),
      federalTax: fromMinor(federalTaxMinor, 'SGD'),
      stateTax: createMoney(0, 'SGD'),
      localTax: createMoney(0, 'SGD'),
      socialContributions: fromMinor(cpfMinor, 'SGD'),
      totalTax: fromMinor(totalTaxMinor, 'SGD'),
      totalDeductionsAndTaxes: fromMinor(totalTaxMinor + cpfMinor, 'SGD'),
      netIncome: fromMinor(netIncomeMinor, 'SGD'),
      monthlyNetIncome: fromMinor(Math.round(netIncomeMinor / 12), 'SGD'),
      biweeklyNetIncome: fromMinor(Math.round(netIncomeMinor / 26), 'SGD'),
      effectiveTaxRate: (totalTaxMinor + cpfMinor) / (grossMinor || 1),
      marginalTaxRate: marginal,
      components,
      taxRuleVersion,
      evidenceSourceIds: [evidenceRef],
      warnings: profile.singaporeCitizenPr
        ? [
            'Citizen/PR basis: employee CPF at 20% of Ordinary Wages up to the S$8,000/month OW ceiling (age 55 and below, salary paid evenly, no bonus/Additional Wages). CPF is savings, not tax — it is deducted from cash take-home but credited to your CPF accounts.',
          ]
        : [
            'Expatriate (Employment Pass) basis: no CPF contributions. Singapore Citizens and Permanent Residents pay mandatory employee CPF (20% of Ordinary Wages up to the ceiling at age 55 and below) — at S$100,000 a year that is S$19,200, so citizen/PR cash take-home is materially lower. Use the Citizen/PR toggle for that basis.',
          ],
    };
  }
}
