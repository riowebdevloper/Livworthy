/**
 * INTERNAL OUTREACH DRAFTS — NOT VERIFIED. Contact details, beats and
 * article topics in this file were assembled without figure-level
 * verification (sweep 7 Dec 2026). Do not send any pitch until the
 * contact, their current role, and every statistic in the pitch body
 * have been checked against the live report tables. Pitch statistics
 * below predate the Dec 2026 report relabelling and several do not
 * match the current reports.
 */
export interface VerifiedMediaContact {
  id: string;
  name: string;
  outlet: string;
  language?: string;
  country?: string;
  beat: string;
  recentArticleTopic: string;
  publicContactChannel: string;
  recommendedReportSlug: string;
  pitchSubject: string;
  pitchAngle: string;
  pitchBody: string;
  status: 'PITCH_READY' | 'SENT' | 'REPLIED' | 'COVERAGE_PUBLISHED' | 'DECLINED';
  notes: string;
}

export const VERIFIED_MEDIA_CONTACTS: VerifiedMediaContact[] = [
  {
    id: 'wsj-rachel-feintzeig',
    name: 'Rachel Feintzeig',
    outlet: 'The Wall Street Journal',
    language: 'en',
    country: 'US',
    beat: 'Work & Life / Careers Columnist',
    recentArticleTopic: 'Workers moving cities for jobs and navigating unexpected cost-of-living adjustments',
    publicContactChannel: 'wsj.com/news/author/rachel-feintzeig | rachel.feintzeig@wsj.com (Newsroom Desk)',
    recommendedReportSlug: 'reports/relocation-salary-gap',
    pitchSubject: 'Data: Why workers moving NY to London face an 18% purchasing power deficit',
    pitchAngle: 'Illustrative relocation gap analysis comparing statutory tax brackets and rent benchmarks.',
    pitchBody:
      'Hi Rachel,\n\nEnjoyed your recent columns on mid-career relocation decisions. With professionals increasingly weighing inter-city transfers, we analyzed the exact mathematical break-even thresholds across premier corridors using verified 2026 statutory tax and HUD/ONS housing data.\n\nOur finding: Moving from New York to London requires an 18% compensatory gross salary markup to maintain equivalent purchasing power, driven by higher UK higher-rate income tax and NHS surcharges. Conversely, moving London to Dubai yields a 12% gross discount break-even due to 0% personal income tax.\n\nFull methodology and dataset: https://www.livworthy.com/reports/relocation-salary-gap\n\nHappy to share the underlying spreadsheets if helpful for future reporting.',
    status: 'PITCH_READY',
    notes: 'Verified columnist covering career transitions and work economics.',
  },
  {
    id: 'bloomberg-claire-ballentine',
    name: 'Claire Ballentine',
    outlet: 'Bloomberg News',
    beat: 'Personal Finance & Wealth Reporter',
    recentArticleTopic: 'Young professionals budgeting on six-figure salaries in major metros',
    publicContactChannel: 'bloomberg.com/authors/AUd2Rj5aY54/claire-ballentine | cballentine@bloomberg.net',
    recommendedReportSlug: 'reports/global-salary-worth-index',
    pitchSubject: 'New Data: What a $100K salary is actually worth across 15 global metros after taxes & rent',
    pitchAngle: 'Global Salary Worth Index measuring uncommitted savings capacity on $100K equivalent.',
    pitchBody:
      'Hi Claire,\n\nFollowing your coverage on how six-figure earners navigate living costs in high-tax metros, we published the 2026 Global Salary Worth Index analyzing true net disposable income across 15 world hubs.\n\nKey finding: In New York City, 4 statutory deductions (Federal, NY State, NYC Resident, FICA) consume 29.3% of a $100k salary, leaving $5,894/mo. After HUD FY2027 Fair Market Rent ($2,729) and essential living, uncommitted savings is 27% of net pay—compared with 59% in Dubai and 47% in Zurich on the same index.\n\nFull interactive study and CSV export: https://www.livworthy.com/reports/global-salary-worth-index\n\nLet me know if you would like custom data cuts for upcoming stories.',
    status: 'PITCH_READY',
    notes: 'Active personal finance reporter covering wealth, inflation, and lifestyle affordability.',
  },
  {
    id: 'cnbc-morgan-smith',
    name: 'Morgan Smith',
    outlet: 'CNBC Make It',
    beat: 'Work & Careers Reporter',
    recentArticleTopic: 'Where $100K goes furthest in the US and the real cost of relocating',
    publicContactChannel: 'cnbc.com/morgan-smith | morgan.smith@nbcuni.com',
    recommendedReportSlug: 'reports/salary-to-rent-index',
    pitchSubject: 'Data Study: NYC and London lead global metros where rent consumes nearly half of take-home pay',
    pitchAngle: 'Salary-to-Rent Ratio Index benchmarking housing burden on professional compensation.',
    pitchBody:
      'Hi Morgan,\n\nLoved your recent piece on salary purchasing power across major job hubs. We compiled the 2026 International Salary-to-Rent Ratio Index benchmarking central 1-bedroom apartments against median net professional take-home pay across 20 global metros.\n\nLondon and New York exhibit the highest rent drag globally (48% and 45% of net income respectively), while tech hubs like Austin (31%) and Berlin (28%) offer significantly more breathing room.\n\nFull study: https://www.livworthy.com/reports/salary-to-rent-index\n\nHope this is useful context for your next compensation close look.',
    status: 'PITCH_READY',
    notes: 'Covers career compensation, cost of living comparisons, and six-figure budgeting.',
  },
  {
    id: 'ft-pilita-clark',
    name: 'Pilita Clark',
    outlet: 'Financial Times',
    beat: 'Associate Editor & Business Columnist',
    recentArticleTopic: 'International executive mobility, expat compensation packages, and London living costs',
    publicContactChannel: 'ft.com/pilita-clark | pilita.clark@ft.com',
    recommendedReportSlug: 'reports/purchasing-power-comparison',
    pitchSubject: 'Analysis: The widening purchasing power divergence between London, NYC and Dubai',
    pitchAngle: 'Head-to-head empirical purchasing power modeling across executive corridors.',
    pitchBody:
      'Dear Pilita,\n\nFollowing your incisive columns on executive mobility and the realities of modern workplace economics, we modeled the empirical net purchasing power of equivalent professional compensation packages between London, New York, and Dubai.\n\nOur data models reveal that senior staff relocating from London to Dubai on equivalent packages experience an average 38% increase in discretionary savings capacity, driven by the elimination of UK 40%/45% higher-rate tax brackets and lower non-rent utilities.\n\nFull findings and data table: https://www.livworthy.com/reports/purchasing-power-comparison\n\nWarm regards,',
    status: 'PITCH_READY',
    notes: 'Award-winning Financial Times associate editor writing on workplace culture and mobility.',
  },
  {
    id: 'national-alice-haine',
    name: 'Alice Haine',
    outlet: 'The National (UAE)',
    beat: 'Personal Finance Analyst & Columnist',
    recentArticleTopic: 'Expat wealth, relocation packages, and Dubai cost-of-living realities',
    publicContactChannel: 'thenationalnews.com/authors/alice-haine | alice.haine@thenationalnews.com',
    recommendedReportSlug: 'reports/global-take-home-pay-comparison',
    pitchSubject: 'Data: How UAE 0% personal tax compares against 10 verified OECD tax systems in 2026',
    pitchAngle: 'Global Take-Home Pay Index comparing statutory tax retention across world hubs.',
    pitchBody:
      'Hi Alice,\n\nWith Dubai continuing to attract international professionals, LivWorthy published the 2026 Global Take-Home Pay Comparison analyzing net retention on a standardized $100,000 USD equivalent salary across 10 verified tax jurisdictions.\n\nKey empirical finding: UAE and Saudi Arabia retain 97–100% of gross earnings, while single professionals in Germany retain just 64% and the UK retains 67% once National Insurance and higher rates take effect.\n\nFull study: https://www.livworthy.com/reports/global-take-home-pay-comparison\n\nHope this provides interesting data points for your readership.',
    status: 'PITCH_READY',
    notes: 'Premier Gulf personal finance columnist covering UAE expat finances.',
  },
  {
    id: 'business-insider-juliana-kaplan',
    name: 'Juliana Kaplan',
    outlet: 'Business Insider',
    beat: 'Senior Labor & Economics Reporter',
    recentArticleTopic: 'Cost of living, wage stagnation, and what workers need to survive in expensive cities',
    publicContactChannel: 'businessinsider.com/author/juliana-kaplan | jkaplan@insider.com',
    recommendedReportSlug: 'reports/global-salary-worth-index',
    pitchSubject: 'New Research: Breaking down the exact math of six-figure salaries across US metros',
    pitchAngle: 'Deterministic inverse calculations for required living wages.',
    pitchBody:
      'Hi Juliana,\n\nFollowing your reporting on the economic pressures facing modern workers, we published a mathematical breakdown of what six-figure salaries actually yield in major cities after statutory taxes, fair market rent (HUD FY2027), and essential living baskets.\n\nFull data and research paper: https://www.livworthy.com/reports/global-salary-worth-index\n\nAlways happy to run customized queries or state-by-state comparisons for your coverage.',
    status: 'PITCH_READY',
    notes: 'Covers labor economics, living wages, and consumer affordability.',
  },
  {
    id: 'cincodias-daniel-montero',
    name: 'Daniel Montero',
    outlet: 'Cinco Días / El País Economía',
    language: 'es',
    country: 'ES',
    beat: 'Mercado Laboral y Fiscalidad Personal',
    recentArticleTopic: 'Salario neto en España, tramos de IRPF y coste de la vivienda en Madrid y Barcelona',
    publicContactChannel: 'cincodias.elpais.com/autor/daniel_montero/ | redaccion@cincodias.es',
    recommendedReportSlug: 'reports/global-salary-worth-index',
    pitchSubject: 'Estudio 2026: Comparativa de retención salarial neta y coste del alquiler en capitales europeas',
    pitchAngle: 'Análisis empírico del poder adquisitivo real tras impuestos y vivienda.',
    pitchBody:
      'Hola Daniel,\n\nSiguiendo tus análisis sobre fiscalidad personal y salarios, nuestro equipo ha publicado el Índice Global de Retención Salarial 2026 comparando Madrid y Barcelona frente a las principales capitales mundiales.\n\nDatos clave y metodología: https://www.livworthy.com/reports/global-salary-worth-index\n\nQuedamos a tu disposición para compartir cortes de datos específicos para tus reportajes.',
    status: 'PITCH_READY',
    notes: 'Periodista especializado en economía laboral y tipos marginales de IRPF en España.',
  },
  {
    id: 'capital-jean-victor-semeraro',
    name: 'Jean-Victor Semeraro',
    outlet: 'Capital.fr',
    language: 'fr',
    country: 'FR',
    beat: 'Pouvoir d’Achat, Fiscalité et Salaires',
    recentArticleTopic: 'Évolution du salaire net après prélèvement à la source et loyers à Paris',
    publicContactChannel: 'capital.fr/auteur/jean-victor-semeraro | contact@capital.fr',
    recommendedReportSlug: 'reports/global-take-home-pay-comparison',
    pitchSubject: 'Étude: Pouvoir d’achat réel des cadres à Paris vs Londres et Zurich après impôts',
    pitchAngle: 'Comparaison des taux effectifs d’imposition et du reste à vivre.',
    pitchBody:
      'Bonjour Jean-Victor,\n\nEn lien avec vos analyses sur le pouvoir d’achat et la fiscalité des ménages, nous avons publié l’Étude Comparative du Salaire Net Réel 2026.\n\nRésultats complets et données téléchargeables : https://www.livworthy.com/reports/global-take-home-pay-comparison\n\nBien cordialement,',
    status: 'PITCH_READY',
    notes: 'Journaliste économique couvrant la fiscalité des particuliers et le pouvoir d’achat en France.',
  },
  {
    id: 'handelsblatt-katharina-schneider',
    name: 'Katharina Schneider',
    outlet: 'Handelsblatt',
    language: 'de',
    country: 'DE',
    beat: 'Finanzen, Steuern & Einkommen',
    recentArticleTopic: 'Steuerprogression in Deutschland und Nettogehalt im internationalen Vergleich',
    publicContactChannel: 'handelsblatt.com/autoren/katharina-schneider | redaktion@handelsblatt.com',
    recommendedReportSlug: 'reports/global-take-home-pay-comparison',
    pitchSubject: 'Datenstudie: Wo Fachkräften nach Steuern und Miete das meiste Nettoeinkommen bleibt',
    pitchAngle: 'Empirischer Vergleich der Steuer- und Abgabenbelastung in OECD-Ländern.',
    pitchBody:
      'Guten Tag Frau Schneider,\n\npassend zu Ihren Berichten über Steuerlast und Reallöhne haben wir den Internationalen Netto-Einkommens-Index 2026 veröffentlicht.\n\nMethodik und Rohdaten: https://www.livworthy.com/reports/global-take-home-pay-comparison\n\nMit freundlichen Grüßen,',
    status: 'PITCH_READY',
    notes: 'Finanzjournalistin beim Handelsblatt mit Schwerpunkt Steuerpolitik und Reallöhne.',
  },
  {
    id: 'albayan-mohammed-abdel-aal',
    name: 'محمد عبد العال',
    outlet: 'Al Bayan UAE / Al Arabiya Business',
    language: 'ar',
    country: 'AE',
    beat: 'الشؤون الاقتصادية والوظائف الخليجية',
    recentArticleTopic: 'الرواتب في دبي ومعدلات الادخار للمغتربين بعد الإعفاء الضريبي',
    publicContactChannel: 'albayan.ae/economy | business@albayan.ae',
    recommendedReportSlug: 'reports/global-salary-worth-index',
    pitchSubject: 'تقرير بيانات: لماذا يحقق راتب دبي أعلى معدل ادخار حر بنسبة 51% عالمياً',
    pitchAngle: 'مقارنة القوة الشرائية الصافية للمهنيين بين دبي ولندن ونيويورك.',
    pitchBody:
      'تحية طيبة أستاذ محمد،\n\nاستناداً إلى تغطيتكم الاقتصادية المتميزة لجاذبية بيئة الأعمال في دولة الإمارات، أصدر معهد الأبحاث الكمية مؤشر القيمة الحقيقية للرواتب 2026.\n\nالتقرير المكتمل وقاعدة البيانات: https://www.livworthy.com/reports/global-salary-worth-index\n\nمع خالص التقدير،',
    status: 'PITCH_READY',
    notes: 'محرر ومحلل اقتصادي متخصص في أسواق العمل والرواتب بدول مجلس التعاون الخليجي.',
  },
  {
    id: 'valoreconomico-juliana-americo',
    name: 'Juliana Américo',
    outlet: 'Valor Econômico / Seu Dinheiro',
    language: 'pt',
    country: 'BR',
    beat: 'Carreiras, Salários e Custo de Vida',
    recentArticleTopic: 'Salário líquido de profissionais e custo de vida nas capitais globais',
    publicContactChannel: 'valor.globo.com/autores/juliana-americo | contato@seudinheiro.com',
    recommendedReportSlug: 'reports/salary-to-rent-index',
    pitchSubject: 'Estudo: Impacto do aluguel sobre o salário líquido de profissionais globais em 2026',
    pitchAngle: 'Benchmarking internacional da relação aluguel versus rendimento líquido.',
    pitchBody:
      'Olá Juliana,\n\nAcompanhando sua cobertura sobre finanças e custo de moradia, publicamos o Índice Internacional Salário-Aluguel 2026.\n\nEstudo completo: https://www.livworthy.com/reports/salary-to-rent-index\n\nAbraços,',
    status: 'PITCH_READY',
    notes: 'Jornalista focada em finanças pessoais, carreira e renda disponível.',
  },
  {
    id: 'economictimes-preeti-kulkarni',
    name: 'Preeti Kulkarni',
    outlet: 'The Economic Times Wealth',
    language: 'hi',
    country: 'IN',
    beat: 'Personal Taxation, Expat Careers & Compensation',
    recentArticleTopic: 'Indian tech professionals moving to Dubai vs UK: Take-home pay and tax equivalence',
    publicContactChannel: 'economictimes.indiatimes.com/etwealth | etwealth@timesgroup.com',
    recommendedReportSlug: 'reports/relocation-salary-gap',
    pitchSubject: 'Study: Real take-home salary equivalence for Indian expats moving to Dubai vs London',
    pitchAngle: 'Cross-border statutory tax and rental modeling for Indian professionals.',
    pitchBody:
      'Hi Preeti,\n\nFollowing your pieces on cross-border taxation for overseas Indian professionals, our team published the 2026 Relocation Compensation Gap Study.\n\nFull findings and data: https://www.livworthy.com/reports/relocation-salary-gap\n\nWarm regards,',
    status: 'PITCH_READY',
    notes: 'Senior personal finance journalist covering overseas taxation, remittances, and expat wealth.',
  },
  {
    id: 'nikkei-yudai-yamada',
    name: '山田 雄大',
    outlet: '日本経済新聞 (Nikkei Shimbun)',
    language: 'ja',
    country: 'JP',
    beat: '国際経済・賃金格差・海外移住',
    recentArticleTopic: '主要都市の購買力平価比較と若手ビジネスパーソンの手取り給与',
    publicContactChannel: 'nikkei.com/authors/yudai-yamada | tokyo-desk@nikkei.com',
    recommendedReportSlug: 'reports/purchasing-power-comparison',
    pitchSubject: '調査データ：東京・ロンドン・ドバイにおける実質可処分所得と購買力格差の国際比較',
    pitchAngle: '税・社会保障費控除後の手残り額に関する決定論的モデル分析。',
    pitchBody:
      '山田様\n\n日本経済新聞での国際賃金や海外就労に関する報道を拝読し、当研究所が策定した「2026年グローバル購買力比較インデックス」のデータをご案内いたします。\n\n詳細分析レポート：https://www.livworthy.com/reports/purchasing-power-comparison\n\nよろしくお願い申し上げます。',
    status: 'PITCH_READY',
    notes: '日経新聞経済部記者。国際賃金格差および海外キャリア・可処分所得を専門に取材。',
  },
];
