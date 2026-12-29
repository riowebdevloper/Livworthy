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
  "id": "uk-energy-price-cap-26-percent-january-2027",
  "headline": "UK energy price cap rises 26% on 1 January 2027 to £2,166",
  "date": "2026-11-25",
  "summary": "Ofgem announced on 25 November 2026 that the energy price cap rises by 26% for 1 January to 31 March 2027. For a typical household paying by Direct Debit, the annualised figure rises from £1,723 to £2,166. Around 20 million households on standard variable tariffs are affected, around 10 million on fixed tariffs are not while their deal lasts, and around 20 million households will receive £100 towards their bill from January.",
  "salaryAngle": "What it means for your salary: the £443 annualised rise is about £37 a month spread evenly, before the £100 help. On £2,200 monthly take-home pay that is about 1.7% of pay; on £1,600 it is about 2.3%, so the same bill squeezes lower pay harder.",
  "sourceName": "Ofgem, Energy price cap to rise by 26% from January 2027 (25 November 2026)",
  "sourceUrl": "https://www.ofgem.gov.uk/press-release/energy-price-cap-rise-26-january-2027",
  "internalLink": {
    "label": "UK energy cap January 2027: salary after bills",
    "url": "/blog/uk-energy-price-cap-january-2027-salary-after-bills"
  }
},
{
  "id": "student-loan-autopay-1-percent-deadline-2026-12-28",
  "headline": "Student loan auto pay deadline 31 December: 1% rate cut through June 2028",
  "date": "2026-12-28",
  "summary": "Federal Student Aid reminds borrowers that enrolment in auto pay closes at 11:59 p.m. Eastern on 31 December 2026 for the temporary 1 percentage point interest rate reduction, up from the usual 0.25 point. It covers Direct Loans disbursed on or after 1 July 2012 and runs through 30 June 2028 while borrowers stay in auto pay and repayment. SAVE borrowers must be in a new plan first: servicers began 90-day plan-choice notices on 1 July 2026.",
  "salaryAngle": "What it means for your salary: on a $30,000 loan balance, the extra 0.75 point over the normal discount saves about $19 a month in interest at first, roughly $338 over the 18 months to June 2028. Your monthly payment does not fall, but more of it cuts the balance, which frees future paychecks sooner.",
  "sourceName": "Federal Student Aid, Larger Temporary Interest Rate Reduction for Borrowers Enrolled in Auto Pay (2026); U.S. Department of Education, SAVE next steps (2026)",
  "sourceUrl": "https://studentaid.gov/announcements-events/auto-pay-interest-rate-reduction",
  "internalLink": {
    "label": "Student loan autopay deadline: what to do before 31 December",
    "url": "/blog/student-loan-autopay-deadline-december-31-2026"
  }
},
{
  "id": "germany-minimum-wage-1460-january-2027-12-12",
  "headline": "Germany minimum wage rises to €14.60 on 1 January 2027, Minijob cap to €633",
  "date": "2026-12-12",
  "summary": "The German Chamber of Commerce and Industry (DIHK) told employers on 12 December 2026 to update payroll from January: the statutory minimum wage rises from €13.90 to €14.60 an hour on 1 January 2027, and the Minijob earnings cap rises from €603 to €633 a month.",
  "salaryAngle": "What it means for your salary: full-time at 40 hours a week, €14.60 an hour is about €2,531 a month before tax, roughly €121 a month more than at €13.90. The €633 Minijob cap keeps about 43 hours a month inside the limit at the new rate, so hours need not shrink when pay rises.",
  "sourceName": "German Chamber of Commerce and Industry (DIHK), Minimum wage and Minijobs: update payroll from January (12 December 2026)",
  "sourceUrl": "https://www.dihk.de/en/service-portal/for-business-owners-and-entrepreneurs/minimum-wage-and-minijobs-update-payroll-from-january--194914",
  "internalLink": {
    "label": "Minimum wage January 2027: first paycheck check",
    "url": "/blog/minimum-wage-january-2027-first-paycheck-check"
  }
},
{
  "id": "tokyo-core-inflation-31-december-2026-12-25",
  "headline": "Tokyo core inflation rose to 3.1% in December, fastest since June 2025",
  "date": "2026-12-25",
  "summary": "Japan's Statistics Bureau reported on 25 December that core consumer prices in Tokyo's 23 wards, excluding fresh food, rose 3.1% in December 2026 from a year earlier, up from 2.8% in November. Energy costs rose 12.9%, and the measure excluding fresh food and energy rose 2.6%.",
  "salaryAngle": "What it means for your salary: in Tokyo, a 2027 raise below 3.1% still loses buying power. Japan's real wages rose only 0.7% in October, so judge any offer on pay minus prices, not the headline percentage.",
  "sourceName": "Japan Statistics Bureau, Tokyo CPI December 2026 preliminary (25 December 2026), via The Japan Times",
  "sourceUrl": "https://www.japantimes.co.jp/business/2026/12/25/economy/tokyo-area-december-inflation/",
  "internalLink": {
    "label": "Check your take-home pay",
    "url": "/salary-after-tax"
  }
},
{
  "id": "us-pce-38-personal-income-november-2026-12-23",
  "headline": "US prices rose 3.8% in the year to November — income up 0.3%, saving rate 4.2%",
  "date": "2026-12-23",
  "summary": "The Bureau of Economic Analysis reported on 23 December that the PCE price index rose 3.8% in the year to November 2026 and 0.1% in the month, with core prices up 3.4% over the year. Personal income rose 0.3% in November, consumer spending 0.4%, and the personal saving rate was 4.2%.",
  "salaryAngle": "What it means for your salary: at 3.8% PCE inflation, a raise below 3.8% still loses buying power, even as monthly price rises cool. On $100,000, break-even is $103,800 — bring that line to a 2027 pay review.",
  "sourceName": "U.S. Bureau of Economic Analysis, Personal Income and Outlays, November 2026 (23 December 2026)",
  "sourceUrl": "https://www.bea.gov/news/2026/personal-income-and-outlays-november-2026",
  "internalLink": {
    "label": "US wages rose 3.0%, prices 3.7%: the salary gap",
    "url": "/blog/us-wages-3-percent-prices-37-salary-2027"
  }
},
{
  "id": "japan-real-wages-07-final-october-2026-12-23",
  "headline": "Japan real wages rose just 0.7% in October — final data trims the pay gain",
  "date": "2026-12-23",
  "summary": "Japan's Ministry of Health, Labour and Welfare final October 2026 figures, released 23 December, put average total cash earnings at ¥310,293, up 3.5% from a year earlier, with scheduled earnings up 3.4%. Real wages rose 0.7% after prices, revised down from 0.9% in the preliminary release.",
  "salaryAngle": "What it means for your salary: a 3.5% nominal rise in Japan bought only 0.7% more after inflation. Judge any 2027 offer in yen on real pay — nominal minus prices — not on the headline percentage.",
  "sourceName": "Japan Ministry of Health, Labour and Welfare, Monthly Labour Survey final results for October 2026 (23 December 2026), via Kaikei",
  "sourceUrl": "https://kaikei.cc/news/item.htm?id=261223-maikin-2610-kakuho&lang=en",
  "internalLink": {
    "label": "Check your take-home pay",
    "url": "/salary-after-tax"
  }
},
{
  "id": "uk-saving-ratio-79-real-income-flat-2026-12-22",
  "headline": "UK saving ratio fell to 7.9% — real disposable income per head flat at £6,547",
  "date": "2026-12-22",
  "summary": "The Office for National Statistics reported on 22 December that UK real household disposable income per head was flat in July to September 2026, at £6,547 for the quarter, after rising 0.8% in the previous quarter. The household saving ratio fell 0.2 points to 7.9%, its lowest since the end of 2023, and GDP growth was revised to 0.6%.",
  "salaryAngle": "What it means for your salary: UK households are saving a thinner slice because real income per head is standing still. On a £75,000 London salary, protecting the amount left after rent matters more in 2027 than chasing small spending cuts.",
  "sourceName": "Office for National Statistics, Quarterly sector accounts, July to September 2026 (22 December 2026)",
  "sourceUrl": "https://www.ons.gov.uk/economy/nationalaccounts/uksectoraccounts/bulletins/quarterlysectoraccounts/latest",
  "internalLink": {
    "label": "UK real pay is flat: £75,000 in London in 2027",
    "url": "/blog/uk-real-pay-flat-london-75000-salary-2027"
  }
},
{
  "id": "us-confidence-922-wages-prices-2026-12-22",
  "headline": "US confidence fell 10.2 points to 92.2 — pay rose 3.0% while prices rose 3.7%",
  "date": "2026-12-22",
  "summary": "The Conference Board's Consumer Confidence Index fell 10.2 points to 92.2 in December 2026, from a revised 102.4 in November, led by weaker views of the job market. It follows BLS data showing average hourly earnings up 3.0% over the year to November, to $38.10, against consumer prices up 3.7%, with payrolls at −6,000 and unemployment at 4.0%.",
  "salaryAngle": "What it means for your salary: a 3.0% raise against 3.7% inflation is a real pay cut — about $700 a year on $100,000. Your break-even raise is 3.7%; bring that number, not a feeling, to a 2027 pay review.",
  "sourceName": "The Conference Board via PR Newswire (22 December 2026); BLS Employment Situation and CPI, November 2026",
  "sourceUrl": "https://www.prnewswire.com/news-releases/us-consumer-confidence-retreated-in-december-302973651.html",
  "internalLink": {
    "label": "US wages rose 3.0%, prices 3.7%: the salary gap",
    "url": "/blog/us-wages-3-percent-prices-37-salary-2027"
  }
},
{
  "id": "portugal-minimum-wage-970-january-2027-2026-12-16",
  "headline": "Portugal's minimum wage rises €920 to €970 a month from 1 January 2027",
  "date": "2026-12-16",
  "summary": "Portugal's Council of Ministers approved the decree-law on 16 December 2026 raising the national minimum wage to €970 a month from 1 January 2027, up €50, paid 14 times a year for €13,580. Publication in the Diário da República was still pending at last check, the usual final step before January.",
  "salaryAngle": "What it means for your salary: €50 more per payment, €700 more over the year gross. Check your January payslip shows €970 — and if you are pricing a move to Portugal, judge the offer on rent share of take-home, not the floor alone.",
  "sourceName": "Council of Ministers communiqué (16 December 2026), reported by Payroll Brief",
  "sourceUrl": "https://www.payrollbrief.com/portugal-minimum-wage-2027-970-payroll/",
  "internalLink": {
    "label": "Check your take-home pay",
    "url": "/salary-after-tax"
  }
},
{
  "id": "uk-nlw-1321-april-2027-2026-12-22",
  "headline": "UK National Living Wage £13.21 an hour from 1 April 2027 — plan the April payslip now",
  "date": "2026-12-22",
  "summary": "The UK Government accepted the Low Pay Commission's recommendations in full: the National Living Wage for workers 21 and over rises 3.9%, from £12.71 to £13.21 an hour, from 1 April 2027, with every other minimum rate up 3.9% too. At 37.5 hours a week that is about £975 a year more before tax.",
  "salaryAngle": "What it means for your salary: about £81 a month gross at full-time hours from April, applying from the first pay period starting on or after 1 April. If your April payslip still shows £12.71, query it — the rate is law, not a favour.",
  "sourceName": "GOV.UK, Low Pay Commission recommendations accepted (announced 28 October 2026)",
  "sourceUrl": "https://www.gov.uk/government/news/lpc-recommendations-take-the-national-living-wage-to-1321",
  "internalLink": {
    "label": "Check your take-home pay",
    "url": "/salary-after-tax"
  }
},
{
  "id": "us-mortgage-740-daily-2026-12-22",
  "headline": "US 30-year mortgage rates touched 7.40% — the monthly cost of waiting, in salary terms",
  "date": "2026-12-22",
  "summary": "The daily average top-tier 30-year fixed mortgage rate reached 7.40% on 21 December 2026, its highest since 3 December, as the 10-year Treasury yield closed at 5.02%. Freddie Mac's weekly survey last showed 7.15% on 17 December, so daily lender pricing is running above the weekly average.",
  "salaryAngle": "What it means for your salary: at 7.40%, every $100,000 borrowed costs about $692 a month before tax and insurance. Price a home on the share of take-home that payment takes — not on the maximum a lender approves.",
  "sourceName": "Mortgage News Daily daily index (21 December 2026) via MoneyShield USA; Freddie Mac PMMS 17 December 2026",
  "sourceUrl": "https://www.moneyshieldusa.com/2026/12/news-economy-slows-mortgage-rates-740-december-2026.html",
  "internalLink": {
    "label": "How much emergency fund do you really need?",
    "url": "/blog/emergency-fund-how-much-on-your-salary-2027"
  }
},
{
  "id": "us-ny-fed-reservation-wage-90016-2026-12-21",
  "headline": "US workers now want $90,016 to switch jobs — a record — while expected offers fell to $73,385",
  "date": "2026-12-21",
  "summary": "The New York Fed's Survey of Consumer Expectations labor market survey, released 21 December, puts the average reservation wage — the lowest pay Americans would accept for a new job — at $90,016 in November, up from $88,387 in July and the highest since the series began in spring 2014. The average salary workers expect employers to offer fell to $73,385, widening the gap to $16,631.",
  "salaryAngle": "What it means for your salary: the $16,631 gap is the negotiation you are actually in. If an offer lands near $73,385, price it after tax and rent before deciding — on $100,000 in New York the net is $5,894 a month, so a lower offer in a cheaper city can still leave more. Our am-I-behind guide shows where the median saver really stands.",
  "sourceName": "Federal Reserve Bank of New York SCE Labor Market Survey via Reuters (21 December 2026)",
  "sourceUrl": "https://www.reuters.com/markets/wealth/ny-fed-survey-finds-wage-needed-accept-new-job-record-high-2026-12-21/",
  "internalLink": {
    "label": "Am I behind financially for my age? The median numbers",
    "url": "/blog/am-i-behind-financially-for-my-age-2027"
  }
},
{
  "id": "ecb-wage-tracker-27-2027-2026-12-18",
  "headline": "Euro-area negotiated wages seen rising 2.7% in 2027, ECB tracker shows",
  "date": "2026-12-18",
  "summary": "The ECB's forward-looking wage tracker, cited in its 17 December monetary policy statement and updated 18 December, suggests negotiated wage growth will average 2.7% in both 2026 and 2027, with compensation per employee growing 3.3% in the third quarter. Many wage agreements are due around the turn of the year, so the ECB is watching how pay adjusts to the energy shock.",
  "salaryAngle": "What it means for your salary: a 2.7% negotiated rise against euro-area inflation still above target is roughly standing still in real terms. On €80,000 in Berlin (€4,004 net, €854 warm rent, about €2,066 left), the low rent line — not the pay rise — is what protects your savings rate in 2027.",
  "sourceName": "European Central Bank (17 December 2026 statement; wage tracker 18 December 2026)",
  "sourceUrl": "https://www.ecb.europa.eu/press/press_conference/monetary-policy-statement/shared/pdf/ecb.ds261217~7bd3260d91.en.pdf",
  "internalLink": {
    "label": "Guide: Is €80,000 a Good Salary in Berlin?",
    "url": "/blog/is-80000-good-salary-in-berlin"
  }
},
{
  "id": "australia-advertised-salary-43-november-2026-12-21",
  "headline": "Australia advertised salaries rose 4.3% to November — fastest since July 2024, still behind 4.9% inflation",
  "date": "2026-12-21",
  "summary": "The Seek Advertised Salary Index, released 17 December and reported 21 December, shows advertised pay in Australia grew 4.3% in the year to November, its fastest annual pace since July 2024, up 0.4% in the month. Consumer prices rose 4.9% in the year to October, and the Wage Price Index rose 3.5% over the year to the September quarter.",
  "salaryAngle": "What it means for your salary: even the fastest advertised-pay growth in over two years trails inflation by about 0.6 points, so a job switch is currently the raise — staying put at 3.5% WPI growth loses ground. Judge any Sydney offer on rent share of take-home, not the headline percentage.",
  "sourceName": "Seek Advertised Salary Index (17 December 2026) via Maker Stations (21 December 2026); ABS CPI",
  "sourceUrl": "https://www.makerstations.io/australias-advertised-salary-growth-rises-to-4-3-in-november-fastest-since-july-2024/",
  "internalLink": {
    "label": "Check your take-home pay",
    "url": "/salary-after-tax"
  }
},
{
  "id": "dubai-new-lease-rents-down-71-november-2026-12-21",
  "headline": "Dubai new-lease apartment rents fell 7.1% to AED 68,000 — renewals still rose 2.1%",
  "date": "2026-12-21",
  "summary": "V Capital's analysis of Dubai Land Department registrations, reported 21 December, puts November's median new apartment lease at AED 68,000 a year, down 7.1% from a year earlier, while the median renewal rose 2.1% to AED 59,200. New villa leases fell 15.6% to a median AED 190,000, even as villa renewals rose 15.2% to the same level.",
  "salaryAngle": "What it means for your salary: if you are moving to Dubai in 2027, new leases are where the saving is — about AED 5,200 a year less than a year ago on the median apartment. Against our flagship AED 25,000-a-month Dubai salary (AED 7,292 rent, AED 9,108 left), negotiating a new lease instead of renewing can widen the savings room further.",
  "sourceName": "V Capital analysis of Dubai Land Department registrations via Vartur (21 December 2026)",
  "sourceUrl": "https://vartur.ae/en/news/dubai-two-speed-rents-new-leases-down-renewals-up-november-2026/",
  "internalLink": {
    "label": "Is AED 25,000 a good salary in Dubai in 2027?",
    "url": "/blog/is-aed-25000-a-good-salary-in-dubai-2027"
  }
},
{
  "id": "lendingtree-holiday-debt-1240-2026-12-17",
  "headline": "Holiday debt 2026: 26% borrowed, average $1,240 — and a third still owe for last Christmas",
  "date": "2026-12-17",
  "summary": "LendingTree's Holiday Debt Survey, published 17 December, finds 26% of Americans took on holiday debt this season, down from 37% in 2025, while the average amount borrowed rose to $1,240. Among borrowers, 56% say the debt was unplanned, 33% are still paying off last year's holiday debt, 58% used credit cards and 34% used buy now, pay later.",
  "salaryAngle": "What it means for your salary: at the Federal Reserve's 22.36% average card APR, paying $50 a month on $1,240 takes about 34 months and roughly $440 in interest, while about $221 a month clears it by June 2027. The January payment you choose is worth about $358.",
  "sourceName": "LendingTree Holiday Debt Survey (17 December 2026)",
  "sourceUrl": "https://www.lendingtree.com/debt-consolidation/holiday-debt-survey/",
  "internalLink": {
    "label": "Christmas holiday debt: the January payoff plan",
    "url": "/blog/christmas-holiday-debt-january-payoff-plan-2027"
  }
},
{
  "id": "spain-minimum-wage-1286-january-2027-pay-2026-12-21",
  "headline": "Spain's €1,286 minimum wage starts 1 January — with income tax removed at that level",
  "date": "2026-12-21",
  "summary": "Spain's 2027 minimum wage, fixed by Real Decreto 1013/2026 in November, takes effect on 1 January 2027: €1,286 a month in 14 payments, €18,004 a year, up 5.3%. Real Decreto-ley 38/2026 adds an IRPF deduction of €1,033.58 for work income up to €18,004 so minimum-wage earners pay no income tax, tapering to zero at €23,171.89.",
  "salaryAngle": "What it means for your salary: the floor rises €65 a payment, €910 a year gross — about €1,500 a month averaged over twelve payments. Social contributions still come off, but the IRPF withholding line should read zero at minimum-wage level from the January payslip.",
  "sourceName": "Boletín Oficial del Estado (Real Decreto 1013/2026; Real Decreto-ley 38/2026)",
  "sourceUrl": "https://www.boe.es/eli/es/rd/2026/11/18/1013",
  "internalLink": {
    "label": "Spain minimum wage 2027: what lands in January pay",
    "url": "/blog/spain-minimum-wage-2027-1286-euros-january-pay"
  }
},
{
  "id": "boj-rate-15-effective-2026-12-21",
  "headline": "Bank of Japan's 1.5% rate takes effect today — highest since 1995",
  "date": "2026-12-21",
  "summary": "The Bank of Japan's decision of 18 December to encourage the uncollateralized overnight call rate to remain at around 1.5%, passed 7–2, takes effect today, 21 December 2026, with the complementary deposit facility at 1.5% and the basic loan rate at 1.75%. Core inflation reached 2.6% in November, above the 2% target.",
  "salaryAngle": "What it means for your salary: Japanese borrowing costs are rising from near-zero levels, so variable-rate loans and new mortgages reprice upward while deposit rates finally pay something. If your pay is in yen, the gap between wage growth and 2.6% core inflation decides whether 2027 feels richer.",
  "sourceName": "Bank of Japan (18 December 2026 decision, effective 21 December)",
  "sourceUrl": "https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf",
  "internalLink": {
    "label": "Check your take-home pay",
    "url": "/salary-after-tax"
  }
},
{
  "id": "ireland-minimum-wage-1494-january-2027-2026-12-21",
  "headline": "Ireland's minimum wage rises to €14.94 an hour on 1 January 2027",
  "date": "2026-12-21",
  "summary": "Ireland's National Minimum Wage rises by 79 cent to €14.94 an hour for workers aged 20 and over from 1 January 2027, a 5.6% increase on the current €14.15, following the Low Pay Commission's recommendation and Budget 2027. The USC 2% ceiling also rises to €30,300 so full-time minimum-wage workers stay outside the top USC rates.",
  "salaryAngle": "What it means for your salary: 79 cent an hour is about €30.80 a week on a 39-hour week, roughly €1,600 a year gross. Against Dublin rents the raise helps the month without changing the housing maths — judge any 2027 move on rent share of take-home pay.",
  "sourceName": "Government of Ireland (Low Pay Commission 2026; Budget 2027)",
  "sourceUrl": "https://www.gov.ie/en/department-of-enterprise-tourism-and-employment/publications/low-pay-commission-annual-report-2026/",
  "internalLink": {
    "label": "Check your take-home pay",
    "url": "/salary-after-tax"
  }
},
{
  "id": "us-cbo-2027-jobs-44k-fed-45-2026-12-19",
  "headline": "CBO: US adds only 44,000 jobs a month in 2027 while the Fed hikes to 4.5% by mid-year",
  "date": "2026-12-19",
  "summary": "The Congressional Budget Office forecast on 18 December that real GDP grows 2.2% in 2027, yet payrolls add just 44,000 jobs a month, down from about 66,000 in 2026. It expects the Fed to raise its rate from 3.9% at the end of 2026 to 4.5% by the second quarter of 2027, with PCE inflation slowing from 3.7% to 2.4%.",
  "salaryAngle": "What it means for your salary: pay finally edges ahead — wages up 3.0% against prices up 2.4% in 2027 — but hiring stays thin, so job-switching leverage is weak. On $100,000 in New York ($5,894 net), defending the roughly $1,573 savings room beats counting on a big external offer.",
  "sourceName": "Daily World Today (CBO forecast, 18 December 2026)",
  "sourceUrl": "https://www.dailyworldtoday.live/articles/economy-us-cbo-forecast-2027-growth-jobs-inflation",
  "internalLink": {
    "label": "Guide: Living on $100K in NYC",
    "url": "/guides/nyc-100k"
  }
},
{
  "id": "uk-retail-sales-03-november-2026-12-18",
  "headline": "UK shoppers spent through Black Friday — retail volumes up 0.3% in November, confidence still at -22",
  "date": "2026-12-18",
  "summary": "ONS figures released on 18 December show UK retail sales volumes rose 0.3% in November after seasonal adjustment, slowing from 0.6% in October, with non-food stores up 1.1%. GfK consumer confidence for December stood at -22, and November CPI was 3.6% against regular pay growth of 3.4%.",
  "salaryAngle": "What it means for your salary: spending is holding up while real pay is flat, so savings or credit is filling the gap. On £75,000 in London (£4,505 net, £1,774 rent, £1,461 left), check which one filled yours before January's energy reset.",
  "sourceName": "ONS November 2026 retail sales via Called It News (18 December 2026)",
  "sourceUrl": "https://calleditnews.uk/blog/uk-retail-sales-november-0-3-percent-black-friday-ons-december-18",
  "internalLink": {
    "label": "UK April 2027 pay changes: £13.21 Living Wage, frozen allowance",
    "url": "/tax/uk-april-2027-pay-changes-living-wage-frozen-allowance"
  }
},
{
  "id": "germany-real-wages-13-consumer-sentiment-2026-12-18",
  "headline": "German real wages rose 1.3% — yet shoppers keep wallets shut as sentiment falls into January",
  "date": "2026-12-18",
  "summary": "Reuters reported on 18 December that German gross monthly earnings rose 4.3% year on year in the third quarter, but 2.9% inflation cut real wage growth to 1.3%. Consumer sentiment fell heading into January, November inflation was 2.7%, and IG Metall's agreed rise is 2.0% from May 2027 — below current inflation.",
  "salaryAngle": "What it means for your salary: a 2.0% agreed rise against 2.7% inflation is a real-terms cut unless prices cool. On €80,000 in Berlin (€4,004 net, €854 warm rent, about €2,066 left), the low rent line is what protects the savings rate while pay lags prices.",
  "sourceName": "Reuters via SRN News (18 December 2026)",
  "sourceUrl": "https://srnnews.com/inflation-wary-germans-keep-wallets-shut-for-christmas-in-hit-to-retailers/",
  "internalLink": {
    "label": "Guide: Is €80,000 a Good Salary in Berlin?",
    "url": "/blog/is-80000-good-salary-in-berlin"
  }
},
{
  "id": "us-mortgage-rate-715-freddie-mac-2026-12-18",
  "headline": "US 30-year mortgage rate eases to 7.15% — still nearly a point above a year ago",
  "date": "2026-12-18",
  "summary": "Freddie Mac's survey for the week ending 17 December put the average 30-year fixed mortgage rate at 7.15%, down 8 basis points from 7.23% and the lowest in over a month, while the 15-year rate rose to 6.55%. The 30-year rate remains well above the 6.21% of a year earlier.",
  "salaryAngle": "What it means for your salary: on a $400,000 loan, 7.15% versus 7.23% saves about $22 a month in principal and interest — welcome, not life-changing. Price any 2027 move on the payment your take-home pay carries, not on hopes of a rate collapse.",
  "sourceName": "Freddie Mac Primary Mortgage Market Survey via Realtor.com (18 December 2026)",
  "sourceUrl": "https://www.realtor.com/news/trends/mortgage-rates-today-loan-interest-news-analysis/",
  "internalLink": {
    "label": "Mortgage Calculator",
    "url": "/tools/mortgage-calculator"
  }
},
{
  "id": "ny-fed-williams-ai-rates-2026-12-19",
  "headline": "New York Fed's Williams: AI spending is pushing prices up — rates may need to rise further in 2027",
  "date": "2026-12-19",
  "summary": "New York Fed President John Williams said on 18 December that AI-related investment is a significant, persistent demand shock pushing up consumer and business prices, implying somewhat higher interest rates. The Fed raised its target range to 4.00–4.25% on 9 December, November CPI was 3.7%, and markets priced an 85% chance of another hike at the January meeting.",
  "salaryAngle": "What it means for your salary: borrowing stays expensive into 2027, so variable-rate debt reprices against you while savings accounts keep paying. On $100,000 in New York ($5,894 net, $2,729 rent), the priority is the order of operations — clear high-APR balances before chasing investment returns.",
  "sourceName": "CNBC via StockAnalysis (Fed's Williams sees AI spending pushing prices up, 18 December 2026)",
  "sourceUrl": "https://stockanalysis.com/news/fed-williams-ai-demand-higher-rates/",
  "internalLink": {
    "label": "Guide: Living on $100K in NYC",
    "url": "/guides/nyc-100k"
  }
},
{
  "id": "uk-2027-pay-settlements-32-36-2026-12-19",
  "headline": "UK 2027 pay rises look like 3.2–3.6% — against 3.6% inflation and a January energy jump",
  "date": "2026-12-19",
  "summary": "Early Bank of England Agents' soundings put average 2027 pay settlements at 3.2% to 3.6%, with private-sector regular earnings growth at 3.0% and November CPI at 3.6%. The Bank sees inflation possibly peaking near 4% in mid-2027, and Ofgem's energy price cap rises 26% to £2,166 a year from 1 January.",
  "salaryAngle": "What it means for your salary: a typical 2027 rise may only just match inflation before the energy reset. On £75,000 in London (£4,505 net, £1,774 rent), the extra £36.92 a month of energy alone absorbs roughly a quarter of a 3.4% rise after tax.",
  "sourceName": "Bank of England Monetary Policy Summary and Minutes, December 2026 (via CareerSquare summary)",
  "sourceUrl": "https://careersquare.co.uk/articles/bank-of-england-holds-rates-4-percent-jobs-pay",
  "internalLink": {
    "label": "UK energy price cap January 2027: what £2,166 does to a London salary",
    "url": "/family/uk-energy-price-cap-january-2027-household-bills-salary"
  }
},
{
  "id": "us-retail-flat-core-strong-real-pay-2026-12-19",
  "headline": "US shoppers spent through November — core retail sales up 0.7% while real pay fell",
  "date": "2026-12-19",
  "summary": "US retail sales were flat at $748.7 billion in November as gasoline station receipts fell 5.3%, but core retail sales excluding autos, gasoline, restaurants and building materials rose 0.7%, the strongest gain since August. Consumer prices were up 3.7% year over year and average hourly pay fell 0.7% after inflation.",
  "salaryAngle": "What it means for your salary: spending is holding up on shrinking real pay, which usually means savings or credit is filling the gap. Check which one is filling yours before January — on $100,000 in New York, the roughly $1,573 monthly savings room is the line to defend.",
  "sourceName": "KPMG (November 2026 retail sales, 16 December 2026, Census Bureau data)",
  "sourceUrl": "https://kpmg.com/us/en/articles/2026/november-2026-retail-sales.html",
  "internalLink": {
    "label": "Christmas money gifts: how much cash fits your salary",
    "url": "/blog/christmas-money-gifts-how-much-cash-fits-your-salary-2027"
  }
},
{
  "id": "christmas-gift-spending-1011-median-500-2026-12-19",
  "headline": "Christmas gift plans average $1,011 — but half of adults planned $500 or less",
  "date": "2026-12-19",
  "summary": "Gallup's 2026 polls put average planned Christmas gift spending at $1,011 per adult, unchanged from 2024 and 2025, with a $500 median. Deloitte's whole-season household budget is $1,654 including travel and hosting, up 4% on 2025, while households under $50,000 planned $693 against $3,607 for those over $200,000.",
  "salaryAngle": "What it means for your salary: the average is pulled up by big spenders and is not a target. On $100,000 in New York ($5,894 net), $500 is 8.5% of a month's take-home pay and $1,011 is 17.2% — size the list from your payslip, then prepay 2027 at $84.25 a month.",
  "sourceName": "Gallup and Deloitte 2026 holiday surveys (compiled 16 December 2026)",
  "sourceUrl": "https://news.gallup.com/poll/716462/holiday-shopping-plans-point-average-retail-year",
  "internalLink": {
    "label": "Christmas money gifts: how much cash fits your salary",
    "url": "/blog/christmas-money-gifts-how-much-cash-fits-your-salary-2027"
  }
},
{
  "id": "hormuz-tanker-brent-8570-2026-12-19",
  "headline": "Tanker hit off Oman as Hormuz tension lifts Brent crude to about $85.70",
  "date": "2026-12-19",
  "summary": "UKMTO reported a tanker hit and on fire off Oman after sailing out of the Strait of Hormuz, amid conflicting claims over attacks on shipping and a Kuwait air base. Brent crude rose about 1% to near $85.70 a barrel, keeping energy costs — already behind the UK's January price-cap rise and the ECB's inflation upgrade — under upward pressure into 2027.",
  "salaryAngle": "What it means for your salary: energy is the channel from geopolitics to your payslip — fuel, heating and food transport all reprice off crude. Households that fixed energy or cleared variable debt keep more of each paycheck if prices spike again.",
  "sourceName": "Optencis Week in Review (18 December 2026)",
  "sourceUrl": "https://optencis.com/news/week-in-review-boe-holds-at-4-ecb-hikes-to-2-75-canada-inflation-slows-to-2-4/",
  "internalLink": {
    "label": "UK energy price cap January 2027: what £2,166 does to a London salary",
    "url": "/family/uk-energy-price-cap-january-2027-household-bills-salary"
  }
},
{
  "id": "boe-holds-bank-rate-4-percent-2026-12-18",
  "headline": "Bank of England holds Bank Rate at 4% in 5–4 vote — February rise still possible",
  "date": "2026-12-18",
  "summary": "The Bank of England's Monetary Policy Committee voted 5–4 on 17 December to maintain Bank Rate at 4%, surprising markets that had priced in a rise to 4.25% after November's increase. November CPI inflation was 3.6% and services inflation 3.7%, and the Bank said a further increase as soon as February 2027 is possible; the next decision is 4 February.",
  "salaryAngle": "What it means for your salary: tracker mortgage payments stay put until February at least — on a £200,000 tracker at 5%, that keeps the payment at £1,169.18 a month instead of £1,198.50. On £75,000 in London, take-home stays £4,505 against £1,774 rent; the hold protects borrowers, not renters.",
  "sourceName": "Bank of England (Monetary Policy Summary and Minutes, December 2026)",
  "sourceUrl": "https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2026/december-2026",
  "internalLink": {
    "label": "BoE holds, ECB raises: London vs Berlin salary in 2027",
    "url": "/blog/bank-of-england-holds-ecb-raises-london-berlin-salary-2027"
  }
},
{
  "id": "ecb-raises-deposit-rate-275-2026-12-18",
  "headline": "ECB raises rates again: deposit rate to 2.75% from 23 December, third hike of 2026",
  "date": "2026-12-18",
  "summary": "The European Central Bank raised its three key interest rates by 25 basis points on 17 December: the deposit facility rate rises to 2.75%, main refinancing to 2.90% and marginal lending to 3.15%, all effective 23 December 2026. Staff now see euro-area inflation averaging 3.1% in both 2026 and 2027 as the energy shock lingers.",
  "salaryAngle": "What it means for your salary: Berlin payslips do not move — €80,000 still lands as €4,004 a month against €854 warm rent — but savings finally earn. A household banking the flagship €2,066 a month builds a balance where a 2% account rate is worth about €496 a year on a full year's savings.",
  "sourceName": "European Central Bank (Monetary policy decisions, 17 December 2026)",
  "sourceUrl": "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html",
  "internalLink": {
    "label": "Guide: Living on €80K in Berlin",
    "url": "/guides/berlin-80k"
  }
},
{
  "id": "boj-raises-rate-15-percent-2026-12-18",
  "headline": "Bank of Japan raises rate to 1.5% — a 31-year high, with more hikes signalled",
  "date": "2026-12-18",
  "summary": "The Bank of Japan raised its policy rate by 25 basis points to 1.5% today, 18 December, in a 7–2 vote — the highest level since 1995 and its third hike of 2026. Core consumer inflation hit 2.6% in November, above the 2% target, and the Bank signalled it will keep raising rates as conditions allow, with no timetable given.",
  "salaryAngle": "What it means for your salary: Japan joins the Fed, ECB and Bank of England in a world where money costs real money again. For anyone paid in yen or holding yen savings, deposit rates should follow the policy rate up; for borrowers, variable-rate loans get repriced higher into 2027.",
  "sourceName": "Reuters (BOJ raises interest rates to 31-year high, 18 December 2026)",
  "sourceUrl": "https://www.reuters.com/markets/asia/boj-raises-interest-rates-31-year-high-2026-12-18/",
  "internalLink": {
    "label": "Salary After Tax Calculator",
    "url": "/salary-after-tax"
  }
},
{
  "id": "us-jobless-claims-181k-import-prices-2026-12-18",
  "headline": "US jobless claims fall to 181,000 — but import prices jump 0.8% as wage growth lags inflation",
  "date": "2026-12-18",
  "summary": "Initial US jobless claims fell 14,000 to a seasonally adjusted 181,000 in the week ended 12 December, back near 57-year lows, the Labor Department reported on 17 December. The same day, import prices were shown rising 0.8% in November and 9.7% year over year, the largest annual gain since June 2022, with food import prices up 1.5%.",
  "salaryAngle": "What it means for your salary: jobs look safe but pay is losing to prices — average hourly earnings grew 3.0% year over year in November against 3.7% CPI inflation. On $100,000 in New York ($5,894 net, $2,729 rent), a 3.0% raise adds roughly $150 a month net after tax while 3.7% inflation adds about $160 to monthly costs.",
  "sourceName": "Reuters via Korea Times (US weekly jobless claims, 17 December 2026)",
  "sourceUrl": "https://www.koreatimes.co.kr/world/20261218/us-weekly-jobless-claims-back-at-more-than-57-year-lows",
  "internalLink": {
    "label": "Guide: Living on $100K in NYC",
    "url": "/guides/nyc-100k"
  }
},
{
  "id": "canada-wages-match-inflation-24-2026-12-18",
  "headline": "Canada pay stops falling behind: wages and inflation both 2.4% in November",
  "date": "2026-12-18",
  "summary": "Average hourly wages in Canada rose 2.4% year over year in November 2026, exactly matching consumer price inflation of 2.4% (down from 3.1% in October), Statistics Canada data published this week show. Food prices rose 2.0% and rent 1.4%, while the Bank of Canada policy rate sits at 2.75% after its 9 December rise.",
  "salaryAngle": "What it means for your salary: real pay growth is zero, not negative, for the first time since June. In Toronto, CA$100,000 still lands as CA$6,184 a month against CA$2,382 new-lease rent and about CA$2,056 of savings — flat real pay means that savings line has to be defended, not assumed.",
  "sourceName": "Statistics Canada data via Buffer Financial Paycheque Pressure Monitor (17 December 2026)",
  "sourceUrl": "https://mybuffer.ca/blog/is-paycheque-pressure-easing-for-canadian-workers",
  "internalLink": {
    "label": "Guide: Living on CA$100K in Toronto",
    "url": "/guides/toronto-100k"
  }
},
{
  "id": "uk-cpi-inflation-36-november-2026-12-17",
  "headline": "UK inflation holds at 3.6% — still above pay growth, a day before the Bank of England decides",
  "date": "2026-12-17",
  "summary": "The ONS reported on 16 December that CPI inflation was 3.6% in the 12 months to November 2026, unchanged from October and below the 3.7% economists expected, as falling petrol prices offset rising clothing costs. Core inflation held at 2.8%, services at 3.7% and food inflation rose to 1.5%. The Bank of England announces its rate decision today, 17 December, with Bank Rate at 4% after November's rise.",
  "salaryAngle": "What it means for your salary: prices at 3.6% against regular pay growth of 3.4% means the average month still loses a little ground. On £75,000 in London, a 3.4% raise adds about £123 a month net while 3.6% inflation adds about £110 to rent-plus-everyday costs — a flat year, priced in our new analysis.",
  "sourceName": "Office for National Statistics (Consumer price inflation, November 2026)",
  "sourceUrl": "https://www.ons.gov.uk/economy/inflationandpriceindices",
  "internalLink": {
    "label": "UK real pay is flat — £75,000 in London in 2027",
    "url": "/blog/uk-real-pay-flat-london-75000-salary-2027"
  }
},
{
  "id": "australia-unemployment-48-november-2026-12-17",
  "headline": "Australia unemployment eases to 4.8% — but full-time jobs fell 41,800",
  "date": "2026-12-17",
  "summary": "The Australian Bureau of Statistics reported today, 17 December, that unemployment eased to 4.8% in November 2026 from 4.9% in October, with employment up 17,900 to 14,731,100. All the growth was part-time, up 59,700, while full-time employment fell 41,800 and hours worked slipped 0.2%. Participation held at 66.5% and underemployment rose to 6.3%.",
  "salaryAngle": "What it means for your salary: a softer full-time market weakens pay bargaining just as Sydney rents sit near A$3,033 a month for a typical one-bedroom. On our flagship Sydney salary about A$2,457 a month can reach savings — a cushion worth protecting while full-time hiring is this thin.",
  "sourceName": "Australian Bureau of Statistics (Labour Force, November 2026)",
  "sourceUrl": "https://www.abs.gov.au/statistics/labour/employment-and-unemployment/labour-force-australia/nov-2026",
  "internalLink": {
    "label": "Guide: Living on A$120K in Sydney",
    "url": "/guides/sydney-120k"
  }
},
{
  "id": "germany-minimum-wage-1460-deutschlandticket-2027-12-17",
  "headline": "Germany in January 2027: minimum wage €14.60, Deutschlandticket €66.80",
  "date": "2026-12-17",
  "summary": "Two enacted changes land on German budgets on 1 January 2027: the statutory minimum wage rises from €13.90 to €14.60 gross an hour, lifting the Minijob limit from €603 to €633 a month, and the Deutschlandticket rises from €63 to €66.80 a month, €3.80 more. The 70-cent wage rise is worth about €121 a month gross for a full-time minimum-wage worker.",
  "salaryAngle": "What it means for your salary: at the floor, January is a real raise; on an €80,000 Berlin salary it is a €3.80 ticket rise against €4,004 take-home pay and about €2,066 a month of savings. The rent you sign — €854 existing stock versus around €1,220 new-build — matters a hundred times more.",
  "sourceName": "DIHK (Minimum wage and Minijobs: update payroll from January)",
  "sourceUrl": "https://www.dihk.de/en/service-portal/for-business-owners-and-entrepreneurs/minimum-wage-and-minijobs-update-payroll-from-january--194914",
  "internalLink": {
    "label": "Berlin on €80,000 in 2027: the January changes",
    "url": "/blog/berlin-80000-salary-2027-january-changes"
  }
},
{
  "id": "euro-area-inflation-37-ecb-decision-2026-12-17",
  "headline": "Euro-area inflation 3.7%, energy up 18.1% — ECB decides today with deposit rate at 2.50%",
  "date": "2026-12-17",
  "summary": "Eurostat's November 2026 estimate put euro-area annual inflation at 3.7%, down from 4.0% in October, with energy prices up 18.1% year over year, services up 3.1% and core inflation at 2.4%; final November figures are due today, 17 December. The European Central Bank also announces its rate decision today, with the deposit facility rate at 2.50% since September and markets pricing a further rise.",
  "salaryAngle": "What it means for your salary: headline inflation is easing but energy is not, so heating and transport keep eating the raise. In Berlin, where warm rent of about €854 already includes heating, an €80,000 salary keeping about €2,066 a month is partly an energy story — warm rent is inflation insurance.",
  "sourceName": "Eurostat (Inflation in the euro area)",
  "sourceUrl": "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Inflation_in_the_euro_area",
  "internalLink": {
    "label": "Guide: Living on €80K in Berlin",
    "url": "/guides/berlin-80k"
  }
},
{
  "id": "uk-real-pay-flat-ons-2026-12-16",
  "headline": "UK pay growth slows to 3.4% — and after inflation, real pay is flat",
  "date": "2026-12-16",
  "summary": "The ONS reported on 15 December that regular pay grew 3.4% year over year in August–October 2026, down from 3.6%, with private-sector pay up 3.0% and public-sector pay up 4.7%. After inflation, regular pay was flat against CPI (0.0%) and down 0.2% against CPIH. The ONS also flagged that an HMRC payroll-data issue may have understated pay growth by about 0.2 points during 2026.",
  "salaryAngle": "What it means for your salary: a 3.4% raise that only matches prices leaves your month exactly where it was. Against London rent of £1,774 a month for a typical one-bedroom, flat real pay means the rent share does not shrink — your next real gain has to come from a bigger raise, a cheaper lease, or both.",
  "sourceName": "Office for National Statistics (Average weekly earnings, December 2026)",
  "sourceUrl": "https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/bulletins/averageweeklyearningsingreatbritain/latest",
  "internalLink": {
    "label": "Guide: Living on £75K in London",
    "url": "/guides/london-75k"
  }
},
{
  "id": "us-2027-standard-deduction-brackets-2026-12-16",
  "headline": "2027 standard deduction rises to $16,600 single, $33,200 joint — brackets widen ~3.2%",
  "date": "2026-12-16",
  "summary": "The IRS inflation adjustments for tax year 2027 (Revenue Procedure 2026-35) set the standard deduction at $16,600 for single filers, $33,200 for married couples filing jointly and $24,925 for heads of household, up $500, $1,000 and $775. The seven rates stay at 10% to 37%, with every bracket range widened by about 3.2%. The figures apply to 2027 income, reported on returns filed in 2028.",
  "salaryAngle": "What it means for your salary: the extra $500 deduction alone is worth $60 a year at a 12% marginal rate, $110 at 22% and $120 at 24% for a single filer — roughly $5 to $10 a month, with wider brackets adding a little more. January withholding should already reflect the new tables.",
  "sourceName": "Internal Revenue Service (IR-2026-133 / Rev. Proc. 2026-35)",
  "sourceUrl": "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts",
  "internalLink": {
    "label": "Your January 2027 paycheck: 3 changes",
    "url": "/blog/january-2027-paycheck-three-changes"
  }
},
{
  "id": "us-401k-limit-25500-2027-2026-12-16",
  "headline": "401(k) limit rises to $25,500 for 2027 — $1,000 more room from January",
  "date": "2026-12-16",
  "summary": "The IRS raised the employee 401(k) deferral limit to $25,500 for 2027, up from $24,500, in Notice 2026-66; the same limit covers 403(b), governmental 457 and Thrift Savings Plan deferrals. The age-50 catch-up rises to $8,500, the 60–63 catch-up is $11,750, and the IRA limit stays $7,500.",
  "salaryAngle": "What it means for your salary: using the extra $1,000 pre-tax at a 22% marginal rate saves $220 of tax but cuts take-home by $780 across the year — about $30 per biweekly paycheck. Worth it with budget slack and a full employer match; not worth funding from a credit card.",
  "sourceName": "Internal Revenue Service (IR-2026-136 / Notice 2026-66)",
  "sourceUrl": "https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500",
  "internalLink": {
    "label": "Your January 2027 paycheck: 3 changes",
    "url": "/blog/january-2027-paycheck-three-changes"
  }
},
{
  "id": "canada-average-weekly-earnings-september-2026-12-16",
  "headline": "Canada average weekly earnings CA$1,357.92, up 3.3% — the newcomer reality check",
  "date": "2026-12-16",
  "summary": "Statistics Canada's Survey of Employment, Payrolls and Hours put average weekly earnings at CA$1,357.92 in September 2026, up 0.5% on the month and 3.3% year over year. Professional, scientific and technical services averaged CA$1,940.86 a week; health care and social assistance averaged CA$1,191.01. The next payroll release, covering October, is scheduled for 23 December.",
  "salaryAngle": "What it means for your salary: CA$1,357.92 a week is about CA$70,612 a year gross across all employees — the honest anchor for anyone planning a move to Canada. A CA$100K Toronto salary is a strong professional outcome (about CA$6,184 a month take-home), not the default starting point.",
  "sourceName": "Statistics Canada (SEPH, September 2026)",
  "sourceUrl": "https://www150.statcan.gc.ca/n1/daily-quotidien/261126/dq261126a-eng.htm?",
  "internalLink": {
    "label": "Canada newcomer Toronto salary reality 2027",
    "url": "/blog/canada-newcomer-toronto-salary-reality-2027"
  }
},
{
  "id": "hmrc-christmas-seasonal-pay-check-2026-12-14",
  "headline": "Working Christmas shifts? HMRC says check your pay — £12.71 floor now, £13.21 in April 2027",
  "date": "2026-12-14",
  "summary": "HMRC urged seasonal workers on 14 December to check their festive pay: at least £12.71 an hour for 21+, £10.85 at 18–20 and £8.00 under 18 or apprentice, rising 3.9% in April 2027. Tips cannot count towards the minimum, and uniform deductions or unpaid opening and closing time can breach it. HMRC found £11.6 million of arrears for more than 62,000 workers in 2025–26.",
  "salaryAngle": "What it means for your salary: the April rise is worth about £975 a year full-time for a 21+ worker, and a £60 uniform deduction over a 120-hour Christmas job quietly cuts 50p an hour — enough to break the floor. Five minutes checking beats discovering it in January.",
  "sourceName": "GOV.UK / HM Revenue and Customs",
  "sourceUrl": "https://www.gov.uk/government/news/working-over-christmas-check-your-pay--2",
  "internalLink": {
    "label": "UK seasonal workers: check your pay (2027)",
    "url": "/blog/uk-christmas-seasonal-workers-check-your-pay-2027"
  }
},
{
  "id": "us-25-wage-bill-no-cbo-score-2026-12-14",
  "headline": "$25 federal wage bill has no CBO score yet — proposal, not law",
  "date": "2026-12-14",
  "summary": "The Working Families Living Wage Act (H.R.11298), introduced 9 December, would raise the federal minimum from $7.25 to $15 six months after enactment, then $18.33, $21.67 and $25 at two years. Reporting on 14 December confirms the Congressional Budget Office has not scored it or the other $25 bills; it sits in committee and changes no paycheck today. The BLS median hourly wage is $24.51.",
  "salaryAngle": "What it means for your salary: nothing yet — $25 an hour would be $52,000 a year full-time if it ever became law, but with no CBO score and no committee vote, plan 2027 on the wage you actually have, not the headline.",
  "sourceName": "The Center Square via Wyoming News (14 Dec 2026)",
  "sourceUrl": "https://www.wyomingnews.com/news/national/no-cost-estimate-for-bills-raising-minimum-wage-to-25/article_b2825b0c-9303-545b-aba8-a7a6a9e045f1.html",
  "internalLink": {
    "label": "$25 an hour is how much a year? 2027 math",
    "url": "/blog/25-dollars-an-hour-how-much-a-year-2027"
  }
},
{
  "id": "christmas-basket-inflation-91-2026-12-10",
  "headline": "Christmas costs up 9.1% — travel, not gifts, is doing the damage",
  "date": "2026-12-10",
  "summary": "Finder's Christmas basket rose 9.1% year over year against 3.7% overall CPI in November 2026 (BLS). Airfares are up 29.7% and gas 22.2%, while gift prices rose 4.3% and hosting food about 3.0%. Households start the season with record credit card balances of $1.29 trillion (Q3 2026, Federal Reserve Bank of New York).",
  "salaryAngle": "What it means for your salary: a $1,500 Christmas put on a card at the average 22.36% APR and paid at $75 a month costs about $394 in interest. Saving $125 a month from January pre-funds the same Christmas and keeps that $394 in your paycheck.",
  "sourceName": "Finder Christmas basket (BLS CPI based)",
  "sourceUrl": "https://www.finder.com/make-money-online/cost-of-christmas",
  "internalLink": {
    "label": "Keep Christmas off your credit card",
    "url": "/blog/keep-christmas-off-your-credit-card-paycheck-hack-2027"
  }
},
{
  "id": "realtor-minimum-wage-rent-november-2026-12-14",
  "headline": "Two minimum-wage workers can afford median rent in only 1 in 5 big US metros",
  "date": "2026-12-14",
  "summary": "Realtor.com's November 2026 rent report (14 December) puts median asking rent across the 50 largest metros at $1,689, up 0.2% year over year. A household with two full-time minimum-wage workers can afford that median in only 20% of those metros, and January's minimum-wage rises in 16 metros will not add a single metro to the affordable list if rents hold.",
  "salaryAngle": "What it means for your salary: even two full-time paychecks at the wage floor do not clear median rent in most big metros heading into 2027. Where you rent still decides more than a small raise does — check rent share before judging any offer.",
  "sourceName": "Realtor.com November 2026 Rent Report (PR Newswire)",
  "sourceUrl": "https://www.tradingview.com/news/prnewswire:c5fc32d79cf66:0-two-full-time-minimum-wage-workers-can-afford-the-median-rent-in-just-1-in-5-major-u-s-metros-realtor-com-november-rent-report/",
  "internalLink": {
    "label": "See the Salary-to-Rent Index",
    "url": "/reports/salary-to-rent-index"
  }
},
{
  "id": "snap-farm-bill-cost-share-delay-2026-12-14",
  "headline": "Farm bill would delay SNAP state cost-sharing to October 2029 — Senate next, not law yet",
  "date": "2026-12-14",
  "summary": "The farm bill passed the House on 11 December and heads to the Senate this week, FFIS reported on 14 December. It delays SNAP benefit cost-sharing by states from fiscal 2028 to fiscal 2030 (October 2029), with the same error-rate tiers; state admin costs are not delayed. It is not law until the Senate passes it and the President signs.",
  "salaryAngle": "What it means for your salary: if your household relies on SNAP alongside wages, benefits do not change because of this bill — the delay protects the 2027–28 food budget from state cost pressure, but only once it becomes law.",
  "sourceName": "FFIS Issue Brief (14 Dec 2026)",
  "sourceUrl": "https://ffis.org/issue-brief/negotiated-farm-bill-delays-snap-benefit-cost-share/",
  "internalLink": {
    "label": "Money Tips & Hacks",
    "url": "/money-tips"
  }
},
  {
    id: "social-security-cola-notices-december-2026-12-14",
    headline: "Social Security COLA notices land this month — 3.6% raise, about $68.50 kept after Part B",
    date: "2026-12-14",
    summary:
      "COLA notices for the 2027 increase are being mailed during December, SSA says, with most beneficiaries already able to see theirs in a my Social Security account. Benefits rise 3.6% in 2027: the average retired worker moves from $2,095 to $2,170 a month, SSI rises to $1,029 for an individual and $1,544 for a couple, and the taxable wage base rises to $192,300. Increased SSI and 3rd-of-the-month payments arrive early on 31 December 2026; everyone else is paid 13, 20 or 27 January 2027.",
    salaryAngle:
      "What it means for your salary: the headline raise is about $75 a month, but the standard Medicare Part B premium rises $6.50 to $209.40, so most retirees keep about $68.50 — $822 over the year. Workers earning above the old $184,500 wage base also pay up to $483.60 more Social Security tax in 2027.",
    sourceName: "Social Security Administration (2027 COLA fact sheet)",
    sourceUrl:
      "https://www.ssa.gov/cola/factsheets/2027.html",
    internalLink: { label: "Social Security COLA 2027: how much extra?", url: "/blog/social-security-cola-2027-how-much-extra" },
  },
  {
    id: "uk-national-living-wage-1321-april-2027-2026-12-14",
    headline: "UK National Living Wage rises to £13.21 in April 2027 — a 50p-an-hour raise",
    date: "2026-12-14",
    summary:
      "The Government has accepted the Low Pay Commission's recommendations: from 1 April 2027 the National Living Wage for workers aged 21 and over rises 3.9% to £13.21 an hour, the 18–20 rate rises to £11.27, and the 16–17 and apprentice rates rise to £8.31. The Commission expects the rate to protect living standards in real terms across the period to April 2027.",
    salaryAngle:
      "What it means for your salary: 50p an hour is worth £18.75 a week on a 37.5-hour week — about £975 a year gross full-time. Against London rent of £1,774 a month for a typical one-bedroom, the raise helps the month without changing the rent math, so where you live still decides what the wage can carry.",
    sourceName: "GOV.UK (Low Pay Commission recommendations)",
    sourceUrl:
      "https://www.gov.uk/government/news/lpc-recommendations-take-the-national-living-wage-to-1321",
    internalLink: { label: "Guide: Living on £75K in London", url: "/guides/london-75k" },
  },
  {
    id: "germany-minimum-wage-1460-january-2027-2026-12-14",
    headline: "Germany's minimum wage rises to €14.60 on 1 January 2027",
    date: "2026-12-14",
    summary:
      "Germany's statutory minimum wage increases from €13.90 to €14.60 gross an hour on 1 January 2027, the German Chamber of Commerce and Industry reminded employers on 12 December. The Minijob earnings limit rises with it, from €603 to an average of €633 a month. At 40 hours a week, the new floor pays about €2,531 a month gross.",
    salaryAngle:
      "What it means for your salary: the 70-cent rise is worth about €121 a month gross full-time. In Berlin, where a typical warm-rent 50m² home in existing stock runs about €854, a full-time minimum-wage salary still leaves rent claiming a large share of take-home pay — the raise narrows the squeeze rather than ending it.",
    sourceName: "DIHK (German Chamber of Commerce and Industry)",
    sourceUrl:
      "https://www.dihk.de/en/service-portal/for-business-owners-and-entrepreneurs/minimum-wage-and-minijobs-update-payroll-from-january--194914",
    internalLink: { label: "Guide: Living on €80K in Berlin", url: "/guides/berlin-80k" },
  },
  {
    id: "dubai-new-lease-rents-fall-2026-12-14",
    headline: "Dubai new-lease rents fall 9.1% — movers and negotiators win heading into 2027",
    date: "2026-12-14",
    summary:
      "Tenants signing a new Dubai apartment lease between August and October 2026 paid a median 9.1% less than the same homes let for in 2025, and 73% of new leases signed below their previous rent, in a fäm Properties analysis of more than 35,000 registered tenancy contracts. Renewals held firmer, and freehold areas registered 384,954 rental contracts from January to November 2026, up 6.5% on 2025.",
    salaryAngle:
      "What it means for your salary: on an AED 25,000 tax-free monthly salary with Marina rent of AED 7,292, a 9% rent reduction is worth roughly AED 656 a month straight into savings. In this market, moving or negotiating at renewal beats quietly renewing — rent share, not salary size, is where the 2027 gain sits.",
    sourceName: "fäm Properties analysis of Dubai Land Department contracts (via Cresco Real Estate)",
    sourceUrl:
      "https://crescorealestate.ae/dubai-rents-2026-new-tenants-pay-less-renewals-hold/",
    internalLink: { label: "Is AED 25,000 a good salary in Dubai in 2027?", url: "/blog/is-aed-25000-a-good-salary-in-dubai-2027" },
  },
  {
    id: 'minimum-wage-january-1-2027-michigan-2026-12-13',
    headline: '16 states raise minimum pay on 1 January 2027 — Michigan jumps $1.27 to $15.00',
    date: '2026-12-13',
    summary:
      'Sixteen states lift their minimum wage on 1 January 2027, according to the Economic Policy Institute’s compilation of state agency announcements. Michigan makes the biggest jump, up $1.27 to $15.00 an hour; Washington goes highest at $17.73, Connecticut reaches $17.48 and California $17.40. More than 6.6 million workers are affected, gaining about $645 a year on average, while the federal floor stays at $7.25.',
    salaryAngle:
      'What it means for your salary: Michigan’s raise alone is worth $50.80 a week — $2,641.60 a year full-time before tax. Even so, a 30%-of-pay rent budget on $15.00 an hour is $780 a month, well under the $1,400 US median one-bedroom rent, so the raise helps the month without yet fixing the rent math.',
    sourceName: 'Economic Policy Institute',
    sourceUrl:
      'https://www.epi.org/blog/sixteen-states-will-raise-their-minimum-wages-on-january-1-lifting-pay-for-over-6-6-million-workers/',
    internalLink: { label: 'Minimum wage 2027 by state', url: '/blog/minimum-wage-2027-by-state-january-1-raises' },
  },
  {
    id: 'irs-2027-brackets-100k-paycheck-2026-12-13',
    headline: '2027 IRS brackets are set — a $100,000 paycheck keeps about $280 more',
    date: '2026-12-13',
    summary:
      'The IRS published the 2027 inflation adjustments in Revenue Procedure 2026-35: the single standard deduction rises to $16,600 and bracket thresholds move up with inflation. A single filer earning $100,000 in a state with no income tax takes home $79,461 in 2027 — $6,622 a month, about $280 a year more than under 2026 rules. The 401(k) contribution limit also rises to $25,500.',
    salaryAngle:
      'What it means for your salary: the same $100,000 offer quietly pays a little more in 2027 without any raise. But where you earn it still matters far more — in New York City that salary lands at $5,894 a month against typical one-bedroom rent of $2,729.',
    sourceName: 'Internal Revenue Service (Rev. Proc. 2026-35)',
    sourceUrl:
      'https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts',
    internalLink: { label: 'Is $100,000 a good salary in 2027?', url: '/blog/is-100000-a-good-salary-in-2027' },
  },
  {
    id: 'us-rents-flat-december-2026-12-13',
    headline: 'US rents are flat in December — median asking rent $1,699, one-bedrooms $1,400',
    date: '2026-12-13',
    summary:
      'Average Rent’s December 2026 report puts the US median asking rent at $1,699 a month across 152,100 tracked units, while Easy Rental’s December tracker holds the median one-bedroom at $1,400, unchanged from November, across more than 1.75 million listings. About 30% of single-unit listings have cut their asking price, by a median $100.',
    salaryAngle:
      'What it means for your salary: flat rents plus widespread price cuts give renters rare negotiating room heading into 2027 — a $100 cut is $1,200 a year back in your pocket. Carrying a $1,400 one-bedroom inside the 30% rule still needs about $56,000 a year gross, so where you rent matters as much as what you earn.',
    sourceName: 'Average Rent (US National Rent Report, December 2026)',
    sourceUrl: 'https://average-rent.com/rent-report/',
    internalLink: { label: 'See the Salary-to-Rent Index', url: '/reports/salary-to-rent-index' },
  },
  {
    id: 'propertymark-london-rent-salary-2026-12-13',
    headline: 'London rent now needs a £67,590 salary, Propertymark finds',
    date: '2026-12-13',
    summary:
      'Average agreed rents rose in eight of 11 UK regions between October and November 2026, according to Propertymark’s latest tracker. London remains the most expensive market: an average agreed rent of £2,253 a month carries a representative salary requirement of £67,590 a year, calculated at 30 times the monthly rent — the referencing bar letting agents typically apply.',
    salaryAngle:
      'What it means for your salary: in London the referencing test, not just the rent itself, decides who can sign a lease — an average home now asks for a £67,590 gross salary before a tenant is even approved. On a £75,000 salary, rent and everyday costs still leave about £1,461 a month, which shows how much headroom that threshold really demands.',
    sourceName: 'Propertymark (via The Intermediary)',
    sourceUrl:
      'https://theintermediary.co.uk/2026/12/agreed-rents-rise-as-supply-and-demand-pressures-persist-propertymark/',
    internalLink: { label: 'Guide: Living on £75K in London', url: '/guides/london-75k' },
  },
  {
    id: 'h1b-prevailing-wage-final-rule-2026-12-11',
    headline: 'H-1B prevailing wages jump from 9 February 2027 — every level rises sharply',
    date: '2026-12-11',
    summary:
      'The US Department of Labor published a final rule on 11 December 2026 raising H-1B prevailing wage levels, effective for filings on or after 9 February 2027. Level 1 moves from the 17th to the 34th percentile (+33.39%), Level 2 from the 34th to the 52nd (+24.47%), Level 3 from the 50th to the 70th (+20.79%) and Level 4 from the 67th to the 88th (+21.68%).',
    salaryAngle:
      'What it means for your salary: an H-1B offer priced at the old wage levels may no longer clear the bar in 2027 — the same job, in the same city, will need a materially higher salary to file. If you are negotiating a 2027 start, check which wage level your role falls under and what the new percentile pays before you judge the offer.',
    sourceName: 'SHRM (DOL final rule report)',
    sourceUrl: 'https://www.shrm.org/topics-tools/news/talent-acquisition/dol-final-rule-to-raise-h-1b-wage-requirements',
    internalLink: { label: 'Check your take-home pay', url: '/salary-after-tax' },
  },
  {
    id: 'us-cpi-rent-2026-12-10',
    headline: 'US inflation is 3.7% \u2014 and rent is still climbing',
    date: '2026-12-10',
    summary:
      'Consumer prices dipped 0.1% in November 2026 but are still up 3.7% on a year ago, the Bureau of Labor Statistics reported on 10 December. Shelter costs rose 3.7% year on year and rent of a primary residence 3.0% \u2014 housing inflation is not cooling even as the headline number softens.',
    salaryAngle:
      'What it means for your salary: rent rising 3.0% a year quietly eats a typical pay rise before it reaches savings. The share of take-home pay your rent claims \u2014 not the gross salary \u2014 is the number that decides whether 2027 feels richer.',
    sourceName: 'US Bureau of Labor Statistics (CPI release)',
    sourceUrl: 'https://www.bls.gov/news.release/archives/cpi_12102026.htm',
    internalLink: { label: 'See the Salary-to-Rent Index', url: '/reports/salary-to-rent-index' },
  },
  {
    id: 'fed-rate-hike-2026-12-09',
    headline: 'The Fed raises rates again \u2014 borrowing gets pricier heading into 2027',
    date: '2026-12-09',
    summary:
      'The Federal Reserve raised its target range by a quarter point to 4\u20134.25% on 9 December 2026, in a unanimous 12\u20130 vote. It is the second hike of 2026, after September, with inflation still running above the Fed\u2019s 2% target.',
    salaryAngle:
      'What it means for your salary: higher rates raise the cost of variable-rate debt \u2014 credit cards and some loans \u2014 and keep mortgage costs elevated, which feeds into rents. Savings accounts, at least, finally pay meaningful interest. Watch the share of your paycheck that debt and housing claim in 2027.',
    sourceName: 'Federal Reserve (FOMC statement)',
    sourceUrl:
      'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm',
    internalLink: { label: 'Check your take-home pay', url: '/salary-after-tax' },
  },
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
