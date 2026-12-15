import React, { useState, useRef, useEffect, useCallback } from 'react';
import { BookOpen, ShieldCheck, Scale, ArrowLeftRight, Calculator, DollarSign, Home, Globe, Compass, CheckCircle2, Wallet, TrendingUp, Globe2 } from 'lucide-react';
import type { SimpleIcon } from 'simple-icons';
import { siYoutube, siInstagram, siFacebook, siPinterest, siTiktok, siReddit, siQuora, siX } from 'simple-icons';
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
  ],
};

interface HeaderSocialLink {
  name: string;
  url: string;
  ariaLabel: string;
  brand: SimpleIcon;
  /** Responsive visibility: core four always show; the rest join as width allows. */
  visibilityClass: string;
}

/** Official brand glyph (simple-icons path) in the brand's own colour. */
const BrandIcon: React.FC<{ brand: SimpleIcon; className?: string }> = ({ brand, className }) => (
  <svg viewBox="0 0 24 24" fill={`#${brand.hex}`} className={className} aria-hidden="true" focusable="false">
    <path d={brand.path} />
  </svg>
);

// Same 8 LivWorthy profiles as the Footer Follow block. X is the founder's
// worker-persona account for LivWorthy (@JamesRio7y), confirmed 4 Dec 2026.
const HEADER_SOCIAL_LINKS: HeaderSocialLink[] = [
  { name: 'YouTube', url: 'https://www.youtube.com/@livworthyglobal', ariaLabel: 'LivWorthy on YouTube (opens in a new tab)', brand: siYoutube, visibilityClass: 'flex' },
  { name: 'Instagram', url: 'https://www.instagram.com/livworthyglobal', ariaLabel: 'LivWorthy on Instagram (opens in a new tab)', brand: siInstagram, visibilityClass: 'flex' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61595236532430', ariaLabel: 'LivWorthy on Facebook (opens in a new tab)', brand: siFacebook, visibilityClass: 'flex' },
  { name: 'Pinterest', url: 'https://www.pinterest.com/livworthyglobal/', ariaLabel: 'LivWorthy on Pinterest (opens in a new tab)', brand: siPinterest, visibilityClass: 'flex' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@livworthyglobal', ariaLabel: 'LivWorthy on TikTok (opens in a new tab)', brand: siTiktok, visibilityClass: 'hidden min-[480px]:flex' },
  { name: 'Reddit', url: 'https://www.reddit.com/user/livworthyglobal/', ariaLabel: 'LivWorthy on Reddit (opens in a new tab)', brand: siReddit, visibilityClass: 'hidden sm:flex' },
  { name: 'Quora', url: 'https://www.quora.com/profile/Livworthyglobal', ariaLabel: 'LivWorthy on Quora (opens in a new tab)', brand: siQuora, visibilityClass: 'hidden sm:flex' },
  { name: 'X', url: 'https://x.com/JamesRio7y', ariaLabel: 'LivWorthy on X (opens in a new tab)', brand: siX, visibilityClass: 'hidden sm:flex' },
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
    'inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-2.5 py-1.5 text-xs sm:text-sm font-medium text-[#334D4A] hover:text-[#102A2E] border border-[#DCE3E0] hover:bg-[#F7F8F5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]';

  return (
    <header id="livworthy-header" data-testid="livworth-header" className="bg-[#FFFFFF] border-b border-[#DCE3E0] sticky top-0 z-40 w-full overflow-x-clip">
      <div className="max-w-7xl mx-auto px-2 min-[400px]:px-3 sm:px-6 lg:px-8 w-full">
        {/* Brand row: big logo left; Follow (social) + language selector right */}
        <div className="flex items-center justify-between gap-2 sm:gap-4 py-2.5 sm:py-3">
          {/* Brand Logo — keyboard-accessible anchor to homepage */}
          <a
            href="/"
            id="header-logo-link"
            className="flex items-center group shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] focus-visible:ring-offset-2"
            aria-label={dict.accessibility.logoHomeAriaLabel}
            title={dict.accessibility.logoHomeTitle}
          >
            <LivWorthLogo size="lg" className="[&_img]:h-9 [&_img]:min-[400px]:h-10 [&_img]:sm:h-14" />
          </a>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-auto">
            {/* Follow LivWorthy — compact social row (full block stays in Footer) */}
            <nav aria-label={dict.growth.followLivworthy} className="flex items-center gap-1 sm:gap-1.5">
              <span className="hidden lg:block text-[11px] font-bold uppercase tracking-wider text-[#60706D] mr-1">
                {dict.growth.followLivworthy}
              </span>
              {HEADER_SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.ariaLabel}
                  title={link.name}
                  className={`${link.visibilityClass} items-center justify-center h-8 w-8 sm:h-9 sm:w-9 shrink-0 border border-[#DCE3E0] bg-white hover:bg-[#DDF2EC] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]`}
                >
                  <BrandIcon brand={link.brand} className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" />
                  <span className="sr-only">{link.name}</span>
                </a>
              ))}
            </nav>

            {/* Language Selector Dropdown — stays in the header brand row */}
            <div className="relative shrink-0" ref={langMenuRef}>
              <button
                type="button"
                id="lang-selector-btn"
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-semibold border border-[#DCE3E0] bg-[#FFFFFF] hover:bg-[#F7F8F5] text-[#102A2E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]"
                aria-label={dict.accessibility.languageSuggestionAriaLabel}
                aria-haspopup="true"
                aria-expanded={isLangMenuOpen}
              >
                <Globe className="w-4 h-4 text-[#167D75] shrink-0" aria-hidden="true" />
                <span className="uppercase">{locale}</span>
                <span className="text-[10px] text-[#60706D]">▾</span>
              </button>

              {isLangMenuOpen && (
                <div
                  id="lang-dropdown"
                  role="menu"
                  className="absolute right-0 mt-1.5 w-44 bg-white border border-[#DCE3E0] shadow-xl py-1 z-50 animate-in fade-in zoom-in-95 duration-100 max-h-72 overflow-y-auto"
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
        </div>

        {/* Site navigation row below the brand row — horizontally scrollable on mobile.
            The Guides-by-Topic panel is a sibling of the scroll container so it is
            never clipped by overflow-x-auto; sectionsMenuRef wraps both for outside-click. */}
        <div className="relative border-t border-[#EEF2F0]" ref={sectionsMenuRef}>
          <nav
            aria-label={dict.accessibility.siteNavigationAriaLabel}
            className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-2 overscroll-x-contain touch-pan-x [scrollbar-width:thin] [scrollbar-color:#DCE3E0_transparent] [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-thumb]:bg-[#DCE3E0] hover:[&::-webkit-scrollbar-thumb]:bg-[#167D75]"
          >
            <a id="nav-how-it-works" href="/methodology" className={siteNavLinkClass} aria-label={dict.accessibility.navHowItWorksAriaLabel}>
              <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.navHowItWorks}</span>
            </a>
            <a id="nav-sources" href="/sources" className={siteNavLinkClass} aria-label={dict.accessibility.navSourcesAriaLabel}>
              <ShieldCheck className="w-3.5 h-3.5 text-[#167D75] shrink-0" aria-hidden="true" />
              <span>{t.navSources}</span>
            </a>
            <a id="nav-coverage" href="/coverage" className={siteNavLinkClass} aria-label={dict.accessibility.navCoverageAriaLabel}>
              <CheckCircle2 className="w-3.5 h-3.5 text-[#167D75] shrink-0" aria-hidden="true" />
              <span>{t.navCoverage}</span>
            </a>
            <a id="nav-relocation" href="/relocation" className={siteNavLinkClass} aria-label={dict.accessibility.navRelocationAriaLabel}>
              <Compass className="w-3.5 h-3.5 text-[#167D75] shrink-0" aria-hidden="true" />
              <span>{t.navRelocation}</span>
            </a>
            <a id="nav-reports" href="/reports" className={siteNavLinkClass} aria-label={dict.nav.reports}>
              <span>{dict.nav.reports}</span>
            </a>
            <a id="nav-guides" href="/guides" className={siteNavLinkClass} aria-label={dict.nav.guides}>
              <span>{dict.nav.guides}</span>
            </a>
            <a id="nav-blog" href="/blog" className={siteNavLinkClass} aria-label={dict.nav.blog}>
              <span>{dict.nav.blog}</span>
            </a>
            {/* Content sections dropdown: Business / Jobs / Rent / Tax ... */}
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
              <span className="text-[10px] text-[#60706D]">▾</span>
            </button>
          </nav>

          {isSectionsMenuOpen && (
            <div
              id="sections-dropdown"
              role="menu"
              className="absolute right-0 top-full w-56 max-w-[calc(100vw-1rem)] max-h-[70vh] overflow-y-auto bg-white border border-[#DCE3E0] shadow-xl py-1 z-50"
            >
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

        {/* Calculator Navigation Tabs Bar with visual horizontal scroll affordances */}
        <div className="relative border-t border-[#EEF2F0] bg-white group w-full overflow-hidden">
          {/* Left scroll affordance gradient */}
          {canScrollLeft && (
            <div
              className="pointer-events-none select-none absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white via-white/80 to-transparent z-10 flex items-center pl-1 text-[#60706D]"
              aria-hidden="true"
            >
              <span className="pointer-events-none select-none text-[10px] bg-white/90 px-1 shadow-xs border border-[#DCE3E0]">‹</span>
            </div>
          )}

          {/* Right scroll affordance gradient */}
          {canScrollRight && (
            <div
              className="pointer-events-none select-none absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white via-white/80 to-transparent z-10 flex items-center justify-end pr-1 text-[#60706D]"
              aria-hidden="true"
            >
              <span className="pointer-events-none select-none text-[10px] bg-white/90 px-1 shadow-xs border border-[#DCE3E0]">›</span>
            </div>
          )}

          <nav
            ref={navRef}
            onScroll={checkScroll}
            aria-label={dict.accessibility.calculatorTabsAriaLabel}
            className="flex space-x-1 sm:space-x-2 overflow-x-auto py-2 overscroll-x-contain touch-pan-x [scrollbar-width:thin] [scrollbar-color:#DCE3E0_transparent] [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-thumb]:bg-[#DCE3E0] hover:[&::-webkit-scrollbar-thumb]:bg-[#167D75]"
          >
            <button
              id="tab-salary-worth"
              onClick={() => onSelectTab('salary-worth')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'salary-worth'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <Calculator className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{locale === 'en' ? 'Is My Salary Enough?' : t.tabSalaryWorth}</span>
            </button>

            <button
              id="tab-salary-needed"
              onClick={() => onSelectTab('salary-needed')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'salary-needed'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <DollarSign className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{locale === 'en' ? 'How Much Should I Earn?' : t.tabSalaryNeeded}</span>
            </button>

            <button
              id="tab-salary-after-tax"
              onClick={() => onSelectTab('salary-after-tax')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'salary-after-tax'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <span>{locale === 'en' ? 'Salary After Tax' : t.tabSalaryAfterTax}</span>
            </button>

            <button
              id="tab-cost-of-living"
              onClick={() => onSelectTab('cost-of-living')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'cost-of-living'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{locale === 'en' ? 'Living Costs' : t.tabCostOfLiving}</span>
            </button>

            <button
              id="tab-compare"
              onClick={() => onSelectTab('compare')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'compare'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{locale === 'en' ? 'Compare Cities' : t.tabCompare}</span>
            </button>

            <button
              id="tab-job-offers"
              onClick={() => onSelectTab('job-offers')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'job-offers'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <Scale className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{locale === 'en' ? 'Compare Job Offers' : t.tabJobOffers}</span>
            </button>

            <button
              id="tab-budget-tracker"
              onClick={() => onSelectTab('budget-tracker')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'budget-tracker'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <Wallet className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{dict.nav.tabBudgetTracker}</span>
            </button>

            <button
              id="tab-retirement-tracker"
              onClick={() => onSelectTab('retirement-tracker')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'retirement-tracker'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{dict.nav.tabRetirementTracker}</span>
            </button>

            <button
              id="tab-retire-abroad"
              onClick={() => onSelectTab('retire-abroad')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center space-x-1.5 shrink-0 ${
                activeTab === 'retire-abroad'
                  ? 'bg-[#102A2E] text-white shadow-sm'
                  : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'
              }`}
            >
              <Globe2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{dict.nav.tabRetireAbroad}</span>
            </button>

            <button
              id="tab-nyc-100k-guide"
              onClick={() => onSelectTab('nyc-100k-guide')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors border shrink-0 ${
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
    </header>
  );
};
