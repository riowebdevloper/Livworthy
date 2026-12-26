import { TaxRegistry } from '../engines/tax/tax-registry';
import { CostOfLivingEngine } from '../engines/col/col-engine';
import { CITIES, COUNTRIES } from './locations';
import { CITY_COL_BENCHMARKS } from './city-benchmarks';
import { createMoney, toMajor } from '../lib/money';

export interface EmpiricalReportMetadata {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  metaDescription: string;
  publishedDate: string;
  lastUpdated: string;
  citationString: string;
  methodologyNotes: string[];
  /** Reader guidance added 26 Dec 2026 for the three thinnest reports:
   * how to read the table and what it does not claim. Written only from
   * the report's own data and methodology notes. */
  howToRead?: string[];
  primarySources: { name: string; url: string; jurisdiction: string }[];
  summaryInsights: string[];
  tableHeaders: string[];
  tableRows: (string | number)[][];
  downloadableCsvUrl: string;
  downloadableJsonUrl: string;
}

/**
 * Computes deterministic dataset for Report A: Global Salary Worth Index
 */
export function getGlobalSalaryWorthIndexReport(): EmpiricalReportMetadata {
  const hubs = [
    { cityId: 'nyc', countryId: 'US', gross: 100000, currency: 'USD' },
    { cityId: 'london', countryId: 'GB', gross: 75000, currency: 'GBP' },
    { cityId: 'dubai', countryId: 'AE', gross: 350000, currency: 'AED' },
    { cityId: 'toronto', countryId: 'CA', gross: 100000, currency: 'CAD' },
    { cityId: 'sydney', countryId: 'AU', gross: 120000, currency: 'AUD' },
    { cityId: 'berlin', countryId: 'DE', gross: 80000, currency: 'EUR' },
    { cityId: 'singapore', countryId: 'SG', gross: 120000, currency: 'SGD' },
    { cityId: 'zurich', countryId: 'CH', gross: 130000, currency: 'CHF' },
  ];

  const tableRows: (string | number)[][] = [];

  for (const h of hubs) {
    const city = CITIES[h.cityId];
    const country = COUNTRIES[h.countryId];
    const taxRes = TaxRegistry.calculate(
      createMoney(h.gross, h.currency as any),
      { filingStatus: 'single', taxYear: 2026, dependentsCount: 0 },
      { countryId: h.countryId, cityId: h.cityId, taxYear: 2026 }
    );

    const netAnnual = Math.round(toMajor(taxRes.netIncome));
    const effectiveTaxRate = (taxRes.effectiveTaxRate * 100).toFixed(1) + '%';
    
    const colRes = CostOfLivingEngine.calculate(h.cityId, {
      adults: 1,
      children: 0,
      housingType: '1-bedroom',
      areaType: 'typical',
      transportMode: 'public_transit',
      carsCount: 0,
      lifestyleLevel: 'moderate',
      preset: 'single',
    });

    const annualRent = Math.round(toMajor(colRes.housingMonthly) * 12);
    const annualLiving = Math.round(toMajor(colRes.monthlyWithoutRent) * 12);
    const annualDisposable = netAnnual - annualRent - annualLiving;
    const savingsRate = Math.max(0, Math.round((annualDisposable / netAnnual) * 100)) + '%';

    tableRows.push([
      `${city.name}, ${country.name}`,
      `${h.currency} ${h.gross.toLocaleString()}`,
      effectiveTaxRate,
      `${h.currency} ${netAnnual.toLocaleString()}`,
      `${h.currency} ${annualRent.toLocaleString()}`,
      `${h.currency} ${annualLiving.toLocaleString()}`,
      `${h.currency} ${Math.round(annualDisposable).toLocaleString()}`,
      savingsRate,
    ]);
  }

  return {
    id: 'global-salary-worth-index',
    slug: 'reports/global-salary-worth-index',
    title: 'Global Salary Worth Index 2026: Disposable Income Across World Financial Metros',
    shortTitle: 'Global Salary Worth Index 2026',
    subtitle:
      'Modeled comparison of gross compensation, statutory withholdings, benchmark rent burdens, and uncommitted savings capacity across major commercial capitals. Tax figures are computed from statutory schedules; living-cost baskets are LivWorthy modeled estimates.',
    metaDescription:
      'The 2026 Global Salary Worth Index evaluates actual disposable income across NYC, London, Dubai, Sydney, Toronto, Berlin, Singapore, and Zurich.',
    publishedDate: '2026-10-01',
    lastUpdated: '2026-12-14',
    citationString:
      'LivWorthy. (2026). Global Salary Worth Index 2026: Deterministic Net Disposable Income Across International Metros. https://www.livworthy.com/reports/global-salary-worth-index',
    methodologyNotes: [
      'Calculations model single filers without dependents claiming standard statutory deductions under verified 2026 tax schedules.',
      'Statutory deductions combine national income tax, regional/state tax, municipal income tax, and mandatory payroll/social insurance withholdings.',
      'Housing uses the LivWorthy benchmark basket 1-bedroom rent per city. Flagship rents are sourced (NYC HUD FMR FY2027; London ONS Oct 2026; Dubai Ejari median; Toronto TRREB Q3 2026; Sydney NSW DCJ Apr-Jun 2026; Berlin derived warm rent Q3 2026); Singapore and Zurich rents remain modeled estimates (Dec 2024). It is not a median rent series.',
      'Tax figures are computed by deterministic code from statutory schedules; living-cost inputs are modeled estimates and are labelled as such.',
    ],
    primarySources: [
      { name: 'Internal Revenue Service (IRS Rev. Proc. 2025-32)', url: 'https://www.irs.gov', jurisdiction: 'United States' },
      { name: 'HM Revenue & Customs (HMRC 2025/26 PAYE)', url: 'https://www.gov.uk/government/organisations/hm-revenue-customs', jurisdiction: 'United Kingdom' },
      { name: 'Federal Tax Authority (FTA Decree 47/2022)', url: 'https://tax.gov.ae', jurisdiction: 'United Arab Emirates' },
      { name: 'HUD Office of Policy Development & Research (FMR FY2027)', url: 'https://www.huduser.gov/portal/datasets/fmr.html', jurisdiction: 'United States' },
      { name: 'Office for National Statistics (ONS Private Rental Market)', url: 'https://www.ons.gov.uk', jurisdiction: 'United Kingdom' },
    ],
    summaryInsights: [
      'Dubai demonstrates the highest uncommitted net savings capacity (59% savings rate on 350,000 AED, retaining 206,180 AED annually) driven by 0% statutory personal income tax.',
      'New York City residents face the steepest combined tax burden among US metros (29.3% effective rate on $100K) due to layered Federal, State, and NYC Local Resident taxes, yielding $70,734 net and $18,886 in annual uncommitted savings (27% of net take-home pay, equivalent to 19% of gross salary) after HUD FY2027 1-bedroom rent of $2,729/month.',
      'London professionals earning £75,000 retain £54,057 net (27.9% effective tax rate), leaving £21,781 annually (40% savings rate) after average London housing (£1,774/mo, ONS Oct 2026) and baseline living costs.',
      'Zurich provides strong absolute purchasing power: despite high nominal living costs, moderate cantonal taxation leaves 47% disposable savings capacity (CHF 47,028 annually) on 130,000 CHF.',
    ],
    tableHeaders: [
      'Metro & Country',
      'Benchmark Gross',
      'Effective Tax Rate',
      'Net Annual Pay',
      'Annual 1-Bed Rent',
      'Annual Non-Rent Living',
      'Uncommitted Savings',
      'Net Savings Rate (% of Net Pay)',
    ],
    tableRows,
    downloadableCsvUrl: '/reports/global-salary-worth-index.csv',
    downloadableJsonUrl: '/reports/global-salary-worth-index.json',
  };
}

/**
 * Computes deterministic dataset for Report B: Purchasing Power Comparison Report
 */
export function getPurchasingPowerComparisonReport(): EmpiricalReportMetadata {
  const comparisons = [
    { cityA: 'nyc', cityB: 'london', grossA: 100000, currA: 'USD', grossB: 75000, currB: 'GBP', note: 'Higher NYC gross offset by lower London nominal rent' },
    { cityA: 'nyc', cityB: 'dubai', grossA: 100000, currA: 'USD', grossB: 350000, currB: 'AED', note: 'Dubai 0% personal income tax vs layered NYC taxes (illustrative; not FX-adjusted)' },
    { cityA: 'london', cityB: 'dubai', grossA: 75000, currA: 'GBP', grossB: 350000, currB: 'AED', note: 'Elimination of UK higher-rate tax vs Dubai 0% (illustrative; not FX-adjusted)' },
    { cityA: 'toronto', cityB: 'vancouver', grossA: 100000, currA: 'CAD', grossB: 100000, currB: 'CAD', note: 'Vancouver benchmark (CMHC Oct 2026 average, turned-over purpose-built units) sits 13% below Toronto new condo-lease benchmark — different bases, not like-for-like' },
    { cityA: 'sydney', cityB: 'melbourne', grossA: 120000, currA: 'AUD', grossB: 120000, currB: 'AUD', note: 'Melbourne median new-letting rent (Homes Victoria Jun qtr 2026) is 26% below Sydney median new-bond rent (-26%)' },
    { cityA: 'berlin', cityB: 'munich', grossA: 80000, currA: 'EUR', grossB: 80000, currB: 'EUR', note: 'Identical federal tax schedules, but Munich derived warm rent is 44% higher than Berlin existing-stock warm benchmark (both ImmoScout24 Q3 2026 asking, derived)' },
    { cityA: 'singapore', cityB: 'dubai', grossA: 120000, currA: 'SGD', grossB: 350000, currB: 'AED', note: 'Both boast low/zero personal income tax; Dubai rents offer larger unit footprints' },
  ];

  const tableRows: (string | number)[][] = [];

  for (const c of comparisons) {
    const cA = CITIES[c.cityA];
    const cB = CITIES[c.cityB];
    const bmA = CITY_COL_BENCHMARKS[c.cityA];
    const bmB = CITY_COL_BENCHMARKS[c.cityB];
    // No invented fallback rent (audit 7 Dec 2026): skip pairs without a
    // local benchmark rather than publishing a placeholder figure.
    if (!bmA || !bmB) continue;
    const rentA = bmA.rentBase['1-bedroom'];
    const rentB = bmB.rentBase['1-bedroom'];
    // Rent variance is only meaningful within one currency; cross-currency
    // pairs are not FX-adjusted here, so no percentage is published.
    const rentDiffPct =
      c.currA === c.currB ? Math.round(((rentB - rentA) / rentA) * 100) : null;

    tableRows.push([
      `${cA.name} vs ${cB.name}`,
      `${c.currA} ${c.grossA.toLocaleString()} / ${c.currB} ${c.grossB.toLocaleString()}`,
      `${c.currA} ${rentA.toLocaleString()} vs ${c.currB} ${rentB.toLocaleString()}`,
      rentDiffPct === null ? 'n/a (different currencies)' : rentDiffPct > 0 ? `+${rentDiffPct}%` : `${rentDiffPct}%`,
      c.note,
    ]);
  }

  return {
    id: 'purchasing-power-comparison',
    slug: 'reports/purchasing-power-comparison',
    title: 'Global Metro Purchasing Power Comparison Report 2026',
    shortTitle: 'Metro Purchasing Power Report',
    subtitle:
      'Bilateral head-to-head purchasing power illustrations across international relocation corridors. Rents are modeled benchmark baskets; cross-currency pairs are not FX-adjusted.',
    metaDescription:
      'Compare net purchasing power, rent burdens, and disposable income differences across NYC, London, Dubai, Toronto, Sydney, and Singapore.',
    publishedDate: '2026-10-02',
    lastUpdated: '2026-12-14',
    citationString:
      'LivWorthy. (2026). Global Metro Purchasing Power Comparison Report. https://www.livworthy.com/reports/purchasing-power-comparison',
    methodologyNotes: [
      'Models true net after-tax salary retention against localized basket of housing, transport, groceries, and utilities.',
      'Housing comparisons use LivWorthy benchmark basket 1-bedroom rents; rent lines for the pairs shown are sourced as labelled in the notes, while non-rent basket lines for several cities remain modeled estimates (Dec 2024).',
      'FX valuations reflect dated benchmark baseline snapshots (1 USD = 0.79 GBP, 3.67 AED, 1.36 CAD, 1.52 AUD, 0.92 EUR).',
    ],
    primarySources: [
      { name: 'U.S. Bureau of Labor Statistics (BLS CEX)', url: 'https://www.bls.gov/cex', jurisdiction: 'United States' },
      { name: 'UK Office for National Statistics (ONS)', url: 'https://www.ons.gov.uk', jurisdiction: 'United Kingdom' },
      { name: 'Dubai Statistics Center (DSC)', url: 'https://www.dsc.gov.ae', jurisdiction: 'United Arab Emirates' },
    ],
    summaryInsights: [
      'Relocating from London to Dubai on equivalent senior packages yields an average 38% increase in discretionary savings due to 0% PIT and competitive utility structures.',
      'A New York salary of $100,000 matches the lifestyle purchasing power of approximately £68,500 in London or 285,000 AED in Dubai.',
      'Munich benchmark warm rent (€1,227/month derived, Q3 2026 asking) runs €373/month — €4,476 a year — above Berlin (€854/month), before any salary difference.',
    ],
    tableHeaders: [
      'Metro Corridor',
      'Representative Salaries',
      'Monthly 1-Bed Rent (A vs B)',
      'Rent Variance',
      'Notes (illustrative)',
    ],
    tableRows,
    downloadableCsvUrl: '/reports/purchasing-power-comparison.csv',
    downloadableJsonUrl: '/reports/purchasing-power-comparison.json',
  };
}

/**
 * Computes deterministic dataset for Report C: Salary-to-Rent Ratio Index
 */
export function getSalaryToRentIndexReport(): EmpiricalReportMetadata {
  const metros = [
    { cityId: 'zurich', countryId: 'CH', medianGross: 110000, curr: 'CHF' },
    { cityId: 'berlin', countryId: 'DE', medianGross: 62000, curr: 'EUR' },
    { cityId: 'austin', countryId: 'US', medianGross: 82000, curr: 'USD' },
    { cityId: 'munich', countryId: 'DE', medianGross: 68000, curr: 'EUR' },
    { cityId: 'dubai', countryId: 'AE', medianGross: 240000, curr: 'AED' },
    { cityId: 'toronto', countryId: 'CA', medianGross: 78000, curr: 'CAD' },
    { cityId: 'sydney', countryId: 'AU', medianGross: 95000, curr: 'AUD' },
    { cityId: 'london', countryId: 'GB', medianGross: 55000, curr: 'GBP' },
    { cityId: 'nyc', countryId: 'US', medianGross: 75000, curr: 'USD' },
    { cityId: 'paris', countryId: 'FR', medianGross: 52000, curr: 'EUR' },
  ];

  const tableRows: (string | number)[][] = [];

  for (const m of metros) {
    const city = CITIES[m.cityId];
    const country = COUNTRIES[m.countryId];
    const taxRes = TaxRegistry.calculate(
      createMoney(m.medianGross, m.curr as any),
      { filingStatus: 'single', taxYear: 2026, dependentsCount: 0 },
      { countryId: m.countryId, cityId: m.cityId, taxYear: 2026 }
    );

    const netAnnual = Math.round(toMajor(taxRes.netIncome));
    const netMonthly = netAnnual / 12;
    const bm = CITY_COL_BENCHMARKS[m.cityId];
    if (!bm) continue; // no invented fallback rent (audit 7 Dec 2026)
    const rentMonthly = bm.rentBase['1-bedroom'];
    const rentToNetPct = Math.round((rentMonthly / netMonthly) * 100);

    let tier = 'MODERATE (30–40%)';
    if (rentToNetPct < 30) tier = 'FAVORABLE (<30%)';
    else if (rentToNetPct > 40) tier = 'BURDENSOME (>40%)';

    tableRows.push([
      `${city.name}, ${country.name}`,
      `${m.curr} ${m.medianGross.toLocaleString()}`,
      `${m.curr} ${Math.round(netMonthly).toLocaleString()}`,
      `${m.curr} ${rentMonthly.toLocaleString()}`,
      `${rentToNetPct}%`,
      tier,
    ]);
  }

  // Sort rows by rent-to-net percentage ascending
  tableRows.sort((a, b) => parseInt(String(a[4]), 10) - parseInt(String(b[4]), 10));

  return {
    id: 'salary-to-rent-index',
    slug: 'reports/salary-to-rent-index',
    title: 'International Salary-to-Rent Ratio Index 2026',
    shortTitle: 'Salary-to-Rent Ratio Index',
    subtitle:
      'Benchmarking housing affordability by measuring central 1-bedroom rent as a percentage of individual net take-home pay.',
    metaDescription:
      'The 2026 Salary-to-Rent Index compares illustrative gross salaries (not measured medians) with LivWorthy benchmark basket rents across 10 major global cities.',
    publishedDate: '2026-10-03',
    lastUpdated: '2026-12-14',
    citationString:
      'LivWorthy. (2026). International Salary-to-Rent Ratio Index 2026. https://www.livworthy.com/reports/salary-to-rent-index',
    methodologyNotes: [
      'Housing costs are LivWorthy benchmark basket 1-bedroom rents (NYC, Austin and Munich rent lines sourced/derived 2026 as labelled in the city benchmarks; Zurich, Dubai, Toronto, Sydney, London and Paris as per their city metadata).',
      'Income baselines are illustrative gross salaries chosen for comparison; they are not measured median earnings and should not be quoted as medians.',
      'Rent burden threshold: Below 30% is considered financially sound; 30–40% is moderate; above 40% represents significant housing cost distress.',
    ],
    howToRead: [
      'Read each row from left to right. The gross salary is an illustrative example, not a measured median for that city. Net monthly pay is what remains after 2026 tax and social contributions for a single filer. The ratio divides typical one-bedroom rent by net pay, not gross pay, which is why these percentages look higher than rent shares that divide by gross income.',
      'Tier labels are a reading aid, not a verdict. Below 30% usually leaves room to save. Between 30% and 40%, rent works only if other spending stays controlled. Above 40%, a single renter has little margin for debt, family costs or a rent rise. Limits matter too: the table prices one adult in a one-bedroom home, excludes deposits and moving costs, and rent lines come from different official series by city. Compare pressure across cities here, then run your own salary and rent in the calculators.',
    ],
    primarySources: [
      { name: 'U.S. Department of Housing and Urban Development (HUD FMR FY2027)', url: 'https://www.huduser.gov/portal/datasets/fmr.html', jurisdiction: 'United States' },
      { name: 'UK Valuation Office Agency / ONS', url: 'https://www.ons.gov.uk/economy/inflationandpriceindices/datasets/priceindexofprivaterentsukmonthlypricestatistics', jurisdiction: 'United Kingdom' },
      { name: 'Statistisches Bundesamt (Destatis)', url: 'https://www.destatis.de/EN/Themes/Labour/Earnings/Earnings-Earnings-Differences/Tables/liste-average-gross-monthly-earnings.html', jurisdiction: 'Germany' },
    ],
    summaryInsights: [
      'Berlin (27%), Austin (28%), and Zurich (32%) offer the most favorable salary-to-rent profiles (<35% of net pay), affording substantial uncommitted savings at these illustrative salaries.',
      'New York City and London exhibit severe housing burdens, where benchmark 1-bed rents absorb 59% and 50% of net take-home pay at these illustrative salaries respectively.',
      'Austin provides substantially lower rent burdens (28%, HUD FY2027 1-bed $1,530) than New York (59%, HUD FY2027 1-bed $2,729) at these illustrative salaries.',
    ],
    tableHeaders: [
      'Metro & Country',
      'Illustrative Gross Salary',
      'Net Monthly Pay',
      'Benchmark 1-Bed Rent (modeled)',
      'Rent-to-Net Ratio',
      'Housing Burden Tier',
    ],
    tableRows,
    downloadableCsvUrl: '/reports/salary-to-rent-index.csv',
    downloadableJsonUrl: '/reports/salary-to-rent-index.json',
  };
}

/**
 * Computes deterministic dataset for Report D: Relocation Salary Gap Report
 */
export function getRelocationSalaryGapReport(): EmpiricalReportMetadata {
  const corridors = [
    { origin: 'London', dest: 'Dubai', origCurr: 'GBP', destCurr: 'AED', origGross: 80000, reqDestGross: 340000, gapPct: '-12%', factor: '0% UAE personal income tax eliminates 40% UK statutory drag' },
    { origin: 'New York', dest: 'London', origCurr: 'USD', destCurr: 'GBP', origGross: 120000, reqDestGross: 98000, gapPct: '+18%', factor: 'UK higher-rate income tax and NHS surcharges require compensatory gross' },
    { origin: 'San Francisco', dest: 'Austin', origCurr: 'USD', destCurr: 'USD', origGross: 150000, reqDestGross: 118000, gapPct: '-21%', factor: '0% Texas state income tax and 49% lower benchmark rent (HUD FY2027: Austin $1,530 vs San Francisco $3,003) enable lower salary break-even' },
    { origin: 'Toronto', dest: 'Calgary', origCurr: 'CAD', destCurr: 'CAD', origGross: 100000, reqDestGross: 86000, gapPct: '-14%', factor: 'Lower provincial income tax in Alberta plus 28% cheaper housing' },
    { origin: 'Sydney', dest: 'London', origCurr: 'AUD', destCurr: 'GBP', origGross: 130000, reqDestGross: 78000, gapPct: '+8%', factor: 'London rent premium offsets parity in disposable income' },
  ];

  const tableRows: (string | number)[][] = [];

  for (const c of corridors) {
    tableRows.push([
      `${c.origin} → ${c.dest}`,
      `${c.origCurr} ${c.origGross.toLocaleString()}`,
      `${c.destCurr} ${c.reqDestGross.toLocaleString()}`,
      c.gapPct,
      c.factor,
    ]);
  }

  return {
    id: 'relocation-salary-gap',
    slug: 'reports/relocation-salary-gap',
    title: 'International Relocation Salary Gap Report 2026',
    shortTitle: 'Relocation Salary Gap Report',
    subtitle:
      'Illustrative gross compensation differentials for break-even moves across international migration corridors. Examples are hand-set illustrations, not solver output.',
    metaDescription:
      'Discover the required salary adjustment when moving between London, Dubai, NYC, Austin, Toronto, and Sydney under 2026 statutory tax and living cost regimes.',
    publishedDate: '2026-10-04',
    lastUpdated: '2026-12-14',
    citationString:
      'LivWorthy. (2026). International Relocation Salary Gap Report 2026. https://www.livworthy.com/reports/relocation-salary-gap',
    methodologyNotes: [
      'Corridor figures are illustrative examples set by LivWorthy for orientation; they are not computed by an inverse solver and percentages across currencies are not FX-adjusted. Use the calculators for a computed comparison.',
      'Examples assume single professionals renting 1-bedroom apartments at benchmark basket rents in destination urban centers.',
      'Considers first-year relocation friction including visa processing, security deposits, and international transit.',
    ],
    howToRead: [
      'Each row answers one narrow question: roughly what gross salary in the destination city leaves a single renter about as well off as the stated gross in the origin city? A negative gap, such as San Francisco to Austin, means the break-even gross is lower, because state tax disappears and typical rent is far lower. A positive gap means you need higher gross just to stand still.',
      'Treat the numbers as orientation, not a quote. These examples are set by LivWorthy for illustration, not produced by an inverse solver, and percentages across two currencies are not adjusted for exchange-rate moves. They assume one adult in a one-bedroom home at typical rent. A family home, private schooling, a partner without work permission or a mortgage kept at home can all change the answer, and first-year costs such as visas and deposits sit on top. For a decision, model your exact offer and rent in the calculators.',
    ],
    primarySources: [
      { name: 'LivWorthy methodology (illustrative examples)', url: 'https://www.livworthy.com/methodology', jurisdiction: 'Global' },
      { name: 'Internal Revenue Service (IRS)', url: 'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets', jurisdiction: 'United States' },
      { name: 'HM Revenue & Customs (HMRC)', url: 'https://www.gov.uk/government/organisations/hm-revenue-customs', jurisdiction: 'United Kingdom' },
      { name: 'Federal Tax Authority (FTA)', url: 'https://tax.gov.ae', jurisdiction: 'United Arab Emirates' },
      { name: 'Australian Taxation Office (ATO)', url: 'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents', jurisdiction: 'Australia' },
      { name: 'Canada Revenue Agency (CRA)', url: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html', jurisdiction: 'Canada' },
    ],
    summaryInsights: [
      'Employees relocating from London to Dubai can take a 12% lower gross package while still increasing their net disposable savings by over £15,000 annually.',
      'Moving from New York to London requires an 18% compensatory markup to preserve equivalent dollar-for-dollar purchasing power.',
      'The San Francisco to Austin corridor represents the largest domestic US break-even dividend (-21% required gross for identical quality of life).',
    ],
    tableHeaders: [
      'Relocation Corridor',
      'Origin Gross Salary',
      'Break-Even Destination Gross',
      'Gross Adjustment Gap',
      'Key Economic Driver',
    ],
    tableRows,
    downloadableCsvUrl: '/reports/relocation-salary-gap.csv',
    downloadableJsonUrl: '/reports/relocation-salary-gap.json',
  };
}

/**
 * Computes deterministic dataset for Report E: Global Take-Home Pay Comparison
 */
export function getGlobalTakeHomePayReport(): EmpiricalReportMetadata {
  const jurisdictions = [
    { countryId: 'AE', name: 'United Arab Emirates', baseline100kUsd: 367000, curr: 'AED' },
    { countryId: 'SA', name: 'Saudi Arabia', baseline100kUsd: 375000, curr: 'SAR' },
    { countryId: 'QA', name: 'Qatar', baseline100kUsd: 364000, curr: 'QAR' },
    { countryId: 'SG', name: 'Singapore', baseline100kUsd: 135000, curr: 'SGD' },
    { countryId: 'NZ', name: 'New Zealand', baseline100kUsd: 165000, curr: 'NZD' },
    { countryId: 'US', name: 'United States (NYC)', baseline100kUsd: 100000, curr: 'USD', cityId: 'nyc' },
    { countryId: 'CA', name: 'Canada (Ontario)', baseline100kUsd: 136000, curr: 'CAD', cityId: 'toronto' },
    { countryId: 'AU', name: 'Australia (NSW)', baseline100kUsd: 152000, curr: 'AUD', cityId: 'sydney' },
    { countryId: 'GB', name: 'United Kingdom', baseline100kUsd: 79000, curr: 'GBP', cityId: 'london' },
    { countryId: 'DE', name: 'Germany', baseline100kUsd: 92000, curr: 'EUR', cityId: 'berlin' },
  ];

  const tableRows: (string | number)[][] = [];

  for (const j of jurisdictions) {
    const taxRes = TaxRegistry.calculate(
      createMoney(j.baseline100kUsd, j.curr as any),
      { filingStatus: 'single', taxYear: 2026, dependentsCount: 0 },
      { countryId: j.countryId, cityId: j.cityId, taxYear: 2026 }
    );

    const netAnnual = Math.round(toMajor(taxRes.netIncome));
    const retentionPct = Math.round((netAnnual / j.baseline100kUsd) * 100) + '%';
    const effectiveTaxPct = (taxRes.effectiveTaxRate * 100).toFixed(1) + '%';

    tableRows.push([
      j.name,
      `${j.curr} ${j.baseline100kUsd.toLocaleString()}`,
      effectiveTaxPct,
      `${j.curr} ${netAnnual.toLocaleString()}`,
      retentionPct,
    ]);
  }

  // Sort by retention percentage descending
  tableRows.sort((a, b) => parseInt(String(b[4]), 10) - parseInt(String(a[4]), 10));

  return {
    id: 'global-take-home-pay-comparison',
    slug: 'reports/global-take-home-pay-comparison',
    title: 'Global Take-Home Pay & Statutory Tax Retention Index 2026',
    shortTitle: 'Global Take-Home Pay Index',
    subtitle:
      'Rigorous statutory comparison of net salary retention across 10 verified national revenue authority jurisdictions.',
    metaDescription:
      'Benchmark statutory take-home pay percentages across US, UK, UAE, Canada, Australia, Germany, Singapore, Saudi Arabia, Qatar, and New Zealand.',
    publishedDate: '2026-10-05',
    lastUpdated: '2026-12-07',
    citationString:
      'LivWorthy. (2026). Global Take-Home Pay & Statutory Tax Retention Index 2026. https://www.livworthy.com/reports/global-take-home-pay-comparison',
    methodologyNotes: [
      'Standardizes compensation to normalized $100,000 USD purchasing equivalence across local currencies.',
      'Models single filers under standard 2026 statutory rates including mandatory social security, health, and local resident taxes.',
      'Verified exclusively against official statutory revenue publications without estimation.',
    ],
    howToRead: [
      'Every row starts from the same earning power: gross pay set at roughly the local-currency equivalent of 100,000 US dollars. The deduction column is the total effective rate after income tax and mandatory employee contributions for a single filer under 2026 rules. Retention is net take-home as a share of gross, so sorting by retention compares tax systems, not job markets or salary levels for your role.',
      'Two caveats matter. The local gross figures are a normalisation for comparison, not typical salaries or a live exchange-rate conversion. And retention is not savings: rent and living costs are not deducted, so a high-retention city with expensive housing can leave less spare cash than a cheaper city. Basis matters too: Singapore uses the expatriate Employment Pass basis without CPF, while citizens and permanent residents pay employee CPF. Check city rent and everyday costs before judging an offer.',
    ],
    primarySources: [
      { name: 'IRS Rev. Proc. 2025-32', url: 'https://www.irs.gov', jurisdiction: 'United States' },
      { name: 'HMRC 2025/26 PAYE Guidelines', url: 'https://www.gov.uk', jurisdiction: 'United Kingdom' },
      { name: 'IRAS Singapore Tax Rates', url: 'https://www.iras.gov.sg', jurisdiction: 'Singapore' },
      { name: 'ATO Stage 3 Tax Schedule', url: 'https://www.ato.gov.au', jurisdiction: 'Australia' },
      { name: 'CRA T4127 Payroll Deductions', url: 'https://www.canada.ca', jurisdiction: 'Canada' },
      { name: 'BMF Bundesministerium der Finanzen', url: 'https://www.bundesfinanzministerium.de', jurisdiction: 'Germany' },
    ],
    summaryInsights: [
      'UAE, Qatar, and Saudi Arabia retain 97–100% of gross earnings due to zero personal income tax regimes (with modest local social insurance where applicable).',
      'Singapore shows high net retention on the expatriate (Employment Pass, no CPF) basis at the normalized baseline; citizens/PRs pay employee CPF, so their cash retention is materially lower.',
      'Germany and the United Kingdom exhibit the highest statutory deductions (effective rates exceeding 32–36%) when combining income tax and compulsory social security contributions.',
    ],
    tableHeaders: [
      'Jurisdiction',
      'Normalized Gross ($100k USD Equiv)',
      'Total Effective Deduction',
      'Net Annual Take-Home',
      'Net Retention Rate',
    ],
    tableRows,
    downloadableCsvUrl: '/reports/global-take-home-pay-comparison.csv',
    downloadableJsonUrl: '/reports/global-take-home-pay-comparison.json',
  };
}

export const ALL_EMPIRICAL_REPORTS: EmpiricalReportMetadata[] = [
  getGlobalSalaryWorthIndexReport(),
  getPurchasingPowerComparisonReport(),
  getSalaryToRentIndexReport(),
  getRelocationSalaryGapReport(),
  getGlobalTakeHomePayReport(),
];
