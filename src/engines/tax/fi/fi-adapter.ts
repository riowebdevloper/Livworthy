import { createMoney, fromMinor, toMajor } from '../../../lib/money';
import { Money } from '../../../types/money';
import { TaxComponentBreakdown, TaxProfile, TaxResult } from '../../../types/tax';
import { TaxAdapter, TaxContext } from '../tax-adapter';

/**
 * Finland — Vero statutory earned-income engine (VERIFIED, tax year 2026).
 *
 * Sources (all Tier 1, verified 2026-12-05):
 * - State earned-income scale: Act 1140/2025 (Finlex) — 12.64% from the
 *   first euro; brackets at EUR 22,000 / 32,600 / 40,100 / 52,100 with
 *   rates 19% / 30.25% / 33.25% / 37.5%.
 * - Work income credit (työtulovähennys, TVL 125 §) and basic deduction
 *   (perusvähennys, TVL 106 §): Act 1141/2025 (Finlex) and Vero guidance.
 *   Credit: 18% of work income, max EUR 3,430 (+EUR 105 per child),
 *   reduced by 2% of pure earned income between EUR 35,000 and
 *   EUR 50,550 only — there is no second phase-out stage in 2026.
 * - Municipal and church rates 2026: Vero decision
 *   VH/6585/00.01.00/2025 (Säädöskokoelma 1012/2025). 30 municipalities
 *   are modelled individually; Helsinki is the default.
 * - Employee pension contribution (TyEL) 7.30% for all ages in 2026:
 *   Ministry of Social Affairs and Health; Finnish Centre for Pensions
 *   (ETK). Unemployment insurance contribution 0.89%: Employment Fund.
 * - Health insurance: medical care contribution 1.10% of municipal
 *   taxable income; daily allowance contribution 0.88% of wages when
 *   annual work income is at least EUR 17,255 (Vero).
 * - Public broadcasting (YLE) tax: 2.5% above EUR 15,150, cap EUR 160.
 *
 * Verification: the engine reproduces Vero's own published worked
 * example to the cent — EUR 60,000 in Helsinki with church tax: state
 * tax after credit EUR 8,575.05, municipal EUR 2,851.82, church
 * EUR 538.08, health care EUR 591.89, YLE EUR 160, daily allowance
 * EUR 528, TyEL + unemployment EUR 4,914; net EUR 41,841.16
 * (see golden vectors).
 *
 * Model notes: this is an assessed-tax model (final taxation), not the
 * payroll tax-card percentage, which Vero rounds up to the next 0.5pp.
 * The EUR 750 automatic work-expense deduction (TVL 95 §) is applied;
 * itemised expenses above it are not modelled. The pre-2025
 * ansiotulovähennys was repealed and is not modelled; union fees are
 * not deductible from 2026. The credit offsets state tax first, then
 * spills proportionally to municipal tax, church tax and the health
 * care contribution. Finland taxes individuals separately, so filing
 * status does not change the result.
 */

export interface FiMunicipality {
  id: string;
  name: string;
  municipalRate: number;
  lutheranRate: number;
  orthodoxRate: number;
}

/** 2026 municipal + parish rates, Vero decision VH/6585/00.01.00/2025. */
export const FI_MUNICIPALITIES: FiMunicipality[] = [
  { id: 'helsinki', name: 'Helsinki', municipalRate: 0.053, lutheranRate: 0.01, orthodoxRate: 0.018 },
  { id: 'espoo', name: 'Espoo', municipalRate: 0.053, lutheranRate: 0.01, orthodoxRate: 0.018 },
  { id: 'vantaa', name: 'Vantaa', municipalRate: 0.064, lutheranRate: 0.01, orthodoxRate: 0.018 },
  { id: 'kauniainen', name: 'Kauniainen', municipalRate: 0.047, lutheranRate: 0.01, orthodoxRate: 0.018 },
  { id: 'tampere', name: 'Tampere', municipalRate: 0.076, lutheranRate: 0.0125, orthodoxRate: 0.02 },
  { id: 'oulu', name: 'Oulu', municipalRate: 0.081, lutheranRate: 0.013, orthodoxRate: 0.0225 },
  { id: 'turku', name: 'Turku', municipalRate: 0.071, lutheranRate: 0.012, orthodoxRate: 0.0175 },
  { id: 'jyvaskyla', name: 'Jyväskylä', municipalRate: 0.081, lutheranRate: 0.0145, orthodoxRate: 0.0195 },
  { id: 'lahti', name: 'Lahti', municipalRate: 0.086, lutheranRate: 0.0145, orthodoxRate: 0.018 },
  { id: 'kuopio', name: 'Kuopio', municipalRate: 0.081, lutheranRate: 0.0145, orthodoxRate: 0.02 },
  { id: 'pori', name: 'Pori', municipalRate: 0.087, lutheranRate: 0.015, orthodoxRate: 0.02 },
  { id: 'kouvola', name: 'Kouvola', municipalRate: 0.089, lutheranRate: 0.0155, orthodoxRate: 0.0195 },
  { id: 'joensuu', name: 'Joensuu', municipalRate: 0.081, lutheranRate: 0.015, orthodoxRate: 0.02 },
  { id: 'lappeenranta', name: 'Lappeenranta', municipalRate: 0.083, lutheranRate: 0.014, orthodoxRate: 0.0195 },
  { id: 'hameenlinna', name: 'Hämeenlinna', municipalRate: 0.084, lutheranRate: 0.013, orthodoxRate: 0.018 },
  { id: 'vaasa', name: 'Vaasa', municipalRate: 0.084, lutheranRate: 0.014, orthodoxRate: 0.02 },
  { id: 'rovaniemi', name: 'Rovaniemi', municipalRate: 0.089, lutheranRate: 0.014, orthodoxRate: 0.0225 },
  { id: 'seinajoki', name: 'Seinäjoki', municipalRate: 0.092, lutheranRate: 0.016, orthodoxRate: 0.02 },
  { id: 'mikkeli', name: 'Mikkeli', municipalRate: 0.094, lutheranRate: 0.0145, orthodoxRate: 0.0195 },
  { id: 'kotka', name: 'Kotka', municipalRate: 0.094, lutheranRate: 0.015, orthodoxRate: 0.0195 },
  { id: 'salo', name: 'Salo', municipalRate: 0.081, lutheranRate: 0.0145, orthodoxRate: 0.0175 },
  { id: 'porvoo', name: 'Porvoo', municipalRate: 0.071, lutheranRate: 0.014, orthodoxRate: 0.018 },
  { id: 'kokkola', name: 'Kokkola', municipalRate: 0.092, lutheranRate: 0.0165, orthodoxRate: 0.02 },
  { id: 'hyvinkaa', name: 'Hyvinkää', municipalRate: 0.077, lutheranRate: 0.0125, orthodoxRate: 0.018 },
  { id: 'jarvenpaa', name: 'Järvenpää', municipalRate: 0.078, lutheranRate: 0.0125, orthodoxRate: 0.018 },
  { id: 'rauma', name: 'Rauma', municipalRate: 0.079, lutheranRate: 0.015, orthodoxRate: 0.0175 },
  { id: 'lohja', name: 'Lohja', municipalRate: 0.079, lutheranRate: 0.015, orthodoxRate: 0.018 },
  { id: 'kajaani', name: 'Kajaani', municipalRate: 0.084, lutheranRate: 0.016, orthodoxRate: 0.0225 },
  { id: 'pomarkku', name: 'Pomarkku', municipalRate: 0.109, lutheranRate: 0.015, orthodoxRate: 0.02 },
];

const FI_DEFAULT_MUNICIPALITY = FI_MUNICIPALITIES[0]; // Helsinki

/** State earned-income scale 2026 (Act 1140/2025): floor, tax at floor, marginal rate. */
const FI_STATE_SCALE_2026: Array<{ floor: number; taxAtFloor: number; rate: number }> = [
  { floor: 0, taxAtFloor: 0, rate: 0.1264 },
  { floor: 22000, taxAtFloor: 2780.8, rate: 0.19 },
  { floor: 32600, taxAtFloor: 4794.8, rate: 0.3025 },
  { floor: 40100, taxAtFloor: 7063.55, rate: 0.3325 },
  { floor: 52100, taxAtFloor: 11053.55, rate: 0.375 },
];

const WORK_EXPENSE_DEDUCTION = 750; // TVL 95 § automatic deduction
const TYEL_RATE = 0.073;
const UNEMPLOYMENT_RATE = 0.0089;
const DAILY_ALLOWANCE_RATE = 0.0088;
const DAILY_ALLOWANCE_THRESHOLD = 17255;
const HEALTH_CARE_RATE = 0.011;
const BASIC_DEDUCTION_MAX = 4265; // perusvähennys, TVL 106 §
const BASIC_DEDUCTION_PHASE_OUT = 0.18;
const CREDIT_RATE = 0.18; // työtulovähennys, TVL 125 §
const CREDIT_MAX = 3430;
const CREDIT_PER_CHILD = 105;
const CREDIT_PHASE_OUT_START = 35000;
const CREDIT_PHASE_OUT_END = 50550;
const CREDIT_PHASE_OUT_RATE = 0.02;
const YLE_THRESHOLD = 15150;
const YLE_RATE = 0.025;
const YLE_CAP = 160;

const round2 = (n: number): number => Math.round(n * 100) / 100;

function stateTaxBeforeCredit(taxable: number): number {
  let bracket = FI_STATE_SCALE_2026[0];
  for (const b of FI_STATE_SCALE_2026) {
    if (taxable >= b.floor) bracket = b;
  }
  return bracket.taxAtFloor + (taxable - bracket.floor) * bracket.rate;
}

function stateMarginalRate(taxable: number): number {
  let rate = FI_STATE_SCALE_2026[0].rate;
  for (const b of FI_STATE_SCALE_2026) {
    if (taxable >= b.floor) rate = b.rate;
  }
  return rate;
}

function resolveMunicipality(profile: TaxProfile, context: TaxContext): FiMunicipality {
  const wanted = (profile.municipalityId || context.cityId || '').toLowerCase();
  return FI_MUNICIPALITIES.find((m) => m.id === wanted) ?? FI_DEFAULT_MUNICIPALITY;
}

export class FinlandTaxAdapter implements TaxAdapter {
  id = 'fi';
  name = 'Finland Vero Statutory Tax Engine';

  public supports(context: TaxContext): boolean {
    return context.countryId === 'FI';
  }

  public calculate(grossCompensation: Money, profile: TaxProfile, context: TaxContext): TaxResult {
    const grossMinor = grossCompensation.amountMinor;
    const gross = toMajor(grossCompensation);
    const municipality = resolveMunicipality(profile, context);
    const churchMember = profile.churchTax === true;
    const parishRate =
      profile.churchAffiliation === 'orthodox' ? municipality.orthodoxRate : municipality.lutheranRate;

    // 1. Employee statutory contributions (deductible from earned income).
    const tyel = round2(gross * TYEL_RATE);
    const unemployment = round2(gross * UNEMPLOYMENT_RATE);
    const dailyAllowance = gross >= DAILY_ALLOWANCE_THRESHOLD ? round2(gross * DAILY_ALLOWANCE_RATE) : 0;

    // 2. Pure earned income (puhdas ansiotulo) after the automatic
    //    work-expense deduction and the deductible contributions.
    const pureEarnedIncome = Math.max(0, gross - WORK_EXPENSE_DEDUCTION - tyel - unemployment - dailyAllowance);

    // 3. Basic deduction (perusvähennys) — municipal taxation only.
    const basicDeduction = Math.max(
      0,
      BASIC_DEDUCTION_MAX - BASIC_DEDUCTION_PHASE_OUT * Math.max(0, pureEarnedIncome - BASIC_DEDUCTION_MAX),
    );
    const stateTaxable = pureEarnedIncome;
    const municipalTaxable = Math.max(0, pureEarnedIncome - basicDeduction);

    // 4. Taxes before the work income credit.
    const stateBeforeCredit = stateTaxBeforeCredit(stateTaxable);
    let municipalTax = municipalTaxable * municipality.municipalRate;
    let churchTaxAmount = churchMember ? municipalTaxable * parishRate : 0;
    let healthCare = municipalTaxable * HEALTH_CARE_RATE;

    // 5. Work income credit (työtulovähennys): offsets state tax first;
    //    any excess spills proportionally to municipal tax, church tax
    //    and the health care contribution.
    const creditMax = CREDIT_MAX + CREDIT_PER_CHILD * Math.max(0, profile.dependentsCount || 0);
    const creditPhaseOut =
      CREDIT_PHASE_OUT_RATE *
      Math.min(Math.max(pureEarnedIncome - CREDIT_PHASE_OUT_START, 0), CREDIT_PHASE_OUT_END - CREDIT_PHASE_OUT_START);
    const credit = Math.max(0, Math.min(CREDIT_RATE * gross, creditMax) - creditPhaseOut);
    let stateTax = Math.max(0, stateBeforeCredit - credit);
    let excessCredit = Math.max(0, credit - stateBeforeCredit);
    const warnings: string[] = [];
    if (excessCredit > 0) {
      const spillBase = municipalTax + churchTaxAmount + healthCare;
      if (spillBase > 0) {
        const applied = Math.min(excessCredit, spillBase);
        municipalTax -= applied * (municipalTax / spillBase);
        churchTaxAmount -= applied * (churchTaxAmount / spillBase);
        healthCare -= applied * (healthCare / spillBase);
        excessCredit -= applied;
      }
      if (excessCredit > 0.005) {
        warnings.push('Part of the work income credit exceeds the modelled taxes and is not refundable.');
      }
    }
    stateTax = round2(stateTax);
    municipalTax = round2(Math.max(0, municipalTax));
    churchTaxAmount = round2(Math.max(0, churchTaxAmount));
    healthCare = round2(Math.max(0, healthCare));

    // 6. Public broadcasting tax (YLE).
    const yleTax = round2(Math.min(YLE_CAP, YLE_RATE * Math.max(0, stateTaxable - YLE_THRESHOLD)));

    const federalTax = round2(stateTax + healthCare + yleTax); // national, Vero-collected
    const socialContributions = round2(tyel + unemployment + dailyAllowance);
    const totalTax = round2(federalTax + municipalTax + churchTaxAmount);
    const totalDeductions = round2(totalTax + socialContributions);
    const netIncome = round2(gross - totalDeductions);

    const federalMinor = Math.round(federalTax * 100);
    const municipalMinor = Math.round(municipalTax * 100);
    const churchMinor = Math.round(churchTaxAmount * 100);
    const socialMinor = Math.round(socialContributions * 100);
    const totalTaxMinor = federalMinor + municipalMinor + churchMinor;
    const totalDeductionsMinor = totalTaxMinor + socialMinor;
    const netIncomeMinor = Math.max(0, grossMinor - totalDeductionsMinor);

    const marginalRate =
      stateMarginalRate(stateTaxable) +
      municipality.municipalRate +
      HEALTH_CARE_RATE +
      (churchMember ? parishRate : 0) +
      TYEL_RATE +
      UNEMPLOYMENT_RATE +
      (gross >= DAILY_ALLOWANCE_THRESHOLD ? DAILY_ALLOWANCE_RATE : 0);

    const eff = (minor: number): number => minor / (grossMinor || 1);
    const components: TaxComponentBreakdown[] = [
      {
        id: 'fi-state-income-tax',
        name: 'State earned-income tax (valtion tulovero)',
        authority: 'Finnish Tax Administration (Vero)',
        category: 'federal',
        amount: fromMinor(Math.round(stateTax * 100), 'EUR'),
        effectiveRate: eff(Math.round(stateTax * 100)),
        description: `Progressive state scale (Act 1140/2025) on pure earned income of EUR ${stateTaxable.toFixed(2)}, after the work income credit (työtulovähennys) of EUR ${credit.toFixed(2)}.`,
        evidenceRefId: 'fi-vero-tax-2026',
      },
      {
        id: 'fi-municipal-tax',
        name: `Municipal tax — ${municipality.name} (kunnallisvero)`,
        authority: 'Finnish Tax Administration (Vero)',
        category: 'state',
        amount: fromMinor(municipalMinor, 'EUR'),
        effectiveRate: eff(municipalMinor),
        marginalRate: municipality.municipalRate,
        description: `${municipality.name} municipal rate ${(municipality.municipalRate * 100).toFixed(2)}% for 2026 (Vero decision VH/6585/00.01.00/2025) on municipal taxable income of EUR ${municipalTaxable.toFixed(2)} after the basic deduction (perusvähennys) of EUR ${basicDeduction.toFixed(2)}.`,
        evidenceRefId: 'fi-vero-municipal-rates-2026',
      },
      {
        id: 'fi-health-care-contribution',
        name: 'Health insurance medical care contribution (sairaanhoitomaksu)',
        authority: 'Finnish Tax Administration (Vero)',
        category: 'federal',
        amount: fromMinor(Math.round(healthCare * 100), 'EUR'),
        effectiveRate: eff(Math.round(healthCare * 100)),
        marginalRate: HEALTH_CARE_RATE,
        description: '1.10% of municipal taxable income, levied on the municipal tax base.',
        evidenceRefId: 'fi-vero-tax-2026',
      },
      {
        id: 'fi-yle-tax',
        name: 'Public broadcasting tax (yleisradiovero)',
        authority: 'Finnish Tax Administration (Vero)',
        category: 'federal',
        amount: fromMinor(Math.round(yleTax * 100), 'EUR'),
        effectiveRate: eff(Math.round(yleTax * 100)),
        description: '2.5% of taxable income above EUR 15,150, capped at EUR 160 per year.',
        evidenceRefId: 'fi-vero-tax-2026',
      },
      {
        id: 'fi-tyel-pension',
        name: 'Employee pension contribution (TyEL)',
        authority: 'Finnish Centre for Pensions (ETK)',
        category: 'social_contribution',
        amount: fromMinor(Math.round(tyel * 100), 'EUR'),
        effectiveRate: eff(Math.round(tyel * 100)),
        marginalRate: TYEL_RATE,
        description: '7.30% of gross wages for all ages in 2026 (Ministry of Social Affairs and Health confirmation). Deductible from earned income.',
        evidenceRefId: 'fi-etk-tyel-2026',
      },
      {
        id: 'fi-unemployment-insurance',
        name: 'Unemployment insurance contribution (työttömyysvakuutusmaksu)',
        authority: 'Employment Fund (Työllisyysrahasto)',
        category: 'social_contribution',
        amount: fromMinor(Math.round(unemployment * 100), 'EUR'),
        effectiveRate: eff(Math.round(unemployment * 100)),
        marginalRate: UNEMPLOYMENT_RATE,
        description: '0.89% of gross wages in 2026. Deductible from earned income.',
        evidenceRefId: 'fi-employment-fund-2026',
      },
      {
        id: 'fi-daily-allowance',
        name: 'Health insurance daily allowance contribution (päivärahamaksu)',
        authority: 'Finnish Tax Administration (Vero)',
        category: 'social_contribution',
        amount: fromMinor(Math.round(dailyAllowance * 100), 'EUR'),
        effectiveRate: eff(Math.round(dailyAllowance * 100)),
        marginalRate: gross >= DAILY_ALLOWANCE_THRESHOLD ? DAILY_ALLOWANCE_RATE : 0,
        description:
          gross >= DAILY_ALLOWANCE_THRESHOLD
            ? '0.88% of gross wages (annual work income at least EUR 17,255). Deductible from earned income.'
            : 'Not levied: annual work income is below the EUR 17,255 threshold for 2026.',
        evidenceRefId: 'fi-vero-tax-2026',
      },
    ];

    if (churchMember) {
      components.push({
        id: 'fi-church-tax',
        name: `Church tax — ${municipality.name} parish (kirkollisvero)`,
        authority: 'Finnish Tax Administration (Vero)',
        category: 'local',
        amount: fromMinor(churchMinor, 'EUR'),
        effectiveRate: eff(churchMinor),
        marginalRate: parishRate,
        description: `${(parishRate * 100).toFixed(2)}% ${profile.churchAffiliation === 'orthodox' ? 'Orthodox' : 'Evangelical Lutheran'} parish rate in ${municipality.name} for 2026, levied only on church members.`,
        evidenceRefId: 'fi-vero-municipal-rates-2026',
      });
    }

    return {
      status: 'CALCULATED',
      grossIncome: grossCompensation,
      taxableIncome: fromMinor(Math.round(stateTaxable * 100), 'EUR'),
      deductions: fromMinor(Math.round((WORK_EXPENSE_DEDUCTION + basicDeduction) * 100), 'EUR'),
      federalTax: fromMinor(federalMinor, 'EUR'),
      stateTax: fromMinor(municipalMinor, 'EUR'),
      localTax: fromMinor(churchMinor, 'EUR'),
      socialContributions: fromMinor(socialMinor, 'EUR'),
      totalTax: fromMinor(totalTaxMinor, 'EUR'),
      totalDeductionsAndTaxes: fromMinor(totalDeductionsMinor, 'EUR'),
      netIncome: fromMinor(netIncomeMinor, 'EUR'),
      monthlyNetIncome: fromMinor(Math.round(netIncomeMinor / 12), 'EUR'),
      biweeklyNetIncome: fromMinor(Math.round(netIncomeMinor / 26), 'EUR'),
      effectiveTaxRate: totalDeductionsMinor / (grossMinor || 1),
      marginalTaxRate: marginalRate,
      components,
      taxRuleVersion: 'FI-VERO-2026.1',
      evidenceSourceIds: [
        'fi-vero-tax-2026',
        'fi-vero-municipal-rates-2026',
        'fi-etk-tyel-2026',
        'fi-employment-fund-2026',
      ],
      warnings: warnings.length > 0 ? warnings : undefined,
    };
  }
}
