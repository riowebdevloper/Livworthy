import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Search, Menu, X } from 'lucide-react';
import { LivWorthLogo } from '../ui/LivWorthBrand';
import { SupportedLocale, SUPPORTED_LOCALES, TIER_1_LOCALES, TRANSLATIONS, getDictionary } from '../../lib/i18n';
import { LanguageModal } from './LanguageModal';

export type ActiveTab =
  | 'salary-worth' | 'salary-needed' | 'salary-after-tax' | 'cost-of-living'
  | 'compare' | 'job-offers' | 'budget-tracker' | 'retirement-tracker'
  | 'retire-abroad' | 'nyc-100k-guide';

/**
 * Hamburger menu (Nick, 21 Dec 2026): the old "All sections" text
 * button is now a hamburger icon; the menu keeps every link it had
 * and adds guides/cities/states, printables and the trust pages,
 * grouped so the long list stays scannable. Mirrors MENU_GROUPS in
 * scripts/site-chrome.ts — keep the two in step.
 */
const MENU_LABELS = {
  title: 'All sections',
  open: 'Open menu \u2014 all sections, tools and guides',
  close: 'Close menu \u2014 all sections, tools and guides',
  nav: 'All sections, tools and guides',
};

const MENU_GROUPS: { heading: string; items: { href: string; label: string }[] }[] = [
  {
    heading: 'Salary & Cost of Living',
    items: [
      { href: '/salary', label: 'Salary & Take-Home' },
      { href: '/salary-vs-city', label: 'Salary vs City' },
      { href: '/rent', label: 'Rent & Housing' },
      { href: '/tax', label: 'Tax Comparisons' },
      { href: '/guides', label: 'City Guides' },
      { href: '/cities', label: 'Cities' },
      { href: '/states', label: 'US States' },
      { href: '/relocation', label: 'Relocation' },
      { href: '/travel', label: 'Travel & Relocation Money' },
    ],
  },
  {
    heading: 'Jobs, Business & Earn',
    items: [
      { href: '/jobs', label: 'Jobs & Career' },
      { href: '/professions', label: 'Profession Salaries' },
      { href: '/business', label: 'Business Guides' },
      { href: '/business-ideas', label: 'Business Ideas' },
      { href: '/earn-money-online', label: 'Earn Money Online' },
    ],
  },
  {
    heading: 'Money Basics',
    items: [
      { href: '/life-stages', label: 'Life Stages: Student to Retiree' },
      { href: '/budgeting', label: 'Everyday Money & Budgeting' },
      { href: '/saving', label: 'Saving & Emergency Fund' },
      { href: '/debt', label: 'Debt, Loans & Credit' },
      { href: '/investing', label: 'Investing Basics' },
      { href: '/retirement', label: 'Retirement & Pension' },
      { href: '/family', label: 'Family & Household Money' },
      { href: '/health', label: 'Health & Insurance Money' },
      { href: '/education', label: 'Education Money' },
      { href: '/banking', label: 'Banking & Money Tools' },
      { href: '/money-tips', label: 'Money Tips & Hacks' },
    ],
  },
  {
    heading: 'Tools & Calculators',
    items: [
      { href: '/tools', label: 'Calculators & Tools' },
      { href: '/printables', label: 'Free Printables' },
      { href: '/glossary', label: 'Finance Glossary' },
      { href: '/search', label: 'Search LivWorthy' },
    ],
  },
  {
    heading: 'Blog, About & Trust',
    items: [
      { href: '/blog', label: 'Blog' },
      { href: '/methodology', label: 'How It Works' },
      { href: '/sources', label: 'Sources' },
      { href: '/coverage', label: 'Coverage' },
      { href: '/reports', label: 'Empirical Reports' },
      { href: '/authors', label: 'Editorial Team' },
      { href: '/founder', label: 'Founder \u2014 Nick Rio' },
      { href: '/about', label: 'About LivWorthy' },
      { href: '/editorial-policy', label: 'Editorial Policy' },
      { href: '/how-we-make-money', label: 'How We Make Money' },
      { href: '/contact', label: 'Contact' },
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms' },
    ],
  },
];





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
 * selector, hamburger menu. Mobile: logo, Search, globe, hamburger.
 * Every other link lives in the hamburger menu and the footer.
 * Calculator mode tabs render in the page body (CalculatorTabs),
 * not as a header strip.
 */
export const Header: React.FC<HeaderProps> = ({ locale = 'en', onSelectLocale }) => {
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isSectionsMenuOpen, setIsSectionsMenuOpen] = useState(false);
  const [openMenuGroup, setOpenMenuGroup] = useState<string | null>(null);
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const sectionsMenuRef = useRef<HTMLDivElement | null>(null);
  const sectionsButtonRef = useRef<HTMLButtonElement | null>(null);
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
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setIsLangMenuOpen(false);
      setIsSectionsMenuOpen((open) => {
        if (open) sectionsButtonRef.current?.focus();
        return false;
      });
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const linkClass = 'inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-[15px] font-semibold text-[#102A2E] hover:text-[#167D75] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]';
  const mainNav: [string, string][] = locale === 'en' ? MAIN_NAV : [
    ['/methodology', t.navHowItWorks], ['/sources', t.navSources],
    ['/guides', dict.nav.guides], ['/blog', dict.nav.blog],
  ];

  return (
    <header id="livworthy-header" data-testid="livworth-header" className="sticky top-0 z-40 w-full overflow-x-clip bg-white border-b border-[#E7ECEA]">
      <div className="max-w-[920px] mx-auto px-4 sm:px-7 w-full">
        <div className="flex items-center gap-2 sm:gap-6 py-2.5 sm:py-3">
          <a href="/" id="header-logo-link" className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]" aria-label={dict.accessibility.logoHomeAriaLabel} title={dict.accessibility.logoHomeTitle}>
            <LivWorthLogo
              size="lg"
              variant="dark"
              showTagline={true}
              tagline={locale === 'en' ? 'Know what your income is really worth.' : dict.common.tagline}
              taglineClassName={locale === 'en'
                ? 'mt-0.5 max-w-[132px] sm:max-w-[168px] text-[10px] sm:text-[11.5px] font-semibold leading-[1.25] text-[#167D75]'
                : 'mt-0.5 max-w-[180px] sm:max-w-[230px] text-[10px] sm:text-[11px] font-bold leading-tight text-[#167D75]'}
              className="[&_img]:h-11 [&_img]:sm:h-14"
            />
          </a>
          <nav aria-label={dict.accessibility.siteNavigationAriaLabel} className="hidden lg:flex items-center gap-5">
            {mainNav.map(([href, label]) => {
              const isActive = path === href || path.startsWith(`${href}/`);
              return <a key={href} href={href} aria-current={isActive ? 'page' : undefined} className={`${linkClass} ${isActive ? 'text-[#167D75]' : ''}`}><span>{label}</span></a>;
            })}
          </nav>
          <div className="ml-auto flex items-center gap-3 sm:gap-6">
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
                <button type="button" id="nav-sections-btn" ref={sectionsButtonRef} onClick={() => setIsSectionsMenuOpen(!isSectionsMenuOpen)} className="inline-flex items-center justify-center h-10 w-10 -my-2 rounded-lg text-[#102A2E] hover:text-[#167D75] hover:bg-[#EFF7F3] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]" aria-label={isSectionsMenuOpen ? MENU_LABELS.close : MENU_LABELS.open} title={MENU_LABELS.title} aria-haspopup="true" aria-expanded={isSectionsMenuOpen} aria-controls="sections-dropdown">
                  {isSectionsMenuOpen
                    ? <X className="h-[22px] w-[22px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
                    : <Menu className="h-[22px] w-[22px] shrink-0" strokeWidth={2.2} aria-hidden="true" />}
                  <span className="sr-only">{MENU_LABELS.title}</span>
                </button>
                {isSectionsMenuOpen && (
                  <nav id="sections-dropdown" aria-label={MENU_LABELS.nav} className="absolute right-0 top-full mt-3 w-80 max-w-[calc(100vw-1rem)] max-h-[75vh] overflow-y-auto bg-white border border-[#E7ECEA] rounded-xl shadow-xl py-1 z-50">
                    {MENU_GROUPS.map((group) => {
                      const isOpen = openMenuGroup === group.heading;
                      return (
                        <div key={group.heading} className="border-b border-[#EFF3F1] last:border-b-0">
                          <button type="button" onClick={() => setOpenMenuGroup(isOpen ? null : group.heading)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-base font-bold text-[#102A2E] hover:text-[#167D75] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#167D75]">
                            <span>{group.heading}</span>
                            <span className="flex items-center gap-2 shrink-0">
                              <span className="text-[13px] font-semibold text-[#60706D]">{group.items.length}</span>
                              <ChevronDown className={`h-4 w-4 text-[#60706D] transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                            </span>
                          </button>
                          {isOpen && (
                            <div className="bg-[#F7F8F5] py-1">
                              {group.items.map((item) => (
                                <a key={item.href} href={item.href} onClick={() => setIsSectionsMenuOpen(false)} className="block px-5 py-2.5 text-[15px] leading-snug font-medium text-[#102A2E] hover:text-[#167D75]">{item.label}</a>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </nav>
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
