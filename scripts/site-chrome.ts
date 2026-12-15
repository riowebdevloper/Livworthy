import { getDictionary } from '../src/lib/i18n';

/**
 * Shared static site chrome (Nick, 15 Dec 2026): every statically
 * generated page carries the same top header/nav/sections and footer
 * as the homepage. Root cause of the "separate document" pages: the
 * React shell renders Header/Footer only on interactive routes
 * (homepage, core calculators); static pages were generated from
 * bodyContent alone, so no header was ever emitted and localised
 * pages also skipped the footer. renderPageHtml in generate-seo.ts
 * injects this chrome into every static page that lacks it.
 *
 * No JS: the "Guides by Topic" menu is a native <details> dropdown.
 * Localised pages get dictionary labels throughout (complete-local-
 * language rule); hrefs follow the localised homepage precedent
 * (core calculators under /<lang>/, trust pages at root).
 */

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** English section links — mirrors SECTION_NAV in src/components/layout/Header.tsx. */
const SECTION_LINKS: [string, string][] = [
  ['/life-stages', 'Life Stages: Student to Retiree'],
  ['/tools', 'Calculators & Tools'],
  ['/glossary', 'Finance Glossary'],
  ['/search', 'Search LivWorthy'],
  ['/business', 'Business Guides'],
  ['/business-ideas', 'Business Ideas'],
  ['/jobs', 'Jobs & Career'],
  ['/professions', 'Profession Salaries'],
  ['/rent', 'Rent & Housing'],
  ['/tax', 'Tax Comparisons'],
  ['/salary-vs-city', 'Salary vs City'],
  ['/budgeting', 'Everyday Money & Budgeting'],
  ['/saving', 'Saving & Emergency Fund'],
  ['/debt', 'Debt, Loans & Credit'],
  ['/investing', 'Investing Basics'],
  ['/retirement', 'Retirement & Pension'],
  ['/family', 'Family & Household Money'],
  ['/travel', 'Travel & Relocation Money'],
  ['/health', 'Health & Insurance Money'],
  ['/education', 'Education Money'],
  ['/banking', 'Banking & Money Tools'],
  ['/money-tips', 'Money Tips & Hacks'],
  ['/earn-money-online', 'Earn Money Online'],
  ['/blog', 'Blog'],
  ['/authors', 'Editorial Team'],
  ['/founder', 'Founder — Nick Rio'],
];

const TAB_LINKS: [string, string][] = [
  // [dict nav key, path]
  ['tabSalaryWorth', 'salary-worth'],
  ['tabSalaryNeeded', 'salary-needed'],
  ['tabSalaryAfterTax', 'salary-after-tax'],
  ['tabCostOfLiving', 'cost-of-living'],
  ['tabCompare', 'compare'],
  ['tabJobOffers', 'job-offers'],
  ['tabBudgetTracker', 'budget-tracker'],
  ['tabRetirementTracker', 'retirement-tracker'],
  ['tabRetireAbroad', 'retire-abroad'],
];

export function renderStaticHeaderHtml(lang = 'en'): string {
  const dict = getDictionary(lang);
  const nav = dict.nav as unknown as Record<string, string>;
  const isEn = lang === 'en';
  const home = isEn ? '/' : `/${lang}`;
  const tabHref = (slug: string) =>
    slug === 'salary-worth' ? home : isEn ? `/${slug}` : `/${lang}/${slug}`;

  const topLinks: [string, string][] = isEn
    ? [
        ['/methodology', nav.howItWorks],
        ['/sources', nav.sources],
        ['/reports', nav.reports],
        ['/guides', 'Salary Guides'],
      ]
    : [
        ['/methodology', nav.howItWorks],
        ['/sources', nav.sources],
        ['/coverage', nav.coverage],
        ['/relocation', nav.relocation],
      ];

  const sectionsMenu = isEn
    ? `
          <details class="relative shrink-0">
            <summary class="list-none cursor-pointer whitespace-nowrap px-3 py-2 text-sm font-semibold text-[#102A2E] hover:text-[#167D75] [&::-webkit-details-marker]:hidden">Guides by Topic ▾</summary>
            <div class="absolute left-0 top-full z-50 mt-1 w-72 max-h-[70vh] overflow-y-auto bg-[#FFFFFF] border border-[#DCE3E0] shadow-lg py-2">
              ${SECTION_LINKS.map(
                ([href, label]) =>
                  `<a href="${href}" class="block px-4 py-2 text-sm text-[#334D4A] hover:bg-[#F7F8F5] hover:text-[#0D524D]">${escapeHtml(label)}</a>`,
              ).join('\n              ')}
            </div>
          </details>`
    : `
          <a href="/guides" class="shrink-0 whitespace-nowrap px-3 py-2 text-sm font-semibold text-[#102A2E] hover:text-[#167D75]">${escapeHtml(nav.guides)}</a>
          <a href="/blog" class="shrink-0 whitespace-nowrap px-3 py-2 text-sm font-semibold text-[#102A2E] hover:text-[#167D75]">${escapeHtml(nav.blog)}</a>`;

  return `
    <header id="livworthy-header" class="bg-[#FFFFFF] border-b border-[#DCE3E0] sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 gap-4">
          <a href="${home}" class="flex items-center space-x-3 shrink-0 py-1" aria-label="LivWorthy — Home" title="LivWorthy - Home">
            <picture>
              <source type="image/webp" srcset="/logo-300.webp 1x, /logo-600.webp 2x" />
              <img src="/logo-300.png" srcset="/logo-300.png 1x, /logo-600.png 2x" alt="LivWorthy" width="108" height="36" class="h-9 w-auto object-contain" style="aspect-ratio: 3 / 1;" fetchpriority="high" decoding="async" />
            </picture>
          </a>
          <nav aria-label="Site" class="hidden md:flex items-center gap-1 text-sm font-medium text-[#334D4A]">
            ${topLinks
              .map(
                ([href, label]) =>
                  `<a href="${href}" class="px-3 py-2 hover:text-[#167D75]">${escapeHtml(label)}</a>`,
              )
              .join('\n            ')}
          </nav>
        </div>
      </div>
      <div class="border-t border-[#DCE3E0]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Calculators and sections" class="flex items-center gap-1 overflow-x-auto py-1">
            ${sectionsMenu}
            ${TAB_LINKS.map(
              ([key, slug]) =>
                `<a href="${tabHref(slug)}" class="shrink-0 whitespace-nowrap px-3 py-2 text-sm font-medium text-[#334D4A] hover:text-[#167D75]">${escapeHtml(nav[key] ?? slug)}</a>`,
            ).join('\n            ')}
          </nav>
        </div>
      </div>
    </header>`;
}

/**
 * Localised static footer — same structure as the English footer,
 * dictionary labels only, no Blog block (complete-local-language rule).
 */
export function renderLocalizedFooterHtml(lang: string): string {
  const dict = getDictionary(lang);
  const nav = dict.nav as unknown as Record<string, string>;
  const footer = dict.footer as unknown as Record<string, string>;
  const col = 'font-bold text-xs uppercase tracking-[0.18em] text-[#102A2E] mb-4';
  const li = (href: string, label: string) =>
    `<li><a href="${href}" class="block min-h-[24px] py-1 text-sm text-[#60706D] hover:text-[#167D75] transition-colors">${escapeHtml(label)}</a></li>`;
  return `
    <footer id="lw-static-footer" class="bg-[#FFFFFF] border-t border-[#DCE3E0] mt-16 pt-12 pb-8 text-sm text-[#60706D]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 lg:gap-12">
          <div class="space-y-4">
            <a href="/${lang}" class="inline-block" title="LivWorthy" aria-label="LivWorthy">
              <picture>
                <source type="image/webp" srcset="/logo-300.webp 1x, /logo-600.webp 2x" />
                <img src="/logo-300.png" srcset="/logo-300.png 1x, /logo-600.png 2x" alt="LivWorthy" width="108" height="36" class="h-9 w-auto object-contain" style="aspect-ratio: 3 / 1;" loading="lazy" decoding="async" />
              </picture>
            </a>
            <p class="text-sm leading-relaxed text-[#60706D] max-w-sm">${escapeHtml(footer.aboutDesc)}</p>
          </div>
          <nav aria-label="${escapeHtml(footer.calculatorsTitle)}">
            <h3 class="${col}">${escapeHtml(footer.calculatorsTitle)}</h3>
            <ul>
              ${li(`/${lang}/salary-after-tax`, nav.tabSalaryAfterTax)}
              ${li(`/${lang}/cost-of-living`, nav.tabCostOfLiving)}
              ${li(`/${lang}/compare`, nav.tabCompare)}
              ${li(`/${lang}/salary-needed`, nav.tabSalaryNeeded)}
              ${li(`/${lang}/budget-tracker`, nav.tabBudgetTracker)}
              ${li(`/${lang}/retirement-tracker`, nav.tabRetirementTracker)}
            </ul>
          </nav>
          <nav aria-label="${escapeHtml(footer.intelligenceTitle)}">
            <h3 class="${col}">${escapeHtml(footer.intelligenceTitle)}</h3>
            <ul>
              ${li('/guides', nav.guides)}
              ${li('/countries', footer.countriesDirectory)}
              ${li('/cities', footer.citiesDirectory)}
              ${li('/blog', nav.blog)}
              ${li('/reports', nav.reports)}
            </ul>
          </nav>
          <nav aria-label="${escapeHtml(footer.institutionalTitle)}">
            <h3 class="${col}">${escapeHtml(footer.institutionalTitle)}</h3>
            <ul>
              ${li('/about', footer.aboutLivworthy)}
              ${li('/methodology', nav.howItWorks)}
              ${li('/sources', nav.sources)}
              ${li('/editorial-policy', footer.editorialPolicy)}
              ${li('/corrections', footer.corrections)}
              ${li('/privacy', footer.privacy)}
              ${li('/terms', footer.terms)}
            </ul>
          </nav>
        </div>
        <div class="border-t border-[#DCE3E0] mt-8 pt-6 text-xs text-[#60706D]">
          <p>© ${new Date().getFullYear()} ${escapeHtml(footer.copyright)}</p>
        </div>
      </div>
    </footer>`;
}

/**
 * One light animation language across every page type (Nick, 15 Dec
 * 2026): soft fade-up on scroll, gentle card hover lift, link/button
 * micro-transitions, sticky-header shadow, calculator-result pulse.
 * CSS + IntersectionObserver only, ~3KB. Content is visible
 * immediately: reveal classes are added by JS only to elements below
 * the fold, so no-JS and first paint are fully visible — animation
 * never creates a blank/loading feel. prefers-reduced-motion off.
 */
export function renderAnimationAssets(): string {
  return `
    <style id="lw-motion">
      html { scroll-behavior: smooth; }
      a, button, summary { transition: color .18s ease, background-color .18s ease, border-color .18s ease; }
      #livworthy-header { transition: box-shadow .25s ease; }
      #livworthy-header.lw-scrolled { box-shadow: 0 6px 24px rgba(16,42,46,.10); }
      article[class~="bg-[#FFFFFF]"], .lw-rail-box {
        transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
      }
      @media (hover: hover) {
        article[class~="bg-[#FFFFFF]"]:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(16,42,46,.08);
        }
      }
      .lw-reveal { opacity: 0; transform: translateY(14px); }
      .lw-reveal.lw-in {
        opacity: 1; transform: none;
        transition: opacity .55s ease, transform .55s ease;
      }
      #lw-tool-result { transition: opacity .25s ease, transform .25s ease; }
      .lw-bar { transform-origin: left center; }
      .lw-bar.lw-in { animation: lw-bar-grow .8s ease both; }
      @keyframes lw-bar-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
      tbody tr { animation: lw-row-in linear both; animation-timeline: view(); animation-range: entry 0% entry 30%; }
      @keyframes lw-row-in { from { opacity: .25; } to { opacity: 1; } }
      #lw-tool-result.lw-result-pulse { opacity: .35; transform: translateY(3px); }
      @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto; }
        *, *::before, *::after {
          transition-duration: .01ms !important;
          animation-duration: .01ms !important;
        }
        .lw-reveal { opacity: 1; transform: none; }
      }
    </style>
    <script>
      (function () {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        var header = document.getElementById('livworthy-header');
        if (header) {
          var onScroll = function () {
            header.classList.toggle('lw-scrolled', window.scrollY > 8);
          };
          window.addEventListener('scroll', onScroll, { passive: true });
          onScroll();
        }
        var result = document.getElementById('lw-tool-result');
        if (result && 'MutationObserver' in window) {
          var timer = null;
          new MutationObserver(function () {
            result.classList.add('lw-result-pulse');
            clearTimeout(timer);
            timer = setTimeout(function () { result.classList.remove('lw-result-pulse'); }, 180);
          }).observe(result, { childList: true, characterData: true, subtree: true });
        }
        // Key-number callout count-up: animate the numeric part only,
        // preserving currency prefix, commas, decimals and suffix.
        function countUp(el) {
          var text = el.textContent.trim();
          var m = text.match(/^([^0-9-]*)(-?[0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
          if (!m) return;
          var target = parseFloat(m[2].replace(/,/g, ''));
          if (!isFinite(target) || target === 0) return;
          var decimals = (m[2].split('.')[1] || '').length;
          var start = null;
          function frame(ts) {
            if (!start) start = ts;
            var p = Math.min(1, (ts - start) / 900);
            var eased = 1 - Math.pow(1 - p, 3);
            var val = target * eased;
            el.textContent = m[1] + val.toLocaleString('en-US', {
              minimumFractionDigits: decimals, maximumFractionDigits: decimals
            }) + m[3];
            if (p < 1) requestAnimationFrame(frame);
            else el.textContent = text;
          }
          requestAnimationFrame(frame);
        }
        if (!('IntersectionObserver' in window)) return;
        var countIo = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) { countUp(entry.target); countIo.unobserve(entry.target); }
          });
        }, { threshold: 0.4 });
        document.querySelectorAll('.lw-article-centre .text-xl.font-extrabold, .lw-article-centre .text-2xl.font-extrabold')
          .forEach(function (el) { if (/[0-9]/.test(el.textContent)) countIo.observe(el); });
        var barIo = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) { entry.target.classList.add('lw-in'); barIo.unobserve(entry.target); }
          });
        }, { threshold: 0.3 });
        document.querySelectorAll('[style*="width:"]').forEach(function (el) {
          if (/width:\s*[0-9.]+%/.test(el.getAttribute('style') || '')) {
            el.classList.add('lw-bar'); barIo.observe(el);
          }
        });
        var seen = new Set();
        var targets = [];
        document.querySelectorAll(
          '.lw-article-centre > section, .lw-article-centre > header, main section, .lw-rail-box'
        ).forEach(function (el) {
          if (seen.has(el)) return;
          seen.add(el);
          // Only below-fold elements animate in; anything already on
          // screen stays exactly as painted.
          if (el.getBoundingClientRect().top > window.innerHeight * 0.92) targets.push(el);
        });
        if (!targets.length) return;
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('lw-in');
              io.unobserve(entry.target);
            }
          });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
        targets.forEach(function (el, i) {
          el.style.transitionDelay = (i % 3) * 60 + 'ms';
          el.classList.add('lw-reveal');
          io.observe(el);
        });
      })();
    </script>`;
}
