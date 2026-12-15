import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, DollarSign, ShieldCheck, Sparkles, Building2, Loader2, AlertCircle, AlertTriangle } from 'lucide-react';
import { CITIES, COUNTRIES } from '../../data/locations';
import { calculateSalaryAfterTax } from '../../api/calculators';
import { createMoney, formatMoney, getDefaultSalaryForCurrency, toMajor } from '../../lib/money';
import { TaxResult, FilingStatus } from '../../types/tax';
import { CurrencyInput } from '../ui/CurrencyInput';
import { LATEST_VERIFIED_TAX_YEAR, TAX_YEAR_OPTIONS, isFutureUnverifiedTaxYear } from '../../lib/tax-year-policy';
import { useI18n } from '../../context/I18nContext';
import { ShareResultPanel } from './ShareResultPanel';
import { FI_MUNICIPALITIES } from '../../engines/tax/fi/fi-adapter';

interface SalaryAfterTaxViewProps {
  initialCityId?: string;
  onSwitchToSalaryWorthWithSalary: (salaryMajor: number, cityId?: string) => void;
  onOpenEvidence: () => void;
  onCalculationResult?: (result: TaxResult) => void;
}

export const SalaryAfterTaxView: React.FC<SalaryAfterTaxViewProps> = ({
  initialCityId,
  onSwitchToSalaryWorthWithSalary,
  onOpenEvidence,
  onCalculationResult,
}) => {
  const { dict, isRtl } = useI18n();
  const [selectedCityId, setSelectedCityId] = useState<string>(
    initialCityId && CITIES[initialCityId] ? initialCityId : 'nyc'
  );
  const [grossSalaryMajor, setGrossSalaryMajor] = useState<number>(() => {
    const loc = initialCityId && CITIES[initialCityId] ? CITIES[initialCityId] : CITIES.nyc;
    return getDefaultSalaryForCurrency(loc.currency);
  });
  const [filingStatus, setFilingStatus] = useState<FilingStatus>('single');
  const [thirtyPercentRuling, setThirtyPercentRuling] = useState<boolean>(false);
  const [pagas, setPagas] = useState<12 | 14>(12);
  const [municipalityId, setMunicipalityId] = useState<string>('helsinki');
  const [churchTax, setChurchTax] = useState<boolean>(false);
  const [singaporeCitizenPr, setSingaporeCitizenPr] = useState<boolean>(false);
  const [taxYear, setTaxYear] = useState<number>(LATEST_VERIFIED_TAX_YEAR);
  const [payFrequency, setPayFrequency] = useState<'annual' | 'monthly' | 'biweekly'>('annual');
  const [taxResult, setTaxResult] = useState<TaxResult | null>(null);
  const [verificationStatus, setVerificationStatus] = useState<string>('VERIFIED');
  const [isCalculating, setIsCalculating] = useState<boolean>(true);
  const [calcError, setCalcError] = useState<string | null>(null);

  useEffect(() => {
    if (initialCityId && CITIES[initialCityId] && initialCityId !== selectedCityId) {
      setSelectedCityId(initialCityId);
      const loc = CITIES[initialCityId];
      setGrossSalaryMajor(getDefaultSalaryForCurrency(loc.currency));
    }
  }, [initialCityId]);

  const city = CITIES[selectedCityId] || CITIES.nyc;
  const currency = city.currency;
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsCalculating(true);
    setCalcError(null);
    // Keep the previous result on screen while recalculating: the
    // result area must never vanish or jump (Nick, 15 Dec 2026).

    const timer = setTimeout(async () => {
      try {
        const response = await calculateSalaryAfterTax(
          {
            grossSalaryMinor: createMoney(grossSalaryMajor, currency).amountMinor,
            currency,
            countryId: city.countryId,
            regionId: city.regionId,
            cityId: city.id,
            taxJurisdictionId: city.taxJurisdictionId,
            filingStatus,
            dependentsCount: 0,
            taxYear,
            thirtyPercentRuling: city.countryId === 'NL' ? thirtyPercentRuling : undefined,
            pagas: city.countryId === 'ES' ? pagas : undefined,
            municipalityId: city.countryId === 'FI' ? municipalityId : undefined,
            churchTax: city.countryId === 'FI' ? churchTax : undefined,
            singaporeCitizenPr: city.countryId === 'SG' ? singaporeCitizenPr : undefined,
          },
          { signal: controller.signal }
        );

        if (response.success && response.data) {
          setTaxResult(response.data);
          setVerificationStatus(response.verificationStatus || 'VERIFIED');
          onCalculationResult?.(response.data);
        } else {
          setCalcError('Tax calculation failed. Please check inputs.');
        }
      } catch (err: any) {
        if (err.errorCode === 'REQUEST_CANCELLED') return;
        setCalcError(err.message || 'Tax engine service unavailable.');
      } finally {
        setIsCalculating(false);
      }
    }, 60);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [grossSalaryMajor, selectedCityId, filingStatus, taxYear, thirtyPercentRuling, pagas, municipalityId, churchTax, singaporeCitizenPr, currency, city, onCalculationResult]);

  const getFreqAmount = (annualMinor: number) => {
    if (payFrequency === 'monthly') return Math.round(annualMinor / 12);
    if (payFrequency === 'biweekly') return Math.round(annualMinor / 26);
    return annualMinor;
  };

  const netDisplay = taxResult
    ? formatMoney({
        amountMinor: getFreqAmount(taxResult.netIncome.amountMinor),
        currency,
      })
    : '$0';

  const grossDisplay = taxResult
    ? formatMoney({
        amountMinor: getFreqAmount(taxResult.grossIncome.amountMinor),
        currency,
      })
    : '$0';

  const isUnavailable = taxResult?.status === 'TAX_CALCULATION_UNAVAILABLE';

  const taxDisplay = taxResult
    ? formatMoney({
        amountMinor: getFreqAmount(taxResult.totalDeductionsAndTaxes.amountMinor),
        currency,
      })
    : '$0';

  return (
    <div id="salary-after-tax-view" className="space-y-8" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Input Header */}
      <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-8 shadow-xs relative">
        {isCalculating && (
          <div className="absolute top-4 right-4 flex items-center space-x-1.5 text-xs font-semibold text-[#0D524D] bg-[#DDF2EC] px-2.5 py-1 rounded-none">
            <Loader2 className="w-3 h-3 animate-spin" />
            <span>{dict.common.calculating}</span>
          </div>
        )}

        <div className="max-w-xl">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#167D75]">
              {dict.common.livingIntelligence}
            </span>
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-none uppercase tracking-wider ${
                isUnavailable
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : verificationStatus === 'VERIFIED'
                  ? 'bg-[#DDF2EC] text-[#0D625B]'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {isUnavailable ? 'UNDER VERIFICATION' : `${verificationStatus} ADAPTER`}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102A2E] mt-1 tracking-tight">
            {dict.salaryAfterTax.headline}
          </h2>
          <p className="text-xs sm:text-sm text-[#60706D] mt-1.5">
            {dict.salaryAfterTax.subheadline}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-[#F7F8F5]">
          <div className="sm:col-span-1">
            <CurrencyInput
              id="tax-gross-salary-input"
              label={dict.calculator.annualSalary}
              valueMajor={grossSalaryMajor}
              currency={currency}
              onChangeMajor={(val) => setGrossSalaryMajor(val)}
            />
          </div>

          <div>
            <label htmlFor="tax-location-select" className="block text-xs font-semibold text-[#102A2E] mb-1.5 uppercase tracking-wider">
              {dict.calculator.chooseCity}
            </label>
            <select
              id="tax-location-select"
              aria-label={dict.accessibility.locationJurisdictionAriaLabel}
              value={selectedCityId}
              onChange={(e) => {
                const nextCityId = e.target.value;
                const nextCity = CITIES[nextCityId] || CITIES.nyc;
                if (nextCity.currency !== currency) {
                  setGrossSalaryMajor(getDefaultSalaryForCurrency(nextCity.currency));
                }
                setSelectedCityId(nextCityId);
              }}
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
            <label htmlFor="tax-year-select" className="block text-xs font-semibold text-[#102A2E] mb-1.5 uppercase tracking-wider">
              {dict.calculator.taxYearLabel}
            </label>
            <select
              id="tax-year-select"
              aria-label={dict.accessibility.taxYearSelectAriaLabel}
              value={taxYear}
              onChange={(e) => setTaxYear(Number(e.target.value))}
              className="block w-full rounded-lg border border-[#DCE3E0] bg-[#FFFFFF] px-3 py-3 text-base font-bold text-[#102A2E] focus:border-[#167D75] focus:outline-hidden"
            >
              {TAX_YEAR_OPTIONS.map((year) => (
                <option key={year} value={year}>
                  {year}{isFutureUnverifiedTaxYear(year) ? ' — verification pending' : ''}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="tax-filing-status-select" className="block text-xs font-semibold text-[#102A2E] mb-1.5 uppercase tracking-wider">
              {dict.calculator.filingStatusLabel}
            </label>
            <select
              id="tax-filing-status-select"
              aria-label={dict.accessibility.filingStatusSelectAriaLabel}
              value={filingStatus}
              onChange={(e) => setFilingStatus(e.target.value as FilingStatus)}
              className="block w-full rounded-lg border border-[#DCE3E0] bg-[#FFFFFF] px-3 py-3 text-base font-bold text-[#102A2E] focus:border-[#167D75] focus:outline-hidden"
            >
              <option value="single">{dict.common.singleAdult}</option>
              <option value="married_filing_jointly">{dict.common.couple}</option>
              <option value="head_of_household">{dict.common.family}</option>
            </select>
          </div>
        </div>

        {/* Netherlands expatregeling (30% ruling) opt-in — NL locations only */}
        {city.countryId === 'NL' && (
          <div className="mt-6 pt-4 border-t border-[#F7F8F5]">
            <label htmlFor="thirty-percent-ruling-toggle" className="flex items-start space-x-3 cursor-pointer">
              <input
                id="thirty-percent-ruling-toggle"
                type="checkbox"
                checked={thirtyPercentRuling}
                onChange={(e) => setThirtyPercentRuling(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#DCE3E0] accent-[#167D75]"
              />
              <span>
                <span className="block text-xs font-semibold text-[#102A2E] uppercase tracking-wider">
                  {dict.calculator.thirtyPercentRulingLabel || '30% ruling (expat scheme)'}
                </span>
                <span className="block text-xs text-[#60706D] mt-0.5">
                  {dict.calculator.thirtyPercentRulingHelp ||
                    'I have a valid 30% ruling decision (beschikking) from the Dutch Belastingdienst'}
                </span>
              </span>
            </label>
          </div>
        )}

        {/* Singapore CPF basis — SG locations only. Default is the
            Employment Pass expatriate basis (no CPF); citizens/PRs pay
            mandatory employee CPF. */}
        {city.countryId === 'SG' && (
          <div className="mt-6 pt-4 border-t border-[#F7F8F5]">
            <label htmlFor="sg-cpf-toggle" className="flex items-start space-x-3 cursor-pointer">
              <input
                id="sg-cpf-toggle"
                type="checkbox"
                checked={singaporeCitizenPr}
                onChange={(e) => setSingaporeCitizenPr(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#DCE3E0] accent-[#167D75]"
              />
              <span>
                <span className="block text-xs font-semibold text-[#102A2E] uppercase tracking-wider">
                  Singapore Citizen / PR (CPF applies)
                </span>
                <span className="block text-xs text-[#60706D] mt-0.5">
                  I am a Singapore Citizen or Permanent Resident — deduct employee CPF
                  (20% of Ordinary Wages up to the ceiling, age 55 and below). Leave off
                  for the Employment Pass expatriate basis (no CPF).
                </span>
              </span>
            </label>
          </div>
        )}

        {/* Finland municipality + church tax — FI locations only. Finnish
            municipal tax is set by the home municipality (kunta), and
            church tax is levied only on members of the national churches. */}
        {city.countryId === 'FI' && (
          <div className="mt-6 pt-4 border-t border-[#F7F8F5]">
            <label
              htmlFor="fi-municipality-select"
              className="block text-xs font-semibold text-[#102A2E] uppercase tracking-wider"
            >
              {dict.calculator.municipalityLabel || 'Municipality (kunta)'}
            </label>
            <select
              id="fi-municipality-select"
              value={municipalityId}
              onChange={(e) => setMunicipalityId(e.target.value)}
              className="block w-full rounded-lg border border-[#DCE3E0] bg-[#FFFFFF] px-3 py-3 text-base font-bold text-[#102A2E] focus:border-[#167D75] focus:outline-hidden mt-2"
            >
              {FI_MUNICIPALITIES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} — {(m.municipalRate * 100).toFixed(2)}%
                </option>
              ))}
            </select>
            <label htmlFor="fi-church-tax-toggle" className="flex items-start space-x-3 cursor-pointer mt-4">
              <input
                id="fi-church-tax-toggle"
                type="checkbox"
                checked={churchTax}
                onChange={(e) => setChurchTax(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#DCE3E0] accent-[#167D75]"
              />
              <span>
                <span className="block text-xs font-semibold text-[#102A2E] uppercase tracking-wider">
                  {dict.calculator.churchTaxLabel || 'Church tax (kirkollisvero)'}
                </span>
                <span className="block text-xs text-[#60706D] mt-0.5">
                  {dict.calculator.churchTaxHelp ||
                    'I am a member of the Evangelical Lutheran or Orthodox church in Finland (church tax is levied on members only)'}
                </span>
              </span>
            </label>
          </div>
        )}

        {/* Spain pagas selector — ES locations only. Spanish contracts pay
            12 monthly payments or 14 (extra payments in summer and at
            Christmas); the annual tax is identical, only the per-payment
            take-home changes. */}
        {city.countryId === 'ES' && (
          <div className="mt-6 pt-4 border-t border-[#F7F8F5]">
            <span className="block text-xs font-semibold text-[#102A2E] uppercase tracking-wider">
              {dict.calculator.pagasLabel || 'Payments per year (pagas)'}
            </span>
            <div className="flex items-center space-x-1 bg-[#F7F8F5] p-1 rounded-lg border border-[#DCE3E0] mt-2 w-fit">
              {([12, 14] as const).map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => setPagas(count)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                    pagas === count ? 'bg-white text-[#102A2E] shadow-xs' : 'text-[#60706D] hover:text-[#102A2E]'
                  }`}
                >
                  {count} pagas
                </button>
              ))}
            </div>
            <span className="block text-xs text-[#60706D] mt-2">
              {dict.calculator.pagasHelp ||
                'With 14 pagas the same annual net is split into 14 payments (two extra payments, usually in June/July and December).'}
            </span>
            {taxResult?.netPerPayPeriod && (
              <span className="block text-sm font-semibold text-[#102A2E] mt-2">
                {(dict.calculator.pagasNetLabel || 'Take-home per payment') + ': '}
                {formatMoney(taxResult.netPerPayPeriod)}
              </span>
            )}
          </div>
        )}

        {/* Frequency Toggle */}
        <div className="mt-6 pt-4 border-t border-[#F7F8F5] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-1 bg-[#F7F8F5] p-1 rounded-lg border border-[#DCE3E0]">
            <span className="text-xs text-[#60706D] font-medium px-2">Show:</span>
            {(['annual', 'monthly', 'biweekly'] as const).map((freq) => (
              <button
                key={freq}
                type="button"
                onClick={() => setPayFrequency(freq)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                  payFrequency === freq
                    ? 'bg-[#102A2E] text-white'
                    : 'text-[#60706D] hover:text-[#102A2E]'
                }`}
              >
                {freq === 'annual' ? dict.common.annual : freq === 'monthly' ? dict.common.monthly : freq}
              </button>
            ))}
          </div>

          <button
            onClick={onOpenEvidence}
            className="text-xs text-[#167D75] font-semibold hover:underline flex items-center"
          >
            <ShieldCheck className="w-3.5 h-3.5 mr-1" /> {dict.common.evidence}
          </button>
        </div>
      </div>

      {/* Error state */}
      {calcError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 flex items-center space-x-2 text-xs">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{calcError}</span>
        </div>
      )}

      {/* Result Cards — space reserved from first paint so the page
          never shows an empty pale area or jumps (Nick, 15 Dec 2026) */}
      {!taxResult && !calcError && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" aria-hidden="true">
          {[dict.salaryAfterTax.netTakeHome, dict.results.taxesAndDeductions, dict.results.estimatedLivingCosts].map((label) => (
            <div key={label} className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-6 shadow-xs min-h-[168px]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#60706D]">{label}</span>
              <div className="mt-8 h-9 w-3/4 bg-[#DDF2EC] animate-pulse" />
              <div className="mt-3 h-3 w-1/2 bg-[#EEF2F0] animate-pulse" />
            </div>
          ))}
        </div>
      )}
      {taxResult && (isUnavailable ? (
        <div className="bg-[#FFFFFF] rounded-2xl border border-amber-200 p-4 sm:p-8 shadow-xs">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-3">
              <h3 className="font-bold text-lg text-[#102A2E]">
                Tax Year {taxYear} Schedules Under Verification for {city.name} ({city.countryId})
              </h3>
              <p className="text-xs sm:text-sm text-[#60706D] leading-relaxed">
                {taxResult.unsupportedExplanation ||
                  `Statutory personal income tax calculation for ${city.name} is currently undergoing institutional verification against official government revenue tables. In accordance with LivWorthy's Data Integrity Charter, we never substitute synthetic approximations or unverified formulas.`}
              </p>
              <div className="p-3 bg-[#F7F8F5] rounded-xl border border-[#DCE3E0] flex items-center justify-between">
                <span className="text-xs text-[#60706D]">{dict.calculator.annualSalary}:</span>
                <span className="text-sm font-bold text-[#102A2E] font-tabular">
                  {formatMoney({ amountMinor: Math.round(grossSalaryMajor * 100), currency })}/year
                </span>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onSwitchToSalaryWorthWithSalary(grossSalaryMajor, city.id)}
                  className="px-4 py-2.5 bg-[#102A2E] hover:bg-[#167D75] text-white text-xs font-bold rounded-xl transition-colors flex items-center space-x-1.5"
                >
                  <span>Evaluate Cost of Living in {city.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 transition-opacity duration-300 ${isCalculating ? 'opacity-70' : 'opacity-100'}`}>
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#60706D]">
                Spendable Cash
              </span>
              <h3 className="text-xl font-bold text-[#102A2E] mt-0.5">
                {dict.salaryAfterTax.netTakeHome}
              </h3>
              <p className="text-xs text-[#60706D] mt-1">
                {dict.salaryAfterTax.subheadline}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#F7F8F5]">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#167D75] font-tabular tabular-nums tracking-tight block break-words sm:whitespace-nowrap">
                {netDisplay}
              </span>
              <span className="text-xs text-[#60706D] block mt-1">
                Effective Take-Home Rate: {Math.round((1 - taxResult.effectiveTaxRate) * 1000) / 10}%
              </span>
            </div>
          </div>

          <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#60706D]">
                {dict.salaryAfterTax.totalDeductions}
              </span>
              <h3 className="text-xl font-bold text-[#102A2E] mt-0.5">
                {dict.results.taxesAndDeductions}
              </h3>
              <p className="text-xs text-[#60706D] mt-1">
                Combined income taxes, social security, and health contributions.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#F7F8F5]">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#60706D] font-tabular tabular-nums tracking-tight block break-words sm:whitespace-nowrap">
                {taxDisplay}
              </span>
              <span className="text-xs text-[#60706D] block mt-1">
                Effective Total Tax Rate: {Math.round(taxResult.effectiveTaxRate * 1000) / 10}%
              </span>
            </div>
          </div>

          <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#60706D]">
                {dict.results.summaryTitle}
              </span>
              <h3 className="text-xl font-bold text-[#102A2E] mt-0.5">
                {dict.results.estimatedLivingCosts}
              </h3>
              <p className="text-xs text-[#60706D] mt-1">
                See what remains after local housing, food, and living expenses in {city.name}.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#F7F8F5]">
              <button
                onClick={() => onSwitchToSalaryWorthWithSalary(grossSalaryMajor, city.id)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#102A2E] text-white text-xs font-bold hover:bg-[#167D75] flex items-center justify-center space-x-1.5 transition-colors"
              >
                <span>{dict.salaryNeeded.explorePlan}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Take-home share bar: animates on every result change */}
      {taxResult && !isUnavailable && (
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-6 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-[#60706D] mb-2">
            {dict.salaryAfterTax.netTakeHome} vs {dict.salaryAfterTax.totalDeductions}
          </p>
          <div className="flex w-full overflow-hidden rounded-md" style={{ height: 26 }} role="img" aria-label={`${dict.salaryAfterTax.netTakeHome} ${Math.round((1 - taxResult.effectiveTaxRate) * 1000) / 10}%, ${dict.salaryAfterTax.totalDeductions} ${Math.round(taxResult.effectiveTaxRate * 1000) / 10}%`}>
            <div className="bg-[#167D75]" style={{ width: `${(1 - taxResult.effectiveTaxRate) * 100}%`, transition: 'width .65s cubic-bezier(.22,.8,.32,1)' }} />
            <div className="bg-[#102A2E]" style={{ width: `${taxResult.effectiveTaxRate * 100}%`, transition: 'width .65s cubic-bezier(.22,.8,.32,1)' }} />
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs sm:text-sm text-[#334D4A]">
            <span><strong className="text-[#102A2E]">{netDisplay}</strong> {dict.salaryAfterTax.netTakeHome} · {Math.round((1 - taxResult.effectiveTaxRate) * 1000) / 10}%</span>
            <span><strong className="text-[#102A2E]">{taxDisplay}</strong> {dict.salaryAfterTax.totalDeductions} · {Math.round(taxResult.effectiveTaxRate * 1000) / 10}%</span>
          </div>
        </div>
      )}

      {/* Itemized Deductions Table */}
      {taxResult && !isUnavailable && (
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-[#F7F8F5]">
            <div>
              <h3 className="text-base font-bold text-[#102A2E]">{dict.salaryAfterTax.totalDeductions}</h3>
              <p className="text-xs text-[#60706D]">
                Rule Version: <span className="font-mono text-[#167D75] font-semibold">{taxResult.taxRuleVersion}</span>
              </p>
            </div>
            <span className="text-xs font-medium text-[#60706D]">
              Marginal Top Bracket: {Math.round(taxResult.marginalTaxRate * 100)}%
            </span>
          </div>

          <div className="divide-y divide-[#F7F8F5] mt-2 text-xs">
            {taxResult.components.map((c, idx) => (
              <div key={idx} className="py-2.5 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-[#102A2E]">{c.name}</span>
                  <span className="text-[11px] text-[#60706D] block">{c.authority} · {c.category}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-[#102A2E] font-tabular">
                    {formatMoney({
                      amountMinor: getFreqAmount(c.amount.amountMinor),
                      currency,
                    })}
                  </span>
                  <span className="text-[11px] text-[#60706D] block">
                    {Math.round(c.effectiveRate * 1000) / 10}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Share result + email capture */}
      {taxResult && !isUnavailable && (
        <ShareResultPanel
          toolLabel={dict.nav.tabSalaryAfterTax}
          cityName={city.name}
          cityId={city.id}
          headline={`${formatMoney(taxResult.monthlyNetIncome, { hideDecimals: true })}/mo net`}
          cardLines={[
            `${dict.results.annualGross}: ${formatMoney(taxResult.grossIncome, { hideDecimals: true })}/yr`,
            `${dict.results.annualTakeHome}: ${formatMoney(taxResult.netIncome, { hideDecimals: true })}/yr`,
            `${dict.results.effectiveTaxRate}: ${(taxResult.effectiveTaxRate * 100).toFixed(1)}%`,
          ]}
          shareText={`In ${city.name}, a gross salary of ${formatMoney(taxResult.grossIncome, { hideDecimals: true })} yields ${formatMoney(taxResult.netIncome, { hideDecimals: true })}/year net take-home pay. Calculated on LivWorthy:`}
          shareParams={{
            city: city.id,
            salary: String(grossSalaryMajor),
            takehome: String(Math.round(toMajor(taxResult.netIncome))),
          }}
        />
      )}
    </div>
  );
};
