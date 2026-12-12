import { getDictionary, SupportedLocale, TIER_1_LOCALES } from '../src/lib/i18n';
import { SUPPORTED_LOCALES } from '../src/lib/i18n/config';
import { LONG_FORM_LOCALES } from '../src/lib/i18n/long-form';
import { getLocalizedCityDisplayName, getLocalizedCountryDisplayName } from '../src/lib/i18n/locations';
import { renderCalculatorEducationalHtml } from '../src/data/calculator-educational-content';

export interface ToolSeoPage {
  relativePath: string;
  canonicalUrl: string;
  title: string;
  description: string;
  robots: 'index, follow' | 'noindex, follow';
  bodyContent: string;
  structuredData: any;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: number;
  lang?: string;
  dir?: 'ltr' | 'rtl';
}

export type CoreToolSlug =
  | 'salary-worth'
  | 'salary-needed'
  | 'salary-after-tax'
  | 'cost-of-living'
  | 'compare'
  | 'job-offers'
  | 'budget-tracker'
  | 'retirement-tracker'
  | 'retire-abroad';

export const CORE_TOOL_SLUGS: CoreToolSlug[] = [
  'salary-worth',
  'salary-needed',
  'salary-after-tax',
  'cost-of-living',
  'compare',
  'job-offers',
  'budget-tracker',
  'retirement-tracker',
  'retire-abroad',
];

interface ToolMetadataEntry {
  title: string;
  description: string;
  h1: string;
  lead: string;
  passage: string;
}

const TIER1_TOOL_METADATA: Record<string, Record<CoreToolSlug, ToolMetadataEntry>> = {
  en: {
    'salary-worth': {
      title: 'Is My Salary Enough? Living Worth Calculator | LivWorthy',
      description: 'Evaluate what your salary is truly worth after statutory taxes, fair market rent, and living essentials across 65 cities.',
      h1: 'Is My Salary Enough? Living Worth Calculator',
      lead: 'Direct Answer',
      passage: 'A salary is only as valuable as the disposable cash left after mandatory taxes and fair market housing.',
    },
    'salary-needed': {
      title: 'Salary Needed Calculator — Required Income for Living Costs | LivWorthy',
      description: 'Calculate the exact gross salary required to comfortably afford living expenses, fair market rent, and target savings.',
      h1: 'How Much Salary Do You Need?',
      lead: 'Income Requirement Solver',
      passage: 'Inverse mathematical solver computing the gross income required to cover median housing, living costs, and meet healthy savings targets.',
    },
    'salary-after-tax': {
      title: 'Take Home Pay Calculator | Salary After Tax & Paycheck Calculator | LivWorthy',
      description: 'Free take home pay and salary after tax calculator. Calculate exact paycheck withholdings, federal, state, and local income taxes across official tax brackets.',
      h1: 'Take Home Pay & Salary After Tax Calculator',
      lead: 'Statutory Payroll Engine',
      passage: 'Statutory take-home pay and paycheck calculator computing personal income tax, national insurance, FICA, and local withholdings to show your exact net cash earnings.',
    },
    'cost-of-living': {
      title: 'Cost of Living Calculator & City Benchmarks | LivWorthy',
      description: 'Comprehensive breakdown of housing, food, transportation, healthcare, and essential living costs across 65 cities.',
      h1: 'Cost of Living Calculator & City Benchmarks',
      lead: 'Living Cost Intelligence',
      passage: 'Empirical cost of living intelligence evaluating housing, grocery, transit, and healthcare budgets with official benchmarks.',
    },
    compare: {
      title: 'Compare Cities — Cost of Living & Salary Equivalent | LivWorthy',
      description: 'Compare salary purchasing power, tax burdens, and living costs side-by-side between two world cities.',
      h1: 'Compare Cities: Cost of Living & Salary Equivalent',
      lead: 'Bilateral City Comparison',
      passage: 'Direct side-by-side comparison of statutory tax retention, rental costs, and purchasing power between two destinations.',
    },
    'job-offers': {
      title: 'Job Offer Comparison Calculator | LivWorthy',
      description: 'Compare competing job offers factoring in base salary, bonuses, local taxes, relocation costs, and cost of living.',
      h1: 'Compare Job Offers Across Locations',
      lead: 'Total Compensation Evaluator',
      passage: 'Comprehensive compensation analysis evaluating gross pay against statutory tax retention and localized living expenses.',
    },
    'budget-tracker': {
      title: 'Personal Budget Tracker — Monthly Income, Expenses & Category Caps | LivWorthy',
      description: 'Track recurring income, expenses across 15 categories, monthly category caps, savings rate, and multi-month cash flow privately in your browser.',
      h1: 'Personal Budget Tracker & Cash Flow Planner',
      lead: 'Local-First Cash Flow Tool',
      passage: 'Monitor monthly income, living expenses, savings transfers, and category caps locally with full CSV and JSON export.',
    },
    'retirement-tracker': {
      title: 'Retirement Planner & Corpus Tracker | Real vs Nominal Projections | LivWorthy',
      description: 'Project retirement savings growth with annual contribution step-ups, Fisher inflation adjustment, pension integration, and scenario stress tests.',
      h1: 'Retirement Planner & Corpus Tracker',
      lead: 'Real Purchasing Power Model',
      passage: 'Calculate projected retirement balances in today’s purchasing power and future nominal values while avoiding pension double-counting.',
    },
    'retire-abroad': {
      title: 'Retire Abroad Calculator — International Cost, FX & Runway Comparison | LivWorthy',
      description: 'Compare verified city living costs, live or custom FX rates, portfolio runway, and official government tax, visa, and healthcare portals worldwide.',
      h1: 'Retire Abroad Feasibility & Cost Calculator',
      lead: 'Cross-Border Retirement Comparison',
      passage: 'Compare verified destination living expenses, currency exposure, and pension sustainability across global cities with primary-source citations.',
    },
  },
  es: {
    'salary-worth': {
      title: '¿Alcanza Mi Salario? Calculadora de Valor del Sueldo | LivWorthy',
      description: 'Descubre cuánto rinde tu sueldo en 65 ciudades del mundo tras impuestos oficiales, alquiler HUD y gastos reales.',
      h1: '¿Es Suficiente Mi Salario? Calculadora de Poder Adquisitivo',
      lead: 'Respuesta Directa',
      passage: 'El valor real de un salario no se mide en bruto, sino en el dinero disponible tras impuestos y alquiler.',
    },
    'salary-needed': {
      title: 'Calculadora de Salario Necesario Para Vivir | LivWorthy',
      description: 'Calcula el sueldo bruto necesario para cubrir alquiler, gastos de vida y objetivos de ahorro en cualquier ciudad.',
      h1: '¿Cuánto Salario Necesitas Para Vivir?',
      lead: 'Cálculo de Ingreso Requerido',
      passage: 'Calcula el salario bruto necesario para financiar vivienda, manutención y mantener una tasa saludable de ahorro.',
    },
    'salary-after-tax': {
      title: 'Calculadora de Salario Neto Tras Impuestos | LivWorthy',
      description: 'Calcula con precisión tu salario neto tras retenciones fiscales federales, estatales y seguridad social.',
      h1: 'Calculadora de Salario Neto Tras Impuestos',
      lead: 'Cálculo Fiscal Directo',
      passage: 'Calcula las deducciones de impuestos sobre la renta y seguridad social para determinar tu sueldo neto real.',
    },
    'cost-of-living': {
      title: 'Calculadora de Costo de Vida y Presupuesto Mensual | LivWorthy',
      description: 'Desglose detallado de vivienda, alimentación, transporte y gastos esenciales en 65 ciudades.',
      h1: 'Calculadora de Costo de Vida y Presupuesto',
      lead: 'Costos de Vida Reales',
      passage: 'Datos empíricos de alquiler oficial y precios de consumo para calcular tu presupuesto mensual en cada ciudad.',
    },
    compare: {
      title: 'Comparador de Ciudades: Salario y Costo de Vida | LivWorthy',
      description: 'Compara el poder adquisitivo, carga fiscal y gastos de vida entre dos ciudades internacionales.',
      h1: 'Comparar Ciudades: Salario Equivalente y Costo de Vida',
      lead: 'Comparativa Bilateral',
      passage: 'Comparación directa de retenciones fiscales, alquileres y poder de compra entre dos ciudades.',
    },
    'job-offers': {
      title: 'Comparador de Ofertas de Trabajo y Sueldo Real | LivWorthy',
      description: 'Compara ofertas laborales considerando sueldo base, bonos, impuestos locales y costo de vida.',
      h1: 'Comparar Ofertas de Empleo y Salario',
      lead: 'Evaluador de Compensación Total',
      passage: 'Pondera ofertas brutas frente a retenciones impositivas y costo de vida para calcular el beneficio neto real.',
    },
    'budget-tracker': {
      title: 'Control de Presupuesto Personal y Flujo Mensual | LivWorthy',
      description: 'Registra ingresos, gastos en 15 categorías, límites mensuales y tasa de ahorro con almacenamiento privado en tu navegador.',
      h1: 'Control de Presupuesto Personal',
      lead: 'Gestión de Flujo Local',
      passage: 'Supervisa ingresos mensuales, gastos por categoría, alertas de presupuesto y reportes intermensuales sin cuentas externas.',
    },
    'retirement-tracker': {
      title: 'Planificador de Jubilación y Capital Necesario | LivWorthy',
      description: 'Proyecta tu patrimonio de jubilación en poder adquisitivo real y nominal con incremento anual de aportaciones y pensiones.',
      h1: 'Planificador de Jubilación y Fondo',
      lead: 'Modelo Real vs Nominal',
      passage: 'Simula acumulación y retiro ajustados a inflación con comparación de escenarios conservador, base y optimista.',
    },
    'retire-abroad': {
      title: 'Calculadora de Jubilación en el Extranjero | LivWorthy',
      description: 'Compara el costo de vida verificado entre ciudades, tipo de cambio, duración del patrimonio y portales fiscales oficiales.',
      h1: 'Calculadora de Jubilación en el Extranjero',
      lead: 'Viabilidad Financiera Internacional',
      passage: 'Evalúa presupuestos en destino, margen por imprevistos y enlaces gubernamentales sobre impuestos, pensión y visados.',
    },
  },
  fr: {
    'salary-worth': {
      title: 'Mon Salaire est-il Suffisant ? Valeur du Salaire | LivWorthy',
      description: 'Évaluez la valeur réelle de votre salaire net après impôts, loyer et dépenses essentielles dans 65 métropoles.',
      h1: 'Mon Salaire est-il Suffisant ?',
      lead: 'Réponse Directe',
      passage: 'La valeur d’une rémunération dépend de ce qu’il reste après l’impôt sur le revenu et le loyer médian.',
    },
    'salary-needed': {
      title: 'Calculateur de Salaire Nécessaire pour Vivre | LivWorthy',
      description: 'Calculez le salaire brut requis pour financer votre loyer, vos dépenses essentielles et vos objectifs d’épargne.',
      h1: 'Quel Salaire Pour Bien Vivre ?',
      lead: 'Revenu Requis',
      passage: 'Détermine le revenu brut indispensable pour couvrir le logement médian et les charges courantes sans déficit.',
    },
    'salary-after-tax': {
      title: 'Calculateur de Salaire Net Après Impôts | LivWorthy',
      description: 'Calculez votre salaire net exact après prélèvement à la source, cotisations sociales et tranches fiscales.',
      h1: 'Calculateur de Salaire Net Après Impôts',
      lead: 'Calcul Fiscal Direct',
      passage: 'Simule l’impôt sur le revenu et les charges sociales obligatoires pour obtenir votre revenu net disponible.',
    },
    'cost-of-living': {
      title: 'Calculateur du Coût de la Vie & Budget Mensuel | LivWorthy',
      description: 'Analyse détaillée des loyers, de l’alimentation, des transports et de la santé dans 65 métropoles.',
      h1: 'Calculateur du Coût de la Vie',
      lead: 'Indice du Coût de la Vie',
      passage: 'Repères chiffrés sur le logement et les dépenses courantes pour anticiper votre budget réel par ville.',
    },
    compare: {
      title: 'Comparateur de Villes : Salaires et Coût de la Vie | LivWorthy',
      description: 'Comparez le pouvoir d’achat, la fiscalité et le coût de la vie entre deux métropoles mondiales.',
      h1: 'Comparateur de Villes : Coût de la Vie & Pouvoir d’Achat',
      lead: 'Comparaison Bilatérale',
      passage: 'Mise en miroir des prélèvements fiscaux, du logement et du reste à vivre entre deux métropoles.',
    },
    'job-offers': {
      title: 'Comparateur d’Offres d’Emploi & Rémunération | LivWorthy',
      description: 'Comparez deux offres d’embauche en intégrant salaire brut, primes, fiscalité locale et coût de la vie.',
      h1: 'Comparateur d’Offres d’Emploi',
      lead: 'Évaluation Globale de la Rémunération',
      passage: 'Analyse la rémunération brute face aux cotisations et aux dépenses locales pour révéler l’offre la plus avantageuse.',
    },
    'budget-tracker': {
      title: 'Suivi de Budget Personnel & Trésorerie | LivWorthy',
      description: 'Suivez vos revenus, dépenses sur 15 catégories, plafonds mensuels et taux d’épargne localement dans votre navigateur.',
      h1: 'Suivi de Budget Personnel',
      lead: 'Trésorerie Locale Confidentielle',
      passage: 'Analysez revenus récurrents, dépenses courantes, plafonds budgétaires et rapports mensuels sans serveur distant.',
    },
    'retirement-tracker': {
      title: 'Planificateur de Retraite & Capital Cible | LivWorthy',
      description: 'Simulez la constitution et la durée de votre capital retraite en pouvoir d’achat réel avec revalorisation et pensions.',
      h1: 'Planificateur de Retraite',
      lead: 'Pouvoir d’Achat Réel vs Nominal',
      passage: 'Calculez le capital nécessaire net de pensions et testez plusieurs hypothèses de rendement et d’inflation.',
    },
    'retire-abroad': {
      title: 'Calculateur Retraite à l’Étranger | LivWorthy',
      description: 'Comparez le coût de la vie vérifié entre votre ville et votre destination avec change réel et sources gouvernementales.',
      h1: 'Calculateur Retraite à l’Étranger',
      lead: 'Comparaison Internationale de Retraite',
      passage: 'Estimez votre excédent mensuel à l’étranger, la durée du portefeuille et accédez aux portails fiscaux officiels.',
    },
  },
  ar: {
    'salary-worth': {
      title: 'هل راتبي كافٍ؟ حاسبة القيمة الحقيقية للراتب | ليف ورثي',
      description: 'احسب القيمة الحقيقية لراتبك بعد خصم الضرائب والإيجار والمصاريف في 65 مدينة عالمية.',
      h1: 'هل راتبي كافٍ للعيش في المدينة؟',
      lead: 'إجابة مباشرة',
      passage: 'لا تُقاس قيمة الراتب بالرقم الإجمالي، بل بما يتبقى بعد خصم الضرائب الإلزامية وإيجار السكن العادل.',
    },
    'salary-needed': {
      title: 'حاسبة الراتب المطلوب لتغطية تكاليف المعيشة | ليف ورثي',
      description: 'احسب الراتب الإجمالي المطلوب لتغطية نفقات السكن والمعيشة وتحقيق نسبة ادخار آمنة في مدينتك.',
      h1: 'كم راتب تحتاج للعيش بارتياح؟',
      lead: 'تقدير الدخل المطلوب',
      passage: 'معادلة حسابية عكسية تحدد الراتب الإجمالي اللازم لتحمل تكاليف السكن المعتدل والاحتياجات الأساسية مع الادخار.',
    },
    'salary-after-tax': {
      title: 'حاسبة الراتب الصافي بعد خصم الضرائب | ليف ورثي',
      description: 'احسب راتبك الصافي بدقة بعد استقطاعات ضريبة الدخل والتأمينات الاجتماعية عبر الأنظمة القانونية الرسمية.',
      h1: 'حاسبة الراتب الصافي بعد الضرائب',
      lead: 'حساب ضريبي مباشر',
      passage: 'تحسب ضريبة الدخل النظامية واشتراكات التأمين الاجتماعي لتحديد صافي الدخل الحقيقي بدقة.',
    },
    'cost-of-living': {
      title: 'حاسبة تكلفة المعيشة والمصاريف الشهرية | ليف ورثي',
      description: 'تفصيل شامل لتكاليف الإيجار والغذاء والمواصلات والرعاية الصحية في 65 مدينة عالمية.',
      h1: 'حاسبة تكلفة المعيشة وميزانية المدينة',
      lead: 'مؤشرات المعيشة',
      passage: 'بيانات معيشية حقيقية تقيس تكاليف السكن والسلع الأساسية والمواصلات لتقييم القدرة الشرائية في كل مدينة.',
    },
    compare: {
      title: 'مقارنة المدن: تكلفة المعيشة والراتب المكافئ | ليف ورثي',
      description: 'قارن القدرة الشرائية للرواتب والعبء الضريبي ونفقات المعيشة جنباً إلى جنب بين مدينتين عالميتين.',
      h1: 'مقارنة المدن: تكلفة المعيشة والراتب المكافئ',
      lead: 'مقارنة ثنائية للمدن',
      passage: 'مقارنة مباشرة بين الأنظمة الضريبية وأسعار الإيجارات والقدرة الشرائية بين وجهتين مختلفتين.',
    },
    'job-offers': {
      title: 'مقارنة عروض العمل والتعويضات الحقيقية | ليف ورثي',
      description: 'قارن بين عروض التوظيف المتنافسة مع احتساب الراتب الأساسي والمكافآت والضرائب وتكاليف المعيشة.',
      h1: 'مقارنة عروض العمل والرواتب',
      lead: 'تقييم الحزمة المالية الإجمالية',
      passage: 'يحلل العروض الوظيفية مقابل الأنظمة الضريبية ونفقات السكن لكشف العرض الأفضل فعلياً.',
    },
    'budget-tracker': {
      title: 'متتبع الميزانية الشخصية والتدفق النقدي | ليف ورثي',
      description: 'سجّل الدخل والمصروفات عبر 15 فئة وحدد حدود الميزانية الشهرية بخصوصية كاملة داخل المتصفح.',
      h1: 'متتبع الميزانية الشخصية',
      lead: 'إدارة الميزانية محلياً',
      passage: 'راقب الدخل الشهري ونسبة الادخار وتقارير الشهور المتعددة مع تصدير CSV وJSON بخصوصية تامة.',
    },
    'retirement-tracker': {
      title: 'مخطط التقاعد ورأس المال المطلوب | ليف ورثي',
      description: 'احسب نمو مدخرات التقاعد بالقيمة الحقيقية والاسمية مع احتساب التضخم والمعاش التقاعدي واختبارات السيناريوهات.',
      h1: 'مخطط التقاعد ورأس المال',
      lead: 'توقعات التقاعد المعدلة بالتضخم',
      passage: 'قارن بين السيناريو المتحفظ والأساسي والمتفائل وحدد الادخار الإضافي المطلوب لسد الفجوة.',
    },
    'retire-abroad': {
      title: 'حاسبة التقاعد في الخارج ومقارنة التكاليف | ليف ورثي',
      description: 'قارن تكاليف المعيشة الموثقة وأسعار الصرف واستدامة المحفظة مع روابط المصادر الحكومية الرسمية للضرائب والتأشيرات.',
      h1: 'حاسبة التقاعد في الخارج',
      lead: 'تقييم الجدوى المالية دولياً',
      passage: 'تحقق من الفائض الشهري وعمر المحفظة في الوجهة الجديدة مع توثيق المصادر الحكومية الرسمية.',
    },
  },
  de: {
    'salary-worth': {
      title: 'Reicht mein Gehalt? Lebenswert-Rechner | LivWorthy',
      description: 'Berechnen Sie, was Ihr Gehalt nach Steuern, Miete und Lebenshaltungskosten in 65 Städten wirklich wert ist.',
      h1: 'Reicht mein Gehalt zum Leben?',
      lead: 'Direkte Antwort',
      passage: 'Der reale Wert eines Gehalts bemisst sich an der verbleibenden Kaufkraft nach Steuern und Miete.',
    },
    'salary-needed': {
      title: 'Benötigtes Gehalt Berechnen — Einkommensrechner | LivWorthy',
      description: 'Ermitteln Sie das erforderliche Bruttogehalt zur Deckung von Mietkosten, Lebenshaltung und gewünschter Sparrate.',
      h1: 'Wie viel Gehalt brauchen Sie zum Leben?',
      lead: 'Einkommensbedarf',
      passage: 'Inverser Rechner zur Ermittlung des notwendigen Bruttoeinkommens für Miete, Lebenshaltung und nachhaltiges Sparen.',
    },
    'salary-after-tax': {
      title: 'Nettolohn-Rechner nach Steuern & Sozialabgaben | LivWorthy',
      description: 'Berechnen Sie Ihr exaktes Nettogehalt nach Lohnsteuer, Solidaritätszuschlag und Sozialversicherungsbeiträgen.',
      h1: 'Nettolohn-Rechner nach Steuern',
      lead: 'Direkte Steuerberechnung',
      passage: 'Berechnet gesetzliche Einkommensteuertarife und Sozialabgaben zur Ermittlung des tatsächlichen Nettoeinkommens.',
    },
    'cost-of-living': {
      title: 'Lebenshaltungskosten-Rechner & Städte-Vergleich | LivWorthy',
      description: 'Detaillierte Aufschlüsselung von Miete, Lebensmitteln, Mobilität und Gesundheitskosten in 65 Städten.',
      h1: 'Lebenshaltungskosten-Rechner',
      lead: 'Lebenshaltungskosten',
      passage: 'Fundierte Kostendaten zu Wohnungsmieten und Lebenshaltung zur realistischen Einschätzung Ihres Monatsbudgets.',
    },
    compare: {
      title: 'Städtevergleich: Gehalt & Lebenshaltungskosten | LivWorthy',
      description: 'Vergleichen Sie Kaufkraft, Steuerlast und Mietpreise zweier Städte direkt miteinander.',
      h1: 'Städte vergleichen: Gehaltsäquivalent & Lebenshaltung',
      lead: 'Bilateraler Städtevergleich',
      passage: 'Direkter Vergleich von Nettogehalt, Miete und realer Kaufkraft zwischen zwei Zielorten.',
    },
    'job-offers': {
      title: 'Jobangebot-Vergleich & Reale Gesamtvergütung | LivWorthy',
      description: 'Vergleichen Sie konkurrierende Jobangebote unter Berücksichtigung von Grundgehalt, Boni, Steuern und Wohnkosten.',
      h1: 'Jobangebote vergleichen',
      lead: 'Gesamtvergütungsvergleich',
      passage: 'Bewertet Bruttoangebote gegenüber gesetzlichen Abzügen und lokalen Lebenshaltungskosten.',
    },
    'budget-tracker': {
      title: 'Persönlicher Budget-Tracker & Haushaltsbuch | LivWorthy',
      description: 'Verfolgen Sie Einnahmen, Ausgaben in 15 Kategorien, Monatslimits und Sparquoten privat im Browser.',
      h1: 'Persönlicher Budget-Tracker',
      lead: 'Lokale Cashflow-Kontrolle',
      passage: 'Analysieren Sie Monatsbudgets, Überziehungen und Mehrjahrestrends inklusive CSV- und JSON-Export.',
    },
    'retirement-tracker': {
      title: 'Altersvorsorge- & Rentenplaner | LivWorthy',
      description: 'Berechnen Sie Ihr Zielkapital inflationsbereinigt und nominal inklusive Sparplan-Dynamisierung und Rentenanrechnung.',
      h1: 'Altersvorsorge- & Rentenplaner',
      lead: 'Reale vs. nominale Planung',
      passage: 'Vergleichen Sie konservative, Basis- und optimistische Szenarien für Ihren Kapitalbedarf im Ruhestand.',
    },
    'retire-abroad': {
      title: 'Ruhestand im Ausland — Kosten- & Machbarkeitsrechner | LivWorthy',
      description: 'Vergleichen Sie verifizierte Lebenshaltungskosten, Wechselkurse, Kapitalreichweite und offizielle Behördenportale weltweit.',
      h1: 'Ruhestand im Ausland vergleichen',
      lead: 'Internationaler Ruhestandsvergleich',
      passage: 'Prüfen Sie monatliche Kostenunterschiede und verifizierte Quellen zu Steuern, Rente, Visum und Gesundheit.',
    },
  },
  pt: {
    'salary-worth': {
      title: 'Meu Salário é Suficiente? Calculadora de Poder de Compra | LivWorthy',
      description: 'Calcule o poder de compra real do seu salário após impostos, aluguel e despesas essenciais em 65 cidades.',
      h1: 'Meu Salário é Suficiente Para Viver Bem?',
      lead: 'Resposta Direta',
      passage: 'O poder de compra de um salário é determinado pelo saldo disponível após descontos obrigatórios e moradia.',
    },
    'salary-needed': {
      title: 'Calculadora de Salário Necessário Para Viver | LivWorthy',
      description: 'Calcule a renda bruta necessária para cobrir aluguel, despesas essenciais e metas de poupança na sua cidade.',
      h1: 'Quanto Salário Você Precisa Para Viver?',
      lead: 'Renda Necessária',
      passage: 'Modelo inverso que calcula o salário bruto exigido para moradia digna, alimentação e reserva financeira.',
    },
    'salary-after-tax': {
      title: 'Calculadora de Salário Líquido Após Impostos | LivWorthy',
      description: 'Calcule seu salário líquido exato após deduções do IRPF, seguridade social e contribuições oficiais.',
      h1: 'Calculadora de Salário Líquido Após Impostos',
      lead: 'Cálculo Fiscal Direto',
      passage: 'Dedução progressiva de imposto de renda e encargos sociais para calcular o rendimento líquido real.',
    },
    'cost-of-living': {
      title: 'Calculadora de Custo de Vida e Despesas Mensais | LivWorthy',
      description: 'Detalhamento completo de moradia, alimentação, transporte e saúde em 65 cidades pelo mundo.',
      h1: 'Calculadora de Custo de Vida',
      lead: 'Orçamento e Custo de Vida',
      passage: 'Métricas oficiais de aluguel e despesas recorrentes para planejamento orçamentário transparente.',
    },
    compare: {
      title: 'Comparador de Cidades: Salário e Custo de Vida | LivWorthy',
      description: 'Compare o poder de compra, impostos e despesas de moradia entre duas cidades do mundo.',
      h1: 'Comparar Cidades: Salário Equivalente e Custo de Vida',
      lead: 'Comparativo Bilateral',
      passage: 'Análise lado a lado de retenção tributária, moradia e poder de compra real.',
    },
    'job-offers': {
      title: 'Comparador de Propostas de Emprego e Salário Real | LivWorthy',
      description: 'Compare propostas de emprego considerando salário base, bônus, tributação e custo de vida no destino.',
      h1: 'Comparar Propostas de Emprego',
      lead: 'Avaliador de Remuneração Total',
      passage: 'Analisa o pacote salarial frente a impostos e despesas essenciais para revelar a proposta mais vantajosa.',
    },
    'budget-tracker': {
      title: 'Rastreador de Orçamento Pessoal e Fluxo Mensal | LivWorthy',
      description: 'Controle receitas, despesas em 15 categorias, limites mensais e taxa de poupança diretamente no navegador.',
      h1: 'Rastreador de Orçamento Pessoal',
      lead: 'Orçamento Privado Local',
      passage: 'Acompanhe gastos mensais, metas por categoria e tendências com exportação CSV e JSON segura.',
    },
    'retirement-tracker': {
      title: 'Planejador de Aposentadoria e Patrimônio | LivWorthy',
      description: 'Projete seu patrimônio em poder de compra real e nominal com aportes crescentes, pensões e cenários.',
      h1: 'Planejador de Aposentadoria',
      lead: 'Projeção Real Ajustada à Inflação',
      passage: 'Simule patrimônio necessário, aporte extra mensal e longevidade da carteira sem dupla contagem.',
    },
    'retire-abroad': {
      title: 'Calculadora de Aposentadoria no Exterior | LivWorthy',
      description: 'Compare custos verificados entre origem e destino, câmbio ao vivo ou manual e portais oficiais de visto e imposto.',
      h1: 'Calculadora de Aposentadoria no Exterior',
      lead: 'Viabilidade Internacional',
      passage: 'Avalie custos mensais, autonomia financeira no exterior e consulte portais governamentais verificados.',
    },
  },
  hi: {
    'salary-worth': {
      title: 'क्या मेरी सैलरी पर्याप्त है? क्रय शक्ति कैलकुलेटर | लिववर्दी',
      description: 'जानिए आधिकारिक टैक्स, किराया और आवश्यक खर्चों के बाद 65 वैश्विक शहरों में आपकी सैलरी की वास्तविक बचत क्या है।',
      h1: 'क्या मेरा वेतन पर्याप्त है?',
      lead: 'सीधा उत्तर',
      passage: 'सैलरी का वास्तविक महत्व केवल ग्रॉस पैकेज में नहीं, बल्कि टैक्स और मकान किराए के बाद बचने वाले इन-हैंड कैश में होता है।',
    },
    'salary-needed': {
      title: 'रहने के लिए कितनी सैलरी चाहिए — आवश्यकता कैलकुलेटर | लिववर्दी',
      description: 'जानिए अपने शहर में किराया, घरेलू खर्च और सुरक्षित बचत के लिए आपको कितने ग्रॉस वेतन की आवश्यकता है।',
      h1: 'रहने के लिए कितनी सैलरी चाहिए?',
      lead: 'आवश्यक आय का हिसाब',
      passage: 'मकान किराए और आवश्यक पारिवारिक खर्चों को कवर करने के लिए जरूरी सकल आय का सटीक निर्धारण।',
    },
    'salary-after-tax': {
      title: 'टैक्स के बाद इन-हैंड सैलरी कैलकुलेटर | लिववर्दी',
      description: 'आधिकारिक इनकम टैक्स और सामाजिक सुरक्षा कटौती के बाद अपनी सटीक इन-हैंड नेट सैलरी की गणना करें।',
      h1: 'टैक्स के बाद सैलरी कैलकुलेटर',
      lead: 'सीधा टैक्स हिसाब',
      passage: 'आधिकारिक टैक्स स्लैब और कटौतियों के आधार पर वास्तविक इन-हैंड मासिक और वार्षिक वेतन की गणना करता है।',
    },
    'cost-of-living': {
      title: 'रहने का खर्च कैलकुलेटर और शहरों की लागत | लिववर्दी',
      description: '65 शहरों में किराए, भोजन, परिवहन और दैनिक जीवन के खर्चों का संपूर्ण और प्रामाणिक विवरण।',
      h1: 'रहने का खर्च कैलकुलेटर',
      lead: 'मासिक जीवन यापन लागत',
      passage: 'आधिकारिक किराया मानकों और आवश्यक वस्तुओं की कीमतों के आधार पर वास्तविक जीवन यापन लागत का विश्लेषण।',
    },
    compare: {
      title: 'दो शहरों की तुलना: वेतन और रहने का खर्च | लिववर्दी',
      description: 'दो वैश्विक शहरों के बीच टैक्स, किराए और वास्तविक क्रय शक्ति की आमने-सामने तुलना करें।',
      h1: 'शहरों की तुलना: समान वेतन और रहने का खर्च',
      lead: 'दोहरा शहर तुलनात्मक विश्लेषण',
      passage: 'टैक्स कटौती, किराया स्तर और बचत क्षमता के आधार पर दो शहरों के बीच सीधा वित्तीय तुलनात्मक विश्लेषण।',
    },
    'job-offers': {
      title: 'जॉब ऑफर तुलना कैलकुलेटर और वास्तविक बचत | लिववर्दी',
      description: 'अलग-अलग शहरों के जॉब ऑफर्स की तुलना करें — टैक्स, किराया, बोनस और वास्तविक बचत क्षमता के साथ।',
      h1: 'जॉब ऑफर तुलना कैलकुलेटर',
      lead: 'कुल पैकेज और इन-हैंड तुलना',
      passage: 'सकल वेतन, टैक्स देनदारी और स्थानीय जीवन लागत को ध्यान में रखकर सर्वश्रेष्ठ करियर ऑफर का विश्लेषण।',
    },
    'budget-tracker': {
      title: 'व्यक्तिगत बजट ट्रैकर — आय, व्यय और बचत | लिववर्दी',
      description: 'मासिक आय, 15 व्यय श्रेणियाँ, बजट सीमा अलर्ट और नकदी प्रवाह को ब्राउज़र में निजी रूप से ट्रैक करें।',
      h1: 'व्यक्तिगत बजट ट्रैकर',
      lead: 'निजी स्थानीय बजट प्रबंधन',
      passage: 'नियमित आय, घरेलू खर्च और श्रेणी सीमाओं की निगरानी CSV व JSON बैकअप विकल्प के साथ करें।',
    },
    'retirement-tracker': {
      title: 'रिटायरमेंट प्लानर और कॉर्पस कैलकुलेटर | लिववर्दी',
      description: 'मुद्रास्फीति-समायोजित रिटायरमेंट फंड, मासिक योगदान वृद्धि और पेंशन ऑफसेट की सटीक गणना करें।',
      h1: 'रिटायरमेंट प्लानर और कॉर्पस ट्रैकर',
      lead: 'वास्तविक क्रय शक्ति मॉडल',
      passage: 'आज की कीमतों में आवश्यक लक्ष्य कॉर्पस और रूढ़िवादी, आधार व आशावादी परिदृश्यों की तुलना करें।',
    },
    'retire-abroad': {
      title: 'विदेश में रिटायरमेंट कैलकुलेटर और लागत तुलना | लिववर्दी',
      description: 'दो शहरों के सत्यापित जीवन खर्च, लाइव या कस्टम विनिमय दर और आधिकारिक टैक्स व वीज़ा स्रोतों की तुलना करें।',
      h1: 'विदेश में रिटायरमेंट कैलकुलेटर',
      lead: 'अंतरराष्ट्रीय रिटायरमेंट विश्लेषण',
      passage: 'गंतव्य शहर के खर्च, पोर्टफोलियो रनवे और प्रमाणित सरकारी पोर्टलों की जानकारी एक साथ देखें।',
    },
  },
  ur: {
    'salary-worth': {
      title: 'کیا میری تنخواہ کافی ہے؟ حقیقی قدر کیلکولیٹر | لِو ورتھی',
      description: 'جانئے ٹیکس کٹوتیوں، کرایہ اور لازمی اخراجات کے بعد 65 عالمی شہروں میں آپ کی تنخواہ کی حقیقی بچت کتنی ہے۔',
      h1: 'کیا میری تنخواہ کافی ہے؟',
      lead: 'براہ راست جواب',
      passage: 'کسی بھی تنخواہ کی اصل قدر اس رقم سے ناپی جاتی ہے جو لازمی انکم ٹیکس اور رہائشی کرایہ ادا کرنے کے بعد ہاتھ میں بچتی ہے۔',
    },
    'salary-needed': {
      title: 'باعزت گزارے کے لیے درکار تنخواہ کیلکولیٹر | لِو ورتھی',
      description: 'معلوم کریں کہ رہائشی کرایہ، اخراجات اور بچت کے لیے آپ کو کتنی مجموعی تنخواہ درکار ہے۔',
      h1: 'رہائش کے لیے کتنی تنخواہ درکار ہے؟',
      lead: 'لازمی آمدنی کا تعین',
      passage: 'گھر کے کرائے اور روزمرہ نفقات کو پورا کرنے کے لیے درکار مجموعی تنخواہ کا درست حسابی تعین۔',
    },
    'salary-after-tax': {
      title: 'ٹیکس کٹوتی کے بعد خالص تنخواہ کیلکولیٹر | لِو ورتھی',
      description: 'سرکاری انکم ٹیکس سلیبس اور سوشل سیکورٹی کٹوتیوں کے بعد اپنی درست خالص تنخواہ معلوم کریں۔',
      h1: 'ٹیکس کے بعد خالص تنخواہ کیلکولیٹر',
      lead: 'براہ راست ٹیکس تخمینہ',
      passage: 'سرکاری انکم ٹیکس قوانین اور کٹوتیوں کو لاگو کر کے درست ان ہینڈ تنخواہ کا حساب لگاتا ہے۔',
    },
    'cost-of-living': {
      title: 'رہائشی اخراجات کیلکولیٹر اور ماہانہ بجٹ | لِو ورتھی',
      description: '65 عالمی شہروں میں کرایہ، خوراک، ٹرانسپورٹ اور بنیادی اخراجات کا جامع و مستند تجزیہ۔',
      h1: 'رہائشی اخراجات اور ماہانہ بجٹ کیلکولیٹر',
      lead: 'ماہانہ رہائشی اخراجات',
      passage: 'شہر کے مستند کرایوں اور بنیادی اشیاء کی بنیاد پر ماہانہ اخراجات کا حقیقت پسندانہ تخمینہ۔',
    },
    compare: {
      title: 'دو شہروں کا موازنہ: تنخواہ اور رہائشی اخراجات | لِو ورتھی',
      description: 'دو شہروں کے درمیان ٹیکس بوجھ، کرایہ اور قوت خرید کا براہ راست اور مستند موازنہ کریں۔',
      h1: 'شہروں کا موازنہ: متبادل تنخواہ اور رہائشی لاگت',
      lead: 'دو طرفہ شہری موازنہ',
      passage: 'دو مقامات کے مابین ٹیکس، مکان کے کرایوں اور قوت خرید کا واضح اور تقابلی جائزہ۔',
    },
    'job-offers': {
      title: 'ملازمت کی پیشکشوں کا تقابلی جائزہ | لِو ورتھی',
      description: 'مختلف ملازمتوں کی پیشکشوں کا تقابل کریں بشمول بنیادی تنخواہ، بونس، مقامی ٹیکس اور اخراجات۔',
      h1: 'جاب آفر موازنہ کیلکولیٹر',
      lead: 'مجموعی معاوضے کا تجزیہ',
      passage: 'تنخواہ کی پیشکشوں کو ٹیکس اور رہائشی اخراجات کے پس منظر میں پرکھ کر حقیقی مالی فائدے کا تعین۔',
    },
    'budget-tracker': {
      title: 'ذاتی بجٹ ٹریکر — آمدنی اور اخراجات | لِو ورتھی',
      description: 'اپنے براؤزر میں نجی طور پر ماہانہ آمدنی، 15 اخراجاتی زمرے، بجٹ حدود اور بچت کی شرح ٹریک کریں۔',
      h1: 'ذاتی بجٹ ٹریکر',
      lead: 'محفوظ مقامی بجٹ نظام',
      passage: 'ماہانہ نقد بہاؤ، اضافی اخراجات کی تنبیہات اور کثیر ماہی رجحانات کا مکمل تجزیہ کریں۔',
    },
    'retirement-tracker': {
      title: 'ریٹائرمنٹ پلانر اور سرمایہ تخمینہ | لِو ورتھی',
      description: 'مہنگائی کے بعد حقیقی قوتِ خرید، سالانہ اضافی بچت اور پنشن کے ساتھ ریٹائرمنٹ فنڈ کا حساب لگائیں۔',
      h1: 'ریٹائرمنٹ پلانر اور فنڈ ٹریکر',
      lead: 'حقیقی بمقابلہ نامزد تخمینہ',
      passage: 'محتاط، بنیادی اور پُرامید منظرناموں کا موازنہ کریں اور درکار ماہانہ بچت معلوم کریں۔',
    },
    'retire-abroad': {
      title: 'بیرونِ ملک ریٹائرمنٹ کیلکولیٹر اور لاگت موازنہ | لِو ورتھی',
      description: 'مصدقہ شہری اخراجات، زرمبادلہ، سرمائے کی مدت اور سرکاری ٹیکس و ویزا پورٹلز کا موازنہ کریں۔',
      h1: 'بیرونِ ملک ریٹائرمنٹ کیلکولیٹر',
      lead: 'عالمی ریٹائرمنٹ موزونیت',
      passage: 'مطلوبہ ہدف سرمائے، ماہانہ سرپلس اور سرکاری رہنما اصولوں کی تصدیق ایک جگہ کریں۔',
    },
  },
  zh: {
    'salary-worth': {
      title: '全球薪水购买力与税后结余测算 | LivWorthy',
      description: '计算扣除各国法定税费、公允租金和必要生活开支后，全球65座核心城市的真实可支配薪资与储蓄。',
      h1: '我的薪水够用吗？薪资价值评估',
      lead: '核心摘要',
      passage: '薪资的真实购买力取决于扣除所得税、社保以及中位数房租后的实际结余。',
    },
    'salary-needed': {
      title: '舒适生活所需薪资计算器 | LivWorthy',
      description: '计算在目标城市覆盖公允中位数租金、必要开支并保持合理储蓄所需的税前薪资。',
      h1: '在城市生活需要多少薪资？',
      lead: '薪资门槛计算',
      passage: '逆向测算覆盖房租、生活成本并达到健康储蓄率所需的税前年薪与月薪基准。',
    },
    'salary-after-tax': {
      title: '全球法定税后净收入与个税计算器 (2026到手薪资) | LivWorthy',
      description: '权威测算美国、英国、瑞士等全球65城扣除法定个人所得税、社保金及各项扣除后的每月实际到手税后工资与真实可支配结余。',
      h1: '税后净收入计算器',
      lead: '法定个税直算',
      passage: '基于官方阶梯税率与法定社保标准，精确计算每月及每年实际可支配到手薪资。',
    },
    'cost-of-living': {
      title: '生活成本计算器与城市物价指数 | LivWorthy',
      description: '详细拆解全球65座核心城市的公允住房、餐饮食品、公共交通及医疗等必要开销。',
      h1: '城市生活成本与开支计算器',
      lead: '生活成本实测',
      passage: '基于官方租金与城市消费价格模型，全景呈现各城市的单人与家庭每月实际开支。',
    },
    compare: {
      title: '双城对比：生活成本与等效薪资测算 | LivWorthy',
      description: '横向对比两座国际都市的法定税负、住房租金及实际购买力平价。',
      h1: '城市对比：生活成本与对等薪资',
      lead: '城市双向对比',
      passage: '直接对比两座城市的税后薪酬保留率、房租负担以及维持同等生活品质所需的薪酬。',
    },
    'job-offers': {
      title: '求职录用薪酬对比计算器 | LivWorthy',
      description: '横向对比不同城市的多份工作录取信，综合考量基本薪资、奖金、法定个税及居住成本。',
      h1: '录取薪酬对比：真实所得评估',
      lead: '全面薪酬评估',
      passage: '综合评估基本工资、绩效奖金与当地法定税率及房租，揭示哪份工作能带来更高的实际可支配储蓄。',
    },
    'budget-tracker': {
      title: '个人预算追踪器 — 收支记录与分类预算 | LivWorthy',
      description: '在浏览器本地私密管理月度收入、15类支出、分类预算上限提醒与多月现金流趋势图表。',
      h1: '个人预算追踪与现金流管理',
      lead: '本地隐私财务工具',
      passage: '无需登录即可按月追踪日常消费与专项储蓄比例，支持CSV报表与JSON备份导入导出。',
    },
    'retirement-tracker': {
      title: '退休资金规划器 — 实际购买力与目标资产测算 | LivWorthy',
      description: '结合年供款递增与费雪实际收益率公式，分别展示名义未来金额与今日购买力并测算多情景结果。',
      h1: '退休资金规划与资产追踪器',
      lead: '实际购买力与情景分析',
      passage: '精准扣减退休金避免重复计算，量化提前或延迟退休两年及通胀变化对资金缺口的影响。',
    },
    'retire-abroad': {
      title: '海外退休可行性对比计算器 | LivWorthy',
      description: '对比源城市与海外退休目的地的验证生活成本、实时或手动汇率、资产续航年限及官方税务签证指引。',
      h1: '海外退休生活成本与可行性计算',
      lead: '跨国退休财务对比',
      passage: '清晰区分官方统计基准与自定义覆盖值，汇总经核验的各国税务、养老金、签证与医保官网来源。',
    },
  },
  ja: {
    'salary-worth': {
      title: '今の給料で足りる？給与の真の価値シミュレーター | LivWorthy',
      description: '法定税金・適正家賃・生活費を差し引いた後、世界65都市での実質的な手取り給与と貯蓄余力をシミュレーション。',
      h1: '今の給与で生活できますか？',
      lead: '要約・回答',
      passage: '給与の真の価値は、法定税金・社会保険料および住居費を控除した後に残る可処分所得によって決まります。',
    },
    'salary-needed': {
      title: '必要年収シミュレーター・生活に必要な給与水準 | LivWorthy',
      description: '希望都市での適正家賃、生活必需費、目標貯蓄を賄うために必要な総支給額（年収・月収）を試算します。',
      h1: '生活に必要な給与はいくらですか？',
      lead: '必要年収の試算',
      passage: '標準的な家賃水準と生活必需費を安定して維持するために必要な額面年収を逆算します。',
    },
    'salary-after-tax': {
      title: '手取り給与・税金社会保険料計算シミュレーター | LivWorthy',
      description: '所得税・住民税および社会保険料の法定控除後の実質手取り額を正確に試算します。',
      h1: '税引後手取り給与シミュレーター',
      lead: '法定控除後の手取り計算',
      passage: '所得税・住民税・社会保険料を控除した後の実質的な手取り給与と可処分所得を正確に算出します。',
    },
    'cost-of-living': {
      title: '生活費シミュレーター・世界各都市の物価水準 | LivWorthy',
      description: '世界65都市における家賃、食費、交通費、医療費など主要な生活費の内訳をシミュレーション。',
      h1: '生活費シミュレーターと都市別物価指数',
      lead: '生活費の内訳分析',
      passage: '公的データに基づく家賃と基礎生活必需費を体系化し、都市ごとの実質的な生活費を算出します。',
    },
    compare: {
      title: '都市間比較シミュレーター・給与と生活費の対比 | LivWorthy',
      description: '2つの世界主要都市間で税負担、家賃、実質的な購買力を並列比較します。',
      h1: '都市比較：生活費と必要等価給与',
      lead: '2都市の対比検証',
      passage: '都市間の税率差、家賃水準、可処分所得を直接比較し、同等の生活水準を維持する等価給与を算出します。',
    },
    'job-offers': {
      title: '内定・求人オファー比較シミュレーター | LivWorthy',
      description: '基本給、賞与、現地税制、生活費を総合的に加味し、競合するオファーの実質的な価値を比較します。',
      h1: '求人オファー比較シミュレーター',
      lead: '総合報酬・実質手取りの評価',
      passage: '総支給額のみにとらわれず、各都市の税負担と生活費を控除した真の可処分所得を対比します。',
    },
    'budget-tracker': {
      title: 'パーソナル家計・予算トラッカー | LivWorthy',
      description: 'ブラウザ内ローカル保存で収入・15カテゴリの支出・月次予算上限・複数月キャッシュフロー推移を管理します。',
      h1: 'パーソナル家計・予算トラッカー',
      lead: 'ローカル専用家計管理',
      passage: '定期収支の月次換算や予算超過アラートを可視化し、CSVおよびJSONでの安全なバックアップに対応します。',
    },
    'retirement-tracker': {
      title: '老後資金・リタイアメントプランナー | LivWorthy',
      description: '年次積立増加・フィッシャー実質利回り・年金控除を反映し、実質購買力と将来名目額を分離試算します。',
      h1: '老後資金・リタイアメントプランナー',
      lead: '実質購買力モデル',
      passage: '保守的・基本・楽観的の3シナリオを比較し、目標資産到達に必要な追加積立額と資産寿命を試算します。',
    },
    'retire-abroad': {
      title: '海外リタイアメント費用・実現性比較 | LivWorthy',
      description: '検証済み都市生活費、ライブ／任意為替レート、資産耐久年数、公式税制・ビザ・医療ポータルを比較します。',
      h1: '海外リタイアメント費用・実現性比較',
      lead: '国際リタイアメント比較',
      passage: '公的統計ベンチマークとユーザー入力値を明確に区別し、各国の検証済み政府情報リンクを提示します。',
    },
  },
  tr: {
    'salary-worth': {
      title: 'Maaşım Yeterli mi? Maaş Değeri Hesaplayıcı | LivWorthy',
      description: "Maaşınızın vergi, kira ve temel giderler sonrası 65 şehirde gerçekte ne kadar değerli olduğunu hesaplayın — Berlin, Dubai ve Londra teklifleri dahil.",
      h1: 'Maaşınız Gerçekte Ne Kadar Değerli?',
      lead: 'Doğrudan Cevap',
      passage: "Bir maaşın gerçek değeri brüt rakam değil, vergi ve kiradan sonra elinizde kalan ve tasarrufa dönüşebilen tutardır. Berlin'de €80.000 brüt aylık €4.004 net eder; €854 kira (2026–27) sonrası yaklaşık €2.066 tasarruf kalır.",
    },
    'salary-needed': {
      title: 'Ne Kadar Maaş Gerekli? Gerekli Gelir Hesaplayıcı | LivWorthy',
      description: 'Bir şehirde kira, yaşam giderleri ve tasarruf hedefiniz için gereken brüt maaşı hesaplayın; yurt dışı teklifinizi hedefinize göre değerlendirin.',
      h1: 'Yaşamak İçin Ne Kadar Maaş Gerekli?',
      lead: 'Gerekli Gelir Hesabı',
      passage: 'Kira, temel giderler ve sağlıklı bir tasarruf oranını karşılamak için gereken brüt geliri tersinden hesaplar; teklifinizin yeterli olup olmadığını gösterir.',
    },
    'salary-after-tax': {
      title: "Net Maaş Hesaplama: Yurt Dışında Brütten Nete Maaş | LivWorthy",
      description: "Brütten nete maaş hesaplama: Berlin, Dubai, Londra gibi şehirlerde vergi ve primler sonrası aylık netinizi görün. Örnek: Berlin'de €80.000 brüt = €4.004 net.",
      h1: 'Net Maaş Hesaplama: Brütten Nete',
      lead: 'Vergi Sonrası Net Hesabı',
      passage: "Şehrinizi ve brüt maaşınızı girin; gelir vergisi ve sosyal güvenlik primleri sonrası ele geçen neti ve kira sonrası kalanınızı görün. Bu araç Türkiye bordrosu (SGK) değil, yurt dışı şehir maaşlarını hesaplar.",
    },
    'cost-of-living': {
      title: 'Yaşam Maliyeti Hesaplayıcı ve Şehir Karşılaştırması | LivWorthy',
      description: "65 şehirde kira, market, ulaşım ve temel giderleri karşılaştırın. Berlin'de tipik sıcak kira €854, Dubai Marina'da 7.292 AED (2026–27 sepeti).",
      h1: 'Yaşam Maliyeti Hesaplayıcı',
      lead: 'Yaşam Maliyeti Verileri',
      passage: 'Kira, gıda, ulaşım ve faturalar dahil aylık yaşam maliyetini şehir şehir gösterir; maaş teklifinizi giderlerle yan yana koymanızı sağlar.',
    },
    compare: {
      title: 'Şehir Karşılaştırma: Yaşam Maliyeti ve Maaş Dengi | LivWorthy',
      description: 'İki şehri vergi, kira ve alım gücü açısından yan yana karşılaştırın — örneğin Berlin teklifi ile Dubai teklifi arasında karar verirken.',
      h1: 'Şehirleri Karşılaştırın: Maliyet ve Maaş',
      lead: 'İki Şehir Karşılaştırması',
      passage: 'İki şehirde aynı maaşın vergi sonrası netini, kira yükünü ve tasarruf oranını doğrudan karşılaştırır.',
    },
    'job-offers': {
      title: 'İş Teklifi Karşılaştırma Hesaplayıcı | LivWorthy',
      description: 'Farklı şehirlerdeki iş tekliflerini brüt maaş, vergi, kira ve yaşam maliyetiyle birlikte karşılaştırın; hangi teklifin daha çok tasarruf bıraktığını görün.',
      h1: 'İş Tekliflerini Karşılaştırın',
      lead: 'Toplam Paket Değerlendirmesi',
      passage: 'Teklifleri yalnızca brüt rakamla değil, vergi sonrası net ve kira sonrası kalan tasarrufla değerlendirir.',
    },
    'budget-tracker': {
      title: 'Kişisel Bütçe Takibi — Aylık Gelir ve Gider Planı | LivWorthy',
      description: 'Aylık gelir ve giderlerinizi kategorilere göre takip edin, tasarruf oranınızı görün; verileriniz tarayıcınızda kalır, CSV ve JSON dışa aktarımı desteklenir.',
      h1: 'Kişisel Bütçe Takibi ve Nakit Akışı',
      lead: 'Yerel Bütçe Aracı',
      passage: 'Gelir, gider kategorileri ve tasarruf hedeflerinizi yerel olarak izleyin; aylık nakit akışınızı ve tasarruf oranınızı net görün.',
    },
    'retirement-tracker': {
      title: 'Emeklilik Planlayıcı ve Birikim Takibi | LivWorthy',
      description: 'Emeklilik birikiminizin büyümesini katkı artışları ve enflasyon düzeltmesiyle projeksiyonlayın; reel alım gücü cinsinden sonuçları görün.',
      h1: 'Emeklilik Planlayıcı ve Birikim Takibi',
      lead: 'Reel Alım Gücü Modeli',
      passage: "Birikiminizi bugünkü alım gücü ve gelecekteki nominal değerlerle hesaplar; emeklilik hedefinizin gerçekçi olup olmadığını gösterir.",
    },
    'retire-abroad': {
      title: 'Yurt Dışında Emeklilik Hesaplayıcı — Maliyet ve Bütçe | LivWorthy',
      description: 'Farklı ülkelerde emeklilik yaşam maliyetini, döviz etkisini ve birikiminizin kaç yıl yeteceğini resmi kaynak bağlantılarıyla karşılaştırın.',
      h1: 'Yurt Dışında Emeklilik Hesaplayıcı',
      lead: 'Ülkeler Arası Emeklilik Karşılaştırması',
      passage: 'Doğrulanmış şehir yaşam maliyetleri ve kur senaryolarıyla emeklilik bütçenizin her ülkede ne kadar dayanacağını karşılaştırır.',
    },
  },
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function createLocalizedToolPages(baseUrl: string): ToolSeoPage[] {
  const pages: ToolSeoPage[] = [];
  const tier1Set = new Set(TIER_1_LOCALES);

  for (const loc of LONG_FORM_LOCALES) {
    const cfg = SUPPORTED_LOCALES[loc];
    if (!cfg) continue;
    const isTier1 = tier1Set.has(loc as any);
    const isRtl = cfg.dir === 'rtl';
    const dict = getDictionary(loc);
    const robotsDirective: 'index, follow' | 'noindex, follow' = isTier1
      ? 'index, follow'
      : 'noindex, follow';

    for (const tool of CORE_TOOL_SLUGS) {
      // Resolve localized metadata
      const meta =
        TIER1_TOOL_METADATA[loc]?.[tool] ||
        (loc === 'en'
          ? TIER1_TOOL_METADATA.en[tool]
          : {
              title: `${dict.nav[getTabNavKey(tool)]} | LivWorthy`,
              description: `${dict.calculator.heroSubheadline} — ${dict.calculator.heroSupporting}`,
              h1: dict.nav[getTabNavKey(tool)],
              lead: dict.common.evidence,
              passage: `${dict.calculator.heroSubheadline} ${dict.calculator.heroSupporting}`,
            });

      const structuredData = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': `${baseUrl}/${loc}/${tool}#webpage`,
            url: `${baseUrl}/${loc}/${tool}`,
            name: meta.title,
            description: meta.description,
            inLanguage: cfg.intlLocale || loc,
            isPartOf: {
              '@type': 'WebSite',
              '@id': `${baseUrl}/#website`,
              name: 'LivWorthy',
              alternateName: ['@livworthyglobal', 'Global Liv Worth', 'Global liv worth', 'Global LIV WORTHY', 'Global Liv Worthy', 'Global Liv worthy', 'Global liv worthy', 'Global Liv-Worthy', 'Global liv-worthy', 'Global LIVE WORTHY', 'Global Live Worthy', 'Global live worthy', 'Global Live-Worthy', 'Global LIVEWORTHY', 'Global LiveWorthy', 'Global liveworthy', 'Global LivWorth', 'Global LIVWORTHY', 'Global LivWorthy', 'Global Livworthy', 'Global livworthy', 'Global Worthy Liv', 'Global WORTHY LIVE', 'Global Worthy Live', 'Global worthy live', 'Global WorthyLive', 'Global worthylive', 'Liv Worth', 'liv worth', 'Liv Worth Global', 'liv worth Global', 'LIV WORTHY', 'Liv Worthy', 'Liv worthy', 'liv worthy', 'LIV WORTHY GLOBAL', 'LIV WORTHY Global', 'Liv Worthy Global', 'Liv worthy Global', 'liv worthy Global', 'liv worthy global', 'Liv-Worthy', 'liv-worthy', 'Liv-Worthy Global', 'liv-worthy Global', 'LIVE WORTHY', 'Live Worthy', 'live worthy', 'LIVE WORTHY Global', 'Live Worthy Global', 'live worthy Global', 'Live-Worthy', 'Live-Worthy Global', 'LIVEWORTHY', 'LiveWorthy', 'liveworthy', 'LIVEWORTHY Global', 'LiveWorthy Global', 'liveworthy Global', 'LivWorth', 'LivWorth Global', 'LIVWORTHY', 'Livworthy', 'livworthy', 'livworthy dot com', 'LIVWORTHY Global', 'LivWorthy Global', 'Livworthy Global', 'livworthy Global', 'LivWorthy.com', 'livworthy.com', 'LIVWORTHYGLOBAL', 'LivWorthyGlobal', 'livworthyglobal', 'Worthy Liv', 'Worthy Liv Global', 'WORTHY LIVE', 'Worthy Live', 'worthy live', 'WORTHY LIVE Global', 'Worthy Live Global', 'worthy live Global', 'WorthyLive', 'worthylive', 'WorthyLive Global', 'worthylive Global', 'www.livworthy.com'],
        knowsAbout: ['Salary After Tax Calculator', 'Salary Calculator', 'Take Home Pay Calculator', 'Net Salary Calculator', 'Gross to Net Salary Calculator', 'Salary Needed Calculator', 'How Much Salary Do I Need', 'Cost of Living Calculator', 'Cost of Living Comparison', 'Cost of Living by City', 'Salary to Rent Ratio', 'Rent Affordability Calculator', 'How Much Rent Can I Afford', 'Job Offer Comparison', 'Job Offer Value Calculator', 'Relocation Salary Guide', 'Relocation Cost Calculator', 'Is This Salary Enough', 'Is My Salary Enough', 'Salary Worth Calculator', 'What Is My Salary Worth', 'Personal Finance Research', 'Salary Research', 'Take Home Pay by City', 'Net Pay Calculator', 'Monthly Salary After Tax', 'Annual Salary After Tax', 'Salary Breakdown', 'Paycheck Calculator', 'Income Tax Calculator', 'Salary Guide', 'City Salary Guide', 'Retirement Salary Planning', 'How to Live Worthy', 'Live Worthy Finance', 'Worthy Living Salary Guide', 'Brutto-Netto-Rechner', 'Gehaltsrechner', 'palkkalaskuri', 'sueldo neto', 'calculadora IRPF', 'salaire brut en net', '30%-regeling', '年収 手取り 計算', '연봉 실수령액 계산기', 'Salary After Tax in New York', 'Cost of Living in New York', 'How Much Salary Do You Need in New York', 'Is a Salary Enough in New York', 'Rent in New York', 'Take Home Pay in New York', 'Net Salary in New York', 'Average Salary in New York', 'Salary After Tax in NYC', 'Cost of Living in NYC', 'How Much Salary Do You Need in NYC', 'Is a Salary Enough in NYC', 'Rent in NYC', 'Take Home Pay in NYC', 'Net Salary in NYC', 'Average Salary in NYC', 'Salary After Tax in London', 'Cost of Living in London', 'How Much Salary Do You Need in London', 'Is a Salary Enough in London', 'Rent in London', 'Take Home Pay in London', 'Net Salary in London', 'Average Salary in London', 'Salary After Tax in Berlin', 'Cost of Living in Berlin', 'How Much Salary Do You Need in Berlin', 'Is a Salary Enough in Berlin', 'Rent in Berlin', 'Take Home Pay in Berlin', 'Net Salary in Berlin', 'Average Salary in Berlin', 'Salary After Tax in Dubai', 'Cost of Living in Dubai', 'How Much Salary Do You Need in Dubai', 'Is a Salary Enough in Dubai', 'Rent in Dubai', 'Take Home Pay in Dubai', 'Net Salary in Dubai', 'Average Salary in Dubai', 'Salary After Tax in Toronto', 'Cost of Living in Toronto', 'How Much Salary Do You Need in Toronto', 'Is a Salary Enough in Toronto', 'Rent in Toronto', 'Take Home Pay in Toronto', 'Net Salary in Toronto', 'Average Salary in Toronto', 'Salary After Tax in Sydney', 'Cost of Living in Sydney', 'How Much Salary Do You Need in Sydney', 'Is a Salary Enough in Sydney', 'Rent in Sydney', 'Take Home Pay in Sydney', 'Net Salary in Sydney', 'Average Salary in Sydney', 'Salary After Tax in Austin', 'Cost of Living in Austin', 'How Much Salary Do You Need in Austin', 'Is a Salary Enough in Austin', 'Rent in Austin', 'Take Home Pay in Austin', 'Net Salary in Austin', 'Average Salary in Austin', 'Salary After Tax in Zurich', 'Cost of Living in Zurich', 'How Much Salary Do You Need in Zurich', 'Is a Salary Enough in Zurich', 'Rent in Zurich', 'Take Home Pay in Zurich', 'Net Salary in Zurich', 'Average Salary in Zurich', 'Salary After Tax in Paris', 'Cost of Living in Paris', 'How Much Salary Do You Need in Paris', 'Is a Salary Enough in Paris', 'Rent in Paris', 'Take Home Pay in Paris', 'Net Salary in Paris', 'Average Salary in Paris', 'Salary After Tax in Munich', 'Cost of Living in Munich', 'How Much Salary Do You Need in Munich', 'Is a Salary Enough in Munich', 'Rent in Munich', 'Take Home Pay in Munich', 'Net Salary in Munich', 'Average Salary in Munich', 'Salary After Tax in Amsterdam', 'Cost of Living in Amsterdam', 'How Much Salary Do You Need in Amsterdam', 'Is a Salary Enough in Amsterdam', 'Rent in Amsterdam', 'Take Home Pay in Amsterdam', 'Net Salary in Amsterdam', 'Average Salary in Amsterdam', 'Salary After Tax in Singapore', 'Cost of Living in Singapore', 'How Much Salary Do You Need in Singapore', 'Is a Salary Enough in Singapore', 'Rent in Singapore', 'Take Home Pay in Singapore', 'Net Salary in Singapore', 'Average Salary in Singapore', 'Salary After Tax in Hong Kong', 'Cost of Living in Hong Kong', 'How Much Salary Do You Need in Hong Kong', 'Is a Salary Enough in Hong Kong', 'Rent in Hong Kong', 'Take Home Pay in Hong Kong', 'Net Salary in Hong Kong', 'Average Salary in Hong Kong', 'Salary After Tax in Tokyo', 'Cost of Living in Tokyo', 'How Much Salary Do You Need in Tokyo', 'Is a Salary Enough in Tokyo', 'Rent in Tokyo', 'Take Home Pay in Tokyo', 'Net Salary in Tokyo', 'Average Salary in Tokyo', 'Salary After Tax in Auckland', 'Cost of Living in Auckland', 'How Much Salary Do You Need in Auckland', 'Is a Salary Enough in Auckland', 'Rent in Auckland', 'Take Home Pay in Auckland', 'Net Salary in Auckland', 'Average Salary in Auckland', 'Salary After Tax in Riyadh', 'Cost of Living in Riyadh', 'How Much Salary Do You Need in Riyadh', 'Is a Salary Enough in Riyadh', 'Rent in Riyadh', 'Take Home Pay in Riyadh', 'Net Salary in Riyadh', 'Average Salary in Riyadh', 'Salary After Tax in Doha', 'Cost of Living in Doha', 'How Much Salary Do You Need in Doha', 'Is a Salary Enough in Doha', 'Rent in Doha', 'Take Home Pay in Doha', 'Net Salary in Doha', 'Average Salary in Doha', 'Salary After Tax in Los Angeles', 'Cost of Living in Los Angeles', 'How Much Salary Do You Need in Los Angeles', 'Is a Salary Enough in Los Angeles', 'Rent in Los Angeles', 'Take Home Pay in Los Angeles', 'Net Salary in Los Angeles', 'Average Salary in Los Angeles', 'Salary After Tax in Chicago', 'Cost of Living in Chicago', 'How Much Salary Do You Need in Chicago', 'Is a Salary Enough in Chicago', 'Rent in Chicago', 'Take Home Pay in Chicago', 'Net Salary in Chicago', 'Average Salary in Chicago', 'Salary After Tax in San Francisco', 'Cost of Living in San Francisco', 'How Much Salary Do You Need in San Francisco', 'Is a Salary Enough in San Francisco', 'Rent in San Francisco', 'Take Home Pay in San Francisco', 'Net Salary in San Francisco', 'Average Salary in San Francisco', 'Salary After Tax in Boston', 'Cost of Living in Boston', 'How Much Salary Do You Need in Boston', 'Is a Salary Enough in Boston', 'Rent in Boston', 'Take Home Pay in Boston', 'Net Salary in Boston', 'Average Salary in Boston', 'Salary After Tax in Seattle', 'Cost of Living in Seattle', 'How Much Salary Do You Need in Seattle', 'Is a Salary Enough in Seattle', 'Rent in Seattle', 'Take Home Pay in Seattle', 'Net Salary in Seattle', 'Average Salary in Seattle', 'Salary After Tax in Miami', 'Cost of Living in Miami', 'How Much Salary Do You Need in Miami', 'Is a Salary Enough in Miami', 'Rent in Miami', 'Take Home Pay in Miami', 'Net Salary in Miami', 'Average Salary in Miami', 'Salary After Tax in Dublin', 'Cost of Living in Dublin', 'How Much Salary Do You Need in Dublin', 'Is a Salary Enough in Dublin', 'Rent in Dublin', 'Take Home Pay in Dublin', 'Net Salary in Dublin', 'Average Salary in Dublin', 'Salary After Tax in Stockholm', 'Cost of Living in Stockholm', 'How Much Salary Do You Need in Stockholm', 'Is a Salary Enough in Stockholm', 'Rent in Stockholm', 'Take Home Pay in Stockholm', 'Net Salary in Stockholm', 'Average Salary in Stockholm', 'Salary After Tax in Helsinki', 'Cost of Living in Helsinki', 'How Much Salary Do You Need in Helsinki', 'Is a Salary Enough in Helsinki', 'Rent in Helsinki', 'Take Home Pay in Helsinki', 'Net Salary in Helsinki', 'Average Salary in Helsinki', 'Salary After Tax in Oslo', 'Cost of Living in Oslo', 'How Much Salary Do You Need in Oslo', 'Is a Salary Enough in Oslo', 'Rent in Oslo', 'Take Home Pay in Oslo', 'Net Salary in Oslo', 'Average Salary in Oslo', 'Salary After Tax in Copenhagen', 'Cost of Living in Copenhagen', 'How Much Salary Do You Need in Copenhagen', 'Is a Salary Enough in Copenhagen', 'Rent in Copenhagen', 'Take Home Pay in Copenhagen', 'Net Salary in Copenhagen', 'Average Salary in Copenhagen', 'Salary After Tax in Vienna', 'Cost of Living in Vienna', 'How Much Salary Do You Need in Vienna', 'Is a Salary Enough in Vienna', 'Rent in Vienna', 'Take Home Pay in Vienna', 'Net Salary in Vienna', 'Average Salary in Vienna', 'Salary After Tax in Madrid', 'Cost of Living in Madrid', 'How Much Salary Do You Need in Madrid', 'Is a Salary Enough in Madrid', 'Rent in Madrid', 'Take Home Pay in Madrid', 'Net Salary in Madrid', 'Average Salary in Madrid', 'Salary After Tax in Barcelona', 'Cost of Living in Barcelona', 'How Much Salary Do You Need in Barcelona', 'Is a Salary Enough in Barcelona', 'Rent in Barcelona', 'Take Home Pay in Barcelona', 'Net Salary in Barcelona', 'Average Salary in Barcelona', 'Salary After Tax in Lisbon', 'Cost of Living in Lisbon', 'How Much Salary Do You Need in Lisbon', 'Is a Salary Enough in Lisbon', 'Rent in Lisbon', 'Take Home Pay in Lisbon', 'Net Salary in Lisbon', 'Average Salary in Lisbon', 'Salary After Tax in Warsaw', 'Cost of Living in Warsaw', 'How Much Salary Do You Need in Warsaw', 'Is a Salary Enough in Warsaw', 'Rent in Warsaw', 'Take Home Pay in Warsaw', 'Net Salary in Warsaw', 'Average Salary in Warsaw', 'Salary After Tax in Prague', 'Cost of Living in Prague', 'How Much Salary Do You Need in Prague', 'Is a Salary Enough in Prague', 'Rent in Prague', 'Take Home Pay in Prague', 'Net Salary in Prague', 'Average Salary in Prague', 'Salary After Tax in Budapest', 'Cost of Living in Budapest', 'How Much Salary Do You Need in Budapest', 'Is a Salary Enough in Budapest', 'Rent in Budapest', 'Take Home Pay in Budapest', 'Net Salary in Budapest', 'Average Salary in Budapest', 'Salary After Tax in Athens', 'Cost of Living in Athens', 'How Much Salary Do You Need in Athens', 'Is a Salary Enough in Athens', 'Rent in Athens', 'Take Home Pay in Athens', 'Net Salary in Athens', 'Average Salary in Athens', 'Salary After Tax in Rome', 'Cost of Living in Rome', 'How Much Salary Do You Need in Rome', 'Is a Salary Enough in Rome', 'Rent in Rome', 'Take Home Pay in Rome', 'Net Salary in Rome', 'Average Salary in Rome', 'Salary After Tax in Milan', 'Cost of Living in Milan', 'How Much Salary Do You Need in Milan', 'Is a Salary Enough in Milan', 'Rent in Milan', 'Take Home Pay in Milan', 'Net Salary in Milan', 'Average Salary in Milan', 'Salary After Tax in Frankfurt', 'Cost of Living in Frankfurt', 'How Much Salary Do You Need in Frankfurt', 'Is a Salary Enough in Frankfurt', 'Rent in Frankfurt', 'Take Home Pay in Frankfurt', 'Net Salary in Frankfurt', 'Average Salary in Frankfurt', 'Salary After Tax in Hamburg', 'Cost of Living in Hamburg', 'How Much Salary Do You Need in Hamburg', 'Is a Salary Enough in Hamburg', 'Rent in Hamburg', 'Take Home Pay in Hamburg', 'Net Salary in Hamburg', 'Average Salary in Hamburg', 'Salary After Tax in Vancouver', 'Cost of Living in Vancouver', 'How Much Salary Do You Need in Vancouver', 'Is a Salary Enough in Vancouver', 'Rent in Vancouver', 'Take Home Pay in Vancouver', 'Net Salary in Vancouver', 'Average Salary in Vancouver', 'Salary After Tax in Montreal', 'Cost of Living in Montreal', 'How Much Salary Do You Need in Montreal', 'Is a Salary Enough in Montreal', 'Rent in Montreal', 'Take Home Pay in Montreal', 'Net Salary in Montreal', 'Average Salary in Montreal', 'Salary After Tax in Melbourne', 'Cost of Living in Melbourne', 'How Much Salary Do You Need in Melbourne', 'Is a Salary Enough in Melbourne', 'Rent in Melbourne', 'Take Home Pay in Melbourne', 'Net Salary in Melbourne', 'Average Salary in Melbourne', 'Salary After Tax in Brisbane', 'Cost of Living in Brisbane', 'How Much Salary Do You Need in Brisbane', 'Is a Salary Enough in Brisbane', 'Rent in Brisbane', 'Take Home Pay in Brisbane', 'Net Salary in Brisbane', 'Average Salary in Brisbane', 'Salary After Tax in Perth', 'Cost of Living in Perth', 'How Much Salary Do You Need in Perth', 'Is a Salary Enough in Perth', 'Rent in Perth', 'Take Home Pay in Perth', 'Net Salary in Perth', 'Average Salary in Perth', 'Salary After Tax in Wellington', 'Cost of Living in Wellington', 'How Much Salary Do You Need in Wellington', 'Is a Salary Enough in Wellington', 'Rent in Wellington', 'Take Home Pay in Wellington', 'Net Salary in Wellington', 'Average Salary in Wellington', 'Salary After Tax in Abu Dhabi', 'Cost of Living in Abu Dhabi', 'How Much Salary Do You Need in Abu Dhabi', 'Is a Salary Enough in Abu Dhabi', 'Rent in Abu Dhabi', 'Take Home Pay in Abu Dhabi', 'Net Salary in Abu Dhabi', 'Average Salary in Abu Dhabi', 'Salary After Tax in Kuala Lumpur', 'Cost of Living in Kuala Lumpur', 'How Much Salary Do You Need in Kuala Lumpur', 'Is a Salary Enough in Kuala Lumpur', 'Rent in Kuala Lumpur', 'Take Home Pay in Kuala Lumpur', 'Net Salary in Kuala Lumpur', 'Average Salary in Kuala Lumpur', 'Salary After Tax in Bangkok', 'Cost of Living in Bangkok', 'How Much Salary Do You Need in Bangkok', 'Is a Salary Enough in Bangkok', 'Rent in Bangkok', 'Take Home Pay in Bangkok', 'Net Salary in Bangkok', 'Average Salary in Bangkok', 'LivWorthy Salary After Tax Calculator', 'LivWorthy Salary Calculator', 'LivWorthy Take Home Pay Calculator', 'LivWorthy Net Salary Calculator', 'LivWorthy Gross to Net Salary Calculator', 'LivWorthy Salary Needed Calculator', 'LivWorthy How Much Salary Do I Need', 'LivWorthy Cost of Living Calculator', 'LivWorthy Cost of Living Comparison', 'LivWorthy Cost of Living by City', 'LivWorthy Salary to Rent Ratio', 'LivWorthy Rent Affordability Calculator', 'LivWorthy How Much Rent Can I Afford', 'LivWorthy Job Offer Comparison', 'Liv Worthy Salary After Tax Calculator', 'Liv Worthy Salary Calculator', 'Liv Worthy Take Home Pay Calculator', 'Liv Worthy Net Salary Calculator', 'Liv Worthy Gross to Net Salary Calculator', 'Liv Worthy Salary Needed Calculator', 'Liv Worthy How Much Salary Do I Need', 'Liv Worthy Cost of Living Calculator', 'Liv Worthy Cost of Living Comparison', 'Liv Worthy Cost of Living by City', 'Liv Worthy Salary to Rent Ratio', 'Liv Worthy Rent Affordability Calculator', 'Liv Worthy How Much Rent Can I Afford', 'Liv Worthy Job Offer Comparison', 'livworthyglobal Salary After Tax Calculator', 'livworthyglobal Salary Calculator', 'livworthyglobal Take Home Pay Calculator', 'livworthyglobal Net Salary Calculator', 'livworthyglobal Gross to Net Salary Calculator', 'livworthyglobal Salary Needed Calculator', 'livworthyglobal How Much Salary Do I Need', 'livworthyglobal Cost of Living Calculator', 'livworthyglobal Cost of Living Comparison', 'livworthyglobal Cost of Living by City', 'livworthyglobal Salary to Rent Ratio', 'livworthyglobal Rent Affordability Calculator', 'livworthyglobal How Much Rent Can I Afford', 'livworthyglobal Job Offer Comparison'],
              url: baseUrl,
            },
          },
          {
            '@type': 'WebApplication',
            '@id': `${baseUrl}/${loc}/${tool}#app`,
            name: meta.h1,
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'All Modern Web Browsers',
            inLanguage: cfg.intlLocale || loc,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
        ],
      };

      const bodyContent = `
        <div class="min-h-screen flex flex-col bg-[#F7F8F5]" ${isRtl ? 'dir="rtl"' : ''}>
          <header id="livworthy-header" class="bg-[#FFFFFF] border-b border-[#DCE3E0] sticky top-0 z-40">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="flex items-center justify-between h-16">
                <a href="/${loc}" id="header-logo-link" class="flex items-center space-x-3 group py-1" aria-label="LivWorthy">
                  <picture>
                    <source type="image/webp" srcset="/logo-300.webp 1x, /logo-600.webp 2x" />
                    <img src="/logo-300.png" srcset="/logo-300.png 1x, /logo-600.png 2x" alt="LivWorthy" width="108" height="36" class="h-9 w-auto object-contain" />
                  </picture>
                  <span class="text-xs font-semibold uppercase tracking-wider text-[#167D75] border-l border-[#DCE3E0] pl-3 hidden sm:inline">${escapeHtml(dict.common.livingIntelligence)}</span>
                </a>
                <nav aria-label="Site navigation" class="flex items-center space-x-2 sm:space-x-3">
                  <a href="/methodology" class="inline-flex items-center text-xs sm:text-sm font-medium text-[#334D4A] hover:text-[#102A2E] px-2.5 py-1.5 rounded border border-[#DCE3E0] hover:bg-[#F7F8F5]">
                    <span>${escapeHtml(dict.nav.howItWorks)}</span>
                  </a>
                  <a href="/sources" class="inline-flex items-center text-xs sm:text-sm font-medium text-[#334D4A] hover:text-[#102A2E] px-2.5 py-1.5 rounded border border-[#DCE3E0] hover:bg-[#F7F8F5]">
                    <span>${escapeHtml(dict.nav.sources)}</span>
                  </a>
                  <a href="/coverage" class="hidden sm:inline-flex items-center text-xs sm:text-sm font-medium text-[#334D4A] hover:text-[#102A2E] px-2.5 py-1.5 rounded border border-[#DCE3E0] hover:bg-[#F7F8F5]">
                    <span>${escapeHtml(dict.nav.coverage)}</span>
                  </a>
                </nav>
              </div>
              <nav aria-label="Calculator tabs" class="flex space-x-1 sm:space-x-2 overflow-x-auto py-2 scrollbar-none border-t border-[#F7F8F5] bg-white">
                <a href="/${loc}" id="tab-salary-worth" class="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap ${tool === 'salary-worth' ? 'bg-[#102A2E] text-white shadow-sm' : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'}">
                  <span>${escapeHtml(dict.nav.tabSalaryWorth)}</span>
                </a>
                <a href="/${loc}/salary-needed" id="tab-salary-needed" class="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap ${tool === 'salary-needed' ? 'bg-[#102A2E] text-white shadow-sm' : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'}">
                  <span>${escapeHtml(dict.nav.tabSalaryNeeded)}</span>
                </a>
                <a href="/${loc}/salary-after-tax" id="tab-salary-after-tax" class="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap ${tool === 'salary-after-tax' ? 'bg-[#102A2E] text-white shadow-sm' : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'}">
                  <span>${escapeHtml(dict.nav.tabSalaryAfterTax)}</span>
                </a>
                <a href="/${loc}/cost-of-living" id="tab-cost-of-living" class="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap ${tool === 'cost-of-living' ? 'bg-[#102A2E] text-white shadow-sm' : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'}">
                  <span>${escapeHtml(dict.nav.tabCostOfLiving)}</span>
                </a>
                <a href="/${loc}/compare" id="tab-compare" class="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap ${tool === 'compare' ? 'bg-[#102A2E] text-white shadow-sm' : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'}">
                  <span>${escapeHtml(dict.nav.tabCompare)}</span>
                </a>
                <a href="/${loc}/job-offers" id="tab-job-offers" class="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap ${tool === 'job-offers' ? 'bg-[#102A2E] text-white shadow-sm' : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'}">
                  <span>${escapeHtml(dict.nav.tabJobOffers)}</span>
                </a>
                <a href="/${loc}/budget-tracker" id="tab-budget-tracker" class="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap ${tool === 'budget-tracker' ? 'bg-[#102A2E] text-white shadow-sm' : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'}">
                  <span>${escapeHtml(dict.nav.tabBudgetTracker)}</span>
                </a>
                <a href="/${loc}/retirement-tracker" id="tab-retirement-tracker" class="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap ${tool === 'retirement-tracker' ? 'bg-[#102A2E] text-white shadow-sm' : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'}">
                  <span>${escapeHtml(dict.nav.tabRetirementTracker)}</span>
                </a>
                <a href="/${loc}/retire-abroad" id="tab-retire-abroad" class="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap ${tool === 'retire-abroad' ? 'bg-[#102A2E] text-white shadow-sm' : 'bg-white text-[#334D4A] hover:text-[#102A2E] hover:bg-[#F7F8F5]'}">
                  <span>${escapeHtml(dict.nav.tabRetireAbroad)}</span>
                </a>
              </nav>
            </div>
          </header>

          <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div class="space-y-8">
              <!-- Direct Answer Block -->
              <div class="direct-answer bg-[#E8F3F1] border border-[#BCE1DC] rounded-2xl p-5 sm:p-6 shadow-xs">
                <p class="text-xs sm:text-sm text-[#102A2E] leading-relaxed">
                  <strong class="font-bold text-[#167D75]">${escapeHtml(meta.lead)}:</strong> ${escapeHtml(meta.passage)}
                </p>
              </div>

              <!-- Hero Section -->
              <div class="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-6 sm:p-8 shadow-xs relative">
                <div class="max-w-2xl">
                  <span class="text-xs font-bold tracking-wider text-[#167D75]">
                    ${escapeHtml(dict.common.livingIntelligence)}
                  </span>
                  <h1 class="text-3xl sm:text-4xl font-extrabold text-[#102A2E] mt-1 tracking-tight">
                    ${escapeHtml(meta.h1)}
                  </h1>
                  <p class="text-sm sm:text-base text-[#60706D] mt-2 leading-relaxed">
                    ${escapeHtml(meta.description)}
                  </p>
                </div>

                <!-- Scenario Badges -->
                <div class="mt-5 flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
                  <span class="text-xs font-semibold text-[#60706D] whitespace-nowrap">
                    ${escapeHtml(dict.calculator.popularScenarios)}:
                  </span>
                  <div class="flex items-center space-x-1.5">
                    <a href="/cities/nyc" class="text-xs px-2.5 py-1 rounded-full border bg-[#102A2E] text-white border-[#102A2E] hover:opacity-90">
                      ${escapeHtml(getLocalizedCityDisplayName('nyc', loc))} ($100k)
                    </a>
                    <a href="/cities/london" class="text-xs px-2.5 py-1 rounded-full border bg-[#F7F8F5] text-[#102A2E] border-[#DCE3E0] hover:bg-[#EAEFEA]">
                      ${escapeHtml(getLocalizedCityDisplayName('london', loc))} (£75k)
                    </a>
                    <a href="/cities/dubai" class="text-xs px-2.5 py-1 rounded-full border bg-[#F7F8F5] text-[#102A2E] border-[#DCE3E0] hover:bg-[#EAEFEA]">
                      ${escapeHtml(getLocalizedCityDisplayName('dubai', loc))} (300k AED)
                    </a>
                    <a href="/cities/toronto" class="text-xs px-2.5 py-1 rounded-full border bg-[#F7F8F5] text-[#102A2E] border-[#DCE3E0] hover:bg-[#EAEFEA]">
                      ${escapeHtml(getLocalizedCityDisplayName('toronto', loc))} (CA$100k)
                    </a>
                  </div>
                </div>
              </div>

              <!-- Interactive Application Mounting Point -->
              <div class="interactive-calculator-slot min-h-[400px]">
                <div class="bg-white rounded-2xl border border-[#DCE3E0] p-6 sm:p-8 shadow-xs">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#F7F8F5] pb-4 mb-6 gap-2">
                    <div>
                      <h2 class="text-lg sm:text-xl font-bold text-[#102A2E]">${escapeHtml(meta.h1)}</h2>
                      <p class="text-xs sm:text-sm text-[#60706D] mt-1">${escapeHtml(meta.description)}</p>
                    </div>
                    <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E8F3F1] text-[#167D75] shrink-0 self-start sm:self-center">
                      ${escapeHtml(dict.common.verifiedTaxBaseline)}
                    </span>
                  </div>
                  <div class="space-y-4">
                    <p class="text-sm text-[#334D4A] leading-relaxed">
                      ${escapeHtml(meta.passage)}
                    </p>
                    <div class="p-4 rounded-xl bg-[#F7F8F5] border border-[#DCE3E0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span class="text-xs font-bold text-[#102A2E] block uppercase tracking-wider">${escapeHtml(dict.calculator.popularScenarios)}</span>
                        <span class="text-xs text-[#60706D]">New York City ($100k) · London (£75k) · Dubai (300k AED) · Toronto (CA$100k)</span>
                      </div>
                      <a href="/salary-worth" class="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#102A2E] text-white text-xs font-bold hover:bg-[#167D75] transition-colors">
                        ${escapeHtml(dict.common.calculate)} →
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Supporting Educational and Trust Section -->
              <section class="bg-white rounded-2xl border border-[#DCE3E0] p-6 sm:p-8">
                <h2 class="text-xl font-bold text-[#102A2E] mb-3">
                  ${escapeHtml(dict.common.verifiedTaxBaseline)}
                </h2>
                <p class="text-sm text-[#60706D] leading-relaxed mb-4">
                  ${escapeHtml(dict.common.disclaimer)}
                </p>

                ${loc === 'en' ? renderCalculatorEducationalHtml(tool) : ''}

                <div class="mt-8 pt-6 border-t border-[#DCE3E0] flex flex-wrap gap-2 text-xs">
                  <a href="/methodology" class="inline-flex items-center px-3 py-1.5 rounded-lg border border-[#DCE3E0] hover:bg-[#F7F8F5] text-[#102A2E] font-medium">
                    ${escapeHtml(dict.common.methodology)} →
                  </a>
                  <a href="/sources" class="inline-flex items-center px-3 py-1.5 rounded-lg border border-[#DCE3E0] hover:bg-[#F7F8F5] text-[#102A2E] font-medium">
                    ${escapeHtml(dict.common.evidence)} →
                  </a>
                  <a href="/countries" class="inline-flex items-center px-3 py-1.5 rounded-lg border border-[#DCE3E0] hover:bg-[#F7F8F5] text-[#102A2E] font-medium">
                    ${escapeHtml(dict.footer.countriesDirectory)} →
                  </a>
                  <a href="/cities" class="inline-flex items-center px-3 py-1.5 rounded-lg border border-[#DCE3E0] hover:bg-[#F7F8F5] text-[#102A2E] font-medium">
                    ${escapeHtml(dict.footer.citiesDirectory)} →
                  </a>
                </div>
              </section>
            </div>
          </main>

          <footer class="bg-white border-t border-[#DCE3E0] py-8 mt-12">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#60706D]">
              <p>© ${new Date().getFullYear()} ${escapeHtml(dict.footer.copyright)}</p>
              <div class="flex flex-wrap justify-center gap-4">
                <a href="/about" class="hover:underline">${escapeHtml(dict.footer.aboutLivworthy)}</a>
                <a href="/methodology" class="hover:underline">${escapeHtml(dict.common.methodology)}</a>
                <a href="/sources" class="hover:underline">${escapeHtml(dict.common.evidence)}</a>
                <a href="/privacy" class="hover:underline">Privacy Policy</a>
                <a href="/terms" class="hover:underline">Terms & Disclaimer</a>
              </div>
            </div>
          </footer>
        </div>
      `;

      // Standard localized route: /es/salary-after-tax/index.html
      // Standard localized route: /es/salary-after-tax/index.html
      // For English, root /<tool> is canonical and indexable; duplicate /en/<tool> must be noindex
      pages.push({
        relativePath: `${loc}/${tool}/index.html`,
        canonicalUrl: `${baseUrl}/${loc}/${tool}`,
        title: meta.title,
        description: meta.description,
        robots: loc === 'en' ? 'noindex, follow' : robotsDirective,
        bodyContent,
        structuredData,
        changefreq: 'weekly',
        priority: 0.9,
        lang: loc,
        dir: cfg.dir,
      });

      // For English, emit also root route: /salary-after-tax/index.html
      if (loc === 'en') {
        pages.push({
          relativePath: `${tool}/index.html`,
          canonicalUrl: `${baseUrl}/${tool}`,
          title: meta.title,
          description: meta.description,
          robots: 'index, follow',
          bodyContent,
          structuredData,
          changefreq: 'weekly',
          priority: 0.95,
          lang: 'en',
          dir: 'ltr',
        });
      }
    }
  }

  return pages;
}

function getTabNavKey(tool: CoreToolSlug): keyof import('../src/lib/i18n').I18nNavTranslations {
  switch (tool) {
    case 'salary-worth':
      return 'tabSalaryWorth';
    case 'salary-needed':
      return 'tabSalaryNeeded';
    case 'salary-after-tax':
      return 'tabSalaryAfterTax';
    case 'cost-of-living':
      return 'tabCostOfLiving';
    case 'compare':
      return 'tabCompare';
    case 'job-offers':
      return 'tabJobOffers';
    case 'budget-tracker':
      return 'tabBudgetTracker';
    case 'retirement-tracker':
      return 'tabRetirementTracker';
    case 'retire-abroad':
      return 'tabRetireAbroad';
  }
}

function getToolEducationalHtml(tool: CoreToolSlug): string {
  return renderCalculatorEducationalHtml(tool);
}

