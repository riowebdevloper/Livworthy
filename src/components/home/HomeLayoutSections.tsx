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
  <section aria-label="Money calculators" className="mt-20 sm:mt-28">
    <p className="text-[13px] font-extrabold uppercase tracking-[0.18em] text-[#167D75] mb-3">Calculators</p>
    <div className="flex items-end justify-between gap-4">
      <h2 className="text-[27px] sm:text-[32px] font-extrabold text-[#102A2E] tracking-tight leading-tight">
        18 money calculators
      </h2>
      <a
        href="/tools"
        className="text-xs sm:text-sm font-bold text-[#167D75] hover:text-[#0D524D] hover:underline flex items-center gap-1 shrink-0"
      >
        All tools <ArrowRight className="w-3.5 h-3.5" />
      </a>
    </div>
    <p className="text-sm text-[#60706D] mt-3 leading-relaxed">
      Every section of finance has its own calculator — verified formulas, method explained on
      each page.
    </p>
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-6 mt-11">
      {HOME_TOOLS.map((tool) => (
        <a key={tool.slug} href={`/tools/${tool.slug}`} className="group">
          <span className="block text-[16.5px] font-semibold text-[#102A2E] group-hover:text-[#167D75] leading-snug">{tool.name}</span>
          <span className="block text-sm font-bold text-[#167D75] mt-0.5">{tool.key}</span>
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
  const { dict } = useI18n();
  return (
    <section
      aria-label="LivWorthy newsletter"
      className="mt-20 sm:mt-28 bg-[#EFF7F3] text-[#102A2E] rounded-2xl px-6 py-10 sm:px-11 sm:py-12 flex flex-col lg:flex-row lg:items-center gap-6"
    >
      <div className="max-w-xl">
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
          {dict.growth.monthlyUpdates}
        </h2>
        <p className="text-sm text-[#60706D] leading-relaxed mt-2">
          Verified figures with sources — new city data, tax changes and the guides people are actually searching for. No spam, unsubscribe anytime.{' '}
          <a href="/printables/paycheck-planner" className="underline decoration-[#167D75] underline-offset-2 text-[#167D75] font-semibold hover:text-[#0D524D]">
            Free printable: Your Paycheck, Planned (PDF) →
          </a>
        </p>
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
