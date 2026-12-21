/**
 * FAQ accordion (Nick, 21 Dec 2026): question saaf alag line mein, click/tap
 * par answer khule, dusra click band kare. Pehla FAQ khula, baaki band.
 *
 * Accessibility + SEO design:
 * - Real <button> with aria-expanded / aria-controls, answer panel is a
 *   labelled region. Keyboard (Tab + Enter/Space) works natively.
 * - Answer text is always in the DOM (never removed), so FAQPage schema
 *   keeps matching the visible page and crawlers/AI answers still read it.
 * - No-JS fallback: every answer renders open and readable; the tiny inline
 *   script below collapses all but the first as soon as it parses.
 * - One shared script per section, guarded so multiple FAQ blocks on one
 *   page initialise once each. No library, no speed cost.
 *
 * Callers pass pre-rendered HTML (already escaped / inline-link rendered).
 */

export interface FaqAccordionItem {
  /** Pre-rendered question HTML. */
  questionHtml: string;
  /** Pre-rendered answer HTML (may contain several paragraphs). */
  answerHtml: string;
}

const FAQ_SCRIPT = `<script data-lw-faq-script>(function(){if(!document.querySelectorAll)return;document.querySelectorAll('[data-lw-faq]:not([data-lw-faq-init])').forEach(function(box){box.setAttribute('data-lw-faq-init','1');var items=box.querySelectorAll('[data-lw-faq-item]');items.forEach(function(item,i){var btn=item.querySelector('button[aria-controls]');var panel=document.getElementById(btn.getAttribute('aria-controls'));var icon=btn.querySelector('[data-lw-faq-icon]');function set(open){btn.setAttribute('aria-expanded',open?'true':'false');panel.hidden=!open;if(icon)icon.textContent=open?'\\u2212':'+';}set(i===0);btn.addEventListener('click',function(){set(btn.getAttribute('aria-expanded')!=='true');});});});})();</script>`;

/**
 * Render FAQ items as an accordion. `idPrefix` must be unique per page
 * (e.g. "faq", "city-faq") so aria-controls ids never collide.
 */
export function renderFaqAccordion(items: FaqAccordionItem[], idPrefix = 'faq'): string {
  if (items.length === 0) return '';
  const safePrefix = idPrefix.replace(/[^a-zA-Z0-9_-]/g, '-');
  const rendered = items
    .map(
      (item, i) => `
          <div data-lw-faq-item class="bg-white border border-[#DCE3E0]">
            <h3 class="m-0">
              <button type="button" id="${safePrefix}-q-${i + 1}" aria-expanded="true" aria-controls="${safePrefix}-a-${i + 1}" class="w-full flex items-center justify-between gap-4 text-left px-5 py-4 cursor-pointer bg-white hover:bg-[#F7F8F5]">
                <span class="text-base font-bold text-[#102A2E] leading-snug">${item.questionHtml}</span>
                <span data-lw-faq-icon aria-hidden="true" class="text-[#167D75] text-xl font-bold leading-none shrink-0">${i === 0 ? '−' : '+'}</span>
              </button>
            </h3>
            <div id="${safePrefix}-a-${i + 1}" role="region" aria-labelledby="${safePrefix}-q-${i + 1}" class="px-5 pb-5">
              ${item.answerHtml}
            </div>
          </div>`,
    )
    .join('');
  return `<div data-lw-faq class="space-y-3">${rendered}
        </div>
        ${FAQ_SCRIPT}`;
}

/**
 * Split a stored FAQ paragraph ("Question? Answer...") into question and
 * answer at the first question mark. Returns null when there is no clear
 * question, so callers can fall back to a plain paragraph (nothing lost).
 */
export function splitFaqParagraph(paragraph: string): { question: string; answer: string } | null {
  const idx = paragraph.indexOf('?');
  if (idx < 0 || idx > 240) return null;
  const question = paragraph.slice(0, idx + 1).trim();
  const answer = paragraph.slice(idx + 1).trim();
  if (!question || !answer) return null;
  return { question, answer };
}
