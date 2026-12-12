import assert from 'node:assert/strict';
import {
  BUDGET_EXPENSE_CATEGORIES,
  BudgetStoreState,
  computeBudgetRangeReport,
  computeMonthlyBudgetSummary,
  createEmptyBudgetStore,
  exportBudgetJson,
  exportBudgetTransactionsToCsv,
  parseAndValidateBudgetImport,
  sanitizePositiveAmount,
} from '../src/engines/tools/budget-engine';
import {
  calculateRetirementProjection,
  computeRetirementInsights,
  createDefaultRetirementInputs,
  createDefaultRetirementStore,
  exportRetirementJson,
  parseAndValidateRetirementImport,
} from '../src/engines/tools/retirement-engine';
import {
  calculateRetireAbroad,
  createDefaultRetireAbroadInputs,
  createDefaultRetireAbroadStore,
  exportRetireAbroadComparisonToCsv,
  exportRetireAbroadJson,
  isCityBenchmarkAvailable,
  parseAndValidateRetireAbroadImport,
} from '../src/engines/tools/retire-abroad-engine';
import {
  UNAVAILABLE_REGULATORY_MESSAGE,
  getCountryRegulatoryProfile,
} from '../src/data/retire-abroad-regulatory';
import { getToolsDictionary } from '../src/lib/i18n/tools';
import { FxSnapshot } from '../src/engines/fx/fx-service';

console.log('Running LivWorthy New Financial Tools Unit & Integration Suite...');

// 1. BUDGET TRACKER TESTS
{
  assert.strictEqual(BUDGET_EXPENSE_CATEGORIES.length, 15, 'Budget tracker supports 15 expense categories');
  assert.strictEqual(sanitizePositiveAmount('0'), null, 'Zero amount rejected cleanly');
  assert.strictEqual(sanitizePositiveAmount('-45.2'), null, 'Negative amount rejected cleanly');
  assert.strictEqual(sanitizePositiveAmount('NaN'), null, 'NaN rejected cleanly');
  assert.strictEqual(sanitizePositiveAmount('123.456'), 123.46, 'Positive amount rounded to cents');

  const empty = createEmptyBudgetStore('USD', '2026-05');
  const zeroSummary = computeMonthlyBudgetSummary(empty, '2026-05');
  assert.strictEqual(zeroSummary.totalMonthlyIncome, 0);
  assert.strictEqual(zeroSummary.savingsRatePct, 0, 'Zero income produces 0% savings rate without NaN');
  assert.ok(!Number.isNaN(zeroSummary.savingsRatePct));

  const state: BudgetStoreState = {
    schemaVersion: 1,
    currency: 'USD',
    selectedMonth: '2026-05',
    transactions: [
      {
        id: 'inc1',
        type: 'income',
        amountMajor: 1000,
        currency: 'USD',
        category: 'salary',
        frequency: 'weekly',
        date: '2026-05-01',
        description: '=HYPERLINK("bad") Weekly Pay',
        isRecurring: true,
        createdAt: '2026-05-01T00:00:00.000Z',
      },
      {
        id: 'exp_rent',
        type: 'expense',
        amountMajor: 2000,
        currency: 'USD',
        category: 'housing',
        frequency: 'monthly',
        date: '2026-05-01',
        description: 'Apartment Rent',
        isRecurring: true,
        createdAt: '2026-05-01T00:00:00.000Z',
      },
      {
        id: 'exp_annual',
        type: 'expense',
        amountMajor: 1200,
        currency: 'USD',
        category: 'insurance',
        frequency: 'yearly',
        date: '2026-04-01',
        description: 'Annual Insurance',
        isRecurring: true,
        createdAt: '2026-04-01T00:00:00.000Z',
      },
      {
        id: 'exp_sav',
        type: 'expense',
        amountMajor: 800,
        currency: 'USD',
        category: 'savings',
        frequency: 'monthly',
        date: '2026-05-05',
        description: 'Index ETF Transfer',
        isRecurring: true,
        createdAt: '2026-05-05T00:00:00.000Z',
      },
      {
        id: 'exp_fx',
        type: 'expense',
        amountMajor: 100,
        currency: 'EUR',
        category: 'dining',
        frequency: 'one-time',
        date: '2026-05-12',
        description: 'Euro Dinner',
        isRecurring: false,
        createdAt: '2026-05-12T00:00:00.000Z',
      },
    ],
    categoryBudgets: {
      housing: 2200, // ~90.9% -> approaching
      insurance: 80, // 100 / 80 = 125% -> over
    },
    updatedAt: '2026-05-12T00:00:00.000Z',
  };

  // Without FX rates: EUR expense flagged as unconverted, weekly pay = 1000 * 52 / 12 = 4333.33
  const sumNoFx = computeMonthlyBudgetSummary(state, '2026-05');
  assert.strictEqual(sumNoFx.unconvertedForeignCount, 1);
  assert.ok(Math.abs(sumNoFx.totalMonthlyIncome - 4333.33) < 0.05);
  assert.ok(Math.abs(sumNoFx.totalLivingExpenses - 2100) < 0.05);
  assert.strictEqual(sumNoFx.totalSavingsAllocated, 800);
  assert.strictEqual(sumNoFx.approachingCategories[0]?.category, 'housing');
  assert.strictEqual(sumNoFx.overspentCategories[0]?.category, 'insurance');

  // With FX rates: 1 EUR = 1.25 USD -> rates: { USD: 1, EUR: 0.8 }
  const sumWithFx = computeMonthlyBudgetSummary(state, '2026-05', { USD: 1, EUR: 0.8 });
  assert.strictEqual(sumWithFx.unconvertedForeignCount, 0);
  assert.ok(Math.abs(sumWithFx.totalLivingExpenses - 2225) < 0.1);

  // Month-over-Month Range Report
  const report = computeBudgetRangeReport(state, '2026-04', '2026-05');
  assert.strictEqual(report.monthsCount, 2);
  assert.ok(report.monthOverMonth !== null);
  assert.ok(report.monthOverMonth!.incomeDelta > 0);

  // CSV Formula-Injection Protection
  const csv = exportBudgetTransactionsToCsv(state);
  assert.ok(csv.includes("'=HYPERLINK"), 'Formula prefix escaped in CSV');

  // JSON Export/Import Roundtrip + Schema rejection
  const jsonExport = exportBudgetJson(state);
  const reimported = parseAndValidateBudgetImport(jsonExport);
  assert.strictEqual(reimported.valid, true);
  assert.strictEqual(parseAndValidateBudgetImport('{bad json').valid, false);
  assert.strictEqual(parseAndValidateBudgetImport('{"schemaVersion":999}').valid, false);

  console.log('✅ Budget Tracker engine assertions passed.');
}

// 2. RETIREMENT TRACKER TESTS
{
  const baseInputs = createDefaultRetirementInputs('USD');
  const proj = calculateRetirementProjection(baseInputs);

  // Exact Existing Savings FV: 50_000 * (1.065)^31
  const expectedFv = 50_000 * Math.pow(1.065, 31);
  assert.ok(
    Math.abs(proj.fvExistingSavingsNominal - expectedFv) < 1,
    `Expected FV ${expectedFv}, got ${proj.fvExistingSavingsNominal}`
  );
  // Real return Fisher equation: (1.065 / 1.025) - 1 = 3.9024%
  const expectedRealPct = ((1.065 / 1.025) - 1) * 100;
  assert.ok(Math.abs(proj.realAnnualReturnPct - expectedRealPct) < 0.01);
  // Nominal exceeds real under positive inflation
  assert.ok(proj.projectedCorpusNominal > proj.projectedCorpusReal);
  assert.ok(proj.requiredCorpusNominal > proj.requiredCorpusReal);

  // Pension reduces net monthly portfolio need & required corpus (no double counting!)
  const zeroPensionProj = calculateRetirementProjection({
    ...baseInputs,
    expectedPensionMonthlyToday: 0,
    otherRetirementIncomeMonthlyToday: 0,
  });
  assert.ok(
    zeroPensionProj.requiredCorpusReal > proj.requiredCorpusReal,
    'Pension reduces required portfolio size rather than double-counting'
  );

  // If guaranteed pension exceeds total monthly expenses, net portfolio need is 0
  const pensionCoversAll = calculateRetirementProjection({
    ...baseInputs,
    monthlyExpensesToday: 3000,
    healthcareAndContingencyMonthlyToday: 200,
    expectedPensionMonthlyToday: 4000,
    desiredLegacyAmountToday: 0,
  });
  assert.strictEqual(pensionCoversAll.netMonthlyPortfolioNeedToday, 0);
  assert.strictEqual(pensionCoversAll.requiredCorpusReal, 0);

  // Underfunded gap solver closes shortfall when extra monthly saving is added
  const underfundedInputs = {
    ...baseInputs,
    currentSavings: 5000,
    monthlyContribution: 300,
    monthlyExpensesToday: 6000,
    expectedPensionMonthlyToday: 500,
  };
  const gapProj = calculateRetirementProjection(underfundedInputs);
  assert.ok(gapProj.fundingSurplusOrGapCorpusReal < 0, 'Underfunded case has negative gap');
  assert.ok(gapProj.additionalMonthlySavingsRequired > 0, 'Solver computes positive extra monthly savings');
  const closedGapProj = calculateRetirementProjection({
    ...underfundedInputs,
    monthlyContribution: underfundedInputs.monthlyContribution + gapProj.additionalMonthlySavingsRequired + 1,
  });
  assert.ok(
    closedGapProj.projectedCorpusReal >= closedGapProj.requiredCorpusReal,
    'Adding computed extra monthly saving closes funding gap'
  );

  // Insights deltas monotonic
  const insights = computeRetirementInsights(baseInputs);
  assert.ok(insights.delayRetirementTwoYears.projectedCorpusRealDelta > 0);
  assert.ok(insights.increaseContributionTenPct.projectedCorpusRealDelta > 0);
  assert.ok(insights.higherInflationOnePct.projectedCorpusRealDelta < 0);
  assert.ok(insights.returnPlusOnePct.projectedCorpusRealDelta > 0);
  assert.ok(insights.returnMinusOnePct.projectedCorpusRealDelta < 0);

  // Store import/export
  const retStore = createDefaultRetirementStore('EUR');
  const retJson = exportRetirementJson(retStore);
  assert.strictEqual(parseAndValidateRetirementImport(retJson).valid, true);
  assert.strictEqual(parseAndValidateRetirementImport('{"invalid":true}').valid, false);

  console.log('✅ Retirement Tracker engine assertions passed.');
}

// 3. RETIRE ABROAD CALCULATOR & REGULATORY TESTS
{
  const mockFx: FxSnapshot = {
    id: 'test_fx',
    baseCurrency: 'USD',
    provider: 'Test FX',
    providerTimestamp: '2026-12-01T00:00:00.000Z',
    retrievedAt: '2026-12-01T00:00:00.000Z',
    status: 'CURRENT',
    rates: { USD: 1.0, EUR: 0.92, GBP: 0.79, THB: 34.5 },
    source: 'Test FX Provider',
  };

  assert.strictEqual(isCityBenchmarkAvailable('madrid'), true);
  assert.strictEqual(isCityBenchmarkAvailable('lisbon'), false, 'Lisbon unbenchmarked and must NOT silently fallback');

  const inputs = createDefaultRetireAbroadInputs();
  const resMadrid = calculateRetireAbroad(inputs, mockFx);
  assert.strictEqual(resMadrid.originBenchmarkAvailable, true);
  assert.strictEqual(resMadrid.destinationBenchmarkAvailable, true);
  assert.strictEqual(resMadrid.fxAvailableForPair, true);
  assert.ok((resMadrid.destinationMonthlyWithBufferDisplay ?? 0) > 0);
  assert.ok(resMadrid.rows.find((r) => r.categoryId === 'housing')?.destinationDataOrigin === 'dataset_benchmark');
  assert.ok(resMadrid.verifiedSources.length > 0);

  // Unbenchmarked destination (Portugal / Lisbon): MUST report unavailable instead of NYC costs
  const resLisbon = calculateRetireAbroad(
    {
      ...inputs,
      destinationCountryId: 'PT',
      destinationCityId: 'lisbon',
    },
    mockFx
  );
  assert.strictEqual(resLisbon.destinationBenchmarkAvailable, false);
  assert.strictEqual(resLisbon.hasAllDestinationCoreCategories, false);
  assert.strictEqual(resLisbon.verdict, 'incomplete_data');
  assert.strictEqual(
    resLisbon.rows.find((r) => r.categoryId === 'housing')?.destinationDataOrigin,
    'unavailable'
  );

  // User override updates row origin cleanly to 'user_override'
  const resCustomOverride = calculateRetireAbroad(
    {
      ...inputs,
      destinationCountryId: 'PT',
      destinationCityId: 'lisbon',
      destinationCategoryOverrides: {
        housing: 1400,
        food: 500,
        utilities: 160,
        transport: 50,
        healthcare: 220,
        lifestyle: 350,
      },
    },
    mockFx
  );
  assert.strictEqual(resCustomOverride.hasAllDestinationCoreCategories, true);
  assert.strictEqual(
    resCustomOverride.rows.find((r) => r.categoryId === 'housing')?.destinationDataOrigin,
    'user_override'
  );
  assert.ok(resCustomOverride.verdict !== 'incomplete_data');

  // Offline / Unavailable FX without manual override flags fxAvailableForPair = false honestly
  const resOfflineNoManual = calculateRetireAbroad(inputs, null);
  assert.strictEqual(resOfflineNoManual.fxAvailableForPair, false);
  assert.strictEqual(resOfflineNoManual.verdict, 'incomplete_data');

  // Manual FX mode works even when live FX is null
  const resManualFx = calculateRetireAbroad(
    {
      ...inputs,
      fxMode: 'manual',
      manualOriginToDestRate: 0.9,
    },
    null
  );
  assert.strictEqual(resManualFx.fxAvailableForPair, true);
  assert.strictEqual(resManualFx.fxStatus, 'MANUAL');
  assert.strictEqual(resManualFx.effectiveOriginToDestRate, 0.9);

  // Regulatory profiles: Verified country vs Unavailable country
  const regSpain = getCountryRegulatoryProfile('ES', 'Spain');
  assert.strictEqual(regSpain.taxAndForeignIncome.status, 'verified');
  assert.ok(regSpain.taxAndForeignIncome.officialUrl?.startsWith('https://'));

  const regThailand = getCountryRegulatoryProfile('TH', 'Thailand');
  assert.strictEqual(regThailand.taxAndForeignIncome.status, 'unavailable');
  assert.strictEqual(regThailand.residencyAndVisa.status, 'unavailable');
  assert.strictEqual(regThailand.healthcareAndInsurance.summary, UNAVAILABLE_REGULATORY_MESSAGE);

  // Storage & Exports
  const raStore = createDefaultRetireAbroadStore();
  assert.strictEqual(parseAndValidateRetireAbroadImport(exportRetireAbroadJson(raStore)).ok, true);
  assert.strictEqual(parseAndValidateRetireAbroadImport('bad').ok, false);
  assert.ok(exportRetireAbroadComparisonToCsv(resMadrid).includes('housing,'));

  // Dictionary Tier-1 check
  for (const loc of ['en', 'es', 'fr', 'ar', 'de', 'pt', 'hi', 'ur', 'zh', 'ja']) {
    const dict = getToolsDictionary(loc);
    assert.strictEqual(dict.isFallbackLanguage, false, `${loc} should have Tier-1 tools dictionary`);
  }
  assert.strictEqual(getToolsDictionary('it').isFallbackLanguage, true);

  console.log('✅ Retire Abroad Calculator, Regulatory & i18n assertions passed.');
}

console.log('🎉 All new financial tools tests passed.');

// Regression (12 Dec 2026): every /tools calculator stuck on "Calculating…"
// because renderPageHtml inserted bodyContent via String.replace with a
// template-string replacement, so "$'" sequences in the calculator script
// (e.g. cur:'$') were interpreted as replace patterns and corrupted the JS.
// Dynamic insertions must use replacer functions.
{
  const fs = await import('node:fs');
  const gen = fs.readFileSync('scripts/generate-seo.ts', 'utf8');
  assert.ok(
    gen.includes("() => `<div id=\"root\">${page.bodyContent}</div>`"),
    'bodyContent must be inserted with a replacer function, not a template string',
  );
  assert.ok(
    !gen.includes("html.replace('</body>', `${"),
    'body-end injections must use replacer functions',
  );
  console.log('✅ Calculator script replace-corruption regression assertions passed.');
}
