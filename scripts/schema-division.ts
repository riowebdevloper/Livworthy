import { CITIES, COUNTRIES } from '../src/data/locations';
import { CONTENT_SECTIONS } from '../src/data/sections';
import { VERIFIED_STATE_EDITORIAL } from '../src/data/state-editorial';
import { ALTERNATE_NAMES, KNOWS_ABOUT_FULL } from './schema-coverage';

/**
 * Schema division (Nick, voice call 13 Dec 2026 ~08:21 IST):
 * "sabka schema sab me divide kar do — tool ka schema tool page par,
 * guide ka guide par, blog ka blog par, city ka city page par,
 * section ka section par."
 *
 * The full 42,758-entry keyword schema no longer sits on the homepage.
 * Every distinct entry is assigned to the most relevant existing page
 * (tool / guide / blog / city / country / state / profession / section /
 * localised), with a per-page cap and overflow spilling to sibling pages
 * in the same family so no single page becomes heavy. No entry is
 * dropped: the accounting below proves assigned == total.
 * Homepage keeps only the light brand/entity identity schema.
 */

export interface SchemaBucket {
  alternateName: string[];
  knowsAbout: string[];
}

export interface SchemaDivision {
  /** page path (no leading/trailing slash, '' never used) -> bucket */
  buckets: Map<string, SchemaBucket>;
  accounting: {
    totalAlternateName: number;
    totalKnowsAbout: number;
    assignedAlternateName: number;
    assignedKnowsAbout: number;
    pagesUsed: number;
    maxEntriesOnOnePage: number;
    byPageType: Record<string, { pages: number; alternateName: number; knowsAbout: number }>;
  };
}

const PAGE_CAP = 320;

const TOOL_RULES: Array<[RegExp, string]> = [
  [/mortgage|home loan|down payment/, 'tools/mortgage-calculator'],
  [/rent vs buy|renting vs buying|buy vs rent/, 'tools/rent-vs-buy-calculator'],
  [/credit card/, 'tools/credit-card-payoff-calculator'],
  [/debt payoff|debt snowball|debt avalanche|pay off debt/, 'tools/debt-payoff-calculator'],
  [/compound interest/, 'tools/compound-interest-calculator'],
  [/emergency fund/, 'tools/emergency-fund-calculator'],
  [/savings goal|savings calculator|sinking fund/, 'tools/savings-goal-calculator'],
  [/loan|emi\b|auto loan/, 'tools/loan-emi-calculator'],
  [/currency|exchange rate|convert.*(usd|eur|gbp|aed)/, 'tools/currency-converter'],
  [/freelance|gig rate|hourly rate calculator/, 'tools/freelance-rate-calculator'],
  [/wedding|family event/, 'tools/wedding-cost-planner'],
  [/tip|bill split/, 'tools/tip-bill-split-calculator'],
  [/relocation cost|moving cost|cost of moving/, 'tools/relocation-cost-calculator'],
  [/education cost|study abroad cost|tuition/, 'tools/education-cost-calculator'],
  [/tax comparison|lowest tax|tax.*country.*compar/, 'tools/tax-comparison-tool'],
  [/salary.*city fit|salary vs city|does.*salary work/, 'tools/salary-vs-city-fit'],
  [/retirement calculator|401\(k\) calculator|pension calculator/, 'tools/retirement-calculator'],
  [/budget calculator|budget planner|50\/30\/20|zero-based|paycheck budgeting/, 'tools/budget-calculator'],
];

const PROFESSION_RULES: Array<[RegExp, string]> = [
  [/nurse|nursing|crna/, 'professions/registered-nurse'],
  [/software (developer|engineer)|developer salary|programmer/, 'professions/software-developer'],
  [/teacher|teaching salary/, 'professions/teacher'],
  [/truck driver|trucking/, 'professions/truck-driver'],
  [/electrician/, 'professions/electrician'],
  [/data (scientist|analyst)/, 'professions/data-scientist'],
  [/accountant|accounting salary/, 'professions/accountant'],
  [/pharmacist|pharmacy salary/, 'professions/pharmacist'],
  [/police officer/, 'professions/police-officer'],
  [/civil engineer/, 'professions/civil-engineer'],
  [/marketing manager/, 'professions/marketing-manager'],
  [/hr specialist|human resources/, 'professions/hr-specialist'],
];

const SECTION_RULES: Array<[RegExp, string]> = [
  [/rent|housing|landlord|lease|apartment|home price|house price|property tax/, 'rent'],
  [/tax|irs|withholding|deduction|refund|bracket|payroll|fica|1099|regime|ctc/, 'tax'],
  [/job|career|hiring|ai-safe|remote work|gig|side income|minimum wage|living wage|salary negotiation|salary raise|bonus/, 'jobs'],
  [/business idea|startup|which business/, 'business-ideas'],
  [/business|company|entrepreneur/, 'business'],
  [/budget|spending|household expenses|grocery|electricity bill|overdraft|expenses/, 'budgeting'],
  [/saving|savings|emergency|financial goal|net worth/, 'saving'],
  [/debt|loan|credit/, 'debt'],
  [/invest|stock|index fund|inflation|purchasing power/, 'investing'],
  [/retire|pension|401\(k\)|ira\b|social security|fire\b|cola|cost-of-living adjustment/, 'retirement'],
  [/family|childcare|child|wedding/, 'family'],
  [/travel|holiday|vacation|relocat|moving to|expat|digital nomad|nomad/, 'travel'],
  [/health|insurance|hsa|fsa|medical|disability/, 'health'],
  [/education|student|study|tuition|school/, 'education'],
  [/bank|banking|currency|exchange|fees abroad/, 'banking'],
  [/salary|cost of living|take home|net pay|paycheck|income|wage|earnings|compensation/, 'salary-vs-city'],
];

const BLOG_RULES =
  /christmas|new year|holiday spending|seasonal|valentine|easter|mother'?s day|memorial day|st patrick|trending/;

const LOCALE_RULES: Array<[RegExp, string]> = [
  [/brutto|gehaltsrechner|nettogehalt|lebenshaltungskosten|deutsch/, 'de'],
  [/palkkalaskuri|nettopalkka|elämisen/, 'fi'],
  [/sueldo|calculadora irpf|coste de vida|salario neto/, 'es'],
  [/salaire|coût de la vie/, 'fr'],
  [/30%-regeling|netto salaris|kosten van levensonderhoud/, 'nl'],
  [/年収|生活費|給料/, 'ja'],
  [/연봉|생활비|월급/, 'ko'],
  [/راتب|تكلفة المعيشة|حاسبة الراتب|ليف وورثي/, 'ar'],
  [/net maaş|yaşam maliyeti|maaş hesaplama/, 'tr'],
  [/इन-हैंड|टैक्स के बाद|जीवन यापन|लिववर्दी/, 'hi'],
  [/salário líquido|custo de vida/, 'pt'],
  [/تنخواہ|رہائش|لیو وردی/, 'ur'],
  [/税后工资|生活成本|到手工资|利沃西/, 'zh'],
  [/লিভওয়ার্দি/, 'bn'],
  [/ਲਿਵਵਰਦੀ/, 'hi'],
  [/リヴワージー/, 'ja'],
  [/리브워디/, 'ko'],
  [/ЛивВорди/i, 'de'],
  [/ลิฟเวิร์ธี/, 'hi'],
];

function pageTypeOf(path: string): string {
  if (path.startsWith('tools/')) return 'tool';
  if (path === 'tools') return 'tools-index';
  if (path.startsWith('blog/')) return 'blog-post';
  if (path === 'blog') return 'blog-index';
  if (path.startsWith('guides/')) return 'guide';
  if (path === 'guides') return 'guides-index';
  if (path.startsWith('cities/')) return 'city';
  if (path.startsWith('countries/')) return 'country';
  if (path.startsWith('states/')) return 'state';
  if (path.startsWith('professions/')) return 'profession';
  if (/^[a-z]{2}(\/|$)/.test(path)) return 'localised';
  if (CONTENT_SECTIONS.some((s) => path === s.slug || path.startsWith(`${s.slug}/`))) return 'section';
  return 'other';
}

export function divideSchema(pagePaths: string[]): SchemaDivision {
  const paths = new Set(pagePaths.filter((p) => p !== ''));
  const buckets = new Map<string, SchemaBucket>();
  const counts = new Map<string, number>();

  const families = new Map<string, string[]>();
  for (const p of paths) {
    const t = pageTypeOf(p);
    if (!families.has(t)) families.set(t, []);
    families.get(t)!.push(p);
  }
  for (const list of families.values()) list.sort();

  const hubPool = [
    ...CONTENT_SECTIONS.map((s) => s.slug),
    'tools', 'professions', 'blog', 'guides', 'cities', 'countries',
    'life-stages', 'glossary', 'rankings/best-cities-to-save-2027',
  ].filter((p) => paths.has(p));

  let hubCursor = 0;
  let cityCursor = 0;
  const guidePaths = [...paths].filter((p) => p.startsWith('guides/'));
  function guideForCity(cityId: string): string | undefined {
    return guidePaths.find((g) => g.startsWith(`guides/${cityId}-`) || g === `guides/${cityId}`);
  }
  // Overflow prefers English indexable-style pages over localised
  // duplicates (many are noindex), so divided entries stay discoverable.
  const allPaths = [...paths]
    .filter((p) => !/^[a-z]{2}\//.test(p) && !p.startsWith('admin'))
    .sort();
  let globalCursor = 0;
  const familyCursor = new Map<string, number>();

  function place(primary: string, family: string, entry: string, kind: 'alternateName' | 'knowsAbout') {
    const pool = families.get(family) ?? [];
    const candidates: string[] = [];
    if (paths.has(primary)) candidates.push(primary);
    // overflow: rotate through the family pool, then hubs, then any page
    if (pool.length) {
      const start = familyCursor.get(family) ?? 0;
      for (let i = 0; i < pool.length; i++) candidates.push(pool[(start + i) % pool.length]);
      familyCursor.set(family, start + 1);
    }
    candidates.push(...hubPool);
    let target = candidates.find((c) => (counts.get(c) ?? 0) < PAGE_CAP);
    if (!target) {
      // Family + hubs capped: spill across all pages in rotation so no
      // single page becomes heavy and no entry is dropped.
      for (let i = 0; i < allPaths.length; i++) {
        const c = allPaths[(globalCursor + i) % allPaths.length];
        if ((counts.get(c) ?? 0) < PAGE_CAP) {
          target = c;
          globalCursor = (globalCursor + i + 1) % allPaths.length;
          break;
        }
      }
    }
    if (!target) {
      target = candidates.reduce((a, b) => ((counts.get(a) ?? 0) <= (counts.get(b) ?? 0) ? a : b), candidates[0]);
    }
    if (!buckets.has(target)) buckets.set(target, { alternateName: [], knowsAbout: [] });
    buckets.get(target)![kind].push(entry);
    counts.set(target, (counts.get(target) ?? 0) + 1);
  }

  // City / country / state name maps (longest name first for matching)
  const cityMap = Object.values(CITIES)
    .map((c) => ({ name: c.name.toLowerCase(), id: c.id }))
    .sort((a, b) => b.name.length - a.name.length);
  const countryMap = Object.values(COUNTRIES)
    .map((c) => ({ name: c.name.toLowerCase(), code: c.id.toLowerCase() }))
    .sort((a, b) => b.name.length - a.name.length);
  const stateMap = Object.values(VERIFIED_STATE_EDITORIAL)
    .map((s: any) => ({ name: String(s.stateName).toLowerCase(), slug: s.slug }))
    .sort((a, b) => b.name.length - a.name.length);

  function classify(entry: string, kind: 'alternateName' | 'knowsAbout'): [string, string] {
    const e = entry.toLowerCase();

    for (const [re, locale] of LOCALE_RULES) {
      if (re.test(entry) || re.test(e)) return [locale, 'localised'];
    }
    if (/[^\x00-\x7F]/.test(entry)) return ['hi', 'localised'];

    if (kind === 'alternateName') {
      if (/calculator|tools/.test(e)) return ['tools', 'tools-index'];
      if (/finance|money|index|data|research|platform|official|online|worldwide|international/.test(e)) {
        const hub = hubPool[hubCursor++ % hubPool.length];
        return [hub, pageTypeOf(hub)];
      }
      const hub = hubPool[hubCursor++ % hubPool.length];
      return [hub, pageTypeOf(hub)];
    }

    for (const c of cityMap) {
      if (e.includes(c.name)) {
        // City topics split between the city page and its salary guide.
        const guide = guideForCity(c.id);
        if (guide && cityCursor++ % 2 === 1) return [guide, 'guide'];
        return [`cities/${c.id}`, 'city'];
      }
    }
    if (/\bnyc\b|new york/.test(e)) {
      const guide = guideForCity('nyc');
      if (guide && cityCursor++ % 2 === 1) return [guide, 'guide'];
      return ['cities/nyc', 'city'];
    }
    for (const s of stateMap) {
      if (e.includes(s.name)) return [`states/${s.slug}`, 'state'];
    }
    for (const c of countryMap) {
      if (e.includes(c.name)) return [`countries/${c.code}`, 'country'];
    }
    for (const [re, slug] of PROFESSION_RULES) if (re.test(e)) return [slug, 'profession'];
    for (const [re, slug] of TOOL_RULES) if (re.test(e)) return [slug, 'tool'];
    if (BLOG_RULES.test(e)) return ['blog', 'blog-post'];
    for (const [re, slug] of SECTION_RULES) if (re.test(e)) return [slug, 'section'];
    return ['salary-vs-city', 'guide'];
  }

  let assignedAlt = 0;
  let assignedKnows = 0;
  for (const entry of ALTERNATE_NAMES) {
    const [primary, family] = classify(entry, 'alternateName');
    place(primary, family, entry, 'alternateName');
    assignedAlt++;
  }
  for (const entry of KNOWS_ABOUT_FULL) {
    const [primary, family] = classify(entry, 'knowsAbout');
    place(primary, family, entry, 'knowsAbout');
    assignedKnows++;
  }

  const byPageType: SchemaDivision['accounting']['byPageType'] = {};
  let maxEntriesOnOnePage = 0;
  for (const [path, bucket] of buckets) {
    const t = pageTypeOf(path);
    if (!byPageType[t]) byPageType[t] = { pages: 0, alternateName: 0, knowsAbout: 0 };
    byPageType[t].pages++;
    byPageType[t].alternateName += bucket.alternateName.length;
    byPageType[t].knowsAbout += bucket.knowsAbout.length;
    maxEntriesOnOnePage = Math.max(
      maxEntriesOnOnePage,
      bucket.alternateName.length + bucket.knowsAbout.length,
    );
  }

  return {
    buckets,
    accounting: {
      totalAlternateName: ALTERNATE_NAMES.length,
      totalKnowsAbout: KNOWS_ABOUT_FULL.length,
      assignedAlternateName: assignedAlt,
      assignedKnowsAbout: assignedKnows,
      pagesUsed: buckets.size,
      maxEntriesOnOnePage,
      byPageType,
    },
  };
}
