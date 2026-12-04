import React, { useState, useEffect, useRef } from 'react';
import { Target, TrendingUp, Sparkles, Check, ArrowRight, ShieldCheck, Loader2, AlertCircle } from 'lucide-react';
import { CITIES } from '../../data/locations';
import { calculateSalaryNeeded } from '../../api/calculators';
import { SalaryNeededResult } from '../../engines/calculator-core/salary-needed';
import { createMoney, formatMoney, toMajor } from '../../lib/money';
import { HouseholdProfile } from '../../types/col';
import { LivWorthScenario } from '../../types/scenario';
import { CurrencyInput } from '../ui/CurrencyInput';
import { useI18n } from '../../context/I18nContext';
import { ShareResultPanel } from './ShareResultPanel';

interface SalaryNeededViewProps {
  initialScenario: LivWorthScenario;
  onOpenCustomizer: () => void;
  onSwitchToSalaryWorthWithSalary: (salaryMajor: number, cityId?: string) => void;
  onOpenEvidence: () => void;
  onCalculationResult?: (result: SalaryNeededResult) => void;
}

export const SalaryNeededView: React.FC<SalaryNeededViewProps> = ({
  initialScenario,
  onOpenCustomizer,
  onSwitchToSalaryWorthWithSalary,
  onOpenEvidence,
  onCalculationResult,
}) => {
  const { dict, isRtl } = useI18n();
  const [targetSavingsMonthlyMajor, setTargetSavingsMonthlyMajor] = useState<number>(1000);
  const [selectedCityId, setSelectedCityId] = useState<string>(initialScenario.location.id);
  const [result, setResult] = useState<SalaryNeededResult | null>(null);
  const [isCalculating, setIsCalculating] = useState<boolean>(true);
  const [calcError, setCalcError] = useState<string | null>(null);

  const city = CITIES[selectedCityId] || initialScenario.location;
  const currency = city.currency;

  const abortControllerRef = useRef<AbortController | null>(null);

  const scenarioForCalculation: LivWorthScenario = {
    ...initialScenario,
    location: city,
  };

  const targetSavingsMoney = createMoney(targetSavingsMonthlyMajor, currency);

  useEffect(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsCalculating(true);
    setCalcError(null);

    const timer = setTimeout(async () => {
      try {
        const response = await calculateSalaryNeeded(
          scenarioForCalculation,
          targetSavingsMoney.amountMinor,
          { signal: controller.signal }
        );

        if (response.success && response.data) {
          setResult(response.data);
          onCalculationResult?.(response.data);
        } else {
          setCalcError('Solver failed to find converging salary. Please adjust savings target.');
        }
      } catch (err: any) {
        if (err.errorCode === 'REQUEST_CANCELLED') return;
        setCalcError(err.message || 'Reverse solver service unavailable.');
      } finally {
        setIsCalculating(false);
      }
    }, 200);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [selectedCityId, targetSavingsMonthlyMajor, initialScenario.household, onCalculationResult]);

  return (
    <div id="salary-needed-view" className="space-y-8" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Question Hero */}
      <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-8 shadow-xs relative">
        {isCalculating && (
          <div className="absolute top-4 right-4 flex items-center space-x-1.5 text-xs font-semibold text-[#0D524D] bg-[#DDF2EC] px-2.5 py-1 rounded-full">
            <Loader2 className="w-3 h-3 animate-spin" />
            <span>{dict.common.calculating}</span>
          </div>
        )}

        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#167D75]">
            Reverse Financial Solver
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102A2E] mt-1 tracking-tight">
            {dict.salaryNeeded.headline.replace('{city}', city.name)}
          </h2>
          <p className="text-xs sm:text-sm text-[#60706D] mt-2 leading-relaxed">
            {dict.salaryNeeded.subheadline}
          </p>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-[#F7F8F5]">
          <div>
            <label htmlFor="target-location-select" className="block text-xs font-semibold text-[#102A2E] mb-1.5 uppercase tracking-wider">
              {dict.calculator.chooseCity}
            </label>
            <select
              id="target-location-select"
              aria-label={dict.accessibility.targetLocationAriaLabel}
              value={selectedCityId}
              onChange={(e) => setSelectedCityId(e.target.value)}
              className="block w-full rounded-lg border border-[#DCE3E0] bg-[#FFFFFF] px-3 py-3 text-base font-bold text-[#102A2E] focus:border-[#167D75] focus:outline-hidden"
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
              id="target-savings-input"
              label={dict.salaryNeeded.targetSavings}
              valueMajor={targetSavingsMonthlyMajor}
              currency={currency}
              onChangeMajor={(val) => setTargetSavingsMonthlyMajor(val)}
              helperText="How much you want to save every month after taxes & expenses."
            />
          </div>
        </div>
      </div>

      {/* Error Notice */}
      {calcError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 flex items-center space-x-2 text-xs">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{calcError}</span>
        </div>
      )}

      {/* The 3 Scenario Tiers (Essential, Moderate, Your Target) */}
      {result && (result.status === 'TAX_CALCULATION_UNAVAILABLE' || result.outcomeWithRequiredSalary?.tax?.status === 'TAX_CALCULATION_UNAVAILABLE') ? (
        <div className="bg-[#FFFFFF] rounded-2xl border border-amber-200 p-6 sm:p-8 shadow-xs">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-3">
              <h3 className="font-bold text-lg text-[#102A2E]">
                Salary Requirement Solver Unavailable for {city.name} ({city.countryId})
              </h3>
              <p className="text-xs sm:text-sm text-[#60706D] leading-relaxed">
                {result.unsupportedExplanation ||
                  `Solving for required gross salary requires authoritative statutory tax tables for ${city.name}. In accordance with LivWorthy's Data Integrity Charter, we do not approximate tax obligations or synthesize gross income requirements without verified statutory legislation.`}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSwitchToSalaryWorthWithSalary(50000, city.id)}
                  className="px-4 py-2.5 bg-[#102A2E] hover:bg-[#167D75] text-white text-xs font-bold rounded-xl transition-colors inline-flex items-center space-x-1.5"
                >
                  <span>Evaluate Cost of Living in {city.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : result ? (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg text-[#102A2E]">{dict.salaryNeeded.headline}</h3>
            <button
              onClick={onOpenEvidence}
              className="text-xs text-[#167D75] font-semibold hover:underline flex items-center"
            >
              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> {dict.common.verifiedTaxBaseline}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tier 1: Essential Baseline */}
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-6 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#60706D] uppercase tracking-wider">
                  Baseline (0 Savings)
                </span>
                <h4 className="text-lg font-bold text-[#102A2E] mt-1">
                  {result.threeTiers.essential.label}
                </h4>
                <p className="text-xs text-[#60706D] mt-1">
                  Gross income to cover essential rent, food, utilities, and transport with zero surplus.
                </p>

                <div className="mt-4 pt-4 border-t border-[#F7F8F5]">
                  <span className="text-xl sm:text-2xl font-extrabold text-[#102A2E] font-tabular tabular-nums tracking-tight block break-words sm:whitespace-nowrap">
                    {formatMoney(result.threeTiers.essential.requiredGrossAnnual, { hideDecimals: true })}
                  </span>
                  <span className="text-xs text-[#60706D] block mt-0.5">{dict.salaryNeeded.requiredGross}</span>
                </div>

                <div className="mt-4 space-y-1.5 text-xs text-[#60706D] bg-[#F7F8F5] p-3 rounded-xl">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="shrink-0">{dict.results.monthlyLivingCosts}:</span>
                    <span className="font-semibold text-[#102A2E] font-tabular tabular-nums whitespace-nowrap">
                      {formatMoney(result.threeTiers.essential.monthlyLivingCosts, { hideDecimals: true })}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="shrink-0">{dict.results.savingsCapacity}:</span>
                    <span className="font-medium text-[#60706D] font-tabular tabular-nums whitespace-nowrap">
                      {formatMoney(result.threeTiers.essential.monthlySavings, { hideDecimals: true })}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() =>
                  onSwitchToSalaryWorthWithSalary(toMajor(result.threeTiers.essential.requiredGrossAnnual), city.id)
                }
                className="mt-6 w-full py-2 px-3 rounded-lg border border-[#DCE3E0] text-xs font-semibold text-[#102A2E] hover:border-[#167D75] hover:text-[#167D75] flex items-center justify-center space-x-1 transition-colors"
              >
                <span>{dict.salaryNeeded.explorePlan}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Tier 2: Moderate Comfortable */}
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-6 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#167D75] uppercase tracking-wider">
                  Recommended Pace
                </span>
                <h4 className="text-lg font-bold text-[#102A2E] mt-1">
                  {result.threeTiers.moderate.label}
                </h4>
                <p className="text-xs text-[#60706D] mt-1">
                  Covers moderate living expenses plus standard safety cushion (15% savings buffer).
                </p>

                <div className="mt-4 pt-4 border-t border-[#F7F8F5]">
                  <span className="text-xl sm:text-2xl font-extrabold text-[#102A2E] font-tabular tabular-nums tracking-tight block break-words sm:whitespace-nowrap">
                    {formatMoney(result.threeTiers.moderate.requiredGrossAnnual, { hideDecimals: true })}
                  </span>
                  <span className="text-xs text-[#60706D] block mt-0.5">{dict.salaryNeeded.requiredGross}</span>
                </div>

                <div className="mt-4 space-y-1.5 text-xs text-[#60706D] bg-[#F7F8F5] p-3 rounded-xl">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="shrink-0">{dict.results.monthlyLivingCosts}:</span>
                    <span className="font-semibold text-[#102A2E] font-tabular tabular-nums whitespace-nowrap">
                      {formatMoney(result.threeTiers.moderate.monthlyLivingCosts, { hideDecimals: true })}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="shrink-0">{dict.results.savingsCapacity}:</span>
                    <span className="font-medium text-[#167D75] font-semibold font-tabular tabular-nums whitespace-nowrap">
                      +{formatMoney(result.threeTiers.moderate.monthlySavings, { hideDecimals: true })}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() =>
                  onSwitchToSalaryWorthWithSalary(toMajor(result.threeTiers.moderate.requiredGrossAnnual), city.id)
                }
                className="mt-6 w-full py-2 px-3 rounded-lg border border-[#DCE3E0] text-xs font-semibold text-[#102A2E] hover:border-[#167D75] hover:text-[#167D75] flex items-center justify-center space-x-1 transition-colors"
              >
                <span>{dict.salaryNeeded.explorePlan}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Tier 3: Custom Target Goal */}
            <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#167D75] p-4 sm:p-6 shadow-md flex flex-col justify-between relative">
              <div className="absolute -top-3 right-4 bg-[#167D75] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
                Your Exact Target
              </div>

              <div>
                <span className="text-xs font-bold text-[#167D75] uppercase tracking-wider">
                  Target Match
                </span>
                <h4 className="text-lg font-bold text-[#102A2E] mt-1">
                  {dict.salaryNeeded.requiredGross}
                </h4>
                <p className="text-xs text-[#60706D] mt-1">
                  Required to support your household and net exactly {formatMoney(targetSavingsMoney, { hideDecimals: true })}/month.
                </p>

                <div className="mt-4 pt-4 border-t border-[#F7F8F5]">
                  <span className="text-2xl sm:text-3xl font-black text-[#102A2E] font-tabular tabular-nums tracking-tight block break-words sm:whitespace-nowrap">
                    {formatMoney(result.requiredGrossAnnual, { hideDecimals: true })}
                  </span>
                  <span className="text-xs font-semibold text-[#167D75] block mt-0.5">{dict.salaryNeeded.requiredGross}</span>
                </div>

                <div className="mt-4 space-y-1.5 text-xs text-[#60706D] bg-[#F7F8F5] p-3 rounded-xl border border-[#DCE3E0]/60">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="shrink-0">{dict.results.monthlyLivingCosts}:</span>
                    <span className="font-semibold text-[#102A2E] font-tabular tabular-nums whitespace-nowrap">
                      {formatMoney(result.monthlyExpensesTotal, { hideDecimals: true })}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="shrink-0">{dict.salaryNeeded.targetSavings}:</span>
                    <span className="font-bold text-[#167D75] font-tabular tabular-nums whitespace-nowrap">
                      +{formatMoney(targetSavingsMoney, { hideDecimals: true })}
                    </span>
                  </div>
                </div>
              </div>

              <button
                id="btn-transfer-to-salary-worth"
                onClick={() =>
                  onSwitchToSalaryWorthWithSalary(toMajor(result.requiredGrossAnnual), city.id)
                }
                className="mt-6 w-full py-2.5 px-4 rounded-xl bg-[#167D75] text-white text-xs font-bold hover:bg-[#102A2E] flex items-center justify-center space-x-1.5 transition-colors shadow-xs"
              >
                <span>{dict.salaryNeeded.explorePlan}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Share result + email capture */}
      {result &&
        result.status !== 'TAX_CALCULATION_UNAVAILABLE' &&
        result.outcomeWithRequiredSalary?.tax?.status !== 'TAX_CALCULATION_UNAVAILABLE' && (
          <ShareResultPanel
            toolLabel={dict.nav.tabSalaryNeeded}
            cityName={city.name}
            cityId={city.id}
            headline={`${formatMoney(result.requiredGrossAnnual, { hideDecimals: true })}/yr needed`}
            cardLines={[
              `${dict.salaryNeeded.requiredGross}: ${formatMoney(result.requiredGrossAnnual, { hideDecimals: true })}/yr`,
              `${dict.results.annualTakeHome}: ${formatMoney(result.requiredNetAnnual, { hideDecimals: true })}/yr`,
              `${dict.results.monthlyLivingCosts}: ${formatMoney(result.monthlyExpensesTotal, { hideDecimals: true })}/mo`,
            ]}
            shareText={`To live in ${city.name} and save ${formatMoney(targetSavingsMoney, { hideDecimals: true })}/month, you need a gross salary of ${formatMoney(result.requiredGrossAnnual, { hideDecimals: true })}/year. Calculated on LivWorthy:`}
            shareParams={{
              city: city.id,
              salary: String(Math.round(toMajor(result.requiredGrossAnnual))),
              takehome: String(Math.round(toMajor(result.requiredNetAnnual))),
            }}
          />
        )}
    </div>
  );
};
