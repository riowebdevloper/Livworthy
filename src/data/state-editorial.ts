/**
 * State hub pages (Phase 0 foundation, 11 Dec 2026).
 *
 * Quality gate (plan §3 Phase 0): a state page is indexable ONLY when it has
 *  (a) bespoke editorial copy (this file — same switch as city-editorial),
 *  (b) verified tax parameters (2027 where published/enacted, otherwise the
 *      latest published year, labelled on-page),
 *  (c) a sourced top-metro rent with an evidence-registry entry,
 *  (d) a traced worked example (computed here from the parameters, never
 *      hand-typed), including a biweekly paycheck view,
 *  (e) a "sources last checked" date.
 * `statePageQualityGate()` enforces all of it; generate-seo.ts sets robots
 * from it and sitemap-states.xml lists only pages that pass.
 */

export interface TaxBracket {
  /** Upper bound of taxable income for this rate; Infinity for the top band. */
  upTo: number;
  rate: number;
}

export interface StateTaxParams {
  /** Tax year the parameters apply to (labelled on-page). */
  taxYear: number;
  /** Single-filer brackets applied to (gross - standardDeduction - exemption). */
  brackets: TaxBracket[];
  standardDeduction: number;
  personalExemption: number;
  /**
   * Fixed base tax owed once state taxable income exceeds `threshold`
   * (Ohio: $332.00 + 2.75% of the excess over $26,050, R.C. 5747.02).
   * Modelled as brackets [{upTo: threshold, rate: 0}, {upTo: Infinity, rate}]
   * plus this base amount; without it Ohio tax is understated by $332.
   */
  baseTaxAboveThreshold?: { threshold: number; baseAmount: number };
  /**
   * Cap on deducting federal income tax paid from state taxable income
   * (Oregon: $8,750 for 2026). The subtraction phases out at higher incomes
   * ($125k–$145k single in Oregon); the phase-out does not bind at the
   * $75,000 worked-example salary, so it is not modelled.
   */
  federalTaxSubtractionCap?: number;
  /**
   * Personal exemption as a credit against tax owed, not a deduction
   * (Oregon: $263 for 2026). The credit phases out above $100k AGI single;
   * that phase-out does not bind at the $75,000 worked-example salary, so
   * it is not modelled.
   */
  exemptionCredit?: number;
  /** Employee payroll levies beyond FICA, as % of wages up to an optional cap. */
  employeeLevies: { name: string; rate: number; wageCap?: number }[];
  /** Official source for the tax parameters. */
  sourceName: string;
  sourceUrl: string;
  /** Evidence-registry id for the tax source. */
  evidenceId: string;
}

export interface StateEditorialProfile {
  /** Region id in locations.ts, e.g. 'US-PA'. */
  regionId: string;
  /** URL slug under /states/, e.g. 'us-pa'. */
  slug: string;
  stateName: string;
  countryId: string;
  countryName: string;
  currency: string;
  tax: StateTaxParams;
  minimumWage: { amount: number; year: number; sourceName: string; sourceUrl: string };
  topMetro: {
    name: string;
    /** Sourced 1-bedroom rent benchmark (monthly). */
    rent1Bed: number;
    rentLabel: string;
    rentSourceName: string;
    rentSourceUrl: string;
    /** Evidence-registry id for the rent source. */
    rentEvidenceId: string;
    observationPeriod: string;
  };
  /** Salary used for the traced worked example. */
  exampleSalary: number;
  /** Bespoke editorial paragraphs (human voice, unique per state). */
  intro: string;
  taxExplainer: string;
  rentAndWhatsLeft: string;
  localTaxWarning: string;
  whoItSuits: string;
  /** Existing city page ids in this state, for internal links. */
  cityIds: string[];
  sourcesLastChecked: string;
}

/** US federal parameters used in every state worked example (single filer). */
export const US_FEDERAL_EXAMPLE = {
  taxYear: 2027,
  // IRS Rev. Proc. 2026-35 (IR-2026-133, 5 Nov 2026): single standard
  // deduction $16,600; brackets below. SSA: 2027 wage base $192,300.
  standardDeduction: 16600,
  brackets: [
    { upTo: 12800, rate: 0.1 },
    { upTo: 52025, rate: 0.12 },
    { upTo: 109125, rate: 0.22 },
    { upTo: 208325, rate: 0.24 },
    { upTo: 264550, rate: 0.32 },
    { upTo: 661375, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ] as TaxBracket[],
  socialSecurityRate: 0.062,
  socialSecurityWageBase: 192300,
  medicareRate: 0.0145,
  sourceName: 'Internal Revenue Service (IRS), Rev. Proc. 2026-35',
  sourceUrl: 'https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts',
};

const HUD_FMR_URL = 'https://www.huduser.gov/portal/datasets/fmr.html';
const EPI_MIN_WAGE_URL =
  'https://www.epi.org/blog/sixteen-states-will-raise-their-minimum-wages-on-january-1-lifting-pay-for-over-6-6-million-workers/';

export const VERIFIED_STATE_EDITORIAL: Record<string, StateEditorialProfile> = {
  'US-PA': {
    regionId: 'US-PA', slug: 'us-pa', stateName: 'Pennsylvania', countryId: 'US',
    countryName: 'United States', currency: 'USD',
    tax: {
      taxYear: 2027,
      brackets: [{ upTo: Infinity, rate: 0.0307 }],
      standardDeduction: 0, personalExemption: 0,
      employeeLevies: [{ name: 'Pennsylvania unemployment compensation (employee share, 0.07%)', rate: 0.0007 }],
      sourceName: 'Pennsylvania Department of Revenue (employer withholding)',
      sourceUrl: 'https://www.pa.gov/agencies/revenue/resources/tax-types-and-information/employer-withholding',
      evidenceId: 'us-pa-tax-2027',
    },
    minimumWage: { amount: 7.25, year: 2027, sourceName: 'federal minimum wage (Pennsylvania follows it)', sourceUrl: EPI_MIN_WAGE_URL },
    topMetro: {
      name: 'Philadelphia', rent1Bed: 1558,
      rentLabel: 'HUD FY2027 Fair Market Rent, 1-bedroom, Philadelphia-Camden-Wilmington area, gross rent incl. utilities',
      rentSourceName: 'U.S. Department of Housing and Urban Development (HUD), FY2027 Fair Market Rents',
      rentSourceUrl: HUD_FMR_URL, rentEvidenceId: 'us-hud-fmr-fy2027',
      observationPeriod: 'FY2027 (effective 1 Oct 2026)',
    },
    exampleSalary: 75000,
    intro:
      'Pennsylvania looks like a low-tax state on the headline — a flat 3.07% state income tax, unchanged since 2004 — and then surprises people twice. First, there is no standard deduction and no personal exemption: the 3.07% applies from your first dollar of pay, and even 401(k) contributions stay taxable for state purposes. Second, the local layer is where the real money is, especially in Philadelphia. Compare the traced example below with <a href="/states/us-nc" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">North Carolina</a> or <a href="/states/us-va" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Virginia</a> before judging Pennsylvania by its headline rate, and read <a href="/blog/gross-vs-net-salary-explained" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">why gross and net differ</a> if the gap still looks odd.',
    taxExplainer:
      'The state tax is one flat 3.07% on compensation (72 P.S. §7302), withheld by your employer, plus a small 0.07% employee unemployment-compensation contribution. There are no brackets to climb and nothing to elect — the same effective rate at $30,000 and at $250,000. What Pennsylvania does not tax is just as notable: retirement distributions are exempt, which is why the state is kind to retirees even while it taxes workers from dollar one.',
    rentAndWhatsLeft:
      'Philadelphia is the state’s price-setter: HUD’s FY2027 one-bedroom Fair Market Rent for the Philadelphia-Camden-Wilmington area is $1,558 a month including utilities — moderate for a big East Coast city, and far below New York or Washington. Pittsburgh and the smaller metros rent for materially less. The catch is not rent; it is the wage tax below, which can quietly cost a Philadelphia resident more than the entire state tax.',
    localTaxWarning:
      'This is the line that decides Pennsylvania paychecks. Philadelphia levies its own wage tax — 3.735% for residents and 3.425% for nonresidents who work in the city, from 1 July 2026 — on top of the state 3.07%. A Philadelphia resident on $75,000 pays about $2,801 a year in city wage tax, more than the state tax itself. Outside Philadelphia, most municipalities and school districts levy a local earned income tax, commonly around 1%, plus a Local Services Tax of up to $52 a year. None of that is in the worked example, because it depends on your exact address — check it before you sign a lease, not after.',
    whoItSuits:
      'Pennsylvania suits people who want East Coast access without East Coast rent, and retirees who benefit from exempt retirement income. It suits Philadelphia residents less well than the headline suggests once the wage tax lands; living in a lower-tax suburb while working in the city, or choosing Pittsburgh, changes the math completely. Run your own salary through the <a href="/salary-after-tax" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">salary-after-tax calculator</a> and then subtract your real local rate.',
    cityIds: [],
    sourcesLastChecked: '11 December 2026',
  },
  'US-NC': {
    regionId: 'US-NC', slug: 'us-nc', stateName: 'North Carolina', countryId: 'US',
    countryName: 'United States', currency: 'USD',
    tax: {
      taxYear: 2027,
      brackets: [{ upTo: Infinity, rate: 0.0349 }],
      standardDeduction: 12750, personalExemption: 0,
      employeeLevies: [],
      sourceName: 'North Carolina Session Law 2026-41 (Senate Bill 257), §44.1 rate schedule',
      sourceUrl: 'https://www.ncleg.gov/Sessions/2025/Bills/Senate/PDF/S257v8.pdf',
      evidenceId: 'us-nc-tax-2027',
    },
    minimumWage: { amount: 7.25, year: 2027, sourceName: 'federal minimum wage (North Carolina follows it)', sourceUrl: EPI_MIN_WAGE_URL },
    topMetro: {
      name: 'Charlotte', rent1Bed: 1640,
      rentLabel: 'HUD FY2027 Fair Market Rent, 1-bedroom, Charlotte-Concord-Gastonia area, gross rent incl. utilities',
      rentSourceName: 'U.S. Department of Housing and Urban Development (HUD), FY2027 Fair Market Rents',
      rentSourceUrl: HUD_FMR_URL, rentEvidenceId: 'us-hud-fmr-fy2027',
      observationPeriod: 'FY2027 (effective 1 Oct 2026)',
    },
    exampleSalary: 75000,
    intro:
      'North Carolina has been cutting its income tax for a decade, and 2027 is another step down: the flat rate falls from 3.99% to 3.49% under Session Law 2026-41, locked in through 2029 with further cuts scheduled after that. Add a $12,750 standard deduction for single filers and no local income tax anywhere in the state, and the paycheck math is about as clean as American state tax gets. The question is whether Charlotte and Raleigh rents have eaten the advantage — the traced example below answers it, and our <a href="/blog/how-much-of-your-salary-should-go-to-rent" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">rent-share guide</a> puts the result in national context.',
    taxExplainer:
      'One flat 3.49% rate for 2027 (down from 3.99% in 2026), applied after the $12,750 single standard deduction. Employers withhold at 3.59% — the rate plus a statutory 0.1% — so a small refund at filing time is normal, not a mistake. There is no state disability or paid-leave deduction, and no city or county taxes wages: Charlotte, Raleigh, Asheville, and a mountain town all produce the same state line on the stub.',
    rentAndWhatsLeft:
      'Charlotte is the expensive end of the state: HUD’s FY2027 one-bedroom Fair Market Rent for the Charlotte-Concord-Gastonia area is $1,640 a month including utilities, reflecting a decade of finance-sector growth. Raleigh-Durham prices in the same conversation; Greensboro, Winston-Salem, and the smaller metros are where North Carolina’s low tax and low rent still stack. At the $75,000 example salary, the Charlotte benchmark leaves a healthy monthly surplus — the state’s pitch is real, just metro-dependent.',
    localTaxWarning:
      'North Carolina is the rare state where this section is good news: there is no local income tax to warn about. The lines that can still move your take-home are your own benefit elections and the withholding quirk above — employers withhold 3.59% against a 3.49% liability. Property tax and sales tax vary by county and matter for homeowners and spending, but they do not touch the paycheck itself.',
    whoItSuits:
      'North Carolina suits movers who want a growing job market — Charlotte finance, Research Triangle tech and biotech — without a big-state tax bill, and anyone comparing against <a href="/states/us-va" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Virginia</a> or <a href="/states/us-ga" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Georgia</a> on take-home pay alone. It suits minimum-wage workers less: the state floor is still the federal $7.25. Check your own number in the <a href="/salary-after-tax" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">salary-after-tax calculator</a>.',
    cityIds: [],
    sourcesLastChecked: '11 December 2026',
  },
  'US-AZ': {
    regionId: 'US-AZ', slug: 'us-az', stateName: 'Arizona', countryId: 'US',
    countryName: 'United States', currency: 'USD',
    tax: {
      taxYear: 2027,
      brackets: [{ upTo: Infinity, rate: 0.025 }],
      standardDeduction: 16600, personalExemption: 0,
      employeeLevies: [],
      sourceName: 'Arizona Department of Revenue (withholding calculations; 2.5% rate for 2023 and beyond)',
      sourceUrl: 'https://azdor.gov/individuals/withholding-calculations',
      evidenceId: 'us-az-tax-2027',
    },
    minimumWage: { amount: 15.65, year: 2027, sourceName: 'Economic Policy Institute compilation of state agency announcements', sourceUrl: EPI_MIN_WAGE_URL },
    topMetro: {
      name: 'Phoenix', rent1Bed: 1493,
      rentLabel: 'HUD FY2027 Fair Market Rent, 1-bedroom, Phoenix-Mesa-Chandler area, gross rent incl. utilities',
      rentSourceName: 'U.S. Department of Housing and Urban Development (HUD), FY2027 Fair Market Rents',
      rentSourceUrl: HUD_FMR_URL, rentEvidenceId: 'us-hud-fmr-fy2027',
      observationPeriod: 'FY2027 (effective 1 Oct 2026)',
    },
    exampleSalary: 75000,
    intro:
      'Arizona has the lowest flat income tax in the country — 2.5% — and pairs it with a standard deduction aligned to the federal amount, so a large slice of a typical salary is never taxed by the state at all. The standard deduction here follows the federal figure by statute (A.R.S. §43-1041, inflation-adjusted in the same manner), which is why the example uses the 2027 federal $16,600. No Arizona city or county may add an income tax. The trade-offs live elsewhere: summer cooling bills, car dependence, and a minimum wage that, at $15.65 from 1 January 2027, is at least honest about the cost of living.',
    taxExplainer:
      'One flat 2.5% rate on Arizona taxable income (A.R.S. §43-1011), in place since 2023, after the federal-aligned standard deduction. Withholding is the unusual part: on Form A-4 you choose a flat percentage of each paycheck from a printed menu, and the default does not track your actual bill — pick deliberately or expect a refund or a balance due. There is no state disability or paid-leave deduction on the stub.',
    rentAndWhatsLeft:
      'Phoenix rents cooled after the pandemic spike: HUD’s FY2027 one-bedroom Fair Market Rent for the Phoenix-Mesa-Chandler area is $1,493 a month including utilities. Against Arizona’s light tax load, that leaves one of the stronger monthly surpluses of any large metro in this batch. Tucson rents for less; Scottsdale and central Phoenix ask more. Budget honestly for summer electricity — air conditioning from June to September is not optional, and it is the line that surprises newcomers.',
    localTaxWarning:
      'There is no local income tax to warn about — Arizona law preempts it. The local costs that do bite are sales taxes, which stack state, county, and city rates and vary by where you shop, and property taxes for homeowners. Neither touches the paycheck. The paycheck trap is the Form A-4 percentage election described above.',
    whoItSuits:
      'Arizona suits remote workers and movers who want maximum take-home per dollar of salary with big-metro amenities, and retirees who like the low rate and winter sun. It suits people who hate extreme heat or need walkable, transit-first living much less. Compare the surplus here with <a href="/states/us-co" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Colorado</a> and <a href="/states/us-nc" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">North Carolina</a>, then run your salary through the <a href="/salary-after-tax" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">calculator</a>.',
    cityIds: [],
    sourcesLastChecked: '11 December 2026',
  },
  'US-CO': {
    regionId: 'US-CO', slug: 'us-co', stateName: 'Colorado', countryId: 'US',
    countryName: 'United States', currency: 'USD',
    tax: {
      taxYear: 2027,
      brackets: [
        { upTo: 25000, rate: 0.037 },
        { upTo: 100000, rate: 0.042 },
        { upTo: 500000, rate: 0.044 },
        { upTo: 750000, rate: 0.074 },
        { upTo: 1000000, rate: 0.079 },
        { upTo: Infinity, rate: 0.084 },
      ],
      standardDeduction: 16600, personalExemption: 0,
      employeeLevies: [{ name: 'Colorado FAMLI premium (employee half, 0.43% up to the Social Security wage base)', rate: 0.0043, wageCap: 192300 }],
      sourceName: 'Colorado Legislative Council Blue Book (Amendment 87, approved 3 Nov 2026, certified 27 Nov 2026)',
      sourceUrl: 'https://leg.colorado.gov/ballots/graduated-income-tax-2/files/blue-book',
      evidenceId: 'us-co-tax-2027',
    },
    minimumWage: { amount: 15.71, year: 2027, sourceName: 'Economic Policy Institute compilation of state agency announcements', sourceUrl: EPI_MIN_WAGE_URL },
    topMetro: {
      name: 'Denver', rent1Bed: 1831,
      rentLabel: 'HUD FY2027 Fair Market Rent, 1-bedroom, Denver-Aurora-Centennial area, gross rent incl. utilities',
      rentSourceName: 'U.S. Department of Housing and Urban Development (HUD), FY2027 Fair Market Rents',
      rentSourceUrl: HUD_FMR_URL, rentEvidenceId: 'us-hud-fmr-fy2027',
      observationPeriod: 'FY2027 (effective 1 Oct 2026)',
    },
    exampleSalary: 75000,
    intro:
      'Colorado changed its tax system at the ballot box: voters approved Amendment 87 on 3 November 2026 (certified 27 November), replacing the flat 4.4% income tax with six graduated brackets from 1 January 2027. For most salaries the new system is a small cut — 3.7% on the first $25,000 of Colorado taxable income and 4.2% up to $100,000 — while incomes above about $500,000 pay materially more. A court challenge to the measure was filed in November 2026; the rates below are the certified ones employers withhold against, and we will update this page if a court changes them. Colorado tax starts from federal taxable income, so the example subtracts the 2027 federal standard deduction first.',
    taxExplainer:
      'The 2027 brackets run 3.7% to 8.4% on federal taxable income with Colorado modifications; at a $75,000 salary you sit in the 4.2% band. On top sits the FAMLI paid-leave premium: 0.86% of wages in 2027, split evenly, so 0.43% comes out of your pay up to the Social Security wage base — employers may cover your half, many do not. The state minimum wage rises to $15.71 on 1 January 2027.',
    rentAndWhatsLeft:
      'Denver is where the surplus gets tested: HUD’s FY2027 one-bedroom Fair Market Rent for the Denver-Aurora-Centennial area is $1,831 a month including utilities, the highest in this batch. Colorado’s tax cut helps at the margin; rent decides the month. Colorado Springs, Fort Collins, and the Western Slope rent for less, while Boulder and the mountain towns price like the lifestyle they sell. Our <a href="/blog/how-much-of-your-salary-should-go-to-rent" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">rent-share guide</a> shows how Denver’s share compares nationally.',
    localTaxWarning:
      'No Colorado city or county levies an income tax, but four cities — Denver, Aurora, Glendale, and Greenwood Village — charge a small flat monthly occupational privilege tax on people who work there (Denver’s employee share is a few dollars a month). It will not change your decision; it will confuse your first pay stub. The bigger local variable is sales tax, which stacks to notably different totals across the metro.',
    whoItSuits:
      'Colorado suits people buying the outdoor lifestyle with open eyes: the tax system now mildly favors typical salaries, the minimum wage is strong, and paid leave is funded. It suits strict surplus-maximizers less — <a href="/states/us-az" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Arizona</a> keeps more of the same salary and rents for less. Run your number in the <a href="/salary-after-tax" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">salary-after-tax calculator</a> before falling for the mountains.',
    cityIds: [],
    sourcesLastChecked: '11 December 2026',
  },
  'US-GA': {
    regionId: 'US-GA', slug: 'us-ga', stateName: 'Georgia', countryId: 'US',
    countryName: 'United States', currency: 'USD',
    tax: {
      taxYear: 2026,
      brackets: [{ upTo: Infinity, rate: 0.0499 }],
      standardDeduction: 15000, personalExemption: 0,
      employeeLevies: [],
      sourceName: 'Georgia HB 463 (Georgia Economic Growth and Tax Relief Act of 2026), signed 11 May 2026',
      sourceUrl: 'https://gov.georgia.gov/document/2026-signed-legislation/hb-463/download',
      evidenceId: 'us-ga-tax-2026',
    },
    minimumWage: { amount: 7.25, year: 2027, sourceName: 'federal minimum wage (Georgia’s state rate is lower, so the federal rate governs)', sourceUrl: EPI_MIN_WAGE_URL },
    topMetro: {
      name: 'Atlanta', rent1Bed: 1619,
      rentLabel: 'HUD FY2027 Fair Market Rent, 1-bedroom, Atlanta-Sandy Springs-Roswell area, gross rent incl. utilities',
      rentSourceName: 'U.S. Department of Housing and Urban Development (HUD), FY2027 Fair Market Rents',
      rentSourceUrl: HUD_FMR_URL, rentEvidenceId: 'us-hud-fmr-fy2027',
      observationPeriod: 'FY2027 (effective 1 Oct 2026)',
    },
    exampleSalary: 75000,
    intro:
      'Georgia cut its flat income tax to 4.99% for 2026 under HB 463 and raised the single standard deduction to $15,000 in the same law — a combination that matters more than the headline rate, because the deduction shields a fifth of a $75,000 salary before the rate applies. Further annual cuts of 0.125 points toward 3.99%, and deduction increases, are scheduled from 2027 but only happen if state revenue tests are met; the budget office makes that call each December. Until the 2027 step is confirmed, this page uses the certain 2026 parameters and labels them as such — we would rather show you a verified number than a scheduled one.',
    taxExplainer:
      'One flat 4.99% rate (2026) after a $15,000 single standard deduction, with a $5,000 deduction per dependent. HB 463 also excludes up to $1,750 of qualified overtime and $1,750 of cash tips for 2026–2028, claimed on the return rather than in withholding. There is no state disability or paid-leave deduction. Withholding runs through Form G-4 and the Department of Revenue percentage method.',
    rentAndWhatsLeft:
      'Atlanta’s rent has flattened after its run-up: HUD’s FY2027 one-bedroom Fair Market Rent for the Atlanta-Sandy Springs-Roswell area is $1,619 a month including utilities. That is real money, but Atlanta pairs it with one of the deepest job markets in the Southeast — logistics, film, fintech, and headquarters roles. Savannah, Athens, and Augusta rent for less; the northern suburbs trade rent for schools and commute time.',
    localTaxWarning:
      'Georgia localities do not tax wages, so the paycheck itself is clean. The local layer shows up in sales tax — state plus county and city additions, with Atlanta-area totals among the higher in the state — and in property taxes that vary sharply by county and school district. Budget for the car, too: outside a few intown neighborhoods, Atlanta life is driving, and insurance rates reflect it.',
    whoItSuits:
      'Georgia suits people who want a major-metro job market with a mid-pack tax bill that is scheduled to fall, and families who use the dependent deduction. It suits minimum-wage workers poorly — the floor is the federal $7.25 — and anyone whose budget assumes the contingent 2027 cut before it is confirmed. Compare with <a href="/states/us-nc" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">North Carolina</a>, then check your salary in the <a href="/salary-after-tax" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">calculator</a>.',
    cityIds: [],
    sourcesLastChecked: '11 December 2026',
  },
  'US-VA': {
    regionId: 'US-VA', slug: 'us-va', stateName: 'Virginia', countryId: 'US',
    countryName: 'United States', currency: 'USD',
    tax: {
      taxYear: 2027,
      brackets: [
        { upTo: 3000, rate: 0.02 },
        { upTo: 5000, rate: 0.03 },
        { upTo: 17000, rate: 0.05 },
        { upTo: Infinity, rate: 0.0575 },
      ],
      standardDeduction: 9200, personalExemption: 930,
      employeeLevies: [],
      sourceName: 'Code of Virginia §58.1-322.03 (2027 standard deduction) and §58.1-320 (rate schedule)',
      sourceUrl: 'https://law.lis.virginia.gov/vacode/title58.1/chapter3/section58.1-322.03/',
      evidenceId: 'us-va-tax-2027',
    },
    minimumWage: { amount: 13.75, year: 2027, sourceName: 'Economic Policy Institute compilation of state agency announcements', sourceUrl: EPI_MIN_WAGE_URL },
    topMetro: {
      name: 'Arlington–Alexandria (Washington metro)', rent1Bed: 2204,
      rentLabel: 'HUD FY2027 Fair Market Rent, 1-bedroom, Washington-Arlington-Alexandria area, gross rent incl. utilities',
      rentSourceName: 'U.S. Department of Housing and Urban Development (HUD), FY2027 Fair Market Rents',
      rentSourceUrl: HUD_FMR_URL, rentEvidenceId: 'us-hud-fmr-fy2027',
      observationPeriod: 'FY2027 (effective 1 Oct 2026)',
    },
    exampleSalary: 75000,
    intro:
      'Virginia’s tax brackets look gentle — 2%, 3%, 5%, then 5.75% — until you notice the top rate starts at just $17,000 of taxable income, a threshold unchanged since 1990. For almost every professional salary, Virginia is effectively a 5.75% flat tax with a small discount at the bottom. The 2027 change is the standard deduction, rising to $9,200 for single filers under the 2026 budget, plus a $930 personal exemption. Whether Virginia feels expensive depends entirely on which Virginia you live in: Northern Virginia rents like Washington, because it is Washington’s labor market; Richmond and the Shenandoah Valley are a different state financially. Start with the <a href="/cities/dc" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Washington DC city page</a> if you are weighing the river crossing.',
    taxExplainer:
      'Four brackets — 2% to $3,000, 3% to $5,000, 5% to $17,000, 5.75% above — applied after the $9,200 single standard deduction (2027) and $930 personal exemption. The same thresholds apply to every filing status; joint filers do not get wider brackets. Virginia has reciprocity agreements with DC, Maryland, Pennsylvania, Kentucky, and West Virginia, which decides where many Washington-area commuters pay state tax — usually where they live, not where they work.',
    rentAndWhatsLeft:
      'Northern Virginia is the rent story: HUD’s FY2027 one-bedroom Fair Market Rent for the Washington-Arlington-Alexandria area is $2,204 a month including utilities, the highest in this batch by a wide margin. At a $75,000 salary that benchmark eats well over a third of take-home pay. Richmond, Charlottesville, and Virginia Beach rent for far less on the same state tax code — in Virginia, choosing the metro is choosing the budget.',
    localTaxWarning:
      'Virginia localities do not levy an income tax, so the paycheck is clean. The local costs are property tax (notably in Northern Virginia counties), car taxes — Virginia’s personal property tax on vehicles is a genuine annual bill that surprises movers — and sales tax that stacks higher in Northern Virginia and Hampton Roads for transportation funding. None of it is in the worked example; all of it belongs in a relocation budget.',
    whoItSuits:
      'Virginia suits federal-adjacent careers, defense and tech workers in Northern Virginia who are paid for the rent, and anyone who wants strong schools and services with a mid-pack tax rate. At $75,000 in Arlington the surplus is thin; the same salary in Richmond, or a higher salary in NoVA, flips the picture. Compare with <a href="/states/us-pa" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Pennsylvania</a> and <a href="/states/us-nc" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">North Carolina</a>, and run your offer through the <a href="/salary-after-tax" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">calculator</a>.',
    cityIds: ['dc'],
    sourcesLastChecked: '11 December 2026',
  },
  'US-NJ': {
    regionId: 'US-NJ', slug: 'us-nj', stateName: 'New Jersey', countryId: 'US',
    countryName: 'United States', currency: 'USD',
    tax: {
      taxYear: 2027,
      brackets: [
        { upTo: 20000, rate: 0.014 }, { upTo: 35000, rate: 0.0175 },
        { upTo: 40000, rate: 0.035 }, { upTo: 75000, rate: 0.05525 },
        { upTo: 500000, rate: 0.0637 }, { upTo: 1000000, rate: 0.0897 },
        { upTo: Infinity, rate: 0.1075 },
      ],
      standardDeduction: 0, personalExemption: 1000,
      employeeLevies: [
        { name: 'New Jersey unemployment + workforce funds (employee, 0.425% on first $46,400)', rate: 0.00425, wageCap: 46400 },
        { name: 'New Jersey temporary disability insurance (employee, 0.24% on first $177,100)', rate: 0.0024, wageCap: 177100 },
        { name: 'New Jersey family leave insurance (employee, 0.24% on first $177,100)', rate: 0.0024, wageCap: 177100 },
      ],
      sourceName: 'New Jersey Division of Taxation (gross income tax rate schedules, 2020 and after); NJ Department of Labor & Workforce Development (2027 employee contribution rates)',
      sourceUrl: 'https://www.nj.gov/treasury/taxation/taxtables.shtml',
      evidenceId: 'us-nj-tax-2027',
    },
    minimumWage: { amount: 16.48, year: 2027, sourceName: 'Economic Policy Institute compilation of state agency announcements', sourceUrl: EPI_MIN_WAGE_URL },
    topMetro: {
      name: 'Newark', rent1Bed: 1850,
      rentLabel: 'HUD FY2027 Fair Market Rent, 1-bedroom, Newark, NJ area, gross rent incl. utilities',
      rentSourceName: 'U.S. Department of Housing and Urban Development (HUD), FY2027 Fair Market Rents',
      rentSourceUrl: HUD_FMR_URL, rentEvidenceId: 'us-hud-fmr-fy2027',
      observationPeriod: 'FY2027 (effective 1 Oct 2026)',
    },
    exampleSalary: 75000,
    intro:
      'New Jersey has a reputation as a high-tax state, and the honest answer is that it depends which tax you mean. The income tax itself is graduated and, at a typical professional salary, lands in the middle of the national pack — the scary 10.75% rate only starts above $1 million. What actually makes New Jersey expensive is the combination around it: no standard deduction, four separate payroll contributions, property taxes that are among the highest in the country, and rents priced by the New York labor market. The traced example below separates those layers; compare it with <a href="/states/us-pa" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Pennsylvania</a> across the river and read <a href="/blog/gross-vs-net-salary-explained" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">why gross and net differ</a> if the gap still looks odd.',
    taxExplainer:
      'New Jersey calls it a gross income tax, and it does not start from your federal return: there is no standard deduction, just a $1,000 personal exemption, then seven brackets for single filers from 1.4% up to 10.75% above $1 million. At $75,000 your top slice sits in the 5.525% band. On top of the income tax, your stub carries four employee contributions most states don’t charge workers at all — unemployment and workforce funds (0.425% on the first $46,400 of wages in 2027), temporary disability insurance (0.24%) and family leave insurance (0.24%), the last two on the first $177,100. They fund real benefits — paid family leave and disability pay — but they are why a New Jersey paycheck has more lines than a Pennsylvania one. The state minimum wage rises to $16.48 on 1 January 2027 for most employers.',
    rentAndWhatsLeft:
      'Rent is where New Jersey stops being mid-pack. HUD’s FY2027 one-bedroom Fair Market Rent for the Newark area is $1,850 a month including utilities — and Newark is the cheaper side of the Hudson waterfront: the Jersey City HUD area benchmarks at $2,514. Bergen County and the commuter suburbs price between the two, while South Jersey, around Camden and the Shore’s inland towns, rents for materially less on the same state tax code. In New Jersey you are mostly choosing how much New York access to buy, and rent is the price tag.',
    localTaxWarning:
      'The good news first: no New Jersey city or county taxes your wages — the 1% payroll taxes in Newark and Jersey City are paid by employers, not withheld from your check, and there is no reciprocity with New York, so living in New Jersey and working in Manhattan means New York tax first and a credit fight second. The local line that does bite is property tax, among the highest in the nation, which reaches renters through rent. One offset is not in the worked example: New Jersey lets you deduct property tax on your main home up to $15,000 a year — renters count 18% of rent — or take a $50 credit instead. Claiming it will put your filed bill below the example; ignoring it is leaving money behind.',
    whoItSuits:
      'New Jersey suits people whose job is in the New York metro but who want the space, schools, or train commute on this side of the Hudson, and workers who value the paid family leave and disability coverage their stub funds. It suits strict surplus-maximizers less: the same salary keeps more in <a href="/states/us-pa" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Pennsylvania</a> or <a href="/states/us-oh" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Ohio</a>, and waterfront rent can erase a pay rise on its own. Run your offer through the <a href="/salary-after-tax" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">salary-after-tax calculator</a> and price the exact town, not the state.',
    cityIds: [],
    sourcesLastChecked: '12 December 2026',
  },
  'US-OH': {
    regionId: 'US-OH', slug: 'us-oh', stateName: 'Ohio', countryId: 'US',
    countryName: 'United States', currency: 'USD',
    tax: {
      taxYear: 2026,
      brackets: [{ upTo: 26050, rate: 0 }, { upTo: Infinity, rate: 0.0275 }],
      standardDeduction: 0, personalExemption: 2150,
      baseTaxAboveThreshold: { threshold: 26050, baseAmount: 332 },
      employeeLevies: [],
      sourceName: 'Ohio Revised Code §5747.02 (HB 96, 136th General Assembly)',
      sourceUrl: 'https://codes.ohio.gov/assets/laws/revised-code/authenticated/57/5747/5747.02/9-30-2025/5747.02-9-30-2025.pdf',
      evidenceId: 'us-oh-tax-2026',
    },
    minimumWage: { amount: 11.40, year: 2027, sourceName: 'Economic Policy Institute compilation of state agency announcements', sourceUrl: EPI_MIN_WAGE_URL },
    topMetro: {
      name: 'Columbus', rent1Bed: 1346,
      rentLabel: 'HUD FY2027 Fair Market Rent, 1-bedroom, Columbus, OH area, gross rent incl. utilities',
      rentSourceName: 'U.S. Department of Housing and Urban Development (HUD), FY2027 Fair Market Rents',
      rentSourceUrl: HUD_FMR_URL, rentEvidenceId: 'us-hud-fmr-fy2027',
      observationPeriod: 'FY2027 (effective 1 Oct 2026)',
    },
    exampleSalary: 75000,
    intro:
      'Ohio rebuilt its income tax into one of the simplest in the country: from 2026, nothing is owed on the first $26,050 of taxable income, and everything above it is taxed at a single 2.75% rate (plus a fixed $332 base amount once you cross the line). On state tax alone, Ohio is now one of the cheapest states in this batch. The catch is that Ohio taxes you in layers the state headline hides — most cities levy their own income tax, and more than 200 school districts levy another. Read the state line and the local warning together, and compare with <a href="/states/us-mi" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Michigan</a> and <a href="/states/us-pa" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Pennsylvania</a> before deciding Ohio is cheap.',
    taxExplainer:
      'There are no brackets to climb and no standard deduction. You subtract a personal exemption — $2,150 at the example salary, because Ohio shrinks the exemption as income rises ($2,400 at lower incomes, $1,900 higher up, nothing from $500,000) — and if what is left is $26,050 or less, the state tax is zero. Above that it is $332 plus 2.75% of the excess, the same rate at $50,000 and at $5 million. That $332 is a genuine cliff: one dollar over the threshold costs $332.03. Employers withhold on a different formula, so a small refund or balance at filing time is normal. The minimum wage rises to $11.40 on 1 January 2027.',
    rentAndWhatsLeft:
      'Columbus is Ohio’s growth engine and its rent ceiling: HUD’s FY2027 one-bedroom Fair Market Rent for the Columbus area is $1,346 a month including utilities — moderate nationally, and Cleveland benchmarks lower still at $1,050. Against Ohio’s light state tax, that leaves one of the stronger monthly surpluses of any large metro in this batch, provided the city tax below is in your budget. Our <a href="/blog/how-much-of-your-salary-should-go-to-rent" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">rent-share guide</a> puts Columbus’s share in national context.',
    localTaxWarning:
      'This is the line that decides Ohio paychecks. Hundreds of Ohio cities and villages levy a municipal income tax, generally where you work, with residents often taxed too and credited for tax paid to the work city. Columbus and Cleveland charge 2.5% — at $75,000 that is $1,875 a year, more than the entire state income tax — and Cincinnati charges 1.8%. On top of that, roughly 210 school districts levy their own income tax on residents, from 0.25% to 2%, filed separately; the big-city districts levy none, many suburbs do. None of this is in the worked example because it depends on your exact home and work addresses — in Ohio, checking both before you sign a lease is not optional.',
    whoItSuits:
      'Ohio suits people who want a big-metro job market — Columbus finance, insurance, logistics and Ohio State’s orbit; Cleveland healthcare; Cincinnati headquarters — with rent and state tax that leave real surplus. It suits people who budget off the headline rate less well: city plus school-district tax can double the state line, and a suburb chosen for schools may carry the highest combined rate. Price the exact address, then run your salary through the <a href="/salary-after-tax" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">salary-after-tax calculator</a>.',
    cityIds: [],
    sourcesLastChecked: '12 December 2026',
  },
  'US-MI': {
    regionId: 'US-MI', slug: 'us-mi', stateName: 'Michigan', countryId: 'US',
    countryName: 'United States', currency: 'USD',
    tax: {
      taxYear: 2026,
      brackets: [{ upTo: Infinity, rate: 0.0425 }],
      standardDeduction: 0, personalExemption: 5900,
      employeeLevies: [],
      sourceName: 'Michigan Department of Treasury (2026 rate notice, 15 Apr 2026; 2026 withholding guide, Form 446)',
      sourceUrl: 'https://www.michigan.gov/treasury/reference/taxpayer-notices/2026/04/15/425-income-tax-rate-for-individuals-and-fiduciaries-in-2026-tax-year',
      evidenceId: 'us-mi-tax-2026',
    },
    minimumWage: { amount: 15.00, year: 2027, sourceName: 'Economic Policy Institute compilation of state agency announcements', sourceUrl: EPI_MIN_WAGE_URL },
    topMetro: {
      name: 'Detroit', rent1Bed: 1167,
      rentLabel: 'HUD FY2027 Fair Market Rent, 1-bedroom, Detroit-Warren-Livonia area, gross rent incl. utilities',
      rentSourceName: 'U.S. Department of Housing and Urban Development (HUD), FY2027 Fair Market Rents',
      rentSourceUrl: HUD_FMR_URL, rentEvidenceId: 'us-hud-fmr-fy2027',
      observationPeriod: 'FY2027 (effective 1 Oct 2026)',
    },
    exampleSalary: 75000,
    intro:
      'Michigan taxes income the plain way: one flat 4.25% rate, no brackets, and a $5,900 personal exemption as the only shelter — there is no standard deduction, so most of a salary is taxable from early on. The rate has sat at 4.25% for over a decade, interrupted once, and state law can only move it down when revenues outrun inflation; the 2026 determination kept it where it was. What makes Michigan interesting on a paycheck is the combination of that mid-pack tax with some of the cheapest big-metro rent in the country and a minimum wage jumping to $15.00 on 1 January 2027. Compare the traced example with <a href="/states/us-oh" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Ohio</a> and <a href="/states/us-pa" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Pennsylvania</a>.',
    taxExplainer:
      'Every dollar of Michigan taxable income — federal adjusted gross income with state adjustments, minus $5,900 per person on the return — is taxed at 4.25%, the same rate at every income and filing status. Because the exemption is per person, dependents genuinely lower the bill, and because there is no standard deduction, the effective rate sits close to the headline. There is no state disability or paid-leave deduction on the stub. The minimum wage rise to $15.00 in 2027 is the largest January increase in the country, which matters at the bottom of the pay scale more than the tax rate does.',
    rentAndWhatsLeft:
      'Detroit is the rent story: HUD’s FY2027 one-bedroom Fair Market Rent for the Detroit-Warren-Livonia area is $1,167 a month including utilities, the lowest top-metro benchmark in this batch. Grand Rapids and Ann Arbor ask more; much of the state asks less. Against a mid-pack tax rate, that rent is why Michigan’s left-after-rent figure holds up against lower-tax states with pricier housing — the surplus is made on the rent line, not the tax line.',
    localTaxWarning:
      'Only 24 Michigan cities levy a local income tax, but Detroit — the benchmark city on this page — charges the highest: 2.4% for residents and 1.2% for nonresidents who work there, with a $600 exemption. At $75,000 a Detroit resident owes roughly $1,790 a year in city tax on top of the state tax, which is not in the worked example. Grand Rapids and Saginaw charge 1.5%/0.75%, Highland Park 2%/1%, and the other taxing cities mostly 1%/0.5%; most Michigan suburbs charge nothing. Living in a suburb and working in Detroit halves the city rate — in Michigan, which side of the city line you sleep on is a pay decision.',
    whoItSuits:
      'Michigan suits people who want Great Lakes living, auto-industry and healthcare job markets, and big-metro amenities at rent levels coastal states left behind — especially minimum-wage and hourly workers after the $15.00 floor lands. It suits Detroit residents less well than suburbanites on pure take-home, and anyone expecting a federal-style standard deduction will underestimate the state bill. Run your salary through the <a href="/salary-after-tax" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">salary-after-tax calculator</a>, then subtract your city rate if you have one.',
    cityIds: [],
    sourcesLastChecked: '12 December 2026',
  },
  'US-OR': {
    regionId: 'US-OR', slug: 'us-or', stateName: 'Oregon', countryId: 'US',
    countryName: 'United States', currency: 'USD',
    tax: {
      taxYear: 2026,
      brackets: [
        { upTo: 4550, rate: 0.0475 }, { upTo: 11400, rate: 0.0675 },
        { upTo: 125000, rate: 0.0875 }, { upTo: Infinity, rate: 0.099 },
      ],
      standardDeduction: 2910, personalExemption: 0,
      federalTaxSubtractionCap: 8750, exemptionCredit: 263,
      employeeLevies: [
        { name: 'Paid Leave Oregon (employee share, 0.6% on first $184,500 in 2026)', rate: 0.006, wageCap: 184500 },
        { name: 'Oregon statewide transit tax (employee, 0.1% of wages, no cap)', rate: 0.001 },
      ],
      sourceName: 'Oregon Department of Revenue (Withholding Tax Formulas 2026, 150-206-436); Oregon Employment Department (Paid Leave Oregon)',
      sourceUrl: 'https://www.oregon.gov/dor/forms/FormsPubs/withholding-tax-formulas_206-436_2026.pdf',
      evidenceId: 'us-or-tax-2026',
    },
    minimumWage: { amount: 15.55, year: 2027, sourceName: 'Oregon Bureau of Labor and Industries (BOLI) minimum wage rates', sourceUrl: 'https://cms.oregon.gov/boli/employers/Documents/BOLI_Printable_MinWage.pdf' },
    topMetro: {
      name: 'Portland', rent1Bed: 1633,
      rentLabel: 'HUD FY2027 Fair Market Rent, 1-bedroom, Portland-Vancouver-Hillsboro area, gross rent incl. utilities',
      rentSourceName: 'U.S. Department of Housing and Urban Development (HUD), FY2027 Fair Market Rents',
      rentSourceUrl: HUD_FMR_URL, rentEvidenceId: 'us-hud-fmr-fy2027',
      observationPeriod: 'FY2027 (effective 1 Oct 2026)',
    },
    exampleSalary: 75000,
    intro:
      'Oregon runs the mirror image of most states: no sales tax at all, and one of the highest income taxes in the country to pay for it — graduated rates from 4.75% to 9.9%, with the 8.75% band starting at just $11,400 of taxable income, so most professional salaries live near the top of the ladder. Two features soften it that headline comparisons miss: Oregon lets you subtract your federal income tax (up to $8,750 in 2026) before the state rate applies, and there is a $263 personal exemption credit. The traced example includes both. Compare with <a href="/states/us-co" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Colorado</a> and read <a href="/blog/gross-vs-net-salary-explained" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">why gross and net differ</a> before judging Oregon by the 9.9% headline.',
    taxExplainer:
      'Single filers pay 4.75% on the first $4,550 of Oregon taxable income, 6.75% to $11,400, 8.75% to $125,000 and 9.9% above, after a standard deduction of just $2,910 — a fraction of the federal one. The federal-tax subtraction is the unusual part: your federal bill comes off Oregon taxable income first, capped at $8,750 and phasing out above $125,000, and a $263 exemption credit comes off the tax itself. Two more lines ride on every stub: Paid Leave Oregon, where employees pay 0.6% of wages up to a cap, and the 0.1% statewide transit tax on all wages. Oregon’s minimum wage is $15.55 standard — $16.80 in the Portland metro — with no tip credit, adjusted every July.',
    rentAndWhatsLeft:
      'Portland’s rent has cooled from its peak: HUD’s FY2027 one-bedroom Fair Market Rent for the Portland-Vancouver-Hillsboro area is $1,633 a month including utilities, mid-pack for a West Coast metro and well below Seattle or the Bay Area. That moderation is Oregon’s counterweight — the state takes more of the paycheck than most, but the benchmark rent takes less than coastal peers. Eugene, Salem and Bend each price differently again; Bend in particular rents like the lifestyle market it has become.',
    localTaxWarning:
      'Outside the Portland area there is no local income tax, but Portland stacks two: Multnomah County’s Preschool for All tax (1.5% on taxable income above $125,000 single, 3% above $250,000) and Metro’s Supportive Housing Services tax (1% above an inflation-indexed threshold, $128,000 single in 2026). At the $75,000 example salary neither applies — they only bite higher earners, pushing Portland’s combined top marginal rate to 13.9%. What does apply at every income is the absence of sales tax, which never shows on a pay stub but shows in every month’s spending. Neither local tax is in the worked example.',
    whoItSuits:
      'Oregon suits people who value the no-sales-tax, high-services trade and Portland’s quality of life, and hourly workers protected by a high minimum wage with no tip credit. It suits high earners who can choose their state much less — above $125,000 the state rate, the lost federal subtraction and the Portland local taxes compound quickly, and <a href="/states/us-az" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">Arizona</a> or <a href="/states/us-nc" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">North Carolina</a> keep far more of the same salary. Run your number in the <a href="/salary-after-tax" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">salary-after-tax calculator</a> at your real income, not the example’s.',
    cityIds: [],
    sourcesLastChecked: '12 December 2026',
  },
};

export interface WorkedExample {
  gross: number;
  federalTax: number;
  socialSecurity: number;
  medicare: number;
  stateTax: number;
  levies: { name: string; amount: number }[];
  totalDeductions: number;
  netAnnual: number;
  netMonthly: number;
  netBiweekly: number;
  effectiveRatePct: number;
  rentMonthly: number;
  leftAfterRentMonthly: number;
  rentShareOfNetPct: number;
}

function bracketTax(taxable: number, brackets: TaxBracket[]): number {
  let tax = 0;
  let prev = 0;
  for (const b of brackets) {
    if (taxable <= prev) break;
    tax += (Math.min(taxable, b.upTo) - prev) * b.rate;
    prev = b.upTo;
  }
  return tax;
}

export function computeStateWorkedExample(p: StateEditorialProfile): WorkedExample {
  const gross = p.exampleSalary;
  const fed = US_FEDERAL_EXAMPLE;
  const federalTax = bracketTax(Math.max(0, gross - fed.standardDeduction), fed.brackets);
  const socialSecurity = Math.min(gross, fed.socialSecurityWageBase) * fed.socialSecurityRate;
  const medicare = gross * fed.medicareRate;
  const stateTaxable = Math.max(
    0,
    gross -
      p.tax.standardDeduction -
      p.tax.personalExemption -
      Math.min(federalTax, p.tax.federalTaxSubtractionCap ?? 0)
  );
  const stateTax = Math.max(
    0,
    bracketTax(stateTaxable, p.tax.brackets) +
      (p.tax.baseTaxAboveThreshold && stateTaxable > p.tax.baseTaxAboveThreshold.threshold
        ? p.tax.baseTaxAboveThreshold.baseAmount
        : 0) -
      (p.tax.exemptionCredit ?? 0)
  );
  const levies = p.tax.employeeLevies.map((l) => ({
    name: l.name,
    amount: Math.min(gross, l.wageCap ?? gross) * l.rate,
  }));
  const totalDeductions =
    federalTax + socialSecurity + medicare + stateTax + levies.reduce((s, l) => s + l.amount, 0);
  const netAnnual = gross - totalDeductions;
  const netMonthly = netAnnual / 12;
  return {
    gross,
    federalTax,
    socialSecurity,
    medicare,
    stateTax,
    levies,
    totalDeductions,
    netAnnual,
    netMonthly,
    netBiweekly: netAnnual / 26,
    effectiveRatePct: (totalDeductions / gross) * 100,
    rentMonthly: p.topMetro.rent1Bed,
    leftAfterRentMonthly: netMonthly - p.topMetro.rent1Bed,
    rentShareOfNetPct: (p.topMetro.rent1Bed / netMonthly) * 100,
  };
}

/** Phase-0 quality gate: every condition must hold for indexability. */
export function statePageQualityGate(p: StateEditorialProfile | undefined): { pass: boolean; failures: string[] } {
  const failures: string[] = [];
  if (!p) return { pass: false, failures: ['no bespoke editorial'] };
  if (!p.intro || !p.taxExplainer || !p.rentAndWhatsLeft || !p.whoItSuits) failures.push('editorial incomplete');
  if (!p.tax.brackets.length || !p.tax.sourceUrl || !p.tax.evidenceId) failures.push('tax params unverified');
  if (!p.topMetro.rent1Bed || !p.topMetro.rentSourceUrl || !p.topMetro.rentEvidenceId || !p.topMetro.observationPeriod)
    failures.push('rent unsourced');
  if (!p.sourcesLastChecked) failures.push('no sources-last-checked date');
  if (!US_FEDERAL_EXAMPLE.brackets.length || !US_FEDERAL_EXAMPLE.standardDeduction)
    failures.push('federal example params missing');
  return { pass: failures.length === 0, failures };
}

const usd = (n: number) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
const usd2 = (n: number) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function renderStateEditorialHtml(p: StateEditorialProfile): string {
  const ex = computeStateWorkedExample(p);
  const fed = US_FEDERAL_EXAMPLE;
  const rows: [string, string][] = [
    ['Gross salary', usd(ex.gross)],
    [`Federal income tax (${fed.taxYear}, single, standard deduction ${usd(fed.standardDeduction)})`, '−' + usd(ex.federalTax)],
    [`Social Security (6.2% up to the ${fed.taxYear} wage base of ${usd(fed.socialSecurityWageBase)})`, '−' + usd(ex.socialSecurity)],
    ['Medicare (1.45%, no cap)', '−' + usd(ex.medicare)],
    [`${p.stateName} state income tax (${p.tax.taxYear})`, '−' + usd(ex.stateTax)],
    ...ex.levies.map((l): [string, string] => [l.name, '−' + usd(l.amount)]),
    ['Take-home pay per year', usd(ex.netAnnual)],
    ['Take-home pay per month', usd(ex.netMonthly)],
    ['Take-home per biweekly paycheck (26 pays)', usd2(ex.netBiweekly)],
    [`1-bedroom rent benchmark — ${p.topMetro.name} (${p.topMetro.rentLabel})`, '−' + usd(ex.rentMonthly) + ' / month'],
    ['Left after rent, per month', usd(ex.leftAfterRentMonthly)],
  ];
  return `
    <div class="mt-8 space-y-8">
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Salary after tax in ${p.stateName}: the honest picture</h2>
        <p class="text-sm text-slate-700 leading-relaxed">${p.intro}</p>
      </section>
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">How ${p.stateName} taxes your paycheck (${p.tax.taxYear})</h2>
        <p class="text-sm text-slate-700 leading-relaxed">${p.taxExplainer}</p>
        <p class="text-sm text-slate-700 leading-relaxed">The state minimum wage is $${p.minimumWage.amount.toFixed(2)} an hour in ${p.minimumWage.year} (<a href="${p.minimumWage.sourceUrl}" target="_blank" rel="noopener noreferrer" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">${p.minimumWage.sourceName}</a>).</p>
      </section>
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Worked example: ${usd(ex.gross)} in ${p.stateName}, traced line by line</h2>
        <p class="text-sm text-slate-700 leading-relaxed">Single filer, standard deduction, no pre-tax benefits. Every line below is computed from the official ${fed.taxYear} federal parameters and the ${p.tax.taxYear} ${p.stateName} parameters cited at the foot of this page — change the salary in our <a href="/salary-after-tax" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">salary-after-tax calculator</a> to run your own number.</p>
        <div class="overflow-x-auto">
          <table class="w-full text-sm border border-slate-200 overflow-hidden">
            <tbody>
              ${rows.map(([k, v], i) => `<tr class="${i % 2 ? 'bg-slate-50' : 'bg-white'}"><td class="px-4 py-2 text-slate-700">${k}</td><td class="px-4 py-2 text-right font-semibold text-slate-900">${v}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        <p class="text-sm text-slate-700 leading-relaxed">Total deductions take ${ex.effectiveRatePct.toFixed(1)}% of gross pay. Rent at the ${p.topMetro.name} benchmark absorbs ${ex.rentShareOfNetPct.toFixed(0)}% of monthly take-home pay, leaving ${usd(ex.leftAfterRentMonthly)} a month before groceries, transport, and everything else. That last number — what is actually left — is the one to compare against other states, not the gross salary.</p>
      </section>
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Rent and what is left in ${p.topMetro.name}</h2>
        <p class="text-sm text-slate-700 leading-relaxed">${p.rentAndWhatsLeft}</p>
      </section>
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Local taxes: the line this example does not include</h2>
        <p class="text-sm text-slate-700 leading-relaxed">${p.localTaxWarning}</p>
      </section>
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Who ${p.stateName} suits — and who it does not</h2>
        <p class="text-sm text-slate-700 leading-relaxed">${p.whoItSuits}</p>
      </section>
      <section class="p-5 bg-slate-50 border border-slate-200 space-y-2 text-xs">
        <div><span class="font-semibold text-slate-700">Sources:</span>
          <span class="text-slate-600"><a href="${fed.sourceUrl}" target="_blank" rel="noopener noreferrer" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">${fed.sourceName} (${fed.taxYear} federal parameters)</a>,
          <a href="${p.tax.sourceUrl}" target="_blank" rel="noopener noreferrer" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">${p.tax.sourceName} (${p.tax.taxYear})</a>,
          <a href="${p.topMetro.rentSourceUrl}" target="_blank" rel="noopener noreferrer" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">${p.topMetro.rentSourceName} (${p.topMetro.observationPeriod})</a></span>
        </div>
        <div class="text-slate-500">Sources last checked ${p.sourcesLastChecked}. Worked example assumes a single filer claiming the standard deduction with no pre-tax benefit contributions; your paycheck will differ with W-4 elections, benefits, and local taxes.</div>
      </section>
    </div>`;
}
