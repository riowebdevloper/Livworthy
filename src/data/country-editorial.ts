/**
 * Bespoke Editorial & Empirical Data Profiles for Major Verified Countries
 * 
 * Provides authentic, localized, data-aware publisher analysis to replace
 * repetitive generic boilerplate on public country intelligence pages.
 */

export interface CountryEditorialProfile {
  countryId: string;
  countryName: string;
  defaultCurrency: string;
  salaryEnvironment: string;
  taxSystemOverview: string;
  socialContributions: string;
  subnationalTaxation: string;
  costOfLivingAndRegionalVariation: string;
  housingAffordability: string;
  purchasingPowerContext: string;
  dataProvenance: 'OBSERVED' | 'DERIVED';
  primarySources: string[];
  lastUpdated: string;
}

export const VERIFIED_COUNTRY_EDITORIAL: Record<string, CountryEditorialProfile> = {
  US: {
    countryId: 'US',
    countryName: 'United States',
    defaultCurrency: 'USD',
    salaryEnvironment:
      'The United States has the biggest and most volatile job market in the world. National median full-time wages sit right around $59,400 according to the BLS. But that national number hides wild swings. While retail and hospitality roles average $32,000 to $48,000, specialized fields like software engineering, private equity, and cardiology regularly pull $150,000 to $350,000+ base pay.',
    taxSystemOverview:
      'Federal income tax runs on seven progressive brackets: 10%, 12%, 22%, 24%, 32%, 35%, and 37%, indexed every year by the IRS. Most single earners take the standard deduction ($16,100 for single filers in 2026, adjusted annually for inflation). Long-term capital gains held for more than a year get favorable rates (0%, 15%, or 20%) rather than standard wage tax rates.',
    socialContributions:
      'FICA payroll taxes take a steady cut: 6.2% for Social Security on earnings up to the annual wage cap ($184,500 in 2026), plus 1.45% for Medicare with no earnings cap. If you earn over $200,000 as a single filer, an extra 0.9% Additional Medicare tax kicks in. Your employer matches Social Security and Medicare dollar-for-dollar.',
    subnationalTaxation:
      'Where you live in the US makes a giant difference in your take-home pay. Nine states—including Texas, Florida, Washington, and Nevada—charge zero state personal income tax. At the other extreme, California tops out at 13.3%, and New York charges up to 10.9% (plus another 3.88% if you live in NYC). That alone creates a 10% to 14% swing in net pay on the exact same salary.',
    costOfLivingAndRegionalVariation:
      'Purchasing power in America depends heavily on your zip code. Making $100,000 in San Francisco or Manhattan feels like an ordinary middle-class existence once rent is paid. Take that exact same $100,000 to Dallas, Raleigh, or Columbus, and you’re living in a spacious home with money left over to invest every month.',
    housingAffordability:
      'Housing is the primary dividing line. HUD Fair Market Rents (40th-percentile gross rents) for 1-bedroom apartments run roughly $2,300 to $3,200 a month in coastal tech hubs, while comfortable 1-bedrooms throughout the Midwest and South rent for $950 to $1,350.',
    purchasingPowerContext:
      'Because the US dollar is the world’s reserve currency, Americans enjoy great purchasing power when traveling abroad or buying imported electronics. But high out-of-pocket health insurance deductibles and student loans can quickly eat into that advantage at home.',
    dataProvenance: 'DERIVED',
    primarySources: ['Internal Revenue Service (IRS Rev. Proc.)', 'US Bureau of Labor Statistics (BLS OEWS & CEX)', 'US Department of Housing and Urban Development (HUD FMR)'],
    lastUpdated: 'October 2026',
  },
  GB: {
    countryId: 'GB',
    countryName: 'United Kingdom',
    defaultCurrency: 'GBP',
    salaryEnvironment:
      'The UK job market is heavily concentrated around London and the South East. The ONS reports national median full-time pay at around £35,000, while London averages closer to £44,400. In Wales, Northern Ireland, and parts of northern England, median earnings drop to £31,000–£34,000.',
    taxSystemOverview:
      'HMRC runs PAYE with a generous £12,570 tax-free Personal Allowance. Above that, you pay 20% Basic Rate up to £50,270, 40% Higher Rate up to £125,140, and 45% Additional Rate above that. Don’t forget: between £100,000 and £125,140, your tax-free allowance gets clawed back by £1 for every £2 earned, creating a brutal 60% marginal tax rate.',
    socialContributions:
      'Employees pay Class 1 National Insurance: 8% on earnings between £12,570 and £50,270, and 2% on earnings above that. Employers also pay 15% Secondary National Insurance on earnings over £5,000 (rate and threshold since April 2025).',
    subnationalTaxation:
      'Scotland sets its own devolved income tax rates with six bands—including a 21% intermediate rate starting at £26,562 and higher top rates than the rest of the UK. Wales and Northern Ireland stick to English tax bands.',
    costOfLivingAndRegionalVariation:
      'The North-South divide in the UK is very real. Outside London and its commuter belt, rents drop sharply. Cities like Manchester, Leeds, Newcastle, and Glasgow offer vibrant urban living where a salary of £45,000 to £60,000 goes much further.',
    housingAffordability:
      'Rents in southern England put huge pressure on household budgets. Rent eats over 34% of median pay nationwide, and close to 50% in London. On top of rent, tenants must pay local Council Tax, which adds £120 to £200 a month to every home.',
    purchasingPowerContext:
      'The NHS provides healthcare free at the point of use, saving UK residents from the steep monthly insurance premiums common in the US. Supermarket groceries are also very competitively priced compared to mainland Europe or North America.',
    dataProvenance: 'DERIVED',
    primarySources: ['HM Revenue & Customs (HMRC Statutory Rates)', 'Office for National Statistics (ONS ASHE)', 'Ofgem Domestic Energy Price Cap Statistics'],
    lastUpdated: 'October 2026',
  },
  CA: {
    countryId: 'CA',
    countryName: 'Canada',
    defaultCurrency: 'CAD',
    salaryEnvironment:
      'Canada’s economy is anchored by natural resources in Alberta, tech and banking in Ontario, and tech and forestry in British Columbia. Statistics Canada reports median full-time employment earnings around CA$66,800.',
    taxSystemOverview:
      'Personal taxes are split between federal and provincial governments, collected jointly by the CRA (except in Quebec, which runs Revenu Québec). Federal tax brackets start at 15% and climb to 33%, with an indexed federal basic personal amount.',
    socialContributions:
      'Mandatory payroll withholdings include the Canada Pension Plan (CPP, with a 5.95% base rate plus an enhanced second-tier ceiling) and Employment Insurance (EI, 1.63% in 2026 up to maximum insurable earnings of CA$68,900).',
    subnationalTaxation:
      'Provincial taxes vary widely: Alberta has an 8% to 15% scale (new 8% first bracket in 2026) with no provincial sales tax. In contrast, Ontario charges 5.05% to 13.16% plus the Ontario Health Premium, pushing top combined marginal rates over 53.5%.',
    costOfLivingAndRegionalVariation:
      'Vancouver and Toronto are by far the most expensive cities in Canada, driven by sky-high home prices. In contrast, Calgary, Edmonton, Ottawa, and Montreal offer much better housing affordability and allow families to save significantly more.',
    housingAffordability:
      'CMHC data highlights major housing stress in Greater Vancouver and Southern Ontario, where average home prices are 8 to 11 times local median household earnings. Rent control rules vary: Ontario protects pre-November 2018 units, while newer builds have no rent caps.',
    purchasingPowerContext:
      'Provincial healthcare plans (OHIP, MSP) mean you don’t pay out of pocket for doctor visits or hospital stays. The national CA$10-a-day childcare program has also drastically lowered nursery bills for families across most provinces.',
    dataProvenance: 'DERIVED',
    primarySources: ['Canada Revenue Agency (CRA Payroll Schedules)', 'Statistics Canada (Labour Force Survey & Consumer Prices)', 'Canada Mortgage and Housing Corporation (CMHC)'],
    lastUpdated: 'October 2026',
  },
  AU: {
    countryId: 'AU',
    countryName: 'Australia',
    defaultCurrency: 'AUD',
    salaryEnvironment:
      'ABS figures place national median full-time pay around A$85,000. Australia has one of the highest national minimum wages in the world, which keeps entry-level wages strong across all industries.',
    taxSystemOverview:
      'All personal taxes are collected federally by the ATO—individual Australian states charge zero income tax. You get a tax-free threshold of A$18,200, followed by progressive brackets under the Stage 3 revised tax cuts.',
    socialContributions:
      'Medicare is funded through a 2.0% levy on taxable income. Employers are legally required to contribute an additional 12% Superannuation guarantee directly into your retirement account on top of your normal salary.',
    subnationalTaxation:
      'Because states don’t charge income tax, your take-home pay is identical whether you work in Sydney, Melbourne, Brisbane, or Perth. The difference in lifestyle comes down entirely to local rent and living costs.',
    costOfLivingAndRegionalVariation:
      'Sydney and Melbourne are the most expensive cities. Brisbane, Adelaide, and Perth offer somewhat lower living costs and strong local economies in healthcare, education, and resources.',
    housingAffordability:
      'Australian rents are quoted weekly. Low vacancy rates (under 1.5% nationwide) have pushed rents up fast, making finding an apartment very competitive in Sydney and Brisbane.',
    purchasingPowerContext:
      'High wages, mandatory superannuation, and Medicare give Australians strong financial security. The Australian dollar fluctuates with global commodity markets, which influences the cost of overseas holidays and imported goods.',
    dataProvenance: 'DERIVED',
    primarySources: ['Australian Taxation Office (ATO Tax Tables)', 'Australian Bureau of Statistics (ABS Average Weekly Earnings)', 'Reserve Bank of Australia (RBA Economic Bulletins)'],
    lastUpdated: 'October 2026',
  },
  DE: {
    countryId: 'DE',
    countryName: 'Germany',
    defaultCurrency: 'EUR',
    salaryEnvironment:
      'Germany is Europe’s industrial heavyweight. Destatis records the median full-time gross salary at roughly €44,000. Pay in southern powerhouses (Bavaria, Baden-Württemberg) and Frankfurt runs 15% to 25% higher than in eastern and rural states.',
    taxSystemOverview:
      'German income tax (Einkommensteuer) uses a continuous progressive mathematical formula rather than discrete steps. It starts after the tax-free allowance (Grundfreibetrag) and scales from 14% up to 42% (around €66,760 for singles), reaching 45% (Reichensteuer) only for top incomes over €277,826.',
    socialContributions:
      'Statutory social contributions (Sozialversicherung) cover four mandatory programs split 50/50 with your employer: pension (18.6%), health insurance (14.6% + surcharge), unemployment (2.6%), and long-term nursing care (up to 4%).',
    subnationalTaxation:
      'Income tax formulas are uniform across all 16 federal states. If you’re a registered church member, you pay an extra 8% (Bavaria/Baden-Württemberg) or 9% (other states) Kirchensteuer.',
    costOfLivingAndRegionalVariation:
      'Munich is the most expensive city in Germany by a wide margin, followed by Frankfurt, Stuttgart, and Berlin. Medium-sized university cities and eastern hubs like Leipzig provide very comfortable living on standard collective-bargaining salaries.',
    housingAffordability:
      'Germany is a nation of renters—homeownership is around 47%. The rental brake (Mietpreisbremse) limits rent increases on existing leases, though new construction and freshly renovated flats command open-market rates.',
    purchasingPowerContext:
      'State benefits like €250/month Kindergeld per child, parental leave benefits (Elterngeld), tuition-free universities, and the €63/month Deutschlandticket help balance out Germany’s high payroll deductions.',
    dataProvenance: 'DERIVED',
    primarySources: ['Statistisches Bundesamt (Destatis Verdienste)', 'Bundesministerium der Finanzen (BMF Steuerberechnung)', 'Bundesagentur für Arbeit (Entgeltatlas)'],
    lastUpdated: 'October 2026',
  },
  AE: {
    countryId: 'AE',
    countryName: 'United Arab Emirates',
    defaultCurrency: 'AED',
    salaryEnvironment:
      'The UAE talent market is driven almost entirely by international expats. Professional multinational packages typically range from 20,000 to 45,000 AED a month (240,000 to 540,000 AED annually), while executive roles frequently exceed 50,000 AED a month.',
    taxSystemOverview:
      'The UAE levies 0% personal income tax, 0% capital gains tax, and 0% wealth tax on individual pay. What your contract says is what lands in your bank account—there are zero payroll tax withholdings.',
    socialContributions:
      'Foreign expat employees don’t pay social security or pension contributions. Instead, UAE labor law requires employers to pay an End of Service Gratuity (EOSG) lump sum based on your tenure when your contract ends.',
    subnationalTaxation:
      'Neither Dubai, Abu Dhabi, nor the other emirates charge personal income taxes. You do pay local municipal fees, like Dubai’s 5% housing fee on utility bills and 5% VAT on consumer purchases.',
    costOfLivingAndRegionalVariation:
      'Dubai and Abu Dhabi have the highest everyday costs and rents. Sharjah, Ajman, and Ras Al Khaimah offer much cheaper housing, making them popular for people willing to commute.',
    housingAffordability:
      'Rents are paid upfront in 1 to 4 cheques over the year. Landlord-tenant rules are strictly enforced by RERA and municipal rental dispute centers, which regulate annual rent increase caps.',
    purchasingPowerContext:
      'The UAE Dirham is pegged to the US Dollar (3.6725 AED = 1 USD), ensuring complete exchange rate stability. Skipping income tax allows expats to save rapidly, though you must budget for private international school tuition and family healthcare.',
    dataProvenance: 'DERIVED',
    primarySources: ['UAE Federal Competitiveness and Statistics Centre (FCSC)', 'UAE Federal Tax Authority (FTA)', 'Central Bank of the UAE (Economic Reports)'],
    lastUpdated: 'October 2026',
  },
  SG: {
    countryId: 'SG',
    countryName: 'Singapore',
    defaultCurrency: 'SGD',
    salaryEnvironment:
      'Singapore is Southeast Asia’s primary corporate and financial center. Ministry of Manpower (MOM) data puts median resident monthly pay at S$5,197 (around S$62,360 a year). In finance, tech, and regional management, salaries routinely run from S$120,000 to S$250,000+.',
    taxSystemOverview:
      'IRAS runs one of the most attractive progressive tax systems in the world: rates start at 0%, reach 15% at S$160,000, and top out at 24% for earnings over S$1,000,000.',
    socialContributions:
      'Central Provident Fund (CPF) contributions are mandatory for Singapore Citizens and Permanent Residents. Foreign expats on Employment Passes do not pay CPF, meaning they retain their gross salary minus only the modest annual income tax.',
    subnationalTaxation:
      'Singapore is a unified city-state, so there are no provincial or city taxes. Property tax applies based on the Annual Value of your home, with lower rates for owner-occupiers.',
    costOfLivingAndRegionalVariation:
      'Singapore is often ranked among the world’s most expensive cities, driven by high private car prices (via the COE system) and private condo rents. On the other hand, public MRT transit and neighborhood hawker food are remarkably cheap.',
    housingAffordability:
      'Around 80% of citizens live in subsidized HDB flats. Expats mostly rent private condos with pools and gyms, where median 1-bedroom apartments cost S$3,000 to S$4,200 a month.',
    purchasingPowerContext:
      'Zero capital gains tax, zero dividend tax, and single-digit effective income tax rates make Singapore an unmatched jurisdiction for building personal wealth and investing.',
    dataProvenance: 'DERIVED',
    primarySources: ['Ministry of Manpower Singapore (MOM Labour Force Reports)', 'Inland Revenue Authority of Singapore (IRAS Annual Reports)', 'Department of Statistics Singapore (SingStat)'],
    lastUpdated: 'October 2026',
  },
  SA: {
    countryId: 'SA',
    countryName: 'Saudi Arabia',
    defaultCurrency: 'SAR',
    salaryEnvironment:
      'Saudi Arabia is the Gulf’s largest economy, and Riyadh is in the middle of a state-driven hiring boom: government programs, giga-projects, and regional-headquarter moves keep pulling finance, consulting, engineering, and tech professionals into the capital. Expat packages are usually quoted as a monthly figure, and because there is no income tax, the quoted number is the negotiating number. LivWorthy’s cost-of-living index puts Riyadh at 58.4 against New York City at 100, with Jeddah cheaper still at 52.1.',
    taxSystemOverview:
      'Saudi Arabia levies 0% personal income tax on employment income. Under the Income Tax Law administered by the Zakat, Tax and Customs Authority (ZATCA), salaries and employment compensation of resident and foreign employees are simply not taxed—there is no wage withholding, no bracket schedule, and no annual salary tax return for employees. The state instead raises revenue from corporate income tax, Zakat on Saudi and GCC-owned business capital, customs, and a value-added tax on consumer purchases. Note the boundary: the 0% treatment covers employment income only—profits from freelance or business activity earned by non-Saudis are taxed at 20%.',
    socialContributions:
      'The GOSI social insurance system (pension, unemployment, and occupational hazards) is built around Saudi nationals, who contribute from salary. Expatriate employees make no GOSI deductions from their pay—the occupational-hazards branch is an employer-side cost—so a foreign professional’s payslip carries no statutory social contribution line at all.',
    subnationalTaxation:
      'There are no provincial, regional, or municipal income taxes anywhere in the Kingdom. Riyadh, Jeddah, and the Eastern Province all sit under the same single national rule: employment income is untaxed, wherever in Saudi Arabia you earn it.',
    costOfLivingAndRegionalVariation:
      'Riyadh is the most expensive Saudi city, driven by the capital’s housing demand and premium northern districts, but at a cost-of-living index of 58.4 (NYC = 100) it remains far cheaper than Dubai or any major Western capital. Jeddah, the Red Sea commercial port, indexes at 52.1 with noticeably lower rents, while the Eastern Province oil corridor (Khobar–Dammam) sits between the two for most household baskets.',
    housingAffordability:
      'Housing is the budget line that decides life in Riyadh. A typical 1-bedroom apartment in the city centre averages SAR 4,366 a month on Numbeo (updated November 2026; centre listings span roughly SAR 3,000–7,500), against the GASTAT-based basket’s studios around SAR 3,500 and 2-bedrooms around SAR 7,500, with tenancies registered through the national Ejar platform. Expat compounds with shared facilities price above the open-market benchmark, while standard city apartments in districts like Al Malqa or Hittin track it closely. A five-year freeze on Riyadh residential rents from September 2025 caps rents through 2030, making this line unusually predictable.',
    purchasingPowerContext:
      'The Saudi Riyal is pegged to the US Dollar at 3.75 SAR = 1 USD, so dollar earners face zero exchange-rate drift on remittances and savings. Zero income tax on top of a mid-range cost base is what makes Saudi packages famous for raw savings capacity: on benchmark Riyadh costs, a SAR 25,000 monthly salary leaves more than half of take-home pay uncommitted.',
    dataProvenance: 'DERIVED',
    primarySources: ['Zakat, Tax and Customs Authority (ZATCA)', 'General Authority for Statistics (GASTAT)', 'Saudi Central Bank (SAMA)', 'Numbeo (Riyadh cost-of-living index, Nov 2026)'],
    lastUpdated: 'December 2026',
  },
  QA: {
    countryId: 'QA',
    countryName: 'Qatar',
    defaultCurrency: 'QAR',
    salaryEnvironment:
      'Qatar’s job market is concentrated almost entirely in Doha and is powered by liquefied natural gas, aviation, finance, media, and a large state education and healthcare sector. The workforce is overwhelmingly expatriate, and professional packages are typically quoted monthly, often with housing or schooling allowances layered on top of base pay. LivWorthy’s cost-of-living index for Doha is 63.8 against New York City at 100—higher than Riyadh, lower than Dubai’s premium districts.',
    taxSystemOverview:
      'Qatar levies 0% personal income tax on employment income. Under the Income Tax Law (Law No. 24 of 2018) administered by the General Tax Authority (GTA), salaries and employment compensation of resident and foreign employees are not taxed: no wage withholding, no brackets, no employee filing. State revenue comes from corporate taxation of foreign business profits, customs, and fees—not from taxing what employees earn. The boundary is the same as Saudi Arabia’s: the 0% headline applies to salaries, while foreign-owned business profits are taxed at 10%, and Qatar levies no VAT.',
    socialContributions:
      'Qatar’s social insurance system covers Qatari nationals in public and private employment. Expatriate employees have no social insurance deducted from salary; instead, the standard long-service protection is the employer-paid end-of-service gratuity that accrues with tenure under the labour law.',
    subnationalTaxation:
      'Qatar is a single, compact national market: there are no municipal or regional income taxes, and the same zero-tax treatment of employment income applies in Doha and every other municipality.',
    costOfLivingAndRegionalVariation:
      'Because nearly all professional employment sits in greater Doha, there is little inter-city variation to arbitrage—your cost decision is a neighbourhood decision. Premium towers in West Bay and The Pearl price at the top of the market, while family districts further out trade commute time for substantially lower rents on identical salaries.',
    housingAffordability:
      'LivWorthy’s PSA-based Doha benchmark puts a typical 1-bedroom apartment at QAR 6,200 a month (studios around QAR 4,500, 2-bedrooms around QAR 8,800). A deep stock of furnished and serviced apartments—much of it built for the World Cup era—keeps negotiating power with tenants, and rents are commonly quoted with utilities or maintenance bundled.',
    purchasingPowerContext:
      'The Qatari Riyal is pegged to the US Dollar at 3.64 QAR = 1 USD, giving expat savers complete exchange-rate stability. With 0% income tax and mid-range Gulf living costs, a Doha package converts into savings at a rate few taxed jurisdictions can match—provided premium-district rent does not quietly absorb the tax advantage.',
    dataProvenance: 'DERIVED',
    primarySources: ['Qatar General Tax Authority (GTA)', 'Planning and Statistics Authority (PSA)', 'Qatar Central Bank (QCB)'],
    lastUpdated: 'December 2026',
  },
  NZ: {
    countryId: 'NZ',
    countryName: 'New Zealand',
    defaultCurrency: 'NZD',
    salaryEnvironment:
      'New Zealand is a smaller, tighter labour market than Australia’s, anchored by Auckland’s commercial sector, Wellington’s public service, and strong agriculture, healthcare, and construction demand nationwide. Salaries are quoted gross and paid under PAYE, so the gap between the offer letter and the bank account is real and worth modelling. LivWorthy’s cost-of-living index puts Auckland at 72.9 against New York City at 100.',
    taxSystemOverview:
      'Inland Revenue (IRD) runs a clean five-band progressive scale under PAYE: 10.5% on income up to NZ$15,600, 17.5% up to $53,500, 30% up to $78,100, 33% up to $180,000, and 39% above that. There is no tax-free threshold and no separate social-security payroll tax schedule—one withholding system does nearly all of the work.',
    socialContributions:
      'The one universal payroll addition is the ACC earner levy—1.60% of earnings—which funds New Zealand’s no-fault accident compensation scheme and is collected through PAYE alongside income tax. Beyond that levy there is no employee social insurance contribution of the European kind; retirement saving runs through a national workplace savings scheme with employer matching, which employees can opt into or out of.',
    subnationalTaxation:
      'New Zealand has no state, regional, or city income tax. Your take-home pay on the same salary is identical in Auckland, Wellington, or Christchurch—only your rent and living costs change. Local councils levy property rates on owners, not income taxes on earners.',
    costOfLivingAndRegionalVariation:
      'Auckland is the clear cost peak: the country’s largest city, its main migration gateway, and its tightest housing market. Wellington offers a similar professional salary market with somewhat softer housing costs, while Christchurch and the regional centres deliver the strongest purchasing power in the country on ordinary professional salaries.',
    housingAffordability:
      'Housing absorbs the largest share of an Auckland pay packet. LivWorthy’s Stats NZ-based benchmark puts a typical 1-bedroom rental at NZ$2,050 a month (2-bedrooms around NZ$2,750), and rents are conventionally advertised weekly, which catches new arrivals off guard when they annualise an offer. Outside Auckland, the same salary typically frees up several hundred dollars a month.',
    purchasingPowerContext:
      'The New Zealand Dollar floats freely, so migrants paid in NZD carry genuine currency risk on money sent home—unlike the pegged Gulf currencies. What NZ offers instead is a moderate, transparent tax burden (a NZ$100,000 salary keeps roughly three-quarters of its gross after PAYE and the ACC levy) and a cost base well below Sydney or London.',
    dataProvenance: 'DERIVED',
    primarySources: ['Inland Revenue (IRD)', 'Stats NZ (Tatauranga Aotearoa)', 'Reserve Bank of New Zealand (RBNZ)'],
    lastUpdated: 'December 2026',
  },
  ES: {
    countryId: 'ES',
    countryName: 'Spain',
    defaultCurrency: 'EUR',
    salaryEnvironment:
      'Spain quotes salaries as an annual gross figure (salario bruto anual), and Madrid is the country’s pay capital: the capital region posts the highest average earnings in Spain, with finance, tech, consulting, and the public administration concentrated there, while Barcelona anchors a second hub in tech, pharma, and design. LivWorthy’s cost-of-living index puts Madrid at 58.6 against New York City at 100, with Barcelona slightly higher at 61.4 on housing pressure. One structural quirk shapes every Spanish payslip: contracts pay either 12 monthly payments or 14 (the 12 monthly payments plus extra payments—pagas extraordinarias—usually in June or July and at Christmas), which changes the size of each payment but never the annual tax.',
    taxSystemOverview:
      'The IRPF is a genuinely two-level tax. The state scale (art. 63 of the Ley del IRPF) runs from 9.5% to 24.5%, and each autonomous community legislates its own second scale on the same base; the two cuotas are added together. The €5,550 personal minimum is relieved separately inside each scale, and lower earners also get the art. 20 work-income reduction (up to €7,302, tapering away by €19,747.50 of net work income) plus the standard €2,000 of deductible expenses. On a €50,000 Madrid salary the combined effective burden—income tax plus social contributions—comes to about 27.6%, noticeably gentler than Germany or France at the same pay.',
    socialContributions:
      'Employees pay Seguridad Social at a flat 6.50% in 2026 (4.70% contingencias comunes, 1.55% unemployment, 0.10% professional training, plus the 0.15% employee share of the MEI intergenerational-equity mechanism) on earnings up to the maximum contribution base of €61,214.40 a year. Above that base, pay attracts only the small employee share of the cuota de solidaridad (0.19%–0.24% on the excess, 2026 rates). The employer carries the much larger share—roughly 30% on top of gross—which is why Spanish employers negotiate in total-cost terms.',
    subnationalTaxation:
      'The autonomous community you work in moves your net pay by real money. Madrid legislates the lightest scale in mainland Spain—8.5% rising to just 20.5%, on its own slightly wider brackets, with an increased regional personal minimum of €5,956.65. Catalonia, after its 2025 reform (Decreto-ley 5/2025), runs 9.5% to 25.5% across eight brackets. On €50,000 gross, Madrid keeps €36,190 a year against €35,308 in Catalonia—€883 a year for the same job. Communities that have not legislated their own scale fall under the statutory default scale of art. 74, and the foral territories (Basque Country and Navarra) run their own tax agencies entirely.',
    costOfLivingAndRegionalVariation:
      'Madrid combines the country’s highest salaries with a cost base that is moderate by Western European standards: a cost-of-living index of 58.6 (NYC = 100). Barcelona indexes slightly higher at 61.4, driven by its tighter rental market, while Valencia, Sevilla, and the northern cities sit well below both. The practical result is that a Madrid salary stretches further than the same nominal pay in Paris, Amsterdam, or Munich.',
    housingAffordability:
      'Rent is the budget line that decides life in Madrid. LivWorthy’s derived benchmark puts a 50 m² 1-bedroom apartment at €1,170 a month (idealista Sep 2026 average asking rent €23.4/m², Tier 2/derived; 2-bedrooms at 70 m² derive to €1,638, likely overstated by the small-unit skew), with central districts like Salamanca and Chamberí pricing above the benchmark and metro-connected districts outside the M-30 below it. Against the €3,016 monthly net of a €50,000 salary (12 pagas), that benchmark rent absorbs about 39% of take-home pay—manageable by capital-city standards, but the first thing to negotiate around.',
    purchasingPowerContext:
      'Spain’s purchasing-power story is the mirror image of the Gulf: taxes are real but moderate, public healthcare removes the insurance line from most budgets, and everyday costs—groceries, eating out, regional transport—run well below northern Europe. On benchmark Madrid costs (about €2,065 a month all-in for a single renter; rent derived, rest modeled), a €50,000 salary leaves roughly €950 a month of savings capacity, which is why Madrid keeps climbing relocation shortlists for mid-career professionals.',
    dataProvenance: 'DERIVED',
    primarySources: ['Agencia Estatal de Administración Tributaria (AEAT)', 'Tesorería General de la Seguridad Social (TGSS)', 'Instituto Nacional de Estadística (INE)'],
    lastUpdated: 'December 2026',
  },
  FR: {
    countryId: 'FR',
    countryName: 'France',
    defaultCurrency: 'EUR',
    salaryEnvironment:
      'France quotes salaries as an annual gross (salaire brut annuel), and the Paris region dominates professional pay: headquarters, finance, tech, and luxury concentrate in Île-de-France, with Lyon, Nantes, and Toulouse forming a second tier. LivWorthy’s cost-of-living index puts Paris at 76.3 against New York City at 100—the most expensive city in this guide set after London and the US hubs. French payslips are famously long: a €65,000 gross salary passes through roughly twenty contribution lines before it becomes the net that lands in the bank, and understanding which lines are tax and which are social insurance is the key to reading any French offer.',
    taxSystemOverview:
      'Income tax (impôt sur le revenu) is assessed on the household, not the individual. After the 10% abattement for work expenses, the progressive barème—0% to €11,600, then 11%, 30%, 41%, and 45% (2025 income)—is applied per part of the quotient familial: 1 part for a single person, 2 for a couple, plus half-parts and full parts for children. The advantage from the extra parts is capped (€1,807 per half-part for 2025 income, with a higher €4,262 cap for a single parent’s first child), a décote softens the bill for low-tax households, and since 2019 the tax is collected monthly through the prélèvement à la source. On a €65,000 single salary in Paris, the final impôt is €7,523—an effective income-tax rate of about 11.6%, far below what the marginal brackets suggest.',
    socialContributions:
      'The heavy lifting on a French payslip is social, not fiscal. Employee cotisations take about 20.7% of a €65,000 gross: CSG/CRDS at 9.7% on 98.25% of pay, assurance vieillesse at 6.90% up to the plafond de la Sécurité sociale (€48,060 in 2026) plus 0.40% uncapped, and the Agirc-Arrco supplementary pension (4.01% below the plafond, 9.72% above it, plus the CET). Those contributions buy the pension, healthcare, and unemployment system—which is why French net pay looks low next to gross while household budgets carry no health-insurance line. Cadre (executive-status) employees add a small APEC contribution on top.',
    subnationalTaxation:
      'France has no regional or municipal income tax: the barème, the quotient familial, and the caps are identical in Paris, Lyon, or Lille. Where you live changes your rent, not your tax rate—which makes the Paris decision a pure cost-of-living calculation, unlike Spain or Germany where the region moves the tax itself.',
    costOfLivingAndRegionalVariation:
      'Paris is the clear cost peak of France (index 76.3, NYC = 100), and the premium is almost entirely housing. Lyon and Nantes deliver professional salary markets at materially lower rents, and the gap between a Paris net and a Lyon net buys noticeably more life outside the capital. Inside Paris, the benchmark basket assumes metro-zone living; moving one ring out trades commute time for several hundred euros a month.',
    housingAffordability:
      'LivWorthy’s INSEE-based benchmark puts a typical Paris 1-bedroom at €1,500 a month (2-bedrooms around €2,200), before charges and the taxe d’habitation that now applies only to second homes. Against the €3,669 monthly net of a €65,000 salary, that rent absorbs about 41% of take-home pay—the tightest housing ratio in this guide set, and the reason Paris offers must be judged on net-after-rent, not on gross.',
    purchasingPowerContext:
      'France trades headline net pay for services: healthcare is covered through the cotisations already deducted, the Navigo pass covers all Paris-region transit for €86.40 a month, and childcare and family benefits (allocations familiales) sit outside the payslip entirely. On benchmark Paris costs (about €2,686 a month for a single renter), a €65,000 salary leaves roughly €983 a month of savings capacity—and a couple filing jointly on the same single salary keeps about €420 a month more, because the quotient familial cuts the impôt from €7,523 to €2,490.',
    dataProvenance: 'DERIVED',
    primarySources: ['Direction Générale des Finances Publiques (DGFiP)', 'URSSAF', 'Institut national de la statistique et des études économiques (INSEE)'],
    lastUpdated: 'December 2026',
  },
  FI: {
    countryId: 'FI',
    countryName: 'Finland',
    defaultCurrency: 'EUR',
    salaryEnvironment:
      'Finland’s professional labour market is concentrated in the Helsinki capital region (Uusimaa): technology around Espoo and Helsinki, a large public sector, healthcare, and a strong engineering and gaming industry. Salaries are quoted as a gross monthly figure, and collective agreements set floors in most sectors. Statistics Finland puts median full-time earnings at €3,739 a month nationally and €3,967 a month in the Helsinki region, so a €4,000 monthly salary is almost exactly the capital-region median. LivWorthy’s cost-of-living index puts Helsinki at 71.9 against New York City at 100.',
    taxSystemOverview:
      'Finland runs a dual earned-income tax. The state applies a progressive scale (Act 1140/2025): 12.64% from the first euro, rising through 19% and 30.25% to 33.25% above €40,100 and 37.5% above €52,100 of pure earned income. Two reliefs shape the final bill: the työtulovähennys work income credit (18% of work income, max €3,430 plus €105 per child, offset against state tax first) and the perusvähennys basic deduction in municipal taxation (max €4,265). A small public broadcasting (YLE) tax — 2.5% above €15,150, capped at €160 — completes the national layer. Finland taxes individuals separately; there is no joint filing for spouses. On a €48,000 Helsinki salary, total deductions are €11,980 a year (25.0%), leaving €3,001.65 a month.',
    socialContributions:
      'The employee’s statutory contributions are pension-led. The TyEL earnings-related pension contribution is 7.30% of wages in 2026 for all ages — the higher rate that used to apply at ages 53–62 was abolished — and it accrues the employee’s own pension. Unemployment insurance takes 0.89%, and health insurance adds a 0.88% daily allowance contribution on wages plus a 1.10% medical care contribution levied on the municipal tax base. All three wage-based contributions are tax-deductible. Employers pay substantially larger shares on top (the average total TyEL contribution is 24.90%), none of which touches the payslip net.',
    subnationalTaxation:
      'The municipal layer is Finland’s defining tax feature: every home municipality sets its own income tax rate, and it is a real pay variable. For 2026 the mainland rates run from 4.70% in Kauniainen to 10.90% in Pomarkku, with an official average of 7.60%; Helsinki and Espoo both charge 5.30% and Vantaa 6.40% (Vero decision VH/6585/00.01.00/2025). On the same €48,000 salary, moving from Helsinki to the highest-rate municipality costs about €2,402 a year in extra municipal tax. Members of the Evangelical Lutheran or Orthodox church additionally pay church tax at their parish rate (1.00–2.00% Lutheran, 1.75–2.25% Orthodox); non-members pay none.',
    costOfLivingAndRegionalVariation:
      'Helsinki is Finland’s clear cost peak, and the premium is mostly housing: Statistics Finland’s rent statistics put non-subsidised Helsinki rents at €21.37 per square metre per month in 2026. Tampere, Turku, and Oulu offer professional labour markets at materially lower rents, but their municipal tax rates (7.60%, 7.10%, and 8.10%) claw back part of the saving — in Finland the rent-versus-tax trade-off has to be computed, not assumed. Smaller university cities such as Jyväskylä and Kuopio deliver the strongest purchasing power on ordinary salaries.',
    housingAffordability:
      'LivWorthy’s Statistics Finland-based Helsinki benchmark puts a typical studio at €800 a month and a 1-bedroom (kaksio) at €1,020 — about 34% of the €3,002 monthly net on a €48,000 salary. A large municipal and cooperative housing stock, plus the general housing allowance (yleinen asumistuki) for lower-income households, keeps Helsinki rents below the other Nordic capitals. Public transport rarely needs supplementing with a car: the HSL AB-zone season ticket is €73.90 a month.',
    purchasingPowerContext:
      'Finland is a euro-area member, so euro earners face no currency conversion on savings. What the Finnish payslip buys beyond its net is service coverage: healthcare through the public system with small capped user fees, municipal early childhood education capped at €335 a month per child (from August 2026), and free education. On benchmark Helsinki costs of about €2,009 a month for a single renter, a €48,000 salary leaves roughly €993 a month of savings capacity — about a third of take-home pay.',
    dataProvenance: 'DERIVED',
    primarySources: ['Finnish Tax Administration (Verohallinto)', 'Statistics Finland (Tilastokeskus)', 'Bank of Finland (Suomen Pankki)'],
    lastUpdated: 'December 2026',
  },
};

export function renderCountryEditorialHtml(countryId: string): string {
  const profile = VERIFIED_COUNTRY_EDITORIAL[countryId];
  if (!profile) return '';

  return `
    <div class="mt-8 space-y-8">
      <!-- Section 1: National Salary & Employment Context -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">National Salary &amp; Employment Environment in ${profile.countryName}</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.salaryEnvironment}
        </p>
      </section>

      <!-- Section 2: Statutory Tax System Overview -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Personal Income Tax System &amp; Statutory Brackets</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.taxSystemOverview}
        </p>
      </section>

      <!-- Section 3: Mandatory Social Contributions -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Mandatory Social Contributions &amp; Public Insurance</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.socialContributions}
        </p>
      </section>

      <!-- Section 4: Subnational Taxation -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Subnational, Regional &amp; Municipal Tax Considerations</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.subnationalTaxation}
        </p>
      </section>

      <!-- Section 5: Cost of Living Variation -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">National Cost of Living &amp; Inter-Metropolitan Disparities</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.costOfLivingAndRegionalVariation}
        </p>
      </section>

      <!-- Section 6: Housing Affordability -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">Housing Market Dynamics &amp; Rental Affordability</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.housingAffordability}
        </p>
      </section>

      <!-- Section 7: Currency & Purchasing Power -->
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-[#102A2E]">National Currency &amp; Global Purchasing Power Context</h2>
        <p class="text-sm text-slate-700 leading-relaxed">
          ${profile.purchasingPowerContext}
        </p>
      </section>

      <!-- Section 8: Data Provenance & Freshness -->
      <section class="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
        <div class="flex items-center justify-between">
          <span class="font-bold text-slate-900">Data Provenance:</span>
          <span class="px-2 py-0.5 rounded font-bold bg-slate-200 text-slate-800">${profile.dataProvenance === 'DERIVED' ? 'DERIVED / MODELED ESTIMATE' : profile.dataProvenance}</span>
        </div>
        <div>
          <span class="font-semibold text-slate-700">Primary Official Sources:</span>
          <span class="text-slate-600">${profile.primarySources.join(', ')}</span>
        </div>
        <div class="text-slate-500">
          Last reviewed: ${profile.lastUpdated} • Methodology: Statutory tax tables for tax figures; salary, rent and everyday-cost ranges are LivWorthy modeled estimates unless a source is named inline.
        </div>
      </section>
    </div>
  `;
}
