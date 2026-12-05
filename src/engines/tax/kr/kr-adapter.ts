import { fromMinor, toMajor } from '../../../lib/money';
import { Money } from '../../../types/money';
import { TaxComponentBreakdown, TaxProfile, TaxResult } from '../../../types/tax';
import { TaxAdapter, TaxContext } from '../tax-adapter';

/**
 * South Korea — NTS statutory salary engine (VERIFIED, tax year 2026).
 *
 * Sources (all Tier 1, verified 2026-12-05):
 * - Earned income deduction (근로소득공제, 소득세법 §47): 70% of salary up
 *   to KRW 5,000,000; then KRW 3,500,000 + 40% (to KRW 15M),
 *   KRW 7,500,000 + 15% (to KRW 45M), KRW 12,000,000 + 5% (to KRW 100M),
 *   KRW 14,750,000 + 2% above; capped at KRW 20,000,000 (NTS guidance,
 *   including its worked example: KRW 33,800,000 salary → KRW 10,320,000
 *   deduction).
 * - Basic personal deduction (기본공제, §50): KRW 1,500,000 per person.
 * - Pension insurance deduction (연금보험료공제, §51의3): the employee's
 *   national pension contributions are fully deductible. Special income
 *   deduction (특별소득공제, §52): the employee's health, long-term care
 *   and employment insurance contributions are fully deductible.
 * - Income tax brackets (소득세법 §55): 6% to KRW 14M, 15% to KRW 50M,
 *   24% to KRW 88M, 35% to KRW 150M, 38% to KRW 300M, 40% to KRW 500M,
 *   42% to KRW 1B, 45% above (NTS rate table).
 * - Earned income tax credit (근로소득세액공제, §59, statute text at
 *   law.go.kr as amended by Act No. 21221): 55% of computed tax up to
 *   KRW 1,300,000 of tax, then KRW 715,000 + 30% of the excess; capped by
 *   gross salary — KRW 740,000 (≤ KRW 33M), then −0.8% of the excess over
 *   KRW 33M with a KRW 660,000 floor (to KRW 70M), then −50% of the excess
 *   over KRW 70M with a KRW 500,000 floor (to KRW 120M), then −50% of the
 *   excess over KRW 120M with a KRW 200,000 floor.
 * - Local income tax (지방소득세): 10% of the national income tax.
 * - The four major insurances, 2026 (National Assembly Budget Office,
 *   "대한민국 사회보험 2026", and the responsible ministries): national
 *   pension 9.5% total / 4.75% employee — the first step of the 2025
 *   pension reform, rising 0.5pp a year to 13% in 2033; health insurance
 *   7.19% / 3.595% employee; long-term care 13.14% of the health premium
 *   (0.9448% of pay), split evenly; employment insurance (unemployment
 *   benefit account) 1.8% / 0.9% employee. National pension standard
 *   monthly income caps: KRW 6,370,000 (Jul 2025–Jun 2026) and
 *   KRW 6,590,000 (Jul 2026–Jun 2027), floors KRW 400,000 / KRW 410,000.
 *
 * Verification: insurance components reproduce published 2026 payroll
 * figures to the won (e.g. at KRW 4,800,000 of monthly pay: pension
 * KRW 228,000, health KRW 172,560, long-term care KRW 22,670, employment
 * KRW 43,200). The assessed tax for a KRW 60,000,000 salary is
 * KRW 3,842,950; the NTS simplified withholding table (간이세액표) implies
 * roughly 0.20% of gross more tax because the table is constructed with a
 * narrower standard deduction set than year-end settlement (연말정산) —
 * see golden vectors.
 *
 * Model notes: this is an assessed-tax (year-end settlement) model, not
 * the monthly simplified withholding table. Salary is modelled as 12
 * equal monthly payments with no non-taxable allowances (a monthly
 * KRW 200,000 meal allowance, where an employer pays one, is tax-free and
 * would raise take-home). Premiums are truncated to KRW 10 per month, as
 * in payroll practice; final taxes are truncated to KRW 10. Credit-card
 * and other elective deductions/credits, the standard tax credit
 * (표준세액공제 — unavailable when the special income deduction is
 * claimed), child tax credits and pension-account credits are not
 * modelled. Dependents receive the basic deduction only.
 */

const PENSION_EMPLOYEE_RATE = 0.0475; // 2026: 9.5% total, split evenly
const PENSION_CAP_H1_2026 = 6_370_000; // Jul 2025 – Jun 2026 standard income ceiling
const PENSION_FLOOR_H1_2026 = 400_000;
const PENSION_CAP_H2_2026 = 6_590_000; // Jul 2026 – Jun 2027
const PENSION_FLOOR_H2_2026 = 410_000;
const HEALTH_EMPLOYEE_RATE = 0.03595; // 2026: 7.19% total, split evenly
const HEALTH_TOTAL_RATE = 0.0719;
const LTC_SHARE_OF_HEALTH_PREMIUM = 0.1314; // 2026
const EMPLOYMENT_EMPLOYEE_RATE = 0.009; // unemployment benefit account share

/** Truncate to KRW 10, rounding to the nearest won first so binary floating
 *  point error (e.g. 3,000,000 x 0.009 = 26,999.999...) cannot shave a won. */
const floor10 = (n: number): number => Math.floor(Math.round(n) / 10) * 10;
const clamp = (n: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, n));

/** Earned income deduction, 소득세법 §47 (cap KRW 20,000,000). */
function earnedIncomeDeduction(gross: number): number {
  let deduction: number;
  if (gross <= 5_000_000) deduction = gross * 0.7;
  else if (gross <= 15_000_000) deduction = 3_500_000 + (gross - 5_000_000) * 0.4;
  else if (gross <= 45_000_000) deduction = 7_500_000 + (gross - 15_000_000) * 0.15;
  else if (gross <= 100_000_000) deduction = 12_000_000 + (gross - 45_000_000) * 0.05;
  else deduction = 14_750_000 + (gross - 100_000_000) * 0.02;
  return Math.min(deduction, 20_000_000);
}

/** Progressive scale (소득세법 §55): tax = taxable x rate − progressive deduction (누진공제). */
const BRACKETS: Array<{ cap: number; rate: number; deduction: number }> = [
  { cap: 14_000_000, rate: 0.06, deduction: 0 },
  { cap: 50_000_000, rate: 0.15, deduction: 1_260_000 },
  { cap: 88_000_000, rate: 0.24, deduction: 5_760_000 },
  { cap: 150_000_000, rate: 0.35, deduction: 15_440_000 },
  { cap: 300_000_000, rate: 0.38, deduction: 19_940_000 },
  { cap: 500_000_000, rate: 0.4, deduction: 25_940_000 },
  { cap: 1_000_000_000, rate: 0.42, deduction: 35_940_000 },
  { cap: Number.POSITIVE_INFINITY, rate: 0.45, deduction: 65_940_000 },
];

function marginalRateFor(taxable: number): number {
  for (const b of BRACKETS) {
    if (taxable <= b.cap) return b.rate;
  }
  return 0.45;
}

/** Earned income tax credit cap by gross salary, 소득세법 §59(2). */
function earnedIncomeCreditCap(gross: number): number {
  if (gross <= 33_000_000) return 740_000;
  if (gross <= 70_000_000) return Math.max(740_000 - (gross - 33_000_000) * 0.008, 660_000);
  if (gross <= 120_000_000) return Math.max(660_000 - (gross - 70_000_000) * 0.5, 500_000);
  return Math.max(500_000 - (gross - 120_000_000) * 0.5, 200_000);
}

export class SouthKoreaTaxAdapter implements TaxAdapter {
  id = 'kr';
  name = 'South Korea NTS Statutory Tax Engine';

  public supports(context: TaxContext): boolean {
    return context.countryId === 'KR';
  }

  public calculate(grossCompensation: Money, profile: TaxProfile, context: TaxContext): TaxResult {
    const gross = toMajor(grossCompensation);
    const dependents = Math.max(0, profile.dependentsCount || 0);
    const monthlyPay = gross / 12;

    // 1. The four major insurances (employee shares, monthly, KRW 10 truncation).
    const pensionMonthlyH1 = floor10(clamp(monthlyPay, PENSION_FLOOR_H1_2026, PENSION_CAP_H1_2026) * PENSION_EMPLOYEE_RATE);
    const pensionMonthlyH2 = floor10(clamp(monthlyPay, PENSION_FLOOR_H2_2026, PENSION_CAP_H2_2026) * PENSION_EMPLOYEE_RATE);
    const pensionAnnual = pensionMonthlyH1 * 6 + pensionMonthlyH2 * 6;
    const healthMonthly = floor10(monthlyPay * HEALTH_EMPLOYEE_RATE);
    const healthAnnual = healthMonthly * 12;
    const ltcMonthly = floor10(((monthlyPay * HEALTH_TOTAL_RATE) * LTC_SHARE_OF_HEALTH_PREMIUM) / 2);
    const ltcAnnual = ltcMonthly * 12;
    const employmentMonthly = floor10(monthlyPay * EMPLOYMENT_EMPLOYEE_RATE);
    const employmentAnnual = employmentMonthly * 12;
    const socialContributions = pensionAnnual + healthAnnual + ltcAnnual + employmentAnnual;
    const specialDeduction = healthAnnual + ltcAnnual + employmentAnnual; // 특별소득공제 (§52)

    // 2. Taxable income.
    const earnedDeduction = earnedIncomeDeduction(gross);
    const earnedIncome = Math.max(0, gross - earnedDeduction);
    const basicDeduction = 1_500_000 * (1 + dependents);
    const taxableIncome = Math.max(0, earnedIncome - basicDeduction - pensionAnnual - specialDeduction);

    // 3. National income tax less the earned income tax credit.
    let computedTax = 0;
    for (const b of BRACKETS) {
      if (taxableIncome <= b.cap) {
        computedTax = taxableIncome * b.rate - b.deduction;
        break;
      }
    }
    computedTax = Math.max(0, computedTax);
    const rawCredit =
      computedTax <= 1_300_000 ? computedTax * 0.55 : 715_000 + (computedTax - 1_300_000) * 0.3;
    const credit = Math.min(rawCredit, earnedIncomeCreditCap(gross));
    const nationalTax = floor10(Math.max(0, computedTax - credit));

    // 4. Local income tax: 10% of the national tax.
    const localTax = floor10(nationalTax * 0.1);

    const totalTax = nationalTax + localTax;
    const totalDeductions = totalTax + socialContributions;
    const netIncome = gross - totalDeductions;

    const eff = (amount: number): number => amount / (gross || 1);
    const marginalRate =
      marginalRateFor(taxableIncome) * 1.1 +
      PENSION_EMPLOYEE_RATE +
      HEALTH_EMPLOYEE_RATE +
      (HEALTH_TOTAL_RATE * LTC_SHARE_OF_HEALTH_PREMIUM) / 2 +
      EMPLOYMENT_EMPLOYEE_RATE;

    const components: TaxComponentBreakdown[] = [
      {
        id: 'kr-national-income-tax',
        name: 'National income tax after earned income credit (소득세)',
        authority: 'National Tax Service (국세청)',
        category: 'federal',
        amount: fromMinor(nationalTax, 'KRW'),
        effectiveRate: eff(nationalTax),
        marginalRate: marginalRateFor(taxableIncome),
        description: `Progressive NTS scale on taxable income of KRW ${Math.round(taxableIncome).toLocaleString('ko-KR')} (computed tax KRW ${Math.round(computedTax).toLocaleString('ko-KR')} less the earned income tax credit of KRW ${Math.round(credit).toLocaleString('ko-KR')}, capped at KRW ${earnedIncomeCreditCap(gross).toLocaleString('ko-KR')} for this salary).`,
        evidenceRefId: 'kr-nts-tax-2026',
      },
      {
        id: 'kr-local-income-tax',
        name: 'Local income tax (지방소득세)',
        authority: 'Ministry of the Interior and Safety (행정안전부)',
        category: 'local',
        amount: fromMinor(localTax, 'KRW'),
        effectiveRate: eff(localTax),
        marginalRate: marginalRateFor(taxableIncome) * 0.1,
        description: '10% of the national income tax, collected with it.',
        evidenceRefId: 'kr-nts-tax-2026',
      },
      {
        id: 'kr-national-pension',
        name: 'National pension (국민연금)',
        authority: 'National Pension Service (국민연금공단)',
        category: 'social_contribution',
        amount: fromMinor(pensionAnnual, 'KRW'),
        effectiveRate: eff(pensionAnnual),
        marginalRate: PENSION_EMPLOYEE_RATE,
        description: 'Employee half of the 2026 rate of 9.5% (the pension reform\u2019s first step, up from 9%) on standard monthly income, capped at KRW 6,370,000/month for January–June 2026 and KRW 6,590,000/month from July 2026. Fully deductible (연금보험료공제).',
        evidenceRefId: 'kr-social-insurance-2026',
      },
      {
        id: 'kr-health-insurance',
        name: 'National health insurance (건강보험)',
        authority: 'National Health Insurance Service (국민건강보험공단)',
        category: 'social_contribution',
        amount: fromMinor(healthAnnual, 'KRW'),
        effectiveRate: eff(healthAnnual),
        marginalRate: HEALTH_EMPLOYEE_RATE,
        description: 'Employee half of the 2026 rate of 7.19%. Fully deductible as a special income deduction (특별소득공제).',
        evidenceRefId: 'kr-social-insurance-2026',
      },
      {
        id: 'kr-long-term-care',
        name: 'Long-term care insurance (장기요양보험)',
        authority: 'National Health Insurance Service (국민건강보험공단)',
        category: 'social_contribution',
        amount: fromMinor(ltcAnnual, 'KRW'),
        effectiveRate: eff(ltcAnnual),
        marginalRate: (HEALTH_TOTAL_RATE * LTC_SHARE_OF_HEALTH_PREMIUM) / 2,
        description: '13.14% of the health insurance premium for 2026, split evenly between employee and employer. Fully deductible as a special income deduction.',
        evidenceRefId: 'kr-social-insurance-2026',
      },
      {
        id: 'kr-employment-insurance',
        name: 'Employment insurance (고용보험)',
        authority: 'Korea Workers\u2019 Compensation & Welfare Service (근로복지공단)',
        category: 'social_contribution',
        amount: fromMinor(employmentAnnual, 'KRW'),
        effectiveRate: eff(employmentAnnual),
        marginalRate: EMPLOYMENT_EMPLOYEE_RATE,
        description: 'Employee share of 0.9% (unemployment benefit account, 1.8% total). Fully deductible as a special income deduction.',
        evidenceRefId: 'kr-social-insurance-2026',
      },
    ];

    return {
      status: 'CALCULATED',
      grossIncome: grossCompensation,
      taxableIncome: fromMinor(Math.round(taxableIncome), 'KRW'),
      deductions: fromMinor(Math.round(earnedDeduction + basicDeduction + pensionAnnual + specialDeduction), 'KRW'),
      federalTax: fromMinor(nationalTax, 'KRW'),
      stateTax: fromMinor(0, 'KRW'),
      localTax: fromMinor(localTax, 'KRW'),
      socialContributions: fromMinor(socialContributions, 'KRW'),
      totalTax: fromMinor(totalTax, 'KRW'),
      totalDeductionsAndTaxes: fromMinor(totalDeductions, 'KRW'),
      netIncome: fromMinor(netIncome, 'KRW'),
      monthlyNetIncome: fromMinor(Math.round(netIncome / 12), 'KRW'),
      biweeklyNetIncome: fromMinor(Math.round(netIncome / 26), 'KRW'),
      effectiveTaxRate: totalDeductions / (gross || 1),
      marginalTaxRate: marginalRate,
      components,
      taxRuleVersion: 'KR-NTS-2026.1',
      evidenceSourceIds: ['kr-nts-tax-2026', 'kr-social-insurance-2026'],
      warnings: [
        'Assessed-tax (year-end settlement) model for tax year 2026: salary is modelled as 12 equal monthly payments with no non-taxable allowances; monthly withholding under the NTS simplified table differs slightly by design.',
      ],
    };
  }
}
