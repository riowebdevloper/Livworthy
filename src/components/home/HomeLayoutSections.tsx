import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EmailCaptureForm } from '../calculator/EmailCaptureForm';
import { useI18n } from '../../context/I18nContext';

/**
 * Homepage structural blocks aligned to Nick's approved layout samples
 * (12 Dec 2026 mockups, verdict 13 Dec 2026): life-stage entry cards and a
 * Money Calculators grid. Structure follows the mockups; coloring stays the
 * current live palette only (deep ink #102A2E, brand teal #167D75,
 * teal hover #0D524D, soft mint #DDF2EC, background #F7F8F5,
 * secondary #60706D, border #DCE3E0). No mockup navy/teal/gold palette.
 */

const LIFE_STAGES = [
  {
    href: '/life-stages#student',
    title: 'Student',
    text: 'Study costs, student budgets and part-time pay, city by city.',
    key: 'Start: education cost + budget',
    bar: '#167D75',
  },
  {
    href: '/life-stages#first-job',
    title: 'First Job',
    text: 'Your first payslip explained — tax, rent and what you really keep.',
    key: 'Start: take-home pay check',
    bar: '#102A2E',
  },
  {
    href: '/life-stages#family',
    title: 'Family',
    text: 'Household budgets, childcare costs and one-income planning.',
    key: 'Start: family budget planner',
    bar: '#0D524D',
  },
  {
    href: '/life-stages#retiree',
    title: 'Retiree',
    text: 'Pensions, retirement income and where your money goes further.',
    key: 'Start: retirement income check',
    bar: '#60706D',
  },
];

const HOME_TOOLS = [
  { slug: 'budget-calculator', name: 'Budget Calculator', text: 'Split your pay with the 50/30/20 rule or your own.', img: 'money-grocery', key: '50/30/20', keySub: 'needs · wants · saving split' },
  { slug: 'savings-goal-calculator', name: 'Savings Goal', text: 'How long until you reach your target amount.', img: 'money-subscription', key: 'Save monthly', keySub: 'small amounts, dated target' },
  { slug: 'emergency-fund-calculator', name: 'Emergency Fund', text: 'How much safety net your household needs.', img: 'money-utilities', key: '3–6 months', keySub: 'of essential costs covered' },
  { slug: 'compound-interest-calculator', name: 'Compound Interest', text: 'Watch small monthly savings grow over time.', img: 'earn-digital-products', key: 'Growth compounds', keySub: 'time does the heavy lifting' },
  { slug: 'retirement-calculator', name: 'Retirement', text: 'What you need, and whether you are on track.', img: 'guide-berlin-80k', key: 'Retire on time', keySub: 'check if you are on track' },
  { slug: 'loan-emi-calculator', name: 'Loan / EMI', text: 'Monthly payment and total cost of any loan.', img: 'money-bank-fees', key: 'True loan cost', keySub: 'payment + total interest' },
  { slug: 'mortgage-calculator', name: 'Mortgage', text: 'Home loan payments, deposit and interest.', img: 'guide-new-york-100k', key: 'Home loan math', keySub: 'deposit, payment, interest' },
  { slug: 'rent-vs-buy-calculator', name: 'Rent vs Buy', text: 'Which one leaves you better off, and when.', img: 'guide-london-75k', key: 'Rent or buy?', keySub: 'break-even year shown' },
  { slug: 'debt-payoff-calculator', name: 'Debt Payoff', text: 'Clear debts fastest, cheapest first.', img: 'money-bank-fees', key: 'Debt-free date', keySub: 'cheapest payoff order first' },
  { slug: 'credit-card-payoff-calculator', name: 'Credit Card Payoff', text: 'What minimum payments really cost.', img: 'money-subscription', key: 'Minimum-payment trap', keySub: 'see the real interest cost' },
  { slug: 'tax-comparison-tool', name: 'Tax Comparison', text: 'Where tax is lowest, country by country.', img: 'money-withholding', key: 'Tax by country', keySub: 'same salary, different keep' },
  { slug: 'salary-vs-city-fit', name: 'Salary-vs-City Fit', text: 'Does this salary work in that city?', img: 'guide-toronto-100k', key: 'Salary vs rent', keySub: 'does the offer actually work?' },
  { slug: 'relocation-cost-calculator', name: 'Relocation Cost', text: 'The true cost of moving for a new job.', img: 'money-commute', key: 'Moving costs', keySub: 'the true first-year total' },
  { slug: 'currency-converter', name: 'Currency Converter', text: 'Convert pay across currencies, source shown.', img: 'earn-remote-job', key: 'Pay across borders', keySub: 'rate and source shown' },
  { slug: 'education-cost-calculator', name: 'Education Cost', text: 'Study costs by country and city.', img: 'earn-tutoring', key: 'Study costs', keySub: 'by country and city' },
  { slug: 'wedding-cost-planner', name: 'Wedding Cost Planner', text: 'Plan the event against your real salary.', img: 'money-grocery', key: 'Plan vs salary', keySub: 'event budget that fits pay' },
  { slug: 'freelance-rate-calculator', name: 'Freelance Rate', text: 'The hourly rate that replaces a salary.', img: 'earn-freelancing', key: '$20–$75/hr', keySub: 'typical freelance range' },
  { slug: 'tip-bill-split-calculator', name: 'Tip & Bill Split', text: 'Split the bill fairly, tip included.', img: 'money-grocery', key: 'Fair split', keySub: 'tip included, no awkward math' },
];


/**
 * Calculator slider directly under the header (Nick, 21 Dec 2026 night:
 * bring back the old strip, light and clean; reaffirmed 22 Dec 2026
 * 22:11 — pehle wali scrolling strip hi chahiye). All 18 tools in one
 * slim horizontally scrollable row. List is the ORIGINAL pre-21-Dec
 * calculator tabs (Nick, 25 Dec 2026: strip list alag thi, 18 wali
 * list galti se lagi thi) — not the 18-tool grid list. The All Calculators section stays below in
 * its old place (HomeToolsGrid). Mirrored in scripts/generate-seo.ts.
 */
const STRIP_TOOLS = [
  { href: '/salary-worth', name: 'Is My Salary Enough?' },
  { href: '/salary-needed', name: 'How Much Should I Earn?' },
  { href: '/salary-after-tax', name: 'Salary After Tax' },
  { href: '/cost-of-living', name: 'Cost of Living' },
  { href: '/compare', name: 'Compare Cities' },
  { href: '/job-offers', name: 'Compare Job Offers' },
  { href: '/budget-tracker', name: 'Budget Tracker' },
  { href: '/retirement-tracker', name: 'Retirement Tracker' },
  { href: '/retire-abroad', name: 'Retire Abroad' },
  { href: '/guides', name: 'City Guides \u2192' },
];

export const HomeCalculatorSlider: React.FC = () => (
  <nav aria-label="Money calculators" className="w-full bg-white border-b border-[#DCE3E0]">
    <div className="max-w-[1120px] mx-auto px-4 sm:px-7">
      <div className="flex gap-1 sm:gap-1.5 overflow-x-auto py-2 overscroll-x-contain touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {STRIP_TOOLS.map((tool, i) => (
          <a
            key={tool.href}
            href={tool.href}
            className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] ${i === 0 ? 'bg-[#102A2E] text-white shadow-sm' : i === STRIP_TOOLS.length - 1 ? 'border border-dashed border-[#DCE3E0] bg-white text-[#167D75] hover:bg-[#F7F8F5]' : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'}`}
          >
            {tool.name}
          </a>
        ))}
      </div>
    </div>
  </nav>
);

/** v3 focal hero (Nick approved preview, live body fix 21 Dec 2026):
 *  one question, one verified number, one button. The full calculator
 *  opens below on demand so the homepage body stays light. */
export const HomeHero: React.FC<{ onRunNumbers: () => void }> = ({ onRunNumbers }) => (
  <section id="salary-worth-view" aria-label="What your income is really worth" className="pt-2 sm:pt-6">
    <div className="grid lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-start">
      <div>
        <p className="inline-block bg-[#102A2E] text-white text-[12px] font-extrabold uppercase tracking-[0.18em] px-3 py-1.5">
          Salary &amp; cost of living
        </p>
        <h1 className="text-[38px] sm:text-[56px] font-extrabold text-[#102A2E] tracking-tight leading-[1.04] max-w-2xl mt-5">
          Know what your income is really worth.
        </h1>
        <p className="text-[17px] sm:text-[21px] text-[#60706D] mt-4 leading-relaxed max-w-2xl">
          Your offer letter shows one number. Your life runs on another. We show what a salary
          becomes after tax, rent and everyday costs — city by city.
        </p>
        <button
          type="button"
          onClick={onRunNumbers}
          className="mt-6 inline-flex items-center gap-2 bg-[#167D75] hover:bg-[#0D524D] text-white text-base font-bold px-7 py-3.5 rounded-lg transition-colors"
        >
          Run your own numbers <ArrowRight className="w-4 h-4" />
        </button>
        <p className="text-[13px] text-[#60706D] mt-4">
          Verified figures · source at every number · reviewed by Nick Rio, Founder &amp; Editor
        </p>
      </div>
      <a href="/guides/nyc-100k" className="group block bg-white border border-[#DCE3E0] overflow-hidden">
        <img
          src="/images/featured/homepage-new-york-skyline-768.webp"
          alt="Manhattan skyline at dusk over the Hudson River, New York City"
          width={768}
          height={404}
          loading="eager"
          className="w-full aspect-[1200/630] object-cover"
        />
        <span className="block px-6 py-5 sm:px-7">
          <span className="block text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#167D75]">
            Example — $100,000 a year in New York City
          </span>
          <span className="block text-[30px] sm:text-[38px] font-extrabold text-[#102A2E] tracking-tight leading-tight mt-2 group-hover:text-[#167D75]">
            You keep <span className="text-[#167D75]">$5,894</span> a month
          </span>
          <span className="block text-[15px] text-[#60706D] mt-2 leading-relaxed">
            After 29.3% deductions (2027 tax tables). Typical rent $2,729 — about $1,573 left
            after rent and essentials.
          </span>
        </span>
      </a>
    </div>
  </section>
);

/** Editorial category band header (Nick, 24 Dec 2026 — Penny Hoarder
 *  line, LivWorthy own version): thick ink rule, category label,
 *  big clear heading, view-all on the right. */
export const HomeSectionHead: React.FC<{ label: string; title: string; href?: string; linkLabel?: string }> = ({ label, title, href, linkLabel }) => (
  <div className="border-t-4 border-[#102A2E] pt-5">
    <p className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#167D75]">{label}</p>
    <div className="flex items-end justify-between gap-4 mt-2">
      <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#102A2E] tracking-tight leading-[1.12]">{title}</h2>
      {href && (
        <a href={href} className="text-sm font-bold text-[#167D75] hover:text-[#0D524D] hover:underline shrink-0 inline-flex items-center gap-1">
          {linkLabel ?? 'View all'} <ArrowRight className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  </div>
);

const PATHS = [
  { n: '1', title: 'What do I actually keep?', text: 'Take-home pay after real tax tables. NYC $100K keeps $5,894 a month; London £75K keeps £4,505.', href: '/salary', label: 'Salary & Take-Home' },
  { n: '2', title: 'Can I afford this city?', text: 'Rent first, then the rest of life — what is left in 65 cities, before you sign anything.', href: '/salary-vs-city', label: 'Cost of Living' },
  { n: '3', title: 'How do I keep more?', text: 'Money tips with the amount saved written down. A subscription audit alone returns about $21 a month.', href: '/money-tips', label: 'Money Tips & Hacks' },
];

/** Three quiet paths — numbered rows separated by air, no cards/fences. */
export const HomePaths: React.FC = () => (
  <section aria-label="Start here" className="mt-14 sm:mt-16">
    <p className="text-[13px] font-extrabold uppercase tracking-[0.18em] text-[#167D75]">Start here</p>
    <h2 className="text-[27px] sm:text-[32px] font-extrabold text-[#102A2E] tracking-tight leading-tight mt-3">
      One question at a time
    </h2>
    <div className="mt-8 space-y-6 sm:space-y-8">
      {PATHS.map((path) => (
        <div key={path.n} className="flex gap-6 sm:gap-10">
          <span className="text-[21px] font-extrabold text-[#167D75] leading-snug">{path.n}</span>
          <div>
            <h3 className="text-[21px] font-bold text-[#102A2E] leading-snug">{path.title}</h3>
            <p className="text-[15px] sm:text-base text-[#60706D] mt-1.5 leading-relaxed max-w-xl">{path.text}</p>
            <a href={path.href} className="inline-block mt-2 text-[15px] font-bold text-[#167D75] hover:text-[#0D524D] hover:underline">
              {path.label} →
            </a>
          </div>
        </div>
      ))}
    </div>
  </section>
);

/** Life-stage entry cards — first block under the header (mockup order). */
export const HomeLifeStages: React.FC = () => (
  <section aria-label="Start from your life stage" className="mb-16 sm:mb-24">
    <div className="lw-fluid-grid lw-fluid-grid--sm">
      {LIFE_STAGES.map((stage) => (
        <a
          key={stage.href}
          href={stage.href}
          className="block py-2 group"
        >
          <h2 className="text-lg font-bold text-[#102A2E] leading-snug">{stage.title}</h2>
          <p className="text-xs sm:text-sm text-[#60706D] mt-1.5 leading-relaxed">{stage.text}</p>
          <span className="block mt-3 text-sm font-bold text-[#167D75]">{stage.key} →</span>
        </a>
      ))}
    </div>
  </section>
);

/** Money Calculators grid — directly after the hero calculator (mockup order). */
export const HomeToolsGrid: React.FC = () => (
  <section aria-label="Money calculators" className="mt-14 sm:mt-16">
    <HomeSectionHead label="Calculators" title="18 money calculators" href="/tools" linkLabel="All tools" />
    <p className="text-[15px] text-[#60706D] mt-3 leading-relaxed">
      No sign-up. The formula is shown on every tool page.
    </p>
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-7">
      {HOME_TOOLS.map((tool) => (
        <a key={tool.slug} href={`/tools/${tool.slug}`} className="group block bg-white border border-[#DCE3E0] px-4 py-4 sm:px-5 hover:border-[#167D75] transition-colors">
          <span className="block text-[16px] sm:text-[18px] font-bold text-[#102A2E] group-hover:text-[#167D75] leading-snug">{tool.name}</span>
          <span className="block text-[13px] sm:text-sm font-extrabold text-[#167D75] mt-1">{tool.key}</span>
          <span className="hidden sm:block text-sm text-[#60706D] mt-1.5 leading-relaxed">{tool.text}</span>
        </a>
      ))}
    </div>
  </section>
);

/**
 * Layout-adopt modules (Nick approved all 8, 21 Dec 2026 night).
 * Organised level: same heading scale, even spacing, grouped by
 * importance — neither empty nor overfilled. Article format untouched.
 * Figures are the verified flagship set, 2027–28, sources on city pages.
 */
const FLAGSHIP_KEEP: [string, string, string][] = [
  ['$5,894', 'NYC $100K keep / month', '/guides/nyc-100k'],
  ['£4,505', 'London £75K keep / month', '/guides/london-75k'],
  ['AED 25,000', 'Dubai AED 300K keep / month', '/guides/dubai-300k'],
  ['CA$6,184', 'Toronto CA$100K keep / month', '/guides/toronto-100k'],
];

export const HomeNumbersStrip: React.FC = () => (
  <section aria-label="Verified main example numbers" className="mt-10 sm:mt-12">
    <div className="bg-[#102A2E] px-6 py-6 sm:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5">
        {FLAGSHIP_KEEP.map(([value, label, href]) => (
          <a key={href} href={href} className="group">
            <span className="block text-[26px] sm:text-[30px] font-extrabold text-white tracking-tight leading-none group-hover:text-[#DDF2EC]">{value}</span>
            <span className="block text-[13px] text-[#B9CBC7] mt-1.5 leading-snug">{label}</span>
          </a>
        ))}
      </div>
    </div>
    <p className="text-[13px] text-[#60706D] mt-2.5">
      Verified main-example figures, 2027 tax tables · sources linked on each city page · updated as official data changes
    </p>
  </section>
);

const PAYCHECK_STEPS: [string, string, string, string][] = [
  ['1', 'Know your keep', 'Take-home after real tax tables, before anything else.', '/salary'],
  ['2', 'Starter cushion', 'First $1,000, then one month of essentials.', '/tools/emergency-fund-calculator'],
  ['3', 'Employer match', 'Never leave matched money on the table.', '/retirement'],
  ['4', 'High-APR debt', 'Clear the costliest balance first, by maths.', '/tools/debt-payoff-calculator'],
  ['5', 'Invest the rest', 'Tax account first, then index investing.', '/investing'],
];

const LADDER: [string, string, string][] = [
  ['$50', 'per paycheck — first automatic transfer', '/tools/savings-goal-calculator'],
  ['$200', 'per paycheck — starter cushion grows', '/tools/emergency-fund-calculator'],
  ['$500', 'per paycheck — investing begins', '/tools/compound-interest-calculator'],
  ['20%', 'of take-home — the full Paycheck Order', '/tools/budget-calculator'],
];

export const HomePaycheckOrder: React.FC = () => (
  <section aria-label="Start here — the Paycheck Order" className="mt-14 sm:mt-16">
    <HomeSectionHead label="Start here" title="The Paycheck Order" />
    <p className="text-[15px] sm:text-base text-[#60706D] mt-2.5 leading-relaxed max-w-2xl">
      One order for every paycheck, so a new reader never feels lost. Educational order, not personal advice.
    </p>
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-6 mt-7">
      {PAYCHECK_STEPS.map(([n, title, text, href]) => (
        <a key={n} href={href} className="group block border-t-2 border-[#DDF2EC] pt-4 hover:border-[#167D75] transition-colors">
          <span className="text-[21px] font-extrabold text-[#167D75] leading-none">{n}</span>
          <h3 className="text-[17px] font-bold text-[#102A2E] leading-snug mt-2 group-hover:text-[#167D75]">{title}</h3>
          <p className="text-sm text-[#60706D] mt-1.5 leading-relaxed">{text}</p>
        </a>
      ))}
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mt-8" aria-label="Amount ladder per paycheck">
      {LADDER.map(([amount, text, href], i) => (
        <a
          key={amount}
          href={href}
          className={`block px-4 py-4 transition-colors ${i === LADDER.length - 1 ? 'bg-[#167D75] hover:bg-[#0D524D]' : 'bg-[#EFF7F3] hover:bg-[#DDF2EC]'}`}
        >
          <span className={`block text-[24px] font-extrabold tracking-tight leading-none ${i === LADDER.length - 1 ? 'text-white' : 'text-[#102A2E]'}`}>{amount}</span>
          <span className={`block text-[13px] mt-1.5 leading-snug ${i === LADDER.length - 1 ? 'text-[#DDF2EC]' : 'text-[#60706D]'}`}>{text}</span>
        </a>
      ))}
    </div>
  </section>
);

const CITY_RANKING: [string, string, string, string, string][] = [
  ['New York City · $100,000', '$5,894/mo', '$2,729', '≈ $1,573/mo', '/guides/nyc-100k'],
  ['London · £75,000', '£4,505/mo', '£1,774', '£1,461/mo', '/guides/london-75k'],
  ['Berlin · €80,000', '€4,004/mo', '€854', '€2,066/mo', '/guides/berlin-80k'],
  ['Toronto · CA$100,000', 'CA$6,184/mo', 'CA$2,382', 'CA$2,056/mo', '/guides/toronto-100k'],
  ['Sydney · A$120,000', 'A$7,590/mo', 'A$3,033', 'A$2,457/mo', '/guides/sydney-120k'],
];

export const HomeCityRanking: React.FC = () => (
  <section aria-label="City ranking — what you keep" className="mt-14 sm:mt-16">
    <HomeSectionHead label="City guides" title="What you keep, city by city" href="/guides" linkLabel="All city guides" />
    <div className="mt-7">
      <table className="w-full text-left border-collapse table-fixed">
        <thead>
          <tr className="border-b-2 border-[#102A2E]">
            <th className="py-2.5 pr-1.5 sm:pr-4 w-[30%] text-[10px] sm:text-[13px] font-extrabold uppercase tracking-[0.04em] sm:tracking-[0.08em] text-[#102A2E]">City · salary</th>
            <th className="py-2.5 pr-1.5 sm:pr-4 w-[26%] text-[10px] sm:text-[13px] font-extrabold uppercase tracking-[0.04em] sm:tracking-[0.08em] text-[#102A2E]">You keep</th>
            <th className="py-2.5 pr-1.5 sm:pr-4 w-[20%] text-[10px] sm:text-[13px] font-extrabold uppercase tracking-[0.04em] sm:tracking-[0.08em] text-[#102A2E]">Typical rent</th>
            <th className="py-2.5 w-[26%] text-[10px] sm:text-[13px] font-extrabold uppercase tracking-[0.04em] sm:tracking-[0.08em] text-[#102A2E]">Left after rent + essentials</th>
          </tr>
        </thead>
        <tbody>
          {CITY_RANKING.map(([city, keep, rent, left, href]) => (
            <tr key={href} className="border-b border-[#E7ECEA]">
              <td className="py-3 pr-1.5 sm:pr-4"><a href={href} className="text-[12px] sm:text-[15px] font-semibold text-[#102A2E] hover:text-[#167D75] leading-snug">{city}</a></td>
              <td className="py-3 pr-1.5 sm:pr-4 text-[12px] sm:text-[15px] text-[#334D4A]">{keep}</td>
              <td className="py-3 pr-1.5 sm:pr-4 text-[12px] sm:text-[15px] text-[#334D4A]">{rent}</td>
              <td className="py-3 text-[12px] sm:text-[15px] font-bold text-[#167D75]">{left}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className="text-[13px] text-[#60706D] mt-3">
      2027–28 figures · rent sources: HUD FY2027, ONS, CMHC and each city page ·{' '}
      <a href="/methodology" className="font-semibold text-[#167D75] hover:underline">methodology</a> ·{' '}
      <a href="/guides" className="font-semibold text-[#167D75] hover:underline">all city salary guides →</a>
    </p>
  </section>
);

export const HomeScamTrust: React.FC = () => (
  <section aria-label="Scam warning and how LivWorthy works" className="mt-14 sm:mt-16">
    <div className="border border-[#E7ECEA] border-l-4 border-l-[#167D75] bg-[#F7F8F5] px-6 py-6 sm:px-8">
      <p className="text-[13px] font-extrabold uppercase tracking-[0.18em] text-[#167D75]">This week&rsquo;s red flag · 21 December 2026</p>
      <h2 className="text-[21px] font-bold text-[#102A2E] leading-snug mt-2.5">
        &ldquo;Guaranteed dividend&rdquo; tip groups
      </h2>
      <p className="text-[15px] text-[#60706D] mt-2 leading-relaxed max-w-2xl">
        If a WhatsApp or Telegram group promises fixed monthly returns from shares, it is not investing — it is
        the trap. Dividends are never guaranteed. Check the official reporting route before you send a rupee or a
        dollar.{' '}
        <a href="https://www.investor.gov/protect-your-investments/fraud/types-fraud" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#167D75] hover:underline">
          SEC Investor.gov: types of fraud →
        </a>
      </p>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 mt-8">
      {[
        ['Reviewed by Nick Rio', 'Founder & Editor, every guide', '/founder'],
        ['Source at every figure', 'Official data, year labelled', '/sources'],
        ['Corrections policy', 'Wrong number? We fix and note it', '/corrections'],
        ['How we make money', 'Ads, disclosed. No paid rankings', '/how-we-make-money'],
      ].map(([title, text, href]) => (
        <a key={href} href={href} className="group block">
          <span className="block text-[15px] font-bold text-[#102A2E] leading-snug group-hover:text-[#167D75]">{title}</span>
          <span className="block text-[13px] text-[#60706D] mt-1 leading-snug">{text}</span>
        </a>
      ))}
    </div>
  </section>
);

/**
 * The ONE subscribe form per React page (Nick, 14 Dec 2026): newsletter band
 * directly above the footer, mockup position, live palette. The duplicate
 * forms under calculator results and inside the footer were removed.
 */
export const HomeNewsletterBand: React.FC = () => {
  const { dict, locale } = useI18n();
  return (
    <section
      aria-label="LivWorthy newsletter"
      className="mt-14 sm:mt-16 bg-[#EFF7F3] text-[#102A2E] rounded-2xl px-6 py-8 sm:px-11 sm:py-10 flex flex-col lg:flex-row lg:items-center gap-6"
    >
      <div className="max-w-xl">
        <p className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#167D75] mb-2">Free monthly email</p>
        <h2 className="text-2xl sm:text-[32px] font-extrabold tracking-tight leading-tight">
          {dict.growth.monthlyUpdates}
        </h2>
        {locale === 'en' && (
          <>
            <p className="text-sm text-[#60706D] leading-relaxed mt-2">
              One email a month with the new numbers: updated salary and rent data, tax changes, and the next calculator worth running. No spam, unsubscribe anytime.
            </p>
            <div className="flex flex-wrap gap-2 mt-4 text-sm font-semibold">
              <a href="/printables/paycheck-planner" className="px-3 py-1.5 bg-[#167D75] text-white hover:bg-[#0D524D]">Free printable: Your Paycheck, Planned (PDF)</a>
              <a href="/tools/budget-calculator" className="px-3 py-1.5 bg-white border border-[#D5E2DC] text-[#102A2E] hover:border-[#167D75]">Next calculator: Budget</a>
              <a href="/tools/emergency-fund-calculator" className="px-3 py-1.5 bg-white border border-[#D5E2DC] text-[#102A2E] hover:border-[#167D75]">Then: Emergency Fund</a>
            </div>
            <p className="text-sm text-[#60706D] leading-relaxed mt-4">
              Follow for the daily numbers:{' '}
              <a href="https://www.youtube.com/@livworthyglobal" target="_blank" rel="noopener" className="underline decoration-[#167D75] underline-offset-2 text-[#167D75] font-semibold">YouTube</a> ·{' '}
              <a href="https://www.pinterest.com/livworthyglobal/" target="_blank" rel="noopener" className="underline decoration-[#167D75] underline-offset-2 text-[#167D75] font-semibold">Pinterest</a> ·{' '}
              <a href="https://nickrio.substack.com" target="_blank" rel="noopener" className="underline decoration-[#167D75] underline-offset-2 text-[#167D75] font-semibold">Substack newsletter</a>
            </p>
          </>
        )}
      </div>
      <div className="lg:ml-auto w-full lg:w-auto">
        <EmailCaptureForm source="footer" variant="band" />
      </div>
    </section>
  );
};

export const HomeLayoutSections: React.FC = () => (
  <div className="space-y-12 sm:space-y-16 mt-12 sm:mt-16">
    <HomeLifeStages />
    <HomeToolsGrid />
  </div>
);
