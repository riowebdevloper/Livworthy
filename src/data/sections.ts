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

import { SALARY_ARTICLES } from './section-articles/salary';
import { BUSINESS_ARTICLES } from './section-articles/business';
import { BUSINESS_IDEAS_ARTICLES } from './section-articles/business-ideas';
import { JOBS_ARTICLES } from './section-articles/jobs';
import { RENT_ARTICLES } from './section-articles/rent';
import { TAX_ARTICLES } from './section-articles/tax';
import { SALARY_VS_CITY_ARTICLES } from './section-articles/salary-vs-city';
import { BUDGETING_ARTICLES } from './section-articles/budgeting';
import { SAVING_ARTICLES } from './section-articles/saving';
import { DEBT_ARTICLES } from './section-articles/debt';
import { INVESTING_ARTICLES } from './section-articles/investing';
import { RETIREMENT_ARTICLES } from './section-articles/retirement';
import { FAMILY_ARTICLES } from './section-articles/family';
import { TRAVEL_ARTICLES } from './section-articles/travel';
import { HEALTH_ARTICLES } from './section-articles/health';
import { EDUCATION_ARTICLES } from './section-articles/education';
import { BANKING_ARTICLES } from './section-articles/banking';
import { MONEY_TIPS_ARTICLES } from './section-articles/money-tips';
import { EARN_MONEY_ONLINE_ARTICLES } from './section-articles/earn-money-online';
import { LIFE_STAGES_ARTICLES } from './section-articles/life-stages';

export interface SectionStat {
  label: string;
  value: string;
  note?: string;
}

export interface SectionArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  /** Comparison table (article template): scrolls cleanly on mobile. */
  table?: { headers: string[]; rows: string[][] };
}

export interface SectionRelatedLink {
  label: string;
  href: string;
  kind: 'calculator' | 'guide' | 'report';
}

export interface SectionArticle {
  slug: string;
  /**
   * Optional byline override (src/data/authors.ts). Leave unset: the
   * author is assigned automatically by section (Money Tips rotates).
   */
  authorId?: import('./authors').AuthorId;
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
  /** Route segment: /business, /business-ideas, /jobs, /rent, /tax, /salary-vs-city */
  slug: string;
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
  /**
   * Optional curated cross-links to existing guides in other sections,
   * shown on the hub (Money Tips pillar aggregates relevant guides
   * instead of duplicating them).
   */
  crossLinks?: { label: string; href: string; note: string }[];
}

export const CONTENT_SECTIONS: ContentSection[] = [
  {
    slug: 'salary',
    navLabel: 'Salary & Take-Home',
    heading: 'Salary & take-home pay: what your salary actually becomes',
    title: 'Salary & Take-Home Pay Guides 2027 — What You Keep After Tax and Rent | LivWorthy',
    description:
      'Salary and take-home pay guides for 2027: gross vs net, reading your payslip, hourly pay converted honestly, and verified take-home figures for New York, London, Dubai, Toronto, Sydney and Berlin.',
    intro: [
      'Your salary is three different numbers wearing one name. There is the gross headline on the offer letter, the take-home pay that actually lands after tax and contributions, and what is left once rent and everyday costs have taken their share. This section works through all three, in that order, with verified figures — $100,000 in New York landing as $5,894 a month, £75,000 in London as £4,505, AED 300,000 in Dubai as a full AED 25,000 with 0% salary tax.',
      'Start with the guides below, then run your own offer through the salary after tax calculator. Existing salary guides from across LivWorthy — gross vs net, city salary verdicts, hourly pay, tax comparisons — are linked here rather than duplicated, so this hub is the one place that answers the only question that matters: what do I actually keep?',
    ],
    covers: [
      'Gross vs net salary: what your offer letter is not telling you',
      'Reading your payslip: tax, social contributions, pension and net pay',
      'Hourly pay converted to real monthly take-home, unpaid time included',
      'Verified take-home pay by city, then rent and what is left saved',
      'Is this salary good in this city? Honest monthly math, city by city',
    ],
    articles: SALARY_ARTICLES,
    crossLinks: [
      { label: 'Gross vs Net Salary, Explained', href: '/blog/gross-vs-net-salary-explained', note: 'Blog — the offer-letter number versus the bank-account number' },
      { label: 'Is £75,000 a Good Salary in London?', href: '/blog/is-75000-good-salary-london', note: 'Blog — £4,505 a month net, £1,774 rent, £1,461 left' },
      { label: 'Is AED 300,000 a Good Salary in Dubai?', href: '/blog/is-aed-300k-salary-good-in-dubai', note: 'Blog — 0% tax, AED 25,000 a month, honest monthly math' },
      { label: 'Is $100,000 a Good Salary in Toronto?', href: '/blog/is-100000-good-salary-in-toronto', note: 'Blog — CA$6,184 a month net after 25.8% deductions' },
      { label: 'Lowest Income Tax Countries, Ranked by What You Keep', href: '/tax/lowest-income-tax-countries-2027-what-you-keep', note: 'Tax — why Berlin keeps a bigger share than New York' },
      { label: 'What Salary Do You Need in Each City?', href: '/salary-vs-city/what-salary-do-you-need-in-each-city-2027', note: 'Salary vs City — comfortable-single math, worked backwards' },
      { label: 'Negotiate a Salary Raise in 2027', href: '/money-tips/negotiate-salary-raise-2027', note: 'Money Tips — beat the 3.1% merit budget with a script' },
      { label: 'Profession Salaries After Tax', href: '/professions', note: 'Professions — BLS pay converted to take-home and rent math' },
    ],
  },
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
      'Starting a business state by state and country by country, compared',
      'Setup and tax compared: free zones, limited companies, sole traders',
      'Keeping your salary while you start — the side-income math',
    ],
    articles: BUSINESS_ARTICLES,
  },
  {
    slug: 'business-ideas',
    navLabel: 'Business Ideas',
    heading: 'Business ideas: what to start, what it costs, what you keep',
    title: 'Business Ideas 2027 — Low-Cost Ideas by Budget, With Honest Math | LivWorthy',
    description:
      'Business ideas for 2027 by startup budget — under $500, $5,000 and $50,000 — judged on startup cost, time to first income and what you actually keep, not hype.',
    intro: [
      'Most business-idea lists fail you in the same way: they tell you what to start, but never what it costs, how long until it pays, or what is left after tax and rent. This section does the money math first. Every idea here is judged on startup cost, time to first income, and whether it survives AI — because finance is in everything, from food and travel to family services, and a good idea is one whose numbers work in your city.',
      'We also keep the comparison honest: a side business does not compete with zero, it competes with your salary. So ideas here are measured against verified take-home benchmarks, with sourced cost ranges and no invented income claims. If an idea cannot beat keeping your job and saving the difference, we say so.',
    ],
    covers: [
      'Low-cost business ideas you can start with a laptop',
      'Business ideas by budget: under $500, $5,000 and $50,000',
      'Side-hustle ideas that survive AI — local services people still pay for',
      'Food, travel and family-service ideas through the money lens',
    ],
    articles: BUSINESS_IDEAS_ARTICLES,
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
  {
    slug: 'salary-vs-city',
    navLabel: 'Salary vs City',
    heading: 'Salary vs city fit: what you need, where, to live well',
    title: 'Salary vs City Fit 2027 — What Salary You Need in Each City | LivWorthy',
    description:
      'What salary do you need in each city in 2027, and where does the same paycheck save the most? Comfortable-single math for New York, London, Dubai, Toronto, Sydney and Berlin.',
    intro: [
      'Is this salary enough in this city? It is the question behind almost every relocation, job offer and rent decision — and it cannot be answered from the gross number alone. This section answers it properly: work backwards from rent and everyday costs to the gross salary you actually need, city by city, with verified take-home figures.',
      'We also rank the same paycheck across cities by what it saves, because the ranking surprises people. The highest-tax city on our list keeps the largest share of net pay; the tax-free one does not automatically win. Food, travel, family costs, housing — finance is in everything, and this is where all of it meets one number: what is left at the end of the month.',
    ],
    covers: [
      'What salary you need in each city — comfortable-single math',
      'The same paycheck in 6 cities, ranked by what you actually save',
      'Relocation offers decoded: comparing two offers in different cities',
      'Is $100K good in 2027? The answer depends on the city, here is why',
    ],
    articles: SALARY_VS_CITY_ARTICLES,
  },
  {
    slug: 'budgeting',
    navLabel: 'Everyday Money',
    heading: 'Everyday money & budgeting: make the month work on what you keep',
    title: 'Everyday Money & Budgeting Guides 2027 — Budgets That Work on Real Take-Home Pay | LivWorthy',
    description: 'How to budget in 2027 on your actual take-home pay — food, transport, bills and expenses controlled city by city, with verified salary and rent figures.',
    intro: [
      'A budget built on your gross salary is fiction. The money you can actually plan with is what lands after tax — $5,894 a month on a $100,000 New York salary in our verified 2026 computation, £4,505 on £75,000 in London, €4,004 on €80,000 in Berlin. This section builds everyday money plans on that real number: food and groceries, transport, bills, and the small leaks that decide whether the month ends ahead or behind.',
      'Rich, poor or middle class, the equation is the same — money in, money out, and what is left. The guides here test popular rules like 50/30/20 against real city rents, then show how to adjust when rent alone takes 45% of take-home pay, as it does on that New York salary. No shame, no hype: just arithmetic that fits your life.',
    ],
    covers: [
      'Making a budget on net pay that survives real rent',
      'Food and grocery costs by city, and how to control them',
      'Transport and bills: the fixed costs hiding in plain sight',
      'Expense control systems for irregular and gig income',
    ],
    articles: BUDGETING_ARTICLES,
  },
  {
    slug: 'saving',
    navLabel: 'Saving',
    heading: 'Saving & emergency fund: build the cushion, city by city',
    title: 'Saving & Emergency Fund Guides 2027 — How Much to Save and How Fast | LivWorthy',
    description: 'How big an emergency fund you need in 2027 and how fast your city lets you build it — verified monthly savings from Dubai to Berlin to New York.',
    intro: [
      'Saving is not what is left after spending; in most cities it is what the city allows you to keep. On our verified flagship salaries, monthly savings range from about $1,573 in New York to AED 9,108 in Dubai and €2,066 in Berlin — same professional life, very different cushion-building speed. This section turns that into a plan: how big your emergency fund should be, and how many months your current city needs to build it.',
      'We cover the order of operations too — starter cushion first, then the full three to six months, where to keep it so it stays boring and available, and how saving changes when income is irregular, freelance or shared across a family. Every figure carries its year and source.',
    ],
    covers: [
      'Emergency fund size: the 3–6 month rule applied to your city',
      'How fast you can save on a real salary, city by city',
      'Where to keep savings so they stay safe and reachable',
      'Saving on irregular, gig and freelance income',
    ],
    articles: SAVING_ARTICLES,
  },
  {
    slug: 'debt',
    navLabel: 'Debt & Credit',
    heading: 'Debt, loans & credit: what borrowing really costs you',
    title: 'Debt, Loans & Credit Guides 2027 — True Cost of Borrowing and Payoff Math | LivWorthy',
    description: 'What credit cards and loans really cost in 2027, how credit scores work, and payoff plans measured against your actual monthly savings capacity.',
    intro: [
      'Debt is rented money, and the rent is the interest. This section prices that rent honestly: current card and loan rates from official data, the payoff math shown step by step, and credit-score basics explained without jargon — then measured against the only number that decides your plan, how much your salary actually leaves you each month.',
      'On a $100,000 New York salary that is roughly $1,573 a month after rent and essentials in our verified 2026 basket; on £75,000 in London it is £1,461. A payoff plan that ignores that ceiling fails by February. Ours start from it.',
    ],
    covers: [
      'True cost of credit cards and personal loans, with current rates',
      'Debt payoff plans sized to your real monthly savings',
      'Credit score basics: what moves it and what does not',
      'Mortgage and big-loan cost, explained before you sign',
    ],
    articles: DEBT_ARTICLES,
  },
  {
    slug: 'investing',
    navLabel: 'Investing Basics',
    heading: 'Investing basics: start from your salary, without the hype',
    title: 'Investing Basics 2027 — Start Investing From Your Salary, Education Only | LivWorthy',
    description: 'Beginner investing education for 2027: emergency fund first, employer match, diversification and fees — no return projections, no product hype.',
    intro: [
      'Investing from a salary is a habit, not a prediction. This section teaches the basics in the order that protects you: emergency cushion first, any employer match next, then diversified low-fee investing with money you will not need soon. We make no return projections and recommend no products — anyone who promises you a return is selling something.',
      'What we do show is the input side with verified figures: how much a real salary in Berlin, Toronto, Dubai or New York actually leaves each month to invest, and how fees and taxes quietly change the outcome. Education first, decisions yours.',
    ],
    covers: [
      'Investing from salary: the safe order of operations',
      'Employer match, index funds and diversification, explained plainly',
      'Fees and taxes: the quiet drag on every portfolio',
      'Tax-advantaged accounts basics by country',
    ],
    articles: INVESTING_ARTICLES,
  },
  {
    slug: 'retirement',
    navLabel: 'Retirement',
    heading: 'Retirement & pension: where your savings stretch furthest',
    title: 'Retirement & Pension Guides 2027 — Retire Where Your Salary Stretches | LivWorthy',
    description: 'Retirement math for 2027: monthly savings by city on verified salaries, pension basics by country, and where a working life leaves the biggest cushion.',
    intro: [
      'Retirement is decided decades early, mostly by one number: how much each working month leaves you to put aside. On our verified flagship salaries that ranges from about $1,573 a month in New York to AED 9,108 in Dubai and €2,066 in Berlin — before any investment growth, which we never project. This section compares that savings engine city by city, plus the pension systems underneath it.',
      'We also cover the moving parts people miss: employer pension contributions paid on top of salary, like Australia\'s 12% superannuation; deductions that already include pension and health cover, as in Berlin; and what retiring in a cheaper city does to a fixed income. Verified figures, year-labeled, sourced.',
    ],
    covers: [
      'Retire where your salary stretches: savings by city compared',
      'Pension basics by country: state, employer and private',
      'How much you need to retire, worked backwards honestly',
      'Retiring abroad: cost, tax and healthcare money',
    ],
    articles: RETIREMENT_ARTICLES,
  },
  {
    slug: 'family',
    navLabel: 'Family Money',
    heading: 'Family & household money: kids, childcare, weddings, home',
    title: 'Family & Household Money Guides 2027 — Cost of Kids and Childcare by City | LivWorthy',
    description: 'What a family really costs in 2027: childcare, bigger rent and household budgets in London, Toronto, Berlin, Dubai and Sydney, with sourced figures.',
    intro: [
      'A family budget is a salary equation with more people in it. Childcare alone runs from about €23 a month for lunch in Berlin\'s free-Kita system to £802 a month in inner London in the figures we verified for 2026 — before the bigger flat, the extra food and everything else. This section prices family life city by city so a move or a baby never ambushes the budget.',
      'Weddings, first homes, supporting parents, one income versus two: household money decisions are where finance touches family life directly. We run each one through the same take-home-minus-costs math as our calculators, with sources at every figure.',
    ],
    covers: [
      'Cost of kids and childcare by city, sourced and compared',
      'Family budget on one income vs two',
      'Wedding cost without wrecking the savings plan',
      'Bigger home, bigger rent: the family housing step-up',
    ],
    articles: FAMILY_ARTICLES,
  },
  {
    slug: 'travel',
    navLabel: 'Travel Money',
    heading: 'Travel & relocation money: trips and moves, priced honestly',
    title: 'Travel & Relocation Money Guides 2027 — Trip and Moving Costs by City | LivWorthy',
    description: 'What trips and relocations really cost in 2027: deposits, first-month math and salary bridges for New York, London, Dubai and Berlin, with verified rents.',
    intro: [
      'Moving city is a finance event disguised as a life event. Before the first paycheck lands you owe deposits, first month\'s rent, flights and setup — on verified rents that first housing payment alone is about $5,458 in New York at $2,729 a month (HUD FY2027), and far more where landlords screen with rules like New York\'s 40x. This section itemizes relocation money so the move never eats the emergency fund by surprise.',
      'Travel gets the same treatment: trip costs by city and country through the money lens — what a week actually costs where you are going, how currency conversion quietly takes its cut, and how to budget travel from a salary without debt.',
    ],
    covers: [
      'Relocation cost itemized: deposits, first month, setup',
      'Trip cost by city and country, budgeted from salary',
      'Currency conversion traps when you travel or move',
      'Salary bridge: surviving until the first paycheck abroad',
    ],
    articles: TRAVEL_ARTICLES,
  },
  {
    slug: 'health',
    navLabel: 'Health & Insurance',
    heading: 'Health & insurance money: what care costs where you live',
    title: 'Health & Insurance Money Guides 2027 — Healthcare Cost by Country | LivWorthy',
    description: 'Healthcare cost by country in 2027: NHS, German social insurance, Dubai employer cover, Sydney premiums and Toronto — what you pay, sourced and compared.',
    intro: [
      'Healthcare is either in your deductions, in your premiums, or in your emergency fund — there is no fourth option. Berlin\'s 39.9% total deductions on an €80,000 salary in our verified 2026 computation already include health insurance; London\'s £4,505 monthly take-home sits beside an NHS that is free at the point of use; Dubai\'s zero salary tax comes with employer-arranged cover you must check before you sign. This section compares those systems in money terms.',
      'Insurance basics get the same plain treatment: what cover actually protects your salary, what is duplicate, and what a family should budget in each flagship city. Education only, no product recommendations, sources at every figure.',
    ],
    covers: [
      'Healthcare cost by country, compared in money terms',
      'Insurance basics that protect your salary',
      'Employer cover abroad: what to check before signing',
      'Family health budgets by city',
    ],
    articles: HEALTH_ARTICLES,
  },
  {
    slug: 'education',
    navLabel: 'Education Money',
    heading: 'Education money: study costs and student budgets by country',
    title: 'Education Money Guides 2027 — Cost of Studying Abroad and Student Budgets | LivWorthy',
    description: 'Cost of studying abroad in 2027: tuition plus living costs in Germany, the UK, Canada and the US, with verified city rents and student budget math.',
    intro: [
      'Education is the biggest investment most people ever make, and its price depends as much on the city as the university. Tuition in Germany\'s public system is a semester fee; in London it is five figures before rent of £1,774 a month for a one-bedroom in the ONS October 2026 average. This section adds tuition and living costs together, country by country, so students and parents see the full number before committing.',
      'Student budgets, part-time work rules in money terms, education loans and what a degree must earn to pay for itself — all through the same take-home lens, with official sources and year labels on every figure.',
    ],
    covers: [
      'Cost of studying abroad: tuition plus living cost by country',
      'Student budget math in expensive cities',
      'Education loans: true cost and repayment from salary',
      'First job after graduation: making the degree pay',
    ],
    articles: EDUCATION_ARTICLES,
  },
  {
    slug: 'banking',
    navLabel: 'Banking & Tools',
    heading: 'Banking & money tools: accounts, fees and currency, explained',
    title: 'Banking & Money Tools Guides 2027 — Fees, Currency Conversion, Sending Money Home | LivWorthy',
    description: 'Banking basics for 2027: account fees, exchange-rate markups, remittance costs and getting paid across borders — education only, no product hype.',
    intro: [
      'Banking looks free until you read the exchange rate. The gap between the rate you see on the news and the rate your bank gives you is a fee by another name, and on a monthly salary sent home it can cost more than every account fee combined. This section explains accounts, fees and currency conversion in plain money terms, with worked examples.',
      'Getting paid across borders, multi-currency accounts, sending money home and the tools that track it all — education only, no product recommendations, official data where costs are compared. Finance is in everything; banking is where it moves.',
    ],
    covers: [
      'Account fees and the traps that actually cost money',
      'Currency conversion: exchange-rate markup math',
      'Sending money home: remittance cost compared',
      'Getting paid across borders on a salary',
    ],
    articles: BANKING_ARTICLES,
  },
  {
    slug: 'money-tips',
    navLabel: 'Money Tips & Hacks',
    heading: 'Money tips & hacks: keep more of the salary you already earn',
    title: 'Money Tips & Hacks 2027 — Save More of Your Paycheck, With the Math | LivWorthy',
    description:
      'Practical money tips and hacks for 2027 through the salary angle: subscription audits, grocery and utility savings, bank fees, commute cost, tax withholding and negotiating a bigger raise — every tip with the actual amount saved, steps and source.',
    intro: [
      'Most money tips fail the same test: they never say how much you actually keep. This pillar does the opposite. Every tip here starts from your paycheck — what lands after tax, what rent and bills take back — and shows the exact amount a method saves or earns in a worked example, the step-by-step method, who it works for, and its limits. A subscription audit that recovers $479.76 a year. A grocery system worth about $60 a month. A raise negotiation where 7% instead of the 3.1% merit average is $2,925 a year on a $75,000 salary.',
      'No generic life hacks, no fake loopholes, no guaranteed-saving claims. If a figure appears, it carries its year and a source link at the claim — USDA food plans, AAA driving costs, IRS and CFPB guidance, employer pay surveys. Tips that already live in our budgeting, rent, tax, banking and saving sections are linked below rather than duplicated, so this hub is the one place to start when the question is simply: how do I keep more of what I earn?',
    ],
    covers: [
      'Paycheck leaks: subscriptions, bank fees and tax withholding fixed',
      'Everyday bills cut with a system: groceries, utilities, commute',
      'Earning more from the same job: negotiating a raise above the merit budget',
      'Rent, debt and saving hacks from the sections that own them, linked in one place',
    ],
    articles: MONEY_TIPS_ARTICLES,
    crossLinks: [
      { label: 'Why Your Salary Runs Out Before Month-End', href: '/budgeting/why-your-salary-runs-out-before-month-end-2027', note: 'Budgeting — diagnose the leak before you plug it' },
      { label: 'How to Make a Budget That Works', href: '/budgeting/how-to-make-a-budget-that-works-2027', note: 'Budgeting — the monthly system the tips plug into' },
      { label: 'January Rent Renewal: Negotiate, Move or Absorb', href: '/rent/january-rent-renewal-negotiate-move-or-absorb-2027', note: 'Rent — negotiation script for your biggest bill' },
      { label: 'How Much Rent Can You Afford?', href: '/rent/how-much-rent-can-you-afford-2027', note: 'Rent — the 30% rule tested in 6 cities' },
      { label: 'Hidden Bank and Card Fees Abroad', href: '/banking/hidden-bank-card-fees-abroad-2027', note: 'Banking — foreign transaction and ATM fee traps' },
      { label: 'Credit Card Minimum Payment Trap', href: '/debt/credit-card-minimum-payment-trap-avalanche-vs-snowball-2027', note: 'Debt — avalanche vs snowball payoff math' },
      { label: 'Sinking Funds and High-Yield Savings', href: '/saving/sinking-funds-and-high-yield-savings-2027', note: 'Saving — give annual bills their own line' },
      { label: '2027 Tax Brackets and Your January Paycheck', href: '/tax/2027-tax-brackets-january-paycheck', note: 'Tax — what changes in your first 2027 paycheck' },
    ],
  },
  {
    slug: 'earn-money-online',
    navLabel: 'Earn Money Online',
    heading: 'Earn money online: legitimate routes, realistic pay, honest math',
    title: 'Earn Money Online 2027 — Freelancing, Remote Jobs, Creator & Digital Income | LivWorthy',
    description:
      'Legitimate ways to earn money online in 2027 — freelancing, remote jobs, content creation, digital products, e-commerce, online tutoring, affiliate and AI-tool work — each with realistic sourced earnings ranges, platform fees, tax angle and scam warnings. No get-rich-quick promises.',
    intro: [
      'Every "earn money online" list promises the same thing and hides the same numbers: what people typically earn, what platforms take, what tax takes, and how long first payment really takes. This pillar shows all four. The median US side hustle earns $200 a month; freelancers typically charge $20-$75 an hour; a million YouTube views is worth about $2,300 at median rates. Those are the honest starting points — and each guide below shows how people climb from the median toward real income.',
      'Only legitimate routes live here: freelancing, remote jobs, content creation, digital products and e-commerce, online tutoring, affiliate marketing and AI-tool based work. No survey or task-app thin content, no guaranteed income, no fake screenshots. Every earnings figure is a sourced range labelled as such, every guide covers skill, time and startup cost, platform fees, the tax angle, step-by-step method, who it suits, and the scam red flags to walk away from. Existing jobs and business-ideas guides are linked below rather than duplicated.',
    ],
    covers: [
      'Freelancing and AI-tool services: rates, fees and first-year math',
      'Remote jobs: scarce postings, real pay and the rent equation',
      'Creator, affiliate and digital-product income: percentages, not promises',
      'Online tutoring and e-commerce: what platforms take before you are paid',
      'Side-hustle tax and platform fees: what you actually keep',
    ],
    articles: EARN_MONEY_ONLINE_ARTICLES,
    crossLinks: [
      { label: 'AI-Safe Jobs AI Can\'t Cover in 2027', href: '/jobs/ai-safe-jobs-ai-cannot-cover-2027', note: 'Jobs — hands-on roles ranked by pay after rent' },
      { label: 'Fastest-Growing Jobs 2027: Pay and Rent', href: '/jobs/fastest-growing-jobs-2027-pay-and-rent', note: 'Jobs — BLS growth tested against tax and rent' },
      { label: 'Low-Cost Business Ideas You Can Start With a Laptop', href: '/business-ideas/low-cost-business-ideas-2027-laptop', note: 'Business Ideas — startup cost and time to first income' },
      { label: 'Business Ideas by Budget 2027', href: '/business-ideas/business-ideas-by-budget-2027', note: 'Business Ideas — under $500, $5,000 and $50,000' },
      { label: 'Negotiate a Salary Raise in 2027', href: '/money-tips/negotiate-salary-raise-2027', note: 'Money Tips — earning more from the job you have' },
      { label: 'Profession Salaries After Tax', href: '/professions', note: 'Professions — BLS pay converted to take-home and rent math' },
    ],
  },
  {
    slug: 'life-stages',
    navLabel: 'Life Stages',
    heading: 'Money by life stage: student, first job, family, retiree',
    title: 'Money by Life Stage — Student, First Job, Family, Retiree',
    description:
      'Finance is in every life: student budgets, first-paycheck moves, family costs and retirement money — start from your life stage, with verified figures sourced at every claim.',
    intro: [
      'The questions change with your stage of life, but the equation never does: what comes in after tax, what your city and household take back, and what is left. These guides start from where you are — first paycheck, first home, family years, retirement — and run each stage through the same take-home-minus-costs math as our calculators.',
      'Every figure is verified, year-labelled for 2027–28 and sourced at the claim. No shame, no hype: just the numbers for your stage, and the next move that fits it.',
    ],
    covers: [
      'First paycheck: withholding, rent share and the first cushion',
      'Student money: true monthly cost of studying',
      'Family years: one income, childcare and supporting parents',
      'Retirement readiness: median savings by age vs benchmarks',
    ],
    articles: LIFE_STAGES_ARTICLES,
  }
];

export function getContentSection(slug: string): ContentSection | undefined {
  return CONTENT_SECTIONS.find((s) => s.slug === slug);
}
