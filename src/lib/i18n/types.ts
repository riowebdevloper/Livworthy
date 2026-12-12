import { CurrencyCode } from '../../types/money';

export type LocaleLifecycleStatus =
  | 'REGISTERED'
  | 'TRANSLATING'
  | 'QA'
  | 'PUBLISHED_UI'
  | 'PARTIAL_CONTENT'
  | 'PUBLISHED'
  | 'INDEXABLE';

export type LocaleTier = 1 | 2 | 3;

export type Tier1Locale =
  | 'en'
  | 'es'
  | 'fr'
  | 'ar'
  | 'de'
  | 'pt'
  | 'hi'
  | 'ur'
  | 'zh'
  | 'ja'
  | 'nl'
  | 'fi'
  | 'ko'
  | 'tr';

export type Tier2Locale =
  | 'it'
  | 'ru'
  | 'pl'
  | 'id'
  | 'vi'
  | 'bn'
  | 'pa'
  | 'ms'
  | 'th'
  | 'tl';

export type Tier3Locale =
  | 'ta'
  | 'te'
  | 'mr'
  | 'gu'
  | 'ml'
  | 'kn'
  | 'ne'
  | 'si'
  | 'sv'
  | 'no'
  | 'da'
  | 'cs'
  | 'sk'
  | 'ro'
  | 'hu'
  | 'el'
  | 'uk'
  | 'hr'
  | 'sr'
  | 'bg'
  | 'fa'
  | 'he';

export type RegionalVariantLocale =
  | 'zh-CN'
  | 'zh-TW'
  | 'pt-BR'
  | 'pt-PT'
  | 'es-ES'
  | 'es-MX'
  | 'es-US'
  | 'en-US'
  | 'en-GB'
  | 'en-CA'
  | 'en-AU';

export type SupportedLocale =
  | Tier1Locale
  | Tier2Locale
  | Tier3Locale
  | RegionalVariantLocale
  | (string & {});

export type TextDirection = 'ltr' | 'rtl';

export interface LocaleConfig {
  code: string;
  name: string;
  nativeName: string;
  dir: TextDirection;
  flag: string;
  script: string;
  tier: LocaleTier;
  intlLocale: string;
  lifecycleStatus: LocaleLifecycleStatus;
  regionVariantOf?: string;
  isIndexable: boolean;
}

export interface TranslationCompletenessAudit {
  locale: string;
  totalRequiredKeys: number;
  translatedKeys: number;
  missingKeys: string[];
  fallbackKeys: string[];
  completenessPct: number;
  isComplete: boolean;
  englishLeakageCount: number;
}

export interface I18nCommonTranslations {
  brand: string;
  tagline: string;
  livingIntelligence: string;
  calculating: string;
  calculate: string;
  annual: string;
  monthly: string;
  year: string;
  month: string;
  share: string;
  copied: string;
  home: string;
  back: string;
  next: string;
  close: string;
  disclaimer: string;
  verifiedTaxBaseline: string;
  tier1SourcesBadge: string;
  singleAdult: string;
  couple: string;
  family: string;
  action: string;
  evidence: string;
  methodology: string;
  diagnostics: string;
}

export interface I18nNavTranslations {
  howItWorks: string;
  sources: string;
  coverage: string;
  relocation: string;
  jobOfferComparison: string;
  reports: string;
  guides: string;
  blog: string;
  compare: string;
  tabSalaryWorth: string;
  tabSalaryNeeded: string;
  tabSalaryAfterTax: string;
  tabCostOfLiving: string;
  tabCompare: string;
  tabJobOffers: string;
  tabBudgetTracker: string;
  tabRetirementTracker: string;
  tabRetireAbroad: string;
  tabGuides: string;
}

export interface I18nCalculatorTranslations {
  chooseCity: string;
  annualSalary: string;
  salaryHelp: string;
  statutoryJurisdiction: string;
  popularScenarios: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroSupporting: string;
  householdType: string;
  rentOverride: string;
  rentOverridePlaceholder: string;
  rentOverrideHelp: string;
  taxYearLabel: string;
  filingStatusLabel: string;
  dependentsLabel: string;
  /** Netherlands-only: opt-in expatregeling (30% ruling) toggle in the salary-after-tax calculator. Optional so non-Tier-1 dictionaries stay valid; defined for all Tier-1 locales. */
  thirtyPercentRulingLabel?: string;
  thirtyPercentRulingHelp?: string;
  /** Finland-only: home municipality selector and opt-in church tax toggle in the salary-after-tax calculator. Optional so non-Tier-1 dictionaries stay valid; defined for all Tier-1 locales. */
  municipalityLabel?: string;
  churchTaxLabel?: string;
  churchTaxHelp?: string;
  /** Spain-only: 12 vs 14 pagas selector in the salary-after-tax calculator. Optional so non-Tier-1 dictionaries stay valid. */
  pagasLabel?: string;
  pagasHelp?: string;
  pagasNetLabel?: string;
  btnCalculate: string;
  quickScenarios: {
    nyc100k: string;
    london60k: string;
    dubai300k: string;
    toronto90k: string;
  };
}

export interface I18nResultsTranslations {
  summaryTitle: string;
  annualGross: string;
  annualTakeHome: string;
  monthlyTakeHome: string;
  monthlyLivingCosts: string;
  monthlyDisposable: string;
  savingsCapacity: string;
  savingsRate: string;
  effectiveTaxRate: string;
  housingBurden: string;
  taxesAndDeductions: string;
  essentialLiving: string;
  discretionaryLiving: string;
  spendableSurplus: string;
  deficitWarning: string;
  healthySurplus: string;
  taxPending: string;
  shareSummaryTitle: string;
  estimatedLivingCosts: string;
  benchmarkContext: string;
  customizeAssumptions: string;
}

export interface I18nSalaryNeededTranslations {
  headline: string;
  subheadline: string;
  targetSavings: string;
  desiredLifestyle: string;
  requiredGross: string;
  requiredNet: string;
  calculatedGrossSalary: string;
  explorePlan: string;
}

export interface I18nSalaryAfterTaxTranslations {
  headline: string;
  subheadline: string;
  federalTax: string;
  stateLocalTax: string;
  socialSecurity: string;
  medicare: string;
  totalDeductions: string;
  netTakeHome: string;
  effectiveTaxNote: string;
}

export interface I18nCostOfLivingTranslations {
  headline: string;
  subheadline: string;
  housingRent: string;
  groceriesFood: string;
  diningOut: string;
  utilitiesInternet: string;
  publicTransit: string;
  totalMonthlyLiving: string;
  householdTypeSelect: string;
  benchmarkUnavailable?: string;
}

export interface I18nCompareTranslations {
  headline: string;
  subheadline: string;
  cityA: string;
  cityB: string;
  salaryA: string;
  equivalentSalary: string;
  purchasingPowerDelta: string;
  verdictLabel: string;
}

export interface I18nJobOffersTranslations {
  headline: string;
  subheadline: string;
  offerA: string;
  offerB: string;
  offerVerdict: string;
  higherRealIncome: string;
}

export interface I18nErrorsTranslations {
  TAX_CALCULATION_UNAVAILABLE: string;
  INVALID_SALARY: string;
  CITY_NOT_SUPPORTED: string;
  DATA_STALE: string;
  FX_UNAVAILABLE: string;
  NETWORK_ERROR: string;
}

export interface I18nFooterTranslations {
  aboutDesc: string;
  calculatorsTitle: string;
  intelligenceTitle: string;
  institutionalTitle: string;
  cityComparisons: string;
  empiricalReports: string;
  editorialPolicy: string;
  dataPolicy: string;
  corrections: string;
  terms: string;
  privacy: string;
  copyright: string;
  tier1DataPriority: string;
  countriesDirectory: string;
  citiesDirectory: string;
  popularCityIncomeHubs: string;
  cityHubDescription: string;
  systemArchitectureDiagnostics: string;
  aboutLivworthy: string;
  exploreAllGuides: string;
  guideCountLabel: string;
  legalNavigationLabel: string;
}

export interface I18nAccessibilityTranslations {
  // Header
  logoHomeAriaLabel: string;
  logoHomeTitle: string;
  siteNavigationAriaLabel: string;
  navHowItWorksAriaLabel: string;
  navSourcesAriaLabel: string;
  navCoverageAriaLabel: string;
  navRelocationAriaLabel: string;
  calculatorTabsAriaLabel: string;
  // Footer
  footerHomeTitle: string;
  footerCalculatorsTitle: string;
  footerGuidesTitle: string;
  footerMethodologyTitle: string;
  footerCityCalculatorsTitle: string;
  // EvidenceDrawer
  evidenceDrawerAriaLabel: string;
  evidenceDrawerCloseAriaLabel: string;
  evidenceDrawerCloseBtn: string;
  evidenceActiveRuleLabel: string;
  evidenceSourcesHeading: string;
  evidenceNoSourcesTitle: string;
  evidenceNoSourcesDesc: string;
  evidenceProvenanceTitle: string;
  evidenceProvenanceDesc: string;
  evidenceOfficialBulletin: string;
  evidenceStatutoryDisclaimer: string;
  // ResultSummaryCard
  viewAnnualAriaLabel: string;
  viewMonthlyAriaLabel: string;
  // CustomizationDrawer
  customizationDrawerCloseAriaLabel: string;
  // CompareView
  selectCityAAriaLabel: string;
  selectCityBAriaLabel: string;
  compareTableAriaLabel: string;
  // JobOfferCompareView
  locationAAriaLabel: string;
  locationBAriaLabel: string;
  housingAllowanceAriaLabel: string;
  flightsRelocationAriaLabel: string;
  hotelRelocationAriaLabel: string;
  depositRelocationAriaLabel: string;
  shippingRelocationAriaLabel: string;
  // SalaryWorthView
  locationSelectAriaLabel: string;
  // CostOfLivingView
  selectCityAriaLabel: string;
  // SalaryAfterTaxView
  locationJurisdictionAriaLabel: string;
  taxYearSelectAriaLabel: string;
  filingStatusSelectAriaLabel: string;
  // SalaryNeededView
  targetLocationAriaLabel: string;
  // LanguageSuggestionBanner
  languageSuggestionAriaLabel: string;
  dismissLanguageSuggestionAriaLabel: string;
  // NycSalaryCalculator
  nycCalculatorAriaLabel: string;
  // SEO Components
  directAnswerAriaLabel: string;
  breadcrumbAriaLabel: string;
  navigateHomeTitle: string;
  methodologyDialogAriaLabel: string;
  methodologyCloseAriaLabel: string;
  methodologyDetailsAriaLabel: string;
  // DataCorrectionModal
  closeCorrectionDialogAriaLabel: string;
  correctionDescriptionPlaceholder: string;
  // SystemDiagnosticsModal
  systemDiagnosticsAriaLabel: string;
  refreshDiagnosticsTitle: string;
  closeDiagnosticsAriaLabel: string;
}

export interface I18nLanguageSelectorTranslations {
  title: string;
  searchPlaceholder: string;
  currentLanguage: string;
  switchSuggestion: string;
  switchCta: string;
  dismiss: string;
  allLanguages: string;
}

export interface I18nReportsTranslations {
  hubTitle: string;
  hubSubtitle: string;
  instituteBadge: string;
  modelBadge: string;
  globalSalaryWorthTitle: string;
  purchasingPowerTitle: string;
  salaryToRentTitle: string;
  relocationGapTitle: string;
  takeHomePayTitle: string;
  downloadCsv: string;
  downloadJson: string;
  methodologyHeading: string;
  sourcesHeading: string;
  citationHeading: string;
}

export interface I18nGrowthTranslations {
  shareYourResult: string;
  downloadShareCard: string;
  monthlyUpdates: string;
  emailUpdatesAriaLabel: string;
  subscribe: string;
  subscribed: string;
  invalidEmail: string;
  subscribeFailed: string;
  followLivworthy: string;
  shareThisPage: string;
  closeSharePanel: string;
  sharePageBlurb: string;
  copyLink: string;
  followTagline: string;
  linkCopied: string;
  nativeShareUnavailable: string;
  downloadedSummary: string;
  shareButton: string;
  downloadButton: string;
}

export interface I18nDictionary {
  locale: SupportedLocale;
  common: I18nCommonTranslations;
  growth: I18nGrowthTranslations;
  nav: I18nNavTranslations;
  calculator: I18nCalculatorTranslations;
  results: I18nResultsTranslations;
  salaryNeeded: I18nSalaryNeededTranslations;
  salaryAfterTax: I18nSalaryAfterTaxTranslations;
  costOfLiving: I18nCostOfLivingTranslations;
  compare: I18nCompareTranslations;
  jobOffers: I18nJobOffersTranslations;
  errors: I18nErrorsTranslations;
  footer: I18nFooterTranslations;
  languageSelector: I18nLanguageSelectorTranslations;
  reports: I18nReportsTranslations;
  accessibility: I18nAccessibilityTranslations;
}

export type ContentTranslationStatus =
  | 'MISSING'
  | 'MACHINE_TRANSLATED'
  | 'REVIEW_REQUIRED'
  | 'VERIFIED'
  | 'PUBLISHED';

export interface LocalizedCityContent {
  cityId: string;
  locale: string;
  name: string;
  intro: string;
  salaryContext: string;
  housingContext: string;
  taxContext: string;
  seoTitle: string;
  seoDescription: string;
  status: ContentTranslationStatus;
}

export interface LocalizedCountryContent {
  countryId: string;
  locale: string;
  name: string;
  intro: string;
  salaryContext: string;
  taxationExplanation: string;
  costContext: string;
  mobilityContext: string;
  seoTitle: string;
  seoDescription: string;
  status: ContentTranslationStatus;
}

export interface LocalizedGuideContent {
  guideSlug: string;
  locale: string;
  title: string;
  h1: string;
  directAnswer: string;
  intro: string;
  breakdownNarrative: string;
  recommendation: string;
  faq: Array<{ question: string; answer: string }>;
  seoTitle: string;
  seoDescription: string;
  status: ContentTranslationStatus;
  /**
   * Optional deep-content blocks (Gap 2 flagship guides). When present,
   * `sections` render in place of the single Breakdown block, so a guide can
   * carry full-length, locally written chapters with their own headings.
   */
  sections?: Array<{ heading: string; paragraphs: string[] }>;
  /** Optional localized heading overrides (defaults stay English). */
  recommendationHeading?: string;
  faqHeading?: string;
  sourcesHeading?: string;
  /** Optional primary-source links rendered as a sources list. */
  sources?: Array<{ name: string; url: string }>;
  /** Optional internal link cards; replaces the default salary-worth link. */
  relatedLinks?: Array<{ href: string; label: string }>;
}

export interface LocalizedRelocationContent {
  corridorSlug: string;
  locale: string;
  headline: string;
  context: string;
  salaryEquivalenceExplanation: string;
  taxExplanation: string;
  housingExplanation: string;
  conclusion: string;
  seoTitle: string;
  seoDescription: string;
  status: ContentTranslationStatus;
}

export interface LocalizedReportContent {
  reportId: string;
  locale: string;
  title: string;
  subtitle: string;
  executiveSummary: string;
  insights: string[];
  methodology: string;
  explanatoryText: string;
  citationInstructions: string;
  status: ContentTranslationStatus;
}

export interface LongFormCompletenessAudit {
  locale: string;
  totalRequiredFields: number;
  translatedFields: number;
  completenessPct: number;
  cityCoveragePct: number;
  countryCoveragePct: number;
  guideCoveragePct: number;
  reportCoveragePct: number;
  isPublishable: boolean;
}
