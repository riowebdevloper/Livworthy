import { fromMinor, toMajor } from '../../../lib/money';
import { Money } from '../../../types/money';
import { TaxComponentBreakdown, TaxProfile, TaxResult } from '../../../types/tax';
import { TaxAdapter, TaxContext } from '../tax-adapter';

/**
 * Japan — NTA statutory salary engine (VERIFIED, tax year 2026 / 令和8年分).
 *
 * Sources (all Tier 1, verified 2026-12-05):
 * - Employment income deduction (給与所得控除) and basic deduction (基礎控除)
 *   for 2026/2027 as reformed by the FY2026 tax reform (the 年収の壁 package):
 *   NTA "令和8年4月源泉所得税の改正のあらまし" and Tax Answer No.1410 /
 *   No.1199. Employment deduction: ¥740,000 flat up to ¥2,200,000 of salary;
 *   then 30% + ¥80,000 (to ¥3.6M), 20% + ¥440,000 (to ¥6.6M),
 *   10% + ¥1,100,000 (to ¥8.5M), capped at ¥1,950,000. Basic deduction by
 *   total income: ¥1,040,000 (≤ ¥4.89M), ¥670,000 (≤ ¥6.55M), ¥620,000
 *   (≤ ¥23.5M), then ¥480,000 / ¥320,000 / ¥160,000 / ¥0.
 * - National income tax brackets and quick-calculation deductions:
 *   NTA Tax Answer No.2260 (5/10/20/23/33/40/45%), plus the 2.1%
 *   reconstruction special income tax (復興特別所得税, through 2037).
 * - Social insurance standard-remuneration grade tables (標準報酬月額):
 *   Japan Pension Service premium table, FY2026 edition (令和8年度版) —
 *   32 pension grades (¥88,000–¥650,000) and 50 health grades
 *   (¥58,000–¥1,390,000).
 * - Health insurance: Kyokai Kenpo (全国健康保険協会) Tokyo branch FY2026
 *   rate 9.85%, split evenly; long-term care (介護保険) 1.62% for the
 *   Category-2 insured (ages 40–64), split evenly; the new child &
 *   child-rearing support levy (子ども・子育て支援金) 0.23% from April
 *   2026, split evenly. Employees' pension: 18.3%, split evenly (9.15%).
 * - Employment insurance FY2026 (MHLW): general business employee share
 *   0.5% of actual wages.
 * - Resident tax (住民税, assessed on 2026 income in FY2027): income levy
 *   10% (municipal 6% + prefectural 4%; Tokyo levies the same total),
 *   basic deduction ¥430,000 (the FY2026 reform did NOT raise the resident
 *   basic deduction — Ministry of Internal Affairs and Communications
 *   reform outline), dependent deduction ¥330,000, the adjustment credit
 *   (調整控除, basic-deduction difference ¥50,000 per person), and the
 *   per-capita levy ¥4,000 plus the ¥1,000 forest environment tax.
 *
 * Verification: the engine reproduces two independent published worked
 * examples at component level (see golden vectors): the ¥6,000,000 Tokyo
 * case (social insurance ¥881,400, income tax ¥149,300, resident tax
 * ¥307,300 — net ¥4,662,000) and the ¥10,000,000 case (net ¥7,274,204
 * against a published rounded ¥7,270,000).
 *
 * Model notes: this is an assessed-tax model (final taxation), not the
 * monthly withholding table (which applies the reformed deductions only
 * at the December year-end adjustment). Salary is modelled as 12 equal
 * monthly payments with no bonuses; bonuses carry their own standard
 * bonus-amount (標準賞与額) premiums and are not modelled. Resident tax is
 * charged on the modelled year's income (in practice it is billed from
 * the following June). The employer-side childcare contribution
 * (子ども・子育て拠出金, 0.36%, employer only) is excluded. The income
 * adjustment deduction (所得金額調整控除) does not apply to the standard
 * single-filer case and is not modelled; spouse deductions are not
 * modelled. Dependents are treated as general dependants (扶養控除
 * ¥380,000 national / ¥330,000 resident each).
 */

const HEALTH_RATE_TOKYO = 0.0985; // Kyokai Kenpo Tokyo, FY2026
const LTC_RATE = 0.0162; // long-term care, ages 40-64, FY2026
const CHILD_SUPPORT_LEVY_RATE = 0.0023; // from April 2026
const PENSION_RATE = 0.183;
const EMPLOYMENT_INSURANCE_RATE = 0.005; // FY2026, general business, employee

/** Standard remuneration grades: [monthly grade (JPY), lower bound of monthly remuneration). */
const PENSION_GRADES: Array<[number, number]> = [
  [88000, 0], [98000, 93000], [104000, 101000], [110000, 107000], [118000, 114000],
  [126000, 122000], [134000, 130000], [142000, 138000], [150000, 146000], [160000, 155000],
  [170000, 165000], [180000, 175000], [190000, 185000], [200000, 195000], [220000, 210000],
  [240000, 230000], [260000, 250000], [280000, 270000], [300000, 290000], [320000, 310000],
  [340000, 330000], [360000, 350000], [380000, 370000], [410000, 395000], [440000, 425000],
  [470000, 455000], [500000, 485000], [530000, 515000], [560000, 545000], [590000, 575000],
  [620000, 605000], [650000, 635000],
];

const HEALTH_GRADES: Array<[number, number]> = [
  [58000, 0], [68000, 63000], [78000, 73000], [88000, 83000], [98000, 93000],
  [104000, 101000], [110000, 107000], [118000, 114000], [126000, 122000], [134000, 130000],
  [142000, 138000], [150000, 146000], [160000, 155000], [170000, 165000], [180000, 175000],
  [190000, 185000], [200000, 195000], [220000, 210000], [240000, 230000], [260000, 250000],
  [280000, 270000], [300000, 290000], [320000, 310000], [340000, 330000], [360000, 350000],
  [380000, 370000], [410000, 395000], [440000, 425000], [470000, 455000], [500000, 485000],
  [530000, 515000], [560000, 545000], [590000, 575000], [620000, 605000], [650000, 635000],
  [680000, 665000], [710000, 695000], [750000, 730000], [790000, 770000], [830000, 810000],
  [880000, 855000], [930000, 905000], [980000, 955000], [1030000, 1005000], [1090000, 1055000],
  [1150000, 1115000], [1210000, 1175000], [1270000, 1240000], [1330000, 1300000], [1390000, 1365000],
];

function gradeFor(grades: Array<[number, number]>, monthlyRemuneration: number): number {
  let grade = grades[0][0];
  for (const [g, lower] of grades) {
    if (monthlyRemuneration >= lower) grade = g;
  }
  return grade;
}

/** Employment income deduction, 2026/2027 schedule (NTA No.1410 as reformed). */
function employmentIncomeDeduction(gross: number): number {
  if (gross <= 2_200_000) return 740_000;
  if (gross <= 3_600_000) return gross * 0.3 + 80_000;
  if (gross <= 6_600_000) return gross * 0.2 + 440_000;
  if (gross <= 8_500_000) return gross * 0.1 + 1_100_000;
  return 1_950_000;
}

/** National basic deduction by total income, 2026/2027 (NTA No.1199 as reformed). */
function nationalBasicDeduction(totalIncome: number): number {
  if (totalIncome <= 4_890_000) return 1_040_000;
  if (totalIncome <= 6_550_000) return 670_000;
  if (totalIncome <= 23_500_000) return 620_000;
  if (totalIncome <= 24_000_000) return 480_000;
  if (totalIncome <= 24_500_000) return 320_000;
  if (totalIncome <= 25_000_000) return 160_000;
  return 0;
}

/** Resident-tax basic deduction by total income (unchanged by the FY2026 reform). */
function residentBasicDeduction(totalIncome: number): number {
  if (totalIncome <= 24_000_000) return 430_000;
  if (totalIncome <= 24_500_000) return 290_000;
  if (totalIncome <= 25_000_000) return 150_000;
  return 0;
}

const NATIONAL_BRACKETS: Array<{ cap: number; rate: number; deduction: number }> = [
  { cap: 1_949_000, rate: 0.05, deduction: 0 },
  { cap: 3_299_000, rate: 0.1, deduction: 97_500 },
  { cap: 6_949_000, rate: 0.2, deduction: 427_500 },
  { cap: 8_999_000, rate: 0.23, deduction: 636_000 },
  { cap: 17_999_000, rate: 0.33, deduction: 1_536_000 },
  { cap: 39_999_000, rate: 0.4, deduction: 2_796_000 },
  { cap: Number.POSITIVE_INFINITY, rate: 0.45, deduction: 4_796_000 },
];

function nationalMarginalRate(taxable: number): number {
  for (const b of NATIONAL_BRACKETS) {
    if (taxable <= b.cap) return b.rate;
  }
  return 0.45;
}

const floor1000 = (n: number): number => Math.floor(n / 1000) * 1000;
const floor100 = (n: number): number => Math.floor(n / 100) * 100;

export class JapanTaxAdapter implements TaxAdapter {
  id = 'jp';
  name = 'Japan NTA Statutory Tax Engine';

  public supports(context: TaxContext): boolean {
    return context.countryId === 'JP';
  }

  public calculate(grossCompensation: Money, profile: TaxProfile, context: TaxContext): TaxResult {
    const gross = toMajor(grossCompensation);
    const dependents = Math.max(0, profile.dependentsCount || 0);
    const paysLtc = profile.longTermCareInsurance === true;

    // 1. Social insurance on standard remuneration grades (monthly x 12).
    const monthlyPay = gross / 12;
    const healthGrade = gradeFor(HEALTH_GRADES, monthlyPay);
    const pensionGrade = gradeFor(PENSION_GRADES, monthlyPay);
    const healthMonthly = Math.round((healthGrade * HEALTH_RATE_TOKYO) / 2);
    const levyMonthly = Math.round((healthGrade * CHILD_SUPPORT_LEVY_RATE) / 2);
    const ltcMonthly = paysLtc ? Math.round((healthGrade * LTC_RATE) / 2) : 0;
    const pensionMonthly = Math.round((pensionGrade * PENSION_RATE) / 2);
    const healthAnnual = healthMonthly * 12;
    const levyAnnual = levyMonthly * 12;
    const ltcAnnual = ltcMonthly * 12;
    const pensionAnnual = pensionMonthly * 12;
    const employmentAnnual = Math.round(gross * EMPLOYMENT_INSURANCE_RATE);
    const socialContributions = healthAnnual + levyAnnual + ltcAnnual + pensionAnnual + employmentAnnual;

    // 2. Employment income (給与所得) after the employment income deduction.
    const employmentDeduction = employmentIncomeDeduction(gross);
    const employmentIncome = Math.max(0, gross - employmentDeduction);

    // 3. National income tax (+ reconstruction surtax).
    const nationalBasic = nationalBasicDeduction(employmentIncome);
    const dependentDeductionNational = dependents * 380_000;
    const nationalTaxable = floor1000(
      Math.max(0, employmentIncome - nationalBasic - dependentDeductionNational - socialContributions),
    );
    let incomeTax = 0;
    for (const b of NATIONAL_BRACKETS) {
      if (nationalTaxable <= b.cap) {
        incomeTax = nationalTaxable * b.rate - b.deduction;
        break;
      }
    }
    incomeTax = floor100(incomeTax * 1.021); // + 2.1% reconstruction special income tax

    // 4. Resident tax (income levy 10% + adjustment credit + per-capita levy).
    const residentBasic = residentBasicDeduction(employmentIncome);
    const dependentDeductionResident = dependents * 330_000;
    const residentTaxable = floor1000(
      Math.max(0, employmentIncome - residentBasic - dependentDeductionResident - socialContributions),
    );
    let residentIncomeLevy = 0;
    let adjustmentCredit = 0;
    let perCapitaLevy = 0;
    if (employmentIncome > 450_000) {
      residentIncomeLevy = floor100(residentTaxable * 0.1);
      if (employmentIncome <= 25_000_000) {
        const differenceTotal = 50_000 * (1 + dependents);
        adjustmentCredit =
          residentTaxable <= 2_000_000
            ? Math.min(differenceTotal, residentTaxable) * 0.05
            : Math.max(differenceTotal - (residentTaxable - 2_000_000), 50_000) * 0.05;
      }
      perCapitaLevy = 5_000; // ¥4,000 per-capita levy + ¥1,000 forest environment tax
    }
    const residentTax = Math.max(0, residentIncomeLevy - adjustmentCredit) + perCapitaLevy;

    const totalTax = incomeTax + residentTax;
    const totalDeductions = totalTax + socialContributions;
    const netIncome = gross - totalDeductions;

    const eff = (amount: number): number => amount / (gross || 1);
    const socialMarginal =
      HEALTH_RATE_TOKYO / 2 +
      CHILD_SUPPORT_LEVY_RATE / 2 +
      (paysLtc ? LTC_RATE / 2 : 0) +
      PENSION_RATE / 2 +
      EMPLOYMENT_INSURANCE_RATE;
    const marginalRate = nationalMarginalRate(nationalTaxable) * 1.021 + 0.1 + socialMarginal;

    const components: TaxComponentBreakdown[] = [
      {
        id: 'jp-national-income-tax',
        name: 'National income tax incl. reconstruction surtax (所得税・復興特別所得税)',
        authority: 'National Tax Agency (国税庁)',
        category: 'federal',
        amount: fromMinor(incomeTax, 'JPY'),
        effectiveRate: eff(incomeTax),
        marginalRate: nationalMarginalRate(nationalTaxable) * 1.021,
        description: `Progressive NTA scale (No.2260) on taxable income of JPY ${nationalTaxable.toLocaleString('ja-JP')} after the 2026 basic deduction of JPY ${nationalBasic.toLocaleString('ja-JP')}, dependent deductions of JPY ${dependentDeductionNational.toLocaleString('ja-JP')} and the social insurance deduction; includes the 2.1% reconstruction special income tax.`,
        evidenceRefId: 'jp-nta-tax-2026',
      },
      {
        id: 'jp-resident-tax',
        name: 'Resident tax — income levy (住民税 所得割)',
        authority: 'Ministry of Internal Affairs and Communications (総務省) / Tokyo Metropolitan Government',
        category: 'local',
        amount: fromMinor(Math.max(0, residentIncomeLevy - adjustmentCredit), 'JPY'),
        effectiveRate: eff(Math.max(0, residentIncomeLevy - adjustmentCredit)),
        marginalRate: 0.1,
        description: `10% of resident taxable income of JPY ${residentTaxable.toLocaleString('ja-JP')} (resident basic deduction JPY ${residentBasic.toLocaleString('ja-JP')}), less the adjustment credit (調整控除) of JPY ${adjustmentCredit.toLocaleString('ja-JP')}. Assessed on this year's income; billed from the following June.`,
        evidenceRefId: 'jp-resident-tax-2026',
      },
      {
        id: 'jp-per-capita-levy',
        name: 'Resident tax — per-capita levy & forest environment tax (均等割・森林環境税)',
        authority: 'Ministry of Internal Affairs and Communications (総務省)',
        category: 'local',
        amount: fromMinor(perCapitaLevy, 'JPY'),
        effectiveRate: eff(perCapitaLevy),
        description: 'Flat JPY 4,000 per-capita levy (municipal JPY 3,000 + prefectural JPY 1,000) plus the JPY 1,000 national forest environment tax collected with it.',
        evidenceRefId: 'jp-resident-tax-2026',
      },
      {
        id: 'jp-health-insurance',
        name: 'Health insurance — Kyokai Kenpo Tokyo (健康保険)',
        authority: 'Japan Health Insurance Association (全国健康保険協会)',
        category: 'social_contribution',
        amount: fromMinor(healthAnnual, 'JPY'),
        effectiveRate: eff(healthAnnual),
        marginalRate: HEALTH_RATE_TOKYO / 2,
        description: `Employee half of the FY2026 Tokyo rate of 9.85% on a standard monthly remuneration of JPY ${healthGrade.toLocaleString('ja-JP')}. Rates vary by prefecture; Tokyo is modelled.`,
        evidenceRefId: 'jp-kyokai-kenpo-2026',
      },
      {
        id: 'jp-child-support-levy',
        name: 'Child & child-rearing support levy (子ども・子育て支援金)',
        authority: 'Japan Health Insurance Association (全国健康保険協会)',
        category: 'social_contribution',
        amount: fromMinor(levyAnnual, 'JPY'),
        effectiveRate: eff(levyAnnual),
        marginalRate: CHILD_SUPPORT_LEVY_RATE / 2,
        description: 'Employee half of the 0.23% levy collected with health insurance from April 2026 on the health standard remuneration.',
        evidenceRefId: 'jp-kyokai-kenpo-2026',
      },
      {
        id: 'jp-employees-pension',
        name: "Employees' pension insurance (厚生年金保険)",
        authority: 'Japan Pension Service (日本年金機構)',
        category: 'social_contribution',
        amount: fromMinor(pensionAnnual, 'JPY'),
        effectiveRate: eff(pensionAnnual),
        marginalRate: PENSION_RATE / 2,
        description: `Employee half of the 18.3% premium on a standard monthly remuneration of JPY ${pensionGrade.toLocaleString('ja-JP')} (FY2026 grade table; top grade JPY 650,000).`,
        evidenceRefId: 'jp-nenkin-2026',
      },
      {
        id: 'jp-employment-insurance',
        name: 'Employment insurance (雇用保険)',
        authority: 'Ministry of Health, Labour and Welfare (厚生労働省)',
        category: 'social_contribution',
        amount: fromMinor(employmentAnnual, 'JPY'),
        effectiveRate: eff(employmentAnnual),
        marginalRate: EMPLOYMENT_INSURANCE_RATE,
        description: 'Employee share of 0.5% of actual wages for general businesses, FY2026 premium rates.',
        evidenceRefId: 'jp-mhlw-employment-2026',
      },
    ];

    if (paysLtc) {
      components.push({
        id: 'jp-long-term-care',
        name: 'Long-term care insurance (介護保険)',
        authority: 'Japan Health Insurance Association (全国健康保険協会)',
        category: 'social_contribution',
        amount: fromMinor(ltcAnnual, 'JPY'),
        effectiveRate: eff(ltcAnnual),
        marginalRate: LTC_RATE / 2,
        description: 'Employee half of the FY2026 long-term care rate of 1.62% on the health standard remuneration; applies to the Category-2 insured (ages 40–64).',
        evidenceRefId: 'jp-kyokai-kenpo-2026',
      });
    }

    return {
      status: 'CALCULATED',
      grossIncome: grossCompensation,
      taxableIncome: fromMinor(nationalTaxable, 'JPY'),
      deductions: fromMinor(employmentDeduction + nationalBasic + dependentDeductionNational + socialContributions, 'JPY'),
      federalTax: fromMinor(incomeTax, 'JPY'),
      stateTax: fromMinor(0, 'JPY'),
      localTax: fromMinor(residentTax, 'JPY'),
      socialContributions: fromMinor(socialContributions, 'JPY'),
      totalTax: fromMinor(totalTax, 'JPY'),
      totalDeductionsAndTaxes: fromMinor(totalDeductions, 'JPY'),
      netIncome: fromMinor(netIncome, 'JPY'),
      monthlyNetIncome: fromMinor(Math.round(netIncome / 12), 'JPY'),
      biweeklyNetIncome: fromMinor(Math.round(netIncome / 26), 'JPY'),
      effectiveTaxRate: totalDeductions / (gross || 1),
      marginalTaxRate: marginalRate,
      components,
      taxRuleVersion: 'JP-NTA-2026.1',
      evidenceSourceIds: [
        'jp-nta-tax-2026',
        'jp-resident-tax-2026',
        'jp-kyokai-kenpo-2026',
        'jp-nenkin-2026',
        'jp-mhlw-employment-2026',
      ],
      warnings: [
        'Assessed-tax model for tax year 2026: resident tax is charged on the modelled year\u2019s income (billed from the following June in practice), and salary is modelled as 12 equal monthly payments without bonuses.',
      ],
    };
  }
}
