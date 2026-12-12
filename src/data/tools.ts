/**
 * LivWorthy calculator tools registry (user decision, 12 Dec 2026: tools
 * expand alongside the content sections; every tool on its own page,
 * interlinked with its section, guides and related tools).
 *
 * Pages are rendered by scripts/tool-pages.ts: /tools hub + /tools/<slug>.
 * Every tool page carries: the calculator, a worked example, a
 * formula/method source note, explanatory content, and related
 * tools/guides recommendations. No thin tool pages.
 *
 * Rules: verified figures only with year labels; user-entered assumptions
 * (returns, rates) are labelled as assumptions, never promises; clean
 * straight layout, no circle/round elements.
 */

export interface ToolField {
  id: string;
  label: string;
  defaultValue: number;
  step?: number;
  min?: number;
  suffix?: string;
}

export interface ToolDef {
  slug: string;
  name: string;
  /** Related content section slug. */
  section: string;
  sectionLabel: string;
  description: string;
  /** Formula key implemented in scripts/tool-pages.ts. */
  formula: string;
  fields: ToolField[];
  /** Formula / method source note shown on the page. */
  method: string;
  /** Worked example with known-answer numbers (also used to verify JS). */
  example: string;
  /** Explanatory paragraphs (internal links as [anchor](/path)). */
  explain: string[];
  relatedGuides: { label: string; href: string }[];
}

const f = (
  id: string,
  label: string,
  defaultValue: number,
  suffix = '',
  step = 1,
): ToolField => ({ id, label, defaultValue, suffix, step, min: 0 });

export const TOOLS: ToolDef[] = [
  {
    slug: 'budget-calculator',
    name: 'Budget Calculator',
    section: 'budgeting',
    sectionLabel: 'Everyday Money',
    description:
      'Split your monthly take-home pay with the 50/30/20 rule or your own percentages — needs, wants and savings in real money, not percentages.',
    formula: 'budget',
    fields: [
      f('income', 'Monthly take-home pay', 5894),
      f('needsPct', 'Needs', 50, '%'),
      f('wantsPct', 'Wants', 30, '%'),
    ],
    method:
      'Method: needs = income × needs%, wants = income × wants%, savings = the remainder. The 50/30/20 split is a starting rule of thumb, not a law — adjust the percentages to your city. Budget on net pay, never gross: check yours with the [salary after tax calculator](/salary-after-tax).',
    example:
      'Worked example: on $5,894 a month take-home (a $100,000 New York salary in our verified 2026 computation), 50/30/20 gives $2,947 needs, $1,768 wants and $1,179 savings. New York rent alone at $2,655 eats most of the needs bucket — which is exactly why the percentages must bend to your city.',
    explain: [
      'A budget built on gross salary fails before it starts. The number that matters is take-home pay, and in expensive cities rent can take 45% of it before food or transport enter the picture. Our [budgeting guide](/budgeting/how-to-make-a-budget-that-works-2027) tests the 50/30/20 rule against real flagship-city rents and shows how to rebalance it honestly.',
      'Use this calculator with your real net pay, then compare the needs bucket against your actual rent from our [rent guides](/rent). If needs overflow, the fix is rarely willpower — it is housing, city, or income, and our [salary vs city guides](/salary-vs-city) price those options.',
    ],
    relatedGuides: [
      { label: 'How to make a budget that works in 2027', href: '/budgeting/how-to-make-a-budget-that-works-2027' },
      { label: 'Salary After Tax Calculator', href: '/salary-after-tax' },
      { label: 'Rent & Housing guides', href: '/rent' },
    ],
  },
  {
    slug: 'savings-goal-calculator',
    name: 'Savings Goal Calculator',
    section: 'saving',
    sectionLabel: 'Saving',
    description:
      'How long to reach a savings goal from what you have and what you save monthly — with an optional return assumption you control.',
    formula: 'savingsGoal',
    fields: [
      f('goal', 'Savings goal', 20000),
      f('saved', 'Already saved', 2000),
      f('monthly', 'Monthly saving', 650),
      f('annualReturn', 'Assumed annual return (your assumption)', 0, '%', 0.1),
    ],
    method:
      'Method: month-by-month balance = balance × (1 + annual return ÷ 12) + monthly saving, until the goal is reached. Any return you enter is your assumption, not a promise — set it to 0% for a cash-savings plan.',
    example:
      'Worked example: a $20,000 goal with $2,000 saved and $650 a month at 0% return takes 28 months ($2,000 + 28 × $650 = $20,200). At a 4% assumed return it takes about 27 months — the monthly habit does almost all the work.',
    explain: [
      'Most savings goals are won by the monthly amount, not by returns. That is good news: the monthly amount is the part you control, and it depends heavily on your city — verified monthly savings on flagship salaries range from about $1,650 in New York to €2,066 in Berlin. See how fast your city lets you save in our [saving guides](/saving).',
      'Before a big goal, build the emergency cushion first so one bad month does not raid the goal. The [emergency fund calculator](/tools/emergency-fund-calculator) sizes that cushion, and our [emergency fund guide](/saving/emergency-fund-how-much-do-you-need-2027) shows build times city by city.',
    ],
    relatedGuides: [
      { label: 'Emergency fund: how much you need in 2027', href: '/saving/emergency-fund-how-much-do-you-need-2027' },
      { label: 'Emergency Fund Calculator', href: '/tools/emergency-fund-calculator' },
      { label: 'Budget Calculator', href: '/tools/budget-calculator' },
    ],
  },
  {
    slug: 'emergency-fund-calculator',
    name: 'Emergency Fund Calculator',
    section: 'saving',
    sectionLabel: 'Saving',
    description:
      'Size your emergency fund from your real monthly expenses and see how many months your current saving needs to build it.',
    formula: 'emergencyFund',
    fields: [
      f('expenses', 'Essential monthly expenses', 4200),
      f('months', 'Months of cover', 4),
      f('current', 'Current emergency savings', 3000),
      f('monthly', 'Monthly saving toward it', 650),
    ],
    method:
      'Method: target = essential monthly expenses × months of cover. Gap = target − current savings. Months to build = gap ÷ monthly saving, rounded up. Three months suits stable dual incomes; six suits single, freelance or variable incomes.',
    example:
      'Worked example: $4,200 of essential expenses with 4 months of cover needs a $16,800 fund. With $3,000 saved and $650 a month going in, the remaining $13,800 takes 22 months to build.',
    explain: [
      'An emergency fund is sized from expenses, not income — and expenses are a city story. Rent is usually the biggest essential, which is why the same job needs a bigger cushion in New York than in Berlin. Our [emergency fund guide](/saving/emergency-fund-how-much-do-you-need-2027) runs the build-time math on verified flagship salaries.',
      'Keep the fund boring and reachable: instant-access savings, not investments you might have to sell in a bad month. Once it is built, redirect the same monthly amount to your next goal with the [savings goal calculator](/tools/savings-goal-calculator).',
    ],
    relatedGuides: [
      { label: 'Emergency fund: how much you need in 2027', href: '/saving/emergency-fund-how-much-do-you-need-2027' },
      { label: 'Savings Goal Calculator', href: '/tools/savings-goal-calculator' },
      { label: 'Everyday Money guides', href: '/budgeting' },
    ],
  },
  {
    slug: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    section: 'investing',
    sectionLabel: 'Investing Basics',
    description:
      'See how regular monthly investing grows under a return assumption you set — education framing, with contributions and growth shown separately.',
    formula: 'compound',
    fields: [
      f('principal', 'Starting amount', 5000),
      f('monthly', 'Monthly contribution', 500),
      f('annualReturn', 'Assumed annual return (your assumption)', 6, '%', 0.1),
      f('years', 'Years', 20),
    ],
    method:
      'Method: future value = principal × (1 + r)^n + monthly × [((1 + r)^n − 1) ÷ r], where r is the monthly rate from your assumed annual return and n is months. The return is your assumption for education only — markets do not promise any rate, and past performance does not guarantee future results.',
    example:
      'Worked example: $5,000 starting, $500 a month, 6% assumed annual return, 20 years. Contributions total $125,000 and the assumed growth adds about $123,000, for roughly $248,000. Change the assumption to 0% and the answer is exactly the $125,000 you put in — that gap is the assumption, not a guarantee.',
    explain: [
      'Compounding rewards time and consistency far more than cleverness. The honest inputs are the ones you control: how much you contribute and how long you leave it alone. Our [investing basics guide](/investing/investing-basics-from-your-salary-2027) covers the safe order — emergency fund, employer match, then diversified low-fee investing.',
      'Fees and taxes quietly shrink whatever growth markets give, and inflation shrinks what the final number buys. Use this calculator to understand the shape of growth, not to predict a balance, and check how much your salary actually leaves to invest in our [salary vs city guides](/salary-vs-city).',
    ],
    relatedGuides: [
      { label: 'Investing basics from your salary in 2027', href: '/investing/investing-basics-from-your-salary-2027' },
      { label: 'Retirement Calculator', href: '/tools/retirement-calculator' },
      { label: 'Saving guides', href: '/saving' },
    ],
  },
  {
    slug: 'retirement-calculator',
    name: 'Retirement Calculator',
    section: 'retirement',
    sectionLabel: 'Retirement',
    description:
      'How much you may need at retirement for a target monthly income, what your current saving builds, and the monthly amount that closes the gap.',
    formula: 'retirement',
    fields: [
      f('currentAge', 'Current age', 35),
      f('retireAge', 'Retirement age', 65),
      f('currentSavings', 'Current retirement savings', 40000),
      f('monthly', 'Monthly saving', 800),
      f('annualReturn', 'Assumed annual return (your assumption)', 6, '%', 0.1),
      f('desiredMonthly', 'Desired monthly income in retirement', 3500),
      f('retireYears', 'Years in retirement to fund', 25),
    ],
    method:
      'Method: projected savings compound current savings plus monthly contributions at your assumed return until retirement age. Needed at retirement is the present value of your desired monthly income over your retirement years at the same assumed return. Returns are your assumption, not a promise; inflation, taxes and pension income are not included — add pension income by reducing the desired amount.',
    example:
      'Worked example: age 35 to 65, $40,000 saved, $800 a month, 6% assumed return builds roughly $1,044,000. Funding $3,500 a month for 25 years at the same assumption needs roughly $543,000 at retirement — a surplus on these assumptions, which is exactly why you should also test 3% and 0%.',
    explain: [
      'Retirement math has two levers you control — how much you save monthly and how many years it compounds — and one you do not: market returns. Our [retirement guide](/retirement/retire-where-your-salary-stretches-2027) compares the monthly savings engine itself across flagship cities, from about $1,650 in New York to AED 9,108 in Dubai on verified salaries.',
      'Pensions change the target: employer contributions paid on top of salary, like Australia’s 12% superannuation, and state pensions all reduce what your own savings must fund. Read the [retirement and pension guides](/retirement) before treating any single number as your plan.',
    ],
    relatedGuides: [
      { label: 'Retire where your salary stretches in 2027', href: '/retirement/retire-where-your-salary-stretches-2027' },
      { label: 'Compound Interest Calculator', href: '/tools/compound-interest-calculator' },
      { label: 'Investing Basics guides', href: '/investing' },
    ],
  },
  {
    slug: 'loan-emi-calculator',
    name: 'Loan / EMI Calculator',
    section: 'debt',
    sectionLabel: 'Debt & Credit',
    description:
      'Monthly EMI, total interest and total cost for any loan — see what borrowing really costs before you sign.',
    formula: 'loanEmi',
    fields: [
      f('principal', 'Loan amount', 25000),
      f('annualRate', 'Annual interest rate', 9, '%', 0.1),
      f('years', 'Term', 5, 'years', 0.5),
    ],
    method:
      'Method: EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where r is the monthly rate and n the number of monthly payments — the standard amortizing-loan formula. Fees are not included; add them to the loan amount for a truer cost.',
    example:
      'Worked example: $25,000 over 5 years at 9% annual interest costs about $519 a month. Total payments are about $31,140, so the borrowing itself costs roughly $6,140 in interest.',
    explain: [
      'The EMI is the number lenders advertise; the total interest is the number that matters. A longer term always lowers the monthly payment and always raises the total cost. Our [debt cost guide](/debt/how-much-does-debt-really-cost-2027) puts current card and loan rates next to real monthly savings capacity.',
      'Before borrowing, compare the EMI against what your salary actually leaves each month — on a $100,000 New York salary that is roughly $1,650 after rent and essentials in our verified 2026 basket. If the EMI eats most of it, the loan is too big, whatever the bank approves.',
    ],
    relatedGuides: [
      { label: 'How much does debt really cost in 2027?', href: '/debt/how-much-does-debt-really-cost-2027' },
      { label: 'Debt Payoff Calculator', href: '/tools/debt-payoff-calculator' },
      { label: 'Mortgage Calculator', href: '/tools/mortgage-calculator' },
    ],
  },
  {
    slug: 'mortgage-calculator',
    name: 'Mortgage Calculator',
    section: 'rent',
    sectionLabel: 'Rent & Housing',
    description:
      'Monthly mortgage payment including deposit, interest, property tax and insurance — the full cost of buying, not just the loan.',
    formula: 'mortgage',
    fields: [
      f('price', 'Home price', 450000),
      f('depositPct', 'Deposit', 20, '%'),
      f('annualRate', 'Annual mortgage rate', 6.5, '%', 0.1),
      f('years', 'Term', 30, 'years'),
      f('annualTaxInsurance', 'Annual property tax + insurance', 5400),
    ],
    method:
      'Method: loan = price × (1 − deposit%). Monthly principal-and-interest uses the standard amortizing formula; monthly tax and insurance is the annual figure divided by 12. Maintenance, HOA fees and closing costs are extra — budget roughly 1% of price a year for maintenance as a planning rule.',
    example:
      'Worked example: a $450,000 home with 20% deposit borrows $360,000. At 6.5% over 30 years, principal and interest are about $2,275 a month; adding $5,400 a year of tax and insurance ($450 a month) gives roughly $2,725 a month all-in before maintenance.',
    explain: [
      'Compare that all-in figure with rent for a similar home, not with the loan payment alone. In our flagship cities, verified one-bedroom rents run from €854 a month in Berlin to $2,655 in New York — the buy decision flips completely depending on which side of that range you live. Our [rent guides](/rent) price the renting side properly.',
      'Then run the head-to-head in the [rent vs buy calculator](/tools/rent-vs-buy-calculator), including how long you will actually stay. Buying usually needs years to beat renting once transaction costs are counted.',
    ],
    relatedGuides: [
      { label: 'How much rent can you afford in 2027?', href: '/rent/how-much-rent-can-you-afford-2027' },
      { label: 'Rent vs Buy Calculator', href: '/tools/rent-vs-buy-calculator' },
      { label: 'Loan / EMI Calculator', href: '/tools/loan-emi-calculator' },
    ],
  },
  {
    slug: 'rent-vs-buy-calculator',
    name: 'Rent vs Buy Calculator',
    section: 'rent',
    sectionLabel: 'Rent & Housing',
    description:
      'Renting versus buying over the years you will actually stay — total rent paid against interest, tax, insurance, maintenance and equity built.',
    formula: 'rentVsBuy',
    fields: [
      f('rent', 'Monthly rent for a similar home', 2200),
      f('price', 'Home price', 450000),
      f('depositPct', 'Deposit', 20, '%'),
      f('annualRate', 'Annual mortgage rate', 6.5, '%', 0.1),
      f('yearsStay', 'Years you will stay', 7),
      f('annualCostsPct', 'Annual tax, insurance, maintenance', 2, '% of price', 0.1),
    ],
    method:
      'Method: renting cost = monthly rent × months stayed (rent held flat — add your own inflation view by raising the rent input). Buying net cost = interest paid over the stay + annual costs × years + an assumed 6% round-trip transaction cost on price, minus equity built through principal repayment. Home price change is assumed 0% — deliberately conservative; appreciation is speculation, not a plan.',
    example:
      'Worked example: renting at $2,200 for 7 years costs $184,800. Buying a $450,000 home with 20% deposit at 6.5% builds roughly $35,000 of equity in 7 years but pays about $157,000 of interest plus costs — on these flat-price assumptions renting is cheaper over 7 years, and buying needs a longer stay or price growth to win.',
    explain: [
      'The stay length is the decision. Transaction costs and early-years interest punish short stays; equity and rent inflation reward long ones. Our [rent and housing guides](/rent) show how the rent side differs by city — a €854 Berlin rent and a $2,655 New York rent produce opposite answers on similar salaries.',
      'Also count what the deposit could have done elsewhere and whether buying locks you out of a better job in another city. The [salary vs city guides](/salary-vs-city) price that flexibility.',
    ],
    relatedGuides: [
      { label: 'Cheapest big cities to rent in 2027', href: '/rent/cheapest-big-cities-to-rent-2027' },
      { label: 'Mortgage Calculator', href: '/tools/mortgage-calculator' },
      { label: 'Salary vs City guides', href: '/salary-vs-city' },
    ],
  },
  {
    slug: 'debt-payoff-calculator',
    name: 'Debt Payoff Calculator',
    section: 'debt',
    sectionLabel: 'Debt & Credit',
    description:
      'How long a fixed monthly payment needs to clear a balance, and how much interest it costs on the way.',
    formula: 'debtPayoff',
    fields: [
      f('balance', 'Debt balance', 8000),
      f('apr', 'APR', 22, '%', 0.1),
      f('payment', 'Monthly payment', 300),
    ],
    method:
      'Method: month-by-month amortization — interest = balance × APR ÷ 12, principal = payment − interest — until the balance reaches zero. If the payment does not cover monthly interest, the debt never clears and the calculator says so.',
    example:
      'Worked example: $8,000 at 22% APR with $300 a month clears in about 37 months and costs roughly $3,083 in interest. Raising the payment to $400 clears it in about 26 months and saves roughly $1,026 of that interest.',
    explain: [
      'The payment size is the lever: small increases early cut months and interest disproportionately, because every extra dollar is principal that stops generating interest. Our [debt guide](/debt/how-much-does-debt-really-cost-2027) compares current borrowing rates with real savings capacity.',
      'Size the payment from your actual monthly surplus, not optimism. Check what your salary leaves after rent in our [salary vs city guides](/salary-vs-city), then automate the payment for payday.',
    ],
    relatedGuides: [
      { label: 'How much does debt really cost in 2027?', href: '/debt/how-much-does-debt-really-cost-2027' },
      { label: 'Credit Card Payoff Calculator', href: '/tools/credit-card-payoff-calculator' },
      { label: 'Budget Calculator', href: '/tools/budget-calculator' },
    ],
  },
  {
    slug: 'credit-card-payoff-calculator',
    name: 'Credit Card Payoff Calculator',
    section: 'debt',
    sectionLabel: 'Debt & Credit',
    description:
      'Minimum payments versus a fixed payment: how long each takes to clear a card balance and what the minimum-payment trap costs.',
    formula: 'creditCard',
    fields: [
      f('balance', 'Card balance', 6000),
      f('apr', 'APR', 24, '%', 0.1),
      f('minPct', 'Minimum payment', 3, '% of balance', 0.5),
      f('fixedPayment', 'Fixed monthly payment to compare', 250),
    ],
    method:
      'Method: month-by-month amortization. Minimum payment is the greater of your chosen percentage of the balance or $25. The fixed-payment path pays the same amount every month. Interest accrues monthly at APR ÷ 12; no new spending is assumed.',
    example:
      'Worked example: $6,000 at 24% APR paying only a 3% minimum (with a $25 floor) takes about 241 months — roughly 20 years — and about $10,301 of interest. A fixed $250 a month clears the same balance in about 34 months with roughly $2,256 of interest.',
    explain: [
      'Minimum payments are designed to keep you in debt profitably — the payment shrinks as the balance falls, stretching the term for years. Freezing the payment at today’s minimum, or a little above, is the single cheapest upgrade most cardholders can make.',
      'Our [debt and credit guides](/debt) cover current rates and credit-score basics. If the fixed payment does not fit your month, the [budget calculator](/tools/budget-calculator) shows where it can come from.',
    ],
    relatedGuides: [
      { label: 'Debt, Loans & Credit guides', href: '/debt' },
      { label: 'Debt Payoff Calculator', href: '/tools/debt-payoff-calculator' },
      { label: 'Everyday Money guides', href: '/budgeting' },
    ],
  },
  {
    slug: 'tax-comparison-tool',
    name: 'Tax Comparison Tool',
    section: 'tax',
    sectionLabel: 'Tax Comparisons',
    description:
      'Compare total deductions, take-home pay, rent and savings across New York, London, Dubai, Toronto, Sydney and Berlin on verified flagship salaries.',
    formula: 'taxComparison',
    fields: [f('cityIndex', 'City (0 NYC, 1 London, 2 Dubai, 3 Toronto, 4 Sydney, 5 Berlin)', 0, '', 1)],
    method:
      'Method: verified 2026 statutory computations for flagship salaries (NYC $100,000: 29.3% deductions, $5,894/mo net; London £75,000: 27.9%, £4,505; Dubai AED 300,000: 0%, AED 25,000; Toronto CA$100,000: 25.8%, CA$6,184; Sydney A$120,000: 24.1%, A$7,590; Berlin €80,000: 39.9%, €4,004), with sourced 2026 rents. Framed for 2027 planning; rates can change. For your exact salary use the [salary after tax calculator](/salary-after-tax).',
    example:
      'Worked example: Berlin deducts the most at 39.9% yet saves about 52% of net pay (€2,066 of €4,004) thanks to €854 warm rent, while New York deducts 29.3% and saves about 28% — lowest tax is not most kept.',
    explain: [
      'Tax comparisons that stop at the rate mislead movers. Rent and what deductions buy — health cover, pension — decide the real ranking, which is why our [tax comparison guide](/tax/lowest-income-tax-countries-2027-what-you-keep) ranks both ways.',
      'Expat breaks can rewrite the answer again: the Netherlands 30% ruling is worth about €912 a month on a €75,000 Amsterdam salary in 2026 figures. See the [expat tax breaks guide](/tax/expat-tax-breaks-2027-30-percent-ruling) for eligibility fine print.',
    ],
    relatedGuides: [
      { label: 'Lowest income tax countries in 2027, ranked by what you keep', href: '/tax/lowest-income-tax-countries-2027-what-you-keep' },
      { label: 'Salary After Tax Calculator', href: '/salary-after-tax' },
      { label: 'Tax Comparisons guides', href: '/tax' },
    ],
  },
  {
    slug: 'salary-vs-city-fit',
    name: 'Salary-vs-City Fit Tool',
    section: 'salary-vs-city',
    sectionLabel: 'Salary vs City',
    description:
      'Enter a gross salary in a flagship city and see estimated take-home, rent and what is left — using verified effective deduction rates.',
    formula: 'salaryCityFit',
    fields: [
      f('cityIndex', 'City (0 NYC, 1 London, 2 Dubai, 3 Toronto, 4 Sydney, 5 Berlin)', 0, '', 1),
      f('gross', 'Gross annual salary (local currency)', 100000),
      f('rentOverride', 'Monthly rent override (0 = verified city rent)', 0),
    ],
    method:
      'Method: estimated net = gross × (1 − verified flagship effective deduction rate) ÷ 12, minus rent. Effective rates from verified 2026 computations (NYC 29.3%, London 27.9%, Dubai 0%, Toronto 25.8%, Sydney 24.1%, Berlin 39.9%) and sourced 2026 rents (NYC $2,655; London £1,774 ONS Oct 2026; Dubai AED 7,292 Ejari median; Toronto CA$2,382 TRREB Q3 2026; Sydney A$3,033 NSW Apr–Jun 2026; Berlin €854 Q3 2026). An estimate for fit-checking — exact figures need the [salary after tax calculator](/salary-after-tax).',
    example:
      'Worked example: $100,000 in New York estimates $5,894 a month net; minus $2,655 rent leaves $3,239 before everyday costs, and roughly $1,650 a month reaches savings in our verified basket.',
    explain: [
      'Fit is a share, not a salary: what percentage of take-home survives rent decides whether an offer improves your life. Our [same-paycheck ranking](/salary-vs-city/same-salary-6-cities-ranked-by-savings-2027) shows Berlin keeping the largest share despite the highest deductions.',
      'Working backwards — what gross salary a city demands — is covered in [what salary you need in each city](/salary-vs-city/what-salary-do-you-need-in-each-city-2027) and the [salary needed calculator](/salary-needed).',
    ],
    relatedGuides: [
      { label: 'What salary do you need in each city in 2027?', href: '/salary-vs-city/what-salary-do-you-need-in-each-city-2027' },
      { label: 'Salary Needed Calculator', href: '/salary-needed' },
      { label: 'Cost of Living Calculator', href: '/cost-of-living' },
    ],
  },
  {
    slug: 'relocation-cost-calculator',
    name: 'Relocation Cost Calculator',
    section: 'travel',
    sectionLabel: 'Travel Money',
    description:
      'Itemize the upfront cost of moving city: deposit, first month, flights, shipping, temporary housing and setup — before the first paycheck.',
    formula: 'relocation',
    fields: [
      f('rent', 'Monthly rent in the new city', 2655),
      f('depositMonths', 'Deposit (months of rent)', 1, 'months', 0.5),
      f('flights', 'Flights and travel', 600),
      f('shipping', 'Shipping / moving', 1500),
      f('tempHousing', 'Temporary housing', 1200),
      f('setup', 'Setup, fees, essentials', 1000),
    ],
    method:
      'Method: upfront total = deposit (rent × deposit months) + first month rent + flights + shipping + temporary housing + setup. Keep a separate emergency cushion on top — moving is exactly when surprises happen.',
    example:
      'Worked example: New York rent of $2,655 with a one-month deposit means $5,310 of housing cash before you sleep there; adding $600 flights, $1,500 shipping, $1,200 temporary housing and $1,000 setup brings the move to about $9,610 upfront.',
    explain: [
      'Relocation surprises are usually timing, not totals: deposits and first month land weeks before the first paycheck. Our [relocation cost guide](/travel/cost-of-moving-to-a-new-city-2027) itemizes the stack by city, including landlord screening like New York’s 40x rule.',
      'Compare the move against the offer itself with the [job offer evaluator](/job-offers) and check the new city’s savings rate in our [salary vs city guides](/salary-vs-city) — a move that costs $10,000 but saves $800 more a month pays back in just over a year.',
    ],
    relatedGuides: [
      { label: 'What does it cost to move to a new city in 2027?', href: '/travel/cost-of-moving-to-a-new-city-2027' },
      { label: 'Job Offer Evaluator', href: '/job-offers' },
      { label: 'Travel & Relocation Money guides', href: '/travel' },
    ],
  },
  {
    slug: 'currency-converter',
    name: 'Currency Converter',
    section: 'banking',
    sectionLabel: 'Banking & Tools',
    description:
      'Convert between USD, GBP, EUR, AED, CAD, AUD and SAR using LivWorthy’s dated benchmark rates, and see what a bank markup really costs.',
    formula: 'currency',
    fields: [
      f('amount', 'Amount', 5894),
      f('fromIndex', 'From (0 USD, 1 GBP, 2 EUR, 3 AED, 4 CAD, 5 AUD, 6 SAR)', 0, '', 1),
      f('toIndex', 'To (0 USD, 1 GBP, 2 EUR, 3 AED, 4 CAD, 5 AUD, 6 SAR)', 1, '', 1),
      f('markupPct', 'Bank markup to model', 2, '%', 0.1),
    ],
    method:
      'Method: converted = amount ÷ rate[from] × rate[to] using LivWorthy’s dated benchmark snapshot (1 USD = 0.79 GBP, 0.92 EUR, 3.6725 AED pegged, 1.36 CAD, 1.52 AUD, 3.75 SAR pegged) — clearly dated benchmark rates, not a live feed. The markup line shows what a bank or transfer service keeps when it shades the rate by your chosen percentage.',
    example:
      'Worked example: $5,894 at the benchmark 0.79 GBP per USD converts to about £4,656. A 2% markup quietly keeps about £93 of that — often more than the advertised transfer fee.',
    explain: [
      'Exchange-rate markup is the fee nobody itemizes. On a monthly salary sent home, a 2% shade costs more over a year than most account fees combined. Our [banking basics guide](/banking/banking-and-currency-conversion-basics-2027) explains where the money goes and how remittance pricing really works.',
      'For salary decisions, convert shares not just amounts: what percentage of pay survives rent matters more than the converted headline. Our [salary vs city guides](/salary-vs-city) rank cities that way.',
    ],
    relatedGuides: [
      { label: 'Banking and currency conversion basics in 2027', href: '/banking/banking-and-currency-conversion-basics-2027' },
      { label: 'Banking & Money Tools guides', href: '/banking' },
      { label: 'Travel Money guides', href: '/travel' },
    ],
  },
  {
    slug: 'education-cost-calculator',
    name: 'Education Cost Calculator',
    section: 'education',
    sectionLabel: 'Education Money',
    description:
      'Total cost of a degree abroad: annual tuition plus monthly living costs over the full course, and the monthly saving that funds it.',
    formula: 'education',
    fields: [
      f('tuition', 'Annual tuition', 15000),
      f('monthlyLiving', 'Monthly living costs', 1400),
      f('years', 'Course length', 3, 'years', 0.5),
      f('oneTime', 'One-time costs (visa, flights, deposit)', 4000),
      f('saveMonths', 'Months you have to save before starting', 24),
    ],
    method:
      'Method: total = tuition × years + monthly living × 12 × years + one-time costs. Monthly saving needed = total ÷ months available to save. Tuition and living inputs are yours — use official university and city figures; our [education guide](/education/cost-of-studying-abroad-by-country-2027) sources ranges by country.',
    example:
      'Worked example: $15,000 annual tuition, $1,400 monthly living, 3 years and $4,000 one-time costs total $99,400. Saving that over 24 months needs about $4,142 a month — which is why country choice, not willpower, decides affordability.',
    explain: [
      'Living costs rival tuition in expensive cities: a one-bedroom in London averaged £1,774 a month in the ONS October 2026 data, while Berlin’s verified warm rent is €854. Country choice can halve the degree bill before scholarships enter the picture.',
      'Compare the total against what the degree must earn afterwards. Our [jobs and career guides](/jobs) show which roles are growing and AI-safe, and the [salary vs city tool](/tools/salary-vs-city-fit) checks the first-job math.',
    ],
    relatedGuides: [
      { label: 'Cost of studying abroad by country in 2027', href: '/education/cost-of-studying-abroad-by-country-2027' },
      { label: 'Education Money guides', href: '/education' },
      { label: 'Savings Goal Calculator', href: '/tools/savings-goal-calculator' },
    ],
  },
  {
    slug: 'wedding-cost-planner',
    name: 'Wedding / Family Event Cost Planner',
    section: 'family',
    sectionLabel: 'Family Money',
    description:
      'Plan a wedding or family event by guests and per-guest cost, with contingency — and the monthly saving that pays for it without debt.',
    formula: 'wedding',
    fields: [
      f('guests', 'Guests', 120),
      f('perGuest', 'Cost per guest (food, drink, seating)', 85),
      f('venue', 'Venue and fixed costs', 6000),
      f('other', 'Other costs (outfits, photos, rings)', 5000),
      f('contingencyPct', 'Contingency', 10, '%'),
      f('saveMonths', 'Months to save', 14),
    ],
    method:
      'Method: subtotal = guests × per-guest cost + venue + other costs; total = subtotal × (1 + contingency%). Monthly saving = total ÷ months available. Per-guest cost is the lever — guest count moves the total more than any single upgrade.',
    example:
      'Worked example: 120 guests at $85, plus $6,000 venue and $5,000 other, is $21,200; with 10% contingency the plan is $23,320, needing about $1,666 a month saved over 14 months.',
    explain: [
      'A wedding funded from savings is a celebration; the same wedding on a credit card at 24% APR is a multi-year tax on the marriage. Price the event from your real monthly surplus — verified flagship salaries leave roughly $1,650 to AED 9,108 a month depending on city.',
      'Our [family money guides](/family) run the bigger household numbers — childcare, housing step-ups and one-versus-two incomes — so the wedding plan fits the life after it.',
    ],
    relatedGuides: [
      { label: 'What does a family really cost in 2027?', href: '/family/cost-of-raising-a-family-by-city-2027' },
      { label: 'Family & Household Money guides', href: '/family' },
      { label: 'Savings Goal Calculator', href: '/tools/savings-goal-calculator' },
    ],
  },
  {
    slug: 'freelance-rate-calculator',
    name: 'Freelance Rate Calculator',
    section: 'jobs',
    sectionLabel: 'Jobs & Career',
    description:
      'Turn a target annual income into the hourly and day rate you must charge, after expenses, tax and non-billable time.',
    formula: 'freelance',
    fields: [
      f('targetIncome', 'Target annual income (before tax)', 80000),
      f('billableHours', 'Billable hours per week', 25),
      f('weeks', 'Working weeks per year', 46),
      f('expensesPct', 'Business expenses', 10, '% of revenue'),
      f('taxPct', 'Tax set-aside', 25, '% of profit', 0.5),
    ],
    method:
      'Method: required revenue = target income ÷ (1 − tax%) ÷ (1 − expenses%). Hourly rate = required revenue ÷ (billable hours × weeks). Day rate assumes an 8-hour day. Tax set-aside is your planning assumption — check your country rules in our [tax guides](/tax).',
    example:
      'Worked example: an $80,000 target with 25 billable hours a week, 46 weeks, 10% expenses and 25% tax set-aside needs about $118,500 of revenue — roughly $103 an hour, or $824 a day. Halving billable hours doubles the rate you must charge.',
    explain: [
      'Freelancers undercharge by pricing hours they work instead of hours they can bill, and by forgetting the employer costs a salary quietly included — pension, health cover, paid leave. This calculator grosses the target back up so the comparison with employment is honest.',
      'Compare the result with employed take-home in your city using the [salary after tax calculator](/salary-after-tax), and see which roles are growing in our [jobs and career guides](/jobs).',
    ],
    relatedGuides: [
      { label: 'Jobs & Career guides', href: '/jobs' },
      { label: 'Tax Comparisons guides', href: '/tax' },
      { label: 'Business Ideas guides', href: '/business-ideas' },
    ],
  },
  {
    slug: 'tip-bill-split-calculator',
    name: 'Tip & Bill Split Calculator',
    section: 'budgeting',
    sectionLabel: 'Everyday Money',
    description:
      'Tip amount, total bill and fair per-person split in seconds — the small everyday math done right.',
    formula: 'tip',
    fields: [
      f('bill', 'Bill amount', 86),
      f('tipPct', 'Tip', 18, '%', 0.5),
      f('people', 'People splitting', 4),
    ],
    method:
      'Method: tip = bill × tip%; total = bill + tip; per person = total ÷ people. Tipping norms vary by country — in much of Europe and the Gulf service is included or a small round-up is normal, unlike the US percentage custom.',
    example:
      'Worked example: an $86 bill with an 18% tip adds $15.48, for a $101.48 total — $25.37 each split four ways.',
    explain: [
      'Small leaks sink budgets quietly: eating out is one of the fastest-growing everyday costs in every flagship city basket we track. Our [everyday money guides](/budgeting) show how food spending fits a budget built on real take-home pay.',
      'Traveling? Tipping and bill customs change by country, and currency markup adds its own cut — see our [travel money guides](/travel) and the [currency converter](/tools/currency-converter).',
    ],
    relatedGuides: [
      { label: 'Everyday Money & Budgeting guides', href: '/budgeting' },
      { label: 'Budget Calculator', href: '/tools/budget-calculator' },
      { label: 'Currency Converter', href: '/tools/currency-converter' },
    ],
  },
];

export function getTool(slug: string): ToolDef | undefined {
  return TOOLS.find((t) => t.slug === slug);
}
