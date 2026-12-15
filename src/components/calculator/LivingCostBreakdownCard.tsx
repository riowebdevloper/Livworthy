import React, { useState } from 'react';
import { Home, Utensils, Zap, Bus, HeartPulse, Baby, Sparkles, Edit2, Check, RotateCcw, AlertTriangle } from 'lucide-react';
import { createMoney, formatMoney, toMajor } from '../../lib/money';
import { CostCategorySummary, CostOfLivingResult } from '../../types/col';
import { useI18n } from '../../context/I18nContext';

interface LivingCostBreakdownCardProps {
  col: CostOfLivingResult;
  actualRentMajor?: number;
  onOverrideRent: (rentMajor: number | undefined) => void;
  onOpenCustomizer: () => void;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  housing: <Home className="w-4 h-4 text-[#167D75]" />,
  food: <Utensils className="w-4 h-4 text-[#167D75]" />,
  utilities: <Zap className="w-4 h-4 text-[#167D75]" />,
  transport: <Bus className="w-4 h-4 text-[#167D75]" />,
  healthcare: <HeartPulse className="w-4 h-4 text-[#167D75]" />,
  family: <Baby className="w-4 h-4 text-[#167D75]" />,
  lifestyle: <Sparkles className="w-4 h-4 text-[#167D75]" />,
};

export const LivingCostBreakdownCard: React.FC<LivingCostBreakdownCardProps> = ({
  col,
  actualRentMajor,
  onOverrideRent,
  onOpenCustomizer,
}) => {
  const { dict } = useI18n();
  const [rentInput, setRentInput] = useState<string>(
    actualRentMajor !== undefined && isFinite(actualRentMajor) ? actualRentMajor.toString() : ''
  );
  const [isEditingRent, setIsEditingRent] = useState(false);
  const [viewMode, setViewMode] = useState<'with-rent' | 'without-rent'>('with-rent');

  React.useEffect(() => {
    setRentInput(
      actualRentMajor !== undefined && isFinite(actualRentMajor) ? actualRentMajor.toString() : ''
    );
  }, [actualRentMajor]);

  const currency = col.monthlyTotal.currency;
  const isWithoutRent = viewMode === 'without-rent';

  const displayedTotal = isWithoutRent ? col.monthlyWithoutRent : col.monthlyWithRent;

  const handleSaveRent = () => {
    const trimmed = rentInput.trim();
    const parsed = trimmed !== '' ? parseFloat(trimmed) : NaN;
    if (!isNaN(parsed) && parsed >= 0) {
      onOverrideRent(parsed);
    } else {
      onOverrideRent(undefined);
    }
    setIsEditingRent(false);
  };

  const handleResetRent = () => {
    setRentInput('');
    onOverrideRent(undefined);
    setIsEditingRent(false);
  };

  if (col.status === 'UNAVAILABLE') {
    return (
      <div id="living-cost-breakdown-card" className="bg-amber-50 rounded-2xl border border-amber-200 shadow-xs p-4 sm:p-6 text-sm text-amber-900 leading-relaxed">
        <strong>{dict.costOfLiving.benchmarkUnavailable || 'Cost-of-living benchmark unavailable for this city.'}</strong>{' '}
        {col.unavailableReason ||
          'No verified local benchmark is published yet, so no estimate is shown.'}
      </div>
    );
  }

  return (
    <div id="living-cost-breakdown-card" className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] shadow-xs p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#F7F8F5] gap-3">
        <div>
          <h3 className="font-bold text-base text-[#102A2E]">{dict.costOfLiving.headline}</h3>
          <p className="text-xs text-[#60706D] mt-0.5">
            {dict.costOfLiving.subheadline}
          </p>
        </div>

        {/* View Toggle: With Rent vs Without Rent */}
        <div className="grid grid-cols-2 sm:inline-flex rounded-lg border border-[#DCE3E0] p-0.5 bg-[#FFFFFF] w-full sm:w-auto shrink-0 text-center">
          <button
            id="btn-with-rent"
            type="button"
            onClick={() => setViewMode('with-rent')}
            className={`px-2 sm:px-3 py-1.5 sm:py-1 text-xs font-semibold rounded-md transition-colors text-center ${
              viewMode === 'with-rent'
                ? 'bg-[#102A2E] text-white'
                : 'text-[#60706D] hover:text-[#102A2E]'
            }`}
          >
            With Rent ({formatMoney(col.monthlyWithRent, { hideDecimals: true })}/mo)
          </button>
          <button
            id="btn-without-rent"
            type="button"
            onClick={() => setViewMode('without-rent')}
            className={`px-2 sm:px-3 py-1.5 sm:py-1 text-xs font-semibold rounded-md transition-colors text-center ${
              viewMode === 'without-rent'
                ? 'bg-[#102A2E] text-white'
                : 'text-[#60706D] hover:text-[#102A2E]'
            }`}
          >
            Without Rent ({formatMoney(col.monthlyWithoutRent, { hideDecimals: true })}/mo)
          </button>
        </div>
      </div>

      {col.dataFreshness !== 'CURRENT' && (
        <div className={`mt-4 rounded-xl border p-3 text-xs leading-relaxed ${
          col.dataFreshness === 'STALE'
            ? 'border-red-200 bg-red-50 text-red-900'
            : col.dataFreshness === 'UNKNOWN'
              ? 'border-[#DCE3E0] bg-[#F7F8F5] text-[#102A2E]'
              : 'border-amber-200 bg-amber-50 text-amber-900'
        }`}>
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <div className="font-bold">
                {col.dataFreshness === 'STALE'
                  ? 'Older local benchmark'
                  : col.dataFreshness === 'UNKNOWN'
                    ? 'Benchmark date could not be verified'
                    : 'Aging local benchmark'}
              </div>
              <div className="mt-0.5">
                {col.dataFreshness === 'UNKNOWN'
                  ? `Stored benchmark source date: ${col.benchmarkSourceDate || 'unknown'}. Freshness cannot be verified from this value; treat the estimate cautiously and use an actual-rent override where possible.`
                  : `Baseline source month: ${col.benchmarkSourceDate}. LivWorthy is showing the latest stored benchmark for this city rather than relabeling older prices as 2026–2027 data. Use an actual-rent override where possible.`}
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Actual Rent Override Section */}
      <div className="mt-4 p-4 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0]/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <Home className="w-4 h-4 text-[#167D75] shrink-0" />
            <div>
              <span className="text-xs font-bold text-[#102A2E]">
                {actualRentMajor !== undefined ? 'Your Actual Rent Override Active:' : 'Have an exact rental price?'}
              </span>
              <p className="text-[11px] text-[#60706D]">
                {actualRentMajor !== undefined && isFinite(actualRentMajor)
                  ? `Overriding benchmark with ${formatMoney(createMoney(actualRentMajor, currency), { hideDecimals: true })}/month`
                  : 'Replace the HUD benchmark estimate with your specific monthly lease amount.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isEditingRent ? (
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative flex items-center rounded-md border border-[#167D75] bg-white px-2 py-1">
                  <span className="text-xs text-[#60706D] font-bold mr-1">{currency}</span>
                  <input
                    type="number"
                    value={rentInput}
                    placeholder={dict.calculator?.rentOverridePlaceholder || '2400'}
                    onChange={(e) => setRentInput(e.target.value)}
                    className="w-24 text-xs font-bold text-[#102A2E] focus:outline-hidden bg-transparent font-tabular"
                  />
                </div>
                <button
                  onClick={handleSaveRent}
                  className="px-2.5 py-1 text-xs font-semibold bg-[#167D75] text-white rounded-md hover:bg-[#102A2E] flex items-center space-x-1 cursor-pointer"
                >
                  <Check className="w-3 h-3" />
                  <span>Apply</span>
                </button>
                <button
                  onClick={() => setIsEditingRent(false)}
                  className="px-2 py-1 text-xs text-[#60706D] hover:text-[#102A2E] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                {actualRentMajor !== undefined && (
                  <button
                    onClick={handleResetRent}
                    className="text-xs text-[#60706D] hover:text-[#102A2E] flex items-center space-x-1 px-2 py-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{dict.common.back}</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    setRentInput(actualRentMajor !== undefined && isFinite(actualRentMajor) ? actualRentMajor.toString() : '');
                    setIsEditingRent(true);
                  }}
                  className="text-xs font-semibold px-3 py-1 bg-[#FFFFFF] border border-[#DCE3E0] hover:border-[#167D75] text-[#102A2E] rounded-md flex items-center space-x-1 transition-colors"
                >
                  <Edit2 className="w-3 h-3 text-[#167D75]" />
                  <span>{actualRentMajor !== undefined ? dict.calculator.rentOverride : dict.calculator.rentOverride}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category breakdown rows */}
      <div className="space-y-3 mt-5">
        {col.categories
          .filter((cat) => (isWithoutRent ? cat.category !== 'housing' : true))
          .map((cat) => {
            const monthlyAmount = cat.monthlyTotal;
            const pctOfTotal =
              displayedTotal.amountMinor > 0
                ? (monthlyAmount.amountMinor / displayedTotal.amountMinor) * 100
                : 0;

            return (
              <div
                key={cat.category}
                className="p-3.5 rounded-xl border border-[#DCE3E0]/60 bg-[#FFFFFF] hover:border-[#DCE3E0] transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="flex items-center space-x-2.5 min-w-0 flex-1">
                    <div className="w-7 h-7 rounded-lg bg-[#F7F8F5] flex items-center justify-center shrink-0">
                      {CATEGORY_ICONS[cat.category] || <Sparkles className="w-4 h-4 text-[#167D75]" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-bold text-[#102A2E] block truncate">{cat.label}</span>
                      <p className="text-[11px] text-[#60706D] truncate">
                        {cat.items.map((i) => i.label).join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 flex sm:block items-baseline justify-between sm:text-right pl-0 sm:pl-3">
                    <div className="text-sm font-bold text-[#102A2E] font-tabular tabular-nums whitespace-nowrap">
                      {formatMoney(monthlyAmount)}
                      <span className="text-xs font-normal text-[#60706D] ml-0.5">/mo</span>
                    </div>
                    <div className="text-[10px] text-[#60706D]">
                      {formatMoney(cat.annualTotal, { hideDecimals: true })}/yr ({pctOfTotal.toFixed(0)}%)
                    </div>
                  </div>
                </div>

                {/* Range bar (low - estimate - high) */}
                {cat.items[0] && (
                  <div className="mt-2 pt-2 border-t border-[#F7F8F5] flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#60706D]">
                    <span className="whitespace-nowrap">Low: {formatMoney(cat.items[0].monthlyLow, { hideDecimals: true })}</span>
                    <span className="font-semibold text-[#167D75] whitespace-nowrap">
                      Expected: {formatMoney(cat.items[0].monthlyEstimate, { hideDecimals: true })}
                    </span>
                    <span className="whitespace-nowrap">High: {formatMoney(cat.items[0].monthlyHigh, { hideDecimals: true })}</span>
                  </div>
                )}
              </div>
            );
          })}
      </div>

      {/* Summary Footer */}
      <div className="mt-5 pt-4 border-t border-[#F7F8F5] flex items-center justify-between text-xs">
        <span className="text-[#60706D]">
          Benchmark-date-based coverage: <span className="font-semibold text-[#167D75]">{col.confidenceScore}</span>
          <span className="block mt-0.5">{dict.results.benchmarkContext}</span>
        </span>
        <button
          onClick={onOpenCustomizer}
          className="text-[#167D75] hover:underline font-semibold"
        >
          {dict.results.customizeAssumptions} →
        </button>
      </div>
    </div>
  );
};
