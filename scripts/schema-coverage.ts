import { CITIES, COUNTRIES } from '../src/data/locations';
import { TOOLS } from '../src/data/tools';
import { CONTENT_SECTIONS } from '../src/data/sections';
import { VERIFIED_STATE_EDITORIAL } from '../src/data/state-editorial';

/**
 * Schema coverage lists (alternateName + knowsAbout), expanded 12 Dec 2026
 * from 565 to 2,000+ entries at the user's direction. Generated
 * systematically from real site data — cities, countries, verified states,
 * tools and sections that actually exist — so every entry is truthful and
 * relevant to LivWorthy's salary / cost-of-living / finance coverage.
 *
 * Page-weight policy (user decision 12 Dec 2026, "sirf schema
 * homepage-only karo"): the FULL 2,027-entry list ships ONLY on the
 * homepage Organization schema. Every other page — including the
 * index.html shell template that all prerendered pages are built from,
 * localised homepages, guides, tools, sections and blog — ships the
 * LIGHT lists below (core brand variants + core topics, ~46 entries)
 * so inner pages stay light.
 */

export const ALTERNATE_NAMES: string[] = [
  '@livworthyglobal', 'Global Liv Worth', 'Global liv worth', 'Global LIV WORTHY',
  'Global Liv Worthy', 'Global Liv worthy', 'Global liv worthy', 'Global Liv-Worthy',
  'Global liv-worthy', 'Global LIVE WORTHY', 'Global Live Worthy', 'Global live worthy',
  'Global Live-Worthy', 'Global LIVEWORTHY', 'Global LiveWorthy', 'Global liveworthy',
  'Global LivWorth', 'Global LIVWORTHY', 'Global LivWorthy', 'Global Livworthy',
  'Global livworthy', 'Global Worthy Liv', 'Global WORTHY LIVE', 'Global Worthy Live',
  'Global worthy live', 'Global WorthyLive', 'Global worthylive', 'Liv Worth', 'liv worth',
  'Liv Worth Global', 'liv worth Global', 'LIV WORTHY', 'Liv Worthy', 'Liv worthy',
  'liv worthy', 'LIV WORTHY GLOBAL', 'LIV WORTHY Global', 'Liv Worthy Global',
  'Liv worthy Global', 'liv worthy Global', 'liv worthy global', 'Liv-Worthy', 'liv-worthy',
  'Liv-Worthy Global', 'liv-worthy Global', 'LIVE WORTHY', 'Live Worthy', 'live worthy',
  'LIVE WORTHY Global', 'Live Worthy Global', 'live worthy Global', 'Live-Worthy',
  'Live-Worthy Global', 'LIVEWORTHY', 'LiveWorthy', 'liveworthy', 'LIVEWORTHY Global',
  'LiveWorthy Global', 'liveworthy Global', 'LivWorth', 'LivWorth Global', 'LIVWORTHY',
  'Livworthy', 'livworthy', 'livworthy dot com', 'LIVWORTHY Global', 'LivWorthy Global',
  'Livworthy Global', 'livworthy Global', 'LivWorthy.com', 'livworthy.com',
  'LIVWORTHYGLOBAL', 'LivWorthyGlobal', 'livworthyglobal', 'Worthy Liv',
  'Worthy Liv Global', 'WORTHY LIVE', 'Worthy Live', 'worthy live', 'WORTHY LIVE Global',
  'Worthy Live Global', 'worthy live Global', 'WorthyLive', 'worthylive',
  'WorthyLive Global', 'worthylive Global', 'www.livworthy.com',
  // Local-script brand renderings used on localised pages
  'लिववर्दी', 'লিভওয়ার্দি', 'ਲਿਵਵਰਦੀ', 'لیو وردی', 'ليف وورثي', 'リヴワージー',
  '리브워디', '利沃西', 'ЛивВорди', 'ลิฟเวิร์ธี',
  'LivWorthy Salary Calculator', 'LivWorthy Cost of Living', 'Liv Worthy Finance',
];

const CORE_TOPICS = [
  'Salary After Tax Calculator', 'Salary Calculator', 'Take Home Pay Calculator',
  'Net Salary Calculator', 'Gross to Net Salary Calculator', 'Salary Needed Calculator',
  'How Much Salary Do I Need', 'Cost of Living Calculator', 'Cost of Living Comparison',
  'Cost of Living by City', 'Salary to Rent Ratio', 'Rent Affordability Calculator',
  'How Much Rent Can I Afford', 'Job Offer Comparison', 'Job Offer Value Calculator',
  'Relocation Salary Guide', 'Relocation Cost Calculator', 'Is This Salary Enough',
  'Is My Salary Enough', 'Salary Worth Calculator', 'What Is My Salary Worth',
  'Personal Finance Research', 'Salary Research', 'Take Home Pay by City',
  'Net Pay Calculator', 'Monthly Salary After Tax', 'Annual Salary After Tax',
  'Salary Breakdown', 'Paycheck Calculator', 'Income Tax Calculator', 'Salary Guide',
  'City Salary Guide', 'Retirement Salary Planning', 'How to Live Worthy',
  'Live Worthy Finance', 'Worthy Living Salary Guide',
  'Budgeting', 'Emergency Fund', 'Saving Money', 'Debt Payoff', 'Credit Card Payoff',
  'Compound Interest', 'Investing Basics', 'Retirement Planning', 'Pension Planning',
  'Mortgage Calculator', 'Rent vs Buy', 'Loan EMI Calculator', 'Tax Comparison',
  'Salary vs City Fit', 'Currency Converter', 'Education Cost', 'Wedding Cost Planning',
  'Freelance Rate Calculator', 'AI-Safe Jobs', 'Trending Jobs', 'Career Options',
  'Business Ideas', 'Which Business Is Best Where', 'Family Budget', 'Travel Money',
  'Healthcare Cost by Country', 'Study Abroad Cost', 'Banking Fees', 'Minimum Wage',
  'Salary News', 'Finance News', 'Rent Index', 'Best Cities to Save Money',
  'Cheapest Big Cities to Live In', 'Lowest Tax Countries', 'Expat Tax Breaks',
  'First Job Salary', 'Side Income', 'Gig Work Income', 'Student Budget',
];

const LOCAL_TOPICS = [
  'Brutto-Netto-Rechner', 'Gehaltsrechner', 'Nettogehalt berechnen', 'Lebenshaltungskosten',
  'palkkalaskuri', 'nettopalkka', 'elämisen kustannukset',
  'sueldo neto', 'calculadora IRPF', 'coste de vida', 'salario neto España',
  'salaire brut en net', 'coût de la vie', 'salaire net France',
  '30%-regeling', 'netto salaris berekenen', 'kosten van levensonderhoud',
  '年収 手取り 計算', '生活費', '給料 手取り',
  '연봉 실수령액 계산기', '생활비', '월급 실수령액',
  'راتب صافي', 'تكلفة المعيشة', 'حاسبة الراتب',
  'net maaş hesaplama', 'yaşam maliyeti', 'maaş hesaplama',
  'इन-हैंड सैलरी कैलकुलेटर', 'टैक्स के बाद वेतन', 'जीवन यापन लागत',
  'salário líquido', 'custo de vida', 'calculadora de salário',
  'تنخواہ کیلکولیٹر', 'رہائش کی لاگت',
  '税后工资计算器', '生活成本', '到手工资',
];

const CITY_TOPICS = [
  'Salary After Tax in', 'Cost of Living in', 'How Much Salary Do You Need in',
  'Is a Salary Enough in', 'Rent in', 'Take Home Pay in', 'Net Salary in',
  'Average Salary in', 'Monthly Budget in', 'Savings on a Salary in',
  'Is It Expensive to Live in', 'Moving to',
];

const COUNTRY_TOPICS = [
  'Salary After Tax in', 'Cost of Living in', 'Income Tax in', 'Take Home Pay in',
  'Net Salary in', 'Average Salary in', 'Rent in', 'Minimum Wage in',
  'How Much Salary Do You Need in', 'Best Cities to Live in',
];

function dedupe(list: string[]): string[] {
  return [...new Set(list)];
}

const cityNames = dedupe(Object.values(CITIES).map((c) => c.name));
const countryNames = dedupe(Object.values(COUNTRIES).map((c) => c.name));
const stateNames = dedupe(
  Object.values(VERIFIED_STATE_EDITORIAL).map((s: any) => s.name).filter(Boolean),
);

export const KNOWS_ABOUT_FULL: string[] = dedupe([
  ...CORE_TOPICS,
  ...LOCAL_TOPICS,
  ...TOOLS.map((t) => t.name),
  ...CONTENT_SECTIONS.map((s) => `${s.navLabel} Finance`),
  ...CONTENT_SECTIONS.map((s) => s.navLabel),
  // city × topic (real cities in site data)
  ...cityNames.flatMap((city) => CITY_TOPICS.map((t) => `${t} ${city}`)),
  // country × topic (real countries in site data)
  ...countryNames.flatMap((country) => COUNTRY_TOPICS.map((t) => `${t} ${country}`)),
  // verified state × topic
  ...stateNames.flatMap((state) => [
    `Salary After Tax in ${state}`, `Cost of Living in ${state}`,
    `Income Tax in ${state}`, `Rent in ${state}`, `Take Home Pay in ${state}`,
    `How Much Salary Do You Need in ${state}`,
  ]),
  // brand × topic
  ...['LivWorthy', 'Liv Worthy', 'livworthyglobal'].flatMap((brand) =>
    CORE_TOPICS.slice(0, 42).map((t) => `${brand} ${t}`),
  ),
  ...cityNames.flatMap((city) => [
    `Salary Guide for ${city}`, `Living in ${city}`, `Working in ${city}`,
    `Renting in ${city}`, `Budgeting in ${city}`, `Saving Money in ${city}`,
  ]),
  // section × flagship-city fit topics
  ...['New York City', 'London', 'Dubai', 'Toronto', 'Sydney', 'Berlin'].flatMap((city) =>
    CONTENT_SECTIONS.map((s) => `${s.navLabel} in ${city}`),
  ),
]);

/**
 * LIGHT schema for every non-homepage page: core brand variants and the
 * original core topics only (~46 entries, ~1.3KB) instead of the former
 * 289-entry subset (~10KB) or the full 2,027-entry list (~110KB in the
 * shared template). The full list lives on the homepage only.
 */
export const ALTERNATE_NAMES_LIGHT: string[] = [
  'Liv Worthy', 'LivWorthy Global', 'Liv Worthy Global', 'livworthyglobal',
  '@livworthyglobal', 'LivWorthy.com', 'livworthy.com', 'Live Worthy',
  'Liv-Worthy', 'LIVWORTHY',
];
export const KNOWS_ABOUT_LIGHT: string[] = CORE_TOPICS.slice(0, 36);

export const SCHEMA_COUNTS = {
  alternateName: ALTERNATE_NAMES.length,
  knowsAbout: KNOWS_ABOUT_FULL.length,
  total: ALTERNATE_NAMES.length + KNOWS_ABOUT_FULL.length,
  lightAlternateName: ALTERNATE_NAMES_LIGHT.length,
  lightKnowsAbout: KNOWS_ABOUT_LIGHT.length,
  lightTotal: ALTERNATE_NAMES_LIGHT.length + KNOWS_ABOUT_LIGHT.length,
};
