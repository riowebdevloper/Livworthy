import type { SectionArticle } from '../sections';

export const RENT_ARTICLES: SectionArticle[] = [
  {
    slug: "how-much-rent-can-you-afford-2027",
    title: "How Much Rent Can You Afford in 2027? The 30% Rule Tested in 6 Cities",
    description: "The 30% rent rule tested against 2026-27 take-home pay and real rents in London, Dubai, Toronto, Sydney, Berlin and New York — plus what to use instead.",
    excerpt: "Everyone quotes the 30% rule. Almost nobody checks it against an actual payslip. We ran it against six flagship salaries and six real rents for 2027 — and only two cities pass.",
    date: "2026-12-12",
    category: "Rent & Housing",
    readingMinutes: 7,
    heroStats: [
      { label: "Berlin rent share", value: "21.3% of net", note: "€854 warm rent on €4,004/mo take-home, 2026-27" },
      { label: "New York rent share", value: "46.3% of net", note: "$2,729 rent on $5,894/mo take-home, 2026-27" },
      { label: "Cities passing 30%", value: "2 of 6", note: "Only Berlin and Dubai clear the classic rule" },
    ],
    sections: [
      {
        heading: "The short answer: the 30% rule survives in two cities out of six",
        paragraphs: [
          "The 30% rule says your rent should take no more than 30% of your income. It is the most repeated number in personal finance, and it is also one of the least examined. So for 2027 we tested it properly: six flagship salaries, six real one-bedroom rents, and the take-home pay that actually lands in the bank after tax in 2026-27. The result is not flattering. Only Berlin, at 21.3% of net pay, and Dubai, at 29.2%, come in under the line. London, Toronto, Sydney and New York all blow through it — not because those earners are careless, but because the rent itself has moved and the rule has not.",
          "That does not mean the rule is useless — but you need to know what it measures and when a city has priced it out of reach. If you want your own number first, run your salary through the [salary after tax calculator](/salary-after-tax) and work from the monthly net figure — everything below starts there.",
        ],
      },
      {
        heading: "Gross or net? The quiet trick inside the 30% rule",
        paragraphs: [
          "Here is the part most articles skip. The original 30% standard, borrowed from housing policy, was built on gross income — your salary before tax. A lot of modern budgeting advice quietly applies the same 30% to take-home pay instead, which is a much stricter test. The gap matters enormously. On a £75,000 London salary in 2026-27, 30% of gross is £1,875 a month, which looks like it covers the average rent. But 30% of the £4,505 a month you actually take home is £1,352 — and the average London one-bedroom rent is £1,774 a month, according to the [ONS Price Index of Private Rents for October 2026](https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/latest). Same rule, same salary, completely different verdict.",
          "Our view: budget from net. Rent leaves your account after tax has already taken its cut, so the only percentage that describes your real life is rent divided by take-home pay. Gross-based rules flatter high-tax cities: Berlin deductions of 39.9% on €80,000 in 2026-27 leave €4,004 a month, so a gross budget overstates what you can sign for by hundreds of euros. Use the [salary needed calculator](/salary-needed) in reverse if you already have a target rent: it tells you the gross salary that rent genuinely requires.",
        ],
        bullets: [
          "30% of gross: the original housing-policy standard — generous on paper, misleading in high-tax cities.",
          "30% of net: the stricter, honest version — this is the test used throughout this guide.",
          "Always convert the offer letter to monthly take-home before you tour a single apartment.",
        ],
      },
      {
        heading: "The 2027 test: six salaries, six rents, one rule",
        paragraphs: [
          "Start with the two cities that pass. In Berlin, an €80,000 salary nets €4,004 a month in 2026-27 after 39.9% deductions, and a 50m² existing-stock apartment costs about €854 a month warm — that is €13.23/m² cold rent plus €3.83/m² in Nebenkosten, from the [ImmoScout24 WohnBarometer for Q3 2026](https://www.scout24.com/fileadmin/user_upload/WohnBarometer_Q3_2026_-_Miete.pdf). Rent takes 21.3% of take-home, comfortably inside the rule, and still leaves roughly €2,066 a month in savings after the rest of the cost basket. Dubai passes too, but only just: AED 300,000 a year is AED 25,000 a month with 0% personal income tax, and a Marina one-bedroom at AED 7,292 a month — the [Ejari registered median for December 2025 to November 2026](https://dubaimmo.com/en/dubai-rent-prices-by-area/) — takes 29.2% of net, leaving about AED 9,108 a month saved.",
          "Now the four that fail, and fail by a lot. London: £1,774 rent on £4,505 net is 39.4%. Toronto: a CA$100,000 salary nets CA$6,184 a month in 2026-27 after 25.8% deductions, and a one-bedroom new condo lease at CA$2,382 a month in [TRREB's Q3 2026 rental report](https://trreb.ca/wp-content/files/market-stats/rental-reports/rental_report_Q3-2026.pdf) takes 38.5%. Sydney: A$120,000 nets A$7,590 a month after 24.1% deductions, and the one-bedroom median new lease of A$3,033 a month from [NSW DCJ data for April to June 2026](https://dcj.nsw.gov.au/about-us/families-and-communities-statistics/housing-rent-and-sales.html) takes exactly 40.0%. New York is the extreme: $100,000 nets $5,894 a month after 29.3% deductions, and rent of $2,729 a month takes 46.3% of take-home, leaving only about $1,573 a month after the full cost basket.",
          "These are not low salaries — the rule breaks because one-bedroom rents have detached from what a single good salary can carry at 30% of net. To hit 30% in London on that salary you would need rent at £1,352, some £422 below the October 2026 average. In New York you would need $1,768, nearly $900 below the going rent. Our [Salary-to-Rent Index](/reports/salary-to-rent-index) shows the same story at median salaries: rent absorbs 57% of median take-home in New York City versus 30% in Austin and 27% in Berlin. The [city comparison tool](/compare) lets you run your own salary across all six before you commit to a move.",
        ],
        bullets: [
          "Berlin 2026-27: €854 rent / €4,004 net = 21.3% — passes, €2,066/mo saved.",
          "Dubai 2026-27: AED 7,292 rent / AED 25,000 net = 29.2% — passes, AED 9,108/mo saved.",
          "Toronto 2026-27: CA$2,382 rent / CA$6,184 net = 38.5% — fails, CA$2,056/mo saved.",
          "London 2026-27: £1,774 rent / £4,505 net = 39.4% — fails, £1,461/mo saved.",
          "Sydney 2026-27: A$3,033 rent / A$7,590 net = 40.0% — fails, A$2,457/mo saved.",
          "New York 2026-27: $2,729 rent / $5,894 net = 46.3% — fails, about $1,573/mo left.",
        ],
      },
      {
        heading: "New York's 40x rule: the landlord's version of affordability",
        paragraphs: [
          "New York landlords run their own test, and it is blunter than the 30% rule: your annual gross salary must be at least 40 times the monthly rent. A $4,200-a-month apartment therefore demands a $168,000 salary — no exceptions for savings, no credit for a frugal lifestyle, just the multiple. Apply it to our flagship case and the $2,729 rent on a $100,000 salary in 2026-27 needs $109,160 of gross income to clear the gate, which means the $100,000 earner does not even qualify for the average place without a guarantor or roommates. The 40x rule is roughly the 30%-of-gross rule in disguise — 40 times monthly rent works out to rent at 30% of gross annual pay — which is exactly why it feels so disconnected from take-home reality.",
          "Every city has a gatekeeper test — income multiples, deposits, guarantors. Passing the landlord's test and your own budget test are two different things; you need both. Our [New York $100K guide](/guides/nyc-100k) breaks down what that salary really leaves you month to month, and the [cost of living calculator](/cost-of-living) shows how the rent line interacts with everything else you have to pay for.",
        ],
      },
      {
        heading: "What to use instead: a rent ceiling you can actually live with",
        paragraphs: [
          "If 30% of net is unreachable, budget from the savings end: decide what you must save in 2027, subtract realistic non-rent costs, and the remainder is your true rent ceiling. Look at the flagship cases again: London fails the 30% test at 39.4% yet still saves £1,461 a month, and Sydney fails at 40.0% while saving A$2,457. Those households are not in trouble; they are just not living by a rule written for a cheaper era. The danger zone is when high rent share and thin savings arrive together — New York's 46.3% share with about $1,573 left is workable, but one rent rise or one tax change eats the cushion fast.",
          "A sensible 2027 framework looks like this: treat 30% of net as the comfort target, 35-40% as the stretch zone that demands real savings elsewhere, and anything above 40% as a deliberate, time-boxed choice — a year near the office, a short posting — rather than a default. Then check the trade against your career: a higher rent share can be worth it if the city pays you more, which is why our [jobs and career section](/jobs) and [tax comparisons](/tax) sit alongside the [rent guides](/rent). Rent is never just rent; it is the price of access to a salary.",
        ],
        bullets: [
          "Under 30% of net: comfortable — Berlin and Dubai territory in 2026-27.",
          "30-40% of net: the stretch zone — London, Toronto and Sydney flagship cases live here and still save.",
          "Over 40% of net: time-box it, share the place, or make sure the salary premium justifies it.",
        ],
      },
      {
        heading: "Before you sign: a five-minute affordability check",
        paragraphs: [
          "Whatever city you are heading to in 2027, convert the offer to monthly net with the [salary after tax calculator](/salary-after-tax), then divide the asking rent by that net figure — not the gross. Then read the matching flagship guide for the full basket: [London on £75K](/guides/london-75k), [Dubai on AED 300K](/guides/dubai-300k), [Toronto on CA$100K](/guides/toronto-100k), [Sydney on A$120K](/guides/sydney-120k), [Berlin on €80K](/guides/berlin-80k) or [New York on $100K](/guides/nyc-100k). Each one shows the savings line after rent and living costs, which is the number that decides whether the move builds your future or just funds a landlord.",
          "We explored the deeper budgeting question in [how much of your salary should go to rent](/blog/how-much-of-your-salary-should-go-to-rent). In 2027, navigate by take-home pay, your savings target and the real rent in front of you — that trio will not lie the way a rule of thumb can.",
        ],
      },
    ],
    callout: {
      title: "The 2027 verdict",
      text: "On 2026-27 flagship salaries, only Berlin (21.3% of net) and Dubai (29.2%) satisfy the 30% rule. London (39.4%), Toronto (38.5%), Sydney (40.0%) and New York (46.3%) all break it — yet most still save. Budget from take-home pay and a savings target, not from a rule of thumb.",
    },
    related: [
      { label: "Salary After Tax Calculator", href: "/salary-after-tax", kind: "calculator" },
      { label: "Salary-to-Rent Index", href: "/reports/salary-to-rent-index", kind: "report" },
      { label: "Berlin on €80K: Full Breakdown", href: "/guides/berlin-80k", kind: "guide" },
      { label: "How Much of Your Salary Should Go to Rent?", href: "/blog/how-much-of-your-salary-should-go-to-rent", kind: "guide" },
    ],
  },
  {
    slug: "cheapest-big-cities-to-rent-2027",
    title: "Cheapest Big Cities to Rent in 2027 Where Salaries Still Go Far",
    description: "Berlin leads the 2027 cheap-rent ranking once tax is counted. Rent as a share of take-home pay across six flagship cities, with the caveats that change the answer.",
    excerpt: "Cheap rent means nothing if tax eats the salary first. Ranked by rent as a share of take-home pay for 2027, Berlin wins by a mile — but the fine print matters.",
    date: "2026-12-12",
    category: "Rent & Housing",
    readingMinutes: 7,
    heroStats: [
      { label: "Cheapest: Berlin", value: "21.3% of net", note: "€854 warm rent on €4,004/mo take-home, 2026-27" },
      { label: "Dubai citywide", value: "19.7% of net", note: "AED 4,917 median 1-bed vs AED 7,292 in the Marina" },
      { label: "Most expensive: NYC", value: "46.3% of net", note: "$2,729 rent on $5,894/mo take-home, 2026-27" },
    ],
    sections: [
      {
        heading: "Berlin first: the big city where rent still behaves",
        paragraphs: [
          "If you want a major capital in 2027 where rent does not swallow your salary, start with Berlin. On an €80,000 salary, deductions of 39.9% in 2026-27 leave €4,004 a month in take-home pay — heavy tax by any standard. Yet a 50m² existing-stock apartment rents for about €854 a month warm, based on asking rents of €13.23/m² cold plus €3.83/m² Nebenkosten in the [ImmoScout24 WohnBarometer for Q3 2026](https://www.scout24.com/fileadmin/user_upload/WohnBarometer_Q3_2026_-_Miete.pdf). That is 21.3% of net pay, the lowest rent share of any flagship city we track, and it leaves roughly €2,066 a month in savings after the full cost basket. No other big Western capital in our set comes close.",
          "The reason is structural: a large rental stock, a long-term renting culture, and existing-stock rents far below new-build prices. That gap is the opportunity — and the main caveat, below. Our [Berlin city page](/cities/berlin) and the full [Berlin on €80K guide](/guides/berlin-80k) show the complete monthly picture, and the [cost of living calculator](/cost-of-living) lets you test your own salary against it.",
        ],
      },
      {
        heading: "What cheap really means after tax",
        paragraphs: [
          "Ranking cities by sticker rent alone is a trap, because the salary that pays the rent gets taxed very differently in each place. Dubai is the mirror image of Berlin: 0% personal income tax turns AED 300,000 into AED 25,000 a month, every month, in 2026-27. A Marina one-bedroom at AED 7,292 a month — the [Ejari registered median for December 2025 to November 2026](https://dubaimmo.com/en/dubai-rent-prices-by-area/) — sounds expensive until you divide it by that untaxed take-home: 29.2% of net, second cheapest in our set, with about AED 9,108 a month still saved. Berlin wins on cheap rent despite heavy tax; Dubai wins on untaxed salary despite premium rent. Cheap, in other words, is a ratio, not a price tag.",
          "So this ranking uses one measure: rent divided by monthly take-home pay on a flagship salary for 2026-27 — the only version of cheap that shows up in your bank account. Before comparing any two offers, convert both to net with the [salary after tax calculator](/salary-after-tax), then look at the rent share. Our [tax section](/tax) explains why the deduction gap between Berlin at 39.9% and Dubai at 0% exists in the first place.",
        ],
      },
      {
        heading: "The 2027 ranking: rent share of take-home pay",
        paragraphs: [
          "Here is the full flagship table for 2026-27, cheapest first. Berlin leads at 21.3% (€854 on €4,004 net). Dubai follows at 29.2% (AED 7,292 on AED 25,000 net). Then the expensive cluster: Toronto at 38.5%, where CA$100,000 nets CA$6,184 a month after 25.8% deductions and a one-bedroom new condo lease costs CA$2,382 in [TRREB's Q3 2026 rental report](https://trreb.ca/wp-content/files/market-stats/rental-reports/rental_report_Q3-2026.pdf); London at 39.4%, where £75,000 nets £4,505 after 27.9% deductions and the average one-bedroom rent is £1,774 in the [ONS Price Index of Private Rents for October 2026](https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/latest); and Sydney at 40.0%, where A$120,000 nets A$7,590 after 24.1% deductions against a one-bedroom median new lease of A$3,033 from [NSW DCJ data for April to June 2026](https://dcj.nsw.gov.au/about-us/families-and-communities-statistics/housing-rent-and-sales.html). New York brings up the rear at 46.3% — $2,729 rent on $5,894 net from a $100,000 salary after 29.3% deductions, leaving only about $1,573 a month.",
          "Two patterns are worth naming. First, the gap between cheapest and most expensive is not marginal — New York's rent share is more than double Berlin's, on salaries that are broadly comparable professional incomes. Second, savings do not collapse everywhere rent is high: Sydney still saves A$2,457 a month and Toronto CA$2,056, because their salaries are strong. The [Salary-to-Rent Index](/reports/salary-to-rent-index) confirms the ordering at median salaries too, with Berlin at 27% of median take-home against New York City's 57% and Austin's 30%. Use the [compare tool](/compare) to see how your own offer would rank before you fall in love with a skyline.",
        ],
        bullets: [
          "1. Berlin 2026-27: 21.3% of net — €854 warm rent, €2,066/mo saved.",
          "2. Dubai (Marina) 2026-27: 29.2% of net — AED 7,292 rent, AED 9,108/mo saved.",
          "3. Toronto 2026-27: 38.5% of net — CA$2,382 rent, CA$2,056/mo saved.",
          "4. London 2026-27: 39.4% of net — £1,774 rent, £1,461/mo saved.",
          "5. Sydney 2026-27: 40.0% of net — A$3,033 rent, A$2,457/mo saved.",
          "6. New York 2026-27: 46.3% of net — $2,729 rent, about $1,573/mo left.",
        ],
      },
      {
        heading: "The caveats that can flip the ranking",
        paragraphs: [
          "Every figure above is honest, and every one has fine print. Berlin's €854 warm rent is existing stock — the older, regulated-leaning segment of the market. A 50m² new-build apartment in the same Q3 2026 WohnBarometer data runs to roughly €1,220 a month warm, which lifts the rent share from 21.3% to about 30.5% of the €4,004 take-home. Still respectable, still cheaper than London or Sydney, but no longer a runaway winner — and new arrivals competing for scarce existing-stock leases often end up in exactly that pricier segment. Budget for the apartment you can actually get in 2027, not the one in the average.",
          "London's caveat runs the other way. The £1,774 figure is the ONS London-wide average across all private rents in October 2026, including long-standing tenancies signed years ago. A new let signed in 2027 — which is what a relocating renter actually faces — typically costs more than that average, so the true newcomer rent share on £4,505 net is likely above the 39.4% shown here. Our [London city page](/cities/london) and [London on £75K guide](/guides/london-75k) flag where new-let pricing bites hardest. Toronto and Sydney carry a milder version of the same warning: both flagship rents are new-lease figures — TRREB Q3 2026 new condo leases and NSW DCJ April-June 2026 new leases — so at least they already price the newcomer's reality.",
          "Dubai's caveat is the happiest one. The AED 7,292 Marina rent is a premium-district price; the citywide one-bedroom median is around AED 4,917 a month, which on AED 25,000 untaxed take-home is just 19.7% of net — cheaper, on this measure, than Berlin. Step outside the Marina and Dubai arguably takes the 2027 crown outright, with savings well above the AED 9,108 a month the Marina case leaves. The [Dubai on AED 300K guide](/guides/dubai-300k) walks through district-by-district trade-offs, because in Dubai the neighbourhood choice is the budget choice.",
        ],
      },
      {
        heading: "Cheap rent is only half the decision",
        paragraphs: [
          "A low rent share buys options — faster savings, room for career risk — but it should not be the only filter. Berlin's 21.3% comes with 39.9% deductions and a salary market that may pay less than London or New York for the same role; Dubai's 29.2% comes with visa-tied residency and no income tax but also no path to permanent settlement for most workers. Toronto, Sydney and London all sit near 40% yet still save between £1,461 and A$2,457 a month on flagship salaries, and they offer deep job markets in English. That is why our [jobs section](/jobs) and [business guides](/business) sit next to the [rent section](/rent): the cheapest city to rent in is only the best move if the work you want exists there.",
          "Think of it as a two-question test for 2027. First, what share of my take-home does rent take — under 30% is comfortable, 30-40% is the stretch zone, above 40% needs a deliberate reason. Second, what is left after everything: the savings line. Berlin and Dubai win both questions on flagship numbers. The expensive cluster splits — Sydney and Toronto save well despite high shares, London saves moderately, New York leaves the thinnest cushion. Run your own offer through the [salary needed calculator](/salary-needed) to find the gross pay that makes any target rent comfortable, then sanity-check the lifestyle side in [how much of your salary should go to rent](/blog/how-much-of-your-salary-should-go-to-rent).",
        ],
        bullets: [
          "Want the lowest rent share: Berlin existing stock at 21.3% of net, or Dubai outside the Marina at about 19.7%.",
          "Want maximum monthly savings: Dubai, with AED 9,108/mo saved even at Marina rents in 2026-27.",
          "Want English-speaking depth and still save: Sydney (A$2,457/mo) and Toronto (CA$2,056/mo) lead the expensive cluster.",
          "Want New York: budget for 46.3% of net on $100,000 — or negotiate the salary up first.",
        ],
      },
      {
        heading: "What this means for your 2027 rent",
        paragraphs: [
          "Cheap big-city renting in 2027 is real, but it is concentrated. Berlin, at 21.3% of take-home for existing stock and about 30.5% for new-build, is the standout Western capital. Dubai, at 29.2% in the Marina and roughly 19.7% citywide on an untaxed salary, is the standout overall for pure savings. Everywhere else in our flagship set — Toronto 38.5%, London 39.4%, Sydney 40.0%, New York 46.3% — rent has outrun the old affordability rules, and the winning move is a higher salary, a shared place, or a deliberate, time-boxed splurge rather than pretending 30% still applies.",
          "Whichever city you pick, do the division before you sign: monthly rent over monthly take-home, both dated 2026-27. Cheap is what is left at month's end — and in 2027 Berlin and Dubai leave the most. See [Toronto on CA$100K](/guides/toronto-100k), [Sydney on A$120K](/guides/sydney-120k) and [New York on $100K](/guides/nyc-100k) for the full baskets.",
        ],
      },
    ],
    callout: {
      title: "2027 cheap-rent verdict",
      text: "Berlin leads on rent share at 21.3% of net (existing stock, 2026-27), Dubai is second at 29.2% in the Marina and about 19.7% citywide. Toronto, London, Sydney and New York all sit between 38.5% and 46.3% — affordable only because their flagship salaries are strong.",
    },
    related: [
      { label: "Berlin City Guide", href: "/cities/berlin", kind: "guide" },
      { label: "Compare Cities on Your Salary", href: "/compare", kind: "calculator" },
      { label: "Salary-to-Rent Index", href: "/reports/salary-to-rent-index", kind: "report" },
      { label: "Dubai on AED 300K: Full Breakdown", href: "/guides/dubai-300k", kind: "guide" },
    ],
  },
  {
    "slug": "january-rent-renewal-negotiate-move-or-absorb-2027",
    "title": "Your January 2027 Rent Renewal: Negotiate, Move, or Absorb a 3.7% Rise?",
    "description": "Shelter costs rose 3.7% year on year in November 2026 CPI. On benchmark rents that is about $101 more in New York, £66 in London and €32 in Berlin. Here is how to decide whether to negotiate, move or absorb it.",
    "excerpt": "A 3.7% rent rise sounds small until you multiply it by twelve. Here is the renewal math on real benchmark rents, and when moving actually pays.",
    "date": "2026-12-14",
    "category": "Rent & Housing",
    "readingMinutes": 7,
    "heroStats": [
      {
        "label": "Shelter inflation, Nov 2026 (BLS)",
        "value": "+3.7% year on year",
        "note": "CPI shelter component"
      },
      {
        "label": "NYC benchmark rent (HUD FY2027)",
        "value": "$2,729/mo",
        "note": "1-bedroom Fair Market Rent; +3.7% is about $101/mo"
      },
      {
        "label": "Berlin benchmark rent",
        "value": "€854/mo",
        "note": "1-bedroom warm rent; +3.7% is about €32/mo"
      }
    ],
    "sections": [
      {
        "heading": "The short answer: price all three options before you sign",
        "paragraphs": [
          "January renewals arrive with a number already printed, and most tenants treat it as weather — something to endure. It is not weather; it is an opening offer in a negotiation where you have three real options: negotiate the increase down, move somewhere cheaper, or absorb it because moving costs more. The right choice depends on arithmetic most people never do. This guide does it, on verified benchmark rents.",
          "The backdrop: [the Bureau of Labor Statistics reported shelter costs up 3.7% year on year in November 2026](https://www.bls.gov/news.release/archives/cpi_12102026.htm), inside headline CPI of 3.7%. Shelter is the largest single component of most household budgets, so a 3.7% shelter rise is the inflation that actually reaches your bank account. Illustrative math on our flagship benchmarks: 3.7% on New York's $2,729 HUD FY2027 one-bedroom benchmark is about $101 a month, roughly $1,212 a year. On London's £1,774 ONS October 2026 average one-bedroom it is about £66 a month. On Berlin's €854 benchmark it is about €32 a month. Same percentage, very different pain — which is why the decision is local, not general. Start with your net pay in the [salary after tax calculator](/salary-after-tax)."
        ]
      },
      {
        "heading": "Negotiate: what a landlord actually responds to",
        "paragraphs": [
          "Landlords raise rent to market, but they also fear vacancy, turnover cost and an unknown tenant. A renewal negotiation works when it prices those fears: a reliable tenant who pays on time, stays another year and saves the landlord a vacant month plus reletting costs is worth a smaller increase. Illustrative framing: if your increase is $101 a month, asking to halve it saves about $606 over the year, while one vacant month costs the landlord the full $2,729 benchmark-scale rent. You do not need to say that rudely; you need to make staying easy to say yes to.",
          "Bring specifics. A longer lease term, a slightly earlier payment date, flexibility on minor repairs, or a mid-lease review instead of a January jump are all currency. So is evidence: comparable listings nearby at lower rents, especially in winter when demand softens. Know your local rules before the conversation — notice periods, caps and tenant protections vary enormously by city and country, and the [rent section](/rent) plus our guide to [how much rent you can afford](/rent/how-much-rent-can-you-afford-2027) cover the affordability side while local law covers the rights side.",
          "Ask in writing, politely, with a number. 'Could we renew at half the proposed increase in exchange for a 14-month term?' is a negotiation. Silence followed by a signature is not. The worst realistic outcome is the original offer, which you were going to accept anyway."
        ],
        "bullets": [
          "Illustrative: 3.7% on $2,729 is ~$101/mo, ~$1,212/yr; halving it saves ~$606.",
          "What you bring to the table: on-time history, longer term, no vacancy or reletting cost.",
          "Ask in writing with a specific number and something offered in exchange."
        ]
      },
      {
        "heading": "Move: when the cheaper rent is not cheaper",
        "paragraphs": [
          "Moving looks decisive and sometimes is — but price the whole move, not just the new rent. Deposit, first month, agency or broker fees where they apply, movers or van hire, overlapping rent, new furniture for a different layout, and the time cost of searching in winter all belong in the comparison. Illustrative rule: if moving costs $2,000 all-in and saves $150 a month, it takes about 13 months to break even. If you might move again within a year for work, absorbing a 3.7% rise can be the cheaper choice even though it feels like surrender.",
          "Where you move matters as much as whether. Our guide to the [cheapest big cities to rent in 2027](/rent/cheapest-big-cities-to-rent-2027) and the [salary-to-rent index](/reports/salary-to-rent-index) rank places by rent against pay, because a cheaper city with much lower wages can leave you worse off. Berlin's €854 benchmark against €4,004 flagship net pay is a 21% rent share; London's £1,774 against £4,505 net is 39%; New York's $2,729 against $5,894 net is 46%. Those shares, from the [Berlin €80K](/guides/berlin-80k), [London £75K](/guides/london-75k) and [New York $100K](/guides/nyc-100k) guides, decide how much a 3.7% rise actually hurts.",
          "Official data helps you judge whether your increase is even market-rate. [ONS private rent statistics](https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/latest) track UK rents including London's £1,774 average, and German asking-rent data such as the [Scout24 WohnBarometer](https://www.scout24.com/fileadmin/user_upload/WohnBarometer_Q3_2026_-_Miete.pdf) underpins Berlin-style benchmarks. If your landlord's increase runs well ahead of the local index, that is negotiation evidence; if it runs behind, absorbing it may be quietly winning."
        ]
      },
      {
        "heading": "Absorb: when paying the rise is the smart move",
        "paragraphs": [
          "Absorbing is a decision, not a defeat, when the alternatives cost more. If your rent is below market, your landlord is decent, your commute is short and moving would cost thousands, a 3.7% rise that keeps a good home is often the best buy available. The mistake is absorbing without adjusting anything else: $101 a month in New York terms has to come from somewhere, and if it comes silently from savings, the renewal just cut your annual saving by about $1,212.",
          "Make the adjustment explicit. On the New York flagship, savings capacity is about $1,573 a month after the full basket; absorbing $101 takes it to roughly $1,472, still healthy. In London terms, £66 from £1,461 of flagship savings leaves about £1,395. In Berlin, €32 from €2,066 leaves about €2,034. Illustrative subtractions, but they show the point: the same 3.7% is a nuisance where rent share is low and a real cut where it is high. The [budget tool](/tools/budget-calculator), [cost of living calculator](/cost-of-living) and [budgeting section](/budgeting) help you place the increase deliberately instead of discovering it in March.",
          "Also check what the rent includes. A rise that bundles utilities, parking or furnishings you previously paid separately is smaller than it looks; a rise alongside new separate charges is bigger. Compare total housing cost, never the headline rent alone — the [rent vs buy calculator](/tools/rent-vs-buy-calculator) applies the same total-cost logic to the bigger question."
        ],
        "bullets": [
          "Absorb deliberately: name which budget line funds the increase.",
          "Illustrative: NYC savings $1,573 minus $101 leaves ~$1,472/mo.",
          "Compare total housing cost including utilities and fees, not headline rent."
        ]
      },
      {
        "heading": "The January decision, step by step",
        "paragraphs": [
          "First, compute your increase in money per year, not percent: monthly rise times twelve. Second, price negotiation: what could you offer — term, timing, flexibility — to halve it? Third, price moving honestly, including every one-off cost, and divide by the monthly saving to get break-even months. Fourth, check your rent share of net pay; above roughly 40%, a move or a serious negotiation deserves real effort, while near 20% the rise is absorbable. The [salary needed](/salary-needed) and [compare two cities](/compare) tools run those numbers for your situation.",
          "Whatever you choose, choose it before the deadline pressure chooses for you. Renewal letters are timed to make signing feel urgent; you are strongest while you still have time to move. A week of arithmetic in December is worth more than a year of resenting a number you never questioned. Explore the [rent section](/rent) and [salary vs city](/salary-vs-city) for the wider map, and the [Dubai AED 300K guide](/guides/dubai-300k) for how a zero-tax, employer-cover city changes the same equation." ,
          "One more January-specific check before you decide: winter is when heating, lighting and staying-in costs peak, so judge the renewal against your most expensive month, not your average one. If the higher rent plus winter utilities still leaves your savings line intact, absorbing is safe. If the combination pushes the month negative, that is the signal to negotiate harder or move, because a budget that only works in mild weather does not work. The [emergency fund calculator](/tools/emergency-fund-calculator) and [saving section](/saving) help you test how many winter months your cushion can cover while you decide."
        ]
      }
    ],
    "callout": {
      "title": "The renewal verdict",
      "text": "Shelter rose 3.7% year on year in November 2026 (BLS). Illustratively that is ~$101/mo on NYC's $2,729 HUD FY2027 benchmark, ~£66 on London's £1,774 ONS average and ~€32 on Berlin's €854. Negotiate with term and reliability, price moving including one-off costs, or absorb it from a named budget line — but decide with the annual number in front of you."
    },
    "related": [
      {
        "label": "Rent & Housing Hub",
        "href": "/rent",
        "kind": "guide"
      },
      {
        "label": "How Much Rent Can You Afford 2027",
        "href": "/rent/how-much-rent-can-you-afford-2027",
        "kind": "guide"
      },
      {
        "label": "Cheapest Big Cities to Rent 2027",
        "href": "/rent/cheapest-big-cities-to-rent-2027",
        "kind": "guide"
      },
      {
        "label": "Salary After Tax Calculator",
        "href": "/salary-after-tax",
        "kind": "calculator"
      },
      {
        "label": "Rent vs Buy Calculator",
        "href": "/tools/rent-vs-buy-calculator",
        "kind": "calculator"
      }
    ]
  }
];
