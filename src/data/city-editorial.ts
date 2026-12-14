/**
 * Bespoke Editorial & Empirical Data Profiles for Major Verified Metropolitan Hubs
 * 
 * Provides authentic, localized, data-aware publisher analysis to replace
 * repetitive generic boilerplate on public city intelligence pages.
 */

import { renderCityAfterTaxHtml } from './city-after-tax';

export interface CityEditorialProfile {
  cityId: string;
  cityName: string;
  countryName: string;
  currency: string;
  typicalSalaryContext: string;
  takeHomePayAnalysis: string;
  housingMarketContext: string;
  everydayLivingCosts: string;
  taxConsiderations: string;
  singleVsFamilyContext: string;
  transportAndMobility: string;
  peerCityComparison: string;
  dataProvenance: 'OBSERVED' | 'DERIVED';
  primarySources: { name: string; url: string }[];
  lastUpdated: string;
}

export const VERIFIED_CITY_EDITORIAL: Record<string, CityEditorialProfile> = {
  nyc: {
    cityId: 'nyc',
    cityName: 'New York City',
    countryName: 'United States',
    currency: 'USD',
    typicalSalaryContext:
      'New York City is a city of extremes when it comes to paychecks. According to BLS and state labor figures, the median full-time wage across the five boroughs sits right around $68,500. If you’re starting out in media, non-profits, or hospitality, expect $55,000 to $75,000. On the other end, mid-to-senior roles in software engineering, investment banking, and corporate law routinely pull $140,000 to $220,000 base pay—with bonuses pushing that much higher.',
    takeHomePayAnalysis:
      'Living in NYC means paying taxes to three separate governments: Uncle Sam, New York State (4.0% to 10.9%), and the New York City resident income tax (3.08% to 3.88%), plus standard FICA deductions. If you earn $100,000 as a single filer claiming standard deductions under 2026 tax schedules, you don’t take home $8,333 a month—you take home about $5,894 ($70,734 a year). Exactly 29.3% of your gross earnings goes to statutory withholdings before you pay a single bill.',
    housingMarketContext:
      'Rent is where New York hits you hardest. HUD benchmarks a standard 1-bedroom fair market rent at $2,729 across the New York metro area (FY 2027, 40th percentile gross rent including utilities, effective 1 Oct 2026). But if you want to live in prime Manhattan (like the West Village or Flatiron) or trendy Brooklyn (Williamsburg, DUMBO), expect to pay $3,400 to $4,200. Landlords enforce a strict 40x rent rule: to qualify for a $2,729 apartment without a guarantor, you must show at least $109,160 in gross annual income.',
    everydayLivingCosts:
      'Day-to-day spending in NYC carries roughly a 28% premium over the US national average. Bodegas, supermarkets, and restaurants all pass along the high commercial rents they pay. Electric bills via ConEdison are steep too—averaging 26 to 30 cents per kilowatt-hour, which easily pushes monthly utilities and broadband to $180–$260 for a modest 1-bedroom.',
    taxConsiderations:
      'Here’s a crucial quirk: New York City charges its local resident tax based on where you live, not where you work. If you commute in from Hoboken or Jersey City, you don’t pay NYC city tax. If you sleep in Astoria, Bushwick, or Manhattan, you pay it. Also, year-end bonuses face upfront supplemental withholding rates that can exceed 40% before you square up on your tax return.',
    singleVsFamilyContext:
      'A single person making $90,000 can live comfortably in Queens, Upper Manhattan, or outer Brooklyn, with some cash left over each month. For a family, the math changes drastically. Infant daycare runs $2,200 to $2,800 a month per child, and decent two- or three-bedroom apartments in solid school districts generally require household earnings north of $220,000.',
    transportAndMobility:
      'The subway is New York’s greatest financial equalizer. You don’t need a car, which saves you $500 to $900 a month on auto loans, insurance, and parking headaches. The MTA OMNY fare cap ($35 rolling 7-day cap, equivalent to ~$151.67 per month) provides unlimited 24/7 access to the entire transit grid across Manhattan, Brooklyn, Queens, and the Bronx.',
    peerCityComparison:
      'Compared to London, tech and finance salaries in New York are roughly 35% to 50% higher in dollar terms. But higher rents and out-of-pocket healthcare eat up a lot of that premium. Compared to Austin or Miami, living in New York costs you an extra 12% to 14% of your paycheck in direct state and local income taxes.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'US Bureau of Labor Statistics (OEWS)', url: 'https://www.bls.gov/oes/' },
      { name: 'US Department of Housing and Urban Development (HUD FMR)', url: 'https://www.huduser.gov/portal/datasets/fmr.html' },
      { name: 'New York State Department of Taxation and Finance', url: 'https://www.tax.ny.gov/pit/file/tax-tables/2025.htm' },
    ],
    lastUpdated: 'October 2026',
  },
  london: {
    cityId: 'london',
    cityName: 'London',
    countryName: 'United Kingdom',
    currency: 'GBP',
    typicalSalaryContext:
      'London salaries often surprise American expats because the headline numbers look lower. According to the ONS, the median full-time salary across Greater London is roughly £44,400. Junior analysts and civil servants typically start at £30,000 to £38,000. Experienced software engineers, management consultants, and finance professionals generally land between £70,000 and £115,000 base pay.',
    takeHomePayAnalysis:
      'The UK tax system is straightforward under HMRC PAYE, but it bites hard as you earn more. You get a tax-free Personal Allowance of £12,570, then pay 20% Basic Rate up to £50,270, and 40% Higher Rate after that, plus 8% employee National Insurance (dropping to 2% above the higher limit). On a £75,000 salary under 2026 PAYE and Class 1 NI schedules, your net pay is £54,057 a year—roughly £4,505 a month in your account (an effective tax rate of 27.9%).',
    housingMarketContext:
      'Rent takes the biggest bite out of any Londoner’s paycheck. The ONS median for a 1-bedroom flat is £1,774 a month (October 2026); Zones 2–3 cluster around that figure, and central Zone 1 runs upwards of £2,200. Don’t forget Council Tax: depending on your borough and valuation band, that’s another £120 to £190 a month you have to budget for on top of rent.',
    everydayLivingCosts:
      'Supermarket food in the UK is surprisingly affordable thanks to fierce grocery competition among Tesco, Sainsbury’s, Aldi, and Lidl—a single person can eat well on £220 to £320 a month. But energy bills (under the Ofgem price cap) and nights out at the pub add up fast.',
    taxConsiderations:
      'Beware the infamous £100k tax trap. Once your income passes £100,000, HMRC reduces your tax-free allowance by £1 for every £2 you earn. Between £100,000 and £125,140, that creates an effective 60% marginal tax rate. Many London professionals pay into workplace pensions specifically to keep their taxable income under that £100k cliff.',
    singleVsFamilyContext:
      'A single professional on £60,000 can comfortably afford a 1-bedroom flat in Zone 3 (like Tooting or Walthamstow) or flatshare in Zone 2. For families, nursery fees for kids under three run £1,500 to £1,900 a month per child, making dual incomes almost mandatory for London family life.',
    transportAndMobility:
      'TfL is the backbone of London. Most people commute via the Tube, buses, Overground, or the Elizabeth line. A Zone 1–2 monthly Travelcard or contactless cap runs about £165, while commuting in from Zone 4 pushes that to around £240. You don’t want a car in inner London—between the £15 daily Congestion Charge, £12.50 ULEZ fee, and pricey parking permits, driving is an expensive headache.',
    peerCityComparison:
      'London gives you universal healthcare through the NHS without health insurance premiums, which is a massive relief compared to the US. But cash compensation lags behind New York or Zurich, meaning you save fewer raw dollars every month.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'UK Office for National Statistics (ASHE / ONS)', url: 'https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earningsandworkinghours/bulletins/annualsurveyofhoursandearnings/2025' },
      { name: 'HM Revenue & Customs (HMRC Statutory Schedules)', url: 'https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027' },
      { name: 'Transport for London (TfL Fares Index)', url: 'https://tfl.gov.uk/how-to-pay/fares' },
    ],
    lastUpdated: 'October 2026',
  },
  dubai: {
    cityId: 'dubai',
    cityName: 'Dubai',
    countryName: 'United Arab Emirates',
    currency: 'AED',
    typicalSalaryContext:
      'Dubai’s job market is heavily divided between service workers and corporate expats. Mid-level multinational professionals, project managers, and tech leads typically earn 20,000 to 35,000 AED a month (240,000 to 420,000 AED a year). Senior directors, bankers, and specialized consultants often exceed 50,000 AED a month.',
    takeHomePayAnalysis:
      'The headline attraction is real: 0% income tax, 0% capital gains tax, and zero payroll deductions on your wages. If your contract says 30,000 AED a month, 30,000 AED hits your bank account. That said, you do pay local indirect fees—like the 5% Dubai Municipality Housing Fee tacked directly onto your monthly DEWA power bill, and a 5% VAT on purchases.',
    housingMarketContext:
      'Rents in popular expat spots like Dubai Marina, Downtown, and JLT range from 75,000 to 110,000 AED a year for a modern 1-bedroom apartment. Landlords still frequently ask for payment in 1 to 4 post-dated cheques, so you need substantial upfront cash when you first sign a lease.',
    everydayLivingCosts:
      'Dining at licensed restaurants, buying imported groceries, and keeping the AC running all summer add up quickly. Monthly DEWA bills (including power, water, housing fee, and district cooling like Empower) run 900 to 1,600 AED for a 1-bedroom during the scorching summer months.',
    taxConsiderations:
      'The UAE won’t tax your income, but your home country might. US citizens still owe IRS taxes on worldwide income above the Foreign Earned Income Exclusion, and UK expats must strictly pass HMRC’s Statutory Residence Test to avoid UK tax residency.',
    singleVsFamilyContext:
      'A single professional earning 22,000 AED a month can live in a modern high-rise and easily bank 7,000+ AED in monthly savings. For families, private school tuition is the big budget killer—expect 45,000 to 95,000 AED per child per academic year for top British or IB schools.',
    transportAndMobility:
      'The Dubai Metro is immaculate along Sheikh Zayed Road, but Dubai is fundamentally built around cars. Most expats lease a vehicle (1,600 to 2,400 AED a month), pay Salik highway tolls (4 AED per gate), and budget for fuel.',
    peerCityComparison:
      'Compared to London or New York, the zero-tax environment lets you build wealth dramatically faster. Compared to Singapore, apartments in Dubai give you far more square footage for your money, though summer heat restricts outdoor life for nearly four months.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'Dubai Statistics Center (DSC)', url: 'https://www.dsc.gov.ae/en-us' },
      { name: 'UAE Federal Tax Authority (FTA)', url: 'https://tax.gov.ae/en/' },
      { name: 'Dubai Land Department (RERA Rental Index)', url: 'https://dubailand.gov.ae/en/' },
    ],
    lastUpdated: 'October 2026',
  },
  toronto: {
    cityId: 'toronto',
    cityName: 'Toronto',
    countryName: 'Canada',
    currency: 'CAD',
    typicalSalaryContext:
      'Toronto is Canada’s financial and tech nerve center. Statistics Canada data pegs median employment earnings in the GTA right around CA$62,000. Tech professionals, corporate accountants, and nurses typically make CA$80,000 to CA$125,000, while engineering managers and senior directors reach CA$150,000 to CA$195,000.',
    takeHomePayAnalysis:
      'Ontario employees pay combined federal and provincial taxes, plus Canada Pension Plan (CPP) and Employment Insurance (EI). On a CA$100,000 salary, your net pay is CA$74,206 a year—roughly CA$6,184 a month in your pocket, meaning deductions take 25.8% under CRA statutory schedules.',
    housingMarketContext:
      'Finding an apartment in Toronto is competitive. CMHC data shows median market rents for a 1-bedroom condo downtown hover between CA$2,300 and CA$2,600 a month. Keep in mind: buildings occupied after November 15, 2018, are exempt from provincial rent control, so your landlord can raise rent by any amount when your lease expires.',
    everydayLivingCosts:
      'A 13% Harmonized Sales Tax (HST) hits nearly every retail purchase in Ontario. Cell phone plans in Canada are historically expensive, and winter heating bills spike from December to March. Budget CA$240 to CA$320 a month for basic home utilities and internet.',
    taxConsiderations:
      'Top marginal tax rates in Ontario pass 53% once your income exceeds CA$220,000. Smart earners max out their Registered Retirement Savings Plan (RRSP) and Tax-Free Savings Account (TFSA) every year to shield their income from taxes.',
    singleVsFamilyContext:
      'A single person making CA$85,000 can comfortably rent in Midtown or Liberty Village and still save. For families, the federal CA$10/day childcare program has provided real relief, but finding a 3-bedroom home or condo in a good school district often demands a combined household income over CA$180,000.',
    transportAndMobility:
      'The TTC covers the city with subways, streetcars, and buses for CA$156 a month. Suburban commuters rely on GO Transit trains into Union Station. Having a car in downtown Toronto is an expensive headache with parking spots often renting for CA$200 to CA$350 a month.',
    peerCityComparison:
      'Compared to US tech hubs, Toronto salaries look lower once converted to US dollars, and top tax brackets hit sooner. But you get universal provincial healthcare (OHIP), clean streets, and far safer neighborhoods.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'Statistics Canada (Labour Force Survey)', url: 'https://www.statcan.gc.ca/' },
      { name: 'Canada Revenue Agency (CRA Payroll Schedules)', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll.html' },
      { name: 'Canada Mortgage and Housing Corporation (CMHC)', url: 'https://www.cmhc-schl.gc.ca/professionals/housing-markets-data-and-research/market-reports/rental-market-reports-major-centres' },
    ],
    lastUpdated: 'October 2026',
  },
  sf: {
    cityId: 'sf',
    cityName: 'San Francisco',
    countryName: 'United States',
    currency: 'USD',
    typicalSalaryContext:
      'San Francisco salaries sound astronomical to anyone outside the Bay Area. BLS data puts the median wage across all occupations at $86,500. For software engineers, product managers, and biotech researchers, base salaries alone routinely sit between $150,000 and $240,000—not counting large annual equity (RSU) packages.',
    takeHomePayAnalysis:
      'Taxes take a massive bite out of those big paychecks. You pay federal income tax, FICA, and California state income tax (which climbs from 1% up to 9.3% at $68k, and hits 10.3% to 13.3% on top brackets). On a $150,000 salary, a single filer takes home about $103,650 a year ($8,638 a month). If you make $250,000, over 36% of your pay goes straight to taxes.',
    housingMarketContext:
      'San Francisco rent has cooled from its absolute peak, but it’s still brutal. HUD’s FY2027 Fair Market Rent for a 1-bedroom in the San Francisco HUD Metro area is $3,003 a month (40th percentile gross rent including utilities) — the benchmark used in our basket, with the rest of the basket still a modeled estimate. A decent 1-bedroom in SoMa, the Mission, or the Marina runs $2,850 to $3,400 a month. Look for apartments in buildings built before June 1979—they fall under SF rent control, which caps how much your landlord can raise your rent each year.',
    everydayLivingCosts:
      'Almost everything in SF costs more because businesses pass on crazy commercial rents and high minimum wages. A burrito that costs $10 elsewhere costs $16 here. PG&E electric and gas rates are among the highest in the country, easily running $220 to $340 a month for an apartment.',
    taxConsiderations:
      'California doesn’t give you a break on capital gains. Whether you earn your money from wages or selling vested tech stock, California taxes it all as ordinary income at up to 13.3%.',
    singleVsFamilyContext:
      'A single tech worker making $150k can live well, dine out often, and still max out their 401(k). But having kids in SF is a different beast entirely. Full-time infant daycare tops $3,000 a month, and competitive public school lotteries push many families into pricey private schools or out to the East Bay and South Bay suburbs.',
    transportAndMobility:
      'SF is compact and very walkable. Muni buses and light rail get you around town, and BART connects you across the bay. A monthly Muni pass is $81 ($98 including BART within SF). Many tech workers skip public transit entirely and ride private company Wi-Fi shuttles down to Silicon Valley.',
    peerCityComparison:
      'Moving from SF to Austin or Seattle instantly saves you 9% to 10% in state income taxes. But nowhere else in the world matches San Francisco’s sheer concentration of venture capital, senior tech jobs, and startup equity upside.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'US Bureau of Labor Statistics (OEWS SF Metro)', url: 'https://www.bls.gov/oes/' },
      { name: 'California Franchise Tax Board (FTB)', url: 'https://www.ftb.ca.gov' },
      { name: 'San Francisco Rent Board', url: 'https://www.sf.gov/departments--rent-board--about' },
      { name: 'HUD Fair Market Rent (FMR)', url: 'https://www.huduser.gov/portal/datasets/fmr.html' },
    ],
    lastUpdated: 'October 2026',
  },
  austin: {
    cityId: 'austin',
    cityName: 'Austin',
    countryName: 'United States',
    currency: 'USD',
    typicalSalaryContext:
      'Austin transformed over the last decade from a sleepy state capital into a major tech and corporate hub. Median pay sits around $58,000 across the metro area. For software engineers, semiconductor specialists, and enterprise sales reps, base salaries typically range from $95,000 to $150,000.',
    takeHomePayAnalysis:
      'The big draw here is zero state income tax. In Austin, you only pay federal income tax and standard FICA payroll deductions. On a $100,000 salary, a single filer keeps roughly $79,180 a year ($6,598 a month)—leaving you with an effective tax rate of just 20.8%. That’s over $8,300 more in your pocket every single year compared to making the exact same salary in New York.',
    housingMarketContext:
      'A building boom of new apartment complexes has helped cool Austin’s rental market. HUD’s FY2027 Fair Market Rent for a 1-bedroom in the Austin-Round Rock-San Marcos metro is $1,530 a month (40th percentile gross rent including utilities) — the benchmark used in our basket, with the rest of the basket still a modeled estimate; modern Central Austin or South Congress apartments ask above it. If you’re willing to live in suburbs like Round Rock or Cedar Park, asking rents drop further.',
    everydayLivingCosts:
      'Groceries and consumer goods match normal US averages. But pay attention to your electric bill. Austin Energy rates spike during blistering summer heatwaves when air conditioning runs 24/7, regularly pushing monthly power bills to $180–$260.',
    taxConsiderations:
      'Texas has to fund its budget somehow, so while you skip state income tax, property taxes are high (often 2.0% to 2.4% of home value) and sales tax is 8.25%. Landlords bake those high property taxes directly into your rent.',
    singleVsFamilyContext:
      'A single earner making $85,000 lives very comfortably here with plenty of room to save. Families love Austin’s spacious suburban homes and strong public school districts in Round Rock, Leander, and Eanes, though home purchase prices have climbed significantly.',
    transportAndMobility:
      'You need a car in Austin. Public transit is limited, and the city sprawls. Between car payments, insurance, gas, and tolls on highways like SH 130 and MoPac, expect to budget $450 to $700 a month for getting around.',
    peerCityComparison:
      'Compared to the Bay Area or New York, the state tax savings alone feel like an immediate raise. Compared to Dallas or Houston, Austin rents carry a 15% to 20% lifestyle premium for its outdoor culture, music scene, and Hill Country vibes.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'US Bureau of Labor Statistics (Austin-Round Rock)', url: 'https://www.bls.gov/oes/' },
      { name: 'Texas Comptroller of Public Accounts', url: 'https://comptroller.texas.gov/economy/fiscal-notes/' },
      { name: 'Austin Board of Realtors (ABOR)', url: 'https://www.abor.com' },
    ],
    lastUpdated: 'October 2026',
  },
  sydney: {
    cityId: 'sydney',
    cityName: 'Sydney',
    countryName: 'Australia',
    currency: 'AUD',
    typicalSalaryContext:
      'ABS data puts median full-time earnings in Greater Sydney at roughly A$89,000 a year. Professionals in construction management, tech, healthcare, and corporate finance routinely make A$110,000 to A$165,000.',
    takeHomePayAnalysis:
      'All income tax in Australia is federal—states don’t charge income tax. You pay progressive brackets plus a 2.0% Medicare levy. On top of your salary, Australian law forces employers to pay an extra 12% Superannuation guarantee directly into your retirement fund. On an A$120,000 salary, you take home around A$91,080 net (about A$7,590 a month), an effective tax rate of roughly 24.1% under ATO schedules (income tax A$26,520 plus Medicare levy A$2,400).',
    housingMarketContext:
      'Sydney rent is notoriously expensive, and leases are quoted weekly instead of monthly. The NSW median for a 1-bedroom is about A$3,033 a month (roughly A$700 a week); the Eastern Suburbs and Inner West sit above that median, while middle-ring suburbs like Parramatta rent for less.',
    everydayLivingCosts:
      'Australia’s remote geographic location makes imported goods and electronics pricey. Eating out and groceries are higher than in the US or UK, but Australia’s high minimum wage means service workers are paid properly, so tipping is completely optional.',
    taxConsiderations:
      'If you earn over A$97,000 as a single person and don’t buy private hospital insurance, the ATO slaps you with the Medicare Levy Surcharge (an extra 1% to 1.5% tax). Almost all high earners buy private health cover specifically to avoid this penalty.',
    singleVsFamilyContext:
      'A single professional on A$100k can afford a nice flat near the beach or harbor with decent savings. For families, childcare is a major expense: daycare centers charge A$140 to A$190 a day per child, though eligible Australian residents receive the federal Child Care Subsidy to offset the cost.',
    transportAndMobility:
      'Sydney’s Opal network combines trains, the metro, buses, and ferries. Adult Opal travel is capped at A$50 a week, meaning you can commute as much as you want without spending more than A$200 a month on transit.',
    peerCityComparison:
      'Sydney offers world-class beaches, clean air, and universal healthcare. Compared to Melbourne’s median new-letting 1-bedroom rent of A$2,253 a month (Homes Victoria, June quarter 2026), Sydney’s A$3,033 benchmark runs about 35% higher, but harbor views and sunny coastal lifestyle make up for it.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'Australian Bureau of Statistics (ABS)', url: 'https://www.abs.gov.au/statistics/labour/earnings-and-working-conditions' },
      { name: 'Australian Taxation Office (ATO Individual Schedules)', url: 'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents' },
      { name: 'NSW Department of Communities and Justice Rent Reports', url: 'https://dcj.nsw.gov.au/about-us/families-and-communities-statistics/housing-rent-and-sales/previous-rent-and-sales-reports.html' },
    ],
    lastUpdated: 'October 2026',
  },
  berlin: {
    cityId: 'berlin',
    cityName: 'Berlin',
    countryName: 'Germany',
    currency: 'EUR',
    typicalSalaryContext:
      'Berlin was once famous for being “poor but sexy,” but its booming tech and startup scene has changed the landscape. Destatis figures put median full-time wages at roughly €45,800. Senior software developers and product leaders earn €68,000 to €105,000 base pay.',
    takeHomePayAnalysis:
      'German paystubs are famous for statutory deductions. You pay progressive income tax (Einkommensteuer) plus four mandatory social contributions split between you and your employer: health insurance, long-term care, pension, and unemployment insurance. On a €70,000 gross salary as a single tax-class 1 employee with no church tax, your net take-home is €42,583 a year—about €3,549 a month, meaning wage tax and social insurance together take 39.2%.',
    housingMarketContext:
      'Finding a flat in Berlin is tough right now due to tight supply. If you sign a new lease for a 1-bedroom apartment in popular neighborhoods like Mitte, Kreuzberg, or Prenzlauer Berg, expect warm rent (including heat and building fees) of €1,150 to €1,450 a month. Competition for apartments is intense, with dozens of applicants showing up with their SCHUFA credit reports.',
    everydayLivingCosts:
      'Supermarket prices at German chains like Rewe, Edeka, Aldi, and Lidl are among the cheapest in Western Europe relative to earnings. Dining out, street food (like döner and currywurst), and club culture remain very budget-friendly.',
    taxConsiderations:
      'If you register with an official church, Germany docks an extra 8% to 9% Church Tax (Kirchensteuer) right off your income tax bill. Many expats officially de-register (Kirchenaustritt) at the local registry office to opt out. The solidarity surcharge has been abolished for roughly 90% of taxpayers.',
    singleVsFamilyContext:
      'A single earner making €55,000 can live a great life in central Berlin with solid savings. Families get strong state support: the government pays €250 a month per child in Kindergeld, and public Kita daycare is essentially tuition-free by law.',
    transportAndMobility:
      'You do not need a car in Berlin. The BVG network of U-Bahn, S-Bahn, trams, and buses is legendary. Even better, the nationwide Deutschlandticket gives you unlimited local and regional transit across Berlin and all of Germany for just €63 a month.',
    peerCityComparison:
      'Salaries in Berlin are about 10% to 15% lower than Munich or Frankfurt, but everyday living costs and creative culture make up for the difference. Compared to New York or London, healthcare and rents are vastly more affordable.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'Statistisches Bundesamt (Destatis)', url: 'https://www.destatis.de/EN/Themes/Labour/Earnings/Earnings-Earnings-Differences/Tables/liste-average-gross-monthly-earnings.html' },
      { name: 'Bundesministerium der Finanzen (BMF Lohnsteuertabellen)', url: 'https://www.bmf-steuerrechner.de/' },
      { name: 'Investitionsbank Berlin (IBB Housing Market Report)', url: 'https://www.ibb.de/en/about-us/publications/publications.html' },
    ],
    lastUpdated: 'October 2026',
  },
  singapore: {
    cityId: 'singapore',
    cityName: 'Singapore',
    countryName: 'Singapore',
    currency: 'SGD',
    typicalSalaryContext:
      'Singapore is Southeast Asia’s financial powerhouse. Ministry of Manpower (MOM) data reports the median gross monthly income for resident workers is S$5,197 (about S$62,360 a year). For professionals in commodity trading, fintech, private wealth management, and tech, base salaries routinely reach S$100,000 to S$220,000+.',
    takeHomePayAnalysis:
      'Singapore offers some of the lowest income tax rates anywhere on earth. Brackets start at 0% and top out at 24% only for income over S$1,000,000. Foreign expats on Employment Passes don’t pay mandatory CPF pension contributions. On an S$120,000 salary, an expat pays just S$7,950 in annual tax—an effective tax rate of just 6.6%! You keep over S$112,000 in your pocket (around S$9,330 a month).',
    housingMarketContext:
      'Housing is Singapore’s main financial pressure point. Around 80% of citizens live in subsidized HDB flats, but foreign expats mostly rent private condominiums with pools and gyms. A typical 1-bedroom condo in city-fringe districts like Novena, Queenstown, or Tanjong Pagar rents for S$3,200 to S$4,200 a month.',
    everydayLivingCosts:
      'Eating at local open-air Hawker Centres is incredibly cheap—you can get world-class chicken rice or laksa for S$4 to S$7 a meal. But Western restaurants, imported groceries, and alcohol (hit with steep “sin taxes”) cost a premium. Air conditioning bills via SP Group run S$160 to S$240 a month.',
    taxConsiderations:
      'Singapore charges zero capital gains tax, zero dividend tax, and zero inheritance tax. Taxes aren’t withheld monthly from your paycheck; instead, IRAS bills you once a year based on what you earned the previous year, so make sure to keep cash set aside for tax season.',
    singleVsFamilyContext:
      'A single expat making S$110,000 saves money at an incredible pace thanks to low taxes. For families, international school fees are the big expense, running S$32,000 to S$52,000 a year per child for top British, American, or IB schools.',
    transportAndMobility:
      'Singapore’s MRT subway is spotless, fully air-conditioned, and costs under S$120 a month for heavy commuters. Private cars are intentionally made absurdly expensive through the Certificate of Entitlement (COE) system, which pushes the price of a basic Toyota sedan over S$140,000.',
    peerCityComparison:
      'Compared to New York or London, Singapore’s low tax rates let you keep an extra 20% to 25% of your gross earnings. Compared to Dubai, Singapore offers year-round walkability, lush greenery, and world-class public transit.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'Ministry of Manpower Singapore (MOM Labour Force Survey)', url: 'https://stats.mom.gov.sg/statistics/employment/' },
      { name: 'Inland Revenue Authority of Singapore (IRAS Tax Schedules)', url: 'https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/individual-income-tax-rates' },
      { name: 'Urban Redevelopment Authority (URA Rental Index)', url: 'https://eservice.ura.gov.sg/property-market-information/pmiResidentialTimeseries' },
    ],
    lastUpdated: 'October 2026',
  },
  zurich: {
    cityId: 'zurich',
    cityName: 'Zurich',
    countryName: 'Switzerland',
    currency: 'CHF',
    typicalSalaryContext:
      'Zurich offers some of the highest nominal and real wages in the world. According to the Federal Statistical Office (BFS) and the Statistical Office of Canton Zurich, the median full-time wage across Zurich is approximately 95,000 CHF per year. Entry-level university graduates and administrative personnel commonly earn between 75,000 and 88,000 CHF. Senior software engineers at Google or financial institutions in Zurich West and Enge regularly earn between 140,000 and 190,000 CHF base pay, with quantitative and executive packages reaching 220,000 CHF or higher.',
    takeHomePayAnalysis:
      'Swiss taxation is layered but remarkably moderate compared to the rest of Western Europe. You pay Federal Direct Tax (Direkte Bundessteuer), Cantonal Tax (Staatssteuer), and Municipal Tax (Gemeindesteuer for the City of Zurich, with a Steuerfuss around 119%). On a 130,000 CHF gross salary for a single filer under 2026 statutory rates, direct federal, cantonal, and municipal taxes total 19,215 CHF (14.8%), while mandatory social security (AHV/IV/EO/ALV at 6.4% / 8,320 CHF) and occupational pension (Pillar 2 / BVG illustrative statutory-minimum employee deduction of 3,213 CHF for age 35–44) take 11,533 CHF. Net take-home pay is approximately 8,271 CHF per month (99,252 CHF annually), representing an effective overall retention rate of 76.3% (23.7% total deductions). Actual pension deductions depend on your age bracket and employer plan regulations.',
    housingMarketContext:
      'Finding an apartment in Zurich is competitive, with citywide vacancy rates hovering around 0.1% to 0.3%. The Federal Statistical Office (BFS) benchmarks typical 1-bedroom fair-market rents at 2,250 CHF per month across Canton Zurich. Prime waterfront or central quarters like Kreis 1 (Altstadt), Kreis 2 (Enge), and Kreis 8 (Seefeld) rent for 2,400 to 3,100 CHF. Popular urban districts like Kreis 4 and Kreis 5 rent between 2,200 and 2,600 CHF, while Oerlikon (Kreis 11) or suburban transit towns (Dübi, Wallisellen, Thalwil) offer modern flats between 1,850 and 2,200 CHF. Landlords strictly adhere to the 1/3 income rule (monthly gross should be at least 3x the gross rent).',
    everydayLivingCosts:
      'Day-to-day consumer expenses in Zurich are steep by international standards. Supermarket groceries at Migros or Coop run 450 to 550 CHF per month for a single adult. Dining out in Zurich carries a noticeable premium: a casual business lunch costs 25 to 35 CHF, while a dinner with wine easily tops 75 to 110 CHF per person. However, utilities through ewz (electricity, water, waste disposal) are efficient, averaging 180 to 220 CHF monthly for a 1-bedroom apartment.',
    taxConsiderations:
      'A critical detail in Switzerland: basic health insurance (Krankenkasse LAMal) is legally mandatory for all residents but is NOT deducted from your salary by your employer. You must purchase an individual policy out-of-pocket, which averages 350 to 450 CHF per month in Canton Zurich. Additionally, tax liability varies by municipality: moving just outside the city limits to low-tax communities like Kilchberg, Rüschlikon, or Wollerau can significantly reduce your municipal tax multiplier. Contributing the maximum to Pillar 3a (Säule 3a, 7,258 CHF in 2026) offers substantial upfront tax deductions.',
    singleVsFamilyContext:
      'A single professional on 130,000 CHF can live very comfortably in Zurich, saving more than 4,000 CHF ($4,400 USD) every month after housing and living expenses. For families, married tax splitting provides favorable tax relief, increasing monthly net pay by 400 to 600 CHF. However, private daycare (KITA) is among the most expensive globally, running 2,200 to 2,800 CHF per month per child without subsidies, meaning dual-earner households or higher compensation tiers are common among families.',
    transportAndMobility:
      'Zurich’s public transit system (ZVV and SBB) is globally celebrated for precision and coverage. With clean trams, buses, and S-Bahn trains running every few minutes, owning a personal car is entirely unnecessary inside the city. A monthly ZVV NetzPass for local zones or the ubiquitous SBB Halbtax (half-fare card at ~190 CHF/year) keeps typical monthly transit expenses between 85 and 150 CHF.',
    peerCityComparison:
      'Compared to London, gross salaries in Zurich are 30% to 50% higher, while effective income tax is nearly 15 percentage points lower, generating significantly higher absolute savings. Compared to Berlin, Zurich consumer prices are roughly 60% higher, but net take-home pay is more than double, resulting in superior global purchasing power.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'Eidgenössische Steuerverwaltung (ESTV)', url: 'https://www.estv.admin.ch/en' },
      { name: 'Bundesamt für Statistik (BFS)', url: 'https://www.bfs.admin.ch' },
      { name: 'Statistisches Amt Kanton Zürich', url: 'https://opendata.swiss/en/organization/kanton-zuerich' },
    ],
    lastUpdated: 'October 2026',
  },
  miami: {
    cityId: 'miami',
    cityName: 'Miami',
    countryName: 'United States',
    currency: 'USD',
    typicalSalaryContext:
      'Miami has transformed from a tourism- and hospitality-driven regional hub into a prominent destination for finance, wealth management, technology, and real estate. According to the US Bureau of Labor Statistics (OEWS) for the Miami-Fort Lauderdale-West Palm Beach metropolitan area, the median individual full-time wage sits around $44,000 to $48,000. Hospitality, logistics, and retail workers typically earn between $35,000 and $48,000. In contrast, corporate relocation packages in Brickell finance, legal counsel, fintech, and commercial real estate regularly offer $85,000 to $145,000 base salaries, with senior compensation surpassing $200,000.',
    takeHomePayAnalysis:
      'Florida’s greatest financial attraction is its constitutionally protected 0% personal state income tax. Miami workers pay only Federal Income Tax and mandatory FICA payroll withholdings (6.2% Social Security up to the wage base and 1.45% Medicare). On a $90,000 gross salary for a single filer claiming standard deductions in 2026, federal taxes total $10,970 (12.2%) and FICA is $6,885 (7.65%). Total statutory deductions equal $17,855 (19.8% effective tax rate), leaving $72,145 in annual net take-home pay—an impressive $6,012 per month in cash in your account.',
    housingMarketContext:
      'South Florida housing costs surged following corporate and individual inflows from the Northeast and California. The US Department of Housing and Urban Development (HUD) benchmarks the FY 2027 Fair Market Rent for a 1-bedroom apartment in the Miami-Miami Beach-Kendall area at $2,121 per month (40th percentile gross rent including utilities, effective 1 Oct 2026) — the benchmark used in our basket, with the rest of the basket still a modeled estimate. In prime financial and coastal hubs like Brickell, Downtown, or Miami Beach, modern 1-bedrooms rent from $2,350 to $2,800. Walkable cultural enclaves like Edgewater and Coral Gables offer options between $2,050 and $2,400, while suburban areas like Doral, Kendall, and South Miami provide spacious units with parking from $1,850 to $2,150. Landlords typically apply standard 40x annual income screening (~$2,250/mo rent limit on $90k).',
    everydayLivingCosts:
      'Day-to-day consumer expenses in Miami are roughly 12% to 15% above the US national average, primarily driven by dining, entertainment, and utilities. Summer electric bills through Florida Power & Light (FPL) climb significantly between June and October due to central air conditioning, running $180 to $250 monthly for a 1-bedroom flat. Grocery costs at Publix, Trader Joe’s, or Whole Foods average $350 to $420 per month for a single adult.',
    taxConsiderations:
      'Because Florida levies 0% personal state income tax, there are no state or municipal tax returns to file at the end of the year. The state relies instead on a 6.0% state sales tax (plus a 1.0% Miami-Dade county discretionary surtax for a 7.0% total sales tax rate) and county property taxes. For out-of-state transplants arriving from New York City or California, this zero-tax advantage preserves an extra $5,000 to $9,000 in net cash annually on mid-to-high five-figure salaries.',
    singleVsFamilyContext:
      'A single professional earning $90,000 takes home $6,012/month and can comfortably lease an independent 1-bedroom at the $2,121 benchmark, cover car expenses, and still accumulate about $2,500 monthly in savings on the benchmark basket. For couples, joint federal tax filing provides modest relief, lifting take-home pay to ~$6,350/mo. For families with young children, private childcare or preschool in Miami-Dade runs $1,200 to $1,800 per month per child, and family-sized 2- or 3-bedroom rentals in desirable school districts (Pinecrest, Coral Gables) generally require combined earnings above $150,000.',
    transportAndMobility:
      'Unlike New York or London, Miami remains largely car-dependent outside the immediate Brickell and Downtown core (which is served by the free elevated Metromover). Owning an automobile is essential for most professionals. Florida has some of the highest personal auto insurance rates in the country, averaging $200 to $350 per month. Combined with car financing, fuel, and SunPass highway tolls (e.g., Dolphin Expressway, Palmetto, I-95 express lanes), monthly transport costs typically reach $500 to $650.',
    peerCityComparison:
      'Compared to New York City, a $90,000 salary in Miami yields roughly $580 more in net cash every single month due to zero state and local income tax, and benchmark 1-bedroom rents are roughly $600 cheaper ($2,121 vs $2,729 HUD FY2027 FMR). Compared to Austin (which also features 0% state income tax), Miami benchmark rent ($2,121 vs Austin’s $1,530 HUD FY2027 FMR) and auto insurance costs are higher, but coastal lifestyle and international airport connectivity provide distinct lifestyle value.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'US Bureau of Labor Statistics (OEWS)', url: 'https://www.bls.gov/oes/' },
      { name: 'US Department of Housing and Urban Development (HUD FMR)', url: 'https://www.huduser.gov/portal/datasets/fmr.html' },
      { name: 'Florida Department of Revenue', url: 'https://floridarevenue.com/taxes' },
      { name: 'Internal Revenue Service (IRS)', url: 'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets' },
    ],
    lastUpdated: 'October 2026',
  },
  abudhabi: {
    cityId: 'abudhabi',
    cityName: 'Abu Dhabi',
    countryName: 'United Arab Emirates',
    currency: 'AED',
    typicalSalaryContext:
      'Abu Dhabi is the UAE’s capital and its government-and-energy city: federal ministries, ADNOC and the energy sector, sovereign investment funds, aviation, and a growing finance district on Al Maryah Island anchor the professional job market. Senior government advisory, energy, and aviation packages commonly sit around AED 350,000 a year (about AED 29,167 a month), while mid-level professional roles in healthcare, education, and corporates typically run below that benchmark.',
    takeHomePayAnalysis:
      'The math is the simplest in this entire guide series: the UAE charges 0% personal income tax and 0% employee social contributions, so AED 350,000 a year lands as exactly AED 29,167 a month in your account. Run that salary through LivWorthy’s Abu Dhabi benchmark basket—a 1-bedroom at AED 5,500, utilities AED 700, internet and mobile AED 580, groceries AED 1,100, dining AED 800, a car at AED 1,700, healthcare AED 180, and a moderate lifestyle allowance of AED 900—and total monthly spending is about AED 11,460, leaving roughly AED 17,700 a month uncommitted. Rent takes just 18.9% of net pay.',
    housingMarketContext:
      'LivWorthy’s SCAD-based benchmark puts a typical Abu Dhabi 1-bedroom at AED 5,500 a month, with studios around AED 3,800, 2-bedrooms around AED 8,200, and 3-bedrooms around AED 12,000. Al Reem Island’s towers are the default first landing for professionals, Saadiyat Island prices at the premium end near the cultural district, and Khalifa City offers villa space for families trading commute for square metres. Tenancies are registered through the Tawtheeq system, and—like Dubai—rent is commonly paid in a small number of cheques across the year.',
    everydayLivingCosts:
      'Everyday spending in Abu Dhabi tracks slightly below Dubai. The benchmark basket budgets AED 1,100 a month for groceries per adult, AED 800 for dining, AED 700 for utilities (air conditioning is the swing factor in summer), AED 380 for home internet, and AED 200 for a mobile line. Abu Dhabi’s cost-of-living index of 64.8 (NYC = 100) reflects that calmer price level compared with its neighbour.',
    taxConsiderations:
      'There is no income tax to consider—0% on salaries for every nationality, no employee pension deduction for expatriates, and no capital gains tax. What residents do pay is indirect: 5% VAT on purchases and municipal service charges on utilities. Expatriates should remember that “tax-free” describes the UAE side of the equation only; your home country’s residence rules decide whether anything is owed back home.',
    singleVsFamilyContext:
      'A single professional on the AED 350,000 benchmark keeps roughly AED 17,700 a month after the full benchmark basket—savings capacity most taxed capitals cannot approach. For families, the swing items are a 2-bedroom at AED 8,200 (or a Khalifa City villa above that) and schooling: the benchmark budgets AED 2,900 a month per child for childcare, and international school fees sit on top of that unless your package carries an education allowance, which senior Abu Dhabi packages frequently do.',
    transportAndMobility:
      'Abu Dhabi is a driving city. The benchmark budgets AED 1,700 a month per car (fuel is inexpensive, but insurance, financing, and the Darb toll system add up), or AED 500 for a rideshare-based month and AED 250 for public transport. Corniche cycling paths and the city’s bus network work for short hops, but most professionals budget for a car from day one.',
    peerCityComparison:
      'Against Dubai, Abu Dhabi is the quieter, cheaper sibling: the benchmark 1-bedroom here is AED 5,500 against AED 7,292 in Dubai (Marina Ejari median)—about 25% less rent for the same 0% tax treatment and the same dirham. Against Riyadh, the comparison flips: Riyadh’s benchmark 1-bedroom (SAR 4,366) undercuts Abu Dhabi on rent, but Abu Dhabi counters with the UAE’s deeper international schooling, healthcare, and flight network.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'Statistics Centre Abu Dhabi (SCAD)', url: 'https://www.scad.gov.ae/' },
      { name: 'UAE Federal Tax Authority (FTA)', url: 'https://tax.gov.ae/en/' },
      { name: 'Abu Dhabi Department of Municipalities and Transport (DMT)', url: 'https://www.dmt.gov.ae/' },
    ],
    lastUpdated: 'December 2026',
  },
  vancouver: {
    cityId: 'vancouver',
    cityName: 'Vancouver',
    countryName: 'Canada',
    currency: 'CAD',
    typicalSalaryContext:
      'Vancouver’s full-time median income sits around CA$61,000, and the shape of the local economy explains why the spread around it is wide: film and TV production, a large tech cluster anchored by US satellite offices, port and logistics work, and public-sector health and education. Entry-level professional roles commonly land between CA$55,000 and CA$75,000, while senior software, engineering, and specialist healthcare roles run CA$110,000 to CA$160,000. A CA$100,000 salary — the worked example on this page — puts a single earner comfortably above the local median, though Vancouver’s housing market absorbs that advantage faster than in any other Canadian city.',
    takeHomePayAnalysis:
      'A CA$100,000 salary in Vancouver nets CA$75,373 a year — CA$6,281 a month — after federal income tax, British Columbia income tax, CPP contributions, and EI premiums: a combined effective deduction of 24.6%. The mechanics match the rest of Canada, but the provincial layer differs from Ontario’s: BC’s first bracket is among the lowest in the country, so at this salary Vancouver keeps about CA$97 a month more than the verified Toronto figure (CA$6,184/month), where Ontario’s surtax and Health Premium stack on top; BC’s upper brackets only climb higher at much bigger salaries. CPP and EI are capped, so past roughly CA$85,000 each additional dollar is taxed as income only.',
    housingMarketContext:
      'Housing is Vancouver’s defining cost. The benchmark 1-bedroom rent is CA$2,075 a month, with 2-bedrooms at CA$2,687 — CMHC’s October 2026 average for purpose-built units in the Vancouver CMA that changed tenants in the prior 12 months. That is an average for turned-over purpose-built stock, not a new condo lease, so prime listings price well above it and vacancy rates are chronically low. At the CA$100,000 flagship salary, that 1-bedroom benchmark absorbs 33% of net pay (CA$2,075 of CA$6,281), just above the 30% affordability rule of thumb; a new condo lease in a prime neighbourhood will absorb more. The rest of the basket remains a modeled estimate. Kitsilano, Mount Pleasant, and the West End command premiums; Burnaby, New Westminster, and Richmond trade a SkyTrain ride for several hundred dollars a month of relief.',
    everydayLivingCosts:
      'The non-housing benchmark basket for a single adult runs about CA$1,405 a month at a moderate lifestyle: groceries CA$430, dining CA$250, utilities CA$160, internet CA$80, and mobile CA$65, before transport and discretionary spending. British Columbia no longer charges MSP premiums, and the benchmark healthcare allowance is a modest CA$40 a month for dental and prescriptions not covered by employer plans. Utility bills are comparatively gentle by Canadian standards — hydroelectric power keeps electricity cheap, and winters are mild — but grocery and restaurant prices carry a clear west-coast premium over the national average.',
    taxConsiderations:
      'Three quirks matter in BC. First, the province’s bottom income-tax rate (5.60% on the first bracket in 2026) is among the lowest in Canada, which flatters starter salaries; its top rate of 20.5% is among the highest, which matters at executive pay. Second, RRSP contributions are the main lever most employees have: contributing reduces taxable income at your marginal rate, and the CA$100,000 example on this page assumes none were made. Third, BC layers a 5% GST and 7% PST on spending rather than a harmonized tax, so the consumption-tax bite shows up in prices, not on the payslip.',
    singleVsFamilyContext:
      'A single professional on CA$100,000 keeps roughly CA$2,800 a month after the full benchmark basket — real savings capacity at the CMHC average rent, less at prime new-lease rents. For a family, the arithmetic tightens quickly: a 2-bedroom at CA$2,687 plus benchmark childcare of CA$1,350 per child means a second income is close to mandatory in the city proper, and many families trade into Burnaby, Surrey, or Coquitlam for space. Dual professional incomes around CA$180,000 combined restore a comfortable surplus even with one child in care.',
    transportAndMobility:
      'TransLink’s network — SkyTrain, SeaBus, and buses — covers the metro well, and the benchmark transit allowance is CA$140 a month per adult. Cycling infrastructure is genuinely good by North American standards. A car, benchmarked at CA$610 a month all-in, is optional for city-proper living but near-essential in the outer suburbs; insurance through ICBC is a notable fixed cost either way. Many Vancouver professionals run a car-free household and put the difference straight into savings.',
    peerCityComparison:
      'Against Toronto, Vancouver is a story of slightly lower taxes and a lower benchmark rent on a different basis: the same CA$100,000 keeps CA$6,281 a month here versus CA$6,184 in Toronto, and the benchmark 1-bedroom costs CA$2,075 (CMHC Oct 2026 average, turned-over purpose-built units) versus CA$2,382 in Toronto (new condo lease, TRREB Q3 2026). Those bases are not like-for-like — a new Vancouver condo lease can price well above the CMHC average — so read the CA$307 benchmark gap as a floor for Toronto, not a verdict. Against US peers, Vancouver salaries in tech often look low in nominal terms next to Seattle — but the comparison only becomes honest after tax, rent, and healthcare are all counted, which is what the comparison tools on this site are for.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'Statistics Canada (Labour Force Survey)', url: 'https://www.statcan.gc.ca/' },
      { name: 'Canada Revenue Agency (CRA Payroll Schedules)', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll.html' },
      { name: 'Canada Mortgage and Housing Corporation (CMHC)', url: 'https://www.cmhc-schl.gc.ca/professionals/housing-markets-data-and-research/market-reports/rental-market-reports-major-centres' },
    ],
    lastUpdated: 'December 2026',
  },
  melbourne: {
    cityId: 'melbourne',
    cityName: 'Melbourne',
    countryName: 'Australia',
    currency: 'AUD',
    typicalSalaryContext:
      'A$100,000 — the worked example on this page — exceeds the Victorian full-time median wage by more than a quarter. Melbourne’s economy runs on health, education, professional services, and a large public sector, with finance and tech layered on top: mid-career professional salaries cluster between A$90,000 and A$130,000, while entry-level roles start nearer A$60,000 to A$75,000. The city’s long-standing pitch against Sydney is that professional pay is only slightly lower while housing costs meaningfully less — the numbers below are where that claim gets tested.',
    takeHomePayAnalysis:
      'An A$100,000 salary in Melbourne nets A$77,480 a year — A$6,457 a month. Australia taxes income federally only, so the whole calculation is one progressive scale (A$20,520 of income tax at this salary under FY2026–27 rates) plus the 2% Medicare levy (A$2,000): an effective deduction of 22.5%. Victoria adds no state income tax. Separately, your employer pays 12% superannuation (A$12,000 a year) on top of an A$100,000 salary into your super fund when the offer is quoted “plus super” — it is retirement saving you own, but it never appears in your bank account, and it is excluded from the take-home figures here.',
    housingMarketContext:
      'The benchmark 1-bedroom rent is A$2,253 a month, with 2-bedrooms at A$2,687 — Homes Victoria median rents for new lettings in metropolitan Melbourne, June quarter 2026 (A$520 and A$620 a week). At the A$100,000 flagship salary, that 1-bedroom absorbs about 35% of net pay — above the 30% comfort line, and still dramatically kinder than Sydney’s benchmark A$3,033. The rest of the basket remains a modeled estimate. Inner suburbs (Fitzroy, Carlton, South Yarra) price well above the benchmark; the middle ring along tram and train lines is where the benchmark is realistic. Melbourne’s rental market is also more house-heavy than Sydney’s, so sharers and couples often rent whole houses for apartment money further out.',
    everydayLivingCosts:
      'The single-adult non-housing basket runs about A$1,395 a month at a moderate lifestyle: groceries A$390, dining A$240, utilities A$200, internet A$75, and mobile A$50, before transport and discretionary spending. The benchmark healthcare allowance is A$50 a month — Medicare covers the public system, and the amount reflects gap fees and extras for those without private cover. Melbourne winters are cold enough that heating is a real line item, and utility bills are the basket component most likely to surprise newcomers arriving from warmer capitals.',
    taxConsiderations:
      'Three Australian specifics matter. First, the Medicare levy (2%) is separate from income tax and funds the public health system; high earners without private hospital cover pay an additional surcharge. Second, HELP/HECS student debts are repaid through the tax system at rates that rise with income — the figures here assume no HELP debt, and a graduate with one keeps noticeably less. Third, superannuation is taxed inside the fund at concessional rates, which is why “package” offers that fold super into the headline number are not comparable with “plus super” offers until you separate the two.',
    singleVsFamilyContext:
      'A single earner on A$100,000 keeps roughly A$2,809 a month after the full benchmark basket — among the strongest surplus positions of any city on this site at a comparable salary. Families face benchmark childcare of A$1,550 per child per month before the Child Care Subsidy, which rebates a substantial share for most working families, and a 2-bedroom benchmark of A$2,687. Two professional incomes make Melbourne genuinely comfortable; a single income with two children in care is tight but workable in the middle ring.',
    transportAndMobility:
      'Melbourne’s tram network is the largest in the world and the benchmark transit allowance is A$160 a month per adult (a full-fare myki pass). The city is flat and increasingly bike-friendly in the inner north. A car is benchmarked at A$540 a month all-in and is optional inside the tram belt, but families in the outer suburbs generally run one. Commute times, not transport prices, are the real cost variable: cross-city drives from the growth suburbs routinely exceed an hour.',
    peerCityComparison:
      'Against Sydney, Melbourne is the value play: federal tax is identical, so the entire difference is housing and lifestyle costs. Sydney’s verified flagship (A$120,000 keeping A$7,590 a month against A$3,033 median new-lease rent, NSW DCJ Apr-Jun 2026) leaves about A$2,457 of surplus after its full basket; Melbourne at A$100,000 already leaves roughly A$2,809, and at A$120,000 the same tax scale would leave more still. Against London or Toronto the comparison turns on currency and public services, but on pure rent-to-net arithmetic Melbourne is one of the strongest big-city offers in the English-speaking world.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'Australian Bureau of Statistics (ABS)', url: 'https://www.abs.gov.au/statistics/labour/earnings-and-working-conditions' },
      { name: 'Australian Taxation Office (ATO Individual Schedules)', url: 'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents' },
      { name: 'ABS Consumer Price Index (Melbourne)', url: 'https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/consumer-price-index-australia' },
      { name: 'Homes Victoria Rental Report (June quarter 2026)', url: 'https://www.dffh.vic.gov.au/publications/rental-report' },
    ],
    lastUpdated: 'December 2026',
  },
  paris: {
    cityId: 'paris',
    cityName: 'Paris',
    countryName: 'France',
    currency: 'EUR',
    typicalSalaryContext:
      'A €65,000 gross salary — the worked example on this page — places an individual well within the top 15% of earners in France, against a national median net wage of roughly €2,200 a month. Paris concentrates the country’s headquarters, finance, luxury, and tech employment, so professional salaries run well above the national picture: experienced cadres in Paris commonly earn €55,000 to €85,000, while early-career roles start nearer €35,000 to €45,000. Judging a Paris offer by French national averages misleads in both directions — the salary is high for France, and so is the rent it has to cover.',
    takeHomePayAnalysis:
      'A €65,000 salary in Paris nets €44,029 a year — €3,669 a month. France deducts in two stages: employee social contributions (cotisations salariales) remove roughly a quarter of the gross, and income tax is then withheld at source (prélèvement à la source) under the quotient familial, where a single filer counts as one part. The combined effective deduction at this salary is 32.3%. What the payslip buys in return is substantial: health coverage through the Assurance Maladie, pension rights, and unemployment insurance are all funded inside that deduction rather than purchased afterwards.',
    housingMarketContext:
      'The benchmark 1-bedroom rent is €1,500 a month (OLAP-referenced for the Paris agglomeration), with 2-bedrooms at €2,200. At the €65,000 flagship salary, that 1-bedroom absorbs about 41% of net pay — Paris is a rent-burdened city even for top-15% earners. Central arrondissements price far above the benchmark; the benchmark is realistic in the outer arrondissements and the near suburbs (petite couronne) on a Métro line. French tenant protections are strong and dossiers are demanding: landlords typically require documented income of at least three times the rent, which a €65,000 salary satisfies for the benchmark apartment.',
    everydayLivingCosts:
      'The single-adult non-housing basket runs about €1,186 a month at a moderate lifestyle: groceries €350, dining €230, utilities €210, internet €35, and mobile €20, before transport and discretionary spending. France’s regulated and semi-regulated pricing keeps connectivity strikingly cheap by international standards, and the €35 benchmark healthcare allowance reflects mutuelle top-up premiums and small out-of-pocket costs on top of public coverage. Market food culture cuts both ways: cooking well is cheap, and restaurant spending is the basket line most under the earner’s own control.',
    taxConsiderations:
      'The quotient familial is the concept newcomers miss: household income is divided into parts (one for a single person, two for a couple, extra fractions for children) before the progressive scale applies, so family status changes the tax on the same salary materially. The figures here are the single, one-part case. Two more specifics: employer social contributions are substantially larger than the employee share shown on your side of the payslip (they never touch your net), and the prélèvement à la source rate on your first French payslips may be a default rate until the tax administration personalises it — your annual return reconciles the difference.',
    singleVsFamilyContext:
      'A single earner on €65,000 keeps roughly €983 a month after the full benchmark basket — comfortable, with real savings capacity if the rent stays at benchmark. For families, Paris arithmetic is rescued by two French institutions: the quotient familial lowers the tax rate itself, and benchmark childcare of €650 per child is partly offset by family allowances and tax credits. A 2-bedroom at €2,200 on one €65,000 income is tight; on two professional incomes, Paris becomes one of Europe’s better-value capitals for the services it bundles.',
    transportAndMobility:
      'The Navigo pass covers Métro, RER, buses, and trams across Île-de-France for a benchmark €86 a month per adult, and employers must reimburse at least half of it — a French peculiarity that quietly improves the net position further (the figures here conservatively do not count it). A car is benchmarked at €450 a month and is a liability inside Paris itself: parking is scarce and expensive, and most single professionals are better off car-free with occasional rentals for weekends.',
    peerCityComparison:
      'Against Berlin, Paris trades a higher tax-and-contribution wedge at moderate salaries for bundled services and stronger family offsets: Berlin’s verified flagship keeps €4,004 of €80,000 (39.9% deducted) against Paris keeping €3,669 of €65,000 (32.3% deducted) — but Berlin’s benchmark warm rent is €854 (50 m² existing stock) against Paris’s €1,500, so Berlin’s monthly surplus ends well ahead of what the gross salaries suggest (€2,066 in Berlin versus roughly €983 in Paris). Against London, Paris salaries are lower in nominal terms while rents, food, and transport all price lower; the honest comparison is surplus after the full basket, not the headline salary.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'INSEE (National Institute of Statistics and Economic Studies)', url: 'https://www.insee.fr/' },
      { name: 'Direction Générale des Finances Publiques (impots.gouv.fr)', url: 'https://www.impots.gouv.fr' },
      { name: 'Service-Public.fr (French Administration)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/' },
    ],
    lastUpdated: 'December 2026',
  },
  amsterdam: {
    cityId: 'amsterdam',
    cityName: 'Amsterdam',
    countryName: 'Netherlands',
    currency: 'EUR',
    typicalSalaryContext:
      'The Dutch modal salary (modaal inkomen) sits around €44,000, and €75,000 — the worked example on this page — is an upper-middle professional wage in the Netherlands’ tech and corporate capital: senior engineers, product specialists, and finance professionals cluster between €65,000 and €95,000 in Amsterdam, well above what the same roles pay in most other Dutch cities. The expat labour market is unusually deep here, which is why the 30% ruling looms so large in local salary conversations — but the standard-basis figures on this page are the ones that apply to everyone.',
    takeHomePayAnalysis:
      'A €75,000 salary in Amsterdam nets €51,523 a year — €4,294 a month — on the standard resident basis. Box 1 income tax is softened by two credits that come straight off the tax bill: the general tax credit (algemene heffingskorting) and the labour credit (arbeidskorting), both of which phase down as income rises. The result is an effective deduction of 31.3%, well below the headline bracket rates. With the 30% ruling granted, the same salary keeps substantially more — that scenario is deliberately not the basis here. Note also that the mandatory health-insurance premium (benchmark €145 a month) is paid by you to your insurer and never appears as a payslip deduction.',
    housingMarketContext:
      'Housing is Amsterdam’s pressure point. The benchmark 1-bedroom rent is €1,850 a month, with 2-bedrooms at €2,500, in a market where the free sector (vrije sector) is small, contested, and effectively the only option for newcomers — the social sector’s income caps and waiting lists exclude most arriving professionals. At the €75,000 flagship salary, the benchmark 1-bedroom absorbs about 43% of net pay. The practical relief valves are the satellite cities on fast rail lines — Haarlem, Utrecht, Almere — where the same money rents noticeably more space.',
    everydayLivingCosts:
      'The single-adult non-housing basket runs about €1,345 a month at a moderate lifestyle, and its composition is distinctly Dutch: groceries €340, dining €230, utilities €230, internet €45, mobile €25 — and €145 of mandatory health-insurance premium (basisverzekering), which functions as a fixed monthly cost even though it is not a tax. The healthcare allowance (zorgtoeslag) rebates part of the premium at lower incomes but phases out well below €75,000. Energy contracts are the volatile line: Dutch households felt Europe’s gas-price shock directly, and the utilities benchmark assumes a post-shock contract.',
    taxConsiderations:
      'Three Dutch specifics decide real-world outcomes. First, the 30% ruling (expatregeling): a qualifying hire from abroad receives 30% of salary as a tax-free allowance for a set term, transforming the net — the Belastingdienst page linked below is the authority, and eligibility is the employer’s application, not the employee’s entitlement. Second, holiday allowance (vakantiegeld): most contracts pay 8% on top of, or folded into, the quoted gross — check which before comparing offers, because it moves the real gross by thousands. Third, the tax credits phase out with income, so each additional euro near €75,000 is taxed harder than the 31.2% average suggests.',
    singleVsFamilyContext:
      'A single earner on €75,000 keeps roughly €1,100 a month after the full benchmark basket — a solid surplus that the rent, not the tax, keeps from being larger. Families face benchmark childcare of €1,200 per child per month before the childcare benefit (kinderopvangtoeslag), which rebates a large share for working parents, and a 2-bedroom benchmark of €2,500 that pushes many households toward the satellite cities. Two professional incomes restore a strong position quickly, helped by the fact that the second income is taxed individually, not stacked on the first.',
    transportAndMobility:
      'Amsterdam is the one city on this site where the bicycle is the primary transport system: most residents cycle most trips, and the marginal cost is close to zero. Public transport (GVB plus NS rail) is benchmarked at €110 a month per adult for those who use it heavily. A car is benchmarked at €490 a month and is actively discouraged inside the canal belt — parking permits are wait-listed and expensive. For expats, the transport line is where Amsterdam quietly beats every peer city: the benchmark surplus already assumes you spend on transit, and cycling households keep that money too.',
    peerCityComparison:
      'Against Berlin, Amsterdam wins the tax comparison and loses the rent comparison: €75,000 here keeps €4,294 a month (31.3% deducted) against Berlin’s verified €4,004 from €80,000 (39.9% deducted) — yet Berlin’s €854 benchmark warm rent leaves it the larger monthly surplus (€2,066 versus roughly €1,100). Against London, Amsterdam offers a similar professional ecosystem with lower headline pay, lower tax friction for ruling-holders, and a housing shortage that rivals London’s. The deciding variable in all three cities is the same: the rent you actually sign, not the salary you negotiate.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'Statistics Netherlands (CBS)', url: 'https://www.cbs.nl/' },
      { name: 'Belastingdienst (Dutch Tax Administration)', url: 'https://www.belastingdienst.nl/' },
      { name: 'Government of the Netherlands', url: 'https://www.government.nl' },
    ],
    lastUpdated: 'December 2026',
  },
  chicago: {
    cityId: 'chicago',
    cityName: 'Chicago',
    countryName: 'United States',
    currency: 'USD',
    typicalSalaryContext:
      'Chicago’s individual median full-time income sits around $52,000, and $100,000 — the worked example on this page — is a very strong salary locally: it is the city’s long-running value proposition that a salary which merely survives in New York or San Francisco lives well here. Finance, law, consulting, healthcare, and a deep corporate-headquarters economy pay $90,000 to $150,000 for mid-to-senior professionals, while logistics and manufacturing management anchor the middle. The question Chicago answers better than any other big US city is how much lifestyle a given gross salary actually buys.',
    takeHomePayAnalysis:
      'A $100,000 salary in Chicago nets $74,367 a year — $6,197 a month. Three deductions share the payslip: federal income tax, FICA (Social Security and Medicare), and Illinois income tax at a flat 4.95% with a small personal exemption. There is no city or county wage tax — the third layer that New York City adds simply does not exist here. Total deductions are 25.6% for a single filer, so the same $100,000 keeps $290 a month more in Chicago than the verified New York figure ($5,894). Illinois’s flat structure also makes the math predictable: raises are taxed at one state rate at every level.',
    housingMarketContext:
      'The HUD FY2027 Fair Market Rent for a 1-bedroom is $1,780 a month (40th percentile gross rent including utilities, Chicago-Joliet-Naperville HUD Metro), with 2-bedrooms at $2,011. At the $100,000 flagship salary, that 1-bedroom absorbs about 29% of net pay — right at the 30% affordability line, a position no other top-tier US city on this site matches at the same salary. Lincoln Park, Logan Square, and the West Loop price above the benchmark; Pilsen, Hyde Park, and the far North Side price below it. Chicago’s housing stock is deep and varied, and unlike the coastal markets, the benchmark apartment is findable without broker fees or bidding wars in most neighborhoods.',
    everydayLivingCosts:
      'The single-adult non-housing basket runs about $1,315 a month at a moderate lifestyle: groceries $370, dining $210, utilities $180, internet $65, and mobile $65, before transport and discretionary spending. The benchmark healthcare allowance is $140 a month for employee premium share and routine out-of-pocket costs. Winter is the swing factor: heating bills in January and February can run well above the monthly average baked into the utilities benchmark, and a prudent Chicago budget annualizes utilities rather than trusting the summer bills.',
    taxConsiderations:
      'Illinois’s flat 4.95% income tax is the headline, but the full picture has two offsets. First, Chicago’s combined sales tax is among the highest in the US at over 10% — it never touches the payslip, but it taxes spending, and it is part of why the everyday basket costs what it does. Second, Illinois property taxes are steep, which matters the moment a renter becomes a buyer: the tax advantage of Chicago over New York narrows considerably for homeowners. On the payslip itself, though, the story is simple — federal, FICA, one flat state rate, done.',
    singleVsFamilyContext:
      'A single earner on $100,000 keeps roughly $3,102 a month after the full benchmark basket — the strongest surplus of any US city on this site at this salary. Families face benchmark childcare of $1,250 per child per month and a 2-bedroom benchmark of $2,011; even so, a single $100,000 income with one child in care stays workable in most neighborhoods, and dual professional incomes in Chicago reach coastal-level savings without coastal rents. The suburbs along the Metra lines trade commute time for larger homes at similar money.',
    transportAndMobility:
      'The CTA’s L trains and buses cover the city well, and the benchmark transit allowance is just $75 a month per adult — among the cheapest big-city passes in the US. A car is benchmarked at $580 a month all-in and is genuinely optional inside the city; many households run one only after moving to the suburbs. Winter driving and garage costs push real car ownership above the benchmark for those who keep a vehicle street-parked through a Chicago winter.',
    peerCityComparison:
      'Against New York, Chicago is the arithmetic winner at equal salary: the same $100,000 keeps $6,197 a month here versus $5,894 in New York, and the benchmark 1-bedroom costs $1,780 versus $2,729 (both HUD FY2027 FMR) — a combined monthly advantage of roughly $1,530 in surplus terms ($3,102 versus $1,573 after full baskets). Against Seattle, Chicago’s flat state tax costs it a few points of take-home, but its rents run lower. Chicago’s trade is not money — it is winter. On the numbers alone, it is the strongest big-city salary proposition in the United States on this site.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'US Bureau of Labor Statistics (OEWS)', url: 'https://www.bls.gov/oes/' },
      { name: 'US Department of Housing and Urban Development (HUD FMR)', url: 'https://www.huduser.gov/portal/datasets/fmr.html' },
      { name: 'Internal Revenue Service (Federal Income Tax Brackets)', url: 'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets' },
    ],
    lastUpdated: 'December 2026',
  },
  seattle: {
    cityId: 'seattle',
    cityName: 'Seattle',
    countryName: 'United States',
    currency: 'USD',
    typicalSalaryContext:
      'Seattle’s salary distribution is dominated by one industry: mid-level engineering and product roles at the large tech employers benchmark around the $130,000 worked example on this page, with senior roles running $160,000 to $200,000 in base pay before equity. Outside tech, the picture is more ordinary — healthcare, the university, and the port economy pay closer to national medians — which makes Seattle a genuinely two-tier salary city. The figures here are base-salary figures; equity compensation, which can rival salary at senior tech levels, is treated in the tax section rather than the take-home table.',
    takeHomePayAnalysis:
      'A $130,000 salary in Seattle nets $98,318 a year — $8,193 a month. Washington levies no personal income tax, so the payslip carries federal income tax and FICA, plus Washington Paid Family & Medical Leave premiums and the WA Cares premium: total deductions of 24.4% for a single filer. That is several points lighter than the same salary would bear in California or New York, and it compounds — at higher bands Seattle’s effective rate rises only with the federal brackets, because there is no state income-tax layer stacking on top.',
    housingMarketContext:
      'The HUD FY2027 Fair Market Rent for a 1-bedroom is $2,180 a month (40th percentile gross rent including utilities, Seattle-Bellevue HUD Metro), with 2-bedrooms at $2,549. At the $130,000 flagship salary, that 1-bedroom absorbs about 27% of net pay — a comfortable burden by big-city standards, reflecting that Seattle rents, while high, have not detached from tech salaries the way San Francisco’s did. Capitol Hill, Ballard, and Fremont price around the benchmark; South Lake Union and downtown price above it; the light-rail corridor south and the Eastside price differently again, with Bellevue often matching Seattle rents for a suburban product.',
    everydayLivingCosts:
      'The single-adult non-housing basket runs about $1,379 a month at a moderate lifestyle: groceries $400, dining $220, utilities $160, internet $70, and mobile $65, before transport and discretionary spending. The benchmark healthcare allowance is $145 a month. Seattle’s hydro-powered electricity is cheap and its summers are mild, so utilities run kind; groceries and dining carry the premium instead, pricing close to other west-coast metros. The basket’s quiet assumption is a tech-employer benefits package — a reader without one should treat the healthcare line as a floor, not an estimate.',
    taxConsiderations:
      'Washington’s tax structure is the mirror image of most states: no tax on wages, but a high combined sales tax (above 10% in Seattle) that taxes consumption, a state capital-gains tax on long-term gains above a high annual threshold that matters to equity-paid tech workers, and the WA Paid Family & Medical Leave and WA Cares premiums funding paid leave and long-term-care insurance. For a salary earner, the practical consequence is that take-home is simple and predictable, while the tax cost of living in Seattle shows up in prices and, for senior tech staff, in the treatment of stock gains rather than salary.',
    singleVsFamilyContext:
      'A single earner on $130,000 keeps roughly $4,634 a month after the full benchmark basket — the largest surplus on this page set, driven by the missing state tax layer. Families face benchmark childcare of $1,400 per child per month, among the highest in the US, and a 2-bedroom benchmark of $2,549; even so, one tech income supports a family in the city in a way that one income cannot in San Francisco or New York, and dual incomes in Seattle reach very high savings rates. The Eastside suburbs are the standard family trade: more space, top-rated schools, similar rents.',
    transportAndMobility:
      'Sound Transit’s light rail now links the airport, downtown, the university, and the Eastside, and the benchmark transit allowance is $99 a month per adult (ORCA). A car is benchmarked at $600 a month and remains common — Seattle’s hills, rain, and dispersed job centers push many households to keep one — but downtown and Capitol Hill residents can plausibly go car-free. Congestion, not price, is the real transport cost: cross-lake commutes at peak hours are the metro’s defining frustration.',
    peerCityComparison:
      'Against Chicago, Seattle pays more and keeps more: $130,000 here nets $8,193 a month at a 24.4% effective rate, while Chicago’s $100,000 nets $6,198 at 25.6% — but Chicago’s benchmark rent is $400 a month lower ($1,780 vs $2,180, both HUD FY2027 FMR), so the surplus gap is narrower than the salary gap. Against New York, Seattle’s cost-of-living index (83.2 on this site’s NYC = 100 scale) understates the real difference for tech workers, because the tax gap widens with income: every additional dollar in New York meets state and city brackets that simply do not exist in Washington.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'US Bureau of Labor Statistics (OEWS)', url: 'https://www.bls.gov/oes/' },
      { name: 'US Department of Housing and Urban Development (HUD FMR)', url: 'https://www.huduser.gov/portal/datasets/fmr.html' },
      { name: 'Internal Revenue Service (Federal Income Tax Brackets)', url: 'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets' },
    ],
    lastUpdated: 'December 2026',
  },
  munich: {
    cityId: 'munich',
    cityName: 'Munich',
    countryName: 'Germany',
    currency: 'EUR',
    typicalSalaryContext:
      'Munich is Germany’s high-wage outlier: the automotive, engineering, insurance, and tech employers clustered around the city pay noticeably above the national median, and a €90,000 gross salary is a realistic senior-specialist or team-lead package rather than an executive one. That headline number is where most relocation math goes wrong, though — Germany’s payroll deductions are among the heaviest in Europe, so the gap between the offer letter and the bank account is wide and worth tracing before you sign.',
    takeHomePayAnalysis:
      'On €90,000 gross as a single employee in Tax Class I with no church tax, LivWorthy’s verified engine puts net pay at €4,437 a month. Wage tax, the solidarity surcharge where it still applies, and the five social-insurance branches — pension, health, unemployment, long-term care, and accident cover — together take roughly two-fifths of gross pay. The exact split moves with your health-insurance fund’s supplementary rate and whether you pay church tax (8% of wage tax in Bavaria), so treat €4,437 as the clean single-filer baseline, not a promise for every payslip.',
    housingMarketContext:
      'Rent is Munich’s real tax. Our derived warm-rent benchmark for a 50 m² one-bedroom flat is €1,227 a month — ImmoScout24 WohnBarometer Q3 2026 asking rent of €20.20/m² cold plus €4.34/m² Nebenkosten (€24.54/m² warm) — and well-located listings inside the Mittlerer Ring regularly ask more; this is a modeled estimate built from asking rents, not an official statistic, and we label it that way. At €1,227, rent alone takes about 28% of the €4,437 net, leaving roughly €3,210 a month before food, transport, and everything else. Because heating and hot water sit inside the Nebenkosten, our basket counts electricity only (~€47) in utilities to avoid double-counting; the rest of the basket remains a modeled estimate. The practical lever is geography: S-Bahn suburbs trade a 25-minute commute for several hundred euros a month.',
    everydayLivingCosts:
      'Everyday costs in Munich run above the German average but below London or Zurich levels. Groceries benefit from Germany’s fiercely competitive discounters, while eating out, services, and childcare price like a rich city. Public transport is the quiet bargain: the Deutschlandticket model of flat-rate regional travel keeps commuting costs predictable, and most central residents do not need a car. Utilities and heating deserve a line in the budget — older Altbau flats with poor insulation can surprise newcomers in winter.',
    taxConsiderations:
      'Three Munich-specific points catch relocators. First, church tax: if you register a Catholic or Protestant affiliation, Bavaria charges 8% of your wage tax on top — deregistering is a formal step, not a payroll checkbox. Second, health insurance: above the statutory income threshold you may switch to private cover, which looks cheaper when young and can become expensive with age and family. Third, the annual tax return (Steuererklärung) is where commuting distance, home-office days, and relocation costs come back to you — employees who file routinely recover money the monthly payslip withheld.',
    singleVsFamilyContext:
      'A single earner on €90,000 lives comfortably in Munich and can save seriously if rent is controlled. For families the equation flips: two- and three-bedroom flats are scarce and priced accordingly, and while public childcare is heavily subsidized compared with the US or UK, places for under-threes are rationed by waiting lists. Dual incomes are the norm for family life inside the city; single-income families usually trade space in the suburbs for the same net pay.',
    transportAndMobility:
      'The U-Bahn, S-Bahn, tram, and bus network covers the city densely enough that car-free living is normal, and cycling infrastructure is genuinely good by German standards. The S-Bahn lines double as the housing strategy: towns along the lines to Freising, Starnberg, and Holzkirchen put cheaper rents within a half-hour ride. Driving inside the ring means parking scarcity and the low-emission zone rules; most residents keep a car only for weekends in the Alps.',
    peerCityComparison:
      'Against Berlin, Munich pays more and charges more: our verified Berlin example (€80,000 gross, €4,004 net, €854 warm rent for a 50 m² existing-stock flat) leaves a larger share of net pay untouched by rent than Munich’s €90,000 does. Munich wins on job density in engineering and automotive and on proximity to the mountains; Berlin wins on rent, space, and the ease of saving. The honest summary is that Munich is where German careers pay best, and Berlin is where German salaries stretch furthest.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'Bundesministerium der Finanzen (Lohnsteuer)', url: 'https://www.bundesfinanzministerium.de/Web/DE/Themen/Steuern/Steuerarten/Lohnsteuer/lohnsteuer.html' },
      { name: 'Destatis (Federal Statistical Office)', url: 'https://www.destatis.de/EN/Home/_node.html' },
      { name: 'Stadt München (City of Munich)', url: 'https://www.muenchen.de/en' },
      { name: 'ImmoScout24 WohnBarometer Q3 2026', url: 'https://www.immobilienscout24.de/wohnbarometer.html' },
    ],
    lastUpdated: 'December 2026',
  },
  madrid: {
    cityId: 'madrid',
    cityName: 'Madrid',
    countryName: 'Spain',
    currency: 'EUR',
    typicalSalaryContext:
      'A €50,000 gross salary in Madrid is a solid professional package — above the Spanish median, typical of experienced roles in tech, consulting, finance, and the headquarters economy the capital concentrates. Spain’s pay structure has one quirk newcomers miss: many contracts split salary into 14 payments (pagas extra in summer and December) instead of 12, so the monthly figure on the payslip depends on which structure you signed. The annual math is identical; the monthly cash flow is not.',
    takeHomePayAnalysis:
      'On €50,000 gross, LivWorthy’s verified IRPF engine — state scale plus the Community of Madrid’s regional scale, which is among the lowest in Spain — puts net pay at €3,015.85 a month across 12 payments. Social-security contributions come off first, then IRPF withholding, which your employer adjusts through the year. Madrid’s regional rates are a genuine advantage: the same salary nets measurably more here than in Catalonia, because each autonomous community sets its own half of the income-tax scale.',
    housingMarketContext:
      'Our derived benchmark for a 50 m² one-bedroom flat in Madrid is €1,170 a month — idealista’s September 2026 average asking rent of €23.4/m² applied to 50 m² (Tier 2/derived, via frankly.es; asking rents, not achieved, and the per-m² average is skewed by small units). It is a modeled estimate, not an official statistic, and central neighborhoods like Malasaña, Chamberí, and Salamanca ask well above it while outer districts and metro-line suburbs ask less. At €1,170, rent takes about 39% of the €3,015.85 net, leaving roughly €1,846 a month for everything else. The rest of the basket remains a modeled estimate. Madrid’s rental market moves fast and landlords commonly ask for proof of income around three times the rent, so the payslip math matters at signing, not just at budgeting.',
    everydayLivingCosts:
      'Madrid is kind to everyday budgets by Western-European capital standards. Groceries, markets, and the menú del día lunch culture keep food costs moderate, and the metro is cheap, frequent, and air-conditioned. Utilities need respect in summer — air conditioning through July and August is close to non-negotiable — and private health insurance is a common top-up even though public healthcare is universal and good. The overall basket is why Madrid salaries, lower than northern-European ones, often leave comparable monthly savings.',
    taxConsiderations:
      'Two Madrid-specific points. First, the regional IRPF scale: Madrid has repeatedly cut its half of income tax and abolished wealth tax for most residents, which is a deliberate policy of attracting earners — the Beckham Law special regime for inbound workers can go further for qualifying arrivals, taxing Spanish-source income at a flat rate for six years. Second, the annual Renta return each spring is where withholding and reality are reconciled; employees with one employer and simple finances often have nothing to file, but anyone with rental income, investments, or a mid-year move should expect to.',
    singleVsFamilyContext:
      'A single professional on €50,000 lives well in Madrid — central-ish rent, eating out, and still saving. Families feel the step up to three-bedroom flats in school-catchment neighborhoods, and private or concertado schooling is a common budget line even with good public options. Childcare for under-threes is largely private and priced accordingly, though grandparents and the city’s late, family-oriented rhythm soften what the spreadsheet shows.',
    transportAndMobility:
      'The Metro de Madrid is one of Europe’s best-value networks: 12 lines, long operating hours, and a monthly travel pass that makes car-free living the default inside the M-30 ring. Cercanías commuter rail extends the housing map to towns like Alcalá, Getafe, and Pozuelo at lower rents. Driving in the center means low-emission-zone restrictions and scarce parking; most residents who own cars keep them for weekend escapes to the Sierra.',
    peerCityComparison:
      'Against Paris, Madrid pays less and costs much less: our verified Paris example (€65,000 gross, €3,669.11 net) leaves a higher net but faces Paris rents, while Madrid’s €50,000 leaves €3,015.85 against a derived €1,170 one-bedroom (50 m² at Sep 2026 asking average). The savings gap is narrower than the salary gap, and Madrid adds roughly 300 days of sun. Against Barcelona, Madrid’s regional tax scale and larger corporate job market are the structural advantages; Barcelona counters with the sea.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'Agencia Tributaria (IRPF)', url: 'https://sede.agenciatributaria.gob.es/Sede/en_gb/irpf.html' },
      { name: 'Instituto Nacional de Estadística (INE)', url: 'https://www.ine.es/en/' },
      { name: 'Comunidad de Madrid', url: 'https://www.comunidad.madrid/en' },
      { name: 'idealista asking rents via frankly.es (Sep 2026)', url: 'https://frankly.es/guides/how-much-is-rent-in-madrid-by-district-2026' },
    ],
    lastUpdated: 'December 2026',
  },
  tokyo: {
    cityId: 'tokyo',
    cityName: 'Tokyo',
    countryName: 'Japan',
    currency: 'JPY',
    typicalSalaryContext:
      'A ¥12,000,000 salary in Tokyo is a strong professional package — senior engineer, manager, or specialist level at a multinational or a top domestic firm, well above the national average. Japanese compensation often includes twice-yearly bonuses folded into the annual figure, so the first question on any offer is how much of the ¥12 million is base salary and how much is bonus. The take-home math below treats it as annual employment income either way; the monthly rhythm depends on that split.',
    takeHomePayAnalysis:
      'On ¥12,000,000, LivWorthy’s verified engine — National Tax Agency income-tax scale with the reconstruction surtax, roughly 10% resident tax, and social insurance on official grade tables — puts net pay at ¥713,483 a month. Social insurance is the heavy line: health, pension, employment, and long-term-care premiums together rival the income tax itself. Resident tax also arrives with a lag, billed on the previous year’s income, which is why second-year payslips in Japan feel smaller than first-year ones.',
    housingMarketContext:
      'Our modeled benchmark for a one-bedroom apartment in Tokyo is ¥150,000 a month — a modeled estimate, not an official statistic; central wards ask far more and the commuter belt far less. At ¥150,000, rent takes about 21% of the ¥713,483 net, leaving roughly ¥563,483 a month — a healthier rent share than most global capitals offer at this salary. The upfront costs are the shock instead: key money, deposit, agency fee, and guarantor fees can total four to six months of rent before you move in.',
    everydayLivingCosts:
      'Tokyo’s everyday costs reward local habits. Groceries are reasonable if you cook Japanese; imported food is where budgets leak. Convenience-store and set-meal eating is cheap and good, transit is priced by distance and usually reimbursed by employers, and national health insurance keeps medical costs predictable at a 30% co-pay. Utilities swing with the seasons — summer cooling and winter heating in lightly insulated apartments both show up on the bill.',
    taxConsiderations:
      'Three Japan-specific points. First, the year-end adjustment (nenmatsu chosei) run by your employer settles most employees’ income tax without a personal return — but only if you submit the deduction forms for insurance premiums and dependents on time. Second, the furusato nozei hometown-tax donation system lets residents redirect part of their resident tax to municipalities in exchange for gifts; at ¥12 million the eligible amount is large enough to matter. Third, US citizens should note that Japan’s taxes are creditable against US liability, but the filing obligation never goes away.',
    singleVsFamilyContext:
      'A single earner on ¥12,000,000 lives very comfortably in Tokyo and can save aggressively. Families face the step up to larger apartments — genuinely spacious family housing inside the Yamanote line is expensive — and international school tuition, if chosen, is the single biggest budget line after rent. Public schools and subsidized childcare are good and inexpensive, so families who go local keep far more of the salary than families who replicate an expat package privately.',
    transportAndMobility:
      'Tokyo’s rail network is the city’s financial superpower: it makes a huge radius of cheaper housing practical, employers typically reimburse the commute pass, and owning a car inside the 23 wards is an expensive hobby rather than a need. The housing strategy follows the lines — a station 30 minutes out on a fast line often beats a closer station on a slow one. Bicycles handle the last mile for most residents.',
    peerCityComparison:
      'Against Seoul, Tokyo’s ¥12,000,000 leaves ¥713,483 a month with a modeled ¥150,000 one-bedroom — about 21% of net. Seoul’s verified example (₩60,000,000 gross, ₩4,141,245 net) faces a modeled ₩1,200,000 one-bedroom, a heavier rent share. Tokyo wins on rent discipline at the top end and on transit; Seoul counters with lower everyday prices and larger apartments for the money. Both punish newcomers who budget from the gross figure alone.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'National Tax Agency (NTA)', url: 'https://www.nta.go.jp/english/' },
      { name: 'Statistics Bureau of Japan', url: 'https://www.stat.go.jp/english/' },
      { name: 'Tokyo Metropolitan Government', url: 'https://www.metro.tokyo.lg.jp/english/' },
    ],
    lastUpdated: 'December 2026',
  },
  helsinki: {
    cityId: 'helsinki',
    cityName: 'Helsinki',
    countryName: 'Finland',
    currency: 'EUR',
    typicalSalaryContext:
      'A €48,000 gross salary in Helsinki is a solid mid-career professional package — around the capital region’s typical full-time earnings, common in tech, engineering, healthcare, and the public sector. Finland’s pay transparency and collective agreements compress salary bands compared with the US or UK, so €48,000 is less a negotiating trophy and more a recognizable rung. What matters is what the Finnish system takes, and what it gives back.',
    takeHomePayAnalysis:
      'On €48,000, LivWorthy’s verified engine — Vero state scale, Helsinki municipal tax, TyEL pension and unemployment contributions, and no church tax — puts net pay at €3,001.65 a month. Finland’s deductions are heavy by design, and the honest way to read them is as pre-paid services: healthcare, education, childcare subsidies, and pension accrual are inside that number. If you belong to the Evangelical Lutheran Church, church tax comes on top; many residents opt out, and the baseline here assumes you have.',
    housingMarketContext:
      'Helsinki rent is the friendliest of any Nordic capital. Our benchmark one-bedroom rent is €1,020 a month, sourced from Statistics Finland rent data — about 34% of the €3,001.65 net, leaving roughly €1,982 a month. The city’s housing mix helps: a large stock of well-built apartment blocks, transparent rental listings, and no key-money culture. Central districts like Kallio and Punavuori price above the benchmark; metro and tram suburbs price below it with short commutes.',
    everydayLivingCosts:
      'Everyday Finland is expensive in the supermarket and cheap almost everywhere else. Groceries and eating out carry Nordic prices and 25.5% VAT on most goods, while public transport, libraries, sports facilities, and healthcare are subsidized to the point of feeling free. Heating is district-supplied and bundled into housing costs rather than metered painfully, which removes the winter utility shock newcomers fear. The basket balances: you pay at the checkout and save on services.',
    taxConsiderations:
      'Three Finland-specific points. First, municipal tax is set by your home municipality, so moving between Helsinki, Espoo, and Vantaa genuinely changes your payslip — our engine holds rates for 30 municipalities. Second, the tax card (verokortti) withholding percentage is yours to adjust in the MyTax service; a card set too low creates a back-tax bill, too high an interest-free loan to the state. Third, inbound specialists may qualify for the flat-rate source-tax regime for key employees, which can beat the progressive scale at higher salaries.',
    singleVsFamilyContext:
      'A single earner on €48,000 lives comfortably in Helsinki and saves steadily. Families are where Finland’s model shows: subsidized early-childhood education with capped fees, child benefits, and parental-leave allowances mean the second and third bedrooms cost more than childcare does. A family on one €48,000 income is viable in a way it simply is not in London or New York; dual incomes reach high savings rates quickly.',
    transportAndMobility:
      'HSL’s integrated metro, tram, bus, and commuter-rail network covers the capital region on one ticket, and cycling infrastructure is maintained through winter. Most central residents do not own cars; the benchmark transport line is a monthly HSL pass rather than a car payment. The metro line west and the Ring Rail line north are the housing corridors where rent drops fastest per minute of commute.',
    peerCityComparison:
      'Against Berlin, Helsinki’s €48,000 leaves €3,001.65 against a €1,020 benchmark rent, while Berlin’s verified €80,000 example leaves €4,004 against €854 warm rent — Berlin wins on raw surplus, Helsinki on services, safety, and family economics. Against Stockholm and Copenhagen, Helsinki is the affordable Nordic capital: lower rents, similar service quality, and salaries that go further than the gross comparison suggests.',
    dataProvenance: 'DERIVED',
    primarySources: [
      { name: 'Vero (Finnish Tax Administration)', url: 'https://www.vero.fi/en/' },
      { name: 'Statistics Finland', url: 'https://stat.fi/en' },
      { name: 'HSL (Helsinki Regional Transport)', url: 'https://www.hsl.fi/en' },
    ],
    lastUpdated: 'December 2026',
  },
};

export function renderCityEditorialHtml(cityId: string): string {
  const profile = VERIFIED_CITY_EDITORIAL[cityId];
  if (!profile) return '';

  return `
    <div class="mt-8 space-y-8">
      <!-- Section 1: Typical Salary Context -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Typical Salary &amp; Local Earnings Context in ${profile.cityName}</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.typicalSalaryContext}
        </p>
      </section>

      <!-- Section 2: Statutory Take-Home Pay Analysis -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Estimated Net Take-Home Pay &amp; Statutory Retention</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.takeHomePayAnalysis}
        </p>
      </section>

      <!-- Section 3: Housing Pressure & Rent-to-Income -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Housing Pressure &amp; Fair Market Rent Benchmarks</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.housingMarketContext}
        </p>
      </section>

      <!-- Section 4: Everyday Living Costs & Utilities -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Everyday Cost Profile: Groceries, Utilities &amp; Connectivity</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.everydayLivingCosts}
        </p>
      </section>

      <!-- Section 5: Tax Considerations -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Jurisdictional Tax Considerations &amp; Levies</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.taxConsiderations}
        </p>
      </section>

      <!-- Section 6: Single vs Family Context -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Household Budget Variation: Single Professional vs. Family</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.singleVsFamilyContext}
        </p>
      </section>

      <!-- Section 7: Transit & Commute -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Urban Mobility, Commuting &amp; Transit Infrastructure</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.transportAndMobility}
        </p>
      </section>

      <!-- Section 8: Peer Comparison -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Purchasing Power &amp; Peer Metropolitan Comparison</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.peerCityComparison}
        </p>
      </section>

      ${renderCityAfterTaxHtml(cityId)}

      <!-- Section 9: Data Provenance & Freshness -->
      <section class="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
        <div class="flex items-center justify-between">
          <span class="font-bold text-slate-900">Data Provenance:</span>
          <span class="px-2 py-0.5 rounded font-bold bg-slate-200 text-slate-800">${profile.dataProvenance === 'DERIVED' ? 'DERIVED / MODELED ESTIMATE' : profile.dataProvenance}</span>
        </div>
        <div>
          <span class="font-semibold text-slate-700">Primary Official Sources:</span>
          <span class="text-slate-600">${profile.primarySources.map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="underline decoration-slate-300 underline-offset-2 hover:text-teal-700">${s.name}</a>`).join(', ')}</span>
        </div>
        <div class="text-slate-500">
          Last reviewed: ${profile.lastUpdated} • Methodology: Statutory tax tables for tax figures; salary, rent and everyday-cost ranges are LivWorthy modeled estimates unless a source is named inline.
        </div>
      </section>
    </div>
  `;
}
