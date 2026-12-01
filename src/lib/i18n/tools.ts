import { SupportedLocale } from './types';

export interface ToolsDictionary {
  isFallbackLanguage: boolean;
  fallbackNotice: string;
  common: {
    privacyLocalNoticeTitle: string;
    privacyLocalNoticeBody: string;
    storageUnavailableWarning: string;
    corruptedResetWarning: string;
    exportJson: string;
    exportCsv: string;
    importJson: string;
    importSuccess: string;
    importErrorJson: string;
    importErrorSchema: string;
    resetAll: string;
    confirmResetTitle: string;
    confirmResetBody: string;
    confirmDeleteTitle: string;
    confirmDeleteBody: string;
    confirmAction: string;
    cancelAction: string;
    save: string;
    saved: string;
    add: string;
    edit: string;
    delete: string;
    duplicate: string;
    rename: string;
    load: string;
    close: string;
    monthLabel: string;
    currencyLabel: string;
    amountLabel: string;
    descriptionLabel: string;
    categoryLabel: string;
    dateLabel: string;
    frequencyLabel: string;
    recurringLabel: string;
    monthlyShort: string;
    annualShort: string;
    todayDollars: string;
    nominalDollars: string;
    verifiedSource: string;
    userEnteredValue: string;
    unavailableValue: string;
    optionalField: string;
    apply: string;
    clearOverride: string;
    refreshRates: string;
    loading: string;
  };
  budget: {
    pageTitle: string;
    pageSubtitle: string;
    tabOverview: string;
    tabTransactions: string;
    tabBudgets: string;
    tabReports: string;
    kpiIncome: string;
    kpiExpenses: string;
    kpiSavingsAllocated: string;
    kpiRemaining: string;
    kpiSavingsRate: string;
    kpiBudgetUsed: string;
    addIncomeTitle: string;
    addExpenseTitle: string;
    editTransactionTitle: string;
    typeIncome: string;
    typeExpense: string;
    freqMonthly: string;
    freqWeekly: string;
    freqYearly: string;
    freqOneTime: string;
    descriptionPlaceholder: string;
    amountPlaceholder: string;
    invalidAmountError: string;
    invalidDateError: string;
    loadSampleData: string;
    noTransactionsEmpty: string;
    noBudgetsEmpty: string;
    filterSearchPlaceholder: string;
    filterAllTypes: string;
    filterAllCategories: string;
    filterMonthPrefix: string;
    incomeVsExpenseChartTitle: string;
    categoryBreakdownTitle: string;
    budgetProgressTitle: string;
    overspentAlertTitle: string;
    approachingAlertTitle: string;
    setBudgetHeader: string;
    budgetLimitLabel: string;
    actualSpentLabel: string;
    remainingLabel: string;
    utilizationLabel: string;
    statusUnder: string;
    statusApproaching: string;
    statusOver: string;
    statusUnbudgeted: string;
    reportStartMonth: string;
    reportEndMonth: string;
    reportMonthsCount: string;
    reportAvgIncome: string;
    reportAvgExpenses: string;
    reportAvgSavingsRate: string;
    reportMomTitle: string;
    reportTrendTitle: string;
    reportTopCategoriesTitle: string;
    unconvertedForeignWarning: string;
    recurringBadge: string;
    oneTimeBadge: string;
    saveTransactionCta: string;
    incomeCategories: Record<string, string>;
    expenseCategories: Record<string, string>;
  };
  retirement: {
    pageTitle: string;
    pageSubtitle: string;
    scenarioTitle: string;
    scenarioConservative: string;
    scenarioBase: string;
    scenarioOptimistic: string;
    scenarioHint: string;
    displayModeLabel: string;
    displayRealLabel: string;
    displayNominalLabel: string;
    displayBothLabel: string;
    sectionTimelineProfile: string;
    sectionSavingsContributions: string;
    sectionExpensesPension: string;
    sectionReturnTargets: string;
    currentAge: string;
    retirementAge: string;
    lifeExpectancy: string;
    currentSavings: string;
    monthlyContribution: string;
    annualStepUpPct: string;
    expectedReturnPct: string;
    expectedInflationPct: string;
    monthlyExpensesToday: string;
    healthcareContingencyToday: string;
    expectedPensionToday: string;
    otherIncomeToday: string;
    withdrawalRatePct: string;
    desiredLegacyToday: string;
    ageValidationWarning: string;
    kpiProjectedCorpus: string;
    kpiRequiredCorpus: string;
    kpiSurplusOrGap: string;
    kpiGoalProgress: string;
    kpiExtraMonthlyNeeded: string;
    kpiSustainableMonthlyIncome: string;
    kpiRunwayDepletion: string;
    runwaySustainsFull: string;
    runwayDepletesAtAge: string;
    incomeBreakdownTitle: string;
    nonPortfolioPensionLabel: string;
    portfolioDrawLabel: string;
    nonDoubleCountNote: string;
    growthChartTitle: string;
    expenseVsIncomeChartTitle: string;
    scenarioComparisonTitle: string;
    existingSavingsFvLabel: string;
    contributionsFvLabel: string;
    realReturnBadge: string;
    yearsToRetirementBadge: string;
    insightsTitle: string;
    insightDelayTwoYears: string;
    insightIncreaseContrib: string;
    insightHigherInflation: string;
    insightReturnSensitivity: string;
    methodologyTitle: string;
    methodologySubtitle: string;
    formulaExistingFv: string;
    formulaContrib: string;
    formulaInflation: string;
    formulaRealReturn: string;
    formulaTarget: string;
    chartLegendCorpus: string;
    chartLegendRequired: string;
    chartLegendContribs: string;
    chartAgePrefix: string;
    shortfallLabel: string;
    onTrackLabel: string;
  };
  retireAbroad: {
    pageTitle: string;
    pageSubtitle: string;
    sectionLocations: string;
    sectionHousehold: string;
    sectionFinancials: string;
    sectionFxControl: string;
    originCountryLabel: string;
    originCityLabel: string;
    destinationCountryLabel: string;
    destinationCityLabel: string;
    scenarioNameLabel: string;
    adultsLabel: string;
    housingTypeLabel: string;
    areaTypeLabel: string;
    lifestyleLevelLabel: string;
    transportModeLabel: string;
    displayCurrencyLabel: string;
    displayOrigin: string;
    displayDestination: string;
    displayUsd: string;
    housingOptions: Record<string, string>;
    areaOptions: Record<string, string>;
    lifestyleOptions: Record<string, string>;
    transportOptions: Record<string, string>;
    monthlyPensionOriginLabel: string;
    effectiveTaxPctLabel: string;
    effectiveTaxDisclaimer: string;
    retirementCorpusOriginLabel: string;
    expectedReturnPctLabel: string;
    safeWithdrawalRatePctLabel: string;
    contingencyBufferPctLabel: string;
    relocationCostOriginLabel: string;
    fxModeLive: string;
    fxModeManual: string;
    manualFxRateLabel: string;
    fxStatusLabel: string;
    fxUnavailableWarning: string;
    cityBenchmarkUnavailableTitle: string;
    cityBenchmarkUnavailableBody: string;
    verdictSurplus: string;
    verdictTight: string;
    verdictShortfall: string;
    verdictIncomplete: string;
    kpiDestMonthlyCost: string;
    kpiOriginMonthlyCost: string;
    kpiCostDelta: string;
    kpiMonthlyBudgetVsCost: string;
    kpiRunwayYears: string;
    kpiCorpusRequired: string;
    runwaySelfSustaining: string;
    comparisonTableTitle: string;
    colCategory: string;
    colOriginCost: string;
    colDestCost: string;
    colDifference: string;
    colProvenance: string;
    colOverride: string;
    originBenchmarkBadge: string;
    originOverrideBadge: string;
    originUnavailableBadge: string;
    regulatoryTitle: string;
    regulatorySubtitle: string;
    dimTaxForeign: string;
    dimPension: string;
    dimResidencyVisa: string;
    dimHealthcare: string;
    savedComparisonsTitle: string;
    saveComparisonCta: string;
    noSavedComparisons: string;
    comparisonNamePlaceholder: string;
    categories: Record<string, string>;
  };
}

const EN_TOOLS: ToolsDictionary = {
  isFallbackLanguage: false,
  fallbackNotice: '',
  common: {
    privacyLocalNoticeTitle: 'Private Local-First Storage',
    privacyLocalNoticeBody:
      'Your budgets, transactions, and retirement figures stay strictly in this browser. Nothing is transmitted to LivWorthy servers or analytics.',
    storageUnavailableWarning:
      'Browser local storage is currently disabled or restricted. Your session stays active in memory; use Export JSON to save a backup copy.',
    corruptedResetWarning:
      'Corrupted saved data was detected and safely reset to avoid calculation errors.',
    exportJson: 'Export JSON',
    exportCsv: 'Export CSV',
    importJson: 'Import JSON',
    importSuccess: 'Backup imported and verified.',
    importErrorJson: 'The selected file is not valid JSON.',
    importErrorSchema: 'The JSON file did not match the expected schema.',
    resetAll: 'Reset All Data',
    confirmResetTitle: 'Confirm Complete Reset',
    confirmResetBody:
      'This permanently removes all locally saved entries for this tool in this browser. Export a JSON backup first if you want to keep a copy.',
    confirmDeleteTitle: 'Confirm Deletion',
    confirmDeleteBody: 'Are you sure you want to remove this entry?',
    confirmAction: 'Yes, Proceed',
    cancelAction: 'Cancel',
    save: 'Save',
    saved: 'Saved locally',
    add: 'Add',
    edit: 'Edit',
    delete: 'Delete',
    duplicate: 'Duplicate',
    rename: 'Rename',
    load: 'Load',
    close: 'Close',
    monthLabel: 'Month',
    currencyLabel: 'Currency',
    amountLabel: 'Amount',
    descriptionLabel: 'Description',
    categoryLabel: 'Category',
    dateLabel: 'Date',
    frequencyLabel: 'Frequency',
    recurringLabel: 'Recurring item',
    monthlyShort: 'Monthly',
    annualShort: 'Annual',
    todayDollars: "Today's Purchasing Power",
    nominalDollars: 'Future Nominal Value',
    verifiedSource: 'Official Source',
    userEnteredValue: 'User Override',
    unavailableValue: 'Unavailable',
    optionalField: 'Optional',
    apply: 'Apply',
    clearOverride: 'Reset to benchmark',
    refreshRates: 'Refresh live FX',
    loading: 'Loading...',
  },
  budget: {
    pageTitle: 'Personal Budget Tracker',
    pageSubtitle:
      'Track recurring and one-time income, categorize spending across 15 categories, enforce monthly category caps, and review multi-month cash flow privately in your browser.',
    tabOverview: 'Dashboard',
    tabTransactions: 'Income & Expenses',
    tabBudgets: 'Category Budgets',
    tabReports: 'Reports & Trends',
    kpiIncome: 'Monthly Income',
    kpiExpenses: 'Living Expenses',
    kpiSavingsAllocated: 'Savings Transfers',
    kpiRemaining: 'Remaining Balance',
    kpiSavingsRate: 'Savings Rate',
    kpiBudgetUsed: 'Budget Utilization',
    addIncomeTitle: 'Add Income Entry',
    addExpenseTitle: 'Add Expense Entry',
    editTransactionTitle: 'Edit Transaction',
    typeIncome: 'Income',
    typeExpense: 'Expense',
    freqMonthly: 'Monthly',
    freqWeekly: 'Weekly (prorated ×52/12)',
    freqYearly: 'Yearly (prorated ÷12)',
    freqOneTime: 'One-Time',
    descriptionPlaceholder: 'e.g., Monthly salary, Rent, Grocery run',
    amountPlaceholder: '0.00',
    invalidAmountError: 'Enter a valid amount greater than zero.',
    invalidDateError: 'Select a valid YYYY-MM-DD date.',
    loadSampleData: 'Load Example Budget',
    noTransactionsEmpty: 'No entries recorded yet. Add your monthly income or an expense below, or load an editable example budget.',
    noBudgetsEmpty: 'Set monthly category limits to monitor utilization and overspending alerts.',
    filterSearchPlaceholder: 'Search descriptions...',
    filterAllTypes: 'All Types',
    filterAllCategories: 'All Categories',
    filterMonthPrefix: 'Active Month',
    incomeVsExpenseChartTitle: 'Cash Flow Allocation',
    categoryBreakdownTitle: 'Spending by Category',
    budgetProgressTitle: 'Monthly Category Budgets',
    overspentAlertTitle: 'Overspent Categories',
    approachingAlertTitle: 'Approaching Budget Limit (≥ 80%)',
    setBudgetHeader: 'Edit Monthly Category Caps',
    budgetLimitLabel: 'Monthly Cap',
    actualSpentLabel: 'Actual Spent',
    remainingLabel: 'Remaining',
    utilizationLabel: 'Used',
    statusUnder: 'On Track',
    statusApproaching: 'Approaching',
    statusOver: 'Over Budget',
    statusUnbudgeted: 'No Limit',
    reportStartMonth: 'From Month',
    reportEndMonth: 'To Month',
    reportMonthsCount: 'Months in Range',
    reportAvgIncome: 'Avg Monthly Income',
    reportAvgExpenses: 'Avg Monthly Living Spend',
    reportAvgSavingsRate: 'Period Savings Rate',
    reportMomTitle: 'Month-over-Month Change',
    reportTrendTitle: 'Multi-Month Income vs Expenses',
    reportTopCategoriesTitle: 'Period Category Share',
    unconvertedForeignWarning:
      'Some foreign-currency entries could not be converted without a live FX rate and are excluded from totals.',
    recurringBadge: 'Recurring',
    oneTimeBadge: 'One-Time',
    saveTransactionCta: 'Save Entry',
    incomeCategories: {
      salary: 'Salary & Wages',
      freelance: 'Freelance & Consulting',
      bonus: 'Bonus & Commission',
      investment: 'Dividends & Interest',
      pension: 'Pension & Annuity',
      rental: 'Rental Income',
      other: 'Other Income',
    },
    expenseCategories: {
      housing: 'Housing & Rent',
      utilities: 'Utilities & Internet',
      groceries: 'Groceries',
      dining: 'Dining Out',
      transportation: 'Transportation & Transit',
      healthcare: 'Healthcare & Medical',
      insurance: 'Insurance',
      education: 'Education',
      shopping: 'Shopping & Clothing',
      entertainment: 'Entertainment & Subscriptions',
      travel: 'Travel',
      debt: 'Debt Repayment',
      family: 'Family & Childcare',
      savings: 'Dedicated Savings / Investing',
      other: 'Other Expenses',
    },
  },
  retirement: {
    pageTitle: 'Retirement Planner & Corpus Tracker',
    pageSubtitle:
      'Model accumulation with annual contribution step-ups, separate future nominal dollars from real purchasing power, track pension offsets without double-counting, and stress-test retirement scenarios.',
    scenarioTitle: 'Scenario Model',
    scenarioConservative: 'Conservative',
    scenarioBase: 'Base Case',
    scenarioOptimistic: 'Optimistic',
    scenarioHint: 'Select or edit assumptions below — each scenario retains its own return, inflation, step-up, and withdrawal parameters.',
    displayModeLabel: 'Display Basis',
    displayRealLabel: "Real (Today's Purchasing Power)",
    displayNominalLabel: 'Nominal (Future Dollars)',
    displayBothLabel: 'Dual Comparison',
    sectionTimelineProfile: '1. Age & Planning Horizon',
    sectionSavingsContributions: '2. Savings & Contributions',
    sectionExpensesPension: '3. Retirement Expenses & Guaranteed Income',
    sectionReturnTargets: '4. Return, Inflation & Withdrawal Assumptions',
    currentAge: 'Current Age',
    retirementAge: 'Target Retirement Age',
    lifeExpectancy: 'Plan Through Age (Life Expectancy)',
    currentSavings: 'Current Invested Retirement Savings',
    monthlyContribution: 'Current Monthly Contribution',
    annualStepUpPct: 'Annual Contribution Increase (%)',
    expectedReturnPct: 'Expected Annual Nominal Return (%)',
    expectedInflationPct: 'Expected Annual Inflation (%)',
    monthlyExpensesToday: "Monthly Living Expenses (Today's Value)",
    healthcareContingencyToday: "Monthly Healthcare & Buffer (Today's Value)",
    expectedPensionToday: "Expected State/Private Pension (Today's Value)",
    otherIncomeToday: "Other Guaranteed Retirement Income (Today's Value)",
    withdrawalRatePct: 'Illustrative Annual Withdrawal Rate (%)',
    desiredLegacyToday: "Target Remaining Legacy Estate (Today's Value)",
    ageValidationWarning:
      'Ensure retirement age is higher than current age and life expectancy exceeds retirement age for an accurate projection.',
    kpiProjectedCorpus: 'Projected Corpus at Retirement',
    kpiRequiredCorpus: 'Target Required Corpus',
    kpiSurplusOrGap: 'Funding Surplus / Shortfall',
    kpiGoalProgress: 'Goal Funding Progress',
    kpiExtraMonthlyNeeded: 'Extra Monthly Saving to Close Gap',
    kpiSustainableMonthlyIncome: 'Sustainable Monthly Income',
    kpiRunwayDepletion: 'Portfolio Longevity Estimate',
    runwaySustainsFull: 'Sustains through life expectancy',
    runwayDepletesAtAge: 'Estimated depletion at age',
    incomeBreakdownTitle: 'Retirement Income Stream Breakdown (Never Double-Counted)',
    nonPortfolioPensionLabel: 'Guaranteed Pension & Other Non-Portfolio Income',
    portfolioDrawLabel: 'Net Portfolio Withdrawal at Chosen Rate',
    nonDoubleCountNote:
      'Required portfolio size is calculated strictly on living + healthcare costs minus guaranteed pension/other income so non-portfolio streams reduce required savings accurately.',
    growthChartTitle: 'Portfolio Growth & Drawdown Trajectory',
    expenseVsIncomeChartTitle: 'Future Retirement Expenses vs Sustainable Income',
    scenarioComparisonTitle: 'Scenario Sensitivity Overview',
    existingSavingsFvLabel: 'Existing Savings Compounded',
    contributionsFvLabel: 'New Contributions + Returns',
    realReturnBadge: 'Real Return',
    yearsToRetirementBadge: 'Years to Retire',
    insightsTitle: 'What-If Sensitivity Insights',
    insightDelayTwoYears: 'Delay Retirement by 2 Years',
    insightIncreaseContrib: 'Raise Monthly Contribution by +10%',
    insightHigherInflation: 'If Inflation Runs +1.0% Higher',
    insightReturnSensitivity: 'Market Return ±1.0% Swing Impact',
    methodologyTitle: 'Calculation Methodology & Formulas',
    methodologySubtitle: 'Deterministic year-by-year compounding & Fisher inflation math',
    formulaExistingFv: 'Existing Savings Growth: FV = CurrentSavings × (1 + r)^n',
    formulaContrib:
      'Monthly Contributions: Effective monthly rate r_m = (1 + r)^(1/12) − 1 compounded with annual step-ups',
    formulaInflation: 'Inflation Adjustment: FutureExpenses = ExpensesToday × (1 + inflation)^years',
    formulaRealReturn: 'Real Annual Return (Fisher): RealRate = ((1 + NominalReturn) ÷ (1 + Inflation)) − 1',
    formulaTarget:
      'Target Corpus: ((AnnualExpensesNominal − AnnualGuaranteedPensionNominal) ÷ WithdrawalRate) + InflationAdjustedLegacy',
    chartLegendCorpus: 'Projected Balance',
    chartLegendRequired: 'Target Corpus Line',
    chartLegendContribs: 'Cumulative Principal + Savings',
    chartAgePrefix: 'Age',
    shortfallLabel: 'Shortfall',
    onTrackLabel: 'On Track / Surplus',
  },
  retireAbroad: {
    pageTitle: 'Retire Abroad Feasibility & Cost Comparison',
    pageSubtitle:
      'Compare verified monthly retirement living costs across origin and destination cities, track live or custom FX rates, test pension & portfolio runway, and inspect official government guidance.',
    sectionLocations: '1. Origin & Target Destination',
    sectionHousehold: '2. Retirement Lifestyle & Housing',
    sectionFinancials: '3. Pension, Taxes & Portfolio Runway',
    sectionFxControl: '4. Currency & FX Basis',
    originCountryLabel: 'Origin Country',
    originCityLabel: 'Origin City',
    destinationCountryLabel: 'Destination Country',
    destinationCityLabel: 'Destination City',
    scenarioNameLabel: 'Comparison Label',
    adultsLabel: 'Retirees (Adults)',
    housingTypeLabel: 'Housing Size',
    areaTypeLabel: 'Neighborhood Tier',
    lifestyleLevelLabel: 'Spending Style',
    transportModeLabel: 'Primary Transport',
    displayCurrencyLabel: 'Display Currency',
    displayOrigin: 'Origin Currency',
    displayDestination: 'Destination Currency',
    displayUsd: 'US Dollars (USD)',
    housingOptions: {
      studio: 'Studio Apartment',
      '1-bedroom': '1-Bedroom Apartment',
      '2-bedroom': '2-Bedroom Apartment',
      '3-bedroom': '3-Bedroom Residence',
    },
    areaOptions: {
      budget: 'Budget / Outer District (-15%)',
      typical: 'Typical Residential Area',
      premium: 'Prime / Central Area (+35%)',
    },
    lifestyleOptions: {
      essential: 'Essential & Frugal',
      moderate: 'Balanced Comfort',
      comfortable: 'Enhanced / Travel & Dining',
    },
    transportOptions: {
      public_transit: 'Public Transit',
      car: 'Private Vehicle',
      transit_and_rideshare: 'Transit + Rideshare',
      walking_biking: 'Walk / Bicycle',
    },
    monthlyPensionOriginLabel: 'Monthly Gross Pension / Passive Income (Origin Currency)',
    effectiveTaxPctLabel: 'Estimated Tax & Withholding Rate (%)',
    effectiveTaxDisclaimer:
      'User planning assumption — confirm actual cross-border treaty & residency tax rates with official authorities below.',
    retirementCorpusOriginLabel: 'Investable Retirement Corpus (Origin Currency)',
    expectedReturnPctLabel: 'Expected Portfolio Return (%/yr)',
    safeWithdrawalRatePctLabel: 'Portfolio Safe Withdrawal Rate (%/yr)',
    contingencyBufferPctLabel: 'Retiree Cost Buffer / Margin (%)',
    relocationCostOriginLabel: 'One-Time Relocation & Visa Setup Cost',
    fxModeLive: 'Live / Cached FX Rate',
    fxModeManual: 'Manual Custom FX Rate',
    manualFxRateLabel: 'Custom Exchange Rate',
    fxStatusLabel: 'FX Status',
    fxUnavailableWarning:
      'Live exchange rates are currently unreachable for this currency pair. Retry live FX or enter a Manual Custom FX Rate below to unlock converted totals.',
    cityBenchmarkUnavailableTitle: 'Verified Benchmark Unavailable for This City',
    cityBenchmarkUnavailableBody:
      'LivWorthy does not have a verified primary-source cost benchmark for this city yet and never substitutes another city. Enter your own monthly estimates below (clearly labeled as User Override).',
    verdictSurplus: 'Strong Financial Surplus',
    verdictTight: 'Tight / Marginal Cushion',
    verdictShortfall: 'Projected Monthly Shortfall',
    verdictIncomplete: 'Incomplete Benchmark or FX Data',
    kpiDestMonthlyCost: 'Estimated Destination Monthly Cost',
    kpiOriginMonthlyCost: 'Origin Baseline Monthly Cost',
    kpiCostDelta: 'Monthly Cost Change Abroad',
    kpiMonthlyBudgetVsCost: 'Net Monthly Surplus / Deficit',
    kpiRunwayYears: 'Portfolio Runway Abroad',
    kpiCorpusRequired: 'Target Corpus Needed (Abroad)',
    runwaySelfSustaining: '60+ Years (Self-Sustaining)',
    comparisonTableTitle: 'Category-by-Category Cost Breakdown & Data Provenance',
    colCategory: 'Category',
    colOriginCost: 'Origin / mo',
    colDestCost: 'Destination / mo',
    colDifference: 'Monthly Delta',
    colProvenance: 'Data Origin & Official Source',
    colOverride: 'Customize Dest.',
    originBenchmarkBadge: 'Dataset Benchmark',
    originOverrideBadge: 'User Override',
    originUnavailableBadge: 'Unavailable',
    regulatoryTitle: 'Verified Country Regulatory, Tax, Visa & Healthcare Overview',
    regulatorySubtitle:
      'Official primary-source portals checked by LivWorthy. Any unverified policy area is explicitly marked unavailable rather than guessed.',
    dimTaxForeign: 'Income Tax & Foreign Pensions',
    dimPension: 'Pension & Social Security Coordination',
    dimResidencyVisa: 'Residency & Visa Pathways',
    dimHealthcare: 'Healthcare & Insurance Access',
    savedComparisonsTitle: 'Saved Abroad Comparisons (Local Browser Only)',
    saveComparisonCta: 'Save Current Comparison',
    noSavedComparisons: 'No comparisons saved yet. Save scenarios to compare cities side by side across sessions.',
    comparisonNamePlaceholder: 'e.g., Lisbon vs Austin Retire Plan',
    categories: {
      housing: 'Housing & Rent',
      food: 'Groceries & Dining',
      utilities: 'Utilities, Water & Internet',
      transport: 'Transportation',
      healthcare: 'Healthcare & Out-of-Pocket',
      lifestyle: 'Lifestyle & Leisure',
      insurance: 'Visa / Expat Health Insurance',
      visa_admin: 'Visa Renewal & Legal Admin',
      misc: 'Contingency / Misc.',
    },
  },
};

const ES_TOOLS: ToolsDictionary = {
  ...EN_TOOLS,
  isFallbackLanguage: false,
  common: {
    privacyLocalNoticeTitle: 'Almacenamiento privado local',
    privacyLocalNoticeBody:
      'Sus presupuestos, movimientos y cifras de jubilación permanecen solo en este navegador. No se envía nada a servidores ni analítica.',
    storageUnavailableWarning:
      'El almacenamiento local está desactivado en este navegador. Use Exportar JSON para guardar una copia.',
    corruptedResetWarning:
      'Se detectaron datos guardados dañados y se restablecieron de forma segura.',
    exportJson: 'Exportar JSON',
    exportCsv: 'Exportar CSV',
    importJson: 'Importar JSON',
    importSuccess: 'Copia importada y verificada.',
    importErrorJson: 'El archivo seleccionado no es un JSON válido.',
    importErrorSchema: 'El archivo JSON no coincide con el esquema esperado.',
    resetAll: 'Restablecer todo',
    confirmResetTitle: 'Confirmar restablecimiento total',
    confirmResetBody:
      'Esta acción elimina permanentemente todos los datos locales de esta herramienta. Exporte JSON antes si desea conservar copia.',
    confirmDeleteTitle: 'Confirmar eliminación',
    confirmDeleteBody: '¿Seguro que desea eliminar esta entrada?',
    confirmAction: 'Sí, continuar',
    cancelAction: 'Cancelar',
    save: 'Guardar',
    saved: 'Guardado localmente',
    add: 'Añadir',
    edit: 'Editar',
    delete: 'Eliminar',
    duplicate: 'Duplicar',
    rename: 'Renombrar',
    load: 'Cargar',
    close: 'Cerrar',
    monthLabel: 'Mes',
    currencyLabel: 'Moneda',
    amountLabel: 'Importe',
    descriptionLabel: 'Descripción',
    categoryLabel: 'Categoría',
    dateLabel: 'Fecha',
    frequencyLabel: 'Frecuencia',
    recurringLabel: 'Movimiento recurrente',
    monthlyShort: 'Mensual',
    annualShort: 'Anual',
    todayDollars: 'Poder adquisitivo actual',
    nominalDollars: 'Valor nominal futuro',
    verifiedSource: 'Fuente oficial',
    userEnteredValue: 'Ajuste manual',
    unavailableValue: 'No disponible',
    optionalField: 'Opcional',
    apply: 'Aplicar',
    clearOverride: 'Restaurar referencia',
    refreshRates: 'Actualizar FX en vivo',
    loading: 'Cargando...',
  },
  budget: {
    ...EN_TOOLS.budget,
    pageTitle: 'Control de Presupuesto Personal',
    pageSubtitle:
      'Registre ingresos y gastos por categoría, controle límites mensuales y analice su flujo de caja en varios meses desde su navegador.',
    tabOverview: 'Resumen',
    tabTransactions: 'Ingresos y gastos',
    tabBudgets: 'Límites por categoría',
    tabReports: 'Informes y tendencias',
    kpiIncome: 'Ingresos del mes',
    kpiExpenses: 'Gastos corrientes',
    kpiSavingsAllocated: 'Ahorro asignado',
    kpiRemaining: 'Saldo restante',
    kpiSavingsRate: 'Tasa de ahorro',
    kpiBudgetUsed: 'Uso del presupuesto',
    addIncomeTitle: 'Añadir ingreso',
    addExpenseTitle: 'Añadir gasto',
    editTransactionTitle: 'Editar movimiento',
    typeIncome: 'Ingreso',
    typeExpense: 'Gasto',
    freqMonthly: 'Mensual',
    freqWeekly: 'Semanal (×52/12)',
    freqYearly: 'Anual (÷12)',
    freqOneTime: 'Puntual',
    descriptionPlaceholder: 'Ej. Nómina mensual, Alquiler, Supermercado',
    invalidAmountError: 'Introduzca un importe válido mayor que cero.',
    invalidDateError: 'Seleccione una fecha válida AAAA-MM-DD.',
    loadSampleData: 'Cargar ejemplo',
    noTransactionsEmpty: 'Aún no hay movimientos. Añada un ingreso o gasto o cargue el ejemplo editable.',
    noBudgetsEmpty: 'Configure límites mensuales por categoría para activar alertas de gasto.',
    filterSearchPlaceholder: 'Buscar por descripción...',
    filterAllTypes: 'Todos los tipos',
    filterAllCategories: 'Todas las categorías',
    filterMonthPrefix: 'Mes activo',
    incomeVsExpenseChartTitle: 'Distribución del flujo mensual',
    categoryBreakdownTitle: 'Gasto por categoría',
    budgetProgressTitle: 'Seguimiento por categoría',
    overspentAlertTitle: 'Categorías excedidas',
    approachingAlertTitle: 'Cerca del límite (≥ 80 %)',
    setBudgetHeader: 'Configurar límites mensuales',
    budgetLimitLabel: 'Límite mensual',
    actualSpentLabel: 'Gastado real',
    remainingLabel: 'Disponible',
    utilizationLabel: 'Uso',
    statusUnder: 'En rango',
    statusApproaching: 'Alerta',
    statusOver: 'Excedido',
    statusUnbudgeted: 'Sin límite',
    reportStartMonth: 'Mes inicial',
    reportEndMonth: 'Mes final',
    reportMonthsCount: 'Meses analizados',
    reportAvgIncome: 'Ingreso medio mensual',
    reportAvgExpenses: 'Gasto medio mensual',
    reportAvgSavingsRate: 'Tasa media de ahorro',
    reportMomTitle: 'Variación intermensual',
    reportTrendTitle: 'Tendencia ingresos vs gastos',
    reportTopCategoriesTitle: 'Peso por categoría en el periodo',
    unconvertedForeignWarning:
      'Algunas partidas en otra moneda no pudieron convertirse sin tipo FX activo y se excluyen del total.',
    recurringBadge: 'Recurrente',
    oneTimeBadge: 'Puntual',
    saveTransactionCta: 'Guardar movimiento',
    incomeCategories: {
      salary: 'Salario y nómina',
      freelance: 'Autónomo / Consultoría',
      bonus: 'Bonos e incentivos',
      investment: 'Dividendos e intereses',
      pension: 'Pensión',
      rental: 'Ingresos por alquiler',
      other: 'Otros ingresos',
    },
    expenseCategories: {
      housing: 'Vivienda y alquiler',
      utilities: 'Suministros e internet',
      groceries: 'Alimentación',
      dining: 'Restaurantes',
      transportation: 'Transporte',
      healthcare: 'Salud y farmacia',
      insurance: 'Seguros',
      education: 'Educación',
      shopping: 'Compras y ropa',
      entertainment: 'Ocio y suscripciones',
      travel: 'Viajes',
      debt: 'Pago de deudas',
      family: 'Familia y cuidado',
      savings: 'Ahorro / Inversión',
      other: 'Otros gastos',
    },
  },
  retirement: {
    ...EN_TOOLS.retirement,
    pageTitle: 'Planificador de Jubilación',
    pageSubtitle:
      'Modele el crecimiento compuesto con incrementos anuales, separe valores nominales y reales, incorpore pensiones sin duplicarlas y compare escenarios.',
    scenarioTitle: 'Escenario',
    scenarioConservative: 'Conservador',
    scenarioBase: 'Caso base',
    scenarioOptimistic: 'Optimista',
    scenarioHint: 'Cada escenario conserva su propia rentabilidad, inflación, incremento anual y tasa de retiro.',
    displayModeLabel: 'Base de visualización',
    displayRealLabel: 'Real (poder adquisitivo hoy)',
    displayNominalLabel: 'Nominal (valor futuro)',
    displayBothLabel: 'Comparación dual',
    sectionTimelineProfile: '1. Edad y horizonte',
    sectionSavingsContributions: '2. Ahorro y aportaciones',
    sectionExpensesPension: '3. Gastos y pensión esperada',
    sectionReturnTargets: '4. Rentabilidad, inflación y retiro',
    currentAge: 'Edad actual',
    retirementAge: 'Edad de jubilación',
    lifeExpectancy: 'Horizonte hasta edad',
    currentSavings: 'Ahorro invertido actual',
    monthlyContribution: 'Aportación mensual actual',
    annualStepUpPct: 'Incremento anual de aportación (%)',
    expectedReturnPct: 'Rentabilidad nominal esperada (%)',
    expectedInflationPct: 'Inflación anual estimada (%)',
    monthlyExpensesToday: 'Gasto mensual de vida (hoy)',
    healthcareContingencyToday: 'Salud e imprevistos mensuales (hoy)',
    expectedPensionToday: 'Pensión pública/privada esperada (hoy)',
    otherIncomeToday: 'Otros ingresos garantizados (hoy)',
    withdrawalRatePct: 'Tasa ilustrativa de retiro anual (%)',
    desiredLegacyToday: 'Patrimonio legado objetivo (hoy)',
    ageValidationWarning:
      'La edad de jubilación debe superar la edad actual y la esperanza de vida debe superar la de jubilación.',
    kpiProjectedCorpus: 'Capital proyectado',
    kpiRequiredCorpus: 'Capital objetivo requerido',
    kpiSurplusOrGap: 'Superávit / Déficit de capital',
    kpiGoalProgress: 'Progreso hacia el objetivo',
    kpiExtraMonthlyNeeded: 'Ahorro mensual adicional necesario',
    kpiSustainableMonthlyIncome: 'Renta mensual sostenible',
    kpiRunwayDepletion: 'Duración estimada del fondo',
    runwaySustainsFull: 'Cubre toda la esperanza de vida',
    runwayDepletesAtAge: 'Agotamiento estimado a edad',
    incomeBreakdownTitle: 'Fuentes de ingreso en la jubilación (sin doble conteo)',
    nonPortfolioPensionLabel: 'Pensión garantizada y otros ingresos',
    portfolioDrawLabel: 'Retiro neto del patrimonio',
    nonDoubleCountNote:
      'El capital objetivo cubre únicamente los gastos netos tras restar pensiones garantizadas.',
    growthChartTitle: 'Trayectoria del fondo hasta jubilación y retiro',
    expenseVsIncomeChartTitle: 'Gastos estimados vs capacidad mensual',
    scenarioComparisonTitle: 'Comparación entre escenarios',
    existingSavingsFvLabel: 'Valor futuro del ahorro actual',
    contributionsFvLabel: 'Nuevas aportaciones compuestas',
    realReturnBadge: 'Rentabilidad real',
    yearsToRetirementBadge: 'Años hasta jubilarse',
    insightsTitle: 'Análisis de sensibilidad',
    insightDelayTwoYears: 'Retrasar jubilación +2 años',
    insightIncreaseContrib: 'Aumentar aportación +10 %',
    insightHigherInflation: 'Si la inflación sube +1,0 %',
    insightReturnSensitivity: 'Impacto de variación ±1,0 % en retorno',
    methodologyTitle: 'Metodología y fórmulas',
    methodologySubtitle: 'Capitalización determinista anual e inflación de Fisher',
    shortfallLabel: 'Déficit',
    onTrackLabel: 'Cubierto / Superávit',
  },
  retireAbroad: {
    ...EN_TOOLS.retireAbroad,
    pageTitle: 'Calculadora de Jubilación en el Extranjero',
    pageSubtitle:
      'Compare el coste mensual verificado entre su ciudad de origen y su destino, ajuste divisas y verifique fuentes oficiales de impuestos, pensión y visado.',
    sectionLocations: '1. Origen y destino',
    sectionHousehold: '2. Hogar y vivienda',
    sectionFinancials: '3. Pensión, impuestos y patrimonio',
    sectionFxControl: '4. Moneda y tipo de cambio',
    originCountryLabel: 'País de origen',
    originCityLabel: 'Ciudad de origen',
    destinationCountryLabel: 'País de destino',
    destinationCityLabel: 'Ciudad de destino',
    scenarioNameLabel: 'Nombre de comparación',
    adultsLabel: 'Adultos jubilados',
    housingTypeLabel: 'Tamaño de vivienda',
    areaTypeLabel: 'Zona residencial',
    lifestyleLevelLabel: 'Nivel de vida',
    transportModeLabel: 'Transporte principal',
    displayCurrencyLabel: 'Moneda de visualización',
    displayOrigin: 'Moneda origen',
    displayDestination: 'Moneda destino',
    displayUsd: 'Dólar (USD)',
    monthlyPensionOriginLabel: 'Pensión / Renta mensual bruta (moneda origen)',
    effectiveTaxPctLabel: 'Impuesto efectivo estimado (%)',
    effectiveTaxDisclaimer:
      'Supuesto del usuario — verifique convenios de doble imposición en las fuentes oficiales abajo.',
    retirementCorpusOriginLabel: 'Patrimonio total disponible (moneda origen)',
    expectedReturnPctLabel: 'Rentabilidad anual esperada (%)',
    safeWithdrawalRatePctLabel: 'Tasa segura de retiro (%)',
    contingencyBufferPctLabel: 'Margen por imprevistos (%)',
    relocationCostOriginLabel: 'Coste único de mudanza y visado',
    fxModeLive: 'Tipo de cambio en vivo',
    fxModeManual: 'Tipo de cambio manual',
    manualFxRateLabel: 'Tipo de cambio manual',
    fxStatusLabel: 'Estado FX',
    fxUnavailableWarning:
      'El tipo de cambio en vivo no está disponible. Reintente o introduzca un tipo de cambio manual.',
    cityBenchmarkUnavailableTitle: 'Sin referencia oficial verificada para esta ciudad',
    cityBenchmarkUnavailableBody:
      'LivWorthy aún no dispone de datos primarios verificados para esta ciudad. Introduzca sus propios importes mensuales si lo desea (marcados como Ajuste manual).',
    verdictSurplus: 'Superávit financiero sólido',
    verdictTight: 'Margen ajustado',
    verdictShortfall: 'Déficit mensual proyectado',
    verdictIncomplete: 'Faltan datos de referencia o FX',
    kpiDestMonthlyCost: 'Coste mensual estimado en destino',
    kpiOriginMonthlyCost: 'Coste mensual de referencia en origen',
    kpiCostDelta: 'Diferencia mensual en el extranjero',
    kpiMonthlyBudgetVsCost: 'Superávit / Déficit mensual neto',
    kpiRunwayYears: 'Autonomía del patrimonio',
    kpiCorpusRequired: 'Capital objetivo en destino',
    runwaySelfSustaining: 'Más de 60 años (Autosostenible)',
    comparisonTableTitle: 'Comparativa por categorías y procedencia de datos',
    colCategory: 'Categoría',
    colOriginCost: 'Origen / mes',
    colDestCost: 'Destino / mes',
    colDifference: 'Diferencia',
    colProvenance: 'Fuente y verificación',
    colOverride: 'Personalizar',
    originBenchmarkBadge: 'Dato verificado',
    originOverrideBadge: 'Ajuste manual',
    originUnavailableBadge: 'No disponible',
    regulatoryTitle: 'Marco fiscal, pensiones, visados y sanidad (fuentes oficiales)',
    regulatorySubtitle:
      'Portales gubernamentales verificados. Si un área no ha sido verificada, se indica explícitamente como no disponible.',
    dimTaxForeign: 'Impuestos y rentas extranjeras',
    dimPension: 'Pensiones y seguridad social',
    dimResidencyVisa: 'Residencia y visados',
    dimHealthcare: 'Sanidad y seguro médico',
    savedComparisonsTitle: 'Comparaciones guardadas localmente',
    saveComparisonCta: 'Guardar comparación actual',
    noSavedComparisons: 'No hay comparaciones guardadas todavía.',
    comparisonNamePlaceholder: 'Ej. Madrid vs Nueva York jubilación',
  },
};

const FR_TOOLS: ToolsDictionary = {
  ...EN_TOOLS,
  isFallbackLanguage: false,
  common: {
    ...EN_TOOLS.common,
    privacyLocalNoticeTitle: 'Stockage local confidentiel',
    privacyLocalNoticeBody:
      'Vos budgets, transactions et paramètres de retraite restent exclusivement dans ce navigateur. Aucune donnée financière n’est envoyée à un serveur.',
    exportJson: 'Exporter JSON',
    exportCsv: 'Exporter CSV',
    importJson: 'Importer JSON',
    resetAll: 'Tout réinitialiser',
    confirmAction: 'Oui, confirmer',
    cancelAction: 'Annuler',
    save: 'Enregistrer',
    saved: 'Enregistré localement',
    add: 'Ajouter',
    edit: 'Modifier',
    delete: 'Supprimer',
    duplicate: 'Dupliquer',
    rename: 'Renommer',
    load: 'Charger',
    close: 'Fermer',
    monthLabel: 'Mois',
    currencyLabel: 'Devise',
    amountLabel: 'Montant',
    descriptionLabel: 'Description',
    categoryLabel: 'Catégorie',
    dateLabel: 'Date',
    frequencyLabel: 'Fréquence',
    recurringLabel: 'Opération récurrente',
    monthlyShort: 'Mensuel',
    annualShort: 'Annuel',
    todayDollars: 'Pouvoir d’achat actuel',
    nominalDollars: 'Valeur nominale future',
    verifiedSource: 'Source officielle',
    userEnteredValue: 'Saisie manuelle',
    unavailableValue: 'Indisponible',
    refreshRates: 'Actualiser FX',
  },
  budget: {
    ...EN_TOOLS.budget,
    pageTitle: 'Suivi de Budget Personnel',
    pageSubtitle:
      'Suivez vos revenus et dépenses par catégorie, fixez des plafonds mensuels et analysez votre trésorerie sans quitter votre navigateur.',
    tabOverview: 'Tableau de bord',
    tabTransactions: 'Revenus & Dépenses',
    tabBudgets: 'Plafonds par catégorie',
    tabReports: 'Rapports & Tendances',
    kpiIncome: 'Revenu mensuel',
    kpiExpenses: 'Dépenses courantes',
    kpiSavingsAllocated: 'Épargne affectée',
    kpiRemaining: 'Solde disponible',
    kpiSavingsRate: 'Taux d’épargne',
    kpiBudgetUsed: 'Budget utilisé',
    addIncomeTitle: 'Ajouter un revenu',
    addExpenseTitle: 'Ajouter une dépense',
    loadSampleData: 'Charger un exemple',
    saveTransactionCta: 'Enregistrer',
    incomeCategories: {
      salary: 'Salaire et traitements',
      freelance: 'Activité indépendante',
      bonus: 'Primes et bonus',
      investment: 'Revenus de placements',
      pension: 'Retraite et pension',
      rental: 'Revenus locatifs',
      other: 'Autres revenus',
    },
    expenseCategories: {
      housing: 'Logement et loyer',
      utilities: 'Énergie et internet',
      groceries: 'Courses alimentaires',
      dining: 'Restaurants',
      transportation: 'Transports',
      healthcare: 'Santé',
      insurance: 'Assurances',
      education: 'Éducation',
      shopping: 'Achats et équipement',
      entertainment: 'Loisirs et abonnements',
      travel: 'Voyages',
      debt: 'Remboursement de dettes',
      family: 'Famille',
      savings: 'Épargne / Investissement',
      other: 'Autres dépenses',
    },
  },
  retirement: {
    ...EN_TOOLS.retirement,
    pageTitle: 'Planificateur de Retraite',
    pageSubtitle:
      'Projetez votre capital avec revalorisation annuelle des versements, distinguez euros courants et pouvoir d’achat réel et intégrez vos pensions sans double comptage.',
    scenarioTitle: 'Scénario',
    scenarioConservative: 'Prudent',
    scenarioBase: 'Scénario central',
    scenarioOptimistic: 'Dynamique',
    kpiProjectedCorpus: 'Capital projeté au départ',
    kpiRequiredCorpus: 'Capital cible requis',
    kpiSurplusOrGap: 'Excédent / Manque',
    kpiGoalProgress: 'Avancement de l’objectif',
    kpiExtraMonthlyNeeded: 'Effort d’épargne supplémentaire',
    kpiSustainableMonthlyIncome: 'Revenu mensuel soutenable',
    kpiRunwayDepletion: 'Durée estimée du capital',
    insightsTitle: 'Analyse de sensibilité',
    methodologyTitle: 'Méthodologie de calcul',
  },
  retireAbroad: {
    ...EN_TOOLS.retireAbroad,
    pageTitle: 'Calculateur Retraite à l’Étranger',
    pageSubtitle:
      'Comparez les coûts mensuels vérifiés entre origine et destination, ajustez les taux de change et consultez les portails fiscaux officiels.',
    verdictSurplus: 'Excédent budgétaire confortable',
    verdictTight: 'Équilibre serré',
    verdictShortfall: 'Déficit mensuel projeté',
    verdictIncomplete: 'Données ou change incomplets',
    regulatoryTitle: 'Impôts, pensions, visas et santé (sources officielles)',
    saveComparisonCta: 'Enregistrer la comparaison',
  },
};

const AR_TOOLS: ToolsDictionary = {
  ...EN_TOOLS,
  isFallbackLanguage: false,
  common: {
    ...EN_TOOLS.common,
    privacyLocalNoticeTitle: 'تخزين محلي خاص بالكامل',
    privacyLocalNoticeBody:
      'تبقى ميزانياتك ومعاملاتك وخطط التقاعد داخل متصفحك فقط، ولا يتم إرسال أي أرقام مالية إلى الخوادم.',
    exportJson: 'تصدير JSON',
    exportCsv: 'تصدير CSV',
    importJson: 'استيراد JSON',
    resetAll: 'إعادة تعيين الكل',
    confirmAction: 'نعم، متابعة',
    cancelAction: 'إلغاء',
    save: 'حفظ',
    saved: 'محفوظ محلياً',
    add: 'إضافة',
    edit: 'تعديل',
    delete: 'حذف',
    duplicate: 'تكرار',
    rename: 'إعادة تسمية',
    load: 'تحميل',
    close: 'إغلاق',
    monthLabel: 'الشهر',
    currencyLabel: 'العملة',
    amountLabel: 'المبلغ',
    descriptionLabel: 'الوصف',
    categoryLabel: 'الفئة',
    dateLabel: 'التاريخ',
    frequencyLabel: 'التكرار',
    recurringLabel: 'بند متكرر',
    monthlyShort: 'شهري',
    annualShort: 'سنوي',
    todayDollars: 'القوة الشرائية اليوم',
    nominalDollars: 'القيمة الاسمية المستقبلية',
    verifiedSource: 'مصدر رسمي',
    userEnteredValue: 'تقدير المستخدم',
    unavailableValue: 'غير متوفر',
    refreshRates: 'تحديث الصرف',
  },
  budget: {
    ...EN_TOOLS.budget,
    pageTitle: 'متتبع الميزانية الشخصية',
    pageSubtitle:
      'تابع الدخل والمصروفات عبر ١٥ فئة، حدد سقوف الإنفاق الشهرية، وراجع التدفق النقدي عبر الشهور بخصوصية تامة.',
    tabOverview: 'لوحة التحكم',
    tabTransactions: 'الدخل والمصروفات',
    tabBudgets: 'حدود الفئات',
    tabReports: 'التقارير والاتجاهات',
    kpiIncome: 'الدخل الشهري',
    kpiExpenses: 'المصاريف المعيشية',
    kpiSavingsAllocated: 'مخصصات الادخار',
    kpiRemaining: 'الرصيد المتبقي',
    kpiSavingsRate: 'معدل الادخار',
    kpiBudgetUsed: 'استهلاك الميزانية',
    loadSampleData: 'تحميل نموذج توضيحي',
    saveTransactionCta: 'حفظ البند',
    incomeCategories: {
      salary: 'الراتب والأجور',
      freelance: 'العمل الحر والاستشارات',
      bonus: 'المكافآت والعمولات',
      investment: 'عوائد الاستثمار',
      pension: 'المعاش التقاعدي',
      rental: 'دخل الإيجار',
      other: 'دخل آخر',
    },
    expenseCategories: {
      housing: 'السكن والإيجار',
      utilities: 'الفواتير والإنترنت',
      groceries: 'البقالة والطعام',
      dining: 'المطاعم',
      transportation: 'المواصلات',
      healthcare: 'الرعاية الصحية',
      insurance: 'التأمين',
      education: 'التعليم',
      shopping: 'التسوق',
      entertainment: 'الترفيه والاشتراكات',
      travel: 'السفر',
      debt: 'سداد الديون',
      family: 'العائلة',
      savings: 'ادخار واستثمار مخصص',
      other: 'مصروفات أخرى',
    },
  },
  retirement: {
    ...EN_TOOLS.retirement,
    pageTitle: 'مخطط التقاعد ورأس المال',
    pageSubtitle:
      'احسب نمو المدخرات مع الزيادة السنوية للمساهمات، وافصل القيمة الحقيقية عن الاسمية، وادمج المعاشات دون احتساب مزدوج.',
    scenarioTitle: 'نموذج السيناريو',
    scenarioConservative: 'متحفظ',
    scenarioBase: 'الأساسي',
    scenarioOptimistic: 'متفائل',
    kpiProjectedCorpus: 'رأس المال المتوقع عند التقاعد',
    kpiRequiredCorpus: 'رأس المال المستهدف',
    kpiSurplusOrGap: 'الفائض أو العجز',
    kpiGoalProgress: 'نسبة تحقيق الهدف',
    kpiExtraMonthlyNeeded: 'الادخار الشهري الإضافي المطلوب',
    kpiSustainableMonthlyIncome: 'الدخل الشهري المستدام',
    kpiRunwayDepletion: 'استمرارية المحفظة',
    insightsTitle: 'تحليلات الحساسية',
    methodologyTitle: 'منهجية ومعادلات الحساب',
  },
  retireAbroad: {
    ...EN_TOOLS.retireAbroad,
    pageTitle: 'حاسبة التقاعد في الخارج',
    pageSubtitle:
      'قارن تكاليف المعيشة الموثقة بين مدينتك والوجهة المستهدفة، واختبر كفاية المعاش والمحفظة وروابط الجهات الحكومية الرسمية.',
    verdictSurplus: 'فائض مالي مريح',
    verdictTight: 'هامش محدود',
    verdictShortfall: 'عجز شهري متوقع',
    verdictIncomplete: 'بيانات مرجعية أو صرف غير مكتملة',
    regulatoryTitle: 'الضرائب والمعاشات والتأشيرات والصحة (مصادر رسمية)',
    saveComparisonCta: 'حفظ المقارنة الحالية',
  },
};

const DE_TOOLS: ToolsDictionary = {
  ...EN_TOOLS,
  isFallbackLanguage: false,
  common: {
    ...EN_TOOLS.common,
    privacyLocalNoticeTitle: 'Lokale Datenspeicherung',
    privacyLocalNoticeBody:
      'Ihre Budgets, Buchungen und Ruhestandsdaten bleiben ausschließlich in Ihrem Browser.',
    exportJson: 'JSON exportieren',
    exportCsv: 'CSV exportieren',
    importJson: 'JSON importieren',
    resetAll: 'Alles zurücksetzen',
    confirmAction: 'Ja, bestätigen',
    cancelAction: 'Abbrechen',
    save: 'Speichern',
    saved: 'Lokal gespeichert',
    add: 'Hinzufügen',
    edit: 'Bearbeiten',
    delete: 'Löschen',
    duplicate: 'Duplizieren',
    rename: 'Umbenennen',
    load: 'Laden',
    close: 'Schließen',
    monthLabel: 'Monat',
    currencyLabel: 'Währung',
    amountLabel: 'Betrag',
    descriptionLabel: 'Beschreibung',
    categoryLabel: 'Kategorie',
    dateLabel: 'Datum',
    frequencyLabel: 'Häufigkeit',
    recurringLabel: 'Wiederkehrend',
    monthlyShort: 'Monatlich',
    annualShort: 'Jährlich',
    todayDollars: 'Heutige Kaufkraft',
    nominalDollars: 'Nominalwert zukünftig',
    verifiedSource: 'Offizielle Quelle',
    userEnteredValue: 'Eigener Wert',
    unavailableValue: 'Nicht verfügbar',
    refreshRates: 'Kurse aktualisieren',
  },
  budget: {
    ...EN_TOOLS.budget,
    pageTitle: 'Persönlicher Budget-Tracker',
    pageSubtitle:
      'Erfassen Sie Einnahmen und Ausgaben, definieren Sie Monatslimits pro Kategorie und analysieren Sie Ihren Cashflow.',
    tabOverview: 'Übersicht',
    tabTransactions: 'Einnahmen & Ausgaben',
    tabBudgets: 'Kategoriebudgets',
    tabReports: 'Berichte & Trends',
    kpiIncome: 'Monatseinkommen',
    kpiExpenses: 'Lebenshaltungskosten',
    kpiSavingsAllocated: 'Sparquote / Rücklagen',
    kpiRemaining: 'Restbudget',
    kpiSavingsRate: 'Sparrate',
    kpiBudgetUsed: 'Budgetauslastung',
    loadSampleData: 'Beispieldaten laden',
    saveTransactionCta: 'Eintrag speichern',
  },
  retirement: {
    ...EN_TOOLS.retirement,
    pageTitle: 'Altersvorsorge- & Rentenplaner',
    pageSubtitle:
      'Berechnen Sie Ihr Vorsorgekapital mit Dynamisierung, realer vs. nominaler Kaufkraft und Rentenanrechnung.',
    scenarioTitle: 'Szenario',
    scenarioConservative: 'Konservativ',
    scenarioBase: 'Basisfall',
    scenarioOptimistic: 'Optimistisch',
    kpiProjectedCorpus: 'Prognostiziertes Kapital',
    kpiRequiredCorpus: 'Erforderliches Zielkapital',
    kpiSurplusOrGap: 'Überschuss / Deckungslücke',
    kpiGoalProgress: 'Zielerreichung',
    kpiExtraMonthlyNeeded: 'Zusätzliche Monatsrate',
    kpiSustainableMonthlyIncome: 'Nachhaltiges Monatseinkommen',
    methodologyTitle: 'Berechnungsmethodik & Formeln',
  },
  retireAbroad: {
    ...EN_TOOLS.retireAbroad,
    pageTitle: 'Ruhestand im Ausland — Vergleichsrechner',
    pageSubtitle:
      'Vergleichen Sie verifizierte Lebenshaltungskosten zwischen Herkunfts- und Zielstadt inklusive Wechselkurs und Behördenportalen.',
    verdictSurplus: 'Solider Überschuss',
    verdictTight: 'Knappes Polster',
    verdictShortfall: 'Prognostizierte Unterdeckung',
    verdictIncomplete: 'Unvollständige Referenz- oder FX-Daten',
    regulatoryTitle: 'Steuern, Rente, Visum & Krankenversicherung',
    saveComparisonCta: 'Vergleich speichern',
  },
};

const PT_TOOLS: ToolsDictionary = {
  ...EN_TOOLS,
  isFallbackLanguage: false,
  common: {
    ...EN_TOOLS.common,
    privacyLocalNoticeTitle: 'Armazenamento Local Privado',
    privacyLocalNoticeBody:
      'Seus orçamentos e simulações ficam apenas neste navegador, sem envio a servidores.',
    exportJson: 'Exportar JSON',
    exportCsv: 'Exportar CSV',
    importJson: 'Importar JSON',
    resetAll: 'Redefinir Tudo',
    confirmAction: 'Sim, confirmar',
    cancelAction: 'Cancelar',
    save: 'Salvar',
    saved: 'Salvo localmente',
    add: 'Adicionar',
    edit: 'Editar',
    delete: 'Excluir',
    duplicate: 'Duplicar',
    rename: 'Renomear',
    load: 'Carregar',
    close: 'Fechar',
    monthLabel: 'Mês',
    currencyLabel: 'Moeda',
    amountLabel: 'Valor',
    descriptionLabel: 'Descrição',
    categoryLabel: 'Categoria',
    dateLabel: 'Data',
    frequencyLabel: 'Frequência',
    todayDollars: 'Poder de compra atual',
    nominalDollars: 'Valor nominal futuro',
    verifiedSource: 'Fonte oficial',
    userEnteredValue: 'Ajuste do usuário',
    unavailableValue: 'Indisponível',
  },
  budget: {
    ...EN_TOOLS.budget,
    pageTitle: 'Rastreador de Orçamento Pessoal',
    pageSubtitle:
      'Controle receitas e despesas mensais, defina limites por categoria e acompanhe seu saldo e taxa de poupança.',
    tabOverview: 'Painel',
    tabTransactions: 'Receitas e Despesas',
    tabBudgets: 'Limites por Categoria',
    tabReports: 'Relatórios e Tendências',
    kpiIncome: 'Receita Mensal',
    kpiExpenses: 'Despesas Correntes',
    kpiSavingsAllocated: 'Poupança Alocada',
    kpiRemaining: 'Saldo Restante',
    kpiSavingsRate: 'Taxa de Poupança',
    loadSampleData: 'Carregar Exemplo',
  },
  retirement: {
    ...EN_TOOLS.retirement,
    pageTitle: 'Planejador de Aposentadoria',
    pageSubtitle:
      'Projete patrimônio acumulado, compare valor real e nominal e simule aportes adicionais e cenários.',
    scenarioTitle: 'Cenário',
    scenarioConservative: 'Conservador',
    scenarioBase: 'Cenário Base',
    scenarioOptimistic: 'Otimista',
    kpiProjectedCorpus: 'Patrimônio Projetado',
    kpiRequiredCorpus: 'Patrimônio Necessário',
    kpiSurplusOrGap: 'Superávit / Déficit',
    kpiGoalProgress: 'Progresso da Meta',
  },
  retireAbroad: {
    ...EN_TOOLS.retireAbroad,
    pageTitle: 'Calculadora de Aposentadoria no Exterior',
    pageSubtitle:
      'Compare custos verificados entre origem e destino, valide câmbio e consulte portais oficiais do governo.',
    saveComparisonCta: 'Salvar Comparação',
  },
};

const HI_TOOLS: ToolsDictionary = {
  ...EN_TOOLS,
  isFallbackLanguage: false,
  common: {
    ...EN_TOOLS.common,
    privacyLocalNoticeTitle: 'निजी ब्राउज़र स्टोरेज',
    privacyLocalNoticeBody: 'आपका बजट और रिटायरमेंट डेटा केवल इसी ब्राउज़र में सुरक्षित रहता है।',
    exportJson: 'JSON निर्यात करें',
    exportCsv: 'CSV निर्यात करें',
    importJson: 'JSON आयात करें',
    resetAll: 'सभी रीसेट करें',
    confirmAction: 'हाँ, आगे बढ़ें',
    cancelAction: 'रद्द करें',
    save: 'सहेजें',
    saved: 'स्थानीय रूप से सहेजा गया',
    add: 'जोड़ें',
    edit: 'संपादित करें',
    delete: 'हटाएं',
    monthLabel: 'महीना',
    currencyLabel: 'मुद्रा',
    amountLabel: 'राशि',
    descriptionLabel: 'विवरण',
    categoryLabel: 'श्रेणी',
    dateLabel: 'तिथि',
    frequencyLabel: 'आवृत्ति',
    todayDollars: 'आज की क्रय शक्ति',
    nominalDollars: 'भविष्य का अंकित मूल्य',
    verifiedSource: 'आधिकारिक स्रोत',
    userEnteredValue: 'उपयोगकर्ता प्रविष्टि',
    unavailableValue: 'उपलब्ध नहीं',
  },
  budget: {
    ...EN_TOOLS.budget,
    pageTitle: 'व्यक्तिगत बजट ट्रैकर',
    pageSubtitle: 'आय, खर्च और श्रेणी बजट सीमाओं को निजी तौर पर ट्रैक करें।',
    tabOverview: 'डैशबोर्ड',
    tabTransactions: 'आय और व्यय',
    tabBudgets: 'श्रेणी बजट',
    tabReports: 'रिपोर्ट और रुझान',
    kpiIncome: 'मासिक आय',
    kpiExpenses: 'दैनिक खर्च',
    kpiSavingsAllocated: 'बचत आवंटन',
    kpiRemaining: 'शेष राशि',
    kpiSavingsRate: 'बचत दर',
    loadSampleData: 'उदाहरण बजट लोड करें',
  },
  retirement: {
    ...EN_TOOLS.retirement,
    pageTitle: 'रिटायरमेंट प्लानर और कॉर्पस ट्रैकर',
    pageSubtitle: 'मुद्रास्फीति-समायोजित रिटायरमेंट कॉर्पस, पेंशन अंतर और परिदृश्यों की गणना करें।',
    scenarioTitle: 'परिदृश्य मॉडल',
    scenarioConservative: 'रूढ़िवादी',
    scenarioBase: 'आधार स्थिति',
    scenarioOptimistic: 'आशावादी',
    kpiProjectedCorpus: 'अनुमानित रिटायरमेंट कॉर्पस',
    kpiRequiredCorpus: 'लक्ष्य कॉर्पस',
    kpiSurplusOrGap: 'अधिशेष / कमी',
  },
  retireAbroad: {
    ...EN_TOOLS.retireAbroad,
    pageTitle: 'विदेश में रिटायरमेंट कैलकुलेटर',
    pageSubtitle: 'मूल और गंतव्य शहर के जीवन यापन खर्च, विनिमय दर और सरकारी नियमों की तुलना करें।',
    saveComparisonCta: 'तुलना सहेजें',
  },
};

const UR_TOOLS: ToolsDictionary = {
  ...EN_TOOLS,
  isFallbackLanguage: false,
  common: {
    ...EN_TOOLS.common,
    privacyLocalNoticeTitle: 'محفوظ مقامی براؤزر اسٹوریج',
    privacyLocalNoticeBody: 'آپ کا بجٹ اور ریٹائرمنٹ ڈیٹا صرف اسی براؤزر میں رہتا ہے اور سرور پر نہیں بھیجا جاتا۔',
    exportJson: 'JSON برآمد کریں',
    exportCsv: 'CSV برآمد کریں',
    importJson: 'JSON درآمد کریں',
    resetAll: 'سب ری سیٹ کریں',
    confirmAction: 'جی ہاں، جاری رکھیں',
    cancelAction: 'منسوخ کریں',
    save: 'محفوظ کریں',
    saved: 'مقامی طور پر محفوظ',
    add: 'شامل کریں',
    edit: 'ترمیم',
    delete: 'حذف کریں',
    monthLabel: 'مہینہ',
    currencyLabel: 'کرنسی',
    amountLabel: 'رقم',
    descriptionLabel: 'تفصیل',
    categoryLabel: 'زمرہ',
    dateLabel: 'تاریخ',
    todayDollars: 'آج کی قوتِ خرید',
    nominalDollars: 'مستقبل کی نامزد قدر',
    verifiedSource: 'سرکاری ماخذ',
    userEnteredValue: 'صارف کی ترمیم',
    unavailableValue: 'دستیاب نہیں',
  },
  budget: {
    ...EN_TOOLS.budget,
    pageTitle: 'ذاتی بجٹ ٹریکر',
    pageSubtitle: 'آمدنی، اخراجات اور ماہانہ بجٹ کی حدود کو مکمل رازداری کے ساتھ منظم کریں۔',
    tabOverview: 'ڈیش بورڈ',
    tabTransactions: 'آمدنی اور اخراجات',
    tabBudgets: 'زمرہ بجٹ',
    tabReports: 'رپورٹس',
    kpiIncome: 'ماہانہ آمدنی',
    kpiExpenses: 'روزمرہ اخراجات',
    kpiSavingsAllocated: 'مختص بچت',
    kpiRemaining: 'باقی رقم',
    kpiSavingsRate: 'بچت کی شرح',
    loadSampleData: 'نمونہ لوڈ کریں',
  },
  retirement: {
    ...EN_TOOLS.retirement,
    pageTitle: 'ریٹائرمنٹ پلانر',
    pageSubtitle: 'مہنگائی، پنشن اور سرمایہ کاری کی بنیاد پر ریٹائرمنٹ فنڈ کا تخمینہ لگائیں۔',
    scenarioTitle: 'منظرنامہ',
    scenarioConservative: 'محتاط',
    scenarioBase: 'بنیادی',
    scenarioOptimistic: 'پُرامید',
    kpiProjectedCorpus: 'متوقع فنڈ',
    kpiRequiredCorpus: 'مطلوبہ فنڈ',
    kpiSurplusOrGap: 'اضافی یا کمی',
  },
  retireAbroad: {
    ...EN_TOOLS.retireAbroad,
    pageTitle: 'بیرونِ ملک ریٹائرمنٹ کیلکولیٹر',
    pageSubtitle: 'مختلف شہروں کے مصدقہ اخراجات، زرمبادلہ اور سرکاری قوانین کا موازنہ کریں۔',
    saveComparisonCta: 'موازنہ محفوظ کریں',
  },
};

const ZH_TOOLS: ToolsDictionary = {
  ...EN_TOOLS,
  isFallbackLanguage: false,
  common: {
    ...EN_TOOLS.common,
    privacyLocalNoticeTitle: '本地隐私存储',
    privacyLocalNoticeBody: '您的预算、收支记录与退休数据仅保存在当前浏览器中，不会上传至任何服务器。',
    storageUnavailableWarning: '当前浏览器禁用了本地存储。请使用“导出 JSON”备份数据。',
    exportJson: '导出 JSON',
    exportCsv: '导出 CSV',
    importJson: '导入 JSON',
    resetAll: '重置全部数据',
    confirmAction: '确认执行',
    cancelAction: '取消',
    save: '保存',
    saved: '已保存至本地',
    add: '添加',
    edit: '编辑',
    delete: '删除',
    duplicate: '复制',
    rename: '重命名',
    load: '加载',
    close: '关闭',
    monthLabel: '月份',
    currencyLabel: '币种',
    amountLabel: '金额',
    descriptionLabel: '备注说明',
    categoryLabel: '分类',
    dateLabel: '日期',
    frequencyLabel: '频率',
    todayDollars: '按今日购买力（实际值）',
    nominalDollars: '未来名义金额',
    verifiedSource: '官方来源',
    userEnteredValue: '用户自定义',
    unavailableValue: '暂无数据',
    refreshRates: '刷新汇率',
  },
  budget: {
    ...EN_TOOLS.budget,
    pageTitle: '个人预算追踪器',
    pageSubtitle: '记录经常性与一次性收支、设置15类月度预算上限并生成多月现金流趋势图表。',
    tabOverview: '总览仪表盘',
    tabTransactions: '收支明细',
    tabBudgets: '分类预算',
    tabReports: '趋势报表',
    kpiIncome: '月度总收入',
    kpiExpenses: '日常消费支出',
    kpiSavingsAllocated: '专项储蓄配置',
    kpiRemaining: '结余金额',
    kpiSavingsRate: '储蓄率',
    kpiBudgetUsed: '预算使用率',
    loadSampleData: '加载示例预算',
    saveTransactionCta: '保存记录',
  },
  retirement: {
    ...EN_TOOLS.retirement,
    pageTitle: '退休资金规划器',
    pageSubtitle: '模拟年递增供款复利、区分实际购买力与名义金额，避免重复计算养老金并测试多情景敏感性。',
    scenarioTitle: '情景预设',
    scenarioConservative: '保守情景',
    scenarioBase: '基准情景',
    scenarioOptimistic: '乐观情景',
    kpiProjectedCorpus: '退休时预计资产总额',
    kpiRequiredCorpus: '所需退休目标资产',
    kpiSurplusOrGap: '资金盈余 / 缺口',
    kpiGoalProgress: '目标达成度',
    kpiExtraMonthlyNeeded: '需额外月存金额',
    kpiSustainableMonthlyIncome: '可持续月收入',
    methodologyTitle: '计算方法与公式披露',
  },
  retireAbroad: {
    ...EN_TOOLS.retireAbroad,
    pageTitle: '海外退休可行性对比计算器',
    pageSubtitle: '对比两地经验证的月度生活成本、汇率与资产续航年限，并核查官方税务、养老金与签证来源。',
    verdictSurplus: '财务盈余充足',
    verdictTight: '预算缓冲偏紧',
    verdictShortfall: '预计月度资金缺口',
    verdictIncomplete: '城市基准或汇率缺失',
    regulatoryTitle: '官方税务、养老金、签证与医保指引',
    saveComparisonCta: '保存当前对比',
  },
};

const JA_TOOLS: ToolsDictionary = {
  ...EN_TOOLS,
  isFallbackLanguage: false,
  common: {
    ...EN_TOOLS.common,
    privacyLocalNoticeTitle: 'ローカル専用プライバシー保存',
    privacyLocalNoticeBody: '家計データと老後資金試算はお使いのブラウザ内にのみ保存され、外部サーバーへは送信されません。',
    exportJson: 'JSONエクスポート',
    exportCsv: 'CSVエクスポート',
    importJson: 'JSONインポート',
    resetAll: '全データをリセット',
    confirmAction: '実行する',
    cancelAction: 'キャンセル',
    save: '保存',
    saved: 'ローカル保存済み',
    add: '追加',
    edit: '編集',
    delete: '削除',
    duplicate: '複製',
    rename: '名前変更',
    load: '読み込み',
    close: '閉じる',
    monthLabel: '対象月',
    currencyLabel: '通貨',
    amountLabel: '金額',
    descriptionLabel: 'メモ',
    categoryLabel: 'カテゴリ',
    dateLabel: '日付',
    frequencyLabel: '頻度',
    todayDollars: '現在の購買力ベース',
    nominalDollars: '将来の名目金額',
    verifiedSource: '公的機関出典',
    userEnteredValue: 'ユーザー入力',
    unavailableValue: 'データなし',
    refreshRates: '為替更新',
  },
  budget: {
    ...EN_TOOLS.budget,
    pageTitle: 'パーソナル家計・予算トラッカー',
    pageSubtitle: '定期・単発の収支を記録し、15カテゴリの月次予算上限と複数月のキャッシュフローを管理します。',
    tabOverview: 'ダッシュボード',
    tabTransactions: '収支明細',
    tabBudgets: 'カテゴリ別予算',
    tabReports: 'レポート・推移',
    kpiIncome: '月間収入',
    kpiExpenses: '生活支出',
    kpiSavingsAllocated: '貯蓄振替',
    kpiRemaining: '残高',
    kpiSavingsRate: '貯蓄率',
    loadSampleData: 'サンプルデータを読み込む',
  },
  retirement: {
    ...EN_TOOLS.retirement,
    pageTitle: '老後資金・リタイアメントプランナー',
    pageSubtitle: '積立額の年次増額、実質購買力と名目値の分離、年金控除の重複回避を反映して将来資産を試算します。',
    scenarioTitle: 'シナリオモデル',
    scenarioConservative: '保守的',
    scenarioBase: '基本ケース',
    scenarioOptimistic: '楽観的',
    kpiProjectedCorpus: '退職時予測資産',
    kpiRequiredCorpus: '必要目標資産',
    kpiSurplusOrGap: '過不足額',
    kpiGoalProgress: '目標達成率',
  },
  retireAbroad: {
    ...EN_TOOLS.retireAbroad,
    pageTitle: '海外リタイアメント費用・実現性比較',
    pageSubtitle: '出発地と移住先都市の検証済み生活費、為替レート、資産寿命、公的制度ポータルを比較します。',
    verdictSurplus: '十分な黒字余力',
    verdictTight: '収支余裕が僅少',
    verdictShortfall: '月次赤字見込み',
    verdictIncomplete: '基準データまたは為替不足',
    regulatoryTitle: '公的税制・年金・査証・医療制度ガイド',
    saveComparisonCta: '現在の比較を保存',
  },
};

const DICTIONARY_BY_LOCALE: Partial<Record<string, ToolsDictionary>> = {
  en: EN_TOOLS,
  es: ES_TOOLS,
  fr: FR_TOOLS,
  ar: AR_TOOLS,
  de: DE_TOOLS,
  pt: PT_TOOLS,
  hi: HI_TOOLS,
  ur: UR_TOOLS,
  zh: ZH_TOOLS,
  ja: JA_TOOLS,
};

export function getToolsDictionary(locale: SupportedLocale): ToolsDictionary {
  const exact = DICTIONARY_BY_LOCALE[locale];
  if (exact) return exact;
  const base = locale.split('-')[0];
  const baseMatch = base ? DICTIONARY_BY_LOCALE[base] : undefined;
  if (baseMatch) return baseMatch;
  return {
    ...EN_TOOLS,
    isFallbackLanguage: true,
    fallbackNotice:
      'Interactive tool interface is currently displayed in English for this locale; calculations remain fully active in your selected currency.',
  };
}
