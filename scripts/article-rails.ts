import { NEWS_ITEMS } from '../src/data/news-items';
import { BLOG_POSTS } from '../src/data/blog-posts';

/**
 * Article side rails (Nick-approved mockup v2, 14 Dec 2026) — desktop only.
 *
 * Layout: LEFT rail (Contents with click-to-jump anchors + scrollspy,
 * related Calculators, related Guides) | CENTRE article (~720px measure) |
 * RIGHT rail (Related articles, Latest news). Below 1024px the rails are
 * hidden and the article comes first, full width.
 *
 * Used by blog posts (scripts/blog-pages.ts) and section guides
 * (scripts/section-pages.ts). News items have no standalone article pages
 * (homepage only), so Latest news links to each item's internal link.
 * Tool pages keep their own existing right rail; professions untouched.
 *
 * Styling is a self-contained <style> block (live palette only:
 * ink #102A2E, teal #167D75, hover #0D524D, mint #DDF2EC, bg #F7F8F5,
 * secondary #60706D, border #DCE3E0), straight-edged, no circle/pill
 * elements, and no subscribe form anywhere in the rails. Scrollspy is a
 * small inline IntersectionObserver script; without JS the anchor links
 * still jump, and smooth scrolling respects prefers-reduced-motion.
 */

export interface RailLink {
  label: string;
  href: string;
  /** Small line under the label (e.g. date / category). */
  meta?: string;
}

export interface ContentsEntry {
  id: string;
  label: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Stable heading id from heading text: lowercase, words joined by '-'. */
export function slugifyHeading(text: string): string {
  const slug = text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');
  return slug || 'section';
}

/** One unique id per heading, in order; repeats get -2, -3, … */
export function headingIds(headings: string[]): string[] {
  const seen = new Map<string, number>();
  return headings.map((h) => {
    const base = slugifyHeading(h);
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    return count === 1 ? base : `${base}-${count}`;
  });
}

/** Dedupe by href (first wins), drop excluded hrefs, cap the list. */
export function capLinks(links: RailLink[], cap: number, exclude: string[] = []): RailLink[] {
  const seen = new Set(exclude);
  const out: RailLink[] = [];
  for (const link of links) {
    if (seen.has(link.href)) continue;
    seen.add(link.href);
    out.push(link);
    if (out.length >= cap) break;
  }
  return out;
}

/** Fallback calculators when an article's own related data is thin. */
export const DEFAULT_CALCULATORS: RailLink[] = [
  { label: 'Salary After Tax Calculator', href: '/salary-after-tax' },
  { label: 'Salary Needed Calculator', href: '/salary-needed' },
  { label: 'Cost of Living Calculator', href: '/cost-of-living' },
  { label: 'All calculators', href: '/tools' },
];

/** Fallback guides when an article's own related data is thin. */
export const DEFAULT_GUIDES: RailLink[] = [
  { label: 'Guide: Living on $100K in New York City', href: '/guides/nyc-100k' },
  { label: 'Guide: Living on £75K in London', href: '/guides/london-75k' },
  { label: 'Guide: Living on AED 300K in Dubai', href: '/guides/dubai-300k' },
  { label: 'All city salary guides', href: '/guides' },
];

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

/** Latest news rail links from the existing homepage news data. */
export function latestNewsLinks(currentPath: string, cap = 5): RailLink[] {
  return [...NEWS_ITEMS]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((n) => n.internalLink.url !== currentPath)
    .slice(0, cap)
    .map((n) => ({
      label: n.headline,
      href: n.internalLink.url,
      meta: formatDate(n.date),
    }));
}

function railBox(heading: string, links: RailLink[], extraClass = ''): string {
  if (links.length === 0) return '';
  return `
        <section class="lw-rail-box ${extraClass}">
          <h2 class="lw-rail-heading">${escapeHtml(heading)}</h2>
          <ul class="lw-rail-list">
            ${links
              .map(
                (l) =>
                  `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a>${
                    l.meta ? `<span class="lw-rail-meta">${escapeHtml(l.meta)}</span>` : ''
                  }</li>`,
              )
              .join('\n            ')}
          </ul>
        </section>`;
}

export function renderLeftRail(opts: {
  contents: ContentsEntry[];
  calculators: RailLink[];
  guides: RailLink[];
}): string {
  const contents =
    opts.contents.length > 0
      ? `
        <nav class="lw-rail-box" aria-label="Table of contents">
          <h2 class="lw-rail-heading">Contents</h2>
          <ol class="lw-rail-list lw-contents-list">
            ${opts.contents
              .map(
                (c, i) =>
                  `<li><a href="#${c.id}" data-lw-contents-link="${c.id}"><span class="lw-contents-num">${i + 1}.</span> ${escapeHtml(c.label)}</a></li>`,
              )
              .join('\n            ')}
          </ol>
        </nav>`
      : '';
  return `
      <aside class="lw-rail lw-rail-left" aria-label="Article contents and related tools">
        ${contents}
        ${railBox('Calculators', opts.calculators)}
        ${railBox('Guides', opts.guides)}
      </aside>`;
}

export function renderRightRail(opts: {
  related: RailLink[];
  news: RailLink[];
}): string {
  return `
      <aside class="lw-rail lw-rail-right" aria-label="Related articles and latest news">
        ${railBox('Related articles', opts.related)}
        ${railBox('Latest news', opts.news)}
      </aside>`;
}

/** CSS + scrollspy script; include once per article page, after the layout. */
export function articleRailsAssets(): string {
  return `
    <style>
      html { scroll-behavior: smooth; }
      @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto; }
      }
      .lw-article-layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        max-width: 82rem;
        margin: 0 auto;
        padding: 0 1rem;
      }
      .lw-article-centre { min-width: 0; max-width: 46rem; width: 100%; margin: 0 auto; }
      .lw-article-centre h2[id] { scroll-margin-top: 13rem; }
      .lw-rail { display: none; }
      .lw-mobile-toc { display: block; }
      @media (min-width: 64rem) {
        .lw-article-layout {
          grid-template-columns: minmax(11rem, 13.5rem) minmax(0, 46rem) minmax(12.5rem, 15.5rem);
          gap: 1.5rem;
          justify-content: center;
          padding: 0 2rem;
        }
        .lw-article-centre { margin: 0; }
        .lw-mobile-toc { display: none; }
        .lw-rail {
          display: block;
          position: sticky;
          /* Below the sticky site header (logo row + nav row). */
          top: 12.25rem;
          align-self: start;
          max-height: calc(100vh - 13rem);
          overflow-y: auto;
          padding: 1.75rem 0 1rem;
          scrollbar-width: thin;
        }
      }
      @media (min-width: 80rem) {
        .lw-article-layout {
          grid-template-columns: minmax(12rem, 14.5rem) minmax(0, 46rem) minmax(13.5rem, 16.5rem);
          gap: 1.75rem;
        }
      }
      .lw-rail-box {
        background: #FFFFFF;
        border: 1px solid #DCE3E0;
        padding: 0.95rem 1rem;
        border-radius: 0.75rem;
        margin-bottom: 0.9rem;
      }
      .lw-rail-heading {
        font-size: 0.6875rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #102A2E;
        margin: 0 0 0.75rem;
      }
      .lw-rail-list { list-style: none; margin: 0; padding: 0; }
      .lw-rail-list li { margin: 0; }
      .lw-rail-list a {
        display: block;
        font-size: 0.875rem;
        line-height: 1.45;
        color: #334D4A;
        text-decoration: none;
        padding: 0.375rem 0.5rem;
        margin: 0 -0.5rem;
        border-left: 3px solid transparent;
      }
      .lw-rail-list a:hover { color: #0D524D; background: #F7F8F5; }
      .lw-rail-meta {
        display: block;
        font-size: 0.6875rem;
        color: #60706D;
        padding: 0 0.5rem 0.3125rem;
        margin: 0 -0.5rem;
      }
      .lw-contents-num { color: #60706D; }
      .lw-contents-list a.lw-active {
        background: #DDF2EC;
        color: #0D524D;
        font-weight: 600;
        border-left-color: #167D75;
      }
    </style>
    <script>
      (function () {
        var links = document.querySelectorAll('[data-lw-contents-link]');
        if (!links.length || !('IntersectionObserver' in window)) return;
        var byId = {};
        links.forEach(function (a) { byId[a.getAttribute('data-lw-contents-link')] = a; });
        var current = null;
        function setActive(id) {
          if (id === current || !byId[id]) return;
          if (current && byId[current]) {
            byId[current].classList.remove('lw-active');
            byId[current].removeAttribute('aria-current');
          }
          current = id;
          byId[id].classList.add('lw-active');
          byId[id].setAttribute('aria-current', 'true');
        }
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        }, { rootMargin: '-80px 0px -70% 0px', threshold: 0 });
        Object.keys(byId).forEach(function (id) {
          var el = document.getElementById(id);
          if (el) observer.observe(el);
        });
      })();
    </script>`;
}

/** Latest blog posts as right-rail related-article links. */
export function latestBlogLinks(cap = 5): RailLink[] {
  return [...BLOG_POSTS]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, cap)
    .map((p) => ({
      label: p.title,
      href: `/blog/${p.slug}`,
      meta: `${p.category} • ${formatDate(p.date)}`,
    }));
}

/**
 * Wrap centre-column HTML in the blog/article layout (left Contents +
 * Calculators + Guides rail, centre, right Related + Latest news rail)
 * so founder/authors/trust/info pages read as part of the same website
 * as blog articles (Nick, 15 Dec 2026). Contents entries are derived
 * from the centre column's <h2>s, which gain kebab-case ids in place;
 * newsletter/rail headings are excluded. Content itself is untouched.
 */
export function wrapInArticleLayout(path: string, centreHtml: string): string {
  const headings: { label: string; attrs: string; inner: string }[] = [];
  const withIds = centreHtml.replace(
    /<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g,
    (match, attrs: string | undefined, inner: string) => {
      const label = inner
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim();
      // Skip the newsletter band heading — not article contents.
      if (!label || /one email a week|get updated salary/i.test(label)) return match;
      headings.push({ label, attrs: attrs ?? '', inner });
      return match;
    },
  );
  const ids = headingIds(headings.map((h) => h.label));
  let i = 0;
  const centre = withIds.replace(
    /<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g,
    (match, attrs: string | undefined, inner: string) => {
      const label = inner
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim();
      if (!label || /one email a week|get updated salary/i.test(label)) return match;
      const id = ids[i++];
      if (attrs && /\sid=/.test(attrs)) return match;
      return `<h2${attrs ?? ''} id="${id}">${inner}</h2>`;
    },
  );
  const contents = headings.map((h, idx) => ({ id: ids[idx], label: h.label }));
  return `
    <div class="min-h-screen bg-[#F7F8F5]">
      <div class="lw-article-layout">
      ${renderLeftRail({
        contents,
        calculators: DEFAULT_CALCULATORS,
        guides: DEFAULT_GUIDES,
      })}
      <article class="lw-article-centre py-7 sm:py-8">
        ${centre}
      </article>
      ${renderRightRail({
        related: latestBlogLinks(),
        news: latestNewsLinks(path),
      })}
      </div>
      ${articleRailsAssets()}
    </div>`;
}

/**
 * Wrap an existing generator body (city/state/guide/profession pages
 * that shipped as a lone narrow <article>/<main> column) in the same
 * article layout as blog/guides: left Contents+Calculators+Guides,
 * centre, right Related+Latest news (Nick, 15 Dec 2026 consistency
 * audit). Outer wrapper tags are stripped; content is untouched.
 */
export function wrapArticleBody(path: string, body: string): string {
  const centre = body
    .replace(/^\s*<div class="min-h-screen[^"]*">\s*/, '')
    .replace(/^\s*<(?:article|main) class="[^"]*">\s*/, '')
    .replace(/\s*<\/(?:article|main)>\s*(?:<\/div>)?\s*$/, '');
  return wrapInArticleLayout(path, centre);
}
