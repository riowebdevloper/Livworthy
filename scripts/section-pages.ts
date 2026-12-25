import { CONTENT_SECTIONS, ContentSection, SectionArticle } from '../src/data/sections';
import type { SeoPage } from './seo-generators-content';
import { TOOLS } from '../src/data/tools';
import { pinSavePrompt, shareDownloadUi } from './share-ui';
import { newsletterBlock } from './adopt-pages';
import { FEATURED_IMAGES } from '../src/data/featured-images';
import { BLOG_POSTS } from '../src/data/blog-posts';
import { authorForSectionArticle } from '../src/data/authors';
import { authorSchema, bylineHtml } from './author-pages';
import { CORE_FACETS, facetNavHtml } from './facet-nav';
import { renderFaqAccordion, splitFaqParagraph } from '../src/lib/faq-accordion';
import { splitParagraph } from '../src/lib/paragraphs';
import {
  articleRailsAssets,
  capLinks,
  DEFAULT_CALCULATORS,
  DEFAULT_GUIDES,
  headingIds,
  latestNewsLinks,
  renderLeftRail,
  renderRightRail,
} from './article-rails';

/**
 * Content-section pages (/business, /jobs, /rent, /tax + /<section>/<slug>)
 * — English root only, same static-generation pattern as the blog
 * (scripts/blog-pages.ts): rendered from the data registry in
 * src/data/sections.ts, indexable with self-canonicals, collected into
 * sitemap-sections.xml by generateSitemaps in scripts/generate-seo.ts.
 *
 * Design rule (user, 11 Dec 2026): clean straight layout — NO circle or
 * round elements anywhere in these pages (no rounded-none / rounded-2xl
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
 * article data as [anchor text](url) — only http(s):// external URLs and
 * root-relative internal paths are honoured; anything else stays plain text.
 * External links open in a new tab with rel="noopener noreferrer".
 */
function renderInline(text: string): string {
  // Humanize guard (Nick, 25 Dec 2026): markdown bold renders as <strong>,
  // stray ** / backticks never reach the reader as AI traces.
  return escapeHtml(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g,
    (_m, label: string, url: string) => {
      const external = url.startsWith('http://') || url.startsWith('https://');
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
                  `<a href="/${s.slug}" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">${escapeHtml(s.navLabel)}</a>`,
              )
              .join('')}
            <a href="/blog" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">Blog</a>
            <a href="/salary-after-tax" class="px-4 py-2 bg-[#167D75] text-white font-medium hover:bg-[#0D524D]">Salary After Tax Calculator</a>
          </div>
        </section>`;
}

function relatedToolsBlock(section: ContentSection): string {
  const mine = TOOLS.filter((t) => t.section === section.slug);
  const others = TOOLS.filter((t) => t.section !== section.slug).slice(0, Math.max(0, 4 - mine.length));
  const tools = [...mine, ...others].slice(0, 4);
  return `
        <section class="mt-12 bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <h2 class="text-lg font-bold text-[#102A2E] mb-1">Also see — calculators for this topic</h2>
          <p class="text-sm text-[#60706D] mb-4">Run your own numbers — the formula is shown on every tool page.</p>
          <div class="lw-fluid-grid lw-fluid-grid--lg">
            ${tools
              .map(
                (t) => `
            <a href="/tools/${t.slug}" class="block border border-[#DCE3E0] p-5 hover:border-[#167D75]">
              <span class="block text-sm font-bold text-[#102A2E]">${escapeHtml(t.name)}</span>
              <span class="block text-xs text-[#60706D] mt-1 leading-relaxed">${escapeHtml(t.description)}</span>
            </a>`,
              )
              .join('')}
          </div>
          <p class="mt-4 text-sm flex flex-wrap gap-4">
            <a href="/tools" class="text-[#167D75] font-semibold hover:underline">All calculators →</a>
            <a href="/glossary" class="text-[#167D75] font-semibold hover:underline">Finance glossary →</a>
            <a href="/search" class="text-[#167D75] font-semibold hover:underline">Search LivWorthy →</a>
            <a href="/professions" class="text-[#167D75] font-semibold hover:underline">Profession Salaries →</a>
          </p>
        </section>`;
}

const LIFE_STAGES = [
  {
    id: 'student',
    label: 'Student',
    heading: 'Student money: study costs, budgets and first income',
    text: 'Tuition is only half the bill — rent, food and transport decide whether a degree is affordable. Start with what studying really costs by country, then build a student budget on money you actually have, and see what your first salary needs to look like for the degree to pay for itself.',
    links: [
      { href: '/education', label: 'Education Money guides' },
      { href: '/budgeting', label: 'Everyday Money & Budgeting' },
      { href: '/rent', label: 'Rent & Housing' },
      { href: '/banking', label: 'Banking & Money Tools' },
    ],
  },
  {
    id: 'first-job',
    label: 'First Job',
    heading: 'First job money: paycheck, rent and the first savings',
    text: 'Your first offer letter shows gross pay; your life runs on net. Learn what your salary becomes after tax, how much rent it can carry in your city, which jobs are growing and AI-safe, and how to build the first emergency cushion before lifestyle eats the raise.',
    links: [
      { href: '/salary-after-tax', label: 'Salary After Tax Calculator' },
      { href: '/jobs', label: 'Jobs & Career guides' },
      { href: '/salary-vs-city', label: 'Salary vs City Fit' },
      { href: '/saving', label: 'Saving & Emergency Fund' },
    ],
  },
  {
    id: 'family',
    label: 'Family',
    heading: 'Family money: kids, childcare, home and one-or-two incomes',
    text: 'Family life reprices everything: childcare, a bigger home, health cover, food for more people. Compare what a family really costs city by city, decide one income versus two with real numbers, and keep saving while the household grows.',
    links: [
      { href: '/family', label: 'Family & Household Money' },
      { href: '/rent', label: 'Rent & Housing' },
      { href: '/health', label: 'Health & Insurance Money' },
      { href: '/budgeting', label: 'Everyday Money & Budgeting' },
    ],
  },
  {
    id: 'retiree',
    label: 'Retiree',
    heading: 'Retiree money: pension, healthcare and where savings stretch',
    text: 'Retirement turns savings into income and location into a pay rise or a pay cut. Compare pension systems, healthcare costs and monthly living costs by city, and see where a fixed income stretches furthest without guesswork.',
    links: [
      { href: '/retirement', label: 'Retirement & Pension guides' },
      { href: '/health', label: 'Health & Insurance Money' },
      { href: '/travel', label: 'Travel & Relocation Money' },
      { href: '/salary-vs-city', label: 'Salary vs City Fit' },
    ],
  },
];

function createLifeStagesPage(baseUrl: string): SeoPage {
  const url = `${baseUrl}/life-stages`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Life Stages', item: url },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name: 'Money by Life Stage — Student, First Job, Family, Retiree | LivWorthy',
        description:
          'Finance is in every life: student budgets, first-job paychecks, family costs and retirement money — start from your life stage and reach the right LivWorthy section.',
        url,
        publisher: { '@id': `${baseUrl}/#organization` },
      },
    ],
  };

  const body = `
    <div class="min-h-screen bg-[#F7F8F5]">
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <span class="text-[#102A2E] font-semibold">Life Stages</span>
        </nav>
        <header class="mb-6">
          <div class="inline-flex items-center space-x-2 px-3 py-1 bg-[#102A2E] text-xs font-extrabold uppercase tracking-[0.14em] text-white mb-3">
            <span>LivWorthy Life Stages</span>
            <span>•</span>
            <span>Every person, every stage, one money equation</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">Money by life stage: start where you are</h1>
          <p class="mt-3 text-base text-[#60706D] max-w-3xl leading-relaxed">
            Finance is in everyone's life. The questions change with your stage, but the equation
            never does: what comes in after tax, and what is left.
          </p>
          <p class="mt-3 text-base text-[#60706D] max-w-3xl leading-relaxed">
            Pick your stage below. Every figure is verified, year-labeled and sourced at the claim.
          </p>
        </header>

        <div class="lw-fluid-grid lw-fluid-grid--lg">
          ${LIFE_STAGES.map(
            (stage) => `
          <section id="${stage.id}" class="bg-[#FFFFFF] border border-[#DCE3E0] p-6 shadow-xs">
            <span class="text-[11px] font-bold text-[#167D75] tracking-wide uppercase">${escapeHtml(stage.label)}</span>
            <h2 class="text-xl font-bold text-[#102A2E] mt-1 mb-3">${escapeHtml(stage.heading)}</h2>
            <p class="text-sm text-[#60706D] leading-relaxed mb-4">${escapeHtml(stage.text)}</p>
            <div class="flex flex-wrap gap-2 text-sm">
              ${stage.links
                .map(
                  (l, i) =>
                    `<a href="${l.href}" class="px-4 py-2 ${i === 0 ? 'bg-[#167D75] text-white hover:bg-[#0D524D]' : 'bg-[#EEF2F0] text-[#1B3A3F] hover:bg-[#DCE3E0]'} font-medium">${escapeHtml(l.label)}</a>`,
                )
                .join('')}
            </div>
          </section>`,
          ).join('')}
        </div>

        ${(() => {
          const ls = CONTENT_SECTIONS.find((x) => x.slug === 'life-stages');
          if (!ls || ls.articles.length === 0) return '';
          const sorted = [...ls.articles].sort((a, b) => b.date.localeCompare(a.date));
          return `
        <section class="mt-12 bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">Life Stages guides</h2>
          <div class="grid gap-4">
            ${sorted.map((a) => `<article class="border border-[#DCE3E0] p-5"><span class="text-[11px] font-bold text-[#167D75] tracking-wide uppercase">${escapeHtml(a.category)}</span><h3 class="text-lg font-bold text-[#102A2E] mt-1 mb-2"><a href="/life-stages/${a.slug}" class="hover:text-[#167D75]">${escapeHtml(a.title)}</a></h3><p class="text-sm text-[#60706D] leading-relaxed">${escapeHtml(a.excerpt)}</p></article>`).join('')}
          </div>
        </section>`;
        })()}

        <section class="mt-12 bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">All LivWorthy sections</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            ${CONTENT_SECTIONS.map(
              (s) =>
                `<a href="/${s.slug}" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">${escapeHtml(s.navLabel)}</a>`,
            ).join('')}
            <a href="/blog" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">Blog</a>
            <a href="/tools" class="px-4 py-2 bg-[#167D75] text-white font-medium hover:bg-[#0D524D]">All Calculators</a>
          </div>
        </section>
      </main>
    </div>
    ${shareDownloadUi()}
  `;

  return {
    relativePath: 'life-stages/index.html',
    canonicalUrl: url,
    title: 'Money by Life Stage — Student, First Job, Family, Retiree | LivWorthy',
    description:
      'Finance is in every life: student budgets, first-job paychecks, family costs and retirement money — start from your life stage and reach the right LivWorthy section.',
    robots: 'index, follow',
    bodyContent: body,
    structuredData,
    changefreq: 'weekly',
    priority: 0.8,
  };
}

export function createSectionPages(baseUrl: string): SeoPage[] {
  const pages: SeoPage[] = [createLifeStagesPage(baseUrl)];

  for (const section of CONTENT_SECTIONS) {
    // Life Stages keeps its custom hub (createLifeStagesPage above), which
    // lists the section's guides; only its article pages are generated here.
    if (section.slug !== 'life-stages') pages.push(createSectionHubPage(baseUrl, section));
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
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <span class="text-[#102A2E] font-semibold">${escapeHtml(section.navLabel)}</span>
        </nav>

        <header class="mb-8 grid lg:grid-cols-[minmax(0,1fr)_19rem] gap-6 items-start">
          <div>
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="inline-flex items-center px-3 py-1 bg-[#102A2E] text-xs font-extrabold uppercase tracking-[0.14em] text-white">${escapeHtml(section.navLabel)}</span>
            <span class="text-xs text-[#60706D]">Verified figures, sourced at every claim · By LivWorthy · Last updated ${sorted[0] ? formatDate(sorted[0].date) : 'December 12, 2026'}</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">${escapeHtml(section.heading)}</h1>
          ${section.intro
            .flatMap(splitParagraph)
            .map(
              (para) =>
                `<p class="mt-3 text-base text-[#60706D] max-w-3xl leading-relaxed">${renderInline(para)}</p>`,
            )
            .join('')}
          </div>
          <aside class="bg-[#102A2E] text-white p-5">
            <div class="text-[11px] font-bold tracking-wide uppercase text-[#BCE1DC]">In this section</div>
            <div class="grid grid-cols-3 lg:grid-cols-1 gap-4 mt-3">
              <div><div class="text-2xl font-extrabold">${sorted.length}</div><div class="text-xs text-[#BCE1DC]">sourced guides</div></div>
              <div><div class="text-2xl font-extrabold">${section.covers.length}</div><div class="text-xs text-[#BCE1DC]">topics covered</div></div>
              <div><div class="text-base font-extrabold leading-snug">${sorted[0] ? formatDate(sorted[0].date) : ''}</div><div class="text-xs text-[#BCE1DC]">latest update</div></div>
            </div>
            <a href="/salary-after-tax" class="inline-block mt-4 px-4 py-2 bg-[#167D75] text-white text-sm font-semibold hover:bg-[#0D524D]">Run your own numbers →</a>
          </aside>
        </header>

        ${facetNavHtml(`Browse ${section.navLabel} by topic`, [
          {
            label: 'Guides',
            links: sorted.map((a) => ({ label: a.category, href: `/${section.slug}/${a.slug}` })),
          },
          {
            label: 'By facet',
            links: CORE_FACETS,
          },
        ])}

        <section class="mb-10 bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">What this section covers</h2>
          <ul class="grid sm:grid-cols-2 gap-x-8 gap-y-2 list-disc pl-6 text-[15px] text-[#334D4A] leading-relaxed">
            ${section.covers.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
          </ul>
          <p class="mt-4 text-sm text-[#60706D] leading-relaxed">
            New guides are added regularly, each built around what people are actually searching for and
            checked against official sources before publishing. Every figure carries its year — current
            guides target 2027–28, and older data lives in the
            <a href="/archive" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">Archive</a>.
          </p>
        </section>

        <div class="lw-fluid-grid">
          ${sorted
            .map(
              (a) => `
            <article class="bg-[#FFFFFF] border border-[#DCE3E0] shadow-xs hover:border-[#167D75] transition-colors flex flex-col overflow-hidden">
              ${(() => { const im = FEATURED_IMAGES[`/${section.slug}/${a.slug}`] ?? FEATURED_IMAGES[`/${section.slug}`]; return im ? `<a href="/${section.slug}/${a.slug}" aria-hidden="true" tabindex="-1"><picture><source type="image/webp" srcset="${im.src.replace(/\.jpg$/, '-768.webp')}" /><img src="${im.src}" alt="${escapeHtml(a.title)}" width="768" height="403" loading="lazy" decoding="async" class="lw-card-media" /></picture></a>` : ''; })()}
              <div class="p-5 flex flex-col">
              <div>
                <span class="text-[11px] font-bold text-[#167D75] tracking-wide uppercase">${escapeHtml(a.category)}</span>
                <h2 class="text-xl font-bold text-[#102A2E] mt-1 mb-3 hover:text-[#167D75]">
                  <a href="/${section.slug}/${a.slug}">${escapeHtml(a.title)}</a>
                </h2>
                <p class="text-[15px] text-[#60706D] leading-relaxed mb-4">${escapeHtml(a.excerpt)}</p>
              </div>
              <div class="mt-4 pt-4 border-t border-[#E8ECE9] flex items-center justify-between text-xs font-medium">
                <span class="text-[#60706D]">By ${escapeHtml(authorForSectionArticle(section.slug, a.slug, a.authorId).name)} • ${formatDate(a.date)} • ${a.readingMinutes} min read</span>
                <a href="/${section.slug}/${a.slug}" class="text-[#167D75] font-semibold hover:underline inline-flex items-center space-x-1">
                  <span>Read guide</span>
                  <span>→</span>
                </a>
              </div>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>

        ${
          section.crossLinks && section.crossLinks.length > 0
            ? `
        <section class="mt-12 bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <h2 class="text-lg font-bold text-[#102A2E] mb-1">More guides from across LivWorthy</h2>
          <p class="text-sm text-[#60706D] mb-4">The best related guides already living in other LivWorthy sections — linked here, not duplicated.</p>
          <div class="lw-fluid-grid lw-fluid-grid--lg">
            ${section.crossLinks
              .map(
                (l) => `
            <a href="${l.href}" class="block border border-[#DCE3E0] p-5 hover:border-[#167D75]">
              <span class="block text-sm font-bold text-[#102A2E]">${escapeHtml(l.label)}</span>
              <span class="block text-xs text-[#60706D] mt-1 leading-relaxed">${escapeHtml(l.note)}</span>
            </a>`,
              )
              .join('')}
          </div>
        </section>`
            : ''
        }

        <section class="mt-12 bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">Prefer to run your own numbers?</h2>
          <p class="text-sm text-[#60706D] leading-relaxed mb-4">
            The guides explain the ideas; the calculators apply them to your salary and your city. Start
            with your take-home pay, then see what that salary needs to cover where you live.
          </p>
          <div class="flex flex-wrap gap-2 text-sm">
            <a href="/salary-after-tax" class="px-4 py-2 bg-[#167D75] text-white font-medium hover:bg-[#0D524D]">Salary After Tax Calculator</a>
            <a href="/salary-needed" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">Salary Needed Calculator</a>
            <a href="/cost-of-living" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">Cost of Living Calculator</a>
            <a href="/guides" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">City Salary Guides</a>
          </div>
        </section>

        ${relatedToolsBlock(section)}
        ${otherSectionsNav(section)}
        <div class="mt-12">${newsletterBlock()}</div>
      </main>
    </div>
    ${shareDownloadUi()}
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

/**
 * Follow-up chain (SEO 2027 audit, 19 Dec 2026): articles whose data has
 * no FAQ section get natural follow-up questions answered on the same
 * page, built only from the article's own verified hero figures, excerpt
 * and callout — no new figures are introduced here.
 */
function followUpFaq(article: SectionArticle): { question: string; answer: string }[] {
  if (article.sections.some((sec) => /frequently asked/i.test(sec.heading))) return [];
  // Nick, 22 Dec 2026: FAQ must not copy the main content. These are
  // follow-up questions the guide itself does not answer — no hero
  // figures, excerpt or callout repeated here.
  const calc = article.related.find((r) => r.kind === 'calculator');
  return [
    {
      question: 'What if my pay or rent is different from the example?',
      answer: calc
        ? `That is normal — the example is only a starting point. Put your own pay and rent into the [${calc.label}](${calc.href}) and compare the result with the worked example in this guide.`
        : 'That is normal — the example is only a starting point. Put your own pay and rent into the calculators linked on this page and compare the result with the worked example in this guide.',
    },
    {
      question: 'When do these numbers change?',
      answer:
        'Tax rules and rents change over time, so every figure in this guide carries its year and a source next to it. If a new tax year starts or your rent changes, run the calculator again with the new numbers.',
    },
    {
      question: 'Where can I check the source myself?',
      answer:
        'Each number links to where it came from. You can also read [how we calculate](/methodology) and see the [sources we used](/sources).',
    },
  ];
}

const stripMd = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

function createSectionArticlePage(
  baseUrl: string,
  section: ContentSection,
  article: SectionArticle,
): SeoPage {
  const articleUrl = `${baseUrl}/${section.slug}/${article.slug}`;
  const author = authorForSectionArticle(section.slug, article.slug, article.authorId);
  const faqItems = followUpFaq(article);
  // Body FAQ (stored "Question? Answer" paragraphs) gets the same accordion
  // and matching FAQPage schema as the follow-up FAQ (Nick, 21 Dec 2026).
  const bodyFaqItems = article.sections
    .filter((sec) => /frequently asked/i.test(sec.heading))
    .flatMap((sec) => sec.paragraphs.map(splitFaqParagraph))
    .filter((f): f is { question: string; answer: string } => f !== null);
  const schemaFaqItems =
    faqItems.length > 0
      ? faqItems
      : bodyFaqItems.map((f) => ({ question: f.question, answer: f.answer }));
  const featured =
    FEATURED_IMAGES[`/${section.slug}/${article.slug}`] ??
    FEATURED_IMAGES[`/${section.slug}`] ??
    FEATURED_IMAGES['/'];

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
        image: {
          '@type': 'ImageObject',
          url: `${baseUrl}${featured.src}`,
          width: featured.width,
          height: featured.height,
        },
        articleSection: section.navLabel,
        ...authorSchema(baseUrl, author),
        publisher: {
          '@type': 'Organization',
          '@id': `${baseUrl}/#organization`,
          name: 'LivWorthy',
          url: baseUrl,
        },
      },
      ...(schemaFaqItems.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: schemaFaqItems.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: { '@type': 'Answer', text: stripMd(f.answer) },
              })),
            },
          ]
        : []),
    ],
  };

  const ids = headingIds(article.sections.map((sec) => sec.heading));
  const calculators = capLinks(
    [
      ...article.related.filter((r) => r.kind === 'calculator'),
      ...TOOLS.filter((t) => t.section === section.slug).map((t) => ({
        label: t.name,
        href: `/tools/${t.slug}`,
      })),
      ...DEFAULT_CALCULATORS,
    ],
    4,
  );
  const guides = capLinks(
    [
      ...article.related.filter((r) => r.kind !== 'calculator'),
      ...DEFAULT_GUIDES,
    ],
    4,
  );
  const siblings = [...section.articles]
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((a) => ({
      label: a.title,
      href: `/${section.slug}/${a.slug}`,
      meta: `${section.navLabel} • ${formatDate(a.date)}`,
    }));
  const blogLinks = [...BLOG_POSTS]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((post) => ({
      label: post.title,
      href: `/blog/${post.slug}`,
      meta: `${post.category} • ${formatDate(post.date)}`,
    }));
  const relatedArticles = capLinks([...siblings, ...blogLinks], 5);

  // Nick, 22 Dec 2026: light opening — key-figure cards, image and
  // pin prompt sit after the first section, where the numbers are
  // used, not crowded at the top.
  const openingCardsHtml = `
        ${
          article.heroStats.length > 0
            ? `
        <section aria-label="Key figures" class="lw-fluid-stats mb-8">
          ${article.heroStats
            .map(
              (s) => `
          <div class="bg-[#FFFFFF] border border-[#DCE3E0] p-5">
            <div class="text-[11px] font-bold text-[#60706D] tracking-wide uppercase">${escapeHtml(s.label)}</div>
            <div class="text-xl font-extrabold text-[#102A2E] mt-1">${escapeHtml(s.value)}</div>
            ${s.note ? `<div class="text-xs text-[#60706D] mt-1">${escapeHtml(s.note)}</div>` : ''}
          </div>`,
            )
            .join('')}
        </section>`
            : ''
        }

        ${
          FEATURED_IMAGES[`/${section.slug}/${article.slug}`]
            ? `<figure class="mb-8"><picture><source type="image/webp" srcset="${featured.src.replace(/\.jpg$/, '-768.webp')} 768w, ${featured.src.replace(/\.jpg$/, '.webp')} 1200w" sizes="(max-width: 768px) 100vw, 768px" /><img src="${featured.src}" alt="${escapeHtml(featured.alt)}" width="1200" height="630" loading="lazy" decoding="async" class="w-full h-auto border border-[#DCE3E0]" /></picture><figcaption class="mt-2 text-xs text-[#60706D]">${escapeHtml(featured.alt)}</figcaption></figure>`
            : ''
        }
        ${pinSavePrompt(articleUrl, `${baseUrl}${featured.src}`, article.title)}

  `;

  const body = `
    <div class="min-h-screen bg-[#F7F8F5]">
      <div class="lw-article-layout">
      ${renderLeftRail({
        contents: article.sections.map((sec, i) => ({ id: ids[i], label: sec.heading })),
        calculators,
        guides,
      })}
      <article class="lw-article-centre py-7 sm:py-8">
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <a href="/${section.slug}" class="hover:text-[#167D75]">${escapeHtml(section.navLabel)}</a> /
          <span class="text-[#102A2E] font-semibold">${escapeHtml(article.category)}</span>
        </nav>

        <header class="mb-10">
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="inline-flex items-center px-3 py-1 bg-[#102A2E] text-xs font-extrabold uppercase tracking-[0.14em] text-white">${escapeHtml(article.category)}</span>
            <span class="text-xs text-[#60706D]">Published ${formatDate(article.date)} • Last updated ${formatDate(article.date)} • ${article.readingMinutes} min read</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">${escapeHtml(article.title)}</h1>
          <p class="mt-3 text-base text-[#60706D] leading-relaxed">${escapeHtml(article.excerpt)}</p>
          ${bylineHtml(author)}
        </header>

        ${article.sections
          .map(
            (sec, i) => `
        <section class="mb-8">
          <h2 id="${ids[i]}" class="text-2xl font-bold text-[#102A2E] mb-3">${escapeHtml(sec.heading)}</h2>
          ${
            /frequently asked/i.test(sec.heading) &&
            sec.paragraphs.every((para) => splitFaqParagraph(para) !== null)
              ? renderFaqAccordion(
                  sec.paragraphs.map((para) => {
                    const f = splitFaqParagraph(para)!;
                    return {
                      questionHtml: renderInline(f.question),
                      answerHtml: splitParagraph(f.answer)
                        .map(
                          (chunk) =>
                            `<p class="text-base sm:text-[15px] text-[#334D4A] leading-[1.75] mb-3">${renderInline(chunk)}</p>`,
                        )
                        .join(''),
                    };
                  }),
                  'faq',
                )
              : sec.paragraphs
                  .flatMap(splitParagraph)
                  .map(
                    (para) =>
                      `<p class="text-base sm:text-[15px] text-[#334D4A] leading-[1.75] mb-4">${renderInline(para)}</p>`,
                  )
                  .join('')
          }
          ${
            sec.bullets && sec.bullets.length > 0
              ? `<ul class="list-disc pl-6 space-y-2 text-[15px] text-[#334D4A] leading-relaxed mb-3">${sec.bullets
                  .map((b) => `<li>${renderInline(b)}</li>`)
                  .join('')}</ul>`
              : ''
          }
          ${
            sec.table
              ? `<div class="overflow-x-auto mb-4"><table class="w-full text-sm border border-[#DCE3E0] bg-white"><thead><tr>${sec.table.headers.map((h) => `<th class="text-left font-bold text-[#102A2E] border-b border-[#DCE3E0] px-4 py-3">${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows.map((row) => `<tr>${row.map((c) => `<td class="text-[#334D4A] border-b border-[#DCE3E0] px-4 py-3">${renderInline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
              : ''
          }
        </section>${i === 0 ? openingCardsHtml : ''}`,
          )
          .join('')}

        ${
          article.callout
            ? `
        <aside class="bg-[#E8F3F1] border border-[#BCE1DC] p-6">
          <h2 class="text-base font-bold text-[#102A2E] mb-1">${escapeHtml(article.callout.title)}</h2>
          ${splitParagraph(article.callout.text).map((p) => `<p class="text-sm text-[#334D4A] leading-relaxed mb-2">${renderInline(p)}</p>`).join('')}
        </aside>`
            : ''
        }

        ${
          faqItems.length > 0
            ? `
        <section class="mt-12">
          <h2 class="text-2xl font-bold text-[#102A2E] mb-3">Frequently asked questions</h2>
          ${renderFaqAccordion(
            faqItems.map((f) => ({
              questionHtml: escapeHtml(f.question),
              answerHtml: splitParagraph(f.answer).map((p) => `<p class="text-[15px] text-[#334D4A] leading-[1.75] mb-2">${renderInline(p)}</p>`).join(''),
            })),
            'faq',
          )}
        </section>`
            : ''
        }

        ${
          article.related.length > 0
            ? `
        <section class="bg-[#FFFFFF] border border-[#DCE3E0] p-6 mt-12">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">Check your own numbers</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            ${article.related
              .map(
                (r, i) =>
                  `<a href="${r.href}" class="px-4 py-2 ${
                    i === 0
                      ? 'bg-[#167D75] text-white hover:bg-[#0D524D]'
                      : 'bg-[#EEF2F0] text-[#1B3A3F] hover:bg-[#DCE3E0]'
                  } font-medium">${escapeHtml(r.label)}</a>`,
              )
              .join('')}
          </div>
        </section>`
            : ''
        }

        <footer class="mt-12 pt-6 border-t border-[#DCE3E0] flex flex-wrap gap-4 text-xs font-semibold text-[#0D524D]">
          <a href="/${section.slug}" class="hover:underline">← All ${escapeHtml(section.navLabel)} guides</a>
          <a href="/methodology" class="hover:underline">How we calculate →</a>
          <a href="/sources" class="hover:underline">Sources we used →</a>
          <a href="/editorial-policy" class="hover:underline">How we check our work →</a>
          <a href="/how-we-make-money" class="hover:underline">How We Make Money →</a>
        </footer>
      </article>
      ${renderRightRail({
        related: relatedArticles,
        news: latestNewsLinks(`/${section.slug}/${article.slug}`),
      })}
      </div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        ${relatedToolsBlock(section)}
        ${otherSectionsNav(section)}
        <div class="mt-12">${newsletterBlock()}</div>
      </div>
      ${articleRailsAssets()}
    </div>
    ${shareDownloadUi()}
  `;

  return {
    relativePath: `${section.slug}/${article.slug}/index.html`,
    canonicalUrl: articleUrl,
    title: `${article.title} | LivWorthy`,
    description: article.description,
    robots: 'index, follow',
    bodyContent: body,
    structuredData,
    changefreq: 'monthly',
    priority: 0.7,
  };
}
