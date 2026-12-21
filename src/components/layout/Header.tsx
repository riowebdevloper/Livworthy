import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Search } from 'lucide-react';
import { LivWorthLogo } from '../ui/LivWorthBrand';
import { SupportedLocale, SUPPORTED_LOCALES, TIER_1_LOCALES, TRANSLATIONS, getDictionary } from '../../lib/i18n';
import { LanguageModal } from './LanguageModal';

export type ActiveTab =
  | 'salary-worth' | 'salary-needed' | 'salary-after-tax' | 'cost-of-living'
  | 'compare' | 'job-offers' | 'budget-tracker' | 'retirement-tracker'
  | 'retire-abroad' | 'nyc-100k-guide';

const SECTION_NAV = {
  button: 'All sections',
  aria: 'Guides by topic: Business, Business Ideas, Jobs and Career, Rent and Housing, Tax Comparisons, Salary vs City',
  items: [
    { href: '/life-stages', label: 'Life Stages: Student to Retiree' },
    { href: '/tools', label: 'Calculators & Tools' },
    { href: '/glossary', label: 'Finance Glossary' },
    { href: '/search', label: 'Search LivWorthy' },
    { href: '/salary', label: 'Salary & Take-Home' },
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





const MAIN_NAV: [string, string][] = [
  ['/salary', 'Salary'],
  ['/salary-vs-city', 'Cost of Living'],
  ['/money-tips', 'Money Tips'],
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

/**
 * Simple layout v3 header (Nick approved 21 Dec 2026): one quiet
 * white row — logo, four main sections on desktop, Search, language
 * selector, All sections. Mobile: logo, Search, globe, All sections.
 * Every other link lives in the All sections menu and the footer.
 * Calculator mode tabs render in the page body (CalculatorTabs),
 * not as a header strip.
 */
export const Header: React.FC<HeaderProps> = ({ locale = 'en', onSelectLocale }) => {
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isSectionsMenuOpen, setIsSectionsMenuOpen] = useState(false);
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const sectionsMenuRef = useRef<HTMLDivElement | null>(null);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;
  const dict = getDictionary(locale);
  const searchLabel = 'Search LivWorthy';
  const searchText = 'Search';
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) setIsLangMenuOpen(false);
      if (sectionsMenuRef.current && !sectionsMenuRef.current.contains(e.target as Node)) setIsSectionsMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const linkClass = 'inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-[15px] font-semibold text-[#102A2E] hover:text-[#167D75] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]';
  const mainNav: [string, string][] = locale === 'en' ? MAIN_NAV : [
    ['/methodology', t.navHowItWorks], ['/sources', t.navSources],
    ['/guides', dict.nav.guides], ['/blog', dict.nav.blog],
  ];

  return (
    <header id="livworthy-header" data-testid="livworth-header" className="sticky top-0 z-40 w-full overflow-x-clip bg-white border-b border-[#E7ECEA]">
      <div className="max-w-[920px] mx-auto px-4 sm:px-7 w-full">
        <div className="flex items-center gap-5 sm:gap-9 py-[18px] sm:py-[22px]">
          <a href="/" id="header-logo-link" className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]" aria-label={dict.accessibility.logoHomeAriaLabel} title={dict.accessibility.logoHomeTitle}>
            <LivWorthLogo size="lg" variant="dark" className="[&_img]:h-8 [&_img]:sm:h-10" />
          </a>
          <nav aria-label={dict.accessibility.siteNavigationAriaLabel} className="hidden lg:flex items-center gap-7">
            {mainNav.map(([href, label]) => {
              const isActive = path === href || path.startsWith(`${href}/`);
              return <a key={href} href={href} aria-current={isActive ? 'page' : undefined} className={`${linkClass} ${isActive ? 'text-[#167D75]' : ''}`}><span>{label}</span></a>;
            })}
          </nav>
          <div className="ml-auto flex items-center gap-5 sm:gap-6">
            {locale === 'en' && (
              <a href="/search" aria-label={searchLabel} title={searchLabel} className={linkClass}>
                <span className="hidden min-[400px]:inline">{searchText}</span>
                <Search className="h-[18px] w-[18px] min-[400px]:hidden" aria-hidden="true" />
              </a>
            )}
            <div className="relative shrink-0" ref={langMenuRef}>
              <button type="button" id="lang-selector-btn" onClick={() => setIsLangMenuOpen(!isLangMenuOpen)} className={linkClass} aria-label={dict.accessibility.languageSuggestionAriaLabel} aria-haspopup="true" aria-expanded={isLangMenuOpen}>
                <Globe className="w-[17px] h-[17px] shrink-0" aria-hidden="true" />
                <span className="uppercase">{locale}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#60706D] shrink-0" aria-hidden="true" />
              </button>
              {isLangMenuOpen && (
                <div id="lang-dropdown" role="menu" className="absolute right-0 mt-3 w-44 bg-white border border-[#E7ECEA] rounded-xl shadow-xl py-1 z-50 max-h-72 overflow-y-auto">
                  {TIER_1_LOCALES.map((loc) => {
                    const cfg = SUPPORTED_LOCALES[loc];
                    const isCurrent = loc === locale;
                    return (
                      <button key={loc} role="menuitem" type="button" onClick={() => { onSelectLocale?.(loc); setIsLangMenuOpen(false); }} className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-[#F7F8F5] transition-colors ${isCurrent ? 'bg-[#DDF2EC] text-[#102A2E] font-bold' : 'text-[#334D4A]'}`}>
                        <span className="flex items-center space-x-2"><span>{cfg.flag}</span><span>{cfg.nativeName}</span></span>
                        {isCurrent && <span className="text-[#167D75] font-bold">✓</span>}
                      </button>
                    );
                  })}
                  <div className="border-t border-[#E7ECEA] mt-1 pt-1">
                    <button type="button" onClick={() => { setIsLangMenuOpen(false); setIsLanguageModalOpen(true); }} className="w-full text-left px-3 py-1.5 text-xs text-[#167D75] font-semibold hover:bg-[#F7F8F5] transition-colors flex items-center justify-between">
                      <span>{dict.languageSelector.allLanguages}</span><span>→</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
            <LanguageModal isOpen={isLanguageModalOpen} onClose={() => setIsLanguageModalOpen(false)} />
            {locale === 'en' && (
              <div className="relative shrink-0" ref={sectionsMenuRef}>
                <button type="button" id="nav-sections-btn" onClick={() => setIsSectionsMenuOpen(!isSectionsMenuOpen)} className={linkClass} aria-label={SECTION_NAV.aria} aria-haspopup="true" aria-expanded={isSectionsMenuOpen}>
                  <span>{SECTION_NAV.button}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#60706D] shrink-0" aria-hidden="true" />
                </button>
                {isSectionsMenuOpen && (
                  <div id="sections-dropdown" role="menu" className="absolute right-0 top-full mt-3 w-72 max-w-[calc(100vw-1rem)] max-h-[70vh] overflow-y-auto bg-white border border-[#E7ECEA] rounded-xl shadow-xl py-1 z-50">
                    <a role="menuitem" href="/methodology" className="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5]">{t.navHowItWorks}</a>
                    <a role="menuitem" href="/sources" className="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5]">{t.navSources}</a>
                    <a role="menuitem" href="/coverage" className="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5]">{t.navCoverage}</a>
                    <a role="menuitem" href="/relocation" className="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5]">{t.navRelocation}</a>
                    <a role="menuitem" href="/reports" className="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5]">{dict.nav.reports}</a>
                    {SECTION_NAV.items.map((item) => (
                      <a key={item.href} role="menuitem" href={item.href} className="block px-3 py-2 text-xs sm:text-sm text-[#334D4A] hover:bg-[#F7F8F5]">{item.label}</a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

/** Calculator mode tabs — in the page body under the v3 header. */
export const CalculatorTabs: React.FC<{ activeTab: ActiveTab; onSelectTab: (tab: ActiveTab) => void; locale?: SupportedLocale }> = ({ activeTab, onSelectTab, locale = 'en' }) => {
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;
  const dict = getDictionary(locale);
  return (
    <nav aria-label={dict.accessibility.calculatorTabsAriaLabel} className="flex gap-1 overflow-x-auto lg:flex-wrap lg:overflow-visible pb-2 mb-6 overscroll-x-contain touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button id="tab-salary-worth" onClick={() => onSelectTab('salary-worth')} className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors shrink-0 ${activeTab === 'salary-worth' ? 'bg-[#EFF7F3] text-[#0D524D] font-bold' : 'text-[#60706D] hover:text-[#102A2E]'}`}><span>{t.tabSalaryWorth}</span></button>
            <button id="tab-salary-needed" onClick={() => onSelectTab('salary-needed')} className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors shrink-0 ${activeTab === 'salary-needed' ? 'bg-[#EFF7F3] text-[#0D524D] font-bold' : 'text-[#60706D] hover:text-[#102A2E]'}`}><span>{t.tabSalaryNeeded}</span></button>
            <button id="tab-salary-after-tax" onClick={() => onSelectTab('salary-after-tax')} className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors shrink-0 ${activeTab === 'salary-after-tax' ? 'bg-[#EFF7F3] text-[#0D524D] font-bold' : 'text-[#60706D] hover:text-[#102A2E]'}`}><span>{t.tabSalaryAfterTax}</span></button>
            <button id="tab-cost-of-living" onClick={() => onSelectTab('cost-of-living')} className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors shrink-0 ${activeTab === 'cost-of-living' ? 'bg-[#EFF7F3] text-[#0D524D] font-bold' : 'text-[#60706D] hover:text-[#102A2E]'}`}><span>{t.tabCostOfLiving}</span></button>
            <button id="tab-compare" onClick={() => onSelectTab('compare')} className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors shrink-0 ${activeTab === 'compare' ? 'bg-[#EFF7F3] text-[#0D524D] font-bold' : 'text-[#60706D] hover:text-[#102A2E]'}`}><span>{t.tabCompare}</span></button>
            <button id="tab-job-offers" onClick={() => onSelectTab('job-offers')} className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors shrink-0 ${activeTab === 'job-offers' ? 'bg-[#EFF7F3] text-[#0D524D] font-bold' : 'text-[#60706D] hover:text-[#102A2E]'}`}><span>{t.tabJobOffers}</span></button>
            <button id="tab-budget-tracker" onClick={() => onSelectTab('budget-tracker')} className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors shrink-0 ${activeTab === 'budget-tracker' ? 'bg-[#EFF7F3] text-[#0D524D] font-bold' : 'text-[#60706D] hover:text-[#102A2E]'}`}><span>{dict.nav.tabBudgetTracker}</span></button>
            <button id="tab-retirement-tracker" onClick={() => onSelectTab('retirement-tracker')} className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors shrink-0 ${activeTab === 'retirement-tracker' ? 'bg-[#EFF7F3] text-[#0D524D] font-bold' : 'text-[#60706D] hover:text-[#102A2E]'}`}><span>{dict.nav.tabRetirementTracker}</span></button>
            <button id="tab-retire-abroad" onClick={() => onSelectTab('retire-abroad')} className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors shrink-0 ${activeTab === 'retire-abroad' ? 'bg-[#EFF7F3] text-[#0D524D] font-bold' : 'text-[#60706D] hover:text-[#102A2E]'}`}><span>{dict.nav.tabRetireAbroad}</span></button>
            <button id="tab-nyc-100k-guide" onClick={() => onSelectTab('nyc-100k-guide')} className={`px-2 py-1.5 text-xs font-medium whitespace-nowrap rounded-md transition-colors shrink-0 ${activeTab === 'nyc-100k-guide' ? 'bg-[#EFF7F3] text-[#0D524D] font-bold' : 'text-[#60706D] hover:text-[#102A2E]'}`}><span>{t.tabGuides}</span></button>
    </nav>
  );
};
