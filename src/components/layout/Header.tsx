import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Globe, ChevronDown } from 'lucide-react';
import { LivWorthLogo } from '../ui/LivWorthBrand';
import { SupportedLocale, SUPPORTED_LOCALES, TIER_1_LOCALES, TRANSLATIONS, getDictionary } from '../../lib/i18n';
import { LanguageModal } from './LanguageModal';

export type ActiveTab =
  | 'salary-worth'
  | 'salary-needed'
  | 'salary-after-tax'
  | 'cost-of-living'
  | 'compare'
  | 'job-offers'
  | 'budget-tracker'
  | 'retirement-tracker'
  | 'retire-abroad'
  | 'nyc-100k-guide';

const SECTION_NAV = {
  button: 'Guides by Topic',
  aria: 'Guides by topic: Business, Business Ideas, Jobs and Career, Rent and Housing, Tax Comparisons, Salary vs City',
  items: [
    { href: '/life-stages', label: 'Life Stages: Student to Retiree' },
    { href: '/tools', label: 'Calculators & Tools' },
    { href: '/glossary', label: 'Finance Glossary' },
    { href: '/search', label: 'Search LivWorthy' },
    { href: '/business', label: 'Business Guides' },
    { href: '/business-ideas', label: 'Business Ideas' },
    { href: '/jobs', label: 'Jobs & Career' },
    { href: '/professions', label: 'Profession Salaries' },
    { href: '/rent', label: 'Rent & Housing' },
    { href: '/tax', label: 'Tax Comparisons' },
    { href: '/salary-vs-city', label: 'Salary vs City' },
    { href: '/budgeting', label: 'Everyday Money & Budgeting' },
    { href: '/saving', label: 'Saving & Emergency Fund' },
    { href: '/debt', label: 'Debt, Loans & Credit' },
    { href: '/investing', label: 'Investing Basics' },
    { href: '/retirement', label: 'Retirement & Pension' },
    { href: '/family', label: 'Family & Household Money' },
    { href: '/travel', label: 'Travel & Relocation Money' },
    { href: '/health', label: 'Health & Insurance Money' },
    { href: '/education', label: 'Education Money' },
    { href: '/banking', label: 'Banking & Money Tools' },
    { href: '/money-tips', label: 'Money Tips & Hacks' },
    { href: '/earn-money-online', label: 'Earn Money Online' },
    { href: '/blog', label: 'Blog' },
    { href: '/authors', label: 'Editorial Team' },
    { href: '/founder', label: 'Founder — Nick Rio' },
  ],
};




const SECTION_BAND_LINKS: [string, string][] = [
  ['/salary-after-tax', 'Salary & Take-Home'],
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

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenEvidence: () => void;
  onOpenMethodology: () => void;
  onOpenDiagnostics?: () => void;
  locale?: SupportedLocale;
  onSelectLocale?: (locale: SupportedLocale) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  locale = 'en',
  onSelectLocale,
}) => {
  const navRef = useRef<HTMLElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isSectionsMenuOpen, setIsSectionsMenuOpen] = useState(false);
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const sectionsMenuRef = useRef<HTMLDivElement | null>(null);

  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;
  const searchLabel = 'Search LivWorthy';
  const searchPlaceholder = 'Search salary, city, tax, rent, jobs...';
  const searchButton = 'Search';
  const dict = getDictionary(locale);

  const checkScroll = useCallback(() => {
    if (!navRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = navRef.current;
    setCanScrollLeft(scrollLeft > 6);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 6);
  }, []);

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [checkScroll]);

  // Close language menu on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setIsLangMenuOpen(false);
      }
      if (sectionsMenuRef.current && !sectionsMenuRef.current.contains(e.target as Node)) {
        setIsSectionsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Center the active tab in view whenever activeTab changes
  useEffect(() => {
    if (!navRef.current) return;
    const activeButton = navRef.current.querySelector<HTMLElement>(`#tab-${activeTab}`);
    if (activeButton) {
      activeButton.scrollIntoView({
        behavior: 'auto',
        block: 'nearest',
        inline: 'center',
      });
    }
    const timer = setTimeout(checkScroll, 100);
    return () => clearTimeout(timer);
  }, [activeTab, checkScroll]);

  const siteNavLinkClass =
    'inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-2.5 py-1.5 text-[13px] font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDF2EC]';

  return (
    <header id="livworthy-header" data-testid="livworth-header" className="sticky top-0 z-40 w-full overflow-x-clip shadow-sm">
      {/* Shown-layout header (Nick, 15 Dec 2026): dark brand band with logo,
          search and 2027-28 data badge, then a teal section-nav band of plain
          text links — structure from the approved layout, live palette. */}
      <div className="bg-[#102A2E]">
        <div className="max-w-7xl mx-auto px-2 min-[400px]:px-3 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center gap-2 sm:gap-4 py-2.5 sm:py-3">
            <a
              href="/"
              id="header-logo-link"
              className="flex items-center shrink-0 bg-white px-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDF2EC]"
              aria-label={dict.accessibility.logoHomeAriaLabel}
              title={dict.accessibility.logoHomeTitle}
            >
              <LivWorthLogo size="lg" className="[&_img]:h-8 [&_img]:min-[400px]:h-9 [&_img]:sm:h-11" />
            </a>
            {locale === 'en' && (
              <form action="/search" method="get" role="search" className="hidden md:flex flex-1 max-w-xl ml-auto">
                <label htmlFor="header-search" className="sr-only">{searchLabel}</label>
                <input
                  id="header-search"
                  name="q"
                  type="search"
                  placeholder={searchPlaceholder}
                  className="flex-1 min-w-0 bg-white/10 border border-white/25 text-white placeholder:text-white/60 text-sm px-3 py-2 focus:outline-none focus:border-[#DDF2EC]"
                />
                <button type="submit" className="shrink-0 bg-[#167D75] hover:bg-[#0D524D] text-white text-sm font-semibold px-4 py-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDF2EC]">
                  {searchButton}
                </button>
              </form>
            )}
            <span className="hidden lg:inline-flex shrink-0 ml-auto md:ml-0 border border-[#DDF2EC]/60 text-[#DDF2EC] text-[11px] font-bold tracking-widest px-2.5 py-1.5">
              2027–28 DATA
            </span>
            <div className="relative shrink-0 ml-auto md:ml-0" ref={langMenuRef}>
              <button
                type="button"
                id="lang-selector-btn"
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-semibold border border-white/25 bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDF2EC]"
                aria-label={dict.accessibility.languageSuggestionAriaLabel}
                aria-haspopup="true"
                aria-expanded={isLangMenuOpen}
              >
                <Globe className="w-4 h-4 text-[#DDF2EC] shrink-0" aria-hidden="true" />
                <span className="uppercase">{locale}</span>
                <ChevronDown className="w-3.5 h-3.5 text-white/70 shrink-0" aria-hidden="true" />
              </button>
              {isLangMenuOpen && (
                <div
                  id="lang-dropdown"
                  role="menu"
                  className="absolute right-0 mt-1.5 w-44 bg-white border border-[#DCE3E0] rounded-xl shadow-xl py-1 z-50 animate-in fade-in zoom-in-95 duration-100 max-h-72 overflow-y-auto"
                >
                  {TIER_1_LOCALES.map((loc) => {
                    const cfg = SUPPORTED_LOCALES[loc];
                    const isCurrent = loc === locale;
                    return (
                      <button
                        key={loc}
                        role="menuitem"
                        type="button"
                        onClick={() => {
                          onSelectLocale?.(loc);
                          setIsLangMenuOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-[#F7F8F5] transition-colors ${
                          isCurrent ? 'bg-[#DDF2EC] text-[#102A2E] font-bold' : 'text-[#334D4A]'
                        }`}
                      >
                        <span className="flex items-center space-x-2">
                          <span>{cfg.flag}</span>
                          <span>{cfg.nativeName}</span>
                        </span>
                        {isCurrent && <span className="text-[#167D75] font-bold">✓</span>}
                      </button>
                    );
                  })}
                  <div className="border-t border-[#DCE3E0] mt-1 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setIsLangMenuOpen(false);
                        setIsLanguageModalOpen(true);
                      }}
                      className="w-full text-left px-3 py-1.5 text-xs text-[#167D75] font-semibold hover:bg-[#F7F8F5] transition-colors flex items-center justify-between"
                    >
                      <span>{dict.languageSelector.allLanguages}</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
            <LanguageModal
              isOpen={isLanguageModalOpen}
              onClose={() => setIsLanguageModalOpen(false)}
            />
          </div>
          {locale === 'en' && (
            <form action="/search" method="get" role="search" className="flex md:hidden pb-2.5">
              <label htmlFor="header-search-mobile" className="sr-only">{searchLabel}</label>
              <input
                id="header-search-mobile"
                name="q"
                type="search"
                placeholder={searchPlaceholder}
                className="flex-1 min-w-0 bg-white/10 border border-white/25 text-white placeholder:text-white/60 text-sm px-3 py-2 focus:outline-none focus:border-[#DDF2EC]"
              />
              <button type="submit" className="shrink-0 bg-[#167D75] text-white text-sm font-semibold px-4 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDF2EC]">
                {searchButton}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Section nav band — plain text links like the shown layout */}
      <div className="bg-[#0D524D]">
        <div className="max-w-7xl mx-auto px-2 min-[400px]:px-3 sm:px-6 lg:px-8 w-full">
          <div className="relative" ref={sectionsMenuRef}>
            <nav
              aria-label={dict.accessibility.siteNavigationAriaLabel}
              className="flex items-center gap-0.5 overflow-x-auto lg:flex-wrap lg:overflow-visible py-1 overscroll-x-contain touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {locale === 'en' ? (
                SECTION_BAND_LINKS.map(([href, label], i) => (
                  <a key={href} href={href} className={`${siteNavLinkClass} ${i === 0 ? 'bg-[#167D75] text-white font-semibold' : ''}`}>
                    <span>{label}</span>
                  </a>
                ))
              ) : (
                <>
                  <a href="/methodology" className={siteNavLinkClass}><span>{t.navHowItWorks}</span></a>
                  <a href="/sources" className={siteNavLinkClass}><span>{t.navSources}</span></a>
                  <a href="/coverage" className={siteNavLinkClass}><span>{t.navCoverage}</span></a>
                  <a href="/relocation" className={siteNavLinkClass}><span>{t.navRelocation}</span></a>
                  <a href="/reports" className={siteNavLinkClass}><span>{dict.nav.reports}</span></a>
                  <a href="/guides" className={siteNavLinkClass}><span>{dict.nav.guides}</span></a>
                  <a href="/blog" className={siteNavLinkClass}><span>{dict.nav.blog}</span></a>
                </>
              )}
              {locale === 'en' && (
                <button
                  type="button"
                  id="nav-sections-btn"
                  onClick={() => setIsSectionsMenuOpen(!isSectionsMenuOpen)}
                  className={siteNavLinkClass}
                  aria-label={SECTION_NAV.aria}
                  aria-haspopup="true"
                  aria-expanded={isSectionsMenuOpen}
                >
                  <span>{SECTION_NAV.button}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-white/70 shrink-0" aria-hidden="true" />
                </button>
              )}
            </nav>
            {isSectionsMenuOpen && locale === 'en' && (
              <div
                id="sections-dropdown"
                role="menu"
                className="absolute right-0 top-full w-56 max-w-[calc(100vw-1rem)] max-h-[70vh] overflow-y-auto bg-white border border-[#DCE3E0] rounded-xl shadow-xl py-1 z-50"
              >
                <a role="menuitem" href="/methodology" className="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5] hover:text-[#102A2E] transition-colors">{t.navHowItWorks}</a>
                <a role="menuitem" href="/sources" className="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5] hover:text-[#102A2E] transition-colors">{t.navSources}</a>
                <a role="menuitem" href="/coverage" className="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5] hover:text-[#102A2E] transition-colors">{t.navCoverage}</a>
                <a role="menuitem" href="/relocation" className="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5] hover:text-[#102A2E] transition-colors">{t.navRelocation}</a>
                <a role="menuitem" href="/reports" className="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5] hover:text-[#102A2E] transition-colors">{dict.nav.reports}</a>
                {SECTION_NAV.items.map((item) => (
                  <a
                    key={item.href}
                    role="menuitem"
                    href={item.href}
                    className="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5] hover:text-[#102A2E] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Calculator modes — slim light strip below the header bands */}
      <div className="bg-white border-b border-[#DCE3E0]">
        <div className="max-w-7xl mx-auto px-2 min-[400px]:px-3 sm:px-6 lg:px-8 w-full">
        {/* Calculator Navigation Tabs Bar with visual horizontal scroll affordances */}
        <div className="relative border-t border-[#EEF2F0] bg-white group w-full overflow-hidden">
          {/* Left scroll affordance gradient */}
          {canScrollLeft && (
            <div
              className="pointer-events-none select-none absolute left-0 top-0 bottom-0 w-8 lg:hidden bg-gradient-to-r from-white via-white/80 to-transparent z-10 flex items-center pl-1 text-[#60706D]"
              aria-hidden="true"
            >
              <span className="pointer-events-none select-none text-[10px] bg-white/90 px-1 shadow-xs border border-[#DCE3E0]">‹</span>
            </div>
          )}

          {/* Right scroll affordance gradient */}
          {canScrollRight && (
            <div
              className="pointer-events-none select-none absolute right-0 top-0 bottom-0 w-8 lg:hidden bg-gradient-to-l from-white via-white/80 to-transparent z-10 flex items-center justify-end pr-1 text-[#60706D]"
              aria-hidden="true"
            >
              <span className="pointer-events-none select-none text-[10px] bg-white/90 px-1 shadow-xs border border-[#DCE3E0]">›</span>
            </div>
          )}

          <nav
            ref={navRef}
            onScroll={checkScroll}
            aria-label={dict.accessibility.calculatorTabsAriaLabel}
            className="flex gap-1 sm:gap-1.5 overflow-x-auto lg:flex-wrap lg:overflow-visible py-2 overscroll-x-contain touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <button
              id="tab-salary-worth"
              onClick={() => onSelectTab('salary-worth')}
              className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'salary-worth'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <span>{t.tabSalaryWorth}</span>
            </button>

            <button
              id="tab-salary-needed"
              onClick={() => onSelectTab('salary-needed')}
              className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'salary-needed'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <span>{t.tabSalaryNeeded}</span>
            </button>

            <button
              id="tab-salary-after-tax"
              onClick={() => onSelectTab('salary-after-tax')}
              className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'salary-after-tax'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <span>{t.tabSalaryAfterTax}</span>
            </button>

            <button
              id="tab-cost-of-living"
              onClick={() => onSelectTab('cost-of-living')}
              className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'cost-of-living'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <span>{t.tabCostOfLiving}</span>
            </button>

            <button
              id="tab-compare"
              onClick={() => onSelectTab('compare')}
              className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'compare'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <span>{t.tabCompare}</span>
            </button>

            <button
              id="tab-job-offers"
              onClick={() => onSelectTab('job-offers')}
              className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'job-offers'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <span>{t.tabJobOffers}</span>
            </button>

            <button
              id="tab-budget-tracker"
              onClick={() => onSelectTab('budget-tracker')}
              className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'budget-tracker'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <span>{dict.nav.tabBudgetTracker}</span>
            </button>

            <button
              id="tab-retirement-tracker"
              onClick={() => onSelectTab('retirement-tracker')}
              className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'retirement-tracker'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <span>{dict.nav.tabRetirementTracker}</span>
            </button>

            <button
              id="tab-retire-abroad"
              onClick={() => onSelectTab('retire-abroad')}
              className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'retire-abroad'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <span>{dict.nav.tabRetireAbroad}</span>
            </button>

            <button
              id="tab-nyc-100k-guide"
              onClick={() => onSelectTab('nyc-100k-guide')}
              className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors border shrink-0 ${
                activeTab === 'nyc-100k-guide'
                  ? 'border-[#167D75] bg-[#DDF2EC] text-[#102A2E] font-semibold'
                  : 'border-dashed border-[#DCE3E0] bg-white text-[#167D75] hover:bg-[#F7F8F5]'
              }`}
            >
              <span>{t.tabGuides}</span>
            </button>
          </nav>
        </div>
        </div>
      </div>
    </header>
  );
};
