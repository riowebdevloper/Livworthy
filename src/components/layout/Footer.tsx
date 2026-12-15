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
  { href: '/salary-after-tax', label: 'Salary & Take-Home' },
  { href: '/cost-of-living', label: 'Cost of Living' },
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

const headingClass =
  'font-bold text-xs uppercase tracking-[0.18em] text-[#102A2E] mb-4';
const linkClass =
  'block min-h-[24px] py-1 text-sm text-[#60706D] hover:text-[#167D75] transition-colors';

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
    <footer id="livworthy-footer" data-testid="livworth-footer" className="bg-[#FFFFFF] border-t border-[#DCE3E0] mt-16 pt-12 pb-8 text-sm text-[#60706D]" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Mockup grid: Brand | Sections | Tools | Trust */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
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
              <LivWorthLogo size="sm" showTagline={true} />
            </button>
            <p className="text-sm leading-relaxed text-[#60706D] max-w-sm">
              {dict.footer.aboutDesc}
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

          {/* Sections */}
          <nav aria-label="Sections">
            <h3 className={headingClass}>Sections</h3>
            {SECTION_LINKS.map((item) => (
              <a key={item.href + item.label} href={item.href} className={linkClass}>
                {item.label}
              </a>
            ))}
          </nav>

          {/* Tools */}
          <nav aria-label="Tools">
            <h3 className={headingClass}>Tools</h3>
            {TOOL_LINKS.map((item) => (
              <a key={item.href + item.label} href={item.href} className={linkClass}>
                {item.label}
              </a>
            ))}
          </nav>

          {/* Trust — real page links (AdSense readiness: trust/legal pages
              must be reachable as pages, not only as modals) */}
          <nav aria-label="Trust">
            <h3 className={headingClass}>Trust</h3>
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
          </nav>
        </div>

        {/* Blog — proper heading block with latest posts (English pages only;
            complete-local-language rule keeps it off localised pages) */}
        {locale === 'en' && (
          <div className="border-t border-[#DCE3E0] mt-10 pt-8 pb-2">
            <h3 className={headingClass}>
              <a href="/blog" className="hover:text-[#167D75] transition-colors">
                {dict.nav.blog}
              </a>
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1 text-sm">
              {latestBlogPosts.map((post) => (
                <li key={post.slug}>
                  <a
                    href={`/blog/${post.slug}`}
                    className="block min-h-[24px] py-1 text-[#60706D] hover:text-[#167D75] transition-colors"
                    title={post.title}
                  >
                    <span className="line-clamp-2">{post.title}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="/blog"
              className="inline-flex items-center text-sm font-bold text-[#167D75] hover:underline min-h-[24px] py-1 mt-2"
            >
              All blog posts →
            </a>
          </div>
        )}

        {/* Popular city hubs — compact interlinked row */}
        <div className="border-t border-[#DCE3E0] mt-8 pt-6">
          <h3 className={`${headingClass} mb-3`}>{dict.footer.popularCityIncomeHubs}</h3>
          <div className="flex flex-wrap gap-2 text-xs">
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
                  className="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded-md border border-[#DCE3E0] text-[#334D4A] transition-colors flex items-center"
                  title={`${cityName}, ${countryName}`}
                >
                  <span>{cityName}</span>
                  <span className="text-[11px] text-[#60706D] ml-1">({countryName})</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Follow LivWorthy — mockup social row with named straight chips */}
        <div className="border-t border-[#DCE3E0] mt-8 pt-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <h3 className="font-bold text-xs uppercase tracking-[0.18em] leading-none text-[#102A2E] shrink-0">
              {dict.growth.followLivworthy}
            </h3>
            <nav aria-label={dict.growth.followLivworthy} className="flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.ariaLabel}
                  title={link.name}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-white hover:bg-[#DDF2EC] border border-[#DCE3E0] rounded-lg text-sm font-semibold text-[#102A2E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]"
                >
                  <BrandIcon brand={link.brand} className="w-4 h-4 shrink-0" />
                  <span>{link.name}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar — mockup: copyright left, verified-data line right */}
        <div className="border-t border-[#DCE3E0] mt-8 pt-6 flex flex-col gap-3 text-xs text-[#60706D]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p>© {new Date().getFullYear()} {dict.footer.copyright}</p>
            <p>{'Figures verified against official sources · 2027–28 data'}</p>
          </div>
          <nav aria-label={dict.footer.legalNavigationLabel} className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-2">
            <a href="/about" className="hover:underline hover:text-[#167D75]">{dict.footer.aboutLivworthy}</a>
            <span aria-hidden="true">·</span>
            <a href="/methodology" className="hover:underline hover:text-[#167D75]">{dict.nav.howItWorks}</a>
            <span aria-hidden="true">·</span>
            <a href="/sources" className="hover:underline hover:text-[#167D75]">{dict.nav.sources}</a>
            <span aria-hidden="true">·</span>
            <a href="/editorial-policy" className="hover:underline hover:text-[#167D75]">{dict.footer.editorialPolicy}</a>
            <span aria-hidden="true">·</span>
            <a href="/data-policy" className="hover:underline hover:text-[#167D75]">{dict.footer.dataPolicy}</a>
            <span aria-hidden="true">·</span>
            <a href="/corrections" className="hover:underline hover:text-[#167D75]">{dict.footer.corrections}</a>
            <span aria-hidden="true">·</span>
            <a href="/terms" className="hover:underline hover:text-[#167D75]">{dict.footer.terms}</a>
            <span aria-hidden="true">·</span>
            <a href="/privacy" className="hover:underline hover:text-[#167D75]">{dict.footer.privacy}</a>
            <span aria-hidden="true">·</span>
            <a href="/how-we-make-money" className="hover:underline hover:text-[#167D75]"> {'How We Make Money'}</a>
            <span aria-hidden="true">·</span>
            <a href="/cookie-policy" className="hover:underline hover:text-[#167D75]"> {'Cookie Policy'}</a>
            <span aria-hidden="true">·</span>
            <a href="/contact" className="hover:underline hover:text-[#167D75]">Contact</a>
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
