/**
 * Profession hub pages (/professions/<slug>) — batch 1, 12 Dec 2026.
 *
 * FIGURE DISCIPLINE:
 * - Wages: U.S. Bureau of Labor Statistics OEWS (official source only),
 *   median + 25th/75th percentile, vintage stated on-page, source link at
 *   the figure. No invented numbers.
 * - Take-home: computed with the verified state worked-example engine in
 *   state-editorial.ts (2027 federal parameters, single filer, standard
 *   deduction) across the 10 verified state pages; rent is each state's
 *   sourced top-metro 1-bedroom benchmark. Nothing hand-typed.
 * - Profession notes are qualitative (licensing, shift patterns, remote
 *   share) unless a sourced figure is cited inline.
 */

export interface ProfessionProfile {
  slug: string;
  /** Display name, e.g. "Registered Nurse" */
  name: string;
  /** Plural / people form, e.g. "registered nurses" */
  people: string;
  soc: string;
  /** BLS OEWS vintage label, e.g. "May 2025" */
  wageVintage: string;
  medianAnnual: number;
  p25Annual: number;
  p75Annual: number;
  meanAnnual?: number;
  employment?: number;
  /** BLS source URL (official bls.gov page). */
  wageSourceUrl: string;
  wageSourceName: string;
  /** Projected growth, BLS Employment Projections, when verified. */
  growth?: { pct: number; period: string; sourceUrl: string };
  /** One-line hook for the index hub. */
  hook: string;
  /** Bespoke intro paragraphs (inline [label](url) links honoured). */
  intro: string[];
  /** Profession-specific money notes (qualitative, unique per page). */
  notes: { heading: string; paragraphs: string[] }[];
  /** Extra FAQs beyond the computed ones. */
  faqs: { q: string; a: string }[];
  /** Related profession slugs. */
  related: string[];
  sourcesLastChecked: string;
}

export const PROFESSIONS: ProfessionProfile[] = [
  {
    slug: 'registered-nurse',
    name: 'Registered Nurse',
    people: 'registered nurses',
    soc: '29-1141',
    wageVintage: 'May 2025',
    medianAnnual: 97550,
    p25Annual: 80330,
    p75Annual: 112350,
    meanAnnual: 101420,
    employment: 3465400,
    wageSourceUrl: 'https://www.bls.gov/ooh/Healthcare/Registered-nurses.htm',
    wageSourceName: 'BLS Occupational Outlook Handbook — Registered Nurses',
    growth: { pct: 6, period: '2025–35', sourceUrl: 'https://www.bls.gov/ooh/Healthcare/Registered-nurses.htm' },
    hook: 'Hospital pay looks strong on paper — shift differentials, overtime and state licensing decide what it becomes in real life.',
    intro: [
      'Nursing is one of the few professions where the same licence can mean a comfortable life in one state and a tight one in another, because hospitals pay to local labour markets while rent follows local housing markets — and the two do not move together. The table below holds the salary constant at the national median so you can see the tax-and-rent side clearly; in practice, coastal and big-metro hospitals usually pay above the median precisely because their rent benchmarks are higher.',
      'If you are comparing offers, compare what is left after rent, not the hourly rate. Our [jobs and career guides](/jobs) cover which roles are growing, and the [salary vs city tool](/tools/salary-vs-city-fit) lets you test a specific offer against a specific city.',
    ],
    notes: [
      {
        heading: 'The money details that move a nurse paycheck',
        paragraphs: [
          'Base pay is only the starting line. Night and weekend differentials, overtime, on-call pay and specialty certification bonuses can lift a nurse well above the median without changing job title — which is why the 75th percentile sits so far above the 25th. Travel nursing contracts can pay more still, but they bundle housing stipends and tax treatment that make headline rates hard to compare with staff roles; always convert an offer to monthly take-home after rent before judging it.',
          'Licensing is state-based, and the Nurse Licensure Compact lets many nurses practise across member states on one licence — useful if the state table above shows a better after-rent outcome across a state line. Union contracts, where they exist, also shape step increases and differential rules, so two hospitals in the same city can produce noticeably different paychecks for identical shifts.',
        ],
      },
      {
        heading: 'Relocating as a nurse: read the offer like a budget',
        paragraphs: [
          'A relocation offer that raises gross pay can still leave you worse off if rent rises faster. Take the offered salary, run it through the [salary-after-tax calculator](/salary-after-tax) for the destination state, subtract a realistic rent for the neighbourhood you would actually live in — not the cheapest listing in the metro — and compare the remainder with your current one. That remainder, plus shift pattern and commute, is the real offer.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do travel nurses earn more than staff nurses?',
        a: 'Often on headline rate, but travel packages split pay into taxable wages and stipends, and contracts are short. Compare monthly take-home after housing costs in both cases; a staff role in a low-rent state can leave more than a travel contract in an expensive metro.',
      },
    ],
    related: ['pharmacist', 'teacher', 'police-officer'],
    sourcesLastChecked: 'December 12, 2026',
  },
  {
    slug: 'software-developer',
    name: 'Software Developer',
    people: 'software developers',
    soc: '15-1252',
    wageVintage: 'May 2025',
    medianAnnual: 135980,
    p25Annual: 105210,
    p75Annual: 171980,
    meanAnnual: 148100,
    employment: 1717800,
    wageSourceUrl: 'https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm',
    wageSourceName: 'BLS Occupational Outlook Handbook — Software Developers',
    growth: { pct: 10, period: '2025–35', sourceUrl: 'https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm' },
    hook: 'The widest pay spread in this batch — and the one profession where your city choice can be worth more than a promotion.',
    intro: [
      'Software pay has the widest spread of any profession on this page: the gap between the 25th and 75th percentile is larger than many professions earn in total. That spread is mostly geography and employer type. The same developer can be paid a coastal salary while living in a low-rent state if the role is remote — or be asked to relocate to a metro where rent quietly eats the raise.',
      'That makes the state table below the real decision tool. Hold the median constant, look at what each state leaves after tax and rent, then test your actual offer in the [salary-after-tax calculator](/salary-after-tax) and the [salary vs city guides](/salary-vs-city).',
    ],
    notes: [
      {
        heading: 'Remote pay, location bands and the quiet pay cut',
        paragraphs: [
          'Many employers now set salary bands by location tier, so moving can trigger a pay adjustment even when the job does not change. Before relocating, get the band for the destination in writing and compare after-rent remainders, not gross figures. A smaller salary in a low-rent state frequently leaves more each month than a bigger salary attached to an expensive metro — the state table above shows exactly how that arithmetic works at the median.',
          'Equity and bonuses also distort comparisons. Treat cash salary as the number that pays rent; treat equity as uncertain until it vests and is liquid. When an offer mixes the two, run the cash part through the [job offer evaluator](/job-offers) separately so the monthly budget is built on money that actually arrives.',
        ],
      },
      {
        heading: 'Taxes at developer salaries',
        paragraphs: [
          'At six-figure salaries the effective tax rate climbs as brackets stack, and state choice starts to matter as much as a small raise. Pre-tax retirement contributions reduce taxable income, so the take-home figures here — which assume no pre-tax benefits — are a floor for someone contributing to a 401(k), not a ceiling. Our [retirement guides](/retirement) show how the employer match changes the math.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is it better to take a remote job or relocate for a higher salary?',
        a: 'Compare what is left after rent in both cases. A remote salary paid at a coastal band while you live in a low-rent state usually wins; a relocation raise that is smaller than the rent increase is a pay cut wearing a bigger number.',
      },
    ],
    related: ['data-scientist', 'marketing-manager', 'civil-engineer'],
    sourcesLastChecked: 'December 12, 2026',
  },
  {
    slug: 'teacher',
    name: 'Teacher',
    people: 'secondary school teachers',
    soc: '25-2031',
    wageVintage: 'May 2025',
    medianAnnual: 72040,
    p25Annual: 59980,
    p75Annual: 92570,
    meanAnnual: 76320,
    employment: 1087500,
    wageSourceUrl: 'https://www.bls.gov/ooh/Education-training-and-library/high-school-teachers.htm',
    wageSourceName: 'BLS Occupational Outlook Handbook — High School Teachers',
    growth: { pct: 0, period: '2025–35', sourceUrl: 'https://www.bls.gov/ooh/Education-training-and-library/high-school-teachers.htm' },
    hook: 'Teacher pay is set by district salary schedules — which makes the rent side of the equation the part you can actually choose.',
    intro: [
      'Teaching pay rarely negotiates like private-sector pay: most public-school teachers are paid on a published salary schedule based on education and years of service. That makes location the biggest financial lever a teacher has. Two districts can offer similar schedule pay while their local rents differ by hundreds of dollars a month — and that difference, compounded over a career, is the real pay gap.',
      'The state table below holds pay at the national median for secondary school teachers so the tax-and-rent differences are visible. Check your district schedule against the [salary-after-tax calculator](/salary-after-tax), and see our [education money guides](/education) for the degree-cost side of the equation.',
    ],
    notes: [
      {
        heading: 'Pensions, summers and the second-income question',
        paragraphs: [
          'Teacher compensation is more than the salary line: pension contributions, health coverage and the school-year calendar all carry real value, and they vary a lot by state and district. A fair comparison between two offers adds the employer pension contribution to the salary side before comparing what is left after rent.',
          'Many teachers add summer or tutoring income. Treat that as a bonus to savings rather than money the rent depends on — budgets built on twelve months of base pay survive a summer without extra work. Our [budgeting guides](/budgeting) show how to smooth a school-year income across the calendar.',
        ],
      },
      {
        heading: 'Moving districts: licence and step placement',
        paragraphs: [
          'Teaching licences are state-issued, and reciprocity rules decide how much paperwork a move involves. Just as important is step placement: whether a new district credits all your years of experience or caps the step you enter at. That single policy can matter more than the headline schedule, so confirm it before comparing offers.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why do teacher salaries vary so much between states?',
        a: 'Pay is set locally by districts and states, funded largely by local and state budgets, while housing costs follow local markets. The result is that similar schedule pay can leave very different amounts after rent — which is what the state table on this page measures.',
      },
    ],
    related: ['registered-nurse', 'hr-specialist', 'police-officer'],
    sourcesLastChecked: 'December 12, 2026',
  },
  {
    slug: 'truck-driver',
    name: 'Truck Driver',
    people: 'heavy and tractor-trailer truck drivers',
    soc: '53-3032',
    wageVintage: 'May 2025',
    medianAnnual: 58640,
    p25Annual: 47960,
    p75Annual: 69120,
    meanAnnual: 59710,
    employment: 2221200,
    wageSourceUrl: 'https://www.bls.gov/ooh/transportation-and-material-moving/heavy-and-tractor-trailer-truck-drivers.htm',
    wageSourceName: 'BLS Occupational Outlook Handbook — Heavy and Tractor-Trailer Truck Drivers',
    growth: { pct: 4, period: '2025–35', sourceUrl: 'https://www.bls.gov/ooh/transportation-and-material-moving/heavy-and-tractor-trailer-truck-drivers.htm' },
    hook: 'Per-mile pay, home time and where you park your life between routes — the rent line decides whether driving pays.',
    intro: [
      'Truck driving pay is quoted in ways that hide the monthly reality: cents per mile, percentage of load, or a weekly guarantee. Converted to a year, the national median for heavy and tractor-trailer drivers is the figure above — and because long-haul drivers can live almost anywhere, the rent side of the equation is unusually flexible. A driver based in a low-rent state keeps far more of the same paycheck than one renting near an expensive metro.',
      'Use the state table to see that spread at the median, then run your actual weekly pay through the [salary-after-tax calculator](/salary-after-tax). Our [rent and housing guides](/rent) help judge how much home base a driving income can carry.',
    ],
    notes: [
      {
        heading: 'Per-mile pay is not a salary until you annualise it',
        paragraphs: [
          'A per-mile rate only becomes income after miles, waiting time, detention pay and home time are counted. Two offers with the same rate can produce very different months depending on freight lanes and how often the truck sits. Ask for average weekly miles and average weekly gross for drivers on the account you would join, then annualise that — not the best week in the brochure.',
          'Owner-operator income is a different animal again: revenue minus fuel, insurance, maintenance and truck payments. The BLS median here covers wage-and-salary drivers; if you run your own truck, budget like a business first and a salary second, as our [business guides](/business) outline.',
        ],
      },
      {
        heading: 'Home base is a financial decision',
        paragraphs: [
          'Long-haul drivers spend much of the month away, so an expensive apartment near a big metro can be the worst of both worlds: high rent for a home you rarely sleep in. Basing yourself where rent is low — near family, a terminal, or a cheaper metro — is one of the largest legal pay rises available in this profession, and the state table quantifies it.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I compare two trucking job offers?',
        a: 'Convert both to expected monthly take-home: average weekly gross (not best week), minus tax, minus your home-base rent. Include detention and layover pay rules, home-time frequency and who pays for fuel and insurance. The offer leaving more after rent wins, even at a lower per-mile rate.',
      },
    ],
    related: ['electrician', 'police-officer', 'teacher'],
    sourcesLastChecked: 'December 12, 2026',
  },
  {
    slug: 'electrician',
    name: 'Electrician',
    people: 'electricians',
    soc: '47-2111',
    wageVintage: 'May 2025',
    medianAnnual: 63190,
    p25Annual: 49430,
    p75Annual: 83940,
    meanAnnual: 71490,
    employment: 821000,
    wageSourceUrl: 'https://www.bls.gov/ooh/Construction-and-Extraction/Electricians.htm',
    wageSourceName: 'BLS Occupational Outlook Handbook — Electricians',
    growth: { pct: 9, period: '2025–35', sourceUrl: 'https://www.bls.gov/ooh/Construction-and-Extraction/Electricians.htm' },
    hook: 'A licensed trade with strong demand — apprentice to journeyman to master is a pay ladder you can plan around.',
    intro: [
      'Electricians sit in the sweet spot of the trades: licensed, in demand, and paid on a ladder that rises with certification. The median above blends apprentices, journeymen and masters, which is why the percentile spread is wide — where you sit on the ladder matters as much as where you live. The state table holds pay at the median so you can compare tax and rent cleanly.',
      'If you are choosing where to train or relocate, pair this page with the [jobs and career guides](/jobs) and test a specific offer in the [salary-after-tax calculator](/salary-after-tax).',
    ],
    notes: [
      {
        heading: 'The ladder: apprentice, journeyman, master',
        paragraphs: [
          'Pay steps up with licence level and specialisation — industrial, commercial and controls work generally pay more than residential. Overtime and emergency call-outs add further spread. When comparing two states, check whether your licence transfers or whether you must re-test, because a forced step down the ladder can erase a rent saving.',
          'Union locals publish wage scales that make comparisons unusually transparent where they operate. Whether union or open shop, ask for the full package — health, pension or retirement contributions — before judging an hourly rate, since the package is part of pay even when it never touches the paycheck.',
        ],
      },
      {
        heading: 'Side work and going independent',
        paragraphs: [
          'Many electricians add licensed side work or eventually run their own shop. That income is real but irregular; keep the household budget on base pay and direct side income to savings or debt, as our [side income and business ideas guides](/business-ideas) suggest. Independence also means pricing insurance, licensing and slow months into your rate.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long does it take to reach the electrician median?',
        a: 'The median blends all licence levels, so apprentices typically start below it and experienced journeymen and masters sit above it. Your timeline depends on apprenticeship length and specialisation in your state; the percentile table on this page shows the range you are climbing through.',
      },
    ],
    related: ['truck-driver', 'civil-engineer', 'police-officer'],
    sourcesLastChecked: 'December 12, 2026',
  },
  {
    slug: 'data-scientist',
    name: 'Data Scientist',
    people: 'data scientists',
    soc: '15-2051',
    wageVintage: 'May 2025',
    medianAnnual: 120230,
    p25Annual: 85660,
    p75Annual: 158880,
    meanAnnual: 126800,
    employment: 275600,
    wageSourceUrl: 'https://www.bls.gov/ooh/math/data-scientists.htm?mod=article_inline',
    wageSourceName: 'BLS Occupational Outlook Handbook — Data Scientists',
    growth: { pct: 35, period: '2025–35', sourceUrl: 'https://www.bls.gov/ooh/math/data-scientists.htm?mod=article_inline' },
    hook: 'The fastest-growing profession in this batch — and one where remote work makes city choice a salary decision.',
    intro: [
      'Data science is the growth story of this batch, with BLS projecting far faster expansion than any other profession here. Pay reflects that demand, but the spread is wide: entry roles, analyst-titled roles and senior machine-learning roles all sit under related titles. Note that BLS has no separate "data analyst" occupation — analyst-titled jobs are classified by duties, most often under data scientists — so this page uses the official data scientist figures rather than inventing an analyst number.',
      'Because so much of this work can be done remotely, where you live is a pay decision. Compare the state table below, then test your offer with the [salary vs city tool](/tools/salary-vs-city-fit).',
    ],
    notes: [
      {
        heading: 'Titles, bands and the analyst question',
        paragraphs: [
          'Employers use data analyst, data scientist and analytics engineer titles inconsistently, and pay bands follow the band, not the title. When an offer arrives, benchmark it against the percentile range here and against the actual responsibilities — modelling and production systems usually price higher than reporting alone.',
          'Remote bands increasingly vary by location tier. Confirm whether relocating changes your band, and compare after-rent remainders before moving; our [salary vs city guides](/salary-vs-city) walk through that comparison.',
        ],
      },
      {
        heading: 'Skills that move you up the percentiles',
        paragraphs: [
          'The jump from the 25th to the 75th percentile is usually a skills and scope jump: production machine learning, experimentation at scale, and owning business decisions rather than dashboards. AI tooling is raising the floor of the job while raising the ceiling for people who can validate and deploy models — our [AI-safe jobs guide](/jobs) covers that shift.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there an official BLS salary for data analysts?',
        a: 'No separate BLS occupation exists for data analysts; BLS classifies those jobs by duties, most often as data scientists. This page therefore uses the official data scientist figures and says so, rather than publishing an invented analyst median.',
      },
    ],
    related: ['software-developer', 'marketing-manager', 'accountant'],
    sourcesLastChecked: 'December 12, 2026',
  },
  {
    slug: 'accountant',
    name: 'Accountant',
    people: 'accountants and auditors',
    soc: '13-2011',
    wageVintage: 'May 2025',
    medianAnnual: 83680,
    p25Annual: 67020,
    p75Annual: 109810,
    meanAnnual: 94750,
    employment: 1595200,
    wageSourceUrl: 'https://www.bls.gov/ooh/business-and-financial/accountants-and-auditors.htm',
    wageSourceName: 'BLS Occupational Outlook Handbook — Accountants and Auditors',
    growth: { pct: 5, period: '2025–35', sourceUrl: 'https://www.bls.gov/ooh/business-and-financial/accountants-and-auditors.htm' },
    hook: 'Steady demand, a clear credential ladder, and seasonal overtime that can quietly reshape the year.',
    intro: [
      'Accounting pay rewards credentials and specialisation: staff accountant, senior, manager, and the CPA licence each move the number. The median above blends public accounting, corporate and government roles. Because the work exists in every state, accountants have real location choice — and the state table shows how much that choice is worth after tax and rent at the median.',
      'Pair this with our [tax comparison guides](/tax) and run a specific offer through the [salary-after-tax calculator](/salary-after-tax).',
    ],
    notes: [
      {
        heading: 'Busy season, bonuses and the real hourly rate',
        paragraphs: [
          'Public accounting concentrates hours into busy season. A salary that looks strong annually can look ordinary per hour in February, and bonuses or overtime policies decide whether those hours are compensated. When comparing offers, ask how busy-season hours are treated and annualise honestly.',
          'The CPA licence is the clearest pay lever in the profession, and it is state-issued with mobility rules between states. If a move is on the table, confirm licence transfer requirements alongside the after-rent comparison.',
        ],
      },
      {
        heading: 'Industry vs public practice',
        paragraphs: [
          'Corporate and government roles often trade a lower ceiling for steadier hours and stronger benefits; public practice trades hours for faster progression. Neither is better in the abstract — compare total compensation and what is left after rent in the city each role requires you to live in.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a CPA licence raise accountant pay?',
        a: 'It is the profession\'s main credential ladder rung and is typically required for senior public-accounting roles and signing authority. Exact premiums vary by employer and state, so benchmark offers against the percentile range on this page rather than a single promised figure.',
      },
    ],
    related: ['hr-specialist', 'data-scientist', 'marketing-manager'],
    sourcesLastChecked: 'December 12, 2026',
  },
  {
    slug: 'pharmacist',
    name: 'Pharmacist',
    people: 'pharmacists',
    soc: '29-1051',
    wageVintage: 'May 2025',
    medianAnnual: 140910,
    p25Annual: 129380,
    p75Annual: 161840,
    meanAnnual: 140920,
    employment: 325200,
    wageSourceUrl: 'https://www.bls.gov/ooh/healthcare/pharmacists.htm',
    wageSourceName: 'BLS Occupational Outlook Handbook — Pharmacists',
    growth: { pct: 5, period: '2025–35', sourceUrl: 'https://www.bls.gov/ooh/healthcare/pharmacists.htm' },
    hook: 'Among the highest medians here — with student debt and setting (retail vs hospital) deciding the real outcome.',
    intro: [
      'Pharmacy pays one of the highest medians in this batch, and unusually, the mean and median sit almost on top of each other — pay is compressed compared with professions where a top slice pulls the average away. The financial story is therefore less about chasing the top percentile and more about setting, location and the student debt many pharmacists carry into the job.',
      'The state table shows what the median leaves after tax and rent in 10 verified states. Set that against loan payments with our [education money guides](/education) and the [debt payoff calculator](/tools/debt-payoff-calculator).',
    ],
    notes: [
      {
        heading: 'Retail, hospital and the schedule premium',
        paragraphs: [
          'Retail, hospital, clinical and industry roles differ in schedule, on-call expectations and progression as much as in base pay. Overnight and weekend differentials can move a package noticeably. Compare offers on monthly take-home after rent and loan payments, not on hourly rate alone.',
          'Licensure is state-based, with score transfer and reciprocity routes between states. Rural and hard-to-staff locations sometimes add sign-on or loan-repayment incentives — valuable precisely because they attack the debt line directly.',
        ],
      },
      {
        heading: 'Debt changes the definition of a good salary',
        paragraphs: [
          'A high median with a large loan payment can leave less than a smaller salary with no debt. Budget in the order this page does — tax, rent, then fixed obligations — and judge locations by what remains after all three. Refinancing and repayment-plan choices belong in that same calculation; our [debt guides](/debt) lay out the options.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is pharmacist pay so compressed compared with other professions?',
        a: 'The mean and median are nearly identical in the BLS data, meaning there is no large high-earning tail pulling the average up. Pay differences come mainly from setting, schedule and location rather than a small group earning multiples of the median.',
      },
    ],
    related: ['registered-nurse', 'data-scientist', 'software-developer'],
    sourcesLastChecked: 'December 12, 2026',
  },
  {
    slug: 'police-officer',
    name: 'Police Officer',
    people: 'police and sheriff\'s patrol officers',
    soc: '33-3051',
    wageVintage: 'May 2025',
    medianAnnual: 76210,
    p25Annual: 59290,
    p75Annual: 97600,
    meanAnnual: 79200,
    employment: 693200,
    wageSourceUrl: 'https://www.bls.gov/ooh/protective-service/print/police-and-detectives.htm',
    wageSourceName: 'BLS Occupational Outlook Handbook — Police and Detectives',
    growth: { pct: 3, period: '2025–35', sourceUrl: 'https://www.bls.gov/ooh/protective-service/print/police-and-detectives.htm' },
    hook: 'Base pay is only part of the package — overtime, pension and take-home rules decide the real comparison.',
    intro: [
      'Police pay is set by agency and jurisdiction, so the national median blends small-town departments with big-city forces. The figure here is for police and sheriff\'s patrol officers specifically, not the broader police-and-detectives group. Because agencies exist everywhere, location choice is real — and rent differences between jurisdictions often outweigh base-pay differences.',
      'Compare agencies the way this page compares states: take-home after tax, minus realistic rent, plus the value of pension and benefits. Our [retirement guides](/retirement) explain how to value the pension line.',
    ],
    notes: [
      {
        heading: 'Overtime and off-duty work',
        paragraphs: [
          'Overtime availability varies enormously by agency staffing, and for many officers it is a major part of annual earnings. That income is real but not guaranteed; a household budget that requires overtime to cover rent is fragile. Treat base pay as the budget and overtime as acceleration for savings or debt.',
          'Shift differentials, specialty assignments and promotion steps form the internal ladder. Ask for the full step schedule and how quickly officers actually progress, not just the starting salary in the recruitment post.',
        ],
      },
      {
        heading: 'Pension and residency rules',
        paragraphs: [
          'Defined-benefit pensions remain common in policing and are a large, often undervalued part of total compensation — but they reward staying. Residency requirements, where they exist, also tie you to local rent. Both belong in any move decision alongside the after-rent table above.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is the police median here lower than some figures online?',
        a: 'This page uses patrol officers specifically (SOC 33-3051). Broader groupings that include detectives and supervisors produce a higher median. Using the narrower occupation keeps the comparison honest for someone entering patrol work.',
      },
    ],
    related: ['teacher', 'registered-nurse', 'truck-driver'],
    sourcesLastChecked: 'December 12, 2026',
  },
  {
    slug: 'civil-engineer',
    name: 'Civil Engineer',
    people: 'civil engineers',
    soc: '17-2051',
    wageVintage: 'May 2025',
    medianAnnual: 100840,
    p25Annual: 79930,
    p75Annual: 129680,
    meanAnnual: 108670,
    employment: 380600,
    wageSourceUrl: 'https://www.bls.gov/ooh/architecture-and-Engineering/civil-engineers.htm',
    wageSourceName: 'BLS Occupational Outlook Handbook — Civil Engineers',
    growth: { pct: 6, period: '2025–35', sourceUrl: 'https://www.bls.gov/ooh/architecture-and-Engineering/civil-engineers.htm' },
    hook: 'Infrastructure demand keeps this median above six figures — licensure and sector decide where you land in the range.',
    intro: [
      'Civil engineering crosses six figures at the median, with public-sector, consulting and construction-side roles spreading pay widely around it. The PE licence is the profession\'s main pay gate: it unlocks signing authority and senior roles, and it is issued state by state with comity routes for moves.',
      'The state table holds pay at the median to compare tax and rent. For a specific offer, use the [salary-after-tax calculator](/salary-after-tax) and our [salary vs city guides](/salary-vs-city).',
    ],
    notes: [
      {
        heading: 'Public sector vs consulting',
        paragraphs: [
          'Government roles often trade a lower ceiling for pension, stability and predictable hours; consulting trades hours and billability pressure for faster pay growth and bonuses. Compare total compensation and after-rent remainder in the required location, not base salary alone.',
          'Specialisation — transportation, water, structural, geotechnical — shifts demand by region, because infrastructure spending is regional. A specialism that is scarce in a low-rent state can beat a common one in an expensive metro once rent is counted.',
        ],
      },
      {
        heading: 'Licensure and mobility',
        paragraphs: [
          'PE licensure is state-based; comity lets licensed engineers obtain licences in additional states, usually with paperwork rather than re-examination. Confirm the destination state\'s process before accepting a relocation timeline, and price any exam or application costs into the move.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a PE licence raise civil engineer pay?',
        a: 'It is the main credential gate for senior and signing roles, so licensed engineers generally sit higher in the percentile range. The size of the premium varies by sector and state; benchmark against the range on this page.',
      },
    ],
    related: ['electrician', 'software-developer', 'data-scientist'],
    sourcesLastChecked: 'December 12, 2026',
  },
  {
    slug: 'marketing-manager',
    name: 'Marketing Manager',
    people: 'marketing managers',
    soc: '11-2021',
    wageVintage: 'May 2025',
    medianAnnual: 166790,
    p25Annual: 123020,
    p75Annual: 216410,
    meanAnnual: 177770,
    employment: 421600,
    wageSourceUrl: 'https://www.bls.gov/ooh/management/advertising-promotions-and-marketing-managers.htm?src_trk=em66150e3edfbcc8.536696471197378364',
    wageSourceName: 'BLS Occupational Outlook Handbook — Advertising, Promotions, and Marketing Managers',
    growth: { pct: 7, period: '2025–35', sourceUrl: 'https://www.bls.gov/ooh/management/advertising-promotions-and-marketing-managers.htm?src_trk=em66150e3edfbcc8.536696471197378364' },
    hook: 'The highest median in this batch — and the widest spread, because industry and company size run this market.',
    intro: [
      'Marketing management tops this batch at the median, with a percentile spread wide enough to contain two different careers: small-company generalists at one end, large-brand and tech marketing leaders at the other. The figure here is for marketing managers specifically, not the broader advertising-and-promotions group.',
      'At these salaries, state tax and rent choices are worth five figures a year. The state table quantifies that at the median; test your own package in the [salary-after-tax calculator](/salary-after-tax) and value bonuses and equity separately with the [job offer evaluator](/job-offers).',
    ],
    notes: [
      {
        heading: 'Base, bonus, equity — in that order',
        paragraphs: [
          'Marketing packages mix base salary with performance bonuses and, in tech, equity. Rent is paid from base. Budget on base take-home after rent, treat bonus as variable, and treat unvested equity as uncertain — the same discipline our [job offer guides](/jobs) recommend for any offer.',
          'Industry matters as much as title: the same scope in a large technology or pharmaceutical company prices differently from a small local firm. When benchmarking an offer, compare against the percentile range and the company\'s scale, not the title alone.',
        ],
      },
      {
        heading: 'Remote and hybrid location bands',
        paragraphs: [
          'Marketing roles are frequently hybrid, which ties pay bands to metro areas. A fully remote role paid on a national band while you live in a low-rent state can leave more than a higher metro salary — the state table shows the size of that effect at the median.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is the marketing manager pay range so wide?',
        a: 'Company size, industry and scope vary enormously under one title, from a sole marketer at a small firm to leaders of large teams. That is why the 25th-to-75th percentile gap here is among the widest in this batch.',
      },
    ],
    related: ['hr-specialist', 'software-developer', 'data-scientist'],
    sourcesLastChecked: 'December 12, 2026',
  },
  {
    slug: 'hr-specialist',
    name: 'HR Specialist',
    people: 'human resources specialists',
    soc: '13-1071',
    wageVintage: 'May 2025',
    medianAnnual: 75940,
    p25Annual: 58610,
    p75Annual: 99380,
    meanAnnual: 81990,
    employment: 939700,
    wageSourceUrl: 'https://www.bls.gov/ooh/business-and-financial/human-resources-specialists.htm?vid=2120408',
    wageSourceName: 'BLS Occupational Outlook Handbook — Human Resources Specialists',
    growth: { pct: 6, period: '2025–35', sourceUrl: 'https://www.bls.gov/ooh/business-and-financial/human-resources-specialists.htm?vid=2120408' },
    hook: 'Every industry hires HR — which makes location and specialisation the two levers that move this salary.',
    intro: [
      'Human resources specialists work in every industry and every state, which makes this one of the most location-flexible professions in the batch. Pay spreads by specialisation — recruiting, compensation, benefits, HR business partnering — and by company size. The median above is the national midpoint across all of them.',
      'Because the job exists everywhere, the after-rent comparison matters more than chasing a slightly higher gross in an expensive metro. See the state table, then test an offer in the [salary-after-tax calculator](/salary-after-tax).',
    ],
    notes: [
      {
        heading: 'Specialisation is the pay ladder',
        paragraphs: [
          'Generalist roles cluster near the lower half of the range; compensation, benefits and HRIS specialisations, and business-partner roles in large companies, sit higher. Certifications can help signal specialisation, but scope — headcount supported, budget owned, systems run — is what employers price.',
          'Recruiting-heavy roles sometimes carry variable pay tied to hiring volume. Budget on base salary after rent and treat variable pay as savings fuel, as our [budgeting guides](/budgeting) advise.',
        ],
      },
      {
        heading: 'Remote HR and state employment law',
        paragraphs: [
          'HR work is partly remote-friendly, but employment law is state-specific, so employers value specialists who know the states their workforce sits in. That knowledge is portable leverage: it can justify a national-band remote role while you live where rent is low.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which HR specialisations pay most?',
        a: 'Compensation, benefits, HRIS and senior business-partner roles generally sit in the upper half of the range, while generalist and coordinator roles sit lower. Exact premiums vary by industry and company size; use the percentile range here as the benchmark.',
      },
    ],
    related: ['marketing-manager', 'accountant', 'teacher'],
    sourcesLastChecked: 'December 12, 2026',
  },
];

