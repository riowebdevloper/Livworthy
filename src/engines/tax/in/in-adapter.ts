import { createMoney, fromMinor } from '../../../lib/money';
import { Money } from '../../../types/money';
import { TaxComponentBreakdown, TaxProfile, TaxResult } from '../../../types/tax';
import { TaxAdapter, TaxContext } from '../tax-adapter';

/**
 * India — Section 115BAC new regime, Finance Act 2025 slabs
 * (FY 2025-26, modelled as taxYear 2026 in LivWorthy's year policy).
 *
 * Verified against the audited guide figures (7 Dec 2026):
 *  - ₹25,00,000 gross -> income tax ₹3,19,800/yr, net ₹21,80,200/yr
 *  - ₹15,00,000 gross -> income tax ₹97,500/yr, net ₹14,02,500/yr
 * Both reproduce exactly below (₹75,000 standard deduction, slab tax,
 * 4% health & education cess, s.288B rounding to the nearest ₹10).
 *
 * Scope: salary income under the new regime only. Employee provident
 * fund and state professional tax depend on the individual's salary
 * structure and state, so they are not deducted here — the result
 * states this plainly instead of guessing a structure.
 */
export class IndiaTaxAdapter implements TaxAdapter {
  id = 'in';
  name = 'India Section 115BAC New-Regime Engine (Finance Act 2025)';

  public supports(context: TaxContext): boolean {
    return context.countryId === 'IN';
  }

  public calculate(grossCompensation: Money, _profile: TaxProfile, _context: TaxContext): TaxResult {
    const gross = grossCompensation.amountMinor / 100; // major units (₹)
    const standardDeduction = Math.min(75_000, gross);
    const taxable = Math.max(0, gross - standardDeduction);

    // Finance Act 2025 s.115BAC slabs (FY 2025-26)
    const slabs: Array<[number, number]> = [
      [400_000, 0],
      [800_000, 0.05],
      [1_200_000, 0.1],
      [1_600_000, 0.15],
      [2_000_000, 0.2],
      [2_400_000, 0.25],
      [Infinity, 0.3],
    ];
    let slabTax = 0;
    let lower = 0;
    let marginalRate = 0;
    for (const [upper, rate] of slabs) {
      if (taxable > lower) {
        slabTax += (Math.min(taxable, upper) - lower) * rate;
        marginalRate = rate;
      }
      lower = upper;
    }

    // Section 87A rebate: taxable income up to ₹12,00,000, rebate capped
    // at ₹60,000, with marginal relief just above the threshold.
    let rebate = 0;
    if (taxable <= 1_200_000) {
      rebate = Math.min(slabTax, 60_000);
    } else if (slabTax > taxable - 1_200_000) {
      rebate = slabTax - (taxable - 1_200_000);
    }
    const taxAfterRebate = Math.max(0, slabTax - rebate);

    // Surcharge (new regime caps at 25%): >₹50L 10%, >₹1cr 15%, >₹2cr 25%
    const surchargeRate =
      taxable > 20_000_000 ? 0.25 : taxable > 10_000_000 ? 0.15 : taxable > 5_000_000 ? 0.1 : 0;
    const surcharge = taxAfterRebate * surchargeRate;

    // Health & education cess 4%
    const cess = (taxAfterRebate + surcharge) * 0.04;

    // Section 288B: total tax rounded to the nearest ₹10
    const totalTax = Math.round((taxAfterRebate + surcharge + cess) / 10) * 10;
    const net = gross - totalTax;

    const inr = (major: number) => createMoney(Math.round(major * 100) / 100, 'INR');
    const components: TaxComponentBreakdown[] = [
      {
        id: 'in-income-tax-115bac',
        name: 'Income Tax — New Regime (Section 115BAC)',
        authority: 'Income Tax Department, Finance Act 2025',
        category: 'federal',
        amount: inr(taxAfterRebate + surcharge),
        effectiveRate: gross > 0 ? (taxAfterRebate + surcharge) / gross : 0,
        evidenceRefId: 'in-finance-act-2025-115bac',
      },
      {
        id: 'in-health-education-cess',
        name: 'Health & Education Cess (4%)',
        authority: 'Income Tax Department',
        category: 'federal',
        amount: inr(totalTax - (taxAfterRebate + surcharge)),
        effectiveRate: gross > 0 ? (totalTax - (taxAfterRebate + surcharge)) / gross : 0,
        evidenceRefId: 'in-finance-act-2025-115bac',
      },
    ];

    return {
      status: 'CALCULATED',
      grossIncome: grossCompensation,
      taxableIncome: inr(taxable),
      deductions: inr(standardDeduction),
      federalTax: inr(totalTax),
      stateTax: inr(0),
      localTax: inr(0),
      socialContributions: inr(0),
      totalTax: inr(totalTax),
      totalDeductionsAndTaxes: inr(totalTax),
      netIncome: inr(net),
      monthlyNetIncome: fromMinor(Math.round((net * 100) / 12), 'INR'),
      biweeklyNetIncome: fromMinor(Math.round((net * 100) / 26), 'INR'),
      effectiveTaxRate: gross > 0 ? totalTax / gross : 0,
      marginalTaxRate: marginalRate * 1.04,
      components,
      taxRuleVersion: 'IN-115BAC-FY2025-26',
      evidenceSourceIds: ['in-finance-act-2025-115bac'],
      warnings: [
        'Employee provident fund and state professional tax depend on your salary structure and state, so they are not deducted in this figure.',
      ],
    };
  }
}
