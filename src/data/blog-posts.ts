/**
 * LivWorthy Blog — data-driven article registry.
 *
 * Every blog post is a structured entry in BLOG_POSTS below. The static
 * generator (scripts/blog-pages.ts) renders the /blog index and one
 * /blog/<slug> page per entry, and the build adds them to sitemap-blog.xml.
 *
 * To publish a new post: add one entry to BLOG_POSTS (data only — no code
 * changes), then run the normal build. Keep the publishing pace natural
 * (5–7 posts per week, never a bulk dump) and use only verified figures.
 *
 * PUBLISHING CHECKLIST (standing rule, user 4 Dec 2026):
 * - 1,200–1,500 words, mobile-first: short paragraphs, clear subheadings.
 * - Internal links in the body: the relevant calculator, guide or report.
 * - Authoritative EXTERNAL source links in the body wherever a figure or
 *   rule is cited (tax authority, statistics office, official dataset) —
 *   natural anchor text at the claim, never a footer link dump, never a
 *   promotional or unrelated link. Write links as [anchor](https://…).
 * - Figures verified against independent sources before publishing.
 */

export interface BlogStat {
  label: string;
  value: string;
  note?: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogRelatedLink {
  label: string;
  href: string;
  kind: 'calculator' | 'guide' | 'report';
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Meta description for the post page. */
  description: string;
  /** Short summary shown on the /blog index card and as the article lede. */
  excerpt: string;
  /** ISO date, e.g. '2026-12-04'. */
  date: string;
  category: string;
  readingMinutes: number;
  heroStats: BlogStat[];
  sections: BlogSection[];
  callout?: { title: string; text: string };
  related: BlogRelatedLink[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'gross-vs-net-salary-explained',
    title: "Gross vs Net Salary: What Your Offer Letter Isn't Telling You",
    description:
      'Your offer letter shows the gross salary. Your life runs on the net. Here is where the difference goes, why the same pay feels different in every city, and how to check your real number before you sign.',
    excerpt:
      'The number in your offer letter is not the number you live on. Between the two sit taxes, social contributions and rent — and the gap is bigger, and more predictable, than most people think.',
    date: '2026-12-04',
    category: 'Salary Basics',
    readingMinutes: 5,
    heroStats: [
      { label: 'Gross salary (NYC offer)', value: '$100,000 / year', note: 'The number on the offer letter' },
      { label: 'Total deductions', value: '29.1%', note: 'Tax + social contributions' },
      { label: 'Net take-home', value: '$5,907 / month', note: 'The number you actually live on' },
      { label: 'Left after rent', value: '~$1,660 / month', note: 'After typical rent of ~$2,655' },
    ],
    sections: [
      {
        heading: 'Two numbers, one job',
        paragraphs: [
          'Every offer letter leads with the same number: your gross salary. It is the biggest, cleanest figure in the document, and it is the one we repeat to friends and family. But gross pay is really just a starting point — it is what your employer budgets for you before governments take their share, not what lands in your bank account.',
          'Net salary is what is left after all mandatory deductions are taken out of each paycheck: income tax, and the social contributions that fund things like pensions and public healthcare. That net figure, divided by twelve, is the amount your rent, groceries, transport and savings actually have to fit inside. When people say a salary "feels" smaller than it looked on paper, this gap between gross and net is almost always why.',
          'The gap is not a rounding error, either. Depending on where you live, somewhere between a fifth and two-fifths of a typical salary never reaches the employee. So comparing two offers — or the same offer in two different cities — by gross salary alone is comparing the wrong numbers.',
        ],
      },
      {
        heading: 'A real example: $100,000 in New York City',
        paragraphs: [
          'Take a concrete case: a $100,000 gross salary in New York City. Run it through the actual deduction rules and the total taken out comes to about 29.1% — [federal income tax](https://www.irs.gov/filing/federal-income-tax-rates-and-brackets), [New York State tax](https://www.tax.ny.gov/pdf/publications/withholding/nys50_t_nys.pdf), New York City tax, plus [Social Security and Medicare contributions](https://www.ssa.gov/oact/progdata/taxRates.html). What survives is a net take-home of $5,907 a month.',
          'Now put that net pay up against real life in the city. A [typical one-bedroom rent](https://www.huduser.gov/portal/datasets/fmr.html) runs to roughly $2,655 a month, which comes straight off the top of that $5,907. After rent and the rest of everyday living costs, a careful budget on this salary leaves around $1,660 a month that can actually go to savings. That is a perfectly workable life — but it is a very different picture from the one "$100K in New York" paints in your head when you first read the offer.',
          'None of this means the offer is bad. It means the offer letter is an incomplete document. It tells you what the job pays; it says nothing about what the job leaves you.',
        ],
      },
      {
        heading: 'Where the missing money actually goes',
        paragraphs: [
          'It helps to know what you are paying for, because "deductions" on a payslip hide several very different things. Broadly, the money leaves in three buckets:',
        ],
        bullets: [
          'Income tax — charged in layers. In the US there is a federal layer, often a state layer, and in a few places a city layer on top of both. Each layer has its own brackets, so your marginal rate and your effective rate are never the same number.',
          'Social contributions — the payroll deductions with names like Social Security and Medicare in the US. These are not optional and they are not really "tax" in the everyday sense: they fund pensions, healthcare and insurance systems you will rely on later.',
          'Everything else your employer deducts before payday — things like retirement plan contributions you opted into or health insurance premiums. These vary by employer, which is one more reason two identical gross salaries can produce different paychecks.',
        ],
      },
      {
        heading: 'Why the same gross feels rich in one city and tight in another',
        paragraphs: [
          'Here is the part offer letters really hide: the value of a salary is set by two things, and the letter only shows one of them. The first is deductions, which change with the tax rules of the place you live — some jurisdictions take a large share and fund extensive public services with it, others take almost nothing and leave you to buy those services yourself.',
          'The second is what the net has to cover, and rent dominates it. In the New York example above, rent alone swallows about 45% of take-home pay — our [2026 Salary-to-Rent Index](/reports/salary-to-rent-index) measures exactly this squeeze across the world\'s major metros. Move the same salary to a city where a comparable home costs half as much, and the identical paycheck suddenly leaves room to save, travel and breathe — without the job itself changing at all.',
          'This is why "Is $100K a good salary?" has no honest answer without a city attached to it. The salary is only half the equation. The city is the other half.',
        ],
      },
      {
        heading: 'How to check your own number',
        paragraphs: [
          'Before you sign anything — or turn down a relocation because the gross looked underwhelming — run the numbers in this order. First, convert the gross offer into net take-home for the actual city, using the real tax and contribution rules rather than a flat guess. Second, subtract a realistic rent for that city, not the rent you pay now. Third, look at what is left: that remainder, not the headline salary, is what the offer is really worth to you.',
          'We built the LivWorthy [Salary After Tax calculator](/salary-after-tax) to do the first step properly — it applies the statutory rules for each city instead of a rough percentage. And if New York is the city in question, our full [guide to living on $100K in NYC](/guides/nyc-100k) walks through the same worked example in more detail, line by line.',
          'An offer letter is written to make a number look good. Thirty seconds of arithmetic makes it honest.',
        ],
      },
    ],
    callout: {
      title: 'The one-line version',
      text: 'Never judge an offer by its gross. Judge it by what is left after tax and rent in the city where you will actually live — that leftover is your real salary.',
    },
    related: [
      { label: 'Salary After Tax Calculator', href: '/salary-after-tax', kind: 'calculator' },
      { label: 'Guide: Living on $100K in New York City', href: '/guides/nyc-100k', kind: 'guide' },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
