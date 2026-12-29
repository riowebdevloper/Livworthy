/**
 * Per-page featured images (Google Discover / Open Graph / Twitter cards).
 *
 * Every entry is a 1200×630 image built for that page — real city
 * photography with a solid brand panel (T4 postcard layout), or a clean
 * solid-navy design where a photo does not fit. Figures printed on the
 * images are the independently verified take-home figures for each
 * flagship guide; no other numbers appear. Photo credits and licences
 * live in public/images/featured/SOURCES.md.
 *
 * The SEO generator (scripts/generate-seo.ts, renderPageHtml) consults
 * this registry by canonical path whenever a page does not declare its
 * own `featuredImage`. Pages with no entry keep the template default
 * (the LivWorthy logo) as their og:image.
 */
export interface FeaturedImage {
  /** Root-relative path of the image file under public/. */
  src: string;
  width: number;
  height: number;
  /** Descriptive alt text, emitted as og:image:alt / twitter:image:alt. */
  alt: string;
}

const img = (src: string, alt: string): FeaturedImage => ({
  src: `/images/featured/${src}`,
  width: 1200,
  height: 630,
  alt,
});

/** Keyed by canonical path (no trailing slash, except the homepage '/'). */
export const FEATURED_IMAGES: Record<string, FeaturedImage> = {
  '/blog/january-2027-first-paycheck-reset': img(
    'money-withholding.jpg',
    'Checking a payslip at home: January 2027 first paycheck reset, HSA $4,500 or $9,000, health FSA $3,500, 401(k) $25,500'
  ),
  '/blog/uk-energy-price-cap-january-2027-salary-after-bills': img(
    'money-utilities.jpg',
    'Household utility bills at home: UK energy price cap up 26% from 1 January 2027, typical bill £1,723 to £2,166, Ofgem'
  ),
  '/blog/student-loan-autopay-deadline-december-31-2026': img(
    'money-bank-fees.jpg',
    'Checking loan statements at a desk: student loan auto pay deadline 31 December 2026, 1% rate cut through June 2028, Federal Student Aid'
  ),
  '/blog/side-hustle-2027-median-200-a-month-plan': img(
    'earn-freelancing.jpg',
    'Working on a laptop in the evening: side hustle in 2027, median $200 a month Bankrate, 41% of KashKick members plan to start or grow one'
  ),
  '/blog/401k-2027-how-much-per-paycheck': img(
    'money-raise.jpg',
    'Colleagues talking at work: 401(k) 2027 limit $25,500, about $981 per two-week paycheck, catch-up $8,500 at 50 and older, IRS Notice 2026-66'
  ),
  '/blog/is-50000-a-good-salary-in-2027': img(
    'money-grocery.jpg',
    'Groceries and everyday costs at home: is $50,000 a good salary in 2027, about $3,535 a month take-home single federal-only, about 22% below BLS median pay of $1,232 a week'
  ),
  '/blog/is-60000-a-good-salary-in-2027': img(
    'money-grocery.jpg',
    'Groceries and everyday costs at home: is $60,000 a good salary in 2027, about $4,205 a month take-home single federal-only, about 6% below BLS median pay of $1,232 a week'
  ),
  '/blog/hsa-2027-how-much-per-paycheck': img(
    'money-bank-fees.jpg',
    'Checking bank and health statements at a desk: HSA 2027 limit $4,500 self-only or $9,000 family, about $173 or $346 per two-week paycheck, IRS Revenue Procedure 2026-24'
  ),
  '/blog/is-75000-a-good-salary-in-2027': img(
    'money-grocery.jpg',
    'Groceries and everyday costs at home — is $75,000 a good salary in 2027: about $5,156 a month take-home single federal-only, about 17% above BLS median pay of $1,232 a week'
  ),
  '/blog/roth-ira-2027-how-much-per-paycheck': img(
    'money-bank-fees.jpg',
    'Checking bank and retirement statements at a desk — Roth IRA 2027: $7,500 limit, $625 a month or about $288 per two-week paycheck, IRS Notice 2026-66'
  ),
  '/blog/minimum-wage-january-2027-first-paycheck-check': img(
    'money-raise.jpg',
    'Colleagues talking at work — minimum wage January 2027 first paycheck check: Michigan $15.00, Washington $17.73, 16 states raising pay'
  ),
  '/blog/christmas-debt-january-paycheck-2027': img(
    'money-withholding.jpg',
    'Checking a payslip with a calculator at home — Christmas debt and your January paycheck 2027: average balance $1,240, about $221 a month clears it by June'
  ),
  '/blog/am-i-behind-financially-for-my-age-2027': img(
    'money-raise.jpg',
    'Colleagues talking at work — am I behind financially for my age in 2027: median retirement balance $21,000 under 35, $61,000 at 35-44, $133,000 at 45-54 among families with an account (Fed SCF 2025)'
  ),
  '/blog/dividends-as-percent-of-salary-2027': img(
    'money-bank-fees.jpg',
    'Checking bank statements at a desk — dividends as a percent of salary in 2027: about $41,100 invested at an illustrative 3% yield replaces one week of median US pay of $1,232'
  ),
  '/life-stages/first-paycheck-7-moves-first-year-saving-2027': img(
    'money-withholding.jpg',
    'Checking a first payslip with a calculator at home — 7 first-paycheck moves for 2027: FICA takes 7.65%, first cushion target $1,000, median full-time pay $1,232 a week'
  ),
  '/blog/christmas-holiday-debt-january-payoff-plan-2027': img(
    'money-withholding.jpg',
    'Checking a payslip with a calculator at home — Christmas holiday debt payoff plan 2027: average balance $1,240, about $221 a month clears it by June at 22.36% APR'
  ),
  '/blog/spain-minimum-wage-2027-1286-euros-january-pay': img(
    'money-raise.jpg',
    'Colleagues talking at work — Spain minimum wage 2027: €1,286 a month in 14 payments, €18,004 a year from 1 January 2027, with no IRPF at that level'
  ),
  '/money-tips/last-5-days-christmas-bnpl-january-trap-2027': img(
    'money-withholding.jpg',
    'Checking a payslip at a desk — last 5 days before Christmas: a $250 cash cap against the BNPL January trap, average 2026 holiday debt $1,240'
  ),
  '/tax/uk-april-2027-pay-changes-living-wage-frozen-allowance': img(
    'guide-london-75k.jpg',
    'London skyline — UK April 2027 pay changes: National Living Wage £13.21 an hour, personal allowance frozen at £12,570, against a £75,000 London salary'
  ),
  '/blog/christmas-money-gifts-how-much-cash-fits-your-salary-2027': img(
    'money-grocery.jpg',
    'A family shopping together — Christmas money gifts in 2027: average planned gift spend $1,011, median $500, sized against real take-home pay'
  ),
  '/family/uk-energy-price-cap-january-2027-household-bills-salary': img(
    'money-utilities.jpg',
    'Household bills at a desk — UK energy price cap rises 26% to £2,166 a year from 1 January 2027: what it does to a £75,000 London salary'
  ),
  '/': img(
    'homepage-new-york-skyline.jpg',
    'Manhattan skyline at dusk over the Hudson River, New York City — LivWorthy salary and cost-of-living intelligence'
  ),
  '/blog': img(
    'blog-index.jpg',
    'The LivWorthy Blog — salary, tax and cost of living explained in plain English with verified figures'
  ),
  '/blog/bank-of-england-holds-ecb-raises-london-berlin-salary-2027': img(
    'compare-london-vs-berlin.jpg',
    'London and Berlin skylines compared — Bank of England holds at 4% while the ECB raises to 2.75%: what it does to a £75,000 London and €80,000 Berlin salary in 2027'
  ),
  '/money-tips/high-yield-savings-switch-2027': img(
    'money-bank-fees.jpg',
    'A man using an ATM — the 2027 savings switch: move idle savings from 0.39% to about 4.40% and keep $401 a year more on every $10,000'
  ),
  '/blog/berlin-80000-salary-2027-january-changes': img(
    'guide-berlin-80k.jpg',
    'Berlin skyline — €80,000 in Berlin in 2027: €4,004 a month take-home pay, €854 warm rent, about €2,066 a month left for savings'
  ),
  '/blog/uk-real-pay-flat-london-75000-salary-2027': img(
    'guide-london-75k.jpg',
    'Tower Bridge and the City of London at dusk — UK real pay flat: £75,000 in London is £4,505 a month take-home against £1,774 rent'
  ),
  '/blog/january-2027-paycheck-three-changes': img(
    'blog-gross-vs-net-salary.jpg',
    'Your January 2027 paycheck: standard deduction $16,600 single, Social Security wage base $192,300 and a $25,500 401(k) limit — what changes and who keeps more'
  ),
  '/blog/canada-newcomer-toronto-salary-reality-2027': img(
    'guide-toronto-100k.jpg',
    'Toronto skyline and the CN Tower at dusk — newcomer salary reality: CA$100,000 is CA$6,184 a month take-home against CA$2,382 new-lease rent'
  ),
  '/blog/gross-vs-net-salary-explained': img(
    'blog-gross-vs-net-salary.jpg',
    'Gross vs net salary: what your offer letter is not telling you — a $100K salary in New York City is $5,894 a month take-home'
  ),
  '/blog/how-much-of-your-salary-should-go-to-rent': img(
    'report-salary-to-rent-index.jpg',
    'The 2026 Salary-to-Rent Ratio Index — rent takes 57% of take-home pay in New York City and 30% in Austin, ranked across 10 major global cities'
  ),
  '/blog/is-100000-good-salary-in-toronto': img(
    'guide-toronto-100k.jpg',
    'Toronto skyline and the CN Tower at dusk — is CA$100,000 a good salary in Toronto? CA$6,184 a month take-home pay'
  ),
  '/blog/is-75000-good-salary-london': img(
    'guide-london-75k.jpg',
    'Tower Bridge and the City of London at dusk — is £75,000 a good salary in London? £4,505 a month take-home pay'
  ),
  '/blog/dubai-tax-free-salary-not-cost-free': img(
    'guide-dubai-300k.jpg',
    'Dubai skyline and the Burj Khalifa silhouetted at sunset — tax-free in Dubai, not cost-free: AED 300,000 is AED 25,000 a month take-home pay'
  ),
  '/blog/is-80000-good-salary-in-berlin': img(
    'guide-berlin-80k.jpg',
    'Berlin skyline — is \u20ac80,000 a good salary in Berlin? \u20ac4,004 a month take-home pay, about \u20ac2,066 a month left for savings'
  ),
  '/guides/nyc-100k': img(
    'guide-new-york-100k.jpg',
    'New York City skyline over the Hudson River — $100K salary guide: $5,894 a month take-home pay'
  ),
  '/guides/london-75k': img(
    'guide-london-75k.jpg',
    'Tower Bridge and the City of London at dusk — £75K salary guide: £4,505 a month take-home pay'
  ),
  '/guides/berlin-80k': img(
    'guide-berlin-80k.jpg',
    'Brandenburg Gate illuminated at night, Berlin — €80K salary guide: €4,004 a month take-home pay'
  ),
  '/guides/dubai-300k': img(
    'guide-dubai-300k.jpg',
    'Dubai skyline and the Burj Khalifa silhouetted at sunset — AED 300K salary guide: AED 25,000 a month take-home pay'
  ),
  '/guides/toronto-100k': img(
    'guide-toronto-100k.jpg',
    'Toronto skyline and the CN Tower at dusk — CA$100K salary guide: CA$6,184 a month take-home pay'
  ),
  '/guides/sydney-120k': img(
    'guide-sydney-120k.jpg',
    'Sydney Opera House and harbour illuminated at night — A$120K salary guide: A$7,590 a month take-home pay'
  ),
  '/reports/salary-to-rent-index': img(
    'report-salary-to-rent-index.jpg',
    'The 2026 Salary-to-Rent Ratio Index — how much of a professional salary rent consumes, ranked across 10 major global cities'
  ),
  '/compare/london-vs-berlin': img(
    'compare-london-vs-berlin.jpg',
    'London Tower Bridge and Berlin skyline side by side — take-home pay compared: London £4,505 a month, Berlin €4,004 a month'
  ),
  '/compare/new-york-vs-toronto': img(
    'compare-new-york-vs-toronto.jpg',
    'New York City and Toronto skylines side by side — take-home pay compared: New York $5,894 a month, Toronto CA$6,184 a month'
  ),
  '/compare/dubai-vs-riyadh': img(
    'compare-dubai-vs-riyadh.jpg',
    'Dubai Burj Khalifa and Riyadh Kingdom Centre side by side — Dubai AED 25,000 a month take-home, Riyadh saves SAR 15,174 a month'
  ),
  '/business': img(
    'guide-dubai-300k.jpg',
    'Dubai skyline and the Burj Khalifa silhouetted at sunset — LivWorthy business guides: which business works best, and where'
  ),
  '/jobs': img(
    'guide-new-york-100k.jpg',
    'New York City skyline — LivWorthy jobs and career guides: trending and AI-safe jobs ranked by pay after rent'
  ),
  '/rent': img(
    'report-salary-to-rent-index.jpg',
    'The LivWorthy Salary-to-Rent Ratio Index — rent and housing guides: how much rent your salary can really carry'
  ),
  '/salary': img('blog-gross-vs-net-salary.jpg', 'Gross vs net salary — LivWorthy salary and take-home pay guides: what your salary actually becomes after tax and rent'),
  '/salary/how-much-of-your-salary-you-actually-keep-2027': img('blog-gross-vs-net-salary.jpg', 'Gross vs net salary — how much of your salary you actually keep after tax and rent'),
  '/salary/reading-your-payslip-where-the-money-goes-2027': img('money-withholding.jpg', 'A woman doing paperwork with a calculator at home — reading your payslip, where the money goes'),
  '/salary/hourly-pay-to-salary-what-your-rate-really-means-2027': img('money-raise.jpg', 'Colleagues talking around a table at work — hourly pay to salary, what your rate really means a month'),
  '/tax': img(
    'blog-gross-vs-net-salary.jpg',
    'Gross vs net salary — LivWorthy tax comparisons: where you keep the most of what you earn'
  ),
  '/business-ideas': img(
    'guide-london-75k.jpg',
    'Tower Bridge and the City of London at dusk — LivWorthy business ideas by budget, with honest startup-cost math'
  ),
  '/salary-vs-city': img(
    'compare-new-york-vs-toronto.jpg',
    'New York City and Toronto skylines side by side — LivWorthy salary vs city fit: what salary you need in each city'
  ),
  '/life-stages': img(
    'homepage-new-york-skyline.jpg',
    'Manhattan skyline at dusk — LivWorthy money by life stage: student, first job, family, retiree'
  ),
  '/budgeting': img('blog-gross-vs-net-salary.jpg', 'Gross vs net salary — LivWorthy everyday money and budgeting guides'),
  '/saving': img('guide-berlin-80k.jpg', 'Berlin skyline — LivWorthy saving and emergency fund guides'),
  '/debt': img('guide-new-york-100k.jpg', 'New York City skyline — LivWorthy debt, loans and credit guides'),
  '/investing': img('guide-sydney-120k.jpg', 'Sydney Opera House at night — LivWorthy investing basics education'),
  '/retirement': img('guide-dubai-300k.jpg', 'Dubai skyline at sunset — LivWorthy retirement and pension guides'),
  '/family': img('guide-toronto-100k.jpg', 'Toronto skyline and CN Tower at dusk — LivWorthy family and household money guides'),
  '/travel': img('compare-dubai-vs-riyadh.jpg', 'Dubai and Riyadh skylines — LivWorthy travel and relocation money guides'),
  '/health': img('guide-london-75k.jpg', 'Tower Bridge and City of London — LivWorthy health and insurance money guides'),
  '/education': img('guide-berlin-80k.jpg', 'Berlin skyline — LivWorthy education money and studying abroad guides'),
  '/banking': img('blog-index.jpg', 'LivWorthy banking and money tools guides — fees, currency and sending money home'),
  '/tools': img('blog-index.jpg', 'LivWorthy money calculators — budget, debt, rent vs buy, tax and more, formula shown'),
  '/glossary': img('blog-gross-vs-net-salary.jpg', 'Gross vs net salary — LivWorthy finance glossary in plain English'),
  '/rankings/best-cities-to-save-2027': img('compare-new-york-vs-toronto.jpg', 'New York and Toronto skylines — best cities to save money in 2027, ranked by savings share'),
  '/how-we-make-money': img('homepage-new-york-skyline.jpg', 'Manhattan skyline at dusk — how LivWorthy makes money and stays independent'),
  '/professions': img('professions-index.jpg', 'LivWorthy profession salaries after tax — 12 professions, BLS wages, verified tax and sourced rent'),
  '/professions/registered-nurse': img('profession-registered-nurse.jpg', 'Registered Nurse salary after tax — median $97,550 a year (BLS OEWS May 2025), take-home and rent math by state'),
  '/professions/software-developer': img('profession-software-developer.jpg', 'Software Developer salary after tax — median $135,980 a year (BLS OEWS May 2025), take-home and rent math by state'),
  '/professions/teacher': img('profession-teacher.jpg', 'Teacher salary after tax — median $72,040 a year (BLS OEWS May 2025), take-home and rent math by state'),
  '/professions/truck-driver': img('profession-truck-driver.jpg', 'Truck Driver salary after tax — median $58,640 a year (BLS OEWS May 2025), take-home and rent math by state'),
  '/professions/electrician': img('profession-electrician.jpg', 'Electrician salary after tax — median $63,190 a year (BLS OEWS May 2025), take-home and rent math by state'),
  '/professions/data-scientist': img('profession-data-scientist.jpg', 'Data Scientist salary after tax — median $120,230 a year (BLS OEWS May 2025), take-home and rent math by state'),
  '/professions/accountant': img('profession-accountant.jpg', 'Accountant salary after tax — median $83,680 a year (BLS OEWS May 2025), take-home and rent math by state'),
  '/professions/pharmacist': img('profession-pharmacist.jpg', 'Pharmacist salary after tax — median $140,910 a year (BLS OEWS May 2025), take-home and rent math by state'),
  '/professions/police-officer': img('profession-police-officer.jpg', 'Police Officer salary after tax — median $76,210 a year (BLS OEWS May 2025), take-home and rent math by state'),
  '/professions/civil-engineer': img('profession-civil-engineer.jpg', 'Civil Engineer salary after tax — median $100,840 a year (BLS OEWS May 2025), take-home and rent math by state'),
  '/professions/marketing-manager': img('profession-marketing-manager.jpg', 'Marketing Manager salary after tax — median $166,790 a year (BLS OEWS May 2025), take-home and rent math by state'),
  '/professions/hr-specialist': img('profession-hr-specialist.jpg', 'HR Specialist salary after tax — median $75,940 a year (BLS OEWS May 2025), take-home and rent math by state'),
  '/earn-money-online': img('earn-hub.jpg', 'A young person working on a laptop at home with headphones — LivWorthy Earn Money Online: legitimate routes, realistic pay, honest math'),
  '/earn-money-online/start-freelancing-first-year-math-2027': img('earn-freelancing.jpg', 'A freelancer focused on her laptop at a home desk — how to start freelancing in 2027, realistic first-year math'),
  '/earn-money-online/remote-job-salary-reality-2027': img('earn-remote-job.jpg', 'A woman working on a laptop from her living room sofa — remote job salary reality 2027, scarce postings and real pay'),
  '/earn-money-online/content-creator-income-reality-2027': img('earn-creator.jpg', 'A creator recording a video at home with a camera on a tripod — content creator income reality, what views actually pay'),
  '/earn-money-online/sell-digital-products-fees-math-2027': img('earn-digital-products.jpg', 'A couple packing online orders at a small-business table — sell digital products in 2027, Etsy vs Gumroad vs KDP fee math'),
  '/earn-money-online/online-tutoring-pay-after-fees-2027': img('earn-tutoring.jpg', 'A tutor teaching a student over a laptop video call — online tutoring pay in 2027 after platform fees'),
  '/earn-money-online/affiliate-marketing-ai-tools-income-2027': img('earn-affiliate-ai.jpg', 'A person shopping on their phone at home — affiliate marketing and AI-tool income 2027, commissions honestly'),
  '/earn-money-online/side-hustle-tax-platform-fees-2027': img('earn-tax-fees.jpg', 'A person working through tax paperwork with a phone calculator — side-hustle tax and platform fees, what you actually keep'),
  '/money-tips': img('money-subscription.jpg', 'A woman checking her phone on the sofa at home — LivWorthy Money Tips and Hacks, keep more of your paycheck'),
  '/money-tips/subscription-audit-cancel-unused-2027': img('money-subscription.jpg', 'A woman checking her phone on the sofa at home — the 2027 subscription audit, find the $252 a year you never use'),
  '/money-tips/cut-grocery-bill-without-eating-worse-2027': img('money-grocery.jpg', 'A family grocery shopping with a cart in a supermarket — cut your grocery bill in 2027 without eating worse'),
  '/money-tips/lower-utility-bills-renters-2027': img('money-utilities.jpg', 'A woman at a desk working through household bills — lower utility bills for renters in 2027'),
  '/money-tips/negotiate-salary-raise-2027': img('money-raise.jpg', 'Colleagues talking around a table at work — negotiate a salary raise in 2027 and beat the merit budget'),
  '/money-tips/tax-withholding-w4-refund-trap-2027': img('money-withholding.jpg', 'A woman doing paperwork with a calculator at home — tax withholding and the W-4 refund trap'),
  '/money-tips/avoid-bank-fees-overdraft-2027': img('money-bank-fees.jpg', 'A man using an ATM — avoid bank fees and overdraft traps in 2027'),
  '/money-tips/cut-commute-cost-2027': img('money-commute.jpg', 'Commuters waiting on a train platform in the morning — cut your commute cost in 2027'),
  '/blog/uk-christmas-seasonal-workers-check-your-pay-2027': img('money-withholding.jpg', 'A seasonal worker checking payslip paperwork with a calculator at home — UK Christmas workers, check your pay: £12.71 an hour now, £13.21 from April 2027'),
  '/blog/keep-christmas-off-your-credit-card-paycheck-hack-2027': img('money-grocery.jpg', 'A family shopping together with a cart before Christmas — keep Christmas off your credit card and save about $394 in interest'),
};
