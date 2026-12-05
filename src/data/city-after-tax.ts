/**
 * "Salary After Tax in <City>" sections for the flagship city pages
 * (SEO Gap 5 — the niche's most commercial query pattern previously had no
 * dedicated indexable home; the remedy deepens the existing city pages
 * instead of resurrecting thin per-city calculator shells).
 *
 * FIGURE DISCIPLINE:
 * - Band figures are produced by RUNNING the site's own verified statutory
 *   tax adapters (TaxRegistry) for a single filer, Tax Year 2026.
 * - The flagship band of each city is OVERRIDDEN with the independently
 *   verified figure (13 Nov 2026 external-calculator verification set) —
 *   the adapter output is never allowed to contradict the verified figure
 *   on the row searchers actually land on.
 * - Berlin: the DE adapter's output at the flagship band deviates from the
 *   verified figure by ~€533/month (effective rate 47.9% vs verified
 *   39.9%), so the multi-band table is HELD for Berlin. Only the verified
 *   €80,000 example is published until the engine is reconciled.
 */

import { CITIES } from './locations';
import { TaxRegistry } from '../engines/tax/tax-registry';
import { createMoney, toMajor } from '../lib/money';
import type { TaxProfile } from '../types/tax';

export interface AfterTaxFaq {
  q: string;
  a: string;
}

export interface VerifiedFlagship {
  gross: number;
  netYear: number;
  netMonth: number;
  effPct: number; // one decimal, e.g. 29.1
}

export interface CityAfterTaxProfile {
  cityId: string;
  /** Salary bands to tabulate. Empty array = band table held (see berlin). */
  bands: number[];
  flagship: VerifiedFlagship;
  intro: string;
  basisNote: string;
  faqs: AfterTaxFaq[];
}

export const CITY_AFTER_TAX: Record<string, CityAfterTaxProfile> = {
  nyc: {
    cityId: 'nyc',
    bands: [60000, 80000, 100000, 120000, 150000],
    flagship: { gross: 100000, netYear: 70879, netMonth: 5907, effPct: 29.1 },
    intro:
      'If you earn $100,000 in New York City, your salary after tax is $70,879 a year — $5,907 a month in your account. No other major US city taxes a paycheck three ways at once: federal income tax, Social Security and Medicare (FICA), New York State tax, and the New York City resident income tax all come off the same salary, taking 29.1% in total for a single filer on the standard deduction. The table below shows take-home pay at the salary bands New Yorkers most commonly earn, from $60,000 to $150,000. The pattern to notice is how the effective rate climbs as the state and city brackets stack on top of the federal ones.',
    basisNote:
      'Basis: single filer, standard deduction, Tax Year 2026 federal, New York State and New York City resident schedules, computed with LivWorthy\u2019s verified US tax engine. The $100,000 row is independently verified against IRS and New York State source data (see the provenance panel below). The remaining bands are calculator-computed for a single filer; they exclude 401(k) contributions, pre-tax benefits and itemized deductions, so an individual payslip can differ.',
    faqs: [
      {
        q: 'What is the salary after tax in New York City on $100,000?',
        a: '$5,907 a month — $70,879 a year. Federal income tax, FICA (Social Security and Medicare), New York State tax and the NYC resident income tax together take 29.1% of a single filer\u2019s $100,000 salary. The band table above shows the same calculation from $60,000 to $150,000.',
      },
      {
        q: 'How much tax do I pay on a $100,000 salary in NYC?',
        a: 'About $29,100 a year in total — 29.1% of gross pay. NYC is unusual in stacking a city resident tax (3.08% to 3.88%) on top of New York State tax (4% to 10.9%) and federal income tax, which is why the same salary keeps noticeably more in most other US cities.',
      },
      {
        q: 'How much is a $100,000 salary per paycheck in NYC?',
        a: 'Paid biweekly, about $2,726 per paycheck — the $5,907 monthly take-home spread across 26 pay periods. Paid monthly, the full $5,907 lands in your account.',
      },
    ],
  },
  london: {
    cityId: 'london',
    bands: [40000, 55000, 75000, 100000, 125000],
    flagship: { gross: 75000, netYear: 54060, netMonth: 4505, effPct: 27.9 },
    intro:
      'On a \u00A375,000 salary in London, your salary after tax is \u00A354,060 a year — \u00A34,505 a month. The UK keeps the mechanics in one place: a single PAYE calculation takes Income Tax and employee National Insurance together. You pay nothing on the first \u00A312,570 (the Personal Allowance), 20% on the slice up to \u00A350,270, and 40% above that, with National Insurance at 8% falling to 2% at the higher-rate threshold. The result at \u00A375,000 is an effective deduction of 27.9%. The table below runs the same single-filer calculation from \u00A340,000 to \u00A3125,000 — including the \u00A3100,000 point where the Personal Allowance starts to taper away, which is why the effective rate jumps so sharply at the top band.',
    basisNote:
      'Basis: single employee under PAYE with the standard Personal Allowance, Tax Year 2026 HMRC Income Tax and Class 1 National Insurance schedules, computed with LivWorthy\u2019s verified UK tax engine. The \u00A375,000 row is independently verified against HMRC and ONS source data (see the provenance panel below). The remaining bands are calculator-computed for a single filer; they exclude pension contributions, student loan repayments and salary-sacrifice arrangements.',
    faqs: [
      {
        q: 'What is the salary after tax in London on \u00A375,000?',
        a: '\u00A34,505 a month — \u00A354,060 a year — after Income Tax and employee National Insurance under PAYE. Total deductions are \u00A320,940, an effective rate of 27.9%.',
      },
      {
        q: 'How much tax do I pay on \u00A375,000 in the UK?',
        a: '\u00A320,940 a year in Income Tax and National Insurance combined. At \u00A375,000 you are a higher-rate taxpayer: income above \u00A350,270 is taxed at 40%, while the first \u00A312,570 is covered by the tax-free Personal Allowance.',
      },
      {
        q: 'How much is \u00A375,000 take-home pay per week?',
        a: 'About \u00A31,040 a week — the \u00A34,505 monthly take-home averaged across the year. Gross pay is \u00A36,250 a month before PAYE deductions.',
      },
    ],
  },
  berlin: {
    cityId: 'berlin',
    // HELD: the DE adapter overstates deductions by ~8pp at the flagship
    // band (adapter \u20AC3,471/mo vs verified \u20AC4,004/mo at \u20AC80,000). Publishing
    // adapter bands around a verified flagship row would produce an
    // internally impossible progression, so only the verified example ships.
    bands: [],
    flagship: { gross: 80000, netYear: 48049, netMonth: 4004, effPct: 39.9 },
    intro:
      'A single employee in Berlin on \u20AC80,000 keeps \u20AC48,049 a year after tax — \u20AC4,004 a month. That figure is Steuerklasse I (the standard tax class for a single employee) with no church tax (ohne Kirchensteuer). Two blocks come off the gross salary: wage tax (Lohnsteuer) of \u20AC15,694 a year and social contributions (Sozialabgaben — pension, health, unemployment and long-term care insurance) of \u20AC16,257, a combined deduction of 39.9%. If you are a registered church member, church tax comes off on top and your monthly net is lower. The verified \u20AC80,000 example is set out below; a full band table follows once the calculator engine is reconciled to this same verified basis.',
    basisNote:
      'Basis: single employee, Steuerklasse I, no church tax (ohne Kirchensteuer), Tax Year 2026. The \u20AC80,000 example is independently verified: wage tax \u20AC15,694 plus social contributions \u20AC16,257 on an \u20AC80,000 gross salary (BMF and Destatis basis — see the provenance panel below). A full band table will be published once LivWorthy\u2019s German engine is reconciled to this verified basis; we do not publish band figures we cannot stand behind.',
    faqs: [
      {
        q: 'What is the salary after tax in Berlin on \u20AC80,000?',
        a: '\u20AC4,004 a month — \u20AC48,049 a year — for a single employee in Steuerklasse I with no church tax. Wage tax of \u20AC15,694 and social contributions of \u20AC16,257 take 39.9% of the gross salary.',
      },
      {
        q: 'How much tax do I pay on \u20AC80,000 in Germany?',
        a: 'Total deductions are 39.9% of gross, in two blocks: \u20AC15,694 of income tax (Lohnsteuer) and \u20AC16,257 of social contributions covering pension, health, unemployment and long-term care insurance. Healthcare and a state pension are funded out of that amount — you do not buy them separately afterwards.',
      },
      {
        q: 'Do I have to pay church tax (Kirchensteuer) in Germany?',
        a: 'Only if you are a registered member of a recognised church. The figures on this page are ohne Kirchensteuer (without church tax). Church members pay an additional 9% of their wage tax in Berlin, so their take-home is noticeably lower than \u20AC4,004 a month on \u20AC80,000.',
      },
    ],
  },
  dubai: {
    cityId: 'dubai',
    bands: [180000, 240000, 300000, 420000, 600000],
    flagship: { gross: 300000, netYear: 300000, netMonth: 25000, effPct: 0 },
    intro:
      'In Dubai, salary after tax is the simplest calculation on this site: the UAE charges 0% personal income tax and there are no payroll deductions on wages, so an AED 300,000 salary is paid in full — AED 25,000 a month, AED 300,000 a year, with gross and net identical. That holds at every band in the table below, from AED 180,000 to AED 600,000. What does come out of your pocket — 5% VAT on spending and municipal fees on utilities — is charged on what you buy, never withheld from your payslip. One caveat: if you remain tax-resident in another country, that country\u2019s rules can still apply to you.',
    basisNote:
      'Basis: UAE Federal Decree-Law No. 47/2022 — 0% personal income tax on employment income and no employee social contributions for expatriate employees, verified against UAE Federal Tax Authority sources (see the provenance panel below). Every band is therefore gross = net. The figures describe the UAE side only; your home country\u2019s tax-residence rules are a separate question.',
    faqs: [
      {
        q: 'What is the salary after tax in Dubai on AED 300,000?',
        a: 'Exactly AED 25,000 a month — the full salary. The UAE has no personal income tax and no payroll deductions on wages, so gross and net pay are the same number at AED 300,000 and at every other band.',
      },
      {
        q: 'How much tax do you pay on a salary in Dubai?',
        a: 'Zero. There is no income tax on wages for expats or UAE nationals, and no personal tax return to file on employment income. The UAE does charge 5% VAT on most spending, but that is paid on purchases, never withheld from your salary.',
      },
      {
        q: 'Is Dubai really tax-free for expats?',
        a: 'For your salary, yes — your full pay lands in your account with nothing withheld. Two caveats: indirect charges like VAT and utility housing fees still apply to your spending, and if you remain tax-resident in your home country, that country\u2019s rules may still tax you.',
      },
    ],
  },
  toronto: {
    cityId: 'toronto',
    bands: [70000, 85000, 100000, 130000, 160000],
    flagship: { gross: 100000, netYear: 74206, netMonth: 6184, effPct: 25.8 },
    intro:
      'A CA$100,000 salary in Toronto leaves you CA$74,206 a year after tax — CA$6,184 a month. Four deductions share the payslip: federal income tax, Ontario income tax, Canada Pension Plan (CPP) contributions and Employment Insurance (EI) premiums, totalling 25.8% for a single filer. Ontario\u2019s brackets start lower than the federal ones, so the provincial slice matters from the first dollars, while CPP and EI are capped contributions that stop growing part-way through the year at higher salaries. The table below shows the same calculation from CA$70,000 to CA$160,000.',
    basisNote:
      'Basis: single filer, basic personal amounts only, Tax Year 2026 CRA federal and Ontario schedules including CPP and EI, computed with LivWorthy\u2019s verified Canada tax engine. The CA$100,000 row is independently verified against CRA source data — federal tax CA$13,302, Ontario tax CA$6,723, CPP CA$4,646 and EI CA$1,123. The remaining bands are calculator-computed for a single filer; they exclude RRSP contributions and other credits.',
    faqs: [
      {
        q: 'What is the salary after tax in Toronto on CA$100,000?',
        a: 'CA$6,184 a month — CA$74,206 a year. Federal tax, Ontario tax, CPP contributions and EI premiums together take 25.8% of a single filer\u2019s CA$100,000 salary.',
      },
      {
        q: 'How much tax do I pay on $100,000 in Ontario?',
        a: 'CA$25,794 a year in total deductions — about 25.8% of gross pay. The verified split at CA$100,000 is CA$13,302 federal tax, CA$6,723 Ontario tax, CA$4,646 CPP and CA$1,123 EI.',
      },
      {
        q: 'How much is a $100,000 salary biweekly in Toronto?',
        a: 'About CA$2,854 per biweekly paycheck after tax, CPP and EI — the CA$6,184 monthly take-home spread across 26 pay periods.',
      },
    ],
  },
  sydney: {
    cityId: 'sydney',
    bands: [80000, 100000, 120000, 150000, 180000],
    flagship: { gross: 120000, netYear: 91080, netMonth: 7590, effPct: 24.1 },
    intro:
      'On an A$120,000 salary in Sydney, your salary after tax is A$91,080 a year — A$7,590 a month. Australia taxes income federally only: New South Wales charges no state income tax, so one progressive federal scale plus the 2% Medicare levy is the whole calculation — an effective deduction of 24.1%. Your employer\u2019s 12% superannuation guarantee is paid on top of this salary into your super fund; it is not deducted from the take-home figures below. The table runs from A$80,000 to A$180,000, the range most Sydney professional salaries fall into.',
    basisNote:
      'Basis: Australian resident for tax purposes, Tax Year 2026 ATO resident rates plus the 2% Medicare levy, computed with LivWorthy\u2019s verified Australia tax engine. The A$120,000 row is independently verified against ATO source data — income tax A$26,520 plus Medicare levy A$2,400. The remaining bands are calculator-computed for a single filer; they exclude HELP/HECS repayments and the Medicare Levy Surcharge. Employer superannuation (12%) is paid on top and never deducted.',
    faqs: [
      {
        q: 'What is the salary after tax in Sydney on A$120,000?',
        a: 'A$7,590 a month — A$91,080 a year. Income tax plus the 2% Medicare levy take 24.1% in total, and New South Wales charges no state income tax on top.',
      },
      {
        q: 'How much tax do I pay on $120,000 in Australia?',
        a: 'A$28,920 a year — A$26,520 of income tax plus A$2,400 of Medicare levy, an effective rate of 24.1%. Only the top slice of your pay is taxed at your highest bracket rate, which is why the effective rate sits well below it.',
      },
      {
        q: 'Is superannuation included in my salary, or paid on top?',
        a: 'It depends on your contract — check the wording first. On a \u201C$120,000 plus super\u201D offer, your employer pays the 12% super guarantee (A$14,400 a year) on top, and your take-home is the A$7,590 a month shown here. On a \u201Cpackage including super\u201D offer, the super comes out of the headline figure and your cash salary is lower.',
      },
    ],
  },
  vancouver: {
    cityId: 'vancouver',
    bands: [60000, 80000, 100000, 120000, 150000],
    flagship: { gross: 100000, netYear: 73782, netMonth: 6149, effPct: 26.2 },
    intro:
      'A CA$100,000 salary in Vancouver leaves you CA$73,782 a year after tax — CA$6,149 a month. The payslip carries the same four deductions as anywhere in Canada — federal income tax, provincial income tax (British Columbia in place of Ontario), Canada Pension Plan (CPP) contributions and Employment Insurance (EI) premiums — totalling 26.2% for a single filer. British Columbia\u2019s low first brackets help at starter salaries, but its extra top brackets bite harder than Ontario\u2019s as pay rises, which is why the same CA$100,000 keeps a touch less in Vancouver than in Toronto. The table below runs the same calculation from CA$60,000 to CA$150,000.',
    basisNote:
      'Basis: single filer, basic personal amounts only, Tax Year 2026 CRA federal and British Columbia schedules including CPP and EI, computed with LivWorthy\u2019s verified Canada tax engine. The CA$100,000 row matches the figure published in LivWorthy\u2019s Vancouver salary guide, computed on the same verified engine. The remaining bands are calculator-computed for a single filer; they exclude RRSP contributions, the BC climate action credit and other credits.',
    faqs: [
      {
        q: 'What is the salary after tax in Vancouver on CA$100,000?',
        a: 'CA$6,149 a month — CA$73,782 a year. Federal tax, British Columbia tax, CPP contributions and EI premiums together take 26.2% of a single filer\u2019s CA$100,000 salary.',
      },
      {
        q: 'How much tax do I pay on CA$100,000 in British Columbia?',
        a: 'CA$26,218 a year in total deductions — 26.2% of gross pay. CPP and EI are capped contributions, so above the CA$100,000 band a growing share of each extra dollar is income tax only, split between Ottawa and British Columbia.',
      },
      {
        q: 'How much is a CA$100,000 salary biweekly in Vancouver?',
        a: 'About CA$2,838 per biweekly paycheck after tax, CPP and EI — the CA$6,149 monthly take-home spread across 26 pay periods.',
      },
    ],
  },
  melbourne: {
    cityId: 'melbourne',
    bands: [60000, 80000, 100000, 120000, 150000],
    flagship: { gross: 100000, netYear: 77212, netMonth: 6434, effPct: 22.8 },
    intro:
      'On an A$100,000 salary in Melbourne, your salary after tax is A$77,212 a year — A$6,434 a month. Victoria, like every Australian state, charges no state income tax: one federal scale plus the 2% Medicare levy is the entire calculation, an effective deduction of 22.8%. Your employer\u2019s 12% superannuation guarantee (A$12,000 a year at this salary) is paid on top into your super fund and never touches the take-home figures below. The table runs from A$60,000 to A$150,000.',
    basisNote:
      'Basis: Australian resident for tax purposes, Tax Year 2026 ATO resident rates plus the 2% Medicare levy, computed with LivWorthy\u2019s verified Australia tax engine. The A$100,000 row is income tax of A$20,788 under the ATO resident schedule plus a Medicare levy of A$2,000. The remaining bands are calculator-computed for a single filer; they exclude HELP/HECS repayments and the Medicare Levy Surcharge. Employer superannuation (12%) is paid on top and never deducted.',
    faqs: [
      {
        q: 'What is the salary after tax in Melbourne on A$100,000?',
        a: 'A$6,434 a month — A$77,212 a year. Income tax plus the 2% Medicare levy take 22.8% in total, and Victoria charges no state income tax on top.',
      },
      {
        q: 'How much tax do I pay on A$100,000 in Australia?',
        a: 'A$22,788 a year — A$20,788 of income tax plus A$2,000 of Medicare levy, an effective rate of 22.8%. Only the top slice of your pay is taxed at your highest bracket rate, which is why the effective rate sits well below it.',
      },
      {
        q: 'Is superannuation included in my salary, or paid on top?',
        a: 'It depends on your contract — check the wording first. On a \u201C$100,000 plus super\u201D offer, your employer pays the 12% super guarantee (A$12,000 a year) on top, and your take-home is the A$6,434 a month shown here. On a \u201Cpackage including super\u201D offer, the super comes out of the headline figure and your cash salary is lower.',
      },
    ],
  },
  paris: {
    cityId: 'paris',
    bands: [35000, 45000, 55000, 65000, 80000],
    flagship: { gross: 65000, netYear: 44029, netMonth: 3669, effPct: 32.3 },
    intro:
      'On a \u20AC65,000 salary in Paris, your salary after tax is \u20AC44,029 a year — \u20AC3,669 a month. France takes the money in two stages: employee social contributions (cotisations salariales) come off the gross first — roughly a quarter of it — and income tax is then withheld at source (pr\u00E9l\u00E8vement \u00E0 la source) under the quotient familial, where a single filer counts as one part. Together they take 32.3% at this salary. The table below runs the same single-filer calculation from \u20AC35,000 to \u20AC80,000.',
    basisNote:
      'Basis: single filer, one part under the quotient familial, standard salari\u00E9 du priv\u00E9 employee contributions, Tax Year 2026 French schedules, computed with LivWorthy\u2019s verified France tax engine. The \u20AC65,000 row matches the figure published in LivWorthy\u2019s Paris salary guide, computed on the same verified engine. The remaining bands are calculator-computed; they exclude employer Navigo reimbursement, mutuelle top-ups and income from other sources.',
    faqs: [
      {
        q: 'What is the salary after tax in Paris on \u20AC65,000?',
        a: '\u20AC3,669 a month — \u20AC44,029 a year. Employee social contributions plus income tax withheld at source together take 32.3% of a single filer\u2019s \u20AC65,000 gross salary.',
      },
      {
        q: 'Why does a French payslip show more than one \u201Cnet\u201D figure?',
        a: 'Because France deducts in two stages. The net \u00E0 payer avant imp\u00F4t is what remains after social contributions; income tax is then withheld at source, leaving the net \u00E0 payer — the amount that actually reaches your account, and the figure this page uses.',
      },
      {
        q: 'What is the quotient familial for a single person?',
        a: 'One part. France divides household income by the number of parts before applying the tax scale — one part for a single person, two for a couple, more with children — which is why the same salary is taxed more lightly in a couple or family than it is for a single filer.',
      },
    ],
  },
  amsterdam: {
    cityId: 'amsterdam',
    bands: [40000, 55000, 75000, 90000, 110000],
    flagship: { gross: 75000, netYear: 51571, netMonth: 4298, effPct: 31.2 },
    intro:
      'On a \u20AC75,000 salary in Amsterdam, your salary after tax is \u20AC51,571 a year — \u20AC4,298 a month. Dutch Box 1 tax looks steep on paper, but two tax credits — the general tax credit (algemene heffingskorting) and the labour credit (arbeidskorting) — come straight off the bill, which is why the effective deduction lands at 31.2% rather than near the headline bracket rates. These figures are the standard resident basis, without the 30% ruling. One cost does not appear on the payslip at all: the mandatory health-insurance premium (about \u20AC145 a month) is paid by you directly to your insurer. The table below runs from \u20AC40,000 to \u20AC110,000.',
    basisNote:
      'Basis: single resident taxpayer, Box 1 income tax after the general tax credit and labour credit, no 30% ruling, Tax Year 2026 Belastingdienst schedules, computed with LivWorthy\u2019s verified Netherlands tax engine. The \u20AC75,000 row matches the figure published in LivWorthy\u2019s Amsterdam salary guide, computed on the same verified engine. The \u20AC75,000 is treated as the full gross salary including any holiday allowance folded into it; the health-insurance premium is a separate monthly payment and is not deducted here.',
    faqs: [
      {
        q: 'What is the salary after tax in Amsterdam on \u20AC75,000?',
        a: '\u20AC4,298 a month — \u20AC51,571 a year, after Box 1 income tax reduced by the general tax credit and the labour credit. That is an effective deduction of 31.2% for a single resident taxpayer without the 30% ruling.',
      },
      {
        q: 'How does the 30% ruling change these figures?',
        a: 'Significantly — if your employer grants it. Under the 30% ruling (expatregeling), 30% of your salary is paid as a tax-free allowance, so your taxable income drops and your monthly net rises well above the \u20AC4,298 shown here. The ruling is not automatic: it requires a qualifying scarce-expertise hire from abroad, so these pages deliberately use the standard basis that applies to everyone.',
      },
      {
        q: 'Is holiday allowance (vakantiegeld) included in a Dutch salary offer?',
        a: 'Usually, but check the wording. Most Dutch contracts pay an 8% holiday allowance — either folded into the annual gross figure or paid on top each May/June. If your \u20AC75,000 offer excludes it, your real gross is \u20AC81,000 and your net is higher than the \u20AC75,000 row in the table.',
      },
    ],
  },
  chicago: {
    cityId: 'chicago',
    bands: [60000, 80000, 100000, 120000, 150000],
    flagship: { gross: 100000, netYear: 74367, netMonth: 6197, effPct: 25.6 },
    intro:
      'On a $100,000 salary in Chicago, your salary after tax is $74,367 a year — $6,197 a month. Three deductions share the payslip: federal income tax, FICA (Social Security and Medicare), and Illinois state income tax — a flat 4.95% with a small personal exemption, one of the simplest state taxes in the US. Crucially, neither Chicago nor Cook County levies a wage tax, so there is no third layer of the kind New York City adds. Total deductions come to 25.6% for a single filer. The table below runs the same calculation from $60,000 to $150,000.',
    basisNote:
      'Basis: single filer, standard deduction, Tax Year 2026 federal and FICA schedules plus the Illinois flat 4.95% income tax, computed with LivWorthy\u2019s verified US tax engine. The $100,000 row matches the figure published in LivWorthy\u2019s Chicago salary guide, computed on the same verified engine. The remaining bands are calculator-computed for a single filer; they exclude 401(k) contributions, pre-tax benefits and itemized deductions.',
    faqs: [
      {
        q: 'What is the salary after tax in Chicago on $100,000?',
        a: '$6,197 a month — $74,367 a year. Federal income tax, FICA and the Illinois flat 4.95% state tax together take 25.6% of a single filer\u2019s $100,000 salary.',
      },
      {
        q: 'Why does $100,000 keep more in Chicago than in New York City?',
        a: 'Two reasons: Illinois taxes wages at one flat 4.95% rate, and Chicago adds no city income tax at all. New York stacks a state tax of up to 10.9% and a city resident tax on top of federal tax, so the same $100,000 keeps $5,907 a month there — $290 a month less than in Chicago.',
      },
      {
        q: 'How much is a $100,000 salary biweekly in Chicago?',
        a: 'About $2,860 per biweekly paycheck after tax — the $6,197 monthly take-home spread across 26 pay periods. Paid monthly, the full $6,197 lands in your account.',
      },
    ],
  },
  seattle: {
    cityId: 'seattle',
    bands: [80000, 100000, 130000, 160000, 200000],
    flagship: { gross: 130000, netYear: 100121, netMonth: 8343, effPct: 23.0 },
    intro:
      'On a $130,000 salary in Seattle, your salary after tax is $100,121 a year — $8,343 a month. Washington is one of the few states with no personal income tax at all, so the payslip carries only federal income tax and FICA (Social Security and Medicare), plus a small state payroll contribution to the WA Cares long-term-care fund that applies to most employees. Total deductions come to 23.0% for a single filer — several points lighter than the same salary in California or New York. The table below runs the same calculation from $80,000 to $200,000, the band most Seattle tech salaries fall into.',
    basisNote:
      'Basis: single filer, standard deduction, Tax Year 2026 federal and FICA schedules; Washington levies no state income tax on wages, computed with LivWorthy\u2019s verified US tax engine. The $130,000 row matches the figure published in LivWorthy\u2019s Seattle salary guide, computed on the same verified engine. The remaining bands are calculator-computed for a single filer; they exclude 401(k) contributions, pre-tax benefits and itemized deductions.',
    faqs: [
      {
        q: 'What is the salary after tax in Seattle on $130,000?',
        a: '$8,343 a month — $100,121 a year. Federal income tax and FICA together take 23.0% of a single filer\u2019s $130,000 salary, and Washington adds no state income tax on wages.',
      },
      {
        q: 'Does Washington really have no state income tax?',
        a: 'On wages, yes — Washington has no personal income tax, which is a big part of Seattle\u2019s take-home advantage. The state does tax long-term capital gains above a high annual threshold, and most employees pay a small WA Cares Fund payroll contribution (under 1% of wages) toward long-term-care insurance.',
      },
      {
        q: 'How much is a $130,000 salary biweekly in Seattle?',
        a: 'About $3,851 per biweekly paycheck after tax — the $8,343 monthly take-home spread across 26 pay periods. Paid monthly, the full $8,343 lands in your account.',
      },
    ],
  },
};

export interface AfterTaxRow {
  gross: number;
  netYear: number;
  netMonth: number;
  effPct: number;
  isFlagship: boolean;
}

const CURRENCY_PREFIX: Record<string, string> = {
  USD: '$',
  GBP: '\u00A3',
  EUR: '\u20AC',
  CAD: 'CA$',
  AED: 'AED ',
  AUD: 'A$',
};

function fmt(profile: CityAfterTaxProfile, amount: number): string {
  const city = CITIES[profile.cityId];
  const prefix = CURRENCY_PREFIX[city.currency] || `${city.currency} `;
  return `${prefix}${Math.round(amount).toLocaleString('en-US')}`;
}

/**
 * Runs the site's own tax adapter for each band (single filer, Tax Year
 * 2026) and substitutes the independently verified figure at the flagship
 * band. Returns null when the band table is held for the city (Berlin).
 */
export function buildAfterTaxRows(profile: CityAfterTaxProfile): AfterTaxRow[] | null {
  if (profile.bands.length === 0) return null;
  const city = CITIES[profile.cityId];
  const taxProfile: TaxProfile = { filingStatus: 'single', dependentsCount: 0, taxYear: 2026 };

  return profile.bands.map((gross) => {
    if (gross === profile.flagship.gross) {
      return {
        gross,
        netYear: profile.flagship.netYear,
        netMonth: profile.flagship.netMonth,
        effPct: profile.flagship.effPct,
        isFlagship: true,
      };
    }
    const result = TaxRegistry.calculate(createMoney(gross, city.currency), taxProfile, {
      countryId: city.countryId,
      regionId: city.regionId,
      cityId: city.id,
      taxYear: 2026,
    });
    const netYear = toMajor(result.netIncome);
    const deductions = toMajor(result.totalDeductionsAndTaxes);
    return {
      gross,
      netYear: Math.round(netYear),
      netMonth: Math.round(netYear / 12),
      effPct: Math.round((deductions / gross) * 1000) / 10,
      isFlagship: false,
    };
  });
}

export function renderCityAfterTaxHtml(cityId: string): string {
  const profile = CITY_AFTER_TAX[cityId];
  if (!profile) return '';
  const city = CITIES[cityId];
  const rows = buildAfterTaxRows(profile);

  const tableHtml = rows
    ? `
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse border border-[#DCE3E0] rounded-xl overflow-hidden">
          <thead>
            <tr class="bg-[#F7F8F5] text-[#102A2E] font-bold">
              <th class="p-3 border-b border-[#DCE3E0]">Gross Salary (per year)</th>
              <th class="p-3 border-b border-[#DCE3E0]">Net Pay (per year)</th>
              <th class="p-3 border-b border-[#DCE3E0]">Net Pay (per month)</th>
              <th class="p-3 border-b border-[#DCE3E0]">Effective Deductions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#DCE3E0] bg-white text-[#334D4A]">
            ${rows
              .map(
                (r) => `
            <tr${r.isFlagship ? ' class="bg-teal-50/60 font-semibold"' : ''}>
              <td class="p-3 font-semibold text-[#102A2E]">${fmt(profile, r.gross)}${r.isFlagship ? ' <span class="ml-1 px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 text-[10px] font-bold uppercase tracking-wide">Verified</span>' : ''}</td>
              <td class="p-3">${fmt(profile, r.netYear)}</td>
              <td class="p-3 font-bold text-[#102A2E]">${fmt(profile, r.netMonth)}</td>
              <td class="p-3">${r.effPct.toFixed(1)}%</td>
            </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>`
    : `
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse border border-[#DCE3E0] rounded-xl overflow-hidden">
          <thead>
            <tr class="bg-[#F7F8F5] text-[#102A2E] font-bold">
              <th class="p-3 border-b border-[#DCE3E0]">Gross Salary (per year)</th>
              <th class="p-3 border-b border-[#DCE3E0]">Net Pay (per year)</th>
              <th class="p-3 border-b border-[#DCE3E0]">Net Pay (per month)</th>
              <th class="p-3 border-b border-[#DCE3E0]">Effective Deductions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#DCE3E0] bg-white text-[#334D4A]">
            <tr class="bg-teal-50/60 font-semibold">
              <td class="p-3 font-semibold text-[#102A2E]">${fmt(profile, profile.flagship.gross)} <span class="ml-1 px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 text-[10px] font-bold uppercase tracking-wide">Verified</span></td>
              <td class="p-3">${fmt(profile, profile.flagship.netYear)}</td>
              <td class="p-3 font-bold text-[#102A2E]">${fmt(profile, profile.flagship.netMonth)}</td>
              <td class="p-3">${profile.flagship.effPct.toFixed(1)}%</td>
            </tr>
          </tbody>
        </table>
      </div>`;

  return `
    <!-- Salary After Tax in ${city.name} (Gap 5 structural home) -->
    <section class="space-y-3">
      <h2 class="text-xl font-bold text-[#102A2E]">Salary After Tax in ${city.name}</h2>
      <p class="text-sm text-slate-700 leading-relaxed">
        ${profile.intro}
      </p>
      ${tableHtml}
      <p class="text-xs text-slate-500 leading-relaxed">
        ${profile.basisNote}
      </p>
      <p class="text-sm">
        <a href="/salary-after-tax?city=${city.id}" class="font-semibold text-teal-800 hover:underline">Calculate your own salary after tax in ${city.name} \u2192</a>
        <span class="text-slate-500"> — the calculator opens pre-set to ${city.name}; change the salary, filing status or tax year to match your payslip.</span>
      </p>
    </section>

    <section class="space-y-3">
      <h3 class="text-lg font-bold text-[#102A2E]">${city.name} Salary After Tax — Frequently Asked Questions</h3>
      ${profile.faqs
        .map(
          (f) => `
      <div class="space-y-1">
        <h4 class="text-sm font-bold text-slate-900">${f.q}</h4>
        <p class="text-sm text-slate-700 leading-relaxed">${f.a}</p>
      </div>`
        )
        .join('')}
    </section>
  `;
}

/** FAQPage structured data for the section, for generate-seo.ts city pages. */
export function cityAfterTaxFaqSchema(cityId: string): Record<string, unknown> | null {
  const profile = CITY_AFTER_TAX[cityId];
  if (!profile) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: profile.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
