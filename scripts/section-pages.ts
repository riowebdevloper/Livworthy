import { CONTENT_SECTIONS, ContentSection, SectionArticle } from '../src/data/sections';
import type { SeoPage } from './seo-generators-content';

/**
 * Content-section pages (/business, /jobs, /rent, /tax + /<section>/<slug>)
 * — English root only, same static-generation pattern as the blog
 * (scripts/blog-pages.ts): rendered from the data registry in
 * src/data/sections.ts, indexable with self-canonicals, collected into
 * sitemap-sections.xml by generateSitemaps in scripts/generate-seo.ts.
 *
 * Design rule (user, 11 Dec 2026): clean straight layout — NO circle or
 * round elements anywhere in these pages (no rounded-full / rounded-2xl
 * pills or cards; straight edges only).
 */

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Render a paragraph/bullet with inline links. Authors write links in the
 * article data as [anchor text](url) — only https:// external URLs and
 * root-relative internal paths are honoured; anything else stays plain text.
 * External links open in a new tab with rel="noopener noreferrer".
 */
function renderInline(text: string): string {
  return escapeHtml(text).replace(
    /\[([^\]]+)\]\((https:\/\/[^\s)]+|\/[^\s)]*)\)/g,
    (_m, label: string, url: string) => {
      const external = url.startsWith('https://');
      const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${url}" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]"${attrs}>${label}</a>`;
    },
  );
}

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function otherSectionsNav(current: ContentSection): string {
  const others = CONTENT_SECTIONS.filter((s) => s.slug !== current.slug);
  return `
        <section class="mt-12 bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">More LivWorthy sections</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            ${others
              .map(
                (s) =>
                  `<a href="/${s.slug}" class="px-4 py-2 bg-slate-100 text-slate-800 font-medium hover:bg-slate-200">${escapeHtml(s.navLabel)}</a>`,
              )
              .join('')}
            <a href="/blog" class="px-4 py-2 bg-slate-100 text-slate-800 font-medium hover:bg-slate-200">Blog</a>
            <a href="/salary-after-tax" class="px-4 py-2 bg-teal-700 text-white font-medium hover:bg-teal-800">Salary After Tax Calculator</a>
          </div>
        </section>`;
}

export function createSectionPages(baseUrl: string): SeoPage[] {
  const pages: SeoPage[] = [];

  for (const section of CONTENT_SECTIONS) {
    pages.push(createSectionHubPage(baseUrl, section));
    const sorted = [...section.articles].sort((a, b) => b.date.localeCompare(a.date));
    for (const article of sorted) {
      pages.push(createSectionArticlePage(baseUrl, section, article));
    }
  }

  return pages;
}

function createSectionHubPage(baseUrl: string, section: ContentSection): SeoPage {
  const hubUrl = `${baseUrl}/${section.slug}`;
  const sorted = [...section.articles].sort((a, b) => b.date.localeCompare(a.date));

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: section.navLabel, item: hubUrl },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#collection`,
        name: section.title,
        description: section.description,
        url: hubUrl,
        publisher: { '@id': `${baseUrl}/#organization` },
        hasPart: sorted.map((a) => ({
          '@type': 'Article',
          headline: a.title,
          url: `${hubUrl}/${a.slug}`,
          datePublished: a.date,
        })),
      },
    ],
  };

  const body = `
    <div class="min-h-screen bg-[#F7F8F5]">
      <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <span class="text-[#102A2E] font-semibold">${escapeHtml(section.navLabel)}</span>
        </nav>

        <header class="mb-10">
          <div class="inline-flex items-center space-x-2 px-3 py-1 bg-[#E8F3F1] border border-[#BCE1DC] text-xs font-semibold text-[#167D75] mb-3">
            <span>LivWorthy ${escapeHtml(section.navLabel)}</span>
            <span>•</span>
            <span>Verified figures, sourced at every claim</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">${escapeHtml(section.heading)}</h1>
          ${section.intro
            .map(
              (para) =>
                `<p class="mt-3 text-base text-[#60706D] max-w-3xl leading-relaxed">${renderInline(para)}</p>`,
            )
            .join('')}
        </header>

        <section class="mb-10 bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">What this section covers</h2>
          <ul class="list-disc pl-6 space-y-2 text-[15px] text-[#334D4A] leading-relaxed">
            ${section.covers.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
          </ul>
          <p class="mt-4 text-sm text-[#60706D] leading-relaxed">
            New guides are added regularly, each built around what people are actually searching for and
            checked against official sources before publishing. Every figure carries its year — current
            guides target 2027–28, and older data lives in the
            <a href="/archive" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">Archive</a>.
          </p>
        </section>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${sorted
            .map(
              (a) => `
            <article class="bg-[#FFFFFF] border border-[#DCE3E0] p-6 shadow-xs hover:border-[#167D75] transition-colors flex flex-col justify-between">
              <div>
                <span class="text-[11px] font-bold text-[#167D75] tracking-wide uppercase">${escapeHtml(a.category)}</span>
                <h2 class="text-xl font-bold text-[#102A2E] mt-1 mb-2 hover:text-[#167D75]">
                  <a href="/${section.slug}/${a.slug}">${escapeHtml(a.title)}</a>
                </h2>
                <p class="text-sm text-[#60706D] leading-relaxed mb-4">${escapeHtml(a.excerpt)}</p>
              </div>
              <div class="mt-6 pt-4 border-t border-[#E8ECE9] flex items-center justify-between text-xs font-medium">
                <span class="text-[#879895]">${formatDate(a.date)} • ${a.readingMinutes} min read</span>
                <a href="/${section.slug}/${a.slug}" class="text-[#167D75] font-semibold hover:underline inline-flex items-center space-x-1">
                  <span>Read guide</span>
                  <span>→</span>
                </a>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>

        <section class="mt-12 bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <h2 class="text-lg font-bold text-[#102A2E] mb-2">Prefer to run your own numbers?</h2>
          <p class="text-sm text-[#60706D] leading-relaxed mb-4">
            The guides explain the ideas; the calculators apply them to your salary and your city. Start
            with your take-home pay, then see what that salary needs to cover where you live.
          </p>
          <div class="flex flex-wrap gap-2 text-sm">
            <a href="/salary-after-tax" class="px-4 py-2 bg-teal-700 text-white font-medium hover:bg-teal-800">Salary After Tax Calculator</a>
            <a href="/salary-needed" class="px-4 py-2 bg-slate-100 text-slate-800 font-medium hover:bg-slate-200">Salary Needed Calculator</a>
            <a href="/cost-of-living" class="px-4 py-2 bg-slate-100 text-slate-800 font-medium hover:bg-slate-200">Cost of Living Calculator</a>
            <a href="/guides" class="px-4 py-2 bg-slate-100 text-slate-800 font-medium hover:bg-slate-200">City Salary Guides</a>
          </div>
        </section>

        ${otherSectionsNav(section)}
      </main>
    </div>
  `;

  return {
    relativePath: `${section.slug}/index.html`,
    canonicalUrl: hubUrl,
    title: section.title,
    description: section.description,
    robots: 'index, follow',
    bodyContent: body,
    structuredData,
    changefreq: 'weekly',
    priority: 0.8,
  };
}

function createSectionArticlePage(
  baseUrl: string,
  section: ContentSection,
  article: SectionArticle,
): SeoPage {
  const articleUrl = `${baseUrl}/${section.slug}/${article.slug}`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: section.navLabel, item: `${baseUrl}/${section.slug}` },
          { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl },
        ],
      },
      {
        '@type': 'Article',
        '@id': `${articleUrl}#article`,
        headline: article.title,
        description: article.description,
        url: articleUrl,
        datePublished: article.date,
        dateModified: article.date,
        articleSection: section.navLabel,
        author: {
          '@type': 'Organization',
          '@id': `${baseUrl}/#organization`,
          name: 'LivWorthy',
          url: baseUrl,
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${baseUrl}/#organization`,
          name: 'LivWorthy',
          url: baseUrl,
        },
      },
    ],
  };

  const body = `
    <div class="min-h-screen bg-[#F7F8F5]">
      <article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <a href="/${section.slug}" class="hover:text-[#167D75]">${escapeHtml(section.navLabel)}</a> /
          <span class="text-[#102A2E] font-semibold">${escapeHtml(article.category)}</span>
        </nav>

        <header class="mb-8">
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="inline-flex items-center px-3 py-1 bg-[#E8F3F1] border border-[#BCE1DC] text-xs font-semibold text-[#167D75]">${escapeHtml(article.category)}</span>
            <span class="text-xs text-[#879895]">${formatDate(article.date)} • ${article.readingMinutes} min read • LivWorthy</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">${escapeHtml(article.title)}</h1>
          <p class="mt-3 text-base text-[#60706D] leading-relaxed">${escapeHtml(article.excerpt)}</p>
        </header>

        ${
          article.heroStats.length > 0
            ? `
        <section aria-label="Key figures" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          ${article.heroStats
            .map(
              (s) => `
          <div class="bg-[#FFFFFF] border border-[#DCE3E0] p-4">
            <div class="text-[11px] font-bold text-[#60706D] tracking-wide uppercase">${escapeHtml(s.label)}</div>
            <div class="text-xl font-extrabold text-[#102A2E] mt-1">${escapeHtml(s.value)}</div>
            ${s.note ? `<div class="text-xs text-[#879895] mt-1">${escapeHtml(s.note)}</div>` : ''}
          </div>`,
            )
            .join('')}
        </section>`
            : ''
        }

        ${article.sections
          .map(
            (sec) => `
        <section class="mb-8">
          <h2 class="text-2xl font-bold text-[#102A2E] mb-3">${escapeHtml(sec.heading)}</h2>
          ${sec.paragraphs.map((para) => `<p class="text-[15px] text-[#334D4A] leading-relaxed mb-3">${renderInline(para)}</p>`).join('')}
          ${
            sec.bullets && sec.bullets.length > 0
              ? `<ul class="list-disc pl-6 space-y-2 text-[15px] text-[#334D4A] leading-relaxed mb-3">${sec.bullets
                  .map((b) => `<li>${renderInline(b)}</li>`)
                  .join('')}</ul>`
              : ''
          }
        </section>`,
          )
          .join('')}

        ${
          article.callout
            ? `
        <aside class="bg-[#E8F3F1] border border-[#BCE1DC] p-6 mb-10">
          <h2 class="text-base font-bold text-[#102A2E] mb-1">${escapeHtml(article.callout.title)}</h2>
          <p class="text-sm text-[#334D4A] leading-relaxed">${renderInline(article.callout.text)}</p>
        </aside>`
            : ''
        }

        ${
          article.related.length > 0
            ? `
        <section class="bg-[#FFFFFF] border border-[#DCE3E0] p-6 mb-10">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">Check your own numbers</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            ${article.related
              .map(
                (r, i) =>
                  `<a href="${r.href}" class="px-4 py-2 ${
                    i === 0
                      ? 'bg-teal-700 text-white hover:bg-teal-800'
                      : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                  } font-medium">${escapeHtml(r.label)}</a>`,
              )
              .join('')}
          </div>
        </section>`
            : ''
        }

        ${otherSectionsNav(section)}

        <footer class="mt-10 pt-6 border-t border-slate-200 flex flex-wrap gap-4 text-xs font-semibold text-teal-800">
          <a href="/${section.slug}" class="hover:underline">← All ${escapeHtml(section.navLabel)} guides</a>
          <a href="/methodology" class="hover:underline">Calculation Methodology →</a>
          <a href="/sources" class="hover:underline">Evidence Registry &amp; Primary Sources →</a>
          <a href="/editorial-policy" class="hover:underline">Editorial &amp; Verification Policy →</a>
        </footer>
      </article>
    </div>
  `;

  return {
    relativePath: `${section.slug}/${article.slug}/index.html`,
    canonicalUrl: articleUrl,
    title: `${article.title} | LivWorthy ${section.navLabel}`,
    description: article.description,
    robots: 'index, follow',
    bodyContent: body,
    structuredData,
    changefreq: 'monthly',
    priority: 0.7,
  };
}
