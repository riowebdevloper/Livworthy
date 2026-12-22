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

/** English hamburger-menu links — mirrors MENU_GROUPS in
 * src/components/layout/Header.tsx; keep the two in step.
 * (Nick, 21 Dec 2026: "All sections" text button became a hamburger
 * icon; every old link kept, guides/cities/states, printables and
 * trust pages added, grouped with big readable text.) */
const MENU_GROUPS: { heading: string; items: [string, string][] }[] = [
  {
    heading: 'Salary & Cost of Living',
    items: [
      ['/salary', 'Salary & Take-Home'],
      ['/salary-vs-city', 'Salary vs City'],
      ['/rent', 'Rent & Housing'],
      ['/tax', 'Tax Comparisons'],
      ['/guides', 'City Guides'],
      ['/cities', 'Cities'],
      ['/states', 'US States'],
      ['/relocation', 'Relocation'],
      ['/travel', 'Travel & Relocation Money'],
    ],
  },
  {
    heading: 'Jobs, Business & Earn',
    items: [
      ['/jobs', 'Jobs & Career'],
      ['/professions', 'Profession Salaries'],
      ['/business', 'Business Guides'],
      ['/business-ideas', 'Business Ideas'],
      ['/earn-money-online', 'Earn Money Online'],
    ],
  },
  {
    heading: 'Money Basics',
    items: [
      ['/life-stages', 'Life Stages: Student to Retiree'],
      ['/budgeting', 'Everyday Money & Budgeting'],
      ['/saving', 'Saving & Emergency Fund'],
      ['/debt', 'Debt, Loans & Credit'],
      ['/investing', 'Investing Basics'],
      ['/retirement', 'Retirement & Pension'],
      ['/family', 'Family & Household Money'],
      ['/health', 'Health & Insurance Money'],
      ['/education', 'Education Money'],
      ['/banking', 'Banking & Money Tools'],
      ['/money-tips', 'Money Tips & Hacks'],
    ],
  },
  {
    heading: 'Tools & Calculators',
    items: [
      ['/tools', 'Calculators & Tools'],
      ['/printables', 'Free Printables'],
      ['/glossary', 'Finance Glossary'],
      ['/search', 'Search LivWorthy'],
    ],
  },
  {
    heading: 'Blog, About & Trust',
    items: [
      ['/blog', 'Blog'],
      ['/methodology', 'How It Works'],
      ['/sources', 'Sources'],
      ['/coverage', 'Coverage'],
      ['/reports', 'Empirical Reports'],
      ['/authors', 'Editorial Team'],
      ['/founder', 'Founder \u2014 Nick Rio'],
      ['/about', 'About LivWorthy'],
      ['/editorial-policy', 'Editorial Policy'],
      ['/how-we-make-money', 'How We Make Money'],
      ['/contact', 'Contact'],
      ['/privacy', 'Privacy Policy'],
      ['/terms', 'Terms'],
    ],
  },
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
/**
 * Language menu (Nick, 21 Dec 2026): switching language keeps the
 * visitor on the same page in the new language where that page
 * exists; where it does not, the link falls back to that language's
 * homepage instead of a 404. `existingPaths` is the set of generated
 * page paths (from canonical URLs); without it the same-page path is
 * used as-is (homepage prerender, where every locale homepage
 * exists). Picking a language also sets the lw-locale cookie so the
 * geo-language middleware respects the manual choice afterwards.
 */
export function languageHref(
  loc: string,
  currentPath = '/',
  existingPaths?: Set<string>,
): string {
  const segments = currentPath.split('/').filter(Boolean);
  const rest =
    segments.length > 0 && segments[0] in SUPPORTED_LOCALES
      ? '/' + segments.slice(1).join('/')
      : currentPath;
  const clean = rest === '' ? '/' : rest;
  const candidate =
    loc === 'en' ? clean : clean === '/' ? `/${loc}` : `/${loc}${clean}`;
  if (!existingPaths || existingPaths.has(candidate)) return candidate;
  return loc === 'en' ? '/' : `/${loc}`;
}

export function renderLanguageMenuHtml(
  lang = 'en',
  currentPath = '/',
  existingPaths?: Set<string>,
): string {
  return `
            <details class="relative shrink-0" data-lw-lang-menu>
              <summary class="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-semibold text-[#102A2E] hover:text-[#167D75] transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden" aria-label="Language">
                <svg class="w-4 h-4 text-[#102A2E] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
                <span class="uppercase">${escapeHtml(lang)}</span>
                <svg class="w-3.5 h-3.5 text-[#60706D] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </summary>
              <div class="absolute right-0 mt-1.5 w-44 max-h-72 overflow-y-auto bg-white border border-[#DCE3E0] rounded-xl shadow-xl py-1 z-50">
                ${TIER_1_LOCALES.map((loc) => {
                  const cfg = SUPPORTED_LOCALES[loc];
                  const href = languageHref(loc, currentPath, existingPaths);
                  const current = loc === lang;
                  return `<a href="${href}" hreflang="${loc}" onclick="document.cookie='lw-locale=${loc}; Path=/; Max-Age=31536000; SameSite=Lax; Secure'" class="flex items-center justify-between px-3 py-1.5 text-xs hover:bg-[#F7F8F5] transition-colors ${current ? 'bg-[#DDF2EC] text-[#102A2E] font-bold' : 'text-[#334D4A]'}"><span>${cfg.flag} ${escapeHtml(cfg.nativeName)}</span>${current ? '<span class="text-[#167D75] font-bold">\u2713</span>' : ''}</a>`;
                }).join('\n                ')}
              </div>
            </details>`;
}

export function renderStaticHeaderHtml(
  lang = 'en',
  currentPath = '/',
  existingPaths?: Set<string>,
): string {
  const dict = getDictionary(lang);
  const nav = dict.nav as unknown as Record<string, string>;
  const isEn = lang === 'en';
  const home = isEn ? '/' : `/${lang}`;

  const bandLink =
    'inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-[15px] font-semibold text-[#102A2E] hover:text-[#167D75] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]';

  // v3 simple layout (Nick approved 21 Dec 2026): one quiet white
  // header row — logo, four main sections on desktop, Search,
  // language selector, hamburger menu. Everything else lives in
  // the hamburger menu and the footer; nothing is deleted.
  const mainNav: [string, string][] = isEn
    ? [
        ['/salary', 'Salary'],
        ['/salary-vs-city', 'Cost of Living'],
        ['/money-tips', 'Money Tips'],
        ['/blog', 'Blog'],
      ]
    : [
        ['/methodology', nav.howItWorks],
        ['/sources', nav.sources],
        ['/guides', nav.guides],
        ['/blog', nav.blog],
      ];

  const sectionsMenu = isEn
    ? `
              <details class="relative shrink-0" data-lw-menu>
                <summary class="inline-flex items-center justify-center h-10 w-10 -my-2 rounded-lg text-[#102A2E] hover:text-[#167D75] hover:bg-[#EFF7F3] transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]" aria-label="Open menu \u2014 all sections, tools and guides" title="All sections"><svg class="h-[22px] w-[22px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg><span class="sr-only">All sections</span></summary>
                <nav aria-label="All sections, tools and guides" class="absolute right-0 top-full z-50 mt-3 w-80 max-w-[calc(100vw-1rem)] max-h-[75vh] overflow-y-auto bg-white border border-[#E7ECEA] rounded-xl shadow-xl py-1">
                  ${MENU_GROUPS.map(
                    (group) => `<details class="border-b border-[#EFF3F1] last:border-b-0"><summary class="flex items-center justify-between gap-3 px-4 py-3.5 text-base font-bold text-[#102A2E] hover:text-[#167D75] cursor-pointer list-none [&::-webkit-details-marker]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#167D75]"><span>${escapeHtml(group.heading)}</span><span class="flex items-center gap-2 shrink-0"><span class="text-[13px] font-semibold text-[#60706D]">${group.items.length}</span><svg class="h-4 w-4 text-[#60706D] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span></summary><div class="bg-[#F7F8F5] py-1">${group.items
                      .map(
                        ([href, label]) =>
                          `<a href="${href}" class="block px-5 py-2.5 text-[15px] leading-snug font-medium text-[#102A2E] hover:text-[#167D75] transition-colors">${escapeHtml(label)}</a>`,
                      )
                      .join('')}</div></details>`,
                  ).join('\n                  ')}
                </nav>
              </details>
              <script>(function(){var d=document.querySelector('[data-lw-menu]');if(!d)return;var s=d.querySelector('summary');function sync(){s.setAttribute('aria-expanded',d.open?'true':'false');s.setAttribute('aria-label',(d.open?'Close':'Open')+' menu \u2014 all sections, tools and guides');}sync();d.addEventListener('toggle',sync);document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.open){d.open=false;s.focus();}});document.addEventListener('mousedown',function(e){if(d.open&&!d.contains(e.target))d.open=false;});})();</script>`
    : '';

  const langMenu = renderLanguageMenuHtml(lang, currentPath, existingPaths);

  const searchLink = isEn
    ? `<a href="/search" aria-label="Search LivWorthy" title="Search LivWorthy" class="${bandLink}"><span class="hidden min-[400px]:inline">Search</span><svg class="h-[18px] w-[18px] min-[400px]:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></a>`
    : '';

  return `
    <header id="livworthy-header" class="sticky top-0 z-40 w-full overflow-x-clip bg-white border-b border-[#E7ECEA]">
      ${socialSprite()}
      <div class="max-w-[920px] mx-auto px-4 sm:px-7 w-full">
        <div class="flex items-center gap-2 sm:gap-6 py-2.5 sm:py-3">
          <a href="${home}" class="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]" aria-label="LivWorthy \u2014 Home" title="LivWorthy - Home">
            <span class="inline-flex flex-col items-start select-none">
              <picture>
                <source type="image/webp" srcset="/logo-300.webp 1x, /logo-600.webp 2x" />
                <img src="/logo-300.png" srcset="/logo-300.png 1x, /logo-600.png 2x" alt="LivWorthy" width="168" height="56" class="h-11 sm:h-14 w-auto object-contain" style="aspect-ratio: 3 / 1;" fetchpriority="high" decoding="async" />
              </picture>
              <span class="${isEn ? 'mt-0.5 max-w-[132px] sm:max-w-[168px] text-[10px] sm:text-[11.5px] font-semibold leading-[1.25] text-[#167D75]' : 'mt-0.5 max-w-[180px] sm:max-w-[230px] text-[10px] sm:text-[11px] font-bold leading-tight text-[#167D75]'}">${escapeHtml(isEn ? 'Know what your income is really worth.' : dict.common.tagline)}</span>
            </span>
          </a>
          <nav aria-label="Site" class="hidden lg:flex items-center gap-5">
            ${mainNav.map(([href, label]) => { const isActive = currentPath === href || currentPath.startsWith(`${href}/`); return `<a href="${href}"${isActive ? ' aria-current="page"' : ''} class="${bandLink}${isActive ? ' text-[#167D75]' : ''}"><span>${escapeHtml(label ?? href)}</span></a>`; }).join('\n            ')}
          </nav>
          <div class="ml-auto flex items-center gap-3 sm:gap-6">
            ${searchLink}
            <div class="shrink-0">${langMenu}</div>
            ${sectionsMenu}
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
  const col = 'font-extrabold text-[13px] uppercase tracking-[0.18em] text-[#102A2E] mb-3 lg:mb-5';
  const li = (href: string, label: string) =>
    `<li><a href="${href}" class="block py-[3px] lg:py-[5px] text-[13px] lg:text-sm leading-snug text-[#60706D] hover:text-[#167D75] transition-colors">${escapeHtml(label)}</a></li>`;
  return `
    <footer id="lw-static-footer" class="bg-white border-t border-[#E7ECEA] mt-16 lg:mt-24 pt-10 lg:pt-14 pb-8 lg:pb-10 text-sm text-[#60706D]">
      <div class="max-w-[920px] mx-auto px-4 sm:px-7">
        <div class="grid grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 lg:gap-y-12 lg:gap-x-12">
          <div class="space-y-4 col-span-2 lg:col-span-3 max-w-xl">
            <a href="/${lang}" class="inline-block" title="LivWorthy" aria-label="LivWorthy">
              <picture>
                <source type="image/webp" srcset="/logo-300.webp 1x, /logo-600.webp 2x" />
                <img src="/logo-300.png" srcset="/logo-300.png 1x, /logo-600.png 2x" alt="LivWorthy" width="168" height="56" class="h-12 sm:h-14 w-auto object-contain" style="aspect-ratio: 3 / 1;" loading="lazy" decoding="async" />
              </picture>
            </a>
            <p class="text-[12.5px] font-semibold leading-snug text-[#167D75]">${escapeHtml(dict.common.tagline)}</p>
            <p class="text-sm leading-relaxed text-[#60706D] max-w-sm">${escapeHtml(footer.aboutDesc)}</p>
            <p class="text-[15px]"><a href="mailto:hello@livworthy.com" class="inline-block py-1 font-semibold text-[#167D75] break-all hover:underline">hello@livworthy.com</a></p>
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
        <div class="border-t border-[#E7ECEA] mt-8 lg:mt-14 pt-6 text-xs text-[#60706D]">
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
      /* Simple layout v3 (Nick approved 21 Dec 2026): white page,
         one accent, five-step type scale, air instead of fences. */
      body { background: #FFFFFF; }
      main h1, .lw-article-centre h1 { font-size: clamp(2rem, 5vw, 3.375rem); line-height: 1.1; letter-spacing: -0.03em; }
      .lw-article-centre h1 { font-size: clamp(1.9rem, 4.5vw, 2.625rem); }
      main h2, .lw-article-centre h2 { font-size: clamp(1.5rem, 3.5vw, 2rem); line-height: 1.2; letter-spacing: -0.02em; }
      .lw-article-centre h2 { margin-top: 4rem; }
      .lw-article-centre p { line-height: 1.75; }
      .lw-rail-box { border: 0 !important; box-shadow: none !important; padding-left: 0 !important; padding-right: 0 !important; margin-bottom: 2.75rem !important; }
      .lw-rail-heading { color: #60706D !important; letter-spacing: 0.14em !important; }
      .lw-rail-list a { color: #60706D !important; font-weight: 600; }
      .lw-rail-list a:hover { color: #167D75 !important; background: transparent !important; }
      article[class~="bg-[#FFFFFF]"] { box-shadow: none; }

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
