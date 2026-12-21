import fs from 'fs';
import path from 'path';
import { COUNTRIES, CITIES, REGIONS, TAX_JURISDICTIONS } from '../src/data/locations';
import { POPULAR_GUIDES_LIST } from '../src/data/salary-guides';
import {
  PLATFORM_IDENTITY,
  CORE_GLOSSARY,
  AUTHORITATIVE_SOURCES,
  CORRECTIONS_LOG,
} from '../src/data/transparency';
import { CapabilityResolver } from '../src/engines/capabilities/capability-resolver';
import { LATEST_STATUTORY_TAX_YEAR } from '../src/engines/tax/tax-registry';
import { SEO_LANDING_PAGES } from '../src/data/seo-clusters';
import { SeoPageRenderer } from '../src/lib/seo-renderer';
import { createBlogPages } from './blog-pages';
import { BLOG_POSTS } from '../src/data/blog-posts';
import { createSectionPages } from './section-pages';
import { createAuthorPages, createFounderPage } from './author-pages';
import { AUTHORS } from '../src/data/authors';
import { createToolPages } from './tool-pages';
import { createProfessionPages } from './profession-pages';
import { CORE_FACETS, facetNavHtml } from './facet-nav';
import { PROFESSIONS } from '../src/data/professions';
import { createAdoptPages, newsletterBlock } from './adopt-pages';
import { createPrintablePages } from './printable-pages';
import {
  renderStaticHeaderHtml,
  renderLocalizedFooterHtml,
  renderAnimationAssets,
  socialIconUse,
} from './site-chrome';
import { wrapInArticleLayout, wrapArticleBody } from './article-rails';
import { TOOLS } from '../src/data/tools';
import { shareDownloadUi } from './share-ui';
import { ALTERNATE_NAMES_LIGHT, KNOWS_ABOUT_LIGHT, SCHEMA_COUNTS } from './schema-coverage';
import { divideSchema } from './schema-division';
import { CONTENT_SECTIONS } from '../src/data/sections';
import { NEWS_ITEMS } from '../src/data/news-items';
import { createLocalizedLongFormPages } from './localized-long-form-pages';
import { createLocalizedToolPages, CORE_TOOL_SLUGS } from './localized-tool-pages';
import { LONG_FORM_LOCALES } from '../src/lib/i18n/long-form';
import { TIER_1_LOCALES } from '../src/lib/i18n';
import {
  createRelocationPages,
  createJobOfferAuthorityPage,
  createCoveragePage,
  createLocalizedPages,
  createEmpiricalReportsPages,
} from './seo-generators-content';
import { FEATURED_IMAGES, type FeaturedImage } from '../src/data/featured-images';
import { VERIFIED_CITY_EDITORIAL, renderCityEditorialHtml } from '../src/data/city-editorial';
import { cityAfterTaxFaqSchema } from '../src/data/city-after-tax';
import { VERIFIED_COUNTRY_EDITORIAL, renderCountryEditorialHtml } from '../src/data/country-editorial';
import { VERIFIED_STATE_EDITORIAL, renderStateEditorialHtml, statePageQualityGate, computeStateWorkedExample } from '../src/data/state-editorial';
import {
  canBeIndexed,
  extractMeaningfulHtmlText,
  calculateEffectiveWordCount,
  extractCleanText,
} from '../src/lib/seo/page-quality-gate';

const BASE_URL = 'https://www.livworthy.com';

// Brand facts (Nick, confirmed): founded 2025, HQ New York, United States,
// founder Nick Rio. sameAs mirrors the verified footer social profiles.
const ORG_SAME_AS = [
  'https://www.youtube.com/@livworthyglobal',
  'https://www.instagram.com/livworthyglobal',
  'https://www.facebook.com/profile.php?id=61595236532430',
  'https://www.pinterest.com/livworthyglobal/',
  'https://www.tiktok.com/@livworthyglobal',
  'https://www.reddit.com/user/livworthyglobal/',
  'https://www.quora.com/profile/Livworthyglobal',
  'https://x.com/JamesRio7y',
];
const ORG_CONTACT_POINTS = [
  { '@type': 'ContactPoint', email: 'contact@livworthy.com', contactType: 'customer support' },
  { '@type': 'ContactPoint', email: 'editorial@livworthy.com', contactType: 'editorial' },
  { '@type': 'ContactPoint', email: 'corrections@livworthy.com', contactType: 'data corrections' },
  { '@type': 'ContactPoint', email: 'privacy@livworthy.com', contactType: 'privacy' },
];
const ORG_IDENTITY = {
  founder: { '@type': 'Person', name: 'Nick Rio' },
  foundingDate: '2025',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'New York',
    addressRegion: 'NY',
    addressCountry: 'US',
  },
  sameAs: ORG_SAME_AS,
  contactPoint: ORG_CONTACT_POINTS,
};

interface SeoPage {
  relativePath: string; // e.g. 'countries/us/index.html'
  canonicalUrl: string; // e.g. 'https://www.livworthy.com/countries/us'
  featuredImage?: FeaturedImage; // per-page og:image; registry fallback in renderPageHtml
  title: string;
  description: string;
  robots: 'index, follow' | 'noindex, follow';
  bodyContent: string;
  structuredData: any;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: number;
  lang?: string;
  dir?: 'ltr' | 'rtl';
}

const COMPARISONS = [
  { slug: 'new-york-vs-london', cityAId: 'nyc', cityBId: 'london' },
  { slug: 'new-york-vs-dubai', cityAId: 'nyc', cityBId: 'dubai' },
  { slug: 'london-vs-dubai', cityAId: 'london', cityBId: 'dubai' },
  { slug: 'toronto-vs-vancouver', cityAId: 'toronto', cityBId: 'vancouver' },
  { slug: 'sydney-vs-melbourne', cityAId: 'sydney', cityBId: 'melbourne' },
  { slug: 'berlin-vs-munich', cityAId: 'berlin', cityBId: 'munich' },
  { slug: 'singapore-vs-dubai', cityAId: 'singapore', cityBId: 'dubai' },
  { slug: 'london-vs-berlin', cityAId: 'london', cityBId: 'berlin' },
  { slug: 'new-york-vs-toronto', cityAId: 'nyc', cityBId: 'toronto' },
  { slug: 'dubai-vs-riyadh', cityAId: 'dubai', cityBId: 'riyadh' },
];

const SEO_COMPARISON_KEYS: Record<string, string> = {
  'new-york-vs-london': 'compare-nyc-vs-london',
  'new-york-vs-dubai': 'compare-nyc-vs-dubai',
  'london-vs-dubai': 'compare-london-vs-dubai',
  'toronto-vs-vancouver': 'compare-toronto-vs-vancouver',
  'sydney-vs-melbourne': 'compare-sydney-vs-melbourne',
  'berlin-vs-munich': 'compare-berlin-vs-munich',
  'singapore-vs-dubai': 'compare-singapore-vs-dubai',
  'london-vs-berlin': 'compare-london-vs-berlin',
  'new-york-vs-toronto': 'compare-new-york-vs-toronto',
  'dubai-vs-riyadh': 'compare-dubai-vs-riyadh',
};

const CITY_CLUSTER_LINKS: Record<string, { title: string; url: string; badge: string }[]> = {
  nyc: [
    { title: 'Is $100K a Good Salary in NYC?', url: '/guides/nyc-100k', badge: 'Salary Guide' },
    { title: 'Is $150K a Good Salary in NYC?', url: '/guides/nyc-150k', badge: 'Salary Guide' },
    { title: 'NYC Salary After Tax Calculator', url: '/salary-after-tax?city=nyc', badge: 'Tax Engine' },
    { title: 'Salary Needed to Live in NYC', url: '/salary-needed?city=nyc', badge: 'Inverse Solver' },
    { title: 'Cost of Living in New York City', url: '/cost-of-living?city=nyc', badge: 'COL Benchmark' },
    { title: 'NYC vs London: Salary & Living Costs', url: '/compare/new-york-vs-london', badge: 'Comparison' },
    { title: 'NYC vs Dubai: Salary & Living Costs', url: '/compare/new-york-vs-dubai', badge: 'Comparison' },
    { title: 'NYC vs Toronto: Salary & Living Costs', url: '/compare/new-york-vs-toronto', badge: 'Comparison' },
  ],
  london: [
    { title: 'Is £75K a Good Salary in London?', url: '/guides/london-75k', badge: 'Salary Guide' },
    { title: 'Is £100K a Good Salary in London?', url: '/guides/london-100k', badge: 'Salary Guide' },
    { title: 'London Salary After Tax Calculator', url: '/salary-after-tax?city=london', badge: 'Tax Engine' },
    { title: 'Salary Needed to Live in London', url: '/salary-needed?city=london', badge: 'Inverse Solver' },
    { title: 'London vs Dubai: Salary & Living Costs', url: '/compare/london-vs-dubai', badge: 'Comparison' },
    { title: 'NYC vs London: Salary & Living Costs', url: '/compare/new-york-vs-london', badge: 'Comparison' },
    { title: 'London vs Berlin: Salary & Living Costs', url: '/compare/london-vs-berlin', badge: 'Comparison' },
  ],
  dubai: [
    { title: 'Is 300K AED a Good Salary in Dubai?', url: '/guides/dubai-300k', badge: 'Salary Guide' },
    { title: 'Dubai Salary After Tax Calculator', url: '/salary-after-tax?city=dubai', badge: 'Tax Engine' },
    { title: 'NYC vs Dubai: Salary & Living Costs', url: '/compare/new-york-vs-dubai', badge: 'Comparison' },
    { title: 'London vs Dubai: Salary & Living Costs', url: '/compare/london-vs-dubai', badge: 'Comparison' },
    { title: 'Dubai vs Riyadh: Salary & Living Costs', url: '/compare/dubai-vs-riyadh', badge: 'Comparison' },
  ],
  riyadh: [
    { title: 'Is SAR 300K a Good Salary in Riyadh?', url: '/guides/riyadh-300k', badge: 'Salary Guide' },
    { title: 'Is 300K AED a Good Salary in Dubai?', url: '/guides/dubai-300k', badge: 'Salary Guide' },
    { title: 'Dubai vs Riyadh: Salary & Living Costs', url: '/compare/dubai-vs-riyadh', badge: 'Comparison' },
    { title: 'Saudi Arabia Country Profile', url: '/countries/sa', badge: 'Country Profile' },
  ],
  abudhabi: [
    { title: 'Is 350K AED a Good Salary in Abu Dhabi?', url: '/guides/abudhabi-350k', badge: 'Salary Guide' },
    { title: 'Is 300K AED a Good Salary in Dubai?', url: '/guides/dubai-300k', badge: 'Salary Guide' },
    { title: 'United Arab Emirates Country Profile', url: '/countries/ae', badge: 'Country Profile' },
  ],
  toronto: [
    { title: 'Is CA$100K a Good Salary in Toronto?', url: '/guides/toronto-100k', badge: 'Salary Guide' },
    { title: 'NYC vs Toronto: Salary & Living Costs', url: '/compare/new-york-vs-toronto', badge: 'Comparison' },
    { title: 'Toronto vs Vancouver: Salary & Living Costs', url: '/compare/toronto-vs-vancouver', badge: 'Comparison' },
  ],
  sf: [
    { title: 'Is $150K a Good Salary in San Francisco?', url: '/guides/sf-150k', badge: 'Salary Guide' },
  ],
  austin: [
    { title: 'Is $100K a Good Salary in Austin?', url: '/guides/austin-100k', badge: 'Salary Guide' },
  ],
  sydney: [
    { title: 'Is A$120K a Good Salary in Sydney?', url: '/guides/sydney-120k', badge: 'Salary Guide' },
  ],
  berlin: [
    { title: 'Is €80K a Good Salary in Berlin?', url: '/guides/berlin-80k', badge: 'Salary Guide' },
    { title: 'London vs Berlin: Salary & Living Costs', url: '/compare/london-vs-berlin', badge: 'Comparison' },
  ],
  singapore: [
    { title: 'Is S$120K a Good Salary in Singapore?', url: '/guides/singapore-120k', badge: 'Salary Guide' },
  ],
  zurich: [
    { title: 'Is CHF 130K a Good Salary in Zurich?', url: '/guides/zurich-130k', badge: 'Salary Guide' },
    { title: 'Berlin to Zurich Relocation Guide', url: '/relocation/berlin-to-zurich', badge: 'Relocation' },
    { title: 'Global Salary Worth Index 2026', url: '/reports/global-salary-worth-index', badge: 'Empirical Study' },
    { title: 'Switzerland Country Profile', url: '/countries/ch', badge: 'Country Profile' },
  ],
  miami: [
    { title: 'Is $90K a Good Salary in Miami?', url: '/guides/miami-90k', badge: 'Salary Guide' },
    { title: 'Is $100K a Good Salary in Austin?', url: '/guides/austin-100k', badge: 'Salary Guide' },
    { title: 'Is $100K a Good Salary in NYC?', url: '/guides/nyc-100k', badge: 'Salary Guide' },
    { title: 'United States Country Profile', url: '/countries/us', badge: 'Country Profile' },
  ],
  vancouver: [
    { title: 'Is CA$100K a Good Salary in Vancouver?', url: '/guides/vancouver-100k', badge: 'Salary Guide' },
    { title: 'Toronto vs Vancouver: Salary & Living Costs', url: '/compare/toronto-vs-vancouver', badge: 'Comparison' },
    { title: 'Vancouver to Seattle Relocation Guide', url: '/relocation/vancouver-to-seattle', badge: 'Relocation' },
    { title: 'Canada Country Profile', url: '/countries/ca', badge: 'Country Profile' },
  ],
  melbourne: [
    { title: 'Is A$100K a Good Salary in Melbourne?', url: '/guides/melbourne-100k', badge: 'Salary Guide' },
    { title: 'Sydney vs Melbourne: Salary & Living Costs', url: '/compare/sydney-vs-melbourne', badge: 'Comparison' },
    { title: 'Australia Country Profile', url: '/countries/au', badge: 'Country Profile' },
  ],
  paris: [
    { title: 'Is €65K a Good Salary in Paris?', url: '/guides/paris-65k', badge: 'Salary Guide' },
    { title: 'Paris en français : salaire net et coût de la vie', url: '/fr/guides/paris-65k', badge: 'Guide en français' },
    { title: 'France Country Profile', url: '/countries/fr', badge: 'Country Profile' },
  ],
  amsterdam: [
    { title: 'Is €75K a Good Salary in Amsterdam?', url: '/guides/amsterdam-75k', badge: 'Salary Guide' },
    { title: 'Amsterdam in het Nederlands: netto salaris uitgelegd', url: '/nl/guides/amsterdam-75k', badge: 'Nederlandse gids' },
  ],
  chicago: [
    { title: 'Is $100K a Good Salary in Chicago?', url: '/guides/chicago-100k', badge: 'Salary Guide' },
    { title: 'NYC vs Chicago Thinking: Compare Any Two Cities', url: '/compare', badge: 'Comparison' },
    { title: 'United States Country Profile', url: '/countries/us', badge: 'Country Profile' },
  ],
  seattle: [
    { title: 'Is $130K a Good Salary in Seattle?', url: '/guides/seattle-130k', badge: 'Salary Guide' },
    { title: 'Vancouver to Seattle Relocation Guide', url: '/relocation/vancouver-to-seattle', badge: 'Relocation' },
    { title: 'United States Country Profile', url: '/countries/us', badge: 'Country Profile' },
  ],
};

/**
 * Spoke -> related facet combinations for salary-by-city guides
 * (18 Dec 2026 facet batch): same city at another amount, same country
 * in another city, and the core facet hubs. Only combinations that
 * already exist as verified guides are linked — no doorway pages.
 */
function relatedGuideFacets(g: (typeof POPULAR_GUIDES_LIST)[number]): string {
  const cityName = CITIES[g.cityId]?.name || g.cityId;
  const sameCity = POPULAR_GUIDES_LIST.filter((o) => o.cityId === g.cityId && o.slug !== g.slug);
  const sameCountry = POPULAR_GUIDES_LIST.filter(
    (o) => o.countryId === g.countryId && o.cityId !== g.cityId,
  ).slice(0, 8);
  return `<div class="max-w-4xl mx-auto px-4">${facetNavHtml(`More salary combinations near ${cityName}`, [
    {
      label: 'Same city',
      links: [
        { label: `${cityName} city page`, href: `/cities/${g.cityId}` },
        ...sameCity.map((o) => ({
          label: `${cityName} ${o.currency} ${o.salaryMajor.toLocaleString()}`,
          href: `/guides/${o.slug}`,
        })),
      ],
    },
    {
      label: 'Same country',
      links: sameCountry.map((o) => ({
        label: `${CITIES[o.cityId]?.name || o.cityId} ${o.currency} ${o.salaryMajor.toLocaleString()}`,
        href: `/guides/${o.slug}`,
      })),
    },
    { label: 'By facet', links: CORE_FACETS },
  ])}</div>`;
}

export function runSeoGenerator() {
  const distDir = path.resolve('dist');
  const publicDir = path.resolve('public');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    console.error('[SEO Generator] dist/index.html not found. Run vite build first.');
    return;
  }

  const baseHtml = fs.readFileSync(templatePath, 'utf-8');

  // Read compiled CSS bundle to inline critical CSS directly into <style id="critical-css">
  const assetsDir = path.join(distDir, 'assets');
  let compiledCss = '';
  if (fs.existsSync(assetsDir)) {
    const cssFiles = fs.readdirSync(assetsDir).filter((f) => f.startsWith('index-') && f.endsWith('.css'));
    if (cssFiles.length > 0) {
      compiledCss = fs.readFileSync(path.join(assetsDir, cssFiles[0]), 'utf-8');
      console.log(`[SEO Generator] Found critical CSS asset: ${cssFiles[0]} (${compiledCss.length} bytes) to inline.`);
    }
  }

  const pages: SeoPage[] = [];

  // 1. Homepage Prerender Enhancements with Complete Structured Data Graph
  const homeStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        url: `${BASE_URL}/`,
        name: 'LivWorthy',
        alternateName: ALTERNATE_NAMES_LIGHT,
        knowsAbout: KNOWS_ABOUT_LIGHT,
        description: PLATFORM_IDENTITY.coreDefinition,
        publisher: { '@id': `${BASE_URL}/#organization` },
      },
      {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#organization`,
        name: 'LivWorthy',
        // Schema division (13 Dec 2026): homepage keeps only light
        // brand/entity identity; the full keyword list is divided by
        // topic across tool/guide/blog/city/section pages.
        alternateName: ALTERNATE_NAMES_LIGHT,
        knowsAbout: KNOWS_ABOUT_LIGHT,
        url: `${BASE_URL}/`,
        logo: `${BASE_URL}/logo.png`,
        description: PLATFORM_IDENTITY.coreDefinition,
        ...ORG_IDENTITY,
        publishingPrinciples: `${BASE_URL}/editorial-policy`,
        correctionsPolicy: `${BASE_URL}/corrections`,
      },
      {
        '@type': 'WebApplication',
        name: 'LivWorthy Income & Living Intelligence Engine',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All Modern Web Browsers',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'Dataset',
        '@id': `${BASE_URL}/#dataset`,
        name: 'LivWorthy Global Income, Tax & Cost of Living Benchmark Dataset',
        description:
          'Income and living-cost intelligence across 39 target markets, with statutory tax calculations available for supported jurisdictions, fair-market rent benchmarks, and essential goods expenditure models.',
        url: `${BASE_URL}/`,
        isAccessibleForFree: true,
        creator: {
          '@type': 'Organization',
          '@id': `${BASE_URL}/#organization`,
          name: 'LivWorthy',
          url: `${BASE_URL}/`,
          logo: `${BASE_URL}/logo.png`,
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${BASE_URL}/#organization`,
          name: 'LivWorthy',
          url: `${BASE_URL}/`,
          logo: `${BASE_URL}/logo.png`,
        },
        temporalCoverage: `2024/${LATEST_STATUTORY_TAX_YEAR}`,
        spatialCoverage: 'Global (39 Target Commercial Markets)',
      },
    ],
  };

  const homeHtmlBody = `
    <div class="min-h-screen flex flex-col bg-[#F7F8F5]">
      <header id="livworthy-header" data-testid="livworth-header" class="bg-[#FFFFFF] border-b border-[#DCE3E0] sticky top-0 z-40">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-16">
            <a href="/" id="header-logo-link" class="flex items-center space-x-3 group py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] focus-visible:ring-offset-2 rounded" aria-label="LivWorthy — Home" title="LivWorthy - Home">
              <picture>
                <source type="image/webp" srcset="/logo-300.webp 1x, /logo-600.webp 2x" />
                <img src="/logo-300.png" srcset="/logo-300.png 1x, /logo-600.png 2x" alt="LivWorthy" width="108" height="36" class="h-9 w-auto object-contain transition-transform group-hover:scale-[1.02]" style="aspect-ratio: 3 / 1;" loading="eager" decoding="async" />
              </picture>
              <span class="text-xs font-semibold uppercase tracking-wider text-[#167D75] border-l border-[#DCE3E0] pl-3 hidden sm:inline">Living Intelligence</span>
            </a>
            <nav aria-label="Site navigation" class="flex items-center space-x-2 sm:space-x-3">
              <a id="nav-how-it-works" href="/methodology" class="inline-flex items-center space-x-1.5 text-sm font-medium text-[#334D4A] hover:text-[#102A2E] px-3 py-1.5 rounded border border-[#DCE3E0] hover:bg-[#F7F8F5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]" aria-label="How It Works — Methodology">
                <span>How It Works</span>
              </a>
              <a id="nav-sources" href="/sources" class="inline-flex items-center space-x-1.5 text-sm font-medium text-[#334D4A] hover:text-[#102A2E] px-3 py-1.5 rounded border border-[#DCE3E0] hover:bg-[#F7F8F5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]" aria-label="Sources — Data & Evidence Registry">
                <span>Sources</span>
              </a>
              <a id="nav-reports" href="/reports" class="hidden sm:inline-flex items-center space-x-1.5 text-sm font-medium text-[#334D4A] hover:text-[#102A2E] px-3 py-1.5 rounded border border-[#DCE3E0] hover:bg-[#F7F8F5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]" aria-label="Empirical Reports — Global Research Studies">
                <span>Empirical Reports</span>
              </a>
              <a id="nav-guides" href="/guides" class="hidden md:inline-flex items-center space-x-1.5 text-sm font-medium text-[#334D4A] hover:text-[#102A2E] px-3 py-1.5 rounded border border-[#DCE3E0] hover:bg-[#F7F8F5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]" aria-label="City Guides — Salary Benchmarks">
                <span>Salary Guides</span>
              </a>
            </nav>
          </div>
          <nav aria-label="Calculator tabs" class="flex gap-1 sm:gap-1.5 overflow-x-auto lg:flex-wrap lg:overflow-visible py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-t border-[#F7F8F5] bg-white">
            <a href="/salary-worth" id="tab-salary-worth" class="px-2 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors flex items-center space-x-1.5 bg-[#102A2E] text-white shadow-sm">
              <span>Is My Salary Enough?</span>
            </a>
            <a href="/salary-needed" id="tab-salary-needed" class="px-2 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors flex items-center space-x-1.5 bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]">
              <span>How Much Should I Earn?</span>
            </a>
            <a href="/salary-after-tax" id="tab-salary-after-tax" class="px-2 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors flex items-center space-x-1.5 bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]">
              <span>Salary After Tax</span>
            </a>
            <a href="/cost-of-living" id="tab-cost-of-living" class="px-2 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors flex items-center space-x-1.5 bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]">
              <span>Cost of Living</span>
            </a>
            <a href="/compare" id="tab-compare" class="px-2 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors flex items-center space-x-1.5 bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]">
              <span>Compare Cities</span>
            </a>
            <a href="/job-offers" id="tab-job-offers" class="px-2 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors flex items-center space-x-1.5 bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]">
              <span>Compare Job Offers</span>
            </a>
            <a href="/budget-tracker" id="tab-budget-tracker" class="px-2 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors flex items-center space-x-1.5 bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]">
              <span>Budget Tracker</span>
            </a>
            <a href="/retirement-tracker" id="tab-retirement-tracker" class="px-2 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors flex items-center space-x-1.5 bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]">
              <span>Retirement Tracker</span>
            </a>
            <a href="/retire-abroad" id="tab-retire-abroad" class="px-2 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors flex items-center space-x-1.5 bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]">
              <span>Retire Abroad</span>
            </a>
            <a href="/guides/nyc-100k" id="tab-guides" class="px-2 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors flex items-center space-x-1.5 bg-white text-[#167D75] font-semibold hover:text-[#102A2E] hover:bg-[#F7F8F5]">
              <span>City Salary Guides</span>
            </a>
          </nav>
        </div>
      </header>

            <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section aria-label="Start from your life stage" class="mb-8">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="/life-stages#student" class="block bg-white border border-[#DCE3E0] p-5" style="border-top:4px solid #167D75"><h2 class="text-lg font-bold text-[#102A2E]">Student</h2><p class="text-sm text-[#60706D] mt-2">Study costs, student budgets and part-time pay, city by city.</p></a>
            <a href="/life-stages#first-job" class="block bg-white border border-[#DCE3E0] p-5" style="border-top:4px solid #102A2E"><h2 class="text-lg font-bold text-[#102A2E]">First Job</h2><p class="text-sm text-[#60706D] mt-2">Your first payslip explained — tax, rent and what you really keep.</p></a>
            <a href="/life-stages#family" class="block bg-white border border-[#DCE3E0] p-5" style="border-top:4px solid #0D524D"><h2 class="text-lg font-bold text-[#102A2E]">Family</h2><p class="text-sm text-[#60706D] mt-2">Household budgets, childcare costs and one-income planning.</p></a>
            <a href="/life-stages#retiree" class="block bg-white border border-[#DCE3E0] p-5" style="border-top:4px solid #60706D"><h2 class="text-lg font-bold text-[#102A2E]">Retiree</h2><p class="text-sm text-[#60706D] mt-2">Pensions, retirement income and where your money goes further.</p></a>
          </div>
        </section>
        <div id="salary-worth-view" class="space-y-8">
          <div class="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-6 sm:p-8 shadow-xs relative">
            <div class="max-w-2xl">
              <span class="text-xs font-bold tracking-wider text-[#167D75]">
                Global Income & Living Intelligence
              </span>
              <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] mt-1 tracking-tight">
                What is your salary really worth?
              </h1>
              <p class="text-sm sm:text-base text-[#60706D] mt-2 leading-relaxed">
                Enter your salary and city to see how much you could take home, spend and save.
              </p>
              <p class="text-xs text-[#167D75] mt-1 font-medium">
                See if your salary covers living costs and allows you to save in your chosen city.
              </p>
            </div>

            <div class="mt-5 flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
              <span class="text-xs font-semibold text-[#60706D] whitespace-nowrap flex items-center space-x-1">
                <span>Popular Scenarios:</span>
              </span>
              <div class="flex items-center space-x-1.5">
                <span class="text-xs px-2.5 py-1 rounded-none whitespace-nowrap border bg-[#102A2E] text-white border-[#102A2E]">NYC $100k Single</span>
                <span class="text-xs px-2.5 py-1 rounded-none whitespace-nowrap border bg-[#F7F8F5] text-[#102A2E] border-[#DCE3E0]">London £60k Single</span>
                <span class="text-xs px-2.5 py-1 rounded-none whitespace-nowrap border bg-[#F7F8F5] text-[#102A2E] border-[#DCE3E0]">SF $150k Single</span>
                <span class="text-xs px-2.5 py-1 rounded-none whitespace-nowrap border bg-[#F7F8F5] text-[#102A2E] border-[#DCE3E0]">Toronto $90k Single</span>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 mt-6 pt-6 border-t border-[#F7F8F5]">
              <div class="sm:col-span-5">
                <label for="hero-location-select" class="block text-xs font-semibold text-[#102A2E] mb-1.5 uppercase tracking-wider">
                  1. Choose City / Location
                </label>
                <div class="relative">
                  <select id="hero-location-select" aria-label="1. Choose City / Location" class="block w-full rounded-xl border border-[#DCE3E0] bg-[#FFFFFF] px-3.5 py-3 text-base sm:text-lg font-bold text-[#102A2E]">
                    <option value="nyc">New York City (US)</option>
                  </select>
                </div>
              </div>

              <div class="sm:col-span-5">
                <div>
                  <label for="hero-annual-salary-input" class="block text-xs font-semibold text-[#102A2E] mb-1.5 uppercase tracking-wider">
                    2. Annual Salary
                  </label>
                  <div class="relative rounded-xl shadow-xs">
                    <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                      <span class="text-base sm:text-lg font-bold text-[#60706D]">$</span>
                    </div>
                    <input type="text" id="hero-annual-salary-input" aria-label="2. Annual Salary" class="block w-full rounded-xl border border-[#DCE3E0] bg-[#FFFFFF] pl-8 pr-12 py-3 text-base sm:text-lg font-bold text-[#102A2E]" value="100,000" />
                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5">
                      <span class="text-xs font-bold text-[#60706D]">USD</span>
                    </div>
                  </div>
                  <p class="mt-1 text-xs text-[#60706D]">Pre-tax compensation (base salary).</p>
                </div>
              </div>

              <div class="sm:col-span-2 flex flex-col">
                <span class="hidden sm:block text-xs font-semibold mb-1.5 uppercase tracking-wider invisible select-none" aria-hidden="true">
                  Action
                </span>
                <button id="btn-calculate" type="button" class="w-full h-[52px] bg-[#102A2E] text-white font-bold rounded-xl flex items-center justify-center space-x-1.5">
                  <span>Calculate</span>
                </button>
              </div>
            </div>
          </div>

          <div id="result-summary-card" class="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] shadow-xs overflow-hidden transition-all">
            <div class="bg-[#F7F8F5] p-4 sm:px-6 sm:py-4 border-b border-[#DCE3E0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <div>
                  <div class="flex items-center space-x-2">
                    <h2 class="font-bold text-base text-[#102A2E]">New York City Living Worth Result</h2>
                    <span class="text-xs font-semibold bg-[#DDF2EC] text-[#0D625B] px-2 py-0.5 rounded-none">SINGLE</span>
                  </div>
                  <p class="text-xs text-[#60706D] mt-0.5">Based on verified 2026 tax tables · <a href="/methodology" class="text-[#167D75] font-semibold hover:underline">How we calculate</a></p>
                </div>
                <div class="inline-flex rounded-lg border border-[#DCE3E0] p-0.5 bg-[#FFFFFF] shrink-0 self-start sm:self-center">
                  <button id="period-annual-btn" type="button" class="px-3 py-1 text-xs font-semibold rounded-md bg-[#102A2E] text-white">Annual</button>
                  <button id="period-monthly-btn" type="button" class="px-3 py-1 text-xs font-semibold rounded-md text-[#60706D]">Monthly</button>
                </div>
              </div>
            </div>

            <div class="p-4 sm:p-8 space-y-6">
              <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between py-2 border-b border-[#F7F8F5] gap-1">
                <div>
                  <div class="font-bold text-sm text-[#102A2E]">Gross Compensation</div>
                  <div class="text-xs text-[#60706D]">Stated total cash salary</div>
                </div>
                <div class="text-2xl sm:text-3xl font-extrabold text-[#102A2E]">$100,000<span class="text-sm font-medium text-[#60706D]">/yr</span></div>
              </div>

              <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between py-2 border-b border-[#F7F8F5] gap-1">
                <div>
                  <div class="font-bold text-sm text-[#167D75]">Estimated Take-Home <span class="text-xs text-[#60706D] font-normal">(29.3% total tax &amp; FICA)</span></div>
                  <div class="text-xs text-[#60706D]">After federal, state, local resident taxes &amp; social contributions</div>
                </div>
                <div class="text-2xl sm:text-3xl font-extrabold text-[#167D75]">$70,734<span class="text-sm font-medium text-[#60706D]">/yr</span></div>
              </div>

              <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between py-2 border-b border-[#F7F8F5] gap-1">
                <div>
                  <div class="font-bold text-sm text-[#60706D]">Estimated Living Costs</div>
                  <div class="text-xs text-[#60706D]">Housing (ONE BEDROOM), food, utilities, transit &amp; healthcare</div>
                </div>
                <div class="text-2xl sm:text-3xl font-extrabold text-[#60706D]">−$50,960<span class="text-sm font-medium text-[#60706D]">/yr</span></div>
              </div>

              <div class="bg-[#F7F8F5] rounded-xl p-4 sm:p-5 border border-[#DCE3E0]">
                <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 sm:gap-4">
                  <div class="min-w-0 flex-1">
                    <span class="text-sm font-bold uppercase tracking-wider text-[#102A2E]">Money Left After Expenses</span>
                    <p class="text-xs text-[#60706D] mt-1 max-w-md leading-relaxed">Money you actually keep each year after taxes and estimated living costs — available for savings, investments, or discretionary spending.</p>
                  </div>
                  <div class="text-left sm:text-right shrink-0">
                    <span class="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#167D75]">+$19,919</span>
                    <span class="text-sm font-bold text-[#60706D] block mt-0.5">+$1,573 / month</span>
                  </div>
                </div>
              </div>

              <div class="space-y-2 pt-2">
                <div class="flex justify-between text-xs font-semibold text-[#102A2E]">
                  <span>Where your salary goes:</span>
                  <span class="text-[#167D75]">Savings: 20% (of gross)</span>
                </div>
                <div class="h-4 w-full rounded-none bg-[#E5EAE8] overflow-hidden flex shadow-inner">
                  <div style="width: 29%;" class="bg-red-500 h-full" title="Taxes & Deductions: 29%"></div>
                  <div style="width: 32%;" class="bg-blue-600 h-full" title="Housing: 32%"></div>
                  <div style="width: 19%;" class="bg-amber-500 h-full" title="Living Essentials: 19%"></div>
                  <div style="width: 20%;" class="bg-[#167D75] h-full" title="Remaining Surplus: 20% (of gross)"></div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div class="flex flex-wrap items-center gap-2">
                <button id="btn-toggle-tax-breakdown" type="button" class="inline-flex items-center justify-center space-x-1.5 text-xs font-semibold px-3 py-2 sm:py-1.5 rounded-lg border border-[#DCE3E0] text-[#102A2E] hover:bg-[#F7F8F5]">
                  <span>See tax breakdown</span>
                </button>
                <button id="btn-toggle-col-breakdown" type="button" class="inline-flex items-center justify-center space-x-1.5 text-xs font-semibold px-3 py-2 sm:py-1.5 rounded-lg border border-[#DCE3E0] text-[#102A2E] hover:bg-[#F7F8F5]">
                  <span>See living-cost breakdown</span>
                </button>
                <button id="btn-toggle-methodology-summary" type="button" class="inline-flex items-center justify-center space-x-1.5 text-xs font-semibold px-3 py-2 sm:py-1.5 rounded-lg border border-[#DCE3E0] text-[#102A2E] hover:bg-[#F7F8F5]">
                  <span>How was this calculated?</span>
                </button>
                <button id="btn-open-evidence" type="button" class="inline-flex items-center justify-center space-x-1.5 text-xs font-semibold px-3 py-2 sm:py-1.5 rounded-lg border border-[#DCE3E0] text-[#102A2E] hover:bg-[#F7F8F5]">
                  <span>View data sources</span>
                </button>
            </div>
          </div>

          <!-- Featured Flagship City Salary & Living Analysis Guides -->
          <section class="mt-10">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
              <div>
                <span class="text-xs font-bold uppercase tracking-wider text-[#167D75]">Editorial Guides & City Benchmarks</span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-[#102A2E] mt-1 tracking-tight">Flagship Metropolitan Salary Guides</h2>
              </div>
              <a href="/guides" class="text-xs sm:text-sm font-semibold text-[#167D75] hover:text-[#0D524D] hover:underline flex items-center">
                Browse all 32 comprehensive city salary guides →
              </a>
            </div>

            <div class="lw-fluid-grid">
              <article class="bg-white rounded-xl border border-[#DCE3E0] p-5 shadow-xs hover:border-[#167D75] transition-all">
                <span class="text-[11px] font-bold text-[#167D75] uppercase tracking-wider">New York City · US</span>
                <h3 class="text-base font-bold text-[#102A2E] mt-1">
                  <a href="/guides/nyc-100k" class="hover:text-[#167D75]">Is $100,000 a Good Salary in New York City?</a>
                </h3>
                <p class="text-xs text-[#60706D] mt-2 leading-relaxed">
                  Full tax withholding breakdown across IRS federal, NY state, and NYC resident taxes, combined with five-borough median rent and monthly savings margins.
                </p>
                <div class="mt-4 pt-3 border-t border-[#F7F8F5] flex items-center justify-between text-xs font-medium text-[#102A2E]">
                  <span>29.3% Total Tax Drag</span>
                  <a href="/guides/nyc-100k" class="font-bold text-[#167D75] hover:underline">Read Guide →</a>
                </div>
              </article>

              <article class="bg-white rounded-xl border border-[#DCE3E0] p-5 shadow-xs hover:border-[#167D75] transition-all">
                <span class="text-[11px] font-bold text-[#167D75] uppercase tracking-wider">London · United Kingdom</span>
                <h3 class="text-base font-bold text-[#102A2E] mt-1">
                  <a href="/guides/london-75k" class="hover:text-[#167D75]">Is £75,000 a Good Salary in London?</a>
                </h3>
                <p class="text-xs text-[#60706D] mt-2 leading-relaxed">
                  HMRC PAYE brackets, National Insurance contributions, TfL Zone 1-4 commuting passes, council tax bands, and outer-borough flat rental benchmarks.
                </p>
                <div class="mt-4 pt-3 border-t border-[#F7F8F5] flex items-center justify-between text-xs font-medium text-[#102A2E]">
                  <span>£4,505 Net Monthly</span>
                  <a href="/guides/london-75k" class="font-bold text-[#167D75] hover:underline">Read Guide →</a>
                </div>
              </article>

              <article class="bg-white rounded-xl border border-[#DCE3E0] p-5 shadow-xs hover:border-[#167D75] transition-all">
                <span class="text-[11px] font-bold text-[#167D75] uppercase tracking-wider">Berlin · Germany</span>
                <h3 class="text-base font-bold text-[#102A2E] mt-1">
                  <a href="/guides/berlin-80k" class="hover:text-[#167D75]">Is €80,000 a Good Salary in Berlin?</a>
                </h3>
                <p class="text-xs text-[#60706D] mt-2 leading-relaxed">
                  Steuerklasse 1 progressive rates, Solidaritätszuschlag, statutory public health insurance (GKV), warm vs cold rent differences, and BVG transit costs.
                </p>
                <div class="mt-4 pt-3 border-t border-[#F7F8F5] flex items-center justify-between text-xs font-medium text-[#102A2E]">
                  <span>€4,004 Net Monthly</span>
                  <a href="/guides/berlin-80k" class="font-bold text-[#167D75] hover:underline">Read Guide →</a>
                </div>
              </article>

              <article class="bg-white rounded-xl border border-[#DCE3E0] p-5 shadow-xs hover:border-[#167D75] transition-all">
                <span class="text-[11px] font-bold text-[#167D75] uppercase tracking-wider">Dubai · United Arab Emirates</span>
                <h3 class="text-base font-bold text-[#102A2E] mt-1">
                  <a href="/guides/dubai-300k" class="hover:text-[#167D75]">Is 300,000 AED a Good Salary in Dubai?</a>
                </h3>
                <p class="text-xs text-[#60706D] mt-2 leading-relaxed">
                  Analyzing zero personal income tax reality alongside 5% Dubai municipality housing fees, DEWA cooling tariffs, and international healthcare premiums.
                </p>
                <div class="mt-4 pt-3 border-t border-[#F7F8F5] flex items-center justify-between text-xs font-medium text-[#102A2E]">
                  <span>25,000 AED / Month</span>
                  <a href="/guides/dubai-300k" class="font-bold text-[#167D75] hover:underline">Read Guide →</a>
                </div>
              </article>

              <article class="bg-white rounded-xl border border-[#DCE3E0] p-5 shadow-xs hover:border-[#167D75] transition-all">
                <span class="text-[11px] font-bold text-[#167D75] uppercase tracking-wider">Toronto · Canada</span>
                <h3 class="text-base font-bold text-[#102A2E] mt-1">
                  <a href="/guides/toronto-100k" class="hover:text-[#167D75]">Is CA$100,000 a Good Salary in Toronto?</a>
                </h3>
                <p class="text-xs text-[#60706D] mt-2 leading-relaxed">
                  Federal CRA brackets, Ontario provincial surtax, CPP and Employment Insurance annual maximums, and Greater Toronto Area 1-bedroom rental pressure.
                </p>
                <div class="mt-4 pt-3 border-t border-[#F7F8F5] flex items-center justify-between text-xs font-medium text-[#102A2E]">
                  <span>CA$6,184 Net Monthly</span>
                  <a href="/guides/toronto-100k" class="font-bold text-[#167D75] hover:underline">Read Guide →</a>
                </div>
              </article>

              <article class="bg-white rounded-xl border border-[#DCE3E0] p-5 shadow-xs hover:border-[#167D75] transition-all">
                <span class="text-[11px] font-bold text-[#167D75] uppercase tracking-wider">Sydney · Australia</span>
                <h3 class="text-base font-bold text-[#102A2E] mt-1">
                  <a href="/guides/sydney-120k" class="hover:text-[#167D75]">Is A$120,000 a Good Salary in Sydney?</a>
                </h3>
                <p class="text-xs text-[#60706D] mt-2 leading-relaxed">
                  Australian Taxation Office (ATO) progressive brackets, 2% Medicare levy, mandatory employer Superannuation, and eastern suburbs median rental rates.
                </p>
                <div class="mt-4 pt-3 border-t border-[#F7F8F5] flex items-center justify-between text-xs font-medium text-[#102A2E]">
                  <span>A$7,590 Net Monthly</span>
                  <a href="/guides/sydney-120k" class="font-bold text-[#167D75] hover:underline">Read Guide →</a>
                </div>
              </article>
            </div>
          </section>

          ${renderHomeNewsBlogHtml()}

        </div>
      </main>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">${newsletterBlock()}</div>

      <footer id="livworthy-footer" data-testid="livworth-footer" class="bg-[#FFFFFF] border-t border-[#DCE3E0] mt-16 pt-12 pb-8 text-sm text-[#60706D]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div class="space-y-4">
              <a href="/" class="text-left group cursor-pointer inline-block" title="LivWorthy Home">
                <picture>
                  <source type="image/webp" srcset="/logo-300.webp 1x, /logo-600.webp 2x" />
                  <img src="/logo-300.png" srcset="/logo-300.png 1x, /logo-600.png 2x" alt="LivWorthy" width="108" height="36" class="h-9 w-auto object-contain" style="aspect-ratio: 3 / 1;" loading="eager" decoding="async" />
                </picture>
              </a>
              <p class="text-xs leading-relaxed text-[#60706D]">
                LivWorthy provides deterministic income and living intelligence across 39 international commercial markets, with statutory tax calculations available for supported jurisdictions, verified consumer price indexes, and official government statistics.
              </p>
              <div class="space-y-1.5 text-xs pt-1">
                <a href="/sources" class="flex items-center text-[#167D75] hover:text-[#0D524D] font-medium transition-colors">
                  <span>Tier 1 Statutory Data Priority</span>
                </a>
                <a href="/methodology" class="flex items-center text-[#60706D] hover:text-[#102A2E] transition-colors">
                  <span>IRS · HMRC · CRA · ATO · EStG · FTA</span>
                </a>
              </div>
            </div>

            <div>
              <div class="font-bold text-xs uppercase tracking-[0.18em] text-[#102A2E] mb-4">Sections</div>
              <ul class="space-y-2 text-xs">
                <li><a href="/salary" class="block py-1 text-sm hover:text-[#167D75]">Salary &amp; Take-Home</a></li>
                <li><a href="/cost-of-living" class="block py-1 text-sm hover:text-[#167D75]">Cost of Living</a></li>
                <li><a href="/rent" class="block py-1 text-sm hover:text-[#167D75]">Rent &amp; Housing</a></li>
                <li><a href="/jobs" class="block py-1 text-sm hover:text-[#167D75]">Jobs &amp; Career</a></li>
                <li><a href="/business" class="block py-1 text-sm hover:text-[#167D75]">Business</a></li>
                <li><a href="/business-ideas" class="block py-1 text-sm hover:text-[#167D75]">Business Ideas</a></li>
                <li><a href="/tax" class="block py-1 text-sm hover:text-[#167D75]">Tax</a></li>
                <li><a href="/salary-vs-city" class="block py-1 text-sm hover:text-[#167D75]">Salary vs City</a></li>
                <li><a href="/budgeting" class="block py-1 text-sm hover:text-[#167D75]">Everyday Money &amp; Budgeting</a></li>
                <li><a href="/saving" class="block py-1 text-sm hover:text-[#167D75]">Saving &amp; Emergency Fund</a></li>
                <li><a href="/debt" class="block py-1 text-sm hover:text-[#167D75]">Debt, Loans &amp; Credit</a></li>
                <li><a href="/investing" class="block py-1 text-sm hover:text-[#167D75]">Investing Basics</a></li>
                <li><a href="/retirement" class="block py-1 text-sm hover:text-[#167D75]">Retirement &amp; Pension</a></li>
                <li><a href="/family" class="block py-1 text-sm hover:text-[#167D75]">Family &amp; Household Money</a></li>
                <li><a href="/travel" class="block py-1 text-sm hover:text-[#167D75]">Travel &amp; Relocation Money</a></li>
                <li><a href="/health" class="block py-1 text-sm hover:text-[#167D75]">Health &amp; Insurance Money</a></li>
                <li><a href="/education" class="block py-1 text-sm hover:text-[#167D75]">Education Money</a></li>
                <li><a href="/banking" class="block py-1 text-sm hover:text-[#167D75]">Banking &amp; Money Tools</a></li>
                <li><a href="/money-tips" class="block py-1 text-sm hover:text-[#167D75]">Money Tips &amp; Hacks</a></li>
                <li><a href="/earn-money-online" class="block py-1 text-sm hover:text-[#167D75]">Earn Money Online</a></li>
                <li><a href="/professions" class="block py-1 text-sm hover:text-[#167D75]">Profession Salaries</a></li>
                <li><a href="/life-stages" class="block py-1 text-sm hover:text-[#167D75]">Money by Life Stage</a></li>
              </ul>
            </div>

            <div>
              <div class="font-bold text-xs uppercase tracking-[0.18em] text-[#102A2E] mb-4">Tools</div>
              <ul class="space-y-1 text-xs">
                <li><a href="/salary-after-tax" class="block py-1 text-sm hover:text-[#167D75]">Salary After Tax</a></li>
                <li><a href="/tools/budget-calculator" class="block py-1 text-sm hover:text-[#167D75]">Budget Calculator</a></li>
                <li><a href="/tools/rent-vs-buy-calculator" class="block py-1 text-sm hover:text-[#167D75]">Rent vs Buy</a></li>
                <li><a href="/tools/tax-comparison-tool" class="block py-1 text-sm hover:text-[#167D75]">Tax Comparison</a></li>
                <li><a href="/tools/currency-converter" class="block py-1 text-sm hover:text-[#167D75]">Currency Converter</a></li>
                <li><a href="/tools/mortgage-calculator" class="block py-1 text-sm hover:text-[#167D75]">Mortgage Calculator</a></li>
                <li><a href="/tools" class="block py-1 text-sm hover:text-[#167D75]">All Calculators</a></li>
                <li><a href="/guides" class="block py-1 text-sm hover:text-[#167D75]">City Salary Guides</a></li>
              </ul>
            </div>

            <div>
              <div class="font-bold text-xs uppercase tracking-[0.18em] text-[#102A2E] mb-4">Trust</div>
              <ul class="space-y-1 text-xs">
                <li><a href="/methodology" class="min-h-[24px] py-1 flex items-center hover:text-[#102A2E] underline">Calculation Methodology</a></li>
                <li><a href="/sources" class="min-h-[24px] py-1 flex items-center hover:text-[#102A2E] underline">Sources & Evidence Registry</a></li>
                <li><a href="/about" class="min-h-[24px] py-1 flex items-center hover:text-[#102A2E]">About LivWorthy</a></li>
                <li><a href="/founder" class="min-h-[24px] py-1 flex items-center hover:text-[#102A2E]">Founder — Nick Rio</a></li>
                <li><a href="/authors" class="min-h-[24px] py-1 flex items-center hover:text-[#102A2E]">Editorial Team</a></li>
                <li><a href="/editorial-policy" class="min-h-[24px] py-1 flex items-center hover:text-[#102A2E]">Editorial & Verification Policy</a></li>
                <li><a href="/data-policy" class="min-h-[44px] sm:min-h-[24px] py-2 sm:py-1 flex items-center hover:text-[#102A2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Data Policy</a></li>
                <li><a href="/corrections" class="min-h-[44px] sm:min-h-[24px] py-2 sm:py-1 flex items-center hover:text-[#102A2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Corrections</a></li>
                <li><a href="/how-we-make-money" class="min-h-[44px] sm:min-h-[24px] py-2 sm:py-1 flex items-center hover:text-[#102A2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">How We Make Money</a></li>
                <li><a href="/privacy" class="min-h-[44px] sm:min-h-[24px] py-2 sm:py-1 flex items-center hover:text-[#102A2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Privacy Policy</a></li>
                <li><a href="/terms" class="min-h-[44px] sm:min-h-[24px] py-2 sm:py-1 flex items-center hover:text-[#102A2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Terms</a></li>
                <li><a href="/cookie-policy" class="min-h-[44px] sm:min-h-[24px] py-2 sm:py-1 flex items-center hover:text-[#102A2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Cookie Policy</a></li>
                <li><a href="/contact" class="min-h-[44px] sm:min-h-[24px] py-2 sm:py-1 flex items-center hover:text-[#102A2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Contact</a></li>
                <li><a href="/reports" class="min-h-[44px] sm:min-h-[24px] py-2 sm:py-1 flex items-center hover:text-[#102A2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Empirical Reports</a></li>
                <li><a href="/glossary" class="min-h-[44px] sm:min-h-[24px] py-2 sm:py-1 flex items-center hover:text-[#102A2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Finance Glossary</a></li>
                <li><a href="/search" class="min-h-[44px] sm:min-h-[24px] py-2 sm:py-1 flex items-center hover:text-[#102A2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Search LivWorthy</a></li>
              </ul>
            </div>
          </div>

          ${renderFooterBlogHtml()}

          <div class="border-t border-[#F7F8F5] pt-6 pb-6">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span class="font-bold text-xs uppercase tracking-wider text-[#102A2E]">Popular City Income Hubs</span>
              <span class="text-[11px] text-[#60706D] font-medium">Explore city salary benchmarks</span>
            </div>
            <div class="flex flex-wrap gap-2 text-xs">
              <a href="/cities/nyc" class="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded border border-[#DCE3E0] text-[#334D4A] flex items-center">New York City (US)</a>
              <a href="/cities/sf" class="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded border border-[#DCE3E0] text-[#334D4A] flex items-center">San Francisco (US)</a>
              <a href="/cities/london" class="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded border border-[#DCE3E0] text-[#334D4A] flex items-center">London (UK)</a>
              <a href="/cities/dubai" class="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded border border-[#DCE3E0] text-[#334D4A] flex items-center">Dubai (UAE)</a>
              <a href="/cities/toronto" class="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded border border-[#DCE3E0] text-[#334D4A] flex items-center">Toronto (Canada)</a>
              <a href="/cities/sydney" class="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded border border-[#DCE3E0] text-[#334D4A] flex items-center">Sydney (Australia)</a>
              <a href="/cities/berlin" class="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded border border-[#DCE3E0] text-[#334D4A] flex items-center">Berlin (Germany)</a>
              <a href="/cities/singapore" class="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded border border-[#DCE3E0] text-[#334D4A] flex items-center">Singapore (Singapore)</a>
              <a href="/cities/tokyo" class="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded border border-[#DCE3E0] text-[#334D4A] flex items-center">Tokyo (Japan)</a>
              <a href="/cities/zurich" class="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded border border-[#DCE3E0] text-[#334D4A] flex items-center">Zurich (Switzerland)</a>
              <a href="/cities/dublin" class="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded border border-[#DCE3E0] text-[#334D4A] flex items-center">Dublin (Ireland)</a>
              <a href="/cities/mumbai" class="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded border border-[#DCE3E0] text-[#334D4A] flex items-center">Mumbai (India)</a>
            </div>
          </div>

          <div class="border-t border-[#DCE3E0] mt-8 pt-7">
            <div class="flex flex-col lg:flex-row lg:items-center gap-4">
              <h3 class="font-bold text-xs uppercase tracking-[0.18em] text-[#102A2E] shrink-0">Follow LivWorthy</h3>
              <nav aria-label="Follow LivWorthy" class="flex flex-wrap items-center gap-2.5">
                ${[
                  ['YouTube','https://www.youtube.com/@livworthyglobal'],
                  ['Instagram','https://www.instagram.com/livworthyglobal'],
                  ['Facebook','https://www.facebook.com/profile.php?id=61595236532430'],
                  ['Pinterest','https://www.pinterest.com/livworthyglobal/'],
                  ['TikTok','https://www.tiktok.com/@livworthyglobal'],
                  ['Reddit','https://www.reddit.com/user/livworthyglobal/'],
                  ['Quora','https://www.quora.com/profile/Livworthyglobal'],
                  ['X','https://x.com/JamesRio7y'],
                ].map(([n,u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-3.5 py-2.5 bg-white hover:bg-[#DDF2EC] border border-[#DCE3E0] text-sm font-semibold text-[#102A2E]">${n}</a>`).join('')}
              </nav>
            </div>
          </div>

          <div class="border-t border-[#DCE3E0] mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#60706D] gap-3">
            <p>© ${new Date().getFullYear()} LivWorthy. All rights reserved.</p>
            <p>Figures verified against official sources · 2027–28 data</p>
            <nav aria-label="Legal and policy links" class="flex flex-wrap items-center justify-center sm:justify-end gap-x-2 sm:gap-x-3 gap-y-2 text-xs">
              <a href="/about" class="inline-flex items-center min-h-[40px] sm:min-h-0 py-2 sm:py-0 px-1.5 sm:px-0 hover:underline hover:text-[#167D75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">About</a>
              <span class="hidden sm:inline" aria-hidden="true">·</span>
              <a href="/methodology" class="inline-flex items-center min-h-[40px] sm:min-h-0 py-2 sm:py-0 px-1.5 sm:px-0 hover:underline hover:text-[#167D75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Methodology</a>
              <span class="hidden sm:inline" aria-hidden="true">·</span>
              <a href="/sources" class="inline-flex items-center min-h-[40px] sm:min-h-0 py-2 sm:py-0 px-1.5 sm:px-0 hover:underline hover:text-[#167D75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Sources</a>
              <span class="hidden sm:inline" aria-hidden="true">·</span>
              <a href="/editorial-policy" class="inline-flex items-center min-h-[40px] sm:min-h-0 py-2 sm:py-0 px-1.5 sm:px-0 hover:underline hover:text-[#167D75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Editorial Policy</a>
              <span class="hidden sm:inline" aria-hidden="true">·</span>
              <a href="/data-policy" class="inline-flex items-center min-h-[40px] sm:min-h-0 py-2 sm:py-0 px-1.5 sm:px-0 hover:underline hover:text-[#167D75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Data Policy</a>
              <span class="hidden sm:inline" aria-hidden="true">·</span>
              <a href="/corrections" class="inline-flex items-center min-h-[40px] sm:min-h-0 py-2 sm:py-0 px-1.5 sm:px-0 hover:underline hover:text-[#167D75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Corrections</a>
              <span class="hidden sm:inline" aria-hidden="true">·</span>
              <a href="/terms" class="inline-flex items-center min-h-[40px] sm:min-h-0 py-2 sm:py-0 px-1.5 sm:px-0 hover:underline hover:text-[#167D75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Terms & YMYL Disclaimer</a>
              <span class="hidden sm:inline" aria-hidden="true">·</span>
              <a href="/privacy" class="inline-flex items-center min-h-[40px] sm:min-h-0 py-2 sm:py-0 px-1.5 sm:px-0 hover:underline hover:text-[#167D75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Privacy Policy</a>
              <span class="hidden sm:inline" aria-hidden="true">·</span>
              <a href="/how-we-make-money" class="inline-flex items-center min-h-[40px] sm:min-h-0 py-2 sm:py-0 px-1.5 sm:px-0 hover:underline hover:text-[#167D75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">How We Make Money</a>
              <span class="hidden sm:inline" aria-hidden="true">·</span>
              <a href="/cookie-policy" class="inline-flex items-center min-h-[40px] sm:min-h-0 py-2 sm:py-0 px-1.5 sm:px-0 hover:underline hover:text-[#167D75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Cookie Policy</a>
              <span class="hidden sm:inline" aria-hidden="true">·</span>
              <a href="/contact" class="inline-flex items-center min-h-[40px] sm:min-h-0 py-2 sm:py-0 px-1.5 sm:px-0 hover:underline hover:text-[#167D75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Contact</a>
              <span class="hidden sm:inline" aria-hidden="true">·</span>
              <button type="button" data-lw-cookie-preferences class="inline-flex items-center min-h-[40px] sm:min-h-0 py-2 sm:py-0 px-1.5 sm:px-0 hover:underline hover:text-[#167D75] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded">Cookie Preferences</button>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  `;

  // Update dist/index.html with pre-rendered homepage body and inlined critical CSS
  const prerenderedHome = renderPageHtml(
    baseHtml,
    {
      title: 'LivWorthy — Know what your income is really worth',
      description: 'Know what your income is really worth. Precision global income and living intelligence platform across 39 international markets.',
      canonicalUrl: `${BASE_URL}/`,
      robots: 'index, follow',
      bodyContent: homeHtmlBody,
      structuredData: homeStructuredData,
    },
    true,
    compiledCss
  );
  fs.writeFileSync(templatePath, prerenderedHome);

  // 2. Transparency & E-E-A-T Institutional Pages
  const transparencyPages = createTransparencyPages();
  pages.push(...transparencyPages);

  // 2b. Directory Pages (/countries, /cities, /guides)
  const directoryPages = createDirectoryPages();
  pages.push(...directoryPages);

  // 2c. Relocation Intelligence Pages (/relocation, /relocation/[slug])
  const relocationPages = createRelocationPages(BASE_URL);
  pages.push(...relocationPages);

  // 2d. Job Offer Authority Guide (/job-offer-comparison)
  pages.push(createJobOfferAuthorityPage(BASE_URL));

  // 2e. Global Market Coverage Page (/coverage)
  pages.push(createCoveragePage(BASE_URL));

  // 2f. Localized Entry Pages (/en, /es, /fr, /ar)
  const lightStructuredData = {
    ...homeStructuredData,
    '@graph': homeStructuredData['@graph'].map((item: any) =>
      item.alternateName
        ? { ...item, alternateName: ALTERNATE_NAMES_LIGHT, knowsAbout: KNOWS_ABOUT_LIGHT }
        : item
    ),
  };
  const localizedPages = createLocalizedPages(BASE_URL, lightStructuredData);
  pages.push(...localizedPages);

  // 2g. Empirical Benchmark Reports (/reports, /reports/[slug])
  const empiricalReports = createEmpiricalReportsPages(BASE_URL);
  pages.push(...empiricalReports.pages);

  // 2h. Blog (/blog, /blog/[slug]) — English root only, data-driven from
  // src/data/blog-posts.ts; no localized blog routes (Stage 4 pattern).
  pages.push(...createBlogPages(BASE_URL));

  // 2i. Content sections (/business, /jobs, /rent, /tax + guides) —
  // English root only, data-driven from src/data/sections.ts (12 Dec 2026).
  pages.push(...createSectionPages(BASE_URL));

  // 2i-bis. Editorial-team author pages (/authors, /authors/<slug>) —
  // bylines rotate by topic; bios state coverage + role only (15 Dec 2026).
  pages.push(...createAuthorPages(BASE_URL));
  pages.push(createFounderPage(BASE_URL));

  // 2j. Calculator tools (/tools + /tools/<slug>), glossary, search,
  // rankings and how-we-make-money (12 Dec 2026 expansion).
  pages.push(...createToolPages(BASE_URL));
  pages.push(...createAdoptPages(BASE_URL));

  // 2j-bis. Free printables (/printables + one page per printable) —
  // email-for-PDF lead magnet on the existing newsletter list (21 Dec 2026).
  pages.push(...createPrintablePages(BASE_URL));

  // 2k. Profession salary hubs (/professions + /professions/<slug>) —
  // batch 1, 12 Dec 2026: BLS OEWS wages, verified state tax/rent cuts.
  pages.push(...createProfessionPages(BASE_URL));

  // Full localized long-form authority routes.
  pages.push(...createLocalizedLongFormPages(BASE_URL));

  // Localized clean public tool routes (/es/salary-after-tax, /de/salary-needed, etc.)
  pages.push(...createLocalizedToolPages(BASE_URL));

  // 3. Country Hub Pages
  for (const country of Object.values(COUNTRIES)) {
    const cap = CapabilityResolver.resolve(country.id);
    const hasTax = cap.hasDedicatedTaxAdapter;
    const hasBespokeCountry = Boolean(VERIFIED_COUNTRY_EDITORIAL[country.id]);
    const isProvisional = country.verificationStatus === 'PROVISIONAL' || country.verificationStatus === 'UNSUPPORTED' || !hasTax;
    const countryCities = Object.values(CITIES).filter((c) => c.countryId === country.id);

    const countryStructuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: country.name, item: `${BASE_URL}/countries/${country.id.toLowerCase()}` },
          ],
        },
        {
          '@type': 'WebPage',
          name: hasTax
            ? `${country.name} Income & Living Intelligence`
            : `${country.name} Cost of Living & City Intelligence`,
          url: `${BASE_URL}/countries/${country.id.toLowerCase()}`,
          description: hasTax
            ? `Analyze take-home pay, statutory taxes (${cap.taxYear || LATEST_STATUTORY_TAX_YEAR}), and living expenses in ${country.name}.`
            : `Analyze cost of living benchmarks, fair-market rent, and metropolitan expenditure in ${country.name}.`,
          publisher: { '@id': `${BASE_URL}/#organization` },
        },
      ],
    };

    const countryBody = `
      <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6"><a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#1B3A3F] font-bold">${country.name}</span></nav>
        <h1 class="text-3xl font-extrabold text-[#102A2E]">${country.name} ${hasTax ? 'Income, Tax & Living Intelligence' : 'Cost of Living & City Intelligence'}</h1>
        <p class="mt-2 text-[#60706D] leading-relaxed">${hasTax
          ? `Comprehensive statutory salary calculations, progressive income tax schedules (Tax Year ${cap.taxYear || LATEST_STATUTORY_TAX_YEAR}), mandatory social contributions, cost of living indices, and major metropolitan benchmarks across ${country.name}.`
          : `Cost of living benchmarks, fair-market housing indicators, and metropolitan expenditure data for ${country.name}. Take-home pay is shown only where LivWorthy has modelled verified tax tables.`}</p>
        
        <div class="mt-4 flex flex-wrap items-center gap-2">
          <span class="inline-flex items-center gap-2 px-3 py-1 bg-[#E8F3F1] border border-[#BCE1DC] text-[#0D524D] text-xs font-semibold rounded-none">
            Status: ${hasTax ? `${country.verificationStatus} STATUTORY ADAPTER (${cap.taxYear || LATEST_STATUTORY_TAX_YEAR})` : 'COST OF LIVING BENCHMARKS ACTIVE'}
          </span>
          <span class="inline-flex items-center px-3 py-1 bg-[#EEF2F0] border border-[#DCE3E0] text-[#334D4A] text-xs font-medium rounded-none">
            National Currency: <strong>${country.defaultCurrency || 'Local'}</strong>
          </span>
        </div>
        ${country.notes ? `<p class="mt-3 text-sm text-[#60706D] italic bg-amber-50/60 p-3 rounded-lg border border-amber-200/50">${country.notes}</p>` : ''}

        ${hasBespokeCountry ? renderCountryEditorialHtml(country.id) : `
        <section class="mt-8 space-y-3">
          <h2 class="text-xl font-bold text-[#102A2E]">Statutory Income Tax &amp; Social Contribution Architecture</h2>
          <p class="text-sm text-[#334D4A] leading-relaxed">
            In ${country.name}, gross employment compensation is subject to statutory payroll withholdings and progressive tax brackets. Net spendable take-home pay is determined deterministically after applying applicable national tax thresholds, mandatory pension or retirement systems, public healthcare or social security contributions, and statutory standard deductions.
          </p>
          <p class="text-sm text-[#334D4A] leading-relaxed">
            ${hasTax
              ? `LivWorthy models the current verified tax year (${cap.taxYear || LATEST_STATUTORY_TAX_YEAR}) for ${country.name} under standard single-filer employment rules without bespoke deductions. All tax bracket cutoffs and social insurance contribution ceilings are sourced directly from primary revenue authority gazettes.`
              : `Statutory income taxation schedules for ${country.name} are currently undergoing empirical audit by the LivWorthy research team. Living costs, currency conversions, and purchasing-power indices remain fully active.`}
          </p>
        </section>
        `}

        <section class="mt-8">
          <h2 class="text-xl font-bold text-[#102A2E] mb-3">Major Cities in ${country.name}</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            ${countryCities.map((ct) => `
              <a href="/cities/${ct.id}" class="p-4 bg-white border border-[#DCE3E0] rounded-lg hover:border-[#167D75] transition-colors shadow-sm block group">
                <span class="font-bold text-[#102A2E] group-hover:text-[#167D75] block">${ct.name}</span>
                <span class="text-xs text-[#60706D] block mt-1">${ct.metroAreaName || ct.name}</span>
                <span class="text-xs text-[#167D75] font-medium block mt-2">Currency: ${ct.currency} • COL Index: ${ct.colIndexBase100NYC} (NYC=100)</span>
              </a>
            `).join('')}
          </div>
        </section>

        ${!hasBespokeCountry ? `
        <section class="mt-8 space-y-3">
          <h2 class="text-xl font-bold text-[#102A2E]">Cost of Living &amp; Housing Expenditure Overview</h2>
          <p class="text-sm text-[#334D4A] leading-relaxed">
            Metropolitan cost of living in ${country.name} varies significantly between high-density economic centers and regional areas. Residential rental housing forms the largest recurring expenditure category, followed by grocery market baskets, public transportation, and private utilities. LivWorthy standardizes local living costs against the New York City baseline (NYC = 100), enabling accurate cross-border purchasing-power comparisons.
          </p>
        </section>
        ` : ''}

        ${(() => { const states = Object.values(VERIFIED_STATE_EDITORIAL).filter((st) => st.countryId === country.id && statePageQualityGate(st).pass); return states.length ? `
        <section class="mt-8">
          <h2 class="text-xl font-bold text-[#102A2E] mb-3">States &amp; Regions in ${country.name}</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            ${states.map((st) => `<a href="/states/${st.slug}" class="p-4 bg-white border border-[#DCE3E0] rounded-lg hover:border-[#167D75] transition-colors shadow-sm block group"><span class="font-bold text-[#102A2E] group-hover:text-[#167D75] block">${st.stateName}</span><span class="text-xs text-[#60706D] block mt-1">Salary after tax, rent &amp; what's left</span></a>`).join('')}
          </div>
        </section>` : ''; })()}

        <section class="mt-8">
          <h2 class="text-xl font-bold text-[#102A2E] mb-3">Calculators &amp; Decision Intelligence for ${country.name}</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            <a href="/salary-worth" class="px-4 py-2 bg-[#167D75] text-white rounded font-medium hover:bg-[#0D524D]">Calculate Salary Worth</a>
            <a href="/salary-after-tax" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] rounded font-medium hover:bg-[#DCE3E0]">Salary After Tax</a>
            <a href="/salary-needed" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] rounded font-medium hover:bg-[#DCE3E0]">Salary Needed</a>
            <a href="/cost-of-living" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] rounded font-medium hover:bg-[#DCE3E0]">Cost of Living</a>
            <a href="/compare" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] rounded font-medium hover:bg-[#DCE3E0]">Compare With Another City</a>
          </div>
        </section>

        <section class="mt-8 pt-6 border-t border-[#DCE3E0] flex flex-wrap gap-4 text-xs font-semibold text-[#0D524D]">
          <a href="/methodology" class="hover:underline">Calculation Methodology →</a>
          <a href="/sources" class="hover:underline">Evidence Registry &amp; Primary Sources →</a>
          <a href="/editorial-policy" class="hover:underline">Editorial &amp; Verification Policy →</a>
          <a href="/corrections" class="hover:underline">Report a Statutory Discrepancy →</a>
        </section>
      </article>
    `;

    pages.push({
      relativePath: `countries/${country.id.toLowerCase()}/index.html`,
      canonicalUrl: `${BASE_URL}/countries/${country.id.toLowerCase()}`,
      title: hasTax
        ? `${country.name} Living & Income Intelligence | LivWorthy`
        : `${country.name} Cost of Living & City Intelligence | LivWorthy`,
      description: hasTax
        ? `Authoritative statutory salary, tax (${cap.taxYear || LATEST_STATUTORY_TAX_YEAR}), and cost-of-living intelligence for ${country.name}. Compute net income and living benchmarks.`
        : `Cost of living indices, fair market rent benchmarks, and metropolitan expenditure data for ${country.name}.`,
      robots: (hasBespokeCountry && !isProvisional) ? 'index, follow' : 'noindex, follow',
      bodyContent: countryBody,
      structuredData: countryStructuredData,
      changefreq: 'weekly',
      priority: country.verificationStatus === 'VERIFIED' ? 0.8 : 0.6,
    });
  }

  // 4. City Hub Pages
  for (const city of Object.values(CITIES)) {
    const country = COUNTRIES[city.countryId];
    const region = city.regionId ? REGIONS[city.regionId] : undefined;
    const cap = CapabilityResolver.resolve(city.countryId);
    const hasTax = cap.hasDedicatedTaxAdapter;
    const hasBespokeCity = Boolean(VERIFIED_CITY_EDITORIAL[city.id]);
    const isProvisional = city.verificationStatus === 'PROVISIONAL' || city.verificationStatus === 'UNSUPPORTED' || !hasTax || (country && country.verificationStatus === 'UNSUPPORTED');

    const cityStructuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: country ? country.name : city.countryId, item: `${BASE_URL}/countries/${city.countryId.toLowerCase()}` },
            ...(region ? [{ '@type': 'ListItem', position: 3, name: region.name, item: VERIFIED_STATE_EDITORIAL[region.id] ? `${BASE_URL}/states/${VERIFIED_STATE_EDITORIAL[region.id].slug}` : `${BASE_URL}/cities/${city.id}` }] : []),
            { '@type': 'ListItem', position: region ? 4 : 3, name: city.name, item: `${BASE_URL}/cities/${city.id}` },
          ],
        },
        {
          '@type': 'City',
          name: city.name,
          url: `${BASE_URL}/cities/${city.id}`,
          containedInPlace: region
            ? {
                '@type': 'State',
                name: region.name,
                containedInPlace: { '@type': 'Country', name: country ? country.name : city.countryId },
              }
            : { '@type': 'Country', name: country ? country.name : city.countryId },
        },
        ...(cityAfterTaxFaqSchema(city.id) ? [cityAfterTaxFaqSchema(city.id)] : []),
      ],
    };

    const cityBody = `
      <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6 flex flex-wrap items-center gap-1.5">
          <a href="/" class="hover:text-[#167D75] font-medium">Home</a>
          <span>/</span>
          <a href="/countries/${city.countryId.toLowerCase()}" class="hover:text-[#167D75] font-medium">${country ? country.name : city.countryId}</a>
          ${region ? `<span>/</span><a href="${VERIFIED_STATE_EDITORIAL[region.id] ? `/states/${VERIFIED_STATE_EDITORIAL[region.id].slug}` : `/cities/${city.id}`}" class="hover:text-[#167D75] font-medium">${region.name}</a>` : ''}
          <span>/</span>
          <span class="text-[#1B3A3F] font-bold">${city.name}</span>
        </nav>
        <h1 class="text-3xl font-extrabold text-[#102A2E]">${hasTax ? `Salary After Tax & Cost of Living in ${city.name}` : `Cost of Living & Rent in ${city.name}`}</h1>
        <p class="mt-2 text-[#60706D] leading-relaxed">${hasTax
          ? `Authoritative financial living analysis for ${city.name} (${country ? country.name : city.countryId}). Primary economic metro area: ${city.metroAreaName}. Verified statutory tax schedule: Tax Year ${cap.taxYear || LATEST_STATUTORY_TAX_YEAR}.`
          : `Metropolitan cost of living, rental housing benchmarks, and consumer price analysis for ${city.name} (${country ? country.name : city.countryId}). Metro area: ${city.metroAreaName}.`}</p>
        
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-6">
          <div class="p-4 bg-white border border-[#DCE3E0] rounded-lg">
            <span class="text-xs font-semibold text-[#60706D] uppercase tracking-wide">Currency</span>
            <div class="text-xl font-bold text-[#102A2E] mt-1">${city.currency}</div>
          </div>
          <div class="p-4 bg-white border border-[#DCE3E0] rounded-lg">
            <span class="text-xs font-semibold text-[#60706D] uppercase tracking-wide">COL Index (NYC = 100)</span>
            <div class="text-xl font-bold text-[#102A2E] mt-1">${city.colIndexBase100NYC}</div>
          </div>
          <div class="p-4 bg-white border border-[#DCE3E0] rounded-lg">
            <span class="text-xs font-semibold text-[#60706D] uppercase tracking-wide">Verification Status</span>
            <div class="text-xl font-bold text-[#167D75] mt-1">${hasTax ? city.verificationStatus : 'COL AVAILABLE'}</div>
          </div>
          <div class="p-4 bg-white border border-[#DCE3E0] rounded-lg">
            <span class="text-xs font-semibold text-[#60706D] uppercase tracking-wide">Data Provenance</span>
            <div class="text-xl font-bold ${city.id === 'nyc' ? 'text-[#167D75]' : isProvisional ? 'text-amber-700' : 'text-[#1B3A3F]'} mt-1">${city.id === 'nyc' ? 'OBSERVED' : isProvisional ? 'LIMITED' : 'DERIVED'}</div>
            <span class="text-[10px] text-[#60706D]">${city.id === 'nyc' ? 'Statutory & Observed Baseline' : isProvisional ? 'Provisional / Limited Data' : 'Spatial Benchmark Model'}</span>
          </div>
        </div>

        ${hasBespokeCity ? renderCityEditorialHtml(city.id) : `
        <section class="mt-8 space-y-3">
          <h2 class="text-xl font-bold text-[#102A2E]">Metropolitan Earnings &amp; Take-Home Pay Analysis</h2>
          <p class="text-sm text-[#334D4A] leading-relaxed">
            Evaluating a salary offer in ${city.name} requires separating nominal gross compensation from spendable net income. Residents in ${city.name} are subject to ${hasTax ? `applicable national, regional, and municipal tax withholdings under Tax Year ${cap.taxYear || LATEST_STATUTORY_TAX_YEAR} rules` : 'statutory payroll deductions'}. 
            Mandatory social contributions, statutory health insurance, and standard deduction thresholds directly impact take-home pay, typically creating effective deduction rates between 15% and 42% depending on income brackets.
          </p>
        </section>

        <section class="mt-8 space-y-3">
          <h2 class="text-xl font-bold text-[#102A2E]">Residential Housing &amp; Essential Living Costs</h2>
          <p class="text-sm text-[#334D4A] leading-relaxed">
            Housing represents the single largest monthly budget component in ${city.name}. Median fair-market rent for a typical 1-bedroom apartment in central economic districts reflects local housing supply dynamics and commercial vitality. Essential non-housing expenses—comprising grocery market baskets, public mass transit, electricity, heating, water, and broadband communications—scale according to the local cost of living index (${city.colIndexBase100NYC} relative to NYC).
          </p>
        </section>

        <section class="mt-8 space-y-3">
          <h2 class="text-xl font-bold text-[#102A2E]">Purchasing Power &amp; Disposable Savings Potential</h2>
          <p class="text-sm text-[#334D4A] leading-relaxed">
            LivWorthy calculates discretionary surplus by subtracting total statutory taxes and itemized living costs from stated compensation. In ${city.name}, achieving a comfortable lifestyle buffer requires sufficient gross income to cover rental obligations within the recommended 30% housing burden ratio while preserving an uncommitted cash buffer for long-term investments and emergency savings.
          </p>
        </section>
        `}

        ${(() => { const related = Object.values(CITIES).filter((ct) => ct.countryId === city.countryId && ct.id !== city.id).slice(0, 6); return related.length ? `
        <section class="mt-8">
          <h2 class="text-xl font-bold text-[#102A2E] mb-3">Compare Salary &amp; Rent in Other ${country ? country.name : ''} Cities</h2>
          <div class="flex flex-wrap gap-2">${related.map((ct) => `<a href="/cities/${ct.id}" class="px-4 py-2 bg-[#EEF2F0] hover:bg-[#DCE3E0] text-[#1B3A3F] font-medium text-sm transition-colors">${ct.name}</a>`).join('')}</div>
        </section>` : ''; })()}

        <section class="mt-8">
          <h2 class="text-xl font-bold text-[#102A2E] mb-3">Calculators &amp; Decision Tools for ${city.name}</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            <a href="/salary-worth" class="px-4 py-2 bg-[#167D75] text-white rounded font-medium hover:bg-[#0D524D]">Calculate Salary Worth</a>
            <a href="/salary-after-tax" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] rounded font-medium hover:bg-[#DCE3E0]">Salary After Tax</a>
            <a href="/salary-needed" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] rounded font-medium hover:bg-[#DCE3E0]">Salary Needed</a>
            <a href="/cost-of-living" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] rounded font-medium hover:bg-[#DCE3E0]">Cost of Living</a>
            <a href="/compare" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] rounded font-medium hover:bg-[#DCE3E0]">Compare With Another City</a>
          </div>
        </section>

        ${CITY_CLUSTER_LINKS[city.id] && CITY_CLUSTER_LINKS[city.id].length > 0 ? `
          <section class="mt-8">
            <h2 class="text-xl font-bold text-[#102A2E] mb-3">Featured Guides &amp; Intelligence for ${city.name}</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              ${CITY_CLUSTER_LINKS[city.id].map(link => `
                <a href="${link.url}" class="p-4 bg-white border border-[#DCE3E0] rounded-xl hover:border-[#167D75] hover:shadow-xs transition-all block group">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-[#167D75]">${link.badge}</span>
                  <div class="font-bold text-[#102A2E] group-hover:text-[#167D75] transition-colors mt-0.5">${escapeHtml(link.title)} →</div>
                </a>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <section class="mt-8 pt-6 border-t border-[#DCE3E0] flex flex-wrap gap-4 text-xs font-semibold text-[#0D524D]">
          <a href="/methodology" class="hover:underline">Calculation Methodology →</a>
          <a href="/sources" class="hover:underline">Evidence Registry &amp; Primary Sources →</a>
          <a href="/editorial-policy" class="hover:underline">Editorial &amp; Verification Policy →</a>
          <a href="/corrections" class="hover:underline">Report a Statutory Discrepancy →</a>
        </section>
      </article>
    `;

    pages.push({
      relativePath: `cities/${city.id}/index.html`,
      canonicalUrl: `${BASE_URL}/cities/${city.id}`,
      title: hasTax
        ? `Salary After Tax & Cost of Living in ${city.name} | LivWorthy`
        : `Cost of Living & Rent in ${city.name} | LivWorthy`,
      description: hasTax
        ? `What a salary really leaves you in ${city.name} (${country ? country.name : city.countryId}): take-home pay on verified tax tables (${cap.taxYear || LATEST_STATUTORY_TAX_YEAR}), rent, living costs, and what's left each month.`
        : `Living costs and rent in ${city.name} (${country ? country.name : city.countryId}): fair-market rent benchmarks, monthly essentials, and what your salary needs to cover.`,
      robots: (hasBespokeCity && !isProvisional) ? 'index, follow' : 'noindex, follow',
      bodyContent: wrapArticleBody(`/cities/${city.id}`, cityBody),
      structuredData: cityStructuredData,
      changefreq: 'weekly',
      priority: city.verificationStatus === 'VERIFIED' ? 0.9 : 0.7,
    });
  }

  // 4b. State Hub Pages (/states/<slug>) — Phase 0 foundation (11 Dec 2026).
  // Only regions with bespoke editorial get a page at all; indexability is
  // decided by statePageQualityGate (verified tax + sourced rent + traced
  // worked example + sources-last-checked). Everything else stays absent,
  // never thin.
  for (const st of Object.values(VERIFIED_STATE_EDITORIAL)) {
    const gate = statePageQualityGate(st);
    const ex = computeStateWorkedExample(st);
    const stateCities = st.cityIds.map((id) => CITIES[id]).filter(Boolean);
    const stateStructuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: st.countryName, item: `${BASE_URL}/countries/${st.countryId.toLowerCase()}` },
            { '@type': 'ListItem', position: 3, name: st.stateName, item: `${BASE_URL}/states/${st.slug}` },
          ],
        },
        {
          '@type': 'State',
          name: st.stateName,
          url: `${BASE_URL}/states/${st.slug}`,
          containedInPlace: { '@type': 'Country', name: st.countryName },
        },
        {
          '@type': 'WebPage',
          name: `Salary After Tax in ${st.stateName} (${st.tax.taxYear})`,
          url: `${BASE_URL}/states/${st.slug}`,
          description: `What a salary really leaves you in ${st.stateName}: ${st.tax.taxYear} state tax, biweekly take-home pay, ${st.topMetro.name} rent, and what's left each month.`,
          about: { '@type': 'State', name: st.stateName },
          publisher: { '@id': `${BASE_URL}/#organization` },
        },
      ],
    };
    const stateBody = `
      <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6 flex flex-wrap items-center gap-1.5">
          <a href="/" class="hover:text-[#167D75] font-medium">Home</a><span>/</span>
          <a href="/countries/${st.countryId.toLowerCase()}" class="hover:text-[#167D75] font-medium">${st.countryName}</a><span>/</span>
          <span class="text-[#1B3A3F] font-bold">${st.stateName}</span>
        </nav>
        <div class="flex flex-wrap items-center gap-2 mb-3"><span class="inline-flex items-center px-3 py-1 bg-[#E8F3F1] border border-[#BCE1DC] text-xs font-semibold text-[#167D75]">State Salary Guide</span><span class="text-xs text-[#60706D]">By LivWorthy · Reviewed by Nick Rio, Founder &amp; Editor</span></div>
        <h1 class="text-3xl font-extrabold text-[#102A2E]">Salary After Tax in ${st.stateName} (${st.tax.taxYear})</h1>
        <p class="mt-2 text-[#60706D] leading-relaxed">A $${ex.gross.toLocaleString('en-US')} salary in ${st.stateName} takes home about $${Math.round(ex.netMonthly).toLocaleString('en-US')} a month — $${ex.netBiweekly.toFixed(2)} per biweekly paycheck — and after the ${st.topMetro.name} one-bedroom rent benchmark, about $${Math.round(ex.leftAfterRentMonthly).toLocaleString('en-US')} a month is left. Here is the full trace, with sources.</p>
        ${renderStateEditorialHtml(st)}
        ${stateCities.length ? `<section class="mt-8"><h2 class="text-xl font-bold text-[#102A2E] mb-3">Cities in ${st.stateName}</h2><div class="flex flex-wrap gap-2">${stateCities.map((ct) => `<a href="/cities/${ct.id}" class="px-4 py-2 bg-[#EEF2F0] hover:bg-[#DCE3E0] text-[#1B3A3F] font-medium text-sm transition-colors">${ct.name}</a>`).join('')}</div></section>` : ''}
        ${(() => { const others = Object.values(VERIFIED_STATE_EDITORIAL).filter((o) => o.slug !== st.slug && statePageQualityGate(o).pass); return others.length ? `<section class="mt-8"><h2 class="text-xl font-bold text-[#102A2E] mb-3">Compare Salary After Tax in Other States</h2><div class="flex flex-wrap gap-2">${others.map((o) => `<a href="/states/${o.slug}" class="px-4 py-2 bg-[#EEF2F0] hover:bg-[#DCE3E0] text-[#1B3A3F] font-medium text-sm transition-colors">${o.stateName}</a>`).join('')}</div></section>` : ''; })()}
        <section class="mt-8">
          <h2 class="text-xl font-bold text-[#102A2E] mb-3">Calculators for ${st.stateName}</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            <a href="/salary-after-tax" class="px-4 py-2 bg-[#167D75] text-white rounded font-medium hover:bg-[#0D524D]">Salary After Tax</a>
            <a href="/salary-worth" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] rounded font-medium hover:bg-[#DCE3E0]">Is My Salary Enough?</a>
            <a href="/salary-needed" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] rounded font-medium hover:bg-[#DCE3E0]">Salary Needed</a>
            <a href="/cost-of-living" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] rounded font-medium hover:bg-[#DCE3E0]">Cost of Living</a>
            <a href="/compare" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] rounded font-medium hover:bg-[#DCE3E0]">Compare Cities</a>
          </div>
        </section>
        <section class="mt-8 pt-6 border-t border-[#DCE3E0] flex flex-wrap gap-4 text-xs font-semibold text-[#0D524D]">
          <a href="/states" class="hover:underline">All States &amp; Regions →</a>
          <a href="/methodology" class="hover:underline">Calculation Methodology →</a>
          <a href="/sources" class="hover:underline">Evidence Registry &amp; Primary Sources →</a>
          <a href="/corrections" class="hover:underline">Report a Statutory Discrepancy →</a>
        </section>
      </article>
    `;
    pages.push({
      relativePath: `states/${st.slug}/index.html`,
      canonicalUrl: `${BASE_URL}/states/${st.slug}`,
      title: `Salary After Tax in ${st.stateName} (${st.tax.taxYear}): Take-Home Pay, Rent & What's Left | LivWorthy`,
      description: `What $${ex.gross.toLocaleString('en-US')} really leaves you in ${st.stateName}: ${st.tax.taxYear} state tax traced line by line, biweekly take-home of $${ex.netBiweekly.toFixed(2)}, ${st.topMetro.name} rent, and monthly savings potential.`,
      robots: gate.pass ? 'index, follow' : 'noindex, follow',
      bodyContent: wrapArticleBody(`/states/${st.slug}`, stateBody),
      structuredData: stateStructuredData,
      changefreq: 'weekly',
      priority: 0.8,
    });
  }

  // 5. Comparison Landing Pages
  for (const comp of COMPARISONS) {
    const cityA = CITIES[comp.cityAId];
    const cityB = CITIES[comp.cityBId];
    if (!cityA || !cityB) continue;

    // Check if this comparison is upgraded via SeoPageRenderer
    const compSeoKey = SEO_COMPARISON_KEYS[comp.slug];
    if (compSeoKey && SEO_LANDING_PAGES[compSeoKey]) {
      const seoPage = SEO_LANDING_PAGES[compSeoKey];
      const rendered = SeoPageRenderer.render(seoPage);
      pages.push({
        relativePath: `compare/${comp.slug}/index.html`,
        canonicalUrl: rendered.canonicalUrl,
        title: rendered.title,
        description: rendered.description,
        robots: rendered.robots,
        bodyContent: wrapArticleBody(rendered.canonicalUrl.replace(BASE_URL, ''), rendered.bodyContent),
        structuredData: rendered.structuredData,
        changefreq: rendered.changefreq,
        priority: rendered.priority,
      });
      continue;
    }

    const compStructuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'City Comparisons', item: `${BASE_URL}/compare` },
            { '@type': 'ListItem', position: 3, name: `${cityA.name} vs ${cityB.name}`, item: `${BASE_URL}/compare/${comp.slug}` },
          ],
        },
      ],
    };

    const compBody = `
      <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6 flex items-center gap-1.5 flex-wrap">
          <a href="/" class="hover:text-[#167D75] font-medium">Home</a>
          <span>/</span>
          <a href="/compare" class="hover:text-[#167D75] font-medium">City Comparisons</a>
          <span>/</span>
          <span class="text-[#1B3A3F] font-bold">${cityA.name} vs ${cityB.name}</span>
        </nav>
        <h1 class="text-3xl font-extrabold text-[#102A2E]">${cityA.name} vs ${cityB.name} Salary &amp; Cost of Living Comparison</h1>
        <p class="mt-2 text-[#60706D]">Cross-border financial living analysis comparing disposable income, statutory taxes, and purchasing power between ${cityA.name} and ${cityB.name}.</p>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <a href="/cities/${cityA.id}" class="p-5 bg-white border border-[#DCE3E0] rounded-xl hover:border-[#167D75] transition-colors block group">
            <h2 class="text-lg font-bold text-[#102A2E] group-hover:text-[#167D75] transition-colors">${cityA.name} →</h2>
            <p class="text-xs text-[#60706D] mt-0.5">${cityA.metroAreaName}</p>
            <div class="mt-3 text-sm space-y-1">
              <div>Currency: <strong>${cityA.currency}</strong></div>
              <div>COL Index: <strong>${cityA.colIndexBase100NYC}</strong> (NYC=100)</div>
              <div>Tax Status: <span class="text-[#167D75] font-semibold">${cityA.verificationStatus}</span></div>
            </div>
          </a>
          <a href="/cities/${cityB.id}" class="p-5 bg-white border border-[#DCE3E0] rounded-xl hover:border-[#167D75] transition-colors block group">
            <h2 class="text-lg font-bold text-[#102A2E] group-hover:text-[#167D75] transition-colors">${cityB.name} →</h2>
            <p class="text-xs text-[#60706D] mt-0.5">${cityB.metroAreaName}</p>
            <div class="mt-3 text-sm space-y-1">
              <div>Currency: <strong>${cityB.currency}</strong></div>
              <div>COL Index: <strong>${cityB.colIndexBase100NYC}</strong> (NYC=100)</div>
              <div>Tax Status: <span class="text-[#167D75] font-semibold">${cityB.verificationStatus}</span></div>
            </div>
          </a>
        </div>

        <div class="mt-8 flex items-center gap-4 flex-wrap">
          <a href="/compare/${comp.slug}" class="px-5 py-2.5 bg-[#167D75] text-white font-bold text-sm rounded-xl hover:bg-[#0D524D] inline-block shadow-sm">
            Launch Live Interactive Comparison
          </a>
          <a href="/compare" class="text-sm font-semibold text-[#167D75] hover:underline">
            ← View All City Comparisons
          </a>
        </div>
      </article>
    `;

    pages.push({
      relativePath: `compare/${comp.slug}/index.html`,
      canonicalUrl: `${BASE_URL}/compare/${comp.slug}`,
      title: `${cityA.name} vs ${cityB.name}: Salary & Living Costs | LivWorthy`,
      description: `Compare salary worth, tax rates, rent, and household purchasing power between ${cityA.name} and ${cityB.name}. Deterministic cross-border calculator.`,
      robots: 'index, follow',
      bodyContent: compBody,
      structuredData: compStructuredData,
      changefreq: 'monthly',
      priority: 0.8,
    });
  }

  for (const g of POPULAR_GUIDES_LIST) {
    if (SEO_LANDING_PAGES[g.slug]) {
      const seoPage = SEO_LANDING_PAGES[g.slug];
      const rendered = SeoPageRenderer.render(seoPage);
      pages.push({
        relativePath: `guides/${g.slug}/index.html`,
        canonicalUrl: rendered.canonicalUrl,
        title: rendered.title,
        description: rendered.description,
        robots: rendered.robots,
        bodyContent: wrapArticleBody(rendered.canonicalUrl.replace(BASE_URL, ''), rendered.bodyContent + relatedGuideFacets(g)),
        structuredData: rendered.structuredData,
        changefreq: rendered.changefreq,
        priority: rendered.priority,
      });
      continue;
    }

    const city = CITIES[g.cityId] || CITIES.nyc;
    const country = COUNTRIES[g.countryId] || COUNTRIES.US;
    const region = (g.regionId && REGIONS[g.regionId]) ? REGIONS[g.regionId] : (city.regionId && REGIONS[city.regionId] ? REGIONS[city.regionId] : undefined);
    const cap = CapabilityResolver.resolve(g.countryId);

    const guideStructuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: country.name, item: `${BASE_URL}/countries/${country.id.toLowerCase()}` },
            ...(region ? [{ '@type': 'ListItem', position: 3, name: region.name, item: VERIFIED_STATE_EDITORIAL[region.id] ? `${BASE_URL}/states/${VERIFIED_STATE_EDITORIAL[region.id].slug}` : `${BASE_URL}/cities/${city.id}` }] : []),
            { '@type': 'ListItem', position: region ? 4 : 3, name: city.name, item: `${BASE_URL}/cities/${city.id}` },
            { '@type': 'ListItem', position: region ? 5 : 4, name: g.title, item: `${BASE_URL}/guides/${g.slug}` },
          ],
        },
        {
          '@type': 'Article',
          headline: g.title,
          description: `${g.headlineSummary} Comprehensive financial analysis of a ${g.currency} ${g.salaryMajor.toLocaleString()} salary in ${city.name}.`,
          publisher: { '@id': `${BASE_URL}/#organization` },
          author: {
            '@type': 'Organization',
            name: PLATFORM_IDENTITY.publisher,
            url: `${BASE_URL}/about`,
          },
          mainEntityOfPage: `${BASE_URL}/guides/${g.slug}`,
          about: {
            '@type': 'City',
            name: city.name,
            url: `${BASE_URL}/cities/${city.id}`,
            containedInPlace: { '@type': 'Country', name: country.name },
          },
        },
        {
          // Follow-up chain (SEO 2027 audit, 19 Dec 2026): answers come
          // only from this guide's verified summary/context fields.
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: `How much of a ${g.currency} ${g.salaryMajor.toLocaleString()} salary do you keep in ${city.name}?`,
              acceptedAnswer: { '@type': 'Answer', text: g.lifestyleContext },
            },
            {
              '@type': 'Question',
              name: `How does this salary compare in ${city.name}?`,
              acceptedAnswer: { '@type': 'Answer', text: g.benchmarkContext },
            },
            {
              '@type': 'Question',
              name: 'How do I run my own salary through these numbers?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: `Open the ${city.name} calculators on LivWorthy and enter your own gross salary and rent. Every figure is verified against official sources, set out in the LivWorthy methodology and evidence registry.`,
              },
            },
          ],
        },
      ],
    };

    const guideBody = `
      <article class="max-w-4xl mx-auto px-4 py-8">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6 flex flex-wrap items-center gap-1.5">
          <a href="/" class="hover:text-[#167D75] font-medium">Home</a>
          <span>/</span>
          <a href="/countries/${country.id.toLowerCase()}" class="hover:text-[#167D75] font-medium">${country.name}</a>
          <span>/</span>
          ${region ? `<a href="/cities/${city.id}" class="hover:text-[#167D75] font-medium">${region.name}</a><span>/</span>` : ''}
          <a href="/cities/${city.id}" class="hover:text-[#167D75] font-medium">${city.name}</a>
          <span>/</span>
          <span class="text-[#1B3A3F] font-bold">${g.title}</span>
        </nav>

        <div class="inline-flex items-center gap-2 px-3 py-1 bg-[#E8F3F1] border border-[#BCE1DC] text-[#0D524D] text-xs font-semibold rounded-none mb-3">
          <span>${country.name}</span> • ${region ? `<span>${region.name}</span> • ` : ''}<span>${city.name}</span> • <span>${cap.hasDedicatedTaxAdapter ? `Verified Statutory Benchmark (Tax Year ${cap.taxYear || LATEST_STATUTORY_TAX_YEAR})` : 'Cost of Living & Purchasing Power Benchmark'}</span>
        </div>

        <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight leading-tight">
          ${g.title}
        </h1>

        <p class="mt-2 text-[#60706D] text-sm leading-relaxed">
          Comprehensive income intelligence analyzing take-home pay, statutory deductions, baseline housing costs, and uncommitted disposable savings in ${city.name}.
        </p>

        <!-- AEO Direct Answer Block -->
        <section aria-label="Direct Financial Answer & Verdict" class="mt-6 p-6 sm:p-7 bg-white border-l-4 border-l-[#167D75] border border-[#DCE3E0] rounded-2xl shadow-xs space-y-4">
          <div class="flex items-center justify-between border-b border-[#EEF2F0] pb-2">
            <span class="text-xs font-bold uppercase tracking-wider text-[#167D75]">Quick answer</span>
            <span class="text-xs text-[#60706D]">${cap.hasDedicatedTaxAdapter ? `Tax Year ${cap.taxYear || LATEST_STATUTORY_TAX_YEAR} / Deterministic Statutory Model` : 'Cost of Living Benchmark'}</span>
          </div>
          <p class="text-base text-[#102A2E] leading-relaxed font-semibold">
            ${g.headlineSummary}
          </p>
          <p class="text-sm text-[#334D4A] leading-relaxed">
            ${g.lifestyleContext}
          </p>
          <div class="pt-2 text-xs text-[#60706D] border-t border-[#EEF2F0]">
            Market Context: ${g.benchmarkContext}
          </div>
        </section>

        <!-- Semantic HTML Fact Table for Search & AI Engines -->
        <section aria-label="Component Breakdown Table" class="mt-8">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">Benchmark Summary Table (${g.currency} ${g.salaryMajor.toLocaleString()} in ${city.name})</h2>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse border border-[#DCE3E0] rounded-lg overflow-hidden">
              <thead>
                <tr class="bg-[#EEF2F0] text-[#1B3A3F] font-bold">
                  <th class="p-3 border-b border-[#DCE3E0]">Financial Metric</th>
                  <th class="p-3 border-b border-[#DCE3E0]">Amount</th>
                  <th class="p-3 border-b border-[#DCE3E0]">Classification</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#EEF2F0] bg-white text-[#334D4A]">
                <tr>
                  <td class="p-3 font-semibold">Gross Annual Salary</td>
                  <td class="p-3 font-bold text-[#102A2E]">${g.currency} ${g.salaryMajor.toLocaleString()}</td>
                  <td class="p-3">Scenario Input</td>
                </tr>
                <tr>
                  <td class="p-3 font-semibold">Jurisdiction / Location</td>
                  <td class="p-3">${city.name}, ${country.name}</td>
                  <td class="p-3">Tax Entity</td>
                </tr>
                <tr>
                  <td class="p-3 font-semibold">Cost of Living Index (NYC = 100)</td>
                  <td class="p-3 font-bold">${city.colIndexBase100NYC}</td>
                  <td class="p-3">Statistical Benchmark</td>
                </tr>
                <tr>
                  <td class="p-3 font-semibold">Statutory Deductions Status</td>
                  <td class="p-3 text-[#0D524D] font-semibold">${cap.hasDedicatedTaxAdapter ? country.verificationStatus : 'LIVING COSTS ONLY'}</td>
                  <td class="p-3">${cap.hasDedicatedTaxAdapter ? 'Official Schedule' : 'Research Phase'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="mt-8">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">Frequently asked questions</h2>
          <div class="bg-white border border-[#DCE3E0] p-5 mb-3">
            <h3 class="text-base font-bold text-[#102A2E] mb-1">How much of a ${g.currency} ${g.salaryMajor.toLocaleString()} salary do you keep in ${city.name}?</h3>
            <p class="text-sm text-[#334D4A] leading-relaxed">${g.lifestyleContext}</p>
          </div>
          <div class="bg-white border border-[#DCE3E0] p-5 mb-3">
            <h3 class="text-base font-bold text-[#102A2E] mb-1">How does this salary compare in ${city.name}?</h3>
            <p class="text-sm text-[#334D4A] leading-relaxed">${g.benchmarkContext}</p>
          </div>
          <div class="bg-white border border-[#DCE3E0] p-5">
            <h3 class="text-base font-bold text-[#102A2E] mb-1">How do I run my own salary through these numbers?</h3>
            <p class="text-sm text-[#334D4A] leading-relaxed">Open the <a href="/cities/${city.id}" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">${city.name} calculators</a> and enter your own gross salary and rent. Every figure is verified against official sources, set out in our <a href="/methodology" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">methodology</a> and <a href="/sources" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">evidence registry</a>.</p>
          </div>
        </section>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a href="/?city=${city.id}&salary=${g.salaryMajor}&tab=nyc-100k-guide&guide=${g.slug}" rel="nofollow" class="px-5 py-2.5 bg-[#167D75] hover:bg-[#0D524D] text-white font-bold text-sm rounded-xl shadow-xs transition-colors">
            Launch Live Interactive Scenario (${g.currency} ${g.salaryMajor.toLocaleString()})
          </a>
          <a href="/cities/${city.id}" class="px-4 py-2.5 bg-[#EEF2F0] hover:bg-[#DCE3E0] text-[#1B3A3F] font-medium text-sm rounded-xl transition-colors">
            Explore All ${city.name} Calculators
          </a>
          <a href="/methodology" class="px-4 py-2.5 bg-[#EEF2F0] hover:bg-[#DCE3E0] text-[#1B3A3F] font-medium text-sm rounded-xl transition-colors">
            Methodology
          </a>
        </div>
        ${relatedGuideFacets(g)}
      </article>
    `;

    pages.push({
      relativePath: `guides/${g.slug}/index.html`,
      canonicalUrl: `${BASE_URL}/guides/${g.slug}`,
      title: `${g.title} | LivWorthy`,
      description: `${g.headlineSummary} Comprehensive financial analysis of a ${g.currency} ${g.salaryMajor.toLocaleString()} salary in ${city.name}.`,
      robots: cap.hasDedicatedTaxAdapter ? 'index, follow' : 'noindex, follow',
      bodyContent: guideBody,
      structuredData: guideStructuredData,
      changefreq: 'monthly',
      priority: 0.8,
    });
  }

  // 6b. Priority Authority Hub Pages (Salary After Tax, Salary Needed, Cost of Living)
  const PROGRAMMATIC_PAGES = [
    SEO_LANDING_PAGES['salary-after-tax-nyc'],
    SEO_LANDING_PAGES['salary-needed-nyc'],
    SEO_LANDING_PAGES['cost-of-living-nyc'],
    SEO_LANDING_PAGES['salary-after-tax-london'],
    SEO_LANDING_PAGES['salary-needed-london'],
    SEO_LANDING_PAGES['salary-after-tax-dubai'],
  ];

  for (const progPage of PROGRAMMATIC_PAGES) {
    if (!progPage) continue;
    const rendered = SeoPageRenderer.render(progPage);
    pages.push({
      relativePath: `${progPage.slug}/index.html`,
      canonicalUrl: rendered.canonicalUrl,
      title: rendered.title,
      description: rendered.description,
      robots: rendered.robots,
      bodyContent: wrapArticleBody(rendered.canonicalUrl.replace(BASE_URL, ''), rendered.bodyContent),
      structuredData: rendered.structuredData,
      changefreq: rendered.changefreq,
      priority: rendered.priority,
    });
  }

  // 6b-2. Stage 4 SEO Cleanup (Dec 2026 audit): explicit editorial demotions.
  // Applied to every assembled page before the quality gate and sitemap
  // generation, so demoted pages automatically drop out of all sitemaps
  // (sitemaps are built only from pages with robots 'index, follow').
  // Nothing is deleted; every demotion is a reversible noindex.
  const STAGE4_DEMOTED_RELOCATION_SLUGS = new Set([
    'mumbai-to-dubai',
    'mumbai-to-singapore',
    'bengaluru-to-singapore',
  ]);
  const STAGE4_DEMOTED_CITY_TOOL_PATHS = new Set([
    'salary-after-tax/new-york',
    'salary-needed/new-york',
    'cost-of-living/new-york',
    'salary-after-tax/london',
    'salary-needed/london',
    'salary-after-tax/dubai',
  ]);
  const STAGE4_LOCALIZED_GUIDE_CITY_LOCALES = new Set([
    'es', 'fr', 'ar', 'de', 'pt', 'hi', 'ur', 'zh', 'ja', 'nl', 'fi', 'ko', 'tr',
  ]);
  // Gap 2 (Germany Phase 1) + Gap 3 (Gulf completion) + Gap 4 (Netherlands)
  // + Gap 6 (Spain/France) + Gap 7 (Finland) + Gap 8 (Japan/Korea): a small
  // set of deep, natively written localized flagship guides is exempt from
  // demotion rule (2) and stays indexable — the two German guides, the
  // Arabic Riyadh flagship, the Dutch Amsterdam flagship, the Spanish
  // Madrid flagship, the French Paris flagship, the Finnish Helsinki
  // flagship, the Japanese Tokyo flagship, the Korean Seoul flagship and
  // the Turkish Berlin flagship (tr promoted to Tier 1, 12 Dec 2026).
  // Only these exact paths are promoted; every other localized guide/city
  // page remains noindex, follow.
  const STAGE4_PROMOTED_LOCALIZED_GUIDE_PATHS = new Set([
    'de/guides/berlin-80k/index.html',
    'de/guides/munich-90k/index.html',
    'ar/guides/riyadh-300k/index.html',
    'nl/guides/amsterdam-75k/index.html',
    'es/guides/madrid-50k/index.html',
    'fr/guides/paris-65k/index.html',
    'fi/guides/helsinki-48k/index.html',
    'ja/guides/tokyo-12m/index.html',
    'ko/guides/seoul-60m/index.html',
    'tr/guides/berlin-80k/index.html',
  ]);
  let stage4Demotions = 0;
  for (const page of pages) {
    const rel = page.relativePath;

    // (1) /en/* duplicate pages: noindex, follow, following the existing
    // pattern for demoted pages in this generator (self-canonical retained —
    // every other noindex page on the site is self-canonical; pointing these
    // canonicals at the root equivalents would duplicate the root pages'
    // canonical URLs and break the site's duplicate-canonical invariant and
    // the content audit's sitemap/noindex contradiction check).
    if (rel === 'en/index.html' || rel.startsWith('en/')) {
      if (page.robots !== 'noindex, follow') stage4Demotions++;
      page.robots = 'noindex, follow';
      continue;
    }

    // (2) Localized guide + city pages in the 9 non-English locales:
    // noindex, follow (localized tool pages and locale hubs stay indexable).
    const localizedGuideCityMatch = rel.match(/^([a-z]{2})\/(?:guides|cities)\//);
    if (localizedGuideCityMatch && STAGE4_LOCALIZED_GUIDE_CITY_LOCALES.has(localizedGuideCityMatch[1]) && !STAGE4_PROMOTED_LOCALIZED_GUIDE_PATHS.has(rel)) {
      if (page.robots !== 'noindex, follow') stage4Demotions++;
      page.robots = 'noindex, follow';
      continue;
    }

    // (3) Unverified relocation corridors: noindex, follow.
    const relocationMatch = rel.match(/^relocation\/([^/]+)\/index\.html$/);
    if (relocationMatch && STAGE4_DEMOTED_RELOCATION_SLUGS.has(relocationMatch[1])) {
      if (page.robots !== 'noindex, follow') stage4Demotions++;
      page.robots = 'noindex, follow';
      continue;
    }

    // (4) Per-city tool pages: noindex, follow (main tool pages stay indexable).
    const pagePath = rel.replace(/\/index\.html$/, '');
    if (STAGE4_DEMOTED_CITY_TOOL_PATHS.has(pagePath)) {
      if (page.robots !== 'noindex, follow') stage4Demotions++;
      page.robots = 'noindex, follow';
      continue;
    }
  }
  if (stage4Demotions > 0) {
    console.log(`[Stage 4 Cleanup] Demoted ${stage4Demotions} pages to noindex, follow (en duplicates, localized guide/city pages, unverified corridors, per-city tool pages).`);
  }

  // 6c. Apply Deterministic Quality Gate across all generated pages
  function determinePageTypeForGate(rel: string): string {
    if (rel.includes('reports/')) return 'empirical-report';
    if (rel === 'index.html' || /^[a-z]{2}\/index\.html$/.test(rel)) return 'homepage';
    if (rel.includes('salary-worth')) return 'calculator-salary-worth';
    if (rel.includes('salary-needed')) return 'calculator-salary-needed';
    if (rel.includes('salary-after-tax')) return 'calculator-salary-after-tax';
    if (rel.includes('cost-of-living')) return 'calculator-cost-of-living';
    if (rel.includes('compare')) return 'calculator-compare';
    if (rel.includes('job-offers') || rel.includes('job-offer-comparison')) return 'calculator-job-offers';
    if (rel.includes('budget-tracker')) return 'calculator-budget-tracker';
    if (rel.includes('retirement-tracker')) return 'calculator-retirement-tracker';
    if (rel.includes('retire-abroad')) return 'calculator-retire-abroad';
    if (rel.includes('cities/')) return 'city-intelligence';
    if (rel.includes('countries/')) return 'country-intelligence';
    if (rel.includes('guides/')) return 'salary-guide';
    if (rel.includes('relocation/')) return 'relocation-corridor';
    if (['about/index.html', 'methodology/index.html', 'sources/index.html', 'editorial-policy/index.html', 'data-policy/index.html', 'corrections/index.html', 'terms/index.html', 'privacy/index.html', 'contact/index.html'].includes(rel)) return 'trust-policy';
    return 'general-landing';
  }

  let qualityGateDemotions = 0;
  for (const page of pages) {
    if (page.robots === 'index, follow') {
      const pType = determinePageTypeForGate(page.relativePath);
      const meaningfulText = extractMeaningfulHtmlText(page.bodyContent);
      const meaningfulWords = calculateEffectiveWordCount(meaningfulText);
      const h1Match = page.bodyContent.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
      const h1Text = h1Match ? extractCleanText(h1Match[1]) : '';

      const gate = canBeIndexed({
        url: page.canonicalUrl,
        relativePath: page.relativePath,
        title: page.title,
        description: page.description,
        h1Text,
        robots: page.robots,
        meaningfulWords,
        pageType: pType,
      });

      if (!gate.canBeIndexed) {
        page.robots = 'noindex, follow';
        qualityGateDemotions++;
      }
    }
  }
  if (qualityGateDemotions > 0) {
    console.log(`[Quality Gate] Demoted ${qualityGateDemotions} thin/unverified pages to noindex, follow to protect publisher trust.`);
  }

  // Schema division (Nick, 13 Dec 2026): distribute the full keyword
  // schema by topic relevance across existing pages; homepage stays light.
  {
    const pagePaths = pages.map((p) => p.relativePath.replace(/\/index\.html$/, '').replace(/^index\.html$/, ''));
    const division = divideSchema(pagePaths);
    const acc = division.accounting;
    console.log(
      `[Schema Division] ${acc.assignedAlternateName}/${acc.totalAlternateName} alternateName + ` +
        `${acc.assignedKnowsAbout}/${acc.totalKnowsAbout} knowsAbout assigned across ${acc.pagesUsed} pages; ` +
        `max ${acc.maxEntriesOnOnePage} entries on one page. By type: ${JSON.stringify(acc.byPageType)}`,
    );
    if (acc.assignedAlternateName !== acc.totalAlternateName || acc.assignedKnowsAbout !== acc.totalKnowsAbout) {
      throw new Error('[Schema Division] coverage accounting mismatch — entries would be lost');
    }
    for (const page of pages) {
      const pathKey = page.relativePath.replace(/\/index\.html$/, '').replace(/^index\.html$/, '');
      const bucket = division.buckets.get(pathKey);
      if (!bucket || (bucket.alternateName.length === 0 && bucket.knowsAbout.length === 0)) continue;
      const orgNode: any = {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#organization`,
        name: 'LivWorthy',
        url: `${BASE_URL}/`,
      };
      if (bucket.alternateName.length) orgNode.alternateName = bucket.alternateName;
      if (bucket.knowsAbout.length) orgNode.knowsAbout = bucket.knowsAbout;
      const sd = page.structuredData;
      if (sd && Array.isArray(sd['@graph'])) {
        sd['@graph'] = [...sd['@graph'], orgNode];
      } else if (sd && typeof sd === 'object') {
        page.structuredData = { '@context': 'https://schema.org', '@graph': [sd, orgNode] };
      } else {
        page.structuredData = { '@context': 'https://schema.org', '@graph': [orgNode] };
      }
    }
  }

  // Write all static HTML files
  const allCanonicalUrls = new Set(pages.map((p) => p.canonicalUrl));
  let generatedCount = 0;
  for (const page of pages) {
    const outFilePath = path.join(distDir, page.relativePath);
    const outDirPath = path.dirname(outFilePath);
    if (!fs.existsSync(outDirPath)) {
      fs.mkdirSync(outDirPath, { recursive: true });
    }

    const html = renderPageHtml(baseHtml, page, false, compiledCss, allCanonicalUrls);
    fs.writeFileSync(outFilePath, html);
    generatedCount++;
  }

  // Write empirical report downloadable CSV & JSON datasets
  for (const dl of empiricalReports.downloads) {
    for (const base of [distDir, publicDir]) {
      const outPath = path.join(base, dl.relativePath);
      const outDir = path.dirname(outPath);
      if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
      }
      fs.writeFileSync(outPath, dl.content, 'utf-8');
    }
  }

  console.log(`[SEO Generator] Successfully prerendered ${generatedCount} static HTML pages.`);

  // 7. Generate Segmented Sitemaps & Sitemap Index
  generateSitemaps(distDir, publicDir, pages);

  // 8. Ensure robots.txt, llms.txt & ads.txt
  writeStaticFiles(distDir, publicDir);

  // 9. Content Gap Report
  runContentGapReport();
}

function createDirectoryPages(): SeoPage[] {
  const pages: SeoPage[] = [];

  // 1. Countries Directory (/countries)
  const allCountriesList = Object.values(COUNTRIES).sort((a, b) => a.name.localeCompare(b.name));
  const countriesStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Countries Directory', item: `${BASE_URL}/countries` },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: 'Countries & Regional Markets Directory | LivWorthy',
        url: `${BASE_URL}/countries`,
        description: 'Explore verified statutory income tax systems, cost of living benchmarks, and purchasing power parity across 39 international markets.',
        publisher: { '@id': `${BASE_URL}/#organization` },
      },
    ],
  };

  const countriesBody = `
    <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6">
        <a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#102A2E] font-bold">Countries Directory</span>
      </nav>
      <div class="max-w-3xl mb-8">
        <span class="text-xs font-bold uppercase tracking-wider text-[#167D75]">Global Markets Directory</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] mt-1 tracking-tight">Countries &amp; Regional Markets</h1>
        <p class="text-base text-[#60706D] mt-3 leading-relaxed">
          Comprehensive directory of the 39 commercial markets covered by LivWorthy. Explore statutory income tax calculation schedules, metropolitan living cost indexes, and verified economic data sources for each jurisdiction.
        </p>
      </div>

      <div class="lw-fluid-grid lw-fluid-grid--sm">
        ${allCountriesList.map((country) => {
          const cap = CapabilityResolver.resolve(country.id);
          const hasTax = cap.hasDedicatedTaxAdapter;
          const countryCities = Object.values(CITIES).filter((c) => c.countryId === country.id);
          return `
            <a href="/countries/${country.id.toLowerCase()}" class="p-5 bg-white border border-[#DCE3E0] rounded-xl hover:border-[#167D75] hover:shadow-sm transition-all flex flex-col justify-between group">
              <div>
                <div class="flex items-center justify-between mb-2">
                  <span class="font-extrabold text-base text-[#102A2E] group-hover:text-[#167D75] transition-colors">${escapeHtml(country.name)}</span>
                  <span class="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#F7F8F5] text-[#60706D] border border-[#DCE3E0]">${country.id}</span>
                </div>
                <div class="flex items-center gap-2 text-xs text-[#60706D] mb-3">
                  <span>Currency: <strong class="text-[#102A2E]">${country.defaultCurrency}</strong></span>
                  <span>•</span>
                  <span>${countryCities.length} ${countryCities.length === 1 ? 'City' : 'Cities'}</span>
                </div>
              </div>
              <div class="pt-3 border-t border-[#F7F8F5] flex items-center justify-between">
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-none ${hasTax ? 'bg-[#DDF2EC] text-[#0D524D]' : 'bg-[#EEF2F0] text-[#334D4A]'}">
                  ${hasTax ? `Verified Tax (${cap.taxYear || LATEST_STATUTORY_TAX_YEAR})` : 'Cost of Living'}
                </span>
                <span class="text-xs font-bold text-[#167D75] group-hover:translate-x-0.5 transition-transform">View →</span>
              </div>
            </a>
          `;
        }).join('')}
      </div>
    </article>
  `;

  pages.push({
    relativePath: 'countries/index.html',
    canonicalUrl: `${BASE_URL}/countries`,
    title: 'Countries: Salary, Tax & Living Data | LivWorthy',
    description: 'Explore verified statutory income tax systems, cost of living benchmarks, and purchasing power parity across 39 international markets.',
    robots: 'index, follow',
    bodyContent: countriesBody,
    structuredData: countriesStructuredData,
    changefreq: 'weekly',
    priority: 0.9,
  });

  // 2. Cities Directory (/cities)
  const allCitiesList = Object.values(CITIES).sort((a, b) => a.name.localeCompare(b.name));
  const citiesStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Cities Directory', item: `${BASE_URL}/cities` },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: 'Cities & Metropolitan Hubs Directory | LivWorthy',
        url: `${BASE_URL}/cities`,
        description: `Directory of ${allCitiesList.length} global cities. Explore cost of living indices, fair-market rents, local statutory tax rates, and salary benchmarks.`,
        publisher: { '@id': `${BASE_URL}/#organization` },
      },
    ],
  };

  const citiesBody = `
    <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6">
        <a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#102A2E] font-bold">Cities Directory</span>
      </nav>
      <div class="max-w-3xl mb-8">
        <span class="text-xs font-bold uppercase tracking-wider text-[#167D75]">Metropolitan Hubs Directory</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] mt-1 tracking-tight">Cities &amp; Metropolitan Hubs</h1>
        <p class="text-base text-[#60706D] mt-3 leading-relaxed">
          Directory of ${allCitiesList.length} major metropolitan areas benchmarked by LivWorthy. Inspect cost of living indices (indexed to NYC = 100), statutory tax jurisdictions, and fair-market housing benchmarks. Take-home pay is shown only where verified tax tables are modelled; other cities show living costs honestly labelled.
        </p>
      </div>
      ${facetNavHtml('Browse cities by facet', [
        {
          label: 'By country',
          links: [...new Map(allCitiesList.map((c) => [c.countryId, c])).values()]
            .sort((a, b) => (COUNTRIES[a.countryId]?.name || a.countryId).localeCompare(COUNTRIES[b.countryId]?.name || b.countryId))
            .map((c) => ({ label: COUNTRIES[c.countryId]?.name || c.countryId, href: `/countries/${c.countryId.toLowerCase()}` })),
        },
        { label: 'By facet', links: CORE_FACETS },
      ])}

      <div class="lw-fluid-grid lw-fluid-grid--sm">
        ${allCitiesList.map((city) => {
          const country = COUNTRIES[city.countryId];
          const countryName = country ? country.name : city.countryId;
          return `
            <a href="/cities/${city.id}" class="p-5 bg-white border border-[#DCE3E0] rounded-xl hover:border-[#167D75] hover:shadow-sm transition-all flex flex-col justify-between group">
              <div>
                <div class="flex items-center justify-between mb-1">
                  <span class="font-extrabold text-base text-[#102A2E] group-hover:text-[#167D75] transition-colors">${escapeHtml(city.name)}</span>
                  <span class="text-xs font-mono font-semibold px-1.5 py-0.5 rounded bg-[#F7F8F5] text-[#60706D] border border-[#DCE3E0]">${city.currency}</span>
                </div>
                <div class="text-xs text-[#60706D] mb-3">
                  <span>${escapeHtml(countryName)}</span>
                  ${city.metroAreaName && city.metroAreaName !== city.name ? ` • <span class="italic text-[11px]">${escapeHtml(city.metroAreaName)}</span>` : ''}
                </div>
              </div>
              <div class="pt-3 border-t border-[#F7F8F5] flex items-center justify-between">
                <span class="text-xs text-[#167D75] font-semibold">
                  COL Index: <strong>${city.colIndexBase100NYC}</strong> (NYC=100)
                </span>
                <span class="text-xs font-bold text-[#167D75] group-hover:translate-x-0.5 transition-transform">Explore →</span>
              </div>
            </a>
          `;
        }).join('')}
      </div>
    </article>
  `;

  pages.push({
    relativePath: 'cities/index.html',
    canonicalUrl: `${BASE_URL}/cities`,
    title: `${allCitiesList.length} Cities: Salary After Tax, Rent & Cost of Living | LivWorthy`,
    description: `Directory of ${allCitiesList.length} global cities: cost of living, fair-market rent, local tax and salary benchmarks, with take-home pay shown only where verified tax tables are modelled.`,
    robots: 'index, follow',
    bodyContent: citiesBody,
    structuredData: citiesStructuredData,
    changefreq: 'weekly',
    priority: 0.9,
  });

  // 2b. States Directory (/states) — indexable states only (quality gate).
  const indexableStates = Object.values(VERIFIED_STATE_EDITORIAL)
    .filter((st) => statePageQualityGate(st).pass)
    .sort((a, b) => a.stateName.localeCompare(b.stateName));
  const statesBody = `
    <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6">
        <a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#102A2E] font-bold">States &amp; Regions</span>
      </nav>
      <div class="max-w-3xl mb-8">
        <span class="text-xs font-bold uppercase tracking-wider text-[#167D75]">State Salary Intelligence</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] mt-1 tracking-tight">Salary After Tax by State</h1>
        <p class="text-base text-[#60706D] mt-3 leading-relaxed">
          State income tax changes what the same salary leaves you — and rent decides what is actually left. Each state page traces a worked example line by line from official tax parameters, shows the biweekly paycheck, and subtracts a sourced rent benchmark. New states are added in verified batches; a state appears here only when its figures pass our quality gate.
        </p>
        <p class="text-base text-[#60706D] mt-3 leading-relaxed">
          The spread is wider than most people expect. Arizona taxes income at a flat 2.5% after a federal-aligned standard deduction, while Virginia's top 5.75% rate starts at just $17,000 of taxable income. Pennsylvania's headline 3.07% looks gentle until Philadelphia's 3.735% resident wage tax lands on top. Colorado replaced its flat tax with graduated brackets in 2027; North Carolina cut its flat rate to 3.49%; Georgia's scheduled cuts depend on revenue tests. None of that is visible in a gross salary offer — which is why every state page here starts from the same $75,000 example, applies 2027 federal parameters, and shows exactly what survives. Compare any two states side by side, then run your own offer through the <a href="/salary-after-tax" class="underline decoration-[#C7D8D4] underline-offset-2 hover:text-[#167D75]">salary-after-tax calculator</a> and check the <a href="/cities" class="underline decoration-[#C7D8D4] underline-offset-2 hover:text-[#167D75]">city pages</a> for the metro you are actually moving to.
        </p>
      </div>
      ${facetNavHtml('Browse states by facet', [
        { label: 'State', links: indexableStates.map((st) => ({ label: st.stateName, href: `/states/${st.slug}` })) },
        { label: 'By facet', links: CORE_FACETS },
      ])}
      <div class="lw-fluid-grid lw-fluid-grid--sm">
        ${indexableStates.map((st) => `
          <a href="/states/${st.slug}" class="p-5 bg-white border border-[#DCE3E0] hover:border-[#167D75] hover:shadow-sm transition-all block group">
            <span class="font-extrabold text-base text-[#102A2E] group-hover:text-[#167D75] transition-colors block">${st.stateName}</span>
            <span class="text-xs text-[#60706D] block mt-1">${st.countryName} • ${st.tax.taxYear} tax parameters</span>
            <span class="text-xs text-[#60706D] block mt-2">Rent benchmark: ${st.topMetro.name}</span>
            <span class="text-xs font-bold text-[#167D75] block mt-3">View →</span>
          </a>`).join('')}
      </div>
    </article>
  `;
  pages.push({
    relativePath: 'states/index.html',
    canonicalUrl: `${BASE_URL}/states`,
    title: `Salary After Tax in ${indexableStates.length} US States: Take-Home Pay & Rent | LivWorthy`,
    description: 'State-by-state salary after tax with traced worked examples, biweekly take-home pay, sourced rent benchmarks, and what is left each month.',
    robots: 'index, follow',
    bodyContent: statesBody,
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'States & Regions', item: `${BASE_URL}/states` },
        ]},
        { '@type': 'CollectionPage', name: 'Salary After Tax by State | LivWorthy', url: `${BASE_URL}/states`, publisher: { '@id': `${BASE_URL}/#organization` } },
      ],
    },
    changefreq: 'weekly',
    priority: 0.9,
  });


  // 2c. Data Archive (/archive) — previous-year data, clearly labeled by
  // year. Main site framing is 2027-28; older figures live here, not deleted.
  const archiveBody = `
    <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6">
        <a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#102A2E] font-bold">Data Archive</span>
      </nav>
      <div class="max-w-3xl mb-8">
        <span class="text-xs font-bold uppercase tracking-wider text-[#167D75]">Previous Years</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] mt-1 tracking-tight">LivWorthy Data Archive</h1>
        <p class="text-base text-[#60706D] mt-3 leading-relaxed">
          LivWorthy now publishes on a 2027-28 basis: current tax rules, current rents, and the salary you would actually keep. This archive keeps the previous years' guides and figures available, clearly labeled by year, so anyone checking an older number can see exactly what it was and when it applied. Nothing here is deleted; it is simply no longer the current figure. For today's numbers start from the <a href="/salary-after-tax" class="underline decoration-[#C7D8D4] underline-offset-2 hover:text-[#167D75]">salary-after-tax calculator</a>, the <a href="/states" class="underline decoration-[#C7D8D4] underline-offset-2 hover:text-[#167D75]">state pages</a>, or the <a href="/cities" class="underline decoration-[#C7D8D4] underline-offset-2 hover:text-[#167D75]">city directory</a>.
        </p>
      </div>
      <section class="mb-10">
        <h2 class="text-xl font-extrabold text-[#102A2E] mb-3">2026 salary guides</h2>
        <p class="text-sm text-[#60706D] mb-4 leading-relaxed">These guides were researched and published through 2026. Figures inside carry their own observation dates and sources; where a 2027 figure has since replaced a 2026 one, the current city and state pages show the new number.</p>
        <div class="lw-fluid-grid">
          ${POPULAR_GUIDES_LIST.map((g) => `
            <a href="/guides/${g.slug}" class="p-5 bg-white border border-[#DCE3E0] hover:border-[#167D75] hover:shadow-sm transition-all block group">
              <span class="text-xs font-bold uppercase tracking-wider text-[#167D75] block">2026 guide</span>
              <span class="font-extrabold text-base text-[#102A2E] group-hover:text-[#167D75] transition-colors block mt-1">${escapeHtml(g.title)}</span>
              <span class="text-xs font-bold text-[#167D75] block mt-3">Read the 2026 guide →</span>
            </a>`).join('')}
        </div>
      </section>
      <section>
        <h2 class="text-xl font-extrabold text-[#102A2E] mb-3">How to read archived figures</h2>
        <p class="text-sm text-[#60706D] leading-relaxed max-w-3xl">
          Tax parameters apply to the tax year named on each page. Rents carry an observation period — the month or quarter the source measured. If you are comparing an archived figure with a current one, compare like with like: same salary, same household, same city. Our <a href="/blog/gross-vs-net-salary-explained" class="underline decoration-[#C7D8D4] underline-offset-2 hover:text-[#167D75]">gross vs net explainer</a> and the <a href="/guides" class="underline decoration-[#C7D8D4] underline-offset-2 hover:text-[#167D75]">current guides directory</a> are the fastest way back to 2027-28 numbers.
        </p>
      </section>
    </article>
  `;
  pages.push({
    relativePath: 'archive/index.html',
    canonicalUrl: `${BASE_URL}/archive`,
    title: 'Data Archive: Previous Years (2026 and Earlier) | LivWorthy',
    description: 'Archived LivWorthy salary and cost-of-living data by year. Main site publishes 2027-28 figures; 2026 and earlier guides remain available here, clearly labeled.',
    robots: 'index, follow',
    bodyContent: archiveBody,
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Data Archive', item: `${BASE_URL}/archive` },
        ]},
        { '@type': 'CollectionPage', name: 'LivWorthy Data Archive', url: `${BASE_URL}/archive`, publisher: { '@id': `${BASE_URL}/#organization` } },
      ],
    },
    changefreq: 'monthly',
    priority: 0.5,
  });

  // 3. Guides Directory (/guides)
  const guidesStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides Directory', item: `${BASE_URL}/guides` },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: 'Salary & Relocation Intelligence Guides | LivWorthy',
        url: `${BASE_URL}/guides`,
        description: 'Authoritative salary, statutory tax, and cost of living guides for major metropolitan areas worldwide.',
        publisher: { '@id': `${BASE_URL}/#organization` },
      },
    ],
  };

  const guidesBody = `
    <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6">
        <a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#102A2E] font-bold">Salary Guides</span>
      </nav>
      <div class="max-w-3xl mb-8">
        <span class="text-xs font-bold uppercase tracking-wider text-[#167D75]">Editorial Intelligence</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] mt-1 tracking-tight">Salary &amp; Relocation Intelligence Guides</h1>
        <p class="text-base text-[#60706D] mt-3 leading-relaxed">
          ${POPULAR_GUIDES_LIST.length} guides across ${new Set(POPULAR_GUIDES_LIST.map((g) => g.cityId)).size} cities, each answering one exact question: is this salary enough in this city, after tax and rent? Pick a city or an amount below, or run your own salary through the calculator.
        </p>
      </div>
      ${facetNavHtml('Browse salary guides by facet', [
        {
          label: 'By city',
          links: [...POPULAR_GUIDES_LIST]
            .sort((a, b) => (CITIES[a.cityId]?.name || a.cityId).localeCompare(CITIES[b.cityId]?.name || b.cityId) || a.salaryMajor - b.salaryMajor)
            .map((g) => ({ label: `${CITIES[g.cityId]?.name || g.cityId} ${g.currency} ${g.salaryMajor.toLocaleString()}`, href: `/guides/${g.slug}` })),
        },
        { label: 'By facet', links: CORE_FACETS },
      ])}

      <div class="lw-fluid-grid">
        ${POPULAR_GUIDES_LIST.map((g) => {
          const city = CITIES[g.cityId];
          const country = COUNTRIES[g.countryId];
          return `
            <a href="/guides/${g.slug}" class="p-6 bg-white border border-[#DCE3E0] rounded-2xl hover:border-[#167D75] hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div class="flex items-center justify-between mb-3">
                  <span class="text-xs font-bold uppercase tracking-wider text-[#167D75]">${city?.name || g.cityId} • ${country?.name || g.countryId}</span>
                  <span class="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#F7F8F5] text-[#102A2E] border border-[#DCE3E0]">${g.currency} ${g.salaryMajor.toLocaleString()}</span>
                </div>
                <h2 class="text-xl font-extrabold text-[#102A2E] group-hover:text-[#167D75] transition-colors mb-2 leading-snug">
                  ${escapeHtml(g.title)}
                </h2>
                <p class="text-xs text-[#60706D] line-clamp-3 leading-relaxed">
                  ${escapeHtml(g.headlineSummary)}
                </p>
              </div>
              <div class="pt-4 mt-4 border-t border-[#F7F8F5] flex items-center justify-between text-xs">
                <span class="text-[#60706D] font-medium">Read Full Analysis</span>
                <span class="font-bold text-[#167D75] group-hover:translate-x-1 transition-transform">Read Guide →</span>
              </div>
            </a>
          `;
        }).join('')}
      </div>
    </article>
  `;

  pages.push({
    relativePath: 'guides/index.html',
    canonicalUrl: `${BASE_URL}/guides`,
    title: `${POPULAR_GUIDES_LIST.length} Salary-by-City Guides: Is It Enough After Tax and Rent? | LivWorthy`,
    description: `${POPULAR_GUIDES_LIST.length} salary-by-city guides across ${new Set(POPULAR_GUIDES_LIST.map((g) => g.cityId)).size} cities: take-home pay after tax, rent, living costs and what is left each month — every figure sourced and year-labelled.`,
    robots: 'index, follow',
    bodyContent: guidesBody,
    structuredData: guidesStructuredData,
    changefreq: 'weekly',
    priority: 0.9,
  });

  // 4. Comparisons Directory (/compare)
  const comparisonsStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'City Comparisons', item: `${BASE_URL}/compare` },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: 'City Comparisons & Cross-Border Intelligence | LivWorthy',
        url: `${BASE_URL}/compare`,
        description: 'Bilateral metropolitan comparisons evaluating disposable income, statutory taxes, and purchasing power parity across major global cities.',
        publisher: { '@id': `${BASE_URL}/#organization` },
      },
    ],
  };

  const comparisonsBody = `
    <article class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6">
        <a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#102A2E] font-bold">City Comparisons</span>
      </nav>
      <div class="max-w-3xl mb-8">
        <span class="text-xs font-bold uppercase tracking-wider text-[#167D75]">Cross-Border Intelligence</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] mt-1 tracking-tight">City Living &amp; Salary Comparisons</h1>
        <p class="text-base text-[#60706D] mt-3 leading-relaxed">
          Comprehensive bilateral comparisons benchmarked by LivWorthy. Inspect disposable income equivalence, progressive statutory tax differentials, local fair-market housing costs, and purchasing power parity between metropolitan centers.
        </p>
      </div>

      <div class="lw-fluid-grid">
        ${COMPARISONS.map((comp) => {
          const cityA = CITIES[comp.cityAId];
          const cityB = CITIES[comp.cityBId];
          if (!cityA || !cityB) return '';
          return `
            <a href="/compare/${comp.slug}" class="p-6 bg-white border border-[#DCE3E0] rounded-2xl hover:border-[#167D75] hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div class="flex items-center justify-between mb-3 text-xs font-bold uppercase tracking-wider text-[#167D75]">
                  <span>${escapeHtml(cityA.name)} vs ${escapeHtml(cityB.name)}</span>
                  <span class="font-mono text-[#60706D]">${cityA.currency} / ${cityB.currency}</span>
                </div>
                <h2 class="text-xl font-extrabold text-[#102A2E] group-hover:text-[#167D75] transition-colors mb-3 leading-snug">
                  ${escapeHtml(cityA.name)} vs ${escapeHtml(cityB.name)}: Salary &amp; Living Costs
                </h2>
                <div class="grid grid-cols-2 gap-2 text-xs bg-[#F7F8F5] p-3 rounded-lg border border-[#DCE3E0]">
                  <div>
                    <div class="font-bold text-[#102A2E]">${escapeHtml(cityA.name)}</div>
                    <div class="text-[#60706D]">COL: ${cityA.colIndexBase100NYC} (NYC=100)</div>
                  </div>
                  <div>
                    <div class="font-bold text-[#102A2E]">${escapeHtml(cityB.name)}</div>
                    <div class="text-[#60706D]">COL: ${cityB.colIndexBase100NYC} (NYC=100)</div>
                  </div>
                </div>
              </div>
              <div class="pt-4 mt-4 border-t border-[#F7F8F5] flex items-center justify-between text-xs">
                <span class="text-[#60706D] font-medium">Compare Living Standards</span>
                <span class="font-bold text-[#167D75] group-hover:translate-x-1 transition-transform">View Comparison →</span>
              </div>
            </a>
          `;
        }).filter(Boolean).join('')}
      </div>
    </article>
  `;

  pages.push({
    relativePath: 'compare/index.html',
    canonicalUrl: `${BASE_URL}/compare`,
    title: 'City Cost of Living Comparisons | LivWorthy',
    description: 'Compare statutory income taxes, cost of living, fair-market rents, and purchasing power between major world cities. Deterministic cross-border intelligence.',
    robots: 'index, follow',
    bodyContent: comparisonsBody,
    structuredData: comparisonsStructuredData,
    changefreq: 'weekly',
    priority: 0.9,
  });

  return pages;
}

function createTransparencyPages(): SeoPage[] {
  const pages: SeoPage[] = [];
  const UPDATED = 'December 14, 2026';
  const link = 'text-[#167D75] underline font-medium';
  const trustLinks = `
        <div class="mt-10 pt-6 border-t border-[#DCE3E0] flex flex-wrap gap-4 text-sm font-semibold text-[#0D524D]">
          <a href="/about" class="hover:underline">About LivWorthy →</a>
          <a href="/founder" class="hover:underline">Founder — Nick Rio →</a>
          <a href="/authors" class="hover:underline">Editorial Team →</a>
          <a href="/methodology" class="hover:underline">Calculation Methodology →</a>
          <a href="/sources" class="hover:underline">Verified Sources Registry →</a>
          <a href="/editorial-policy" class="hover:underline">Editorial Policy →</a>
          <a href="/corrections" class="hover:underline">Corrections &amp; Feedback →</a>
          <a href="/how-we-make-money" class="hover:underline">How We Make Money →</a>
          <a href="/privacy" class="hover:underline">Privacy Policy →</a>
          <a href="/cookie-policy" class="hover:underline">Cookie Policy →</a>
          <a href="/contact" class="hover:underline">Contact →</a>
        </div>`;

  // /about
  pages.push({
    relativePath: 'about/index.html',
    canonicalUrl: `${BASE_URL}/about`,
    title: 'About LivWorthy — Founded 2025, New York | Salary & Cost of Living',
    description:
      'LivWorthy was founded in 2025 by Nick Rio and is headquartered in New York, United States. Salary-after-tax and cost-of-living calculators and guides built on verified official sources.',
    robots: 'index, follow',
    priority: 0.8,
    changefreq: 'monthly',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          name: 'About LivWorthy',
          url: `${BASE_URL}/about`,
          description: PLATFORM_IDENTITY.coreDefinition,
          publisher: { '@id': `${BASE_URL}/#organization` },
          mainEntity: { '@id': `${BASE_URL}/#organization` },
        },
        {
          '@type': 'Organization',
          '@id': `${BASE_URL}/#organization`,
          name: 'LivWorthy',
          url: `${BASE_URL}/`,
          logo: `${BASE_URL}/logo.png`,
          description: PLATFORM_IDENTITY.coreDefinition,
          ...ORG_IDENTITY,
        },
      ],
    },
    bodyContent: `
      <article class="max-w-4xl mx-auto px-4 py-8">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6"><a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#1B3A3F] font-bold">About</span></nav>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">About LivWorthy</h1>
        <p class="mt-3 text-lg text-[#334D4A] leading-relaxed font-medium">${PLATFORM_IDENTITY.coreDefinition}</p>
        <p class="mt-2 text-xs text-[#60706D]">Last updated ${UPDATED}</p>

        <section class="mt-8 p-6 bg-[#F7F8F5] border border-[#DCE3E0] space-y-3">
          <h2 class="text-xl font-bold text-[#102A2E]">Who runs LivWorthy</h2>
          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#334D4A]">
            <div><dt class="font-bold text-[#102A2E]">Founder &amp; editor</dt><dd class="mt-1"><a href="/founder" class="${link}">Nick Rio</a></dd></div>
            <div><dt class="font-bold text-[#102A2E]">Founded</dt><dd class="mt-1">2025</dd></div>
            <div><dt class="font-bold text-[#102A2E]">Headquarters</dt><dd class="mt-1">New York, United States</dd></div>
            <div><dt class="font-bold text-[#102A2E]">Contact</dt><dd class="mt-1"><a href="mailto:contact@livworthy.com" class="${link}">contact@livworthy.com</a> · <a href="/contact" class="${link}">all contact options</a></dd></div>
          </dl>
          <p class="text-sm text-[#334D4A] leading-relaxed">LivWorthy is an independent publication founded and edited by Nick Rio. Editorial decisions, calculator data and corrections are his responsibility; the named editor for everything on this site is Nick Rio.</p>
        </section>

        <section class="mt-8 space-y-4 text-sm text-[#334D4A] leading-relaxed">
          <h2 class="text-xl font-bold text-[#102A2E]">The editorial team</h2>
          <p>Guides and articles carry a named byline from the LivWorthy Editorial Team, assigned by coverage area: <a href="/authors/sarah-mitchell" class="${link}">Sarah Mitchell</a> covers salary, tax and paychecks; <a href="/authors/emily-carter" class="${link}">Emily Carter</a> covers rent, cost of living and family money; <a href="/authors/daniel-brooks" class="${link}">Daniel Brooks</a> covers jobs, careers and earning money online; <a href="/authors/james-carter" class="${link}">James Carter</a> covers business, banking and investing basics; and <a href="/authors/michael-reed" class="${link}">Michael Reed</a> covers travel, relocation and city guides. Money Tips &amp; Hacks rotates across the team. Every article is reviewed by Nick Rio, founder and editor, before it publishes. Meet the team and see everything each author has written on the <a href="/authors" class="${link}">editorial team page</a>.</p>
        </section>

        <section class="mt-8 space-y-4 text-sm text-[#334D4A] leading-relaxed">
          <h2 class="text-xl font-bold text-[#102A2E]">What LivWorthy does</h2>
          <p>Gross compensation numbers are deceptive. A nominal $120,000 salary in one jurisdiction can produce a very different life compared with €80,000 or £75,000 elsewhere once statutory payroll withholdings, progressive regional income taxes, mandatory social insurance, and city-specific rent are accounted for. LivWorthy answers the question underneath every job offer and relocation: what is this income really worth, in this place?</p>
          <p>The site combines three things. First, <a href="/tools" class="${link}">calculators</a> — salary after tax, salary needed, cost of living, city comparison, rent affordability, budgeting and more — that run deterministic engines on official statutory tables. Second, city, country, state and profession guides that put a specific salary in a specific place and show the full monthly math. Third, everyday-money sections covering rent, jobs, tax, business, saving, debt, family, health, education and travel, plus a <a href="/blog" class="${link}">blog</a> and verified news on tax and rent changes.</p>
          <p>${PLATFORM_IDENTITY.mission}</p>
        </section>

        <section class="mt-8 space-y-4 text-sm text-[#334D4A] leading-relaxed">
          <h2 class="text-xl font-bold text-[#102A2E]">Editorial approach</h2>
          <p>Every figure we publish carries its year and a source link at the exact claim. Current guides target 2027–28; 2026 and earlier figures appear only where they are labelled as the computation vintage or in the <a href="/archive" class="${link}">Archive</a>. Where a cost-of-living basket is a LivWorthy modelled estimate rather than a directly sourced statistic, it is labelled as an estimate. Where we cannot verify a figure, we do not publish it as fact.</p>
          <p>Calculations are never produced by a language model: tax and living-cost math runs in deterministic code, and AI assistance in research and drafting is disclosed and human-reviewed under our <a href="/editorial-policy" class="${link}">editorial policy</a>. Errors, when found, are fixed and recorded in the public <a href="/corrections" class="${link}">corrections log</a>. How the site earns money — advertising and disclosed affiliate links — and why advertisers cannot influence figures is explained in <a href="/how-we-make-money" class="${link}">how we make money</a>.</p>
        </section>

        <section class="mt-8 space-y-3">
          <h2 class="text-xl font-bold text-[#102A2E]">Algorithmic principles</h2>
          <ul class="list-disc pl-5 text-sm text-[#334D4A] space-y-2">
            <li><strong>Deterministic calculations:</strong> ${PLATFORM_IDENTITY.zeroAiMathPolicy}</li>
            <li><strong>Minor-unit integer arithmetic:</strong> currency is handled in integer minor units (cents, pence, fils) to avoid floating-point errors.</li>
            <li><strong>No account needed:</strong> calculators work without registration; scenarios run in your browser. What we do collect — newsletter email, and consent-based analytics and advertising cookies — is set out in the <a href="/privacy" class="${link}">Privacy Policy</a>.</li>
          </ul>
        </section>
        ${trustLinks}
      </article>
    `,
  });

  // /methodology
  pages.push({
    relativePath: 'methodology/index.html',
    canonicalUrl: `${BASE_URL}/methodology`,
    title: 'Calculation Methodology & Financial Standards | LivWorthy',
    description: 'How LivWorthy calculates take-home pay and living costs: deterministic engines, statutory tax schedules, assumptions, limitations, update cadence and the 2027–28 data-year policy.',
    robots: 'index, follow',
    priority: 0.8,
    changefreq: 'monthly',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'LivWorthy Calculation Methodology',
      url: `${BASE_URL}/methodology`,
      description: 'Deterministic financial living intelligence architecture',
      publisher: { '@id': `${BASE_URL}/#organization` },
    },
    bodyContent: `
      <article class="max-w-4xl mx-auto px-4 py-8">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6"><a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#1B3A3F] font-bold">Methodology</span></nav>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E]">Calculation Methodology &amp; Standards</h1>
        <p class="mt-2 text-[#60706D]">Deterministic, reproducible, and verifiable financial living intelligence.</p>
        <p class="mt-2 text-xs text-[#60706D]">Maintained by Nick Rio, founder and editor · Last updated ${UPDATED}</p>

        <section class="mt-8 p-6 bg-[#E8F3F1] border border-[#BCE1DC] space-y-2">
          <h2 class="text-lg font-bold text-[#0D524D]">Deterministic calculation rule</h2>
          <p class="text-sm text-[#0D524D] leading-relaxed">${PLATFORM_IDENTITY.zeroAiMathPolicy}</p>
        </section>

        <section class="mt-8 space-y-4 text-sm text-[#334D4A] leading-relaxed">
          <h2 class="text-xl font-bold text-[#102A2E]">The calculation pipeline</h2>
          <div class="p-4 bg-white border border-[#DCE3E0] font-mono text-xs text-[#1B3A3F] space-y-1">
            <div>Gross Cash Compensation</div>
            <div class="text-[#167D75]">  ↓ Statutory Tax Engine (Federal + Regional/State + Municipal + Social Contributions)</div>
            <div>Statutory Net Take-Home Pay</div>
            <div class="text-[#167D75]">  ↓ Housing Benchmark (sourced median / fair-market rent for the city)</div>
            <div>Net Income After Shelter</div>
            <div class="text-[#167D75]">  ↓ Essential Living Costs Basket (food, transport, bills, health, essentials)</div>
            <div class="font-bold text-[#0D524D]">Uncommitted Disposable Cash &amp; Savings Capacity</div>
          </div>
          <p>To answer “what salary do I need to live in London or New York?”, LivWorthy also runs the pipeline backwards: a bounded inverse solver finds the gross salary that covers target housing, living costs and a desired savings amount through the same progressive tax brackets.</p>
        </section>

        <section class="mt-8 space-y-3 text-sm text-[#334D4A] leading-relaxed">
          <h2 class="text-xl font-bold text-[#102A2E]">Assumptions</h2>
          <ul class="list-disc pl-5 space-y-2">
            <li><strong>Standard cases:</strong> worked examples assume a single filer taking the standard deduction or personal allowance, employed (not self-employed), resident for tax in the stated place, unless the page says otherwise.</li>
            <li><strong>Cash salary only:</strong> bonuses, equity and non-cash benefits are excluded from take-home math unless a page explicitly includes them; employer pension contributions paid on top of salary are noted separately.</li>
            <li><strong>One defined basket:</strong> living-cost baskets describe a defined household (stated on the page — usually a single person in a one-bedroom home). Your household, neighbourhood and habits will differ.</li>
            <li><strong>Currency conversion:</strong> cross-currency comparisons use a dated foreign-exchange snapshot, labelled with its date on the page; rates move, so converted figures are a snapshot, not a live quote.</li>
          </ul>
        </section>

        <section class="mt-8 space-y-3 text-sm text-[#334D4A] leading-relaxed">
          <h2 class="text-xl font-bold text-[#102A2E]">Limitations</h2>
          <ul class="list-disc pl-5 space-y-2">
            <li>Results are estimates for planning, not personal tax, legal or financial advice; individual deductions, residency rules, visa status and employer schemes change outcomes.</li>
            <li>Flagship city baskets use directly sourced rents and costs; other city baskets are LivWorthy modelled estimates and are labelled as estimates until replaced with sourced data.</li>
            <li>Tax law changes during the year. A figure is only as current as its labelled year and source date.</li>
            <li>Median rents and costs describe the middle of a market, not any specific listing or household.</li>
          </ul>
        </section>

        <section class="mt-8 space-y-3 text-sm text-[#334D4A] leading-relaxed">
          <h2 class="text-xl font-bold text-[#102A2E]">Data years and update cadence</h2>
          <p>Current guides and calculators target <strong>2027–28</strong>, and every figure is labelled with its year. Where a computation uses the latest verified statutory tables (for example 2026 rates applied to 2027 planning), the page states that vintage explicitly. Figures for 2026 and earlier live only in the labelled <a href="/archive" class="${link}">Archive</a> or as clearly dated historical context.</p>
          <p>Tax schedules are reviewed when authorities publish new tables and at least annually for each supported jurisdiction; rent and cost benchmarks are refreshed as new official releases land; flagship city data is re-verified in batches. Corrections between scheduled reviews are made as soon as a discrepancy is verified and recorded in the <a href="/corrections" class="${link}">corrections log</a>.</p>
          <p>Sources are listed in the <a href="/sources" class="${link}">verified sources registry</a>, and the rules governing research, AI assistance and review are in the <a href="/editorial-policy" class="${link}">editorial policy</a>. This page is maintained by Nick Rio; methodology questions go to <a href="mailto:editorial@livworthy.com" class="${link}">editorial@livworthy.com</a>.</p>
        </section>

        <section class="mt-8 space-y-3">
          <h2 class="text-xl font-bold text-[#102A2E]">Canonical financial terminology</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            ${CORE_GLOSSARY.slice(0, 6)
              .map(
                (g) => `
                <div class="p-3 bg-[#F7F8F5] border border-[#DCE3E0] text-xs">
                  <h3 class="font-bold text-[#102A2E]">${g.term}</h3>
                  <p class="text-[#60706D] mt-1">${g.shortDefinition}</p>
                </div>
              `
              )
              .join('')}
          </div>
        </section>
        ${trustLinks}
      </article>
    `,
  });

  // /sources
  pages.push({
    relativePath: 'sources/index.html',
    canonicalUrl: `${BASE_URL}/sources`,
    title: 'Verified Sources & Evidence Registry | LivWorthy',
    description: 'Complete provenance registry of statutory tax authorities, government statistical agencies, and institutional benchmarks powering LivWorthy.',
    robots: 'index, follow',
    priority: 0.8,
    changefreq: 'monthly',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'LivWorthy Verified Sources Registry',
      url: `${BASE_URL}/sources`,
      publisher: { '@id': `${BASE_URL}/#organization` },
    },
    bodyContent: `
      <article class="max-w-4xl mx-auto px-4 py-8">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6"><a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#1B3A3F] font-bold">Sources</span></nav>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E]">Verified Sources &amp; Evidence Registry</h1>
        <p class="mt-2 text-[#60706D]">Every calculation is traceable to authoritative government and statistical publications. Individual guides also link the exact source at the exact figure.</p>
        <p class="mt-2 text-xs text-[#60706D]">Last updated ${UPDATED}</p>
        <section class="mt-8 space-y-4">
          <h2 class="text-xl font-bold text-[#102A2E]">Authoritative data sources</h2>
          <div class="grid grid-cols-1 gap-4">
            ${AUTHORITATIVE_SOURCES.map(
              (s) => `
              <div class="p-4 bg-white border border-[#DCE3E0] space-y-2 shadow-xs">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h3 class="font-bold text-[#102A2E] text-sm">${s.name}</h3>
                  <span class="px-2 py-0.5 bg-[#E8F3F1] text-[#0D524D] text-xs font-semibold">${s.tier}</span>
                </div>
                <p class="text-xs text-[#60706D]">${s.description}</p>
                <div class="flex flex-wrap items-center justify-between text-xs text-[#60706D] pt-2 border-t border-[#EEF2F0]">
                  <span>Jurisdiction: <strong>${s.jurisdiction}</strong></span>
                  <a href="${s.officialUrl}" target="_blank" rel="noopener noreferrer" class="text-[#167D75] hover:underline font-medium">Official Publication ↗</a>
                </div>
              </div>
            `
            ).join('')}
          </div>
        </section>
        ${trustLinks}
      </article>
    `,
  });

  // /editorial-policy
  pages.push({
    relativePath: 'editorial-policy/index.html',
    canonicalUrl: `${BASE_URL}/editorial-policy`,
    title: 'Editorial & Verification Policy | LivWorthy',
    description: 'LivWorthy editorial policy: primary sourcing, AI-use disclosure, human review by founder Nick Rio, sponsored-content rules and corrections.',
    robots: 'index, follow',
    priority: 0.7,
    changefreq: 'monthly',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'LivWorthy Editorial Policy',
      url: `${BASE_URL}/editorial-policy`,
      publisher: { '@id': `${BASE_URL}/#organization` },
    },
    bodyContent: `
      <article class="max-w-4xl mx-auto px-4 py-8">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6"><a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#1B3A3F] font-bold">Editorial Policy</span></nav>
        <h1 class="text-3xl font-extrabold text-[#102A2E]">Editorial &amp; Information Quality Policy</h1>
        <p class="mt-2 text-xs text-[#60706D]">Editor: Nick Rio, founder · Last updated ${UPDATED}</p>
        <div class="mt-6 space-y-5 text-sm text-[#334D4A] leading-relaxed">
          <p>LivWorthy publishes salary, tax and cost-of-living intelligence. The named editor responsible for this policy and for what appears on the site is <strong>Nick Rio</strong>, the founder. This page explains how content is researched, checked and corrected, how AI tools are used, and where advertising stops.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">1. Evidentiary hierarchy &amp; primary sourcing</h2>
          <p>Every computation, statutory tax bracket and cost benchmark must trace to a verified source, linked at the exact figure or claim. We prioritise:</p>
          <ul class="list-disc pl-5 space-y-2">
            <li><strong>Tier 1 — Statutory authorities:</strong> official revenue services and gazettes (for example IRS, HMRC, CRA, ATO, UAE FTA).</li>
            <li><strong>Tier 2 — National statistics:</strong> official statistical agencies and housing authorities (for example BLS, ONS, Eurostat, HUD).</li>
            <li><strong>Tier 3 — Labelled models:</strong> where direct statistics do not exist, LivWorthy modelled estimates are used only when labelled as estimates, with their basis stated.</li>
          </ul>
          <p>We do not fabricate figures. If a rule or benchmark cannot be verified for a jurisdiction, the page says so instead of filling the gap with a guess.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">2. How AI is used — and where it is not</h2>
          <p>LivWorthy uses AI tools to assist with research and drafting: gathering candidate sources, structuring articles, and producing first drafts. AI output is never published unchecked. Figures in AI-assisted drafts are verified against the primary sources above before publication, and a human editorial review by the founder, Nick Rio, is required before content goes live.</p>
          <p>Calculations are a hard exception: <strong>all calculator math is performed by deterministic code</strong> operating on statutory tables and sourced benchmarks — never by a language model estimating numbers. ${PLATFORM_IDENTITY.zeroAiMathPolicy}</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">3. Bylines, the editorial team &amp; review</h2>
          <p>Articles carry a named byline from the <a href="/authors" class="${link}">LivWorthy Editorial Team</a>, assigned by coverage area — salary and tax, rent and cost of living, jobs and earning online, business and banking, travel and relocation — with Money Tips &amp; Hacks rotating across the team. Author bios state coverage area and editorial role only; we do not attach invented degrees, years of experience or credentials to a byline. Whatever the byline, the review step is the same: figures are checked against the primary sources above and the piece is reviewed by the founder and editor, Nick Rio, before publication. The named editor accountable for corrections remains Nick Rio.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">4. Commercial independence &amp; sponsored content</h2>
          <p>LivWorthy runs advertising (including Google AdSense) and may use disclosed affiliate links, as explained in <a href="/how-we-make-money" class="${link}">how we make money</a>. Advertisers and affiliate partners have no input into calculator logic, tax schedules, rankings or guide conclusions.</p>
          <p><strong>Sponsored content rule:</strong> if LivWorthy ever publishes sponsored or paid content, it will be clearly labelled as sponsored at the top of the piece, kept separate from editorial guides, and it will not alter any figure, ranking or calculator result. Unlabelled paid placement is not accepted.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">5. Corrections &amp; accountability</h2>
          <p>Tax codes and rents change, and we make mistakes. Verified errors are corrected on the page and recorded in the public <a href="/corrections" class="${link}">corrections log</a>. Readers can report a discrepancy to <a href="mailto:corrections@livworthy.com" class="${link}">corrections@livworthy.com</a> or via the <a href="/contact" class="${link}">contact page</a>; please include the primary source for the corrected figure where you can.</p>
        </div>
        ${trustLinks}
      </article>
    `,
  });

  // /data-policy
  pages.push({
    relativePath: 'data-policy/index.html',
    canonicalUrl: `${BASE_URL}/data-policy`,
    title: 'Data Policy | LivWorthy',
    description: 'How LivWorthy handles calculator data, newsletter email, analytics and advertising cookies — aligned with the Privacy and Cookie Policies.',
    robots: 'index, follow',
    priority: 0.7,
    changefreq: 'monthly',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'LivWorthy Data Policy',
      url: `${BASE_URL}/data-policy`,
      publisher: { '@id': `${BASE_URL}/#organization` },
    },
    bodyContent: `
      <article class="max-w-4xl mx-auto px-4 py-8">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6"><a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#1B3A3F] font-bold">Data Policy</span></nav>
        <h1 class="text-3xl font-extrabold text-[#102A2E]">Data Policy</h1>
        <p class="mt-2 text-xs text-[#60706D]">Last updated ${UPDATED}</p>
        <div class="mt-6 space-y-5 text-sm text-[#334D4A] leading-relaxed">
          <p>${PLATFORM_IDENTITY.privacyCommitment}</p>
          <p>This page summarises how data flows through LivWorthy. The binding details are in the <a href="/privacy" class="${link}">Privacy Policy</a> and <a href="/cookie-policy" class="${link}">Cookie Policy</a>; if this summary and those policies ever differ, those policies govern.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">1. Calculator scenarios</h2>
          <p>Salary figures, household profiles, target expenses and savings goals you enter into LivWorthy calculators are processed in your browser or ephemerally to produce a result. They are not saved to a user profile, and no account, password or email is required to calculate. Some tools (for example budget and retirement trackers) save your entries in your own browser storage so they are there when you return; that data stays on your device unless you export or delete it.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">2. What we do collect</h2>
          <ul class="list-disc pl-5 space-y-2">
            <li><strong>Newsletter email:</strong> if you subscribe to the monthly newsletter, we store the email address you give us to send it, until you unsubscribe or ask us to delete it.</li>
            <li><strong>Messages you send us:</strong> if you email a correction or enquiry, we keep that correspondence to handle it.</li>
            <li><strong>Consent-based analytics and advertising data:</strong> with your consent, Google Analytics, Google AdSense and Microsoft Clarity may set cookies or similar identifiers, as detailed in the <a href="/cookie-policy" class="${link}">Cookie Policy</a>. You can refuse or withdraw consent at any time.</li>
            <li><strong>Standard server logs:</strong> our hosting providers process IP addresses and browser details for security and delivery.</li>
          </ul>
          <p>We do not ask for or store government ID numbers, bank credentials, or payroll account connections.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">3. Precision &amp; provenance</h2>
          <p>Monetary amounts are calculated in integer minor units (cents, pence, fils) to prevent rounding drift. The origin of tax and living-cost data is documented in the <a href="/sources" class="${link}">verified sources registry</a>, and the method in the <a href="/methodology" class="${link}">methodology</a>.</p>
        </div>
        ${trustLinks}
      </article>
    `,
  });

  // /corrections
  pages.push({
    relativePath: 'corrections/index.html',
    canonicalUrl: `${BASE_URL}/corrections`,
    title: 'Corrections Log & Data Feedback | LivWorthy',
    description: 'Transparent log of statutory tax and cost of living updates, and how to report a data discrepancy to LivWorthy.',
    robots: 'index, follow',
    priority: 0.7,
    changefreq: 'monthly',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'LivWorthy Corrections Policy and Log',
      url: `${BASE_URL}/corrections`,
      publisher: { '@id': `${BASE_URL}/#organization` },
    },
    bodyContent: `
      <article class="max-w-4xl mx-auto px-4 py-8">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6"><a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#1B3A3F] font-bold">Corrections</span></nav>
        <h1 class="text-3xl font-extrabold text-[#102A2E]">Corrections Log &amp; Data Feedback</h1>
        <p class="mt-2 text-[#60706D] leading-relaxed">LivWorthy was founded in 2025. This log records verified corrections and material data updates since then. When tax legislation changes or a benchmark shifts, we update the model, fix the affected pages, and document the change here.</p>
        <p class="mt-2 text-xs text-[#60706D]">Last updated ${UPDATED}</p>

        <section class="mt-8 space-y-3">
          <h2 class="text-xl font-bold text-[#102A2E]">Verified updates</h2>
          <div class="space-y-3">
            ${CORRECTIONS_LOG.map(
              (c) => `
              <div class="p-4 bg-white border border-[#DCE3E0] space-y-1.5 shadow-xs">
                <div class="flex items-center justify-between text-xs text-[#60706D]">
                  <span>${c.date} • <strong>${c.jurisdiction}</strong></span>
                  <span class="text-[#167D75] font-semibold">${c.status}</span>
                </div>
                <p class="text-xs text-[#1B3A3F] font-medium">${c.summary}</p>
                <p class="text-[11px] text-[#60706D]">Source: ${c.sourceReference}</p>
              </div>
            `
            ).join('')}
          </div>
        </section>

        <section class="mt-8 p-6 bg-[#F7F8F5] border border-[#DCE3E0]">
          <h2 class="text-lg font-bold text-[#102A2E] mb-2">Submit a correction or discrepancy</h2>
          <p class="text-xs text-[#60706D] leading-relaxed mb-4">
            If you spot an updated statutory tax threshold, a changed contribution rate, or a rent benchmark that differs from our published models, email <a href="mailto:corrections@livworthy.com" class="${link}">corrections@livworthy.com</a> — ideally with a link to the primary source (official gazette, tax authority bulletin, or statistical release). You can also reach us through the <a href="/contact" class="${link}">contact page</a>. Verified corrections are applied to the affected pages and logged above.
          </p>
          <a href="/methodology" class="inline-flex items-center text-xs font-bold text-[#167D75] hover:underline">Review our calculation methodology →</a>
        </section>
        ${trustLinks}
      </article>
    `,
  });

  // /terms
  pages.push({
    relativePath: 'terms/index.html',
    canonicalUrl: `${BASE_URL}/terms`,
    title: 'Terms of Service & Financial Disclaimer | LivWorthy',
    description: 'LivWorthy terms of service and financial disclaimer: calculations are estimates for educational planning, not tax, legal or financial advice.',
    robots: 'index, follow',
    priority: 0.6,
    changefreq: 'monthly',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'LivWorthy Terms & Disclaimer',
      url: `${BASE_URL}/terms`,
      publisher: { '@id': `${BASE_URL}/#organization` },
    },
    bodyContent: `
      <article class="max-w-4xl mx-auto px-4 py-8">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6"><a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#1B3A3F] font-bold">Terms</span></nav>
        <h1 class="text-3xl font-extrabold text-[#102A2E]">Terms of Service &amp; Financial Disclaimer</h1>
        <p class="mt-2 text-xs text-[#60706D]">Effective and last updated ${UPDATED}</p>
        <div class="mt-6 space-y-5 text-sm text-[#334D4A] leading-relaxed">
          <p>These terms govern your use of LivWorthy (livworthy.com), operated by LivWorthy, founded in 2025 and headquartered in New York, United States. By using the site you agree to these terms.</p>
          <div class="p-5 bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm leading-relaxed font-medium space-y-2">
            <h2 class="font-bold text-sm sm:text-base text-amber-900">Important financial &amp; legal disclaimer</h2>
            <p>LivWorthy is an educational information platform for preliminary financial planning, relocation evaluation and cross-border lifestyle comparison.</p>
            <p>Calculations, net salary estimates, tax figures and living-cost benchmarks on LivWorthy do <strong>not</strong> constitute certified public accounting (CPA) advice, licensed tax planning, legal counsel, or regulated financial advice. Individual tax liabilities depend on personal circumstances, deductions, residency rules and non-standard income. Consult a licensed tax professional or qualified financial adviser before signing employment contracts or making relocation decisions.</p>
          </div>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">1. Who may use LivWorthy</h2>
          <p>You must be at least 18 years old, or the age of majority where you live, to use LivWorthy. If you are under that age, use the site only with a parent or guardian's involvement.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">2. Permitted use</h2>
          <p>We grant you a revocable, non-exclusive licence to use our public calculators, reports and guides for personal, educational and non-commercial planning. You may share links to our pages and quote short excerpts with attribution and a link back.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">3. Advertising &amp; affiliate links</h2>
          <p>LivWorthy carries advertising, including Google AdSense, and may include disclosed affiliate links; see <a href="/how-we-make-money" class="${link}">how we make money</a>, the <a href="/privacy" class="${link}">Privacy Policy</a> and the <a href="/cookie-policy" class="${link}">Cookie Policy</a>. Advertised or linked third-party products are provided by those third parties under their own terms; we do not endorse them and are not responsible for their content, pricing or fulfilment. Any sponsored content, if ever published, will be labelled as sponsored.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">4. Accuracy, availability &amp; liability</h2>
          <p>We work to keep figures accurate and sourced (see <a href="/methodology" class="${link}">methodology</a> and <a href="/sources" class="${link}">sources</a>), but the site and its models are provided “as is” and “as available”, without warranties of any kind. To the maximum extent permitted by law, LivWorthy, its founder and contributors are not liable for financial losses, employment disputes or relocation outcomes arising from reliance on information on this site. Nothing in these terms limits liability that cannot be limited by law.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">5. Intellectual property</h2>
          <p>The site's software, calculators, design and research compilations are the intellectual property of LivWorthy. Automated scraping, wholesale reproduction, or reverse-engineering of our datasets to build a competing commercial product is prohibited without prior written permission. Official statistics remain the property of their publishers and are linked or cited as such.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">6. Changes to these terms</h2>
          <p>We may update these terms as the site evolves. The current version is the one on this page, with its effective date above; continued use after a change means you accept the updated terms. Material changes will be noted on this page.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">7. Governing law &amp; contact</h2>
          <p>These terms are governed by the laws of the State of New York, United States, without regard to conflict-of-laws rules, reflecting LivWorthy's headquarters in New York. Questions about these terms: <a href="mailto:contact@livworthy.com" class="${link}">contact@livworthy.com</a> or the <a href="/contact" class="${link}">contact page</a>.</p>
        </div>
        ${trustLinks}
      </article>
    `,
  });

  // /privacy
  pages.push({
    relativePath: 'privacy/index.html',
    canonicalUrl: `${BASE_URL}/privacy`,
    title: 'Privacy Policy | LivWorthy',
    description: 'LivWorthy privacy policy: what we collect (newsletter email, consent-based analytics and advertising cookies incl. Google AdSense), your choices and rights, and how to opt out.',
    robots: 'index, follow',
    priority: 0.6,
    changefreq: 'monthly',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'LivWorthy Privacy Policy',
      url: `${BASE_URL}/privacy`,
      publisher: { '@id': `${BASE_URL}/#organization` },
    },
    bodyContent: `
      <article class="max-w-4xl mx-auto px-4 py-8">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6"><a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#1B3A3F] font-bold">Privacy</span></nav>
        <h1 class="text-3xl font-extrabold text-[#102A2E]">Privacy Policy</h1>
        <p class="mt-2 text-xs text-[#60706D]">Effective and last updated ${UPDATED}</p>
        <div class="mt-6 space-y-5 text-sm text-[#334D4A] leading-relaxed">
          <p>LivWorthy (“we”, “our”) is a salary and cost-of-living publication founded in 2025 and headquartered in New York, United States, operated by its founder Nick Rio. This policy explains what personal data we and our partners collect when you use livworthy.com, why, and the choices and rights you have. Questions: <a href="mailto:privacy@livworthy.com" class="${link}">privacy@livworthy.com</a>.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">1. What we collect directly</h2>
          <ul class="list-disc pl-5 space-y-2">
            <li><strong>Newsletter email:</strong> if you subscribe to our monthly newsletter — including when you request a free printable, which joins the same list — we collect and store the email address you provide, and use it only to send the newsletter. Every email includes an unsubscribe option; you can also ask us to delete your address at any time.</li>
            <li><strong>Correspondence:</strong> if you email us (for example a correction or privacy request), we keep your message and address to handle it.</li>
            <li><strong>Calculator inputs:</strong> figures you enter into calculators are processed in your browser or ephemerally to show a result. We do not save them to a user profile, and no account is required. Some tools save entries in your own browser storage (see the <a href="/cookie-policy" class="${link}">Cookie Policy</a>); that data stays on your device.</li>
            <li><strong>Server logs:</strong> our hosting and security providers process standard log data such as IP address, browser type and pages requested, to deliver and protect the site.</li>
          </ul>
          <p>We do not ask for government ID numbers, bank credentials, or payment details, and we do not sell personal data.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">2. Cookies, analytics and advertising</h2>
          <p>We and third-party vendors — including Google — use cookies and similar technologies (such as local storage and device identifiers) on LivWorthy. The <a href="/cookie-policy" class="${link}">Cookie Policy</a> lists the main cookies, their purposes and durations, and how to withdraw consent. In summary:</p>
          <ul class="list-disc pl-5 space-y-2">
            <li><strong>Essential storage</strong> remembers your language (the <span class="font-mono">lw-locale</span> cookie), your consent choice, and calculator preferences. This is needed for the site to work as you set it.</li>
            <li><strong>Google Analytics 4 and Google Tag Manager</strong> measure aggregate traffic and how guides and calculators are used, under Google Consent Mode: analytics storage is denied by default until you consent. Google may process usage data as described in its own privacy policy.</li>
            <li><strong>Microsoft Clarity</strong> provides pseudonymised, aggregated usage telemetry (such as heatmaps and session replay) to find usability problems. It loads only if you consent to analytics.</li>
            <li><strong>Google AdSense and other advertising vendors:</strong> third-party vendors, including Google, use cookies to serve ads on LivWorthy based on your prior visits to this and other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your visits to our site and/or other sites on the internet. Advertising storage and personalisation are denied by default until you consent where consent is required.</li>
          </ul>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">3. Personalised vs non-personalised ads, and opting out</h2>
          <p>Where you consent to advertising cookies, ads may be <strong>personalised</strong> using your browsing activity. If you do not consent, or you opt out, ads may still be shown but will be <strong>non-personalised</strong> — selected from the page content and general location rather than your browsing history. Non-personalised ads may still use cookies for purposes such as frequency capping and aggregated reporting.</p>
          <ul class="list-disc pl-5 space-y-2">
            <li>Opt out of personalised advertising from Google in <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" class="${link}">Google Ads Settings</a>.</li>
            <li>Opt out of personalised advertising from many third-party vendors at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" class="${link}">aboutads.info</a> (Digital Advertising Alliance) or, in Europe, <a href="https://www.youronlinechoices.eu/" target="_blank" rel="noopener noreferrer" class="${link}">youronlinechoices.eu</a>.</li>
            <li>Change or withdraw your consent on this site at any time via “Cookie Preferences” in the footer, and block or delete cookies in your browser settings.</li>
          </ul>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">4. Why we process data (legal bases)</h2>
          <p>We process newsletter email with your consent; essential storage and server logs as necessary to provide and secure the site; and analytics and advertising cookies only with your consent where the law requires it (for example under GDPR/ePrivacy), or otherwise on the basis of legitimate interests in measuring and funding a free publication, balanced against your rights and your ability to opt out.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">5. Who receives data</h2>
          <p>Data is shared only with the providers that run the site for us — hosting/CDN and security providers, our email/newsletter tooling, Google (Analytics, Tag Manager, AdSense), and Microsoft (Clarity) — each under its own privacy terms, and with authorities where legally required. Some providers process data in the United States and other countries; where required, transfers rely on the providers' standard contractual safeguards.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">6. Retention</h2>
          <ul class="list-disc pl-5 space-y-2">
            <li>Newsletter email: until you unsubscribe or ask for deletion.</li>
            <li>Correspondence: for as long as needed to handle your message and keep a record of corrections and requests.</li>
            <li>Cookies and local storage: for the durations in the <a href="/cookie-policy" class="${link}">Cookie Policy</a>, or until you delete them or withdraw consent.</li>
            <li>Analytics data: retained by Google/Microsoft under their settings and policies, in aggregated or pseudonymised form.</li>
            <li>Server logs: for the short periods our providers keep them for security and operations.</li>
          </ul>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">7. Your rights</h2>
          <p>Depending on where you live — including under the GDPR/UK GDPR and US state privacy laws such as the CCPA/CPRA — you may have rights to access, correct, delete, restrict or object to processing of your personal data, to data portability, to withdraw consent at any time (without affecting earlier lawful processing), and to opt out of the “sale” or “sharing” of personal information for cross-context behavioural advertising. We do not sell personal data for money; advertising cookies may count as “sharing” under some state laws, and you can opt out via Cookie Preferences and the links in section 3.</p>
          <p>To exercise any right, email <a href="mailto:privacy@livworthy.com" class="${link}">privacy@livworthy.com</a>. We may need to verify your identity before acting. You also have the right to complain to your local data protection authority.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">8. Children</h2>
          <p>LivWorthy is intended for adults making salary and relocation decisions. We do not knowingly collect personal data from children under 13 (or the higher age of digital consent where you live). If you believe a child has given us personal data, contact <a href="mailto:privacy@livworthy.com" class="${link}">privacy@livworthy.com</a> and we will delete it.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">9. Security</h2>
          <p>We use HTTPS and reputable infrastructure providers, and limit the personal data we hold in the first place. No system is perfectly secure; if a breach affecting your data occurs, we will notify you and regulators as the law requires.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">10. Changes &amp; contact</h2>
          <p>We may update this policy as the site, our partners or the law changes. The current version is the one on this page with its effective date above; material changes will be noted here. Privacy questions and requests: <a href="mailto:privacy@livworthy.com" class="${link}">privacy@livworthy.com</a>, or see the <a href="/contact" class="${link}">contact page</a> and <a href="/data-policy" class="${link}">data policy</a>.</p>
        </div>
        ${trustLinks}
      </article>
    `,
  });

  // /cookie-policy
  pages.push({
    relativePath: 'cookie-policy/index.html',
    canonicalUrl: `${BASE_URL}/cookie-policy`,
    title: 'Cookie Policy | LivWorthy',
    description: 'Cookies and local storage used on LivWorthy — essential, Google Analytics, Google AdSense advertising and Microsoft Clarity — with purposes, durations and how to withdraw consent.',
    robots: 'index, follow',
    priority: 0.6,
    changefreq: 'monthly',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'LivWorthy Cookie Policy',
      url: `${BASE_URL}/cookie-policy`,
      publisher: { '@id': `${BASE_URL}/#organization` },
    },
    bodyContent: `
      <article class="max-w-4xl mx-auto px-4 py-8">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6"><a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#1B3A3F] font-bold">Cookie Policy</span></nav>
        <h1 class="text-3xl font-extrabold text-[#102A2E]">Cookie Policy</h1>
        <p class="mt-2 text-xs text-[#60706D]">Effective and last updated ${UPDATED}</p>
        <div class="mt-6 space-y-5 text-sm text-[#334D4A] leading-relaxed">
          <p>This policy explains the cookies and similar storage (including browser local storage) used on livworthy.com, what they do, how long they last, and how to change your mind. It sits alongside our <a href="/privacy" class="${link}">Privacy Policy</a>. Durations for third-party cookies are set by those providers and can change; the values below are the providers' standard durations at the date above.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">Essential (always on)</h2>
          <div class="overflow-x-auto">
          <table class="w-full text-xs sm:text-sm border border-[#DCE3E0] bg-white">
            <thead><tr class="bg-[#F7F8F5] text-left"><th class="p-2 border-b border-[#DCE3E0]">Name</th><th class="p-2 border-b border-[#DCE3E0]">Purpose</th><th class="p-2 border-b border-[#DCE3E0]">Duration</th></tr></thead>
            <tbody>
              <tr><td class="p-2 font-mono">lw-locale</td><td class="p-2">Remembers your chosen language so pages open in it.</td><td class="p-2">1 year</td></tr>
              <tr><td class="p-2 font-mono">livworthy_cookie_consent</td><td class="p-2">Local storage record of your cookie choices, so we do not ask on every page.</td><td class="p-2">Until you clear browser storage or change your choice</td></tr>
              <tr><td class="p-2 font-mono">livworthy_preferred_locale</td><td class="p-2">Local storage copy of your language preference.</td><td class="p-2">Until cleared</td></tr>
              <tr><td class="p-2 font-mono">livworthy_recent_scenarios, livworthy_budget_tracker_v1, livworthy_retirement_tracker_v1, livworthy_retire_abroad_v1</td><td class="p-2">Local storage for calculator bookmarks and tracker entries you choose to save on your own device.</td><td class="p-2">Until you delete them in the tool or clear browser storage</td></tr>
            </tbody>
          </table>
          </div>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">Analytics (only with your consent)</h2>
          <div class="overflow-x-auto">
          <table class="w-full text-xs sm:text-sm border border-[#DCE3E0] bg-white">
            <thead><tr class="bg-[#F7F8F5] text-left"><th class="p-2 border-b border-[#DCE3E0]">Name</th><th class="p-2 border-b border-[#DCE3E0]">Provider &amp; purpose</th><th class="p-2 border-b border-[#DCE3E0]">Duration</th></tr></thead>
            <tbody>
              <tr><td class="p-2 font-mono">_ga</td><td class="p-2">Google Analytics 4 — distinguishes visitors to measure aggregate traffic.</td><td class="p-2">2 years</td></tr>
              <tr><td class="p-2 font-mono">_ga_*</td><td class="p-2">Google Analytics 4 — persists session state for our measurement property.</td><td class="p-2">2 years</td></tr>
              <tr><td class="p-2 font-mono">_clck, _clsk</td><td class="p-2">Microsoft Clarity — pseudonymised usage telemetry (heatmaps/session replay) to find usability problems.</td><td class="p-2">1 year / 1 day</td></tr>
              <tr><td class="p-2 font-mono">CLID, ANONCHK, MR, MUID, SM</td><td class="p-2">Microsoft Clarity — identifiers that support the telemetry above.</td><td class="p-2">Session to about 13 months, per Microsoft</td></tr>
            </tbody>
          </table>
          </div>
          <p>Google Tag Manager loads our measurement tags; analytics storage stays denied under Google Consent Mode until you consent.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">Advertising (only with your consent where required)</h2>
          <div class="overflow-x-auto">
          <table class="w-full text-xs sm:text-sm border border-[#DCE3E0] bg-white">
            <thead><tr class="bg-[#F7F8F5] text-left"><th class="p-2 border-b border-[#DCE3E0]">Name</th><th class="p-2 border-b border-[#DCE3E0]">Provider &amp; purpose</th><th class="p-2 border-b border-[#DCE3E0]">Duration</th></tr></thead>
            <tbody>
              <tr><td class="p-2 font-mono">__gads, __gpi</td><td class="p-2">Google AdSense — ad delivery, frequency capping and, with consent, personalised advertising based on prior visits to this and other sites.</td><td class="p-2">About 13 months</td></tr>
              <tr><td class="p-2 font-mono">IDE, DSID, NID, test_cookie</td><td class="p-2">Google advertising (DoubleClick/AdSense) — ad measurement, personalisation and checking cookie support.</td><td class="p-2">Session to about 13 months, per Google</td></tr>
              <tr><td class="p-2 font-mono">_gcl_au</td><td class="p-2">Google — stores ad-click information for conversion measurement.</td><td class="p-2">90 days</td></tr>
            </tbody>
          </table>
          </div>
          <p>Third-party vendors, including Google, may use these cookies to serve personalised ads based on your prior visits. Without consent, ads can still appear in non-personalised form. Opt out of Google personalised ads in <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" class="${link}">Google Ads Settings</a>, and of many other vendors at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" class="${link}">aboutads.info</a>.</p>

          <h2 class="text-xl font-bold text-[#102A2E] mt-6">Changing or withdrawing consent</h2>
          <ul class="list-disc pl-5 space-y-2">
            <li>Use “Cookie Preferences” in the footer of any page to reopen your choices and refuse or withdraw analytics/advertising consent. Withdrawing stops future consent-based storage; it does not delete cookies already set — delete those in your browser.</li>
            <li>Block or delete cookies and local storage in your browser settings. Essential storage blocked by the browser may reset your language and consent choice on each visit.</li>
            <li>Questions: <a href="mailto:privacy@livworthy.com" class="${link}">privacy@livworthy.com</a>. See also the <a href="/privacy" class="${link}">Privacy Policy</a> and <a href="/how-we-make-money" class="${link}">how we make money</a>.</li>
          </ul>
        </div>
        ${trustLinks}
      </article>
    `,
  });

  // /contact
  pages.push({
    relativePath: 'contact/index.html',
    canonicalUrl: `${BASE_URL}/contact`,
    title: 'Contact LivWorthy — Editorial, Corrections & Privacy',
    description: 'Contact LivWorthy: general enquiries, data corrections, editorial and press, and privacy requests. Founded 2025, headquartered in New York, United States.',
    robots: 'index, follow',
    priority: 0.7,
    changefreq: 'monthly',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact LivWorthy',
      url: `${BASE_URL}/contact`,
      description: 'Get in touch with LivWorthy.',
      mainEntity: {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#organization`,
        name: 'LivWorthy',
        alternateName: ALTERNATE_NAMES_LIGHT,
        knowsAbout: KNOWS_ABOUT_LIGHT,
        url: BASE_URL,
        ...ORG_IDENTITY,
      },
    },
    bodyContent: `
      <article class="max-w-4xl mx-auto px-4 py-8">
        <nav aria-label="Breadcrumb" class="text-sm text-[#60706D] mb-6"><a href="/" class="hover:text-[#167D75]">Home</a> / <span class="text-[#1B3A3F] font-bold">Contact</span></nav>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">Contact LivWorthy</h1>
        <p class="mt-3 text-lg text-[#334D4A] leading-relaxed font-medium">LivWorthy is founded and edited by Nick Rio (founded 2025, headquartered in New York, United States). Email is the way to reach us — pick the address that matches your message.</p>

        <div class="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-6 bg-[#F7F8F5] border border-[#DCE3E0] space-y-3">
            <h2 class="text-lg font-bold text-[#102A2E]">General inquiries &amp; support</h2>
            <p class="text-sm text-[#60706D] leading-relaxed">Questions about using the calculators and guides, partnerships, or feedback on the site:</p>
            <p class="text-sm font-mono font-semibold text-[#167D75]"><a href="mailto:contact@livworthy.com" class="hover:underline">contact@livworthy.com</a></p>
          </div>
          <div class="p-6 bg-[#F7F8F5] border border-[#DCE3E0] space-y-3">
            <h2 class="text-lg font-bold text-[#102A2E]">Data corrections &amp; source updates</h2>
            <p class="text-sm text-[#60706D] leading-relaxed">Spotted an updated tax table, rent benchmark or census release that differs from our figures? Send the primary source link if you can; verified fixes are logged in our <a href="/corrections" class="${link}">corrections log</a>.</p>
            <p class="text-sm font-mono font-semibold text-[#167D75]"><a href="mailto:corrections@livworthy.com" class="hover:underline">corrections@livworthy.com</a></p>
          </div>
          <div class="p-6 bg-[#F7F8F5] border border-[#DCE3E0] space-y-3">
            <h2 class="text-lg font-bold text-[#102A2E]">Editorial &amp; press</h2>
            <p class="text-sm text-[#60706D] leading-relaxed">Journalists and researchers seeking comment or data analysis. Our standards are in the <a href="/editorial-policy" class="${link}">editorial policy</a>.</p>
            <p class="text-sm font-mono font-semibold text-[#167D75]"><a href="mailto:editorial@livworthy.com" class="hover:underline">editorial@livworthy.com</a></p>
          </div>
          <div class="p-6 bg-[#F7F8F5] border border-[#DCE3E0] space-y-3">
            <h2 class="text-lg font-bold text-[#102A2E]">Privacy &amp; data rights</h2>
            <p class="text-sm text-[#60706D] leading-relaxed">Privacy questions and data-rights requests under our <a href="/privacy" class="${link}">Privacy Policy</a> and <a href="/cookie-policy" class="${link}">Cookie Policy</a>.</p>
            <p class="text-sm font-mono font-semibold text-[#167D75]"><a href="mailto:privacy@livworthy.com" class="hover:underline">privacy@livworthy.com</a></p>
          </div>
        </div>

        <section class="mt-10 p-6 bg-white border border-[#DCE3E0] space-y-4 text-sm text-[#334D4A]">
          <h2 class="text-lg font-bold text-[#102A2E]">Before you write</h2>
          <p>For “how was this number calculated?” questions, the <a href="/methodology" class="${link}">methodology</a> and <a href="/sources" class="${link}">sources registry</a> usually answer fastest. For how advertising and affiliate links work here, see <a href="/how-we-make-money" class="${link}">how we make money</a>. We read everything sent to the addresses above; correction reports with a primary source link are the easiest for us to verify and act on.</p>
        </section>
        ${trustLinks}
      </article>
    `,
  });

  // Trust/info pages in the blog/article layout (Nick, 15 Dec 2026):
  // same container, breadcrumb/heading style and desktop side rails as
  // articles, so they don't feel like a separate part of the website.
  // Content, figures and links are untouched — layout only.
  for (const page of pages) {
    const path = page.canonicalUrl.replace(BASE_URL, '');
    let centre = page.bodyContent
      .replace(/<article class="max-w-4xl mx-auto px-4 py-8">/, '')
      .replace(/<\/article>\s*$/, '')
      .replace(
        'class="text-sm text-[#60706D] mb-6"',
        'class="text-xs text-[#60706D] mb-6"',
      )
      .replace(/class="hover:text-[#167D75]"/g, 'class="hover:text-[#167D75]"')
      .replace(
        'class="text-[#1B3A3F] font-bold"',
        'class="text-[#102A2E] font-semibold"',
      );
    centre = centre.replace(
      /(<h1 class="text-3xl sm:text-4xl font-extrabold)/,
      `<div class="flex flex-wrap items-center gap-2 mb-3"><span class="inline-flex items-center px-3 py-1 bg-[#E8F3F1] border border-[#BCE1DC] text-xs font-semibold text-[#167D75]">Trust &amp; Transparency</span></div>\n        $1`,
    );
    page.bodyContent = wrapInArticleLayout(path, centre);
  }

  return pages;
}

const FEATURED_LOCALE_PREFIXES = new Set([
  'en', 'es', 'fr', 'ar', 'de', 'pt', 'hi', 'ur', 'zh', 'ja', 'nl', 'fi', 'ko', 'tr',
]);
const FEATURED_CITY_IMAGES: Record<string, string> = {
  nyc: '/guides/nyc-100k', 'new-york': '/guides/nyc-100k', london: '/guides/london-75k',
  dubai: '/guides/dubai-300k', toronto: '/guides/toronto-100k', sydney: '/guides/sydney-120k',
  berlin: '/guides/berlin-80k',
};
const FEATURED_COUNTRY_IMAGES: Record<string, string> = {
  us: '/guides/nyc-100k', gb: '/guides/london-75k', uk: '/guides/london-75k',
  ae: '/guides/dubai-300k', ca: '/guides/toronto-100k', au: '/guides/sydney-120k',
  de: '/guides/berlin-80k',
};

function resolveFeaturedImage(pathname: string): FeaturedImage {
  let path = pathname || '/';
  const parts = path.split('/').filter(Boolean);
  if (parts.length && FEATURED_LOCALE_PREFIXES.has(parts[0])) {
    parts.shift();
    path = '/' + parts.join('/');
  }
  if (path !== '/' && path.endsWith('/')) path = path.slice(0, -1);
  const exact = FEATURED_IMAGES[path];
  if (exact) return exact;
  const seg = path.split('/').filter(Boolean);
  const [first, second] = seg;
  if (first === 'blog') return FEATURED_IMAGES['/blog'];
  if (first === 'tools') return FEATURED_IMAGES['/tools'];
  if (first === 'professions') return FEATURED_IMAGES['/professions'];
  if (first === 'compare') return FEATURED_IMAGES['/salary-vs-city'];
  if (first === 'reports') return FEATURED_IMAGES['/reports/salary-to-rent-index'];
  if (first === 'guides' && second) {
    const cityKey = Object.keys(FEATURED_CITY_IMAGES).find((k) => second.startsWith(k));
    if (cityKey) return FEATURED_IMAGES[FEATURED_CITY_IMAGES[cityKey]];
    return FEATURED_IMAGES['/'];
  }
  if (first === 'cities' && second) {
    const hit = FEATURED_CITY_IMAGES[second];
    return hit ? FEATURED_IMAGES[hit] : FEATURED_IMAGES['/'];
  }
  if (first === 'countries' && second) {
    const hit = FEATURED_COUNTRY_IMAGES[second.toLowerCase()];
    return hit ? FEATURED_IMAGES[hit] : FEATURED_IMAGES['/'];
  }
  if (first === 'states') return FEATURED_IMAGES['/jobs'];
  // Section articles fall back to their section hub image.
  if (first && second && FEATURED_IMAGES[`/${first}`]) return FEATURED_IMAGES[`/${first}`];
  return FEATURED_IMAGES['/'];
}


// Static consent banner copy, localised (complete-local-language rule):
// English trust/legal pages link /privacy + /cookie-policy; other locales
// keep the same meaning and links in their own language.
const CONSENT_BANNER_COPY: Record<string, { title: string; body: string; reject: string; accept: string; privacy: string; cookie: string }> = {
  en: { title: 'Privacy &amp; Cookie Choices', body: 'Essential storage is used for calculations and language preferences. With your consent, we and partners such as Google also use analytics and advertising cookies — including cookies that can personalise ads — to measure traffic and fund the free tools. See our {privacy} and {cookie}.', reject: 'Reject Non-Essential', accept: 'Accept All', privacy: 'Privacy Policy', cookie: 'Cookie Policy' },
  es: { title: 'Privacidad y cookies', body: 'El almacenamiento esencial se usa para los cálculos y el idioma. Con tu consentimiento, nosotros y socios como Google también usamos cookies de análisis y publicidad —incluidas cookies que pueden personalizar anuncios— para medir el tráfico y financiar las herramientas gratuitas. Consulta nuestra {privacy} y la {cookie}.', reject: 'Rechazar no esenciales', accept: 'Aceptar todo', privacy: 'Política de privacidad', cookie: 'Política de cookies' },
  fr: { title: 'Confidentialité et cookies', body: 'Le stockage essentiel sert aux calculs et à la langue. Avec votre consentement, nous et des partenaires comme Google utilisons aussi des cookies d’analyse et de publicité — y compris des cookies pouvant personnaliser les annonces — pour mesurer le trafic et financer les outils gratuits. Voir notre {privacy} et la {cookie}.', reject: 'Refuser les non essentiels', accept: 'Tout accepter', privacy: 'Politique de confidentialité', cookie: 'Politique de cookies' },
  ar: { title: 'الخصوصية وملفات تعريف الارتباط', body: 'يُستخدم التخزين الأساسي للحسابات وتفضيلات اللغة. وبموافقتك، نستخدم نحن وشركاء مثل Google أيضًا ملفات تعريف ارتباط للتحليلات والإعلانات — بما فيها ملفات قد تخصص الإعلانات — لقياس الزيارات وتمويل الأدوات المجانية. راجع {privacy} و{cookie}.', reject: 'رفض غير الأساسي', accept: 'قبول الكل', privacy: 'سياسة الخصوصية', cookie: 'سياسة ملفات تعريف الارتباط' },
  de: { title: 'Datenschutz &amp; Cookies', body: 'Essentieller Speicher wird für Berechnungen und Spracheinstellungen verwendet. Mit Ihrer Einwilligung nutzen wir und Partner wie Google außerdem Analyse- und Werbe-Cookies — auch Cookies, die Werbung personalisieren können — um Traffic zu messen und die kostenlosen Tools zu finanzieren. Siehe unsere {privacy} und die {cookie}.', reject: 'Nicht-Essenzielle ablehnen', accept: 'Alle akzeptieren', privacy: 'Datenschutzerklärung', cookie: 'Cookie-Richtlinie' },
  pt: { title: 'Privacidade e cookies', body: 'O armazenamento essencial é usado para cálculos e idioma. Com o seu consentimento, nós e parceiros como a Google também usamos cookies de análise e publicidade — incluindo cookies que podem personalizar anúncios — para medir o tráfego e financiar as ferramentas gratuitas. Veja a nossa {privacy} e a {cookie}.', reject: 'Rejeitar não essenciais', accept: 'Aceitar tudo', privacy: 'Política de privacidade', cookie: 'Política de cookies' },
  hi: { title: 'गोपनीयता और कुकी विकल्प', body: 'आवश्यक स्टोरेज गणनाओं और भाषा पसंद के लिए उपयोग होता है। आपकी सहमति से, हम और Google जैसे साझेदार विश्लेषण और विज्ञापन कुकीज़ भी उपयोग करते हैं — उन कुकीज़ सहित जो विज्ञापन व्यक्तिगत बना सकती हैं — ट्रैफ़िक मापने और मुफ़्त टूल चलाने के लिए। हमारी {privacy} और {cookie} देखें।', reject: 'गैर-आवश्यक अस्वीकार करें', accept: 'सभी स्वीकार करें', privacy: 'गोपनीयता नीति', cookie: 'कुकी नीति' },
  ur: { title: 'رازداری اور کوکی کے اختیارات', body: 'ضروری اسٹوریج حسابات اور زبان کی ترجیح کے لیے استعمال ہوتی ہے۔ آپ کی رضامندی سے، ہم اور Google جیسے شراکت دار تجزیات اور اشتہاری کوکیز بھی استعمال کرتے ہیں — ان کوکیز سمیت جو اشتہارات کو ذاتی بنا سکتی ہیں — ٹریفک ناپنے اور مفت ٹولز چلانے کے لیے۔ ہماری {privacy} اور {cookie} دیکھیں۔', reject: 'غیر ضروری مسترد کریں', accept: 'سب قبول کریں', privacy: 'رازداری کی پالیسی', cookie: 'کوکی پالیسی' },
  zh: { title: '隐私与 Cookie 选择', body: '必要存储用于计算和语言偏好。经您同意，我们和 Google 等合作伙伴还会使用分析和广告 Cookie——包括可个性化广告的 Cookie——来衡量流量并支持免费工具。请查看我们的{privacy}和{cookie}。', reject: '拒绝非必要项', accept: '全部接受', privacy: '隐私政策', cookie: 'Cookie 政策' },
  ja: { title: 'プライバシーと Cookie の選択', body: '必須ストレージは計算と言語設定に使われます。同意いただくと、当社と Google などのパートナーは、広告をパーソナライズできる Cookie を含む分析・広告 Cookie も使用し、トラフィック測定と無料ツールの維持に役立てます。{privacy}と{cookie}をご覧ください。', reject: '必須以外を拒否', accept: 'すべて同意', privacy: 'プライバシーポリシー', cookie: 'Cookie ポリシー' },
  it: { title: 'Privacy e cookie', body: 'L’archiviazione essenziale serve per calcoli e lingua. Con il tuo consenso, noi e partner come Google usiamo anche cookie di analisi e pubblicità — inclusi cookie che possono personalizzare gli annunci — per misurare il traffico e finanziare gli strumenti gratuiti. Vedi la nostra {privacy} e la {cookie}.', reject: 'Rifiuta non essenziali', accept: 'Accetta tutto', privacy: 'Informativa sulla privacy', cookie: 'Informativa sui cookie' },
  nl: { title: 'Privacy- en cookiekeuzes', body: 'Essentiële opslag wordt gebruikt voor berekeningen en taalvoorkeuren. Met uw toestemming gebruiken wij en partners zoals Google ook analyse- en advertentiecookies — inclusief cookies die advertenties kunnen personaliseren — om verkeer te meten en de gratis tools te financieren. Zie ons {privacy} en {cookie}.', reject: 'Niet-essentiële weigeren', accept: 'Alles accepteren', privacy: 'Privacybeleid', cookie: 'Cookiebeleid' },
  fi: { title: 'Tietosuoja- ja evästevalinnat', body: 'Välttämätöntä tallennusta käytetään laskelmiin ja kieliasetuksiin. Suostumuksellasi me ja kumppanit kuten Google käytämme myös analytiikka- ja mainosevästeitä — myös evästeitä, jotka voivat personoida mainoksia — liikenteen mittaamiseen ja ilmaisten työkalujen rahoittamiseen. Katso {privacy} ja {cookie}.', reject: 'Hylkää ei-välttämättömät', accept: 'Hyväksy kaikki', privacy: 'Tietosuojakäytäntö', cookie: 'Evästekäytäntö' },
  ko: { title: '개인정보 및 쿠키 선택', body: '필수 저장소는 계산과 언어 설정에 사용됩니다. 동의하시면 당사와 Google 같은 파트너는 광고를 맞춤 설정할 수 있는 쿠키를 포함해 분석 및 광고 쿠키도 사용하여 트래픽을 측정하고 무료 도구를 지원합니다. {privacy}와 {cookie}를 확인하세요.', reject: '비필수 거부', accept: '모두 수락', privacy: '개인정보 처리방침', cookie: '쿠키 정책' },
  ru: { title: 'Конфиденциальность и файлы cookie', body: 'Необходимое хранилище используется для расчётов и языка. С вашего согласия мы и партнёры, такие как Google, также используем аналитические и рекламные файлы cookie — включая те, что могут персонализировать рекламу, — чтобы измерять трафик и финансировать бесплатные инструменты. См. нашу {privacy} и {cookie}.', reject: 'Отклонить необязательные', accept: 'Принять все', privacy: 'политику конфиденциальности', cookie: 'политику cookie' },
  tr: { title: 'Gizlilik ve Çerez Seçimleri', body: 'Zorunlu depolama hesaplamalar ve dil tercihleri için kullanılır. Onayınızla biz ve Google gibi ortaklar, reklamları kişiselleştirebilen çerezler dahil analiz ve reklam çerezlerini de trafiği ölçmek ve ücretsiz araçları finanse etmek için kullanırız. {privacy} ve {cookie} sayfalarımıza bakın.', reject: 'Zorunlu olmayanları reddet', accept: 'Tümünü kabul et', privacy: 'Gizlilik Politikası', cookie: 'Çerez Politikası' },
  pl: { title: 'Prywatność i pliki cookie', body: 'Niezbędne przechowywanie służy do obliczeń i ustawień języka. Za Twoją zgodą my i partnerzy tacy jak Google używamy też plików cookie analitycznych i reklamowych — w tym takich, które mogą personalizować reklamy — aby mierzyć ruch i finansować darmowe narzędzia. Zobacz naszą {privacy} i {cookie}.', reject: 'Odrzuć nieistotne', accept: 'Akceptuj wszystkie', privacy: 'Politykę prywatności', cookie: 'Politykę cookie' },
  id: { title: 'Pilihan Privasi &amp; Cookie', body: 'Penyimpanan esensial digunakan untuk perhitungan dan bahasa. Dengan persetujuan Anda, kami dan mitra seperti Google juga menggunakan cookie analitik dan iklan — termasuk cookie yang dapat mempersonalisasi iklan — untuk mengukur lalu lintas dan mendanai alat gratis. Lihat {privacy} dan {cookie} kami.', reject: 'Tolak non-esensial', accept: 'Terima semua', privacy: 'Kebijakan Privasi', cookie: 'Kebijakan Cookie' },
  vi: { title: 'Lựa chọn quyền riêng tư &amp; cookie', body: 'Bộ nhớ thiết yếu dùng cho tính toán và ngôn ngữ. Với sự đồng ý của bạn, chúng tôi và các đối tác như Google cũng dùng cookie phân tích và quảng cáo — gồm cookie có thể cá nhân hóa quảng cáo — để đo lưu lượng và tài trợ công cụ miễn phí. Xem {privacy} và {cookie} của chúng tôi.', reject: 'Từ chối không thiết yếu', accept: 'Chấp nhận tất cả', privacy: 'Chính sách quyền riêng tư', cookie: 'Chính sách cookie' },
  bn: { title: 'গোপনীয়তা ও কুকি পছন্দ', body: 'প্রয়োজনীয় স্টোরেজ হিসাব ও ভাষার পছন্দের জন্য ব্যবহৃত হয়। আপনার সম্মতিতে, আমরা ও Google-এর মতো অংশীদাররা বিশ্লেষণ ও বিজ্ঞাপন কুকিও ব্যবহার করি — বিজ্ঞাপন ব্যক্তিগত করতে পারে এমন কুকিসহ — ট্র্যাফিক মাপতে ও বিনামূল্যের টুল চালাতে। আমাদের {privacy} ও {cookie} দেখুন।', reject: 'অপ্রয়োজনীয় প্রত্যাখ্যান', accept: 'সব গ্রহণ করুন', privacy: 'গোপনীয়তা নীতি', cookie: 'কুকি নীতি' },
  pa: { title: 'ਪਰਦੇਦਾਰੀ ਅਤੇ ਕੂਕੀ ਚੋਣਾਂ', body: 'ਜ਼ਰੂਰੀ ਸਟੋਰੇਜ ਗਣਨਾਵਾਂ ਅਤੇ ਭਾਸ਼ਾ ਪਸੰਦ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ। ਤੁਹਾਡੀ ਸਹਿਮਤੀ ਨਾਲ, ਅਸੀਂ ਅਤੇ Google ਵਰਗੇ ਭਾਈਵਾਲ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਇਸ਼ਤਿਹਾਰ ਕੂਕੀਜ਼ ਵੀ ਵਰਤਦੇ ਹਾਂ — ਉਨ੍ਹਾਂ ਕੂਕੀਜ਼ ਸਮੇਤ ਜੋ ਇਸ਼ਤਿਹਾਰ ਨਿੱਜੀ ਬਣਾ ਸਕਦੀਆਂ ਹਨ — ਟ੍ਰੈਫਿਕ ਮਾਪਣ ਅਤੇ ਮੁਫ਼ਤ ਟੂਲ ਚਲਾਉਣ ਲਈ। ਸਾਡੀ {privacy} ਅਤੇ {cookie} ਵੇਖੋ।', reject: 'ਗੈਰ-ਜ਼ਰੂਰੀ ਰੱਦ ਕਰੋ', accept: 'ਸਭ ਸਵੀਕਾਰ ਕਰੋ', privacy: 'ਪਰਦੇਦਾਰੀ ਨੀਤੀ', cookie: 'ਕੂਕੀ ਨੀਤੀ' },
  ms: { title: 'Pilihan Privasi &amp; Kuki', body: 'Storan penting digunakan untuk pengiraan dan bahasa. Dengan persetujuan anda, kami dan rakan kongsi seperti Google juga menggunakan kuki analitik dan pengiklanan — termasuk kuki yang boleh memperibadikan iklan — untuk mengukur trafik dan membiayai alat percuma. Lihat {privacy} dan {cookie} kami.', reject: 'Tolak bukan penting', accept: 'Terima semua', privacy: 'Dasar Privasi', cookie: 'Dasar Kuki' },
  th: { title: 'ตัวเลือกความเป็นส่วนตัวและคุกกี้', body: 'พื้นที่จัดเก็บที่จำเป็นใช้สำหรับการคำนวณและภาษา เมื่อคุณยินยอม เราและพันธมิตรเช่น Google จะใช้คุกกี้วิเคราะห์และโฆษณาด้วย — รวมถึงคุกกี้ที่ปรับโฆษณาให้เหมาะกับคุณ — เพื่อวัดการเข้าชมและสนับสนุนเครื่องมือฟรี ดู{privacy}และ{cookie}ของเรา', reject: 'ปฏิเสธที่ไม่จำเป็น', accept: 'ยอมรับทั้งหมด', privacy: 'นโยบายความเป็นส่วนตัว', cookie: 'นโยบายคุกกี้' },
  tl: { title: 'Mga Pagpipilian sa Privacy at Cookie', body: 'Ginagamit ang mahahalagang storage para sa kalkulasyon at wika. Sa iyong pahintulot, gumagamit din kami at mga partner tulad ng Google ng analytics at advertising cookies — kabilang ang cookies na maaaring mag-personalize ng ads — upang sukatin ang trapiko at pondohan ang libreng tools. Tingnan ang aming {privacy} at {cookie}.', reject: 'Tanggihan ang hindi mahalaga', accept: 'Tanggapin lahat', privacy: 'Patakaran sa Privacy', cookie: 'Patakaran sa Cookie' },
  he: { title: 'פרטיות ועוגיות', body: 'אחסון חיוני משמש לחישובים ולהעדפות שפה. בהסכמתך, אנו ושותפים כמו Google משתמשים גם בעוגיות ניתוח ופרסום — כולל עוגיות שיכולות להתאים פרסומות אישית — כדי למדוד תנועה ולממן את הכלים החינמיים. ראו את {privacy} ואת {cookie}.', reject: 'דחה לא חיוני', accept: 'קבל הכול', privacy: 'מדיניות הפרטיות', cookie: 'מדיניות העוגיות' },
};

// Pathname set derived from the canonical-URL set, cached by set
// identity so the language menu's same-page check stays O(1) per
// page instead of re-parsing ~4,700 URLs for every generated page.
const existingPathsCache = new WeakMap<Set<string>, Set<string>>();
function existingPathsOf(siblingUrls?: Set<string>): Set<string> | undefined {
  if (!siblingUrls) return undefined;
  let paths = existingPathsCache.get(siblingUrls);
  if (!paths) {
    paths = new Set([...siblingUrls].map((u) => new URL(u).pathname));
    existingPathsCache.set(siblingUrls, paths);
  }
  return paths;
}

function renderPageHtml(
  template: string,
  page: {
    title: string;
    description: string;
    canonicalUrl: string;
    featuredImage?: FeaturedImage;
    robots: 'index, follow' | 'noindex, follow';
    bodyContent: string;
    structuredData?: any;
    lang?: string;
    dir?: 'ltr' | 'rtl';
    relativePath?: string;
  },
  isHomepage = false,
  criticalCss = '',
  siblingUrls?: Set<string>
): string {
  let html = template;

  // Set html lang and dir attributes dynamically
  const pageLang = page.lang || 'en';
  const pageDir = page.dir || (pageLang === 'ar' ? 'rtl' : 'ltr');
  html = html.replace(/<html(?:\s+[^>]*)?>/i, `<html lang="${pageLang}" dir="${pageDir}">`);

  // Replace external render-blocking stylesheet with inlined critical CSS to eliminate render delay
  if (criticalCss) {
    html = html.replace(
      /<link\s+rel="stylesheet"[^>]*href="\/assets\/index-[^"]+\.css"[^>]*\/?>/i,
      () => `<style id="critical-css">${criticalCss}</style>`
    );
  }

  // For static institutional and SEO pages without interactive app containers, strip the SPA module script bundle.
  // Retain the module script for interactive application pages that mount into #root (e.g. calculators and interactive hubs).
  const isCanonicalToolPage = CORE_TOOL_SLUGS.some((slug) => {
    if (page.relativePath) {
      if (
        page.relativePath === `${slug}/index.html` ||
        new RegExp(`^[a-z]{2}\\/${slug}\\/index\\.html$`).test(page.relativePath)
      ) {
        return true;
      }
    }
    const pathname = page.canonicalUrl.replace(BASE_URL, '').replace(/^\/+|\/+$/g, '');
    return pathname === slug || new RegExp(`^[a-z]{2}\\/${slug}$`).test(pathname);
  });
  const isInteractivePage = isHomepage || isCanonicalToolPage || page.canonicalUrl.endsWith('/salary-after-tax/new-york');
  if (!isInteractivePage) {
    html = html.replace(/<script\s+type="module"[^>]*>.*?<\/script>\s*/gi, '');
    // Static pages execute no SPA bundle, so the template's modulepreload
    // links only waste bandwidth (the i18n chunk alone is ~395KB) competing
    // with content, fonts and images on mobile. Strip them (15 Dec 2026
    // speed audit — Nick: click must open immediately, everywhere).
    html = html.replace(/<link\s+rel="modulepreload"[^>]*\/?>\s*/gi, '');
  }

  // Replace Title
  html = html.replace(/<title>.*?<\/title>/i, () => `<title>${escapeHtml(page.title)}</title>`);

  // Replace Meta Description
  html = html.replace(
    /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
    () => `<meta name="description" content="${escapeHtml(page.description)}" />`
  );

  // Replace Canonical Link
  html = html.replace(
    /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i,
    () => `<link rel="canonical" href="${page.canonicalUrl}" />`
  );

  // Path-preserving hreflang alternates for verified Tier-1 localized routes, homepages, and tool pages.
  let hreflangTags = '';
  const currentUrl = new URL(page.canonicalUrl);
  const pathParts = currentUrl.pathname.split('/').filter(Boolean);
  const firstSeg = pathParts[0] || '';
  const isTier1Prefix = (TIER_1_LOCALES as string[]).includes(firstSeg);
  const isLocalePrefix = LONG_FORM_LOCALES.includes(firstSeg);

  const cleanPath = isLocalePrefix ? '/' + pathParts.slice(1).join('/') : currentUrl.pathname;
  const isHomeCluster = cleanPath === '' || cleanPath === '/';
  const isCoreTool = [
    '/salary-worth',
    '/salary-needed',
    '/salary-after-tax',
    '/cost-of-living',
    '/compare',
    '/job-offers',
    '/budget-tracker',
    '/retirement-tracker',
    '/retire-abroad',
  ].includes(cleanPath);

  const isIndexable = page.robots === 'index, follow';
  const isLocalizedCluster = isIndexable && (isTier1Prefix || isHomeCluster || isCoreTool);

  if (isLocalizedCluster) {
    const alternates: string[] = [];
    if (isHomeCluster) {
      for (const l of TIER_1_LOCALES) {
        alternates.push(`    <link rel="alternate" hreflang="${l}" href="${BASE_URL}/${l}" />`);
      }
      alternates.push(`    <link rel="alternate" hreflang="x-default" href="${BASE_URL}/" />`);
    } else {
      const defaultEnUrl = `${BASE_URL}${cleanPath}`;
      // Only advertise alternates that actually exist as generated pages
      // (e.g. the German-only /de/gehaltsrechner landing has no siblings);
      // when no sibling set is supplied, keep the historical behaviour.
      const siblingExists = (u: string) => !siblingUrls || siblingUrls.has(u);
      for (const l of TIER_1_LOCALES) {
        if (l === 'en') {
          if (siblingExists(defaultEnUrl)) {
            alternates.push(`    <link rel="alternate" hreflang="en" href="${defaultEnUrl}" />`);
          }
        } else if (siblingExists(`${BASE_URL}/${l}${cleanPath}`)) {
          alternates.push(`    <link rel="alternate" hreflang="${l}" href="${BASE_URL}/${l}${cleanPath}" />`);
        }
      }
      alternates.push(`    <link rel="alternate" hreflang="x-default" href="${siblingExists(defaultEnUrl) ? defaultEnUrl : page.canonicalUrl}" />`);
    }
    hreflangTags = '\n' + alternates.join('\n');
  } else if (isIndexable) {
    hreflangTags = `\n    <link rel="alternate" hreflang="x-default" href="${page.canonicalUrl}" />`;
  }
  // Strip any previous hreflang alternate tags in the template before injecting fresh ones
  html = html.replace(/\s*<link\s+rel="alternate"\s+hreflang="[^"]*"\s+href="[^"]*"\s*\/?>/gi, '');
  html = html.replace('</head>', () => `${hreflangTags}\n  </head>`);

  // Replace Open Graph metadata dynamically
  html = html.replace(
    /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
    () => `<meta property="og:title" content="${escapeHtml(page.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
    () => `<meta property="og:description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
    () => `<meta property="og:url" content="${page.canonicalUrl}" />`
  );
  // Article pages: guides, blog posts, and any page whose structured data
  // is an Article/BlogPosting with a publication date (section articles).
  const sdNodes: any[] =
    page.structuredData && Array.isArray(page.structuredData['@graph'])
      ? page.structuredData['@graph']
      : page.structuredData
        ? [page.structuredData]
        : [];
  const articleNode = sdNodes.find(
    (n) => n && (n['@type'] === 'Article' || n['@type'] === 'BlogPosting' || n['@type'] === 'TechArticle')
  );
  const isArticlePage =
    page.canonicalUrl.includes('/guides/') ||
    /\/blog\/[^/]+$/.test(currentUrl.pathname) ||
    Boolean(articleNode && articleNode.datePublished);
  const ogType = isArticlePage ? 'article' : 'website';
  html = html.replace(
    /<meta\s+property="og:type"\s+content=".*?"\s*\/?>/i,
    () => `<meta property="og:type" content="${ogType}" />`
  );
  if (isArticlePage && articleNode?.datePublished) {
    const published = String(articleNode.datePublished);
    const modified = articleNode.dateModified ? String(articleNode.dateModified) : published;
    html = html.replace(
      /<meta\s+property="og:type"\s+content=".*?"\s*\/?>/i,
      () =>
        `<meta property="og:type" content="article" />\n    <meta property="article:published_time" content="${escapeHtml(published)}" />\n    <meta property="article:modified_time" content="${escapeHtml(modified)}" />`
    );
  }

  // Replace Twitter card metadata dynamically
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i,
    () => `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i,
    () => `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`
  );

  // Per-page featured image for Google Discover and social cards. A page
  // may declare its own via page.featuredImage; otherwise
  // resolveFeaturedImage consults the registry in
  // src/data/featured-images.ts and falls back by section (blog posts to
  // the blog image, section articles to their hub, tools to the tools
  // image, guides/cities/countries/states to the nearest city image, and
  // everything else to the branded homepage skyline) — never the logo.
  // Indexable pages pair this with the
  // max-image-preview:large robots meta emitted below, which is what lets
  // Discover render the large image card.
  const featuredImage = page.featuredImage ?? resolveFeaturedImage(currentUrl.pathname);
  if (featuredImage) {
    const featuredUrl = `${BASE_URL}${featuredImage.src}`;
    // Drop any template og:image dimensions/alt first so they never duplicate.
    html = html.replace(/\s*<meta\s+property="og:image:(?:width|height|alt)"\s+content=".*?"\s*\/?>/gi, '');
    html = html.replace(/\s*<meta\s+name="twitter:image:alt"\s+content=".*?"\s*\/?>/gi, '');
    html = html.replace(
      /<meta\s+property="og:image"\s+content=".*?"\s*\/?>/i,
      () => `<meta property="og:image" content="${featuredUrl}" />\n    <meta property="og:image:width" content="${featuredImage.width}" />\n    <meta property="og:image:height" content="${featuredImage.height}" />\n    <meta property="og:image:alt" content="${escapeHtml(featuredImage.alt)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:image"\s+content=".*?"\s*\/?>/i,
      () => `<meta name="twitter:image" content="${featuredUrl}" />\n    <meta name="twitter:image:alt" content="${escapeHtml(featuredImage.alt)}" />`
    );
    // Article/BlogPosting JSON-LD carries the same 1200x630 image.
    if (articleNode && !articleNode.image) {
      articleNode.image = {
        '@type': 'ImageObject',
        url: featuredUrl,
        width: featuredImage.width,
        height: featuredImage.height,
      };
    }
  }

  // Ensure Robots meta tag. Indexable pages also opt into large image
  // previews (Google Discover requires max-image-preview:large for the big
  // image card). page.robots itself stays exactly 'index, follow' /
  // 'noindex, follow' — sitemap building and the Stage 4 demotion pass
  // compare it by strict equality; only the emitted meta is extended.
  const robotsContent = isIndexable ? 'index, follow, max-image-preview:large' : page.robots;
  const robotsTag = `<meta name="robots" content="${robotsContent}" />`;
  if (html.includes('<meta name="robots"')) {
    html = html.replace(/<meta\s+name="robots"\s+content=".*?"\s*\/?>/i, () => robotsTag);
  } else {
    html = html.replace('</head>', () => `    ${robotsTag}\n  </head>`);
  }

  // Inject or update structured data
  if (page.structuredData) {
    const jsonLd = `\n    <script type="application/ld+json">\n    ${JSON.stringify(page.structuredData, null, 2)}\n    </script>\n  `;
    html = html.replace('</head>', () => `${jsonLd}</head>`);
  }

  // Inject semantic crawlable HTML into <div id="root">
  if (page.bodyContent) {
    let body = page.bodyContent;
    if (isInteractivePage && !body.includes('id="livworthy-footer"')) {
      // Interactive prerenders carried only a small placeholder footer
      // (or none) until React mounted. Swap in the full homepage
      // footer inside #root — React replaces root children on mount,
      // so there is never a duplicate, and pre-JS/no-JS visitors see
      // the same footer as everywhere else.
      body = body.replace(
        /<footer class="bg-white border-t[^>]*>[\s\S]*?<\/footer>/,
        ''
      );
      body +=
        pageLang === 'en'
          ? renderStaticFooterHtml(true)
          : renderLocalizedFooterHtml(pageLang);
    }
    if (isInteractivePage) {
      // Homepage/core-calculator prerenders carried their own older
      // white header with NO language selector, so the EN globe
      // appeared on article/blog/tool pages but not on the homepage
      // until React mounted (Nick, 21 Dec 2026). Swap any prerender
      // header that lacks the language menu for the shared static
      // header — the same dark-band header React renders and every
      // static page carries — so the selector is there at first
      // paint, mobile and desktop, with no layout jump on mount.
      const existingPaths = existingPathsOf(siblingUrls);
      if (!body.includes('data-lw-lang-menu')) {
        const staticHeader = renderStaticHeaderHtml(
          pageLang,
          currentUrl.pathname,
          existingPaths
        );
        body = body.includes('id="livworthy-header"')
          ? body.replace(
              /<header id="livworthy-header"[\s\S]*?<\/header>/,
              () => staticHeader
            )
          : staticHeader + body;
      }
    }
    page.bodyContent = body;
    if (html.includes('<div id="root">')) {
      html = html.replace(
        /<div id="root">[\s\S]*?<\/div>/,
        () => `<div id="root">${page.bodyContent}</div>`
      );
    }
  }

  // Shared site header/nav on every static page (Nick, 15 Dec 2026):
  // the React shell renders Header only on interactive routes, so
  // blog/guide/founder/authors/trust pages shipped with no top header
  // or sections and felt like a separate document. Inject the static
  // equivalent at the source so no page type is left without it.
  if (!isInteractivePage && !html.includes('data-lw-lang-menu')) {
    // Localised homepages embed their own older white header with no
    // language selector (Nick, 21 Dec 2026) — swap it for the shared
    // static header; pages with no header at all get it injected.
    const existingPaths = existingPathsOf(siblingUrls);
    const staticHeader = renderStaticHeaderHtml(
      pageLang,
      currentUrl.pathname,
      existingPaths
    );
    html = html.includes('id="livworthy-header"')
      ? html.replace(
          /<header id="livworthy-header"[\s\S]*?<\/header>/,
          () => staticHeader
        )
      : html.replace('<div id="root">', () => `<div id="root">${staticHeader}`);
  }

  // Inject lightweight, dependency-free cookie consent banner on non-React static pages
  // Ensures readers landing from Google Search on guides/cities can view choices and grant Consent Mode v2
  if (!isInteractivePage) {
    const bannerCopy = CONSENT_BANNER_COPY[pageLang] || CONSENT_BANNER_COPY.en;
    const bannerBody = bannerCopy.body
      .replace('{privacy}', `<a href="/privacy" class="underline underline-offset-2 hover:text-[#7FB8B1]">${bannerCopy.privacy}</a>`)
      .replace('{cookie}', `<a href="/cookie-policy" class="underline underline-offset-2 hover:text-[#7FB8B1]">${bannerCopy.cookie}</a>`);
    const staticConsentBanner = `
    <!-- Static Fallback Cookie Consent Banner for Prerendered Content Pages -->
    <div id="cookie-consent-banner" role="dialog" aria-live="polite" aria-label="Cookie and Privacy Preferences" class="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 bg-[#102A2E]/95 backdrop-blur-md border-t border-[#167D75]/20 shadow-2xl text-[#DCE3E0] transition-all duration-300" style="display: none;">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="flex-1 space-y-1">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-none bg-[#3E9A91]"></span>
            <h2 class="text-sm font-bold text-white tracking-wide">${bannerCopy.title}</h2>
          </div>
          <p class="text-xs text-[#C7D8D4]">${bannerBody}</p>
        </div>
        <div class="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
          <button id="btn-cookie-reject-all" type="button" class="px-4 py-2 text-xs sm:text-sm font-semibold text-[#C7D8D4] bg-[#1B3A3F]/80 hover:bg-[#334D4A]/80 border border-[#334D4A] rounded-lg transition-colors cursor-pointer">${bannerCopy.reject}</button>
          <button id="btn-cookie-accept-all" type="button" class="px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#167D75] hover:bg-[#167D75] rounded-lg shadow-md transition-colors cursor-pointer">${bannerCopy.accept}</button>
        </div>
      </div>
    </div>
    <script>
      (function() {
        var STORAGE_KEY = 'livworthy_cookie_consent';
        try {
          var stored = localStorage.getItem(STORAGE_KEY);
          if (!stored) {
            var banner = document.getElementById('cookie-consent-banner');
            if (banner) banner.style.display = 'block';
          }
        } catch (e) {}

        function updateConsent(analytics, marketing) {
          var consent = { analytics: analytics, marketing: marketing, timestamp: Date.now() };
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(consent)); } catch (e) {}
          if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('consent', 'update', {
              'analytics_storage': analytics ? 'granted' : 'denied',
              'ad_storage': marketing ? 'granted' : 'denied',
              'ad_user_data': marketing ? 'granted' : 'denied',
              'ad_personalization': marketing ? 'granted' : 'denied'
            });
            if (analytics) {
              try {
                window.gtag('event', 'page_view', {
                  'page_path': window.location.pathname,
                  'page_title': document.title,
                  'page_location': window.location.href
                });
              } catch (e) {}
            }
          }
          try {
            window.dispatchEvent(new CustomEvent('livworthy:consent-updated', { detail: consent }));
          } catch (e) {}
          var banner = document.getElementById('cookie-consent-banner');
          if (banner) banner.style.display = 'none';
        }

        document.addEventListener('click', function(e) {
          var t = e.target;
          var trigger = t && t.closest ? t.closest('[data-lw-cookie-preferences]') : null;
          if (trigger) {
            var b = document.getElementById('cookie-consent-banner');
            if (b) { b.style.display = 'block'; b.scrollIntoView({ block: 'end' }); }
          }
        });
        var btnAccept = document.getElementById('btn-cookie-accept-all');
        if (btnAccept) btnAccept.addEventListener('click', function() { updateConsent(true, true); });
        var btnReject = document.getElementById('btn-cookie-reject-all');
        if (btnReject) btnReject.addEventListener('click', function() { updateConsent(false, false); });
      })();
    </script>
    `;
    html = html.replace('</body>', () => `${staticConsentBanner}\n  </body>`);
  }

  // Mobile-only side share pop-up on static pages (12 Dec 2026; share-only, hidden >=768px).
  // Interactive React calculator pages keep their existing share panels;
  // section/tool/adopt pages already embed it in bodyContent.
  if (!isInteractivePage && !html.includes('id="lw-share-ui"')) {
    html = html.replace('</body>', () => `${shareDownloadUi(pageLang)}\n  </body>`);
  }

  // Exactly one subscribe form per English static page (Nick, 14 Dec 2026):
  // pages whose body already embeds the newsletter block keep that one;
  // the rest (tools, guides, blog) get the band injected above the footer.
  if (
    !isInteractivePage &&
    currentUrl.pathname !== '/' &&
    !html.includes('id="lw-newsletter-form"')
  ) {
    const band = `\n    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">${newsletterBlock(pageLang)}</div>`;
    html = html.replace('</body>', () => `${band}\n  </body>`);
  }

  // Shared static footer on English static pages: full trust/legal links
  // merged with the footer Blog heading block (Nick, 14 Dec 2026) — one
  // site footer, below the single newsletter band injected above. Blog
  // pages get the identical footer too, BLOG latest-6 block included
  // (Nick, 15 Dec 2026: blog footer must match every other page).
  // language rule); the homepage prerender carries its own full footer.
  const pagePath = currentUrl.pathname;
  if (
    !isInteractivePage &&
    !html.includes('id="lw-static-footer"') &&
    !html.includes('id="livworthy-footer"')
  ) {
    // Localised pages get the same footer structure with dictionary
    // labels (complete-local-language rule) instead of no footer.
    const footer =
      pageLang === 'en'
        ? renderStaticFooterHtml(true)
        : renderLocalizedFooterHtml(pageLang);
    html = html.replace('</body>', () => `${footer}\n  </body>`);
  }

  // Founder photo is above the fold: preload it so first paint is
  // never blank (Nick delivery check, 15 Dec 2026).
  if (pagePath === '/founder' && !html.includes('nick-rio-founder-320.webp" as="image"')) {
    // Early in <head>, before schema/scripts, so the photo request
    // starts immediately on cold load (Nick, 15 Dec 2026).
    html = html.replace(
      /(<meta name="viewport"[^>]*>)/,
      (m) => `${m}\n    <link rel="preload" as="image" type="image/webp" href="/images/authors/nick-rio-founder-320.webp" imagesrcset="/images/authors/nick-rio-founder-320.webp 320w, /images/authors/nick-rio-founder.webp 640w" imagesizes="160px" fetchpriority="high" />`,
    );
  }

  // Shared light animation language on static pages (Nick, 15 Dec
  // 2026); homepage/React pages get the same rules from src/index.css.
  if (!isInteractivePage && !html.includes('id="lw-motion"')) {
    html = html.replace('</body>', () => `${renderAnimationAssets()}\n  </body>`);
  }

  return html;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}


/**
 * Footer Blog heading block (Nick, 14 Dec 2026): the blog kept as a proper
 * heading in the footer — same heading style as the other footer columns —
 * with the latest posts under it, not a plain buried link.
 */
function renderFooterBlogHtml(): string {
  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  return `
          <div id="lw-footer-blog" class="border-t border-[#DCE3E0] mt-10 pt-8 pb-2">
            <h3 class="font-bold text-xs uppercase tracking-[0.18em] text-[#102A2E] mb-4"><a href="/blog" class="hover:text-[#167D75] transition-colors">Blog</a></h3>
            <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1 text-sm">
              ${posts
                .map(
                  (p) =>
                    `<li><a href="/blog/${p.slug}" class="min-h-[24px] py-1 flex items-center hover:text-[#167D75] transition-colors" title="${escapeHtml(p.title)}"><span>${escapeHtml(p.title)}</span></a></li>`
                )
                .join('\n              ')}
            </ul>
            <a href="/blog" class="inline-flex items-center text-sm font-bold text-[#167D75] hover:underline min-h-[24px] py-1 mt-2">All blog posts →</a>
          </div>`;
}


/**
 * Shared footer for English static pages: brand + trust/legal links +
 * (optionally) the Blog heading block with latest posts, in ONE footer.
 * Straight-edged, live colour palette only. The Cookie Preferences
 * button reopens the static consent banner (withdrawal path).
 */
function renderStaticFooterHtml(includeBlog: boolean): string {
  const col = 'font-bold text-xs uppercase tracking-[0.18em] text-[#102A2E] mb-4';
  const li = (href: string, label: string) =>
    `<li><a href="${href}" class="block min-h-[24px] py-1 text-sm text-[#60706D] hover:text-[#167D75] transition-colors">${label}</a></li>`;
  return `
    <footer id="lw-static-footer" class="bg-[#FFFFFF] border-t border-[#DCE3E0] mt-16 pt-12 pb-8 text-sm text-[#60706D]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 lg:gap-12">
          <div class="space-y-4">
            <a href="/" class="inline-block" title="LivWorthy Home" aria-label="LivWorthy — Home">
              <picture>
                <source type="image/webp" srcset="/logo-300.webp 1x, /logo-600.webp 2x" />
                <img src="/logo-300.png" srcset="/logo-300.png 1x, /logo-600.png 2x" alt="LivWorthy" width="108" height="36" class="h-9 w-auto object-contain" style="aspect-ratio: 3 / 1;" loading="lazy" decoding="async" />
              </picture>
            </a>
            <p class="text-sm leading-relaxed text-[#60706D] max-w-sm">Know what your income is really worth. Salary-after-tax and cost-of-living calculators and guides, built on verified official sources.</p>
            <p class="text-xs text-[#60706D]">Founded 2025 · Headquartered in New York, United States · Founder Nick Rio</p>
          </div>
          <nav aria-label="Sections">
            <h3 class="${col}">Sections</h3>
            <ul>
              ${li('/salary', 'Salary &amp; Take-Home')}
              ${li('/cost-of-living', 'Cost of Living')}
              ${li('/rent', 'Rent &amp; Housing')}
              ${li('/jobs', 'Jobs &amp; Career')}
              ${li('/business', 'Business')}
              ${li('/business-ideas', 'Business Ideas')}
              ${li('/tax', 'Tax')}
              ${li('/salary-vs-city', 'Salary vs City')}
              ${li('/budgeting', 'Everyday Money &amp; Budgeting')}
              ${li('/saving', 'Saving &amp; Emergency Fund')}
              ${li('/debt', 'Debt, Loans &amp; Credit')}
              ${li('/investing', 'Investing Basics')}
              ${li('/retirement', 'Retirement &amp; Pension')}
              ${li('/family', 'Family &amp; Household Money')}
              ${li('/travel', 'Travel &amp; Relocation Money')}
              ${li('/health', 'Health &amp; Insurance Money')}
              ${li('/education', 'Education Money')}
              ${li('/banking', 'Banking &amp; Money Tools')}
              ${li('/money-tips', 'Money Tips &amp; Hacks')}
              ${li('/earn-money-online', 'Earn Money Online')}
              ${li('/professions', 'Profession Salaries')}
              ${li('/life-stages', 'Money by Life Stage')}
            </ul>
          </nav>
          <nav aria-label="Tools">
            <h3 class="${col}">Tools</h3>
            <ul>
              ${li('/salary-after-tax', 'Salary After Tax')}
              ${li('/tools/budget-calculator', 'Budget Calculator')}
              ${li('/tools/rent-vs-buy-calculator', 'Rent vs Buy')}
              ${li('/tools/tax-comparison-tool', 'Tax Comparison')}
              ${li('/tools/currency-converter', 'Currency Converter')}
              ${li('/tools/mortgage-calculator', 'Mortgage Calculator')}
              ${li('/tools', 'All Calculators')}
              ${li('/printables', 'Free Printables')}
              ${li('/guides', 'City Salary Guides')}
            </ul>
          </nav>
          <nav aria-label="Trust and legal">
            <h3 class="${col}">Trust</h3>
            <ul>
              ${li('/about', 'About LivWorthy')}
              ${li('/methodology', 'Calculation Methodology')}
              ${li('/sources', 'Sources &amp; Evidence Registry')}
              ${li('/editorial-policy', 'Editorial Policy')}
              ${li('/corrections', 'Corrections')}
              ${li('/how-we-make-money', 'How We Make Money')}
              ${li('/privacy', 'Privacy Policy')}
              ${li('/terms', 'Terms')}
              ${li('/cookie-policy', 'Cookie Policy')}
              ${li('/contact', 'Contact')}
              ${li('/founder', 'Founder — Nick Rio')}
              ${li('/authors', 'Editorial Team')}
              ${li('/reports', 'Empirical Reports')}
              ${li('/glossary', 'Finance Glossary')}
              ${li('/search', 'Search LivWorthy')}
              ${li('/archive', 'Archive — Previous Years')}
            </ul>
          </nav>
        </div>
        ${includeBlog ? renderFooterBlogHtml() : ''}
        <div class="border-t border-[#DCE3E0] mt-8 pt-6">
          <h3 class="font-bold text-xs uppercase tracking-[0.18em] text-[#102A2E] mb-3">Popular City Income Hubs</h3>
          <div class="flex flex-wrap gap-2 text-xs">
            ${[['nyc','New York City','US'],['sf','San Francisco','US'],['london','London','UK'],['dubai','Dubai','UAE'],['toronto','Toronto','Canada'],['sydney','Sydney','Australia'],['berlin','Berlin','Germany'],['singapore','Singapore','Singapore'],['tokyo','Tokyo','Japan'],['zurich','Zurich','Switzerland'],['dublin','Dublin','Ireland'],['mumbai','Mumbai','India']].map(([id,name,country]) => `<a href="/cities/${id}" class="px-2.5 py-1.5 min-h-[36px] sm:min-h-0 bg-[#F7F8F5] hover:bg-[#DDF2EC] hover:text-[#0D524D] rounded-md border border-[#DCE3E0] text-[#334D4A] transition-colors flex items-center"><span>${name}</span><span class="text-[11px] text-[#60706D] ml-1">(${country})</span></a>`).join('')}
          </div>
        </div>
        <div class="border-t border-[#DCE3E0] mt-8 pt-7">
          <div class="flex flex-col gap-4 lg:flex-row lg:items-center">
            <h3 class="font-bold text-xs uppercase tracking-[0.18em] leading-none text-[#102A2E] shrink-0">Follow LivWorthy</h3>
            <nav aria-label="Follow LivWorthy" class="flex flex-wrap items-center gap-2.5">
              ${[['YouTube','https://www.youtube.com/@livworthyglobal'],['Instagram','https://www.instagram.com/livworthyglobal'],['Facebook','https://www.facebook.com/profile.php?id=61595236532430'],['Pinterest','https://www.pinterest.com/livworthyglobal/'],['TikTok','https://www.tiktok.com/@livworthyglobal'],['Reddit','https://www.reddit.com/user/livworthyglobal/'],['Quora','https://www.quora.com/profile/Livworthyglobal'],['X','https://x.com/JamesRio7y']].map(([n,u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer" aria-label="LivWorthy on ${n} (opens in a new tab)" title="${n}" class="inline-flex items-center gap-2 px-3.5 py-2.5 bg-white hover:bg-[#DDF2EC] border border-[#DCE3E0] rounded-lg text-sm font-semibold text-[#102A2E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]">${socialIconUse(n)}<span>${n}</span></a>`).join('')}
            </nav>
          </div>
        </div>
        <div class="border-t border-[#DCE3E0] mt-8 pt-6 flex flex-col gap-3 text-xs text-[#60706D]">
          <div class="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p>© ${new Date().getFullYear()} LivWorthy. All rights reserved.</p>
            <p>Figures verified against official sources · 2027–28 data</p>
          </div>
          <nav aria-label="Legal and policy links" class="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-2">
            <a href="/about" class="hover:underline hover:text-[#167D75]">About</a><span aria-hidden="true">·</span>
            <a href="/methodology" class="hover:underline hover:text-[#167D75]">Methodology</a><span aria-hidden="true">·</span>
            <a href="/sources" class="hover:underline hover:text-[#167D75]">Sources</a><span aria-hidden="true">·</span>
            <a href="/editorial-policy" class="hover:underline hover:text-[#167D75]">Editorial Policy</a><span aria-hidden="true">·</span>
            <a href="/corrections" class="hover:underline hover:text-[#167D75]">Corrections</a><span aria-hidden="true">·</span>
            <a href="/how-we-make-money" class="hover:underline hover:text-[#167D75]">How We Make Money</a><span aria-hidden="true">·</span>
            <a href="/privacy" class="hover:underline hover:text-[#167D75]">Privacy Policy</a><span aria-hidden="true">·</span>
            <a href="/terms" class="hover:underline hover:text-[#167D75]">Terms</a><span aria-hidden="true">·</span>
            <a href="/cookie-policy" class="hover:underline hover:text-[#167D75]">Cookie Policy</a><span aria-hidden="true">·</span>
            <a href="/contact" class="hover:underline hover:text-[#167D75]">Contact</a><span aria-hidden="true">·</span>
            <button type="button" data-lw-cookie-preferences class="hover:underline hover:text-[#167D75] text-xs text-[#60706D] cursor-pointer">Cookie Preferences</button>
          </nav>
        </div>
      </div>
    </footer>`;
}

function renderHomeNewsBlogHtml(): string {
  const fmt = (iso: string) =>
    new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  const newsCard = (n: (typeof NEWS_ITEMS)[number], hideOnMobile = false) => `
              <article class="lw-card bg-white border border-[#DCE3E0] p-4 ${hideOnMobile ? 'hidden sm:flex' : 'flex'} flex-col hover:border-[#167D75] transition-all">
                <time datetime="${n.date}" class="text-[11px] font-semibold text-[#60706D]">${fmt(n.date)}</time>
                <h3 class="text-base font-bold text-[#102A2E] leading-snug mt-1.5 line-clamp-3"><a href="${n.internalLink.url}" class="lw-stretched-link hover:text-[#167D75]">${escapeHtml(n.headline)}</a></h3>
                <p class="text-xs text-[#60706D] mt-2 leading-relaxed line-clamp-3">${escapeHtml(n.summary)}</p>
                <p class="text-xs text-[#102A2E] mt-2 leading-relaxed line-clamp-2"><span class="font-bold text-[#167D75]">For your pay: </span>${escapeHtml(n.salaryAngle.replace(/^What it means for your salary:\s*/i, ''))}</p>
                <div class="mt-auto pt-3 flex flex-col items-start gap-1 min-w-0">
                  <span class="text-xs font-bold text-[#167D75]">${escapeHtml(n.internalLink.label)} →</span>
                  <a href="${n.sourceUrl}" target="_blank" rel="noopener noreferrer" class="text-[11px] text-[#60706D] hover:text-[#167D75] hover:underline min-w-0 max-w-full truncate">Source: ${escapeHtml(n.sourceName)}</a>
                </div>
              </article>`;
  const news = NEWS_ITEMS.slice(0, 4);
  const moreNews = NEWS_ITEMS.slice(4);
  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return `
          <section class="mt-12 pt-8 border-t border-[#DCE3E0]" aria-label="Salary and cost-of-living news">
            <span class="text-xs font-bold uppercase tracking-wider text-[#167D75]">News</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#102A2E] mt-1 tracking-tight">What Changed for Your Paycheck</h2>
            <p class="text-sm text-[#60706D] mt-2 max-w-2xl leading-relaxed">Tax, minimum-wage, and rent news — verified against official sources, and always answered the same way: what does it mean for the money you actually keep?</p>
            <div class="lw-fluid-grid lw-fluid-grid--sm lw-grid-equal mt-6">
              ${news.map((n, i) => newsCard(n, i >= 2)).join('')}
            </div>
            ${moreNews.length ? `<details class="mt-5"><summary class="text-sm font-bold text-[#167D75] hover:text-[#0D524D] border border-[#DCE3E0] hover:border-[#167D75] bg-white px-5 py-2 cursor-pointer text-center list-none">View all news</summary><div class="lw-fluid-grid lw-fluid-grid--sm lw-grid-equal mt-4">${moreNews.map((n) => newsCard(n)).join('')}</div></details>` : ''}
          </section>

          <section class="mt-12 pt-8 border-t border-[#DCE3E0]" aria-label="Latest from the LivWorthy blog">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span class="text-xs font-bold uppercase tracking-wider text-[#167D75]">Blog</span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-[#102A2E] mt-1 tracking-tight">Latest Salary &amp; Cost-of-Living Guides</h2>
              </div>
              <a href="/blog" class="text-xs sm:text-sm font-semibold text-[#167D75] hover:underline">View all articles →</a>
            </div>
            <div class="lw-fluid-grid lw-grid-equal mt-6">
              ${posts.map((p) => { const im = FEATURED_IMAGES[`/blog/${p.slug}`] ?? FEATURED_IMAGES['/blog']; return `
              <article class="lw-card bg-white border border-[#DCE3E0] flex flex-col hover:border-[#167D75] transition-all overflow-hidden">
                <picture><source type="image/webp" srcset="${im.src.replace(/\.jpg$/, '-768.webp')}" /><img src="${im.src}" alt="${escapeHtml(p.title)}" width="768" height="403" loading="eager" decoding="async" class="lw-card-media" /></picture>
                <div class="p-4 flex flex-col flex-1">
                  <div class="flex items-center justify-between text-xs font-semibold text-[#60706D] mb-3">
                    <span class="bg-[#DDF2EC] text-[#0D625B] px-2.5 py-1 uppercase tracking-wider font-bold">${escapeHtml(p.category)}</span>
                    <time datetime="${p.date}">${fmt(p.date)}</time>
                  </div>
                  <h3 class="text-lg font-bold text-[#102A2E] leading-snug line-clamp-2"><a href="/blog/${p.slug}" class="lw-stretched-link hover:text-[#167D75]">${escapeHtml(p.title)}</a></h3>
                  <p class="text-xs sm:text-sm text-[#60706D] mt-3 leading-relaxed line-clamp-3">${escapeHtml(p.excerpt)}</p>
                  <div class="mt-auto pt-4 border-t border-[#F7F8F5] flex items-center justify-between">
                    <span class="text-xs font-medium text-[#102A2E]">${p.readingMinutes} min read</span>
                    <span class="text-xs font-bold text-[#167D75]">Read guide →</span>
                  </div>
                </div>
              </article>`; }).join('')}
            </div>
            <div class="mt-5 text-center"><a href="/blog" class="inline-block text-sm font-bold text-[#167D75] hover:text-[#0D524D] border border-[#DCE3E0] hover:border-[#167D75] bg-white px-5 py-2 transition-colors">View all articles</a></div>
          </section>
  `;
}

function generateSitemaps(distDir: string, publicDir: string, pages: SeoPage[]) {
  // Only indexable pages passing quality gate
  const indexablePages = pages.filter((p) => p.robots === 'index, follow');

  const countryPages = indexablePages.filter(
    (p) => p.relativePath.startsWith('countries/') && p.relativePath !== 'countries/index.html'
  );
  const cityPages = indexablePages.filter(
    (p) => p.relativePath.startsWith('cities/') && p.relativePath !== 'cities/index.html'
  );
  const statePages = indexablePages.filter(
    (p) => p.relativePath.startsWith('states/') && p.relativePath !== 'states/index.html'
  );
  const comparisonPages = indexablePages.filter(
    (p) => p.relativePath.startsWith('compare/') && p.relativePath !== 'compare/index.html'
  );
  const guidePages = indexablePages.filter(
    (p) => p.relativePath.startsWith('guides/') && p.relativePath !== 'guides/index.html'
  );
  const relocationPages = indexablePages.filter(
    (p) => p.relativePath.startsWith('relocation/') && p.relativePath !== 'relocation/index.html'
  );
  const reportsPages = indexablePages.filter((p) => p.relativePath.startsWith('reports/'));
  const blogPages = indexablePages.filter((p) => p.relativePath.startsWith('blog/'));
  const sectionPages = indexablePages.filter(
    (p) =>
      p.relativePath === 'life-stages/index.html' ||
      p.relativePath === 'glossary/index.html' ||
      p.relativePath === 'how-we-make-money/index.html' ||
      p.relativePath.startsWith('printables/') ||
      p.relativePath.startsWith('rankings/') ||
      CONTENT_SECTIONS.some(
        (s) => p.relativePath === `${s.slug}/index.html` || p.relativePath.startsWith(`${s.slug}/`),
      ),
  );
  const programmaticHubPages = indexablePages.filter(
    (p) =>
      p.relativePath.startsWith('salary-after-tax/') ||
      p.relativePath.startsWith('salary-needed/') ||
      p.relativePath.startsWith('cost-of-living/') ||
      p.relativePath.startsWith('salary-worth/') ||
      p.relativePath.startsWith('job-offers/') ||
      p.relativePath.startsWith('budget-tracker/') ||
      p.relativePath.startsWith('retirement-tracker/') ||
      p.relativePath.startsWith('retire-abroad/')
  ).map((p) => ({
    canonicalUrl: p.canonicalUrl,
    changefreq: p.changefreq,
    priority: p.priority,
  }));

  const buildUrlSet = (items: { canonicalUrl: string; changefreq: string; priority: number }[]) => {
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items
  .map(
    (item) => `  <url>
    <loc>${item.canonicalUrl}</loc>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority.toFixed(1)}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
  };

  const mainUrls = [
    { canonicalUrl: `${BASE_URL}/`, changefreq: 'daily', priority: 1.0 },
    { canonicalUrl: `${BASE_URL}/coverage`, changefreq: 'weekly', priority: 0.9 },
    { canonicalUrl: `${BASE_URL}/relocation`, changefreq: 'weekly', priority: 0.9 },
    { canonicalUrl: `${BASE_URL}/job-offer-comparison`, changefreq: 'weekly', priority: 0.9 },
    { canonicalUrl: `${BASE_URL}/countries`, changefreq: 'weekly', priority: 0.9 },
    { canonicalUrl: `${BASE_URL}/cities`, changefreq: 'weekly', priority: 0.9 },
    { canonicalUrl: `${BASE_URL}/states`, changefreq: 'weekly', priority: 0.9 },
    { canonicalUrl: `${BASE_URL}/compare`, changefreq: 'weekly', priority: 0.9 },
    { canonicalUrl: `${BASE_URL}/guides`, changefreq: 'weekly', priority: 0.9 },
    // Section hubs (/business, /jobs, /rent, /tax) live in
    // sitemap-sections.xml only — duplicating them here fails the
    // duplicate-sitemap-URL regression test.
    ...programmaticHubPages,
    { canonicalUrl: `${BASE_URL}/about`, changefreq: 'monthly', priority: 0.8 },
    { canonicalUrl: `${BASE_URL}/methodology`, changefreq: 'monthly', priority: 0.8 },
    { canonicalUrl: `${BASE_URL}/sources`, changefreq: 'monthly', priority: 0.8 },
    { canonicalUrl: `${BASE_URL}/editorial-policy`, changefreq: 'monthly', priority: 0.7 },
    { canonicalUrl: `${BASE_URL}/data-policy`, changefreq: 'monthly', priority: 0.7 },
    { canonicalUrl: `${BASE_URL}/corrections`, changefreq: 'monthly', priority: 0.7 },
    { canonicalUrl: `${BASE_URL}/terms`, changefreq: 'monthly', priority: 0.6 },
    { canonicalUrl: `${BASE_URL}/privacy`, changefreq: 'monthly', priority: 0.6 },
    { canonicalUrl: `${BASE_URL}/cookie-policy`, changefreq: 'monthly', priority: 0.6 },
    { canonicalUrl: `${BASE_URL}/contact`, changefreq: 'monthly', priority: 0.7 },
    { canonicalUrl: `${BASE_URL}/founder`, changefreq: 'monthly', priority: 0.7 },
    { canonicalUrl: `${BASE_URL}/authors`, changefreq: 'monthly', priority: 0.6 },
    ...AUTHORS.map((a) => ({
      canonicalUrl: `${BASE_URL}/authors/${a.id}`,
      changefreq: 'weekly',
      priority: 0.6,
    })),
  ];

  const uniqueMainUrls = Array.from(new Map(mainUrls.map((u) => [u.canonicalUrl, u])).values());
  const mainXml = buildUrlSet(uniqueMainUrls);
  const countriesXml = buildUrlSet(countryPages);
  const citiesXml = buildUrlSet(cityPages);
  const statesXml = buildUrlSet(statePages);
  const comparisonsXml = buildUrlSet(comparisonPages);
  const guidesXml = buildUrlSet(guidePages);
  const relocationXml = buildUrlSet(relocationPages);
  const reportsXml = buildUrlSet(reportsPages);
  const blogXml = buildUrlSet(blogPages);
  const sectionsXml = buildUrlSet(sectionPages);
  const toolPages = indexablePages.filter((p) => p.relativePath.startsWith('tools/'));
  const toolsXml = buildUrlSet(toolPages);
  const professionPages = indexablePages.filter((p) => p.relativePath.startsWith('professions/'));
  const professionsXml = buildUrlSet(professionPages);

  // Segmented multilingual sitemaps contain only real canonical localized routes for verified Tier-1 locales.
  // Stage 4 cleanup: no sitemap-en.xml — /en/* pages are duplicates of the root
  // English routes (noindex, canonical to root), so the en sitemap is dropped
  // from both the sitemap index and generation; the stale-file cleanup below
  // removes any previously generated sitemap-en.xml from dist/ and public/.
  const tier1Locales = ['es', 'fr', 'ar', 'de', 'pt', 'hi', 'ur', 'zh', 'ja', 'nl', 'fi', 'ko', 'tr'];
  const localeSitemaps: { name: string; content: string }[] = [];
  for (const loc of tier1Locales) {
    const locPages = indexablePages.filter((p) => p.relativePath === `${loc}/index.html` || p.relativePath.startsWith(`${loc}/`)).map((p) => ({ canonicalUrl: p.canonicalUrl, changefreq: p.changefreq, priority: p.priority }));
    localeSitemaps.push({ name: `sitemap-${loc}.xml`, content: buildUrlSet(locPages) });
  }

  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${BASE_URL}/sitemap-main.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-countries.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-cities.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-states.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-comparisons.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-guides.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-relocation.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-reports.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-blog.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-sections.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-tools.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-professions.xml</loc>
  </sitemap>
${tier1Locales.map(loc => `  <sitemap>
    <loc>${BASE_URL}/sitemap-${loc}.xml</loc>
  </sitemap>`).join('\n')}
</sitemapindex>`;

  const filesToWrite = [
    { name: 'sitemap.xml', content: sitemapIndexXml },
    { name: 'sitemap-main.xml', content: mainXml },
    { name: 'sitemap-countries.xml', content: countriesXml },
    { name: 'sitemap-cities.xml', content: citiesXml },
    { name: 'sitemap-states.xml', content: statesXml },
    { name: 'sitemap-comparisons.xml', content: comparisonsXml },
    { name: 'sitemap-guides.xml', content: guidesXml },
    { name: 'sitemap-relocation.xml', content: relocationXml },
    { name: 'sitemap-reports.xml', content: reportsXml },
    { name: 'sitemap-blog.xml', content: blogXml },
    { name: 'sitemap-sections.xml', content: sectionsXml },
    { name: 'sitemap-tools.xml', content: toolsXml },
    { name: 'sitemap-professions.xml', content: professionsXml },
    ...localeSitemaps,
  ];

  const allowedFileNames = new Set(filesToWrite.map((f) => f.name));

  // Clean up any stale or unapproved sitemap files
  for (const dir of [distDir, publicDir]) {
    if (fs.existsSync(dir)) {
      const existing = fs.readdirSync(dir);
      for (const file of existing) {
        if (file.startsWith('sitemap') && file.endsWith('.xml') && !allowedFileNames.has(file)) {
          fs.unlinkSync(path.join(dir, file));
        }
      }
    }
  }

  for (const f of filesToWrite) {
    fs.writeFileSync(path.join(distDir, f.name), f.content);
    fs.writeFileSync(path.join(publicDir, f.name), f.content);
  }

  console.log(`[SEO Generator] Generated sitemap index + ${localeSitemaps.length + 12} segmented sitemaps (${indexablePages.length + mainUrls.length} total URLs).`);
}

function writeStaticFiles(distDir: string, publicDir: string) {
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin
Disallow: /test/
Disallow: /search/
Disallow: /*?*city=
Disallow: /*?*tab=
Disallow: /*?*salary=

Sitemap: ${BASE_URL}/sitemap.xml
`;

  const llmsTxt = `# LivWorthy
> ${PLATFORM_IDENTITY.tagline}

${PLATFORM_IDENTITY.coreDefinition}

## Core Intelligence Capabilities
- **Salary Worth:** Evaluates actual disposable income and savings capacity after statutory taxes, rent, and household necessities.
- **Salary After Tax:** Authoritative statutory net income calculation accounting for federal, regional/state, local taxes, and mandatory social security contributions.
- **Salary Needed:** Deterministic inverse solver computing gross compensation needed to sustain defined living standards and savings goals.
- **Cost of Living:** Metro-level benchmarks for housing, food, transit, healthcare, and utilities across 39 commercial markets.
- **City Comparison:** Cross-border purchasing-power and lifestyle equivalence modeling with real-time FX snapshot tracking.
- **Schema Coverage:** LivWorthy's ${SCHEMA_COUNTS.total} schema coverage entries (${SCHEMA_COUNTS.alternateName} alternateName brand variants, ${SCHEMA_COUNTS.knowsAbout} knowsAbout topics) are divided by topic across the site — tool topics on tool pages, city topics on city pages, guide/blog/section/profession/state/localised topics on their own pages — so each page's structured data matches its subject and no page is heavy. The homepage carries only the light ${SCHEMA_COUNTS.lightTotal}-entry brand/entity identity schema (core brand variants and core topics).
- **Job Offer Evaluator:** Multi-currency total compensation evaluator separating cash earnings from non-cash benefits.

## Algorithmic & Data Governance
- **Zero-AI Financial Calculation Policy:** All financial calculations are executed by deterministic source code and verified statutory tax rules—never estimated by generative AI.
- **Source Provenance:** Grounded in Tier-1 government tax authorities (IRS, HMRC, FTA, CRA, ATO), official statistical agencies (BLS, Eurostat, ONS), and institutional benchmarks (HUD FMR).
- **Privacy:** No account is required for calculations and scenarios run in the browser; an email is collected only for the monthly newsletter or when you write to us. With consent, analytics and advertising partners (Google Analytics/AdSense, Microsoft Clarity) may use cookies — see the Privacy Policy and Cookie Policy.
- **Founded:** 2025, headquartered in New York, United States. Founder and editor: Nick Rio.

## Calculators
- [Salary Worth Calculator](${BASE_URL}/salary-worth)
- [Salary After Tax Calculator](${BASE_URL}/salary-after-tax)
- [Salary Needed Calculator](${BASE_URL}/salary-needed)
- [Cost of Living Calculator](${BASE_URL}/cost-of-living)
- [City Comparison Tool](${BASE_URL}/compare)
- [Job Offer Evaluator](${BASE_URL}/job-offers)

## Top Salary Guides
- [Living on $100K in NYC](${BASE_URL}/guides/nyc-100k)
- [Living on £75K in London](${BASE_URL}/guides/london-75k)
- [Living on CA$100K in Toronto](${BASE_URL}/guides/toronto-100k)
- [Living on AED 300K in Dubai](${BASE_URL}/guides/dubai-300k)
- [Living on €80K in Berlin](${BASE_URL}/guides/berlin-80k)
- [Living on A$120K in Sydney](${BASE_URL}/guides/sydney-120k)

## Blog
- [LivWorthy Blog](${BASE_URL}/blog)
${[...BLOG_POSTS]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((post) => `- [${post.title}](${BASE_URL}/blog/${post.slug})`)
  .join('\n')}

## Money Calculators & Tools
- [All Calculators](${BASE_URL}/tools) — budget, saving, debt, investing, retirement, rent vs buy, tax comparison, relocation, currency, education, wedding, freelance and everyday tools, formula shown on every page.
${TOOLS.map((t) => `- [${t.name}](${BASE_URL}/tools/${t.slug}) — ${t.description}`).join('\n')}

## Glossary, Rankings & Trust
- [Free Printables](${BASE_URL}/printables) — one-page paycheck planner PDF for an email, on the monthly newsletter list.
- [Finance Glossary](${BASE_URL}/glossary) — money terms in plain English, linked to guides and calculators.
- [Best Cities to Save in 2027](${BASE_URL}/rankings/best-cities-to-save-2027) — flagship cities ranked by share of take-home pay saved.
- [How LivWorthy Makes Money](${BASE_URL}/how-we-make-money) — advertising, disclosed affiliate links and editorial independence.
- [Search LivWorthy](${BASE_URL}/search)

## Money by Life Stage
- [Life Stages](${BASE_URL}/life-stages) — Student, First Job, Family and Retiree entry points into every LivWorthy section.

## Business, Jobs, Rent & Tax Sections
${CONTENT_SECTIONS.map(
  (s) =>
    `- [${s.navLabel}](${BASE_URL}/${s.slug}) — ${s.description}\n${[...s.articles]
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((a) => `  - [${a.title}](${BASE_URL}/${s.slug}/${a.slug})`)
      .join('\n')}`,
).join('\n')}

## Profession Salaries After Tax
- [All Profession Salaries](${BASE_URL}/professions) — BLS median pay by profession, converted to take-home, rent share and what is left across 10 verified US states.
${PROFESSIONS.map((p) => `- [${p.name} Salary After Tax](${BASE_URL}/professions/${p.slug}) — median $${p.medianAnnual.toLocaleString('en-US')} a year (BLS OEWS ${p.wageVintage}), take-home and rent math by state.`).join('\n')}

## Topics People Research With LivWorthy
People combine these topics with the LivWorthy name when they search — each topic is covered in depth at the linked page:
- **Finance research on salaries and take-home pay** — what a salary is really worth after tax, rent and living costs: [Salary Worth Calculator](${BASE_URL}/salary-worth)
- **Salary after tax by city and country** — net pay breakdowns for a specific salary in a specific place, published on dedicated city pages that carry the full after-tax tables, rent benchmarks and savings math for that city: [Salary After Tax by City](${BASE_URL}/cities)
- **Take-home pay calculator, net salary calculator, paycheck calculator** — the same verified net-pay engine people search for under these names: [Salary After Tax Calculator](${BASE_URL}/salary-after-tax)
- **Salary after tax in New York, London, Toronto, Dubai, Berlin and Sydney** — city-specific take-home breakdowns with rent and savings: [Salary & Relocation Guides](${BASE_URL}/guides)
- **Gross vs net salary** — why the offer-letter number is not the money you live on: [Gross vs Net Salary, Explained](${BASE_URL}/blog/gross-vs-net-salary-explained)
- **How much salary do I need** — the gross salary required for a target lifestyle and savings goal: [Salary Needed Calculator](${BASE_URL}/salary-needed)
- **Cost of living comparison between cities** — rent, food, transit and everyday costs, city vs city: [City Comparison Tool](${BASE_URL}/compare)
- **Is this salary enough in this city** — full monthly budgets for real salaries in major cities: [Salary & Relocation Guides](${BASE_URL}/guides)
- **Salary to rent ratio and rent affordability research** — how much of a salary goes to rent across global cities: [Global Salary-to-Rent Ratio Index](${BASE_URL}/reports/salary-to-rent-index)
- **Relocation salary research** — what a salary buys when moving between countries, corridor by corridor: [Relocation Corridor Guides](${BASE_URL}/relocation)

## Authoritative Public Resources
- [LivWorthy Homepage](${BASE_URL}/)
- [Calculation Methodology](${BASE_URL}/methodology)
- [Verified Sources Registry](${BASE_URL}/sources)
- [Editorial & Verification Policy](${BASE_URL}/editorial-policy)
- [Data & Privacy Policy](${BASE_URL}/data-policy)
- [Data Corrections & Feedback](${BASE_URL}/corrections)
- [Terms & Financial Disclaimer](${BASE_URL}/terms)
- [Privacy Policy](${BASE_URL}/privacy)
- [Cookie Policy](${BASE_URL}/cookie-policy)
- [Contact LivWorthy](${BASE_URL}/contact)
- [About LivWorthy](${BASE_URL}/about)
- [Countries Directory](${BASE_URL}/countries)
- [Cities Directory](${BASE_URL}/cities)
- [City Comparisons Directory](${BASE_URL}/compare)
- [Salary & Relocation Guides](${BASE_URL}/guides)
- [Sitemap Index](${BASE_URL}/sitemap.xml)
`;

  const adsTxt = `# LivWorthy Authorized Digital Sellers
# Domain: livworthy.com
google.com, pub-9082698285506451, DIRECT, f08c47fec0942fa0
`;

  const notFoundPath = path.join(publicDir, '404.html');
  const notFoundContent = fs.existsSync(notFoundPath) ? fs.readFileSync(notFoundPath, 'utf-8') : '';

  const files = [
    { name: 'robots.txt', content: robotsTxt },
    { name: 'llms.txt', content: llmsTxt },
    { name: 'ads.txt', content: adsTxt },
    ...(notFoundContent ? [{ name: '404.html', content: notFoundContent }] : []),
  ];

  for (const f of files) {
    fs.writeFileSync(path.join(distDir, f.name), f.content);
    fs.writeFileSync(path.join(publicDir, f.name), f.content);
  }
}

function runContentGapReport() {
  console.log('\n--- LivWorthy Programmatic Content Gap Audit ---');
  const allCountries = Object.values(COUNTRIES);
  const allCities = Object.values(CITIES);

  let verifiedCount = 0;
  let limitedCount = 0;
  let provisionalCount = 0;

  for (const c of allCountries) {
    if (c.verificationStatus === 'VERIFIED') verifiedCount++;
    else if (c.verificationStatus === 'LIMITED') limitedCount++;
    else provisionalCount++;
  }

  console.log(`Markets Tracked: ${allCountries.length} total`);
  console.log(`- Verified: ${verifiedCount}`);
  console.log(`- Limited (statutory schedule available): ${limitedCount}`);
  console.log(`- Provisional (research active): ${provisionalCount}`);
  console.log(`City Hubs Registered: ${allCities.length}`);
  console.log('--- Content Gap Audit Complete ---\n');
}

// Self-run when executed directly via tsx
if (import.meta.url.endsWith('generate-seo.ts') || process.argv[1]?.includes('generate-seo')) {
  runSeoGenerator();
}
