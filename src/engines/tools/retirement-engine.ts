/**
 * LivWorthy Retirement Tracker Calculation & Local Storage Engine
 *
 * Implements deterministic, methodology-transparent retirement projections:
 * - Existing Savings FV: FV = CurrentSavings * (1 + r)^n
 * - Monthly Contributions: Consistent effective monthly rate r_m = (1 + r_annual)^(1/12) - 1
 *   with explicit year-by-year step-up schedule modeling
 * - Inflation adjustment: FutureExpenses = CurrentExpenses * (1 + inflation)^years
 * - Real investment return: RealReturn = ((1 + NominalReturn) / (1 + Inflation)) - 1
 * - Required Corpus: Illustrative withdrawal-rate target on net portfolio need (excluding pension/other income
 *   so guaranteed non-portfolio streams are never double-counted) + inflation-adjusted legacy target
 * - Separates Nominal and Inflation-Adjusted (Real Today's Purchasing Power) outputs throughout
 * - Zero network transmission of retirement inputs or scenarios.
 */

import { z } from 'zod';
import { CurrencyCode } from '../../types/money';
import { isLocalStorageAvailable, safeFiniteNumber, StorageLoadResult } from './budget-engine';

export const RETIREMENT_STORAGE_KEY = 'livworthy_retirement_tracker_v1';
export const RETIREMENT_SCHEMA_VERSION = 1 as const;

export type ScenarioPresetKey = 'conservative' | 'base' | 'optimistic';

export interface RetirementPlanInputs {
  currentAge: number;
  retirementAge: number;
  lifeExpectancy: number;
  currency: CurrencyCode;
  currentSavings: number;
  monthlyContribution: number;
  annualStepUpPct: number;
  expectedAnnualReturnPct: number;
  expectedInflationPct: number;
  monthlyExpensesToday: number;
  healthcareAndContingencyMonthlyToday: number;
  expectedPensionMonthlyToday: number;
  otherRetirementIncomeMonthlyToday: number;
  withdrawalRatePct: number;
  desiredLegacyAmountToday: number;
}

export interface RetirementScenarioAssumptions {
  key: ScenarioPresetKey;
  label?: string;
  expectedAnnualReturnPct: number;
  expectedInflationPct: number;
  annualStepUpPct: number;
  withdrawalRatePct: number;
  monthlyContributionOverride?: number;
  retirementAgeOverride?: number;
}

export interface RetirementYearPoint {
  age: number;
  yearIndex: number;
  phase: 'accumulation' | 'retirement';
  startingBalanceNominal: number;
  annualContributionNominal: number;
  annualExpenseDrawNominal: number;
  endingBalanceNominal: number;
  endingBalanceReal: number;
  monthlyExpensesNominal: number;
  monthlyExpensesReal: number;
  requiredCorpusNominal: number;
  requiredCorpusReal: number;
  cumulativeContributionsNominal: number;
}

export interface RetirementInsightDeltas {
  delayRetirementTwoYears: {
    newRetirementAge: number;
    projectedCorpusRealDelta: number;
    monthlyIncomeRealDelta: number;
  };
  increaseContributionTenPct: {
    newMonthlyContribution: number;
    projectedCorpusRealDelta: number;
  };
  higherInflationOnePct: {
    requiredCorpusNominalDelta: number;
    projectedCorpusRealDelta: number;
  };
  returnMinusOnePct: {
    projectedCorpusRealDelta: number;
  };
  returnPlusOnePct: {
    projectedCorpusRealDelta: number;
  };
}

export interface RetirementProjectionResult {
  yearsToRetirement: number;
  yearsInRetirement: number;
  realAnnualReturnPct: number;
  inflationFactorAtRetirement: number;

  // Expenses & non-portfolio income at retirement (both Nominal and Real Today's Money)
  totalMonthlyNeedToday: number;
  totalMonthlyNeedAtRetirementNominal: number;
  nonPortfolioMonthlyIncomeToday: number;
  nonPortfolioMonthlyIncomeNominal: number;
  netMonthlyPortfolioNeedToday: number;
  netMonthlyPortfolioNeedNominal: number;

  // Corpus projections & targets
  fvExistingSavingsNominal: number;
  fvContributionsNominal: number;
  projectedCorpusNominal: number;
  projectedCorpusReal: number;
  requiredCorpusNominal: number;
  requiredCorpusReal: number;

  // Goal progress & monthly income capacity
  projectedPortfolioMonthlyIncomeNominal: number;
  projectedPortfolioMonthlyIncomeReal: number;
  projectedTotalMonthlyIncomeNominal: number;
  projectedTotalMonthlyIncomeReal: number;

  fundingSurplusOrGapCorpusNominal: number;
  fundingSurplusOrGapCorpusReal: number;
  fundingSurplusOrGapMonthlyReal: number;
  goalAchievedPct: number;
  additionalMonthlySavingsRequired: number;
  corpusDepletionAge: number | null; // Age portfolio hits 0 if drawdown outpaces returns, null if sustains past lifeExpectancy

  timeline: RetirementYearPoint[];
}

export interface RetirementStoreState {
  schemaVersion: typeof RETIREMENT_SCHEMA_VERSION;
  activeScenario: ScenarioPresetKey;
  inputs: RetirementPlanInputs;
  scenarios: Record<ScenarioPresetKey, RetirementScenarioAssumptions>;
  updatedAt: string;
}

const KNOWN_CURRENCIES = [
  'USD', 'GBP', 'EUR', 'CAD', 'AED', 'AUD', 'SAR', 'CHF', 'SGD', 'QAR',
  'NZD', 'INR', 'JPY', 'KRW', 'NOK', 'SEK', 'DKK', 'ILS', 'HKD', 'BRL',
  'MXN', 'IDR', 'MYR', 'PHP', 'ZAR', 'PLN', 'CZK', 'THB', 'VND',
] as const;

const RetirementPlanInputsSchema = z.object({
  currentAge: z.number().finite().min(18).max(95),
  retirementAge: z.number().finite().min(20).max(100),
  lifeExpectancy: z.number().finite().min(25).max(115),
  currency: z.enum(KNOWN_CURRENCIES),
  currentSavings: z.number().finite().min(0).max(1_000_000_000),
  monthlyContribution: z.number().finite().min(0).max(10_000_000),
  annualStepUpPct: z.number().finite().min(0).max(50),
  expectedAnnualReturnPct: z.number().finite().min(-20).max(30),
  expectedInflationPct: z.number().finite().min(0).max(25),
  monthlyExpensesToday: z.number().finite().min(0).max(10_000_000),
  healthcareAndContingencyMonthlyToday: z.number().finite().min(0).max(10_000_000),
  expectedPensionMonthlyToday: z.number().finite().min(0).max(10_000_000),
  otherRetirementIncomeMonthlyToday: z.number().finite().min(0).max(10_000_000),
  withdrawalRatePct: z.number().finite().min(0.5).max(20),
  desiredLegacyAmountToday: z.number().finite().min(0).max(1_000_000_000),
});

const ScenarioAssumptionsSchema = z.object({
  key: z.enum(['conservative', 'base', 'optimistic']),
  label: z.string().max(80).optional(),
  expectedAnnualReturnPct: z.number().finite().min(-20).max(30),
  expectedInflationPct: z.number().finite().min(0).max(25),
  annualStepUpPct: z.number().finite().min(0).max(50),
  withdrawalRatePct: z.number().finite().min(0.5).max(20),
  monthlyContributionOverride: z.number().finite().min(0).max(10_000_000).optional(),
  retirementAgeOverride: z.number().finite().min(20).max(100).optional(),
});

export const RetirementStoreSchema = z.object({
  schemaVersion: z.literal(RETIREMENT_SCHEMA_VERSION),
  activeScenario: z.enum(['conservative', 'base', 'optimistic']),
  inputs: RetirementPlanInputsSchema,
  scenarios: z.object({
    conservative: ScenarioAssumptionsSchema,
    base: ScenarioAssumptionsSchema,
    optimistic: ScenarioAssumptionsSchema,
  }),
  updatedAt: z.string().min(1).max(64),
});

export function createDefaultRetirementInputs(currency: CurrencyCode = 'USD'): RetirementPlanInputs {
  return {
    currentAge: 34,
    retirementAge: 65,
    lifeExpectancy: 90,
    currency,
    currentSavings: 50_000,
    monthlyContribution: 1_200,
    annualStepUpPct: 3.0,
    expectedAnnualReturnPct: 6.5,
    expectedInflationPct: 2.5,
    monthlyExpensesToday: 4_000,
    healthcareAndContingencyMonthlyToday: 500,
    expectedPensionMonthlyToday: 1_200,
    otherRetirementIncomeMonthlyToday: 0,
    withdrawalRatePct: 4.0,
    desiredLegacyAmountToday: 0,
  };
}

export function createDefaultScenarios(): Record<ScenarioPresetKey, RetirementScenarioAssumptions> {
  return {
    conservative: {
      key: 'conservative',
      expectedAnnualReturnPct: 4.5,
      expectedInflationPct: 3.0,
      annualStepUpPct: 2.0,
      withdrawalRatePct: 3.5,
    },
    base: {
      key: 'base',
      expectedAnnualReturnPct: 6.5,
      expectedInflationPct: 2.5,
      annualStepUpPct: 3.0,
      withdrawalRatePct: 4.0,
    },
    optimistic: {
      key: 'optimistic',
      expectedAnnualReturnPct: 8.0,
      expectedInflationPct: 2.2,
      annualStepUpPct: 4.0,
      withdrawalRatePct: 4.5,
    },
  };
}

export function createDefaultRetirementStore(currency: CurrencyCode = 'USD'): RetirementStoreState {
  return {
    schemaVersion: RETIREMENT_SCHEMA_VERSION,
    activeScenario: 'base',
    inputs: createDefaultRetirementInputs(currency),
    scenarios: createDefaultScenarios(),
    updatedAt: new Date().toISOString(),
  };
}

export function mergeInputsWithScenario(
  inputs: RetirementPlanInputs,
  scenario: RetirementScenarioAssumptions
): RetirementPlanInputs {
  return {
    ...inputs,
    expectedAnnualReturnPct: scenario.expectedAnnualReturnPct,
    expectedInflationPct: scenario.expectedInflationPct,
    annualStepUpPct: scenario.annualStepUpPct,
    withdrawalRatePct: scenario.withdrawalRatePct,
    monthlyContribution:
      scenario.monthlyContributionOverride !== undefined
        ? scenario.monthlyContributionOverride
        : inputs.monthlyContribution,
    retirementAge:
      scenario.retirementAgeOverride !== undefined
        ? scenario.retirementAgeOverride
        : inputs.retirementAge,
  };
}

function clampAgeBounds(inputs: RetirementPlanInputs) {
  const currentAge = Math.max(18, Math.min(95, Math.round(safeFiniteNumber(inputs.currentAge, 34))));
  const retirementAge = Math.max(currentAge, Math.min(100, Math.round(safeFiniteNumber(inputs.retirementAge, 65))));
  const lifeExpectancy = Math.max(
    retirementAge + 1,
    Math.min(115, Math.round(safeFiniteNumber(inputs.lifeExpectancy, 90)))
  );
  return { currentAge, retirementAge, lifeExpectancy };
}

/**
 * Computes the complete deterministic retirement projection and age-by-age timeline.
 */
export function calculateRetirementProjection(rawInputs: RetirementPlanInputs): RetirementProjectionResult {
  const { currentAge, retirementAge, lifeExpectancy } = clampAgeBounds(rawInputs);
  const yearsToRetirement = Math.max(0, retirementAge - currentAge);
  const yearsInRetirement = Math.max(1, lifeExpectancy - retirementAge);

  const currentSavings = Math.max(0, safeFiniteNumber(rawInputs.currentSavings, 0));
  const monthlyContribution = Math.max(0, safeFiniteNumber(rawInputs.monthlyContribution, 0));
  const stepUpRate = Math.max(0, safeFiniteNumber(rawInputs.annualStepUpPct, 0)) / 100;

  const nominalReturnRate = Math.max(-0.5, safeFiniteNumber(rawInputs.expectedAnnualReturnPct, 0) / 100);
  const inflationRate = Math.max(0, safeFiniteNumber(rawInputs.expectedInflationPct, 0) / 100);
  const withdrawalRate = Math.max(0.005, safeFiniteNumber(rawInputs.withdrawalRatePct, 4) / 100);

  // Exact Fisher real return formula: RealReturn = ((1 + Nominal) / (1 + Inflation)) - 1
  const realAnnualReturn = (1 + nominalReturnRate) / (1 + inflationRate) - 1;
  const realAnnualReturnPct = Math.round(realAnnualReturn * 10000) / 100;

  // Consistent effective monthly rate derived from annual return
  const monthlyReturnRate = Math.pow(1 + nominalReturnRate, 1 / 12) - 1;

  // Expenses and guaranteed non-portfolio retirement income in today's purchasing power
  const monthlyExpensesToday = Math.max(0, safeFiniteNumber(rawInputs.monthlyExpensesToday, 0));
  const healthcareToday = Math.max(0, safeFiniteNumber(rawInputs.healthcareAndContingencyMonthlyToday, 0));
  const totalMonthlyNeedToday = monthlyExpensesToday + healthcareToday;

  const pensionToday = Math.max(0, safeFiniteNumber(rawInputs.expectedPensionMonthlyToday, 0));
  const otherIncomeToday = Math.max(0, safeFiniteNumber(rawInputs.otherRetirementIncomeMonthlyToday, 0));
  const nonPortfolioMonthlyIncomeToday = pensionToday + otherIncomeToday;

  // Separate non-portfolio income from total need before applying corpus withdrawal multiplier (prevents double counting)
  const netMonthlyPortfolioNeedToday = Math.max(0, totalMonthlyNeedToday - nonPortfolioMonthlyIncomeToday);
  const desiredLegacyToday = Math.max(0, safeFiniteNumber(rawInputs.desiredLegacyAmountToday, 0));

  const inflationFactorAtRetirement = Math.pow(1 + inflationRate, yearsToRetirement);
  const totalMonthlyNeedAtRetirementNominal = totalMonthlyNeedToday * inflationFactorAtRetirement;
  const nonPortfolioMonthlyIncomeNominal = nonPortfolioMonthlyIncomeToday * inflationFactorAtRetirement;
  const netMonthlyPortfolioNeedNominal = netMonthlyPortfolioNeedToday * inflationFactorAtRetirement;

  // Illustrative required corpus based on user-selected withdrawal rate
  const netAnnualPortfolioNeedNominal = netMonthlyPortfolioNeedNominal * 12;
  const netAnnualPortfolioNeedToday = netMonthlyPortfolioNeedToday * 12;

  const requiredCorpusNominal =
    netAnnualPortfolioNeedNominal / withdrawalRate + desiredLegacyToday * inflationFactorAtRetirement;
  const requiredCorpusReal = netAnnualPortfolioNeedToday / withdrawalRate + desiredLegacyToday;

  // Future value of existing savings: FV = CurrentSavings * (1 + r)^n
  const fvExistingSavingsNominal = currentSavings * Math.pow(1 + nominalReturnRate, yearsToRetirement);

  // Exact month-by-month simulation for accumulation phase & unit contribution FV factor
  let contribAccumulatedNominal = 0;
  let unitContribAccumulated = 0; // FV of $1/month escalating by annual step-up schedule

  const timeline: RetirementYearPoint[] = [];
  let runningBalanceNominal = currentSavings;
  let cumulativeContribNominal = currentSavings;

  for (let y = 0; y < yearsToRetirement; y++) {
    const age = currentAge + y;
    const infAtYearEnd = Math.pow(1 + inflationRate, y + 1);
    const startBal = runningBalanceNominal;
    const monthlyContribThisYear = monthlyContribution * Math.pow(1 + stepUpRate, y);
    const unitMonthlyThisYear = Math.pow(1 + stepUpRate, y);

    let annualContributionNominal = 0;
    for (let m = 0; m < 12; m++) {
      runningBalanceNominal = runningBalanceNominal * (1 + monthlyReturnRate) + monthlyContribThisYear;
      contribAccumulatedNominal = contribAccumulatedNominal * (1 + monthlyReturnRate) + monthlyContribThisYear;
      unitContribAccumulated = unitContribAccumulated * (1 + monthlyReturnRate) + unitMonthlyThisYear;
      annualContributionNominal += monthlyContribThisYear;
    }

    cumulativeContribNominal += annualContributionNominal;

    const reqNominalAtYear =
      (netAnnualPortfolioNeedToday * infAtYearEnd) / withdrawalRate + desiredLegacyToday * infAtYearEnd;

    timeline.push({
      age: age + 1,
      yearIndex: y + 1,
      phase: 'accumulation',
      startingBalanceNominal: startBal,
      annualContributionNominal,
      annualExpenseDrawNominal: 0,
      endingBalanceNominal: runningBalanceNominal,
      endingBalanceReal: runningBalanceNominal / infAtYearEnd,
      monthlyExpensesNominal: totalMonthlyNeedToday * infAtYearEnd,
      monthlyExpensesReal: totalMonthlyNeedToday,
      requiredCorpusNominal: reqNominalAtYear,
      requiredCorpusReal: requiredCorpusReal,
      cumulativeContributionsNominal: cumulativeContribNominal,
    });
  }

  const fvContributionsNominal = contribAccumulatedNominal;
  const projectedCorpusNominal = fvExistingSavingsNominal + fvContributionsNominal;
  const projectedCorpusReal = projectedCorpusNominal / inflationFactorAtRetirement;

  // Projected monthly income from portfolio (excluding any earmarked legacy amount)
  const legacyAtRetirementNominal = desiredLegacyToday * inflationFactorAtRetirement;
  const investableForIncomeNominal = Math.max(0, projectedCorpusNominal - legacyAtRetirementNominal);
  const projectedPortfolioMonthlyIncomeNominal = (investableForIncomeNominal * withdrawalRate) / 12;
  const projectedPortfolioMonthlyIncomeReal =
    projectedPortfolioMonthlyIncomeNominal / inflationFactorAtRetirement;

  const projectedTotalMonthlyIncomeNominal =
    projectedPortfolioMonthlyIncomeNominal + nonPortfolioMonthlyIncomeNominal;
  const projectedTotalMonthlyIncomeReal = projectedTotalMonthlyIncomeNominal / inflationFactorAtRetirement;

  const fundingSurplusOrGapCorpusNominal = projectedCorpusNominal - requiredCorpusNominal;
  const fundingSurplusOrGapCorpusReal = projectedCorpusReal - requiredCorpusReal;
  const fundingSurplusOrGapMonthlyReal = projectedTotalMonthlyIncomeReal - totalMonthlyNeedToday;

  const goalAchievedPct =
    requiredCorpusReal > 0
      ? Math.max(0, Math.round((projectedCorpusReal / requiredCorpusReal) * 1000) / 10)
      : 100;

  // Additional monthly contribution (starting year 1, scaling at same step-up) needed to close shortfall
  let additionalMonthlySavingsRequired = 0;
  if (projectedCorpusNominal < requiredCorpusNominal && yearsToRetirement > 0 && unitContribAccumulated > 0) {
    additionalMonthlySavingsRequired =
      (requiredCorpusNominal - projectedCorpusNominal) / unitContribAccumulated;
  }

  // Drawdown phase timeline (from retirementAge to lifeExpectancy)
  let drawdownBalanceNominal = projectedCorpusNominal;
  let corpusDepletionAge: number | null = null;

  for (let d = 0; d < yearsInRetirement; d++) {
    const yearIdx = yearsToRetirement + d;
    const age = retirementAge + d;
    const infAtYearEnd = Math.pow(1 + inflationRate, yearIdx + 1);
    const infAtYearStart = Math.pow(1 + inflationRate, yearIdx);
    const startBal = drawdownBalanceNominal;

    // Net draw needed to pay inflation-adjusted living expenses not covered by pension/other income
    const monthlyDrawNominal = netMonthlyPortfolioNeedToday * infAtYearStart;
    let annualExpenseDrawNominal = 0;

    for (let m = 0; m < 12; m++) {
      if (drawdownBalanceNominal > 0) {
        const grown = drawdownBalanceNominal * (1 + monthlyReturnRate);
        const actualDraw = Math.min(grown, monthlyDrawNominal);
        drawdownBalanceNominal = Math.max(0, grown - actualDraw);
        annualExpenseDrawNominal += actualDraw;
      }
      if (drawdownBalanceNominal <= 0 && corpusDepletionAge === null && monthlyDrawNominal > 0) {
        corpusDepletionAge = age + Math.ceil((m + 1) / 12);
      }
    }

    const reqNominalAtYear =
      (netAnnualPortfolioNeedToday * infAtYearEnd) / withdrawalRate + desiredLegacyToday * infAtYearEnd;

    timeline.push({
      age: age + 1,
      yearIndex: yearIdx + 1,
      phase: 'retirement',
      startingBalanceNominal: startBal,
      annualContributionNominal: 0,
      annualExpenseDrawNominal,
      endingBalanceNominal: drawdownBalanceNominal,
      endingBalanceReal: drawdownBalanceNominal / infAtYearEnd,
      monthlyExpensesNominal: totalMonthlyNeedToday * infAtYearEnd,
      monthlyExpensesReal: totalMonthlyNeedToday,
      requiredCorpusNominal: reqNominalAtYear,
      requiredCorpusReal: requiredCorpusReal,
      cumulativeContributionsNominal: cumulativeContribNominal,
    });
  }

  return {
    yearsToRetirement,
    yearsInRetirement,
    realAnnualReturnPct,
    inflationFactorAtRetirement,
    totalMonthlyNeedToday,
    totalMonthlyNeedAtRetirementNominal,
    nonPortfolioMonthlyIncomeToday,
    nonPortfolioMonthlyIncomeNominal,
    netMonthlyPortfolioNeedToday,
    netMonthlyPortfolioNeedNominal,
    fvExistingSavingsNominal,
    fvContributionsNominal,
    projectedCorpusNominal,
    projectedCorpusReal,
    requiredCorpusNominal,
    requiredCorpusReal,
    projectedPortfolioMonthlyIncomeNominal,
    projectedPortfolioMonthlyIncomeReal,
    projectedTotalMonthlyIncomeNominal,
    projectedTotalMonthlyIncomeReal,
    fundingSurplusOrGapCorpusNominal,
    fundingSurplusOrGapCorpusReal,
    fundingSurplusOrGapMonthlyReal,
    goalAchievedPct,
    additionalMonthlySavingsRequired,
    corpusDepletionAge,
    timeline,
  };
}

export function computeRetirementInsights(inputs: RetirementPlanInputs): RetirementInsightDeltas {
  const baseline = calculateRetirementProjection(inputs);

  const delayedRetirementAge = Math.min(100, inputs.retirementAge + 2);
  const delayedProj = calculateRetirementProjection({
    ...inputs,
    retirementAge: delayedRetirementAge,
    lifeExpectancy: Math.max(inputs.lifeExpectancy, delayedRetirementAge + 1),
  });

  const boostedMonthly = Math.round((inputs.monthlyContribution * 1.1) * 100) / 100;
  const boostedProj = calculateRetirementProjection({
    ...inputs,
    monthlyContribution: boostedMonthly,
  });

  const highInfProj = calculateRetirementProjection({
    ...inputs,
    expectedInflationPct: Math.min(25, inputs.expectedInflationPct + 1),
  });

  const minusOneRetProj = calculateRetirementProjection({
    ...inputs,
    expectedAnnualReturnPct: Math.max(-20, inputs.expectedAnnualReturnPct - 1),
  });

  const plusOneRetProj = calculateRetirementProjection({
    ...inputs,
    expectedAnnualReturnPct: Math.min(30, inputs.expectedAnnualReturnPct + 1),
  });

  return {
    delayRetirementTwoYears: {
      newRetirementAge: delayedRetirementAge,
      projectedCorpusRealDelta: delayedProj.projectedCorpusReal - baseline.projectedCorpusReal,
      monthlyIncomeRealDelta:
        delayedProj.projectedTotalMonthlyIncomeReal - baseline.projectedTotalMonthlyIncomeReal,
    },
    increaseContributionTenPct: {
      newMonthlyContribution: boostedMonthly,
      projectedCorpusRealDelta: boostedProj.projectedCorpusReal - baseline.projectedCorpusReal,
    },
    higherInflationOnePct: {
      requiredCorpusNominalDelta: highInfProj.requiredCorpusNominal - baseline.requiredCorpusNominal,
      projectedCorpusRealDelta: highInfProj.projectedCorpusReal - baseline.projectedCorpusReal,
    },
    returnMinusOnePct: {
      projectedCorpusRealDelta: minusOneRetProj.projectedCorpusReal - baseline.projectedCorpusReal,
    },
    returnPlusOnePct: {
      projectedCorpusRealDelta: plusOneRetProj.projectedCorpusReal - baseline.projectedCorpusReal,
    },
  };
}

export function exportRetirementJson(state: RetirementStoreState): string {
  return JSON.stringify(state, null, 2);
}

export function parseAndValidateRetirementImport(
  rawJson: string
): { valid: true; state: RetirementStoreState } | { valid: false; error: string } {
  try {
    const parsed = JSON.parse(rawJson);
    const res = RetirementStoreSchema.safeParse(parsed);
    if (!res.success) {
      return { valid: false, error: 'INVALID_SCHEMA' };
    }
    return {
      valid: true,
      state: {
        ...res.data,
        updatedAt: new Date().toISOString(),
      },
    };
  } catch {
    return { valid: false, error: 'INVALID_JSON' };
  }
}

export function loadRetirementStore(fallbackCurrency: CurrencyCode = 'USD'): StorageLoadResult<RetirementStoreState> {
  if (typeof window === 'undefined') {
    return {
      data: createDefaultRetirementStore(fallbackCurrency),
      storageAvailable: false,
      recoveredFromCorruption: false,
    };
  }

  const available = isLocalStorageAvailable();
  if (!available) {
    return {
      data: createDefaultRetirementStore(fallbackCurrency),
      storageAvailable: false,
      recoveredFromCorruption: false,
    };
  }

  try {
    const raw = window.localStorage.getItem(RETIREMENT_STORAGE_KEY);
    if (!raw) {
      return {
        data: createDefaultRetirementStore(fallbackCurrency),
        storageAvailable: true,
        recoveredFromCorruption: false,
      };
    }
    const parsed = parseAndValidateRetirementImport(raw);
    if (parsed.valid) {
      return {
        data: parsed.state,
        storageAvailable: true,
        recoveredFromCorruption: false,
      };
    }
    return {
      data: createDefaultRetirementStore(fallbackCurrency),
      storageAvailable: true,
      recoveredFromCorruption: true,
    };
  } catch {
    return {
      data: createDefaultRetirementStore(fallbackCurrency),
      storageAvailable: false,
      recoveredFromCorruption: false,
    };
  }
}

export function saveRetirementStore(state: RetirementStoreState): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const payload: RetirementStoreState = {
      ...state,
      schemaVersion: RETIREMENT_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(RETIREMENT_STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function clearRetirementStore(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.removeItem(RETIREMENT_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
