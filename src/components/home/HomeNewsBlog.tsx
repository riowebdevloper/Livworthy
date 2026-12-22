import React, { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { NEWS_ITEMS } from '../../data/news-items';
import { BLOG_POSTS } from '../../data/blog-posts';
import { plainVisitorWords } from '../../lib/plain-words';

const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

/**
 * Homepage News + Blog (v3 body, Nick 21 Dec 2026): quiet title rows
 * separated by air — no cards, no image wall, no fences. Data-driven
 * from src/data/news-items.ts and src/data/blog-posts.ts.
 * News: desktop 4 / mobile 2, rest behind "View all news".
 * Blog: desktop 3 / mobile 2 + "View all articles" (Nick, 21 Dec 2026:
 * homepage scroll too long — main flow only, rest behind View-all).
 */
export const HomeNewsBlog: React.FC = () => {
  const [showAllNews, setShowAllNews] = useState(false);
  const news = showAllNews ? NEWS_ITEMS : NEWS_ITEMS.slice(0, 4);
  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <div className="space-y-14 sm:space-y-16 mt-14 sm:mt-16">
      <section aria-label="Salary and cost-of-living news">
        <p className="text-[13px] font-extrabold uppercase tracking-[0.18em] text-[#167D75]">
          Money news
        </p>
        <h2 className="text-[27px] sm:text-[32px] font-extrabold text-[#102A2E] tracking-tight leading-tight mt-3 max-w-2xl">
          What changed, and what it does to your paycheck
        </h2>
        <div className="mt-8 space-y-6 sm:space-y-8">
          {news.map((item, i) => (
            <article
              key={item.id}
              className={!showAllNews && i >= 2 ? 'hidden sm:block' : 'block'}
            >
              <h3 className="text-[20px] sm:text-[21px] font-bold text-[#102A2E] leading-snug max-w-2xl">
                <a href={item.internalLink.url} className="hover:text-[#167D75]">
                  {plainVisitorWords(item.headline)}
                </a>
              </h3>
              <p className="text-sm text-[#60706D] mt-1.5 leading-relaxed max-w-2xl line-clamp-3 sm:line-clamp-none">
                <span className="font-bold text-[#167D75]">For your pay: </span>
                {plainVisitorWords(item.salaryAngle.replace(/^What it means for your salary:\s*/i, ''))}
              </p>
              <p className="text-[13px] text-[#60706D] mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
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
        <p className="text-[13px] font-extrabold uppercase tracking-[0.18em] text-[#167D75]">
          Latest guides
        </p>
        <h2 className="text-[27px] sm:text-[32px] font-extrabold text-[#102A2E] tracking-tight leading-tight mt-3">
          Guides with the monthly math done
        </h2>
        <div className="mt-8 space-y-6 sm:space-y-8">
          {posts.map((post, i) => (
            <article key={post.slug} className={i >= 2 ? 'hidden sm:block' : 'block'}>
              <h3 className="text-[20px] sm:text-[21px] font-bold text-[#102A2E] leading-snug max-w-2xl">
                <a href={`/blog/${post.slug}`} className="hover:text-[#167D75]">
                  {plainVisitorWords(post.title)}
                </a>
              </h3>
              <p className="text-[13px] text-[#60706D] mt-2">
                {post.category} · <time dateTime={post.date}>{fmtDate(post.date)}</time> ·{' '}
                {post.readingMinutes} min read
              </p>
            </article>
          ))}
        </div>
        <a
          href="/blog"
          className="inline-flex items-center gap-1 mt-6 text-[15px] font-bold text-[#167D75] hover:text-[#0D524D] hover:underline"
        >
          View all articles <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </section>
    </div>
  );
};
