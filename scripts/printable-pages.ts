import type { SeoPage } from './seo-generators-content';
import { wrapInArticleLayout } from './article-rails';

/**
 * Free printables (Nick approved first one 21 Dec 2026 — FinSavvy Panda
 * lead-magnet pattern, LivWorthy execution): reader gives an email, the
 * PDF download link appears immediately, and the email joins the same
 * monthly newsletter list (existing /api/newsletter/subscribe system —
 * no second list, no second subscribe box).
 *
 * Exactly-one-subscribe rule: a printable page's offer form IS that
 * page's one subscribe form (id="lw-newsletter-form", so the generator
 * does not inject the newsletter band on top of it). Every other page
 * keeps its single band, which now carries one quiet link here.
 *
 * Future printables (budget, emergency fund, debt, salary, rent,
 * savings goal) join by adding one entry to PRINTABLES below plus the
 * PDF under public/printables/ — the hub, page, form and download
 * wiring are generated from the registry. Only live printables are
 * listed visitor-facing; nothing is shown as "coming soon".
 */

export interface Printable {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  pdfPath: string;
  previewPath: string;
  previewAlt: string;
  /** newsletter_signups.source value (server enum: 'printable'). */
  source: 'printable';
  inside: string[];
  related: { href: string; label: string }[];
}

export const PRINTABLES: Printable[] = [
  {
    slug: 'paycheck-planner',
    title: 'Your Paycheck, Planned',
    shortTitle: 'Paycheck Planner',
    tagline: 'One page. Five minutes. Every dollar gets a job.',
    description:
      'Free one-page paycheck planner printable: plan needs, wants and savings from your actual take-home pay, with quick rent, subscription and payday checks.',
    pdfPath: '/printables/livworthy-paycheck-planner.pdf',
    previewPath: '/images/printables/paycheck-planner-preview.webp',
    previewAlt:
      'Preview of the LivWorthy Your Paycheck, Planned printable — monthly take-home pay split into needs, wants and future-you savings',
    source: 'printable',
    inside: [
      'Your monthly take-home pay at the top — the number your life actually runs on, not the gross figure on the offer letter.',
      'Needs, wants and future-you sections with the 50/30/20 guide next to each one. A guide, not a rule — your city decides what is realistic.',
      'A left-over line, so the aim is $0 left unplanned, not $0 left to enjoy.',
      'Three quick checks: rent against take-home, one subscription to cancel this week, and savings moved on payday before spending.',
    ],
    related: [
      { href: '/salary-after-tax', label: 'Salary After Tax Calculator' },
      { href: '/tools/budget-calculator', label: 'Budget Calculator' },
      { href: '/budgeting/why-your-salary-runs-out-before-month-end-2027', label: 'Why your salary runs out before month-end' },
      { href: '/saving/emergency-fund-how-much-do-you-need-2027', label: 'Emergency fund: how much do you need?' },
    ],
  },
];

const link =
  'text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2 hover:text-[#0D524D]';

/**
 * The offer form. This is the page's ONE subscribe form: same endpoint
 * and same monthly list as the newsletter band, with the PDF download
 * revealed immediately on success (subscribed or already subscribed).
 */
function printableForm(p: Printable): string {
  return `
        <section class="bg-[#EFF7F3] text-[#102A2E] rounded-2xl px-6 py-10 sm:px-11 sm:py-12" aria-label="Get the free printable">
          <h2 class="text-[#102A2E] text-xl sm:text-2xl font-extrabold tracking-tight leading-snug mb-1">Get the free ${p.shortTitle} printable</h2>
          <p class="text-sm text-[#60706D] leading-relaxed mb-4">Enter your email and the PDF download appears right here, straight away. Your email also joins our monthly newsletter — updated salary &amp; cost-of-living data for your city, verified figures with sources. One email a month, no spam, unsubscribe anytime. We never sell your address; see the <a href="/privacy" class="underline decoration-[#BCE1DC] underline-offset-2 hover:text-white">Privacy Policy</a>.</p>
          <form id="lw-newsletter-form" class="flex flex-col sm:flex-row gap-2 mt-4">
            <label class="sr-only" for="lw-newsletter-email">Email address</label>
            <input id="lw-newsletter-email" type="email" required placeholder="you@example.com" autocomplete="email"
              class="flex-1 border border-[#D5E2DC] rounded-lg bg-white text-[#102A2E] px-3 py-2 text-base focus:outline-none focus:border-[#167D75]" />
            <button type="submit" class="px-5 py-2 bg-[#167D75] text-white font-bold rounded-lg hover:bg-[#0D524D] transition-colors">Email me the printable</button>
          </form>
          <p id="lw-newsletter-status" class="text-sm mt-2 min-h-[20px]" aria-live="polite"></p>
          <p id="lw-printable-download" class="mt-3" hidden>
            <a href="${p.pdfPath}" download class="inline-block px-5 py-2.5 bg-[#167D75] text-white font-bold rounded-lg hover:bg-[#0D524D] transition-colors">Download the ${p.shortTitle} PDF</a>
            <span class="block text-xs text-[#60706D] mt-2">One page, print it or keep it on your phone. Print a fresh copy each month.</span>
          </p>
          <script>
          (function(){var f=document.getElementById('lw-newsletter-form');if(!f||f.dataset.lwBound)return;f.dataset.lwBound='1';
            f.addEventListener('submit',function(e){e.preventDefault();
              var email=document.getElementById('lw-newsletter-email').value;
              var status=document.getElementById('lw-newsletter-status');
              var dl=document.getElementById('lw-printable-download');
              status.textContent='…';
              fetch('/api/newsletter/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},
                body:JSON.stringify({email:email,source:'${p.source}',locale:'en'})})
              .then(function(r){
                if(r.ok){status.textContent='Done — your printable is ready below. Welcome to LivWorthy.';dl.hidden=false;f.reset();}
                else{status.textContent='Something went wrong. Please check the email and try again.';}
              })
              .catch(function(){status.textContent='Something went wrong. Please try again.';});
            });})();
          </script>
        </section>`;
}

function printablePage(baseUrl: string, p: Printable): SeoPage {
  const url = `${baseUrl}/printables/${p.slug}`;
  const faqs = [
    {
      q: 'Is the printable really free?',
      a: 'Yes. You give an email address, the PDF download appears on this page immediately, and the same email joins our monthly newsletter. No payment, no card, nothing to cancel.',
    },
    {
      q: 'What happens to my email?',
      a: 'It is stored in the same list as our monthly newsletter — updated salary and cost-of-living data for your city, once a month. Every email carries an unsubscribe option, we never sell addresses, and the Privacy Policy explains the rest in plain words.',
    },
    {
      q: 'Do I have to follow 50/30/20 exactly?',
      a: 'No. The sheet calls it a guide, not a rule. In a high-rent city needs can honestly take more than half of take-home pay — the point of the page is seeing your real split and naming the trade-off, not hitting someone else\'s percentages.',
    },
    {
      q: 'Where do I get my take-home number?',
      a: 'From your payslip, or run your salary through the LivWorthy salary after tax calculator first and write the monthly figure at the top of the sheet.',
    },
  ];
  const inner = `
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <a href="/printables" class="hover:text-[#167D75]">Free Printables</a> /
          <span class="text-[#102A2E] font-semibold">${p.shortTitle}</span>
        </nav>
        <header class="mb-8">
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="inline-flex items-center px-3 py-1 bg-[#E8F3F1] border border-[#D5E2DC] text-xs font-semibold text-[#167D75]">FREE PRINTABLE</span>
            <span class="text-xs text-[#60706D]">By LivWorthy Editorial Team · Reviewed by Nick Rio, Founder &amp; Editor</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">${p.title} — Free Printable</h1>
          <p class="text-base sm:text-lg text-[#334D4A] leading-relaxed mt-3">${p.tagline}</p>
        </header>
        <div class="space-y-4 text-[15px] sm:text-base text-[#334D4A] leading-relaxed">
          <p>Be honest — when the month ends, can you say where the money actually went? Most of us cannot. The salary lands, rent leaves, a few subscriptions quietly renew, and by the last week the account is thinner than it should be, with no single big mistake to point at.</p>
          <p>This one-page planner fixes that in about five minutes, once a month. You start from take-home pay — what really lands in your account after tax — and give every part of it a job before the month spends it for you.</p>
        </div>
        <h2 class="text-xl sm:text-2xl font-extrabold text-[#102A2E] tracking-tight mt-10 mb-4">What is on the page</h2>
        <ul class="space-y-3 text-[15px] sm:text-base text-[#334D4A] leading-relaxed list-disc pl-5">
          ${p.inside.map((line) => `<li>${line}</li>`).join('\n          ')}
        </ul>
        <figure class="mt-8 mb-10">
          <img src="${p.previewPath}" alt="${p.previewAlt}" width="760" height="984" loading="lazy" class="w-full max-w-md mx-auto border border-[#DCE3E0] rounded-xl" />
          <figcaption class="text-xs text-[#60706D] text-center mt-2">The ${p.title} sheet — one page, designed to print cleanly or live on your phone.</figcaption>
        </figure>
        ${printableForm(p)}
        <h2 class="text-xl sm:text-2xl font-extrabold text-[#102A2E] tracking-tight mt-12 mb-4">How to use it</h2>
        <ol class="space-y-3 text-[15px] sm:text-base text-[#334D4A] leading-relaxed list-decimal pl-5">
          <li><strong class="text-[#102A2E]">Write the take-home number first.</strong> Payslip figure, or your own result from the <a href="/salary-after-tax" class="${link}">salary after tax calculator</a>. Gross salary is the wrong starting point — rent is not paid from gross.</li>
          <li><strong class="text-[#102A2E]">Fill needs honestly.</strong> Rent, bills, groceries, transport. If rent alone is near or over 30% of take-home, the sheet asks you to name the trade-off instead of pretending the guide fits.</li>
          <li><strong class="text-[#102A2E]">Give future-you a line before wants.</strong> Emergency fund, extra debt payoff, investing — even a small amount moved on payday beats a bigger amount planned for month-end.</li>
          <li><strong class="text-[#102A2E]">Check the left-over line.</strong> Aim for $0 left unplanned, not $0 left to enjoy. Whatever remains gets a job or a name.</li>
        </ol>
        <h2 class="text-xl sm:text-2xl font-extrabold text-[#102A2E] tracking-tight mt-12 mb-4">Frequently asked questions</h2>
        <div class="space-y-5">
          ${faqs
            .map(
              (f) => `<div>
            <h3 class="text-base sm:text-lg font-bold text-[#102A2E]">${f.q}</h3>
            <p class="text-[15px] sm:text-base text-[#334D4A] leading-relaxed mt-1">${f.a}</p>
          </div>`,
            )
            .join('\n          ')}
        </div>
        <section class="bg-[#FFFFFF] border border-[#DCE3E0] rounded-xl p-6 mt-12">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">Run your own numbers</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            ${p.related
              .map(
                (r) =>
                  `<a href="${r.href}" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium rounded-lg hover:bg-[#DCE3E0]">${r.label}</a>`,
              )
              .join('\n            ')}
          </div>
        </section>`;
  return {
    relativePath: `printables/${p.slug}/index.html`,
    canonicalUrl: url,
    title: `${p.title} — Free Paycheck Planner Printable | LivWorthy`,
    description: p.description,
    robots: 'index, follow',
    featuredImage: { src: p.previewPath, width: 760, height: 984, alt: p.previewAlt },
    bodyContent: wrapInArticleLayout(`/printables/${p.slug}`, inner),
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Free Printables', item: `${baseUrl}/printables` },
            { '@type': 'ListItem', position: 3, name: p.shortTitle, item: url },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    },
    changefreq: 'monthly',
    priority: 0.8,
  };
}

function printablesHubPage(baseUrl: string): SeoPage {
  const url = `${baseUrl}/printables`;
  const cards = PRINTABLES.map(
    (p) => `
          <div class="bg-white border border-[#DCE3E0] rounded-xl p-6">
            <h2 class="text-xl font-extrabold text-[#102A2E] tracking-tight"><a href="/printables/${p.slug}" class="hover:text-[#167D75]">${p.title}</a></h2>
            <p class="text-sm text-[#334D4A] leading-relaxed mt-2">${p.tagline} ${p.description}</p>
            <p class="mt-4"><a href="/printables/${p.slug}" class="${link}">Get the free printable →</a></p>
          </div>`,
  ).join('\n');
  const inner = `
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <span class="text-[#102A2E] font-semibold">Free Printables</span>
        </nav>
        <header class="mb-8">
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="inline-flex items-center px-3 py-1 bg-[#E8F3F1] border border-[#D5E2DC] text-xs font-semibold text-[#167D75]">FREE PRINTABLES</span>
            <span class="text-xs text-[#60706D]">By LivWorthy Editorial Team · Reviewed by Nick Rio, Founder &amp; Editor</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">Free Money Printables</h1>
          <p class="text-base sm:text-lg text-[#334D4A] leading-relaxed mt-3">One-page sheets that turn your take-home pay into a plan. Enter your email on a printable's page and the PDF download appears immediately — the same email joins our monthly newsletter, one email a month, unsubscribe anytime.</p>
        </header>
        <div class="space-y-4">${cards}
        </div>
        <h2 class="text-xl sm:text-2xl font-extrabold text-[#102A2E] tracking-tight mt-12 mb-4">Why a printed page works</h2>
        <div class="space-y-4 text-[15px] sm:text-base text-[#334D4A] leading-relaxed">
          <p>Apps are good at tracking what already happened. A printed sheet is better at the one decision that matters before the month starts: what this paycheck is for. You write the take-home number once, split it into needs, wants and future-you, and the trade-offs are sitting in front of you in your own handwriting — rent against savings, subscriptions against the emergency fund, eating out against the debt payment.</p>
          <p>Every LivWorthy printable starts from the same place our calculators do: take-home pay after tax, in your city, with figures you can check. The sheet itself carries no promise and no percentage you must hit. The 50/30/20 split printed on it is a guide for spotting where your month is heavy, not a rule for judging it — in a high-rent city, needs honestly take more than half, and naming that is more useful than pretending otherwise.</p>
          <p>Print a fresh copy each month, or keep the PDF on your phone and fill it in a notes app. Five minutes on payday, before spending starts, is the whole habit.</p>
        </div>
        <h2 class="text-xl sm:text-2xl font-extrabold text-[#102A2E] tracking-tight mt-12 mb-4">How the email part works</h2>
        <div class="space-y-4 text-[15px] sm:text-base text-[#334D4A] leading-relaxed">
          <p>On a printable's page you enter your email and the PDF download appears on that same page immediately — nothing arrives later, nothing is locked behind a second step. The same email joins our monthly newsletter: updated salary and cost-of-living data for your city, verified figures with sources, once a month.</p>
          <p>That is the whole exchange, stated plainly. No payment, no card, no spam, and every newsletter email carries an unsubscribe option. We never sell addresses, and the <a href="/privacy" class="${link}">Privacy Policy</a> explains what is stored and how to have it deleted. If you are already subscribed, the download still appears — you will not be added twice.</p>
        </div>
        <section class="bg-[#FFFFFF] border border-[#DCE3E0] rounded-xl p-6 mt-10">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">Pair a printable with a calculator</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            <a href="/tools/budget-calculator" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium rounded-lg hover:bg-[#DCE3E0]">Budget Calculator</a>
            <a href="/tools/emergency-fund-calculator" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium rounded-lg hover:bg-[#DCE3E0]">Emergency Fund Calculator</a>
            <a href="/tools/debt-payoff-calculator" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium rounded-lg hover:bg-[#DCE3E0]">Debt Payoff Calculator</a>
            <a href="/tools/savings-goal-calculator" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium rounded-lg hover:bg-[#DCE3E0]">Savings Goal Calculator</a>
            <a href="/tools/rent-vs-buy-calculator" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium rounded-lg hover:bg-[#DCE3E0]">Rent vs Buy Calculator</a>
            <a href="/salary-after-tax" class="px-4 py-2 bg-[#EEF2F0] text-[#1B3A3F] font-medium rounded-lg hover:bg-[#DCE3E0]">Salary After Tax Calculator</a>
          </div>
        </section>`;
  return {
    relativePath: 'printables/index.html',
    canonicalUrl: url,
    title: 'Free Money Printables — Paycheck Planner PDF | LivWorthy',
    description:
      'Free LivWorthy money printables: one-page paycheck planner PDF in exchange for an email, with the monthly salary and cost-of-living newsletter.',
    robots: 'index, follow',
    bodyContent: wrapInArticleLayout('/printables', inner),
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Free Printables', item: url },
          ],
        },
        {
          '@type': 'ItemList',
          '@id': `${url}#printables`,
          name: 'LivWorthy free printables',
          itemListElement: PRINTABLES.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: p.title,
            url: `${baseUrl}/printables/${p.slug}`,
          })),
        },
      ],
    },
    changefreq: 'monthly',
    priority: 0.8,
  };
}

export function createPrintablePages(baseUrl: string): SeoPage[] {
  return [printablesHubPage(baseUrl), ...PRINTABLES.map((p) => printablePage(baseUrl, p))];
}
