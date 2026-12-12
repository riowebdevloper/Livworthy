import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeftRight, ShieldCheck, Scale, Info, Loader2, AlertCircle } from 'lucide-react';
import { CITIES } from '../../data/locations';
import { compareCities } from '../../api/calculators';
import { ComparisonResult } from '../../engines/calculator-core/compare';
import { createMoney, formatMoney, toMajor } from '../../lib/money';
import { CurrencyCode } from '../../types/money';
import { LivWorthScenario } from '../../types/scenario';
import { CurrencyInput } from '../ui/CurrencyInput';
import { useI18n } from '../../context/I18nContext';
import { ShareResultPanel } from './ShareResultPanel';

interface CompareViewProps {
  initialScenarioA: LivWorthScenario;
  onOpenEvidence: () => void;
  onComparisonResult?: (result: ComparisonResult) => void;
}

export const CompareView: React.FC<CompareViewProps> = ({
  initialScenarioA,
  onOpenEvidence,
  onComparisonResult,
}) => {
  const { dict, isRtl } = useI18n();
  const [cityAId, setCityAId] = useState<string>(initialScenarioA.location.id);
  const [cityBId, setCityBId] = useState<string>('austin');

  const [salaryAMajor, setSalaryAMajor] = useState<number>(
    toMajor(initialScenarioA.compensation.baseSalary)
  );
  const [salaryBMajor, setSalaryBMajor] = useState<number>(100000);

  const [displayCurrency, setDisplayCurrency] = useState<CurrencyCode>('USD');
  const [comparison, setComparison] = useState<ComparisonResult | null>(null);
  const [isComparing, setIsComparing] = useState<boolean>(true);
  const [compareError, setCompareError] = useState<string | null>(null);

  useEffect(() => {
    if (initialScenarioA.location.id && initialScenarioA.location.id !== cityAId) {
      setCityAId(initialScenarioA.location.id);
      setSalaryAMajor(toMajor(initialScenarioA.compensation.baseSalary));
    }
  }, [initialScenarioA.location.id, initialScenarioA.compensation.baseSalary]);

  const cityA = CITIES[cityAId] || CITIES.nyc;
  const cityB = CITIES[cityBId] || CITIES.austin;

  const abortControllerRef = useRef<AbortController | null>(null);

  const scenarioA: LivWorthScenario = {
    ...initialScenarioA,
    location: cityA,
    compensation: {
      ...initialScenarioA.compensation,
      baseSalary: createMoney(salaryAMajor, cityA.currency),
    },
  };

  const scenarioB: LivWorthScenario = {
    ...initialScenarioA,
    location: cityB,
    compensation: {
      ...initialScenarioA.compensation,
      baseSalary: createMoney(salaryBMajor, cityB.currency),
    },
  };

  useEffect(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsComparing(true);
    setCompareError(null);

    const timer = setTimeout(async () => {
      try {
        const response = await compareCities(scenarioA, scenarioB, displayCurrency, undefined, {
          signal: controller.signal,
        });

        if (response.success && response.data) {
          setComparison(response.data);
          onComparisonResult?.(response.data);
        } else {
          setCompareError('Comparison engine failed. Please verify selected cities.');
        }
      } catch (err: any) {
        if (err.errorCode === 'REQUEST_CANCELLED') return;
        setCompareError(err.message || 'Comparison service unavailable.');
      } finally {
        setIsComparing(false);
      }
    }, 150);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [cityAId, cityBId, salaryAMajor, salaryBMajor, displayCurrency, onComparisonResult]);

  return (
    <div id="compare-view" className="space-y-8" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-8 shadow-xs relative">
        {isComparing && (
          <div className="absolute top-4 right-4 flex items-center space-x-1.5 text-xs font-semibold text-[#0D524D] bg-[#DDF2EC] px-2.5 py-1 rounded-none">
            <Loader2 className="w-3 h-3 animate-spin" />
            <span>{dict.common.calculating}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#167D75]">
              {dict.common.livingIntelligence}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102A2E] mt-1 tracking-tight">
              {dict.compare.headline}
            </h2>
            <p className="text-xs sm:text-sm text-[#60706D] mt-1 max-w-xl">
              {dict.compare.subheadline}
            </p>
          </div>

          {/* Currency Switcher */}
          <div className="flex items-center space-x-1.5 bg-[#F7F8F5] p-1 rounded-xl border border-[#DCE3E0] overflow-x-auto max-w-full [scrollbar-width:thin]">
            <span className="text-xs text-[#60706D] font-medium pl-2 whitespace-nowrap">{dict.common.action}:</span>
            {(['USD', 'EUR', 'GBP', 'AED', 'CAD', 'AUD', 'SGD'] as CurrencyCode[]).map((curr) => (
              <button
                key={curr}
                type="button"
                id={`btn-currency-${curr.toLowerCase()}`}
                onClick={() => setDisplayCurrency(curr)}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                  displayCurrency === curr
                    ? 'bg-[#102A2E] text-white shadow-xs'
                    : 'text-[#60706D] hover:text-[#102A2E]'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Comparisons */}
        <div className="mt-5 flex items-center space-x-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
          <span className="text-xs font-semibold text-[#60706D] whitespace-nowrap">{dict.calculator.popularScenarios}:</span>
          {[
            { a: 'nyc', aSal: 100000, b: 'austin', bSal: 100000, label: 'NYC vs Austin ($100k)' },
            { a: 'sf', aSal: 150000, b: 'seattle', bSal: 150000, label: 'SF vs Seattle ($150k)' },
            { a: 'london', aSal: 85000, b: 'dubai', bSal: 300000, label: 'London (£85k) vs Dubai (AED 300k)' },
            { a: 'toronto', aSal: 120000, b: 'vancouver', bSal: 120000, label: 'Toronto vs Vancouver (CAD $120k)' },
          ].map((pair, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setCityAId(pair.a);
                setSalaryAMajor(pair.aSal);
                setCityBId(pair.b);
                setSalaryBMajor(pair.bSal);
              }}
              className="text-xs px-2.5 py-1 rounded-none whitespace-nowrap bg-[#F7F8F5] text-[#102A2E] border border-[#DCE3E0] hover:border-[#167D75] transition-colors"
            >
              {pair.label}
            </button>
          ))}
        </div>
      </div>

      {/* Error state */}
      {compareError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 flex items-center space-x-2 text-xs">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{compareError}</span>
        </div>
      )}

      {/* Comparison Inputs (City A vs City B) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* City A Input */}
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-6 shadow-xs space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-[#F7F8F5]">
            <span className="font-bold text-sm text-[#102A2E]">{dict.compare.cityA}</span>
            <span className="text-xs bg-[#DDF2EC] text-[#0D625B] font-bold px-2 py-0.5 rounded">
              {cityA.currency}
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="compare-city-a-select" className="block text-xs font-semibold text-[#102A2E] mb-1 uppercase tracking-wider">
                Select City A
              </label>
              <select
                id="compare-city-a-select"
                aria-label={dict.accessibility?.selectCityAAriaLabel}
                value={cityAId}
                onChange={(e) => setCityAId(e.target.value)}
                className="w-full text-base font-bold rounded-lg border border-[#DCE3E0] p-2.5 bg-white text-[#102A2E]"
              >
                {Object.values(CITIES).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.countryId})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <CurrencyInput
                id="compare-salary-a-input"
                label={`Annual Gross Salary (${cityA.currency})`}
                valueMajor={salaryAMajor}
                currency={cityA.currency}
                onChangeMajor={setSalaryAMajor}
              />
            </div>
          </div>
        </div>

        {/* City B Input */}
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-6 shadow-xs space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-[#F7F8F5]">
            <span className="font-bold text-sm text-[#102A2E]">{dict.compare.cityB}</span>
            <span className="text-xs bg-[#DDF2EC] text-[#0D625B] font-bold px-2 py-0.5 rounded">
              {cityB.currency}
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="compare-city-b-select" className="block text-xs font-semibold text-[#102A2E] mb-1 uppercase tracking-wider">
                Select City B
              </label>
              <select
                id="compare-city-b-select"
                aria-label={dict.accessibility?.selectCityBAriaLabel}
                value={cityBId}
                onChange={(e) => setCityBId(e.target.value)}
                className="w-full text-base font-bold rounded-lg border border-[#DCE3E0] p-2.5 bg-white text-[#102A2E]"
              >
                {Object.values(CITIES).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.countryId})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <CurrencyInput
                id="compare-salary-b-input"
                label={`Annual Gross Salary (${cityB.currency})`}
                valueMajor={salaryBMajor}
                currency={cityB.currency}
                onChangeMajor={setSalaryBMajor}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Results Card */}
      {comparison && (
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F7F8F5] pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#167D75]">
                Normalized Comparison Delta
              </span>
              <h3 className="text-xl font-extrabold text-[#102A2E]">
                {cityA.name} vs {cityB.name}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#60706D]">
              <span className="bg-[#F7F8F5] px-2.5 py-1 rounded-none border border-[#DCE3E0]">
                All metrics converted to <strong className="text-[#102A2E]">{displayCurrency}</strong>
              </span>
              <button onClick={onOpenEvidence} className="text-[#167D75] font-semibold hover:underline flex items-center">
                <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Evidence Sources
              </button>
            </div>
          </div>

          {/* Objective Summary Narrative */}
          <div className="p-4 bg-[#F7F8F5] rounded-xl border border-[#DCE3E0] text-xs leading-relaxed text-[#102A2E]">
            <p className="font-medium">{comparison.delta.summaryNarrative}</p>
          </div>

          {(comparison.outcomeA.tax.status === 'TAX_CALCULATION_UNAVAILABLE' ||
            comparison.outcomeB.tax.status === 'TAX_CALCULATION_UNAVAILABLE') && (
            <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-800 flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
              <div>
                Statutory tax calculations are under institutional verification for{' '}
                {comparison.outcomeA.tax.status === 'TAX_CALCULATION_UNAVAILABLE' &&
                comparison.outcomeB.tax.status === 'TAX_CALCULATION_UNAVAILABLE'
                  ? `${cityA.name} and ${cityB.name}`
                  : comparison.outcomeA.tax.status === 'TAX_CALCULATION_UNAVAILABLE'
                  ? cityA.name
                  : cityB.name}
                . Net take-home pay and disposable surplus deltas cannot be derived until statutory tables are verified.
              </div>
            </div>
          )}

          {/* Table Breakdown */}
          <div
            className="overflow-x-auto [scrollbar-width:thin] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D75] rounded-lg"
            tabIndex={0}
            role="region"
            aria-label={dict.accessibility?.compareTableAriaLabel}
          >
            <table className="w-full min-w-[480px] sm:min-w-0 text-xs text-left">
              <thead>
                <tr className="border-b border-[#DCE3E0] text-[#60706D] font-bold">
                  <th className="py-2.5">{dict.common.action}</th>
                  <th className="py-2.5 text-right">{cityA.name}</th>
                  <th className="py-2.5 text-right">{cityB.name}</th>
                  <th className="py-2.5 text-right">Net Delta ({displayCurrency})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F7F8F5]">
                <tr>
                  <td className="py-3 font-semibold text-[#102A2E]">{dict.results.annualGross}</td>
                  <td className="py-3 text-right font-tabular text-[#60706D]">
                    {formatMoney(comparison.convertedA.grossAnnual, { hideDecimals: true })}
                  </td>
                  <td className="py-3 text-right font-tabular text-[#60706D]">
                    {formatMoney(comparison.convertedB.grossAnnual, { hideDecimals: true })}
                  </td>
                  <td className="py-3 text-right font-bold font-tabular text-[#102A2E]">
                    {comparison.delta.grossAnnualDiff.amountMinor >= 0 ? '+' : ''}
                    {formatMoney(comparison.delta.grossAnnualDiff, { hideDecimals: true })}
                  </td>
                </tr>

                <tr>
                  <td className="py-3 font-semibold text-[#102A2E]">{dict.salaryAfterTax.netTakeHome}</td>
                  <td className="py-3 text-right font-tabular text-[#167D75] font-semibold">
                    {comparison.outcomeA.tax.status === 'TAX_CALCULATION_UNAVAILABLE'
                      ? 'Under Verification'
                      : formatMoney(comparison.convertedA.takeHomeAnnual, { hideDecimals: true })}
                  </td>
                  <td className="py-3 text-right font-tabular text-[#167D75] font-semibold">
                    {comparison.outcomeB.tax.status === 'TAX_CALCULATION_UNAVAILABLE'
                      ? 'Under Verification'
                      : formatMoney(comparison.convertedB.takeHomeAnnual, { hideDecimals: true })}
                  </td>
                  <td className="py-3 text-right font-bold font-tabular text-[#167D75]">
                    {comparison.outcomeA.tax.status === 'TAX_CALCULATION_UNAVAILABLE' ||
                    comparison.outcomeB.tax.status === 'TAX_CALCULATION_UNAVAILABLE'
                      ? 'Unavailable'
                      : `${comparison.delta.takeHomeAnnualDiff.amountMinor >= 0 ? '+' : ''}${formatMoney(comparison.delta.takeHomeAnnualDiff, { hideDecimals: true })}`}
                  </td>
                </tr>

                <tr>
                  <td className="py-3 font-semibold text-[#102A2E]">{dict.results.monthlyLivingCosts}</td>
                  <td className="py-3 text-right font-tabular text-[#60706D]">
                    {formatMoney(comparison.convertedA.livingCostsAnnual, { hideDecimals: true })}
                  </td>
                  <td className="py-3 text-right font-tabular text-[#60706D]">
                    {formatMoney(comparison.convertedB.livingCostsAnnual, { hideDecimals: true })}
                  </td>
                  <td className="py-3 text-right font-bold font-tabular text-[#60706D]">
                    {comparison.delta.livingCostsAnnualDiff.amountMinor >= 0 ? '+' : ''}
                    {formatMoney(comparison.delta.livingCostsAnnualDiff, { hideDecimals: true })}
                  </td>
                </tr>

                <tr className="bg-[#DDF2EC]/40 font-bold text-sm">
                  <td className="py-3.5 pl-2 rounded-l-lg text-[#102A2E]">{dict.results.spendableSurplus}</td>
                  <td className="py-3.5 text-right font-tabular text-[#102A2E]">
                    {comparison.outcomeA.tax.status === 'TAX_CALCULATION_UNAVAILABLE'
                      ? 'Under Verification'
                      : formatMoney(comparison.convertedA.disposableAnnual, { hideDecimals: true })}
                  </td>
                  <td className="py-3.5 text-right font-tabular text-[#102A2E]">
                    {comparison.outcomeB.tax.status === 'TAX_CALCULATION_UNAVAILABLE'
                      ? 'Under Verification'
                      : formatMoney(comparison.convertedB.disposableAnnual, { hideDecimals: true })}
                  </td>
                  <td className="py-3.5 pr-2 rounded-r-lg text-right font-tabular font-extrabold text-[#167D75]">
                    {comparison.outcomeA.tax.status === 'TAX_CALCULATION_UNAVAILABLE' ||
                    comparison.outcomeB.tax.status === 'TAX_CALCULATION_UNAVAILABLE'
                      ? 'Unavailable'
                      : `${comparison.delta.disposableIncomeAnnualDiff.amountMinor >= 0 ? '+' : ''}${formatMoney(comparison.delta.disposableIncomeAnnualDiff, { hideDecimals: true })}`}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Share result + email capture */}
      {comparison && (
        <ShareResultPanel
          toolLabel={dict.nav.tabCompare}
          cityName={`${cityA.name} vs ${cityB.name}`}
          cityId={cityA.id}
          headline={`${formatMoney(comparison.convertedA.takeHomeAnnual, { hideDecimals: true })}/yr in ${cityA.name}`}
          cardLines={[
            `${cityA.name}: ${formatMoney(comparison.convertedA.takeHomeAnnual, { hideDecimals: true })}/yr net`,
            `${cityB.name}: ${formatMoney(comparison.convertedB.takeHomeAnnual, { hideDecimals: true })}/yr net`,
            `${dict.results.spendableSurplus}: ${cityA.name} ${formatMoney(comparison.convertedA.disposableAnnual, { hideDecimals: true })} · ${cityB.name} ${formatMoney(comparison.convertedB.disposableAnnual, { hideDecimals: true })}`,
          ]}
          shareText={`${comparison.delta.summaryNarrative} Calculated on LivWorthy:`}
          shareParams={{
            city: cityA.id,
            city2: cityB.id,
            salary: String(salaryAMajor),
            salary2: String(salaryBMajor),
            takehome: String(Math.round(toMajor(comparison.convertedA.takeHomeAnnual))),
          }}
        />
      )}
    </div>
  );
};
