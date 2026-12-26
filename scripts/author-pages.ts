import {
  AUTHORS,
  EDITOR,
  EditorialAuthor,
  authorForBlogPost,
  authorForSectionArticle,
} from '../src/data/authors';
import { CONTENT_SECTIONS } from '../src/data/sections';
import { BLOG_POSTS } from '../src/data/blog-posts';
import type { SeoPage } from './seo-generators-content';
import { newsletterBlock } from './adopt-pages';
import { wrapInArticleLayout } from './article-rails';
import { socialIconUse } from './site-chrome';

/**
 * Editorial-team author pages (/authors, /authors/<slug>) and the shared
 * byline block used on section guides and blog posts (Nick, 15 Dec 2026).
 * Bios state coverage area + editorial role only — no invented degrees,
 * experience, credentials or photos. Avatars are straight-edged initials.
 */

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * Illustrated B&W avatar (Nick's style reference, 15 Dec 2026: clean light
 * background, quarter-zip sweater, headshot crop) — flat illustration that
 * clearly reads as illustration, never a photorealistic face presented as
 * a real photo. Straight-edged, no circles. Founder keeps initials until
 * his own photo is approved.
 */
export function authorAvatar(author: EditorialAuthor, size = 'w-11 h-11'): string {
  return `<picture class="shrink-0"><source type="image/webp" srcset="/images/authors/${author.id}-160.webp 160w, /images/authors/${author.id}.webp 320w" sizes="64px" /><img src="/images/authors/${author.id}.jpg" alt="${escapeHtml(author.name)}, LivWorthy Editorial Team" width="320" height="320" loading="lazy" decoding="async" class="${size} border border-[#DCE3E0] rounded-lg object-cover" /></picture>`;
}

/**
 * Byline block for article headers:
 * "By [Name], LivWorthy Editorial Team · Reviewed by Nick Rio, Founder & Editor"
 */
export function bylineHtml(author: EditorialAuthor): string {
  return `<div class="flex items-center gap-3 mt-5">
            ${authorAvatar(author)}
            <div class="text-sm leading-snug">
              <span class="block text-[#102A2E]">By <a href="/authors/${author.id}" class="font-bold hover:text-[#167D75] hover:underline">${escapeHtml(author.name)}</a>, LivWorthy Editorial Team</span>
              <span class="block text-xs text-[#60706D] mt-0.5">${escapeHtml(author.coverage)} · Reviewed by <a href="/founder" class="font-semibold hover:text-[#167D75] hover:underline">${EDITOR.name}</a>, ${EDITOR.role}</span>
            </div>
          </div>`;
}

/** Schema author Person + editor for Article/BlogPosting nodes. */
export function authorSchema(baseUrl: string, author: EditorialAuthor) {
  return {
    author: {
      '@type': 'Person',
      '@id': `${baseUrl}/authors/${author.id}#person`,
      name: author.name,
      url: `${baseUrl}/authors/${author.id}`,
      jobTitle: 'LivWorthy Editorial Team',
      worksFor: { '@id': `${baseUrl}/#organization` },
      knowsAbout: author.topics,
    },
    editor: {
      '@type': 'Person',
      '@id': `${baseUrl}/founder#person`,
      name: EDITOR.name,
      url: `${baseUrl}/founder`,
      jobTitle: EDITOR.role,
      worksFor: { '@id': `${baseUrl}/#organization` },
    },
  };
}

interface AuthorArticle {
  title: string;
  href: string;
  category: string;
  date: string;
  excerpt: string;
}

/** Every section guide + blog post assigned to each author, newest first. */
export function articlesByAuthor(): Map<string, AuthorArticle[]> {
  const map = new Map<string, AuthorArticle[]>(AUTHORS.map((a) => [a.id, []]));
  for (const section of CONTENT_SECTIONS) {
    for (const article of section.articles) {
      const author = authorForSectionArticle(section.slug, article.slug, article.authorId);
      map.get(author.id)!.push({
        title: article.title,
        href: `/${section.slug}/${article.slug}`,
        category: section.navLabel,
        date: article.date,
        excerpt: article.excerpt,
      });
    }
  }
  for (const post of BLOG_POSTS) {
    const author = authorForBlogPost(post.category, post.slug, post.authorId);
    map.get(author.id)!.push({
      title: post.title,
      href: `/blog/${post.slug}`,
      category: `Blog · ${post.category}`,
      date: post.date,
      excerpt: post.excerpt,
    });
  }
  for (const list of map.values()) list.sort((a, b) => b.date.localeCompare(a.date));
  return map;
}

export function createAuthorPages(baseUrl: string): SeoPage[] {
  const pages: SeoPage[] = [];
  const byAuthor = articlesByAuthor();

  // /authors index
  pages.push({
    relativePath: 'authors/index.html',
    canonicalUrl: `${baseUrl}/authors`,
    title: 'LivWorthy Editorial Team — Our Authors | LivWorthy',
    description:
      'Meet the LivWorthy Editorial Team: who covers salary and tax, rent and cost of living, jobs and earning online, business and banking, and travel and relocation — reviewed by founder Nick Rio.',
    robots: 'index, follow',
    changefreq: 'monthly',
    priority: 0.6,
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Editorial Team', item: `${baseUrl}/authors` },
          ],
        },
        {
          '@type': 'CollectionPage',
          '@id': `${baseUrl}/authors#collection`,
          name: 'LivWorthy Editorial Team',
          url: `${baseUrl}/authors`,
          publisher: { '@id': `${baseUrl}/#organization` },
          hasPart: AUTHORS.map((a) => ({
            '@type': 'ProfilePage',
            name: a.name,
            url: `${baseUrl}/authors/${a.id}`,
          })),
        },
      ],
    },
    bodyContent: wrapInArticleLayout('/authors', `
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <span class="text-[#102A2E] font-semibold">Editorial Team</span>
        </nav>
        <header class="mb-10">
          <div class="flex flex-wrap items-center gap-2 mb-3"><span class="inline-flex items-center px-3 py-1 bg-[#E8F3F1] border border-[#BCE1DC] text-xs font-semibold text-[#167D75]">Editorial Team</span></div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">The LivWorthy Editorial Team</h1>
          <p class="mt-3 text-base text-[#60706D] max-w-3xl leading-relaxed">Our guides and articles are written by coverage area, so each topic has a consistent editorial voice that follows it. Every piece is reviewed by <strong class="text-[#102A2E]">${EDITOR.name}</strong>, LivWorthy's ${EDITOR.role.toLowerCase()}, and every figure is sourced at the exact claim — see our <a href="/editorial-policy" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">editorial policy</a>.</p>
          <p class="mt-3 text-sm text-[#60706D] max-w-3xl leading-relaxed">To be clear about the bylines below: the team names are editorial pen names for each coverage area, and the author pictures are illustrated avatars, not photographs. We do not attach invented degrees, years of experience or credentials to a byline. Whatever the byline, every article is reviewed by Nick Rio, LivWorthy's founder and editor, before publication, and he is the named editor accountable for corrections.</p>
        </header>
        <div class="lw-fluid-grid lw-fluid-grid--lg">
          ${AUTHORS.map(
            (a) => `
          <article class="bg-[#FFFFFF] border border-[#DCE3E0] p-6 hover:border-[#167D75] transition-colors">
            <div class="flex items-center gap-3 mb-3">
              ${authorAvatar(a, 'w-12 h-12')}
              <div>
                <h2 class="text-lg font-bold text-[#102A2E] leading-tight"><a href="/authors/${a.id}" class="hover:text-[#167D75]">${escapeHtml(a.name)}</a></h2>
                <p class="text-xs font-semibold text-[#167D75] uppercase tracking-wide mt-0.5">${escapeHtml(a.coverage)}</p>
              </div>
            </div>
            <p class="text-sm text-[#60706D] leading-relaxed">${escapeHtml(a.bio)}</p>
            <p class="mt-4 text-xs font-medium text-[#60706D]">${byAuthor.get(a.id)!.length} articles · <a href="/authors/${a.id}" class="text-[#167D75] font-semibold hover:underline">See all →</a></p>
          </article>`,
          ).join('')}
        </div>
        <section class="mt-12 bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <div class="flex items-center gap-4 mb-3">
            <img src="/images/authors/nick-rio-founder-320.webp" alt="Nick Rio, Founder and Editor of LivWorthy" width="320" height="320" loading="lazy" decoding="async" class="w-16 h-16 shrink-0 border border-[#DCE3E0] rounded-lg object-cover" />
            <h2 class="text-lg font-bold text-[#102A2E]">Reviewed by <a href="/founder" class="hover:text-[#167D75] hover:underline">${EDITOR.name}</a>, ${EDITOR.role}</h2>
          </div>
          <p class="text-sm text-[#60706D] leading-relaxed">Nick founded LivWorthy in 2025 and is the named editor responsible for everything published here — figures, corrections and the calculators behind the guides. How content is researched, checked and corrected is set out in the <a href="/editorial-policy" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">editorial policy</a>; who runs the site is on the <a href="/about" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">about page</a>.</p>
        </section>
        <div class="mt-12">${newsletterBlock()}</div>
    `),
  });

  // /authors/<slug>
  for (const author of AUTHORS) {
    const articles = byAuthor.get(author.id)!;
    const url = `${baseUrl}/authors/${author.id}`;
    pages.push({
      relativePath: `authors/${author.id}/index.html`,
      canonicalUrl: url,
      title: `${author.name} — ${author.coverage} | LivWorthy Editorial Team`,
      description: `${author.bio} Articles reviewed by ${EDITOR.name}, ${EDITOR.role} of LivWorthy.`,
      robots: 'index, follow',
      changefreq: 'weekly',
      priority: 0.6,
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Editorial Team', item: `${baseUrl}/authors` },
              { '@type': 'ListItem', position: 3, name: author.name, item: url },
            ],
          },
          {
            '@type': 'ProfilePage',
            '@id': `${url}#profile`,
            url,
            mainEntity: {
              '@type': 'Person',
              '@id': `${url}#person`,
              name: author.name,
              url,
              description: author.bio,
              jobTitle: 'LivWorthy Editorial Team',
              worksFor: { '@id': `${baseUrl}/#organization` },
              knowsAbout: author.topics,
            },
          },
          {
            '@type': 'ItemList',
            name: `Articles by ${author.name}`,
            itemListElement: articles.map((a, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: a.title,
              url: `${baseUrl}${a.href}`,
            })),
          },
        ],
      },
      bodyContent: wrapInArticleLayout(`/authors/${author.id}`, `
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <a href="/authors" class="hover:text-[#167D75]">Editorial Team</a> /
          <span class="text-[#102A2E] font-semibold">${escapeHtml(author.name)}</span>
        </nav>
        <header class="mb-10 bg-[#FFFFFF] border border-[#DCE3E0] p-6 sm:p-8">
          <div class="flex items-center gap-4">
            ${authorAvatar(author, 'w-16 h-16')}
            <div>
              <h1 class="text-3xl font-extrabold text-[#102A2E] tracking-tight">${escapeHtml(author.name)}</h1>
              <p class="text-sm font-semibold text-[#167D75] uppercase tracking-wide mt-1">${escapeHtml(author.coverage)}</p>
              <p class="text-xs text-[#60706D] mt-1">LivWorthy Editorial Team · Reviewed by ${EDITOR.name}, ${EDITOR.role}</p>
            </div>
          </div>
          <p class="mt-5 text-base text-[#334D4A] leading-relaxed max-w-3xl">${escapeHtml(author.bio)}</p>
          <p class="mt-3 text-sm text-[#60706D] leading-relaxed max-w-3xl">Every figure in these articles carries its year and a source link at the exact claim. How we research and check content is in our <a href="/editorial-policy" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">editorial policy</a>.</p>
        </header>
        <section>
          <h2 class="text-xl font-bold text-[#102A2E] mb-5">Articles by ${escapeHtml(author.name)} (${articles.length})</h2>
          <div class="lw-fluid-grid lw-fluid-grid--lg">
            ${articles
              .map(
                (a) => `
            <article class="bg-[#FFFFFF] border border-[#DCE3E0] p-6 hover:border-[#167D75] transition-colors flex flex-col justify-between">
              <div>
                <span class="text-[11px] font-bold text-[#167D75] tracking-wide uppercase">${escapeHtml(a.category)}</span>
                <h3 class="text-lg font-bold text-[#102A2E] mt-1 mb-2 hover:text-[#167D75]"><a href="${a.href}">${escapeHtml(a.title)}</a></h3>
                <p class="text-sm text-[#60706D] leading-relaxed">${escapeHtml(a.excerpt)}</p>
              </div>
              <div class="mt-5 pt-4 border-t border-[#E8ECE9] flex items-center justify-between text-xs font-medium">
                <span class="text-[#60706D]">${formatDate(a.date)}</span>
                <a href="${a.href}" class="text-[#167D75] font-semibold hover:underline">Read →</a>
              </div>
            </article>`,
              )
              .join('')}
          </div>
        </section>
        <section class="mt-12 bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">More from the editorial team</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            ${AUTHORS.filter((a) => a.id !== author.id)
              .map(
                (a) =>
                  `<a href="/authors/${a.id}" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">${escapeHtml(a.name)} — ${escapeHtml(a.coverage)}</a>`,
              )
              .join('')}
          </div>
        </section>
        <div class="mt-12">${newsletterBlock()}</div>
    `),
    });
  }

  return pages;
}

/**
 * Founder page (/founder) — Nick Rio, Founder & Editor (Nick, 15 Dec 2026).
 * Public name is Nick Rio. No invented degree/experience; initials
 * placeholder until Nick provides his own photo — never anyone else's.
 */
export function createFounderPage(baseUrl: string): SeoPage {
  const url = `${baseUrl}/founder`;
  const byAuthor = articlesByAuthor();
  const socials: [string, string][] = [
    ['YouTube', 'https://www.youtube.com/@livworthyglobal'],
    ['Instagram', 'https://www.instagram.com/livworthyglobal'],
    ['Facebook', 'https://www.facebook.com/profile.php?id=61595236532430'],
    ['Pinterest', 'https://www.pinterest.com/livworthyglobal/'],
    ['TikTok', 'https://www.tiktok.com/@livworthyglobal'],
    ['X', 'https://x.com/JamesRio7y'],
  ];
  return {
    relativePath: 'founder/index.html',
    canonicalUrl: url,
    title: 'Nick Rio — Founder & Editor of LivWorthy',
    description:
      'Nick Rio founded LivWorthy in 2025 to answer one question honestly: what is your salary actually worth after tax, rent and everyday costs? Founder and editor, responsible for editorial review and corrections.',
    robots: 'index, follow',
    changefreq: 'monthly',
    priority: 0.7,
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Founder', item: url },
          ],
        },
        {
          '@type': 'ProfilePage',
          '@id': `${url}#profile`,
          url,
          mainEntity: {
            '@type': 'Person',
            '@id': `${url}#person`,
            name: EDITOR.name,
            url,
            jobTitle: EDITOR.role,
            description:
              'Founder and editor of LivWorthy, a salary and cost-of-living publication founded in 2025 and headquartered in New York, United States.',
            image: `${baseUrl}/images/authors/nick-rio-founder.jpg`,
            worksFor: { '@id': `${baseUrl}/#organization` },
            founderOf: { '@id': `${baseUrl}/#organization` },
            email: 'nick@livworthy.com',
            sameAs: socials.map(([, u]) => u),
            knowsAbout: ['salary after tax', 'cost of living', 'rent affordability', 'relocation'],
          },
        },
      ],
    },
    bodyContent: wrapInArticleLayout('/founder', `
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <span class="text-[#102A2E] font-semibold">Founder</span>
        </nav>
        <header class="mb-10 bg-[#FFFFFF] border border-[#DCE3E0] p-6 sm:p-8">
          <div class="flex items-center gap-4">
            <picture class="shrink-0"><source type="image/webp" srcset="/images/authors/nick-rio-founder-320.webp 320w, /images/authors/nick-rio-founder.webp 640w" sizes="160px" /><img src="/images/authors/nick-rio-founder.jpg" alt="Nick Rio, Founder and Editor of LivWorthy" width="640" height="640" loading="eager" fetchpriority="high" decoding="async" class="w-32 h-32 sm:w-40 sm:h-40 border border-[#DCE3E0] rounded-xl object-cover bg-[#DDF2EC]" style="background-image:url(data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAACwBACdASoUABQAPu1krE6ppaQjKA1RMB2JaQAD5VkNCYuQ3OGcjW7UPLqN/9CAAP7nOIx2o0ixKk5B7n4gG4LTbXOyuUHjGQHtfsrT8qcsUBvbCGlft0iqw+UTMETPLtmwONZaxsQ5jvcCzDsjvNMkSNekZDv67YyBGRg7hP1AjPsB1mRvRrmUtH0OaI9Sz8l0QAAA);background-size:cover;background-position:center" /></picture>
            <div>
              <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">${EDITOR.name}</h1>
              <p class="text-sm font-semibold text-[#167D75] uppercase tracking-wide mt-1">${EDITOR.role}, LivWorthy</p>
              <p class="text-xs text-[#60706D] mt-1">Founded LivWorthy in 2025 · Headquarters: New York, United States</p>
            </div>
          </div>
          <p class="mt-6 text-base text-[#334D4A] leading-relaxed max-w-3xl">I built LivWorthy because a salary figure on its own tells you almost nothing. $100,000 in one city and £75,000 in another can leave you with completely different lives once tax, rent and everyday costs have taken their share — and almost nobody shows that full monthly math in one honest place.</p>
          <p class="mt-3 text-base text-[#334D4A] leading-relaxed max-w-3xl">So that is what LivWorthy does: calculators and guides that start from your gross pay and follow the money — deductions, rent, bills, food, transport — until what is actually left is clear. Every figure carries its year and a source link at the exact claim. If we cannot verify a number, we do not publish it as fact.</p>
        </header>

        <section class="mb-10 bg-[#FFFFFF] border border-[#DCE3E0] p-6 sm:p-8">
          <h2 class="text-xl font-bold text-[#102A2E] mb-3">What I am responsible for</h2>
          <ul class="list-disc pl-6 space-y-2 text-[15px] text-[#334D4A] leading-relaxed">
            <li><strong>Editorial review:</strong> every guide and article on LivWorthy is reviewed by me before it publishes, whatever the byline.</li>
            <li><strong>Figures and corrections:</strong> calculator data, sourcing standards and the public <a href="/corrections" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">corrections log</a> are my responsibility. Spot an error? Email <a href="mailto:nick@livworthy.com" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">nick@livworthy.com</a> with the primary source and we will fix it.</li>
            <li><strong>How we work:</strong> the rules for sourcing, AI assistance and review are set out in the <a href="/editorial-policy" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">editorial policy</a>, and the calculation method in the <a href="/methodology" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">methodology</a>.</li>
          </ul>
        </section>

        <section class="mb-10">
          <h2 class="text-xl font-bold text-[#102A2E] mb-2">The editorial team I review</h2>
          <p class="text-sm text-[#60706D] leading-relaxed mb-5 max-w-3xl">Articles carry a named byline by coverage area. Bios state coverage and role only — no invented credentials — and the review step is the same for every piece.</p>
          <div class="lw-fluid-grid lw-fluid-grid--lg">
            ${AUTHORS.map(
              (a) => `
            <article class="bg-[#FFFFFF] border border-[#DCE3E0] p-6 hover:border-[#167D75] transition-colors">
              <div class="flex items-center gap-3 mb-3">
                ${authorAvatar(a, 'w-12 h-12')}
                <div>
                  <h3 class="text-lg font-bold text-[#102A2E] leading-tight"><a href="/authors/${a.id}" class="hover:text-[#167D75]">${escapeHtml(a.name)}</a></h3>
                  <p class="text-xs font-semibold text-[#167D75] uppercase tracking-wide mt-0.5">${escapeHtml(a.coverage)}</p>
                </div>
              </div>
              <p class="text-xs font-medium text-[#60706D]">${byAuthor.get(a.id)!.length} articles · <a href="/authors/${a.id}" class="text-[#167D75] font-semibold hover:underline">See all →</a></p>
            </article>`,
            ).join('')}
          </div>
        </section>

        <section class="bg-[#FFFFFF] border border-[#DCE3E0] p-6 sm:p-8">
          <h2 class="text-xl font-bold text-[#102A2E] mb-3">Contact &amp; follow LivWorthy</h2>
          <p class="text-sm text-[#60706D] leading-relaxed">Email: <a href="mailto:nick@livworthy.com" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">nick@livworthy.com</a> · <a href="/contact" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">All contact options</a> · <a href="/about" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">About LivWorthy</a></p>
          <div class="flex flex-wrap gap-2 mt-4 text-sm">
            ${socials
              .map(
                ([n, u]) =>
                  `<a href="${u}" target="_blank" rel="noopener noreferrer" aria-label="LivWorthy on ${n} (opens in a new tab)" title="${n}" class="inline-flex items-center justify-center w-10 h-10 hover:opacity-70 transition-opacity">${socialIconUse(n, 'w-6 h-6 shrink-0')}</a>`,
              )
              .join('')}
          </div>
        </section>
        <div class="mt-12">${newsletterBlock()}</div>
    `),
  };
}
