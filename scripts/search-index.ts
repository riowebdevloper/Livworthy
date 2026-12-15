import { CONTENT_SECTIONS } from '../src/data/sections';
import { TOOLS } from '../src/data/tools';
import { BLOG_POSTS } from '../src/data/blog-posts';
import { PROFESSIONS } from '../src/data/professions';
import { SALARY_GUIDES } from '../src/data/salary-guides';

/**
 * One search index for the /search page and the header autocomplete
 * suggestions (Nick, 15 Dec 2026: typing in the header search showed
 * no suggestions). Compact entries [title, href, kind, keywords] are
 * written to dist/search-suggest.json at build time and fetched
 * lazily on first focus, so static pages stay light.
 */
export type SearchEntry = [title: string, href: string, kind: string, keywords: string];

const trim = (s: string, n = 110) => (s || '').replace(/\s+/g, ' ').trim().slice(0, n);

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [
    ...CONTENT_SECTIONS.map(
      (s): SearchEntry => [s.navLabel, `/${s.slug}`, 'Section', trim(s.description)],
    ),
    ...CONTENT_SECTIONS.flatMap((s) =>
      s.articles.map(
        (a): SearchEntry => [a.title, `/${s.slug}/${a.slug}`, s.navLabel, trim(a.excerpt)],
      ),
    ),
    ...TOOLS.map((t): SearchEntry => [t.name, `/tools/${t.slug}`, 'Calculator', trim(t.description)]),
    ...BLOG_POSTS.map((p): SearchEntry => [p.title, `/blog/${p.slug}`, 'Blog', trim(p.excerpt)]),
    ...Object.values(SALARY_GUIDES).map(
      (g): SearchEntry => [g.title, `/guides/${g.slug}`, 'City Guide', trim(g.headlineSummary)],
    ),
    ...PROFESSIONS.map(
      (p): SearchEntry => [`${p.name} Salary After Tax`, `/professions/${p.slug}`, 'Profession', trim(p.hook)],
    ),
    ['Salary After Tax Calculator', '/salary-after-tax', 'Calculator', 'Take-home pay by country and city'],
    ['Salary Needed Calculator', '/salary-needed', 'Calculator', 'Gross salary a city demands'],
    ['Cost of Living Calculator', '/cost-of-living', 'Calculator', 'City cost baskets compared'],
    ['Compare Job Offers', '/job-offers', 'Calculator', 'Two offers, real take-home and rent'],
    ['Retire Abroad Calculator', '/retire-abroad', 'Calculator', 'Pension and living costs by country'],
    ['Money by Life Stage', '/life-stages', 'Section', 'Student, first job, family, retiree money'],
    ['Finance Glossary', '/glossary', 'Guide', 'Money terms in plain English'],
    ['Profession Salaries After Tax', '/professions', 'Section', 'BLS median pay by profession, take-home and rent by state'],
    ['Best Cities to Save in 2027', '/rankings/best-cities-to-save-2027', 'Ranking', 'Flagship cities ranked by savings share'],
    ['City Salary Guides', '/guides', 'Section', 'Is this salary good in this city — honest monthly math'],
  ];
  const seen = new Set<string>();
  return entries.filter((e) => {
    if (seen.has(e[1])) return false;
    seen.add(e[1]);
    return true;
  });
}
