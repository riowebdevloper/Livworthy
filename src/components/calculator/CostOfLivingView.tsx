import React, { useState, useEffect, useRef } from 'react';
import { Home, SlidersHorizontal, ShieldCheck, MapPin, Loader2, AlertCircle } from 'lucide-react';
import { CITIES } from '../../data/locations';
import { calculateCostOfLiving } from '../../api/calculators';
import { createMoney, formatMoney, toMajor } from '../../lib/money';
import { CostOfLivingResult, HouseholdProfile } from '../../types/col';
import { LivingCostBreakdownCard } from './LivingCostBreakdownCard';
import { ShareResultPanel } from './ShareResultPanel';
import { useI18n } from '../../context/I18nContext';

interface CostOfLivingViewProps {
  initialCityId?: string;
  household: HouseholdProfile;
  actualRentMajor?: number;
  onUpdateRentOverride: (rent: number | undefined) => void;
  onOpenCustomizer: () => void;
  onOpenEvidence: () => void;
  onCalculationResult?: (result: CostOfLivingResult) => void;
}

export const CostOfLivingView: React.FC<CostOfLivingViewProps> = ({
  initialCityId,
  household,
  actualRentMajor,
  onUpdateRentOverride,
  onOpenCustomizer,
  onOpenEvidence,
  onCalculationResult,
}) => {
  const { dict, isRtl } = useI18n();
  const [selectedCityId, setSelectedCityId] = useState<string>(
    initialCityId && CITIES[initialCityId] ? initialCityId : 'nyc'
  );
  const [colResult, setColResult] = useState<CostOfLivingResult | null>(null);
  const [isCalculating, setIsCalculating] = useState<boolean>(true);
  const [calcError, setCalcError] = useState<string | null>(null);

  useEffect(() => {
    if (initialCityId && CITIES[initialCityId] && initialCityId !== selectedCityId) {
      setSelectedCityId(initialCityId);
    }
  }, [initialCityId]);

  const city = CITIES[selectedCityId] || CITIES.nyc;
  const abortControllerRef = useRef<AbortController | null>(null);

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
        const response = await calculateCostOfLiving(
          {
            cityId: city.id,
            household,
            overrides: {
              actualRentMonthlyMinor:
                actualRentMajor !== undefined && isFinite(actualRentMajor)
                  ? createMoney(actualRentMajor, city.currency).amountMinor
                  : undefined,
            },
          },
          { signal: controller.signal }
        );

        if (response.success && response.data) {
          setColResult(response.data);
          onCalculationResult?.(response.data);
        } else {
          setCalcError('Failed to fetch cost of living data.');
        }
      } catch (err: any) {
        if (err.errorCode === 'REQUEST_CANCELLED') return;
        setCalcError(err.message || 'Cost of living engine unavailable.');
      } finally {
        setIsCalculating(false);
      }
    }, 150);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [city.id, household, actualRentMajor, onCalculationResult]);

  return (
    <div id="cost-of-living-view" className="space-y-8" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Question Header */}
      <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-8 shadow-xs relative">
        {isCalculating && (
          <div className="absolute top-4 right-4 flex items-center space-x-1.5 text-xs font-semibold text-[#0D524D] bg-[#DDF2EC] px-2.5 py-1 rounded-none">
            <Loader2 className="w-3 h-3 animate-spin" />
            <span>{dict.common.calculating}</span>
          </div>
        )}

        <div className="max-w-xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#167D75]">
            {dict.costOfLiving.totalMonthlyLiving}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102A2E] mt-1 tracking-tight">
            {dict.costOfLiving.headline.replace('{city}', city.name)}
          </h2>
          <p className="text-xs sm:text-sm text-[#60706D] mt-1.5 leading-relaxed">
            {dict.costOfLiving.subheadline}
          </p>
        </div>

        {/* Location switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-6 border-t border-[#F7F8F5]">
          <div className="w-full sm:w-72">
            <label htmlFor="col-city-select" className="block text-xs font-semibold text-[#102A2E] mb-1.5 uppercase tracking-wider">
              {dict.calculator.chooseCity}
            </label>
            <select
              id="col-city-select"
              aria-label={dict.accessibility.selectCityAriaLabel}
              value={selectedCityId}
              onChange={(e) => {
                setSelectedCityId(e.target.value);
                onUpdateRentOverride(undefined);
              }}
              className="block w-full rounded-lg border border-[#DCE3E0] bg-[#FFFFFF] px-3 py-2.5 text-base font-bold text-[#102A2E] focus:border-[#167D75] focus:outline-hidden"
            >
              {Object.values(CITIES).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.countryId})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 sm:pt-6 w-full sm:w-auto">
            <button
              onClick={onOpenCustomizer}
              className="inline-flex items-center justify-center space-x-1.5 text-xs font-semibold px-3 py-2 rounded-lg border border-[#DCE3E0] hover:bg-[#F7F8F5] text-[#102A2E] w-full sm:w-auto"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#167D75]" />
              <span>{dict.results.benchmarkContext}</span>
            </button>
            <button
              onClick={onOpenEvidence}
              className="inline-flex items-center justify-center space-x-1.5 text-xs font-semibold px-3 py-2 rounded-lg border border-[#DCE3E0] hover:bg-[#F7F8F5] text-[#167D75] w-full sm:w-auto"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{dict.common.evidence}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Error state */}
      {calcError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 flex items-center space-x-2 text-xs">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{calcError}</span>
        </div>
      )}

      {/* Unavailable benchmark state — never substitute another city */}
      {colResult && colResult.status === 'UNAVAILABLE' && (
        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-sm leading-relaxed">
          <strong>No verified cost-of-living benchmark for {city.name} yet.</strong>{' '}
          We don’t publish rent or living-cost estimates for a city until we have a
          sourced local benchmark, so nothing is shown here rather than another
          city’s figures. Choose another city above to see a sourced breakdown.
        </div>
      )}

      {/* Breakdown Card */}
      {colResult && colResult.status !== 'UNAVAILABLE' && (
        <LivingCostBreakdownCard
          col={colResult}
          actualRentMajor={actualRentMajor}
          onOverrideRent={onUpdateRentOverride}
          onOpenCustomizer={onOpenCustomizer}
        />
      )}

      {/* Share result + email capture */}
      {colResult && colResult.status !== 'UNAVAILABLE' && (
        <ShareResultPanel
          toolLabel={dict.nav.tabCostOfLiving}
          cityName={city.name}
          cityId={city.id}
          headline={`${formatMoney(colResult.monthlyTotal, { hideDecimals: true })}/mo`}
          cardLines={[
            `${dict.costOfLiving.totalMonthlyLiving}: ${formatMoney(colResult.monthlyTotal, { hideDecimals: true })}/mo`,
            `${dict.costOfLiving.housingRent}: ${formatMoney(colResult.housingMonthly, { hideDecimals: true })}/mo`,
            `${dict.results.essentialLiving}: ${formatMoney(colResult.essentialMonthly, { hideDecimals: true })}/mo`,
          ]}
          shareText={`Living in ${city.name} costs about ${formatMoney(colResult.monthlyTotal, { hideDecimals: true })}/month (${formatMoney(colResult.annualTotal, { hideDecimals: true })}/year). Calculated on LivWorthy:`}
          shareParams={{
            city: city.id,
            monthlycost: String(Math.round(toMajor(colResult.monthlyTotal))),
          }}
        />
      )}
    </div>
  );
};
