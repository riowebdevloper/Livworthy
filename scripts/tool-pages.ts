import { TOOLS, ToolDef } from '../src/data/tools';
import { CONTENT_SECTIONS } from '../src/data/sections';
import type { SeoPage } from './seo-generators-content';
import { shareDownloadUi } from './share-ui';
import { renderFaqAccordion } from '../src/lib/faq-accordion';
import { splitParagraph } from '../src/lib/paragraphs';

/**
 * Calculator tool pages (/tools hub + /tools/<slug>) — user decision
 * 12 Dec 2026: tools expand alongside sections, every tool on its own
 * page, interlinked with its section/guides/related tools, method note +
 * worked example + explanatory content on every page (no thin tools),
 * straight layout, no circle/round elements.
 */

const UPDATED = 'December 12, 2026';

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

const linkBtn = (href: string, label: string, primary = false) =>
  `<a href="${href}" class="px-4 py-2 ${primary ? 'bg-[#167D75] text-white hover:bg-[#0D524D]' : 'bg-[#EEF2F0] text-[#1B3A3F] hover:bg-[#DCE3E0]'} font-medium">${escapeHtml(label)}</a>`;

/** Inline calculator engine. Formulas keyed by ToolDef.formula. */
const CALC_JS = `
(function(){
  var form=document.getElementById('lw-tool-form'); if(!form) return;
  var out=document.getElementById('lw-tool-result');
  function v(id){var el=document.getElementById('f-'+id);return el?parseFloat(el.value)||0:0;}
  function fmt(n){return n.toLocaleString('en-US',{maximumFractionDigits:0});}
  function fmt2(n){return n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});}
  var cur=null;
  function money(n){return (cur?cur[2]:'')+fmt(n);}
  function money2(n){return (cur?cur[2]:'')+fmt2(n);}
  function pmt(principal,annualRatePct,months){var r=annualRatePct/100/12;if(r===0)return principal/months;return principal*r*Math.pow(1+r,months)/(Math.pow(1+r,months)-1);}
  function amortize(balance,aprPct,payment,minPct){
    var bal=balance,interest=0,months=0;
    while(bal>0.005&&1200>months){
      var i=bal*aprPct/100/12; interest+=i; bal+=i;
      var pay=payment; if(minPct) pay=Math.max(bal*minPct/100,25);
      if(i>=pay&&months>0) return null;
      pay=Math.min(pay,bal); bal-=pay; months++;
    }
    return {months:months,interest:interest};
  }
  var CITIES=[
    {name:'New York',cur:'$',gross:100000,ded:29.3,net:5894,rent:2729,save:1573},
    {name:'London',cur:'\\u00A3',gross:75000,ded:27.9,net:4505,rent:1774,save:1461},
    {name:'Dubai',cur:'AED ',gross:300000,ded:0,net:25000,rent:7292,save:9108},
    {name:'Toronto',cur:'CA$',gross:100000,ded:25.8,net:6184,rent:2382,save:2056},
    {name:'Sydney',cur:'A$',gross:120000,ded:24.1,net:7590,rent:3033,save:2457},
    {name:'Berlin',cur:'\\u20AC',gross:80000,ded:39.9,net:4004,rent:854,save:2066}
  ];
  // Dated benchmark snapshot (December 2026 reference rates, rounded; AED/SAR pegged) — not a live feed.
  var FX=[['USD',1,'$'],['GBP',0.79,'\u00A3'],['EUR',0.92,'\u20AC'],['AED',3.6725,'AED '],['CAD',1.36,'CA$'],['AUD',1.52,'A$'],['SAR',3.75,'SAR '],['INR',92.4,'\u20B9'],['JPY',161,'\u00A5'],['KRW',1325,'\u20A9'],['CHF',0.86,'CHF '],['SGD',1.3,'S$'],['NZD',1.85,'NZ$'],['ZAR',17.5,'R'],['BRL',5.74,'R$'],['MXN',19.9,'MX$']];
  var F={
    budget:function(){var inc=v('income'),n=inc*v('needsPct')/100,w=inc*v('wantsPct')/100,s=inc-n-w;
      return 'Needs: '+money(n)+'\\nWants: '+money(w)+'\\nSavings: '+money(s)+' ('+(inc?Math.round(s/inc*100):0)+'% of take-home)';},
    savingsGoal:function(){var goal=v('goal'),bal=v('saved'),m=v('monthly'),r=v('annualReturn')/100/12,months=0;
      if(0>=m&&goal>bal)return 'Add a monthly saving amount to reach the goal.';
      while(goal>bal&&1200>months){bal=bal*(1+r)+m;months++;}
      return 'Goal reached in '+months+' months ('+(months/12).toFixed(1)+' years)\\nYou contribute: '+money(v('saved')+m*months)+'\\nFinal balance: '+money(bal);},
    emergencyFund:function(){var target=v('expenses')*v('months'),gap=Math.max(0,target-v('current'));
      var months=v('monthly')>0?Math.ceil(gap/v('monthly')):0;
      return 'Emergency fund target: '+money(target)+'\\nStill to build: '+money(gap)+'\\nTime to build: '+months+' months at '+money(v('monthly'))+'/month';},
    compound:function(){var r=v('annualReturn')/100/12,n=v('years')*12;
      var fv=v('principal')*Math.pow(1+r,n)+(r===0?v('monthly')*n:v('monthly')*((Math.pow(1+r,n)-1)/r));
      var contrib=v('principal')+v('monthly')*n;
      return 'Projected value (your assumption): '+money(fv)+'\\nYou contribute: '+money(contrib)+'\\nAssumed growth: '+money(fv-contrib)+'\\nNot a guarantee — markets do not promise returns.';},
    retirement:function(){var years=Math.max(0,v('retireAge')-v('currentAge')),r=v('annualReturn')/100/12,n=years*12;
      var projected=v('currentSavings')*Math.pow(1+r,n)+(r===0?v('monthly')*n:v('monthly')*((Math.pow(1+r,n)-1)/r));
      var m=v('retireYears')*12;
      var needed=r===0?v('desiredMonthly')*m:v('desiredMonthly')*(1-Math.pow(1+r,-m))/r;
      var gap=needed-projected;
      var reqMonthly=n===0?0:(r===0?Math.max(0,needed-v('currentSavings'))/n:Math.max(0,(needed-v('currentSavings')*Math.pow(1+r,n))*r/(Math.pow(1+r,n)-1)));
      return 'Projected at retirement (your assumption): '+money(projected)+'\\nNeeded for '+money(v('desiredMonthly'))+'/month over '+v('retireYears')+' years: '+money(needed)+'\\n'+(gap>0?'Gap: '+money(gap)+' — required monthly saving: '+money(reqMonthly):'Surplus on these assumptions: '+money(-gap))+'\\nTest lower return assumptions too.';},
    loanEmi:function(){var n=v('years')*12,emi=pmt(v('principal'),v('annualRate'),n);
      return 'Monthly EMI: '+money2(emi)+'\\nTotal payments: '+money(emi*n)+'\\nTotal interest: '+money(emi*n-v('principal'));},
    mortgage:function(){var loan=v('price')*(1-v('depositPct')/100),n=v('years')*12,pi=pmt(loan,v('annualRate'),n);
      var ti=v('annualTaxInsurance')/12;
      return 'Loan amount: '+money(loan)+'\\nPrincipal + interest: '+money2(pi)+'/month\\nTax + insurance: '+money(ti)+'/month\\nAll-in monthly: '+money2(pi+ti)+' (before maintenance)';},
    rentVsBuy:function(){var months=v('yearsStay')*12,rentTotal=v('rent')*months;
      var loan=v('price')*(1-v('depositPct')/100),n=360,pi=pmt(loan,v('annualRate'),n);
      var bal=loan,interest=0,r=v('annualRate')/100/12;
      for(var i=0;months>i;i++){var it=bal*r;interest+=it;bal-=(pi-it);}
      var equity=loan-bal,costs=v('price')*v('annualCostsPct')/100*v('yearsStay'),trans=v('price')*0.06;
      var buyNet=interest+costs+trans-equity;
      return 'Renting for '+v('yearsStay')+' years: '+money(rentTotal)+'\\nBuying net cost (interest '+money(interest)+' + running costs '+money(costs)+' + transaction ~'+money(trans)+' − equity built '+money(equity)+'): '+money(buyNet)+'\\n'+(rentTotal>buyNet?'Buying is cheaper on these flat-price assumptions.':'Renting is cheaper on these flat-price assumptions.');},
    debtPayoff:function(){var res=amortize(v('balance'),v('apr'),v('payment'),0);
      if(!res)return 'That payment does not cover monthly interest — the debt would never clear. Increase the payment.';
      return 'Debt-free in '+res.months+' months ('+(res.months/12).toFixed(1)+' years)\\nTotal interest: '+money(res.interest)+'\\nTotal paid: '+money(v('balance')+res.interest);},
    creditCard:function(){var min=amortize(v('balance'),v('apr'),0,v('minPct'));
      var fixed=amortize(v('balance'),v('apr'),v('fixedPayment'),0);
      var s='Minimum payments only: '+(min?min.months+' months, '+money(min.interest)+' interest':'never clears');
      s+='\\nFixed '+money(v('fixedPayment'))+'/month: '+(fixed?fixed.months+' months, '+money(fixed.interest)+' interest':'does not cover interest');
      if(min&&fixed)s+='\\nFixed payment saves about '+money(min.interest-fixed.interest)+' and '+(min.months-fixed.months)+' months.';
      return s;},
    taxComparison:function(){var c=CITIES[Math.min(5,Math.max(0,Math.round(v('cityIndex'))))];
      var share=Math.round(c.save/c.net*100);
      var s=c.name+' — gross '+c.cur+fmt(c.gross)+' (verified 2026 computation)\\nTotal deductions: '+c.ded+'%\\nTake-home: '+c.cur+fmt(c.net)+'/month\\nRent: '+c.cur+fmt(c.rent)+'/month\\nMonthly savings: '+c.cur+fmt(c.save)+' ('+share+'% of net)';
      s+='\\n\\nAll flagship cities (deductions / net / savings share):';
      CITIES.forEach(function(x){s+='\\n'+x.name+': '+x.ded+'% / '+x.cur+fmt(x.net)+' / '+Math.round(x.save/x.net*100)+'% saved';});
      return s;},
    salaryCityFit:function(){var c=CITIES[Math.min(5,Math.max(0,Math.round(v('cityIndex'))))];
      var net=v('gross')*(1-c.ded/100)/12,rent=v('rentOverride')>0?v('rentOverride'):c.rent,left=net-rent;
      return c.name+' estimate at '+c.cur+fmt(v('gross'))+' gross\\nEstimated take-home: '+c.cur+fmt(net)+'/month ('+c.ded+'% verified effective deductions)\\nRent: '+c.cur+fmt(rent)+' ('+(net?Math.round(rent/net*100):0)+'% of net)\\nLeft after rent: '+c.cur+fmt(left)+'/month before everyday costs';},
    relocation:function(){var deposit=v('rent')*v('depositMonths');
      var total=deposit+v('rent')+v('flights')+v('shipping')+v('tempHousing')+v('setup');
      return 'Deposit: '+money(deposit)+'\\nFirst month rent: '+money(v('rent'))+'\\nFlights + shipping + temporary housing + setup: '+money(v('flights')+v('shipping')+v('tempHousing')+v('setup'))+'\\nTotal upfront move cost: '+money(total)+'\\nKeep an emergency cushion on top of this.';},
    currency:function(){var from=FX[Math.min(FX.length-1,Math.max(0,Math.round(v('fromIndex'))))],to=FX[Math.min(FX.length-1,Math.max(0,Math.round(v('toIndex'))))];
      var converted=v('amount')/from[1]*to[1],after=converted*(1-v('markupPct')/100);
      return fmt2(v('amount'))+' '+from[0]+' = '+fmt2(converted)+' '+to[0]+' at dated benchmark rates\\nBenchmark rate: 1 '+from[0]+' = '+(to[1]/from[1]).toFixed(4)+' '+to[0]+'\\nAfter a '+v('markupPct')+'% bank markup: '+fmt2(after)+' '+to[0]+' (markup keeps '+fmt2(converted-after)+' '+to[0]+')\\nBenchmark snapshot, not a live feed.';},
    education:function(){var total=v('tuition')*v('years')+v('monthlyLiving')*12*v('years')+v('oneTime');
      return 'Total degree cost: '+money(total)+'\\nTuition: '+money(v('tuition')*v('years'))+'\\nLiving: '+money(v('monthlyLiving')*12*v('years'))+'\\nOne-time: '+money(v('oneTime'))+'\\nSave '+money(total/Math.max(1,v('saveMonths')))+'/month for '+v('saveMonths')+' months to fund it.';},
    wedding:function(){var sub=v('guests')*v('perGuest')+v('venue')+v('other');
      var total=sub*(1+v('contingencyPct')/100);
      return 'Subtotal: '+money(sub)+'\\nWith '+v('contingencyPct')+'% contingency: '+money(total)+'\\nAll-in per guest: '+money(total/Math.max(1,v('guests')))+'\\nSave '+money(total/Math.max(1,v('saveMonths')))+'/month for '+v('saveMonths')+' months.';},
    freelance:function(){var revenue=v('targetIncome')/(1-v('taxPct')/100)/(1-v('expensesPct')/100);
      var hours=v('billableHours')*v('weeks'),rate=revenue/Math.max(1,hours);
      return 'Required revenue: '+money(revenue)+'\\nBillable hours a year: '+money(hours)+'\\nHourly rate needed: '+money2(rate)+'\\nDay rate (8h): '+money(rate*8);},
    tip:function(){var tip=v('bill')*v('tipPct')/100,total=v('bill')+tip;
      return 'Tip: '+money2(tip)+'\\nTotal: '+money2(total)+'\\nPer person ('+v('people')+' people): '+money2(total/Math.max(1,v('people')));}
  };
  function run(){var fn=F[form.getAttribute('data-formula')];if(fn)out.textContent=fn();}
  var curSel=document.getElementById('lw-currency');
  if(curSel){cur=FX[parseInt(curSel.value,10)||0];
    curSel.addEventListener('change',function(){
      var next=FX[parseInt(curSel.value,10)||0],ratio=next[1]/cur[1];cur=next;
      var inputs=form.querySelectorAll('[data-money]');
      for(var i=0;i<inputs.length;i++){var val=parseFloat(inputs[i].value)||0;
        inputs[i].value=next[1]>=50?Math.round(val*ratio):Math.round(val*ratio*100)/100;}
      var labels=form.querySelectorAll('[data-cur-label]');
      for(var j=0;j<labels.length;j++)labels[j].textContent=cur[0];
      run();
    });}
  var citySel=document.getElementById('f-cityIndex');
  if(citySel&&citySel.tagName==='SELECT'){citySel.addEventListener('change',function(){
    var c=CITIES[parseInt(citySel.value,10)||0],gross=document.getElementById('f-gross');
    if(gross)gross.value=c.gross;
    var spans=form.querySelectorAll('[data-city-cur]');
    for(var k=0;k<spans.length;k++)spans[k].textContent=c.cur.trim();
    run();
  });}
  form.addEventListener('input',run);form.addEventListener('change',run);run();
})();
`;

/** Currencies offered by every money calculator (dated Dec 2026 benchmark snapshot in CALC_JS). */
export const TOOL_CURRENCIES = [
  'USD', 'GBP', 'EUR', 'AED', 'CAD', 'AUD', 'SAR', 'INR',
  'JPY', 'KRW', 'CHF', 'SGD', 'NZD', 'ZAR', 'BRL', 'MXN',
] as const;

const CITY_OPTIONS = ['New York (USD $)', 'London (GBP £)', 'Dubai (AED)', 'Toronto (CAD CA$)', 'Sydney (AUD A$)', 'Berlin (EUR €)'];

/** Fields that hold money amounts — converted when the currency selector changes. */
const MONEY_FIELDS: Record<string, string[]> = {
  budget: ['income'],
  savingsGoal: ['goal', 'saved', 'monthly'],
  emergencyFund: ['expenses', 'current', 'monthly'],
  compound: ['principal', 'monthly'],
  retirement: ['currentSavings', 'monthly', 'desiredMonthly'],
  loanEmi: ['principal'],
  mortgage: ['price', 'annualTaxInsurance'],
  rentVsBuy: ['rent', 'price'],
  debtPayoff: ['balance', 'payment'],
  creditCard: ['balance', 'fixedPayment'],
  salaryCityFit: ['gross', 'rentOverride'],
  relocation: ['rent', 'flights', 'shipping', 'tempHousing', 'setup'],
  education: ['tuition', 'monthlyLiving', 'oneTime'],
  wedding: ['perGuest', 'venue', 'other'],
  freelance: ['targetIncome'],
  tip: ['bill'],
};

function relatedTools(tool: ToolDef): ToolDef[] {
  const same = TOOLS.filter((t) => t.slug !== tool.slug && t.section === tool.section);
  const rest = TOOLS.filter((t) => t.slug !== tool.slug && t.section !== tool.section);
  return [...same, ...rest].slice(0, 4);
}

export function createToolPages(baseUrl: string): SeoPage[] {
  return [createToolsHubPage(baseUrl), ...TOOLS.map((t) => createToolPage(baseUrl, t))];
}

function createToolsHubPage(baseUrl: string): SeoPage {
  const url = `${baseUrl}/tools`;
  const bySection = CONTENT_SECTIONS.map((s) => ({
    section: s,
    tools: TOOLS.filter((t) => t.section === s.slug),
  })).filter((g) => g.tools.length > 0);

  const body = `
    <div class="min-h-screen bg-[#F7F8F5]">
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <span class="text-[#102A2E] font-semibold">Tools &amp; Calculators</span>
        </nav>
        <header class="mb-8">
          <div class="inline-flex items-center space-x-2 px-3 py-1 bg-[#E8F3F1] border border-[#BCE1DC] text-xs font-semibold text-[#167D75] mb-3">
            <span>LivWorthy Tools</span><span>•</span><span>Every calculator on its own page, method shown</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">Money calculators for every section of your life</h1>
          <p class="mt-3 text-base text-[#60706D] max-w-3xl leading-relaxed">
            Finance is in everything, so the tools cover everything: budget, saving, debt, investing,
            retirement, rent versus buy, tax, relocation, education and freelance rates.
          </p>
          <p class="mt-3 text-base text-[#60706D] max-w-3xl leading-relaxed">
            Start with <a href="/salary-after-tax" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">salary after tax</a>,
            <a href="/salary-needed" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">salary needed</a> or
            <a href="/cost-of-living" class="text-[#167D75] font-medium underline decoration-[#BCE1DC] underline-offset-2">cost of living</a>.
            Every tool shows its formula and a worked example. Last updated ${UPDATED}.
          </p>
        </header>
        ${bySection
          .map(
            (g) => `
        <section class="mb-10">
          <h2 class="text-xl font-bold text-[#102A2E] mb-1"><a href="/${g.section.slug}" class="hover:text-[#167D75]">${escapeHtml(g.section.navLabel)}</a></h2>
          <p class="text-sm text-[#60706D] mb-4">${escapeHtml(g.section.description)}</p>
          <div class="lw-fluid-grid lw-fluid-grid--lg">
            ${g.tools
              .map(
                (t) => `
            <article class="bg-[#FFFFFF] border border-[#DCE3E0] p-5 hover:border-[#167D75] transition-colors">
              <h3 class="text-base font-bold text-[#102A2E]"><a href="/tools/${t.slug}" class="hover:text-[#167D75]">${escapeHtml(t.name)}</a></h3>
              <p class="text-sm text-[#60706D] leading-relaxed mt-1">${escapeHtml(t.description)}</p>
            </article>`,
              )
              .join('')}
          </div>
        </section>`,
          )
          .join('')}
        <section class="bg-[#FFFFFF] border border-[#DCE3E0] p-6">
          <h2 class="text-lg font-bold text-[#102A2E] mb-3">Also see</h2>
          <div class="flex flex-wrap gap-2 text-sm">
            ${linkBtn('/life-stages', 'Money by Life Stage')}
            ${linkBtn('/glossary', 'Finance Glossary')}
            ${linkBtn('/search', 'Search LivWorthy')}
            ${linkBtn('/methodology', 'How We Calculate')}
            ${linkBtn('/blog', 'Blog')}
          </div>
        </section>
      </main>
    </div>
    ${shareDownloadUi()}
  `;

  return {
    relativePath: 'tools/index.html',
    canonicalUrl: url,
    title: 'Money Calculators & Tools — Budget, Debt, Rent vs Buy, Tax | LivWorthy',
    description:
      'Free money calculators for every life section: budget, savings goal, emergency fund, compound interest, retirement, EMI, mortgage, rent vs buy, debt payoff, tax comparison, relocation, currency and more — formula and worked example on every page.',
    robots: 'index, follow',
    bodyContent: body,
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Tools & Calculators', item: url },
          ],
        },
        {
          '@type': 'CollectionPage',
          '@id': `${url}#collection`,
          name: 'LivWorthy Money Calculators & Tools',
          url,
          publisher: { '@id': `${baseUrl}/#organization` },
          hasPart: TOOLS.map((t) => ({
            '@type': 'WebApplication',
            name: t.name,
            url: `${baseUrl}/tools/${t.slug}`,
            applicationCategory: 'FinanceApplication',
          })),
        },
      ],
    },
    changefreq: 'weekly',
    priority: 0.9,
  };
}

const inputCls =
  'w-full border border-[#B9C6C2] px-3 py-2 text-base text-[#102A2E] bg-white focus:outline-none focus:border-[#167D75]';

function renderField(tool: ToolDef, fld: ToolDef['fields'][number]): string {
  const isMoney = (MONEY_FIELDS[tool.formula] ?? []).includes(fld.id);
  const cityCurrency = tool.formula === 'salaryCityFit' && isMoney;
  const suffix = cityCurrency
    ? ` <span class="text-[#60706D] font-medium">(<span data-city-cur>$</span>)</span>`
    : isMoney && tool.formula !== 'salaryCityFit'
      ? ` <span class="text-[#60706D] font-medium">(<span data-cur-label>USD</span>)</span>`
      : fld.suffix
        ? ` <span class="text-[#60706D] font-medium">(${escapeHtml(fld.suffix)})</span>`
        : '';
  const label = `<span class="block text-sm font-semibold text-[#102A2E] mb-1">${escapeHtml(fld.label)}${suffix}</span>`;
  if (fld.id === 'cityIndex' || fld.id === 'fromIndex' || fld.id === 'toIndex') {
    const options = fld.id === 'cityIndex' ? CITY_OPTIONS : [...TOOL_CURRENCIES];
    return `
              <label class="block">${label}
                <select id="f-${fld.id}" class="${inputCls}">
                  ${options.map((o, i) => `<option value="${i}"${i === fld.defaultValue ? ' selected' : ''}>${escapeHtml(o)}</option>`).join('')}
                </select>
              </label>`;
  }
  return `
              <label class="block">${label}
                <input id="f-${fld.id}" type="number" inputmode="decimal" value="${fld.defaultValue}" step="${fld.step ?? 1}" min="${fld.min ?? 0}"${isMoney && !cityCurrency ? ' data-money="1"' : ''}
                  class="${inputCls}" />
              </label>`;
}

/**
 * Follow-up chain (SEO 2027 audit, 19 Dec 2026): natural next questions
 * answered on the tool page itself, from the tool's own method, worked
 * example and explanation — no new figures.
 */
function toolFaq(tool: ToolDef): { question: string; answer: string }[] {
  // Nick, 22 Dec 2026: FAQ must not copy the main content (method,
  // worked example and explanation are already on the page above).
  return [
    {
      question: 'What should I enter if I am not sure of a number?',
      answer:
        'Use the real number from your payslip, bill or bank app if you can. If you are guessing, try a low guess and a high guess — if the answer still works both ways, your plan is safer.',
    },
    {
      question: 'What if my pay or bills change next month?',
      answer:
        'Just run the calculator again with the new numbers. The result updates straight away, so you can check your plan whenever something changes.',
    },
    {
      question: 'Is the result a promise?',
      answer:
        'No. The calculator only does the maths on the numbers you enter. If a number is a guess, the result is a guess too — it is a planning help, not a guarantee. Read [how we calculate](/methodology) and the [sources we used](/sources).',
    },
  ];
}

const stripMd = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

function createToolPage(baseUrl: string, tool: ToolDef): SeoPage {
  const url = `${baseUrl}/tools/${tool.slug}`;
  const section = CONTENT_SECTIONS.find((s) => s.slug === tool.section);
  const hasMoney = (MONEY_FIELDS[tool.formula] ?? []).length > 0;
  const currencyBar =
    hasMoney && tool.formula !== 'salaryCityFit'
      ? `<div class="flex flex-wrap items-center gap-3 mb-5 pb-5 border-b border-[#DCE3E0]">
              <label for="lw-currency" class="text-sm font-semibold text-[#102A2E]">Currency</label>
              <select id="lw-currency" class="border border-[#B9C6C2] px-3 py-2 text-base text-[#102A2E] bg-white focus:outline-none focus:border-[#167D75]">
                ${TOOL_CURRENCIES.map((c, i) => `<option value="${i}"${i === 0 ? ' selected' : ''}>${c}</option>`).join('')}
              </select>
              <span class="text-xs text-[#60706D]">Amounts convert using rates from December 2026. These are not live rates.</span>
            </div>`
      : '';
  const currencyNote =
    tool.formula === 'taxComparison' || tool.formula === 'salaryCityFit'
      ? `<p class="mt-4 text-xs text-[#60706D]">Currency follows the city you pick — verified tax and rent figures are in that city's own currency.</p>`
      : '';

  const body = `
    <div class="min-h-screen bg-[#F7F8F5]">
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-[#60706D] mb-6">
          <a href="/" class="hover:text-[#167D75]">Home</a> /
          <a href="/tools" class="hover:text-[#167D75]">Tools</a> /
          <a href="/${tool.section}" class="hover:text-[#167D75]">${escapeHtml(tool.sectionLabel)}</a> /
          <span class="text-[#102A2E] font-semibold">${escapeHtml(tool.name)}</span>
        </nav>
        <header class="mb-8">
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="inline-flex items-center px-3 py-1 bg-[#E8F3F1] border border-[#BCE1DC] text-xs font-semibold text-[#167D75]">${escapeHtml(tool.sectionLabel)}</span>
            <span class="text-xs text-[#60706D]">By LivWorthy • Last updated ${UPDATED} • Formula shown below</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] tracking-tight">${escapeHtml(tool.name)}</h1>
          <p class="mt-3 text-base text-[#60706D] leading-relaxed max-w-3xl">${escapeHtml(tool.description)}</p>
        </header>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div class="lg:col-span-2 min-w-0">
        <nav aria-label="On this page" class="bg-[#FFFFFF] border border-[#DCE3E0] border-l-4 border-l-[#167D75] px-4 py-3 mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span class="text-[11px] font-bold tracking-wide uppercase text-[#167D75]">On this page</span>
          <a href="#calculator" class="text-sm font-medium text-[#102A2E] hover:text-[#167D75]">The calculator</a>
          <a href="#how-it-works" class="text-sm font-medium text-[#102A2E] hover:text-[#167D75]">How it works</a>
          <a href="#also-see" class="text-sm font-medium text-[#102A2E] hover:text-[#167D75]">Guides behind these numbers</a>
          <a href="#related-calculators" class="text-sm font-medium text-[#102A2E] hover:text-[#167D75]">Related calculators</a>
        </nav>

        <section id="calculator" aria-label="Calculator" class="bg-[#FFFFFF] border border-[#DCE3E0] p-5 mb-8">
          <form id="lw-tool-form" data-formula="${tool.formula}">
            ${currencyBar}
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              ${tool.fields.map((fld) => renderField(tool, fld)).join('')}
            </div>
            ${currencyNote}
          </form>
          <div class="mt-5 bg-[#102A2E] text-white p-5">
            <div class="text-[11px] font-bold tracking-wide uppercase text-[#BCE1DC] mb-2">Your result</div>
            <div class="h-1.5 bg-[#1B3A3F] mb-3 overflow-hidden"><div id="lw-result-bar" class="h-full w-full bg-[#167D75] origin-left" style="transform:scaleX(1)"></div></div>
            <div id="lw-tool-result" data-lw-result class="text-base font-semibold leading-relaxed whitespace-pre-line">Calculating…</div>
          </div>
          <p class="mt-3 text-xs text-[#60706D]">On mobile, use the SHARE button on the side to send this page.</p>
        </section>

        <section id="how-it-works" class="mb-10">
          <h2 class="text-2xl font-bold text-[#102A2E] mb-3">How this calculator works</h2>
          ${splitParagraph(tool.method).map((para) => `<p class="text-[15px] text-[#334D4A] leading-relaxed mb-3">${renderInline(para)}</p>`).join('')}
          ${splitParagraph(tool.example).map((para) => `<p class="text-[15px] text-[#334D4A] leading-relaxed mb-3">${renderInline(para)}</p>`).join('')}
          ${tool.explain.flatMap(splitParagraph).map((para) => `<p class="text-[15px] text-[#334D4A] leading-relaxed mb-3">${renderInline(para)}</p>`).join('')}
        </section>

        <section id="faq" class="mb-10">
          <h2 class="text-2xl font-bold text-[#102A2E] mb-3">Frequently asked questions</h2>
          ${renderFaqAccordion(
            toolFaq(tool).map((f) => ({
              questionHtml: escapeHtml(f.question),
              answerHtml: splitParagraph(f.answer).map((p) => `<p class="text-[15px] text-[#334D4A] leading-relaxed mb-2">${renderInline(p)}</p>`).join(''),
            })),
            'faq',
          )}
        </section>

        <section id="also-see" class="bg-[#FFFFFF] border border-[#DCE3E0] p-6 mb-10">
          <h2 class="text-lg font-bold text-[#102A2E] mb-1">Also see — guides behind these numbers</h2>
          <p class="text-sm text-[#60706D] mb-4">Also see: the ${escapeHtml(tool.sectionLabel)} guides and related pages that explain the inputs.</p>
          <div class="flex flex-wrap gap-2 text-sm">
            ${tool.relatedGuides.map((g, i) => linkBtn(g.href, g.label, i === 0)).join('')}
            ${section ? linkBtn(`/${section.slug}`, `All ${section.navLabel} guides`) : ''}
          </div>
        </section>
        </div>

        <aside class="space-y-6 min-w-0">
          <section id="related-calculators" class="bg-[#FFFFFF] border border-[#DCE3E0]">
            <h2 class="bg-[#102A2E] text-white text-xs font-bold tracking-wide uppercase px-5 py-3">Related tools</h2>
            <div>
              ${relatedTools(tool)
                .map(
                  (t) => `
              <a href="/tools/${t.slug}" class="block px-5 py-4 border-b border-[#DCE3E0] hover:bg-[#F7F8F5]">
                <span class="block text-sm font-bold text-[#102A2E]">${escapeHtml(t.name)}</span>
                <span class="block text-xs text-[#60706D] mt-1 leading-relaxed">${escapeHtml(t.description)}</span>
              </a>`,
                )
                .join('')}
            </div>
            <p class="px-5 py-4 text-sm"><a href="/tools" class="text-[#167D75] font-semibold hover:underline">All LivWorthy calculators →</a></p>
          </section>

          <section class="bg-[#FFFFFF] border border-[#DCE3E0]">
            <h2 class="bg-[#167D75] text-white text-xs font-bold tracking-wide uppercase px-5 py-3">Related guides</h2>
            <div>
              ${tool.relatedGuides
                .map(
                  (g) => `
              <a href="${g.href}" class="block px-5 py-4 border-b border-[#DCE3E0] hover:bg-[#F7F8F5]">
                <span class="block text-sm font-bold text-[#102A2E]">${escapeHtml(g.label)}</span>
              </a>`,
                )
                .join('')}
            </div>
          </section>

          <section class="bg-[#FFFFFF] border border-[#DCE3E0]">
            <h2 class="bg-[#0D524D] text-white text-xs font-bold tracking-wide uppercase px-5 py-3">City pages</h2>
            <div>
              <a href="/guides/nyc-100k" class="block px-5 py-4 border-b border-[#DCE3E0] hover:bg-[#F7F8F5]"><span class="block text-sm font-bold text-[#102A2E]">New York salary &amp; cost guide</span><span class="block text-xs text-[#60706D] mt-1">Take-home, rent and savings in NYC.</span></a>
              <a href="/guides/london-75k" class="block px-5 py-4 border-b border-[#DCE3E0] hover:bg-[#F7F8F5]"><span class="block text-sm font-bold text-[#102A2E]">London salary &amp; cost guide</span><span class="block text-xs text-[#60706D] mt-1">What a London salary really leaves you.</span></a>
              <a href="/guides/berlin-80k" class="block px-5 py-4 border-b border-[#DCE3E0] hover:bg-[#F7F8F5]"><span class="block text-sm font-bold text-[#102A2E]">Berlin salary &amp; cost guide</span><span class="block text-xs text-[#60706D] mt-1">Lower rent, higher tax — the full picture.</span></a>
              <a href="/guides/dubai-300k" class="block px-5 py-4 hover:bg-[#F7F8F5]"><span class="block text-sm font-bold text-[#102A2E]">Dubai salary &amp; cost guide</span><span class="block text-xs text-[#60706D] mt-1">Zero tax, and what rent takes back.</span></a>
            </div>
          </section>

          <section class="bg-[#DDF2EC] border border-[#BCE1DC] p-5">
            <p class="text-sm text-[#102A2E] leading-relaxed"><strong>How we verify:</strong> every figure on this page links to its source, carries its year, and is checked against official statistics. See our <a href="/methodology" class="text-[#167D75] font-semibold hover:underline">Methodology</a> and <a href="/editorial-policy" class="text-[#167D75] font-semibold hover:underline">Editorial Policy</a>.</p>
          </section>
        </aside>
        </div>

        <section class="mt-12 mb-10">
          <div class="flex items-end justify-between gap-4 border-b-2 border-[#102A2E] pb-3">
            <h2 class="text-xl sm:text-2xl font-extrabold text-[#102A2E] tracking-tight">You may also <span class="text-[#167D75]">like</span></h2>
          </div>
          <p class="text-sm text-[#60706D] mt-3">Keep exploring — related pages picked for this topic.</p>
          <div class="lw-fluid-grid mt-5">
            ${tool.relatedGuides
              .slice(0, 3)
              .map(
                (g) => `
            <article class="bg-[#FFFFFF] border border-[#DCE3E0] p-5 hover:border-[#167D75] transition-colors">
              <span class="text-[11px] font-bold text-[#167D75] uppercase tracking-wider">${escapeHtml(tool.sectionLabel)}</span>
              <h3 class="text-base font-bold text-[#102A2E] mt-1 leading-snug"><a href="${g.href}" class="hover:text-[#167D75]">${escapeHtml(g.label)}</a></h3><p class="text-xs text-[#60706D] mt-2 leading-relaxed">Verified figures, worked example and the steps behind the numbers.</p><a href="${g.href}" class="inline-block mt-3 text-xs font-bold text-[#167D75] hover:underline">Read guide →</a>
            </article>`,
              )
              .join('')}
          </div>
        </section>

        <footer class="pt-6 border-t border-[#DCE3E0] flex flex-wrap gap-4 text-xs font-semibold text-[#0D524D]">
          <a href="/methodology" class="hover:underline">How we calculate →</a>
          <a href="/sources" class="hover:underline">Sources we used →</a>
          <a href="/editorial-policy" class="hover:underline">How we check our work →</a>
          <a href="/glossary" class="hover:underline">Finance Glossary →</a>
        </footer>
      </main>
    </div>
    <script>${CALC_JS}</script>
    ${shareDownloadUi()}
  `;

  return {
    relativePath: `tools/${tool.slug}/index.html`,
    canonicalUrl: url,
    title: `${tool.name} — Free, Formula Shown | LivWorthy`,
    description: tool.description,
    robots: 'index, follow',
    bodyContent: body,
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Tools', item: `${baseUrl}/tools` },
            { '@type': 'ListItem', position: 3, name: tool.name, item: url },
          ],
        },
        {
          '@type': 'WebApplication',
          '@id': `${url}#app`,
          name: tool.name,
          description: tool.description,
          url,
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'Web',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          publisher: { '@id': `${baseUrl}/#organization` },
        },
        {
          '@type': 'FAQPage',
          mainEntity: toolFaq(tool).map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: stripMd(f.answer) },
          })),
        },
      ],
    },
    changefreq: 'monthly',
    priority: 0.8,
  };
}
