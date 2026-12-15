import { getDictionary, SUPPORTED_LOCALES, TIER_1_LOCALES } from '../src/lib/i18n';
import type { SimpleIcon } from 'simple-icons';
import { siYoutube, siInstagram, siFacebook, siPinterest, siTiktok, siReddit, siQuora, siX } from 'simple-icons';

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
  ['/salary', 'Salary & Take-Home'],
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

const SOCIAL_LINKS: { name: string; url: string; icon: SimpleIcon; visibility: string }[] = [
  { name: 'YouTube', url: 'https://www.youtube.com/@livworthyglobal', icon: siYoutube, visibility: 'flex' },
  { name: 'Instagram', url: 'https://www.instagram.com/livworthyglobal', icon: siInstagram, visibility: 'flex' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61595236532430', icon: siFacebook, visibility: 'flex' },
  { name: 'Pinterest', url: 'https://www.pinterest.com/livworthyglobal/', icon: siPinterest, visibility: 'flex' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@livworthyglobal', icon: siTiktok, visibility: 'hidden min-[480px]:flex' },
  { name: 'Reddit', url: 'https://www.reddit.com/user/livworthyglobal/', icon: siReddit, visibility: 'hidden sm:flex' },
  { name: 'Quora', url: 'https://www.quora.com/profile/Livworthyglobal', icon: siQuora, visibility: 'hidden sm:flex' },
  { name: 'X', url: 'https://x.com/JamesRio7y', icon: siX, visibility: 'hidden sm:flex' },
];

/** Brand-icon sprite, emitted once in the header; the static footer
 *  references the same symbols with <use> so icons are never repeated. */
function socialSprite(): string {
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${SOCIAL_LINKS.map(
    (l) => `<symbol id="lw-i-${l.name.toLowerCase()}" viewBox="0 0 24 24"><path fill="#${l.icon.hex}" d="${l.icon.path}"/></symbol>`,
  ).join('')}</defs></svg>`;
}

export function socialIconUse(name: string, className = 'w-4 h-4 shrink-0'): string {
  return `<svg class="${className}" aria-hidden="true" focusable="false"><use href="#lw-i-${name.toLowerCase()}"></use></svg>`;
}

/**
 * Static header = homepage (React) header, same structure and classes
 * (Nick, 15 Dec 2026 layout-consistency audit: homepage header was
 * 183px with social/language/nav-chip rows, static pages 110px with a
 * different text nav — the site read as two websites). One header
 * language everywhere: brand row (big logo, Follow social chips,
 * language menu), boxed site-nav chips row, calculator tabs row.
 * Localised pages keep the same rows with dictionary labels only.
 */
export function renderStaticHeaderHtml(lang = 'en', currentPath = '/'): string {
  const dict = getDictionary(lang);
  const nav = dict.nav as unknown as Record<string, string>;
  const isEn = lang === 'en';
  const home = isEn ? '/' : `/${lang}`;
  const tabHref = (slug: string) => (isEn ? `/${slug}` : `/${lang}/${slug}`);

  const bandLink =
    'inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-2.5 py-1.5 text-[13px] font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDF2EC]';

  const sectionBand: [string, string][] = [
    ['/salary', 'Salary & Take-Home'],
    ['/salary-vs-city', 'Cost of Living'],
    ['/rent', 'Rent & Housing'],
    ['/jobs', 'Jobs & Career'],
    ['/business', 'Business'],
    ['/tax', 'Tax'],
    ['/budgeting', 'Everyday Money'],
    ['/saving', 'Saving'],
    ['/debt', 'Debt & Credit'],
    ['/investing', 'Investing'],
    ['/retirement', 'Retirement'],
    ['/family', 'Family Money'],
    ['/travel', 'Travel Money'],
    ['/health', 'Health & Insurance'],
    ['/education', 'Education'],
    ['/banking', 'Banking & Tools'],
    ['/money-tips', 'Money Tips & Hacks'],
    ['/earn-money-online', 'Earn Money Online'],
    ['/guides', 'City Guides'],
    ['/blog', 'Blog'],
  ];

  const siteLinks: [string, string][] = [
    ['/methodology', nav.howItWorks],
    ['/sources', nav.sources],
    ['/coverage', nav.coverage],
    ['/relocation', nav.relocation],
    ['/reports', nav.reports],
    ['/guides', nav.guides],
    ['/blog', nav.blog],
  ];

  const sectionsMenu = isEn
    ? `
              <details class="relative shrink-0">
                <summary class="${bandLink} list-none cursor-pointer [&::-webkit-details-marker]:hidden"><span>Guides by Topic</span><svg class="w-3.5 h-3.5 text-white/70 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
                <div class="absolute right-0 top-full z-50 mt-1.5 w-72 max-w-[calc(100vw-1rem)] max-h-[70vh] overflow-y-auto bg-[#FFFFFF] border border-[#DCE3E0] rounded-xl shadow-xl py-1">
                  ${siteLinks.slice(0, 5).map(([href, label]) => `<a href="${href}" class="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5] hover:text-[#102A2E] transition-colors">${escapeHtml(label ?? href)}</a>`).join('\n                  ')}
                  ${SECTION_LINKS.map(
                    ([href, label]) =>
                      `<a href="${href}" class="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5] hover:text-[#102A2E] transition-colors">${escapeHtml(label)}</a>`,
                  ).join('\n                  ')}
                </div>
              </details>`
    : '';

  const langMenu = `
            <details class="relative shrink-0">
              <summary class="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-semibold border border-white/25 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden" aria-label="Language">
                <svg class="w-4 h-4 text-[#DDF2EC] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
                <span class="uppercase">${escapeHtml(lang)}</span>
                <svg class="w-3.5 h-3.5 text-white/70 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </summary>
              <div class="absolute right-0 mt-1.5 w-44 max-h-72 overflow-y-auto bg-white border border-[#DCE3E0] rounded-xl shadow-xl py-1 z-50">
                ${TIER_1_LOCALES.map((loc) => {
                  const cfg = SUPPORTED_LOCALES[loc];
                  const href = loc === 'en' ? '/' : `/${loc}`;
                  const current = loc === lang;
                  return `<a href="${href}" class="flex items-center justify-between px-3 py-1.5 text-xs hover:bg-[#F7F8F5] transition-colors ${current ? 'bg-[#DDF2EC] text-[#102A2E] font-bold' : 'text-[#334D4A]'}"><span>${cfg.flag} ${escapeHtml(cfg.nativeName)}</span>${current ? '<span class="text-[#167D75] font-bold">\u2713</span>' : ''}</a>`;
                }).join('\n                ')}
              </div>
            </details>`;

  const searchForm = (id: string, cls: string) => `
              <form action="/search" method="get" role="search" class="${cls}" data-lw-search>
                <label for="${id}" class="sr-only">Search LivWorthy</label>
                <div class="relative flex-1 min-w-0">
                  <input id="${id}" name="q" type="search" placeholder="Search salary, city, tax, rent, jobs..." autocomplete="off" role="combobox" aria-expanded="false" aria-controls="${id}-suggest" aria-autocomplete="list" class="w-full min-w-0 bg-white/10 border border-white/25 text-white placeholder:text-white/60 text-sm px-3 py-2 focus:outline-none focus:border-[#DDF2EC]" />
                  <div id="${id}-suggest" role="listbox" aria-label="Search suggestions" class="lw-suggest-box" hidden></div>
                </div>
                <button type="submit" class="shrink-0 bg-[#167D75] hover:bg-[#0D524D] text-white text-sm font-semibold px-4 py-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDF2EC]">Search</button>
              </form>`;

  return `
    <header id="livworthy-header" class="sticky top-0 z-40 w-full overflow-x-clip shadow-sm">
      ${socialSprite()}
      <div class="bg-[#102A2E]">
        <div class="max-w-7xl mx-auto px-2 min-[400px]:px-3 sm:px-6 lg:px-8 w-full">
          <div class="flex items-center gap-2 sm:gap-4 py-2.5 sm:py-3">
            <a href="${home}" class="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDF2EC]" aria-label="LivWorthy \u2014 Home" title="LivWorthy - Home">
              <picture>
                <source type="image/webp" srcset="/logo-light-300.webp 1x, /logo-light-600.webp 2x" />
                <img src="/logo-light-300.png" srcset="/logo-light-300.png 1x, /logo-light-600.png 2x" alt="LivWorthy" width="168" height="56" class="h-8 min-[400px]:h-9 sm:h-11 w-auto object-contain" style="aspect-ratio: 3 / 1;" fetchpriority="high" decoding="async" />
              </picture>
            </a>
            ${isEn ? searchForm('header-search', 'hidden md:flex flex-1 max-w-xl ml-auto') : ''}
            <span class="hidden lg:inline-flex shrink-0 ml-auto md:ml-0 border border-[#DDF2EC]/60 text-[#DDF2EC] text-[11px] font-bold tracking-widest px-2.5 py-1.5">2027\u201328${isEn ? ' DATA' : ''}</span>
            <div class="shrink-0 ml-auto md:ml-0">${langMenu}</div>
          </div>
          ${isEn ? searchForm('header-search-mobile', 'flex md:hidden pb-2.5') : ''}
        </div>
      </div>
      <div class="bg-[#0D524D]">
        <div class="max-w-7xl mx-auto px-2 min-[400px]:px-3 sm:px-6 lg:px-8 w-full">
          <nav aria-label="Site" class="flex items-center gap-0.5 overflow-x-auto lg:flex-wrap lg:overflow-visible py-1 overscroll-x-contain touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            ${isEn
              ? sectionBand.map(([href, label]) => { const isActive = currentPath === href || currentPath.startsWith(`${href}/`); return `<a href="${href}"${isActive ? ' aria-current="page"' : ''} class="${bandLink}${isActive ? ' bg-[#167D75] text-white font-semibold' : ''}"><span>${escapeHtml(label)}</span></a>`; }).join('\n            ')
              : siteLinks.map(([href, label]) => `<a href="${href}" class="${bandLink}"><span>${escapeHtml(label ?? href)}</span></a>`).join('\n            ')}
            ${sectionsMenu}
          </nav>
        </div>
      </div>
      <div class="bg-white border-b border-[#DCE3E0]">
        <div class="max-w-7xl mx-auto px-2 min-[400px]:px-3 sm:px-6 lg:px-8 w-full">
          <div class="relative w-full overflow-hidden">
            <div class="pointer-events-none absolute right-0 top-0 bottom-0 w-8 lg:hidden bg-gradient-to-l from-white via-white/80 to-transparent z-10 flex items-center justify-end pr-1 text-[#60706D]" aria-hidden="true"><span class="text-[10px] bg-white/90 px-1 shadow-xs border border-[#DCE3E0] rounded-sm">\u203a</span></div>
            <nav aria-label="Calculators" class="flex gap-1 sm:gap-1.5 overflow-x-auto lg:flex-wrap lg:overflow-visible py-2 overscroll-x-contain touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              ${TAB_LINKS.map(
                ([key, slug]) =>
                  `<a href="${tabHref(slug)}" class="px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors flex items-center space-x-1.5 shrink-0 bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]"><span>${escapeHtml(nav[key] ?? slug)}</span></a>`,
              ).join('\n              ')}
              ${isEn ? `<a href="/guides/nyc-100k" class="px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors border border-dashed border-[#DCE3E0] bg-white text-[#167D75] hover:bg-[#F7F8F5] shrink-0"><span>${escapeHtml(nav.tabGuides ?? 'City Salary Intelligence Guides \u2192')}</span></a>` : ''}
            </nav>
          </div>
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
          transform: translateY(-3px);
          box-shadow: 0 10px 28px rgba(16,42,46,.08);
        }
      }
      .lw-reveal { opacity: 0; transform: translateY(34px); }
      .lw-hero-in { animation: lw-hero-in .8s cubic-bezier(.22,.8,.32,1) both; }
      @keyframes lw-hero-in { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
      #lw-result-bar { transition: transform .45s ease; }
      .lw-reveal.lw-in {
        opacity: 1; transform: none;
        transition: opacity .85s cubic-bezier(.22,.8,.32,1), transform .85s cubic-bezier(.22,.8,.32,1);
      }
      /* Budget split bar (city guides): segments grow left-to-right
         in sequence when scrolled into view. No-JS = fully drawn. */
      .lw-split-seg { transform-origin: left center; }
      .lw-split-bar.lw-in .lw-split-seg { animation: lw-bar-grow 1.1s cubic-bezier(.22,.8,.32,1) both; }
      #lw-tool-result { transition: opacity .25s ease, transform .25s ease; }
      .lw-num-in { animation: lw-num-in .6s ease both; }
      @keyframes lw-num-in { from { opacity: .35; transform: translateY(4px); } to { opacity: 1; transform: none; } }
      .lw-bar { transform-origin: left center; }
      .lw-bar.lw-in { animation: lw-bar-grow 1s cubic-bezier(.22,.8,.32,1) both; }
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
        var hero = document.querySelector('main h1, .lw-article-centre h1');
        if (hero) hero.classList.add('lw-hero-in');
        var result = document.getElementById('lw-tool-result');
        var resultBar = document.getElementById('lw-result-bar');
        if (result && 'MutationObserver' in window) {
          var timer = null;
          new MutationObserver(function () {
            result.classList.add('lw-result-pulse');
            if (resultBar) {
              resultBar.style.transition = 'none';
              resultBar.style.transform = 'scaleX(0.15)';
              requestAnimationFrame(function () {
                resultBar.style.transition = 'transform .45s ease';
                resultBar.style.transform = 'scaleX(1)';
              });
            }
            clearTimeout(timer);
            timer = setTimeout(function () { result.classList.remove('lw-result-pulse'); }, 220);
          }).observe(result, { childList: true, characterData: true, subtree: true });
        }
        // Key-number callouts: gentle fade/slide only. The final
        // figure is rendered in HTML and never changes during the
        // animation — no wrong number ever flashes (Nick, 15 Dec 2026).
        if (!('IntersectionObserver' in window)) return;
        var numIo = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('lw-num-in');
              numIo.unobserve(entry.target);
            }
          });
        }, { threshold: 0.4 });
        document.querySelectorAll('.lw-article-centre .text-xl.font-extrabold, .lw-article-centre .text-2xl.font-extrabold')
          .forEach(function (el) { if (/[0-9]/.test(el.textContent)) numIo.observe(el); });
        var barIo = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) { entry.target.classList.add('lw-in'); barIo.unobserve(entry.target); }
          });
        }, { threshold: 0.3 });
        document.querySelectorAll('[style*="width:"]').forEach(function (el) {
          if (/width:\s*[0-9.]+%/.test(el.getAttribute('style') || '')) {
            if (!el.classList.contains('lw-split-seg')) { el.classList.add('lw-bar'); barIo.observe(el); }
          }
        });
        document.querySelectorAll('.lw-split-bar').forEach(function (el) { barIo.observe(el); });
        var seen = new Set();
        var targets = [];
        document.querySelectorAll(
          '.lw-article-centre section, .lw-fluid-grid > article, .lw-fluid-grid > a, main section, .lw-rail-box'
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
        }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
        targets.forEach(function (el) {
          var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
          el.style.transitionDelay = (Math.max(0, sibs) % 6) * 110 + 'ms';
          el.classList.add('lw-reveal');
          io.observe(el);
        });
      })();
    </script>`;
}

/**
 * Header search autocomplete (Nick, 15 Dec 2026: typing in the
 * header search showed no suggestions). One small inline script;
 * the index (/search-suggest.json, built from scripts/search-index.ts)
 * is fetched lazily on first focus so static pages stay light.
 * Keyboard: up/down cycle, Enter opens the highlighted suggestion
 * (or submits the form), Esc closes. React pages mirror this in
 * Header.tsx against the same JSON.
 */
export function renderSearchSuggestAssets(): string {
  return `
    <style id="lw-suggest">
      .lw-suggest-box { position:absolute; left:0; right:0; top:calc(100% + 4px); z-index:60;
        background:#FFFFFF; border:1px solid #DCE3E0; box-shadow:0 14px 34px rgba(16,42,46,.18);
        max-height:min(70vh, 420px); overflow-y:auto; text-align:left; min-width:min(92vw, 420px); }
      .lw-suggest-item { display:flex; align-items:baseline; gap:8px; padding:9px 12px;
        color:#102A2E; font-size:14px; line-height:1.35; text-decoration:none; cursor:pointer; }
      .lw-suggest-item .lw-suggest-kind { margin-left:auto; flex-shrink:0; font-size:10px;
        font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:#167D75; }
      .lw-suggest-item.lw-active, .lw-suggest-item:hover { background:#DDF2EC; }
      .lw-suggest-all { display:block; padding:9px 12px; font-size:13px; font-weight:600;
        color:#0D524D; background:#F7F8F5; border-top:1px solid #DCE3E0; text-decoration:none; }
      .lw-suggest-all:hover, .lw-suggest-all.lw-active { background:#DDF2EC; }
    </style>
    <script>
      (function () {
        var forms = document.querySelectorAll('form[data-lw-search]');
        if (!forms.length) return;
        var index = null, loading = false, waiters = [];
        function load(cb) {
          if (index) return cb();
          waiters.push(cb);
          if (loading) return;
          loading = true;
          fetch('/search-suggest.json').then(function (r) { return r.json(); })
            .then(function (data) { index = data; })
            .catch(function () { index = []; })
            .then(function () { waiters.splice(0).forEach(function (f) { f(); }); });
        }
        function score(entry, q, tokens) {
          var title = entry[0].toLowerCase();
          var hay = title + ' ' + entry[2].toLowerCase() + ' ' + entry[3].toLowerCase();
          for (var i = 0; i < tokens.length; i++) if (hay.indexOf(tokens[i]) < 0) return -1;
          var s = 10 + (entry[2] === 'City Guide' ? 15 : entry[2] === 'Calculator' ? 10 : entry[2] === 'Section' ? 5 : 0);
          if (title.indexOf(q) === 0) s += 100;
          else if (title.indexOf(q) > -1) s += 60;
          tokens.forEach(function (t) {
            if (title.split(/[^a-z0-9]+/).some(function (w) { return w.indexOf(t) === 0; })) s += 25;
          });
          return s;
        }
        forms.forEach(function (form) {
          var input = form.querySelector('input[type="search"]');
          var box = form.querySelector('.lw-suggest-box');
          if (!input || !box) return;
          var items = [], active = -1;
          function close() {
            box.hidden = true; box.innerHTML = ''; items = []; active = -1;
            input.setAttribute('aria-expanded', 'false');
            input.removeAttribute('aria-activedescendant');
          }
          function paint() {
            Array.prototype.forEach.call(box.children, function (el, i) {
              el.classList.toggle('lw-active', i === active);
              if (i === active) input.setAttribute('aria-activedescendant', el.id);
            });
          }
          function render() {
            var q = input.value.toLowerCase().trim();
            if (!index || q.length < 2) return close();
            var tokens = q.split(/\\s+/);
            items = index.map(function (e) { return [score(e, q, tokens), e]; })
              .filter(function (p) { return p[0] > 0; })
              .sort(function (a, b) { return b[0] - a[0]; })
              .slice(0, 8).map(function (p) { return p[1]; });
            if (!items.length) return close();
            box.innerHTML = '';
            items.forEach(function (e, i) {
              var a = document.createElement('a');
              a.href = e[1]; a.className = 'lw-suggest-item'; a.id = box.id + '-' + i;
              a.setAttribute('role', 'option');
              var t = document.createElement('span'); t.textContent = e[0];
              var k = document.createElement('span'); k.className = 'lw-suggest-kind'; k.textContent = e[2];
              a.appendChild(t); a.appendChild(k);
              a.addEventListener('mousedown', function (ev) { ev.preventDefault(); window.location.href = e[1]; });
              box.appendChild(a);
            });
            var all = document.createElement('a');
            all.className = 'lw-suggest-all'; all.id = box.id + '-all';
            all.href = '/search?q=' + encodeURIComponent(input.value.trim());
            all.textContent = 'See all results for \\u201c' + input.value.trim() + '\\u201d \\u2192';
            box.appendChild(all);
            active = -1;
            box.hidden = false;
            input.setAttribute('aria-expanded', 'true');
          }
          input.addEventListener('focus', function () { load(render); });
          input.addEventListener('input', function () { load(render); });
          input.addEventListener('keydown', function (ev) {
            if (box.hidden) return;
            var count = box.children.length;
            if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
              ev.preventDefault();
              active = ev.key === 'ArrowDown'
                ? (active + 1) % count
                : (active - 1 + count) % count;
              paint();
            } else if (ev.key === 'Enter' && active >= 0) {
              ev.preventDefault();
              window.location.href = box.children[active].getAttribute('href');
            } else if (ev.key === 'Escape') {
              close();
            }
          });
          document.addEventListener('mousedown', function (ev) {
            if (!form.contains(ev.target)) close();
          });
        });
      })();
    </script>`;
}
