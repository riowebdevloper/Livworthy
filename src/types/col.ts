import { CurrencyCode, Money } from './money';

export type HousingType = 'studio' | '1-bedroom' | '2-bedroom' | '3-bedroom';
export type AreaType = 'budget' | 'typical' | 'premium';
export type TransportMode = 'public_transit' | 'car' | 'transit_and_rideshare' | 'walking_biking';
export type LifestyleLevel = 'essential' | 'moderate' | 'comfortable';

export interface HouseholdProfile {
  adults: number;
  children: number;
  housingType: HousingType;
  areaType: AreaType;
  transportMode: TransportMode;
  carsCount: number;
  lifestyleLevel: LifestyleLevel;
  preset: 'single' | 'couple' | 'family' | 'custom';
}

export interface CostEstimateItem {
  id: string;
  category: 'housing' | 'food' | 'utilities' | 'transport' | 'healthcare' | 'family' | 'lifestyle' | 'other';
  label: string;
  monthlyEstimate: Money;
  monthlyLow: Money;
  monthlyHigh: Money;
  annualEstimate: Money;
  isOverridden?: boolean;
  confidence: 'High' | 'Moderate' | 'Low';
  sourceDate: string;
  observationPeriod?: string;
  evidenceSourceId: string;
  notes?: string;
}

export interface CostCategorySummary {
  category: 'housing' | 'food' | 'utilities' | 'transport' | 'healthcare' | 'family' | 'lifestyle' | 'other';
  label: string;
  monthlyTotal: Money;
  annualTotal: Money;
  items: CostEstimateItem[];
}

export interface ColOverrides {
  actualRentMonthlyMinor?: number;
  actualHealthcareMonthlyMinor?: number;
  actualTransportMonthlyMinor?: number;
}

export type DataFreshnessStatus = 'CURRENT' | 'AGING' | 'STALE' | 'UNKNOWN';

export interface CostOfLivingResult {
  /** 'UNAVAILABLE' when the city has no local benchmark — all money fields are
   * zero and must not be presented as estimates (audit fix 7 Dec 2026: the
   * engine previously substituted New York's basket for 24 cities). */
  status: 'AVAILABLE' | 'UNAVAILABLE';
  unavailableReason?: string;
  monthlyTotal: Money;
  annualTotal: Money;
  monthlyWithRent: Money;
  monthlyWithoutRent: Money;
  categories: CostCategorySummary[];
  housingMonthly: Money;
  essentialMonthly: Money;
  discretionaryMonthly: Money;
  confidenceScore: 'High-confidence estimate' | 'Moderate data coverage' | 'Limited local data' | 'Unavailable — no local benchmark';
  evidenceSourceIds: string[];
  datasetVersion: string;
  benchmarkSourceDate: string;
  dataFreshness: DataFreshnessStatus;
  assumptionsSummary: string;
}
