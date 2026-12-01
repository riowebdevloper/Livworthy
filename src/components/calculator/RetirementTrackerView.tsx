import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  LineChart,
  RotateCcw,
  ShieldCheck,
  TrendingUp,
  Upload,
} from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { getToolsDictionary } from '../../lib/i18n/tools';
import { createMoney, SUPPORTED_CURRENCIES } from '../../lib/money';
import { CurrencyCode } from '../../types/money';
import {
  RetirementPlanInputs,
  RetirementStoreState,
  ScenarioPresetKey,
  calculateRetirementProjection,
  clearRetirementStore,
  computeRetirementInsights,
  createDefaultRetirementStore,
  exportRetirementJson,
  loadRetirementStore,
  mergeInputsWithScenario,
  parseAndValidateRetirementImport,
  saveRetirementStore,
} from '../../engines/tools/retirement-engine';

type DisplayBasis = 'real' | 'nominal' | 'both';

function triggerJsonDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const RetirementTrackerView: React.FC = () => {
  const { locale, formatCurrency, formatNumber } = useI18n();
  const t = useMemo(() => getToolsDictionary(locale), [locale]);
  const allCurrencies = SUPPORTED_CURRENCIES;

  const [store, setStore] = useState<RetirementStoreState>(() => createDefaultRetirementStore('USD'));
  const [hydrated, setHydrated] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [corruptedReset, setCorruptedReset] = useState(false);
  const [displayBasis, setDisplayBasis] = useState<DisplayBasis>('both');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const loaded = loadRetirementStore('USD');
    setStore(loaded.data);
    setStorageAvailable(loaded.storageAvailable);
    setCorruptedReset(loaded.recoveredFromCorruption);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const ok = saveRetirementStore(store);
    setStorageAvailable(ok);
  }, [store, hydrated]);

  const effectiveInputs = useMemo(
    () => mergeInputsWithScenario(store.inputs, store.scenarios[store.activeScenario]),
    [store.inputs, store.scenarios, store.activeScenario]
  );

  const projection = useMemo(
    () => calculateRetirementProjection(effectiveInputs),
    [effectiveInputs]
  );

  const insights = useMemo(
    () => computeRetirementInsights(effectiveInputs),
    [effectiveInputs]
  );

  const scenarioComparison = useMemo(() => {
    const keys: ScenarioPresetKey[] = ['conservative', 'base', 'optimistic'];
    return keys.map((key) => {
      const merged = mergeInputsWithScenario(store.inputs, store.scenarios[key]);
      return {
        key,
        assumptions: store.scenarios[key],
        result: calculateRetirementProjection(merged),
      };
    });
  }, [store.inputs, store.scenarios]);

  const fmt = (amountMajor: number, currency: CurrencyCode = store.inputs.currency) =>
    formatCurrency(createMoney(amountMajor, currency), { hideDecimals: true });

  const updateInputField = <K extends keyof RetirementPlanInputs>(
    field: K,
    value: RetirementPlanInputs[K]
  ) => {
    setStore((prev) => {
      const nextInputs = { ...prev.inputs, [field]: value };
      const activeKey = prev.activeScenario;
      const nextScenario = { ...prev.scenarios[activeKey] };

      if (field === 'expectedAnnualReturnPct') {
        nextScenario.expectedAnnualReturnPct = Number(value);
      } else if (field === 'expectedInflationPct') {
        nextScenario.expectedInflationPct = Number(value);
      } else if (field === 'annualStepUpPct') {
        nextScenario.annualStepUpPct = Number(value);
      } else if (field === 'withdrawalRatePct') {
        nextScenario.withdrawalRatePct = Number(value);
      }

      return {
        ...prev,
        inputs: nextInputs,
        scenarios: {
          ...prev.scenarios,
          [activeKey]: nextScenario,
        },
        updatedAt: new Date().toISOString(),
      };
    });
    setStatusMessage(t.common.saved);
  };

  const handleSelectScenario = (key: ScenarioPresetKey) => {
    setStore((prev) => ({
      ...prev,
      activeScenario: key,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseAndValidateRetirementImport(String(reader.result || ''));
      if (parsed.valid) {
        setStore(parsed.state);
        setImportError(null);
        setStatusMessage(t.common.importSuccess);
      } else {
        setImportError(
          parsed.error === 'INVALID_JSON' ? t.common.importErrorJson : t.common.importErrorSchema
        );
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmResetAll = () => {
    clearRetirementStore();
    setStore(createDefaultRetirementStore(store.inputs.currency));
    setConfirmResetOpen(false);
    setStatusMessage(t.common.saved);
  };

  const hasAgeWarning =
    effectiveInputs.retirementAge <= effectiveInputs.currentAge ||
    effectiveInputs.lifeExpectancy <= effectiveInputs.retirementAge;

  // Chart math
  const useNominalForChart = displayBasis === 'nominal';
  const chartPoints = projection.timeline;
  const maxChartY = useMemo(() => {
    const vals = chartPoints.flatMap((pt) => [
      useNominalForChart ? pt.endingBalanceNominal : pt.endingBalanceReal,
      useNominalForChart ? pt.requiredCorpusNominal : pt.requiredCorpusReal,
      pt.cumulativeContributionsNominal,
    ]);
    return Math.max(1000, ...vals);
  }, [chartPoints, useNominalForChart]);

  const svgWidth = 640;
  const svgHeight = 230;
  const padL = 18;
  const padR = 18;
  const padT = 18;
  const padB = 30;
  const plotW = svgWidth - padL - padR;
  const plotH = svgHeight - padT - padB;

  const toPolyline = (getValue: (pt: (typeof chartPoints)[number]) => number) => {
    if (chartPoints.length === 0) return '';
    return chartPoints
      .map((pt, idx) => {
        const x =
          chartPoints.length === 1
            ? padL + plotW / 2
            : padL + (idx / (chartPoints.length - 1)) * plotW;
        const val = Math.max(0, getValue(pt));
        const y = padT + plotH - (val / maxChartY) * plotH;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  };

  const corpusPath = toPolyline((pt) =>
    useNominalForChart ? pt.endingBalanceNominal : pt.endingBalanceReal
  );
  const requiredPath = toPolyline((pt) =>
    useNominalForChart ? pt.requiredCorpusNominal : pt.requiredCorpusReal
  );
  const contribPath = toPolyline((pt) => pt.cumulativeContributionsNominal);

  const retirementIdx = chartPoints.findIndex((p) => p.age >= effectiveInputs.retirementAge);
  const retirementLineX =
    retirementIdx >= 0 && chartPoints.length > 1
      ? padL + (retirementIdx / (chartPoints.length - 1)) * plotW
      : null;

  const fvScaleTotal = Math.max(
    1,
    projection.fvExistingSavingsNominal + projection.fvContributionsNominal
  );
  const existingSharePct = Math.round(
    (projection.fvExistingSavingsNominal / fvScaleTotal) * 100
  );
  const contribSharePct = 100 - existingSharePct;

  const isSurplus = projection.fundingSurplusOrGapCorpusReal >= 0;

  return (
    <section
      aria-labelledby="retirement-tracker-heading"
      className="max-w-6xl mx-auto space-y-6"
    >
      {/* Top Header & Persistence Controls */}
      <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDF2EC] text-[#102A2E] text-xs font-semibold">
              <TrendingUp className="w-3.5 h-3.5 text-[#167D75]" />
              <span>{t.common.privacyLocalNoticeTitle}</span>
            </div>
            <h1
              id="retirement-tracker-heading"
              className="text-2xl sm:text-3xl font-bold text-[#102A2E] tracking-tight"
            >
              {t.retirement.pageTitle}
            </h1>
            <p className="text-sm sm:text-base text-[#4A6368] leading-relaxed">
              {t.retirement.pageSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
              <span>{t.common.currencyLabel}</span>
              <select
                aria-label={t.common.currencyLabel}
                value={store.inputs.currency}
                onChange={(e) => updateInputField('currency', e.target.value as CurrencyCode)}
                className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] bg-[#F7F8F5] text-sm font-semibold text-[#102A2E]"
              >
                {allCurrencies.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
              <span>{t.retirement.displayModeLabel}</span>
              <select
                aria-label={t.retirement.displayModeLabel}
                value={displayBasis}
                onChange={(e) => setDisplayBasis(e.target.value as DisplayBasis)}
                className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] bg-[#F7F8F5] text-sm font-medium text-[#102A2E]"
              >
                <option value="both">{t.retirement.displayBothLabel}</option>
                <option value="real">{t.retirement.displayRealLabel}</option>
                <option value="nominal">{t.retirement.displayNominalLabel}</option>
              </select>
            </label>
          </div>
        </div>

        {/* Scenario Switcher */}
        <div className="rounded-xl bg-[#F7F8F5] border border-[#DCE3E0] p-4 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#167D75]">
                {t.retirement.scenarioTitle}
              </div>
              <p className="text-xs text-[#4A6368]">{t.retirement.scenarioHint}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['conservative', 'base', 'optimistic'] as ScenarioPresetKey[]).map((key) => {
                const label =
                  key === 'conservative'
                    ? t.retirement.scenarioConservative
                    : key === 'base'
                      ? t.retirement.scenarioBase
                      : t.retirement.scenarioOptimistic;
                return (
                  <button
                    key={key}
                    type="button"
                    data-testid={`retirement-scenario-${key}`}
                    onClick={() => handleSelectScenario(key)}
                    className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      store.activeScenario === key
                        ? 'bg-[#102A2E] text-white border-[#102A2E]'
                        : 'bg-white text-[#4A6368] border-[#DCE3E0] hover:text-[#102A2E]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-[#DCE3E0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-start gap-2 text-xs text-[#4A6368]">
              <ShieldCheck className="w-4 h-4 text-[#167D75] shrink-0 mt-0.5" />
              <span>{t.common.privacyLocalNoticeBody}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  triggerJsonDownload(
                    'livworthy-retirement-plan.json',
                    exportRetirementJson(store)
                  )
                }
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-[#DCE3E0] bg-white hover:bg-[#F7F8F5] text-xs font-medium text-[#102A2E] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#167D75]" />
                <span>{t.common.exportJson}</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-[#DCE3E0] bg-white hover:bg-[#F7F8F5] text-xs font-medium text-[#102A2E] cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-[#167D75]" />
                <span>{t.common.importJson}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportFile}
                aria-label={t.common.importJson}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-medium text-rose-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.common.resetAll}</span>
              </button>
            </div>
          </div>
        </div>

        {t.isFallbackLanguage && (
          <div className="rounded-lg bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs text-amber-900">
            {t.fallbackNotice}
          </div>
        )}
        {!storageAvailable && (
          <div role="alert" className="rounded-lg bg-amber-50 border border-amber-300 px-3.5 py-2 text-xs text-amber-900">
            {t.common.storageUnavailableWarning}
          </div>
        )}
        {corruptedReset && (
          <div role="alert" className="rounded-lg bg-amber-50 border border-amber-300 px-3.5 py-2 text-xs text-amber-900">
            {t.common.corruptedResetWarning}
          </div>
        )}
        {hasAgeWarning && (
          <div role="alert" className="rounded-lg bg-amber-50 border border-amber-300 px-3.5 py-2 text-xs text-amber-900 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{t.retirement.ageValidationWarning}</span>
          </div>
        )}
        {importError && (
          <div role="alert" className="rounded-lg bg-rose-50 border border-rose-300 px-3.5 py-2 text-xs text-rose-800">
            {importError}
          </div>
        )}
        {statusMessage && (
          <div role="status" className="flex items-center gap-1.5 text-xs font-medium text-[#167D75]">
            <CheckCircle2 className="w-4 h-4" />
            <span>{statusMessage}</span>
          </div>
        )}
      </div>

      {/* Main Split Grid: Inputs + Results & Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Editable Planning Inputs */}
        <div className="lg:col-span-5 space-y-5">
          {/* 1. Ages */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-[#102A2E]">{t.retirement.sectionTimelineProfile}</h2>
            <div className="grid grid-cols-3 gap-3">
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retirement.currentAge}</span>
                <input
                  type="number"
                  min={18}
                  max={95}
                  value={store.inputs.currentAge}
                  onChange={(e) =>
                    updateInputField('currentAge', Math.max(18, Number(e.target.value) || 18))
                  }
                  data-testid="ret-current-age"
                  className="min-h-[40px] px-2.5 py-1.5 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retirement.retirementAge}</span>
                <input
                  type="number"
                  min={20}
                  max={100}
                  value={store.inputs.retirementAge}
                  onChange={(e) =>
                    updateInputField('retirementAge', Math.max(20, Number(e.target.value) || 20))
                  }
                  data-testid="ret-target-age"
                  className="min-h-[40px] px-2.5 py-1.5 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retirement.lifeExpectancy}</span>
                <input
                  type="number"
                  min={25}
                  max={115}
                  value={store.inputs.lifeExpectancy}
                  onChange={(e) =>
                    updateInputField('lifeExpectancy', Math.max(25, Number(e.target.value) || 25))
                  }
                  className="min-h-[40px] px-2.5 py-1.5 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>
            </div>
          </div>

          {/* 2. Savings & Contributions */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-[#102A2E]">{t.retirement.sectionSavingsContributions}</h2>
            <div className="space-y-3">
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retirement.currentSavings}</span>
                <input
                  type="number"
                  min={0}
                  step="500"
                  value={store.inputs.currentSavings}
                  onChange={(e) =>
                    updateInputField('currentSavings', Math.max(0, Number(e.target.value) || 0))
                  }
                  data-testid="ret-current-savings"
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                  <span>{t.retirement.monthlyContribution}</span>
                  <input
                    type="number"
                    min={0}
                    step="50"
                    value={store.inputs.monthlyContribution}
                    onChange={(e) =>
                      updateInputField(
                        'monthlyContribution',
                        Math.max(0, Number(e.target.value) || 0)
                      )
                    }
                    data-testid="ret-monthly-contrib"
                    className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                  <span>{t.retirement.annualStepUpPct}</span>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    step="0.5"
                    value={effectiveInputs.annualStepUpPct}
                    onChange={(e) =>
                      updateInputField(
                        'annualStepUpPct',
                        Math.max(0, Math.min(50, Number(e.target.value) || 0))
                      )
                    }
                    className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* 3. Retirement Expenses & Guaranteed Income */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-[#102A2E]">{t.retirement.sectionExpensesPension}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retirement.monthlyExpensesToday}</span>
                <input
                  type="number"
                  min={0}
                  step="100"
                  value={store.inputs.monthlyExpensesToday}
                  onChange={(e) =>
                    updateInputField(
                      'monthlyExpensesToday',
                      Math.max(0, Number(e.target.value) || 0)
                    )
                  }
                  data-testid="ret-monthly-expenses"
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retirement.healthcareContingencyToday}</span>
                <input
                  type="number"
                  min={0}
                  step="50"
                  value={store.inputs.healthcareAndContingencyMonthlyToday}
                  onChange={(e) =>
                    updateInputField(
                      'healthcareAndContingencyMonthlyToday',
                      Math.max(0, Number(e.target.value) || 0)
                    )
                  }
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retirement.expectedPensionToday}</span>
                <input
                  type="number"
                  min={0}
                  step="50"
                  value={store.inputs.expectedPensionMonthlyToday}
                  onChange={(e) =>
                    updateInputField(
                      'expectedPensionMonthlyToday',
                      Math.max(0, Number(e.target.value) || 0)
                    )
                  }
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retirement.otherIncomeToday}</span>
                <input
                  type="number"
                  min={0}
                  step="50"
                  value={store.inputs.otherRetirementIncomeMonthlyToday}
                  onChange={(e) =>
                    updateInputField(
                      'otherRetirementIncomeMonthlyToday',
                      Math.max(0, Number(e.target.value) || 0)
                    )
                  }
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>
            </div>
          </div>

          {/* 4. Return, Inflation & Target */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-[#102A2E]">{t.retirement.sectionReturnTargets}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retirement.expectedReturnPct}</span>
                <input
                  type="number"
                  min={-20}
                  max={30}
                  step="0.1"
                  value={effectiveInputs.expectedAnnualReturnPct}
                  onChange={(e) =>
                    updateInputField(
                      'expectedAnnualReturnPct',
                      Math.max(-20, Math.min(30, Number(e.target.value) || 0))
                    )
                  }
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retirement.expectedInflationPct}</span>
                <input
                  type="number"
                  min={0}
                  max={25}
                  step="0.1"
                  value={effectiveInputs.expectedInflationPct}
                  onChange={(e) =>
                    updateInputField(
                      'expectedInflationPct',
                      Math.max(0, Math.min(25, Number(e.target.value) || 0))
                    )
                  }
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retirement.withdrawalRatePct}</span>
                <input
                  type="number"
                  min={0.5}
                  max={20}
                  step="0.1"
                  value={effectiveInputs.withdrawalRatePct}
                  onChange={(e) =>
                    updateInputField(
                      'withdrawalRatePct',
                      Math.max(0.5, Math.min(20, Number(e.target.value) || 4))
                    )
                  }
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retirement.desiredLegacyToday}</span>
                <input
                  type="number"
                  min={0}
                  step="5000"
                  value={store.inputs.desiredLegacyAmountToday}
                  onChange={(e) =>
                    updateInputField(
                      'desiredLegacyAmountToday',
                      Math.max(0, Number(e.target.value) || 0)
                    )
                  }
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Projections, Charts & Methodology */}
        <div className="lg:col-span-7 space-y-6">
          {/* Top KPI Summary Cards */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#DDF2EC] text-[#102A2E] text-xs font-semibold">
                  {t.retirement.yearsToRetirementBadge}: {projection.yearsToRetirement}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#F7F8F5] border border-[#DCE3E0] text-[#4A6368] text-xs font-semibold tabular-nums">
                  {t.retirement.realReturnBadge}:{' '}
                  {formatNumber(projection.realAnnualReturnPct, { maximumFractionDigits: 2 })}%
                </span>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  isSurplus ? 'bg-[#DDF2EC] text-[#0D524D]' : 'bg-rose-100 text-rose-800'
                }`}
              >
                {isSurplus ? t.retirement.onTrackLabel : t.retirement.shortfallLabel}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0]">
                <div className="text-xs font-medium text-[#4A6368]">
                  {t.retirement.kpiProjectedCorpus}
                </div>
                {(displayBasis === 'real' || displayBasis === 'both') && (
                  <div
                    data-testid="ret-projected-real"
                    className="mt-1 text-2xl font-bold text-[#102A2E] tabular-nums"
                  >
                    {fmt(projection.projectedCorpusReal)}
                  </div>
                )}
                {displayBasis === 'both' && (
                  <div className="text-xs text-[#4A6368] tabular-nums">
                    {t.common.todayDollars}
                  </div>
                )}
                {(displayBasis === 'nominal' || displayBasis === 'both') && (
                  <div
                    data-testid="ret-projected-nominal"
                    className={`tabular-nums font-semibold ${
                      displayBasis === 'nominal'
                        ? 'mt-1 text-2xl font-bold text-[#102A2E]'
                        : 'mt-1.5 text-sm text-[#167D75]'
                    }`}
                  >
                    {fmt(projection.projectedCorpusNominal)}{' '}
                    <span className="text-[11px] font-normal text-[#4A6368]">
                      ({t.common.nominalDollars})
                    </span>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0]">
                <div className="text-xs font-medium text-[#4A6368]">
                  {t.retirement.kpiRequiredCorpus}
                </div>
                {(displayBasis === 'real' || displayBasis === 'both') && (
                  <div
                    data-testid="ret-required-real"
                    className="mt-1 text-2xl font-bold text-[#102A2E] tabular-nums"
                  >
                    {fmt(projection.requiredCorpusReal)}
                  </div>
                )}
                {displayBasis === 'both' && (
                  <div className="text-xs text-[#4A6368] tabular-nums">
                    {t.common.todayDollars}
                  </div>
                )}
                {(displayBasis === 'nominal' || displayBasis === 'both') && (
                  <div
                    className={`tabular-nums font-semibold ${
                      displayBasis === 'nominal'
                        ? 'mt-1 text-2xl font-bold text-[#102A2E]'
                        : 'mt-1.5 text-sm text-[#4A6368]'
                    }`}
                  >
                    {fmt(projection.requiredCorpusNominal)}{' '}
                    <span className="text-[11px] font-normal">({t.common.nominalDollars})</span>
                  </div>
                )}
              </div>
            </div>

            {/* Goal Progress Bar */}
            <div className="space-y-2 pt-1">
              <div className="flex justify-between text-xs font-semibold text-[#102A2E] tabular-nums">
                <span>{t.retirement.kpiGoalProgress}</span>
                <span>{formatNumber(projection.goalAchievedPct, { maximumFractionDigits: 1 })}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-[#F0F4F2] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    isSurplus ? 'bg-[#167D75]' : 'bg-amber-500'
                  }`}
                  style={{ width: `${Math.min(100, Math.max(2, projection.goalAchievedPct))}%` }}
                />
              </div>
            </div>

            {/* Secondary Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="p-3 rounded-xl border border-[#DCE3E0]">
                <div className="text-[11px] text-[#4A6368]">{t.retirement.kpiSurplusOrGap}</div>
                <div
                  className={`mt-1 text-base font-bold tabular-nums ${
                    isSurplus ? 'text-[#167D75]' : 'text-rose-700'
                  }`}
                >
                  {isSurplus ? '+' : ''}
                  {fmt(
                    useNominalForChart
                      ? projection.fundingSurplusOrGapCorpusNominal
                      : projection.fundingSurplusOrGapCorpusReal
                  )}
                </div>
              </div>

              <div className="p-3 rounded-xl border border-[#DCE3E0]">
                <div className="text-[11px] text-[#4A6368]">
                  {t.retirement.kpiExtraMonthlyNeeded}
                </div>
                <div className="mt-1 text-base font-bold text-[#102A2E] tabular-nums">
                  {fmt(projection.additionalMonthlySavingsRequired)}
                </div>
              </div>

              <div className="p-3 rounded-xl border border-[#DCE3E0]">
                <div className="text-[11px] text-[#4A6368]">{t.retirement.kpiRunwayDepletion}</div>
                <div className="mt-1 text-sm font-bold text-[#102A2E]">
                  {projection.corpusDepletionAge === null
                    ? t.retirement.runwaySustainsFull
                    : `${t.retirement.runwayDepletesAtAge} ${projection.corpusDepletionAge}`}
                </div>
              </div>
            </div>
          </div>

          {/* Non-Double-Counted Income Breakdown & Capital Composition */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-[#102A2E]">
              {t.retirement.incomeBreakdownTitle}
            </h2>
            <p className="text-xs text-[#4A6368]">{t.retirement.nonDoubleCountNote}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0]">
                <div className="text-[11px] text-[#4A6368]">
                  {t.retirement.nonPortfolioPensionLabel}
                </div>
                <div className="mt-1 text-base font-bold text-[#102A2E] tabular-nums">
                  {fmt(
                    useNominalForChart
                      ? projection.nonPortfolioMonthlyIncomeNominal
                      : projection.nonPortfolioMonthlyIncomeToday
                  )}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0]">
                <div className="text-[11px] text-[#4A6368]">{t.retirement.portfolioDrawLabel}</div>
                <div className="mt-1 text-base font-bold text-[#167D75] tabular-nums">
                  {fmt(
                    useNominalForChart
                      ? projection.projectedPortfolioMonthlyIncomeNominal
                      : projection.projectedPortfolioMonthlyIncomeReal
                  )}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#DDF2EC]/60 border border-[#167D75]/30">
                <div className="text-[11px] text-[#102A2E] font-medium">
                  {t.retirement.kpiSustainableMonthlyIncome}
                </div>
                <div className="mt-1 text-base font-bold text-[#102A2E] tabular-nums">
                  {fmt(
                    useNominalForChart
                      ? projection.projectedTotalMonthlyIncomeNominal
                      : projection.projectedTotalMonthlyIncomeReal
                  )}
                </div>
              </div>
            </div>

            {/* Existing Savings vs Future Contributions Bar */}
            <div className="space-y-1.5 pt-2">
              <div className="flex flex-wrap justify-between text-xs text-[#4A6368] tabular-nums">
                <span>
                  {t.retirement.existingSavingsFvLabel}: {existingSharePct}%
                </span>
                <span>
                  {t.retirement.contributionsFvLabel}: {contribSharePct}%
                </span>
              </div>
              <div className="w-full h-3 rounded-full overflow-hidden flex border border-[#DCE3E0]">
                <div
                  className="bg-[#102A2E] h-full"
                  style={{ width: `${existingSharePct}%` }}
                />
                <div
                  className="bg-[#167D75] h-full"
                  style={{ width: `${contribSharePct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Portfolio Trajectory SVG Chart */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#102A2E] flex items-center gap-2">
                <LineChart className="w-4 h-4 text-[#167D75]" />
                <span>{t.retirement.growthChartTitle}</span>
              </h2>
              <span className="text-xs font-medium text-[#4A6368]">
                {useNominalForChart ? t.common.nominalDollars : t.common.todayDollars}
              </span>
            </div>

            <div className="w-full">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                role="img"
                aria-label={t.retirement.growthChartTitle}
                className="w-full h-56"
              >
                <line
                  x1={padL}
                  y1={padT + plotH}
                  x2={padL + plotW}
                  y2={padT + plotH}
                  stroke="#DCE3E0"
                  strokeWidth="1"
                />
                {retirementLineX !== null && (
                  <g>
                    <line
                      x1={retirementLineX}
                      y1={padT}
                      x2={retirementLineX}
                      y2={padT + plotH}
                      stroke="#94A3B8"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                    <text
                      x={retirementLineX}
                      y={padT + 10}
                      textAnchor="middle"
                      className="fill-[#4A6368] text-[10px] font-semibold"
                    >
                      {t.retirement.chartAgePrefix} {effectiveInputs.retirementAge}
                    </text>
                  </g>
                )}

                {contribPath && (
                  <polyline
                    fill="none"
                    stroke="#102A2E"
                    strokeWidth="1.75"
                    strokeDasharray="4 3"
                    points={contribPath}
                  />
                )}
                {requiredPath && (
                  <polyline
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    points={requiredPath}
                  />
                )}
                {corpusPath && (
                  <polyline
                    fill="none"
                    stroke="#167D75"
                    strokeWidth="3"
                    points={corpusPath}
                  />
                )}

                <text x={padL} y={svgHeight - 8} className="fill-[#4A6368] text-[10px]">
                  {t.retirement.chartAgePrefix} {effectiveInputs.currentAge}
                </text>
                <text
                  x={padL + plotW}
                  y={svgHeight - 8}
                  textAnchor="end"
                  className="fill-[#4A6368] text-[10px]"
                >
                  {t.retirement.chartAgePrefix} {effectiveInputs.lifeExpectancy}
                </text>
              </svg>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-[#4A6368]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#167D75] inline-block" />
                {t.retirement.chartLegendCorpus}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#D97706] inline-block" />
                {t.retirement.chartLegendRequired}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#102A2E] inline-block" />
                {t.retirement.chartLegendContribs}
              </span>
            </div>
          </div>

          {/* 3-Scenario Comparison Cards */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-[#102A2E]">
              {t.retirement.scenarioComparisonTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {scenarioComparison.map((sc) => {
                const label =
                  sc.key === 'conservative'
                    ? t.retirement.scenarioConservative
                    : sc.key === 'base'
                      ? t.retirement.scenarioBase
                      : t.retirement.scenarioOptimistic;
                const isSelected = store.activeScenario === sc.key;
                return (
                  <button
                    key={sc.key}
                    type="button"
                    onClick={() => handleSelectScenario(sc.key)}
                    className={`text-left p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                      isSelected
                        ? 'border-[#167D75] bg-[#DDF2EC]/40'
                        : 'border-[#DCE3E0] bg-[#F7F8F5] hover:border-[#102A2E]/40'
                    }`}
                  >
                    <div className="text-xs font-bold uppercase tracking-wide text-[#102A2E]">
                      {label}
                    </div>
                    <div className="text-lg font-bold text-[#102A2E] tabular-nums">
                      {fmt(sc.result.projectedCorpusReal)}
                    </div>
                    <div className="text-[11px] text-[#4A6368] tabular-nums">
                      {sc.assumptions.expectedAnnualReturnPct}% / {sc.assumptions.expectedInflationPct}% ·{' '}
                      {sc.result.goalAchievedPct}%
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* What-If Sensitivity Insights */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-[#102A2E] flex items-center gap-2">
              <Award className="w-4 h-4 text-[#167D75]" />
              <span>{t.retirement.insightsTitle}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0] space-y-1">
                <div className="font-semibold text-[#102A2E]">
                  {t.retirement.insightDelayTwoYears} ({insights.delayRetirementTwoYears.newRetirementAge})
                </div>
                <div className="font-bold text-[#167D75] text-sm tabular-nums">
                  {insights.delayRetirementTwoYears.projectedCorpusRealDelta >= 0 ? '+' : ''}
                  {fmt(insights.delayRetirementTwoYears.projectedCorpusRealDelta)}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0] space-y-1">
                <div className="font-semibold text-[#102A2E]">
                  {t.retirement.insightIncreaseContrib} (
                  {fmt(insights.increaseContributionTenPct.newMonthlyContribution)})
                </div>
                <div className="font-bold text-[#167D75] text-sm tabular-nums">
                  +{fmt(insights.increaseContributionTenPct.projectedCorpusRealDelta)}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0] space-y-1">
                <div className="font-semibold text-[#102A2E]">
                  {t.retirement.insightHigherInflation}
                </div>
                <div className="font-bold text-rose-700 text-sm tabular-nums">
                  {fmt(insights.higherInflationOnePct.projectedCorpusRealDelta)}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0] space-y-1">
                <div className="font-semibold text-[#102A2E]">
                  {t.retirement.insightReturnSensitivity}
                </div>
                <div className="font-bold text-[#102A2E] text-sm tabular-nums">
                  {fmt(insights.returnMinusOnePct.projectedCorpusRealDelta)} / +
                  {fmt(insights.returnPlusOnePct.projectedCorpusRealDelta)}
                </div>
              </div>
            </div>
          </div>

          {/* Transparent Methodology */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-3">
            <h2 className="text-base font-bold text-[#102A2E] flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#167D75]" />
              <span>{t.retirement.methodologyTitle}</span>
            </h2>
            <p className="text-xs text-[#4A6368]">{t.retirement.methodologySubtitle}</p>
            <ul className="space-y-1.5 text-xs text-[#102A2E] font-mono bg-[#F7F8F5] p-3.5 rounded-xl border border-[#DCE3E0]">
              <li>{t.retirement.formulaExistingFv}</li>
              <li>{t.retirement.formulaContrib}</li>
              <li>{t.retirement.formulaInflation}</li>
              <li>{t.retirement.formulaRealReturn}</li>
              <li>{t.retirement.formulaTarget}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog: Reset All */}
      {confirmResetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="retirement-reset-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="bg-white rounded-2xl border border-[#DCE3E0] max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 id="retirement-reset-modal-title" className="text-lg font-bold text-[#102A2E]">
              {t.common.confirmResetTitle}
            </h3>
            <p className="text-sm text-[#4A6368]">{t.common.confirmResetBody}</p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="min-h-[42px] px-4 rounded-lg border border-[#DCE3E0] text-sm font-medium text-[#102A2E] cursor-pointer"
              >
                {t.common.cancelAction}
              </button>
              <button
                type="button"
                onClick={handleConfirmResetAll}
                className="min-h-[42px] px-4 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold cursor-pointer"
              >
                {t.common.confirmAction}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
