import React from 'react';
import { ArrowRight, ExternalLink, Newspaper, BookOpen } from 'lucide-react';
import { NEWS_ITEMS } from '../../data/news-items';
import { BLOG_POSTS } from '../../data/blog-posts';
import { CONTENT_SECTIONS } from '../../data/sections';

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
 */
export const HomeNewsBlog: React.FC = () => {
  const news = NEWS_ITEMS.slice(0, 3);
  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <div className="space-y-12 mt-12 pt-8 border-t border-[#DCE3E0]">
      {/* News: finance news through the salary / cost-of-living angle */}
      <section aria-label="Salary and cost-of-living news">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#167D75] flex items-center gap-1.5">
              <Newspaper className="w-3.5 h-3.5" /> News
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102A2E] mt-1 tracking-tight">
              What Changed for Your Paycheck
            </h2>
            <p className="text-sm text-[#60706D] mt-2 max-w-2xl leading-relaxed">
              Tax, minimum-wage, and rent news — verified against official sources, and always
              answered the same way: what does it mean for the money you actually keep?
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-[#DCE3E0] p-6 shadow-xs flex flex-col justify-between hover:border-[#167D75] transition-all"
            >
              <div>
                <time dateTime={item.date} className="text-xs font-semibold text-[#60706D]">
                  {fmtDate(item.date)}
                </time>
                <h3 className="text-lg font-bold text-[#102A2E] leading-snug mt-2">{item.headline}</h3>
                <p className="text-xs sm:text-sm text-[#60706D] mt-3 leading-relaxed">{item.summary}</p>
                <p className="text-xs sm:text-sm text-[#102A2E] mt-3 leading-relaxed bg-[#F7F8F5] border border-[#DCE3E0] p-3">
                  {item.salaryAngle}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#F7F8F5] flex flex-col gap-2">
                <a
                  href={item.internalLink.url}
                  className="text-xs font-bold text-[#167D75] hover:underline flex items-center space-x-1"
                >
                  <span>{item.internalLink.label}</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#60706D] hover:text-[#167D75] hover:underline flex items-center space-x-1"
                >
                  <span>Source: {item.sourceName}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Blog: latest guide-type articles */}
      <section aria-label="Latest from the LivWorthy blog">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#167D75] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> Blog
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102A2E] mt-1 tracking-tight">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-white border border-[#DCE3E0] p-6 shadow-xs flex flex-col justify-between hover:border-[#167D75] transition-all"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[#60706D] mb-3">
                  <span className="bg-[#DDF2EC] text-[#0D625B] px-2.5 py-1 uppercase tracking-wider font-bold">
                    {post.category}
                  </span>
                  <time dateTime={post.date}>{fmtDate(post.date)}</time>
                </div>
                <h3 className="text-lg font-bold text-[#102A2E] leading-snug">
                  <a href={`/blog/${post.slug}`} className="hover:text-[#167D75]">
                    {post.title}
                  </a>
                </h3>
                <p className="text-xs sm:text-sm text-[#60706D] mt-3 leading-relaxed">{post.excerpt}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#F7F8F5] flex items-center justify-between">
                <span className="text-xs font-medium text-[#102A2E]">{post.readingMinutes} min read</span>
                <a
                  href={`/blog/${post.slug}`}
                  className="text-xs font-bold text-[#167D75] hover:underline flex items-center space-x-1"
                >
                  <span>Read guide</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Content sections: Business, Jobs & Career, Rent & Housing, Tax */}
      <section aria-label="LivWorthy guides by topic">
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#167D75] flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" /> Guides by Topic
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102A2E] mt-1 tracking-tight">
            Finance Is in Everything — Every Section, Real Numbers
          </h2>
          <p className="text-sm text-[#60706D] mt-2 max-w-2xl leading-relaxed">
            Business, jobs, rent, tax, budgeting, saving, debt, investing, family, travel, health,
            education and banking — verified figures, sourced at every claim. Or start from your
            life stage:
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {[
              { href: '/life-stages#student', label: 'Student' },
              { href: '/life-stages#first-job', label: 'First Job' },
              { href: '/life-stages#family', label: 'Family' },
              { href: '/life-stages#retiree', label: 'Retiree' },
              { href: '/tools', label: 'All Calculators' },
              { href: '/glossary', label: 'Finance Glossary' },
              { href: '/search', label: 'Search' },
            ].map((stage) => (
              <a
                key={stage.href}
                href={stage.href}
                className="px-4 py-2 bg-[#102A2E] text-white text-xs sm:text-sm font-semibold hover:bg-[#167D75] transition-colors"
              >
                {stage.label}
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CONTENT_SECTIONS.map((section) => (
            <article
              key={section.slug}
              className="bg-white border border-[#DCE3E0] p-6 shadow-xs flex flex-col justify-between hover:border-[#167D75] transition-all"
            >
              <div>
                <h3 className="text-lg font-bold text-[#102A2E] leading-snug">
                  <a href={`/${section.slug}`} className="hover:text-[#167D75]">
                    {section.navLabel}
                  </a>
                </h3>
                <p className="text-xs sm:text-sm text-[#60706D] mt-3 leading-relaxed">
                  {section.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#F7F8F5]">
                <a
                  href={`/${section.slug}`}
                  className="text-xs font-bold text-[#167D75] hover:underline flex items-center space-x-1"
                >
                  <span>Explore {section.navLabel} guides</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
