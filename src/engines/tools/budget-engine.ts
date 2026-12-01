/**
 * LivWorthy Budget Tracker Calculation & Local Storage Engine
 *
 * Pure deterministic calculations and privacy-first browser-local persistence.
 * - Zero network transmission of transactions, incomes, expenses, or budgets.
 * - Strict protection against division by zero, NaN, and Infinity.
 * - Versioned localStorage schema (v1) with Zod import validation and safe error recovery.
 */

import { z } from 'zod';
import { CurrencyCode } from '../../types/money';
import { createMoney, toMajor } from '../../lib/money';
import { convertMoney } from '../../lib/fx';

export const BUDGET_STORAGE_KEY = 'livworthy_budget_tracker_v1';
export const BUDGET_SCHEMA_VERSION = 1 as const;
export const MAX_BUDGET_TRANSACTIONS = 5000;

export const BUDGET_EXPENSE_CATEGORIES = [
  'housing',
  'utilities',
  'groceries',
  'dining',
  'transportation',
  'healthcare',
  'insurance',
  'education',
  'shopping',
  'entertainment',
  'travel',
  'debt',
  'family',
  'savings',
  'other',
] as const;

export type BudgetExpenseCategory = (typeof BUDGET_EXPENSE_CATEGORIES)[number];

export const BUDGET_INCOME_CATEGORIES = [
  'salary',
  'freelance',
  'bonus',
  'investment',
  'pension',
  'rental',
  'other',
] as const;

export type BudgetIncomeCategory = (typeof BUDGET_INCOME_CATEGORIES)[number];

export type BudgetFrequency = 'monthly' | 'weekly' | 'yearly' | 'one-time';
export type BudgetTransactionType = 'income' | 'expense';

export interface BudgetTransaction {
  id: string;
  type: BudgetTransactionType;
  amountMajor: number;
  currency: CurrencyCode;
  category: string;
  frequency: BudgetFrequency;
  date: string; // YYYY-MM-DD
  description: string;
  isRecurring: boolean;
  createdAt: string;
}

export type BudgetCategoryStatus = 'under' | 'approaching' | 'over' | 'unbudgeted';

export interface CategoryBudgetSummary {
  category: BudgetExpenseCategory;
  budgetAmount: number;
  actualSpent: number;
  remainingBudget: number;
  utilizationPct: number;
  status: BudgetCategoryStatus;
}

export interface MonthlyBudgetSummary {
  month: string; // YYYY-MM
  currency: CurrencyCode;
  totalMonthlyIncome: number;
  totalLivingExpenses: number; // All expense categories excluding 'savings'
  totalSavingsAllocated: number; // Expenses categorized under 'savings'
  totalOutflows: number; // Living expenses + savings transfers
  remainingBalance: number; // Income - Total Outflows
  monthlySavings: number; // Net savings capacity (dedicated savings + unallocated surplus, floored at 0)
  savingsRatePct: number; // 0..100 when positive; handles zero income safely
  totalBudgeted: number;
  totalSpentInBudgeted: number;
  overallBudgetUtilizationPct: number;
  categorySummaries: CategoryBudgetSummary[];
  overspentCategories: CategoryBudgetSummary[];
  approachingCategories: CategoryBudgetSummary[];
  unconvertedForeignCount: number;
}

export interface MonthlyTrendPoint {
  month: string;
  income: number;
  expenses: number; // Living expenses (non-savings)
  savingsAllocated: number;
  savings: number;
  netCashFlow: number;
  savingsRatePct: number;
}

export interface BudgetRangeReport {
  startMonth: string;
  endMonth: string;
  currency: CurrencyCode;
  monthsCount: number;
  totalIncome: number;
  totalExpenses: number;
  totalSavings: number;
  averageMonthlyIncome: number;
  averageMonthlyExpenses: number;
  averageSavingsRatePct: number;
  trends: MonthlyTrendPoint[];
  categoryTotals: Array<{
    category: BudgetExpenseCategory;
    totalSpent: number;
    shareOfExpensesPct: number;
  }>;
  monthOverMonth: {
    currentMonth: string;
    previousMonth: string;
    incomeDelta: number;
    expensesDelta: number;
    savingsDelta: number;
  } | null;
}

export interface BudgetStoreState {
  schemaVersion: typeof BUDGET_SCHEMA_VERSION;
  currency: CurrencyCode;
  selectedMonth: string; // YYYY-MM
  transactions: BudgetTransaction[];
  categoryBudgets: Partial<Record<BudgetExpenseCategory, number>>;
  updatedAt: string;
}

const KNOWN_CURRENCIES = [
  'USD', 'GBP', 'EUR', 'CAD', 'AED', 'AUD', 'SAR', 'CHF', 'SGD', 'QAR',
  'NZD', 'INR', 'JPY', 'KRW', 'NOK', 'SEK', 'DKK', 'ILS', 'HKD', 'BRL',
  'MXN', 'IDR', 'MYR', 'PHP', 'ZAR', 'PLN', 'CZK', 'THB', 'VND',
] as const;

const BudgetTransactionSchema = z.object({
  id: z.string().min(1).max(100),
  type: z.enum(['income', 'expense']),
  amountMajor: z.number().finite().min(0).max(1_000_000_000),
  currency: z.enum(KNOWN_CURRENCIES),
  category: z.string().min(1).max(60),
  frequency: z.enum(['monthly', 'weekly', 'yearly', 'one-time']),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  description: z.string().max(240),
  isRecurring: z.boolean(),
  createdAt: z.string().min(1).max(64),
});

export const BudgetStoreSchema = z.object({
  schemaVersion: z.literal(BUDGET_SCHEMA_VERSION),
  currency: z.enum(KNOWN_CURRENCIES),
  selectedMonth: z.string().regex(/^\d{4}-\d{2}$/),
  transactions: z.array(BudgetTransactionSchema).max(MAX_BUDGET_TRANSACTIONS),
  categoryBudgets: z.record(z.string(), z.number().finite().min(0).max(1_000_000_000)),
  updatedAt: z.string().min(1).max(64),
});

export function getCurrentMonthKey(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function getTodayDateString(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createEmptyBudgetStore(
  currency: CurrencyCode = 'USD',
  selectedMonth: string = getCurrentMonthKey()
): BudgetStoreState {
  return {
    schemaVersion: BUDGET_SCHEMA_VERSION,
    currency,
    selectedMonth,
    transactions: [],
    categoryBudgets: {},
    updatedAt: new Date().toISOString(),
  };
}

export function safeFiniteNumber(value: unknown, fallback = 0): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || Number.isNaN(value)) {
    return fallback;
  }
  return value;
}

export function sanitizePositiveAmount(value: unknown): number | null {
  const num = typeof value === 'string' ? Number(value) : value;
  if (typeof num !== 'number' || !Number.isFinite(num) || Number.isNaN(num) || num <= 0) {
    return null;
  }
  return Math.round(num * 100) / 100;
}

/**
 * Generates an ordered list of YYYY-MM keys inclusive between startMonth and endMonth.
 */
export function listMonthsInRange(startMonth: string, endMonth: string): string[] {
  const startMatch = /^(\d{4})-(\d{2})$/.exec(startMonth);
  const endMatch = /^(\d{4})-(\d{2})$/.exec(endMonth);
  if (!startMatch || !endMatch) return [];

  let sy = Number(startMatch[1]);
  let sm = Number(startMatch[2]);
  const ey = Number(endMatch[1]);
  const em = Number(endMatch[2]);

  if (sy > ey || (sy === ey && sm > em)) return [];

  const result: string[] = [];
  let guard = 0;
  while ((sy < ey || (sy === ey && sm <= em)) && guard < 120) {
    result.push(`${sy}-${String(sm).padStart(2, '0')}`);
    sm++;
    if (sm > 12) {
      sm = 1;
      sy++;
    }
    guard++;
  }
  return result;
}

export function shiftMonthKey(monthKey: string, deltaMonths: number): string {
  const match = /^(\d{4})-(\d{2})$/.exec(monthKey);
  if (!match) return getCurrentMonthKey();
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1 + deltaMonths, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
}

/**
 * Normalizes a transaction's monetary impact for a given target month (YYYY-MM).
 * - Recurring monthly: contributes full amount in months >= start month
 * - Recurring weekly: prorated to 52/12 (~4.3333x) in months >= start month
 * - Recurring yearly: prorated to 1/12 in months >= start month
 * - One-time (or non-recurring): contributes full amount ONLY in its transaction month
 */
export function getNormalizedMonthlyAmount(
  tx: BudgetTransaction,
  targetMonth: string,
  targetCurrency: CurrencyCode,
  fxRates?: Record<string, number>
): { amount: number; converted: boolean } {
  const base = safeFiniteNumber(tx.amountMajor, 0);
  if (base <= 0) return { amount: 0, converted: true };

  const txMonth = (tx.date || '').slice(0, 7);
  if (!/^\d{4}-\d{2}$/.test(txMonth) || !/^\d{4}-\d{2}$/.test(targetMonth)) {
    return { amount: 0, converted: true };
  }

  let periodAmount = 0;
  if (!tx.isRecurring || tx.frequency === 'one-time') {
    periodAmount = txMonth === targetMonth ? base : 0;
  } else {
    if (txMonth > targetMonth) {
      periodAmount = 0;
    } else if (tx.frequency === 'weekly') {
      periodAmount = (base * 52) / 12;
    } else if (tx.frequency === 'yearly') {
      periodAmount = base / 12;
    } else {
      periodAmount = base;
    }
  }

  if (periodAmount === 0) return { amount: 0, converted: true };

  if (tx.currency === targetCurrency) {
    return { amount: periodAmount, converted: true };
  }

  if (fxRates && fxRates[tx.currency] && fxRates[targetCurrency]) {
    try {
      const converted = convertMoney(createMoney(periodAmount, tx.currency), targetCurrency, {
        rates: fxRates,
      });
      return { amount: toMajor(converted), converted: true };
    } catch {
      return { amount: 0, converted: false };
    }
  }

  return { amount: 0, converted: false };
}

export function roundMoneyMajor(val: number): number {
  const safe = safeFiniteNumber(val, 0);
  return Math.round(safe * 100) / 100;
}

export function computeMonthlyBudgetSummary(
  state: BudgetStoreState,
  targetMonth: string = state.selectedMonth,
  fxRates?: Record<string, number>
): MonthlyBudgetSummary {
  let totalMonthlyIncome = 0;
  let totalLivingExpenses = 0;
  let totalSavingsAllocated = 0;
  let unconvertedForeignCount = 0;

  const spentByCategory: Record<string, number> = {};
  for (const cat of BUDGET_EXPENSE_CATEGORIES) {
    spentByCategory[cat] = 0;
  }

  for (const tx of state.transactions) {
    const { amount, converted } = getNormalizedMonthlyAmount(tx, targetMonth, state.currency, fxRates);
    if (!converted) {
      unconvertedForeignCount++;
      continue;
    }
    if (amount <= 0) continue;

    if (tx.type === 'income') {
      totalMonthlyIncome += amount;
    } else {
      const cat = BUDGET_EXPENSE_CATEGORIES.includes(tx.category as BudgetExpenseCategory)
        ? (tx.category as BudgetExpenseCategory)
        : 'other';
      spentByCategory[cat] = (spentByCategory[cat] || 0) + amount;
      if (cat === 'savings') {
        totalSavingsAllocated += amount;
      } else {
        totalLivingExpenses += amount;
      }
    }
  }

  const totalOutflows = totalLivingExpenses + totalSavingsAllocated;
  const remainingBalance = totalMonthlyIncome - totalOutflows;
  // Monthly savings counts dedicated savings allocations plus unallocated cash surplus, floored at 0
  // and capped against true net excess over consumption expenses so deficit months never show inflated savings.
  const netExcessOverLiving = Math.max(0, totalMonthlyIncome - totalLivingExpenses);
  const monthlySavings = totalMonthlyIncome > 0
    ? Math.min(netExcessOverLiving, totalSavingsAllocated + Math.max(0, remainingBalance))
    : 0;

  const savingsRatePct =
    totalMonthlyIncome > 0
      ? Math.max(0, Math.round((monthlySavings / totalMonthlyIncome) * 1000) / 10)
      : 0;

  const categorySummaries: CategoryBudgetSummary[] = [];
  let totalBudgeted = 0;
  let totalSpentInBudgeted = 0;

  for (const cat of BUDGET_EXPENSE_CATEGORIES) {
    const budgetAmount = roundMoneyMajor(safeFiniteNumber(state.categoryBudgets[cat], 0));
    const actualSpent = roundMoneyMajor(spentByCategory[cat] || 0);

    if (budgetAmount <= 0 && actualSpent <= 0) continue;

    if (budgetAmount > 0) {
      totalBudgeted += budgetAmount;
      totalSpentInBudgeted += actualSpent;
    }

    const utilizationPct =
      budgetAmount > 0 ? Math.round((actualSpent / budgetAmount) * 1000) / 10 : actualSpent > 0 ? 100 : 0;
    const remainingBudget = roundMoneyMajor(budgetAmount - actualSpent);

    let status: BudgetCategoryStatus = 'unbudgeted';
    if (budgetAmount > 0) {
      if (actualSpent > budgetAmount) {
        status = 'over';
      } else if (utilizationPct >= 80) {
        status = 'approaching';
      } else {
        status = 'under';
      }
    }

    categorySummaries.push({
      category: cat,
      budgetAmount,
      actualSpent,
      remainingBudget,
      utilizationPct,
      status,
    });
  }

  categorySummaries.sort((a, b) => b.actualSpent - a.actualSpent || b.budgetAmount - a.budgetAmount);

  const overallBudgetUtilizationPct =
    totalBudgeted > 0 ? Math.round((totalSpentInBudgeted / totalBudgeted) * 1000) / 10 : 0;

  return {
    month: targetMonth,
    currency: state.currency,
    totalMonthlyIncome: roundMoneyMajor(totalMonthlyIncome),
    totalLivingExpenses: roundMoneyMajor(totalLivingExpenses),
    totalSavingsAllocated: roundMoneyMajor(totalSavingsAllocated),
    totalOutflows: roundMoneyMajor(totalOutflows),
    remainingBalance: roundMoneyMajor(remainingBalance),
    monthlySavings: roundMoneyMajor(monthlySavings),
    savingsRatePct,
    totalBudgeted: roundMoneyMajor(totalBudgeted),
    totalSpentInBudgeted: roundMoneyMajor(totalSpentInBudgeted),
    overallBudgetUtilizationPct,
    categorySummaries,
    overspentCategories: categorySummaries.filter((c) => c.status === 'over'),
    approachingCategories: categorySummaries.filter((c) => c.status === 'approaching'),
    unconvertedForeignCount,
  };
}

export function computeBudgetRangeReport(
  state: BudgetStoreState,
  startMonth: string,
  endMonth: string,
  fxRates?: Record<string, number>
): BudgetRangeReport {
  const months = listMonthsInRange(startMonth, endMonth);
  const effectiveMonths = months.length > 0 ? months : [state.selectedMonth];

  const trends: MonthlyTrendPoint[] = [];
  const categoryAgg: Record<string, number> = {};
  let totalIncome = 0;
  let totalExpenses = 0;
  let totalSavings = 0;

  for (const m of effectiveMonths) {
    const summary = computeMonthlyBudgetSummary(state, m, fxRates);
    totalIncome += summary.totalMonthlyIncome;
    totalExpenses += summary.totalLivingExpenses;
    totalSavings += summary.monthlySavings;

    trends.push({
      month: m,
      income: summary.totalMonthlyIncome,
      expenses: summary.totalLivingExpenses,
      savingsAllocated: summary.totalSavingsAllocated,
      savings: summary.monthlySavings,
      netCashFlow: summary.remainingBalance,
      savingsRatePct: summary.savingsRatePct,
    });

    for (const cs of summary.categorySummaries) {
      categoryAgg[cs.category] = (categoryAgg[cs.category] || 0) + cs.actualSpent;
    }
  }

  const totalSpentAllCats = Object.values(categoryAgg).reduce((a, b) => a + b, 0);
  const categoryTotals = Object.entries(categoryAgg)
    .map(([category, totalSpent]) => ({
      category: category as BudgetExpenseCategory,
      totalSpent: roundMoneyMajor(totalSpent),
      shareOfExpensesPct:
        totalSpentAllCats > 0 ? Math.round((totalSpent / totalSpentAllCats) * 1000) / 10 : 0,
    }))
    .sort((a, b) => b.totalSpent - a.totalSpent);

  const count = effectiveMonths.length;
  const averageSavingsRatePct =
    totalIncome > 0 ? Math.round((totalSavings / totalIncome) * 1000) / 10 : 0;

  let monthOverMonth: BudgetRangeReport['monthOverMonth'] = null;
  if (trends.length >= 2) {
    const cur = trends[trends.length - 1];
    const prev = trends[trends.length - 2];
    monthOverMonth = {
      currentMonth: cur.month,
      previousMonth: prev.month,
      incomeDelta: roundMoneyMajor(cur.income - prev.income),
      expensesDelta: roundMoneyMajor(cur.expenses - prev.expenses),
      savingsDelta: roundMoneyMajor(cur.savings - prev.savings),
    };
  }

  return {
    startMonth: effectiveMonths[0],
    endMonth: effectiveMonths[effectiveMonths.length - 1],
    currency: state.currency,
    monthsCount: count,
    totalIncome: roundMoneyMajor(totalIncome),
    totalExpenses: roundMoneyMajor(totalExpenses),
    totalSavings: roundMoneyMajor(totalSavings),
    averageMonthlyIncome: roundMoneyMajor(totalIncome / count),
    averageMonthlyExpenses: roundMoneyMajor(totalExpenses / count),
    averageSavingsRatePct,
    trends,
    categoryTotals,
    monthOverMonth,
  };
}

/**
 * Neutralizes CSV formula-injection prefixes (=, +, -, @, tab, cr) per OWASP CSV guidelines.
 */
function sanitizeCsvCell(val: string | number): string {
  const str = String(val ?? '');
  const trimmed = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  const escaped = trimmed.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function exportBudgetTransactionsToCsv(state: BudgetStoreState): string {
  const header = [
    'ID',
    'Date',
    'Type',
    'Category',
    'Frequency',
    'Recurring',
    'Amount',
    'Currency',
    'Description',
  ].join(',');

  const rows = state.transactions.map((tx) =>
    [
      sanitizeCsvCell(tx.id),
      sanitizeCsvCell(tx.date),
      sanitizeCsvCell(tx.type),
      sanitizeCsvCell(tx.category),
      sanitizeCsvCell(tx.frequency),
      sanitizeCsvCell(tx.isRecurring ? 'Yes' : 'No'),
      sanitizeCsvCell(tx.amountMajor.toFixed(2)),
      sanitizeCsvCell(tx.currency),
      sanitizeCsvCell(tx.description),
    ].join(',')
  );

  return [header, ...rows].join('\n');
}

export function exportBudgetJson(state: BudgetStoreState): string {
  return JSON.stringify(state, null, 2);
}

export function parseAndValidateBudgetImport(
  rawJson: string
): { valid: true; state: BudgetStoreState } | { valid: false; error: string } {
  try {
    const parsed = JSON.parse(rawJson);
    const result = BudgetStoreSchema.safeParse(parsed);
    if (!result.success) {
      return { valid: false, error: 'INVALID_SCHEMA' };
    }
    const cleanBudgets: Partial<Record<BudgetExpenseCategory, number>> = {};
    for (const cat of BUDGET_EXPENSE_CATEGORIES) {
      const val = result.data.categoryBudgets[cat];
      if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
        cleanBudgets[cat] = roundMoneyMajor(val);
      }
    }
    return {
      valid: true,
      state: {
        schemaVersion: BUDGET_SCHEMA_VERSION,
        currency: result.data.currency,
        selectedMonth: result.data.selectedMonth,
        transactions: result.data.transactions.map((tx) => ({
          ...tx,
          amountMajor: roundMoneyMajor(tx.amountMajor),
        })),
        categoryBudgets: cleanBudgets,
        updatedAt: new Date().toISOString(),
      },
    };
  } catch {
    return { valid: false, error: 'INVALID_JSON' };
  }
}

export interface StorageLoadResult<T> {
  data: T;
  storageAvailable: boolean;
  recoveredFromCorruption: boolean;
}

export function isLocalStorageAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const probeKey = '__livworthy_storage_probe__';
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
    return true;
  } catch {
    return false;
  }
}

export function loadBudgetStore(fallbackCurrency: CurrencyCode = 'USD'): StorageLoadResult<BudgetStoreState> {
  if (typeof window === 'undefined') {
    return {
      data: createEmptyBudgetStore(fallbackCurrency),
      storageAvailable: false,
      recoveredFromCorruption: false,
    };
  }

  const available = isLocalStorageAvailable();
  if (!available) {
    return {
      data: createEmptyBudgetStore(fallbackCurrency),
      storageAvailable: false,
      recoveredFromCorruption: false,
    };
  }

  try {
    const raw = window.localStorage.getItem(BUDGET_STORAGE_KEY);
    if (!raw) {
      return {
        data: createEmptyBudgetStore(fallbackCurrency),
        storageAvailable: true,
        recoveredFromCorruption: false,
      };
    }
    const parsed = parseAndValidateBudgetImport(raw);
    if (parsed.valid) {
      return {
        data: parsed.state,
        storageAvailable: true,
        recoveredFromCorruption: false,
      };
    }
    return {
      data: createEmptyBudgetStore(fallbackCurrency),
      storageAvailable: true,
      recoveredFromCorruption: true,
    };
  } catch {
    return {
      data: createEmptyBudgetStore(fallbackCurrency),
      storageAvailable: false,
      recoveredFromCorruption: false,
    };
  }
}

export function saveBudgetStore(state: BudgetStoreState): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const payload: BudgetStoreState = {
      ...state,
      schemaVersion: BUDGET_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function clearBudgetStore(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.removeItem(BUDGET_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
