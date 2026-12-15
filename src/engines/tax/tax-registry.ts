import { createMoney } from '../../lib/money';
import { LATEST_VERIFIED_TAX_YEAR } from '../../lib/tax-year-policy';
import { Money } from '../../types/money';
import { TaxProfile, TaxResult } from '../../types/tax';
import { AustraliaTaxAdapter } from './au/au-adapter';
import { CanadaTaxAdapter } from './ca/ca-adapter';
import { SwitzerlandTaxAdapter } from './ch/ch-adapter';
import { GermanyTaxAdapter } from './de/de-adapter';
import { SpainTaxAdapter } from './es/es-adapter';
import { FinlandTaxAdapter } from './fi/fi-adapter';
import { FranceTaxAdapter } from './fr/fr-adapter';
import { IrelandTaxAdapter } from './ie/ie-adapter';
import { IndiaTaxAdapter } from './in/in-adapter';
import { JapanTaxAdapter } from './jp/jp-adapter';
import { SouthKoreaTaxAdapter } from './kr/kr-adapter';
import { NetherlandsTaxAdapter } from './nl/nl-adapter';
import { NewZealandTaxAdapter } from './nz/nz-adapter';
import { QatarTaxAdapter } from './qa/qa-adapter';
import { SaudiTaxAdapter } from './sa/sa-adapter';
import { SingaporeTaxAdapter } from './sg/sg-adapter';
import { TaxAdapter, TaxContext } from './tax-adapter';
import { UaeTaxAdapter } from './uae/uae-adapter';
import { UkTaxAdapter } from './uk/uk-adapter';
import { FallbackUnsupportedTaxAdapter } from './unsupported/unsupported-adapter';
import { UsTaxAdapter } from './us/us-adapter';

/**
 * The most recent tax year for which verified statutory rules exist across all adapters.
 * Any request for a year beyond this MUST return TAX_CALCULATION_UNAVAILABLE — never silently
 * calculate using the latest known rules without disclosure.
 */
export const LATEST_STATUTORY_TAX_YEAR = LATEST_VERIFIED_TAX_YEAR;

export type TaxVerificationStatus = 'VERIFIED' | 'LIMITED' | 'PROVISIONAL' | 'UNSUPPORTED';

export interface TaxCountrySupport {
  countryId: string;
  name: string;
  verificationStatus: TaxVerificationStatus;
  isStatutorilyVerified: boolean;
  isSupported: boolean;
  notes: string;
}

export class TaxRegistry {
  private static readonly COUNTRY_METADATA: Record<
    string,
    { name: string; status: TaxVerificationStatus; notes: string }
  > = {
    // 15 VERIFIED ADAPTERS (Supported by executable golden-vector test suites)
    US: {
      name: 'United States',
      status: 'VERIFIED',
      notes: 'IRS Rev. Proc. 2025-32 (2026) & Rev. Proc. 2023-34 (2024), SSA FICA ($184,500 base), and state/local schedules verified with golden vectors.',
    },
    GB: {
      name: 'United Kingdom',
      status: 'VERIFIED',
      notes: 'HMRC 2024/25 & 2026/27 PAYE, personal allowance taper, Scottish rates, and NI Class 1 verified with golden vectors.',
    },
    AE: {
      name: 'United Arab Emirates',
      status: 'VERIFIED',
      notes: 'Federal Tax Authority (FTA) 0% statutory employment income tax verified under Federal Decree-Law No. 47/2022.',
    },
    CA: {
      name: 'Canada',
      status: 'VERIFIED',
      notes: 'CRA 2024 & 2026 statutory model verified with golden vectors: federal brackets (14% first rate in 2026 per Bill C-4), basic personal amount with high-income phase-down, Canada employment amount, base CPP/EI non-refundable credits, enhanced CPP deduction, CPP1/CPP2 and EI caps, and Ontario (surtax, tax reduction, LIFT, Health Premium), BC (tax reduction) and Alberta (incl. 2026 8% first bracket) provincial schedules.',
    },
    AU: {
      name: 'Australia',
      status: 'VERIFIED',
      notes: 'ATO resident scale and Medicare levy verified with golden vectors. Tax-year convention: taxYear names the calendar year the Australian financial year starts (2026 = FY2026–27 with the legislated 15% first band; 2024 = FY2024–25 at 16%). LITO and Medicare low-income shade-in modelled; Medicare Levy Surcharge excluded (profile assumes appropriate private hospital cover); employer superannuation guarantee paid on top, never deducted.',
    },
    DE: {
      name: 'Germany',
      status: 'VERIFIED',
      notes: 'BMF Programmablaufplan wage-tax model (Steuerklasse I, single childless, no church tax, non-Saxony, statutory health insurance at average Zusatzbeitrag) verified with golden vectors: Arbeitnehmer-/Sonderausgaben-Pauschbetrag and Vorsorgepauschale deducted before the §32a tariff (2024 & 2026), solidarity surcharge with Freigrenze/Milderungszone, and social insurance contributions (KV/RV/AV/PV incl. childless care surcharge) at statutory ceilings.',
    },
    SG: {
      name: 'Singapore',
      status: 'VERIFIED',
      notes: 'IRAS YA 2024 & YA 2026 progressive resident tax schedules verified with golden vectors.',
    },
    QA: {
      name: 'Qatar',
      status: 'VERIFIED',
      notes: 'General Tax Authority (GTA) 0% statutory personal employment income tax verified under Law No. 24/2018.',
    },
    SA: {
      name: 'Saudi Arabia',
      status: 'VERIFIED',
      notes: 'ZATCA 0% statutory employment income tax for employees verified under Royal Decree No. M/1.',
    },
    NZ: {
      name: 'New Zealand',
      status: 'VERIFIED',
      notes: 'Inland Revenue (IRD) post-July 2024/2026 thresholds and ACC earner levy verified with golden vectors.',
    },
    FR: {
      name: 'France',
      status: 'VERIFIED',
      notes: 'DGFiP barème with quotient familial (parts by household composition, plafonnement per half-part, décote single/joint) and statutory URSSAF cotisations (CSG/CRDS, vieillesse, Agirc-Arrco, CET) verified against service-public.gouv.fr worked examples; cadre-specific APEC and the CEHR high-income contribution are not modeled.',
    },
    ES: {
      name: 'Spain',
      status: 'VERIFIED',
      notes: 'IRPF state scale (art. 63) plus autonomous scales for Madrid and Catalonia (other communities use the statutory art. 74 default scale), per-scale personal minimum, art. 20 work-income reduction, TGSS contributions with MEI and the cuota de solidaridad, and 12/14 pagas — verified against independent worked examples computed from the AEAT Manual práctico scales; community-specific deductions are not modeled.',
    },

    FI: {
      name: 'Finland',
      status: 'VERIFIED',
      notes: 'Vero 2026 statutory model verified with golden vectors: state earned-income scale (Act 1140/2025), municipal tax for 30 municipalities (Vero decision VH/6585/00.01.00/2025, Helsinki 5.30% default), opt-in church tax at parish rates, työtulovähennys work income credit with state-first spill, perusvähennys basic deduction, TyEL 7.30% and unemployment 0.89% employee contributions, health insurance contributions and the YLE tax. Reproduces Vero\'s published EUR 60,000 Helsinki worked example to the cent. 2026 schedule only.',
    },

    JP: {
      name: 'Japan',
      status: 'VERIFIED',
      notes: 'NTA 2026 (令和8年分) statutory model verified against published worked examples at component level: reformed employment income deduction (¥740,000 minimum) and basic deduction (up to ¥1,040,000) from the FY2026 年収の壁 reform, No.2260 progressive scale plus the 2.1% reconstruction surtax, resident tax at 10% with the ¥430,000 resident basic deduction, adjustment credit and ¥5,000 per-capita/forest levy, and social insurance on the official standard-remuneration grade tables (Kyokai Kenpo Tokyo health 9.85%, childcare support levy 0.23%, employees\u2019 pension 18.3%, employment insurance 0.5% employee). 2026 schedule only.',
    },
    KR: {
      name: 'South Korea',
      status: 'VERIFIED',
      notes: 'NTS 2026 statutory model verified against NTS guidance and published 2026 payroll figures: earned income deduction (§47, cap KRW 20,000,000), basic deduction KRW 1,500,000, full deduction of pension (연금보험료공제) and health/long-term-care/employment premiums (특별소득공제), §55 progressive scale, the §59 earned income tax credit with its salary-banded caps, 10% local income tax, and the 2026 four-major-insurance employee shares (pension 4.75% under the reform\u2019s first step, health 3.595%, long-term care 13.14% of the health premium, employment 0.9%). 2026 schedule only.',
    },

    // 3 LIMITED ADAPTERS (Executable dedicated adapters with documented scope limitations)
    NL: {
      name: 'Netherlands',
      status: 'LIMITED',
      notes: 'Box 1 progressive scale and basic tax credits; 30% ruling (expatregeling) modeled as an opt-in toggle with salary norm and WNT cap; complex asset boxes not modeled.',
    },
    CH: {
      name: 'Switzerland',
      status: 'LIMITED',
      notes: 'Federal direct tax and standard Zurich/Geneva cantonal/communal simplified tax multipliers.',
    },
    IE: {
      name: 'Ireland',
      status: 'LIMITED',
      notes: 'Revenue standard rate band (2024 €42k / 2026 €44k), personal tax credits, USC, and PRSI Class A for single filer.',
    },

    // COMMERCIAL MARKETS WITHOUT EXECUTABLE ADAPTER (Return TAX_CALCULATION_UNAVAILABLE)
    NO: {
      name: 'Norway',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    SE: {
      name: 'Sweden',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    DK: {
      name: 'Denmark',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    AT: {
      name: 'Austria',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    BE: {
      name: 'Belgium',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    IT: {
      name: 'Italy',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    IL: {
      name: 'Israel',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    HK: {
      name: 'Hong Kong',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    LU: {
      name: 'Luxembourg',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    IN: {
      name: 'India',
      status: 'VERIFIED',
      notes: 'Section 115BAC new regime, Finance Act 2025 slabs (FY 2025-26): Rs 75,000 standard deduction, s.87A rebate to Rs 12 lakh taxable with marginal relief, surcharge capped at 25%, 4% health & education cess, s.288B rounding. Verified against audited guide figures (Rs 25 lakh -> Rs 3,19,800 tax; Rs 15 lakh -> Rs 97,500). Employee PF and state professional tax depend on salary structure/state and are not deducted. 2026 schedule only.',
    },
    BR: {
      name: 'Brazil',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    MX: {
      name: 'Mexico',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    ID: {
      name: 'Indonesia',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    MY: {
      name: 'Malaysia',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    PH: {
      name: 'Philippines',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    ZA: {
      name: 'South Africa',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    PL: {
      name: 'Poland',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    PT: {
      name: 'Portugal',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    CZ: {
      name: 'Czechia',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    TH: {
      name: 'Thailand',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
    VN: {
      name: 'Vietnam',
      status: 'UNSUPPORTED',
      notes: 'Living-cost benchmarks published; take-home pay is shown only where LivWorthy has modelled verified tax tables for the country.',
    },
  };

  private static adapters: TaxAdapter[] = [
    new UsTaxAdapter(),
    new UkTaxAdapter(),
    new UaeTaxAdapter(),
    new CanadaTaxAdapter(),
    new AustraliaTaxAdapter(),
    new GermanyTaxAdapter(),
    new FranceTaxAdapter(),
    new SpainTaxAdapter(),
    new FinlandTaxAdapter(),
    new NetherlandsTaxAdapter(),
    new IrelandTaxAdapter(),
    new SwitzerlandTaxAdapter(),
    new SaudiTaxAdapter(),
    new SingaporeTaxAdapter(),
    new QatarTaxAdapter(),
    new NewZealandTaxAdapter(),
    new JapanTaxAdapter(),
    new SouthKoreaTaxAdapter(),
    new IndiaTaxAdapter(),
  ];

  /**
   * Explicit executable schedule coverage. Adapter implementations intentionally support
   * only these tax-year inputs; arbitrary older years must never collapse to 2024 rules.
   */
  private static readonly TAX_YEAR_COVERAGE: Record<string, readonly number[]> = {
    US: [2024, 2025, 2026],
    GB: [2024, 2026],
    AE: [2024, 2026],
    CA: [2024, 2026],
    AU: [2024, 2026],
    DE: [2024, 2026],
    SG: [2024, 2026],
    QA: [2024, 2026],
    SA: [2024, 2026],
    NZ: [2024, 2026],
    FR: [2024, 2026],
    NL: [2024, 2026],
    CH: [2024, 2026],
    IE: [2024, 2026],
    ES: [2024, 2026],
    FI: [2026],
    JP: [2026],
    KR: [2026],
    IN: [2026],
  };

  private static fallbackAdapter = new FallbackUnsupportedTaxAdapter();

  public static getSupportedCountryIds(): string[] {
    return Object.keys(this.COUNTRY_METADATA).filter((id) => this.supportsTaxCalculation(id));
  }

  public static getCommercialMarketIds(): string[] {
    return Object.keys(this.COUNTRY_METADATA);
  }

  public static getLoadedAdapterCount(): number {
    return this.adapters.length;
  }

  public static getCountryStatus(countryId: string): TaxVerificationStatus {
    const hasAdapter = this.supportsTaxCalculation(countryId);
    if (!hasAdapter) return 'UNSUPPORTED';
    return this.COUNTRY_METADATA[countryId]?.status || 'UNSUPPORTED';
  }

  public static supportsTaxCalculation(countryId: string): boolean {
    return this.adapters.some((a) => a.supports({ countryId }));
  }

  public static getSupportedTaxYears(countryId: string): number[] {
    if (!this.supportsTaxCalculation(countryId)) return [];
    return [...(this.TAX_YEAR_COVERAGE[countryId] || [])];
  }

  public static supportsTaxYear(countryId: string, taxYear: number): boolean {
    return this.getSupportedTaxYears(countryId).includes(taxYear);
  }

  public static isStatutorilyVerified(countryId: string): boolean {
    return this.getCountryStatus(countryId) === 'VERIFIED';
  }

  public static isSupported(countryId: string): boolean {
    return this.supportsTaxCalculation(countryId);
  }

  public static getCountrySupport(countryId: string): TaxCountrySupport {
    const meta = this.COUNTRY_METADATA[countryId];
    const hasAdapter = this.supportsTaxCalculation(countryId);
    const status: TaxVerificationStatus = hasAdapter
      ? meta?.status || 'UNSUPPORTED'
      : 'UNSUPPORTED';

    return {
      countryId,
      name: meta?.name || countryId,
      verificationStatus: status,
      isStatutorilyVerified: status === 'VERIFIED',
      isSupported: hasAdapter,
      notes: hasAdapter
        ? meta?.notes || 'Statutory adapter registered.'
        : `LivWorthy publishes take-home pay only where verified tax tables are modelled; for ${meta?.name || countryId} we show living costs and gross salary.`,
    };
  }

  public static getAdapter(context: TaxContext): TaxAdapter {
    const adapter = this.adapters.find((a) => a.supports(context));
    if (!adapter) {
      return this.fallbackAdapter;
    }
    return adapter;
  }

  public static calculate(
    grossCompensation: Money,
    profile: TaxProfile,
    context: TaxContext
  ): TaxResult {
    // Year-gate: execute only explicitly implemented country/year schedules.
    // Future years and arbitrary historical years are unavailable rather than coerced.
    const requestedYear = profile.taxYear || context.taxYear || LATEST_STATUTORY_TAX_YEAR;
    const countryId = context.countryId || 'UNKNOWN';
    const isFutureYear = requestedYear > LATEST_STATUTORY_TAX_YEAR;
    const hasExplicitCoverage = this.supportsTaxYear(countryId, requestedYear);

    if (isFutureYear || !hasExplicitCoverage) {
      const currency = grossCompensation.currency;
      const zero = createMoney(0, currency);
      const supportedYears = this.getSupportedTaxYears(countryId);
      const reason = isFutureYear
        ? `Tax year ${requestedYear} tables are not published yet; the latest verified year is ${LATEST_STATUTORY_TAX_YEAR}.`
        : `LivWorthy models verified ${LATEST_STATUTORY_TAX_YEAR} tax tables for the countries it covers; ${countryId} take-home pay is not shown.`;

      return {
        status: 'TAX_CALCULATION_UNAVAILABLE',
        grossIncome: grossCompensation,
        taxableIncome: zero,
        deductions: zero,
        federalTax: zero,
        stateTax: zero,
        localTax: zero,
        socialContributions: zero,
        totalTax: zero,
        totalDeductionsAndTaxes: zero,
        netIncome: grossCompensation,
        monthlyNetIncome: createMoney(Math.round(grossCompensation.amountMinor / 12), currency),
        biweeklyNetIncome: createMoney(Math.round(grossCompensation.amountMinor / 26), currency),
        effectiveTaxRate: 0,
        marginalTaxRate: 0,
        components: [],
        taxRuleVersion: isFutureYear
          ? `FUTURE-YEAR-UNVERIFIED-${requestedYear}`
          : `TAX-YEAR-UNAVAILABLE-${countryId}-${requestedYear}`,
        evidenceSourceIds: [],
        warnings: [
          reason +
          ` The latest verified statutory year is ${LATEST_STATUTORY_TAX_YEAR}. LivWorthy only executes explicitly implemented and versioned schedules; it never substitutes another year's rates.`,
        ],
        unsupportedExplanation:
          reason +
          (supportedYears.length
            ? ` Available implemented years for ${countryId}: ${supportedYears.join(', ')}.`
            : ` No executable statutory tax schedule is currently available for ${countryId}.`),
      };
    }
    const adapter = this.getAdapter(context);
    return adapter.calculate(grossCompensation, profile, context);
  }
}
