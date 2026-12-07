import { createMoney, fromMinor, toMajor } from '../../../lib/money';
import { Money } from '../../../types/money';
import { TaxComponentBreakdown, TaxProfile, TaxResult } from '../../../types/tax';
import { TaxAdapter, TaxContext } from '../tax-adapter';

export class NetherlandsTaxAdapter implements TaxAdapter {
  id = 'nl';
  name = 'Netherlands Belastingdienst Box 1 Engine';

  public supports(context: TaxContext): boolean {
    return context.countryId === 'NL';
  }

  public calculate(grossCompensation: Money, profile: TaxProfile, context: TaxContext): TaxResult {
    const grossMinor = grossCompensation.amountMinor;
    const grossMajor = toMajor(grossCompensation);

    // Effective-period rule selection
    const requestedYear = profile.taxYear || context.taxYear || 2026;
    const taxYear = requestedYear <= 2024 ? 2024 : requestedYear === 2025 ? 2025 : 2026;
    const isHistorical2024 = taxYear === 2024;

    // 0. Expatregeling (30% ruling) — opt-in via profile.thirtyPercentRuling.
    // Verified against Belastingdienst (expatregeling / 30%-regeling) and
    // business.gov.nl on 2026-12-05:
    // - The employer may pay up to 30% of salary (including the allowance)
    //   tax-free; Box 1 tax, national insurance and both heffingskortingen
    //   are then levied on the reduced fiscal wage.
    // - Specific-expertise salary norm: the taxable salary EXCLUDING the
    //   allowance must be more than €46,107 (2024) / €46,660 (2025) /
    //   €48,013 (2026). The reduced norm for under-30 master's graduates
    //   (€35,048 / €35,468 / €36,497) and the researcher/doctor exemption
    //   are eligibility variants the profile cannot express, so the
    //   standard norm is applied here.
    // - The allowance base is capped at the WNT (Balkenende) norm:
    //   €233,000 (2024) / €246,000 (2025) / €262,000 (2026), so the maximum
    //   allowance in 2026 is €78,600.
    // - The announced reduction to 27% from 1 January 2027 is NOT modeled:
    //   the registry year-gate returns TAX_CALCULATION_UNAVAILABLE for
    //   2027, so this adapter never executes an unverified year.
    let rulingAllowanceMinor = 0;
    if (profile.thirtyPercentRuling) {
      const salaryNorm = taxYear === 2024 ? 46107 : taxYear === 2025 ? 46660 : 48013;
      const rulingCap = taxYear === 2024 ? 233000 : taxYear === 2025 ? 246000 : 262000;
      rulingAllowanceMinor = Math.round(0.3 * Math.min(grossMajor, rulingCap) * 100);
      // The taxable salary after the allowance must stay above the norm;
      // trim the allowance (never below zero) until it does.
      if (grossMinor - rulingAllowanceMinor <= salaryNorm * 100) {
        rulingAllowanceMinor = Math.max(0, grossMinor - salaryNorm * 100);
      }
    }
    const taxableMajor = (grossMinor - rulingAllowanceMinor) / 100;

    // 1. Box 1 Income Tax & National Insurance (on the fiscal wage, which is
    // the gross wage minus any tax-free 30% ruling allowance)
    // 2026 (Belastingdienst, below AOW age): 35.75% to €38,883
    // (8.10% income tax + 27.65% premies volksverzekeringen), 37.56% to
    // €78,426, 49.50% above. Premies are levied only within bracket 1.
    // CORRECTED 7 Dec 2026 (calculator audit): adapter previously ran 2025
    // parameters for 2026 and overstated the premie component by ~€10k.
    const is2026 = taxYear === 2026;
    const bracket1Cap = isHistorical2024 ? 75518 : is2026 ? 38883 : 76817;
    const bracket1Rate = isHistorical2024 ? 0.3697 : is2026 ? 0.3575 : 0.3582;
    const bracket2Cap = is2026 ? 78426 : Infinity;
    const bracket2Rate = is2026 ? 0.3756 : 0.495;
    const bracket3Rate = 0.495;

    let grossTax = 0;
    if (taxableMajor <= bracket1Cap) {
      grossTax = taxableMajor * bracket1Rate;
    } else if (taxableMajor <= bracket2Cap) {
      grossTax = bracket1Cap * bracket1Rate + (taxableMajor - bracket1Cap) * bracket2Rate;
    } else {
      grossTax =
        bracket1Cap * bracket1Rate +
        (bracket2Cap - bracket1Cap) * bracket2Rate +
        (taxableMajor - bracket2Cap) * bracket3Rate;
    }

    // 2. Algemene Heffingskorting (General Tax Credit)
    let generalCredit = 0;
    const maxGenCredit = isHistorical2024 ? 3362 : is2026 ? 3115 : 3068;
    const genThreshold = isHistorical2024 ? 24812 : is2026 ? 29736 : 28406;
    const genTaperRate = isHistorical2024 ? 0.0663 : is2026 ? 0.06398 : 0.06337;
    const genZeroAbove = is2026 ? 78426 : bracket1Cap;

    if (taxableMajor <= genThreshold) {
      generalCredit = maxGenCredit;
    } else if (taxableMajor < genZeroAbove) {
      generalCredit = Math.max(0, maxGenCredit - (taxableMajor - genThreshold) * genTaperRate);
    }

    // 3. Arbeidskorting (Labour Tax Credit)
    let labourCredit = 0;
    if (isHistorical2024) {
      if (taxableMajor <= 11490) {
        labourCredit = taxableMajor * 0.08425;
      } else if (taxableMajor <= 24820) {
        labourCredit = 968 + (taxableMajor - 11490) * 0.31433;
      } else if (taxableMajor <= 39957) {
        labourCredit = 5158 + (taxableMajor - 24820) * 0.02471;
      } else {
        labourCredit = Math.max(0, 5532 - (taxableMajor - 39957) * 0.0651);
      }
    } else if (is2026) {
      // Arbeidskorting 2026 (Belastingdienst table, below AOW age)
      if (taxableMajor <= 11965) {
        labourCredit = taxableMajor * 0.08324;
      } else if (taxableMajor <= 25845) {
        labourCredit = 996 + (taxableMajor - 11965) * 0.31009;
      } else if (taxableMajor <= 45592) {
        labourCredit = 5300 + (taxableMajor - 25845) * 0.0195;
      } else {
        labourCredit = Math.max(0, 5685 - (taxableMajor - 45592) * 0.0651);
      }
    } else {
      if (taxableMajor <= 11500) {
        labourCredit = taxableMajor * 0.084;
      } else if (taxableMajor <= 25000) {
        labourCredit = 966 + (taxableMajor - 11500) * 0.314;
      } else if (taxableMajor <= 40000) {
        labourCredit = 5205 + (taxableMajor - 25000) * 0.024;
      } else {
        labourCredit = Math.max(0, 5599 - (taxableMajor - 40000) * 0.0651);
      }
    }

    const totalCredits = generalCredit + labourCredit;
    const netTax = Math.max(0, grossTax - totalCredits);

    // Premies volksverzekeringen: 27.65% within bracket 1 only
    // (2026 cap €38,883 → max €10,751.15).
    const volksverzekeringenShare = Math.min(taxableMajor, bracket1Cap) * 0.2765;
    const nationalInsuranceMinor = Math.round(Math.min(netTax, volksverzekeringenShare) * 100);
    const incomeTaxMinor = Math.round(Math.max(0, netTax - nationalInsuranceMinor / 100) * 100);

    const totalDeductionsMinor = Math.round(netTax * 100);
    const netIncomeMinor = Math.max(0, grossMinor - totalDeductionsMinor);

    const evidenceRef = taxYear === 2024 ? 'belastingdienst-box1-2024' : `nl-belasting-tax-${taxYear}`;

    const components: TaxComponentBreakdown[] = [
      {
        id: 'nl-inkomstenbelasting',
        name: 'Inkomstenbelasting (Box 1 Tax after Credits)',
        authority: 'Belastingdienst',
        category: 'federal',
        amount: fromMinor(incomeTaxMinor, 'EUR'),
        effectiveRate: incomeTaxMinor / (grossMinor || 1),
        evidenceRefId: evidenceRef,
      },
      {
        id: 'nl-volksverzekeringen',
        name: 'Premie Volksverzekeringen (AOW, Anw, Wlz)',
        authority: 'Sociale Verzekeringsbank (SVB) / Belastingdienst',
        category: 'social_contribution',
        amount: fromMinor(nationalInsuranceMinor, 'EUR'),
        effectiveRate: nationalInsuranceMinor / (grossMinor || 1),
        evidenceRefId: isHistorical2024 ? 'belastingdienst-premies-2024' : evidenceRef,
      },
    ];

    if (rulingAllowanceMinor > 0) {
      // The tax-free allowance is shown as a negative (credit) line: it is
      // part of gross pay, but no wage tax or premiums are levied on it.
      components.push({
        id: 'nl-expatregeling-30pct',
        name: 'Expatregeling (30% Ruling) — Belastingvrije Vergoeding',
        authority: 'Belastingdienst',
        category: 'federal',
        amount: fromMinor(-rulingAllowanceMinor, 'EUR'),
        effectiveRate: -rulingAllowanceMinor / (grossMinor || 1),
        evidenceRefId: 'belastingdienst-expatregeling-30pct',
      });
    }

    const taxRuleVersion = isHistorical2024 ? 'Belastingdienst-2024.1' : taxYear === 2026 ? 'NL-BELASTING-2026.2' : `NL-BELASTING-${taxYear}.1`;

    return {
      status: 'CALCULATED',
      grossIncome: grossCompensation,
      taxableIncome: fromMinor(grossMinor - rulingAllowanceMinor, 'EUR'),
      deductions: fromMinor(Math.round(totalCredits * 100), 'EUR'),
      federalTax: fromMinor(incomeTaxMinor, 'EUR'),
      stateTax: createMoney(0, 'EUR'),
      localTax: createMoney(0, 'EUR'),
      socialContributions: fromMinor(nationalInsuranceMinor, 'EUR'),
      totalTax: fromMinor(totalDeductionsMinor, 'EUR'),
      totalDeductionsAndTaxes: fromMinor(totalDeductionsMinor, 'EUR'),
      netIncome: fromMinor(netIncomeMinor, 'EUR'),
      monthlyNetIncome: fromMinor(Math.round(netIncomeMinor / 12), 'EUR'),
      biweeklyNetIncome: fromMinor(Math.round(netIncomeMinor / 26), 'EUR'),
      effectiveTaxRate: totalDeductionsMinor / (grossMinor || 1),
      marginalTaxRate: taxableMajor > bracket2Cap ? bracket3Rate : taxableMajor > bracket1Cap ? bracket2Rate : bracket1Rate,
      components,
      taxRuleVersion,
      evidenceSourceIds: rulingAllowanceMinor > 0 ? [evidenceRef, 'belastingdienst-expatregeling-30pct'] : [evidenceRef],
    };
  }
}
