import assert from 'node:assert/strict';
import vm from 'node:vm';
import { createToolPages, TOOL_CURRENCIES } from '../scripts/tool-pages';
import { TOOLS } from '../src/data/tools';
import { shareDownloadUi } from '../scripts/share-ui';

/**
 * Currency selection on /tools calculators (Nick, 12 Dec 2026): every money
 * calculator carries a 16-currency selector that converts inputs and result
 * symbols; city-based tools select city (currency follows the city); the
 * currency converter selects from/to currencies directly.
 */

const pages = createToolPages('https://www.livworthy.com');
const bySlug = new Map(pages.map((p) => [p.relativePath, p.bodyContent]));
const CITY_TOOLS = new Set(['tax-comparison-tool', 'salary-vs-city-fit']);

for (const tool of TOOLS) {
  const html = bySlug.get(`tools/${tool.slug}/index.html`);
  assert.ok(html, `${tool.slug} page exists`);
  if (CITY_TOOLS.has(tool.slug)) {
    assert.ok(html.includes('id="f-cityIndex"'), `${tool.slug} has city dropdown`);
    assert.ok(html.includes('New York (USD $)') && html.includes('Berlin (EUR €)'), `${tool.slug} city options carry currency`);
    assert.ok(html.includes('Currency follows the city'), `${tool.slug} explains currency follows city`);
  } else if (tool.slug === 'currency-converter') {
    assert.ok(html.includes('id="f-fromIndex"') && html.includes('id="f-toIndex"'), 'converter has from/to dropdowns');
    for (const c of TOOL_CURRENCIES) assert.ok(html.includes(`>${c}</option>`), `converter offers ${c}`);
  } else {
    assert.ok(html.includes('id="lw-currency"'), `${tool.slug} has currency selector`);
    for (const c of TOOL_CURRENCIES) assert.ok(html.includes(`>${c}</option>`), `${tool.slug} offers ${c}`);
    assert.ok(html.includes('data-money="1"'), `${tool.slug} marks money fields for conversion`);
    assert.ok(html.includes('data-cur-label'), `${tool.slug} labels money fields with currency`);
  }
  assert.ok(!/City \(0 NYC/.test(html), `${tool.slug} no numeric city index labels`);
}

// Simulate the inline JS: budget calculator USD -> INR conversion.
function simulate(slug: string) {
  const html = bySlug.get(`tools/${slug}/index.html`)!;
  const script = html.match(/<script>([\s\S]*?)<\/script>/)![1];
  const elements = new Map<string, any>();
  const mk = (id: string, value: string, tagName = 'INPUT') => {
    const el: any = {
      id, value, tagName, textContent: '', listeners: {} as Record<string, Function[]>,
      getAttribute: (n: string) => (n === 'data-formula' ? TOOLS.find((t) => t.slug === slug)!.formula : null),
      addEventListener: (ev: string, fn: Function) => { (el.listeners[ev] ??= []).push(fn); },
      querySelectorAll: (sel: string) =>
        [...elements.values()].filter((e) => (sel === '[data-money]' ? e.money : sel === '[data-cur-label]' ? e.curLabel : false)),
    };
    elements.set(id, el);
    return el;
  };
  const form = mk('lw-tool-form', '', 'FORM');
  mk('lw-tool-result', '', 'DIV');
  const tool = TOOLS.find((t) => t.slug === slug)!;
  for (const fld of tool.fields) mk(`f-${fld.id}`, String(fld.defaultValue), fld.id.endsWith('Index') ? 'SELECT' : 'INPUT');
  // mark money inputs the way the rendered HTML does
  for (const m of html.matchAll(/<input id="f-([a-zA-Z]+)"[^>]*data-money="1"/g)) elements.get(`f-${m[1]}`)!.money = true;
  const label = mk('cur-label-1', '', 'SPAN'); label.curLabel = true;
  const curSel = html.includes('id="lw-currency"') ? mk('lw-currency', '0', 'SELECT') : null;
  const document = { getElementById: (id: string) => elements.get(id) ?? null };
  vm.runInNewContext(script, { document, console });
  return { elements, form, curSel };
}

{
  const { elements, curSel } = simulate('budget-calculator');
  assert.ok(elements.get('lw-tool-result').textContent.includes('$2,947'), 'budget default USD result with $ symbol');
  curSel!.value = String(TOOL_CURRENCIES.indexOf('INR'));
  curSel!.listeners['change'].forEach((fn: Function) => fn());
  const income = parseFloat(elements.get('f-income').value);
  assert.ok(Math.abs(income - 5894 * 92.4) < 1, `income converted to INR (${income})`);
  assert.ok(elements.get('lw-tool-result').textContent.includes('₹'), 'budget result shows ₹ after switch');
  assert.strictEqual(elements.get('cur-label-1').textContent, 'INR', 'field label updated to INR');
}

{
  const { elements, curSel } = simulate('mortgage-calculator');
  assert.ok(elements.get('lw-tool-result').textContent.includes('$360,000'), 'mortgage default USD loan');
  curSel!.value = String(TOOL_CURRENCIES.indexOf('GBP'));
  curSel!.listeners['change'].forEach((fn: Function) => fn());
  assert.ok(elements.get('lw-tool-result').textContent.includes('£284,400'), 'mortgage loan converted to GBP');
}

{
  const { elements } = simulate('currency-converter');
  assert.ok(
    elements.get('lw-tool-result').textContent.includes('5,894.00 USD = 4,656.26 GBP'),
    'converter worked example unchanged',
  );
}

console.log('tools-currency: all 18 calculators currency coverage + conversion simulation passed');

// Floating button: SHARE only, mobile only (Nick, 12 Dec 2026 night).
{
  const ui = shareDownloadUi('en');
  assert.ok(ui.includes('id="lw-share-btn"'), 'share button present');
  assert.ok(!ui.includes('lw-download'), 'download button removed');
  assert.ok(ui.includes('@media (min-width:768px){#lw-share-ui{display:none}}'), 'hidden on desktop widths');
  console.log('share-ui: share-only + mobile-only verified');
}
