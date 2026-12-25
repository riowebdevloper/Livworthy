import { BLOG_POSTS, BlogPost } from '../src/data/blog-posts';
import { authorForBlogPost } from '../src/data/authors';
import { authorSchema, bylineHtml } from './author-pages';
import { FEATURED_IMAGES } from '../src/data/featured-images';
import type { SeoPage } from './seo-generators-content';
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
import { pinSavePrompt } from './share-ui';
import { renderFaqAccordion, splitFaqParagraph } from '../src/lib/faq-accordion';
import { splitParagraph } from '../src/lib/paragraphs';

/**
 * Blog pages (/blog, /blog/[slug]) — English root only, following the same
 * static-generation pattern as the empirical reports section: pages are
 * rendered from the data registry in src/data/blog-posts.ts, are indexable
 * with self-canonicals, and are collected into sitemap-blog.xml by
 * generateSitemaps in scripts/generate-seo.ts. No localized blog routes
 * are generated (Stage 4 cleanup removed localized thin pages; the blog
 * must not recreate that pattern).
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
 * post data as [anchor text](url) — only http(s):// external URLs and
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

export function createBlogPages(baseUrl: string): SeoPage[] {
  const pages: SeoPage[] = [];
  const sorted = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));

  // 1. Blog Index (/blog)
  const hubStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
        ],
      },
      {
        '@type': 'Blog',
        name: 'LivWorthy Blog — Salary, Tax & Cost of Living, Explained',
        url: `${baseUrl}/blog`,
        description:
          'Plain-English articles on gross vs net pay, take-home salary, rent burdens and cost of living, built on the same verified figures as the LivWorthy calculators.',
        publisher: { '@id': `${baseUrl}/#organization` },
      },
    ],
  };

  const hubBody = `
    <div class="min-h-screen bg-[#F7F8F5]">
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <span class="text-[#102A2E] font-semibold">Blog</span>
        </nav>

        <header class="mb-8 grid lg:grid-cols-[minmax(0,1fr)_19rem] gap-6 items-start"><div>
          <div class="inline-flex items-center space-x-2 px-3 py-1 bg-[#102A2E] text-xs font-extrabold uppercase tracking-[0.14em] text-white mb-3">
            <span>The LivWorthy Blog</span>
            <span>•</span>
            <span>Salary &amp; Living Costs, Explained Simply</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">What your salary is actually worth</h1>
          <p class="mt-3 text-base text-[#60706D] max-w-3xl leading-relaxed">
            The salary in your offer letter is not the salary you live on. We explain, in plain English
            with real worked examples, how gross pay becomes take-home pay.
          </p>
          <p class="mt-3 text-base text-[#60706D] max-w-3xl leading-relaxed">
            Every figure here matches our calculators, so you can check any number yourself.
          </p>
          <p class="mt-3 text-base text-[#60706D] max-w-3xl leading-relaxed">
            New articles are published a few times a week, each one built around a question readers actually
            ask us: how much tax will I really pay, how much rent can this salary carry, and what would the
            same offer be worth in another city?
          </p>
          </div>
          <aside class="bg-[#102A2E] text-white p-5">
            <div class="text-[11px] font-bold tracking-wide uppercase text-[#BCE1DC]">On the blog</div>
            <div class="grid grid-cols-3 lg:grid-cols-1 gap-4 mt-3">
              <div><div class="text-2xl font-extrabold">${sorted.length}</div><div class="text-xs text-[#BCE1DC]">articles</div></div>
              <div><div class="text-2xl font-extrabold">2027–28</div><div class="text-xs text-[#BCE1DC]">figures, year-labelled</div></div>
              <div><div class="text-base font-extrabold leading-snug">${sorted[0] ? formatDate(sorted[0].date) : ''}</div><div class="text-xs text-[#BCE1DC]">latest article</div></div>
            </div>
            <a href="/salary-after-tax" class="inline-block mt-4 px-4 py-2 bg-[#167D75] text-white text-sm font-semibold hover:bg-[#0D524D]">Check your take-home →</a>
          </aside>
        </header>

        <div class="lw-fluid-grid">
          ${sorted
            .map(
              (p) => `
            <article class="bg-[#FFFFFF] border border-[#DCE3E0] shadow-xs hover:border-[#167D75] transition-colors flex flex-col overflow-hidden">
              ${(() => { const im = FEATURED_IMAGES[`/blog/${p.slug}`] ?? FEATURED_IMAGES['/blog']; return `<a href="/blog/${p.slug}" aria-hidden="true" tabindex="-1"><picture><source type="image/webp" srcset="${im.src.replace(/\.jpg$/, '-768.webp')}" /><img src="${im.src}" alt="${escapeHtml(p.title)}" width="768" height="403" loading="lazy" decoding="async" class="lw-card-media" /></picture></a>`; })()}
              <div class="p-5 flex flex-col">
              <div>
                <span class="text-[11px] font-bold text-[#167D75] tracking-wide uppercase">${escapeHtml(p.category)}</span>
                <h2 class="text-xl font-bold text-[#102A2E] mt-1 mb-3 hover:text-[#167D75]">
                  <a href="/blog/${p.slug}">${escapeHtml(p.title)}</a>
                </h2>
                <p class="text-[15px] text-[#60706D] leading-relaxed mb-4">${escapeHtml(p.excerpt)}</p>
              </div>
              <div class="mt-4 pt-4 border-t border-[#E8ECE9] flex items-center justify-between text-xs font-medium">
                <span class="text-[#60706D]">By ${escapeHtml(authorForBlogPost(p.category, p.slug, p.authorId).name)} • ${formatDate(p.date)} • ${p.readingMinutes} min read</span>
                <a href="/blog/${p.slug}" class="text-[#167D75] font-semibold hover:underline inline-flex items-center space-x-1">
                  <span>Read article</span>
                  <span>→</span>
                </a>
              </div>
              </div>
            </article>
          `
            )
            .join('')}
        </div>

        <section class="mt-12 bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">Prefer to run your own numbers?</h2>
          <p class="text-sm text-[#60706D] leading-relaxed mb-4">
            The blog explains the ideas; the calculators apply them to your salary and your city. Start with
            your take-home pay, then see what that salary needs to cover where you live.
          </p>
          <div class="flex flex-wrap gap-2 text-sm">
            <a href="/salary-after-tax" class="px-4 py-2 bg-[#167D75] text-white font-medium hover:bg-[#0D524D]">Salary After Tax Calculator</a>
            <a href="/guides" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">City Salary Guides</a>
            <a href="/reports" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">Research Reports</a>
          </div>
        </section>
      </main>
    </div>
  `;

  pages.push({
    relativePath: 'blog/index.html',
    canonicalUrl: `${baseUrl}/blog`,
    title: 'LivWorthy Blog — Salary, Tax & Cost of Living, Explained | LivWorthy',
    description:
      'Plain-English articles on gross vs net pay, take-home salary, rent and cost of living — with worked examples using the same verified figures as the LivWorthy calculators.',
    robots: 'index, follow',
    bodyContent: hubBody,
    structuredData: hubStructuredData,
    changefreq: 'weekly',
    priority: 0.8,
  });

  // 2. Individual Post Pages (/blog/[slug])
  for (const post of sorted) {
    pages.push(createBlogPostPage(baseUrl, post, sorted));
  }

  return pages;
}

function createBlogPostPage(baseUrl: string, post: BlogPost, sorted: BlogPost[]): SeoPage {
  const postUrl = `${baseUrl}/blog/${post.slug}`;
  const author = authorForBlogPost(post.category, post.slug, post.authorId);
  // FAQ accordion (Nick, 21 Dec 2026): stored FAQ paragraphs are
  // "Question? Answer" — split so the question is its own clickable line.
  const faqItems = post.sections
    .filter((sec) => /frequently asked/i.test(sec.heading))
    .flatMap((sec) => sec.paragraphs.map(splitFaqParagraph))
    .filter((f): f is { question: string; answer: string } => f !== null);
  const stripMd = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const featured = FEATURED_IMAGES[`/blog/${post.slug}`] ?? FEATURED_IMAGES['/blog'];

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
        ],
      },
      {
        '@type': 'BlogPosting',
        '@id': `${postUrl}#article`,
        headline: post.title,
        description: post.description,
        url: postUrl,
        datePublished: post.date,
        dateModified: post.date,
        image: {
          '@type': 'ImageObject',
          url: `${baseUrl}${featured.src}`,
          width: featured.width,
          height: featured.height,
        },
        articleSection: post.category,
        ...authorSchema(baseUrl, author),
        publisher: {
          '@type': 'Organization',
          '@id': `${baseUrl}/#organization`,
          name: 'LivWorthy',
          url: baseUrl,
        },
      },
      ...(faqItems.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: faqItems.map((f) => ({
                '@type': 'Question',
                name: stripMd(f.question),
                acceptedAnswer: { '@type': 'Answer', text: stripMd(f.answer) },
              })),
            },
          ]
        : []),
    ],
  };

  const ids = headingIds(post.sections.map((sec) => sec.heading));
  const calculators = capLinks(
    [
      ...post.related.filter((r) => r.kind === 'calculator'),
      ...DEFAULT_CALCULATORS,
    ],
    4,
  );
  const guides = capLinks(
    [
      ...post.related.filter((r) => r.kind !== 'calculator'),
      ...DEFAULT_GUIDES,
    ],
    4,
  );
  const others = sorted.filter((p) => p.slug !== post.slug);
  const relatedArticles = capLinks(
    [
      ...others.filter((p) => p.category === post.category),
      ...others.filter((p) => p.category !== post.category),
    ].map((p) => ({
      label: p.title,
      href: `/blog/${p.slug}`,
      meta: `${p.category} • ${formatDate(p.date)}`,
    })),
    5,
  );

  // Nick, 22 Dec 2026: light opening — cards/image/pin after first section.
  const openingCardsHtml = `
        ${
          post.heroStats.length > 0
            ? `
        <section aria-label="Key figures" class="lw-fluid-stats mb-8">
          ${post.heroStats
            .map(
              (s) => `
          <div class="bg-[#FFFFFF] border border-[#DCE3E0] p-5">
            <div class="text-[11px] font-bold text-[#60706D] tracking-wide uppercase">${escapeHtml(s.label)}</div>
            <div class="text-xl font-extrabold text-[#102A2E] mt-1">${escapeHtml(s.value)}</div>
            ${s.note ? `<div class="text-xs text-[#60706D] mt-1">${escapeHtml(s.note)}</div>` : ''}
          </div>`
            )
            .join('')}
        </section>`
            : ''
        }

        ${
          FEATURED_IMAGES[`/blog/${post.slug}`]
            ? `<figure class="mb-8"><picture><source type="image/webp" srcset="${featured.src.replace(/\.jpg$/, '-768.webp')} 768w, ${featured.src.replace(/\.jpg$/, '.webp')} 1200w" sizes="(max-width: 768px) 100vw, 768px" /><img src="${featured.src}" alt="${escapeHtml(featured.alt)}" width="1200" height="630" loading="lazy" decoding="async" class="w-full h-auto border border-[#DCE3E0]" /></picture><figcaption class="mt-2 text-xs text-[#60706D]">${escapeHtml(featured.alt)}</figcaption></figure>`
            : ''
        }
        ${pinSavePrompt(postUrl, `${baseUrl}${featured.src}`, post.title)}

  `;

  const body = `
    <div class="min-h-screen bg-[#F7F8F5]">
      <div class="lw-article-layout">
      ${renderLeftRail({
        contents: post.sections.map((sec, i) => ({ id: ids[i], label: sec.heading })),
        calculators,
        guides,
      })}
      <article class="lw-article-centre py-7 sm:py-8">
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <a href="/blog" class="hover:text-[#167D75]">Blog</a> /
          <span class="text-[#102A2E] font-semibold">${escapeHtml(post.category)}</span>
        </nav>

        <header class="mb-6">
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="inline-flex items-center px-3 py-1 bg-[#102A2E] text-xs font-extrabold uppercase tracking-[0.14em] text-white">${escapeHtml(post.category)}</span>
            <span class="text-xs text-[#60706D]">${formatDate(post.date)} • ${post.readingMinutes} min read</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">${escapeHtml(post.title)}</h1>
          <p class="mt-3 text-base text-[#60706D] leading-relaxed">${escapeHtml(post.excerpt)}</p>
          ${bylineHtml(author)}
        </header>

        ${post.sections
          .map(
            (section, i) => `
        <section class="mb-8">
          <h2 id="${ids[i]}" class="text-2xl font-bold text-[#102A2E] mb-3">${escapeHtml(section.heading)}</h2>
          ${
            /frequently asked/i.test(section.heading) &&
            section.paragraphs.every((para) => splitFaqParagraph(para) !== null)
              ? renderFaqAccordion(
                  section.paragraphs.map((para) => {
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
              : section.paragraphs
                  .flatMap(splitParagraph)
                  .map(
                    (para) =>
                      `<p class="text-base sm:text-[15px] text-[#334D4A] leading-[1.75] mb-4">${renderInline(para)}</p>`,
                  )
                  .join('')
          }
          ${
            section.image
              ? `<figure class="mb-6"><picture><source type="image/webp" srcset="${section.image.src.replace(/\.jpg$/, '-768.webp')} 768w, ${section.image.src.replace(/\.jpg$/, '.webp')} 1200w" sizes="(max-width: 768px) 100vw, 768px" /><img src="${section.image.src}" alt="${escapeHtml(section.image.alt)}" width="1200" height="630" loading="lazy" decoding="async" class="w-full h-auto border border-[#DCE3E0]" /></picture><figcaption class="mt-2 text-xs text-[#60706D]">${escapeHtml(section.image.caption)}</figcaption></figure>`
              : ''
          }
          ${
            section.bullets && section.bullets.length > 0
              ? `<ul class="list-disc pl-6 space-y-2 text-[15px] text-[#334D4A] leading-relaxed mb-3">${section.bullets
                  .map((b) => `<li>${renderInline(b)}</li>`)
                  .join('')}</ul>`
              : ''
          }
          ${
            section.table
              ? `<div class="overflow-x-auto mb-4"><table class="w-full text-sm border border-[#DCE3E0] bg-white"><thead><tr>${section.table.headers.map((h) => `<th class="text-left font-bold text-[#102A2E] border-b border-[#DCE3E0] px-4 py-3">${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${section.table.rows.map((row) => `<tr>${row.map((c) => `<td class="text-[#334D4A] border-b border-[#DCE3E0] px-4 py-3">${renderInline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
              : ''
          }
        </section>${i === 0 ? openingCardsHtml : ''}`
          )
          .join('')}

        ${
          post.callout
            ? `
        <aside class="bg-[#E8F3F1] border border-[#BCE1DC] p-6 mb-12">
          <h2 class="text-base font-bold text-[#102A2E] mb-1">${escapeHtml(post.callout.title)}</h2>
          ${splitParagraph(post.callout.text).map((p) => `<p class="text-sm text-[#334D4A] leading-relaxed mb-2">${escapeHtml(p)}</p>`).join('')}
        </aside>`
            : ''
        }

        ${
          post.related.length > 0
            ? `
        <section class="bg-[#FFFFFF] border border-[#DCE3E0] p-6 mb-12">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">Check your own numbers</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            ${post.related
              .map(
                (r, i) =>
                  `<a href="${r.href}" class="px-4 py-2 ${
                    i === 0
                      ? 'bg-[#167D75] text-white hover:bg-[#0D524D]'
                      : 'bg-[#EEF2F0] text-[#1B3A3F] hover:bg-[#DCE3E0]'
                  } font-medium">${escapeHtml(r.label)}</a>`
              )
              .join('')}
          </div>
        </section>`
            : ''
        }

        <footer class="pt-6 border-t border-[#DCE3E0] flex flex-wrap gap-4 text-xs font-semibold text-[#0D524D]">
          <a href="/blog" class="hover:underline">← All blog articles</a>
          <a href="/methodology" class="hover:underline">How we calculate →</a>
          <a href="/sources" class="hover:underline">Sources we used →</a>
          <a href="/editorial-policy" class="hover:underline">How we check our work →</a>
        </footer>
      </article>
      ${renderRightRail({
        related: relatedArticles,
        news: latestNewsLinks(`/blog/${post.slug}`),
      })}
      </div>
      ${articleRailsAssets()}
    </div>
  `;

  return {
    relativePath: `blog/${post.slug}/index.html`,
    canonicalUrl: postUrl,
    title: `${post.title} | LivWorthy`,
    description: post.description,
    robots: 'index, follow',
    bodyContent: body,
    structuredData,
    changefreq: 'monthly',
    priority: 0.7,
  };
}
