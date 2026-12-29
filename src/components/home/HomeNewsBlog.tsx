import React, { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { NEWS_ITEMS } from '../../data/news-items';
import { BLOG_POSTS } from '../../data/blog-posts';
import { FEATURED_IMAGES } from '../../data/featured-images';
import { plainVisitorWords } from '../../lib/plain-words';
import { HomeSectionHead } from './HomeLayoutSections';

const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

/** Card image: the post's own featured image, light 768 webp variant. */
const cardImage = (slug: string) => {
  const img = FEATURED_IMAGES[`/blog/${slug}`];
  if (!img) return null;
  return { src: img.src.replace(/\.jpg$/, '-768.webp'), alt: img.alt };
};

/**
 * Intent category bands (Nick, 24 Dec 2026 — Penny Hoarder line,
 * LivWorthy own version): readers arrive with one money job in mind.
 * Each band maps to real LivWorthy sections/guides, image cards,
 * whole card clickable. No copied names, colours or text.
 */
const INTENT_BANDS: {
  label: string;
  title: string;
  href: string;
  cards: { title: string; text: string; href: string; img: string; alt: string }[];
}[] = [
  {
    label: 'Earn more',
    title: 'Make your pay bigger',
    href: '/earn-money-online',
    cards: [
      { title: 'Start freelancing: first-year math', text: 'Typical $20–$75 an hour, fees taken out, honest first-year numbers.', href: '/earn-money-online/start-freelancing-first-year-math-2027', img: 'earn-freelancing', alt: 'Freelancer working at a laptop' },
      { title: 'Remote job salary reality', text: 'Remote ads pay about 5% less. Here is when that trade is worth it.', href: '/earn-money-online/remote-job-salary-reality-2027', img: 'earn-remote-job', alt: 'Working remotely from home' },
      { title: 'Negotiate a bigger raise', text: 'A 7% raise instead of 3.1% is $2,925 a year on a $75,000 salary.', href: '/money-tips/negotiate-salary-raise-2027', img: 'money-raise', alt: 'Colleagues talking at work about pay' },
    ],
  },
  {
    label: 'Save more',
    title: 'Keep more of every paycheck',
    href: '/money-tips',
    cards: [
      { title: 'Subscription audit', text: 'The average waste is $21 a month. Cancel it once, keep it every month.', href: '/money-tips/subscription-audit-cancel-unused-2027', img: 'money-subscription', alt: 'Checking subscriptions on a phone' },
      { title: 'Cut your grocery bill', text: 'One level down on the USDA food plan saves about $60–$101 a month.', href: '/money-tips/cut-grocery-bill-without-eating-worse-2027', img: 'money-grocery', alt: 'Family grocery shopping with a budget in mind' },
      { title: 'Avoid bank fees', text: 'One overdraft item is about $35. A year of them is about $420.', href: '/money-tips/avoid-bank-fees-overdraft-2027', img: 'money-bank-fees', alt: 'Checking bank statements at a desk' },
    ],
  },
  {
    label: 'Debt & budget',
    title: 'Get out of debt, stay on plan',
    href: '/debt',
    cards: [
      { title: 'Debt payoff calculator', text: 'See your debt-free date and the cheapest payoff order first.', href: '/tools/debt-payoff-calculator', img: 'money-bank-fees', alt: 'Checking bank statements at a desk' },
      { title: 'Budget calculator', text: 'Split your pay with the 50/30/20 rule or your own split.', href: '/tools/budget-calculator', img: 'money-grocery', alt: 'Family grocery shopping with a budget in mind' },
      { title: 'Emergency fund calculator', text: 'How much safety net your household needs — 3 to 6 months.', href: '/tools/emergency-fund-calculator', img: 'money-utilities', alt: 'Household bills at a desk' },
    ],
  },
  {
    label: 'Retirement',
    title: 'Future you, funded',
    href: '/retirement',
    cards: [
      { title: 'Retirement calculator', text: 'What you need, and whether you are on track to retire on time.', href: '/tools/retirement-calculator', img: 'guide-berlin-80k', alt: 'Berlin skyline' },
      { title: 'Compound interest calculator', text: 'Small monthly savings, given time, do the heavy lifting.', href: '/tools/compound-interest-calculator', img: 'earn-digital-products', alt: 'Selling digital products online' },
      { title: 'Savings goal calculator', text: 'How long until you reach your target amount, dated.', href: '/tools/savings-goal-calculator', img: 'money-subscription', alt: 'Checking savings on a phone' },
    ],
  },
];

/**
 * Homepage News + Blog + intent bands (Nick, 24 Dec 2026): editorial
 * finance look — category bands, image article cards, clear type
 * hierarchy, generous spacing. Data-driven from news-items and
 * blog-posts. News desktop 4 / mobile 2, blog cards 3 / mobile 2,
 * rest behind View-all so the homepage stays main-flow only.
 */
export const HomeNewsBlog: React.FC = () => {
  const [showAllNews, setShowAllNews] = useState(false);
  const sortedNews = [...NEWS_ITEMS].sort((a, b) => b.date.localeCompare(a.date));
  const news = showAllNews ? sortedNews : sortedNews.slice(0, 4);
  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <div className="space-y-14 sm:space-y-16 mt-14 sm:mt-16">
      <section aria-label="Salary and cost-of-living news">
        <HomeSectionHead label="Money news" title="What changed, and what it does to your paycheck" />
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 mt-7">
          {news.map((item, i) => (
            <article
              key={item.id}
              className={`${!showAllNews && i >= 2 ? 'hidden sm:block' : 'block'} bg-white border border-[#DCE3E0] border-t-4 border-t-[#167D75] px-5 py-5`}
            >
              <h3 className="text-[19px] sm:text-[21px] font-extrabold text-[#102A2E] leading-snug">
                <a href={item.internalLink.url} className="hover:text-[#167D75]">
                  {plainVisitorWords(item.headline)}
                </a>
              </h3>
              <p className="text-[15px] text-[#60706D] mt-2 leading-relaxed">
                <span className="font-bold text-[#167D75]">For your pay: </span>
                {plainVisitorWords(item.salaryAngle.replace(/^What it means for your salary:\s*/i, ''))}
              </p>
              <p className="text-[13px] text-[#60706D] mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                <time dateTime={item.date}>{fmtDate(item.date)}</time>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#167D75] hover:underline inline-flex items-center gap-1"
                >
                  Source: {item.sourceName}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </p>
            </article>
          ))}
        </div>
        {NEWS_ITEMS.length > 4 && (
          <button
            type="button"
            onClick={() => setShowAllNews((v) => !v)}
            aria-expanded={showAllNews}
            className="mt-6 text-[15px] font-bold text-[#167D75] hover:text-[#0D524D] hover:underline"
          >
            {showAllNews ? 'Show less' : 'View all news →'}
          </button>
        )}
      </section>

      <section aria-label="Latest from the LivWorthy blog">
        <HomeSectionHead label="Latest guides" title="Guides with the monthly math done" href="/blog" linkLabel="View all articles" />
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-5 mt-7">
          {posts.map((post, i) => {
            const img = cardImage(post.slug);
            return (
              <article key={post.slug} className={i >= 2 ? 'hidden sm:block' : 'block'}>
                <a href={`/blog/${post.slug}`} className="group block bg-white border border-[#DCE3E0] overflow-hidden h-full hover:border-[#167D75] transition-colors">
                  {img && (
                    <img src={img.src} alt={img.alt} width={768} height={404} loading="lazy" className="w-full aspect-[1200/630] object-cover" />
                  )}
                  <span className="block px-5 py-5">
                    <span className="block text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#167D75]">{post.category}</span>
                    <span className="block text-[19px] sm:text-[20px] font-extrabold text-[#102A2E] leading-snug mt-2 group-hover:text-[#167D75]">
                      {plainVisitorWords(post.title)}
                    </span>
                    <span className="block text-sm text-[#60706D] mt-2 leading-relaxed line-clamp-3">
                      {plainVisitorWords(post.excerpt)}
                    </span>
                    <span className="block text-[13px] text-[#60706D] mt-3">
                      <time dateTime={post.date}>{fmtDate(post.date)}</time> · {post.readingMinutes} min read
                    </span>
                  </span>
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {INTENT_BANDS.map((band) => (
        <section key={band.label} aria-label={band.title}>
          <HomeSectionHead label={band.label} title={band.title} href={band.href} />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5 mt-7">
            {band.cards.map((card, ci) => (
              <a key={card.href} href={card.href} className={`group ${ci >= 2 ? 'hidden sm:block' : 'block'} bg-white border border-[#DCE3E0] overflow-hidden hover:border-[#167D75] transition-colors`}>
                <img
                  src={`/images/featured/${card.img}-768.webp`}
                  alt={card.alt}
                  width={768}
                  height={404}
                  loading="lazy"
                  className="w-full aspect-[1200/630] object-cover"
                />
                <span className="block px-4 py-4 sm:px-5 sm:py-5">
                  <span className="block text-[15px] sm:text-[19px] sm:text-[19px] font-extrabold text-[#102A2E] leading-snug group-hover:text-[#167D75]">
                    {card.title}
                  </span>
                  <span className="hidden sm:block text-sm text-[#60706D] mt-2 leading-relaxed">{card.text}</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
