import React from 'react';
import { ShieldCheck, Database } from 'lucide-react';
import type { SimpleIcon } from 'simple-icons';
import { siYoutube, siInstagram, siFacebook, siPinterest, siTiktok, siReddit, siQuora, siX } from 'simple-icons';
import { LivWorthLogo } from '../ui/LivWorthBrand';
import { ActiveTab } from './Header';
import { BLOG_POSTS } from '../../data/blog-posts';
import { useI18n } from '../../context/I18nContext';
import {
  FEATURED_CITIES,
  getLocalizedCityDisplayName,
  getLocalizedCountryDisplayName,
} from '../../lib/i18n/locations';

interface SocialLink {
  name: string;
  url: string;
  ariaLabel: string;
  brand: SimpleIcon;
}

/** Official brand glyph (simple-icons path) in the brand's own colour. */
const BrandIcon: React.FC<{ brand: SimpleIcon; className?: string }> = ({ brand, className }) => (
  <svg viewBox="0 0 24 24" fill={`#${brand.hex}`} className={className} aria-hidden="true" focusable="false">
    <path d={brand.path} />
  </svg>
);

// LivWorthy social profiles — one line per platform, URLs verified.
// X is the founder's worker-persona account for LivWorthy (@JamesRio7y),
// confirmed by the user 4 Dec 2026 as the site's linkable X presence.
const SOCIAL_LINKS: SocialLink[] = [
  { name: 'YouTube', url: 'https://www.youtube.com/@livworthyglobal', ariaLabel: 'LivWorthy on YouTube (opens in a new tab)', brand: siYoutube },
  { name: 'Instagram', url: 'https://www.instagram.com/livworthyglobal', ariaLabel: 'LivWorthy on Instagram (opens in a new tab)', brand: siInstagram },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61595236532430', ariaLabel: 'LivWorthy on Facebook (opens in a new tab)', brand: siFacebook },
  { name: 'Pinterest', url: 'https://www.pinterest.com/livworthyglobal/', ariaLabel: 'LivWorthy on Pinterest (opens in a new tab)', brand: siPinterest },
  { name: 'TikTok', url: 'https://www.tiktok.com/@livworthyglobal', ariaLabel: 'LivWorthy on TikTok (opens in a new tab)', brand: siTiktok },
  { name: 'Reddit', url: 'https://www.reddit.com/user/livworthyglobal/', ariaLabel: 'LivWorthy on Reddit (opens in a new tab)', brand: siReddit },
  { name: 'Quora', url: 'https://www.quora.com/profile/Livworthyglobal', ariaLabel: 'LivWorthy on Quora (opens in a new tab)', brand: siQuora },
  { name: 'X', url: 'https://x.com/JamesRio7y', ariaLabel: 'LivWorthy on X (opens in a new tab)', brand: siX },
];

// Mockup footer columns (Nick, 14 Dec 2026): Brand | Sections | Tools | Trust,
// then BLOG heading block, Follow social row, bottom bar. Structure from the
// approved mockup; colour grading is the current live minimal/clean palette
// only — no mockup navy/teal/gold.
// Every content section lives here in the footer (and the header
// "Guides by Topic" menu) — homepage declutter, Nick 15 Dec 2026:
// sections are side/footer, not a card wall in the homepage main flow.
const SECTION_LINKS = [
  { href: '/salary', label: 'Salary & Take-Home' },
  { href: '/salary-vs-city', label: 'Cost of Living' },
  { href: '/rent', label: 'Rent & Housing' },
  { href: '/jobs', label: 'Jobs & Career' },
  { href: '/business', label: 'Business' },
  { href: '/business-ideas', label: 'Business Ideas' },
  { href: '/tax', label: 'Tax' },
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
  { href: '/professions', label: 'Profession Salaries' },
  { href: '/life-stages', label: 'Money by Life Stage' },
];

const TOOL_LINKS = [
  { href: '/salary-after-tax', label: 'Salary After Tax' },
  { href: '/tools/budget-calculator', label: 'Budget Calculator' },
  { href: '/tools/rent-vs-buy-calculator', label: 'Rent vs Buy' },
  { href: '/tools/tax-comparison-tool', label: 'Tax Comparison' },
  { href: '/tools/currency-converter', label: 'Currency Converter' },
  { href: '/tools/mortgage-calculator', label: 'Mortgage Calculator' },
  { href: '/tools', label: 'All Calculators' },
  { href: '/printables', label: 'Free Printables' },
  { href: '/guides', label: 'City Salary Guides' },
];

interface FooterProps {
  onOpenEvidence: () => void;
  onOpenMethodology: () => void;
  onOpenCorrections?: () => void;
  onOpenDiagnostics?: () => void;
  onSelectTab?: (tab: ActiveTab) => void;
  onSelectGuide?: (slug: string) => void;
  onSelectCity?: (cityId: string) => void;
}

const summaryClass =
  'font-extrabold text-[13px] uppercase tracking-[0.18em] text-[#102A2E] mb-3 lg:mb-5 cursor-pointer list-none flex items-center justify-between gap-4 [&::-webkit-details-marker]:hidden';
const headingClass =
  'font-extrabold text-[13px] uppercase tracking-[0.18em] text-[#102A2E] mb-3 lg:mb-5';
const linkClass =
  'block py-[3px] lg:py-[5px] text-[13px] lg:text-sm leading-snug text-[#60706D] hover:text-[#167D75] transition-colors';

export const Footer: React.FC<FooterProps> = ({
  onOpenEvidence,
  onOpenMethodology,
  onOpenCorrections,
  onSelectTab,
  onSelectCity,
}) => {
  const { locale, dict, isRtl } = useI18n();
  const latestBlogPosts = [...BLOG_POSTS]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="livworthy-footer" data-testid="livworth-footer" className="bg-white border-t border-[#E7ECEA] mt-16 lg:mt-24 pt-10 lg:pt-14 pb-8 lg:pb-10 text-sm text-[#60706D]" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-[920px] lg:max-w-[1100px] mx-auto px-4 sm:px-7">

        {/* Mockup grid: Brand | Sections | Tools | Trust */}
        <div className="grid grid-cols-2 lg:grid-cols-[0.8fr_1.6fr_1.4fr] gap-x-8 gap-y-8 lg:gap-y-12 lg:gap-x-12">
          {/* Brand */}
          <div className="space-y-4 col-span-2 lg:col-span-3 max-w-xl">
            <button
              type="button"
              onClick={() => {
                onSelectTab?.('salary-worth');
                scrollToTop();
              }}
              className="text-left group cursor-pointer"
              title={dict.accessibility.footerHomeTitle}
              aria-label={dict.accessibility.footerHomeTitle}
            >
              <LivWorthLogo
                size="lg"
                showTagline={true}
                tagline={locale === 'en' ? 'Know what your income is really worth.' : dict.common.tagline}
                secondaryTagline={locale === 'en' ? 'Live Better. Learn Smarter.' : undefined}
              />
            </button>
            <p className="text-sm leading-relaxed text-[#60706D] max-w-sm">
              {dict.footer.aboutDesc}
            </p>
            <p className="text-[15px]">
              <a href="mailto:hello@livworthy.com" className="inline-block py-1 font-semibold text-[#167D75] break-all hover:underline">hello@livworthy.com</a>
            </p>
            <div className="space-y-1.5 text-xs pt-1">
              <button
                type="button"
                id="footer-evidence-btn"
                onClick={onOpenEvidence}
                className="flex items-center text-[#167D75] hover:text-[#0D524D] font-medium transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 mr-1.5 shrink-0" />
                <span>{dict.footer.tier1DataPriority}</span>
              </button>
              <button
                type="button"
                id="footer-methodology-btn"
                onClick={onOpenMethodology}
                className="flex items-center text-[#60706D] hover:text-[#102A2E] transition-colors"
              >
                <Database className="w-3.5 h-3.5 mr-1.5 shrink-0" />
                <span>IRS · HMRC · CRA · ATO · EStG · FTA</span>
              </button>
            </div>
          </div>

          {/* Tools */}
          <nav aria-label="Tools" className="col-span-2 lg:col-span-1">
            <h3 className={headingClass}>Tools</h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-x-6">
            {TOOL_LINKS.map((item) => (
              <a key={item.href + item.label} href={item.href} className={linkClass}>
                {item.label}
              </a>
            ))}
            </div>
          </nav>

          {/* Sections */}
          <details aria-label="Sections" className="col-span-2 lg:col-span-1 group lw-footer-group">
            <summary className={summaryClass}><span>Sections</span><span aria-hidden="true" className="text-base leading-none group-open:rotate-45 transition-transform lg:hidden">+</span></summary>
            <div className="hidden group-open:grid lg:grid grid-cols-2 gap-x-6">
            {SECTION_LINKS.map((item) => (
              <a key={item.href + item.label} href={item.href} className={linkClass}>
                {item.label}
              </a>
            ))}
            </div>
          </details>


          {/* Trust — real page links (AdSense readiness: trust/legal pages
              must be reachable as pages, not only as modals) */}
          <details aria-label="Trust" className="col-span-2 lg:col-span-1 group lw-footer-group">
            <summary className={summaryClass}><span>Trust</span><span aria-hidden="true" className="text-base leading-none group-open:rotate-45 transition-transform lg:hidden">+</span></summary>
            <div className="hidden group-open:grid lg:grid grid-cols-2 gap-x-6">
            <a href="/about" className={linkClass}>{dict.footer.aboutLivworthy}</a>
            <a href="/methodology" className={linkClass}>{dict.nav.howItWorks}</a>
            <a href="/sources" className={linkClass}>{dict.nav.sources}</a>
            <a href="/editorial-policy" className={linkClass}>{dict.footer.editorialPolicy}</a>
            <a href="/corrections" className={linkClass}>{dict.footer.corrections}</a>
            <a href="/how-we-make-money" className={linkClass}> {'How We Make Money'}</a>
            <a href="/privacy" className={linkClass}>{dict.footer.privacy}</a>
            <a href="/terms" className={linkClass}>{dict.footer.terms}</a>
            <a href="/cookie-policy" className={linkClass}> {'Cookie Policy'}</a>
            <a href="/contact" className={linkClass}>Contact</a>
            <a href="/founder" className={linkClass}>{'Founder — Nick Rio'}</a>
            <a href="/authors" className={linkClass}>{'Editorial Team'}</a>
            <a href="/reports" className={linkClass}> {'Empirical Reports'}</a>
            <a href="/glossary" className={linkClass}> {'Finance Glossary'}</a>
            <a href="/search" className={linkClass}> {'Search LivWorthy'}</a>
            <a href="/archive" className={linkClass}> {'Archive — Previous Years'}</a>
            </div>
          </details>
        </div>

        {/* Blog — proper heading block with latest posts (English pages only;
            complete-local-language rule keeps it off localised pages) */}
        {locale === 'en' && (
          <details className="mt-8 lg:mt-14 group lw-footer-group">
            <summary className={summaryClass}><span>{dict.nav.blog}</span><span aria-hidden="true" className="text-base leading-none group-open:rotate-45 transition-transform lg:hidden">+</span></summary>
            <ul className="hidden group-open:grid lg:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2 lg:gap-y-3 text-[13px] lg:text-sm">
              {latestBlogPosts.map((post) => (
                <li key={post.slug}>
                  <a
                    href={`/blog/${post.slug}`}
                    className="block leading-snug text-[#60706D] hover:text-[#167D75] transition-colors"
                    title={post.title}
                  >
                    <span className="line-clamp-2">{post.title}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="/blog"
              className="hidden group-open:inline-flex lg:inline-flex items-center text-sm font-bold text-[#167D75] hover:underline min-h-[24px] py-1 mt-2"
            >
              All blog posts →
            </a>
          </details>
        )}

        {/* Popular city hubs — compact interlinked row */}
        <details className="mt-8 lg:mt-14 group lw-footer-group">
          <summary className={summaryClass}><span>{dict.footer.popularCityIncomeHubs}</span><span aria-hidden="true" className="text-base leading-none group-open:rotate-45 transition-transform lg:hidden">+</span></summary>
          <div className="hidden group-open:flex lg:flex flex-wrap gap-x-5 gap-y-2 text-[13px] lg:text-sm">
            {FEATURED_CITIES.map((c) => {
              const cityName = getLocalizedCityDisplayName(c.id, locale);
              const countryName = getLocalizedCountryDisplayName(c.countryId, locale);
              return (
                <a
                  key={c.id}
                  href={`/cities/${c.id}`}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                    e.preventDefault();
                    if (onSelectCity) {
                      onSelectCity(c.id);
                    } else {
                      onSelectTab?.('salary-worth');
                    }
                    scrollToTop();
                  }}
                  className="text-[#334D4A] hover:text-[#167D75] transition-colors"
                  title={`${cityName}, ${countryName}`}
                >
                  <span>{cityName}</span>
                  <span className="text-xs text-[#60706D] ml-1">({countryName})</span>
                </a>
              );
            })}
          </div>
        </details>

        {/* Follow LivWorthy — icon-only social row (Nick, 21 Dec 2026: naam hata kar sirf logo) */}
        <div className="mt-8 lg:mt-14">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <h3 className="font-extrabold text-[13px] uppercase tracking-[0.18em] leading-none text-[#102A2E] shrink-0">
              {dict.growth.followLivworthy}
            </h3>
            <nav aria-label={dict.growth.followLivworthy} className="flex flex-wrap items-center gap-x-2 gap-y-2">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.ariaLabel}
                  title={link.name}
                  className="inline-flex items-center justify-center w-10 h-10 hover:opacity-70 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]"
                >
                  <BrandIcon brand={link.brand} className="w-6 h-6 shrink-0" />
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar — mockup: copyright left, verified-data line right */}
        <div className="border-t border-[#E7ECEA] mt-8 lg:mt-14 pt-6 flex flex-col gap-3 text-xs text-[#60706D]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p>© {new Date().getFullYear()} {dict.footer.copyright}</p>
            <p>{'Figures verified against official sources · 2027–28 data'}</p>
          </div>
          <nav aria-label={dict.footer.legalNavigationLabel} className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <a href="/data-policy" className="hover:underline hover:text-[#167D75]">{dict.footer.dataPolicy}</a>
            <span aria-hidden="true">·</span>
            <button
              id="footer-cookie-preferences"
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('livworthy:open-cookie-preferences'))}
              className="hover:underline hover:text-[#167D75] text-xs text-[#60706D] cursor-pointer"
            >
              Cookie Preferences
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
};
