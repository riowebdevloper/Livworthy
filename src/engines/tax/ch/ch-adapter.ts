import { createMoney, fromMinor, toMajor } from '../../../lib/money';
import { Money } from '../../../types/money';
import { TaxComponentBreakdown, TaxProfile, TaxResult } from '../../../types/tax';
import { TaxAdapter, TaxContext } from '../tax-adapter';

export class SwitzerlandTaxAdapter implements TaxAdapter {
  id = 'ch';
  name = 'Switzerland ESTV Federal & Cantonal Tax Engine';

  public supports(context: TaxContext): boolean {
    return context.countryId === 'CH';
  }

  public calculate(grossCompensation: Money, profile: TaxProfile, context: TaxContext): TaxResult {
    const grossMinor = grossCompensation.amountMinor;
    const grossMajor = toMajor(grossCompensation);

    // Effective-period rule selection
    const requestedYear = profile.taxYear || context.taxYear || 2026;
    const taxYear = requestedYear <= 2024 ? 2024 : requestedYear === 2025 ? 2025 : 2026;
    const isHistorical2024 = taxYear === 2024;

    // CORRECTED 7 Dec 2026 (calculator audit): the cantonal tax was a flat
    // invented rate (ZH 11.5%, GE 14.5%...). Zurich is now modelled from
    // official parameters: Kanton Zürich Grundtarif (simple tax) × 214%
    // (canton Steuerfuss 95% + Stadt Zürich 119%, 2026, excl. church tax),
    // ESTV federal Grundtarif 2026, standard deductions (professional
    // expenses 3% of net salary, CHF 2,000–4,000; insurance deduction
    // CHF 2,900 cantonal / CHF 1,800 federal), CHF 24 personal tax.
    // Social: AHV/IV/EO 5.3% uncapped, ALV 1.1% to CHF 148,200, BVG
    // employee minimum at the age 35–44 band (5% of coordinated salary,
    // cap CHF 90,720, coordination deduction CHF 26,460). NBU is excluded
    // (no national rate; employer/insurer-specific) and actual pension
    // plans often charge more than the BVG minimum — see warnings.
    // Other cantons remain a labelled flat-rate estimate.
    const cantonCode = context.regionId?.replace('CH-', '') || 'ZH';
    const isZurich = cantonCode === 'ZH';

    const ahvMinor = Math.round(grossMajor * 0.053 * 100);
    const alvMinor = Math.round(Math.min(grossMajor, 148200) * 0.011 * 100);
    const bvgCap = isHistorical2024 ? 88200 : 90720;
    const bvgDeduction = isHistorical2024 ? 25725 : 26460;
    const coordinatedSalary =
      grossMajor > 22680
        ? Math.min(64260, Math.max(3780, Math.min(grossMajor, bvgCap) - bvgDeduction))
        : 0;
    const bvgMinor = Math.round(coordinatedSalary * 0.05 * 100);
    const socialContributionsMinor = ahvMinor + alvMinor + bvgMinor;
    const netSalaryMajor = Math.max(0, grossMajor - socialContributionsMinor / 100);

    const professionalExpenses = Math.min(4000, Math.max(2000, netSalaryMajor * 0.03));
    const roundDown100 = (v: number) => Math.max(0, Math.floor(v / 100) * 100);
    const federalTaxable = roundDown100(netSalaryMajor - professionalExpenses - 1800);
    const cantonalTaxable = roundDown100(netSalaryMajor - professionalExpenses - 2900);
    const taxableIncomeMajor = isZurich ? cantonalTaxable : netSalaryMajor;

    // ESTV federal Grundtarif 2026 (single)
    const federalBands: Array<[number, number]> = [
      [15200, 0], [33200, 0.0077], [43500, 0.0088], [58000, 0.0264],
      [76200, 0.0297], [82100, 0.0594], [108900, 0.066], [141500, 0.088],
      [185100, 0.11], [793900, 0.132], [Infinity, 0.115],
    ];
    let federalTax = 0;
    if (federalTaxable > 793900) {
      federalTax = federalTaxable * 0.115;
    } else {
      let prev = 0;
      for (const [cap, rate] of federalBands) {
        if (federalTaxable > prev) {
          federalTax += (Math.min(federalTaxable, cap) - prev) * rate;
          prev = cap;
        } else break;
      }
    }
    const federalTaxMinor = Math.round(federalTax * 100);

    let stateTaxMinor: number;
    let cantonalMarginal = 0;
    if (isZurich) {
      // Kanton Zürich Grundtarif (simple tax), then ×214% + CHF 24.
      const zhBands: Array<[number, number]> = [
        [7000, 0], [12000, 0.02], [16800, 0.03], [24800, 0.04],
        [34500, 0.05], [45700, 0.06], [58800, 0.07], [76400, 0.08],
        [110400, 0.09], [144100, 0.10], [197400, 0.11], [266700, 0.12],
        [Infinity, 0.13],
      ];
      let simpleTax = 0;
      let prev = 0;
      for (const [cap, rate] of zhBands) {
        if (cantonalTaxable > prev) {
          simpleTax += (Math.min(cantonalTaxable, cap) - prev) * rate;
          cantonalMarginal = rate * 2.14;
          prev = cap;
        } else break;
      }
      stateTaxMinor = Math.round((simpleTax * 2.14 + (cantonalTaxable > 0 ? 24 : 0)) * 100);
    } else {
      // Non-Zurich cantons: labelled estimate only (no verified tariff).
      const flatRate = cantonCode === 'GE' ? 0.145 : cantonCode === 'BS' ? 0.14 : cantonCode === 'ZG' ? 0.075 : 0.115;
      cantonalMarginal = flatRate;
      stateTaxMinor = Math.round(netSalaryMajor * flatRate * 100);
    }

    const totalTaxMinor = federalTaxMinor + stateTaxMinor;
    const totalDeductionsMinor = totalTaxMinor + socialContributionsMinor;
    const netIncomeMinor = Math.max(0, grossMinor - totalDeductionsMinor);

    const evidenceRef = taxYear === 2024 ? 'estv-bundessteuer-tarife-2024' : `ch-estv-tax-${taxYear}`;

    const components: TaxComponentBreakdown[] = [
      {
        id: 'ch-bundessteuer',
        name: 'Direct Federal Tax (Direkte Bundessteuer)',
        authority: 'Eidgenössische Steuerverwaltung (ESTV)',
        category: 'federal',
        amount: fromMinor(federalTaxMinor, 'CHF'),
        effectiveRate: federalTaxMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
      {
        id: 'ch-kantonssteuer',
        name: isZurich ? 'Cantonal & Municipal Tax (Zürich: Grundtarif × 214% + CHF 24)' : `Cantonal & Municipal Tax (${cantonCode}, estimate)`,
        authority: `Kantonales Steueramt ${cantonCode}`,
        category: 'state',
        amount: fromMinor(stateTaxMinor, 'CHF'),
        effectiveRate: stateTaxMinor / (grossMinor || 1),
        evidenceRefId: isHistorical2024 ? 'estv-kantonssteuer-2024' : evidenceRef,
      },
      {
        id: 'ch-sozialabgaben',
        name: 'Social Security (AHV/IV/EO, ALV & BVG 2nd Pillar)',
        authority: 'Bundesamt für Sozialversicherungen (BSV)',
        category: 'social_contribution',
        amount: fromMinor(socialContributionsMinor, 'CHF'),
        effectiveRate: socialContributionsMinor / (grossMinor || 1),
        evidenceRefId: isHistorical2024 ? 'bsv-beitragssaetze-2024' : evidenceRef,
      },
    ];

    const taxRuleVersion = isHistorical2024 ? 'ESTV-2024.1' : `CH-ESTV-${cantonCode}-${taxYear}.2`;

    return {
      status: 'CALCULATED',
      grossIncome: grossCompensation,
      taxableIncome: fromMinor(Math.round(taxableIncomeMajor * 100), 'CHF'),
      deductions: createMoney(0, 'CHF'),
      federalTax: fromMinor(federalTaxMinor, 'CHF'),
      stateTax: fromMinor(stateTaxMinor, 'CHF'),
      localTax: createMoney(0, 'CHF'),
      socialContributions: fromMinor(socialContributionsMinor, 'CHF'),
      totalTax: fromMinor(totalTaxMinor, 'CHF'),
      totalDeductionsAndTaxes: fromMinor(totalDeductionsMinor, 'CHF'),
      netIncome: fromMinor(netIncomeMinor, 'CHF'),
      monthlyNetIncome: fromMinor(Math.round(netIncomeMinor / 12), 'CHF'),
      biweeklyNetIncome: fromMinor(Math.round(netIncomeMinor / 26), 'CHF'),
      effectiveTaxRate: totalDeductionsMinor / (grossMinor || 1),
      marginalTaxRate: cantonalMarginal + 0.064,
      components,
      taxRuleVersion,
      evidenceSourceIds: [evidenceRef],
      warnings: isZurich
        ? [
            'Zurich city model: cantonal Grundtarif × 214% (canton 95% + city 119%, excluding church tax), federal Grundtarif, standard deductions, BVG employee minimum at the age 35–44 band. Excludes non-occupational accident insurance (NBU, typically ~1% where the employee pays it), church tax, and pension-plan charges above the BVG minimum — actual take-home varies by age, pension plan and municipality.',
          ]
        : [
            'Estimate only: this canton uses a flat effective-rate approximation, not a verified cantonal tariff. Zurich is the modelled canton.',
          ],
    };
  }
}
