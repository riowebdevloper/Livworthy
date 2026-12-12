import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookmarkPlus,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Globe2,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { getToolsDictionary } from '../../lib/i18n/tools';
import { getLatestFxSnapshot } from '../../api/calculators';
import type { FxSnapshot } from '../../engines/fx/fx-service';
import { createMoney } from '../../lib/money';
import { CurrencyCode } from '../../types/money';
import { AreaType, HousingType, LifestyleLevel, TransportMode } from '../../types/col';
import {
  CategoryDataOrigin,
  RetireAbroadCostCategoryId,
  RetireAbroadInputs,
  RetireAbroadSavedComparison,
  RetireAbroadStoreState,
  calculateRetireAbroad,
  clearRetireAbroadStore,
  createDefaultRetireAbroadStore,
  exportRetireAbroadComparisonToCsv,
  exportRetireAbroadJson,
  getCitiesForCountry,
  getSortedCountries,
  isCityBenchmarkAvailable,
  loadRetireAbroadStore,
  parseAndValidateRetireAbroadImport,
  saveRetireAbroadStore,
} from '../../engines/tools/retire-abroad-engine';
import { VerifiedRegulatoryDimension } from '../../data/retire-abroad-regulatory';

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const RetireAbroadView: React.FC = () => {
  const { locale, formatCurrency, formatNumber } = useI18n();
  const t = useMemo(() => getToolsDictionary(locale), [locale]);
  const countries = useMemo(() => getSortedCountries(), []);

  const [store, setStore] = useState<RetireAbroadStoreState>(() =>
    createDefaultRetireAbroadStore()
  );
  const [hydrated, setHydrated] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [corruptedReset, setCorruptedReset] = useState(false);
  const [fxSnapshot, setFxSnapshot] = useState<FxSnapshot | null>(null);
  const [fxLoading, setFxLoading] = useState(false);

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState<string>('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const refreshFx = () => {
    setFxLoading(true);
    getLatestFxSnapshot()
      .then((res) => {
        if (res?.snapshot) {
          setFxSnapshot(res.snapshot);
        }
      })
      .catch(() => {
        // Keep unavailable FX state cleanly reported
      })
      .finally(() => {
        setFxLoading(false);
      });
  };

  useEffect(() => {
    const loaded = loadRetireAbroadStore();
    setStore(loaded.state);
    setStorageAvailable(loaded.storageAvailable);
    setCorruptedReset(loaded.corruptedReset);
    setHydrated(true);
    refreshFx();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const ok = saveRetireAbroadStore(store);
    setStorageAvailable(ok);
  }, [store, hydrated]);

  const inputs = store.activeInputs;

  const originCities = useMemo(
    () => getCitiesForCountry(inputs.originCountryId),
    [inputs.originCountryId]
  );
  const destCities = useMemo(
    () => getCitiesForCountry(inputs.destinationCountryId),
    [inputs.destinationCountryId]
  );

  const result = useMemo(
    () => calculateRetireAbroad(inputs, fxSnapshot),
    [inputs, fxSnapshot]
  );

  const fmt = (amountMajor: number | null, currency: CurrencyCode = result.displayCurrency) => {
    if (amountMajor === null || !Number.isFinite(amountMajor)) {
      return t.common.unavailableValue;
    }
    return formatCurrency(createMoney(amountMajor, currency), { hideDecimals: true });
  };

  const updateInputs = (patch: Partial<RetireAbroadInputs>) => {
    setStore((prev) => ({
      ...prev,
      activeInputs: {
        ...prev.activeInputs,
        ...patch,
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleOriginCountryChange = (countryId: string) => {
    const cities = getCitiesForCountry(countryId);
    const preferred = cities.find((c) => isCityBenchmarkAvailable(c.id)) || cities[0];
    updateInputs({
      originCountryId: countryId,
      originCityId: preferred ? preferred.id : '',
    });
  };

  const handleDestCountryChange = (countryId: string) => {
    const cities = getCitiesForCountry(countryId);
    const preferred = cities.find((c) => isCityBenchmarkAvailable(c.id)) || cities[0];
    updateInputs({
      destinationCountryId: countryId,
      destinationCityId: preferred ? preferred.id : '',
      destinationCategoryOverrides: {},
    });
  };

  const handleOverrideChange = (catId: RetireAbroadCostCategoryId, rawVal: string) => {
    const trimmed = rawVal.trim();
    const num = Number(trimmed);
    setStore((prev) => {
      const nextOverrides = { ...prev.activeInputs.destinationCategoryOverrides };
      if (!trimmed || !Number.isFinite(num) || num < 0) {
        delete nextOverrides[catId];
      } else {
        nextOverrides[catId] = Math.round(num * 100) / 100;
      }
      return {
        ...prev,
        activeInputs: {
          ...prev.activeInputs,
          destinationCategoryOverrides: nextOverrides,
        },
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleSaveComparison = () => {
    const cleanName =
      inputs.scenarioName.trim() || `${result.originCityName} -> ${result.destinationCityName}`;
    const nowIso = new Date().toISOString();
    const record: RetireAbroadSavedComparison = {
      id: `ra_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      createdAt: nowIso,
      updatedAt: nowIso,
      inputs: {
        ...inputs,
        scenarioName: cleanName,
        destinationCategoryOverrides: { ...inputs.destinationCategoryOverrides },
      },
      snapshotSummary: {
        originCityName: result.originCityName,
        destinationCityName: result.destinationCityName,
        displayCurrency: result.displayCurrency,
        destinationMonthlyWithBufferDisplay: result.destinationMonthlyWithBufferDisplay,
        monthlySurplusOrDeficitDisplay: result.monthlySurplusOrDeficitDisplay,
        verdict: result.verdict,
      },
    };
    setStore((prev) => ({
      ...prev,
      savedComparisons: [record, ...prev.savedComparisons],
      updatedAt: nowIso,
    }));
    setStatusMessage(t.common.saved);
  };

  const handleLoadComparison = (saved: RetireAbroadSavedComparison) => {
    setStore((prev) => ({
      ...prev,
      activeInputs: {
        ...saved.inputs,
        destinationCategoryOverrides: { ...saved.inputs.destinationCategoryOverrides },
      },
      updatedAt: new Date().toISOString(),
    }));
    setStatusMessage(t.common.saved);
  };

  const handleDuplicateComparison = (saved: RetireAbroadSavedComparison) => {
    const nowIso = new Date().toISOString();
    const copy: RetireAbroadSavedComparison = {
      ...saved,
      id: `ra_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: `${saved.name} (2)`,
      createdAt: nowIso,
      updatedAt: nowIso,
      inputs: {
        ...saved.inputs,
        scenarioName: `${saved.name} (2)`,
        destinationCategoryOverrides: { ...saved.inputs.destinationCategoryOverrides },
      },
    };
    setStore((prev) => ({
      ...prev,
      savedComparisons: [copy, ...prev.savedComparisons],
      updatedAt: nowIso,
    }));
    setStatusMessage(t.common.saved);
  };

  const handleConfirmRename = (id: string) => {
    const clean = renameDraft.trim();
    if (clean) {
      setStore((prev) => ({
        ...prev,
        savedComparisons: prev.savedComparisons.map((item) =>
          item.id === id
            ? {
                ...item,
                name: clean,
                inputs: { ...item.inputs, scenarioName: clean },
                updatedAt: new Date().toISOString(),
              }
            : item
        ),
        updatedAt: new Date().toISOString(),
      }));
      setStatusMessage(t.common.saved);
    }
    setRenamingId(null);
    setRenameDraft('');
  };

  const handleConfirmDeleteComparison = () => {
    if (!pendingDeleteId) return;
    setStore((prev) => ({
      ...prev,
      savedComparisons: prev.savedComparisons.filter((item) => item.id !== pendingDeleteId),
      updatedAt: new Date().toISOString(),
    }));
    setPendingDeleteId(null);
    setStatusMessage(t.common.saved);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseAndValidateRetireAbroadImport(String(reader.result || ''));
      if (parsed.ok) {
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
    setStore(clearRetireAbroadStore());
    setConfirmResetOpen(false);
    setStatusMessage(t.common.saved);
  };

  const renderOriginBadge = (origin: CategoryDataOrigin) => {
    if (origin === 'dataset_benchmark') {
      return (
        <span className="inline-block px-2 py-0.5 rounded-none bg-[#DDF2EC] text-[#0D524D] text-[10px] font-semibold">
          {t.retireAbroad.originBenchmarkBadge}
        </span>
      );
    }
    if (origin === 'user_override') {
      return (
        <span className="inline-block px-2 py-0.5 rounded-none bg-indigo-100 text-indigo-800 text-[10px] font-semibold">
          {t.retireAbroad.originOverrideBadge}
        </span>
      );
    }
    return (
      <span className="inline-block px-2 py-0.5 rounded-none bg-slate-100 text-slate-600 text-[10px] font-semibold">
        {t.retireAbroad.originUnavailableBadge}
      </span>
    );
  };

  const renderRegulatoryCard = (title: string, dim: VerifiedRegulatoryDimension) => (
    <div className="p-4 rounded-xl border border-[#DCE3E0] bg-[#F7F8F5] space-y-2 flex flex-col justify-between">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#102A2E]">{title}</h3>
          <span
            className={`px-2 py-0.5 rounded-none text-[10px] font-semibold ${
              dim.status === 'verified'
                ? 'bg-[#DDF2EC] text-[#0D524D]'
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            {dim.status === 'verified' ? t.common.verifiedSource : t.common.unavailableValue}
          </span>
        </div>
        <p className="text-xs text-[#4A6368] leading-relaxed">{dim.summary}</p>
      </div>

      {dim.status === 'verified' && dim.officialUrl && (
        <div className="pt-2 border-t border-[#DCE3E0] flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <a
            href={dim.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#167D75] hover:underline"
          >
            <span>{dim.officialAuthorityName || t.common.verifiedSource}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          {dim.lastVerifiedDate && (
            <span className="text-[#4A6368] tabular-nums">{dim.lastVerifiedDate}</span>
          )}
        </div>
      )}
    </div>
  );

  const verdictColorClass =
    result.verdict === 'surplus'
      ? 'bg-[#DDF2EC] border-[#167D75]/40 text-[#102A2E]'
      : result.verdict === 'tight'
        ? 'bg-amber-50 border-amber-300 text-amber-900'
        : result.verdict === 'shortfall'
          ? 'bg-rose-50 border-rose-300 text-rose-900'
          : 'bg-slate-100 border-slate-300 text-slate-800';

  const verdictText =
    result.verdict === 'surplus'
      ? t.retireAbroad.verdictSurplus
      : result.verdict === 'tight'
        ? t.retireAbroad.verdictTight
        : result.verdict === 'shortfall'
          ? t.retireAbroad.verdictShortfall
          : t.retireAbroad.verdictIncomplete;

  const barMax = Math.max(
    1,
    result.originMonthlyTotalDisplay || 0,
    result.destinationMonthlyWithBufferDisplay || 0,
    result.totalMonthlySustainableBudgetDisplay || 0
  );

  return (
    <section
      aria-labelledby="retire-abroad-heading"
      className="max-w-6xl mx-auto space-y-6"
    >
      {/* Header */}
      <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#DDF2EC] text-[#102A2E] text-xs font-semibold">
              <Globe2 className="w-3.5 h-3.5 text-[#167D75]" />
              <span>{t.common.privacyLocalNoticeTitle}</span>
            </div>
            <h1
              id="retire-abroad-heading"
              className="text-2xl sm:text-3xl font-bold text-[#102A2E] tracking-tight"
            >
              {t.retireAbroad.pageTitle}
            </h1>
            <p className="text-sm sm:text-base text-[#4A6368] leading-relaxed">
              {t.retireAbroad.pageSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                triggerDownload(
                  `livworthy-retire-abroad-${inputs.destinationCityId || 'plan'}.csv`,
                  exportRetireAbroadComparisonToCsv(result),
                  'text/csv;charset=utf-8;'
                )
              }
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-[#DCE3E0] bg-white hover:bg-[#F7F8F5] text-xs font-medium text-[#102A2E] cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#167D75]" />
              <span>{t.common.exportCsv}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                triggerDownload(
                  'livworthy-retire-abroad-backup.json',
                  exportRetireAbroadJson(store),
                  'application/json'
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

        <div className="rounded-xl bg-[#F7F8F5] border border-[#DCE3E0] px-4 py-2.5 flex items-center gap-2 text-xs text-[#4A6368]">
          <ShieldCheck className="w-4 h-4 text-[#167D75] shrink-0" />
          <span>{t.common.privacyLocalNoticeBody}</span>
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

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT SIDE: Inputs */}
        <div className="lg:col-span-5 space-y-5">
          {/* 1. Locations */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-[#102A2E]">{t.retireAbroad.sectionLocations}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retireAbroad.originCountryLabel}</span>
                <select
                  value={inputs.originCountryId}
                  onChange={(e) => handleOriginCountryChange(e.target.value)}
                  data-testid="ra-origin-country"
                  className="min-h-[42px] px-2.5 py-2 rounded-lg border border-[#DCE3E0] bg-white text-sm font-medium text-[#102A2E]"
                >
                  {countries.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.defaultCurrency})
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retireAbroad.originCityLabel}</span>
                <select
                  value={inputs.originCityId}
                  onChange={(e) => updateInputs({ originCityId: e.target.value })}
                  data-testid="ra-origin-city"
                  className="min-h-[42px] px-2.5 py-2 rounded-lg border border-[#DCE3E0] bg-white text-sm font-medium text-[#102A2E]"
                >
                  {originCities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retireAbroad.destinationCountryLabel}</span>
                <select
                  value={inputs.destinationCountryId}
                  onChange={(e) => handleDestCountryChange(e.target.value)}
                  data-testid="ra-dest-country"
                  className="min-h-[42px] px-2.5 py-2 rounded-lg border border-[#DCE3E0] bg-white text-sm font-medium text-[#102A2E]"
                >
                  {countries.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.defaultCurrency})
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retireAbroad.destinationCityLabel}</span>
                <select
                  value={inputs.destinationCityId}
                  onChange={(e) =>
                    updateInputs({
                      destinationCityId: e.target.value,
                      destinationCategoryOverrides: {},
                    })
                  }
                  data-testid="ra-dest-city"
                  className="min-h-[42px] px-2.5 py-2 rounded-lg border border-[#DCE3E0] bg-white text-sm font-medium text-[#102A2E]"
                >
                  {destCities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* 2. Household & Housing */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-[#102A2E]">{t.retireAbroad.sectionHousehold}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retireAbroad.adultsLabel}</span>
                <select
                  value={inputs.householdAdults}
                  onChange={(e) =>
                    updateInputs({ householdAdults: Math.max(1, Number(e.target.value) || 1) })
                  }
                  className="min-h-[42px] px-2.5 py-2 rounded-lg border border-[#DCE3E0] bg-white text-sm"
                >
                  <option value={1}>1</option>
                  <option value={2}>2</option>
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retireAbroad.housingTypeLabel}</span>
                <select
                  value={inputs.housingType}
                  onChange={(e) => updateInputs({ housingType: e.target.value as HousingType })}
                  className="min-h-[42px] px-2.5 py-2 rounded-lg border border-[#DCE3E0] bg-white text-sm"
                >
                  {(['studio', '1-bedroom', '2-bedroom', '3-bedroom'] as HousingType[]).map(
                    (opt) => (
                      <option key={opt} value={opt}>
                        {t.retireAbroad.housingOptions[opt] || opt}
                      </option>
                    )
                  )}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retireAbroad.areaTypeLabel}</span>
                <select
                  value={inputs.areaType}
                  onChange={(e) => updateInputs({ areaType: e.target.value as AreaType })}
                  className="min-h-[42px] px-2.5 py-2 rounded-lg border border-[#DCE3E0] bg-white text-sm"
                >
                  {(['budget', 'typical', 'premium'] as AreaType[]).map((opt) => (
                    <option key={opt} value={opt}>
                      {t.retireAbroad.areaOptions[opt] || opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retireAbroad.lifestyleLevelLabel}</span>
                <select
                  value={inputs.lifestyleLevel}
                  onChange={(e) =>
                    updateInputs({ lifestyleLevel: e.target.value as LifestyleLevel })
                  }
                  className="min-h-[42px] px-2.5 py-2 rounded-lg border border-[#DCE3E0] bg-white text-sm"
                >
                  {(['essential', 'moderate', 'comfortable'] as LifestyleLevel[]).map((opt) => (
                    <option key={opt} value={opt}>
                      {t.retireAbroad.lifestyleOptions[opt] || opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
              <span>{t.retireAbroad.transportModeLabel}</span>
              <select
                value={inputs.transportMode}
                onChange={(e) => updateInputs({ transportMode: e.target.value as TransportMode })}
                className="min-h-[42px] px-2.5 py-2 rounded-lg border border-[#DCE3E0] bg-white text-sm"
              >
                {(
                  [
                    'public_transit',
                    'walking_biking',
                    'transit_and_rideshare',
                    'car',
                  ] as TransportMode[]
                ).map((opt) => (
                  <option key={opt} value={opt}>
                    {t.retireAbroad.transportOptions[opt] || opt}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* 3. Pension, Taxes & Portfolio */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-[#102A2E]">{t.retireAbroad.sectionFinancials}</h2>

            <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
              <span>
                {t.retireAbroad.monthlyPensionOriginLabel} ({result.originCurrency})
              </span>
              <input
                type="number"
                min={0}
                step="100"
                value={inputs.monthlyGrossPensionOrigin}
                onChange={(e) =>
                  updateInputs({
                    monthlyGrossPensionOrigin: Math.max(0, Number(e.target.value) || 0),
                  })
                }
                data-testid="ra-pension-input"
                className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retireAbroad.effectiveTaxPctLabel}</span>
                <input
                  type="number"
                  min={0}
                  max={99}
                  step="0.5"
                  value={inputs.effectiveAbroadTaxPct}
                  onChange={(e) =>
                    updateInputs({
                      effectiveAbroadTaxPct: Math.max(
                        0,
                        Math.min(99, Number(e.target.value) || 0)
                      ),
                    })
                  }
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>
                  {t.retireAbroad.retirementCorpusOriginLabel} ({result.originCurrency})
                </span>
                <input
                  type="number"
                  min={0}
                  step="5000"
                  value={inputs.retirementCorpusOrigin}
                  onChange={(e) =>
                    updateInputs({
                      retirementCorpusOrigin: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  data-testid="ra-corpus-input"
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retireAbroad.expectedReturnPctLabel}</span>
                <input
                  type="number"
                  min={-20}
                  max={30}
                  step="0.25"
                  value={inputs.expectedPortfolioReturnPct}
                  onChange={(e) =>
                    updateInputs({
                      expectedPortfolioReturnPct: Math.max(
                        -20,
                        Math.min(30, Number(e.target.value) || 0)
                      ),
                    })
                  }
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retireAbroad.safeWithdrawalRatePctLabel}</span>
                <input
                  type="number"
                  min={0.5}
                  max={15}
                  step="0.25"
                  value={inputs.safeWithdrawalRatePct}
                  onChange={(e) =>
                    updateInputs({
                      safeWithdrawalRatePct: Math.max(
                        0.5,
                        Math.min(15, Number(e.target.value) || 4)
                      ),
                    })
                  }
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>{t.retireAbroad.contingencyBufferPctLabel}</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  step="1"
                  value={inputs.contingencyBufferPct}
                  onChange={(e) =>
                    updateInputs({
                      contingencyBufferPct: Math.max(
                        0,
                        Math.min(100, Number(e.target.value) || 0)
                      ),
                    })
                  }
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>
                  {t.retireAbroad.relocationCostOriginLabel} ({result.originCurrency})
                </span>
                <input
                  type="number"
                  min={0}
                  step="500"
                  value={inputs.oneTimeRelocationCostOrigin}
                  onChange={(e) =>
                    updateInputs({
                      oneTimeRelocationCostOrigin: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm font-semibold text-[#102A2E] tabular-nums"
                />
              </label>
            </div>

            <p className="text-[11px] text-[#4A6368]">{t.retireAbroad.effectiveTaxDisclaimer}</p>
          </div>

          {/* 4. Currency & FX Controls */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#102A2E]">{t.retireAbroad.sectionFxControl}</h2>
              <button
                type="button"
                onClick={refreshFx}
                disabled={fxLoading}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#167D75] hover:underline cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${fxLoading ? 'animate-spin' : ''}`} />
                <span>{fxLoading ? t.common.loading : t.common.refreshRates}</span>
              </button>
            </div>

            <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
              <span>{t.retireAbroad.displayCurrencyLabel}</span>
              <select
                value={inputs.displayCurrencyMode}
                onChange={(e) =>
                  updateInputs({
                    displayCurrencyMode: e.target.value as 'origin' | 'destination' | 'USD',
                  })
                }
                className="min-h-[42px] px-2.5 py-2 rounded-lg border border-[#DCE3E0] bg-white text-sm"
              >
                <option value="origin">
                  {t.retireAbroad.displayOrigin} ({result.originCurrency})
                </option>
                <option value="destination">
                  {t.retireAbroad.displayDestination} ({result.destinationCurrency})
                </option>
                <option value="USD">{t.retireAbroad.displayUsd}</option>
              </select>
            </label>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => updateInputs({ fxMode: 'live' })}
                className={`min-h-[40px] rounded-lg text-xs font-semibold border cursor-pointer ${
                  inputs.fxMode === 'live'
                    ? 'bg-[#102A2E] text-white border-[#102A2E]'
                    : 'bg-[#F7F8F5] text-[#4A6368] border-[#DCE3E0]'
                }`}
              >
                {t.retireAbroad.fxModeLive}
              </button>
              <button
                type="button"
                onClick={() =>
                  updateInputs({
                    fxMode: 'manual',
                    manualOriginToDestRate:
                      inputs.manualOriginToDestRate ||
                      (result.effectiveOriginToDestRate
                        ? Number(result.effectiveOriginToDestRate.toFixed(4))
                        : null),
                  })
                }
                className={`min-h-[40px] rounded-lg text-xs font-semibold border cursor-pointer ${
                  inputs.fxMode === 'manual'
                    ? 'bg-[#102A2E] text-white border-[#102A2E]'
                    : 'bg-[#F7F8F5] text-[#4A6368] border-[#DCE3E0]'
                }`}
              >
                {t.retireAbroad.fxModeManual}
              </button>
            </div>

            {inputs.fxMode === 'manual' && (
              <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                <span>
                  {t.retireAbroad.manualFxRateLabel} (1 {result.originCurrency} = ?{' '}
                  {result.destinationCurrency})
                </span>
                <input
                  type="number"
                  min="0.0001"
                  step="0.0001"
                  value={inputs.manualOriginToDestRate ?? ''}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    updateInputs({
                      manualOriginToDestRate:
                        Number.isFinite(val) && val > 0 ? val : null,
                    });
                  }}
                  data-testid="ra-manual-fx-input"
                  className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#DCE3E0] text-sm font-semibold tabular-nums"
                />
              </label>
            )}

            <div className="rounded-lg bg-[#F7F8F5] border border-[#DCE3E0] p-3 text-xs space-y-1">
              <div className="flex justify-between font-semibold text-[#102A2E]">
                <span>{t.retireAbroad.fxStatusLabel}</span>
                <span>{result.fxStatus}</span>
              </div>
              {result.effectiveOriginToDestRate !== null && (
                <div className="text-[#4A6368] tabular-nums">
                  1 {result.originCurrency} = {result.effectiveOriginToDestRate.toFixed(4)}{' '}
                  {result.destinationCurrency}
                </div>
              )}
              {result.fxProvider && (
                <div className="text-[11px] text-[#4A6368]">{result.fxProvider}</div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Verdict, Cost Table, Regulatory & Saved Comparisons */}
        <div className="lg:col-span-7 space-y-6">
          {/* Missing Benchmark / Missing FX Warnings */}
          {(!result.destinationBenchmarkAvailable || !result.originBenchmarkAvailable) && (
            <div
              role="alert"
              data-testid="ra-benchmark-unavailable-banner"
              className="rounded-2xl bg-amber-50 border border-amber-300 p-4 flex items-start gap-3"
            >
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs text-amber-900">
                <div className="font-bold text-sm">
                  {t.retireAbroad.cityBenchmarkUnavailableTitle}:{' '}
                  {!result.destinationBenchmarkAvailable
                    ? result.destinationCityName
                    : result.originCityName}
                </div>
                <p>{t.retireAbroad.cityBenchmarkUnavailableBody}</p>
              </div>
            </div>
          )}

          {!result.fxAvailableForPair && (
            <div
              role="alert"
              data-testid="ra-fx-unavailable-banner"
              className="rounded-2xl bg-amber-50 border border-amber-300 p-4 flex items-start gap-3"
            >
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-900">{t.retireAbroad.fxUnavailableWarning}</p>
            </div>
          )}

          {/* Feasibility Verdict & KPIs */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <div
              className={`rounded-xl border px-4 py-3 flex flex-wrap items-center justify-between gap-2 ${verdictColorClass}`}
            >
              <span data-testid="ra-verdict-badge" className="text-sm font-bold">
                {verdictText}
              </span>
              <span className="text-xs font-medium">
                {result.originCityName} → {result.destinationCityName} ({result.displayCurrency})
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0]">
                <div className="text-[11px] text-[#4A6368]">
                  {t.retireAbroad.kpiDestMonthlyCost}
                </div>
                <div
                  data-testid="ra-dest-monthly-cost"
                  className="mt-1 text-xl font-bold text-[#102A2E] tabular-nums"
                >
                  {fmt(result.destinationMonthlyWithBufferDisplay)}
                </div>
                {result.destinationMonthlyBaseDestCurrency !== null &&
                  result.displayCurrency !== result.destinationCurrency && (
                    <div className="text-[11px] text-[#4A6368] tabular-nums">
                      {fmt(
                        result.destinationMonthlyBaseDestCurrency *
                          (1 + inputs.contingencyBufferPct / 100),
                        result.destinationCurrency
                      )}
                    </div>
                  )}
              </div>

              <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0]">
                <div className="text-[11px] text-[#4A6368]">
                  {t.retireAbroad.kpiOriginMonthlyCost}
                </div>
                <div className="mt-1 text-xl font-bold text-[#102A2E] tabular-nums">
                  {fmt(result.originMonthlyTotalDisplay)}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0]">
                <div className="text-[11px] text-[#4A6368]">{t.retireAbroad.kpiCostDelta}</div>
                <div
                  className={`mt-1 text-xl font-bold tabular-nums ${
                    (result.monthlyCostDifferenceDisplay ?? 0) <= 0
                      ? 'text-[#167D75]'
                      : 'text-rose-700'
                  }`}
                >
                  {result.monthlyCostDifferenceDisplay !== null
                    ? `${result.monthlyCostDifferenceDisplay >= 0 ? '+' : ''}${fmt(
                        result.monthlyCostDifferenceDisplay
                      )}`
                    : t.common.unavailableValue}
                </div>
                {result.costDifferencePct !== null && (
                  <div className="text-[11px] text-[#4A6368] tabular-nums">
                    {result.costDifferencePct >= 0 ? '+' : ''}
                    {formatNumber(result.costDifferencePct, { maximumFractionDigits: 1 })}%
                  </div>
                )}
              </div>

              <div className="p-3.5 rounded-xl border border-[#DCE3E0]">
                <div className="text-[11px] text-[#4A6368]">
                  {t.retireAbroad.kpiMonthlyBudgetVsCost}
                </div>
                <div
                  className={`mt-1 text-lg font-bold tabular-nums ${
                    (result.monthlySurplusOrDeficitDisplay ?? 0) >= 0
                      ? 'text-[#167D75]'
                      : 'text-rose-700'
                  }`}
                >
                  {result.monthlySurplusOrDeficitDisplay !== null
                    ? `${result.monthlySurplusOrDeficitDisplay >= 0 ? '+' : ''}${fmt(
                        result.monthlySurplusOrDeficitDisplay
                      )}`
                    : t.common.unavailableValue}
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-[#DCE3E0]">
                <div className="text-[11px] text-[#4A6368]">{t.retireAbroad.kpiRunwayYears}</div>
                <div className="mt-1 text-sm font-bold text-[#102A2E] tabular-nums">
                  {result.estimatedRunwayYears === null
                    ? t.common.unavailableValue
                    : result.isSelfSustaining
                      ? t.retireAbroad.runwaySelfSustaining
                      : `${result.estimatedRunwayYears}`}
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-[#DCE3E0]">
                <div className="text-[11px] text-[#4A6368]">{t.retireAbroad.kpiCorpusRequired}</div>
                <div className="mt-1 text-lg font-bold text-[#102A2E] tabular-nums">
                  {fmt(result.corpusRequiredAtSwrDisplay)}
                </div>
              </div>
            </div>

            {/* Horizontal Comparison Bars */}
            <div className="space-y-2 pt-2 border-t border-[#DCE3E0] text-xs">
              <div className="space-y-1">
                <div className="flex justify-between font-medium text-[#4A6368]">
                  <span>{result.originCityName}</span>
                  <span className="tabular-nums">{fmt(result.originMonthlyTotalDisplay)}</span>
                </div>
                <div className="w-full h-2.5 rounded-none bg-[#F0F4F2] overflow-hidden">
                  <div
                    className="h-full rounded-none bg-[#102A2E]"
                    style={{
                      width: `${Math.min(
                        100,
                        ((result.originMonthlyTotalDisplay || 0) / barMax) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-medium text-[#102A2E]">
                  <span>{result.destinationCityName}</span>
                  <span className="tabular-nums">
                    {fmt(result.destinationMonthlyWithBufferDisplay)}
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-none bg-[#F0F4F2] overflow-hidden">
                  <div
                    className="h-full rounded-none bg-[#167D75]"
                    style={{
                      width: `${Math.min(
                        100,
                        ((result.destinationMonthlyWithBufferDisplay || 0) / barMax) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Category-by-Category Comparison Table with Provenance & Overrides */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-[#102A2E]">
              {t.retireAbroad.comparisonTableTitle}
            </h2>

            <div className="overflow-x-auto" tabIndex={0} aria-label={t.retireAbroad.comparisonTableTitle}>
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#DCE3E0] text-[#4A6368]">
                    <th className="py-2.5 pr-3 font-semibold">{t.retireAbroad.colCategory}</th>
                    <th className="py-2.5 px-2 font-semibold">{t.retireAbroad.colOriginCost}</th>
                    <th className="py-2.5 px-2 font-semibold">{t.retireAbroad.colDestCost}</th>
                    <th className="py-2.5 px-2 font-semibold">{t.retireAbroad.colDifference}</th>
                    <th className="py-2.5 px-2 font-semibold">{t.retireAbroad.colProvenance}</th>
                    <th className="py-2.5 pl-2 font-semibold">{t.retireAbroad.colOverride}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE3E0]">
                  {result.rows.map((row) => {
                    const overrideValue = inputs.destinationCategoryOverrides[row.categoryId];
                    return (
                      <tr key={row.categoryId} className="align-top">
                        <td className="py-3 pr-3 font-semibold text-[#102A2E]">
                          {t.retireAbroad.categories[row.categoryId] || row.categoryId}
                        </td>
                        <td className="py-3 px-2 tabular-nums space-y-1">
                          <div className="font-medium text-[#102A2E]">
                            {fmt(row.originMonthlyDisplay)}
                          </div>
                          <div>{renderOriginBadge(row.originDataOrigin)}</div>
                        </td>
                        <td className="py-3 px-2 tabular-nums space-y-1">
                          <div className="font-semibold text-[#102A2E]">
                            {fmt(row.destinationMonthlyDisplay)}
                          </div>
                          <div>{renderOriginBadge(row.destinationDataOrigin)}</div>
                        </td>
                        <td className="py-3 px-2 tabular-nums font-medium">
                          {row.monthlyDifferenceDisplay !== null ? (
                            <span
                              className={
                                row.monthlyDifferenceDisplay <= 0
                                  ? 'text-[#167D75]'
                                  : 'text-rose-700'
                              }
                            >
                              {row.monthlyDifferenceDisplay >= 0 ? '+' : ''}
                              {fmt(row.monthlyDifferenceDisplay)}
                            </span>
                          ) : (
                            <span className="text-[#4A6368]">{t.common.unavailableValue}</span>
                          )}
                        </td>
                        <td className="py-3 px-2 space-y-1 max-w-[190px]">
                          {row.sourceName ? (
                            row.sourceUrl ? (
                              <a
                                href={row.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[#167D75] hover:underline font-medium"
                              >
                                <span>{row.sourceName}</span>
                                <ExternalLink className="w-3 h-3 shrink-0" />
                              </a>
                            ) : (
                              <span className="text-[#4A6368]">{row.sourceName}</span>
                            )
                          ) : (
                            <span className="text-[#4A6368]">
                              {row.destinationDataOrigin === 'user_override'
                                ? t.common.userEnteredValue
                                : t.common.unavailableValue}
                            </span>
                          )}
                          {row.observationPeriod && (
                            <div className="text-[10px] text-[#4A6368]">
                              {row.observationPeriod}
                            </div>
                          )}
                        </td>
                        <td className="py-3 pl-2">
                          <div className="flex items-center gap-1">
                            <input
                              type="number"
                              min="0"
                              step="10"
                              aria-label={`${t.retireAbroad.colOverride} ${
                                t.retireAbroad.categories[row.categoryId] || row.categoryId
                              }`}
                              value={
                                typeof overrideValue === 'number' ? overrideValue : ''
                              }
                              placeholder={result.destinationCurrency}
                              onChange={(e) =>
                                handleOverrideChange(row.categoryId, e.target.value)
                              }
                              className="w-24 min-h-[34px] px-2 py-1 rounded border border-[#DCE3E0] text-xs tabular-nums"
                            />
                            {typeof overrideValue === 'number' && (
                              <button
                                type="button"
                                onClick={() => handleOverrideChange(row.categoryId, '')}
                                aria-label={t.common.clearOverride}
                                className="p-1.5 rounded border border-[#DCE3E0] text-[#4A6368] hover:text-[#102A2E] cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Regulatory, Tax, Pension, Visa & Healthcare Section */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-[#102A2E]">
                {t.retireAbroad.regulatoryTitle} ({result.destinationCountryName})
              </h2>
              <p className="text-xs text-[#4A6368]">{t.retireAbroad.regulatorySubtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderRegulatoryCard(
                t.retireAbroad.dimTaxForeign,
                result.regulatoryProfile.taxAndForeignIncome
              )}
              {renderRegulatoryCard(
                t.retireAbroad.dimPension,
                result.regulatoryProfile.pensionTreatment
              )}
              {renderRegulatoryCard(
                t.retireAbroad.dimResidencyVisa,
                result.regulatoryProfile.residencyAndVisa
              )}
              {renderRegulatoryCard(
                t.retireAbroad.dimHealthcare,
                result.regulatoryProfile.healthcareAndInsurance
              )}
            </div>
          </div>

          {/* Saved Comparisons Section */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-[#102A2E]">
              {t.retireAbroad.savedComparisonsTitle}
            </h2>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                maxLength={140}
                value={inputs.scenarioName}
                onChange={(e) => updateInputs({ scenarioName: e.target.value })}
                placeholder={t.retireAbroad.comparisonNamePlaceholder}
                aria-label={t.retireAbroad.scenarioNameLabel}
                className="flex-1 min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm"
              />
              <button
                type="button"
                onClick={handleSaveComparison}
                data-testid="ra-save-comparison"
                className="min-h-[42px] px-4 py-2 rounded-lg bg-[#167D75] hover:bg-[#136B64] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookmarkPlus className="w-4 h-4" />
                <span>{t.retireAbroad.saveComparisonCta}</span>
              </button>
            </div>

            {store.savedComparisons.length === 0 ? (
              <p className="text-xs text-[#4A6368]">{t.retireAbroad.noSavedComparisons}</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {store.savedComparisons.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl border border-[#DCE3E0] bg-[#F7F8F5] space-y-3"
                  >
                    {renamingId === item.id ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={renameDraft}
                          onChange={(e) => setRenameDraft(e.target.value)}
                          className="flex-1 min-h-[36px] px-2.5 py-1 rounded border border-[#DCE3E0] bg-white text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => handleConfirmRename(item.id)}
                          className="min-h-[36px] px-3 rounded bg-[#167D75] text-white text-xs font-semibold cursor-pointer"
                        >
                          {t.common.apply}
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div className="text-sm font-bold text-[#102A2E]">{item.name}</div>
                        <div className="text-xs text-[#4A6368]">
                          {item.snapshotSummary.originCityName} →{' '}
                          {item.snapshotSummary.destinationCityName} ·{' '}
                          {fmt(
                            item.snapshotSummary.destinationMonthlyWithBufferDisplay,
                            item.snapshotSummary.displayCurrency
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleLoadComparison(item)}
                        className="min-h-[34px] px-3 rounded-lg bg-[#102A2E] text-white text-xs font-semibold cursor-pointer"
                      >
                        {t.common.load}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setRenamingId(item.id);
                          setRenameDraft(item.name);
                        }}
                        className="min-h-[34px] px-3 rounded-lg border border-[#DCE3E0] bg-white text-xs font-medium text-[#102A2E] cursor-pointer"
                      >
                        {t.common.rename}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicateComparison(item)}
                        aria-label={t.common.duplicate}
                        className="min-h-[34px] px-2.5 rounded-lg border border-[#DCE3E0] bg-white text-xs text-[#4A6368] hover:text-[#102A2E] cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(item.id)}
                        aria-label={t.common.delete}
                        className="min-h-[34px] px-2.5 rounded-lg border border-rose-200 bg-rose-50 text-xs text-rose-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Dialog: Reset All */}
      {confirmResetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ra-reset-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="bg-white rounded-2xl border border-[#DCE3E0] max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 id="ra-reset-modal-title" className="text-lg font-bold text-[#102A2E]">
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

      {/* Confirmation Dialog: Delete Comparison */}
      {pendingDeleteId && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ra-delete-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="bg-white rounded-2xl border border-[#DCE3E0] max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 id="ra-delete-modal-title" className="text-lg font-bold text-[#102A2E]">
              {t.common.confirmDeleteTitle}
            </h3>
            <p className="text-sm text-[#4A6368]">{t.common.confirmDeleteBody}</p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPendingDeleteId(null)}
                className="min-h-[42px] px-4 rounded-lg border border-[#DCE3E0] text-sm font-medium text-[#102A2E] cursor-pointer"
              >
                {t.common.cancelAction}
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteComparison}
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
