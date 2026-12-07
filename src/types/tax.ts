import { CurrencyCode, Money } from './money';

export type FilingStatus = 'single' | 'married_filing_jointly' | 'head_of_household';

export interface TaxProfile {
  filingStatus: FilingStatus;
  dependentsCount: number;
  taxYear: number;
  pensionContributionMinor?: number; // Pre-tax 401k/IRA/pension
  healthDeductionMinor?: number; // Pre-tax healthcare premium
  /**
   * Netherlands only: opt-in expatregeling (30% ruling). When true, the NL
   * adapter treats up to 30% of salary as a tax-free allowance, subject to
   * the Belastingdienst salary norm and the WNT cap for the modeled year.
   * Only meaningful when the employee holds a valid Belastingdienst
   * decision (beschikking); eligibility itself is not adjudicated here.
   */
  thirtyPercentRuling?: boolean;
  /**
   * Finland only: home municipality for the municipal income tax
   * (kunnallisvero). Keys match the FI adapter's verified 2026
   * municipality table (Vero decision VH/6585/00.01.00/2025); the city
   * selection normally supplies it (Helsinki is the default).
   */
  municipalityId?: string;
  /**
   * Finland only: opt-in church tax (kirkollisvero). Church tax is levied
   * only on members of the Evangelical Lutheran or Orthodox church, at the
   * parish rate of the home municipality (2026 mainland range: 1.00–2.00%
   * Lutheran, 1.75–2.25% Orthodox). Defaults to the Evangelical Lutheran
   * parish rate unless `churchAffiliation` says otherwise.
   */
  churchTax?: boolean;
  /** Finland only: which national church's parish rate applies when `churchTax` is on. */
  churchAffiliation?: 'lutheran' | 'orthodox';
  /**
   * Japan only: long-term care insurance (介護保険) applies. In Japan the
   * Category-2 insured (ages 40–64) pay the Kyokai Kenpo long-term care
   * premium (1.62% for FY2026, split evenly with the employer) on top of
   * health insurance; employees under 40 do not. Defaults to false
   * (under-40 standard case).
   */
  longTermCareInsurance?: boolean;
  /**
   * Spain only: number of salary payments per year (pagas). Spanish
   * employment contracts pay either 12 monthly payments or 14 (12 monthly
   * plus extra payments in June/July and December). The annual tax result
   * is identical either way; the field only drives the per-payment
   * take-home figure (TaxResult.netPerPayPeriod). Defaults to 12.
   */
  pagas?: 12 | 14;
  /**
   * Singapore only: employee is a Singapore Citizen or Permanent Resident
   * (3rd year+) and pays mandatory CPF contributions. When true, the SG
   * adapter deducts employee CPF (20% of Ordinary Wages up to the OW
   * ceiling, age ≤55) and claims CPF Relief + Earned Income Relief.
   * Defaults to false = Employment Pass expatriate basis (no CPF), which
   * the result labels explicitly. Added 7 Dec 2026 (calculator audit:
   * CPF was omitted and one page falsely claimed it was computed).
   */
  singaporeCitizenPr?: boolean;
}

export interface TaxBracket {
  rate: number; // e.g. 0.10, 0.22, 0.37
  thresholdMinor: number; // Bracket starts at this income
  capMinor?: number; // Optional upper limit for bracket
}

export interface TaxComponentBreakdown {
  id: string;
  name: string;
  authority: string;
  category: 'federal' | 'state' | 'local' | 'social_contribution';
  amount: Money;
  effectiveRate: number;
  marginalRate?: number;
  description?: string;
  evidenceRefId: string;
}

export type TaxCalculationStatus = 'CALCULATED' | 'TAX_CALCULATION_UNAVAILABLE';

export interface TaxResult {
  status?: TaxCalculationStatus;
  grossIncome: Money;
  taxableIncome: Money;
  deductions: Money;
  federalTax: Money;
  stateTax: Money;
  localTax: Money;
  socialContributions: Money; // FICA / NI / CPP / Super / GOSI
  totalTax: Money; // All income taxes
  totalDeductionsAndTaxes: Money; // Total taken before pay check
  netIncome: Money; // Take-home pay
  monthlyNetIncome: Money;
  biweeklyNetIncome: Money;
  /** Spain only: number of salary payments per year the result was modeled with (12 or 14 pagas). */
  payPeriodsPerYear?: number;
  /** Spain only: take-home pay per payment (annual net / payPeriodsPerYear). */
  netPerPayPeriod?: Money;
  effectiveTaxRate: number; // (totalTax + socialContributions) / grossIncome
  marginalTaxRate: number; // combined top bracket
  components: TaxComponentBreakdown[];
  taxRuleVersion: string;
  evidenceSourceIds: string[];
  warnings?: string[];
  unsupportedExplanation?: string;
}
