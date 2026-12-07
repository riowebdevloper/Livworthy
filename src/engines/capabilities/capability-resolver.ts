import { CITIES, COUNTRIES } from '../../data/locations';
import { CITY_COL_BENCHMARKS } from '../../data/city-benchmarks';
import { LATEST_STATUTORY_TAX_YEAR, TaxRegistry, TaxVerificationStatus } from '../tax/tax-registry';

export interface CountryCapability {
  countryId: string;
  countryName: string;
  commercialPriority: 'A' | 'B' | 'C';
  verificationStatus: TaxVerificationStatus;

  // Real executable capabilities
  hasDedicatedTaxAdapter: boolean;
  supportsTaxCalculation: boolean;
  supportsCOL: boolean;
  supportsSalaryWorth: boolean;
  supportsSalaryNeeded: boolean;
  supportsComparison: boolean;
  supportsJobOffers: boolean;
  supportsRelocation: boolean;

  taxYear?: number;
  taxRuleVersion?: string;
  evidenceAvailable: boolean;

  limitations: string[];
}

export class CapabilityResolver {
  // The canonical list of supported adapters is owned by TaxRegistry — do NOT duplicate it here.
  // Call TaxRegistry.supportsTaxCalculation(countryId) for authoritative adapter presence checks.

  private static readonly PRIORITY_A_COUNTRIES = new Set<string>([
    'US', 'GB', 'CA', 'AU', 'DE', 'FR', 'NL', 'CH', 'IE', 'AE', 'SG', 'NZ',
  ]);

  private static readonly PRIORITY_B_COUNTRIES = new Set<string>([
    'JP', 'KR', 'SA', 'QA', 'NO', 'SE', 'DK', 'FI', 'AT', 'BE', 'ES', 'IT', 'IL', 'HK', 'LU',
  ]);

  public static getPriority(countryId: string): 'A' | 'B' | 'C' {
    if (this.PRIORITY_A_COUNTRIES.has(countryId)) return 'A';
    if (this.PRIORITY_B_COUNTRIES.has(countryId)) return 'B';
    return 'C';
  }

  public static hasDedicatedTaxAdapter(countryId: string): boolean {
    // Derived from TaxRegistry — single source of truth
    return TaxRegistry.supportsTaxCalculation(countryId);
  }

  public static supportsTaxCalculation(countryId: string): boolean {
    return this.hasDedicatedTaxAdapter(countryId);
  }

  public static resolve(countryId: string, requestedTaxYear: number = LATEST_STATUTORY_TAX_YEAR): CountryCapability {
    const country = COUNTRIES[countryId];
    const countryName = country?.name || countryId;
    const priority = this.getPriority(countryId);
    const hasTaxAdapter = this.hasDedicatedTaxAdapter(countryId);
    const support = TaxRegistry.getCountrySupport(countryId);

    const limitations: string[] = [];

    let taxYear: number | undefined;
    let taxRuleVersion: string | undefined;

    if (hasTaxAdapter) {
      // Cap displayed taxYear to latest verified period; never claim support for unverified future years
      taxYear = Math.min(requestedTaxYear, LATEST_STATUTORY_TAX_YEAR);
      const isHistorical2024 = taxYear <= 2024;

      switch (countryId) {
        case 'US':
          taxRuleVersion = isHistorical2024 ? 'US-FED-NY-NYC-2024.1' : 'US-FED-NY-NYC-2026.2';
          limitations.push('Single filer standard deduction; state/local schedules for major metros incl. CA SDI, WA PFML + WA Cares, MA PFML, NY PFL (maximum employee withholding) and the NYC school tax credit. CA 2026 brackets and DC 2026 standard deduction were unpublished at audit date — latest published parameters used and documented.');
          break;
        case 'GB':
          taxRuleVersion = isHistorical2024 ? 'UK-HMRC-2024.2' : 'GB-HMRC-2026.2';
          limitations.push('England/Wales standard & Scottish progressive bands; personal allowance reduction over £100k.');
          break;
        case 'AE':
          taxRuleVersion = isHistorical2024 ? 'UAE-FTA-2024.1' : 'AE-FTA-2026.1';
          limitations.push('Statutory 0% employment income tax; corporate and excise taxes excluded from payroll.');
          break;
        case 'CA':
          taxRuleVersion = isHistorical2024 ? 'CRA-2024.2' : 'CA-CRA-ON-2026.2';
          limitations.push('Federal + Ontario/BC/Alberta provincial schedules with standard credits only (basic personal amount, Canada employment amount, base CPP/EI credits, enhanced CPP deduction); Ontario Health Premium, surtax, tax reduction and LIFT included.');
          break;
        case 'AU':
          taxRuleVersion = isHistorical2024 ? 'ATO-2024.3' : 'AU-ATO-2026.2';
          limitations.push('Resident scale for the financial year starting in the selected tax year (2026 = FY2026–27, 15% first band) plus LITO and Medicare levy; Medicare Levy Surcharge excluded (assumes appropriate private hospital cover), HELP/HECS excluded, employer super paid on top.');
          break;
        case 'DE':
          taxRuleVersion = isHistorical2024 ? 'BZSt-2024.2' : 'DE-BMF-2026.2';
          limitations.push('BMF Programmablaufplan wage tax, Steuerklasse I (single, childless, no church tax, non-Saxony, average Zusatzbeitrag), incl. Vorsorgepauschale, solidarity surcharge and statutory social contributions (KV, RV, AV, PV).');
          break;
        case 'SG':
          taxRuleVersion = isHistorical2024 ? 'IRAS-YA2024' : 'SG-IRAS-YA2026.2';
          limitations.push('Resident progressive tax schedule with Earned Income Relief. Default basis is Employment Pass expatriate (no CPF); the Citizen/PR toggle models employee CPF at 20% of Ordinary Wages up to the OW ceiling (age ≤55).');
          break;
        case 'QA':
          taxRuleVersion = isHistorical2024 ? 'GTA-2024.1' : 'QA-GTA-2026.1';
          limitations.push('Statutory 0% employment income tax for resident and foreign employees.');
          break;
        case 'SA':
          taxRuleVersion = isHistorical2024 ? 'GULF-2024.1' : 'SA-ZATCA-2026.1';
          limitations.push('Expatriate basis: 0% personal income tax and no employee GOSI contributions. Saudi nationals pay GOSI pension/unemployment contributions from salary (not modeled), so their take-home is materially lower.');
          break;
        case 'NZ':
          taxRuleVersion = isHistorical2024 ? 'IRD-2024.2' : 'NZ-IRD-2026.2';
          limitations.push('Post-July 2024 tax thresholds and ACC earners levy (2026/27: 1.75% incl. GST, max liable earnings NZ$156,641).');
          break;
        case 'FR':
          taxRuleVersion = isHistorical2024 ? 'DGFiP-2024.1' : 'FR-DGFIP-2026.1';
          limitations.push('DGFiP barème with quotient familial, plafonnement and décote, and statutory non-cadre URSSAF cotisations; cadre APEC and the CEHR high-income contribution are not modeled.');
          break;
        case 'ES':
          taxRuleVersion = isHistorical2024 ? 'AEAT-2024.1' : 'ES-AEAT-2026.1';
          limitations.push('State scale plus Madrid and Catalonia autonomous scales (other communities use the statutory art. 74 default scale); specific autonomous regional deductions are not modeled.');
          break;
        case 'NL':
          taxRuleVersion = isHistorical2024 ? 'Belastingdienst-2024.1' : 'NL-BELASTING-2026.2';
          limitations.push('2026 Box 1 brackets (35.75% / 37.56% / 49.50%), premies volksverzekeringen within bracket 1 only, algemene heffingskorting and arbeidskorting; 30% ruling (expatregeling) applied only when the opt-in toggle is selected.');
          break;
        case 'FI':
          taxRuleVersion = 'FI-VERO-2026.1';
          limitations.push('2026 schedule only: state scale (Act 1140/2025), municipal tax for 30 verified municipalities (Helsinki default), church tax only when the opt-in toggle is selected, TyEL 7.30% and unemployment 0.89% employee contributions.');
          break;
        case 'JP':
          taxRuleVersion = 'JP-NTA-2026.1';
          limitations.push('2026 schedule only: assessed-tax model (reformed employment/basic deductions, No.2260 scale + 2.1% reconstruction surtax, resident tax 10% billed on the modelled year, Kyokai Kenpo Tokyo health rates on official standard-remuneration grades; bonuses, spouse deductions and the income adjustment deduction are not modeled; long-term care premium applies only when the age 40–64 toggle is selected).');
          break;
        case 'KR':
          taxRuleVersion = 'KR-NTS-2026.1';
          limitations.push('2026 schedule only: assessed-tax (year-end settlement) model — §47 earned income deduction, §55 scale, §59 earned income credit with salary-banded caps, 10% local income tax, 2026 four-major-insurance employee shares (pension 4.75% with the mid-year cap change, health 3.595%, long-term care 13.14% of the health premium, employment 0.9%); non-taxable allowances and elective deductions/credits are not modeled.');
          break;
        case 'IE':
          taxRuleVersion = isHistorical2024 ? 'Revenue-2024.1' : 'IE-REVENUE-2026.2';
          limitations.push('Single filer standard rate band, personal tax credits, 2026 USC bands, and PRSI Class A (4.20% Jan–Sep 2026, 4.35% from October, blended for annual salary).');
          break;
        case 'CH':
          taxRuleVersion = isHistorical2024 ? 'ESTV-2024.1' : 'CH-ESTV-ZH-2026.2';
          limitations.push('Zurich city model: ESTV federal Grundtarif 2026 + Kanton Zürich Grundtarif × 214% (canton 95% + city 119%, excl. church tax), standard deductions, BVG minimum age 35–44; NBU excluded. Other cantons are flat-rate estimates.');
          break;
      }
    } else {
      taxRuleVersion = 'UNSUPPORTED-JURISDICTION';
      limitations.push(
        `Statutory tax schedules for ${countryName} are in verification. Dedicated executable tax adapter is not yet available; tax calculations return TAX_CALCULATION_UNAVAILABLE.`
      );
    }

    return {
      countryId,
      countryName,
      commercialPriority: priority,
      verificationStatus: hasTaxAdapter ? support.verificationStatus : 'UNSUPPORTED',
      hasDedicatedTaxAdapter: hasTaxAdapter,
      supportsTaxCalculation: hasTaxAdapter,
      supportsCOL: Object.values(CITIES).some((c) => c.countryId === countryId && CITY_COL_BENCHMARKS[c.id]), // only where a sourced city benchmark exists
      supportsSalaryWorth: true, // Evaluates living costs and disposable income (identifying pre-tax status if tax unavailable)
      supportsSalaryNeeded: hasTaxAdapter, // Accurate reverse-solving requires executable tax adapter
      supportsComparison: true, // Cross-city comparison with FX conversion
      supportsJobOffers: true,
      supportsRelocation: true,
      taxYear,
      taxRuleVersion,
      evidenceAvailable: hasTaxAdapter,
      limitations,
    };
  }

  public static getAllCapabilities(): CountryCapability[] {
    return Object.keys(COUNTRIES).map((id) => this.resolve(id));
  }
}
