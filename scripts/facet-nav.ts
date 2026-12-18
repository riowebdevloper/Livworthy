/**
 * Facet shortcut navigation (Nick, 18 Dec 2026 — niche-targeting model
 * learned from latest-hairstyles.com): hub pages expose their
 * subcategories as one-tap shortcuts near the top, and spokes link to
 * related facet combinations, so a visitor (and a crawler) can move
 * hub -> spoke -> related combination without going back to search.
 *
 * Standing design rule still applies: NO circle/round/pill shapes on
 * LivWorthy — shortcuts are straight-edged chips in the live palette.
 * Site search stays in-house with suggestions; no outsourced search.
 */

export interface FacetLink {
  label: string;
  href: string;
}

export interface FacetGroup {
  label: string;
  links: FacetLink[];
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** The cross-facet shortcuts every money hub should offer. */
export const CORE_FACETS: FacetLink[] = [
  { label: 'Salary by city', href: '/guides' },
  { label: 'Cities', href: '/cities' },
  { label: 'US states', href: '/states' },
  { label: 'Professions', href: '/professions' },
  { label: 'Countries', href: '/countries' },
  { label: 'Compare cities', href: '/compare' },
  { label: 'Calculators', href: '/tools' },
];

export function facetNavHtml(heading: string, groups: FacetGroup[]): string {
  const usable = groups.filter((g) => g.links.length > 0);
  if (usable.length === 0) return '';
  return `
        <nav aria-label="${escapeHtml(heading)}" class="mb-10 bg-[#FFFFFF] border border-[#DCE3E0] p-5">
          <h2 class="text-sm font-bold text-[#102A2E] mb-3">${escapeHtml(heading)}</h2>
          ${usable
            .map(
              (g) => `
          <div class="flex flex-wrap items-center gap-2 text-sm mb-2 last:mb-0">
            <span class="text-[11px] font-bold uppercase tracking-wide text-[#60706D] w-full sm:w-28 shrink-0">${escapeHtml(g.label)}</span>
            ${g.links
              .map(
                (l) =>
                  `<a href="${l.href}" class="px-3 py-1.5 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#167D75] hover:text-white transition-colors">${escapeHtml(l.label)}</a>`,
              )
              .join('')}
          </div>`,
            )
            .join('')}
        </nav>`;
}
