import { createMoney, fromMinor } from '../../lib/money';
import { CurrencyCode, Money } from '../../types/money';
import {
  CostCategorySummary,
  CostEstimateItem,
  CostOfLivingResult,
  DataFreshnessStatus,
  HouseholdProfile,
  HousingType,
} from '../../types/col';
import { CITY_COL_BENCHMARKS, CityColBenchmark } from '../../data/city-benchmarks';
import { CITIES } from '../../data/locations';

export { CITY_COL_BENCHMARKS };
export type { CityColBenchmark };

export interface ColOverrides {
  actualRentMonthlyMinor?: number;
  actualGroceriesMonthlyMinor?: number;
  actualTransitMonthlyMinor?: number;
}

export function classifyDataFreshness(sourceDate: string, now = new Date()): DataFreshnessStatus {
  const match = /^(\d{4})-(\d{2})$/.exec(sourceDate || '');
  if (!match) return 'UNKNOWN';

  const year = Number(match[1]);
  const month = Number(match[2]);
  if (!Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) return 'UNKNOWN';

  const sourceMonth = new Date(Date.UTC(year, month - 1, 1));
  const currentMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const ageMonths =
    (currentMonth.getUTCFullYear() - sourceMonth.getUTCFullYear()) * 12 +
    (currentMonth.getUTCMonth() - sourceMonth.getUTCMonth());

  if (ageMonths < 0) return 'UNKNOWN';
  if (ageMonths <= 18) return 'CURRENT';
  if (ageMonths <= 30) return 'AGING';
  return 'STALE';
}

export class CostOfLivingEngine {
  public static calculate(
    cityId: string,
    household: HouseholdProfile,
    overrides?: ColOverrides
  ): CostOfLivingResult {
    const benchmark = CITY_COL_BENCHMARKS[cityId];
    if (!benchmark) {
      // No local benchmark: return an explicit unavailable state. Never
      // substitute another city's basket (previously NYC's was shown, in USD
      // at "High" confidence, for 24 cities — audit 7 Dec 2026).
      const currency = (CITIES[cityId]?.currency || 'USD') as CurrencyCode;
      const zero = fromMinor(0, currency);
      return {
        status: 'UNAVAILABLE',
        unavailableReason:
          'No verified cost-of-living benchmark is published for this city yet, so no rent or living-cost estimate is shown rather than substituting another city’s figures.',
        monthlyTotal: zero,
        annualTotal: zero,
        monthlyWithRent: zero,
        monthlyWithoutRent: zero,
        categories: [],
        housingMonthly: zero,
        essentialMonthly: zero,
        discretionaryMonthly: zero,
        confidenceScore: 'Unavailable — no local benchmark',
        evidenceSourceIds: [],
        datasetVersion: 'unavailable',
        benchmarkSourceDate: 'unavailable',
        dataFreshness: 'UNKNOWN',
        assumptionsSummary: 'Cost-of-living benchmark unavailable for this city.',
      };
    }
    const currency = benchmark.currency;

    // Area multiplier for housing
    const areaMultiplier =
      household.areaType === 'budget' ? 0.85 : household.areaType === 'premium' ? 1.35 : 1.0;

    // Honest confidence (sweep 7 Dec 2026): only categories with figure-level
    // source metadata earn 'High'. Most baskets are LivWorthy modeled
    // estimates (round-number planning figures, Dec 2024) — label them so.
    const catConfidence = (
      meta: { statisticType?: string } | undefined,
      modeledLevel: 'Moderate' | 'Low' = 'Moderate'
    ): 'High' | 'Moderate' | 'Low' =>
      meta && meta.statisticType !== 'modeled_estimate' ? 'High' : modeledLevel;
    const modeledNote = `LivWorthy modeled planning estimate (benchmark dated ${benchmark.sourceDate}); not a figure-level official statistic for this category.`;

    // 1. Housing
    const baseRentMajor = benchmark.rentBase[household.housingType] * areaMultiplier;
    let rentMonthlyMinor = createMoney(baseRentMajor, currency).amountMinor;
    let rentIsOverridden = false;

    if (overrides?.actualRentMonthlyMinor !== undefined && overrides.actualRentMonthlyMinor >= 0) {
      rentMonthlyMinor = overrides.actualRentMonthlyMinor;
      rentIsOverridden = true;
    }

    const housingLowMinor = Math.round(rentMonthlyMinor * 0.88);
    const housingHighMinor = Math.round(rentMonthlyMinor * 1.15);

    const housingItem: CostEstimateItem = {
      id: 'housing-rent',
      category: 'housing',
      label: rentIsOverridden ? 'Actual Housing Rent (User Input)' : `Rental Housing (${household.housingType}, ${household.areaType} area)`,
      monthlyEstimate: fromMinor(rentMonthlyMinor, currency),
      monthlyLow: fromMinor(housingLowMinor, currency),
      monthlyHigh: fromMinor(housingHighMinor, currency),
      annualEstimate: fromMinor(rentMonthlyMinor * 12, currency),
      isOverridden: rentIsOverridden,
      confidence: rentIsOverridden ? 'High' : catConfidence(benchmark.metadata?.housing),
      sourceDate: benchmark.metadata?.housing?.observationPeriod || benchmark.sourceDate,
      observationPeriod: benchmark.metadata?.housing?.observationPeriod || benchmark.sourceDate,
      evidenceSourceId: benchmark.metadata?.housing?.sourceId || benchmark.evidenceSourceId,
      notes: rentIsOverridden
        ? 'Direct user override applied.'
        : benchmark.metadata?.housing?.methodologyNote || modeledNote,
    };

    // 2. Food & Groceries
    let foodMonthlyMajor =
      household.adults * benchmark.groceriesPerAdult +
      household.children * benchmark.groceriesPerChild;

    // Dining out scales with lifestyle
    const diningMultiplier =
      household.lifestyleLevel === 'essential'
        ? 0.4
        : household.lifestyleLevel === 'comfortable'
        ? 1.6
        : 1.0;
    foodMonthlyMajor += household.adults * benchmark.diningPerAdult * diningMultiplier;

    let foodMonthlyMinor = createMoney(foodMonthlyMajor, currency).amountMinor;
    if (overrides?.actualGroceriesMonthlyMinor) {
      foodMonthlyMinor = overrides.actualGroceriesMonthlyMinor;
    }

    const foodItem: CostEstimateItem = {
      id: 'food-groceries',
      category: 'food',
      label: `Groceries & Dining (${household.adults} adult${household.adults > 1 ? 's' : ''}${household.children > 0 ? `, ${household.children} child` : ''})`,
      monthlyEstimate: fromMinor(foodMonthlyMinor, currency),
      monthlyLow: fromMinor(Math.round(foodMonthlyMinor * 0.85), currency),
      monthlyHigh: fromMinor(Math.round(foodMonthlyMinor * 1.2), currency),
      annualEstimate: fromMinor(foodMonthlyMinor * 12, currency),
      confidence: catConfidence(benchmark.metadata?.food),
      sourceDate: benchmark.metadata?.food?.observationPeriod || benchmark.sourceDate,
      observationPeriod: benchmark.metadata?.food?.observationPeriod || benchmark.sourceDate,
      evidenceSourceId: benchmark.metadata?.food?.sourceId || (cityId === 'nyc' ? 'us-bls-cex-nyc-2026' : benchmark.evidenceSourceId),
      notes: benchmark.metadata?.food?.methodologyNote || (cityId === 'nyc' ? 'Based on BLS Consumer Expenditure Survey metropolitan food-at-home and food-away weights.' : modeledNote),
    };

    // 3. Utilities & Connectivity
    const extraPersons = Math.max(0, household.adults + household.children - 1);
    const utilitiesMajor =
      benchmark.baseUtilities +
      extraPersons * benchmark.utilitiesPerExtraPerson +
      benchmark.internetMonthly +
      household.adults * benchmark.mobilePerAdult;
    const utilitiesMinor = createMoney(utilitiesMajor, currency).amountMinor;

    const utilitiesItem: CostEstimateItem = {
      id: 'utilities-connectivity',
      category: 'utilities',
      label: 'Energy, Water, Fiber Internet & Mobile',
      monthlyEstimate: fromMinor(utilitiesMinor, currency),
      monthlyLow: fromMinor(Math.round(utilitiesMinor * 0.9), currency),
      monthlyHigh: fromMinor(Math.round(utilitiesMinor * 1.25), currency),
      annualEstimate: fromMinor(utilitiesMinor * 12, currency),
      confidence: catConfidence(benchmark.metadata?.utilities),
      sourceDate: benchmark.metadata?.utilities?.observationPeriod || benchmark.sourceDate,
      observationPeriod: benchmark.metadata?.utilities?.observationPeriod || benchmark.sourceDate,
      evidenceSourceId: benchmark.metadata?.utilities?.sourceId || (cityId === 'nyc' ? 'us-bls-cex-nyc-2026' : benchmark.evidenceSourceId),
      notes: benchmark.metadata?.utilities?.methodologyNote || 'Includes seasonal weighted energy, municipal water, high-speed broadband, and cellular plans.',
    };

    // 4. Transportation
    let transportMajor = 0;
    if (household.transportMode === 'public_transit') {
      transportMajor = household.adults * benchmark.publicTransitPerAdult;
    } else if (household.transportMode === 'car') {
      transportMajor = household.carsCount * benchmark.carMonthlyPerVehicle;
    } else if (household.transportMode === 'transit_and_rideshare') {
      transportMajor =
        household.adults * benchmark.publicTransitPerAdult +
        household.adults * benchmark.rideshareMonthly;
    } else {
      // walking / biking
      transportMajor = household.adults * 40;
    }

    let transportMinor = createMoney(transportMajor, currency).amountMinor;
    if (overrides?.actualTransitMonthlyMinor) {
      transportMinor = overrides.actualTransitMonthlyMinor;
    }

    const transportItem: CostEstimateItem = {
      id: 'transportation',
      category: 'transport',
      label: `Transportation (${(household.transportMode || 'public_transit').replace(/_/g, ' ')})`,
      monthlyEstimate: fromMinor(transportMinor, currency),
      monthlyLow: fromMinor(Math.round(transportMinor * 0.9), currency),
      monthlyHigh: fromMinor(Math.round(transportMinor * 1.15), currency),
      annualEstimate: fromMinor(transportMinor * 12, currency),
      confidence: catConfidence(benchmark.metadata?.transit),
      sourceDate: benchmark.metadata?.transit?.observationPeriod || benchmark.sourceDate,
      observationPeriod: benchmark.metadata?.transit?.observationPeriod || benchmark.sourceDate,
      evidenceSourceId: benchmark.metadata?.transit?.sourceId || (cityId === 'nyc' ? 'us-mta-nyc-transit-2026' : benchmark.evidenceSourceId),
      notes: benchmark.metadata?.transit?.methodologyNote || (cityId === 'nyc' ? 'MTA OMNY weekly fare cap ($35/week) modeled at $151.67/month or vehicle operating costs.' : modeledNote),
    };

    // 5. Healthcare
    const isFamily = household.children > 0 || household.adults > 1;
    const healthcareMajor = isFamily ? benchmark.healthcareFamily : benchmark.healthcareSingle;
    const healthcareMinor = createMoney(healthcareMajor, currency).amountMinor;

    const healthcareItem: CostEstimateItem = {
      id: 'healthcare',
      category: 'healthcare',
      label: 'Healthcare (Employee Premium Share & Copays)',
      monthlyEstimate: fromMinor(healthcareMinor, currency),
      monthlyLow: fromMinor(Math.round(healthcareMinor * 0.8), currency),
      monthlyHigh: fromMinor(Math.round(healthcareMinor * 1.3), currency),
      annualEstimate: fromMinor(healthcareMinor * 12, currency),
      confidence: catConfidence(benchmark.metadata?.healthcare),
      sourceDate: benchmark.metadata?.healthcare?.observationPeriod || benchmark.sourceDate,
      observationPeriod: benchmark.metadata?.healthcare?.observationPeriod || benchmark.sourceDate,
      evidenceSourceId: benchmark.metadata?.healthcare?.sourceId || (cityId === 'nyc' ? 'us-bls-cex-nyc-2026' : benchmark.evidenceSourceId),
      notes: benchmark.metadata?.healthcare?.methodologyNote || 'Typical employer plan payroll deduction plus standard prescription and office copays.',
    };

    // 6. Childcare & Family (if children > 0)
    let childcareMinor = 0;
    const items: CostEstimateItem[] = [housingItem, foodItem, utilitiesItem, transportItem, healthcareItem];

    if (household.children > 0) {
      const childcareMajor = household.children * benchmark.childcarePerChild;
      childcareMinor = createMoney(childcareMajor, currency).amountMinor;
      const childcareItem: CostEstimateItem = {
        id: 'childcare-education',
        category: 'family',
        label: `Childcare, After-School & Activities (${household.children} child${household.children > 1 ? 'ren' : ''})`,
        monthlyEstimate: fromMinor(childcareMinor, currency),
        monthlyLow: fromMinor(Math.round(childcareMinor * 0.85), currency),
        monthlyHigh: fromMinor(Math.round(childcareMinor * 1.25), currency),
        annualEstimate: fromMinor(childcareMinor * 12, currency),
        confidence: 'Moderate',
        sourceDate: benchmark.metadata?.childcare?.observationPeriod || benchmark.sourceDate,
        observationPeriod: benchmark.metadata?.childcare?.observationPeriod || benchmark.sourceDate,
        evidenceSourceId: benchmark.metadata?.childcare?.sourceId || (cityId === 'nyc' ? 'us-nyc-childcare-benchmark' : benchmark.evidenceSourceId),
        notes: benchmark.metadata?.childcare?.methodologyNote || 'Licensed day care / preschool or activity fees for school-age dependents.',
      };
      items.push(childcareItem);
    }

    // 7. Lifestyle & Personal Discretionary
    const effectiveLifestyle = household.lifestyleLevel || 'moderate';
    const lifestyleBase = benchmark.lifestyleBasePerAdult[effectiveLifestyle] || benchmark.lifestyleBasePerAdult.moderate;
    const lifestyleMajor = household.adults * lifestyleBase;
    const lifestyleMinor = createMoney(lifestyleMajor, currency).amountMinor;

    const lifestyleItem: CostEstimateItem = {
      id: 'lifestyle-discretionary',
      category: 'lifestyle',
      label: `Discretionary Lifestyle (${effectiveLifestyle})`,
      monthlyEstimate: fromMinor(lifestyleMinor, currency),
      monthlyLow: fromMinor(Math.round(lifestyleMinor * 0.8), currency),
      monthlyHigh: fromMinor(Math.round(lifestyleMinor * 1.3), currency),
      annualEstimate: fromMinor(lifestyleMinor * 12, currency),
      confidence: 'Moderate',
      sourceDate: benchmark.metadata?.lifestyle?.observationPeriod || benchmark.sourceDate,
      observationPeriod: benchmark.metadata?.lifestyle?.observationPeriod || benchmark.sourceDate,
      evidenceSourceId: benchmark.metadata?.lifestyle?.sourceId || (cityId === 'nyc' ? 'us-bls-cex-nyc-2026' : benchmark.evidenceSourceId),
      notes: benchmark.metadata?.lifestyle?.methodologyNote || 'Clothing, recreation, fitness, personal grooming, entertainment subscriptions.',
    };
    items.push(lifestyleItem);

    // Grouping by category
    const categoryMap = new Map<string, CostEstimateItem[]>();
    for (const it of items) {
      const list = categoryMap.get(it.category) || [];
      list.push(it);
      categoryMap.set(it.category, list);
    }

    const categories: CostCategorySummary[] = [];
    let monthlyTotalMinor = 0;
    let monthlyWithoutRentMinor = 0;

    for (const [catKey, catItems] of categoryMap.entries()) {
      const catMonthly = catItems.reduce((acc, i) => acc + i.monthlyEstimate.amountMinor, 0);
      monthlyTotalMinor += catMonthly;
      if (catKey !== 'housing') {
        monthlyWithoutRentMinor += catMonthly;
      }
      categories.push({
        category: catKey as any,
        label: catKey.charAt(0).toUpperCase() + catKey.slice(1),
        monthlyTotal: fromMinor(catMonthly, currency),
        annualTotal: fromMinor(catMonthly * 12, currency),
        items: catItems,
      });
    }

    // Freshness/confidence here is scoped to the benchmark's source month.
    // Individual category observation periods can be older and remain visible per item.
    const dataFreshness = classifyDataFreshness(benchmark.sourceDate);
    const confidenceScore =
      dataFreshness === 'CURRENT' && benchmark.metadata?.housing
        ? 'High-confidence estimate'
        : dataFreshness === 'AGING'
          ? 'Moderate data coverage'
          : 'Limited local data';
    const assumptionsSummary = `${household.adults} adult${household.adults > 1 ? 's' : ''}${
      household.children > 0 ? `, ${household.children} child` : ''
    } · ${household.housingType || '1-bedroom'} · ${household.areaType || 'typical'} area · ${(household.transportMode || 'public_transit').replace(/_/g, ' ')} · ${effectiveLifestyle} lifestyle`;

    return {
      status: 'AVAILABLE',
      monthlyTotal: fromMinor(monthlyTotalMinor, currency),
      annualTotal: fromMinor(monthlyTotalMinor * 12, currency),
      monthlyWithRent: fromMinor(monthlyTotalMinor, currency),
      monthlyWithoutRent: fromMinor(monthlyWithoutRentMinor, currency),
      categories,
      housingMonthly: fromMinor(rentMonthlyMinor, currency),
      essentialMonthly: fromMinor(monthlyTotalMinor - lifestyleMinor, currency),
      discretionaryMonthly: fromMinor(lifestyleMinor, currency),
      confidenceScore,
      evidenceSourceIds: Array.from(new Set(items.map((i) => i.evidenceSourceId))),
      datasetVersion: benchmark.sourceDate,
      benchmarkSourceDate: benchmark.sourceDate,
      dataFreshness,
      assumptionsSummary,
    };
  }
}
