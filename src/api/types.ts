import { CurrencyCode, Money } from '../types/money';
import { HouseholdProfile, CostOfLivingResult } from '../types/col';
import { LivWorthCalculationOutcome, LivWorthScenario } from '../types/scenario';
import { TaxResult, FilingStatus } from '../types/tax';
import { ComparisonResult, RelocationProfile } from '../engines/calculator-core/compare';
import { SalaryNeededResult } from '../engines/calculator-core/salary-needed';

export interface ApiSuccessResponse<T> {
  success: boolean;
  data: T;
  scenarioId?: string;
  resultId?: string;
  calculatedAt?: string;
  verificationStatus?: 'VERIFIED' | 'LIMITED' | 'PROVISIONAL' | 'UNSUPPORTED';
  isStatutorilyVerified?: boolean;
  notes?: string;
}

export interface ApiErrorResponse {
  error: string;
  message: string;
  retryAfterSeconds?: number;
  statusCode?: number;
}

export interface CalculateSalaryWorthRequest {
  scenario: LivWorthScenario;
}

export interface CalculateSalaryNeededRequest {
  scenario: LivWorthScenario;
  targetSavingsMonthlyMinor: number;
}

export interface CalculateSalaryAfterTaxRequest {
  grossSalaryMinor: number;
  currency: CurrencyCode;
  countryId: string;
  regionId?: string;
  cityId?: string;
  taxJurisdictionId?: string;
  filingStatus?: FilingStatus;
  dependentsCount?: number;
  taxYear?: number;
  /** Netherlands only: opt-in expatregeling (30% ruling) toggle. */
  thirtyPercentRuling?: boolean;
  /** Spain only: number of salary payments per year (12 or 14 pagas). */
  pagas?: 12 | 14;
  /** Finland only: home municipality for the municipal income tax. */
  municipalityId?: string;
  /** Finland only: opt-in church tax (members of the national churches only). */
  churchTax?: boolean;
  /** Singapore only: citizen/PR CPF basis toggle. */
  singaporeCitizenPr?: boolean;
}

export interface CalculateCostOfLivingRequest {
  cityId: string;
  household: HouseholdProfile;
  overrides?: {
    actualRentMonthlyMinor?: number;
    actualGroceriesMonthlyMinor?: number;
    actualTransitMonthlyMinor?: number;
  };
}

export interface CompareRequest {
  scenarioA: LivWorthScenario;
  scenarioB: LivWorthScenario;
  displayCurrency?: CurrencyCode;
  relocationB?: RelocationProfile;
}
