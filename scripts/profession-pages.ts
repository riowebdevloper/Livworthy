import { PROFESSIONS, ProfessionProfile } from '../src/data/professions';
import { wrapArticleBody } from './article-rails';
import type { SeoPage } from './seo-generators-content';
import { shareDownloadUi } from './share-ui';
import { newsletterBlock } from './adopt-pages';
import { CORE_FACETS, facetNavHtml } from './facet-nav';
import { renderFaqAccordion } from '../src/lib/faq-accordion';
import { splitParagraph } from '../src/lib/paragraphs';
import {
  VERIFIED_STATE_EDITORIAL,
  computeStateWorkedExample,
  US_FEDERAL_EXAMPLE,
} from '../src/data/state-editorial';

/**
 * Profession hub pages (/professions + /professions/<slug>) — batch 1,
 * 12 Dec 2026. English root only, same static pattern as section pages.
 * Wages from BLS OEWS (official, vintage-labelled); take-home computed
 * with the verified state worked-example engine across the 10 verified
 * state pages, rent = each state's sourced top-metro 1-bed benchmark.
 * Straight-edged design only; light schema (full list homepage-only).
 */

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInline(text: string): string {
  // Humanize guard (Nick, 25 Dec 2026): markdown bold renders as <strong>,
  // stray ** / backticks never reach the reader as AI traces.
  return escapeHtml(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(
    /\[([^\]]+)\]\((https:\/\/[^\s)]+|\/[^\s)]*)\)/g,
    (_m, label: string, url: string) => {
      const external = url.startsWith('https://');
      const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${url}" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]"${attrs}>${label}</a>`;
    },
  );
}

const usd = (n: number) =>
  '$' + Math.round(n).toLocaleString('en-US');

interface StateCut {
  stateName: string;
  slug: string;
  metro: string;
  rent: number;
  rentLabel: string;
  netMonthly: number;
  left: number;
  rentSharePct: number;
  effPct: number;
}

function stateCuts(gross: number): StateCut[] {
  return Object.values(VERIFIED_STATE_EDITORIAL)
    .map((p) => {
      const ex = computeStateWorkedExample({ ...p, exampleSalary: gross });
      return {
        stateName: p.stateName,
        slug: p.slug,
        metro: p.topMetro.name,
        rent: p.topMetro.rent1Bed,
        rentLabel: p.topMetro.rentLabel,
        netMonthly: ex.netMonthly,
        left: ex.leftAfterRentMonthly,
        rentSharePct: ex.rentShareOfNetPct,
        effPct: ex.effectiveRatePct,
      };
    })
    .sort((a, b) => b.left - a.left);
}

const extLink = (url: string, label: string) =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">${escapeHtml(label)}</a>`;

function computedFaqs(p: ProfessionProfile, cuts: StateCut[]): { q: string; a: string }[] {
  const best = cuts[0];
  const worst = cuts[cuts.length - 1];
  const netMin = Math.min(...cuts.map((c) => c.netMonthly));
  const netMax = Math.max(...cuts.map((c) => c.netMonthly));
  const faqs = [
    {
      q: `What is the median salary for ${p.people} in the US?`,
      a: `The median annual wage is ${usd(p.medianAnnual)} (${p.wageVintage}, U.S. Bureau of Labor Statistics OEWS). The middle half of ${p.people} earn between ${usd(p.p25Annual)} (25th percentile) and ${usd(p.p75Annual)} (75th percentile).`,
    },
    {
      q: `How much do ${p.people} take home after tax?`,
      a: `On the median ${usd(p.medianAnnual)}, a single filer keeps roughly ${usd(netMin)}–${usd(netMax)} a month across the 10 states LivWorthy has verified line by line (${US_FEDERAL_EXAMPLE.taxYear} federal parameters, standard deduction, no pre-tax benefits). ${best.stateName} leaves the most after rent of the ten; the full state-by-state table is on this page.`,
    },
    {
      q: `Where does a ${p.name.toLowerCase()} salary stretch furthest?`,
      a: `Of the 10 verified states on this page, ${best.stateName} leaves the most after rent: about ${usd(best.left)} a month after the ${best.metro} 1-bedroom benchmark rent of ${usd(best.rent)}. ${worst.stateName} leaves the least, about ${usd(worst.left)} after rent in ${worst.metro}, because its rent figure (${usd(worst.rent)}) eats ${worst.rentSharePct.toFixed(0)}% of take-home pay.`,
    },
    {
      q: `Is ${usd(p.medianAnnual)} a good salary for a ${p.name.toLowerCase()}?`,
      a: `It depends on rent more than tax. At the median, rent at the sourced 1-bedroom benchmarks on this page takes ${Math.min(...cuts.map((c) => c.rentSharePct)).toFixed(0)}–${Math.max(...cuts.map((c) => c.rentSharePct)).toFixed(0)}% of monthly take-home pay depending on the state. Under 30% is the classic comfort line; use the salary-vs-city calculator to test your own city and offer.`,
    },
  ];
  if (p.growth) {
    faqs.push({
      q: `Is demand for ${p.people} growing?`,
      a: `The Bureau of Labor Statistics projects ${p.growth.pct}% employment growth for ${p.people} over ${p.growth.period}. Growth does not guarantee a raise, but it usually means more openings and better negotiating power when you change employers or cities.`,
    });
  }
  return [...faqs, ...p.faqs];
}

function createProfessionHubPage(baseUrl: string, p: ProfessionProfile): SeoPage {
  const url = `${baseUrl}/professions/${p.slug}`;
  const cuts = stateCuts(p.medianAnnual);
  const best = cuts[0];
  const worst = cuts[cuts.length - 1];
  const netMin = Math.min(...cuts.map((c) => c.netMonthly));
  const netMax = Math.max(...cuts.map((c) => c.netMonthly));
  const faqs = computedFaqs(p, cuts);
  const related = PROFESSIONS.filter((r) => p.related.includes(r.slug));

  const title = `${p.name} Salary After Tax: ${usd(p.medianAnnual)} Take-Home | LivWorthy`;
  const description = `${p.name} median pay is ${usd(p.medianAnnual)} a year (BLS OEWS, ${p.wageVintage}). See take-home pay, rent share and what's left month by month across 10 verified US states — every figure sourced.`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Professions', item: `${baseUrl}/professions` },
          { '@type': 'ListItem', position: 3, name: `${p.name} Salary`, item: url },
        ],
      },
      {
        '@type': 'Occupation',
        '@id': `${url}#occupation`,
        name: p.name,
        description,
        url,
        occupationLocation: { '@type': 'Country', name: 'United States' },
        estimatedSalary: {
          '@type': 'MonetaryAmountDistribution',
          name: `Median annual wage, BLS OEWS ${p.wageVintage}`,
          currency: 'USD',
          duration: 'P1Y',
          median: p.medianAnnual,
          percentile25: p.p25Annual,
          percentile75: p.p75Annual,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const body = `
    <div class="min-h-screen bg-[#F7F8F5]">
      <main class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <a href="/professions" class="hover:text-[#167D75]">Professions</a> /
          <span class="text-[#102A2E] font-semibold">${escapeHtml(p.name)} Salary</span>
        </nav>

        <header class="mb-10">
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="inline-flex items-center px-3 py-1 bg-[#E8F3F1] border border-[#BCE1DC] text-xs font-semibold text-[#167D75]">Profession Salary Guide</span>
            <span class="text-xs text-[#60706D]">By LivWorthy • Sources last checked ${escapeHtml(p.sourcesLastChecked)}</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">${escapeHtml(p.name)} salary after tax: what the median really leaves you</h1>
          <p class="mt-4 text-base text-[#334D4A] leading-relaxed">
            The median ${escapeHtml(p.name.toLowerCase())} in the United States earns <strong>${usd(p.medianAnnual)} a year</strong>
            (${extLink(p.wageSourceUrl, `BLS OEWS, ${p.wageVintage}`)}).
          </p>
          <p class="mt-3 text-base text-[#334D4A] leading-relaxed">
            After tax, a single filer keeps about <strong>${usd(netMin)}–${usd(netMax)} a month</strong>
            across the 10 verified states. After sourced 1-bedroom rent, between
            <strong>${usd(worst.left)} and ${usd(best.left)} a month</strong> is left.
          </p>
          <p class="mt-3 text-[15px] text-[#334D4A] leading-relaxed">
            ${escapeHtml(best.stateName)} stretches the median furthest of the ten;
            ${escapeHtml(worst.stateName)} squeezes it hardest. Here is the full maths, state by state.
          </p>
          ${p.intro.flatMap(splitParagraph).map((para) => `<p class="mt-3 text-[15px] text-[#334D4A] leading-relaxed">${renderInline(para)}</p>`).join('')}
        </header>

        ${facetNavHtml(`${p.name} salary by facet`, [
          {
            label: 'By state',
            links: cuts.map((c) => ({ label: c.stateName, href: `/states/${c.slug}` })),
          },
          {
            label: 'Other jobs',
            links: related.map((r) => ({ label: r.name, href: `/professions/${r.slug}` })),
          },
          { label: 'By facet', links: CORE_FACETS },
        ])}

        <section class="mb-12">
          <h2 class="text-2xl font-bold text-[#102A2E] mb-3">What ${escapeHtml(p.people)} actually earn (${escapeHtml(p.wageVintage)})</h2>
          <p class="text-[15px] text-[#334D4A] leading-relaxed mb-4">
            The Bureau of Labor Statistics' Occupational Employment and Wage Statistics (${escapeHtml(p.wageVintage)}) put the median at
            <strong>${usd(p.medianAnnual)}</strong>, with the 25th percentile at ${usd(p.p25Annual)} and the 75th at ${usd(p.p75Annual)}
            (${extLink(p.wageSourceUrl, p.wageSourceName)}).
          </p>
          <p class="text-[15px] text-[#334D4A] leading-relaxed mb-4">${p.meanAnnual ? ` The mean is ${usd(p.meanAnnual)}, ${p.meanAnnual > p.medianAnnual ? 'above' : 'below'} the median — ${p.meanAnnual > p.medianAnnual ? 'a smaller group of high earners pulls the average up, so the median is the honest "typical" number' : 'the typical earner sits close to the average'}.` : ''}
            ${p.employment ? ` BLS counts about ${p.employment.toLocaleString('en-US')} jobs in the occupation.` : ''}
            ${p.growth ? ` Employment is projected to grow <strong>${p.growth.pct}% over ${escapeHtml(p.growth.period)}</strong> (${extLink(p.growth.sourceUrl, 'BLS Employment Projections')}).` : ''}
          </p>
          <div class="overflow-x-auto">
            <table class="w-full text-sm border border-[#DCE3E0] bg-white">
              <thead>
                <tr class="bg-[#E8F3F1] text-left">
                  <th class="px-4 py-2 font-bold text-[#102A2E]">Pay point (BLS OEWS ${escapeHtml(p.wageVintage)})</th>
                  <th class="px-4 py-2 font-bold text-[#102A2E] text-right">Per year</th>
                  <th class="px-4 py-2 font-bold text-[#102A2E] text-right">Gross per month</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-t border-[#E8ECE9]"><td class="px-4 py-2 text-[#334D4A]">25th percentile (lower quarter)</td><td class="px-4 py-2 text-right font-semibold">${usd(p.p25Annual)}</td><td class="px-4 py-2 text-right">${usd(p.p25Annual / 12)}</td></tr>
                <tr class="border-t border-[#E8ECE9] bg-[#F7F8F5]"><td class="px-4 py-2 text-[#334D4A]"><strong>Median (typical)</strong></td><td class="px-4 py-2 text-right font-semibold">${usd(p.medianAnnual)}</td><td class="px-4 py-2 text-right">${usd(p.medianAnnual / 12)}</td></tr>
                <tr class="border-t border-[#E8ECE9]"><td class="px-4 py-2 text-[#334D4A]">75th percentile (upper quarter)</td><td class="px-4 py-2 text-right font-semibold">${usd(p.p75Annual)}</td><td class="px-4 py-2 text-right">${usd(p.p75Annual / 12)}</td></tr>
              </tbody>
            </table>
          </div>
          <p class="text-sm text-[#60706D] leading-relaxed mt-3">
            Gross is not what you live on. Run any of these numbers through the
            <a href="/salary-after-tax" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">salary-after-tax calculator</a>
            for your own state, or read <a href="/blog/gross-vs-net-salary-explained" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">gross vs net salary, explained</a>.
          </p>
        </section>

        <section aria-label="Key figures" class="lw-fluid-stats mb-8">
          <div class="bg-[#FFFFFF] border border-[#DCE3E0] p-5">
            <div class="text-[11px] font-bold text-[#60706D] tracking-wide uppercase">Median pay (${escapeHtml(p.wageVintage)})</div>
            <div class="text-xl font-extrabold text-[#102A2E] mt-1">${usd(p.medianAnnual)} / year</div>
            <div class="text-xs text-[#60706D] mt-1">BLS OEWS, SOC ${escapeHtml(p.soc)}</div>
          </div>
          <div class="bg-[#FFFFFF] border border-[#DCE3E0] p-5">
            <div class="text-[11px] font-bold text-[#60706D] tracking-wide uppercase">Middle half earn</div>
            <div class="text-xl font-extrabold text-[#102A2E] mt-1">${usd(p.p25Annual)}–${usd(p.p75Annual)}</div>
            <div class="text-xs text-[#60706D] mt-1">25th–75th percentile, BLS OEWS ${escapeHtml(p.wageVintage)}</div>
          </div>
          <div class="bg-[#FFFFFF] border border-[#DCE3E0] p-5">
            <div class="text-[11px] font-bold text-[#60706D] tracking-wide uppercase">Take-home on the median</div>
            <div class="text-xl font-extrabold text-[#102A2E] mt-1">${usd(netMin)}–${usd(netMax)} / mo</div>
            <div class="text-xs text-[#60706D] mt-1">Single filer, ${US_FEDERAL_EXAMPLE.taxYear} federal + state tax, 10 verified states</div>
          </div>
          <div class="bg-[#FFFFFF] border border-[#DCE3E0] p-5">
            <div class="text-[11px] font-bold text-[#60706D] tracking-wide uppercase">Best of the 10 states</div>
            <div class="text-xl font-extrabold text-[#102A2E] mt-1">${escapeHtml(best.stateName)}: ${usd(best.left)} left</div>
            <div class="text-xs text-[#60706D] mt-1">After ${escapeHtml(best.metro)} rent figure of ${usd(best.rent)}/mo</div>
          </div>
        </section>

        <section class="mb-12">
          <h2 class="text-2xl font-bold text-[#102A2E] mb-3">Take-home and rent on the median, state by state</h2>
          <p class="text-[15px] text-[#334D4A] leading-relaxed mb-4">
            Same median salary, ten different lives. Each row uses LivWorthy's verified state tax parameters
            (${US_FEDERAL_EXAMPLE.taxYear} federal, single filer, standard deduction, no pre-tax benefits) and that state's sourced
            1-bedroom rent figure.
          </p>
          <p class="text-[15px] text-[#334D4A] leading-relaxed mb-4">
            Rows are ranked by what is left after rent — the number that decides whether
            the job actually pays where you live. Compare it with
            <a href="/rent/how-much-rent-can-you-afford-2027" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">how much rent you can afford</a>
            and the <a href="/salary-vs-city" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:decoration-[#167D75]">salary vs city guides</a>.
          </p>
          <div class="overflow-x-auto">
            <table class="w-full text-sm border border-[#DCE3E0] bg-white">
              <thead>
                <tr class="bg-[#E8F3F1] text-left">
                  <th class="px-4 py-2 font-bold text-[#102A2E]">State (rent figure city)</th>
                  <th class="px-4 py-2 font-bold text-[#102A2E] text-right">Take-home / mo</th>
                  <th class="px-4 py-2 font-bold text-[#102A2E] text-right">Rent / mo</th>
                  <th class="px-4 py-2 font-bold text-[#102A2E] text-right">Rent share</th>
                  <th class="px-4 py-2 font-bold text-[#102A2E] text-right">Left after rent</th>
                </tr>
              </thead>
              <tbody>
                ${cuts
                  .map(
                    (c, i) => `
                <tr class="border-t border-[#E8ECE9] ${i % 2 ? 'bg-[#F7F8F5]' : ''}">
                  <td class="px-4 py-2 text-[#334D4A]"><a href="/states/${c.slug}" class="text-[#167D75] font-medium hover:underline">${escapeHtml(c.stateName)}</a> <span class="text-[#60706D]">(${escapeHtml(c.metro)})</span></td>
                  <td class="px-4 py-2 text-right font-semibold">${usd(c.netMonthly)}</td>
                  <td class="px-4 py-2 text-right">${usd(c.rent)}</td>
                  <td class="px-4 py-2 text-right">${c.rentSharePct.toFixed(0)}%</td>
                  <td class="px-4 py-2 text-right font-bold text-[#102A2E]">${usd(c.left)}</td>
                </tr>`,
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
          <p class="text-sm text-[#60706D] leading-relaxed mt-3">
            Basis: median ${usd(p.medianAnnual)} (BLS OEWS ${escapeHtml(p.wageVintage)}); federal parameters from
            ${extLink(US_FEDERAL_EXAMPLE.sourceUrl, US_FEDERAL_EXAMPLE.sourceName)}.
          </p>
          <p class="text-sm text-[#60706D] leading-relaxed mt-2">
            State tax and rent sources are cited on each state page. Local city taxes, pre-tax benefits
            and overtime are not included, so an individual payslip can differ.
            ${p.medianAnnual > 100000 ? 'Oregon\'s federal-tax subtraction and exemption credit phase out above $100,000–$125,000 and are not modelled at this salary, so the Oregon row is a slight overestimate.' : ''}
          </p>
        </section>

        ${p.notes
          .map(
            (n) => `
        <section class="mb-10">
          <h2 class="text-2xl font-bold text-[#102A2E] mb-3">${escapeHtml(n.heading)}</h2>
          ${n.paragraphs.flatMap(splitParagraph).map((para) => `<p class="text-[15px] text-[#334D4A] leading-relaxed mb-3">${renderInline(para)}</p>`).join('')}
        </section>`,
          )
          .join('')}

        <section class="mb-12">
          <h2 class="text-2xl font-bold text-[#102A2E] mb-4">${escapeHtml(p.name)} salary questions, answered</h2>
          ${renderFaqAccordion(
            faqs.map((f) => ({
              questionHtml: escapeHtml(f.q),
              answerHtml: splitParagraph(f.a).map((p) => `<p class="text-sm text-[#334D4A] leading-relaxed mb-2">${renderInline(p)}</p>`).join(''),
            })),
            'faq',
          )}
        </section>

        <section class="bg-[#FFFFFF] border border-[#DCE3E0] p-6 mb-12">
          <h2 class="text-lg font-bold text-[#102A2E] mb-1">Also see — run your own numbers</h2>
          <p class="text-sm text-[#60706D] mb-4">Run your own offer through the calculators, then compare professions and cities.</p>
          <div class="flex flex-wrap gap-2 text-sm">
            <a href="/salary-after-tax" class="px-4 py-2 bg-[#167D75] text-white font-medium hover:bg-[#0D524D]">Salary After Tax Calculator</a>
            <a href="/salary-needed" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">Salary Needed Calculator</a>
            <a href="/tools/salary-vs-city-fit" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">Salary vs City Fit Tool</a>
            <a href="/jobs" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">Jobs &amp; Career Guides</a>
            <a href="/professions" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">All Profession Salaries</a>
            ${related
              .map(
                (r) =>
                  `<a href="/professions/${r.slug}" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">${escapeHtml(r.name)} Salary</a>`,
              )
              .join('')}
          </div>
        </section>


        <footer class="pt-6 border-t border-[#DCE3E0] flex flex-wrap gap-4 text-xs font-semibold text-[#0D524D]">
          <a href="/professions" class="hover:underline">← All profession salaries</a>
          <a href="/methodology" class="hover:underline">How we calculate →</a>
          <a href="/sources" class="hover:underline">Sources we used →</a>
          <a href="/editorial-policy" class="hover:underline">How we check our work →</a>
        </footer>
      </main>
    </div>
  `;

  return {
    relativePath: `professions/${p.slug}/index.html`,
    canonicalUrl: url,
    title,
    description,
    robots: 'index, follow',
    bodyContent: wrapArticleBody(`/professions/${p.slug}`, body) + shareDownloadUi(),
    structuredData,
    changefreq: 'monthly',
    priority: 0.8,
  };
}

function createProfessionsIndexPage(baseUrl: string): SeoPage {
  const url = `${baseUrl}/professions`;
  const sorted = [...PROFESSIONS].sort((a, b) => b.medianAnnual - a.medianAnnual);
  const title = `${PROFESSIONS.length} Profession Salaries After Tax | LivWorthy`;
  const description =
    'Median pay by profession from BLS OEWS, converted to take-home pay, rent share and what is left across 10 verified US states. Nurse, software developer, teacher, truck driver and more — every figure sourced.';

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Professions', item: url },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name: title,
        description,
        url,
        publisher: { '@id': `${baseUrl}/#organization` },
        hasPart: sorted.map((p) => ({
          '@type': 'WebPage',
          name: `${p.name} Salary After Tax`,
          url: `${url}/${p.slug}`,
        })),
      },
    ],
  };

  const body = `
    <div class="min-h-screen bg-[#F7F8F5]">
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <span class="text-[#102A2E] font-semibold">Professions</span>
        </nav>
        <header class="mb-10">
          <div class="inline-flex items-center space-x-2 px-3 py-1 bg-[#E8F3F1] border border-[#BCE1DC] text-xs font-semibold text-[#167D75] mb-3">
            <span>LivWorthy Professions</span>
            <span>•</span>
            <span>BLS wages, verified tax, sourced rent</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">What does your job really pay — after tax and rent?</h1>
          <p class="mt-3 text-base text-[#60706D] max-w-3xl leading-relaxed">
            A salary figure alone tells you almost nothing. What matters is what tax and rent take,
            and what is left to actually live on.
          </p>
          <p class="mt-3 text-base text-[#60706D] max-w-3xl leading-relaxed">
            Each profession below starts from the official BLS median wage. We run it through verified
            state tax and sourced rent in 10 US states.
          </p>
        </header>

        ${facetNavHtml('Browse profession salaries', [
          {
            label: 'Profession',
            links: sorted.map((p) => ({ label: p.name, href: `/professions/${p.slug}` })),
          },
          { label: 'By facet', links: CORE_FACETS },
        ])}

        <div class="lw-fluid-grid">
          ${sorted
            .map((p) => {
              const cuts = stateCuts(p.medianAnnual);
              const best = cuts[0];
              return `
          <article class="bg-[#FFFFFF] border border-[#DCE3E0] p-6 shadow-xs hover:border-[#167D75] transition-colors flex flex-col justify-between">
            <div>
              <span class="text-[11px] font-bold text-[#167D75] tracking-wide uppercase">Median ${usd(p.medianAnnual)} • BLS ${escapeHtml(p.wageVintage)}</span>
              <h2 class="text-xl font-bold text-[#102A2E] mt-1 mb-2 hover:text-[#167D75]">
                <a href="/professions/${p.slug}">${escapeHtml(p.name)} salary after tax</a>
              </h2>
              <p class="text-sm text-[#60706D] leading-relaxed mb-3">${escapeHtml(p.hook)}</p>
              <p class="text-sm text-[#334D4A]">Best of 10 states: <strong>${escapeHtml(best.stateName)}</strong> leaves <strong>${usd(best.left)}/mo</strong> after rent.</p>
            </div>
            <div class="mt-6 pt-4 border-t border-[#E8ECE9] text-xs font-medium">
              <a href="/professions/${p.slug}" class="text-[#167D75] font-semibold hover:underline">See the full math →</a>
            </div>
          </article>`;
            })
            .join('')}
        </div>

        <section class="mt-12 bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">Prefer your own numbers?</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            <a href="/salary-after-tax" class="px-4 py-2 bg-[#167D75] text-white font-medium hover:bg-[#0D524D]">Salary After Tax Calculator</a>
            <a href="/jobs" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">Jobs &amp; Career Guides</a>
            <a href="/salary-vs-city" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">Salary vs City</a>
            <a href="/states" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium hover:bg-[#DCE3E0]">US States After Tax</a>
          </div>
        </section>
        <div class="mt-12">${newsletterBlock()}</div>
      </main>
    </div>
    ${shareDownloadUi()}
  `;

  return {
    relativePath: 'professions/index.html',
    canonicalUrl: url,
    title,
    description,
    robots: 'index, follow',
    bodyContent: body,
    structuredData,
    changefreq: 'weekly',
    priority: 0.9,
  };
}

export function createProfessionPages(baseUrl: string): SeoPage[] {
  return [createProfessionsIndexPage(baseUrl), ...PROFESSIONS.map((p) => createProfessionHubPage(baseUrl, p))];
}
