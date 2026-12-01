import { z } from 'zod';
import { COUNTRIES, CITIES } from '../../data/locations';
import { CITY_COL_BENCHMARKS } from '../../data/city-benchmarks';
import { EVIDENCE_SOURCES } from '../../data/evidence-registry';
import { CostOfLivingEngine, classifyDataFreshness } from '../col/col-engine';
import type { FxSnapshot, FxSnapshotStatus } from '../fx/fx-service';
import { convertMoney } from '../../lib/fx';
import { createMoney, toMajor } from '../../lib/money';
import { CurrencyCode } from '../../types/money';
import { AreaType, DataFreshnessStatus, HousingType, LifestyleLevel, TransportMode } from '../../types/col';
import { EvidenceSource } from '../../types/evidence';
import {
  CountryRetirementRegulatoryProfile,
  getCountryRegulatoryProfile,
} from '../../data/retire-abroad-regulatory';

export const RETIRE_ABROAD_STORAGE_KEY = 'livworthy_retire_abroad_v1';
export const RETIRE_ABROAD_SCHEMA_VERSION = 1;

export type RetireAbroadCostCategoryId =
  | 'housing'
  | 'food'
  | 'utilities'
  | 'transport'
  | 'healthcare'
  | 'lifestyle'
  | 'insurance'
  | 'visa_admin'
  | 'misc';

export type CategoryDataOrigin = 'dataset_benchmark' | 'user_override' | 'unavailable';

export interface RetireAbroadCategoryRow {
  categoryId: RetireAbroadCostCategoryId;
  originMonthlyNative: number | null;
  originMonthlyDisplay: number | null;
  originDataOrigin: CategoryDataOrigin;
  destinationMonthlyNative: number | null;
  destinationMonthlyDisplay: number | null;
  destinationDataOrigin: CategoryDataOrigin;
  monthlyDifferenceDisplay: number | null;
  percentDifference: number | null;
  sourceName?: string;
  sourceUrl?: string;
  observationPeriod?: string;
  lastVerifiedDate?: string;
  statisticType?: string;
}

export interface RetireAbroadInputs {
  scenarioName: string;
  originCountryId: string;
  originCityId: string;
  destinationCountryId: string;
  destinationCityId: string;
  householdAdults: number;
  housingType: HousingType;
  areaType: AreaType;
  lifestyleLevel: LifestyleLevel;
  transportMode: TransportMode;
  displayCurrencyMode: 'origin' | 'destination' | 'USD';
  fxMode: 'live' | 'manual';
  manualOriginToDestRate: number | null;
  monthlyGrossPensionOrigin: number;
  effectiveAbroadTaxPct: number;
  retirementCorpusOrigin: number;
  expectedPortfolioReturnPct: number;
  safeWithdrawalRatePct: number;
  contingencyBufferPct: number;
  oneTimeRelocationCostOrigin: number;
  destinationCategoryOverrides: Partial<Record<RetireAbroadCostCategoryId, number | null>>;
}

export interface RetireAbroadSavedComparison {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  inputs: RetireAbroadInputs;
  snapshotSummary: {
    originCityName: string;
    destinationCityName: string;
    displayCurrency: CurrencyCode;
    destinationMonthlyWithBufferDisplay: number | null;
    monthlySurplusOrDeficitDisplay: number | null;
    verdict: 'surplus' | 'tight' | 'shortfall' | 'incomplete_data';
  };
}

export interface RetireAbroadStoreState {
  schemaVersion: number;
  updatedAt: string;
  activeInputs: RetireAbroadInputs;
  savedComparisons: RetireAbroadSavedComparison[];
}

export interface RetireAbroadCalculationResult {
  originCountryName: string;
  originCityName: string;
  originCurrency: CurrencyCode;
  destinationCountryName: string;
  destinationCityName: string;
  destinationCurrency: CurrencyCode;
  displayCurrency: CurrencyCode;
  originBenchmarkAvailable: boolean;
  destinationBenchmarkAvailable: boolean;
  originDataFreshness: DataFreshnessStatus | 'UNAVAILABLE';
  destinationDataFreshness: DataFreshnessStatus | 'UNAVAILABLE';
  originBenchmarkDate: string | null;
  destinationBenchmarkDate: string | null;
  fxStatus: FxSnapshotStatus | 'MANUAL';
  fxAvailableForPair: boolean;
  effectiveOriginToDestRate: number | null;
  effectiveDestToOriginRate: number | null;
  fxProvider: string | null;
  fxTimestamp: string | null;
  rows: RetireAbroadCategoryRow[];
  hasAllDestinationCoreCategories: boolean;
  originMonthlyTotalDisplay: number | null;
  destinationMonthlyBaseDisplay: number | null;
  destinationMonthlyBaseDestCurrency: number | null;
  destinationMonthlyBufferDisplay: number;
  destinationMonthlyWithBufferDisplay: number | null;
  destinationAnnualWithBufferDisplay: number | null;
  monthlyCostDifferenceDisplay: number | null;
  costDifferencePct: number | null;
  monthlyNetPensionDisplay: number | null;
  monthlyPortfolioDrawAtSwrDisplay: number | null;
  totalMonthlySustainableBudgetDisplay: number | null;
  monthlySurplusOrDeficitDisplay: number | null;
  corpusRequiredAtSwrDisplay: number | null;
  investableCorpusAfterRelocationDisplay: number | null;
  estimatedRunwayYears: number | null;
  isSelfSustaining: boolean;
  verdict: 'surplus' | 'tight' | 'shortfall' | 'incomplete_data';
  regulatoryProfile: CountryRetirementRegulatoryProfile;
  verifiedSources: EvidenceSource[];
}

export const CORE_BENCHMARK_CATEGORIES: RetireAbroadCostCategoryId[] = [
  'housing',
  'food',
  'utilities',
  'transport',
  'healthcare',
  'lifestyle',
];

export const OPTIONAL_RETIREMENT_CATEGORIES: RetireAbroadCostCategoryId[] = [
  'insurance',
  'visa_admin',
  'misc',
];

export const ALL_RETIRE_ABROAD_CATEGORIES: RetireAbroadCostCategoryId[] = [
  ...CORE_BENCHMARK_CATEGORIES,
  ...OPTIONAL_RETIREMENT_CATEGORIES,
];

export function isCityBenchmarkAvailable(cityId: string): boolean {
  return Boolean(CITY_COL_BENCHMARKS[cityId]);
}

export function getCitiesForCountry(countryId: string) {
  return Object.values(CITIES)
    .filter((c) => c.countryId === countryId)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getSortedCountries() {
  return Object.values(COUNTRIES).sort((a, b) => {
    const aHasCity = Object.values(CITIES).some((c) => c.countryId === a.id && Boolean(CITY_COL_BENCHMARKS[c.id]));
    const bHasCity = Object.values(CITIES).some((c) => c.countryId === b.id && Boolean(CITY_COL_BENCHMARKS[c.id]));
    if (aHasCity !== bHasCity) return aHasCity ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
}

export function createDefaultRetireAbroadInputs(): RetireAbroadInputs {
  return {
    scenarioName: 'New York to Madrid Retirement Plan',
    originCountryId: 'US',
    originCityId: 'nyc',
    destinationCountryId: 'ES',
    destinationCityId: 'madrid',
    householdAdults: 2,
    housingType: '2-bedroom',
    areaType: 'typical',
    lifestyleLevel: 'moderate',
    transportMode: 'public_transit',
    displayCurrencyMode: 'origin',
    fxMode: 'live',
    manualOriginToDestRate: null,
    monthlyGrossPensionOrigin: 4800,
    effectiveAbroadTaxPct: 12,
    retirementCorpusOrigin: 850000,
    expectedPortfolioReturnPct: 5.0,
    safeWithdrawalRatePct: 4.0,
    contingencyBufferPct: 10,
    oneTimeRelocationCostOrigin: 12000,
    destinationCategoryOverrides: {},
  };
}

export function createDefaultRetireAbroadStore(): RetireAbroadStoreState {
  return {
    schemaVersion: RETIRE_ABROAD_SCHEMA_VERSION,
    updatedAt: new Date().toISOString(),
    activeInputs: createDefaultRetireAbroadInputs(),
    savedComparisons: [],
  };
}

function getCategoryMapFromCol(cityId: string, inputs: RetireAbroadInputs): {
  available: boolean;
  currency: CurrencyCode;
  sourceDate: string | null;
  freshness: DataFreshnessStatus | 'UNAVAILABLE';
  valuesMajor: Partial<Record<RetireAbroadCostCategoryId, number>>;
  metadata: Partial<
    Record<
      RetireAbroadCostCategoryId,
      {
        sourceId?: string;
        observationPeriod?: string;
        lastVerifiedDate?: string;
        statisticType?: string;
      }
    >
  >;
} {
  const city = CITIES[cityId];
  const fallbackCurrency: CurrencyCode = city?.currency || 'USD';
  const benchmark = CITY_COL_BENCHMARKS[cityId];
  if (!benchmark) {
    return {
      available: false,
      currency: fallbackCurrency,
      sourceDate: null,
      freshness: 'UNAVAILABLE',
      valuesMajor: {},
      metadata: {},
    };
  }

  const colResult = CostOfLivingEngine.calculate(cityId, {
    adults: Math.max(1, Math.min(4, Math.round(inputs.householdAdults || 1))),
    children: 0,
    housingType: inputs.housingType,
    areaType: inputs.areaType,
    transportMode: inputs.transportMode,
    carsCount: inputs.transportMode === 'car' ? 1 : 0,
    lifestyleLevel: inputs.lifestyleLevel,
    preset: inputs.householdAdults >= 2 ? 'couple' : 'single',
  });

  const valuesMajor: Partial<Record<RetireAbroadCostCategoryId, number>> = {};
  const metadata: Partial<
    Record<
      RetireAbroadCostCategoryId,
      {
        sourceId?: string;
        observationPeriod?: string;
        lastVerifiedDate?: string;
        statisticType?: string;
      }
    >
  > = {};

  for (const cat of colResult.categories) {
    const key = cat.category as RetireAbroadCostCategoryId;
    if (CORE_BENCHMARK_CATEGORIES.includes(key)) {
      valuesMajor[key] = toMajor(cat.monthlyTotal);
      const firstItem = cat.items[0];
      const benchMeta =
        benchmark.metadata?.[key as keyof NonNullable<typeof benchmark.metadata>];
      metadata[key] = {
        sourceId: benchMeta?.sourceId || firstItem?.evidenceSourceId,
        observationPeriod: benchMeta?.observationPeriod || firstItem?.observationPeriod,
        lastVerifiedDate: benchMeta?.lastVerifiedDate,
        statisticType: benchMeta?.statisticType,
      };
    }
  }

  return {
    available: true,
    currency: benchmark.currency,
    sourceDate: benchmark.sourceDate,
    freshness: classifyDataFreshness(benchmark.sourceDate),
    valuesMajor,
    metadata,
  };
}

function resolveExchangeRate(
  fromCurrency: CurrencyCode,
  toCurrency: CurrencyCode,
  originCurrency: CurrencyCode,
  destCurrency: CurrencyCode,
  fxMode: 'live' | 'manual',
  manualOriginToDestRate: number | null,
  snapshot: FxSnapshot | null
): number | null {
  if (fromCurrency === toCurrency) return 1.0;

  if (fxMode === 'manual') {
    if (!manualOriginToDestRate || !Number.isFinite(manualOriginToDestRate) || manualOriginToDestRate <= 0) {
      return null;
    }
    if (fromCurrency === originCurrency && toCurrency === destCurrency) {
      return manualOriginToDestRate;
    }
    if (fromCurrency === destCurrency && toCurrency === originCurrency) {
      return 1 / manualOriginToDestRate;
    }
    // Fall through to snapshot for unrelated 3rd display currency like USD if available
  }

  if (!snapshot || snapshot.status === 'UNAVAILABLE') return null;
  const fromRate = snapshot.rates[fromCurrency];
  const toRate = snapshot.rates[toCurrency];
  if (!fromRate || !toRate || fromRate <= 0 || toRate <= 0) return null;

  try {
    const converted = convertMoney(createMoney(1, fromCurrency), toCurrency, snapshot);
    const ratio = toMajor(converted);
    if (Number.isFinite(ratio) && ratio > 0) {
      return toRate / fromRate;
    }
    return toRate / fromRate;
  } catch {
    return toRate / fromRate;
  }
}

export function calculateRetireAbroad(
  inputs: RetireAbroadInputs,
  fxSnapshot: FxSnapshot | null
): RetireAbroadCalculationResult {
  const originCountry = COUNTRIES[inputs.originCountryId];
  const destCountry = COUNTRIES[inputs.destinationCountryId];
  const originCity = CITIES[inputs.originCityId];
  const destCity = CITIES[inputs.destinationCityId];

  const originCurrency: CurrencyCode =
    originCity?.currency || originCountry?.defaultCurrency || 'USD';
  const destinationCurrency: CurrencyCode =
    destCity?.currency || destCountry?.defaultCurrency || 'USD';

  const displayCurrency: CurrencyCode =
    inputs.displayCurrencyMode === 'destination'
      ? destinationCurrency
      : inputs.displayCurrencyMode === 'USD'
        ? 'USD'
        : originCurrency;

  const originCol = getCategoryMapFromCol(inputs.originCityId, inputs);
  const destCol = getCategoryMapFromCol(inputs.destinationCityId, inputs);

  const fxOriginToDest = resolveExchangeRate(
    originCurrency,
    destinationCurrency,
    originCurrency,
    destinationCurrency,
    inputs.fxMode,
    inputs.manualOriginToDestRate,
    fxSnapshot
  );

  const originToDisplayRate = resolveExchangeRate(
    originCurrency,
    displayCurrency,
    originCurrency,
    destinationCurrency,
    inputs.fxMode,
    inputs.manualOriginToDestRate,
    fxSnapshot
  );

  const destToDisplayRate = resolveExchangeRate(
    destinationCurrency,
    displayCurrency,
    originCurrency,
    destinationCurrency,
    inputs.fxMode,
    inputs.manualOriginToDestRate,
    fxSnapshot
  );

  const fxAvailableForPair = fxOriginToDest !== null && originToDisplayRate !== null && destToDisplayRate !== null;

  const sourceIds = new Set<string>();
  const rows: RetireAbroadCategoryRow[] = [];

  let originTotalDisplaySum = 0;
  let hasAnyOriginValue = false;
  let destBaseDisplaySum = 0;
  let destBaseDestCurrencySum = 0;
  let hasAnyDestValue = false;
  let hasAllDestinationCoreCategories = true;

  for (const categoryId of ALL_RETIRE_ABROAD_CATEGORIES) {
    const isCore = CORE_BENCHMARK_CATEGORIES.includes(categoryId);
    const originNative = isCore && originCol.available ? originCol.valuesMajor[categoryId] ?? null : null;
    const originDataOrigin: CategoryDataOrigin =
      originNative !== null ? 'dataset_benchmark' : 'unavailable';

    const overrideVal = inputs.destinationCategoryOverrides[categoryId];
    const hasOverride =
      typeof overrideVal === 'number' && Number.isFinite(overrideVal) && overrideVal >= 0;

    let destNative: number | null = null;
    let destDataOrigin: CategoryDataOrigin = 'unavailable';

    if (hasOverride) {
      destNative = overrideVal;
      destDataOrigin = 'user_override';
    } else if (isCore && destCol.available && destCol.valuesMajor[categoryId] !== undefined) {
      destNative = destCol.valuesMajor[categoryId] ?? null;
      destDataOrigin = 'dataset_benchmark';
    } else if (!isCore) {
      destNative = null;
      destDataOrigin = 'unavailable';
    }

    if (isCore && destNative === null) {
      hasAllDestinationCoreCategories = false;
    }

    const originDisplay =
      originNative !== null && originToDisplayRate !== null
        ? originNative * originToDisplayRate
        : null;

    const destDisplay =
      destNative !== null && destToDisplayRate !== null
        ? destNative * destToDisplayRate
        : null;

    if (originDisplay !== null) {
      originTotalDisplaySum += originDisplay;
      hasAnyOriginValue = true;
    }
    if (destNative !== null) {
      destBaseDestCurrencySum += destNative;
      hasAnyDestValue = true;
    }
    if (destDisplay !== null) {
      destBaseDisplaySum += destDisplay;
    }

    const diffDisplay =
      originDisplay !== null && destDisplay !== null ? destDisplay - originDisplay : null;
    const diffPct =
      originDisplay !== null && originDisplay > 0 && destDisplay !== null
        ? ((destDisplay - originDisplay) / originDisplay) * 100
        : null;

    const destMeta = destCol.metadata[categoryId];
    const sourceRecord = destMeta?.sourceId ? EVIDENCE_SOURCES[destMeta.sourceId] : undefined;
    if (destMeta?.sourceId && sourceRecord) {
      sourceIds.add(destMeta.sourceId);
    }

    rows.push({
      categoryId,
      originMonthlyNative: originNative,
      originMonthlyDisplay: originDisplay,
      originDataOrigin,
      destinationMonthlyNative: destNative,
      destinationMonthlyDisplay: destDisplay,
      destinationDataOrigin: destDataOrigin,
      monthlyDifferenceDisplay: diffDisplay,
      percentDifference: diffPct,
      sourceName: sourceRecord?.organization,
      sourceUrl: sourceRecord?.url,
      observationPeriod: destMeta?.observationPeriod,
      lastVerifiedDate: destMeta?.lastVerifiedDate || sourceRecord?.verifiedAt,
      statisticType: destMeta?.statisticType,
    });
  }

  const originMonthlyTotalDisplay =
    originCol.available && hasAnyOriginValue && originToDisplayRate !== null
      ? originTotalDisplaySum
      : null;

  const destinationMonthlyBaseDestCurrency = hasAnyDestValue ? destBaseDestCurrencySum : null;
  const destinationMonthlyBaseDisplay =
    hasAnyDestValue && destToDisplayRate !== null ? destBaseDisplaySum : null;

  const bufferRatio = Math.max(0, Math.min(100, inputs.contingencyBufferPct || 0)) / 100;
  const destinationMonthlyBufferDisplay =
    destinationMonthlyBaseDisplay !== null ? destinationMonthlyBaseDisplay * bufferRatio : 0;
  const destinationMonthlyWithBufferDisplay =
    destinationMonthlyBaseDisplay !== null
      ? destinationMonthlyBaseDisplay + destinationMonthlyBufferDisplay
      : null;
  const destinationAnnualWithBufferDisplay =
    destinationMonthlyWithBufferDisplay !== null ? destinationMonthlyWithBufferDisplay * 12 : null;

  const monthlyCostDifferenceDisplay =
    originMonthlyTotalDisplay !== null && destinationMonthlyWithBufferDisplay !== null
      ? destinationMonthlyWithBufferDisplay - originMonthlyTotalDisplay
      : null;
  const costDifferencePct =
    originMonthlyTotalDisplay !== null &&
    originMonthlyTotalDisplay > 0 &&
    destinationMonthlyWithBufferDisplay !== null
      ? ((destinationMonthlyWithBufferDisplay - originMonthlyTotalDisplay) / originMonthlyTotalDisplay) *
        100
      : null;

  const taxRate = Math.max(0, Math.min(99, inputs.effectiveAbroadTaxPct || 0)) / 100;
  const netPensionOrigin = Math.max(0, inputs.monthlyGrossPensionOrigin || 0) * (1 - taxRate);

  const monthlyNetPensionDisplay =
    originToDisplayRate !== null ? netPensionOrigin * originToDisplayRate : null;

  const swr = Math.max(0.1, Math.min(20, inputs.safeWithdrawalRatePct || 4)) / 100;
  const rawCorpusDisplay =
    originToDisplayRate !== null
      ? Math.max(0, inputs.retirementCorpusOrigin || 0) * originToDisplayRate
      : null;
  const relocationDisplay =
    originToDisplayRate !== null
      ? Math.max(0, inputs.oneTimeRelocationCostOrigin || 0) * originToDisplayRate
      : null;
  const investableCorpusAfterRelocationDisplay =
    rawCorpusDisplay !== null && relocationDisplay !== null
      ? Math.max(0, rawCorpusDisplay - relocationDisplay)
      : null;

  const monthlyPortfolioDrawAtSwrDisplay =
    investableCorpusAfterRelocationDisplay !== null
      ? (investableCorpusAfterRelocationDisplay * swr) / 12
      : null;

  const totalMonthlySustainableBudgetDisplay =
    monthlyNetPensionDisplay !== null && monthlyPortfolioDrawAtSwrDisplay !== null
      ? monthlyNetPensionDisplay + monthlyPortfolioDrawAtSwrDisplay
      : null;

  const monthlySurplusOrDeficitDisplay =
    totalMonthlySustainableBudgetDisplay !== null &&
    destinationMonthlyWithBufferDisplay !== null &&
    hasAllDestinationCoreCategories
      ? totalMonthlySustainableBudgetDisplay - destinationMonthlyWithBufferDisplay
      : null;

  const corpusRequiredAtSwrDisplay =
    destinationAnnualWithBufferDisplay !== null &&
    monthlyNetPensionDisplay !== null &&
    hasAllDestinationCoreCategories
      ? Math.max(0, (destinationAnnualWithBufferDisplay - monthlyNetPensionDisplay * 12) / swr)
      : null;

  // Deterministic drawdown runway simulation in display currency
  let estimatedRunwayYears: number | null = null;
  let isSelfSustaining = false;

  if (
    hasAllDestinationCoreCategories &&
    investableCorpusAfterRelocationDisplay !== null &&
    destinationAnnualWithBufferDisplay !== null &&
    monthlyNetPensionDisplay !== null
  ) {
    const annualGap = destinationAnnualWithBufferDisplay - monthlyNetPensionDisplay * 12;
    const annualReturn = Math.max(-0.5, Math.min(0.3, (inputs.expectedPortfolioReturnPct || 0) / 100));

    if (annualGap <= 0) {
      estimatedRunwayYears = 60;
      isSelfSustaining = true;
    } else if (investableCorpusAfterRelocationDisplay <= 0) {
      estimatedRunwayYears = 0;
    } else {
      let balance = investableCorpusAfterRelocationDisplay;
      let years = 0;
      while (years < 60 && balance > 0) {
        const nextBalance = balance * (1 + annualReturn) - annualGap;
        if (nextBalance <= 0) {
          const partialYear = balance / (annualGap > 0 ? annualGap : 1);
          years += Math.max(0, Math.min(1, partialYear));
          balance = 0;
          break;
        }
        balance = nextBalance;
        years += 1;
      }
      if (balance > 0 && years >= 60) {
        isSelfSustaining = true;
      }
      estimatedRunwayYears = Number(years.toFixed(1));
    }
  }

  let verdict: 'surplus' | 'tight' | 'shortfall' | 'incomplete_data' = 'incomplete_data';
  if (
    hasAllDestinationCoreCategories &&
    fxAvailableForPair &&
    monthlySurplusOrDeficitDisplay !== null &&
    destinationMonthlyWithBufferDisplay !== null
  ) {
    const marginRatio =
      destinationMonthlyWithBufferDisplay > 0
        ? monthlySurplusOrDeficitDisplay / destinationMonthlyWithBufferDisplay
        : 0;
    if (marginRatio >= 0.05 && (isSelfSustaining || (estimatedRunwayYears ?? 0) >= 30)) {
      verdict = 'surplus';
    } else if (
      (marginRatio >= -0.08 && (isSelfSustaining || (estimatedRunwayYears ?? 0) >= 20)) ||
      marginRatio >= 0
    ) {
      verdict = 'tight';
    } else {
      verdict = 'shortfall';
    }
  }

  return {
    originCountryName: originCountry?.name || inputs.originCountryId,
    originCityName: originCity?.name || inputs.originCityId,
    originCurrency,
    destinationCountryName: destCountry?.name || inputs.destinationCountryId,
    destinationCityName: destCity?.name || inputs.destinationCityId,
    destinationCurrency,
    displayCurrency,
    originBenchmarkAvailable: originCol.available,
    destinationBenchmarkAvailable: destCol.available,
    originDataFreshness: originCol.freshness,
    destinationDataFreshness: destCol.freshness,
    originBenchmarkDate: originCol.sourceDate,
    destinationBenchmarkDate: destCol.sourceDate,
    fxStatus:
      inputs.fxMode === 'manual' && fxOriginToDest !== null
        ? 'MANUAL'
        : fxSnapshot?.status || 'UNAVAILABLE',
    fxAvailableForPair,
    effectiveOriginToDestRate: fxOriginToDest,
    effectiveDestToOriginRate: fxOriginToDest ? 1 / fxOriginToDest : null,
    fxProvider:
      inputs.fxMode === 'manual'
        ? 'User Manual FX Rate'
        : fxSnapshot?.source || fxSnapshot?.provider || null,
    fxTimestamp: fxSnapshot?.retrievedAt || fxSnapshot?.providerTimestamp || null,
    rows,
    hasAllDestinationCoreCategories,
    originMonthlyTotalDisplay,
    destinationMonthlyBaseDisplay,
    destinationMonthlyBaseDestCurrency,
    destinationMonthlyBufferDisplay,
    destinationMonthlyWithBufferDisplay,
    destinationAnnualWithBufferDisplay,
    monthlyCostDifferenceDisplay,
    costDifferencePct,
    monthlyNetPensionDisplay,
    monthlyPortfolioDrawAtSwrDisplay,
    totalMonthlySustainableBudgetDisplay,
    monthlySurplusOrDeficitDisplay,
    corpusRequiredAtSwrDisplay,
    investableCorpusAfterRelocationDisplay,
    estimatedRunwayYears,
    isSelfSustaining,
    verdict,
    regulatoryProfile: getCountryRegulatoryProfile(
      inputs.destinationCountryId,
      destCountry?.name
    ),
    verifiedSources: Array.from(sourceIds)
      .map((id) => EVIDENCE_SOURCES[id])
      .filter((s): s is EvidenceSource => Boolean(s)),
  };
}

// --- Schema & Persistence ---

const CategoryOverrideSchema = z.record(z.string(), z.number().min(0).max(1_000_000_000).nullable().optional());

export const RetireAbroadInputsSchema = z.object({
  scenarioName: z.string().trim().min(1).max(160),
  originCountryId: z.string().trim().min(2).max(4),
  originCityId: z.string().trim().min(1).max(60),
  destinationCountryId: z.string().trim().min(2).max(4),
  destinationCityId: z.string().trim().min(1).max(60),
  householdAdults: z.number().int().min(1).max(4),
  housingType: z.enum(['studio', '1-bedroom', '2-bedroom', '3-bedroom']),
  areaType: z.enum(['budget', 'typical', 'premium']),
  lifestyleLevel: z.enum(['essential', 'moderate', 'comfortable']),
  transportMode: z.enum(['public_transit', 'car', 'transit_and_rideshare', 'walking_biking']),
  displayCurrencyMode: z.enum(['origin', 'destination', 'USD']),
  fxMode: z.enum(['live', 'manual']),
  manualOriginToDestRate: z.number().positive().max(1_000_000).nullable(),
  monthlyGrossPensionOrigin: z.number().min(0).max(10_000_000),
  effectiveAbroadTaxPct: z.number().min(0).max(99),
  retirementCorpusOrigin: z.number().min(0).max(1_000_000_000),
  expectedPortfolioReturnPct: z.number().min(-20).max(30),
  safeWithdrawalRatePct: z.number().min(0.5).max(15),
  contingencyBufferPct: z.number().min(0).max(100),
  oneTimeRelocationCostOrigin: z.number().min(0).max(100_000_000),
  destinationCategoryOverrides: CategoryOverrideSchema.default({}),
});

export const RetireAbroadSavedComparisonSchema = z.object({
  id: z.string().trim().min(1).max(80),
  name: z.string().trim().min(1).max(160),
  createdAt: z.string().trim().min(1),
  updatedAt: z.string().trim().min(1),
  inputs: RetireAbroadInputsSchema,
  snapshotSummary: z.object({
    originCityName: z.string().trim().min(1),
    destinationCityName: z.string().trim().min(1),
    displayCurrency: z.string().trim().min(3).max(4) as z.ZodType<CurrencyCode>,
    destinationMonthlyWithBufferDisplay: z.number().nullable(),
    monthlySurplusOrDeficitDisplay: z.number().nullable(),
    verdict: z.enum(['surplus', 'tight', 'shortfall', 'incomplete_data']),
  }),
});

export const RetireAbroadStoreSchema = z.object({
  schemaVersion: z.number().int().min(1).max(10),
  updatedAt: z.string().trim().min(1),
  activeInputs: RetireAbroadInputsSchema,
  savedComparisons: z.array(RetireAbroadSavedComparisonSchema).max(100),
});

export function loadRetireAbroadStore(): {
  state: RetireAbroadStoreState;
  storageAvailable: boolean;
  corruptedReset: boolean;
} {
  if (typeof window === 'undefined') {
    return { state: createDefaultRetireAbroadStore(), storageAvailable: false, corruptedReset: false };
  }
  try {
    const raw = window.localStorage.getItem(RETIRE_ABROAD_STORAGE_KEY);
    if (!raw) {
      return { state: createDefaultRetireAbroadStore(), storageAvailable: true, corruptedReset: false };
    }
    const parsedJson = JSON.parse(raw);
    const validated = RetireAbroadStoreSchema.safeParse(parsedJson);
    if (!validated.success) {
      return { state: createDefaultRetireAbroadStore(), storageAvailable: true, corruptedReset: true };
    }
    return {
      state: validated.data as RetireAbroadStoreState,
      storageAvailable: true,
      corruptedReset: false,
    };
  } catch {
    return { state: createDefaultRetireAbroadStore(), storageAvailable: false, corruptedReset: false };
  }
}

export function saveRetireAbroadStore(state: RetireAbroadStoreState): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const payload: RetireAbroadStoreState = {
      ...state,
      schemaVersion: RETIRE_ABROAD_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(RETIRE_ABROAD_STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function clearRetireAbroadStore(): RetireAbroadStoreState {
  const fresh = createDefaultRetireAbroadStore();
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(RETIRE_ABROAD_STORAGE_KEY);
    } catch {
      // ignore storage unavailability
    }
  }
  return fresh;
}

export function exportRetireAbroadJson(state: RetireAbroadStoreState): string {
  return JSON.stringify(
    {
      ...state,
      exportedAt: new Date().toISOString(),
      source: 'LivWorthy Retire Abroad Calculator (local backup)',
    },
    null,
    2
  );
}

export function parseAndValidateRetireAbroadImport(rawJson: string):
  | { ok: true; state: RetireAbroadStoreState }
  | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawJson);
    const validated = RetireAbroadStoreSchema.safeParse(parsed);
    if (!validated.success) {
      return { ok: false, error: 'INVALID_SCHEMA' };
    }
    return { ok: true, state: validated.data as RetireAbroadStoreState };
  } catch {
    return { ok: false, error: 'INVALID_JSON' };
  }
}

function escapeCsvFormulaCell(value: string): string {
  const trimmed = value.replace(/\r?\n/g, ' ');
  const safe = /^[=+\-@\t\r]/.test(trimmed) ? `'${trimmed}` : trimmed;
  if (/[",]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function exportRetireAbroadComparisonToCsv(
  result: RetireAbroadCalculationResult
): string {
  const header = [
    'Category',
    `Origin Monthly (${result.originCurrency})`,
    `Origin Monthly (${result.displayCurrency})`,
    'Origin Data Origin',
    `Destination Monthly (${result.destinationCurrency})`,
    `Destination Monthly (${result.displayCurrency})`,
    'Destination Data Origin',
    `Monthly Difference (${result.displayCurrency})`,
    'Percent Difference',
    'Verified Source',
    'Observation Period',
  ].join(',');

  const lines = result.rows.map((row) =>
    [
      row.categoryId,
      row.originMonthlyNative !== null ? row.originMonthlyNative.toFixed(2) : '',
      row.originMonthlyDisplay !== null ? row.originMonthlyDisplay.toFixed(2) : '',
      row.originDataOrigin,
      row.destinationMonthlyNative !== null ? row.destinationMonthlyNative.toFixed(2) : '',
      row.destinationMonthlyDisplay !== null ? row.destinationMonthlyDisplay.toFixed(2) : '',
      row.destinationDataOrigin,
      row.monthlyDifferenceDisplay !== null ? row.monthlyDifferenceDisplay.toFixed(2) : '',
      row.percentDifference !== null ? `${row.percentDifference.toFixed(1)}%` : '',
      row.sourceName || '',
      row.observationPeriod || '',
    ]
      .map((cell) => escapeCsvFormulaCell(String(cell)))
      .join(',')
  );

  return [header, ...lines].join('\n');
}
