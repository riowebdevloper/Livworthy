import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Newspaper, BookOpen } from 'lucide-react';
import { NEWS_ITEMS } from '../../data/news-items';
import { BLOG_POSTS } from '../../data/blog-posts';
import { FEATURED_IMAGES } from '../../data/featured-images';

const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

/**
 * Homepage News + Blog sections (11 Dec 2026). Data-driven from
 * src/data/news-items.ts and src/data/blog-posts.ts so the daily run
 * updates content without touching this component.
 * Declutter (Nick, 15 Dec 2026): the Guides-by-Topic card wall moved out
 * of the homepage main flow — sections live in the header "Guides by
 * Topic" menu and the footer SECTIONS column.
 */
export const HomeNewsBlog: React.FC = () => {
  const [showAllNews, setShowAllNews] = useState(false);
  const news = showAllNews ? NEWS_ITEMS : NEWS_ITEMS.slice(0, 4);
  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <div className="space-y-14 mt-14 pt-10 border-t border-[#DCE3E0]">
      {/* News: finance news through the salary / cost-of-living angle */}
      <section aria-label="Salary and cost-of-living news">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#167D75] flex items-center gap-1.5">
              <Newspaper className="w-3.5 h-3.5" /> News
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#102A2E] mt-1 tracking-tight">
              What Changed for Your Paycheck
            </h2>
            <p className="text-sm text-[#60706D] mt-2 max-w-2xl leading-relaxed">
              Tax, minimum-wage, and rent news — verified against official sources, and always
              answered the same way: what does it mean for the money you actually keep?
            </p>
          </div>
        </div>

        <div className="lw-fluid-grid lw-fluid-grid--sm lw-grid-equal">
          {news.map((item, i) => (
            <article
              key={item.id}
              className={`lw-card bg-white border border-[#DCE3E0] p-4 flex-col min-w-0 overflow-hidden hover:border-[#167D75] hover:-translate-y-0.5 transition-all ${!showAllNews && i >= 2 ? 'hidden sm:flex' : 'flex'}`}
            >
              <time dateTime={item.date} className="text-[11px] font-semibold text-[#60706D]">
                {fmtDate(item.date)}
              </time>
              <h3 className="text-base font-bold text-[#102A2E] leading-snug mt-1.5 line-clamp-3">
                <a href={item.internalLink.url} className="lw-stretched-link hover:text-[#167D75]">
                  {item.headline}
                </a>
              </h3>
              <p className="text-xs text-[#60706D] mt-2 leading-relaxed line-clamp-3">{item.summary}</p>
              <p className="text-xs text-[#102A2E] mt-2 leading-relaxed line-clamp-2">
                <span className="font-bold text-[#167D75]">For your pay: </span>
                {item.salaryAngle.replace(/^What it means for your salary:\s*/i, '')}
              </p>
              <div className="mt-auto pt-3 flex flex-col items-start gap-1 min-w-0">
                <span className="text-xs font-bold text-[#167D75] flex items-center space-x-1">
                  <span>{item.internalLink.label}</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-[#60706D] hover:text-[#167D75] hover:underline flex items-center space-x-1 min-w-0 max-w-full overflow-hidden"
                >
                  <span className="truncate min-w-0">Source: {item.sourceName}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
        {NEWS_ITEMS.length > 4 && (
          <div className="mt-5 text-center">
            <button
              type="button"
              onClick={() => setShowAllNews((v) => !v)}
              aria-expanded={showAllNews}
              className="text-sm font-bold text-[#167D75] hover:text-[#0D524D] border border-[#DCE3E0] hover:border-[#167D75] bg-white px-5 py-2 transition-colors"
            >
              {showAllNews ? 'Show less' : 'View all news'}
            </button>
          </div>
        )}
      </section>

      {/* Blog: latest guide-type articles */}
      <section aria-label="Latest from the LivWorthy blog">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#167D75] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> Blog
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#102A2E] mt-1 tracking-tight">
              Latest Salary &amp; Cost-of-Living Guides
            </h2>
          </div>
          <a
            href="/blog"
            className="text-xs sm:text-sm font-semibold text-[#167D75] hover:text-[#0D524D] hover:underline flex items-center space-x-1"
          >
            <span>View all articles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="lw-fluid-grid lw-grid-equal">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="lw-card bg-white border border-[#DCE3E0] flex flex-col hover:border-[#167D75] hover:-translate-y-0.5 transition-all overflow-hidden"
            >
              {(() => { const im = FEATURED_IMAGES[`/blog/${post.slug}`] ?? FEATURED_IMAGES['/blog']; return (<picture><source type="image/webp" srcSet={im.src.replace(/\.jpg$/, '-768.webp')} /><img src={im.src} alt={post.title} width={768} height={403} loading="eager" decoding="async" className="lw-card-media" /></picture>); })()}
              <div className="p-4 flex flex-col flex-1">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[#60706D] mb-3">
                  <span className="bg-[#DDF2EC] text-[#0D625B] px-2.5 py-1 uppercase tracking-wider font-bold">
                    {post.category}
                  </span>
                  <time dateTime={post.date}>{fmtDate(post.date)}</time>
                </div>
                <h3 className="text-lg font-bold text-[#102A2E] leading-snug line-clamp-2">
                  <a href={`/blog/${post.slug}`} className="lw-stretched-link hover:text-[#167D75]">
                    {post.title}
                  </a>
                </h3>
                <p className="text-xs sm:text-sm text-[#60706D] mt-3 leading-relaxed line-clamp-3">{post.excerpt}</p>
              </div>
              <div className="mt-auto pt-4 border-t border-[#F7F8F5] flex items-center justify-between">
                <span className="text-xs font-medium text-[#102A2E]">{post.readingMinutes} min read</span>
                <span className="text-xs font-bold text-[#167D75] flex items-center space-x-1">
                  <span>Read guide</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-5 text-center">
          <a
            href="/blog"
            className="inline-block text-sm font-bold text-[#167D75] hover:text-[#0D524D] border border-[#DCE3E0] hover:border-[#167D75] bg-white px-5 py-2 transition-colors"
          >
            View all articles
          </a>
        </div>
      </section>

    </div>
  );
};
