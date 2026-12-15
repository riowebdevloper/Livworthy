import type { SectionArticle } from '../sections';

/**
 * Salary & Take-Home section guides (Nick, 15 Dec 2026: the header
 * "Salary & Take-Home" link must land on a real section hub, not the
 * homepage-like calculator shell). Figures are the verified flagship
 * computations already published across LivWorthy, year-labelled, with
 * the authority linked at the claim.
 */
export const SALARY_ARTICLES: SectionArticle[] = [
  {
    slug: 'how-much-of-your-salary-you-actually-keep-2027',
    title: 'How Much of Your Salary Do You Actually Keep in 2027?',
    description:
      'On verified flagship salaries, deductions run from 0% in Dubai to 39.9% in Berlin — and rent then decides what is left. The honest take-home math for 2027 planning, city by city.',
    excerpt:
      'Your offer letter shows one number. Your bank account sees another, and your landlord sees a third. Here is what a salary actually becomes, step by step.',
    date: '2026-12-15',
    category: 'Salary Guide',
    readingMinutes: 7,
    heroStats: [
      { label: 'New York, $100,000 a year', value: '$5,894 a month net', note: '29.3% deducted, verified computation' },
      { label: 'London, £75,000 a year', value: '£4,505 a month net', note: '27.9% deducted through PAYE' },
      { label: 'Dubai, AED 300,000 a year', value: 'AED 25,000 a month net', note: '0% personal income tax on salary' },
    ],
    sections: [
      {
        heading: 'Salary in short',
        paragraphs: [
          'Be honest — when someone tells you their salary, which number do you picture? The big one on the offer letter, right? Almost nobody pictures the smaller one that actually lands in the account. That gap is where most money disappointment lives, so let us close it properly.',
        ],
        bullets: [
          'The number that matters: monthly take-home pay after every deduction, not the gross headline.',
          'Who this is for: anyone comparing offers, cities, or a move in 2027.',
          'The range is huge: 0% deducted in Dubai, 39.9% in Berlin, on our verified flagship salaries.',
          'Rent is step two: a low-tax city can still leave you keeping less once housing is paid.',
          'Do not miss this: always ask what deductions buy — in Berlin they include health and pension cover.',
        ],
      },
      {
        heading: 'Step 1: gross becomes net',
        paragraphs: [
          'Start with New York. A $100,000 salary sounds like $8,333 a month, but federal tax under the [IRS federal brackets](https://www.irs.gov/filing/federal-income-tax-rates-and-brackets), New York State and City tax, and Social Security and Medicare at the [Social Security Administration rates](https://www.ssa.gov/oact/progdata/taxRates.html) take 29.3% in our verified computation. What lands is $5,894 a month. Same story, different accent, in London: £75,000 a year becomes £4,505 a month after PAYE income tax and National Insurance under the [GOV.UK income tax rates](https://www.gov.uk/income-tax-rates), a 27.9% deduction.',
          '**The number:** $100,000 gross is $5,894 a month in New York; £75,000 gross is £4,505 a month in London. **Tip:** run your own offer through the [salary after tax calculator](/salary-after-tax) before you compare it with anything — gross-to-gross comparisons lie.',
        ],
      },
      {
        heading: 'Step 2: the zero-tax and high-deduction extremes',
        paragraphs: [
          'Dubai is the cleanest case on the site: AED 300,000 a year is AED 25,000 a month, full stop, because the UAE charges no personal income tax on salary — the [UAE Federal Tax Authority](https://tax.gov.ae/en/) taxes company profit, not your paycheck. Berlin is the opposite extreme: €80,000 a year for a single person in Tax Class I with no church tax nets €4,004 a month, with 39.9% deducted. But hold on before you judge Berlin — that 39.9% includes pension, health, unemployment and care insurance. In Dubai you arrange some of that yourself. Comparing deduction percentages without asking what they buy is the classic relocation mistake, and we unpack it in [lowest income tax countries, ranked by what you keep](/tax/lowest-income-tax-countries-2027-what-you-keep).',
          '**The number:** 0% deducted in Dubai versus 39.9% in Berlin — yet Berlin still saves about €2,066 a month in our basket, roughly 52% of net pay. **Tip:** rank cities by savings after rent, never by tax rate alone.',
        ],
      },
      {
        heading: 'Step 3: rent takes its cut',
        paragraphs: [
          'Now the landlord. New York rent in our flagship basket is $2,729 a month (HUD FY2027), which leaves about $1,573 a month saved after rent and essentials on that $100,000 salary. London rent is £1,774 a month from ONS October 2026, leaving £1,461 saved on £75,000. Dubai rent is AED 7,292 a month from Ejari registered contracts, leaving AED 9,108 saved. See the pattern? The tax step and the rent step are both big, and either one can flip which city wins. That is exactly why our [salary vs city guides](/salary-vs-city) and [rent section](/rent) exist — and why [gross versus net salary](/blog/gross-vs-net-salary-explained) is worth five minutes before any move.',
        ],
        table: {
          headers: ['City and salary', 'Take-home a month', 'Rent a month', 'Left saved a month'],
          rows: [
            ['New York, $100,000', '$5,894', '$2,729 (HUD FY2027)', 'About $1,573'],
            ['London, £75,000', '£4,505', '£1,774 (ONS Oct 2026)', '£1,461'],
            ['Dubai, AED 300,000', 'AED 25,000', 'AED 7,292 (Ejari)', 'AED 9,108'],
            ['Berlin, €80,000', '€4,004', '€854 existing-stock warm rent', '€2,066'],
          ],
        },
      },
      {
        heading: 'How to check your own offer in five minutes',
        paragraphs: [
          'First, convert the gross offer to monthly net with current verified rates. Second, subtract a realistic rent for the neighbourhood you would actually live in — not the cheapest listing on the internet. Third, look at the savings share, not just the amount, and ask whether it survives a bad month. If you want the reverse question — what gross salary a city demands — use the [salary needed calculator](/salary-needed), and put two finalists head to head in the [city comparison tool](/compare).',
          'One honest caveat: flagship figures are verified computations for the stated salary, tax class and year, framed for 2027 planning. Your exact net moves with allowances, family status, pension choices and local rules, so treat these as the honest starting point, not personal tax advice.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          '**Is a higher gross salary always better?** No. A higher gross in a high-rent, high-deduction city can leave less saved than a lower gross somewhere gentler — Berlin versus New York above is the proof. **What percentage of salary should rent take?** The old 30% rule is a starting point, not a law; we test it city by city in [how much of your salary should go to rent](/blog/how-much-of-your-salary-should-go-to-rent). **Where do I start?** With your own number in the [salary after tax calculator](/salary-after-tax), then your city guide from [city salary guides](/guides).',
        ],
      },
    ],
    callout: {
      title: 'The one-line version',
      text: 'Gross is marketing, net is money, and net minus rent is your life. On verified flagship salaries that final number runs from about $1,573 a month in New York to AED 9,108 in Dubai — check yours before you sign anything.',
    },
    related: [
      { label: 'Salary after tax calculator', href: '/salary-after-tax', kind: 'calculator' },
      { label: 'NYC $100K guide', href: '/guides/nyc-100k', kind: 'guide' },
      { label: 'London £75K guide', href: '/guides/london-75k', kind: 'guide' },
      { label: 'Compare two cities', href: '/compare', kind: 'calculator' },
    ],
  },
  {
    slug: 'reading-your-payslip-where-the-money-goes-2027',
    title: 'Reading Your Payslip in 2027: Where the Money Actually Goes',
    description:
      'Gross pay, tax, social contributions, pension, net pay — what each payslip line means, with verified examples from New York, London, Toronto, Sydney and Berlin.',
    excerpt:
      'Your payslip is not boring paperwork. It is the receipt for the biggest purchase of your life — your own labour. Here is how to read every line.',
    date: '2026-12-15',
    category: 'Salary Guide',
    readingMinutes: 6,
    heroStats: [
      { label: 'Toronto, CA$100,000 a year', value: 'CA$6,184 a month net', note: '25.8% deducted: federal, Ontario, CPP, EI' },
      { label: 'Sydney, A$120,000 a year', value: 'A$7,590 a month net', note: '24.1% deducted, super paid on top' },
      { label: 'Berlin, €80,000 a year', value: '€4,004 a month net', note: '39.9% deducted, insurance included' },
    ],
    sections: [
      {
        heading: 'Payslip in short',
        paragraphs: [
          'Quick test: can you explain every line on your last payslip, right now, from memory? Most people cannot, and that is exactly how quiet over-deductions survive for years. Five minutes with this guide and you will never skim a payslip again.',
        ],
        bullets: [
          'Gross pay: the headline before anything is taken — useful for offers, useless for budgeting.',
          'Income tax: usually progressive, so only the slice above each threshold pays the higher rate.',
          'Social contributions: pension, health, unemployment — deductions that buy you something.',
          'Net pay: the only line your rent, food and savings ever see.',
          'Do not miss this: employer contributions on top of salary, like Sydney super, are real pay too.',
        ],
      },
      {
        heading: 'The tax lines, with real examples',
        paragraphs: [
          'Toronto shows how many hands a payslip can have. On CA$100,000 a year, our verified computation deducts 25.8% in total: CA$13,302 federal tax, CA$6,723 Ontario tax, CA$4,646 in CPP pension contributions and CA$1,123 in EI premiums, leaving CA$6,184 a month. Four lines, four different jobs — only two of them are "tax" in the narrow sense. London is simpler to read: PAYE income tax plus National Insurance under [GOV.UK rates](https://www.gov.uk/income-tax-rates) take 27.9% of £75,000, leaving £4,505 a month. New York stacks federal, state and city tax plus Social Security and Medicare to reach 29.3% on $100,000, leaving $5,894 a month.',
          '**The number:** the same "tax" word hides 24.1% in Sydney, 25.8% in Toronto, 27.9% in London, 29.3% in New York and 39.9% in Berlin. **Tip:** when comparing offers across countries, compare total deductions and what they include — our [tax comparisons](/tax) do exactly that.',
        ],
      },
      {
        heading: 'The lines that are secretly good news',
        paragraphs: [
          'Sydney is the payslip people misread most. On A$120,000, deductions are A$26,520 income tax plus A$2,400 Medicare levy — 24.1% total, A$7,590 a month net. But employer superannuation of 12%, A$14,400 a year, is paid on top of salary into your retirement fund. It never touches your payslip deductions, yet it is absolutely part of your pay. Berlin is the mirror image: the 39.9% deduction looks brutal until you notice it already bought pension, health, unemployment and care cover. And Dubai\'s payslip is the shortest in the world: AED 300,000 a year, AED 25,000 a month, no salary tax line at all — which also means retirement and cover are your own homework, as we explain in [Dubai tax-free salary is not cost-free](/blog/dubai-tax-free-salary-not-cost-free).',
        ],
      },
      {
        heading: 'Five checks to run on your next payslip',
        paragraphs: [
          'One: is the gross what your contract says, including any overtime or bonus you were promised? Two: is your tax code or withholding setting right — a wrong code quietly over-deducts all year, and our [W-4 refund trap guide](/money-tips/tax-withholding-w4-refund-trap-2027) shows the US version of that leak. Three: are pension contributions at the level you chose, and is your employer matching what they promised? Four: do the deductions roughly match a calculator run — put your salary into the [salary after tax calculator](/salary-after-tax) and investigate any big gap. Five: is net pay what your budget assumes? If your budget was built on gross, rebuild it on net with the [budgeting guides](/budgeting) before the month rebuilds it for you.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          '**Why is my first payslip smaller than expected?** Usually withholding settings, a partial first month, or pension enrolment starting immediately. **Is a big tax refund good news?** It means you lent the government money interest-free all year; fixing withholding puts it back in each paycheck. **Where can I see full city examples?** The [Toronto CA$100K guide](/guides/toronto-100k), [Sydney A$120K guide](/guides/sydney-120k) and [Berlin €80K guide](/guides/berlin-80k) show every line.',
        ],
      },
    ],
    callout: {
      title: 'Read it like a receipt',
      text: 'Gross is the price tag, deductions are the itemised bill, net is what you carried home. Once you read your payslip that way, every offer, raise and relocation gets easier to judge.',
    },
    related: [
      { label: 'Salary after tax calculator', href: '/salary-after-tax', kind: 'calculator' },
      { label: 'Toronto CA$100K guide', href: '/guides/toronto-100k', kind: 'guide' },
      { label: 'Tax comparisons', href: '/tax', kind: 'guide' },
      { label: 'Profession salaries', href: '/professions', kind: 'guide' },
    ],
  },
  {
    slug: 'hourly-pay-to-salary-what-your-rate-really-means-2027',
    title: 'Hourly Pay to Salary in 2027: What Your Rate Really Means a Month',
    description:
      '$25 an hour is about $52,000 a year before tax — but monthly take-home, unpaid time off and rent decide what it really means. The honest hourly-to-salary math for 2027.',
    excerpt:
      'Hourly rates feel simple until rent is due monthly. Here is how to turn any hourly rate into real monthly take-home pay, without fooling yourself.',
    date: '2026-12-15',
    category: 'Salary Guide',
    readingMinutes: 6,
    heroStats: [
      { label: '$25 an hour, full-time', value: 'About $52,000 a year gross', note: '40 hours a week, 52 weeks, before tax' },
      { label: 'The unpaid-time catch', value: '2 weeks off ≈ $2,000 gone', note: 'At $25 an hour, if leave is unpaid' },
      { label: 'New York rent check', value: '$2,729 a month', note: 'HUD FY2027 flagship basket rent' },
    ],
    sections: [
      {
        heading: 'Hourly pay in short',
        paragraphs: [
          'Someone offers you $25 an hour. Sounds decent, right? But your landlord does not accept hourly rent, and the tax office does not care how the money was earned. Let us turn that rate into the monthly number your life actually runs on.',
        ],
        bullets: [
          'The quick math: hourly rate × hours a week × 52 ÷ 12 is your gross month.',
          'Full-time $25 an hour is about $52,000 a year gross — before a single deduction.',
          'Unpaid leave, sick days and quiet weeks come straight off that headline.',
          'Take-home is what survives tax; rent is what survives take-home.',
          'Do not miss this: a salary with paid leave can beat a higher hourly rate without it.',
        ],
      },
      {
        heading: 'Step 1: annualise it honestly',
        paragraphs: [
          'The standard shortcut is rate × 2,080 hours for a 40-hour week across 52 weeks. At $25 an hour that is $52,000 a year gross, or about $4,333 a month gross. We worked this example in full in [$25 an hour: how much a year](/blog/25-dollars-an-hour-how-much-a-year-2027). But here is the catch nobody puts in the job ad: 2,080 hours assumes you are paid for every week of the year. Two weeks of unpaid time off at $25 an hour is about $2,000 gone. A salaried colleague on the same money keeps getting paid on the beach. When you compare hourly against salary, price the leave, the sick days and the public holidays — or you are comparing a best case against a guarantee.',
          '**The number:** $25 an hour full-time is about $52,000 gross, but two unpaid weeks cut it to about $50,000. **Tip:** ask one question before accepting hourly work — which hours are guaranteed, and which are merely hoped for?',
        ],
      },
      {
        heading: 'Step 2: tax, then rent',
        paragraphs: [
          'Gross is still not money you can spend. Federal tax under the [IRS brackets](https://www.irs.gov/filing/federal-income-tax-rates-and-brackets) plus Social Security and Medicare, and state or city tax where it applies, come off first — our verified New York computation deducts 29.3% at $100,000, and while the percentage is lower at $52,000, the direction is the same. Run your exact rate and city through the [salary after tax calculator](/salary-after-tax) rather than guessing. Then rent: at $2,729 a month in our New York flagship basket (HUD FY2027), housing alone would swallow most of a $25-an-hour take-home, which is why [what salary you need in each city](/salary-vs-city/what-salary-do-you-need-in-each-city-2027) matters more than the rate itself. The same $25 an hour in a cheaper-rent city is a completely different life.',
        ],
      },
      {
        heading: 'Step 3: compare offers like an adult',
        paragraphs: [
          'Put every offer on the same footing: monthly take-home, minus realistic rent, equals what is left. Add the invisible lines — paid leave, pension match, health cover — because Berlin-style deductions that include insurance and Sydney-style super on top of salary show how much pay hides outside the rate. Our [job offers comparison](/job-offers) and [profession salaries](/professions) are built for this, and if the hourly work is freelance, the [freelance rate calculator](/tools/freelance-rate-calculator) helps you price the unpaid hours too. A rate is just a headline; the monthly remainder is the job.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          '**How much is $25 an hour a month?** About $4,333 gross at 40 hours a week, less after tax, and less again in any month with unpaid time off. **Is hourly or salary better?** Whichever leaves more saved after tax, rent and unpaid time — there is no universal winner. **Where do I check my city?** Start with [city salary guides](/guides) and the [salary needed calculator](/salary-needed).',
        ],
      },
    ],
    callout: {
      title: 'Convert before you compare',
      text: 'Hourly rate × guaranteed hours, minus tax, minus rent. Do that one conversion and job ads stop being able to flatter you.',
    },
    related: [
      { label: 'Salary after tax calculator', href: '/salary-after-tax', kind: 'calculator' },
      { label: 'Salary needed calculator', href: '/salary-needed', kind: 'calculator' },
      { label: 'Compare job offers', href: '/job-offers', kind: 'calculator' },
      { label: 'Jobs & career guides', href: '/jobs', kind: 'guide' },
    ],
  },
];
