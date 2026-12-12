/**
 * LivWorthy content sections — Business, Jobs & Career, Rent & Housing,
 * Tax Comparisons (user decision, 12 Dec 2026: structure first, content
 * keeps being added inside).
 *
 * Each section is a real indexable hub (/business, /jobs, /rent, /tax)
 * with guide articles at /<section>/<slug>, rendered by
 * scripts/section-pages.ts from this registry and collected into
 * sitemap-sections.xml. English root only — no localized section routes
 * (same Stage 4 pattern as the blog).
 *
 * To publish a new guide: add one entry to the section's article file in
 * src/data/section-articles/ (data only), then run the normal build.
 *
 * PUBLISHING CHECKLIST (standing rules):
 * - 1,200–1,500 words, mobile-first: short paragraphs, clear subheadings.
 * - Salary / cost-of-living angle in every guide: what you actually keep.
 * - Verified figures only, every figure carries its year (2027–28 target;
 *   elapsed-year data belongs in the Archive section).
 * - Source link at the exact claim + authoritative external links +
 *   internal links (calculator / guide / city / state) woven into the body.
 *   Write links as [anchor](https://…) or [anchor](/internal-path).
 * - Clean straight layout — no circle/round elements anywhere.
 */

import { BUSINESS_ARTICLES } from './section-articles/business';
import { JOBS_ARTICLES } from './section-articles/jobs';
import { RENT_ARTICLES } from './section-articles/rent';
import { TAX_ARTICLES } from './section-articles/tax';

export interface SectionStat {
  label: string;
  value: string;
  note?: string;
}

export interface SectionArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SectionRelatedLink {
  label: string;
  href: string;
  kind: 'calculator' | 'guide' | 'report';
}

export interface SectionArticle {
  slug: string;
  title: string;
  /** Meta description for the article page. */
  description: string;
  /** Short summary shown on the section hub card and as the article lede. */
  excerpt: string;
  /** ISO date, e.g. '2026-12-12'. */
  date: string;
  category: string;
  readingMinutes: number;
  heroStats: SectionStat[];
  sections: SectionArticleSection[];
  callout?: { title: string; text: string };
  related: SectionRelatedLink[];
}

export interface ContentSection {
  /** Route segment: /business, /jobs, /rent, /tax */
  slug: 'business' | 'jobs' | 'rent' | 'tax';
  /** Short nav label. */
  navLabel: string;
  /** Hub H1. */
  heading: string;
  /** Hub meta title (without the | LivWorthy suffix). */
  title: string;
  /** Hub meta description. */
  description: string;
  /** Hub intro paragraphs (indexable landing copy, not a placeholder). */
  intro: string[];
  /** Topic lines shown on the hub: what this section covers. */
  covers: string[];
  articles: SectionArticle[];
}

export const CONTENT_SECTIONS: ContentSection[] = [
  {
    slug: 'business',
    navLabel: 'Business',
    heading: 'Business guides: which business works best, and where',
    title: 'Business Guides & Ideas 2027 — Where a Business Actually Pays | LivWorthy',
    description:
      'Which business is best in which city or country in 2027 — setup, tax and rent compared with verified figures, so you can see what a business actually leaves you.',
    intro: [
      'Starting a business is only half the decision. The other half is where you start it — because the same one-person business keeps a very different amount in Dubai, London, Berlin or Texas once tax, rent and everyday costs have taken their share. That is the angle every guide in this section takes: not "how to get rich", but what a realistic business actually leaves you, in a real place, with numbers you can check.',
      'We compare business locations the same way we compare salaries: verified tax rules, sourced rent, and the monthly math of what survives. Business ideas here are judged on startup cost and time to first income, never on hype — and every figure carries its year and its source, so you can see exactly where each number came from before you bet your savings on it.',
    ],
    covers: [
      'Which business is best in which city or country',
      'Business ideas by startup budget, with honest cost ranges',
      'Setup and tax compared: free zones, limited companies, sole traders',
      'Keeping your salary while you start — the side-income math',
    ],
    articles: BUSINESS_ARTICLES,
  },
  {
    slug: 'jobs',
    navLabel: 'Jobs & Career',
    heading: 'Jobs & career: trending roles, AI-safe work, and where careers pay',
    title: 'Jobs & Career Guides 2027 — Trending and AI-Safe Jobs by Pay After Rent | LivWorthy',
    description:
      'Trending jobs, AI-safe careers AI cannot cover, and the cities where each role actually pays — BLS-sourced pay and growth, checked against tax and rent.',
    intro: [
      'A job title is not a plan. What matters is whether the role is growing, whether AI can do it instead of you, and whether the pay survives the rent in the city where the jobs are. This section answers all three together: trending jobs and AI-safe careers, sourced from official labor data, then run through the same take-home-minus-rent equation as our calculators.',
      'Every pay and growth figure here comes from an official source like the U.S. Bureau of Labor Statistics, labeled with its period. Then we do the part most career sites skip: subtract tax, subtract rent, and show what is actually left — because a higher salary in a high-rent city can leave you poorer than a modest one somewhere cheaper.',
    ],
    covers: [
      'Fastest-growing and trending jobs, with official pay and openings data',
      'AI-safe jobs: hands-on roles AI cannot cover, ranked by pay after rent',
      'Best city for your role: salary after tax minus rent, city by city',
      'Career options and career changes, judged on training time and AI risk',
    ],
    articles: JOBS_ARTICLES,
  },
  {
    slug: 'rent',
    navLabel: 'Rent & Housing',
    heading: 'Rent & housing: what rent your salary can really carry',
    title: 'Rent & Housing Guides 2027 — How Much Rent You Can Afford by City | LivWorthy',
    description:
      'How much rent you can afford in 2027, tested city by city with sourced rents — London, Dubai, Toronto, Sydney, Berlin and New York, against verified take-home pay.',
    intro: [
      'Rent is the biggest line in most budgets, and the one most salary advice treats as an afterthought. Here it is the main event: how much rent a given salary can actually carry, which big cities are genuinely cheap to rent in once tax is counted, and when buying beats renting — all with sourced rent figures, labeled with the period they were observed.',
      'The famous 30% rule sounds simple until you test it against real cities. In some of our flagship cities a typical one-bedroom takes about a fifth of take-home pay; in others it takes close to half. The guides in this section show that math city by city, so a relocation offer or a new lease never surprises you after you sign.',
    ],
    covers: [
      'How much rent you can afford — the 30% rule tested in real cities',
      'Cheapest big cities to rent in where salaries still go far',
      'Renting vs buying: break-even math by city',
      'Landlord screening rules like New York’s 40x rule, explained',
    ],
    articles: RENT_ARTICLES,
  },
  {
    slug: 'tax',
    navLabel: 'Tax Comparisons',
    heading: 'Tax comparisons: where you keep the most of what you earn',
    title: 'Tax Rate Comparisons 2027 — What You Keep on the Same Salary by City | LivWorthy',
    description:
      'Income tax and total deductions compared across New York, London, Dubai, Toronto, Sydney and Berlin — ranked by what you actually keep after tax and rent.',
    intro: [
      'Two people on the same headline salary can live completely different lives, and tax is usually the reason. Total deductions on our verified flagship salaries run from 0% in Dubai to close to 40% in Berlin — before rent even enters the picture. This section compares tax the honest way: not just the rate, but what lands in your account and what is left after housing.',
      'Every comparison here uses the same verified figures as the LivWorthy calculators, with the tax authority linked at each claim. We also cover the breaks that change the answer for movers — expat regimes like the Netherlands 30% ruling and zero-tax salary countries — including the eligibility fine print that decides whether the break applies to you at all.',
    ],
    covers: [
      'Lowest income tax countries, ranked by what you keep',
      'Total deductions compared: tax plus social contributions, city by city',
      'Expat tax breaks and zero-tax salaries, with eligibility caveats',
      'No-income-tax states and regions, compared on take-home pay',
    ],
    articles: TAX_ARTICLES,
  },
];

export function getContentSection(slug: string): ContentSection | undefined {
  return CONTENT_SECTIONS.find((s) => s.slug === slug);
}
