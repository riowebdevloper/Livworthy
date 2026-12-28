import type { SeoPage } from './seo-generators-content';
import { shareDownloadUi } from './share-ui';
import { wrapInArticleLayout } from './article-rails';
import { getDictionary } from '../src/lib/i18n';

/**
 * Features adopted from top-tier finance sites (user decision 12 Dec 2026),
 * built originally for LivWorthy: finance glossary, site search,
 * comparison/ranking page, how-we-make-money trust page, newsletter block.
 * Existing methodology/sources/editorial-policy/corrections pages already
 * cover trust basics — these extend, never duplicate. Straight layout.
 */

const UPDATED = 'December 12, 2026';
const HOW_WE_MAKE_MONEY_UPDATED = 'December 14, 2026';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const linkBtn = (href: string, label: string, primary = false) =>
  `<a href="${href}" class="px-4 py-2 ${primary ? 'bg-[#167D75] text-white hover:bg-[#0D524D]' : 'bg-[#EEF2F0] text-[#1B3A3F] hover:bg-[#DCE3E0]'} font-medium">${escapeHtml(label)}</a>`;

export function newsletterBlock(lang: string = 'en'): string {
  // Same band on every page incl. localised (complete-local-language
  // rule: dictionary strings only, never English copy on local pages).
  const g = lang === 'en' ? null : getDictionary(lang as never).growth;
  const heading = g ? escapeHtml(g.monthlyUpdates) : 'Get updated salary &amp; cost-of-living data for your city every month';
  // Return-visit band (Nick, 28 Dec 2026): the one subscribe form now
  // carries a clear reason to come back — one monthly email with the new
  // numbers, the free printable, the next calculator to run, and the
  // follow channels. Still exactly one subscribe form per page.
  const sub = g ? '' : `<p class="text-sm text-[#60706D] leading-relaxed mb-4">One email a month with the new numbers: updated salary and rent data, tax changes, and the next calculator worth running. No spam, unsubscribe anytime.</p>
          <div class="flex flex-wrap gap-2 mb-4 text-sm font-semibold">
            <a href="/printables/paycheck-planner" class="px-3 py-1.5 bg-[#167D75] text-white hover:bg-[#0D524D]">Free printable: Your Paycheck, Planned (PDF)</a>
            <a href="/tools/budget-calculator" class="px-3 py-1.5 bg-white border border-[#D5E2DC] text-[#102A2E] hover:border-[#167D75]">Next calculator: Budget</a>
            <a href="/tools/emergency-fund-calculator" class="px-3 py-1.5 bg-white border border-[#D5E2DC] text-[#102A2E] hover:border-[#167D75]">Then: Emergency Fund</a>
          </div>
          <p class="text-sm text-[#60706D] leading-relaxed mb-4">Follow for the daily numbers:
            <a href="https://www.youtube.com/@livworthyglobal" target="_blank" rel="noopener" class="underline decoration-[#167D75] underline-offset-2 text-[#167D75] font-semibold">YouTube</a> ·
            <a href="https://www.pinterest.com/livworthyglobal/" target="_blank" rel="noopener" class="underline decoration-[#167D75] underline-offset-2 text-[#167D75] font-semibold">Pinterest</a> ·
            <a href="https://nickrio.substack.com" target="_blank" rel="noopener" class="underline decoration-[#167D75] underline-offset-2 text-[#167D75] font-semibold">Substack newsletter</a>
          </p>`;
  const emailLabel = g ? escapeHtml(g.emailUpdatesAriaLabel) : 'Email address';
  const subscribeLabel = g ? escapeHtml(g.subscribe) : 'Subscribe';
  const doneMsg = g ? escapeHtml(g.subscribed) : 'Subscribed — welcome to LivWorthy.';
  const failMsg = g ? escapeHtml(g.subscribeFailed) : 'Something went wrong. Please try again.';
  return `
        <section class="bg-[#EFF7F3] text-[#102A2E] rounded-2xl px-6 py-10 sm:px-11 sm:py-12" aria-label="LivWorthy newsletter">
          <h2 class="text-[#102A2E] text-xl sm:text-2xl font-extrabold tracking-tight leading-snug mb-1">${heading}</h2>
          ${sub}
          <form id="lw-newsletter-form" class="flex flex-col sm:flex-row gap-2 mt-4">
            <label class="sr-only" for="lw-newsletter-email">${emailLabel}</label>
            <input id="lw-newsletter-email" type="email" required placeholder="you@example.com"
              class="flex-1 border border-[#D5E2DC] rounded-lg bg-white text-[#102A2E] px-3 py-2 text-base focus:outline-none focus:border-[#167D75]" />
            <button type="submit" class="px-5 py-2 bg-[#167D75] text-white font-bold rounded-lg hover:bg-[#0D524D] transition-colors">${subscribeLabel}</button>
          </form>
          <p id="lw-newsletter-status" class="text-sm mt-2 min-h-[20px]" aria-live="polite"></p>
          <script>
          (function(){var f=document.getElementById('lw-newsletter-form');if(!f||f.dataset.lwBound)return;f.dataset.lwBound='1';
            f.addEventListener('submit',function(e){e.preventDefault();
              var email=document.getElementById('lw-newsletter-email').value;
              var status=document.getElementById('lw-newsletter-status');
              status.textContent='…';
              fetch('/api/newsletter/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},
                body:JSON.stringify({email:email,source:'footer',locale:'${lang}'})})
              .then(function(r){status.textContent=r.ok?'${doneMsg}':'${failMsg}';if(r.ok)f.reset();})
              .catch(function(){status.textContent='${failMsg}';});
            });})();
          </script>
        </section>`;
}

function shell(title: string, crumb: string, inner: string, updated: string = UPDATED, path = '/'): string {
  return wrapInArticleLayout(path, `
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <span class="text-[#102A2E] font-semibold">${escapeHtml(crumb)}</span>
        </nav>
        <header class="mb-10">
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="inline-flex items-center px-3 py-1 bg-[#E8F3F1] border border-[#BCE1DC] text-xs font-semibold text-[#167D75]">LivWorthy</span>
            <span class="text-xs text-[#60706D]">By LivWorthy • Last updated ${updated}</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">${escapeHtml(title)}</h1>
        </header>
        ${inner}
        <section class="bg-[#FFFFFF] border border-[#DCE3E0] p-6 mb-12">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">Also see</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            ${linkBtn('/tools', 'All Calculators', true)}
            ${linkBtn('/life-stages', 'Money by Life Stage')}
            ${linkBtn('/glossary', 'Finance Glossary')}
            ${linkBtn('/search', 'Search LivWorthy')}
            ${linkBtn('/methodology', 'How We Calculate')}
            ${linkBtn('/editorial-policy', 'Editorial Policy')}
          </div>
        </section>
        ${newsletterBlock()}
  `) + shareDownloadUi();
}

const GLOSSARY: { term: string; def: string; href: string; label: string }[] = [
  { term: 'Gross salary', def: 'Pay before any deductions — the headline number on an offer letter. Your life runs on the net figure below it.', href: '/salary-after-tax', label: 'Salary After Tax Calculator' },
  { term: 'Net pay / take-home pay', def: 'What actually lands in your account after income tax and mandatory social contributions. Every LivWorthy budget starts here.', href: '/salary-vs-city', label: 'Salary vs City guides' },
  { term: 'Effective tax rate', def: 'Total deductions divided by gross salary, as one percentage. On $100,000 in New York our verified 2026 computation gives 29.3% — more honest than the top marginal bracket.', href: '/tax', label: 'Tax Comparisons' },
  { term: 'Marginal tax rate', def: 'The rate charged on the next unit of income, not on all of it. Progressive systems tax slices of income at rising rates.', href: '/tax/lowest-income-tax-countries-2027-what-you-keep', label: 'Lowest income tax, ranked by what you keep' },
  { term: '30% rule (rent)', def: 'A rule of thumb that rent should stay under 30% of gross income. In high-rent cities most salaries break it — the share of net pay is the truer test.', href: '/rent/how-much-rent-can-you-afford-2027', label: 'How much rent can you afford?' },
  { term: '40x rule', def: 'A New York landlord screening rule: annual salary must be at least 40 times monthly rent. A $2,729 rent demands about $109,160 of salary.', href: '/rent', label: 'Rent & Housing guides' },
  { term: 'Emergency fund', def: 'Cash set aside for job loss, illness or urgent repairs — typically three to six months of essential expenses, kept reachable.', href: '/tools/emergency-fund-calculator', label: 'Emergency Fund Calculator' },
  { term: '50/30/20 rule', def: 'A budgeting split of take-home pay: 50% needs, 30% wants, 20% savings. A starting frame that must bend to your city rent.', href: '/tools/budget-calculator', label: 'Budget Calculator' },
  { term: 'Compound interest', def: 'Growth on growth: returns themselves earn returns over time. Time and consistency matter more than chasing high assumed rates.', href: '/tools/compound-interest-calculator', label: 'Compound Interest Calculator' },
  { term: 'APR', def: 'Annual percentage rate — the yearly cost of borrowing including interest, the number to compare loans and cards by.', href: '/debt/how-much-does-debt-really-cost-2027', label: 'How much does debt really cost?' },
  { term: 'EMI', def: 'Equated monthly installment: the fixed monthly payment that clears a loan with interest over its term.', href: '/tools/loan-emi-calculator', label: 'Loan / EMI Calculator' },
  { term: 'Amortization', def: 'Paying a loan down in fixed installments where early payments are mostly interest and later ones mostly principal.', href: '/tools/mortgage-calculator', label: 'Mortgage Calculator' },
  { term: 'Credit score', def: 'A lender-facing summary of borrowing behaviour. Paying on time and keeping balances low relative to limits are the main levers.', href: '/debt', label: 'Debt, Loans & Credit guides' },
  { term: 'Minimum payment trap', def: 'Card minimums shrink as the balance falls, stretching repayment for years. Freezing the payment amount is the cheap escape.', href: '/tools/credit-card-payoff-calculator', label: 'Credit Card Payoff Calculator' },
  { term: 'Index fund', def: 'A fund holding a broad market index at low fees, spreading risk across many companies instead of betting on a few.', href: '/investing/investing-basics-from-your-salary-2027', label: 'Investing basics from your salary' },
  { term: 'Employer match', def: 'Retirement contributions an employer adds when you contribute. Unclaimed match is pay you refused.', href: '/retirement', label: 'Retirement & Pension guides' },
  { term: 'Superannuation', def: 'Australia’s compulsory retirement saving: employers pay 12% of salary on top into a super fund (2026 rate in our Sydney computation).', href: '/retirement/retire-where-your-salary-stretches-2027', label: 'Retire where your salary stretches' },
  { term: 'Pension', def: 'Retirement income from state, employer or personal saving. Systems differ wildly by country — what deductions buy matters as much as their size.', href: '/retirement', label: 'Retirement & Pension guides' },
  { term: 'Cost-of-living basket', def: 'A defined set of everyday costs — rent, food, transport, bills — priced for a city so salaries can be compared fairly.', href: '/cost-of-living', label: 'Cost of Living Calculator' },
  { term: 'Purchasing power', def: 'What money actually buys where you live. A smaller salary in a cheap-rent city can purchase more life than a bigger one in an expensive city.', href: '/salary-vs-city/same-salary-6-cities-ranked-by-savings-2027', label: 'Same salary, 6 cities ranked' },
  { term: 'Relocation package', def: 'Employer support for a move — flights, shipping, temporary housing, visa fees. Compare its cash value against your real move cost.', href: '/tools/relocation-cost-calculator', label: 'Relocation Cost Calculator' },
  { term: '30% ruling (Netherlands)', def: 'A Dutch expat tax break exempting part of salary from income tax — 30% in 2026, dropping to 27% from 1 January 2027.', href: '/tax/expat-tax-breaks-2027-30-percent-ruling', label: 'Expat tax breaks guide' },
  { term: 'Corporate tax', def: 'Tax on company profit, separate from personal income tax. The UAE charges 9% above AED 375,000 of business taxable profit while personal income stays untaxed.', href: '/business', label: 'Business Guides' },
  { term: 'Freelance day rate', def: 'What a freelancer must charge per billable day to match a target income after expenses, tax and non-billable time.', href: '/tools/freelance-rate-calculator', label: 'Freelance Rate Calculator' },
  { term: 'Billable hours', def: 'Hours a freelancer can actually invoice, excluding admin, marketing and gaps. Pricing from total working hours undercharges badly.', href: '/jobs', label: 'Jobs & Career guides' },
  { term: 'Exchange-rate markup', def: 'The hidden cut when a bank shades the conversion rate. A 2% markup on a salary transfer often costs more than the stated fee.', href: '/tools/currency-converter', label: 'Currency Converter' },
  { term: 'Inflation', def: 'The general rise in prices that shrinks what savings buy. Returns and pay rises must beat it to be real gains.', href: '/saving', label: 'Saving guides' },
  { term: 'Deposit (rental)', def: 'Refundable security paid before moving in, commonly one month of rent. With first month rent it is the biggest relocation cash stack.', href: '/travel/cost-of-moving-to-a-new-city-2027', label: 'Cost of moving to a new city' },
  { term: 'Warm rent (Warmmiete)', def: 'German rent including heating and service charges. Berlin’s verified 50 m² existing-stock warm rent is about €854 a month at Q3 2026 asking rents.', href: '/rent/cheapest-big-cities-to-rent-2027', label: 'Cheapest big cities to rent' },
  { term: 'Childcare subsidy', def: 'Government support cutting nursery fees — for example Canada’s CWELCC program holding Toronto fees near CA$412 a month until mid-2027 in our family data.', href: '/family/cost-of-raising-a-family-by-city-2027', label: 'What a family really costs' },
  { term: 'Health insurance premium', def: 'The recurring price of health cover. In Sydney, private single cover averaged about A$303 a month at April 2026 premiums — optional on top of public Medicare.', href: '/health/healthcare-cost-by-country-2027', label: 'Healthcare cost by country' },
  { term: 'Tuition vs living costs', def: 'The two halves of studying abroad. In expensive cities living costs rival tuition, so country choice decides affordability.', href: '/tools/education-cost-calculator', label: 'Education Cost Calculator' },
  { term: 'Savings rate', def: 'The share of take-home pay that survives the month. Berlin’s flagship salary saves about 52% of net; New York’s about 28% — the ranking that matters.', href: '/rankings/best-cities-to-save-2027', label: 'Best cities to save in 2027' },
  { term: 'Salary-vs-city fit', def: 'Whether a salary actually works in a city: net pay minus rent and essentials, judged as a share of take-home.', href: '/tools/salary-vs-city-fit', label: 'Salary-vs-City Fit Tool' },
  { term: 'Side income', def: 'Earnings beyond a main job — freelancing, selling skills or products. Tax and time costs decide what it is really worth.', href: '/business-ideas', label: 'Business Ideas guides' },
  { term: 'Emergency vs goal saving', def: 'The cushion comes first so surprises do not raid long-term goals; then the same monthly amount redirects to the goal.', href: '/saving/emergency-fund-how-much-do-you-need-2027', label: 'Emergency fund guide' },
  { term: 'Median wage', def: 'The middle wage in an occupation: half earn more, half earn less. BLS OEWS medians are the honest typical figure — the mean is pulled by top earners.', href: '/professions', label: 'Profession Salaries' },
  { term: 'Percentile pay (25th / 75th)', def: 'The wage below which 25% or 75% of workers fall. The gap between them shows how wide pay spreads inside one job title.', href: '/professions/software-developer', label: 'Software Developer Salary' },
  { term: 'OEWS', def: 'Occupational Employment and Wage Statistics — the Bureau of Labor Statistics survey behind official US wage medians by occupation and state.', href: '/professions/registered-nurse', label: 'Registered Nurse Salary' },
  { term: 'Standard deduction', def: 'The fixed amount subtracted from income before tax for most filers. LivWorthy worked examples assume it unless stated otherwise.', href: '/salary-after-tax', label: 'Salary After Tax Calculator' },
  { term: 'FICA', def: 'US payroll taxes for Social Security and Medicare, taken from wages before income tax is settled. Part of every US take-home calculation.', href: '/states', label: 'US States After Tax' },
  { term: 'Take-home share kept', def: 'Net pay as a share of gross. Comparing it across states or countries shows where a salary survives tax best.', href: '/tax/lowest-income-tax-countries-2027-what-you-keep', label: 'Lowest income tax, ranked by what you keep' },
  { term: 'Rent share of net pay', def: 'Rent divided by take-home pay — the truer affordability test, because rent is paid from net, not gross.', href: '/rent/how-much-rent-can-you-afford-2027', label: 'How much rent can you afford?' },
  { term: 'Left after rent', def: 'Monthly take-home minus rent: the money a job and city combination actually leaves for life. The ranking number on LivWorthy profession pages.', href: '/professions', label: 'Profession Salaries' },
  { term: 'Salary band', def: 'The pay range an employer sets for a role, often by location tier. Where you sit in the band matters as much as the title.', href: '/jobs', label: 'Jobs & Career guides' },
  { term: 'Total compensation', def: 'Salary plus bonus, equity, pension and benefits. Compare offers on total value, but budget rent on cash salary alone.', href: '/job-offers', label: 'Job Offer Evaluator' },
  { term: 'Vesting', def: 'The schedule on which equity or employer retirement contributions become yours. Unvested money is not yet pay.', href: '/retirement', label: 'Retirement & Pension guides' },
  { term: 'Licensure compact', def: 'Agreements letting licensed professionals — nurses are the classic case — practise across member states on one licence.', href: '/professions/registered-nurse', label: 'Registered Nurse Salary' },
  { term: 'Fair Market Rent (FMR)', def: 'HUD rent benchmarks by area and unit size, used as sourced rent references in LivWorthy state pages.', href: '/states', label: 'US States After Tax' },
  { term: 'Geo-language', def: 'Opening a site in the visitor country language with fresh local content — not machine translation — so local searches find local answers.', href: '/coverage', label: 'Global Coverage' },
  { term: 'AEO / GEO', def: 'Answer-engine and generative-engine optimisation: structuring verified facts so AI answers can cite them correctly.', href: '/methodology', label: 'Calculation Methodology' },
  { term: 'Entity schema', def: 'Structured data telling search engines who a brand is — names, variants and topics — kept full on the homepage and light elsewhere on LivWorthy.', href: '/about', label: 'About LivWorthy' },
];

function glossaryPage(baseUrl: string): SeoPage {
  const url = `${baseUrl}/glossary`;
  const inner = `
        <p class="text-base text-[#60706D] leading-relaxed mb-10">
          Plain-English definitions of the money terms LivWorthy uses, each linked to the guide or
          calculator that puts it to work. Finance is in everything — knowing the words is the first
          step to keeping more of your salary in any city.
        </p>
        <dl class="space-y-4 mb-12">
          ${GLOSSARY.map(
            (g) => `
          <div class="bg-[#FFFFFF] border border-[#DCE3E0] p-6">
            <dt class="text-base font-bold text-[#102A2E]">${escapeHtml(g.term)}</dt>
            <dd class="text-sm text-[#334D4A] leading-relaxed mt-1">${escapeHtml(g.def)}
              <a href="${g.href}" class="text-[#167D75] font-semibold hover:underline">${escapeHtml(g.label)} →</a>
            </dd>
          </div>`,
          ).join('')}
        </dl>`;
  return {
    relativePath: 'glossary/index.html',
    canonicalUrl: url,
    title: 'Finance Glossary — Money Terms in Plain English | LivWorthy',
    description:
      'Plain-English definitions of salary, tax, rent, debt, investing and relocation terms, each linked to the LivWorthy guide or calculator that uses it.',
    robots: 'index, follow',
    bodyContent: shell('Finance glossary: money terms in plain English', 'Finance Glossary', inner, UPDATED, '/glossary'),
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Finance Glossary', item: url },
          ],
        },
        {
          '@type': 'DefinedTermSet',
          '@id': `${url}#glossary`,
          name: 'LivWorthy Finance Glossary',
          url,
          hasDefinedTerm: GLOSSARY.map((g) => ({
            '@type': 'DefinedTerm',
            name: g.term,
            description: g.def,
            url: `${baseUrl}${g.href}`,
          })),
        },
      ],
    },
    changefreq: 'monthly',
    priority: 0.7,
  };
}

function searchPage(baseUrl: string): SeoPage {
  const url = `${baseUrl}/search`;
  // Dedicated search page (Nick, 18 Dec 2026, latest-hairstyles model):
  // one question, one large input, one Search button. Submit goes to
  // Google with the brand string first — q=livworthy+<query>, no site:
  // operator. Header/footer/palette stay LivWorthy's own.
  const body = `
    <main class="min-h-[55vh] bg-[#F7F8F5]">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-8">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <span class="text-[#102A2E] font-semibold">Search</span>
        </nav>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight leading-tight">
          What salary, city or cost are you looking for?
        </h1>
        <p class="mt-3 text-base text-[#60706D] leading-relaxed">
          Try a salary and city, a rent question, or a money topic — for example
          “$100K New York”, “London rent” or “emergency fund”.
        </p>
        <form id="lw-google-search" action="https://www.google.com/search" method="get" role="search" class="mt-8 flex flex-col sm:flex-row gap-3">
          <label class="sr-only" for="lw-search-input">Search LivWorthy</label>
          <input id="lw-search-input" type="search" required autocomplete="off" autofocus
            placeholder="Salary, city, rent, tax, jobs…"
            class="flex-1 min-w-0 border border-[#B9C6C2] bg-white px-4 py-3.5 text-lg text-[#102A2E] placeholder:text-[#60706D] focus:outline-none focus:border-[#167D75] focus:ring-2 focus:ring-[#DDF2EC]" />
          <button type="submit"
            class="shrink-0 bg-[#167D75] hover:bg-[#0D524D] text-white text-base font-bold px-8 py-3.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75]">
            Search
          </button>
        </form>
        <p class="mt-3 text-xs text-[#60706D]">Search opens Google with “livworthy” added to your words.</p>
        <div class="mt-10 flex flex-wrap gap-2 text-sm" aria-label="Popular LivWorthy pages">
          ${linkBtn('/guides', 'Salary by City', true)}
          ${linkBtn('/cities', 'Cities')}
          ${linkBtn('/states', 'US States')}
          ${linkBtn('/professions', 'Professions')}
          ${linkBtn('/tools', 'Calculators')}
        </div>
        <script>
        (function () {
          var form = document.getElementById('lw-google-search');
          var input = document.getElementById('lw-search-input');
          var q = new URLSearchParams(window.location.search).get('q');
          if (q) input.value = q;
          form.addEventListener('submit', function (event) {
            event.preventDefault();
            var query = input.value.trim().replace(/\s+/g, ' ');
            if (!query) { input.focus(); return; }
            window.location.href =
              'https://www.google.com/search?q=livworthy+' +
              encodeURIComponent(query).replace(/%20/g, '+');
          });
        })();
        </script>
      </div>
    </main>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      ${newsletterBlock()}
    </div>
    ${shareDownloadUi()}`;
  return {
    relativePath: 'search/index.html',
    canonicalUrl: url,
    title: 'Search LivWorthy — Salary, City, Rent & Money Guides | LivWorthy',
    description: 'Search LivWorthy salary-by-city guides, rent and cost-of-living data, profession salaries and money calculators.',
    robots: 'noindex, follow',
    bodyContent: body,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Search LivWorthy',
      url,
    },
    changefreq: 'monthly',
    priority: 0.5,
  };
}

function howWeMakeMoneyPage(baseUrl: string): SeoPage {
  const url = `${baseUrl}/how-we-make-money`;
  const inner = `
        <div class="space-y-5 text-[15px] text-[#334D4A] leading-relaxed mb-12">
          <p>LivWorthy is free to read and free to calculate with. This page explains, plainly, how the site earns money and — more importantly — what money can never buy here.</p>
          <h2 class="text-2xl font-bold text-[#102A2E] pt-4">Advertising</h2>
          <p>We run advertising on LivWorthy, including Google AdSense: the AdSense code is live on the site and ads may be shown to visitors. Adverts are labelled by the network, chosen by the network, and never written by us. An advertiser cannot change a tax figure, a rent, a ranking or a calculator result on this site. How advertising cookies work, and how to control them, is explained in our <a href="/privacy" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">Privacy Policy</a> and <a href="/cookie-policy" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">Cookie Policy</a>.</p>
          <h2 class="text-2xl font-bold text-[#102A2E] pt-4">Affiliate links</h2>
          <p>Some outbound links may be affiliate links: if you sign up for a product through one, we may earn a commission at no extra cost to you. Where that applies, the link is disclosed near the recommendation. Commission never decides whether something is recommended — verified numbers do, and the <a href="/editorial-policy" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">editorial policy</a> binds us to that.</p>
          <h2 class="text-2xl font-bold text-[#102A2E] pt-4">What we do not sell</h2>
          <ul class="list-disc pl-6 space-y-2">
            <li>We do not sell rankings, calculator results or guide conclusions. City rankings come from verified salary, tax and rent data with sources at every claim — see <a href="/methodology" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">how we calculate</a> and the <a href="/sources" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">evidence registry</a>.</li>
            <li>We do not sell your personal data. Calculator scenarios run in your browser; the newsletter stores only the email you give us, for the newsletter.</li>
            <li>We do not take payment to hide corrections. Errors are fixed publicly in the <a href="/corrections" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">corrections log</a>.</li>
          </ul>
          <h2 class="text-2xl font-bold text-[#102A2E] pt-4">Why this page exists</h2>
          <p>Trust is the product. A salary site that quietly bends numbers for advertisers is worthless, so the rules are written down where anyone can hold us to them: verified figures, year labels, a source at the exact claim, and a clear line between money and editorial.</p>
        </div>`;
  return {
    relativePath: 'how-we-make-money/index.html',
    canonicalUrl: url,
    title: 'How LivWorthy Makes Money — Advertising & Independence | LivWorthy',
    description:
      'How LivWorthy earns money through advertising and disclosed affiliate links, and why no advertiser can change a figure, ranking or calculator result.',
    robots: 'index, follow',
    bodyContent: shell('How LivWorthy makes money', 'How We Make Money', inner, HOW_WE_MAKE_MONEY_UPDATED, '/how-we-make-money'),
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'How LivWorthy Makes Money',
      url,
      publisher: { '@id': `${baseUrl}/#organization` },
    },
    changefreq: 'monthly',
    priority: 0.6,
  };
}

function rankingsPage(baseUrl: string): SeoPage {
  const url = `${baseUrl}/rankings/best-cities-to-save-2027`;
  // Verified flagship computations (2026 statutory rates, sourced 2026 rents),
  // framed for 2027 planning. See col-flagship-real-data-2026-12-11.
  const rows = [
    { city: 'Berlin', salary: '€80,000', ded: '39.9%', net: '€4,004', rent: '€854', save: '€2,066', share: 52, note: 'Highest deductions, cheapest warm rent — biggest share kept.' },
    { city: 'Dubai', salary: 'AED 300,000', ded: '0%', net: 'AED 25,000', rent: 'AED 7,292', save: 'AED 9,108', share: 36, note: 'No income tax and the largest cash surplus; school and health costs are private.' },
    { city: 'Sydney', salary: 'A$120,000', ded: '24.1%', net: 'A$7,590', rent: 'A$3,033', save: 'A$2,457', share: 32, note: 'Plus 12% employer superannuation paid on top of salary.' },
    { city: 'London', salary: '£75,000', ded: '27.9%', net: '£4,505', rent: '£1,774', save: '£1,461', share: 32, note: 'ONS London-wide average rent, October 2026.' },
    { city: 'Toronto', salary: 'CA$100,000', ded: '25.8%', net: 'CA$6,184', rent: 'CA$2,382', save: 'CA$2,056', share: 33, note: 'New condo lease rent, TRREB Q3 2026.' },
    { city: 'New York', salary: '$100,000', ded: '29.3%', net: '$5,894', rent: '$2,729', save: '~$1,573', share: 27, note: 'Biggest salary headline, smallest share survives rent.' },
  ].sort((a, b) => b.share - a.share);
  const inner = `
        <p class="text-base text-[#60706D] leading-relaxed mb-6">
          Ranked by the share of take-home pay that survives the month — not by salary headline and not
          by tax rate alone. Figures are verified 2026 statutory computations with sourced 2026 rents,
          framed for 2027 planning; every number links to its guide. Berlin deducts the most and still
          keeps the biggest share, because rent decides the ranking.
        </p>
        <div class="overflow-x-auto mb-10">
          <table class="w-full text-sm border border-[#DCE3E0] bg-white">
            <thead>
              <tr class="bg-[#102A2E] text-white text-left">
                <th class="px-3 py-2">Rank</th><th class="px-3 py-2">City</th><th class="px-3 py-2">Salary</th>
                <th class="px-3 py-2">Deductions</th><th class="px-3 py-2">Net / month</th><th class="px-3 py-2">Rent / month</th>
                <th class="px-3 py-2">Saved / month</th><th class="px-3 py-2">Share of net saved</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r, i) => `
              <tr class="border-t border-[#E8ECE9]">
                <td class="px-3 py-2 font-bold">${i + 1}</td>
                <td class="px-3 py-2 font-bold text-[#102A2E]">${r.city}</td>
                <td class="px-3 py-2">${r.salary}</td><td class="px-3 py-2">${r.ded}</td>
                <td class="px-3 py-2">${r.net}</td><td class="px-3 py-2">${r.rent}</td>
                <td class="px-3 py-2 font-semibold">${r.save}</td><td class="px-3 py-2 font-bold text-[#167D75]">${r.share}%</td>
              </tr>
              <tr class="border-t border-[#F1F5F4]"><td></td><td colspan="7" class="px-3 py-1 text-xs text-[#60706D]">${escapeHtml(r.note)}</td></tr>`,
                )
                .join('')}
            </tbody>
          </table>
        </div>
        <div class="space-y-4 text-[15px] text-[#334D4A] leading-relaxed mb-12">
          <p>How to use this ranking: find your city, then test your own salary in the <a href="/tools/salary-vs-city-fit" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">salary-vs-city fit tool</a> and the <a href="/salary-after-tax" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">salary after tax calculator</a>. Shares move with your rent more than with small tax changes — a cheaper neighbourhood can outrank a pay rise.</p>
          <p>The full method, sources and caveats live in the <a href="/salary-vs-city/same-salary-6-cities-ranked-by-savings-2027" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">same-salary ranking guide</a> and the <a href="/tax/lowest-income-tax-countries-2027-what-you-keep" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">tax comparison guide</a>. More city and state rankings are added as verified data lands — never from estimates dressed as facts.</p>
        </div>`;
  return {
    relativePath: 'rankings/best-cities-to-save-2027/index.html',
    canonicalUrl: url,
    title: 'Best Cities to Save Money in 2027 — Ranked by Savings Share | LivWorthy',
    description:
      'New York, London, Dubai, Toronto, Sydney and Berlin ranked by the share of take-home pay saved each month, on verified 2026 computations and sourced rents, framed for 2027.',
    robots: 'index, follow',
    bodyContent: shell('Best cities to save money in 2027', 'Rankings', inner, UPDATED, '/rankings/best-cities-to-save-2027'),
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Best Cities to Save in 2027', item: url },
          ],
        },
        {
          '@type': 'ItemList',
          '@id': `${url}#ranking`,
          name: 'Best cities to save money in 2027, ranked by savings share',
          itemListElement: rows.map((r, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: `${r.city} — ${r.share}% of net pay saved`,
          })),
        },
      ],
    },
    changefreq: 'monthly',
    priority: 0.8,
  };
}

export function createAdoptPages(baseUrl: string): SeoPage[] {
  return [glossaryPage(baseUrl), searchPage(baseUrl), howWeMakeMoneyPage(baseUrl), rankingsPage(baseUrl)];
}
