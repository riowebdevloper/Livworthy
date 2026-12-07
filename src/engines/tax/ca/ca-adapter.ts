import { createMoney, fromMinor, toMajor } from '../../../lib/money';
import { Money } from '../../../types/money';
import { TaxComponentBreakdown, TaxProfile, TaxResult } from '../../../types/tax';
import { TaxAdapter, TaxContext } from '../tax-adapter';

/**
 * Canada — CRA federal + Ontario / British Columbia / Alberta provincial tax.
 *
 * Profile: single employee, employment income only, standard credits only
 * (basic personal amount, Canada employment amount, base CPP and EI
 * non-refundable credits). No RRSP/FHSA deductions, no other credits.
 *
 * Mechanics (CRA T4032 / T4127 payroll formulas):
 *  - CPP: base 4.95% + first additional (enhanced) 1.00% on earnings between
 *    the $3,500 basic exemption and the YMPE; CPP2 4.00% between YMPE and
 *    YAMPE. The enhanced portion (first additional + CPP2) is a deduction
 *    from income; the base portion is a non-refundable credit.
 *  - EI premiums are a non-refundable credit (federal and provincial).
 *  - Federal non-refundable credits are valued at the lowest bracket rate
 *    (14% in 2026 after the Bill C-4 middle-class tax cut; 15% in 2024).
 *  - Ontario: surtax, Ontario tax reduction, LIFT credit and the Ontario
 *    Health Premium (OHP, on taxable income) are all modelled.
 *  - BC: tax reduction modelled. Alberta: full statutory schedule modelled
 *    (2026 includes the new 8% first bracket).
 *
 * Supported tax years: 2024 and 2026 (registry). 2025 is not a supported
 * year and must not be silently mapped onto another year's parameters.
 */

interface CanadaParams {
  cpp: { ympe: number; yampe: number };
  ei: { mie: number; rate: number };
  federal: {
    brackets: { cap: number; rate: number }[];
    bpaMax: number;
    bpaMin: number;
    bpaPhaseStart: number;
    bpaPhaseEnd: number;
    employmentAmount: number;
    creditRate: number;
  };
  ontario: {
    brackets: { cap: number; rate: number }[];
    bpa: number;
    surtax1: number;
    surtax2: number;
    taxReductionBasic: number;
  };
  bc: {
    brackets: { cap: number; rate: number }[];
    bpa: number;
    reductionMax: number;
    reductionThreshold: number;
  };
  alberta: {
    brackets: { cap: number; rate: number }[];
    bpa: number;
    creditRate: number;
  };
}

const PARAMS: Record<2024 | 2026, CanadaParams> = {
  2026: {
    cpp: { ympe: 74600, yampe: 85000 },
    ei: { mie: 68900, rate: 0.0163 },
    federal: {
      brackets: [
        { cap: 58523, rate: 0.14 },
        { cap: 117045, rate: 0.205 },
        { cap: 181440, rate: 0.26 },
        { cap: 258482, rate: 0.29 },
        { cap: Infinity, rate: 0.33 },
      ],
      bpaMax: 16452,
      bpaMin: 14829,
      bpaPhaseStart: 181440,
      bpaPhaseEnd: 258482,
      employmentAmount: 1501,
      creditRate: 0.14,
    },
    ontario: {
      brackets: [
        { cap: 53891, rate: 0.0505 },
        { cap: 107785, rate: 0.0915 },
        { cap: 150000, rate: 0.1116 },
        { cap: 220000, rate: 0.1216 },
        { cap: Infinity, rate: 0.1316 },
      ],
      bpa: 12989,
      surtax1: 5818,
      surtax2: 7446,
      taxReductionBasic: 300,
    },
    bc: {
      brackets: [
        { cap: 50363, rate: 0.056 },
        { cap: 100728, rate: 0.077 },
        { cap: 115648, rate: 0.105 },
        { cap: 140430, rate: 0.1229 },
        { cap: 190405, rate: 0.147 },
        { cap: 265545, rate: 0.168 },
        { cap: Infinity, rate: 0.205 },
      ],
      bpa: 13216,
      reductionMax: 690,
      reductionThreshold: 25570,
    },
    alberta: {
      brackets: [
        { cap: 61200, rate: 0.08 },
        { cap: 154259, rate: 0.1 },
        { cap: 185111, rate: 0.12 },
        { cap: 246813, rate: 0.13 },
        { cap: 370220, rate: 0.14 },
        { cap: Infinity, rate: 0.15 },
      ],
      bpa: 22769,
      creditRate: 0.08,
    },
  },
  2024: {
    cpp: { ympe: 68500, yampe: 73200 },
    ei: { mie: 63200, rate: 0.0166 },
    federal: {
      brackets: [
        { cap: 55867, rate: 0.15 },
        { cap: 111733, rate: 0.205 },
        { cap: 173205, rate: 0.26 },
        { cap: 246752, rate: 0.29 },
        { cap: Infinity, rate: 0.33 },
      ],
      bpaMax: 15705,
      bpaMin: 14156,
      bpaPhaseStart: 173205,
      bpaPhaseEnd: 246752,
      employmentAmount: 1433,
      creditRate: 0.15,
    },
    ontario: {
      brackets: [
        { cap: 51446, rate: 0.0505 },
        { cap: 102894, rate: 0.0915 },
        { cap: 150000, rate: 0.1116 },
        { cap: 220000, rate: 0.1216 },
        { cap: Infinity, rate: 0.1316 },
      ],
      bpa: 12399,
      surtax1: 5554,
      surtax2: 7108,
      taxReductionBasic: 286,
    },
    bc: {
      brackets: [
        { cap: 47937, rate: 0.0506 },
        { cap: 95875, rate: 0.077 },
        { cap: 110076, rate: 0.105 },
        { cap: 133664, rate: 0.1229 },
        { cap: 181232, rate: 0.147 },
        { cap: 252752, rate: 0.168 },
        { cap: Infinity, rate: 0.205 },
      ],
      bpa: 12580,
      reductionMax: 547,
      reductionThreshold: 24338,
    },
    alberta: {
      brackets: [
        { cap: 148269, rate: 0.1 },
        { cap: 177922, rate: 0.12 },
        { cap: 237230, rate: 0.13 },
        { cap: 355845, rate: 0.14 },
        { cap: Infinity, rate: 0.15 },
      ],
      bpa: 21885,
      creditRate: 0.1,
    },
  },
};

function bracketTax(taxable: number, brackets: { cap: number; rate: number }[]): number {
  let tax = 0;
  let prev = 0;
  for (const b of brackets) {
    if (taxable <= prev) break;
    tax += (Math.min(taxable, b.cap) - prev) * b.rate;
    prev = b.cap;
  }
  return tax;
}

function marginalBracketRate(taxable: number, brackets: { cap: number; rate: number }[]): number {
  for (const b of brackets) {
    if (taxable < b.cap) return b.rate;
  }
  return brackets[brackets.length - 1].rate;
}

/** Ontario Health Premium on taxable income (statutory schedule). */
function ontarioHealthPremium(taxable: number): number {
  if (taxable <= 20000) return 0;
  if (taxable <= 36000) return Math.min(300, 0.06 * (taxable - 20000));
  if (taxable <= 48000) return Math.min(450, 300 + 0.06 * (taxable - 36000));
  if (taxable <= 72000) return Math.min(600, 450 + 0.25 * (taxable - 48000));
  if (taxable <= 200000) return Math.min(750, 600 + 0.25 * (taxable - 72000));
  return Math.min(900, 750 + 0.25 * (taxable - 200000));
}

export class CanadaTaxAdapter implements TaxAdapter {
  id = 'ca';
  name = 'Canada CRA & Provincial Tax Engine';

  public supports(context: TaxContext): boolean {
    return context.countryId === 'CA';
  }

  public calculate(grossCompensation: Money, profile: TaxProfile, context: TaxContext): TaxResult {
    const grossMinor = grossCompensation.amountMinor;
    const grossMajor = toMajor(grossCompensation);

    const requestedYear = profile.taxYear || context.taxYear || 2026;
    const taxYear: 2024 | 2026 = requestedYear <= 2024 ? 2024 : 2026;
    const p = PARAMS[taxYear];
    const regionCode = (context.regionId?.replace('CA-', '') || 'ON').slice(0, 2);

    // 1. CPP: base 4.95% (credit) + first additional 1.00% (deduction)
    //    between $3,500 and YMPE; CPP2 4.00% (deduction) YMPE→YAMPE.
    const cppPensionable = Math.max(0, Math.min(grossMajor, p.cpp.ympe) - 3500);
    const baseCpp = cppPensionable * 0.0495;
    const enhancedCpp =
      cppPensionable * 0.01 +
      Math.max(0, Math.min(grossMajor, p.cpp.yampe) - p.cpp.ympe) * 0.04;
    const cppTotal = baseCpp + enhancedCpp;

    // 2. EI premiums (non-refundable credit).
    const ei = Math.min(grossMajor, p.ei.mie) * p.ei.rate;

    // 3. Taxable income: gross less the enhanced CPP deduction.
    const taxable = Math.max(0, grossMajor - enhancedCpp);

    // 4. Federal tax. BPA phases down between the 4th and 5th bracket
    //    thresholds (net income; taxable income is the proxy here, as the
    //    only deduction modelled is enhanced CPP).
    const f = p.federal;
    const bpa =
      taxable <= f.bpaPhaseStart
        ? f.bpaMax
        : taxable >= f.bpaPhaseEnd
          ? f.bpaMin
          : f.bpaMax -
            ((f.bpaMax - f.bpaMin) * (taxable - f.bpaPhaseStart)) /
              (f.bpaPhaseEnd - f.bpaPhaseStart);
    const fedCredits =
      (bpa + Math.min(f.employmentAmount, grossMajor) + baseCpp + ei) * f.creditRate;
    const federalTax = Math.max(0, bracketTax(taxable, f.brackets) - fedCredits);

    // 5. Provincial tax.
    let provincialTax = 0;
    let provincialMarginal = 0;
    if (regionCode === 'BC') {
      const bc = p.bc;
      const gross = bracketTax(taxable, bc.brackets);
      const credits = (bc.bpa + baseCpp + ei) * bc.brackets[0].rate;
      const afterCredits = Math.max(0, gross - credits);
      const reduction = Math.min(
        afterCredits,
        Math.max(0, bc.reductionMax - 0.0356 * Math.max(0, taxable - bc.reductionThreshold)),
      );
      provincialTax = afterCredits - reduction;
      provincialMarginal = marginalBracketRate(taxable, bc.brackets);
    } else if (regionCode === 'AB') {
      const ab = p.alberta;
      const gross = bracketTax(taxable, ab.brackets);
      const credits = (ab.bpa + baseCpp + ei) * ab.creditRate;
      provincialTax = Math.max(0, gross - credits);
      provincialMarginal = marginalBracketRate(taxable, ab.brackets);
    } else {
      // Ontario (default)
      const on = p.ontario;
      const gross = bracketTax(taxable, on.brackets);
      const credits = (on.bpa + baseCpp + ei) * 0.0505;
      const base = Math.max(0, gross - credits);
      const surtax =
        0.2 * Math.max(0, base - on.surtax1) + 0.36 * Math.max(0, base - on.surtax2);
      let tax = base + surtax;
      // Ontario tax reduction (does not reduce the Health Premium).
      const reduction = Math.min(tax, Math.max(0, 2 * on.taxReductionBasic - tax));
      tax -= reduction;
      // LIFT: lesser of $875 and 5.05% of employment income, reduced by 5%
      // of adjusted individual net income over $32,500 (single filer).
      const lift = Math.max(
        0,
        Math.min(875, 0.0505 * grossMajor) - 0.05 * Math.max(0, taxable - 32500),
      );
      tax = Math.max(0, tax - lift);
      provincialTax = tax + ontarioHealthPremium(taxable);
      const surtaxMultiplier =
        base > on.surtax2 ? 1.56 : base > on.surtax1 ? 1.2 : 1;
      provincialMarginal = marginalBracketRate(taxable, on.brackets) * surtaxMultiplier;
    }

    const federalTaxMinor = Math.round(federalTax * 100);
    const stateTaxMinor = Math.round(provincialTax * 100);
    const cppMinor = Math.round(cppTotal * 100);
    const eiMinor = Math.round(ei * 100);
    const socialMinor = cppMinor + eiMinor;
    const totalTaxMinor = federalTaxMinor + stateTaxMinor;
    const totalDeductionsMinor = totalTaxMinor + socialMinor;
    const netIncomeMinor = Math.max(0, grossMinor - totalDeductionsMinor);

    const evidenceRef = taxYear === 2024 ? 'cra-income-tax-2024' : 'ca-cra-tax-2026';
    const taxRuleVersion = taxYear === 2024 ? 'CRA-2024.2' : 'CA-CRA-ON-2026.2';

    const components: TaxComponentBreakdown[] = [
      {
        id: 'ca-fed-tax',
        name: 'Canada Federal Income Tax',
        authority: 'Canada Revenue Agency (CRA)',
        category: 'federal',
        amount: fromMinor(federalTaxMinor, 'CAD'),
        effectiveRate: federalTaxMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
      {
        id: 'ca-cpp',
        name: 'Canada Pension Plan (CPP/CPP2)',
        authority: 'Employment and Social Development Canada',
        category: 'social_contribution',
        amount: fromMinor(cppMinor, 'CAD'),
        effectiveRate: cppMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
      {
        id: 'ca-ei',
        name: 'Employment Insurance (EI)',
        authority: 'Canada Revenue Agency (CRA)',
        category: 'social_contribution',
        amount: fromMinor(eiMinor, 'CAD'),
        effectiveRate: eiMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
      {
        id: 'ca-prov-tax',
        name:
          regionCode === 'ON'
            ? 'Ontario Provincial Income Tax (incl. Health Premium)'
            : `${regionCode} Provincial Income Tax`,
        authority: `${regionCode} Ministry of Finance`,
        category: 'state',
        amount: fromMinor(stateTaxMinor, 'CAD'),
        effectiveRate: stateTaxMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
    ];

    // Marginal rate on the next dollar of gross pay: income-tax brackets on
    // taxable income plus CPP/EI while below their caps.
    const cppMarginal =
      grossMajor < 3500 ? 0 : grossMajor < p.cpp.ympe ? 0.0595 : grossMajor < p.cpp.yampe ? 0.04 : 0;
    const eiMarginal = grossMajor < p.ei.mie ? p.ei.rate : 0;
    const marginalTaxRate =
      marginalBracketRate(taxable, f.brackets) + provincialMarginal + cppMarginal + eiMarginal;

    return {
      status: 'CALCULATED',
      grossIncome: grossCompensation,
      taxableIncome: fromMinor(Math.round(taxable * 100), 'CAD'),
      deductions: fromMinor(Math.round(enhancedCpp * 100), 'CAD'),
      federalTax: fromMinor(federalTaxMinor, 'CAD'),
      stateTax: fromMinor(stateTaxMinor, 'CAD'),
      localTax: createMoney(0, 'CAD'),
      socialContributions: fromMinor(socialMinor, 'CAD'),
      totalTax: fromMinor(totalTaxMinor, 'CAD'),
      totalDeductionsAndTaxes: fromMinor(totalDeductionsMinor, 'CAD'),
      netIncome: fromMinor(netIncomeMinor, 'CAD'),
      monthlyNetIncome: fromMinor(Math.round(netIncomeMinor / 12), 'CAD'),
      biweeklyNetIncome: fromMinor(Math.round(netIncomeMinor / 26), 'CAD'),
      effectiveTaxRate: totalDeductionsMinor / (grossMinor || 1),
      marginalTaxRate,
      components,
      taxRuleVersion,
      evidenceSourceIds: [evidenceRef],
    };
  }
}
