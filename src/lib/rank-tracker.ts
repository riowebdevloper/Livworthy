import { dbService } from '../db/client';

export interface TrackedKeywordItem {
  id: string;
  keyword: string;
  targetUrl: string;
  locale: string;
  country: string;
  device: 'desktop' | 'mobile';
  currentRank: number | null; // null represents unranked / not yet indexed in Top 100
  previousRank: number | null;
  rankDelta: number | null;
  targetPosition: string; // e.g. 'Top 1', 'Top 3', 'Top 5'
  impressions: number;
  clicks: number;
  ctr: number;
  averagePosition: number | null;
  competingSerpType: string;
  serpFeaturesPresent: string[];
  recommendedAction: string;
  lastCheckedAt: string;
}

export const PRIORITY_KEYWORD_CLUSTERS: Omit<TrackedKeywordItem, 'id' | 'currentRank' | 'previousRank' | 'rankDelta' | 'impressions' | 'clicks' | 'ctr' | 'averagePosition' | 'lastCheckedAt'>[] = [
  {
    keyword: 'is 100k a good salary in NYC',
    targetUrl: 'https://www.livworthy.com/guides/nyc-100k',
    locale: 'en',
    country: 'US',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'Featured Snippet + PAA + Reddit Discussion',
    serpFeaturesPresent: ['Featured Snippet', 'People Also Ask'],
    recommendedAction: 'Prerendered answer passage verified; submit via IndexNow and monitor GSC impressions.',
  },
  {
    keyword: 'NYC salary calculator',
    targetUrl: 'https://www.livworthy.com/cities/nyc',
    locale: 'en',
    country: 'US',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'Interactive Calculator + Aggregator Tools (SmartAsset, Talent.com)',
    serpFeaturesPresent: ['Site Links', 'Related Searches'],
    recommendedAction: 'Interactive IT-2105-I single-filer calculator island live; internal links verified.',
  },
  {
    keyword: 'NYC take home pay calculator',
    targetUrl: 'https://www.livworthy.com/cities/nyc',
    locale: 'en',
    country: 'US',
    device: 'mobile',
    targetPosition: 'Top 3',
    competingSerpType: 'Payroll Calculators + Ad Sitelinks',
    serpFeaturesPresent: ['People Also Ask'],
    recommendedAction: 'Mobile-first take-home breakdown with exact FICA/State/City withholdings.',
  },
  {
    keyword: 'salary needed to live in New York',
    targetUrl: 'https://www.livworthy.com/cities/nyc',
    locale: 'en',
    country: 'US',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'Editorial Guides + Statistical Portals',
    serpFeaturesPresent: ['Featured Snippet'],
    recommendedAction: 'Inverse mathematical solver computes exact required gross salary for target rent.',
  },
  {
    keyword: 'is 75k a good salary in London',
    targetUrl: 'https://www.livworthy.com/guides/london-75k',
    locale: 'en',
    country: 'GB',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'Editorial Guides + Reddit / Mumsnet forums',
    serpFeaturesPresent: ['People Also Ask', 'Discussion Forums'],
    recommendedAction: 'HMRC 2025/26 PAYE and ONS central rental benchmark inlined.',
  },
  {
    keyword: 'London salary after tax',
    targetUrl: 'https://www.livworthy.com/cities/london',
    locale: 'en',
    country: 'GB',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'MoneySavingExpert + Reed / Totaljobs tax tools',
    serpFeaturesPresent: ['Calculators', 'Sitelinks'],
    recommendedAction: 'Exact Class 1 NI and personal allowance taper verified with golden vectors.',
  },
  {
    keyword: 'salary after tax in New York City',
    targetUrl: 'https://www.livworthy.com/cities/nyc',
    locale: 'en',
    country: 'US',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'Paycheck Calculators + Aggregator Tools (SmartAsset, Talent.com)',
    serpFeaturesPresent: ['Featured Snippet', 'People Also Ask'],
    recommendedAction: 'Gap 5: verified take-home band table ($60K-$150K) now lives on the NYC city page; flagship $100K row independently verified at $5,894/mo (29.3%).',
  },
  {
    keyword: 'salary after tax in London',
    targetUrl: 'https://www.livworthy.com/cities/london',
    locale: 'en',
    country: 'GB',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'MoneySavingExpert + Reed / Totaljobs tax tools',
    serpFeaturesPresent: ['Calculators', 'People Also Ask'],
    recommendedAction: 'Gap 5: verified take-home band table (£40K-£125K) now lives on the London city page; flagship £75K row independently verified at £4,505/mo (27.9%).',
  },
  {
    keyword: 'salary after tax in Berlin',
    targetUrl: 'https://www.livworthy.com/cities/berlin',
    locale: 'en',
    country: 'DE',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'Brutto-Netto-Rechner + Expat Salary Guides',
    serpFeaturesPresent: ['People Also Ask', 'Calculators'],
    recommendedAction: 'Gap 5: verified €80K example (€4,004/mo, Steuerklasse I, ohne Kirchensteuer) on the Berlin city page; band table held until the DE engine is reconciled to the verified basis.',
  },
  {
    keyword: 'salary after tax in Dubai',
    targetUrl: 'https://www.livworthy.com/cities/dubai',
    locale: 'en',
    country: 'AE',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'Expat Portals + Gulf Salary Guides',
    serpFeaturesPresent: ['Featured Snippet', 'People Also Ask'],
    recommendedAction: 'Gap 5: 0% tax band table (AED 180K-600K, gross = net) now lives on the Dubai city page; flagship AED 300K row verified at AED 25,000/mo.',
  },
  {
    keyword: 'salary after tax in Toronto',
    targetUrl: 'https://www.livworthy.com/cities/toronto',
    locale: 'en',
    country: 'CA',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'Payroll Calculators (Canada.ca, TurboTax, Wagepoint)',
    serpFeaturesPresent: ['Calculators', 'People Also Ask'],
    recommendedAction: 'Gap 5: verified take-home band table (CA$70K-160K) now lives on the Toronto city page; flagship CA$100K row independently verified at CA$6,184/mo (25.8%).',
  },
  {
    keyword: 'salary after tax in Sydney',
    targetUrl: 'https://www.livworthy.com/cities/sydney',
    locale: 'en',
    country: 'AU',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'Pay Calculator Tools (ATO, PayCalculator.com.au)',
    serpFeaturesPresent: ['Calculators', 'People Also Ask'],
    recommendedAction: 'Gap 5: verified take-home band table (A$80K-180K) now lives on the Sydney city page; flagship A$120K row independently verified at A$7,590/mo (24.1%).',
  },
  {
    keyword: 'London to Dubai salary equivalent',
    targetUrl: 'https://www.livworthy.com/relocation/london-to-dubai',
    locale: 'en',
    country: 'GB',
    device: 'desktop',
    targetPosition: 'Top 1',
    competingSerpType: 'Expat Relocation Blogs + Recruitment Guides',
    serpFeaturesPresent: ['People Also Ask'],
    recommendedAction: 'Flagship bilateral relocation corridor modeling 0% PIT dividend.',
  },
  {
    keyword: 'moving from New York to London salary',
    targetUrl: 'https://www.livworthy.com/relocation/new-york-to-london',
    locale: 'en',
    country: 'US',
    device: 'desktop',
    targetPosition: 'Top 1',
    competingSerpType: 'Expat Financial Consultancies',
    serpFeaturesPresent: ['Related Searches'],
    recommendedAction: 'Compensatory salary gap analysis factoring in UK higher-rate tax schedules.',
  },
  {
    keyword: 'job offer comparison calculator',
    targetUrl: 'https://www.livworthy.com/job-offer-comparison',
    locale: 'en',
    country: 'US',
    device: 'desktop',
    targetPosition: 'Top 1',
    competingSerpType: 'Career Platforms (Levels.fyi, Glassdoor)',
    serpFeaturesPresent: ['SoftwareApplication Schema'],
    recommendedAction: 'Deterministic first-year vs recurring total compensation evaluator published.',
  },
  {
    keyword: 'compare salaries between cities',
    targetUrl: 'https://www.livworthy.com/compare',
    locale: 'en',
    country: 'US',
    device: 'desktop',
    targetPosition: 'Top 5',
    competingSerpType: 'Numbeo + PayScale city comparison hubs',
    serpFeaturesPresent: ['Comparison Tables'],
    recommendedAction: 'Interactive comparison directory with dated benchmark FX snapshots.',
  },
  {
    keyword: 'cost of living New York',
    targetUrl: 'https://www.livworthy.com/cities/nyc',
    locale: 'en',
    country: 'US',
    device: 'desktop',
    targetPosition: 'Top 5',
    competingSerpType: 'Numbeo + Expatistan + MIT Living Wage',
    serpFeaturesPresent: ['Knowledge Panel', 'People Also Ask'],
    recommendedAction: 'HUD FMR FY2026 + MTA fare transit schedule primary evidence cited.',
  },
  {
    keyword: 'cost of living London vs Dubai',
    targetUrl: 'https://www.livworthy.com/compare/london-vs-dubai',
    locale: 'en',
    country: 'GB',
    device: 'desktop',
    targetPosition: 'Top 1',
    competingSerpType: 'Expat Relocation Portals + Forums',
    serpFeaturesPresent: ['Comparison Snippets'],
    recommendedAction: 'Dedicated head-to-head comparison page with empirical rent differential.',
  },
  {
    keyword: 'cuanto necesito para vivir en nueva york',
    targetUrl: 'https://www.livworthy.com/es/salary-needed',
    locale: 'es',
    country: 'US',
    device: 'mobile',
    targetPosition: 'Top 3',
    competingSerpType: 'Spanish-language expat blogs + US embassy guidance',
    serpFeaturesPresent: ['Preguntas Relacionadas (PAA)'],
    recommendedAction: 'Native Spanish entry hub with localized cost breakdown and methodology.',
  },
  {
    keyword: 'calcular sueldo neto en estados unidos',
    targetUrl: 'https://www.livworthy.com/es/salary-after-tax',
    locale: 'es',
    country: 'US',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'Calculadoras Financieras Hispanas',
    serpFeaturesPresent: ['Herramienta Interactiva', 'Sitelinks'],
    recommendedAction: 'Calculadora de retenciones federales y estatales en español.',
  },
  {
    keyword: 'calculadora sueldo neto españa',
    targetUrl: 'https://www.livworthy.com/es/guides/madrid-50k',
    locale: 'es',
    country: 'ES',
    device: 'mobile',
    targetPosition: 'Top 3',
    competingSerpType: 'Calculadoras Financieras + Simulador AEAT',
    serpFeaturesPresent: ['Herramienta Interactiva', 'Preguntas Relacionadas (PAA)'],
    recommendedAction: 'Guía insignia en español con motor IRPF verificado (escalas estatal y autonómicas) y calculadora enlazada.',
  },
  {
    keyword: 'تكلفة المعيشة في دبي',
    targetUrl: 'https://www.livworthy.com/ar/cost-of-living',
    locale: 'ar',
    country: 'AE',
    device: 'mobile',
    targetPosition: 'Top 1',
    competingSerpType: 'Arabic Gulf news outlets + Bayut / PropertyFinder',
    serpFeaturesPresent: ['Local Pack', 'Related Questions'],
    recommendedAction: 'Native Arabic RTL layout with Dubai Statistics Center verified figures.',
  },
  {
    keyword: 'كم راتب يكفي للعيش في دبي لعائلة',
    targetUrl: 'https://www.livworthy.com/ar/salary-needed',
    locale: 'ar',
    country: 'AE',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'منتديات المغتربين الخليجيين',
    serpFeaturesPresent: ['إجابة مباشرة', 'أسئلة شائعة'],
    recommendedAction: 'حاسبة نفقات الأسرة والسكن والتعليم في دبي.',
  },
  {
    keyword: 'calculer salaire net après impôt sur le revenu',
    targetUrl: 'https://www.livworthy.com/fr/salary-after-tax',
    locale: 'fr',
    country: 'FR',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'Simulateurs Officiels + Cadremploi',
    serpFeaturesPresent: ['Simulateur Fiscal', 'Questions Connexes'],
    recommendedAction: 'Barème progressif français et cotisations sociales vérifiées.',
  },
  {
    keyword: 'gehalt nach steuern berechnen netto rechner',
    targetUrl: 'https://www.livworthy.com/de/salary-after-tax',
    locale: 'de',
    country: 'DE',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'Brutto-Netto-Rechner + Stiftung Warentest',
    serpFeaturesPresent: ['Interaktiver Rechner', 'Tabellen'],
    recommendedAction: 'Exakte Lohnsteuer- und Sozialversicherungsberechnung 2026.',
  },
  {
    keyword: 'calculadora de salário líquido após impostos',
    targetUrl: 'https://www.livworthy.com/pt/salary-after-tax',
    locale: 'pt',
    country: 'BR',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: 'Simuladores CLT e Portais Financeiros',
    serpFeaturesPresent: ['Tabela Salarial', 'Perguntas Frequentes'],
    recommendedAction: 'Desconto de INSS, IRPF e renda disponível líquida.',
  },
  {
    keyword: 'Dubai me rehne ke liye kitni salary chahiye',
    targetUrl: 'https://www.livworthy.com/hi/salary-needed',
    locale: 'hi',
    country: 'IN',
    device: 'mobile',
    targetPosition: 'Top 1',
    competingSerpType: 'Expat Advice + YouTube Summaries + Financial Forums',
    serpFeaturesPresent: ['Featured Snippet', 'Related Searches'],
    recommendedAction: 'Hindi & Hinglish intent optimization for Indian overseas professionals.',
  },
  {
    keyword: 'Dubai mein rehne ka kharcha aur kitni salary chahiye',
    targetUrl: 'https://www.livworthy.com/ur/salary-needed',
    locale: 'ur',
    country: 'PK',
    device: 'mobile',
    targetPosition: 'Top 1',
    competingSerpType: 'Overseas Employment Portals + Community Discussions',
    serpFeaturesPresent: ['Direct Answer', 'Related Queries'],
    recommendedAction: 'Native Urdu Nastaliq & Roman Urdu intent mapping with zero English leakage.',
  },
  {
    keyword: '纽约生活成本一个月多少钱',
    targetUrl: 'https://www.livworthy.com/zh/cost-of-living',
    locale: 'zh',
    country: 'CN',
    device: 'mobile',
    targetPosition: 'Top 3',
    competingSerpType: '海外求职社区 + 留学生论坛',
    serpFeaturesPresent: ['精选摘要', '相关搜索'],
    recommendedAction: '提供精准中文本地化 HUD 租金与生活成本模型。',
  },
  {
    keyword: '年収 手取り 計算 税引後給与',
    targetUrl: 'https://www.livworthy.com/ja/salary-after-tax',
    locale: 'ja',
    country: 'JP',
    device: 'desktop',
    targetPosition: 'Top 3',
    competingSerpType: '転職サイトツール + 給与解説',
    serpFeaturesPresent: ['ツールスニペット', 'よくある質問'],
    recommendedAction: '税金・社会保険料控除後の可処分所得シミュレーション。',
  },
];

/**
 * Initializes and syncs baseline rank tracking records in database.
 * Per the Zero-False-Completion Rule, rankings without live GSC data are
 * recorded honestly as null (awaiting initial search engine indexation cycle).
 */
export async function initializeRankTracker(): Promise<TrackedKeywordItem[]> {
  const existing = await dbService.getRankRecords();
  if (existing && existing.length > 0) {
    return existing;
  }

  const seeded: TrackedKeywordItem[] = [];
  const now = new Date().toISOString();

  for (const k of PRIORITY_KEYWORD_CLUSTERS) {
    const entry: TrackedKeywordItem = {
      id: `rank_${k.keyword.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${k.country}`,
      ...k,
      currentRank: null, // Zero-False-Completion: null until reported by Search Console
      previousRank: null,
      rankDelta: null,
      impressions: 0,
      clicks: 0,
      ctr: 0.0,
      averagePosition: null,
      lastCheckedAt: now,
    };

    await dbService.upsertRankRecord(entry);
    seeded.push(entry);
  }

  return seeded;
}
