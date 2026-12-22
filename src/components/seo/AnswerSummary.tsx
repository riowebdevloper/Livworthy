import React from 'react';
import { splitParagraph } from '../../lib/paragraphs';
import { ShieldCheck, Calendar, Info, Building2, CheckCircle2, HelpCircle } from 'lucide-react';
import { LivWorthCalculationOutcome } from '../../types/scenario';
import { formatMoney } from '../../lib/money';
import { useI18n } from '../../context/I18nContext';

interface AnswerSummaryProps {
  question: string;
  headlineSummary: string;
  lifestyleContext?: string;
  cityName: string;
  countryName: string;
  currency: string;
  grossSalaryMajor: number;
  outcome: LivWorthCalculationOutcome | null;
  taxYear?: number;
  onOpenMethodology?: () => void;
  onOpenEvidence?: () => void;
  onReportCorrection?: () => void;
}

export const AnswerSummary: React.FC<AnswerSummaryProps> = ({
  question,
  headlineSummary,
  lifestyleContext,
  cityName,
  countryName,
  currency,
  grossSalaryMajor,
  outcome,
  taxYear = 2026,
  onOpenMethodology,
  onOpenEvidence,
  onReportCorrection,
}) => {
  const { dict } = useI18n();

  if (!outcome) {
    return (
      <section className="p-6 bg-white border border-[#DCE3E0] rounded-2xl animate-pulse">
        <div className="h-5 bg-[#DCE3E0] rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-[#DCE3E0] rounded w-full mb-2"></div>
        <div className="h-4 bg-[#DCE3E0] rounded w-5/6"></div>
      </section>
    );
  }

  const grossFormatted = `${currency} ${grossSalaryMajor.toLocaleString()}`;
  const netAnnualFormatted = formatMoney(outcome.takeHomeAnnual, { hideDecimals: true });
  const netMonthlyFormatted = formatMoney(outcome.takeHomeMonthly, { hideDecimals: true });

  const rentMonthlyFormatted = formatMoney(outcome.costOfLiving.housingMonthly, { hideDecimals: true });
  const rentAnnualMinor = outcome.costOfLiving.housingMonthly.amountMinor * 12;
  const rentAnnualFormatted = formatMoney(
    { amountMinor: rentAnnualMinor, currency: outcome.costOfLiving.housingMonthly.currency },
    { hideDecimals: true }
  );

  const livingCostsMonthlyFormatted = formatMoney(outcome.costOfLiving.monthlyWithoutRent, { hideDecimals: true });
  const livingCostsAnnualMinor = outcome.costOfLiving.monthlyWithoutRent.amountMinor * 12;
  const livingCostsAnnualFormatted = formatMoney(
    { amountMinor: livingCostsAnnualMinor, currency: outcome.costOfLiving.monthlyWithoutRent.currency },
    { hideDecimals: true }
  );

  const disposableAnnualFormatted = formatMoney(outcome.moneyRemainingAnnual, { hideDecimals: true });
  const disposableMonthlyFormatted = formatMoney(outcome.moneyRemainingMonthly, { hideDecimals: true });

  const totalTaxFormatted = formatMoney(outcome.tax.totalDeductionsAndTaxes, { hideDecimals: true });
  const totalTaxMonthlyMinor = Math.round(outcome.tax.totalDeductionsAndTaxes.amountMinor / 12);
  const totalTaxMonthlyFormatted = formatMoney(
    { amountMinor: totalTaxMonthlyMinor, currency: outcome.tax.totalDeductionsAndTaxes.currency },
    { hideDecimals: true }
  );

  const effectiveRate = (
    outcome.tax.effectiveTaxRate <= 1 ? outcome.tax.effectiveTaxRate * 100 : outcome.tax.effectiveTaxRate
  ).toFixed(1);
  const taxRuleVersion = outcome.taxRuleVersion || `${countryName}-${taxYear}`;

  return (
    <section
      aria-label={dict.accessibility.directAnswerAriaLabel}
      className="p-6 sm:p-7 bg-white border-l-4 border-l-[#167D75] border border-[#DCE3E0] rounded-2xl shadow-xs space-y-5"
    >
      {/* 1. Clear Question Anchor */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF2F0] pb-3">
        <div className="flex items-center space-x-2">
          <span className="px-2 py-0.5 bg-[#DDF2EC] text-[#0D524D] text-[11px] font-bold uppercase tracking-wider rounded">
            Quick answer
          </span>
          <span className="text-xs text-[#60706D] font-medium">Question:</span>
        </div>
        <div className="text-xs text-[#60706D] flex items-center space-x-2">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#167D75]" />
            Tax Year: <strong>{taxYear}</strong>
          </span>
          <span>•</span>
          <span className="text-[#167D75] font-semibold">
            {outcome.tax.status === 'TAX_CALCULATION_UNAVAILABLE'
              ? 'Living Costs Only'
              : taxRuleVersion}
          </span>
        </div>
      </div>

      <h2 className="text-lg sm:text-xl font-extrabold text-[#102A2E] tracking-tight">
        {question}
      </h2>

      {/* 2. Structured Factual Answer Paragraph (Extracted by Google AI & LLMs) */}
      <div className="text-sm sm:text-base text-[#102A2E] leading-relaxed space-y-2">
        {outcome.tax.status === 'TAX_CALCULATION_UNAVAILABLE' ? (
          <>
            <p>
              <strong>{headlineSummary}</strong> {`For a ${grossFormatted} gross salary in ${cityName}, LivWorthy shows living costs below. Take-home pay is published only where verified tax tables are modelled, so no estimated tax figure is shown here.`}
            </p>
            <p className="text-[#334D4A] text-xs sm:text-sm">
              {`Local baseline rent benchmarks are estimated at ${rentMonthlyFormatted}/month (${rentAnnualFormatted}/year) and essential household necessities at ${livingCostsMonthlyFormatted}/month (${livingCostsAnnualFormatted}/year). Uncommitted savings capacity will be determined once official statutory tax brackets are verified.`}
            </p>
          </>
        ) : (
          <>
            <p>
              <strong>{headlineSummary}</strong> {`A ${grossFormatted} gross salary in ${cityName} produces an estimated ${netAnnualFormatted} in annual statutory take-home pay (approximately ${netMonthlyFormatted}/month) under ${taxYear} statutory schedules (an effective deduction rate of ${effectiveRate}%).`}
            </p>
            <p className="text-[#334D4A] text-xs sm:text-sm">
              {`After accounting for an assumed baseline rent of ${rentMonthlyFormatted}/month (${rentAnnualFormatted}/year) and essential household necessities of ${livingCostsMonthlyFormatted}/month, approximately ${disposableMonthlyFormatted}/month (${disposableAnnualFormatted}/year) remains as uncommitted disposable savings capacity.`}
            </p>
          </>
        )}
        {lifestyleContext &&
          splitParagraph(lifestyleContext).map((para, i) => (
            <p key={i} className="text-xs text-[#60706D] italic pt-1">
              {para}
            </p>
          ))}
      </div>

      {/* 3. Machine-Readable Semantic Fact Table */}
      <div className="overflow-x-auto pt-2">
        <table className="w-full text-left text-xs border-collapse border border-[#DCE3E0] rounded-xl overflow-hidden">
          <thead>
            <tr className="bg-[#F7F8F5] text-[#334D4A] font-bold border-b border-[#DCE3E0]">
              <th className="py-2.5 px-3">{dict.common.action}</th>
              <th className="py-2.5 px-3">{dict.common.annual}</th>
              <th className="py-2.5 px-3">{dict.common.monthly}</th>
              <th className="py-2.5 px-3">{dict.common.evidence}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF2F0] text-[#1B3A3F]">
            <tr>
              <td className="py-2 px-3 font-semibold text-[#102A2E]">{dict.calculator.annualSalary}</td>
              <td className="py-2 px-3 font-bold text-[#102A2E]">{grossFormatted}</td>
              <td className="py-2 px-3 font-medium text-[#60706D]">{currency} {Math.round(grossSalaryMajor / 12).toLocaleString()}</td>
              <td className="py-2 px-3 text-[11px] text-[#60706D]">{dict.common.action}</td>
            </tr>
            <tr className="bg-[#F7F8F5]/50">
              <td className="py-2 px-3 font-semibold text-[#102A2E]">{dict.salaryAfterTax.totalDeductions}</td>
              <td className="py-2 px-3 font-semibold text-rose-700">
                {outcome.tax.status === 'TAX_CALCULATION_UNAVAILABLE' ? '—' : `-${totalTaxFormatted}`}
              </td>
              <td className="py-2 px-3 text-rose-700 font-medium">
                {outcome.tax.status === 'TAX_CALCULATION_UNAVAILABLE' ? '—' : `-${totalTaxMonthlyFormatted}`}
              </td>
              <td className="py-2 px-3 text-[11px] text-[#0D524D] font-semibold">
                {dict.common.verifiedTaxBaseline}
              </td>
            </tr>
            <tr>
              <td className="py-2 px-3 font-bold text-[#102A2E]">{dict.salaryAfterTax.netTakeHome}</td>
              <td className="py-2 px-3 font-extrabold text-[#167D75]">
                {outcome.tax.status === 'TAX_CALCULATION_UNAVAILABLE' ? '—' : netAnnualFormatted}
              </td>
              <td className="py-2 px-3 font-bold text-[#167D75]">
                {outcome.tax.status === 'TAX_CALCULATION_UNAVAILABLE' ? '—' : netMonthlyFormatted}
              </td>
              <td className="py-2 px-3 text-[11px] text-[#0D524D] font-semibold">
                {dict.salaryAfterTax.headline}
              </td>
            </tr>
            <tr className="bg-[#F7F8F5]/50">
              <td className="py-2 px-3 font-semibold text-[#102A2E]">{dict.costOfLiving.housingRent}</td>
              <td className="py-2 px-3 text-[#334D4A]">{outcome.costOfLiving.status === 'UNAVAILABLE' ? '—' : `-${rentAnnualFormatted}`}</td>
              <td className="py-2 px-3 text-[#334D4A] font-medium">{outcome.costOfLiving.status === 'UNAVAILABLE' ? '—' : `-${rentMonthlyFormatted}`}</td>
              <td className="py-2 px-3 text-[11px] text-[#60706D]">{dict.costOfLiving.housingRent}</td>
            </tr>
            <tr>
              <td className="py-2 px-3 font-semibold text-[#102A2E]">{dict.costOfLiving.totalMonthlyLiving}</td>
              <td className="py-2 px-3 text-[#334D4A]">{outcome.costOfLiving.status === 'UNAVAILABLE' ? '—' : `-${livingCostsAnnualFormatted}`}</td>
              <td className="py-2 px-3 text-[#334D4A] font-medium">{outcome.costOfLiving.status === 'UNAVAILABLE' ? '—' : `-${livingCostsMonthlyFormatted}`}</td>
              <td className="py-2 px-3 text-[11px] text-[#60706D]">{dict.costOfLiving.subheadline}</td>
            </tr>
            <tr className="bg-[#DDF2EC]/40 font-bold border-t-2 border-[#167D75]">
              <td className="py-2.5 px-3 text-[#0D524D]">{dict.salaryNeeded.targetSavings}</td>
              <td className="py-2.5 px-3 text-[#0D524D]">
                {outcome.tax.status === 'TAX_CALCULATION_UNAVAILABLE' ? '—' : disposableAnnualFormatted}
              </td>
              <td className="py-2.5 px-3 text-[#0D524D]">
                {outcome.tax.status === 'TAX_CALCULATION_UNAVAILABLE' ? '—' : disposableMonthlyFormatted}
              </td>
              <td className="py-2.5 px-3 text-[11px] text-[#0D524D] font-bold">
                {dict.common.livingIntelligence}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 4. Trust, Source Provenance & Disclaimers Footer */}
      <div className="pt-3 border-t border-[#EEF2F0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#60706D]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 font-semibold text-[#334D4A]">
            <ShieldCheck className="w-4 h-4 text-[#167D75]" />
            {dict.reports.modelBadge}
          </span>
          <span>•</span>
          <span>{dict.salaryAfterTax.effectiveTaxNote}: <strong>{effectiveRate}%</strong></span>
        </div>

        <div className="flex items-center space-x-3">
          {onOpenMethodology && (
            <button
              type="button"
              onClick={onOpenMethodology}
              className="text-[#167D75] hover:underline font-semibold cursor-pointer"
            >
              {dict.common.methodology}
            </button>
          )}
          {onOpenEvidence && (
            <button
              type="button"
              onClick={onOpenEvidence}
              className="text-[#167D75] hover:underline font-semibold cursor-pointer"
            >
              {dict.common.evidence}
            </button>
          )}
          {onReportCorrection && (
            <button
              type="button"
              onClick={onReportCorrection}
              className="text-[#60706D] hover:text-[#1B3A3F] hover:underline cursor-pointer"
            >
              {dict.common.diagnostics}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
