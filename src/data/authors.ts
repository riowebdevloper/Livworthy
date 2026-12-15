/**
 * LivWorthy editorial-team bylines (Nick, 15 Dec 2026).
 *
 * Five byline names rotate by topic across section guides and blog posts.
 * TRUST GUARDRAIL (hard): these bios state coverage area and editorial
 * role ONLY — no invented degrees, years of experience, credentials or
 * personal photos. Nick Rio is founder and editor; he reviews the work.
 *
 * Assignment is automatic so the daily run inherits it: a new section
 * guide or blog post gets its author from its section/category (Money
 * Tips & Hacks rotates across all five by slug hash). An article may set
 * `authorId` explicitly to override.
 */

export type AuthorId =
  | 'sarah-mitchell'
  | 'emily-carter'
  | 'daniel-brooks'
  | 'james-carter'
  | 'michael-reed';

export interface EditorialAuthor {
  id: AuthorId;
  name: string;
  initials: string;
  /** Coverage area shown in the byline and bio. */
  coverage: string;
  /** Bio: coverage + editorial role only. No credentials, ever. */
  bio: string;
  /** Topics for schema knowsAbout — coverage, not qualifications. */
  topics: string[];
}

export const EDITOR = {
  name: 'Nick Rio',
  role: 'Founder & Editor',
} as const;

export const AUTHORS: EditorialAuthor[] = [
  {
    id: 'sarah-mitchell',
    name: 'Sarah Mitchell',
    initials: 'SM',
    coverage: 'Salary, tax & paychecks',
    bio: 'Sarah Mitchell writes for the LivWorthy Editorial Team, covering salary, income tax and paycheck topics — what your gross pay becomes after deductions, and how to check the numbers yourself.',
    topics: ['salary after tax', 'income tax', 'paychecks', 'take-home pay', 'retirement saving'],
  },
  {
    id: 'emily-carter',
    name: 'Emily Carter',
    initials: 'EC',
    coverage: 'Rent, cost of living & family money',
    bio: 'Emily Carter writes for the LivWorthy Editorial Team, covering rent, cost of living and family money — what a salary has to cover once housing, bills and everyday costs are counted.',
    topics: ['rent', 'cost of living', 'family budgeting', 'household bills', 'health costs'],
  },
  {
    id: 'daniel-brooks',
    name: 'Daniel Brooks',
    initials: 'DB',
    coverage: 'Jobs, careers & earning online',
    bio: 'Daniel Brooks writes for the LivWorthy Editorial Team, covering jobs, careers and legitimate ways to earn money online — realistic pay ranges, platform fees and the tax side of extra income.',
    topics: ['jobs and careers', 'remote work', 'freelancing', 'earning money online', 'education costs'],
  },
  {
    id: 'james-carter',
    name: 'James Carter',
    initials: 'JC',
    coverage: 'Business, banking & investing basics',
    bio: 'James Carter writes for the LivWorthy Editorial Team, covering business, banking and investing basics — fees, accounts and the plain math behind putting money to work.',
    topics: ['small business', 'banking fees', 'investing basics', 'saving', 'debt payoff'],
  },
  {
    id: 'michael-reed',
    name: 'Michael Reed',
    initials: 'MR',
    coverage: 'Travel, relocation & city guides',
    bio: 'Michael Reed writes for the LivWorthy Editorial Team, covering travel, relocation and city guides — what moving to a new city does to your salary, rent and monthly budget.',
    topics: ['relocation', 'city guides', 'travel costs', 'salary by city', 'moving abroad'],
  },
];

export function getAuthor(id: AuthorId): EditorialAuthor {
  return AUTHORS.find((a) => a.id === id) ?? AUTHORS[0];
}

/** Section slug -> byline. Money Tips rotates (handled separately). */
const SECTION_AUTHOR: Record<string, AuthorId> = {
  salary: 'sarah-mitchell',
  tax: 'sarah-mitchell',
  debt: 'sarah-mitchell',
  retirement: 'sarah-mitchell',
  rent: 'emily-carter',
  'salary-vs-city': 'michael-reed',
  budgeting: 'emily-carter',
  family: 'emily-carter',
  health: 'emily-carter',
  jobs: 'daniel-brooks',
  'earn-money-online': 'daniel-brooks',
  education: 'daniel-brooks',
  business: 'james-carter',
  'business-ideas': 'james-carter',
  banking: 'james-carter',
  investing: 'james-carter',
  saving: 'james-carter',
  travel: 'michael-reed',
};

/** Deterministic rotation across all five (Money Tips & Hacks). */
function rotatingAuthor(seed: string): EditorialAuthor {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return AUTHORS[hash % AUTHORS.length];
}

export function authorForSectionArticle(
  sectionSlug: string,
  articleSlug: string,
  override?: AuthorId,
): EditorialAuthor {
  if (override) return getAuthor(override);
  if (sectionSlug === 'money-tips') return rotatingAuthor(articleSlug);
  const id = SECTION_AUTHOR[sectionSlug];
  return id ? getAuthor(id) : rotatingAuthor(articleSlug);
}

export function authorForBlogPost(
  category: string,
  slug: string,
  override?: AuthorId,
): EditorialAuthor {
  if (override) return getAuthor(override);
  const cat = category.toLowerCase();
  if (cat.includes('money tips')) return rotatingAuthor(slug);
  if (cat.includes('cost of living') || cat.includes('rent') || cat.includes('family'))
    return getAuthor('emily-carter');
  if (cat.includes('job') || cat.includes('career') || cat.includes('earn'))
    return getAuthor('daniel-brooks');
  if (cat.includes('business') || cat.includes('banking') || cat.includes('invest'))
    return getAuthor('james-carter');
  if (cat.includes('travel') || cat.includes('relocat') || cat.includes('city'))
    return getAuthor('michael-reed');
  // Salary Basics, Retirement, Tax and everything else: Sarah's beat.
  return getAuthor('sarah-mitchell');
}
