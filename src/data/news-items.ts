/**
 * Homepage News section (user direction, 11 Dec 2026).
 *
 * Finance news through the salary / cost-of-living angle. Rules:
 *  - verified figures only, from an official or reputable source, linked;
 *  - every item carries a "what it means for your salary" line and an
 *    internal link to the relevant calculator or guide;
 *  - real dates only; the daily run prepends new items here.
 * Newest first. The homepage renders the latest few.
 */

export interface NewsItem {
  id: string;
  headline: string;
  /** ISO date the news was published/announced. */
  date: string;
  /** 2–3 line human summary. */
  summary: string;
  /** The LivWorthy angle: what it means for your salary. */
  salaryAngle: string;
  sourceName: string;
  sourceUrl: string;
  internalLink: { label: string; url: string };
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'us-minimum-wage-bill-25-2026-12-09',
    headline: 'A bill in Congress would take the US federal minimum wage from $7.25 to $25',
    date: '2026-12-09',
    summary:
      'Reps. Troy Carter, James Clyburn, and Bennie Thompson introduced the Working Families Living Wage Act on 9 December 2026. The federal minimum has sat at $7.25 since 2009; the bill would phase it to $15 within six months of enactment and to $25 within two years, with smaller steps for tipped and youth wages. It is a proposal, not law — no bill number or committee action is on record yet.',
    salaryAngle:
      'What it means for your salary: at $25 an hour, full-time work pays $52,000 a year before tax — enough to change the rent math in most US cities. Until anything passes, your state minimum wage is the number that actually governs your paycheck.',
    sourceName: 'Office of Rep. James E. Clyburn (US House)',
    sourceUrl:
      'https://clyburn.house.gov/congressmen-clyburn-carter-thompson-introduce-the-working-families-living-wage-act-to-provide-workers-with-long-overdue-raise/',
    internalLink: { label: 'Check your take-home pay', url: '/salary-after-tax' },
  },
  {
    id: 'us-states-minimum-wage-2027-01-01',
    headline: '16 US states raise their minimum wage on 1 January 2027',
    date: '2026-11-20',
    summary:
      'Sixteen states lift their minimum wage on New Year’s Day 2027, according to the Economic Policy Institute’s compilation of state agency announcements. Washington goes highest, to $17.73 an hour (confirmed by the state Department of Labor & Industries); Michigan makes the biggest jump, up $1.27 to $15.00; California reaches $17.40 and New Jersey $16.48. The federal floor stays at $7.25.',
    salaryAngle:
      'What it means for your salary: a $1-an-hour rise is about $2,080 a year full-time before tax. If you earn near the minimum in one of these states, your January paycheck grows without asking — run the new rate through the calculator to see what lands in your account.',
    sourceName: 'Economic Policy Institute',
    sourceUrl:
      'https://www.epi.org/blog/sixteen-states-will-raise-their-minimum-wages-on-january-1-lifting-pay-for-over-6-6-million-workers/',
    internalLink: { label: 'Salary after tax by state', url: '/states' },
  },
  {
    id: 'spain-smi-retirement-2027',
    headline: 'Spain sets its 2027 minimum wage at €1,286 a month — and retirement age reaches 67',
    date: '2026-11-19',
    summary:
      'Spain’s 2027 minimum wage (SMI) is fixed by Real Decreto 1013/2026 at €1,286 a month in 14 payments — €18,004 a year, up 5.3% — from 1 January 2027. The same year, the ordinary retirement age completes its long phase-in: 67 for workers with under 38 years and 6 months of contributions, while those with longer contribution histories can still retire at 65.',
    salaryAngle:
      'What it means for your salary: €18,004 a year is the new legal floor for full-time work in Spain — about €1,500 a month if your contract pays in 12 instalments. Against Madrid rents, that floor still leaves a tight month, which is exactly the gap our Madrid guide traces.',
    sourceName: 'Boletín Oficial del Estado (Real Decreto 1013/2026)',
    sourceUrl: 'https://www.boe.es/eli/es/rd/2026/11/18/1013',
    internalLink: { label: 'Living costs in Madrid', url: '/cities/madrid' },
  },
];
