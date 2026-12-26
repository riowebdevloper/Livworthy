import { CurrencyCode } from '../types/money';

export interface SalaryGuide {
  slug: string;
  title: string;
  cityId: string;
  countryId: string;
  regionId?: string;
  salaryMajor: number;
  currency: CurrencyCode;
  headlineSummary: string;
  lifestyleContext: string;
  benchmarkContext: string;
  /** Extra English-only worked breakdown (26 Dec 2026 thin-guide
   * enrichment). Figures are the guide's own verified numbers, the tax
   * engine's published slabs, or plain arithmetic on them. Rendered
   * only on the English guide page, never on localized versions. */
  deepDive?: {
    heading: string;
    paragraphs: string[];
  };
}

export const SALARY_GUIDES: Record<string, SalaryGuide> = {
  // ==========================================
  // UNITED STATES
  // ==========================================
  'nyc-100k': {
    slug: 'nyc-100k',
    title: 'Is $100K a Good Salary in New York City?',
    cityId: 'nyc',
    countryId: 'US',
    regionId: 'US-NY',
    salaryMajor: 100_000,
    currency: 'USD',
    headlineSummary: 'For a single earner living independently in a typical 1-bedroom apartment, $100,000 is a viable, moderate salary in New York City.',
    lifestyleContext: 'Yields $5,894/month ($70,734/year) in net take-home pay after federal, NY State, and NYC resident income taxes (29.3% effective rate). After baseline housing ($2,729/mo HUD FY2027 Fair Market Rent), food, and transit, you retain ~$1,573/month in uncommitted discretionary savings.',
    benchmarkContext: 'Exceeds the median individual worker earnings in NYC (~$65,000) while positioning earners comfortably above essential baseline expenses.',
  },
  'nyc-150k': {
    slug: 'nyc-150k',
    title: 'Is $150K a Good Salary in New York City?',
    cityId: 'nyc',
    countryId: 'US',
    regionId: 'US-NY',
    salaryMajor: 150_000,
    currency: 'USD',
    headlineSummary: 'At $150,000, a single professional can live comfortably in prime Manhattan, Brooklyn, or Queens neighborhoods while saving aggressively.',
    lifestyleContext: 'Delivers $8,341/month ($100,089/year) in net take-home pay under 2026 statutory tax law (33.3% total deductions incl. NY Paid Family Leave, after the NYC school tax credit). After a 1-bedroom apartment ($2,729 HUD FY2027 FMR to $3,250 prime), monthly uncommitted cash flow exceeds $2,500 for investing and leisure.',
    benchmarkContext: 'Places an earner in the top 15% of individual income earners in the NYC metro area.',
  },
  'sf-150k': {
    slug: 'sf-150k',
    title: 'Is $150K a Good Salary in San Francisco?',
    cityId: 'sf',
    countryId: 'US',
    regionId: 'US-CA',
    salaryMajor: 150_000,
    currency: 'USD',
    headlineSummary: 'In the high-cost San Francisco Bay Area, $150,000 provides a comfortable living standard for single professionals.',
    lifestyleContext: 'Yields roughly $8,491/month after federal tax, FICA, California state tax and CA SDI (32.1% total deductions). After benchmark rent (HUD FY2027 1-bedroom FMR $3,003/mo, gross incl. utilities) and tech hub living costs, monthly surplus remains strong (~$4,000/mo on the benchmark basket).',
    benchmarkContext: 'Aligned with mid-level tech compensation while well above the citywide individual median.',
  },
  'sf-200k': {
    slug: 'sf-200k',
    title: 'Is $200K a Good Salary in San Francisco?',
    cityId: 'sf',
    countryId: 'US',
    regionId: 'US-CA',
    salaryMajor: 200_000,
    currency: 'USD',
    headlineSummary: '$200,000 is an upper-tier income in San Francisco, enabling high 401(k) funding, luxury housing, and substantial disposable wealth creation.',
    lifestyleContext: 'Generates ~$11,181/month in statutory take-home pay (32.9% effective rate). Easily accommodates modern rentals ($3,003 HUD FY2027 1-bedroom FMR to $3,800/mo prime) with over $5,000/month left for investing and wealth building.',
    benchmarkContext: 'Common for senior engineering, legal, or product management roles in Silicon Valley and SF.',
  },
  'austin-100k': {
    slug: 'austin-100k',
    title: 'Is $100K a Good Salary in Austin?',
    cityId: 'austin',
    countryId: 'US',
    regionId: 'US-TX',
    salaryMajor: 100_000,
    currency: 'USD',
    headlineSummary: 'Benefiting from 0% Texas state personal income tax, $100,000 goes substantially further in Austin than in coastal metros.',
    lifestyleContext: 'Delivers approximately $6,598/month in net pay (20.8% effective tax rate). With HUD FY2027 1-bedroom Fair Market Rent at $1,530/mo, single professionals retain over $3,700/month in surplus savings on the benchmark basket.',
    benchmarkContext: 'Far above the Austin median worker income (~$56,000), offering an enviable balance of tech-hub career growth and affordability.',
  },
  'chicago-100k': {
    slug: 'chicago-100k',
    title: 'Is $100K a Good Salary in Chicago?',
    cityId: 'chicago',
    countryId: 'US',
    regionId: 'US-IL',
    salaryMajor: 100_000,
    currency: 'USD',
    headlineSummary: '$100,000 is a very strong salary in Chicago, providing access to premier neighborhoods like Lincoln Park or West Loop.',
    lifestyleContext: 'Yields ~$6,197/month net after federal and Illinois flat (4.95%) tax (25.6% effective rate). After rent (HUD FY2027 1-bedroom FMR $1,780/mo) and CTA transit, monthly savings comfortably top $3,000 (~$3,100 on the benchmark basket).',
    benchmarkContext: 'Well above the Chicago individual median full-time income (~$52,000).',
  },
  'seattle-130k': {
    slug: 'seattle-130k',
    title: 'Is $130K a Good Salary in Seattle?',
    cityId: 'seattle',
    countryId: 'US',
    regionId: 'US-WA',
    salaryMajor: 130_000,
    currency: 'USD',
    headlineSummary: 'With no Washington state personal income tax, $130,000 provides high take-home power in the Pacific Northwest tech capital.',
    lifestyleContext: 'Retains ~$8,193/month in net income (24.4% total deductions; 0% WA state personal income tax, but WA PFML + WA Cares premiums apply). Even after benchmark 1-bedroom rent (HUD FY2027 FMR $2,180/mo), single earners have over $4,600 in monthly disposable income on the benchmark basket.',
    benchmarkContext: 'Sits near mid-level engineering benchmarks across Microsoft and Amazon ecosystems.',
  },
  'la-120k': {
    slug: 'la-120k',
    title: 'Is $120K a Good Salary in Los Angeles?',
    cityId: 'la',
    countryId: 'US',
    regionId: 'US-CA',
    salaryMajor: 120_000,
    currency: 'USD',
    headlineSummary: '$120,000 enables a comfortable lifestyle in Southern California, though car ownership and housing choices require conscious budgeting.',
    lifestyleContext: 'Produces ~$7,161/month in net pay after California progressive tax brackets (28.4% effective rate). After rent (HUD FY2027 1-bedroom FMR $2,402/mo) and auto expenses, savings total ~$3,400/mo on the benchmark basket.',
    benchmarkContext: 'Outpaces the LA county individual median wage (~$49,000) by more than 2x.',
  },
  'boston-110k': {
    slug: 'boston-110k',
    title: 'Is $110K a Good Salary in Boston?',
    cityId: 'boston',
    countryId: 'US',
    regionId: 'US-MA',
    salaryMajor: 110_000,
    currency: 'USD',
    headlineSummary: '$110,000 provides financial security in Boston\'s biotech, higher-ed, and financial hub.',
    lifestyleContext: 'Delivers ~$6,702/month net under Massachusetts 5% flat income tax plus MA PFML (26.9% total deductions). After rent (HUD FY2027 1-bedroom FMR $2,518/mo) and MBTA costs, monthly discretionary buffer is ~$2,700 on the benchmark basket.',
    benchmarkContext: 'Strong professional wage exceeding the metro area median earner by roughly 45%.',
  },
  'miami-90k': {
    slug: 'miami-90k',
    title: 'Is $90K a Good Salary in Miami?',
    cityId: 'miami',
    countryId: 'US',
    regionId: 'US-FL',
    salaryMajor: 90_000,
    currency: 'USD',
    headlineSummary: 'With 0% Florida state income tax, $90,000 is a solid compensation tier in South Florida.',
    lifestyleContext: 'Takes home ~$6,012/month net (19.8% effective rate with 0% Florida state income tax). With benchmark rent at HUD FY2027 1-bedroom FMR $2,121/mo, single professionals retain ~$2,500/month in savings on the benchmark basket.',
    benchmarkContext: 'Comfortably above the Miami-Dade median household wage.',
  },

  // ==========================================
  // UNITED KINGDOM
  // ==========================================
  'london-75k': {
    slug: 'london-75k',
    title: 'Is £75K a Good Salary in London?',
    cityId: 'london',
    countryId: 'GB',
    regionId: 'GB-ENG',
    salaryMajor: 75_000,
    currency: 'GBP',
    headlineSummary: 'A £75,000 annual salary puts you in the top 10% of individual income earners in London.',
    lifestyleContext: 'Results in approximately £4,505/month (£54,057/year) net pay under HMRC PAYE and NI Class 1 (27.9% effective tax rate). After the ONS London-wide average 1-bedroom rent (£1,774/month, Oct 2026; new lets typically cost more) and the benchmark living basket (£1,270, incl. TfL transit and typical council tax), discretionary savings average ~£1,461/month.',
    benchmarkContext: 'More than 70% higher than the London median full-time wage (~£44,000), affording good financial flexibility.',
  },
  'london-100k': {
    slug: 'london-100k',
    title: 'Is £100K a Good Salary in London?',
    cityId: 'london',
    countryId: 'GB',
    regionId: 'GB-ENG',
    salaryMajor: 100_000,
    currency: 'GBP',
    headlineSummary: 'Crossing the six-figure £100,000 milestone places an individual in the top 4% of UK taxpayers.',
    lifestyleContext: 'Generates £5,713/month (£68,557/year) net take-home under HMRC PAYE and NI Class 1 (31.4% effective tax rate). Affords central housing and over £2,500/mo in savings before the personal allowance taper begins above £100k.',
    benchmarkContext: 'Benchmark compensation for senior bankers, corporate solicitors, and lead tech architects.',
  },
  'manchester-50k': {
    slug: 'manchester-50k',
    title: 'Is £50K a Good Salary in Manchester?',
    cityId: 'manchester',
    countryId: 'GB',
    regionId: 'GB-ENG',
    salaryMajor: 50_000,
    currency: 'GBP',
    headlineSummary: '£50,000 provides an excellent, high-comfort standard of living in the North West of England.',
    lifestyleContext: 'Net pay is ~£3,293/month (21.0% effective tax rate). With modern 1-bedroom apartments costing ~£1,150/mo, earners retain ~£1,210/mo in uncommitted cash flow.',
    benchmarkContext: 'Significantly higher than the Greater Manchester median salary (~£33,000).',
  },
  'birmingham-45k': {
    slug: 'birmingham-45k',
    title: 'Is £45K a Good Salary in Birmingham?',
    cityId: 'birmingham',
    countryId: 'GB',
    regionId: 'GB-ENG',
    salaryMajor: 45_000,
    currency: 'GBP',
    headlineSummary: '£45,000 is an enviable salary in the West Midlands, offering high purchasing power.',
    lifestyleContext: 'Takes home ~£2,993/month (20.2% effective tax rate). With city-centre rents around £1,050/mo, earners enjoy strong leisure spending and savings exceeding £1,040/month.',
    benchmarkContext: 'Well above the regional full-time median (~£31,500).',
  },
  'edinburgh-55k': {
    slug: 'edinburgh-55k',
    title: 'Is £55K a Good Salary in Edinburgh?',
    cityId: 'edinburgh',
    countryId: 'GB',
    regionId: 'GB-SCT',
    salaryMajor: 55_000,
    currency: 'GBP',
    headlineSummary: '£55,000 is an upper-middle income in Scotland\'s financial and legal capital.',
    lifestyleContext: 'Delivers ~£3,397/month under Scottish Income Tax bands (25.9% effective rate). After New Town or Leith rent (~£1,250) and Edinburgh living costs, monthly savings average ~£1,160.',
    benchmarkContext: 'Comfortably outpaces the Scottish median earnings (~£34,000).',
  },

  // ==========================================
  // UNITED ARAB EMIRATES
  // ==========================================
  'dubai-300k': {
    slug: 'dubai-300k',
    title: 'Is 300K AED a Good Salary in Dubai?',
    cityId: 'dubai',
    countryId: 'AE',
    regionId: 'AE-DXB',
    salaryMajor: 300_000,
    currency: 'AED',
    headlineSummary: 'With 0% statutory personal income tax on employment income, 300,000 AED/year (25,000 AED/month) offers an exceptional quality of life in Dubai.',
    lifestyleContext: 'Monthly gross of 25,000 AED is fully received with 0% payroll tax deductions. After Marina 1-bedroom rent (AED 7,292 Ejari median, Dec 2025-Nov 2026) and the full benchmark living basket, monthly uncommitted savings average about AED 9,108.',
    benchmarkContext: 'Represents a senior managerial or professional tier package in the UAE corporate world.',
  },
  'dubai-500k': {
    slug: 'dubai-500k',
    title: 'Is 500K AED a Good Salary in Dubai?',
    cityId: 'dubai',
    countryId: 'AE',
    regionId: 'AE-DXB',
    salaryMajor: 500_000,
    currency: 'AED',
    headlineSummary: '500,000 AED/year (~41,667 AED/month tax-free) is an elite executive compensation package in the Gulf region.',
    lifestyleContext: 'Allows luxury villa or Downtown penthouse living (12,000–15,000 AED/mo), private school tuition, premium travel, and monthly savings surpassing 25,000 AED.',
    benchmarkContext: 'Director, VP, and specialized consulting compensation tier.',
  },
  'abudhabi-350k': {
    slug: 'abudhabi-350k',
    title: 'Is 350K AED a Good Salary in Abu Dhabi?',
    cityId: 'abudhabi',
    countryId: 'AE',
    regionId: 'AE-AUH',
    salaryMajor: 350_000,
    currency: 'AED',
    headlineSummary: 'At ~29,167 AED/month completely tax-free, 350,000 AED enables upper-echelon living in the UAE capital.',
    lifestyleContext: 'Rental apartments on Al Reem Island or Saadiyat cost ~5,500–8,000 AED/month, leaving over 19,000 AED/month in discretionary wealth accumulation.',
    benchmarkContext: 'Common for senior government advisory, energy sector, and aviation professionals.',
  },

  // ==========================================
  // SAUDI ARABIA
  // ==========================================
  'riyadh-300k': {
    slug: 'riyadh-300k',
    title: 'Is SAR 300K a Good Salary in Riyadh?',
    cityId: 'riyadh',
    countryId: 'SA',
    regionId: 'SA-RIY',
    salaryMajor: 300_000,
    currency: 'SAR',
    headlineSummary: 'With 0% personal income tax, SAR 300,000/year (SAR 25,000/month) is a strong professional salary in Riyadh — and rent takes a far smaller bite than in Dubai.',
    lifestyleContext: 'Yields the full SAR 25,000/month (SAR 300,000/year) in net take-home pay: the verified ZATCA engine applies 0% income tax on salaries and 0% employee payroll deductions for expatriate employees. Saudi nationals pay GOSI employee contributions (roughly 10% of contributory wages, capped) — at SAR 300,000 that is roughly SAR 30,000 a year less in cash take-home, which this expatriate-basis figure does not model. After the benchmark basket — 1-bedroom rent (SAR 4,366/mo, Numbeo city-centre average), utilities, groceries, dining, a car, and everyday spending totalling ~SAR 9,826/month — you retain ~SAR 15,174/month in uncommitted savings.',
    benchmarkContext: 'Riyadh’s cost-of-living index is 58.4 (NYC = 100), and benchmark rent absorbs just 17.5% of net pay versus 28.8% for the equivalent Dubai flagship package.',
  },

  // ==========================================
  // CANADA
  // ==========================================
  'toronto-100k': {
    slug: 'toronto-100k',
    title: 'Is CA$100K a Good Salary in Toronto?',
    cityId: 'toronto',
    countryId: 'CA',
    regionId: 'CA-ON',
    salaryMajor: 100_000,
    currency: 'CAD',
    headlineSummary: 'CA$100,000 is a solid above-average milestone in the Greater Toronto Area.',
    lifestyleContext: 'Delivers approximately CA$6,184/month take-home (CA$74,206/year, 25.8% effective rate) under CRA federal and Ontario tax tables plus CPP/EI. After a new 1-bedroom condo lease (~CA$2,382, TRREB Q3 2026) and living costs, single earners retain ~CA$2,056/month in savings.',
    benchmarkContext: 'Sits substantially above Ontario median individual income (~CA$58,000), though homeownership requires dual income.',
  },
  'vancouver-100k': {
    slug: 'vancouver-100k',
    title: 'Is CA$100K a Good Salary in Vancouver?',
    cityId: 'vancouver',
    countryId: 'CA',
    regionId: 'CA-BC',
    salaryMajor: 100_000,
    currency: 'CAD',
    headlineSummary: 'CA$100,000 affords a comfortable lifestyle in British Columbia, though high housing costs require careful budgeting.',
    lifestyleContext: 'Net pay is ~CA$6,281/month (24.6% effective deductions) under federal and BC provincial tax. After benchmark rent (CMHC Oct 2026 average CA$2,075/mo for turned-over purpose-built units; prime Downtown/Kitsilano leases price higher) and the benchmark basket, monthly savings average ~CA$2,800.',
    benchmarkContext: 'Surpasses the Vancouver full-time median income (~CA$61,000).',
  },
  'calgary-90k': {
    slug: 'calgary-90k',
    title: 'Is CA$90K a Good Salary in Calgary?',
    cityId: 'calgary',
    countryId: 'CA',
    regionId: 'CA-AB',
    salaryMajor: 90_000,
    currency: 'CAD',
    headlineSummary: 'Benefiting from Alberta\'s low provincial tax and reasonable housing, CA$90,000 yields exceptional purchasing power.',
    lifestyleContext: 'Net monthly pay is ~CA$5,626 (25.0% effective deductions). With 1-bedroom apartments renting for ~CA$1,750, single professionals retain over CA$2,330/month in net savings on the benchmark basket.',
    benchmarkContext: 'Above Calgary median earnings, providing superior disposable income compared to Toronto or Vancouver.',
  },

  // ==========================================
  // AUSTRALIA
  // ==========================================
  'sydney-120k': {
    slug: 'sydney-120k',
    title: 'Is A$120K a Good Salary in Sydney?',
    cityId: 'sydney',
    countryId: 'AU',
    regionId: 'AU-NSW',
    salaryMajor: 120_000,
    currency: 'AUD',
    headlineSummary: 'A$120,000 is an upper-middle income in Australia, offering solid financial comfort in Sydney.',
    lifestyleContext: 'Generates A$7,590/month (A$91,080/year, 24.1% effective rate) net after ATO income tax (A$26,520/year) and Medicare levy (A$2,400/year), plus 12% mandatory superannuation (A$14,400/year) paid by employers. After median new-lease rent (~A$3,033/mo, NSW DCJ Apr-Jun 2026) and living costs, monthly surplus is ~A$2,457.',
    benchmarkContext: 'Significantly higher than national full-time average wage (~A$85,000).',
  },
  'melbourne-100k': {
    slug: 'melbourne-100k',
    title: 'Is A$100K a Good Salary in Melbourne?',
    cityId: 'melbourne',
    countryId: 'AU',
    regionId: 'AU-VIC',
    salaryMajor: 100_000,
    currency: 'AUD',
    headlineSummary: 'A$100,000 provides a great balance of cultural lifestyle, dining, and savings in Victoria\'s capital.',
    lifestyleContext: 'Net take-home is ~A$6,457/month (22.5% effective deductions). With benchmark rent at A$2,253/month (Homes Victoria median new lettings, Jun qtr 2026), single earners save over A$2,800/month on the benchmark basket.',
    benchmarkContext: 'Exceeds the Victorian median wage by over 25%.',
  },

  // ==========================================
  // GERMANY
  // ==========================================
  'berlin-80k': {
    slug: 'berlin-80k',
    title: 'Is €80K a Good Salary in Berlin?',
    cityId: 'berlin',
    countryId: 'DE',
    regionId: 'DE-BE',
    salaryMajor: 80_000,
    currency: 'EUR',
    headlineSummary: '€80,000 per year is an excellent upper-tier professional salary in Berlin.',
    lifestyleContext: 'Produces €4,004/month (€48,049/year) net under Tax Class 1 after German wage tax (€15,694/year) and social contributions (€16,257/year) (39.9% effective rate). With Berlin warm rent (~€854/month for 50 m² existing stock at Q3 2026 asking rents; new-build runs ~€1,220) and essentials (€1,084/month), savings reach ~€2,066/month.',
    benchmarkContext: 'Far above the Berlin median wage (~€46,000), offering high purchasing power and cultural lifestyle flexibility.',
  },
  'munich-90k': {
    slug: 'munich-90k',
    title: 'Is €90K a Good Salary in Munich?',
    cityId: 'munich',
    countryId: 'DE',
    regionId: 'DE-BY',
    salaryMajor: 90_000,
    currency: 'EUR',
    headlineSummary: '€90,000 is a competitive senior salary in Germany\'s wealthiest major city and industrial center.',
    lifestyleContext: 'Yields ~€4,437/month net (40.8% effective deductions incl. statutory social insurance, Steuerklasse I). With Munich derived warm rent (~€1,227 for a 50 m² 1-bedroom flat, ImmoScout24 Q3 2026 asking + Nebenkosten) and everyday costs, monthly discretionary savings reach ~€2,220 on the benchmark basket.',
    benchmarkContext: 'Matches senior engineering and corporate consulting benchmarks in Bavaria.',
  },

  // ==========================================
  // FRANCE
  // ==========================================
  'paris-65k': {
    slug: 'paris-65k',
    title: 'Is €65K a Good Salary in Paris?',
    cityId: 'paris',
    countryId: 'FR',
    regionId: 'FR-IDF',
    salaryMajor: 65_000,
    currency: 'EUR',
    headlineSummary: '€65,000 per year places an individual well within the top 15% of income earners in France.',
    lifestyleContext: 'Yields approximately €3,669/month net (32.3% effective rate) after French employee cotisations and income tax (prélèvement à la source). After Paris rent (~€1,500) and the full benchmark basket, monthly savings average ~€983.',
    benchmarkContext: 'Significantly higher than the French national median net wage (~€2,200/month).',
  },

  // ==========================================
  // NETHERLANDS
  // ==========================================
  'amsterdam-75k': {
    slug: 'amsterdam-75k',
    title: 'Is €75K a Good Salary in Amsterdam?',
    cityId: 'amsterdam',
    countryId: 'NL',
    regionId: 'NL-NH',
    salaryMajor: 75_000,
    currency: 'EUR',
    headlineSummary: '€75,000 is an upper-middle professional wage in the Netherlands tech and corporate capital.',
    lifestyleContext: 'Yields ~€4,294/month net (31.3% effective rate) under Box 1 personal income tax and healthcare contributions. With Amsterdam rents around €1,850/mo, earners retain ~€1,100/mo in savings.',
    benchmarkContext: 'Far above the Dutch modal salary (modaal inkomen ~€44,000).',
  },

  // ==========================================
  // FINLAND
  // ==========================================
  'helsinki-48k': {
    slug: 'helsinki-48k',
    title: 'Is €48K a Good Salary in Helsinki?',
    cityId: 'helsinki',
    countryId: 'FI',
    regionId: 'FI-US',
    salaryMajor: 48_000,
    currency: 'EUR',
    headlineSummary: '€48,000 is almost exactly the capital-region median full-time wage in Finland — a solid, typical professional salary in Helsinki.',
    lifestyleContext: 'Under the verified Vero 2026 model (state scale, Helsinki municipal tax 5.30%, TyEL 7.30% and unemployment 0.89%), net take-home is €3,001.65/month (25.0% effective rate). With a Helsinki one-bedroom at ~€1,020/mo, a single renter keeps ~€990/mo after a full moderate budget.',
    benchmarkContext: 'Statistics Finland puts median full-time earnings in the Helsinki region at €3,967/month, so €4,000/month sits right at the capital-region median.',
  },

  // ==========================================
  // IRELAND
  // ==========================================
  'dublin-65k': {
    slug: 'dublin-65k',
    title: 'Is €65K a Good Salary in Dublin?',
    cityId: 'dublin',
    countryId: 'IE',
    regionId: 'IE-LEI',
    salaryMajor: 65_000,
    currency: 'EUR',
    headlineSummary: '€65,000 is a solid tech and finance mid-senior salary in Ireland.',
    lifestyleContext: 'Under Irish Revenue Commissioners PAYE/USC/PRSI, net take-home is ~€3,970/month (26.7% effective rate). In Dublin where rents average €1,950, careful budgeting provides ~€730 in monthly savings.',
    benchmarkContext: 'Comfortably above the Irish national average wage (~€45,000).',
  },

  // ==========================================
  // SWITZERLAND
  // ==========================================
  'zurich-130k': {
    slug: 'zurich-130k',
    title: 'Is CHF 130K a Good Salary in Zurich?',
    cityId: 'zurich',
    countryId: 'CH',
    regionId: 'CH-ZH',
    salaryMajor: 130_000,
    currency: 'CHF',
    headlineSummary: 'CHF 130,000 is a very competitive salary in Switzerland, yielding massive global disposable savings.',
    lifestyleContext: 'Under the federal Grundtarif and Zurich cantonal/municipal schedules (Grundtarif × 214%), net monthly salary is about CHF 8,271 (CHF 99,252/year, 23.7% total deductions incl. social contributions; BVG minimum age 35–44, excl. NBU and church tax). Even with Zurich living costs (CHF 2,250 rent, CHF 380 benchmark health insurance), monthly savings reach about CHF 4,141 on the benchmark basket.',
    benchmarkContext: 'Matches senior professional benchmarks in one of the world’s most prosperous economies.',
  },

  // ==========================================
  // SINGAPORE
  // ==========================================
  'singapore-120k': {
    slug: 'singapore-120k',
    title: 'Is S$120K a Good Salary in Singapore?',
    cityId: 'singapore',
    countryId: 'SG',
    regionId: 'SG-SG',
    salaryMajor: 120_000,
    currency: 'SGD',
    headlineSummary: 'Due to Singapore’s ultra-low progressive tax brackets, S$120,000 per year delivers massive take-home pay.',
    lifestyleContext: 'Effective IRAS tax is only 6.6%, leaving S$9,338/month for an EP expat resident (0% CPF). After condo rental (~S$3,600) and MRT transit, single professionals retain over S$4,180/month in net savings.',
    benchmarkContext: 'Well above Singapore median resident monthly income (~S$5,200), providing premier expatriate living standards.',
  },
  'singapore-180k': {
    slug: 'singapore-180k',
    title: 'Is S$180K a Good Salary in Singapore?',
    cityId: 'singapore',
    countryId: 'SG',
    regionId: 'SG-SG',
    salaryMajor: 180_000,
    currency: 'SGD',
    headlineSummary: 'S$180,000 per year represents an elite expat and leadership compensation package in Southeast Asia\'s financial hub.',
    lifestyleContext: 'Delivers ~S$13,553/month take-home on the expatriate (Employment Pass, no CPF) basis (9.7% effective tax after Earned Income Relief); citizens/PRs pay employee CPF on top. Accommodates prime central condo living (S$3,600–5,000/mo) while banking over S$8,300/month in liquid investments.',
    benchmarkContext: 'Senior management and banking director compensation tier.',
  },

  // ==========================================
  // INDIA (tax computed from Finance Act 2025 s.115BAC slabs, audit 7 Dec 2026; no COL benchmark published)
  // ==========================================
  'mumbai-25lakh': {
    slug: 'mumbai-25lakh',
    title: 'Is ₹25 Lakh a Good Salary in Mumbai?',
    cityId: 'mumbai',
    countryId: 'IN',
    regionId: 'IN-MH',
    salaryMajor: 2_500_000,
    currency: 'INR',
    headlineSummary: '₹25,00,000 a year is a senior corporate salary in Mumbai.',
    lifestyleContext: 'Income tax under the Section 115BAC new regime (FY 2025-26 slabs, ₹75,000 standard deduction, 4% health and education cess) is ₹3,19,800 a year, leaving ₹21,80,200 a year — about ₹1,81,683 a month — before employee provident fund and Maharashtra professional tax, which depend on your salary structure. Rent and living costs vary widely between the Western Suburbs, central Mumbai and Navi Mumbai, so savings capacity depends on the neighbourhood you choose.',
    benchmarkContext: 'Tax figure computed from Finance Act 2025 Section 115BAC slabs; LivWorthy does not publish a verified Mumbai rent benchmark, so no rent or savings estimate is shown.',
    deepDive: {
      heading: 'The senior-salary question: what your next raise is worth',
      paragraphs: [
        'At this level the useful number is the rate on the next rupee, not the average rate. After the ₹75,000 standard deduction, taxable income is ₹24,25,000. Slab tax comes to ₹3,07,500, the 4% cess adds ₹12,300, and the total is ₹3,19,800, an effective rate of about 12.8% of gross. Taxable income has just crossed ₹24,00,000, where the top 30% slab begins. With cess, each extra rupee keeps about 68.8 paise before provident fund. Compare the jump from ₹15 lakh: that extra ₹10,00,000 of gross raises tax by ₹2,22,300, so ₹7,77,700 of the raise, about 78%, still reaches you.',
        'A bigger headline package still pays, yet housing location decides how much survives the month. LivWorthy publishes no verified Mumbai rent figure, and rents differ sharply between the Western Suburbs, central Mumbai and Navi Mumbai. Price the exact neighbourhood before signing, and check fixed pay versus variable bonus, since provident fund and Maharashtra professional tax depend on that structure. On ₹1,81,683 a month before those deductions, wealth building depends less on tax and more on the rent line you choose.',
      ],
    },
  },
  'bengaluru-25lakh': {
    slug: 'bengaluru-25lakh',
    title: 'Is ₹25 Lakh a Good Salary in Bengaluru?',
    cityId: 'bengaluru',
    countryId: 'IN',
    regionId: 'IN-KA',
    salaryMajor: 2_500_000,
    currency: 'INR',
    headlineSummary: '₹25 Lakh is a premier tech salary in Bengaluru (India\'s Silicon Valley), enabling affluent living in Indiranagar, HSR Layout, or Koramangala.',
    lifestyleContext: 'Income tax under the Section 115BAC new regime (FY 2025-26 slabs, ₹75,000 standard deduction, 4% health and education cess) is ₹3,19,800 a year, leaving ₹21,80,200 a year — about ₹1,81,683 a month — before employee provident fund and Karnataka professional tax, which depend on your salary structure. Rents in Indiranagar, HSR Layout and Koramangala differ enough that savings capacity depends on where you live.',
    benchmarkContext: 'Tax figure computed from Finance Act 2025 Section 115BAC slabs; LivWorthy does not publish a verified Bengaluru rent benchmark, so no rent or savings estimate is shown.',
    deepDive: {
      heading: 'Before you sign: read the CTC breakup, not the headline',
      paragraphs: [
        'Bengaluru tech offers are quoted as CTC, cost to company, which is not salary paid to you. This guide treats the full ₹25,00,000 as taxable salary. After the ₹75,000 standard deduction, taxable income is ₹24,25,000, slab tax is ₹3,07,500, and with the 4% cess the total is ₹3,19,800. That leaves ₹21,80,200 a year, about ₹1,81,683 a month, before employee provident fund and Karnataka professional tax. If part of CTC is employer provident fund, gratuity, insurance or a joining bonus, taxable salary and in-hand pay will be lower.',
        'Ask three questions. How much is fixed pay, and how much is variable? What basic salary is provident fund calculated on? And when is variable pay paid, since rent is monthly while bonuses often arrive once a year? Housing then sets the savings line. LivWorthy publishes no verified Bengaluru rent figure, and Indiranagar, HSR Layout and Koramangala price very differently. Judge fixed in-hand pay against rent where you will really live.',
      ],
    },
  },
  'mumbai-15lakh': {
    slug: 'mumbai-15lakh',
    title: 'Is ₹15 Lakh a Good Salary in Mumbai?',
    cityId: 'mumbai',
    countryId: 'IN',
    regionId: 'IN-MH',
    salaryMajor: 1_500_000,
    currency: 'INR',
    headlineSummary: '₹15,00,000 annually provides a respectable, comfortable middle-class living in India\'s financial capital.',
    lifestyleContext: 'Income tax under the Section 115BAC new regime (FY 2025-26 slabs, ₹75,000 standard deduction, 4% health and education cess) is ₹97,500 a year, leaving ₹14,02,500 a year — about ₹1,16,875 a month — before employee provident fund and Maharashtra professional tax, which depend on your salary structure.',
    benchmarkContext: 'Tax figure computed from Finance Act 2025 Section 115BAC slabs; LivWorthy does not publish a verified Mumbai rent benchmark, so no rent or savings estimate is shown.',
    deepDive: {
      heading: 'Where the ₹97,500 tax actually comes from',
      paragraphs: [
        'This salary sits just past a cliff. After the ₹75,000 standard deduction, taxable income is ₹14,25,000. The first ₹4,00,000 is taxed at nil. The next ₹4,00,000 at 5% adds ₹20,000, and the next ₹4,00,000 at 10% adds ₹40,000. Only the last ₹2,25,000 falls in the 15% slab, adding ₹33,750. Slab tax is therefore ₹93,750, and the 4% health and education cess takes it to ₹97,500. That is 6.5% of gross pay, far below the 15% headline slab, because most income is taxed lower or not at all.',
        'The Section 87A rebate wipes out tax up to ₹12,00,000 of taxable income, but at ₹14,25,000 this salary is above that line, so no rebate applies. A slightly lower package can keep almost the same in-hand pay. For rent, LivWorthy publishes no verified Mumbai figure, so test any flat against your own net pay instead: 30% of ₹1,16,875 is about ₹35,100 a month. Near or below that share, room remains for travel, food and saving. Far above it, salary, not tax, is the constraint.',
      ],
    },
  },

  // ==========================================
  // JAPAN (Cost of Living Modeled; Statutory Tax Under Verification)
  // ==========================================
  'tokyo-12m': {
    slug: 'tokyo-12m',
    title: 'Is ¥12M a Good Salary in Tokyo?',
    cityId: 'tokyo',
    countryId: 'JP',
    regionId: 'JP-TK',
    salaryMajor: 12_000_000,
    currency: 'JPY',
    headlineSummary: '¥12,000,000 per year places an individual in the top 5% of all income earners in Japan.',
    lifestyleContext: 'Delivers ¥713,483/month take-home (¥8,561,796/year, 28.7% effective rate) under the verified NTA 2026 engine: income tax of ¥1,244,000 (including the 2.1% reconstruction surtax), resident tax of ¥827,800, and social insurance of ¥1,366,404 on the official standard-remuneration grades (Kyokai Kenpo Tokyo). After the Tokyo benchmark basket — 1-bedroom rent (¥150,000/mo), groceries, utilities, transit and everyday spending — a single earner retains roughly ¥400,000/month in uncommitted savings.',
    benchmarkContext: 'Substantially above Tokyo average salary (~¥5,500,000); Tokyo’s cost-of-living index is 68.4 (NYC = 100), so the package buys big-city access at a materially lower cost base than New York or London.',
    deepDive: {
      heading: 'Three deduction systems, one payslip',
      paragraphs: [
        'Tokyo pay is reduced in layers, and the biggest is not income tax. Total deductions on ¥12,000,000 are ¥3,438,204, an effective rate of 28.7%. Social insurance takes ¥1,366,404, charged on official standard-remuneration grades through Kyokai Kenpo Tokyo, so it rises in steps. National income tax is ¥1,244,000 including the 2.1% reconstruction surtax, after the employment income and basic deductions in the verified NTA 2026 engine. Resident tax adds ¥827,800 at a flat 10% basis. Net pay is therefore ¥8,561,796 a year, or ¥713,483 a month.',
        'Housing is not the pressure it would be in New York or London. Typical one-bedroom rent is ¥150,000 a month, about 21% of net pay. The full basket, adding groceries, dining, utilities, internet, mobile, transit, healthcare and moderate everyday spending, comes to about ¥312,500 a month on the city data source date of 2024-12. That leaves roughly ¥400,000 a month uncommitted for a single earner. Caveats: resident tax follows its own billing cycle, and a family home, childcare or a car would redraw the basket. For one person near a station, this salary saves at a rate most capitals cannot match.',
      ],
    },
  },
  'seoul-60m': {
    slug: 'seoul-60m',
    title: 'Is ₩60M a Good Salary in Seoul?',
    cityId: 'seoul',
    countryId: 'KR',
    regionId: 'KR-SO',
    salaryMajor: 60_000_000,
    currency: 'KRW',
    headlineSummary: '₩60,000,000 a year is a strong professional salary in Seoul — comfortably above the national average wage.',
    lifestyleContext: 'Delivers ₩4,141,245/month take-home (₩49,694,940/year, 17.2% effective rate) under the verified NTS 2026 engine: national income tax of ₩4,067,950 after the earned income tax credit, local income tax of ₩406,790, and four-major-insurance employee contributions of ₩5,830,320 (national pension, health, long-term care, employment). After the Seoul benchmark basket — 1-bedroom rent (₩1,200,000/mo), groceries, utilities, transit and everyday spending — a single earner retains roughly ₩1,580,000/month in uncommitted savings.',
    benchmarkContext: 'Seoul’s cost-of-living index is 65.2 (NYC = 100); the same gross salary keeps a far larger share after tax than in Berlin or Toronto, though jeonse-style deposits make housing the swing factor.',
    deepDive: {
      heading: 'Why the payslip keeps 82.8% of gross pay',
      paragraphs: [
        'On ₩60,000,000, total deductions are ₩10,305,060, an effective rate of 17.2%, leaving ₩49,694,940 a year or ₩4,141,245 a month. The four major insurances are the largest block at ₩5,830,320: national pension, health insurance, long-term care and employment insurance at the 2026 employee rates. National income tax is ₩4,067,950 after the earned income deduction, the basic deduction and the earned income tax credit at its cap for this salary band. Local income tax adds 10% of the national tax, ₩406,790. Monthly withholding can differ, because year-end settlement applies deductions the monthly table does not.',
        'Rent is the main claim: typical one-bedroom rent is ₩1,200,000 a month, about 29% of net pay. The full basket, with groceries, dining, utilities, internet, mobile, transit, healthcare and moderate everyday spending, totals about ₩2,555,000 a month on the city data source date of 2024-12. That leaves roughly ₩1,580,000 a month uncommitted for a single earner. How you rent is the swing factor: a large jeonse-style deposit can cut monthly rent but ties up capital this monthly view does not price. Price deposit and rent together.',
      ],
    },
  },

  // ==========================================
  // SPAIN
  // ==========================================
  'madrid-50k': {
    slug: 'madrid-50k',
    title: 'Is €50K a Good Salary in Madrid?',
    cityId: 'madrid',
    countryId: 'ES',
    regionId: 'ES-MD',
    salaryMajor: 50_000,
    currency: 'EUR',
    headlineSummary: '€50,000 puts an individual in the top 15% of salary earners in Spain, affording high quality of life in Madrid.',
    lifestyleContext: 'Net monthly pay is €3,016 (27.6% effective rate) after IRPF (state + Madrid autonomous scales) and Seguridad Social — or €2,585 per payment on a 14-pagas contract. With derived Madrid rent (~€1,170/mo for 50 m² at idealista Sep 2026 asking average, Tier 2/derived), savings average ~€950/month on the benchmark basket.',
    benchmarkContext: 'Far above the Spanish national average wage (~€27,000).',
  },
};

export const POPULAR_GUIDES_LIST = Object.values(SALARY_GUIDES);

export function getGuidesByCountry(countryId: string): SalaryGuide[] {
  return POPULAR_GUIDES_LIST.filter((g) => g.countryId.toUpperCase() === countryId.toUpperCase());
}

export function getGuidesByCity(cityId: string): SalaryGuide[] {
  return POPULAR_GUIDES_LIST.filter((g) => g.cityId.toLowerCase() === cityId.toLowerCase());
}

export function getGuidesByRegion(regionId: string): SalaryGuide[] {
  return POPULAR_GUIDES_LIST.filter((g) => g.regionId === regionId);
}
