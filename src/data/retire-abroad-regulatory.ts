/**
 * Verified official regulatory metadata registry for Retire Abroad Calculator.
 *
 * STRICT VERIFICATION POLICY:
 * - Every external URL cited here is an official government or statutory authority domain
 *   checked against LivWorthy's verified evidence sources or verified live HTTP responses.
 * - Unverified domains or unverified statutory facts are NEVER fabricated. When authoritative
 *   details or official URLs are not verified for a dimension or country, status is set to
 *   'unavailable' with explicit guidance for the user to verify with the relevant authority.
 */

export type RegulatoryVerificationStatus = 'verified' | 'unavailable';

export interface VerifiedRegulatoryDimension {
  status: RegulatoryVerificationStatus;
  summary: string;
  officialAuthorityName?: string;
  officialUrl?: string;
  lastVerifiedDate?: string;
}

export interface CountryRetirementRegulatoryProfile {
  countryId: string;
  countryName: string;
  lastReviewedDate: string;
  generalDisclaimer: string;
  taxAndForeignIncome: VerifiedRegulatoryDimension;
  pensionTreatment: VerifiedRegulatoryDimension;
  residencyAndVisa: VerifiedRegulatoryDimension;
  healthcareAndInsurance: VerifiedRegulatoryDimension;
}

export const UNAVAILABLE_REGULATORY_MESSAGE =
  'Information currently unavailable — please verify with the relevant government authority.';

function unavailableDimension(): VerifiedRegulatoryDimension {
  return {
    status: 'unavailable',
    summary: UNAVAILABLE_REGULATORY_MESSAGE,
  };
}

const VERIFIED_COUNTRY_PROFILES: Record<string, CountryRetirementRegulatoryProfile> = {
  US: {
    countryId: 'US',
    countryName: 'United States',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'Official primary-source portals for federal taxation and Social Security. State-level retirement and health rules vary by state.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'US citizens and tax residents report worldwide income to the IRS, including foreign pensions and investment income, subject to statutory deductions, brackets, and applicable tax treaties.',
      officialAuthorityName: 'Internal Revenue Service (IRS)',
      officialUrl: 'https://www.irs.gov/individuals/international-taxpayers/persons-employed-by-a-foreign-employer',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: {
      status: 'verified',
      summary:
        'Social Security contribution bases, COLA rules, and federal benefit administration are published by the Social Security Administration (SSA).',
      officialAuthorityName: 'Social Security Administration (SSA)',
      officialUrl: 'https://www.ssa.gov/oact/cola/cbb.html',
      lastVerifiedDate: '2026-12-01',
    },
    residencyAndVisa: unavailableDimension(),
    healthcareAndInsurance: unavailableDimension(),
  },
  GB: {
    countryId: 'GB',
    countryName: 'United Kingdom',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'Primary-source UK Government guidance via GOV.UK. Immigration routes and surcharge obligations depend on nationality and visa category.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'UK tax residents may owe tax on foreign income and overseas pensions via HMRC rules, with Double Taxation Agreement relief assessed per treaty.',
      officialAuthorityName: 'HM Revenue & Customs (GOV.UK)',
      officialUrl: 'https://www.gov.uk/tax-foreign-income',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: {
      status: 'verified',
      summary:
        'HMRC outlines reporting rules for overseas residents receiving UK-source income, property income, or pensions.',
      officialAuthorityName: 'GOV.UK — UK Income Living Abroad',
      officialUrl: 'https://www.gov.uk/tax-uk-income-live-abroad/rent',
      lastVerifiedDate: '2026-12-01',
    },
    residencyAndVisa: {
      status: 'verified',
      summary:
        'Long-stay visas and visitor permissions are administered by UK Visas and Immigration; standard visitors face strict stay limits and must check dedicated settlement or family routes.',
      officialAuthorityName: 'GOV.UK — UK Visas & Immigration',
      officialUrl: 'https://www.gov.uk/standard-visitor',
      lastVerifiedDate: '2026-12-01',
    },
    healthcareAndInsurance: {
      status: 'verified',
      summary:
        'Long-term visa holders typically pay the Immigration Health Surcharge (IHS) during visa application to access NHS care; short-stay visitors require private insurance.',
      officialAuthorityName: 'GOV.UK — Immigration Health Surcharge',
      officialUrl: 'https://www.gov.uk/healthcare-immigration-application',
      lastVerifiedDate: '2026-12-01',
    },
  },
  ES: {
    countryId: 'ES',
    countryName: 'Spain',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'Spanish consular, tax, and health authorities publish national frameworks; Autonomous Community regional tax scales and healthcare enrollment rules differ by region.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'Spanish tax residents under IRPF report worldwide income to Agencia Tributaria across national and regional scales unless covered by specific statutory regimes.',
      officialAuthorityName: 'Agencia Tributaria (AEAT)',
      officialUrl: 'https://sede.agenciatributaria.gob.es/',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: {
      status: 'verified',
      summary:
        'Spanish Social Security (Seguridad Social / TGSS) oversees public contribution records and bilateral totalization agreements.',
      officialAuthorityName: 'Seguridad Social de España',
      officialUrl: 'https://www.seg-social.es/',
      lastVerifiedDate: '2026-12-01',
    },
    residencyAndVisa: {
      status: 'verified',
      summary:
        'Non-EU retirees typically apply through Spanish consular missions abroad (such as non-lucrative residence pathways) with proof of passive financial means and health coverage.',
      officialAuthorityName: 'Ministerio de Asuntos Exteriores (Consular Services)',
      officialUrl: 'https://www.exteriores.gob.es/en/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx',
      lastVerifiedDate: '2026-12-01',
    },
    healthcareAndInsurance: {
      status: 'verified',
      summary:
        'National public health policy is overseen by Ministerio de Sanidad; most initial non-working visa applicants must present qualifying private health insurance before regional public enrollment options apply.',
      officialAuthorityName: 'Ministerio de Sanidad',
      officialUrl: 'https://www.sanidad.gob.es/',
      lastVerifiedDate: '2026-12-01',
    },
  },
  PT: {
    countryId: 'PT',
    countryName: 'Portugal',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'Primary Portuguese finance and integration agencies listed below. Verify active tax incentive eligibility and regional healthcare registration directly.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'Portuguese tax residency and IRS filing obligations on worldwide income and foreign pensions are administered by Autoridade Tributária e Aduaneira (Portal das Finanças).',
      officialAuthorityName: 'Portal das Finanças (Portugal)',
      officialUrl: 'https://www.portaldasfinancas.gov.pt/',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: unavailableDimension(),
    residencyAndVisa: {
      status: 'verified',
      summary:
        'Residence permit renewals, registrations, and domestic immigration procedures in Portugal are handled by AIMA following consular visa issuance.',
      officialAuthorityName: 'AIMA — Agência para a Integração, Migrações e Asilo',
      officialUrl: 'https://aima.gov.pt/',
      lastVerifiedDate: '2026-12-01',
    },
    healthcareAndInsurance: unavailableDimension(),
  },
  CH: {
    countryId: 'CH',
    countryName: 'Switzerland',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'Switzerland divides taxation, residency quotas, and healthcare premiums across federal, cantonal, and municipal jurisdictions.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'Federal, cantonal, and municipal income/wealth taxes apply to residents under Swiss Federal Tax Administration (ESTV/FTA) rules; cantonal rates differ significantly.',
      officialAuthorityName: 'Swiss Federal Tax Administration (ESTV)',
      officialUrl: 'https://www.estv.admin.ch/estv/de/home/direkte-bundessteuer/fachinformationen-dbst/tarife.html',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: {
      status: 'verified',
      summary:
        'Swiss three-pillar pension coordination (AHV/OASI, occupational Pillar 2, and Pillar 3a) and retirement cross-border rules are published by the Swiss federal ch.ch portal.',
      officialAuthorityName: 'Swiss Confederation (ch.ch — Retirement)',
      officialUrl: 'https://www.ch.ch/en/retirement/',
      lastVerifiedDate: '2026-12-01',
    },
    residencyAndVisa: {
      status: 'verified',
      summary:
        'Foreign nationals taking up residence in Switzerland without gainful employment require cantonal authorization overseen by the State Secretariat for Migration (SEM).',
      officialAuthorityName: 'State Secretariat for Migration (SEM)',
      officialUrl: 'https://www.sem.admin.ch',
      lastVerifiedDate: '2026-12-01',
    },
    healthcareAndInsurance: {
      status: 'verified',
      summary:
        'Mandatory basic health insurance (KVG/LAMal) is required within three months of taking up Swiss residence; approved insurer premiums vary by canton and age via FOPH Priminfo.',
      officialAuthorityName: 'Federal Office of Public Health (FOPH / Priminfo)',
      officialUrl: 'https://www.priminfo.admin.ch/de/praemien',
      lastVerifiedDate: '2026-12-01',
    },
  },
  AE: {
    countryId: 'AE',
    countryName: 'United Arab Emirates',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'UAE immigration and mandatory health insurance rules depend on the specific Emirate (e.g., Dubai vs Abu Dhabi).',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'The UAE currently levies 0% federal personal income tax on individual salaries and personal investment income under Federal Tax Authority guidance (corporate tax rules apply only to qualifying business activities).',
      officialAuthorityName: 'UAE Federal Tax Authority (FTA)',
      officialUrl: 'https://tax.gov.ae/en/',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: unavailableDimension(),
    residencyAndVisa: {
      status: 'verified',
      summary:
        'Long-term residency pathways including Golden Visas and Retirement Visas are governed by ICP and official UAE government portals, subject to property, deposit, or income criteria.',
      officialAuthorityName: 'UAE Official Portal (U.AE) & ICP',
      officialUrl: 'https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa',
      lastVerifiedDate: '2026-12-01',
    },
    healthcareAndInsurance: {
      status: 'verified',
      summary:
        'Private health insurance is mandatory for residence visa sponsorship in Dubai (regulated by DHA) and Abu Dhabi.',
      officialAuthorityName: 'Dubai Health Authority (DHA)',
      officialUrl: 'https://www.dha.gov.ae/',
      lastVerifiedDate: '2026-12-01',
    },
  },
  DE: {
    countryId: 'DE',
    countryName: 'Germany',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'German statutory pension and health insurance contributions depend on resident status, age, and prior EU/treaty coverage.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'Tax residents in Germany are generally subject to progressive federal income tax (Einkommensteuer) on worldwide income and pensions under Federal Ministry of Finance guidelines.',
      officialAuthorityName: 'Bundesministerium der Finanzen (BMF)',
      officialUrl: 'https://www.bundesfinanzministerium.de',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: {
      status: 'verified',
      summary:
        'German statutory pension rights and international social security agreements are administered by Deutsche Rentenversicherung.',
      officialAuthorityName: 'Deutsche Rentenversicherung',
      officialUrl: 'https://www.deutsche-rentenversicherung.de/DRV/EN/Home/home_node.html',
      lastVerifiedDate: '2026-12-01',
    },
    residencyAndVisa: {
      status: 'verified',
      summary:
        'Non-EU nationals relocating to Germany require a residence title matching their purpose of stay; official visa and entry rules are published via Make it in Germany.',
      officialAuthorityName: 'Make it in Germany (Federal Government)',
      officialUrl: 'https://www.make-it-in-germany.com/en/',
      lastVerifiedDate: '2026-12-01',
    },
    healthcareAndInsurance: {
      status: 'verified',
      summary:
        'Health insurance (statutory GKV or private PKV) is legally mandatory for all residents in Germany; eligibility for statutory funds depends on prior coverage and age.',
      officialAuthorityName: 'GKV-Spitzenverband',
      officialUrl: 'https://www.gkv-spitzenverband.de/',
      lastVerifiedDate: '2026-12-01',
    },
  },
  NL: {
    countryId: 'NL',
    countryName: 'Netherlands',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'Dutch taxation covers employment/pension (Box 1) and savings/investments (Box 3). Confirm treaty allocation rules with Belastingdienst.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'Dutch residents report global income across Box 1 (work/home/pensions) and Box 3 (wealth yield) to the Belastingdienst.',
      officialAuthorityName: 'Belastingdienst (Netherlands Tax Administration)',
      officialUrl: 'https://www.belastingdienst.nl',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: unavailableDimension(),
    residencyAndVisa: {
      status: 'verified',
      summary:
        'Residence permits and non-EU relocation requirements are assessed by the Immigration and Naturalisation Service (IND). Note the Netherlands has no dedicated general non-EU retirement-only visa outside specific treaty or entrepreneurial paths.',
      officialAuthorityName: 'Immigration and Naturalisation Service (IND)',
      officialUrl: 'https://ind.nl/en',
      lastVerifiedDate: '2026-12-01',
    },
    healthcareAndInsurance: {
      status: 'verified',
      summary:
        'Standard Dutch residents are required under national law to hold mandatory basic health insurance (basisverzekering) alongside an annual deductible.',
      officialAuthorityName: 'Government of the Netherlands (Rijksoverheid)',
      officialUrl: 'https://www.government.nl',
      lastVerifiedDate: '2026-12-01',
    },
  },
  FR: {
    countryId: 'FR',
    countryName: 'France',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'French tax portals verified. Visa and health portal links are excluded where automated checks could not confirm direct access.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'French tax residents are taxed on worldwide income via progressive quotient familial bands under DGFiP rules (Impôts sur le revenu), subject to double-tax treaty allocation.',
      officialAuthorityName: 'Direction générale des Finances publiques (impots.gouv.fr)',
      officialUrl: 'https://www.impots.gouv.fr',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: {
      status: 'verified',
      summary:
        'Social security contribution schedules (CSG/CRDS and URSSAF frameworks) vary by pension source and whether EU Form S1 applies.',
      officialAuthorityName: 'URSSAF',
      officialUrl: 'https://www.urssaf.fr/',
      lastVerifiedDate: '2026-12-01',
    },
    residencyAndVisa: unavailableDimension(),
    healthcareAndInsurance: unavailableDimension(),
  },
  SG: {
    countryId: 'SG',
    countryName: 'Singapore',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'Singapore immigration and long-term pass approvals are discretionary. Verify exact pass eligibility directly with MOM or ICA.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'Singapore taxes individuals primarily on Singapore-sourced income at progressive resident rates (0%–24%), with foreign-sourced personal income remitted by individuals generally exempt under IRAS criteria.',
      officialAuthorityName: 'Inland Revenue Authority of Singapore (IRAS)',
      officialUrl: 'https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/individual-income-tax-rates',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: unavailableDimension(),
    residencyAndVisa: {
      status: 'verified',
      summary:
        'Employment passes, family passes, and long-term stay arrangements are regulated through the Ministry of Manpower (MOM) and ICA; Singapore does not offer an unrestricted passive retirement visa.',
      officialAuthorityName: 'Ministry of Manpower (MOM)',
      officialUrl: 'https://www.mom.gov.sg/',
      lastVerifiedDate: '2026-12-01',
    },
    healthcareAndInsurance: {
      status: 'verified',
      summary:
        'Subsidized MediShield Life and CPF healthcare coverage apply primarily to Citizens and Permanent Residents; pass holders generally rely on private medical coverage.',
      officialAuthorityName: 'Ministry of Health Singapore (MOH)',
      officialUrl: 'https://www.moh.gov.sg/',
      lastVerifiedDate: '2026-12-01',
    },
  },
  NZ: {
    countryId: 'NZ',
    countryName: 'New Zealand',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'New Zealand transitional tax exemptions may apply to qualifying new migrants for certain foreign passive income during the first 48 months.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'New Zealand tax residents are taxed on worldwide income by Inland Revenue (IRD), though qualifying new migrants may access temporary foreign-income exemptions under statutory criteria.',
      officialAuthorityName: 'Inland Revenue (IRD New Zealand)',
      officialUrl: 'https://www.ird.govt.nz',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: unavailableDimension(),
    residencyAndVisa: {
      status: 'verified',
      summary:
        'Parent and Temporary Retirement Visitor categories and investor residence options are managed by Immigration New Zealand with strict age, funds, and sponsorship requirements.',
      officialAuthorityName: 'Immigration New Zealand',
      officialUrl: 'https://www.immigration.govt.nz',
      lastVerifiedDate: '2026-12-01',
    },
    healthcareAndInsurance: {
      status: 'verified',
      summary:
        'Publicly funded healthcare via Health New Zealand (Te Whatu Ora) generally requires citizen, resident, or multi-year work visa status; temporary retirees require comprehensive private health insurance.',
      officialAuthorityName: 'Health New Zealand (Te Whatu Ora)',
      officialUrl: 'https://www.tewhatuora.govt.nz',
      lastVerifiedDate: '2026-12-01',
    },
  },
  IE: {
    countryId: 'IE',
    countryName: 'Ireland',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'Irish domicile/remittance basis rules can materially change taxation of foreign pensions and investment gains.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'Ireland taxes tax-resident individuals through Revenue (Income Tax, USC, PRSI); non-domiciled residents may qualify for the remittance basis on certain foreign-source income.',
      officialAuthorityName: 'Revenue Commissioners (Ireland)',
      officialUrl: 'https://www.revenue.ie/en/jobs-and-pensions/index.aspx',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: {
      status: 'verified',
      summary:
        'Revenue publishes guidance on the taxation of domestic and foreign occupational or state pensions.',
      officialAuthorityName: 'Revenue — Jobs & Pensions',
      officialUrl: 'https://www.revenue.ie/en/jobs-and-pensions/index.aspx',
      lastVerifiedDate: '2026-12-01',
    },
    residencyAndVisa: unavailableDimension(),
    healthcareAndInsurance: unavailableDimension(),
  },
  CA: {
    countryId: 'CA',
    countryName: 'Canada',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'Provincial healthcare waiting periods and non-resident withholding rules depend on province/territory.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'Canadian tax residents report worldwide income (including foreign pensions) to the Canada Revenue Agency across federal and provincial/territorial brackets.',
      officialAuthorityName: 'Canada Revenue Agency (CRA)',
      officialUrl: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/canadian-income-tax-rates-individuals-current-previous-years.html',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: {
      status: 'verified',
      summary:
        'Canada Pension Plan (CPP) contribution thresholds and OAS/CPP benefit coordination are documented by CRA and Service Canada.',
      officialAuthorityName: 'Canada Revenue Agency (CPP Info)',
      officialUrl: 'https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2023/canada-revenue-agency-announces-maximum-pensionable-earnings-2024.html',
      lastVerifiedDate: '2026-12-01',
    },
    residencyAndVisa: unavailableDimension(),
    healthcareAndInsurance: unavailableDimension(),
  },
  AU: {
    countryId: 'AU',
    countryName: 'Australia',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'Temporary residents in Australia follow distinct ATO foreign-income exemption rules vs permanent residents.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'Australian tax residents pay progressive ATO rates on worldwide income; temporary visa holders generally receive exemptions on non-Australian investment income.',
      officialAuthorityName: 'Australian Taxation Office (ATO)',
      officialUrl: 'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: unavailableDimension(),
    residencyAndVisa: unavailableDimension(),
    healthcareAndInsurance: {
      status: 'verified',
      summary:
        'Medicare eligibility and the 2% Medicare Levy (+ private hospital surcharge thresholds) are governed by ATO and Reciprocal Health Care Agreements.',
      officialAuthorityName: 'Australian Taxation Office — Medicare Levy',
      officialUrl: 'https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy',
      lastVerifiedDate: '2026-12-01',
    },
  },
  JP: {
    countryId: 'JP',
    countryName: 'Japan',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'National Tax Agency (NTA) classification as Non-Permanent Resident vs Permanent Tax Resident hinges on 5-of-10-year residency.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'Japan classifies individual taxpayers into Non-Permanent Residents (first 5 years within 10) vs Permanent Residents under NTA rules, affecting remittance vs worldwide income taxation.',
      officialAuthorityName: 'National Tax Agency Japan (NTA)',
      officialUrl: 'https://www.nta.go.jp/english/',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: unavailableDimension(),
    residencyAndVisa: unavailableDimension(),
    healthcareAndInsurance: unavailableDimension(),
  },
  SA: {
    countryId: 'SA',
    countryName: 'Saudi Arabia',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'Verify Premium Residency eligibility and mandatory health insurance with official Saudi authorities.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'Saudi Arabia currently imposes no personal income tax on individual employment salaries or personal pensions under ZATCA guidelines (separate rules apply to business/Zakat obligations).',
      officialAuthorityName: 'Zakat, Tax and Customs Authority (ZATCA)',
      officialUrl: 'https://zatca.gov.sa/',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: unavailableDimension(),
    residencyAndVisa: unavailableDimension(),
    healthcareAndInsurance: unavailableDimension(),
  },
  QA: {
    countryId: 'QA',
    countryName: 'Qatar',
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'Confirm sponsor-linked or property-linked residence permit rules directly with Qatar official authorities.',
    taxAndForeignIncome: {
      status: 'verified',
      summary:
        'Qatar imposes 0% personal income tax on salaries, wages, and personal retirement allowances under General Tax Authority rules.',
      officialAuthorityName: 'General Tax Authority (Qatar)',
      officialUrl: 'https://www.gta.gov.qa/',
      lastVerifiedDate: '2026-12-01',
    },
    pensionTreatment: unavailableDimension(),
    residencyAndVisa: unavailableDimension(),
    healthcareAndInsurance: unavailableDimension(),
  },
};

export function getCountryRegulatoryProfile(
  countryId: string,
  countryNameFallback?: string
): CountryRetirementRegulatoryProfile {
  const verified = VERIFIED_COUNTRY_PROFILES[countryId];
  if (verified) return verified;

  return {
    countryId,
    countryName: countryNameFallback || countryId,
    lastReviewedDate: '2026-12-01',
    generalDisclaimer:
      'Official country-specific retirement, tax, visa, and healthcare records for this jurisdiction have not yet been verified in LivWorthy.',
    taxAndForeignIncome: unavailableDimension(),
    pensionTreatment: unavailableDimension(),
    residencyAndVisa: unavailableDimension(),
    healthcareAndInsurance: unavailableDimension(),
  };
}
