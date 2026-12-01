import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Download,
  Edit3,
  FileSpreadsheet,
  PieChart,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Wallet,
} from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { getToolsDictionary } from '../../lib/i18n/tools';
import { getLatestFxSnapshot } from '../../api/calculators';
import { createMoney, SUPPORTED_CURRENCIES } from '../../lib/money';
import { CurrencyCode } from '../../types/money';
import {
  BUDGET_EXPENSE_CATEGORIES,
  BUDGET_INCOME_CATEGORIES,
  BudgetExpenseCategory,
  BudgetFrequency,
  BudgetStoreState,
  BudgetTransaction,
  BudgetTransactionType,
  clearBudgetStore,
  computeBudgetRangeReport,
  computeMonthlyBudgetSummary,
  createEmptyBudgetStore,
  exportBudgetJson,
  exportBudgetTransactionsToCsv,
  getCurrentMonthKey,
  getTodayDateString,
  loadBudgetStore,
  parseAndValidateBudgetImport,
  sanitizePositiveAmount,
  saveBudgetStore,
  shiftMonthKey,
} from '../../engines/tools/budget-engine';

type BudgetSubTab = 'overview' | 'transactions' | 'budgets' | 'reports';

const CHART_PALETTE = [
  '#167D75',
  '#102A2E',
  '#0E7490',
  '#0D9488',
  '#D97706',
  '#4F46E5',
  '#DC2626',
  '#64748B',
];

function triggerTextDownload(filename: string, content: string, mimeType: string) {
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

export const BudgetTrackerView: React.FC = () => {
  const { locale, formatCurrency, formatNumber } = useI18n();
  const t = useMemo(() => getToolsDictionary(locale), [locale]);
  const allCurrencies = SUPPORTED_CURRENCIES;

  const [store, setStore] = useState<BudgetStoreState>(() => createEmptyBudgetStore('USD'));
  const [hydrated, setHydrated] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [corruptedReset, setCorruptedReset] = useState(false);
  const [fxRates, setFxRates] = useState<Record<string, number> | undefined>(undefined);

  const [activeSubTab, setActiveSubTab] = useState<BudgetSubTab>('overview');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  // Transaction form state
  const [editingTxId, setEditingTxId] = useState<string | null>(null);
  const [txType, setTxType] = useState<BudgetTransactionType>('expense');
  const [txAmount, setTxAmount] = useState<string>('');
  const [txCurrency, setTxCurrency] = useState<CurrencyCode>('USD');
  const [txCategory, setTxCategory] = useState<string>('groceries');
  const [txFrequency, setTxFrequency] = useState<BudgetFrequency>('monthly');
  const [txDate, setTxDate] = useState<string>(() => getTodayDateString());
  const [txRecurring, setTxRecurring] = useState<boolean>(true);
  const [txDescription, setTxDescription] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);

  // Filters
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<'all' | BudgetTransactionType>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [monthOnlyFilter, setMonthOnlyFilter] = useState<boolean>(true);

  // Reports range
  const [reportStartMonth, setReportStartMonth] = useState<string>(() =>
    shiftMonthKey(getCurrentMonthKey(), -2)
  );
  const [reportEndMonth, setReportEndMonth] = useState<string>(() => getCurrentMonthKey());

  // Confirm modals
  const [confirmResetOpen, setConfirmResetOpen] = useState<boolean>(false);
  const [pendingDeleteTxId, setPendingDeleteTxId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load client-side storage safely after mount
  useEffect(() => {
    const loaded = loadBudgetStore('USD');
    setStore(loaded.data);
    setTxCurrency(loaded.data.currency);
    setStorageAvailable(loaded.storageAvailable);
    setCorruptedReset(loaded.recoveredFromCorruption);
    setReportStartMonth(shiftMonthKey(loaded.data.selectedMonth, -2));
    setReportEndMonth(loaded.data.selectedMonth);
    setHydrated(true);
  }, []);

  // Persist changes locally
  useEffect(() => {
    if (!hydrated) return;
    const ok = saveBudgetStore(store);
    setStorageAvailable(ok);
  }, [store, hydrated]);

  // Fetch public read-only FX rates ONLY if foreign-currency items exist in store
  const hasForeignCurrencyTx = useMemo(
    () => store.transactions.some((tx) => tx.currency !== store.currency),
    [store.transactions, store.currency]
  );

  useEffect(() => {
    if (!hasForeignCurrencyTx || fxRates) return;
    let active = true;
    getLatestFxSnapshot()
      .then((res) => {
        if (active && res?.snapshot?.rates) {
          setFxRates(res.snapshot.rates);
        }
      })
      .catch(() => {
        // Offline gracefully keeps foreign items flagged as unconverted
      });
    return () => {
      active = false;
    };
  }, [hasForeignCurrencyTx, fxRates]);

  const fmt = (amountMajor: number, currency: CurrencyCode = store.currency) =>
    formatCurrency(createMoney(amountMajor, currency), { hideDecimals: false });

  const getCategoryLabel = (category: string, type: BudgetTransactionType) => {
    if (type === 'income') {
      return t.budget.incomeCategories[category] || category;
    }
    return t.budget.expenseCategories[category] || category;
  };

  const summary = useMemo(
    () => computeMonthlyBudgetSummary(store, store.selectedMonth, fxRates),
    [store, fxRates]
  );

  const rangeReport = useMemo(
    () => computeBudgetRangeReport(store, reportStartMonth, reportEndMonth, fxRates),
    [store, reportStartMonth, reportEndMonth, fxRates]
  );

  const filteredTransactions = useMemo(() => {
    const needle = searchFilter.trim().toLowerCase();
    return [...store.transactions]
      .filter((tx) => {
        if (typeFilter !== 'all' && tx.type !== typeFilter) return false;
        if (categoryFilter !== 'all' && tx.category !== categoryFilter) return false;
        if (monthOnlyFilter) {
          const txMonth = tx.date.slice(0, 7);
          if (tx.isRecurring && tx.frequency !== 'one-time') {
            if (txMonth > store.selectedMonth) return false;
          } else if (txMonth !== store.selectedMonth) {
            return false;
          }
        }
        if (needle) {
          const catLabel = getCategoryLabel(tx.category, tx.type).toLowerCase();
          if (
            !tx.description.toLowerCase().includes(needle) &&
            !catLabel.includes(needle)
          ) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
  }, [store.transactions, store.selectedMonth, typeFilter, categoryFilter, monthOnlyFilter, searchFilter]);

  const handleSwitchType = (nextType: BudgetTransactionType) => {
    setTxType(nextType);
    setTxCategory(nextType === 'income' ? 'salary' : 'groceries');
    setFormError(null);
  };

  const handleFrequencyChange = (freq: BudgetFrequency) => {
    setTxFrequency(freq);
    setTxRecurring(freq !== 'one-time');
  };

  const resetForm = () => {
    setEditingTxId(null);
    setTxAmount('');
    setTxDescription('');
    setTxDate(getTodayDateString());
    setTxCurrency(store.currency);
    setFormError(null);
  };

  const handleSubmitTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = sanitizePositiveAmount(txAmount);
    if (parsedAmount === null) {
      setFormError(t.budget.invalidAmountError);
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(txDate)) {
      setFormError(t.budget.invalidDateError);
      return;
    }

    const nowIso = new Date().toISOString();
    const effectiveRecurring = txFrequency === 'one-time' ? false : txRecurring;

    if (editingTxId) {
      setStore((prev) => ({
        ...prev,
        transactions: prev.transactions.map((tx) =>
          tx.id === editingTxId
            ? {
                ...tx,
                type: txType,
                amountMajor: parsedAmount,
                currency: txCurrency,
                category: txCategory,
                frequency: txFrequency,
                date: txDate,
                isRecurring: effectiveRecurring,
                description: txDescription.trim(),
              }
            : tx
        ),
        updatedAt: nowIso,
      }));
    } else {
      const newTx: BudgetTransaction = {
        id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        type: txType,
        amountMajor: parsedAmount,
        currency: txCurrency,
        category: txCategory,
        frequency: txFrequency,
        date: txDate,
        isRecurring: effectiveRecurring,
        description: txDescription.trim(),
        createdAt: nowIso,
      };
      setStore((prev) => ({
        ...prev,
        transactions: [newTx, ...prev.transactions],
        updatedAt: nowIso,
      }));
    }

    setStatusMessage(t.common.saved);
    setImportError(null);
    resetForm();
  };

  const handleStartEdit = (tx: BudgetTransaction) => {
    setEditingTxId(tx.id);
    setTxType(tx.type);
    setTxAmount(String(tx.amountMajor));
    setTxCurrency(tx.currency);
    setTxCategory(tx.category);
    setTxFrequency(tx.frequency);
    setTxDate(tx.date);
    setTxRecurring(tx.isRecurring);
    setTxDescription(tx.description);
    setFormError(null);
    setActiveSubTab('transactions');
  };

  const handleConfirmDeleteTx = () => {
    if (!pendingDeleteTxId) return;
    setStore((prev) => ({
      ...prev,
      transactions: prev.transactions.filter((tx) => tx.id !== pendingDeleteTxId),
      updatedAt: new Date().toISOString(),
    }));
    if (editingTxId === pendingDeleteTxId) {
      resetForm();
    }
    setPendingDeleteTxId(null);
    setStatusMessage(t.common.saved);
  };

  const handleBudgetLimitChange = (category: BudgetExpenseCategory, rawValue: string) => {
    const cleaned = Number(rawValue);
    setStore((prev) => {
      const nextBudgets = { ...prev.categoryBudgets };
      if (!rawValue.trim() || !Number.isFinite(cleaned) || cleaned <= 0) {
        delete nextBudgets[category];
      } else {
        nextBudgets[category] = Math.round(cleaned * 100) / 100;
      }
      return {
        ...prev,
        categoryBudgets: nextBudgets,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleLoadSampleData = () => {
    const prevMonth = shiftMonthKey(store.selectedMonth, -1);
    const twoMonthsAgo = shiftMonthKey(store.selectedMonth, -2);
    const curMonth = store.selectedMonth;
    const nowIso = new Date().toISOString();
    const curCurrency = store.currency;

    const sampleTransactions: BudgetTransaction[] = [
      {
        id: `sample_inc_1_${Date.now()}`,
        type: 'income',
        amountMajor: 6200,
        currency: curCurrency,
        category: 'salary',
        frequency: 'monthly',
        date: `${twoMonthsAgo}-01`,
        description: t.budget.incomeCategories.salary,
        isRecurring: true,
        createdAt: nowIso,
      },
      {
        id: `sample_exp_rent_${Date.now()}`,
        type: 'expense',
        amountMajor: 2150,
        currency: curCurrency,
        category: 'housing',
        frequency: 'monthly',
        date: `${twoMonthsAgo}-02`,
        description: t.budget.expenseCategories.housing,
        isRecurring: true,
        createdAt: nowIso,
      },
      {
        id: `sample_exp_util_${Date.now()}`,
        type: 'expense',
        amountMajor: 240,
        currency: curCurrency,
        category: 'utilities',
        frequency: 'monthly',
        date: `${twoMonthsAgo}-05`,
        description: t.budget.expenseCategories.utilities,
        isRecurring: true,
        createdAt: nowIso,
      },
      {
        id: `sample_exp_groc_${Date.now()}`,
        type: 'expense',
        amountMajor: 680,
        currency: curCurrency,
        category: 'groceries',
        frequency: 'monthly',
        date: `${twoMonthsAgo}-08`,
        description: t.budget.expenseCategories.groceries,
        isRecurring: true,
        createdAt: nowIso,
      },
      {
        id: `sample_exp_trans_${Date.now()}`,
        type: 'expense',
        amountMajor: 165,
        currency: curCurrency,
        category: 'transportation',
        frequency: 'monthly',
        date: `${twoMonthsAgo}-10`,
        description: t.budget.expenseCategories.transportation,
        isRecurring: true,
        createdAt: nowIso,
      },
      {
        id: `sample_exp_dining_prev_${Date.now()}`,
        type: 'expense',
        amountMajor: 290,
        currency: curCurrency,
        category: 'dining',
        frequency: 'one-time',
        date: `${prevMonth}-14`,
        description: t.budget.expenseCategories.dining,
        isRecurring: false,
        createdAt: nowIso,
      },
      {
        id: `sample_exp_dining_cur_${Date.now()}`,
        type: 'expense',
        amountMajor: 340,
        currency: curCurrency,
        category: 'dining',
        frequency: 'one-time',
        date: `${curMonth}-11`,
        description: t.budget.expenseCategories.dining,
        isRecurring: false,
        createdAt: nowIso,
      },
      {
        id: `sample_exp_sav_${Date.now()}`,
        type: 'expense',
        amountMajor: 1200,
        currency: curCurrency,
        category: 'savings',
        frequency: 'monthly',
        date: `${twoMonthsAgo}-15`,
        description: t.budget.expenseCategories.savings,
        isRecurring: true,
        createdAt: nowIso,
      },
    ];

    setStore((prev) => ({
      ...prev,
      transactions: sampleTransactions,
      categoryBudgets: {
        housing: 2200,
        utilities: 280,
        groceries: 750,
        dining: 300,
        transportation: 200,
      },
      updatedAt: nowIso,
    }));
    setStatusMessage(t.common.saved);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '');
      const parsed = parseAndValidateBudgetImport(content);
      if (parsed.valid) {
        setStore(parsed.state);
        setTxCurrency(parsed.state.currency);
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
    clearBudgetStore();
    const fresh = createEmptyBudgetStore(store.currency);
    setStore(fresh);
    setConfirmResetOpen(false);
    resetForm();
    setStatusMessage(t.common.saved);
  };

  // SVG Cash-Flow Chart scaling
  const cashFlowBars = useMemo(
    () => [
      { key: 'inc', label: t.budget.kpiIncome, value: summary.totalMonthlyIncome, color: '#167D75' },
      { key: 'exp', label: t.budget.kpiExpenses, value: summary.totalLivingExpenses, color: '#D97706' },
      { key: 'sav', label: t.budget.kpiSavingsAllocated, value: summary.totalSavingsAllocated, color: '#0E7490' },
      {
        key: 'rem',
        label: t.budget.kpiRemaining,
        value: Math.max(0, summary.remainingBalance),
        color: '#102A2E',
      },
    ],
    [summary, t]
  );

  const maxCashFlowVal = useMemo(
    () => Math.max(1, ...cashFlowBars.map((b) => b.value)),
    [cashFlowBars]
  );

  const livingCategoryBreakdown = useMemo(
    () =>
      summary.categorySummaries
        .filter((c) => c.category !== 'savings' && c.actualSpent > 0)
        .slice(0, 8),
    [summary.categorySummaries]
  );

  const maxTrendVal = useMemo(
    () => Math.max(1, ...rangeReport.trends.flatMap((pt) => [pt.income, pt.expenses])),
    [rangeReport.trends]
  );

  return (
    <section
      aria-labelledby="budget-tracker-heading"
      className="max-w-6xl mx-auto space-y-6"
    >
      {/* Header & Global Controls */}
      <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDF2EC] text-[#102A2E] text-xs font-semibold">
              <Wallet className="w-3.5 h-3.5 text-[#167D75]" />
              <span>{t.common.privacyLocalNoticeTitle}</span>
            </div>
            <h1
              id="budget-tracker-heading"
              className="text-2xl sm:text-3xl font-bold text-[#102A2E] tracking-tight"
            >
              {t.budget.pageTitle}
            </h1>
            <p className="text-sm sm:text-base text-[#4A6368] leading-relaxed">
              {t.budget.pageSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
              <span>{t.common.monthLabel}</span>
              <input
                type="month"
                aria-label={t.common.monthLabel}
                value={store.selectedMonth}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^\d{4}-\d{2}$/.test(val)) {
                    setStore((prev) => ({ ...prev, selectedMonth: val }));
                  }
                }}
                className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] bg-[#F7F8F5] text-sm font-medium text-[#102A2E]"
              />
            </label>

            <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
              <span>{t.common.currencyLabel}</span>
              <select
                aria-label={t.common.currencyLabel}
                value={store.currency}
                onChange={(e) => {
                  const cur = e.target.value as CurrencyCode;
                  setStore((prev) => ({ ...prev, currency: cur }));
                  setTxCurrency(cur);
                }}
                className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] bg-[#F7F8F5] text-sm font-semibold text-[#102A2E]"
              >
                {allCurrencies.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Privacy & Storage Status Banners */}
        <div className="rounded-xl bg-[#F7F8F5] border border-[#DCE3E0] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-start gap-2.5 text-xs text-[#4A6368]">
            <ShieldCheck className="w-4 h-4 text-[#167D75] shrink-0 mt-0.5" />
            <span>{t.common.privacyLocalNoticeBody}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleLoadSampleData}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-[#167D75] text-[#167D75] hover:bg-[#DDF2EC] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.budget.loadSampleData}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                triggerTextDownload(
                  `livworthy-budget-${store.selectedMonth}.csv`,
                  exportBudgetTransactionsToCsv(store),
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
                triggerTextDownload(
                  `livworthy-budget-backup.json`,
                  exportBudgetJson(store),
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

        {t.isFallbackLanguage && (
          <div className="rounded-lg bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs text-amber-900">
            {t.fallbackNotice}
          </div>
        )}
        {!storageAvailable && (
          <div role="alert" className="rounded-lg bg-amber-50 border border-amber-300 px-3.5 py-2.5 text-xs text-amber-900">
            {t.common.storageUnavailableWarning}
          </div>
        )}
        {corruptedReset && (
          <div role="alert" className="rounded-lg bg-amber-50 border border-amber-300 px-3.5 py-2.5 text-xs text-amber-900">
            {t.common.corruptedResetWarning}
          </div>
        )}
        {summary.unconvertedForeignCount > 0 && (
          <div role="status" className="rounded-lg bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs text-amber-900">
            {t.budget.unconvertedForeignWarning}
          </div>
        )}
        {importError && (
          <div role="alert" className="rounded-lg bg-rose-50 border border-rose-300 px-3.5 py-2 text-xs text-rose-800">
            {importError}
          </div>
        )}
        {statusMessage && (
          <div role="status" className="flex items-center gap-2 text-xs font-medium text-[#167D75]">
            <CheckCircle2 className="w-4 h-4" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Sub-navigation Tabs */}
        <div
          role="tablist"
          aria-label={t.budget.pageTitle}
          className="flex flex-wrap gap-2 border-t border-[#DCE3E0] pt-4"
        >
          {(
            [
              { id: 'overview', label: t.budget.tabOverview },
              { id: 'transactions', label: t.budget.tabTransactions },
              { id: 'budgets', label: t.budget.tabBudgets },
              { id: 'reports', label: t.budget.tabReports },
            ] as Array<{ id: BudgetSubTab; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeSubTab === tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeSubTab === tab.id
                  ? 'bg-[#102A2E] text-white'
                  : 'bg-[#F7F8F5] text-[#4A6368] hover:text-[#102A2E] border border-[#DCE3E0]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="bg-white rounded-xl border border-[#DCE3E0] p-4 shadow-xs">
          <div className="text-xs font-medium text-[#4A6368]">{t.budget.kpiIncome}</div>
          <div
            data-testid="budget-kpi-income"
            className="mt-1.5 text-lg sm:text-xl font-bold text-[#102A2E] tabular-nums"
          >
            {fmt(summary.totalMonthlyIncome)}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-[#DCE3E0] p-4 shadow-xs">
          <div className="text-xs font-medium text-[#4A6368]">{t.budget.kpiExpenses}</div>
          <div
            data-testid="budget-kpi-expenses"
            className="mt-1.5 text-lg sm:text-xl font-bold text-[#102A2E] tabular-nums"
          >
            {fmt(summary.totalLivingExpenses)}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-[#DCE3E0] p-4 shadow-xs">
          <div className="text-xs font-medium text-[#4A6368]">{t.budget.kpiSavingsAllocated}</div>
          <div className="mt-1.5 text-lg sm:text-xl font-bold text-[#167D75] tabular-nums">
            {fmt(summary.totalSavingsAllocated)}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-[#DCE3E0] p-4 shadow-xs">
          <div className="text-xs font-medium text-[#4A6368]">{t.budget.kpiRemaining}</div>
          <div
            data-testid="budget-kpi-remaining"
            className={`mt-1.5 text-lg sm:text-xl font-bold tabular-nums ${
              summary.remainingBalance < 0 ? 'text-rose-700' : 'text-[#167D75]'
            }`}
          >
            {fmt(summary.remainingBalance)}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-[#DCE3E0] p-4 shadow-xs">
          <div className="text-xs font-medium text-[#4A6368]">{t.budget.kpiSavingsRate}</div>
          <div
            data-testid="budget-kpi-savings-rate"
            className="mt-1.5 text-lg sm:text-xl font-bold text-[#102A2E] tabular-nums"
          >
            {formatNumber(summary.savingsRatePct, { maximumFractionDigits: 1 })}%
          </div>
        </div>
        <div className="bg-white rounded-xl border border-[#DCE3E0] p-4 shadow-xs">
          <div className="text-xs font-medium text-[#4A6368]">{t.budget.kpiBudgetUsed}</div>
          <div
            className={`mt-1.5 text-lg sm:text-xl font-bold tabular-nums ${
              summary.overallBudgetUtilizationPct > 100
                ? 'text-rose-700'
                : summary.overallBudgetUtilizationPct >= 80
                  ? 'text-amber-700'
                  : 'text-[#102A2E]'
            }`}
          >
            {formatNumber(summary.overallBudgetUtilizationPct, { maximumFractionDigits: 1 })}%
          </div>
        </div>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeSubTab === 'overview' && (
        <div className="space-y-6">
          {(summary.overspentCategories.length > 0 || summary.approachingCategories.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {summary.overspentCategories.length > 0 && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-50 border border-rose-200 p-4 space-y-2"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-rose-800">
                    <AlertTriangle className="w-4 h-4" />
                    <span>{t.budget.overspentAlertTitle}</span>
                  </div>
                  <ul className="space-y-1 text-xs text-rose-800">
                    {summary.overspentCategories.map((c) => (
                      <li key={c.category} className="flex justify-between tabular-nums">
                        <span>{t.budget.expenseCategories[c.category] || c.category}</span>
                        <span className="font-semibold">
                          {fmt(c.actualSpent)} / {fmt(c.budgetAmount)} ({c.utilizationPct}%)
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {summary.approachingCategories.length > 0 && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
                    <AlertTriangle className="w-4 h-4" />
                    <span>{t.budget.approachingAlertTitle}</span>
                  </div>
                  <ul className="space-y-1 text-xs text-amber-900">
                    {summary.approachingCategories.map((c) => (
                      <li key={c.category} className="flex justify-between tabular-nums">
                        <span>{t.budget.expenseCategories[c.category] || c.category}</span>
                        <span className="font-semibold">
                          {fmt(c.actualSpent)} / {fmt(c.budgetAmount)} ({c.utilizationPct}%)
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* SVG Cash Flow Bar Chart */}
            <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#102A2E] flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-[#167D75]" />
                  <span>{t.budget.incomeVsExpenseChartTitle}</span>
                </h2>
                <span className="text-xs font-medium text-[#4A6368]">{store.selectedMonth}</span>
              </div>

              <svg
                viewBox="0 0 420 200"
                role="img"
                aria-label={t.budget.incomeVsExpenseChartTitle}
                className="w-full h-48 overflow-visible"
              >
                <line x1="20" y1="165" x2="400" y2="165" stroke="#DCE3E0" strokeWidth="1" />
                {cashFlowBars.map((bar, idx) => {
                  const barW = 62;
                  const x = 35 + idx * 95;
                  const h = Math.max(4, Math.round((bar.value / maxCashFlowVal) * 125));
                  const y = 165 - h;
                  return (
                    <g key={bar.key}>
                      <rect
                        x={x}
                        y={y}
                        width={barW}
                        height={h}
                        rx="6"
                        fill={bar.color}
                      />
                      <text
                        x={x + barW / 2}
                        y={y - 6}
                        textAnchor="middle"
                        className="fill-[#102A2E] text-[10px] font-semibold"
                      >
                        {fmt(bar.value)}
                      </text>
                      <text
                        x={x + barW / 2}
                        y="184"
                        textAnchor="middle"
                        className="fill-[#4A6368] text-[10px]"
                      >
                        {bar.label.slice(0, 14)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Category Breakdown */}
            <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-[#102A2E] flex items-center gap-2">
                <PieChart className="w-4 h-4 text-[#167D75]" />
                <span>{t.budget.categoryBreakdownTitle}</span>
              </h2>

              {livingCategoryBreakdown.length === 0 ? (
                <div className="py-10 text-center space-y-3">
                  <p className="text-sm text-[#4A6368]">{t.budget.noTransactionsEmpty}</p>
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('transactions')}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#167D75] text-white text-sm font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t.budget.addExpenseTitle}</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {livingCategoryBreakdown.map((item, idx) => {
                    const share =
                      summary.totalLivingExpenses > 0
                        ? Math.round((item.actualSpent / summary.totalLivingExpenses) * 1000) / 10
                        : 0;
                    return (
                      <div key={item.category} className="space-y-1">
                        <div className="flex justify-between text-xs font-medium text-[#102A2E]">
                          <span>{t.budget.expenseCategories[item.category] || item.category}</span>
                          <span className="tabular-nums">
                            {fmt(item.actualSpent)} ({share}%)
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-[#F0F4F2] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${Math.min(100, Math.max(2, share))}%`,
                              backgroundColor: CHART_PALETTE[idx % CHART_PALETTE.length],
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Budget Utilization Preview */}
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#102A2E]">{t.budget.budgetProgressTitle}</h2>
              <button
                type="button"
                onClick={() => setActiveSubTab('budgets')}
                className="text-xs font-semibold text-[#167D75] hover:underline cursor-pointer"
              >
                {t.budget.setBudgetHeader}
              </button>
            </div>

            {summary.categorySummaries.filter((c) => c.budgetAmount > 0).length === 0 ? (
              <p className="text-sm text-[#4A6368]">{t.budget.noBudgetsEmpty}</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {summary.categorySummaries
                  .filter((c) => c.budgetAmount > 0)
                  .map((item) => {
                    const barColor =
                      item.status === 'over'
                        ? 'bg-rose-600'
                        : item.status === 'approaching'
                          ? 'bg-amber-500'
                          : 'bg-[#167D75]';
                    return (
                      <div
                        key={item.category}
                        className="p-3.5 rounded-xl border border-[#DCE3E0] bg-[#F7F8F5] space-y-2"
                      >
                        <div className="flex items-center justify-between text-sm font-semibold text-[#102A2E]">
                          <span>{t.budget.expenseCategories[item.category] || item.category}</span>
                          <span className="tabular-nums text-xs">
                            {fmt(item.actualSpent)} / {fmt(item.budgetAmount)}
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-white border border-[#DCE3E0] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${barColor}`}
                            style={{ width: `${Math.min(100, item.utilizationPct)}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-[#4A6368] tabular-nums">
                          <span>
                            {item.utilizationPct}% {t.budget.utilizationLabel}
                          </span>
                          <span>
                            {t.budget.remainingLabel}: {fmt(item.remainingBudget)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: INCOME & EXPENSES CRUD */}
      {activeSubTab === 'transactions' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Entry Form */}
          <form
            onSubmit={handleSubmitTransaction}
            className="lg:col-span-5 bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4 h-fit"
          >
            <h2 className="text-lg font-bold text-[#102A2E]">
              {editingTxId
                ? t.budget.editTransactionTitle
                : txType === 'income'
                  ? t.budget.addIncomeTitle
                  : t.budget.addExpenseTitle}
            </h2>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSwitchType('income')}
                className={`min-h-[42px] rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                  txType === 'income'
                    ? 'bg-[#167D75] text-white border-[#167D75]'
                    : 'bg-[#F7F8F5] text-[#4A6368] border-[#DCE3E0]'
                }`}
              >
                {t.budget.typeIncome}
              </button>
              <button
                type="button"
                onClick={() => handleSwitchType('expense')}
                className={`min-h-[42px] rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                  txType === 'expense'
                    ? 'bg-[#102A2E] text-white border-[#102A2E]'
                    : 'bg-[#F7F8F5] text-[#4A6368] border-[#DCE3E0]'
                }`}
              >
                {t.budget.typeExpense}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs font-semibold text-[#102A2E]">
                <span>{t.common.amountLabel}</span>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  value={txAmount}
                  onChange={(e) => setTxAmount(e.target.value)}
                  placeholder={t.budget.amountPlaceholder}
                  data-testid="budget-tx-amount"
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs font-semibold text-[#102A2E]">
                <span>{t.common.currencyLabel}</span>
                <select
                  value={txCurrency}
                  onChange={(e) => setTxCurrency(e.target.value as CurrencyCode)}
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] bg-white text-sm"
                >
                  {allCurrencies.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs font-semibold text-[#102A2E]">
                <span>{t.common.categoryLabel}</span>
                <select
                  value={txCategory}
                  onChange={(e) => setTxCategory(e.target.value)}
                  data-testid="budget-tx-category"
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] bg-white text-sm"
                >
                  {(txType === 'income'
                    ? [...BUDGET_INCOME_CATEGORIES]
                    : [...BUDGET_EXPENSE_CATEGORIES]
                  ).map((cat) => (
                    <option key={cat} value={cat}>
                      {getCategoryLabel(cat, txType)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-semibold text-[#102A2E]">
                <span>{t.common.frequencyLabel}</span>
                <select
                  value={txFrequency}
                  onChange={(e) => handleFrequencyChange(e.target.value as BudgetFrequency)}
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] bg-white text-sm"
                >
                  <option value="monthly">{t.budget.freqMonthly}</option>
                  <option value="weekly">{t.budget.freqWeekly}</option>
                  <option value="yearly">{t.budget.freqYearly}</option>
                  <option value="one-time">{t.budget.freqOneTime}</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs font-semibold text-[#102A2E]">
                <span>{t.common.dateLabel}</span>
                <input
                  type="date"
                  required
                  value={txDate}
                  onChange={(e) => setTxDate(e.target.value)}
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm"
                />
              </label>

              <label className="flex items-center gap-2 pt-5 text-xs font-medium text-[#102A2E] cursor-pointer">
                <input
                  type="checkbox"
                  checked={txFrequency === 'one-time' ? false : txRecurring}
                  disabled={txFrequency === 'one-time'}
                  onChange={(e) => setTxRecurring(e.target.checked)}
                  className="w-4 h-4 rounded border-[#DCE3E0] text-[#167D75]"
                />
                <span>{t.common.recurringLabel}</span>
              </label>
            </div>

            <label className="flex flex-col gap-1 text-xs font-semibold text-[#102A2E]">
              <span>{t.common.descriptionLabel}</span>
              <input
                type="text"
                maxLength={200}
                value={txDescription}
                onChange={(e) => setTxDescription(e.target.value)}
                placeholder={t.budget.descriptionPlaceholder}
                data-testid="budget-tx-description"
                className="min-h-[42px] px-3 py-2 rounded-lg border border-[#DCE3E0] text-sm"
              />
            </label>

            {formError && (
              <div role="alert" className="text-xs font-medium text-rose-700">
                {formError}
              </div>
            )}

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                data-testid="budget-tx-submit"
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#167D75] hover:bg-[#136B64] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t.budget.saveTransactionCta}</span>
              </button>
              {editingTxId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="min-h-[44px] px-4 rounded-lg border border-[#DCE3E0] text-sm font-medium text-[#4A6368] hover:text-[#102A2E] cursor-pointer"
                >
                  {t.common.cancelAction}
                </button>
              )}
            </div>
          </form>

          {/* Transaction Ledger */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DCE3E0] p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap gap-2.5 items-center justify-between">
              <input
                type="search"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder={t.budget.filterSearchPlaceholder}
                aria-label={t.budget.filterSearchPlaceholder}
                className="min-h-[40px] flex-1 min-w-[180px] px-3 py-1.5 rounded-lg border border-[#DCE3E0] text-sm"
              />
              <select
                aria-label={t.budget.filterAllTypes}
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as 'all' | BudgetTransactionType)}
                className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#DCE3E0] bg-white text-xs font-medium"
              >
                <option value="all">{t.budget.filterAllTypes}</option>
                <option value="income">{t.budget.typeIncome}</option>
                <option value="expense">{t.budget.typeExpense}</option>
              </select>
              <select
                aria-label={t.budget.filterAllCategories}
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#DCE3E0] bg-white text-xs font-medium"
              >
                <option value="all">{t.budget.filterAllCategories}</option>
                {BUDGET_EXPENSE_CATEGORIES.map((c) => (
                  <option key={`exp-${c}`} value={c}>
                    {t.budget.expenseCategories[c] || c}
                  </option>
                ))}
                {BUDGET_INCOME_CATEGORIES.map((c) => (
                  <option key={`inc-${c}`} value={c}>
                    {t.budget.incomeCategories[c] || c}
                  </option>
                ))}
              </select>
              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A6368] cursor-pointer">
                <input
                  type="checkbox"
                  checked={monthOnlyFilter}
                  onChange={(e) => setMonthOnlyFilter(e.target.checked)}
                  className="w-4 h-4 rounded border-[#DCE3E0] text-[#167D75]"
                />
                <span>
                  {t.budget.filterMonthPrefix}: {store.selectedMonth}
                </span>
              </label>
            </div>

            {filteredTransactions.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#4A6368]">
                {t.budget.noTransactionsEmpty}
              </p>
            ) : (
              <div className="divide-y divide-[#DCE3E0]">
                {filteredTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                            tx.type === 'income'
                              ? 'bg-[#DDF2EC] text-[#0D524D]'
                              : 'bg-[#F7F8F5] text-[#102A2E] border border-[#DCE3E0]'
                          }`}
                        >
                          {getCategoryLabel(tx.category, tx.type)}
                        </span>
                        <span className="text-xs text-[#4A6368] tabular-nums">{tx.date}</span>
                        <span className="px-2 py-0.5 rounded bg-[#F7F8F5] text-[11px] text-[#4A6368]">
                          {tx.isRecurring ? t.budget.recurringBadge : t.budget.oneTimeBadge}
                        </span>
                      </div>
                      {tx.description && (
                        <div className="text-sm font-medium text-[#102A2E]">{tx.description}</div>
                      )}
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3">
                      <span
                        className={`text-sm font-bold tabular-nums ${
                          tx.type === 'income' ? 'text-[#167D75]' : 'text-[#102A2E]'
                        }`}
                      >
                        {tx.type === 'income' ? '+' : '-'}
                        {fmt(tx.amountMajor, tx.currency)}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(tx)}
                          aria-label={t.common.edit}
                          className="p-2 rounded-lg text-[#4A6368] hover:text-[#102A2E] hover:bg-[#F7F8F5] cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteTxId(tx.id)}
                          aria-label={t.common.delete}
                          className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: CATEGORY BUDGETS */}
      {activeSubTab === 'budgets' && (
        <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 sm:p-6 shadow-xs space-y-4">
          <h2 className="text-lg font-bold text-[#102A2E]">{t.budget.setBudgetHeader}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {BUDGET_EXPENSE_CATEGORIES.map((category) => {
              const catSummary = summary.categorySummaries.find((c) => c.category === category);
              const budgetVal = store.categoryBudgets[category] ?? 0;
              const actualSpent = catSummary?.actualSpent ?? 0;
              const utilization =
                budgetVal > 0 ? Math.round((actualSpent / budgetVal) * 1000) / 10 : 0;
              const status = catSummary?.status || (budgetVal > 0 ? 'under' : 'unbudgeted');
              const statusLabel =
                status === 'over'
                  ? t.budget.statusOver
                  : status === 'approaching'
                    ? t.budget.statusApproaching
                    : status === 'under'
                      ? t.budget.statusUnder
                      : t.budget.statusUnbudgeted;

              return (
                <div
                  key={category}
                  className="p-4 rounded-xl border border-[#DCE3E0] bg-[#F7F8F5] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#102A2E]">
                      {t.budget.expenseCategories[category] || category}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        status === 'over'
                          ? 'bg-rose-100 text-rose-800'
                          : status === 'approaching'
                            ? 'bg-amber-100 text-amber-800'
                            : status === 'under'
                              ? 'bg-[#DDF2EC] text-[#0D524D]'
                              : 'bg-white text-[#4A6368] border border-[#DCE3E0]'
                      }`}
                    >
                      {statusLabel}
                    </span>
                  </div>

                  <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                    <span>
                      {t.budget.budgetLimitLabel} ({store.currency})
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={budgetVal > 0 ? budgetVal : ''}
                      onChange={(e) => handleBudgetLimitChange(category, e.target.value)}
                      placeholder="0"
                      className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#DCE3E0] bg-white text-sm font-semibold text-[#102A2E] tabular-nums"
                    />
                  </label>

                  <div className="w-full h-2 rounded-full bg-white border border-[#DCE3E0] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        status === 'over'
                          ? 'bg-rose-600'
                          : status === 'approaching'
                            ? 'bg-amber-500'
                            : 'bg-[#167D75]'
                      }`}
                      style={{ width: `${Math.min(100, utilization)}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-xs text-[#4A6368] tabular-nums">
                    <span>
                      {t.budget.actualSpentLabel}: {fmt(actualSpent)}
                    </span>
                    <span>
                      {budgetVal > 0 ? `${utilization}%` : ''}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: REPORTS & TRENDS */}
      {activeSubTab === 'reports' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-[#DCE3E0] p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-lg font-bold text-[#102A2E]">{t.budget.reportTrendTitle}</h2>
              <div className="flex flex-wrap gap-3">
                <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                  <span>{t.budget.reportStartMonth}</span>
                  <input
                    type="month"
                    value={reportStartMonth}
                    onChange={(e) => {
                      if (/^\d{4}-\d{2}$/.test(e.target.value)) setReportStartMonth(e.target.value);
                    }}
                    className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#DCE3E0] text-sm"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs font-medium text-[#4A6368]">
                  <span>{t.budget.reportEndMonth}</span>
                  <input
                    type="month"
                    value={reportEndMonth}
                    onChange={(e) => {
                      if (/^\d{4}-\d{2}$/.test(e.target.value)) setReportEndMonth(e.target.value);
                    }}
                    className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#DCE3E0] text-sm"
                  />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0]">
                <div className="text-xs text-[#4A6368]">{t.budget.reportMonthsCount}</div>
                <div className="mt-1 text-lg font-bold text-[#102A2E] tabular-nums">
                  {rangeReport.monthsCount}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0]">
                <div className="text-xs text-[#4A6368]">{t.budget.reportAvgIncome}</div>
                <div className="mt-1 text-lg font-bold text-[#167D75] tabular-nums">
                  {fmt(rangeReport.averageMonthlyIncome)}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0]">
                <div className="text-xs text-[#4A6368]">{t.budget.reportAvgExpenses}</div>
                <div className="mt-1 text-lg font-bold text-[#102A2E] tabular-nums">
                  {fmt(rangeReport.averageMonthlyExpenses)}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0]">
                <div className="text-xs text-[#4A6368]">{t.budget.reportAvgSavingsRate}</div>
                <div className="mt-1 text-lg font-bold text-[#102A2E] tabular-nums">
                  {rangeReport.averageSavingsRatePct}%
                </div>
              </div>
            </div>

            {/* Monthly Bar Trend SVG */}
            <div className="overflow-x-auto" tabIndex={0} aria-label={t.budget.reportTrendTitle}>
              <svg
                viewBox={`0 0 ${Math.max(460, rangeReport.trends.length * 80 + 40)} 210`}
                role="img"
                aria-label={t.budget.reportTrendTitle}
                className="w-full h-52"
              >
                <line
                  x1="20"
                  y1="170"
                  x2={Math.max(440, rangeReport.trends.length * 80 + 20)}
                  y2="170"
                  stroke="#DCE3E0"
                  strokeWidth="1"
                />
                {rangeReport.trends.map((pt, i) => {
                  const groupX = 34 + i * 78;
                  const incH = Math.max(2, Math.round((pt.income / maxTrendVal) * 135));
                  const expH = Math.max(2, Math.round((pt.expenses / maxTrendVal) * 135));
                  return (
                    <g key={pt.month}>
                      <rect
                        x={groupX}
                        y={170 - incH}
                        width="22"
                        height={incH}
                        rx="4"
                        fill="#167D75"
                      />
                      <rect
                        x={groupX + 26}
                        y={170 - expH}
                        width="22"
                        height={expH}
                        rx="4"
                        fill="#D97706"
                      />
                      <text
                        x={groupX + 24}
                        y="190"
                        textAnchor="middle"
                        className="fill-[#4A6368] text-[10px]"
                      >
                        {pt.month}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {rangeReport.monthOverMonth && (
              <div className="rounded-xl bg-[#F7F8F5] border border-[#DCE3E0] p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="text-sm font-bold text-[#102A2E]">
                  {t.budget.reportMomTitle} ({rangeReport.monthOverMonth.previousMonth} →{' '}
                  {rangeReport.monthOverMonth.currentMonth})
                </div>
                <div className="flex flex-wrap gap-5 text-xs font-semibold tabular-nums">
                  <span className="text-[#167D75]">
                    {t.budget.kpiIncome}: {rangeReport.monthOverMonth.incomeDelta >= 0 ? '+' : ''}
                    {fmt(rangeReport.monthOverMonth.incomeDelta)}
                  </span>
                  <span className="text-[#102A2E]">
                    {t.budget.kpiExpenses}: {rangeReport.monthOverMonth.expensesDelta >= 0 ? '+' : ''}
                    {fmt(rangeReport.monthOverMonth.expensesDelta)}
                  </span>
                  <span className="text-[#167D75]">
                    {t.budget.kpiSavingsAllocated}:{' '}
                    {rangeReport.monthOverMonth.savingsDelta >= 0 ? '+' : ''}
                    {fmt(rangeReport.monthOverMonth.savingsDelta)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Confirmation Dialog: Reset All */}
      {confirmResetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="budget-reset-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="bg-white rounded-2xl border border-[#DCE3E0] max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 id="budget-reset-modal-title" className="text-lg font-bold text-[#102A2E]">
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
                data-testid="budget-confirm-reset"
                className="min-h-[42px] px-4 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold cursor-pointer"
              >
                {t.common.confirmAction}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog: Delete Single Transaction */}
      {pendingDeleteTxId && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="budget-delete-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="bg-white rounded-2xl border border-[#DCE3E0] max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 id="budget-delete-modal-title" className="text-lg font-bold text-[#102A2E]">
              {t.common.confirmDeleteTitle}
            </h3>
            <p className="text-sm text-[#4A6368]">{t.common.confirmDeleteBody}</p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPendingDeleteTxId(null)}
                className="min-h-[42px] px-4 rounded-lg border border-[#DCE3E0] text-sm font-medium text-[#102A2E] cursor-pointer"
              >
                {t.common.cancelAction}
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteTx}
                data-testid="budget-confirm-delete"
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
