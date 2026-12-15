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
  { slug: 'budget-calculator', name: 'Budget Calculator', text: 'Split your pay with the 50/30/20 rule or your own.' },
  { slug: 'savings-goal-calculator', name: 'Savings Goal', text: 'How long until you reach your target amount.' },
  { slug: 'emergency-fund-calculator', name: 'Emergency Fund', text: 'How much safety net your household needs.' },
  { slug: 'compound-interest-calculator', name: 'Compound Interest', text: 'Watch small monthly savings grow over time.' },
  { slug: 'retirement-calculator', name: 'Retirement', text: 'What you need, and whether you are on track.' },
  { slug: 'loan-emi-calculator', name: 'Loan / EMI', text: 'Monthly payment and total cost of any loan.' },
  { slug: 'mortgage-calculator', name: 'Mortgage', text: 'Home loan payments, deposit and interest.' },
  { slug: 'rent-vs-buy-calculator', name: 'Rent vs Buy', text: 'Which one leaves you better off, and when.' },
  { slug: 'debt-payoff-calculator', name: 'Debt Payoff', text: 'Clear debts fastest, cheapest first.' },
  { slug: 'credit-card-payoff-calculator', name: 'Credit Card Payoff', text: 'What minimum payments really cost.' },
  { slug: 'tax-comparison-tool', name: 'Tax Comparison', text: 'Where tax is lowest, country by country.' },
  { slug: 'salary-vs-city-fit', name: 'Salary-vs-City Fit', text: 'Does this salary work in that city?' },
  { slug: 'relocation-cost-calculator', name: 'Relocation Cost', text: 'The true cost of moving for a new job.' },
  { slug: 'currency-converter', name: 'Currency Converter', text: 'Convert pay across currencies, source shown.' },
  { slug: 'education-cost-calculator', name: 'Education Cost', text: 'Study costs by country and city.' },
  { slug: 'wedding-cost-planner', name: 'Wedding Cost Planner', text: 'Plan the event against your real salary.' },
  { slug: 'freelance-rate-calculator', name: 'Freelance Rate', text: 'The hourly rate that replaces a salary.' },
  { slug: 'tip-bill-split-calculator', name: 'Tip & Bill Split', text: 'Split the bill fairly, tip included.' },
];

/** Life-stage entry cards — first block under the header (mockup order). */
export const HomeLifeStages: React.FC = () => (
  <section aria-label="Start from your life stage" className="mb-8 sm:mb-10">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {LIFE_STAGES.map((stage) => (
        <a
          key={stage.href}
          href={stage.href}
          className="block bg-white border border-[#DCE3E0] p-4 hover:border-[#167D75] transition-colors"
          style={{ borderTop: `4px solid ${stage.bar}` }}
        >
          <h2 className="text-lg font-bold text-[#102A2E] leading-snug">{stage.title}</h2>
          <p className="text-xs sm:text-sm text-[#60706D] mt-1.5 leading-relaxed">{stage.text}</p>
          <span className="block mt-3 pt-3 border-t border-[#EEF2F0] text-xs font-bold text-[#167D75]">{stage.key} →</span>
        </a>
      ))}
    </div>
  </section>
);

/** Money Calculators grid — directly after the hero calculator (mockup order). */
export const HomeToolsGrid: React.FC = () => (
  <section aria-label="Money calculators" className="mt-12 sm:mt-16">
    <div className="flex items-end justify-between gap-4 border-b-2 border-[#102A2E] pb-3">
      <h2 className="text-xl sm:text-2xl font-extrabold text-[#102A2E] tracking-tight">
        Money <span className="text-[#167D75]">Calculators</span>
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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
      {HOME_TOOLS.map((tool) => (
        <article
          key={tool.slug}
          className="bg-white border border-[#DCE3E0] p-4 hover:border-[#167D75] transition-colors"
        >
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#167D75]">Calculator</span>
          <h3 className="text-base font-bold text-[#102A2E] leading-snug">
            <a href={`/tools/${tool.slug}`} className="hover:text-[#167D75]">
              {tool.name}
            </a>
          </h3>
          <p className="text-xs sm:text-sm text-[#60706D] mt-1.5 leading-relaxed">{tool.text}</p>
          <a href={`/tools/${tool.slug}`} className="inline-block mt-3 text-xs font-bold text-[#167D75] hover:underline">Open calculator →</a>
        </article>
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
      className="mt-14 sm:mt-16 bg-[#102A2E] text-white rounded-xl px-6 py-8 sm:px-10 sm:py-10 flex flex-col lg:flex-row lg:items-center gap-6"
    >
      <div className="max-w-xl">
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
          {dict.growth.monthlyUpdates}
        </h2>
        <p className="text-sm text-[#BCE1DC] leading-relaxed mt-2">
          Verified figures with sources — new city data, tax changes and the guides people are actually searching for. No spam, unsubscribe anytime.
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
