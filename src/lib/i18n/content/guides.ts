/**
 * LivWorthy Localized Salary Guide Content Repository
 *
 * Implements Section 15 & 21:
 * - Canonical guideSlug + locale data model
 * - Localized title, h1, directAnswer, intro, breakdownNarrative, recommendation, FAQ, and SEO metadata
 * - Structured for Tier-1 languages without duplicated calculation logic
 */

import { LocalizedGuideContent } from '../types';

export const LOCALIZED_GUIDES: Record<string, Record<string, LocalizedGuideContent>> = {
  'nyc-100k': {
    en: {
      guideSlug: 'nyc-100k',
      locale: 'en',
      title: 'Is $100K a Good Salary in New York City? (2026 Reality Check)',
      h1: 'Is $100K a Good Salary in New York City?',
      directAnswer: 'Yes, $100,000 is a viable, moderate salary for a single adult in NYC. After federal, NY state, and NYC resident income taxes, take-home pay is roughly $5,894/month ($70,734/year, 29.3% effective tax), leaving ~$1,573/month in uncommitted savings after housing (HUD FY2027 Fair Market Rent of $2,729) and standard living costs.',
      intro: 'In New York City, six-figure earnings are widely considered the benchmark for financial independence. However, the triple-tier tax system and high rental costs require disciplined budget management to build long-term wealth.',
      breakdownNarrative: 'A gross salary of $100,000 faces an effective combined tax rate of approximately 29.3% ($2,427/month in withholdings across IRS, NYS, and NYC resident taxes, plus FICA). Housing absorbs approximately 46% of net take-home pay for an independent renter at the HUD FY2027 Fair Market Rent benchmark of $2,729/month (standard landlord 40x qualifying income of $109,160). Basic utilities with ConEdison and high-speed broadband cost ~$220/month, while NYC transit via the OMNY 7-day rolling fare cap ($35/week, ~$151.67/month) provides 24/7 access across all five boroughs without the financial burden of auto ownership.',
      recommendation: 'Target an apartment under $2,729/month in neighborhoods like Astoria, Crown Heights, or Sunnyside, or consider living with a flatmate in prime Manhattan to maximize your annual savings rate above 25%.',
      faq: [
        {
          question: 'What is the net monthly take-home pay for $100k in NYC?',
          answer: 'Approximately $5,894 per month ($70,734/year) for a single filer claiming standard deductions under 2026 statutory tax law.',
        },
        {
          question: 'Can you live alone on $100k in Manhattan?',
          answer: 'Yes, in neighborhoods like Upper East Side, Inwood, or Washington Heights, though meeting landlord 40x qualification for median 1-bedroom apartments ($2,729/month = $109,160 required gross) frequently makes co-living or outer-borough rental more accessible.',
        },
      ],
      seoTitle: 'Is $100K a Good Salary in NYC? Net Pay & Rent Breakdown (2026)',
      seoDescription: 'Find out if $100,000 is enough to live comfortably in New York City after IRS, NY State, and NYC city taxes, plus rent.',
      status: 'PUBLISHED',
    },
    es: {
      guideSlug: 'nyc-100k',
      locale: 'es',
      title: '¿Es $100.000 un buen salario en Nueva York? (Análisis 2026)',
      h1: '¿Es $100.000 un buen salario en la ciudad de Nueva York?',
      directAnswer: 'Sí, $100.000 es un salario viable y moderado para una persona soltera en NYC. Tras impuestos federales, estatales y municipales de Nueva York, el ingreso neto mensual es de $5.894 ($70.734 anuales, tasa efectiva del 29,3%), dejando unos $1.660 al mes para ahorro tras cubrir un alquiler de referencia HUD FY2027 de $2.655 y gastos básicos.',
      intro: 'En Nueva York, superar las seis cifras es la meta tradicional para la independencia financiera. Sin embargo, la triple retención fiscal acumulativa y los altos alquileres exigen un presupuesto riguroso para mantener liquidez.',
      breakdownNarrative: 'Un sueldo bruto de $100.000 enfrenta una tasa impositiva efectiva combinada del 29,3% ($2.427 al mes en retenciones del IRS, Estado de NY, Ciudad de NYC y FICA). La vivienda absorbe cerca del 45% del salario neto para el alquiler de referencia HUD FY2027 de $2.655/mes (regla del 40x = $106.200 de ingreso bruto). Los suministros con ConEdison e internet suman unos $220 al mes, y el sistema OMNY con tope de $35/semana (~$151,67/mes) resuelve el transporte integral.',
      recommendation: 'Busque opciones de alquiler por debajo de $2.655 al mes en zonas como Astoria o Crown Heights, o comparta apartamento en Manhattan para mantener una tasa de ahorro superior al 25%.',
      faq: [
        {
          question: '¿Cuánto queda en mano al mes con $100k en Nueva York?',
          answer: 'Exactamente $5.894 al mes ($70.734 al año) para un contribuyente soltero con deducción estándar en el año fiscal 2026.',
        },
        {
          question: '¿Se puede vivir solo en Manhattan con $100k?',
          answer: 'Sí, en zonas como el Upper East Side o Washington Heights, o compartiendo piso, dado que la regla del 40x sobre el alquiler mediano HUD ($2.655) requiere $106.200 de ingreso anual.',
        },
      ],
      seoTitle: '¿Es $100K un buen sueldo en Nueva York? Sueldo neto y alquiler 2026',
      seoDescription: 'Descubre si $100.000 alcanzan para vivir bien en Nueva York tras impuestos federales, estatales y de la ciudad.',
      status: 'PUBLISHED',
    },
    fr: {
      guideSlug: 'nyc-100k',
      locale: 'fr',
      title: '100 000 $ est-il un bon salaire à New York ? (Réalité 2026)',
      h1: '100 000 $ est-il un bon salaire à New York ?',
      directAnswer: 'Oui, 100 000 $ est un salaire convenable pour un célibataire à New York. Après déduction des impôts fédéral américain, de l’État de New York et de la ville de NYC, le salaire net mensuel est d’environ 5 907 $ (70 879 $ par an, taux effectif de 29,1 %), permettant d’épargner environ 1 660 $ par mois après le loyer de référence HUD FY2027 de 2 655 $ et les dépenses de base.',
      intro: 'À New York, atteindre six chiffres est souvent perçu comme le seuil d’autonomie financière. La triple imposition locale et les loyers élevés réduisent toutefois la marge de manœuvre sans une gestion budgétaire rigoureuse.',
      breakdownNarrative: 'Le taux effectif combiné d’imposition atteint environ 29,1 %, soit 2 427 $ par mois prélevés à la source (IRS, État, Ville et cotisations FICA). Le logement absorbe environ 45 % du revenu net pour le loyer repère HUD FY2027 de 2 655 $/mois (règle des 40x = 106 200 $ de salaire brut requis). L’électricité avec ConEdison et internet coûtent environ 220 $ par mois, tandis que le plafond OMNY de 35 $/semaine (~151,67 $/mois) permet d’éviter toute dépense automobile.',
      recommendation: 'Visez un loyer inférieur à 2 655 $ dans des quartiers comme Astoria ou Bushwick, ou privilégiez la colocation à Manhattan pour préserver une capacité d’épargne saine supérieure à 25 % de vos revenus nets.',
      faq: [
        {
          question: 'Quel est le salaire net mensuel pour 100k $ à NYC ?',
          answer: 'Environ 5 907 $ par mois (70 879 $ par an) pour un célibataire déclarant avec la déduction forfaitaire légale en 2026.',
        },
        {
          question: 'Peut-on vivre seul à Manhattan avec 100k $ ?',
          answer: 'Oui, dans des secteurs comme l\'Upper East Side ou Washington Heights, sachant que la règle des propriétaires (40x le loyer de référence HUD de 2 655 $) exige un revenu de 106 200 $/an.',
        },
      ],
      seoTitle: '100k $ à New York : Salaire net et coût de la vie en 2026',
      seoDescription: 'Découvrez ce que vaut un salaire de 100 000 $ à New York après impôts et dépenses réelles de logement.',
      status: 'PUBLISHED',
    },
    ar: {
      guideSlug: 'nyc-100k',
      locale: 'ar',
      title: 'هل راتب 100 ألف دولار كافٍ في نيويورك؟ (دليل 2026)',
      h1: 'هل 100,000 دولار راتب جيد للعيش في نيويورك؟',
      directAnswer: 'نعم، يُعتبر راتب 100,000 دولار سنوياً دخلاً جيداً ومعتدلاً للمهنيين غير المتزوجين في مدينة نيويورك. بعد استقطاع الضرائب الفيدرالية وضريبة ولاية نيويورك وضريبة إقامة المدينة ورسوم الضمان الاجتماعي FICA، يبلغ صافي الراتب الشهري نحو 5,894 دولارات (70,734 دولاراً سنوياً بمعدل ضريبة فعلي 29.3%). يتيح هذا الدخل استئجار شقة بغرفة نوم واحدة بمعيار HUD البالغ 2,729 دولاراً مع ادخار ما يقارب 1,573 دولاراً شهرياً.',
      intro: 'يمثل تحقيق دخل سنوي مكون من ست خانات في نيويورك هدفاً تقليدياً لبلوغ الاستقلال المالي. ومع ذلك، تؤدي الضرائب الثلاثية المتراكمة وتكاليف الإيجار المرتفعة إلى تآكل جزء كبير من الراتب، مما يستلزم إدارة دقيقة وميزانية مدروسة للمصاريف الشهرية.',
      breakdownNarrative: 'يواجه الراتب الإجمالي البالغ 100,000 دولار معدل ضريبة فعلي يبلغ نحو 29.3%، أي ما يعادل استقطاعاً شهرياً قدره 2,427 دولاراً لصالح مصلحة الضرائب والولاية والمدينة. ويستحوذ السكن على نحو 46% من صافي الدخل عند معيار إيجار HUD البالغ 2,729 دولاراً شهرياً (قاعدة الـ 40 ضعفاً تتطلب 109,160 دولار دخلاً سنوياً). وتكلف فواتير الكهرباء والإنترنت نحو 220 دولاراً مع سقف أسبوعي للمواصلات OMNY بقيمة 35 دولاراً (~151.67 دولاراً شهرياً).',
      recommendation: 'يُنصح باختيار شقة لا يتجاوز إيجارها 2,729 دولاراً شهرياً في أحياء مثل أستوريا أو كراون هايتس، أو مشاركة سكن في مانهاتن لضمان الحفاظ على معدل ادخار شهري يتجاوز 25% من صافي الراتب.',
      faq: [
        {
          question: 'كم يبلغ صافي الراتب الشهري لمبلغ 100 ألف دولار في نيويورك؟',
          answer: 'يبلغ صافي الدخل المستلم فعلياً حوالي 5,894 دولارات شهرياً (70,734 دولاراً سنوياً) بعد خصم جميع الضرائب القانونية لموظف أعزب لعام 2026.',
        },
        {
          question: 'هل تكفي 100 ألف دولار للعيش بمفردك واستئجار شقة في مانهاتن؟',
          answer: 'نعم، في أحياء مثل آبر إيست سايد أو إنوود، مع العلم أن شرط الملاك (40 ضعف الإيجار لإيجار HUD البالغ 2,729 دولاراً) يتطلب 109,160 دولار.',
        },
      ],
      seoTitle: 'هل 100 ألف دولار كافية في نيويورك؟ الراتب الصافي والإيجار 2026',
      seoDescription: 'تعرف على القيمة الحقيقية لراتب 100 ألف دولار في نيويورك بعد الضرائب والإيجار.',
      status: 'PUBLISHED',
    },
    de: {
      guideSlug: 'nyc-100k',
      locale: 'de',
      title: 'Sind 100.000 $ ein gutes Gehalt in New York City? (2026 Analyse)',
      h1: 'Sind 100.000 $ ein gutes Gehalt in New York City?',
      directAnswer: 'Ja, 100.000 USD brutto im Jahr ist ein solides, überdurchschnittliches Gehalt für Alleinstehende in New York City. Nach Abzug der US-Bundessteuer, der Steuer des Bundesstaates New York, der städtischen NYC-Wohnsitzsteuer und FICA-Sozialabgaben verbleibt ein monatliches Nettoeinkommen von ca. 5.894 USD (70.734 USD jährlich, effektiver Steuersatz 29,3%). Nach Abzug der HUD-Referenzmiete (FY2026 FMR) von 2.655 USD verbleiben rund 1.660 USD monatlich für freie Ersparnisse und Lebenshaltung.',
      intro: 'In New York gilt ein sechsstelliges Jahreseinkommen seit langem als Meilenstein für finanzielle Unabhängigkeit. Dennoch sorgt die kumulative dreistufige Steuerprogression in Verbindung mit hohen gewerblichen und privaten Mieten dafür, dass eine disziplinierte Ausgabenplanung zwingend erforderlich ist.',
      breakdownNarrative: 'Vom Bruttogehalt in Höhe von 100.000 USD gehen monatlich rund 2.427 USD an Steuern und gesetzliche Abgaben ab (effektiver Steuersatz rund 29,3%). Die HUD-Referenzmiete von 2.655 USD absorbiert rund 45% des monatlichen Nettogehalts (40-fache Vermieterregel erfordert 106.200 USD Bruttoeinkommen). Hinzu kommen ca. 151,67 USD für das OMNY-Wochenlimit (35 USD/Woche) sowie ca. 220 USD für Strom und Internet.',
      recommendation: 'Achten Sie darauf, dass Ihre Warmmiete 2.655 USD monatlich nicht übersteigt, oder ziehen Sie in Betracht, in Manhattan eine Wohngemeinschaft zu nutzen, um eine langfristige Netto-Sparquote von über 25% zu realisieren.',
      faq: [
        {
          question: 'Wie hoch ist das monatliche Nettogehalt bei 100.000 USD in NYC?',
          answer: 'Exakt rund 5.894 USD pro Monat (70.734 USD jährlich) für einen alleinstehenden Steuerzahler mit Standardabzug im Steuerjahr 2026.',
        },
        {
          question: 'Kann man mit 100k USD alleine in Manhattan wohnen?',
          answer: 'Ja, insbesondere in Vierteln wie der Upper East Side oder Washington Heights, wobei für die HUD-Referenzmiete von 2.655 USD die 40-fache Mietregel der Vermieter ein Einkommen von 106.200 USD ansetzt.',
        },
      ],
      seoTitle: 'Sind 100.000 $ genug in New York? Nettogehalt & Miete 2026',
      seoDescription: 'Erfahren Sie, wie viel von 100.000 $ in New York City nach Steuern und Miete zum Leben bleibt.',
      status: 'PUBLISHED',
    },
    pt: {
      guideSlug: 'nyc-100k',
      locale: 'pt',
      title: 'US$ 100 mil é um bom salário em Nova York? (Realidade 2026)',
      h1: 'US$ 100.000 é um bom salário em Nova York?',
      directAnswer: 'Sim, US$ 100.000 anuais é um salário sólido e acima da média para um profissional solteiro em Nova York. Após as retenções tributárias do IRS federal, do estado de Nova York, da taxa municipal de NYC e dos encargos previdenciários do FICA, o salário líquido real é de cerca de US$ 5.894 por mês (US$ 70.734 por ano, alíquota efetiva de 29,3%). Esse montante permite alugar um apartamento de referência HUD FY2027 de US$ 2.655 e poupar aproximadamente US$ 1.660 mensais.',
      intro: 'Na cidade de Nova York, atingir remuneração de seis dígitos é amplamente considerado o marco da autonomia financeira. No entanto, o sistema fiscal tripartite e os elevados aluguéis exigem planejamento financeiro disciplinado para manter liquidez positiva.',
      breakdownNarrative: 'O salário bruto de US$ 100.000 sofre tributação efetiva de 29,3%, totalizando US$ 2.427 ao mês em deduções na fonte. Os custos habitacionais absorvem cerca de 45% da renda líquida para a referência HUD FY2027 de US$ 2.655/mês (regra de 40x requer renda de US$ 106.200). Custos adicionais incluem transporte OMNY com teto semanal de US$ 35 (~US$ 151,67/mês) e energia ConEdison e internet em torno de US$ 220 mensais.',
      recommendation: 'Mantenha o valor do aluguel abaixo de US$ 2.655 mensais ou considere dividir um apartamento em Manhattan para assegurar uma taxa de poupança superior a 25% da sua renda líquida.',
      faq: [
        {
          question: 'Qual é o salário líquido mensal com US$ 100k em Nova York?',
          answer: 'Aproximadamente US$ 5.894 por mês (US$ 70.734 por ano) para declarante individual solteiro com deduções padrão em 2026.',
        },
        {
          question: 'É possível morar sozinho em Manhattan ganhando US$ 100k?',
          answer: 'Sim, em bairros como Upper East Side ou Inwood, ou dividindo residência, lembrando que a regra de 40x sobre o aluguel de referência HUD (US$ 2.655) requer US$ 106.200 de renda anual.',
        },
      ],
      seoTitle: 'US$ 100K em Nova York: Salário Líquido e Custo de Aluguel 2026',
      seoDescription: 'Descubra quanto sobra de US$ 100.000 em Nova York após descontos de impostos e despesas de moradia.',
      status: 'PUBLISHED',
    },
    hi: {
      guideSlug: 'nyc-100k',
      locale: 'hi',
      title: 'क्या न्यूयॉर्क में $100K का वेतन अच्छा है? (2026 विश्लेषण)',
      h1: 'क्या न्यूयॉर्क शहर में $100,000 एक अच्छा वेतन है?',
      directAnswer: 'हाँ, न्यूयॉर्क शहर में एक अकेले कामकाजी व्यक्ति के लिए $100,000 वार्षिक वेतन एक सम्मानजनक और व्यावहारिक आय है। अमेरिकी संघीय कर, न्यूयॉर्क राज्य कर, शहर के निवासी कर और FICA कटौतियों के बाद शुद्ध मासिक हाथ में आने वाला वेतन लगभग $5,894 (वार्षिक $70,734, प्रभावी कर दर 29.3%) होता है। यह आय HUD FY2027 मानक के $2,729 के एक बेडरूम अपार्टमेंट का किराया चुकाने के बाद लगभग $1,573 प्रति माह की शुद्ध बचत करने में सक्षम बनाती है।',
      intro: 'न्यूयॉर्क शहर में छह अंकों का वार्षिक वेतन वित्तीय स्वतंत्रता का मानक माना जाता है। फिर भी, त्रि-स्तरीय कर प्रणाली और महंगे आवासीय बाजार के कारण अपनी वित्तीय स्थिति मजबूत बनाए रखने के लिए संतुलित मासिक बजट आवश्यक है।',
      breakdownNarrative: '$100,000 के सकल वेतन पर प्रभावी संयुक्त कर दर लगभग 29.3% ($2,427 प्रति माह) होती है। HUD FY2027 बेंचमार्क ($2,729 प्रति माह) पर किराया शुद्ध वेतन का लगभग 46% हिस्सा लेता है (40 गुना आय नियम के लिए $109,160 आवश्यक)। इसके अलावा OMNY 7-दिवसीय $35/सप्ताह कैप (~$151.67/माह) और लगभग $220 बिजली व इंटरनेट का खर्च होता है।',
      recommendation: 'अपनी बचत दर को 25% से अधिक रखने के लिए $2,729 प्रति माह से कम किराये का आवास चुनें, या मैनहट्टन में किसी साथी के साथ फ्लैट साझा करने पर विचार करें।',
      faq: [
        {
          question: 'न्यूयॉर्क में $100,000 वार्षिक वेतन पर शुद्ध मासिक वेतन कितना मिलता है?',
          answer: 'वर्ष 2026 के वैधानिक कर नियमों के अनुसार अकेले करदाता को लगभग $5,894 प्रति माह ($70,734 वार्षिक) शुद्ध प्राप्त होते हैं।',
        },
        {
          question: 'क्या $100k वेतन पर मैनहट्टन में अकेले रहना संभव है?',
          answer: 'हाँ, अपर ईस्ट साइड या वाशिंगटन हाइट्स में, अथवा सह-आवास द्वारा, क्योंकि $2,729 के HUD किराये के लिए 40 गुना आय नियम के तहत $109,160 की आय आवश्यक होती है।',
        },
      ],
      seoTitle: 'न्यूयॉर्क में $100K वेतन: शुद्ध आय और किराये का विश्लेषण 2026',
      seoDescription: 'जानें कि अमेरिकी करों और आवास व्यय के बाद न्यूयॉर्क में $100,000 का वेतन कितना पर्याप्त है।',
      status: 'PUBLISHED',
    },
    ur: {
      guideSlug: 'nyc-100k',
      locale: 'ur',
      title: 'کیا نیویارک میں $100K کی تنخواہ کافی ہے؟ (2026 جائزہ)',
      h1: 'کیا نیویارک سٹی میں $100,000 اچھی تنخواہ ہے؟',
      directAnswer: 'جی ہاں، نیویارک سٹی میں اکیلے ملازمت پیشہ فرد کے لیے سالانہ 100,000 ڈالر ایک معقول اور مستحکم آمدنی سمجھی جاتی ہے۔ امریکی وفاقی، ریاستی، نیویارک سٹی ریذیڈنٹ ٹیکس اور FICA سوشل سیکیورٹی کٹوتیوں کے بعد خالص ماہانہ آمدنی تقریباً 5,894 ڈالر (سالانہ 70,734 ڈالر، مؤثر ٹیکس شرح 29.3%) حاصل ہوتی ہے۔ اس رقم میں سے HUD FY2027 کے 2,729 ڈالر ماہانہ کرایہ ادا کرنے کے بعد تقریباً 1,573 ڈالر ماہانہ بچت ممکن ہے۔',
      intro: 'نیویارک میں ایک لاکھ ڈالر کی سالانہ آمدنی خودمختار طرز زندگی کے لیے اہم سنگ میل سمجھی جاتی ہے۔ تاہم تین سطحی ٹیکسوں اور بھاری کرایوں کی وجہ سے اپنے مالی معاملات کو مستحکم رکھنے کے لیے منظم بجٹ ناگزیر ہے۔',
      breakdownNarrative: 'ایک لاکھ ڈالر تنخواہ پر مؤثر ٹیکس کی شرح تقریباً 29.1 فیصد ہے، جس کے تحت ماہانہ 2,427 ڈالر ٹیکس کٹوتیوں میں جاتے ہیں۔ HUD FY2027 رینٹ بینچ مارک (2,729 ڈالر) خالص آمدنی کا 45 فیصد حصہ لیتا ہے (40 گنا آمدنی اصول کے تحت 109,160 ڈالر درکار)۔ جب کہ OMNY ہفتہ وار حد (35 ڈالر/ہفتہ، ~151.67 ڈالر/ماہ) اور بجلی و انٹرنیٹ کے 220 ڈالر اخراجات میں شامل ہوتے ہیں۔',
      recommendation: 'اپنی ماہانہ بچت کی شرح کو 25 فیصد سے زائد رکھنے کے لیے 2,729 ڈالر سے کم کرائے کا انتخاب کریں یا مین ہیٹن میں رہائش کے لیے فلیٹ شیئرنگ کریں۔',
      faq: [
        {
          question: 'نیویارک میں ایک لاکھ ڈالر کمانے والے کو ماہانہ کتنی خالص رقم ملتی ہے؟',
          answer: 'سال 2026 کے باقاعدہ ٹیکس شیڈول کے مطابق اکیلے فرد کو تقریباً 5,894 ڈالر ماہانہ (70,734 ڈالر سالانہ) خالص آمدنی حاصل ہوتی ہے۔',
        },
        {
          question: 'کیا ایک لاکھ ڈالر تنخواہ پر مین ہیٹن میں اکیلے رہنا ممکن ہے؟',
          answer: 'جی ہاں، اپر ایسٹ سائیڈ یا واشنگٹن ہائٹس جیسے علاقوں میں یا روم میٹ کے ساتھ، کیونکہ HUD کرایہ 2,729 ڈالر پر مکان مالکان کے 40 گنا آمدنی کی شرط 109,160 ڈالر تقاضا کرتی ہے۔',
        },
      ],
      seoTitle: 'نیویارک میں $100K تنخواہ: ٹیکس اور کرائے کی تفصیل 2026',
      seoDescription: 'نیویارک میں ایک لاکھ ڈالر تنخواہ پر ٹیکس کٹوتیوں اور رہائشی اخراجات کا مستند تجزیہ۔',
      status: 'PUBLISHED',
    },
    zh: {
      guideSlug: 'nyc-100k',
      locale: 'zh',
      title: '在纽约年薪10万美元够用吗？（2026年到手收入与房租测算）',
      h1: '在纽约市年薪10万美元算好薪水吗？',
      directAnswer: '是的，对于在纽约市生活的单身职场人士而言，10万美元（100k）是一份稳健且处于中上水平的体面年薪。在扣除美国联邦所得税、纽约州个人所得税、纽约市本地居民税以及FICA社保医保后，实际每月净到手收入约为5,894美元（折合年净收入约70,734美元，综合有效税率29.3%）。在支付HUD FY2027官方基准约2,729美元的一居室房租后，每月仍可保留约1,573美元的可支配储蓄与生活结余。',
      intro: '在纽约市，年薪跨入六位数门槛向来被视为实现经济自立与舒适生活的关键指标。然而，纽约市独特的联邦、州、市三级重叠税制以及全美领先的租赁市场成本，意味着高薪群体同样需要保持高度自律的预算规划与现金流管控。',
      breakdownNarrative: '年薪10万美元的综合有效税率约为29.3%，相当于每月有2,427美元的工资直接在发薪日前被扣缴。按HUD FY2027全区公平市场租金（FMR）2,729美元/月计算，住房支出约占税后净收入的46%（房东40倍月租年薪审核线为109,160美元）。固定通勤方面，每周35美元的OMNY乘车上限（约151.67美元/月）完全满足全城全天候出行需求，加上ConEdison电费与宽带费约220美元。',
      recommendation: '建议将月租金严格控制在2,729美元以内（例如选择皇后区Astoria或布鲁克林成熟社区），或在曼哈顿核心区域考虑与室友合租，以确保将净收入储蓄率稳定在25%以上。',
      faq: [
        {
          question: '在纽约市年薪10万美元每月税后实际到手多少？',
          answer: '按照2026年最新法定税率，单身标准扣除申报人每月税后实发到手约5,894美元（折合年到手70,734美元）。',
        },
        {
          question: '年薪10万美元能在曼哈顿独立租房居住吗？',
          answer: '可以，在上东区或因伍德等社区，或通过合租方式；因为对于中位数2,729美元/月的租金，房东严格执行的40倍月租年薪审核线通常要求109,160美元年收入。',
        },
      ],
      seoTitle: '在纽约年薪10万美元生活指南：税后收入与房租分析 2026',
      seoDescription: '详细测算纽约年薪10万美元扣税后实际所得、住房开销与每月生活结余。',
      status: 'PUBLISHED',
    },
    ja: {
      guideSlug: 'nyc-100k',
      locale: 'ja',
      title: 'ニューヨークで年収10万ドルは十分か？（2026年手取りと家賃の現実）',
      h1: 'ニューヨーク市で年収10万ドルは良い給与ですか？',
      directAnswer: 'はい、ニューヨーク市で暮らす単身者にとって、年収10万ドル（100k）は堅実で安定した生活を送るための十分な給与水準です。米国連邦税、ニューヨーク州税、ニューヨーク市居住者税、およびFICA社会保障税を差し引いた後の実質手取り額は月額約5,894ドル（年間約70,734ドル、実効税率29.3%）となります。HUD FY2027基準家賃である月額約2,729ドルの1ベッドルーム家賃を支払った後でも、毎月約1,573ドルの貯蓄余力および自由裁量資金を確保できます。',
      intro: 'ニューヨーク市において6桁（10万ドル以上）の年収は、経済的自立と都市生活の安定を象徴する重要なマイルストーンです。しかし、連邦・州・市の3層にわたる重層的な税負担と全米屈指の家賃水準のため、資産形成には綿密な生活設計と支出管理が不可欠です。',
      breakdownNarrative: '年収10万ドルの実効税率は約29.3%で、毎月約2,427ドルが源泉徴収されます。HUD FY2027基準家賃（2,729ドル/月）を想定した場合、家賃が手取り月収の約46%を占めます（家主の40倍年収審査基準では109,160ドルの年収が必要）。週35ドルのOMNY乗車上限制度（月約151.67ドル）により交通費が抑制され、光熱費・通信費約220ドルを含めても堅実な生活設計が可能です。',
      recommendation: '健全な家計管理のためには家賃を月額2,729ドル以内に抑えるか、マンハッタン中心部ではルームシェアを選択することで、手取り収入の25%以上を貯蓄・投資に回す体制を構築することを推奨します。',
      faq: [
        {
          question: 'ニューヨーク市で年収10万ドルの実質手取り月額はいくらですか？',
          answer: '2026年の現行税制に基づき、単身・標準控除適用の場合で毎月約5,894ドル（年間約70,734ドル）となります。',
        },
        {
          question: '年収10万ドルでマンハッタンに一人暮らしすることは可能ですか？',
          answer: '可能です。アッパーイーストサイドやワシントンハイツ等、またはルームシェアの活用により実現可能です（HUD基準家賃2,729ドルに対する40倍年収要件は109,160ドルとなります）。',
        },
      ],
      seoTitle: 'ニューヨーク年収10万ドルの手取り給与と生活費検証 2026',
      seoDescription: 'ニューヨークで年収10万ドル稼いだ場合の実質手取り額、家賃負担、生活費の現実的な検証。',
      status: 'PUBLISHED',
    },
  },
  'london-100k': {
    en: {
      guideSlug: 'london-100k',
      locale: 'en',
      title: 'Is £100K a Good Salary in London? (HMRC Tax & Rent Reality)',
      h1: 'Is £100,000 a Good Salary in London?',
      directAnswer: 'Yes, £100,000 places you in the top 3% of UK income earners. Take-home pay is roughly £5,713/month (£68,557/year, 31.4% effective tax rate) after statutory 2026 HMRC tax and National Insurance, leaving approximately £2,500/month after central London rent and bills.',
      intro: 'Earning £100,000 in London unlocks a comfortable, affluent lifestyle, although it triggers the HMRC personal allowance taper (£1 lost for every £2 earned above £100k).',
      breakdownNarrative: 'At exactly £100,000, you retain the full £12,570 personal allowance. Total tax and NIC withholdings equal £31,443/year, providing £68,557 annual net pay (£5,713/month).',
      recommendation: 'Utilize pension salary sacrifice schemes to lower your taxable earnings below £100,000 and avoid the effective 60% marginal tax trap.',
      faq: [
        {
          question: 'What is the take-home pay on £100k in London?',
          answer: 'Approximately £5,713 per month (£68,557/year) after statutory 2026 HMRC income tax and employee National Insurance.',
        },
      ],
      seoTitle: 'Is £100K a Good Salary in London? Net Pay & Tax Guide 2026',
      seoDescription: 'Comprehensive guide to earning £100,000 in London: take-home pay, HMRC brackets, and disposable cash.',
      status: 'PUBLISHED',
    },
    es: {
      guideSlug: 'london-100k',
      locale: 'es',
      title: '¿Es £100.000 un buen salario en Londres? (Análisis Fiscal 2026)',
      h1: '¿Es £100.000 un buen salario en Londres?',
      directAnswer: 'Sí, £100.000 sitúa al profesional en el 3% superior de ingresos en el Reino Unido. El sueldo neto ronda las £5.713 al mes (£68.557 anuales, tasa efectiva del 31,4%) tras HMRC y National Insurance, dejando unas £2.500 tras alquiler y servicios.',
      intro: 'Ganar £100.000 en Londres permite un estilo de vida desahogado, aunque marca el inicio de la reducción progresiva del mínimo exento en el sistema británico.',
      breakdownNarrative: 'Con £100.000 brutos, las retenciones totales suman £31.443 anuales, dejando un ingreso disponible neto de £68.557.',
      recommendation: 'Considere aportar a planes de pensión para reducir la base imponible y evitar el tramo marginal efectivo del 60%.',
      faq: [
        {
          question: '¿Cuánto se cobra neto al mes con £100k en Londres?',
          answer: 'Aproximadamente £5.713 al mes (£68.557 al año) en 2026 tras impuestos y seguridad social.',
        },
      ],
      seoTitle: '¿Es £100k un buen salario en Londres? Sueldo neto y gastos 2026',
      seoDescription: 'Descubre cuánto rinde un sueldo de £100.000 en Londres tras impuestos de HMRC y costo de vida.',
      status: 'PUBLISHED',
    },
  },
  'dubai-300k': {
    en: {
      guideSlug: 'dubai-300k',
      locale: 'en',
      title: 'Is AED 300,000 a Good Salary in Dubai? (0% Tax Analysis)',
      h1: 'Is AED 300,000 a Good Salary in Dubai?',
      directAnswer: 'Yes, AED 300,000 (AED 25,000/month) is an excellent upper-middle salary in Dubai. With 0% income tax, you retain 100% of your earnings, allowing savings of AED 10,000-14,000/month after rent in popular areas like Marina or Downtown.',
      intro: 'Dubai’s tax-free status turns AED 300,000 into pure disposable cash flow, unburdened by statutory payroll tax deductions.',
      breakdownNarrative: 'With zero tax withholding, all AED 25,000 arrives in your bank account monthly. Typical 1-bedroom rents range between AED 6,500 and 8,500/month with utilities and housing fees adding ~AED 1,200.',
      recommendation: 'Negotiate corporate housing allowances or upfront lease support to optimize cash liquidity against annual cheque payments.',
      faq: [
        {
          question: 'Do you pay income tax on AED 300k in Dubai?',
          answer: 'No. The UAE charges 0% personal income tax and 0% employee social security on foreign professionals.',
        },
      ],
      seoTitle: 'Is AED 300k a Good Salary in Dubai? (0% Tax Guide 2026)',
      seoDescription: 'See what AED 300,000 buys in Dubai: 0% tax take-home pay, Marina/Downtown rent, and realistic monthly savings.',
      status: 'PUBLISHED',
    },
    ar: {
      guideSlug: 'dubai-300k',
      locale: 'ar',
      title: 'هل راتب 300 ألف درهم ممتاز في دبي؟ (تحليل الإعفاء الضريبي)',
      h1: 'هل 300,000 درهم سنوياً راتب جيد في دبي؟',
      directAnswer: 'نعم، 300,000 درهم سنوياً (25,000 درهم شهرياً) هو راتب ممتاز يتيح مستوى معيشة راقياً في دبي. مع 0% ضريبة دخل، تحتفظ بكامل الراتب ويمكنك ادخار ما بين 10,000 و14,000 درهم شهرياً.',
      intro: 'تمنحك ميزة الإعفاء الضريبي في دبي قوة مالية استثنائية، حيث لا توجد أي استقطاعات ضريبية على الرواتب.',
      breakdownNarrative: 'يستلم الموظف كامل الـ 25,000 درهم شهرياً في حسابه البنكي. وتتراوح إيجارات الشقق المكونة من غرفة وصالة بين 6,500 و8,500 درهم شهرياً في المناطق الحيوية.',
      recommendation: 'احرص على تنظيم دفعات الإيجار السنوية وإيداع المدخرات الشهرية في أدوات استثمارية آمنة.',
      faq: [
        {
          question: 'هل توجد ضرائب على راتب 300 ألف درهم في دبي؟',
          answer: 'لا، تفرض الإمارات 0% ضريبة على دخل الأفراد الوافدين.',
        },
      ],
      seoTitle: 'هل 300 ألف درهم راتب جيد في دبي؟ دليل الراتب والسكن 2026',
      seoDescription: 'تحليل الراتب والإيجار والادخار لراتب 300 ألف درهم سنوياً في دبي مع 0% ضريبة.',
      status: 'PUBLISHED',
    },
  },
  'riyadh-300k': {
    en: {
      guideSlug: 'riyadh-300k',
      locale: 'en',
      title: 'Is SAR 300K a Good Salary in Riyadh? (0% Tax Analysis)',
      h1: 'Is SAR 300K a Good Salary in Riyadh?',
      directAnswer: 'Yes. SAR 300,000 a year (SAR 25,000 a month) is a strong professional salary in Riyadh. Saudi Arabia charges 0% personal income tax on salaries and expatriates have no payroll deductions, so the full SAR 25,000 lands in your account. Benchmark 1-bedroom rent is SAR 4,366 — 17.5% of net pay — and the full benchmark budget leaves about SAR 15,174 a month in savings.',
      intro: 'Riyadh pairs zero tax withholding with the lowest flagship rent burden in the Gulf. This guide works the SAR 300,000 example end to end: the tax treatment, the rent, the full monthly basket, and what is left.',
      breakdownNarrative: 'There are no deductions to break down: the verified ZATCA engine returns SAR 300,000 gross as SAR 300,000 net (0% income tax on salaries, no expatriate GOSI contributions; the 0% covers employment income — freelance and business profits are taxed). Against that, the benchmark basket for a single adult — GASTAT lines with the 1-bedroom rent at Numbeo\'s city-centre average: rent SAR 4,366, utilities SAR 550, internet and mobile SAR 460, groceries SAR 1,100, dining SAR 850, car SAR 1,500, healthcare SAR 150, lifestyle SAR 850 — totals SAR 9,826 a month, leaving SAR 15,174 (60.7%) uncommitted.',
      recommendation: 'Judge a Riyadh offer on three numbers: the full net (always the gross), a realistic rent for your district or compound, and whether a schooling allowance is attached if children are coming with you.',
      faq: [
        {
          question: 'What is the monthly take-home on SAR 300,000 in Riyadh?',
          answer: 'Exactly SAR 25,000 per month — 0% income tax on salaries and no expatriate payroll deductions, so gross equals net. The 0% covers employment income; freelance and business profits are taxed.',
        },
        {
          question: 'How much can you save on SAR 300K in Riyadh?',
          answer: 'About SAR 15,174 a month on the benchmark budget (SAR 182,088 a year), rising to roughly SAR 16,524 a month if you live car-free near the metro.',
        },
      ],
      seoTitle: 'Is SAR 300K a Good Salary in Riyadh? (0% Tax Guide 2026)',
      seoDescription: 'See what SAR 300,000 buys in Riyadh: 0% tax take-home pay of SAR 25,000/month, benchmark rent of SAR 4,366, and realistic monthly savings.',
      status: 'PUBLISHED',
    },
    ar: {
      guideSlug: 'riyadh-300k',
      locale: 'ar',
      title: 'هل راتب 300 ألف ريال جيد في الرياض؟ (تحليل شامل بدون ضرائب)',
      h1: 'هل راتب 300,000 ريال سنوياً جيد في الرياض؟',
      directAnswer: 'نعم، وبفارق واضح. راتب 300,000 ريال سنوياً يعني 25,000 ريال شهرياً تصل إلى حسابك كاملة، لأن المملكة العربية السعودية لا تفرض أي ضريبة على دخل الأفراد من الرواتب، والوافد لا تُستقطع من راتبه أي اشتراكات تأمينية. والنقطة الأهم في الرياض هي الإيجار: فمتوسط إيجار شقة غرفة وصالة في وسط المدينة وفق بيانات نمبيو (Numbeo) يبلغ 4,366 ريالاً شهرياً، أي 17.5% فقط من صافي الراتب، مقارنة بـ 28.8% في دبي. وبعد احتساب كامل مصاريف المعيشة الشهرية، يتبقى لك نحو 15,174 ريالاً شهرياً كمدخرات حرة.',
      intro: 'كثير من الوافدين يقارنون عروض العمل في الخليج بالنظر إلى الرقم الإجمالي فقط، لكن القصة الحقيقية تُكتب في مكانين: ما يصل فعلياً إلى حسابك، وما يأخذه الإيجار منك كل شهر. في الرياض، المعادلة مختلفة عن أغلب مدن العالم: الراتب يصل كاملاً دون أي استقطاع، والإيجار أخف بكثير مما يدفعه الموظف نفسه في دبي أو لندن أو نيويورك. هذا الدليل يحسب مثال الـ 300,000 ريال خطوة بخطوة: الضريبة، والسكن، وسلة المصاريف كاملة، ثم الرقم الذي يتبقى في نهاية الشهر.',
      breakdownNarrative: 'لا توجد استقطاعات أصلاً: محرك الضرائب السعودي الموثّق يعيد الـ 300,000 ريال كاملة كصافي دخل، لأن ضريبة الدخل على الرواتب نسبتها 0% والوافد خارج اشتراكات التأمينات الاجتماعية. وفي المقابل، تبلغ سلة المصاريف المعيارية للفرد الواحد نحو 9,826 ريالاً شهرياً، فيتبقى 15,174 ريالاً، أي 60.7% من الراتب.',
      sections: [
        {
          heading: 'لماذا يُعدّ 300 ألف ريال راتباً قوياً في الرياض؟',
          paragraphs: [
            'الرياض اليوم هي قلب التوظيف في المملكة: المقرات الإقليمية للشركات العالمية، والمشاريع الكبرى المرتبطة برؤية 2030، والقطاعات المالية والتقنية والاستشارية، كلها تتنافس على الكفاءات. راتب 300,000 ريال سنوياً ليس راتب بداية، بل راتب أخصائي خبير أو مدير في منتصف مساره المهني. والميزة التي لا ينتبه لها كثيرون هي أن الرقم المتفق عليه في العقد هو نفسه الرقم الذي يصل إلى الحساب؛ لا توجد مفاجآت في كشف الراتب، ولا نسبة تُقتطع قبل أن تبدأ حياتك الشهرية.',
            'ولكي تضع الرقم في سياقه: مؤشر تكلفة المعيشة في الرياض يبلغ 58.4 نقطة مقابل 100 لنيويورك، ما يعني أن مستوى الأسعار العام أقل بكثير من العواصم الغربية الكبرى، بينما الراتب نفسه لا يخضع لأي ضريبة. اجتماع هذين العاملين — دخل كامل وأسعار متوسطة — هو ما يصنع قوة هذا الراتب الحقيقية، لا الرقم المكتوب في العقد وحده.',
          ],
        },
        {
          heading: 'الضرائب: ما الذي يدفعه الوافد فعلاً في السعودية؟',
          paragraphs: [
            'الإجابة المختصرة: لا توجد ضريبة دخل على الراتب إطلاقاً. فنظام ضريبة الدخل الذي تديره هيئة الزكاة والضريبة والجمارك لا يفرض أي نسبة على دخل الأفراد من الوظائف، سواء كان الموظف سعودياً أو وافداً، ومهما بلغ راتبه. لا يوجد استقطاع شهري، ولا شرائح ضريبية، ولا إقرار ضريبي سنوي على الراتب. ما يصلك هو ما اتفقت عليه، من أول شهر إلى آخر شهر. لكن انتبه إلى الحدّ الفاصل: فنسبة الصفر هذه تخصّ دخل الوظيفة فقط؛ فإذا عملت حراً أو أدرت نشاطاً تجارياً، تُفرض على أرباح غير السعوديين من الأعمال الحرة والتجارية ضريبة بنسبة 20% — فالإعفاء قاعدة تخصّ الرواتب، لا غياباً شاملاً للضرائب.',
            'أما التأمينات الاجتماعية (GOSI) التي قد تسمع عنها، فهي نظام موجّه أساساً للموظفين السعوديين الذين تُستقطع من رواتبهم اشتراكات التقاعد والتعطل عن العمل. الوافد خارج هذه الاشتراكات تماماً؛ الفرع الوحيد الذي يمس العمالة الوافدة هو فرع الأخطار المهنية، وتتحمله جهة العمل ولا يُخصم من راتبك. ما يدفعه الوافد فعلياً يظهر عند الشراء لا في كشف الراتب: ضريبة قيمة مضافة على المشتريات، ورسوم جمركية مضمّنة في أسعار السلع المستوردة. هذه هي الصورة الصادقة للنظام السعودي: راتبك غير ممسوس، ومصروفك هو محلّ المساهمة.',
          ],
        },
        {
          heading: 'السكن والإيجار: أخفّ عبء في الخليج',
          paragraphs: [
            'الإيجار هو البند الذي تتفوق فيه الرياض على كل مدن الخليج الكبرى. وفق سلة البيانات المعيارية المبنية على أرقام الهيئة العامة للإحصاء، يبلغ إيجار الاستوديو نحو 3,500 ريال شهرياً، والشقة غرفتين وصالة 7,500 ريال، والثلاث غرف 11,500 ريال. أما الشقة غرفة وصالة — وهي بند هذا الدليل الرئيسي — فيبلغ متوسط إيجارها في وسط المدينة وفق بيانات نمبيو (Numbeo) المحدّثة في 25 نوفمبر 2026 نحو 4,366 ريالاً شهرياً، وتتراوح إيجارات الوسط تقريباً بين 3,000 و7,500 ريال. وتُسجَّل العقود عبر منصة «إيجار» الوطنية، ما يمنح المستأجر حماية تعاقدية واضحة. أحياء شمال الرياض مثل الملقا وحطين تدور حول هذه الأرقام، بينما المجمعات السكنية المغلقة (الكمباوند) التي تضم المسابح والنوادي والحراسة تُسعَّر أعلى من السوق المفتوح، لأنك تدفع ثمن المرافق والمجتمع لا ثمن الشقة وحدها. والميزانية هنا أيسر تنبؤاً من المعتاد: فقد دخل تجميد إيجارات الرياض السكنية لخمس سنوات حيّز التنفيذ في سبتمبر 2025، ما يضع سقفاً للإيجارات حتى عام 2030.',
            'قارن ذلك بدبي: شقة غرفة وصالة في مارينا دبي تكلف 7,292 درهماً شهرياً (وسيط عقود «إيجاري»)، أي 29.2% من راتب مماثل قيمته 25,000 درهم. في الرياض تأخذ الشقة نفسها 17.5% فقط من صافي الراتب. هذا الفارق وحده — نحو 11 نقطة مئوية من دخلك كل شهر — هو الفرق بين مدينة تعيش فيها براتبك ومدينة تدّخر فيها من راتبك بجدية.',
          ],
        },
        {
          heading: 'الميزانية الشهرية الكاملة على راتب 25,000 ريال',
          paragraphs: [
            'لنبنِ الشهر كاملاً من أرقام السلة المعيارية لفرد واحد بمستوى معيشة متوسط. الإيجار 4,366 ريالاً. فواتير الخدمات (كهرباء وماء) 550 ريالاً. الإنترنت والجوال معاً 460 ريالاً. البقالة والمشتريات الغذائية 1,100 ريال. المطاعم والخروجات 850 ريالاً. السيارة — وقوداً وتأميناً وصيانة — 1,500 ريال. الرعاية الصحية الشخصية 150 ريالاً. وبند أسلوب الحياة اليومي 850 ريالاً. المجموع: 9,826 ريالاً شهرياً.',
            'الآن الطرح الذي يهمك: 25,000 ناقص 9,826 يساوي 15,174 ريالاً تتبقى لك كل شهر. هذه ليست ميزانية تقشف؛ فهي تتضمن سيارة ومطاعم ومصروفاً يومياً مريحاً. وعلى مدار السنة، تتحول هذه البقية إلى 182,088 ريالاً — أكثر من نصف دخلك السنوي كاملاً يتحول إلى مدخرات، وهو معدل ادخار لا تتيحه أي عاصمة خاضعة للضريبة تقريباً.',
          ],
        },
        {
          heading: 'المواصلات: مدينة سيارات… مع بديل جديد',
          paragraphs: [
            'بُنيت الرياض تاريخياً حول السيارة، وما زالت الخيار العملي لمعظم السكان، ولهذا خصصت السلة المعيارية 1,500 ريال شهرياً لكل سيارة. الوقود نفسه رخيص، لكن التأمين والصيانة والتمويل هي التكلفة الحقيقية. البديل الذي لم يكن موجوداً قبل سنوات قليلة هو مترو الرياض: فبند النقل العام في السلة المعيارية يبلغ 150 ريالاً فقط شهرياً. فإذا كان سكنك وعملك قريبين من خطوط المترو واستغنيت عن السيارة، يرتفع ادخارك الشهري من 15,174 إلى نحو 16,524 ريالاً. قرار واحد في المواصلات قد يساوي أكثر من 16,000 ريال إضافية في السنة.',
          ],
        },
        {
          heading: 'ماذا لو كنت قادماً مع عائلتك؟',
          paragraphs: [
            'للزوجين دون أطفال، راتب 25,000 ريال مريح جداً: الانتقال إلى شقة غرفتين وصالة بـ 7,500 ريال يبقي الادخار الشهري في خانة الخمسة أرقام. الأطفال يغيّرون شكل المعادلة لا نتيجتها: السلة المعيارية تخصص 2,500 ريال شهرياً لكل طفل للحضانة، وترتفع الرعاية الصحية العائلية إلى 450 ريالاً، ويضيف كل طفل نحو 700 ريال إلى بند البقالة. أما البند الأثقل فهو رسوم المدارس الدولية، وهي تقع خارج هذه السلة؛ لذلك تُبنى عروض العائلات في الرياض غالباً مع بدل تعليم مرفق بالعقد. قبل أن توقّع، تأكد من وجود هذا البدل ومقداره، فهو الفارق بين عرض عائلي ممتاز وعرض يلتهم الادخار بصمت.',
          ],
        },
        {
          heading: 'الرياض أم دبي؟ المقارنة التي يطلبها الجميع',
          paragraphs: [
            'المقارنة نظيفة بشكل نادر، لأن المنطلق واحد: راتب 300,000 في دبي يدفع أيضاً 25,000 شهرياً دون أي ضريبة، وكلا العملتين مربوطتان بالدولار الأمريكي، فلا توجد ضوضاء أسعار صرف. الفرق كله في المصروف. في دبي يأخذ إيجار مارينا 7,292 درهماً (29.2% من الصافي) وتنتهي الميزانية الكاملة بادخار 9,108 دراهم شهرياً. في الرياض يأخذ الإيجار المعياري 4,366 ريالاً (17.5%) وتنتهي الميزانية بادخار 15,174 ريالاً. دبي تبيع أسلوب حياة وبنية وافدين أقدم وأعمق؛ والرياض، بهذه الأرقام، تبيع معدل ادخار. من يخطط لإقامة من سنتين إلى أربع سنوات لبناء رأس مال، سيجد أن أرقام الرياض يصعب تجاهلها.',
          ],
        },
      ],
      recommendation: 'احكم على أي عرض عمل في الرياض بثلاثة أرقام فقط: الصافي الكامل (وهو دائماً يساوي الإجمالي)، وإيجار واقعي لحيّك أو مجمعك السكني المستهدف، ووجود بدل تعليم إن كانت عائلتك قادمة معك. جرّب راتبك الخاص في حاسبة الراتب بعد الضريبة لترى نتيجتك في ثوانٍ.',
      recommendationHeading: 'توصيتنا',
      faq: [
        {
          question: 'ما صافي راتب 300,000 ريال سنوياً في الرياض شهرياً؟',
          answer: '25,000 ريال كاملة كل شهر. لا توجد ضريبة دخل على الرواتب في السعودية، والوافد لا تُستقطع منه أي اشتراكات، فيساوي الصافي الإجمالي في كل المستويات.',
        },
        {
          question: 'هل يدفع الوافد ضريبة دخل في السعودية؟',
          answer: 'لا. دخل الوظائف معفى من ضريبة الدخل للمواطنين والوافدين على حد سواء وفق نظام ضريبة الدخل الذي تديره هيئة الزكاة والضريبة والجمارك، كما أن الوافد خارج اشتراكات التأمينات الاجتماعية التي تنطبق على السعوديين.',
        },
        {
          question: 'كم إيجار شقة غرفة وصالة في الرياض؟',
          answer: 'نحو 4,366 ريالاً شهرياً وفق متوسط وسط المدينة في بيانات نمبيو (Numbeo) المحدّثة في 25 نوفمبر 2026، ويتراوح النطاق التقريبي في الوسط بين 3,000 و7,500 ريال. والاستوديو نحو 3,500 ريال والشقة غرفتين وصالة نحو 7,500 ريال وفق السلة المعيارية. المجمعات السكنية المغلقة أعلى من هذه الأرقام.',
        },
        {
          question: 'هل يكفي راتب 25,000 ريال شهرياً لعائلة في الرياض؟',
          answer: 'نعم، مع الانتباه لبند التعليم. الشقة غرفتين وصالة تكلف 7,500 ريال، وتخصص السلة 2,500 ريال شهرياً لكل طفل للحضانة، لكن رسوم المدارس الدولية هي البند المتأرجح، لذا فإن بدل التعليم في العقد عنصر حاسم للعائلات.',
        },
        {
          question: 'كم يمكن أن أدّخر من راتب 300 ألف ريال في الرياض؟',
          answer: 'نحو 15,174 ريالاً شهرياً وفق الميزانية المعيارية الكاملة (182,088 ريالاً سنوياً)، ويرتفع الرقم إلى نحو 16,524 ريالاً شهرياً إذا استغنيت عن السيارة واعتمدت على المترو.',
        },
      ],
      faqHeading: 'الأسئلة الشائعة',
      sources: [
        { name: 'هيئة الزكاة والضريبة والجمارك (ZATCA)', url: 'https://zatca.gov.sa' },
        { name: 'الهيئة العامة للإحصاء (GASTAT)', url: 'https://www.stats.gov.sa/' },
        { name: 'نمبيو (Numbeo)', url: 'https://www.numbeo.com/cost-of-living/in/Riyadh' },
      ],
      sourcesHeading: 'المصادر',
      relatedLinks: [
        { href: '/ar/salary-after-tax', label: 'حاسبة الراتب بعد الضريبة' },
        { href: '/guides/riyadh-300k', label: 'الدليل الكامل بالإنجليزية: راتب 300 ألف ريال في الرياض' },
        { href: '/ar/salary-worth', label: 'حاسبة قيمة الراتب' },
      ],
      seoTitle: 'هل راتب 300 ألف ريال جيد في الرياض؟ دليل الراتب والسكن والادخار 2026',
      seoDescription: 'تحليل كامل لراتب 300,000 ريال سنوياً في الرياض: صافي شهري 25,000 ريال دون أي ضريبة، إيجار معياري 4,366 ريالاً، وادخار واقعي يصل إلى 15,174 ريالاً شهرياً.',
      status: 'PUBLISHED',
    },
  },
  'berlin-80k': {
    en: {
      guideSlug: 'berlin-80k',
      locale: 'en',
      title: 'Is €80K a Good Salary in Berlin? (2026 Reality Check)',
      h1: 'Is €80K a Good Salary in Berlin?',
      directAnswer: 'Yes. €80,000 gross leaves €48,049 net per year — €4,004 per month — for a single person in tax class I with no church tax. Wage tax is €15,694 and social contributions are €16,257, a 39.9% total burden. After typical warm rent of €854 for a 50 m² flat in the existing housing stock and about €1,084 of everyday spending, roughly €2,066 per month remains.',
      intro: 'Berlin pairs big-city salaries with rents that are still moderate by German big-city standards. This guide walks through the full calculation for €80,000: every deduction, the tax class behind it, and what is left after Berlin living costs.',
      breakdownNarrative: 'The two deduction blocks are wage tax (€15,694 per year) and social contributions (€16,257 per year) covering pension, health, care and unemployment insurance. Church tax is not included: church members in Berlin pay an additional 9% of their wage tax. Net pay of €4,004 per month compares with a Berlin median full-time salary of around €46,000 gross, so €80,000 sits well above the city median.',
      recommendation: 'Judge any Berlin offer by three numbers: net pay in your real tax class, a realistic warm rent in your target district, and your everyday budget. Our salary-after-tax calculator runs your own scenario in seconds.',
      faq: [
        {
          question: 'How much net is €80,000 gross in Berlin?',
          answer: 'For a single person in tax class I with no church tax: €48,049 per year, or €4,004 per month, after €15,694 wage tax and €16,257 social contributions.',
        },
        {
          question: 'How does church tax change the result?',
          answer: 'Church members in Berlin pay an additional 9% of their wage tax as church tax, so their monthly net is noticeably lower than €4,004. Bavaria and Baden-Württemberg charge 8%.',
        },
      ],
      seoTitle: 'Is €80K a Good Salary in Berlin? Net Pay & Living Costs (2026)',
      seoDescription: 'See what €80,000 gross really leaves in Berlin: €4,004 net per month after wage tax and social contributions, minus rent and living costs.',
      status: 'PUBLISHED',
    },
    de: {
      guideSlug: 'berlin-80k',
      locale: 'de',
      title: 'Nettogehalt in Berlin: Was von 80.000 € brutto bleibt',
      h1: 'Nettogehalt in Berlin: Was von 80.000 € brutto bleibt',
      directAnswer: 'Kurz gesagt: Von 80.000 € Bruttojahresgehalt bleiben einem Single in Berlin 48.049 € netto im Jahr, also 4.004 € im Monat. Gerechnet ist mit Steuerklasse I, ledig und ohne Kirchensteuer. Abgezogen werden 15.694 € Lohnsteuer und 16.257 € Sozialabgaben – zusammen 31.951 € oder 39,9 % des Bruttos. Nach einer Warmmiete von 1.250 € und rund 1.084 € für den übrigen Alltag bleiben etwa 1.670 € im Monat übrig. Wer Kirchenmitglied ist, zahlt zusätzlich Kirchensteuer (in Berlin 9 % der Lohnsteuer) und landet entsprechend niedriger.',
      intro: '80.000 € klingen erst einmal nach einem runden, komfortablen Gehalt. Was davon in Berlin wirklich auf dem Konto ankommt, entscheidet sich aber nicht im Arbeitsvertrag, sondern auf der Lohnabrechnung – und danach an der Miete. Diese Seite rechnet das Beispiel komplett durch: Schritt für Schritt vom Brutto zum Netto, dann weiter zu den Lebenshaltungskosten in der Hauptstadt und zu dem Betrag, der am Monatsende tatsächlich übrig bleibt. Als Vergleich: Das mittlere Vollzeitgehalt in Berlin liegt bei rund 46.000 € brutto im Jahr. Mit 80.000 € gehörst du also schon zur deutlich besser verdienenden Hälfte der Stadt – die Frage ist nur, wie viel davon in Berlin ankommt und was es hier wert ist.',
      breakdownNarrative: 'Von 80.000 € brutto gehen 15.694 € Lohnsteuer und 16.257 € Sozialabgaben ab (Steuerklasse I, ohne Kirchensteuer). Es bleiben 48.049 € netto im Jahr, also 4.004 € im Monat. Nach 1.250 € Warmmiete und rund 1.084 € Alltagsausgaben bleiben etwa 1.670 € monatlich übrig.',
      sections: [
        {
          heading: 'Die Rechnung Schritt für Schritt: vom Brutto zum Netto',
          paragraphs: [
            'Am einfachsten lässt sich das Ergebnis über die Jahreswerte verstehen, denn die Lohnsteuer wird in Deutschland auf das Jahreseinkommen berechnet und dann auf zwölf Monate verteilt. Dein Monatsbrutto liegt bei 6.667 € (80.000 € geteilt durch zwölf). Davon gehen jeden Monat zwei große Blöcke ab: die Lohnsteuer und die Sozialabgaben. Erst was danach bleibt, wird auf dein Konto überwiesen.',
            'Block eins ist die Lohnsteuer: 15.694 € im Jahr, also rund 1.308 € im Monat. Sie steigt mit dem Einkommen progressiv – wer mehr verdient, zahlt auf jeden zusätzlichen Euro einen höheren Satz. Bei 80.000 € liegt der durchschnittliche Steuersatz auf das Gehalt bei knapp 20 %, auch wenn der Grenzsteuersatz, also der Satz auf den nächsten verdienten Euro, deutlich höher ist.',
            'Block zwei sind die Sozialabgaben: 16.257 € im Jahr, rund 1.355 € im Monat. Zusammen ergeben beide Blöcke 31.951 € Abzüge. Und jetzt die eigentliche Rechnung: 80.000 € minus 31.951 € ergibt 48.049 € Jahresnetto – geteilt durch zwölf Monate sind das 4.004 €, die tatsächlich auf deinem Konto landen. Die gesamte Abgabenquote liegt damit bei 39,9 %. Von jedem Euro brutto bleiben dir also gut 60 Cent.',
          ],
        },
        {
          heading: 'Steuerklasse I bis VI: warum hier Klasse I gilt',
          paragraphs: [
            'Die Steuerklasse entscheidet, wie viel Lohnsteuer der Arbeitgeber jeden Monat vorläufig einbehält. Endgültig abgerechnet wird erst mit der Steuererklärung – die Klasse verändert also vor allem dein monatliches Netto, nicht unbedingt die Jahressumme. Klasse I gilt für Ledige ohne Kinder, also für unser Beispiel und für die meisten Singles in Berlin. Klasse II ist für Alleinerziehende mit Entlastungsbetrag. Die Klassen III, IV und V sind Verheirateten vorbehalten: III für den besser verdienenden Partner, V für den anderen, IV für beide mit ähnlichem Einkommen. Klasse VI gilt für einen zweiten Job parallel zum Hauptjob.',
            'Wichtig zu wissen: Wer frisch nach Berlin zieht und sich zum ersten Mal anmeldet, landet als Single automatisch in Klasse I. Ein Wechsel ist nur in wenigen Fällen möglich und sinnvoll – etwa nach einer Heirat. Wenn du dein eigenes Netto prüfst, achte deshalb zuerst auf die Klasse auf deiner Lohnabrechnung: Eine falsche Annahme an dieser Stelle verschiebt das Monatsnetto schnell um mehrere hundert Euro, ohne dass sich am Gehalt selbst irgendetwas ändert.',
          ],
        },
        {
          heading: 'Sozialabgaben: der zweite große Block auf der Abrechnung',
          paragraphs: [
            'Die 16.257 € Sozialabgaben setzen sich aus vier Versicherungen zusammen: Rentenversicherung, Krankenversicherung, Pflegeversicherung und Arbeitslosenversicherung. Die Beiträge werden prozentual vom Brutto berechnet, bei Kranken- und Pflegeversicherung allerdings nur bis zu einer Beitragsbemessungsgrenze – oberhalb eines bestimmten Einkommens steigen sie nicht weiter mit. Bei 80.000 € bist du in der Kranken- und Pflegeversicherung bereits an dieser Grenze angekommen, in der Renten- und Arbeitslosenversicherung noch nicht ganz.',
            'Was viele übersehen: Dein Arbeitgeber zahlt auf die meisten dieser Beiträge noch einmal ungefähr denselben Betrag obendrauf. Dieser Arbeitgeberanteil steht nicht auf deiner Abrechnung und schmälert dein Netto nicht, gehört aber zu den echten Arbeitskosten deines Jobs. Für dein Budget zählt allein der Arbeitnehmeranteil – und der ist in den 16.257 € bereits vollständig enthalten.',
            'Weil die Sozialabgaben prozentual laufen, wachsen sie mit jeder Gehaltserhöhung zunächst mit. Erst wenn alle Beitragsbemessungsgrenzen erreicht sind, bleibt von einer Erhöhung anteilig mehr übrig. Das ist einer der Gründe, warum sich Gehaltssprünge im Bereich zwischen 60.000 € und 90.000 € netto oft kleiner anfühlen, als die Bruttodifferenz vermuten lässt.',
          ],
        },
        {
          heading: 'Kirchensteuer: der Posten, der in dieser Rechnung fehlt',
          paragraphs: [
            'Unsere Rechnung gilt ohne Kirchensteuer – das ist der Standardfall für alle, die keiner Kirche angehören. Bist du Mitglied einer Kirche, behält der Arbeitgeber zusätzlich Kirchensteuer ein: In Berlin sind das 9 % deiner Lohnsteuer, in Bayern und Baden-Württemberg 8 %. Das ist ein spürbarer zusätzlicher Abzug, um den dein monatliches Netto niedriger ausfällt als die hier gerechneten 4.004 €.',
            'Ob Kirchensteuer anfällt, hängt allein von deiner eingetragenen Konfession ab – sie ist als Merkmal in deinen elektronischen Lohnsteuerdaten hinterlegt. Wer aus der Kirche austritt, zahlt ab dem Folgemonat keine Kirchensteuer mehr. Für den ehrlichen Vergleich von Jobangeboten solltest du deshalb immer wissen, ob ein genanntes Netto mit oder ohne Kirchensteuer gerechnet wurde – sonst vergleichst du zwei verschiedene Rechnungen, ohne es zu merken.',
          ],
        },
        {
          heading: 'Lebenshaltungskosten in Berlin: Miete und Alltag',
          paragraphs: [
            'Das Netto ist nur die halbe Geschichte – entscheidend ist, was in Berlin davon weggeht. Der größte Posten ist die Miete. Für eine eigene Wohnung rechnen wir mit 1.250 € Warmmiete im Monat. Warm bedeutet: Kaltmiete plus Nebenkosten wie Heizung und Wasser sind bereits enthalten. Strom und Internet kommen meist noch obendrauf und stecken bei uns im Alltagsbudget.',
            'Für alles Übrige – Lebensmittel, Strom, Internet, Handy, Mobilität, Kleidung, Freizeit und die kleinen Ausgaben, die man gern vergisst – setzen wir 1.084 € im Monat an. Darin steckt auch die Mobilität in der Stadt: Berlin hat ein dichtes Netz aus U-Bahn, S-Bahn, Tram und Bus, und mit dem Deutschlandticket fährst du für einen festen Monatspreis durch die ganze Stadt und im Nahverkehr durch ganz Deutschland. Ein eigenes Auto ist in Berlin für die meisten Singles schlicht unnötig – und würde das Budget mit Versicherung, Steuer und Parken deutlich stärker belasten.',
            'Zusammen sind das 2.334 € feste und alltägliche Ausgaben im Monat. Das ist eine realistische, keine knappe Rechnung: Sie erlaubt Essen gehen, Kultur und Sport, ohne jeden Euro umzudrehen – setzt aber voraus, dass die Miete im Rahmen bleibt. In besonders gefragten Kiezen kann dieselbe Wohnung schnell mehrere hundert Euro mehr kosten, in Außenbezirken geht es oft günstiger. Genau deshalb ist die Wohnungsfrage in Berlin immer auch eine Gehaltsfrage.',
          ],
        },
        {
          heading: 'Was am Monatsende übrig bleibt',
          paragraphs: [
            'Jetzt die ehrliche Endabrechnung: 4.004 € Netto minus 1.250 € Miete minus 1.084 € Alltag ergibt 1.670 €, die jeden Monat übrig bleiben. Das sind rund 42 % deines Nettos – eine Sparquote, von der viele Haushalte nur träumen. Auf ein Jahr gerechnet kommen so 20.040 € zusammen: genug für einen soliden Notgroschen, eine größere Reise oder den Grundstock einer Geldanlage.',
            'Drei Hebel verändern dieses Ergebnis am stärksten: die Miete (eine WG oder ein Außenbezirk schafft sofort mehrere hundert Euro mehr Spielraum), die Kirchensteuer (siehe oben) und Gehaltssprünge, bei denen wegen der Progression von jedem zusätzlichen Euro brutto nur gut die Hälfte netto ankommt. Wer diese drei Punkte kennt, kann Jobangebote in Berlin realistisch vergleichen – statt sich von der Bruttosumme auf dem Vertrag blenden zu lassen.',
          ],
        },
      ],
      recommendation: 'Prüfe jedes Berliner Jobangebot mit denselben drei Zahlen: Netto nach deiner echten Steuerklasse, realistische Warmmiete im Zielbezirk und dein persönliches Alltagsbudget. Mit unserem Gehaltsrechner rechnest du dein eigenes Szenario in wenigen Sekunden durch – auch mit Kirchensteuer, anderer Steuerklasse oder einem anderen Gehalt.',
      recommendationHeading: 'Unsere Empfehlung',
      faq: [
        {
          question: 'Wie viel netto sind 80.000 € brutto in Berlin?',
          answer: 'Als Single mit Steuerklasse I und ohne Kirchensteuer bleiben 48.049 € im Jahr, also 4.004 € im Monat. Abgezogen werden 15.694 € Lohnsteuer und 16.257 € Sozialabgaben – eine Abgabenquote von 39,9 %.',
        },
        {
          question: 'Wie stark senkt die Kirchensteuer mein Netto in Berlin?',
          answer: 'Kirchenmitglieder zahlen in Berlin zusätzlich 9 % ihrer Lohnsteuer als Kirchensteuer. Dein Netto fällt damit spürbar niedriger aus als die hier gerechneten 4.004 €. In Bayern und Baden-Württemberg liegt der Satz bei 8 %, in den übrigen Bundesländern bei 9 %.',
        },
        {
          question: 'Reichen 4.004 € netto für ein gutes Leben in Berlin?',
          answer: 'Ja. Nach 1.250 € Warmmiete und rund 1.084 € für den übrigen Alltag bleiben etwa 1.670 € im Monat übrig. Damit lebst du in Berlin nicht nur gut, sondern kannst gleichzeitig konsequent sparen oder investieren.',
        },
      ],
      faqHeading: 'Häufige Fragen',
      sources: [
        { name: 'Bundesministerium der Finanzen: Lohn- und Einkommensteuerrechner', url: 'https://www.bmf-steuerrechner.de/' },
        { name: 'Statistisches Bundesamt (Destatis): Durchschnittliche Bruttomonatsverdienste', url: 'https://www.destatis.de/EN/Themes/Labour/Earnings/Earnings-Earnings-Differences/Tables/liste-average-gross-monthly-earnings.html' },
      ],
      sourcesHeading: 'Quellen',
      relatedLinks: [
        { href: '/de/salary-after-tax', label: 'Eigenes Nettogehalt berechnen' },
        { href: '/cities/berlin', label: 'Berlin im Überblick: Gehälter und Lebenshaltungskosten' },
        { href: '/de/guides/munich-90k', label: 'Vergleich: 90.000 € brutto in München' },
        { href: '/de/gehaltsrechner', label: 'So funktioniert der Brutto-Netto-Rechner' },
      ],
      seoTitle: 'Nettogehalt Berlin: 80.000 € brutto → 4.004 € netto im Monat',
      seoDescription: '80.000 € brutto in Berlin ergeben 4.004 € netto im Monat (Steuerklasse I, ohne Kirchensteuer). Lohnsteuer, Sozialabgaben, Kirchensteuer, Miete und Sparbetrag – Schritt für Schritt erklärt.',
      status: 'PUBLISHED',
    },
    tr: {
      guideSlug: 'berlin-80k',
      locale: 'tr',
      title: "Berlin'de €80.000 Maaş: Brütten Nete, Kiradan Tasarrufa (2026)",
      h1: "Berlin'de €80.000 Maaş: Brütten Nete, Kiradan Tasarrufa",
      directAnswer: "Berlin'de yıllık €80.000 brüt maaş, bekâr ve çocuksuz bir çalışan için (vergi sınıfı I, kilise vergisi yok) aylık yaklaşık €4.004 net eder. Şehir genelinde tipik bir dairenin sıcak kirası (Nebenkosten dahil) 2026–27 sepetine göre aylık €854 seviyesinde olduğundan, temel yaşam giderleri sonrası ayda yaklaşık €2.066 tasarruf etmek mümkündür. Yani teklif mektubundaki brüt rakamın yaklaşık %60'ı hesabınıza yatar; asıl soru, o netin Berlin'de ne kadarının size kaldığıdır.",
      intro: "Türkiye'den Berlin'e iş teklifi alan neredeyse herkesin ilk yaptığı şey aynı: brüt maaşı nete çevirmek. Haklı bir refleks, çünkü Almanya'da brüt ile net arasındaki makas geniştir; gelir vergisi, dayanışma katkı payı ve sosyal güvenlik primleri (emeklilik, sağlık, işsizlik, bakım sigortası) maaştan kesilir. Fakat net maaş hesaplama tek başına yetmez. Aynı net, kirası €854 olan Berlin'de bambaşka, kirası çok daha yüksek bir şehirde bambaşka bir hayat demektir. Bu rehber €80.000'lik Berlin teklifini üç adımda inceliyor: brütten nete, netten kiraya, kiradan tasarrufa. Sonunda aynı hesabı Dubai teklifiyle yan yana koyuyoruz, çünkü Türk profesyonellerin masasında çoğu zaman bu iki şehir aynı anda duruyor.",
      breakdownNarrative: "Yıllık €80.000 brüt, vergi sınıfı I ve kilise vergisi olmadan aylık yaklaşık €4.004 nete dönüşür. 2026–27 sepetine göre €854 sıcak kira ve temel giderler sonrası ayda yaklaşık €2.066, yani netin yarısından fazlası tasarrufa kalır. Dubai'de 300.000 AED vergisiz aylık 25.000 AED net eder; 7.292 AED kira sonrası tasarruf yaklaşık 9.108 AED'dir — mutlak tutarda Dubai, tasarruf oranında Berlin öndedir.",
      sections: [
        {
          heading: "Brütten nete: €80.000 Berlin'de kaç net eder?",
          paragraphs: [
            "Yıllık €80.000 brüt, aylık €6.667 brüt demektir. Berlin'de bekâr, çocuksuz ve kilise vergisi ödemeyen bir çalışan için (vergi sınıfı I) bu maaş aylık yaklaşık €4.004 nete dönüşür. Başka bir deyişle her €100 brütün yaklaşık €60'ı hesabınıza geçer, €40'ı vergi ve primlere gider. Bu oran ilk bakışta yüksek görünebilir; ancak Almanya'da sağlık sigortası ve emeklilik primleri bu kesintinin içindedir, yani ayrıca özel sağlık sigortası satın almanız gerekmez. Türkiye'deki bordro mantığından farklı olarak burada \"net\", gerçekten elinize geçen ve başka zorunlu kesintiye uğramayan tutardır.",
            "Kendi teklifiniz farklıysa rakamı tahminle değil hesapla bulun: net maaş hesaplama aracımız şehir ve brüt maaşınıza göre netinizi gösterir. Teklifiniz Berlin değil de başka bir şehir içinse maaş değeri aracı aynı brütün farklı şehirlerde neye karşılık geldiğini karşılaştırır.",
          ],
        },
        {
          heading: 'Kira: netin ne kadarı eve gidiyor?',
          paragraphs: [
            "Berlin'de mevcut konut stokunda tipik bir dairenin sıcak kirası 2026–27 sepetine göre aylık yaklaşık €854'tür (2026 üçüncü çeyrek ilan verileri ve yan gider ortalamalarından türetilmiştir; yeni binalarda ve merkezi semtlerde kira belirgin şekilde yüksektir). €4.004 netin içinde €854 kira, netin yaklaşık %21'idir. Bu oran, Avrupa başkentleri arasında Berlin'i hâlâ yaşanabilir kılan şeydir: karşılaştırma için, Londra'da £75.000 brüt aylık £4.505 net ederken tipik bir yatak odalı dairenin kirası £1.774, yani netin yaklaşık %39'udur. Berlin'de kira sonrası elinizde €3.150 kalır; Londra'da bu sayı £2.731'dir ve iki şehirde de market, ulaşım ve faturalar bu kalanın içinden ödenir.",
            "Kira ararken iki Berlin gerçeğini unutmayın. Birincisi, ilanlardaki \"Kaltmiete\" (soğuk kira) yan giderleri içermez; bütçenizi her zaman sıcak kiraya göre yapın. İkincisi, €854 şehir geneli tipik değerdir; Kreuzberg veya Prenzlauer Berg gibi semtlerde aynı daire çok daha pahalı, şehrin dış halkasında daha ucuzdur. Berlin şehir sayfası ve yaşam maliyeti aracı semt ve şehir karşılaştırması için başlangıç noktasıdır.",
          ],
        },
        {
          heading: 'Tasarruf: ayda €2.066 gerçekten kalır mı?',
          paragraphs: [
            "Doğrulanmış 2026–27 sepetine göre Berlin'de kira, market, ulaşım, faturalar ve temel giderler sonrası €80.000 maaşla ayda yaklaşık €2.066 tasarruf edilebilir. Bu, net maaşın yarısından fazlasıdır ve Berlin teklifini güçlü kılan asıl sayı budur. Tasarruf oranını belirleyen şey maaşın büyüklüğünden çok kiranın düşüklüğüdür: aynı neti kazanan birinin kirası €1.400 olsaydı tasarrufu aylık €500'den fazla azalırdı. Bu yüzden Berlin'de ev bulma süreci, maaş pazarlığı kadar önemlidir; ilk aylarda geçici konaklamaya yüksek kira ödeyenler tasarruf hedefini genellikle yılın ikinci yarısında yakalar.",
          ],
        },
        {
          heading: 'Dubai alternatifi: vergisiz maaş her zaman kazandırır mı?',
          paragraphs: [
            "Aynı profesyonelin masasındaki ikinci teklif genellikle Dubai'dendir: yıllık 300.000 AED. Birleşik Arap Emirlikleri'nde kişisel gelir vergisi olmadığı için bu maaş aylık 25.000 AED net olarak, kesintisiz hesabınıza yatar. Kulağa Berlin'in çok üzerinde gibi gelir; ancak Marina bölgesinde tipik bir yatak odalı dairenin kayıtlı kira medyanı 2026–27 sepetine göre aylık 7.292 AED'dir ve temel giderler sonrası aylık tasarruf yaklaşık 9.108 AED'dir. Yani Dubai'de netin yaklaşık %29'u kiraya, %36'sı tasarrufa gider; Berlin'de bu oranlar %21 ve %52'dir. Dubai mutlak tasarruf tutarında öndedir, Berlin tasarruf oranında. Hangisinin \"daha iyi\" olduğu; sağlık sigortasının işveren tarafından karşılanıp karşılanmadığına, oturum güvencesine ve kaç yıl kalmayı planladığınıza bağlıdır. İki teklifi kendi rakamlarınızla yan yana koymak için şehir karşılaştırma aracını kullanın.",
          ],
        },
        {
          heading: "New York ölçeği: €80.000 dünyada nereye oturuyor?",
          paragraphs: [
            "Ölçek duygusu için: New York'ta $100.000 brüt maaş, federal, eyalet ve şehir vergileri sonrası aylık yaklaşık $5.894 net eder. Berlin'in €4.004 neti nominal olarak daha düşüktür, fakat Berlin kirası New York'un çok altında olduğu için ay sonunda elde kalan tasarruf Berlin'de şaşırtıcı derecede rekabetçidir. Maaşları karşılaştırırken brütü değil, kira sonrası kalanı karşılaştırmak bu yüzden önemlidir.",
          ],
        },
      ],
      recommendation: "Birincisi net: €80.000 brüt Berlin'de €4.004 nettir; teklifiniz farklıysa hesaplayıcıyla kendi netinizi bulun. İkincisi kira: €854 (2026–27 sepeti) tipik değerdir ama semt seçimi tasarrufunuzu aylık yüzlerce euro oynatır. Üçüncüsü tasarruf oranı: Berlin'de netin yaklaşık yarısı, Dubai'de yaklaşık üçte biri birikime dönüşür. Teklif mektubundaki en büyük sayı brüttür; hayatınızı belirleyen sayı ise ay sonunda hesabınızda kalandır. Almanya ülke sayfası vergi ve yaşam maliyeti çerçevesinin tamamını özetler.",
      recommendationHeading: 'Karar Verirken Bakılacak Üç Sayı',
      faq: [
        {
          question: "Berlin'de €80.000 brüt aylık kaç net eder?",
          answer: 'Bekâr, çocuksuz ve kilise vergisi ödemeyen bir çalışan için (vergi sınıfı I) aylık yaklaşık €4.004 net. Medeni durum, çocuk ve kilise üyeliği bu tutarı değiştirir.',
        },
        {
          question: "€80.000 maaş Berlin'de iyi bir maaş mı?",
          answer: "Evet. Tipik €854 kira (2026–27 sepeti) ve temel giderler sonrası ayda yaklaşık €2.066 tasarruf bırakır; bu, net maaşın yarısından fazlasıdır.",
        },
        {
          question: 'Berlin mi Dubai mi daha çok tasarruf ettirir?',
          answer: "Mutlak tutarda Dubai (ayda yaklaşık 9.108 AED), tasarruf oranında Berlin (netin yaklaşık %52'si; Dubai'de yaklaşık %36). Karar; sigorta, oturum ve kalış süresine göre verilmelidir.",
        },
        {
          question: 'Net maaşımı nasıl hesaplarım?',
          answer: 'Net maaş hesaplama aracına şehrinizi ve brüt maaşınızı girin; vergi sonrası netinizi ve kira sonrası kalanınızı görün.',
        },
      ],
      faqHeading: 'Sık Sorulan Sorular',
      sources: [
        { name: 'Bundesministerium der Finanzen, Lohn- und Einkommensteuerrechner', url: 'https://www.bmf-steuerrechner.de/' },
        { name: "ImmoScout24 WohnBarometer Q3 2026 (Berlin kira €13,23/m² soğuk + yan giderler; €854 sıcak kira türetimi)", url: 'https://www.scout24.com/fileadmin/user_upload/WohnBarometer_Q3_2026_-_Miete.pdf' },
        { name: 'Dubai Ejari kayıtlı kira medyanları (Marina 1 yatak odalı 7.292 AED)', url: 'https://dubaimmo.com/en/dubai-rent-prices-by-area/' },
        { name: 'ONS Price Index of Private Rents, Londra 1 yatak odalı £1.774 (Ekim 2026)', url: 'https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/latest' },
      ],
      sourcesHeading: 'Kaynaklar',
      relatedLinks: [
        { href: '/tr/salary-after-tax', label: 'Net maaş hesaplama aracı' },
        { href: '/tr/salary-worth', label: 'Maaş değeri aracı' },
        { href: '/tr/cost-of-living', label: 'Yaşam maliyeti aracı' },
        { href: '/tr/compare', label: 'Şehir karşılaştırma aracı' },
        { href: '/tr/guides/dubai-300k', label: "Dubai'de 300.000 AED maaş rehberi" },
        { href: '/tr/guides/london-75k', label: "Londra'da £75.000 maaş rehberi" },
        { href: '/tr/cities/berlin', label: 'Berlin şehir sayfası' },
        { href: '/tr/cities/dubai', label: 'Dubai şehir sayfası' },
        { href: '/tr/countries/de', label: 'Almanya ülke sayfası' },
        { href: '/tr/relocation/london-to-dubai', label: 'Londra → Dubai taşınma karşılaştırması' },
      ],
      seoTitle: "Net Maaş Hesaplama: Berlin'de €80.000 Brüt Kaç Net Eder? (2026)",
      seoDescription: "Berlin'de yıllık €80.000 brüt maaş aylık €4.004 net eder. €854 kira (2026–27) sonrası ayda €2.066 tasarruf mümkün. Dubai teklifiyle karşılaştırın.",
      status: 'PUBLISHED',
    },
  },
  'munich-90k': {
    en: {
      guideSlug: 'munich-90k',
      locale: 'en',
      title: 'Is €90K a Good Salary in Munich? (2026 Reality Check)',
      h1: 'Is €90K a Good Salary in Munich?',
      directAnswer: 'Yes — but Munich rent takes a large share. €90,000 gross leaves about €53,245 net per year, roughly €4,437 per month, for a single, childless person in tax class I with no church tax. Deductions total 40.8%: wage tax of €19,438, no solidarity surcharge at this salary, and social contributions of €17,317. With derived warm rent around €1,227 for a 50 m² flat (ImmoScout24 Q3 2026 asking + Nebenkosten; prime listings ask more), about €2,223 per month remains after everyday costs on the benchmark basket.',
      intro: 'Munich combines some of Germany\'s highest salaries with its highest big-city rents. This guide breaks down a €90,000 salary end to end: every deduction, the tax class behind it, and what survives Munich living costs.',
      breakdownNarrative: 'Wage tax of €19,438 plus social contributions of €17,317 add up to €36,755 in deductions; the solidarity surcharge is €0 because the wage tax sits below the €20,350 exemption threshold. Church tax is not included: Bavaria charges church members 8% of their wage tax (about €1,555 a year here). The decisive cost is housing — around €1,227 warm derived for a 50 m² flat, well above Berlin’s €854 on the same method, which is why €90,000 in Munich leaves only modestly more monthly savings than €80,000 in Berlin despite €10,000 more gross.',
      recommendation: 'In Munich, always compare offers net of rent: €300 less rent is worth more than a noticeably larger gross raise, because it escapes income-tax progression entirely. Run your own tax class and church-tax scenario in our salary-after-tax calculator.',
      faq: [
        {
          question: 'How much net is €90,000 gross in Munich?',
          answer: 'For a single, childless person in tax class I with no church tax: about €53,245 per year, or €4,437 per month, after €19,438 wage tax, no solidarity surcharge and €17,317 social contributions.',
        },
        {
          question: 'Why does Munich leave no more than Berlin despite a higher salary?',
          answer: 'Rent and everyday prices. The extra €10,000 gross is worth about €433 a month net, but derived warm rent for a 50 m² flat is around €1,227 in Munich versus about €854 in Berlin (both ImmoScout24 Q3 2026 asking + Nebenkosten) — a €373 gap that eats most of the net advantage, leaving Munich benchmark savings (about €2,223) only modestly above Berlin\'s €80,000 example (€2,066).',
        },
      ],
      seoTitle: 'Is €90K a Good Salary in Munich? Net Pay & Rent Breakdown (2026)',
      seoDescription: 'See what €90,000 gross leaves in Munich: about €4,437 net per month after tax and social contributions, minus Germany\'s highest big-city rent.',
      status: 'PUBLISHED',
    },
    de: {
      guideSlug: 'munich-90k',
      locale: 'de',
      title: 'Nettogehalt in München: Was von 90.000 € brutto bleibt',
      h1: 'Nettogehalt in München: Was von 90.000 € brutto bleibt',
      directAnswer: 'Kurz gesagt: Von 90.000 € Bruttojahresgehalt bleiben einem Single in München 53.245 € netto im Jahr, also 4.437 € im Monat. Gerechnet ist mit Steuerklasse I, ledig, kinderlos und ohne Kirchensteuer. Abgezogen werden 19.438 € Lohnsteuer und 17.317 € Sozialabgaben – zusammen 40,8 % des Bruttos; Solidaritätszuschlag fällt bei diesem Gehalt nicht an. Das eigentliche Münchner Problem ist aber weniger die Steuer als die Miete: Für eine 50-m²-Wohnung ergibt sich eine abgeleitete Warmmiete von rund 1.227 € (ImmoScout24 WohnBarometer Q3 2026: 20,20 €/m² kalt plus 4,34 €/m² Nebenkosten; gefragte Lagen liegen darüber). Nach etwa 987 € Alltagsausgaben bleiben dann noch rund 2.223 € im Monat übrig.',
      intro: 'München ist die teuerste Großstadt Deutschlands – und gleichzeitig eine der Städte mit den höchsten Gehältern. 90.000 € brutto sind hier ein starkes Senior-Gehalt, etwa in der Industrie, in der IT oder in der Beratung. Doch was am Ende zählt, ist die Kombination aus Netto und Miete: In keiner anderen deutschen Großstadt frisst die Wohnung einen so großen Teil des Einkommens wie hier. Diese Seite rechnet das Beispiel vollständig durch – vom Brutto über jeden einzelnen Abzug bis zu dem Betrag, der nach Miete und Alltag in München wirklich übrig bleibt. Und sie zeigt, warum ein niedrigeres Gehalt in einer günstigeren Stadt am Monatsende mehr wert sein kann.',
      breakdownNarrative: 'Von 90.000 € brutto gehen 19.438 € Lohnsteuer und 17.317 € Sozialabgaben ab (Steuerklasse I, kinderlos, ohne Kirchensteuer); der Solidaritätszuschlag beträgt 0 €, weil die Lohnsteuer unter der Freigrenze von 20.350 € liegt. Es bleiben 53.245 € netto im Jahr, also 4.437 € im Monat. Nach rund 1.227 € abgeleiteter Warmmiete (50 m²) und etwa 987 € Alltagsausgaben bleiben rund 2.223 € monatlich übrig.',
      sections: [
        {
          heading: 'Die Rechnung Schritt für Schritt: vom Brutto zum Netto',
          paragraphs: [
            'Dein Monatsbrutto liegt bei 7.500 € (90.000 € geteilt durch zwölf). Die Lohnsteuer wird nach dem Programmablaufplan des BMF berechnet: Vom Brutto gehen erst der Arbeitnehmer-Pauschbetrag (1.230 €), der Sonderausgaben-Pauschbetrag (36 €) und die Vorsorgepauschale ab; der §-32a-Tarif greift dann auf das zu versteuernde Einkommen, nicht auf das Brutto. Bei 90.000 € sind das 19.438 € Lohnsteuer im Jahr, rund 1.620 € im Monat – im Schnitt knapp 22 % des Bruttos. Der Grenzsteuersatz auf das zu versteuernde Einkommen liegt hier bei 42 %; zusammen mit den Sozialabgaben unterhalb ihrer Beitragsbemessungsgrenzen gehen von jedem zusätzlichen Euro Gehalt rund 49 Cent an Steuer und Sozialversicherung.',
            'Der Solidaritätszuschlag fällt bei diesem Gehalt gar nicht an: Er greift erst, wenn die Lohnsteuer die Freigrenze von 20.350 € übersteigt – mit 19.438 € liegst du darunter. Der zweite Block sind die Sozialabgaben mit 17.317 € im Jahr (rund 1.443 € im Monat). Zusammen betragen die Abzüge 36.755 € – das sind 40,8 % des Bruttos. Übrig bleiben 53.245 € Jahresnetto oder 4.437 € im Monat, die auf deinem Konto ankommen.',
          ],
        },
        {
          heading: 'Steuerklasse I: die Basis dieser Rechnung',
          paragraphs: [
            'Wie überall in Deutschland gilt: Die Steuerklasse steuert nur den monatlichen Einbehalt, die endgültige Steuerlast klärt die Steuererklärung. Klasse I ist der Standard für Ledige ohne Kinder – also unser Beispiel. Klasse II entlastet Alleinerziehende. Verheiratete wählen zwischen der Kombination IV/IV und III/V, bei der ein Partner monatlich deutlich mehr netto sieht und der andere weniger. Klasse VI trifft Zweitjobs, die parallel zum Hauptjob laufen.',
            'Entscheidend für den Städtevergleich: Die Lohnsteuer ist Bundesrecht und in München exakt dieselbe wie in Berlin oder Hamburg. Der Unterschied zwischen den Bundesländern steckt nicht in der Lohnsteuer, sondern in der Kirchensteuer – und natürlich in den Lebenshaltungskosten. Genau deshalb kann dasselbe Gehalt in München am Monatsende weniger Spielraum lassen als in Berlin, obwohl die Lohnabrechnung fast identisch aussieht.',
          ],
        },
        {
          heading: 'Sozialabgaben und Solidaritätszuschlag im Detail',
          paragraphs: [
            'Die 17.317 € Sozialabgaben verteilen sich auf Rentenversicherung (9,3 %), Krankenversicherung (8,75 % inklusive halbem durchschnittlichem Zusatzbeitrag), Pflegeversicherung (2,4 % inklusive Kinderlosenzuschlag) und Arbeitslosenversicherung (1,3 %). Weil Kranken- und Pflegeversicherung eine Beitragsbemessungsgrenze haben (69.750 € im Jahr 2026), steigen sie ab diesem Einkommen nicht weiter – bei 90.000 € ist diese Grenze erreicht, Renten- und Arbeitslosenversicherung laufen dagegen bis 101.400 € weiter. Dein Arbeitgeber zahlt zusätzlich ungefähr denselben Betrag als seinen Anteil, ohne dass er dein Netto berührt.',
            'Der Solidaritätszuschlag ist bei diesem Einkommen vollständig abgeschmolzen: Die meisten Arbeitnehmer in Deutschland zahlen ihn seit der Reform gar nicht mehr, und auch unser Beispiel liegt mit 19.438 € Lohnsteuer noch unter der Freigrenze von 20.350 €. Erst oberhalb dieser Grenze setzt er ein – und dann zunächst nur gedeckelt auf 11,9 % des übersteigenden Betrags (Milderungszone), nicht sofort mit vollen 5,5 % der Lohnsteuer.',
          ],
        },
        {
          heading: 'Kirchensteuer in Bayern: 8 % der Lohnsteuer',
          paragraphs: [
            'Gerechnet ist ohne Kirchensteuer. Bist du Kirchenmitglied, kommen in Bayern 8 % deiner Lohnsteuer obendrauf – Bayern gehört zusammen mit Baden-Württemberg zu den beiden günstigeren Bundesländern; in Berlin und den meisten anderen Ländern sind es 9 %. Bei einer Lohnsteuer von 19.438 € sind das rund 1.555 € im Jahr, also etwa 130 € im Monat – ein deutlicher Abzug, der in unserem Netto von 4.437 € nicht enthalten ist.',
            'Für Gehaltsvergleiche zwischen München und anderen Städten lohnt sich dieser Blick: Ein Angebot in Bayern hat bei gleicher Lohnsteuer einen kleinen Kirchensteuer-Vorteil gegenüber Berlin. Nur fällt er angesichts der Münchner Mieten kaum ins Gewicht – er gleicht nicht einmal einen Monat des Mietunterschieds aus.',
          ],
        },
        {
          heading: 'Lebenshaltungskosten in München: die Miete entscheidet',
          paragraphs: [
            'Jetzt zur eigentlichen Münchner Frage: Was kostet das Leben hier? Für eine 50-m²-Wohnung ergibt die abgeleitete Warmmiete rund 1.227 € im Monat (Angebotsmieten Q3 2026 plus Nebenkosten). Das sind rund 28 % deines Nettos und deutlich mehr als in Berlin, wo dieselbe Rechnung mit 854 € auskommt. Wer zentral oder in besonders gefragten Vierteln wie Schwabing oder der Maxvorstadt sucht, zahlt oft noch mehr. WG-Zimmer, kleinere Wohnungen und die Randlagen entlang der S-Bahn sind die üblichen Ventile, wenn das Budget nicht mitspielen will.',
            'Für den übrigen Alltag – Lebensmittel, Strom und Internet, Mobilität, Freizeit, Kleidung und die Rücklagen für Unvorhergesehenes – setzen wir rund 987 € im Monat an (Heizung und Warmwasser stecken bereits in den Nebenkosten der Warmmiete). München ist auch abseits der Miete kein billiges Pflaster: Gastronomie, Freizeit und Dienstleistungen liegen spürbar über dem Bundesdurchschnitt. Dafür sind die Wege kurz, der ÖPNV mit U-Bahn, S-Bahn und Tram gut ausgebaut, und mit dem Deutschlandticket bist du im Nahverkehr flexibel unterwegs. Ein eigenes Auto ist auch in München für die meisten Singles entbehrlich – und angesichts der Parkplatzsituation oft eher Last als Freiheit.',
            'Miete und Alltag zusammen ergeben 2.214 € Ausgaben im Monat. Das ist eine ehrliche, keine geschönte Rechnung – und sie erklärt, warum sich 90.000 € in München im Alltag weniger üppig anfühlen, als die Zahl auf dem Arbeitsvertrag verspricht.',
          ],
        },
        {
          heading: 'Was am Monatsende übrig bleibt',
          paragraphs: [
            'Die Endabrechnung: 4.437 € Netto minus 1.227 € Miete minus 987 € Alltag ergibt rund 2.223 €, die jeden Monat übrig bleiben – aufs Jahr gerechnet etwa 26.676 €. Das ist trotz Münchner Preise eine ordentliche Sparleistung, aber nur modest mehr als im Berliner 80.000-€-Beispiel (rund 2.066 €), obwohl das Brutto dort 10.000 € niedriger liegt: Der Netto-Vorteil des höheren Gehalts – rund 433 € im Monat – wird von der um 373 € höheren Warmmiete fast vollständig aufgezehrt. Der Unterschied hat einen Namen: Miete.',
            'Dein größter Hebel ist deshalb die Wohnung: 300 € weniger Miete wirken wie eine deutliche Gehaltserhöhung – nur ohne Steuerprogression, also voll wirksam. Der zweite Hebel ist die Pendelentscheidung: Wer im Umland wohnt und mit der S-Bahn in die Stadt fährt, tauscht Fahrzeit gegen oft mehrere hundert Euro mehr Spielraum im Monat. Und der dritte Hebel bleibt die Gehaltsverhandlung selbst – nur solltest du sie in München immer am Netto nach Miete messen, nicht am Brutto.',
          ],
        },
      ],
      recommendation: 'Vergleiche Münchner Angebote nie am Brutto. Rechne immer das Dreieck aus Netto, Warmmiete und Alltagskosten – und prüfe mit unserem Gehaltsrechner, wie dein konkretes Angebot mit deiner Steuerklasse und gegebenenfalls Kirchensteuer aussieht, bevor du unterschreibst.',
      recommendationHeading: 'Unsere Empfehlung',
      faq: [
        {
          question: 'Wie viel netto sind 90.000 € brutto in München?',
          answer: 'Als Single mit Steuerklasse I, kinderlos und ohne Kirchensteuer bleiben 53.245 € im Jahr, also 4.437 € im Monat. Die Abzüge: 19.438 € Lohnsteuer, 0 € Solidaritätszuschlag und 17.317 € Sozialabgaben – zusammen 40,8 % des Bruttos.',
        },
        {
          question: 'Warum bleibt in München nicht mehr übrig als in Berlin, obwohl ich mehr verdiene?',
          answer: 'Wegen der Miete: Die abgeleitete Warmmiete für 50 m² liegt in München bei rund 1.227 €, in Berlin bei 854 € (gleiche Methode, Q3 2026). Die Differenz von 373 € zehrt den Netto-Vorteil des höheren Gehalts (rund 433 € im Monat) fast vollständig auf – übrig bleiben rund 2.223 € in München gegenüber rund 2.066 € im Berliner 80.000-€-Beispiel.',
        },
        {
          question: 'Wie hoch ist die Kirchensteuer in Bayern?',
          answer: '8 % der Lohnsteuer – zusammen mit Baden-Württemberg der niedrigste Satz in Deutschland. In Berlin und den meisten anderen Bundesländern sind es 9 %. Kirchensteuer zahlen nur Kirchenmitglieder; unsere Rechnung ist ohne Kirchensteuer.',
        },
      ],
      faqHeading: 'Häufige Fragen',
      sources: [
        { name: 'Bundesministerium der Finanzen: Lohn- und Einkommensteuerrechner', url: 'https://www.bmf-steuerrechner.de/' },
        { name: 'Statistisches Bundesamt (Destatis): Durchschnittliche Bruttomonatsverdienste', url: 'https://www.destatis.de/EN/Themes/Labour/Earnings/Earnings-Earnings-Differences/Tables/liste-average-gross-monthly-earnings.html' },
      ],
      sourcesHeading: 'Quellen',
      relatedLinks: [
        { href: '/de/salary-after-tax', label: 'Eigenes Nettogehalt berechnen' },
        { href: '/cities/munich', label: 'München im Überblick: Gehälter und Lebenshaltungskosten' },
        { href: '/de/guides/berlin-80k', label: 'Vergleich: 80.000 € brutto in Berlin' },
        { href: '/de/gehaltsrechner', label: 'So funktioniert der Brutto-Netto-Rechner' },
      ],
      seoTitle: 'Nettogehalt München: 90.000 € brutto → 4.437 € netto im Monat',
      seoDescription: '90.000 € brutto in München ergeben 4.437 € netto im Monat (Steuerklasse I, ohne Kirchensteuer). Alle Abzüge, die Münchner Miete und was am Monatsende übrig bleibt – Schritt für Schritt erklärt.',
      status: 'PUBLISHED',
    },
  },
  'amsterdam-75k': {
    en: {
      guideSlug: 'amsterdam-75k',
      locale: 'en',
      title: 'Is €75K a Good Salary in Amsterdam? (2026 Reality Check)',
      h1: 'Is €75K a Good Salary in Amsterdam?',
      directAnswer: 'Yes. €75,000 gross leaves €51,523 net per year — €4,294 per month — after €23,477 of Box 1 wage tax (after the general and labour tax credits), an effective rate of 31.2%. With a valid 30% ruling decision, €22,500 is paid tax-free, only €52,500 remains taxable, and net pay rises to €62,879 per year — €5,240 per month. After €1,850 rent and about €1,125 of other benchmark living costs, roughly €1,323 (without the ruling) to €2,235 (with it) remains each month.',
      intro: 'Amsterdam pairs the Netherlands’ highest salaries with its highest rents. This guide works the full €75,000 example: every deduction, the 30% ruling scenario expats actually compare, the 8% holiday allowance, and what is left after Amsterdam living costs.',
      breakdownNarrative: 'Without the ruling, Box 1 wage tax after both tax credits is €23,477, leaving €51,523 net (€4,294 per month). Under the 30% ruling (expatregeling), 30% of salary — €22,500 — is a tax-free allowance, tax is levied on €52,500 only, and net pay rises to €62,879 (€5,240 per month). Eligibility requires recruitment from abroad, a taxable salary above the €48,013 norm (2026), and a Belastingdienst decision; the allowance base is capped at the €262,000 WNT norm.',
      recommendation: 'Judge any Amsterdam offer by three numbers: net pay with and without the 30% ruling, a realistic rent for your neighbourhood, and your monthly cost basket. Our salary-after-tax calculator runs both scenarios — tick the 30% ruling box for the Netherlands.',
      faq: [
        {
          question: 'How much net is €75,000 gross in Amsterdam?',
          answer: 'Without the 30% ruling: €51,523 per year, or €4,294 per month. With a valid 30% ruling decision: €62,879 per year, or €5,240 per month, because €22,500 is paid tax-free and only €52,500 is taxed.',
        },
        {
          question: 'Does €75,000 meet the 30% ruling salary norm?',
          answer: 'Yes. In 2026 the taxable salary after the allowance must exceed €48,013. At €75,000 gross, the taxable part after the 30% allowance is €52,500, comfortably above the norm, so the full 30% can be used.',
        },
      ],
      seoTitle: 'Is €75K a Good Salary in Amsterdam? Net Pay & 30% Ruling (2026)',
      seoDescription: 'See what €75,000 gross really leaves in Amsterdam: €4,294 net per month, or €5,240 with the 30% ruling — minus rent and living costs.',
      status: 'PUBLISHED',
    },
    nl: {
      guideSlug: 'amsterdam-75k',
      locale: 'nl',
      title: 'Bruto-netto in Amsterdam: wat blijft er over van € 75.000?',
      h1: 'Bruto-netto in Amsterdam: wat blijft er over van € 75.000?',
      directAnswer: 'Kort antwoord: van € 75.000 bruto houdt een alleenstaande in Amsterdam € 51.571 netto per jaar over — € 4.298 per maand — na € 23.429 loonheffing in box 1 (na aftrek van de algemene heffingskorting en de arbeidskorting). Wie uit het buitenland is aangeworven en een geldige beschikking voor de 30%-regeling heeft, houdt € 62.521 over: € 5.210 per maand. Dan wordt € 22.500 belastingvrij uitbetaald en blijft er € 52.500 belastbaar loon over. Na € 1.850 huur en circa € 1.125 aan overige vaste lasten blijft er maandelijks € 1.323 (zonder regeling) tot € 2.235 (met regeling) over.',
      intro: '€ 75.000 is in Nederland een stevig salaris — ruim boven het modaal inkomen (€ 44.000) — maar Amsterdam is ook de duurste woonstad van het land. Wat zo’n salaris echt waard is, zie je pas als je de hele keten doorrekent: eerst de loonheffing, dan de huur en de vaste lasten. Op deze pagina rekenen we het voorbeeld volledig door, in de twee varianten die in Amsterdam het verschil maken: zonder en mét de 30%-regeling. Want wie voor een Amsterdamse baan uit het buitenland komt, vergelijkt nooit alleen het brutobedrag.',
      breakdownNarrative: 'Van € 75.000 bruto gaat zonder de 30%-regeling € 23.429 aan loonheffing af (box 1, na € 3.436 aan heffingskortingen). Er blijft € 51.571 netto over, € 4.298 per maand. Met de 30%-regeling wordt € 22.500 belastingvrij uitbetaald, de heffing wordt berekend over € 52.500 en het netto stijgt naar € 62.521, oftewel € 5.210 per maand. Na de benchmarkhuur van € 1.850 en € 1.125 aan overige vaste lasten blijft er € 1.323 tot € 2.235 per maand over.',
      sections: [
        {
          heading: 'De berekening stap voor stap: van bruto naar netto',
          paragraphs: [
            'De loonheffing in box 1 bestaat uit inkomstenbelasting en premies volksverzekeringen (AOW, Anw en Wlz) in één tarief. Over de eerste € 76.817 belastbaar loon betaal je in onze berekening 35,82%; alles daarboven valt in het toptarief van 49,5%. Bij € 75.000 zit je dus volledig in de eerste schijf: de heffing vóór kortingen komt uit op € 26.865.',
            'Daarna komen de twee heffingskortingen waar bijna elke werknemer recht op heeft. De algemene heffingskorting en de arbeidskorting samen verlagen de heffing bij dit inkomen met € 3.436. Beide kortingen bouwen af naarmate je inkomen stijgt — daarom voelt een bruto loonsverhoging netto vaak kleiner dan verwacht. Wat overblijft is € 23.429 aan loonheffing: een effectieve druk van 31,2%. Per maand komt er € 4.298 op je rekening.',
            'Belangrijk detail: de zorgpremie voor je basisverzekering zit níét in deze heffing. Die betaal je zelf aan je zorgverzekeraar — € 145 per maand in het Amsterdamse kostenmandje hieronder.',
          ],
        },
        {
          heading: 'De 30%-regeling: hetzelfde salaris, € 912,50 meer per maand',
          paragraphs: [
            'De 30%-regeling — de Belastingdienst noemt hem inmiddels de expatregeling — is bedoeld voor werknemers die uit het buitenland zijn aangeworven en extraterritoriale kosten maken: de extra kosten van tijdelijk wonen en werken buiten je thuisland. In plaats van die kosten te declareren, mag je werkgever maximaal 30% van je loon (inclusief de vergoeding) belastingvrij uitbetalen.',
            'In dit voorbeeld betekent dat: € 22.500 van de € 75.000 komt onbelast binnen. De loonheffing wordt alleen berekend over de resterende € 52.500. De heffing vóór kortingen daalt naar € 18.806, en omdat je belastbare loon lager is, vallen ook de heffingskortingen hoger uit: samen € 6.326. De te betalen heffing wordt € 12.479 — een effectieve druk van nog maar 16,6%. Je netto komt uit op € 62.521 per jaar, € 5.210 per maand. Het verschil: € 10.950 per jaar, ruim € 900 per maand, bij exact hetzelfde brutobedrag.',
          ],
        },
        {
          heading: 'Voorwaarden: wanneer geldt de regeling echt?',
          paragraphs: [
            'De regeling is geen automatisme: je moet in loondienst zijn, uit het buitenland zijn aangeworven en specifieke deskundigheid hebben die hier schaars is. Die deskundigheid wordt getoetst aan een salarisnorm: je belastbare loon ná aftrek van de vergoeding moet in 2026 hoger zijn dan € 48.013. Voor werknemers jonger dan 30 met een mastertitel geldt een lagere norm van € 36.497; voor wetenschappelijk onderzoekers en artsen in opleiding tot specialist geldt geen norm. Bij € 75.000 bruto blijft er na de vergoeding € 52.500 belastbaar over — ruim boven de norm, dus de volledige 30% kan worden benut. Verdien je minder, dan wordt de vergoeding zo verlaagd dat je belastbare loon boven de norm blijft.',
            'Daarnaast geldt de 150 kilometer-eis: in de 24 maanden vóór je eerste werkdag moet je meer dan 16 maanden op meer dan 150 kilometer van de Nederlandse grens hebben gewoond. Wie in België, Luxemburg of de grensstreek van Duitsland of Frankrijk woonde, valt daardoor af. De vergoeding zelf is bovendien afgetopt: ze wordt berekend over maximaal de WNT-norm van € 262.000 (2026), dus de maximale belastingvrije vergoeding is € 78.600 per jaar. Je vraagt de regeling samen met je werkgever aan; de beschikking van de Belastingdienst geldt voor maximaal vijf jaar.',
            'En let op de aangekondigde wijziging: voor regelingen die op of na 1 januari 2024 zijn gestart, daalt het percentage per 1 januari 2027 van 30% naar 27%, en de salarisnorm stijgt dan naar € 50.436 (jaarlijks geïndexeerd). Wie de regeling al vóór 2024 gebruikte, houdt 30% tot het einde van de looptijd.',
          ],
        },
        {
          heading: 'Vakantiegeld: de 8% die in buitenlandse overzichten altijd ontbreekt',
          paragraphs: [
            'Wie salarissen internationaal vergelijkt, mist bijna altijd het vakantiegeld: wettelijk minimaal 8% over het bruto jaarsalaris, meestal in mei in één keer uitbetaald. Of die 8% in een genoemd bedrag zit, hangt af van het contract — en dat verschil is groot.',
            'Staat er in je contract € 75.000 exclusief vakantiegeld, dan komt er € 6.000 bovenop en is je werkelijke bruto jaarloon € 81.000. Doorgerekend met dezelfde regels: zonder 30%-regeling houd je dan € 54.343 netto over (€ 4.529 per maand), mét de regeling € 66.477 (€ 5.540 per maand). Vakantiegeld is gewoon belastbaar loon; het voelt in mei als een extraatje, maar het is uitgesteld salaris, geen bonus. Vergelijk een Amsterdams aanbod dus nooit met een buitenlands salaris zonder eerst te controleren welke van de twee varianten op papier staat.',
          ],
        },
        {
          heading: 'Kosten van levensonderhoud in Amsterdam',
          paragraphs: [
            'Dan de uitgavenkant. Ons benchmarkmandje voor een alleenstaande in Amsterdam telt per maand: € 1.850 huur voor een tweekamerappartement (één slaapkamer), € 340 boodschappen, € 230 uit eten en horeca, € 230 gas, water en licht, € 45 internet, € 25 mobiele telefoon, € 110 openbaar vervoer en € 145 zorgpremie voor de verplichte basisverzekering. Samen € 2.975 per maand. De huur is verreweg de grootste post — bijna de helft van het netto maandsalaris zonder de regeling — met ook de grootste spreiding: buiten de Ring of in een omliggende gemeente betaal je snel honderden euro’s minder, in de binnenstad of Zuid juist meer.',
            'Niet in het mandje: pensioenpremie. Veel werkgevers houden een werknemersdeel voor pensioen in op het loon; de hoogte verschilt per regeling en staat in je contract. Reken je eigen situatie daarom na met je echte huur — de rekentool onderaan deze pagina doet het belastingdeel in beide varianten exact voor je.',
          ],
        },
        {
          heading: 'Wat er aan het einde van de maand overblijft',
          paragraphs: [
            'De eindafrekening voor € 75.000 bruto in Amsterdam: netto € 4.298, min € 2.975 aan huur en vaste lasten, is € 1.323 per maand over — zonder de 30%-regeling. Mét de regeling is dat € 5.210 min € 2.975, dus € 2.235 per maand. Op jaarbasis is dat € 15.876 tot € 26.820 aan vrije ruimte: het verschil tussen “comfortabel rondkomen” en “serieus vermogen opbouwen in dezelfde baan”.',
            'Drie hefbomen bepalen de uitkomst het meest: de 30%-regeling (aan of uit scheelt € 912,50 netto per maand), de huur (elke € 100 minder huur is € 100 extra over) en de vraag of het vakantiegeld in het genoemde salaris zit. Controleer bij een Amsterdams aanbod dus eerst deze drie punten — pas daarna zegt het brutobedrag iets over wat wonen in Amsterdam echt oplevert.',
          ],
        },
      ],
      recommendation: 'Beoordeel elk Amsterdams aanbod met dezelfde drie getallen: netto mét en zonder 30%-regeling, een realistische huur en je eigen vaste lasten. Met onze salaris-na-belastingcalculator reken je beide varianten direct door — vink bij Nederland de 30%-regeling aan.',
      recommendationHeading: 'Ons advies',
      faq: [
        {
          question: 'Hoeveel netto is € 75.000 bruto in Amsterdam?',
          answer: 'Zonder de 30%-regeling: € 51.571 per jaar, € 4.298 per maand, na € 23.429 loonheffing (effectief 31,2%). Met een geldige beschikking voor de 30%-regeling: € 62.521 per jaar, € 5.210 per maand, omdat € 22.500 belastingvrij wordt uitbetaald en alleen € 52.500 wordt belast.',
        },
        {
          question: 'Wanneer heb ik recht op de 30%-regeling?',
          answer: 'Als je in loondienst bent, uit het buitenland bent aangeworven, meer dan 16 van de 24 maanden vóór je start op meer dan 150 kilometer van de Nederlandse grens woonde, en je belastbare loon na de vergoeding boven de salarisnorm uitkomt (€ 48.013 in 2026; € 36.497 onder 30 met een mastertitel). Aanvragen doe je samen met je werkgever bij de Belastingdienst; de beschikking geldt maximaal vijf jaar.',
        },
        {
          question: 'Wordt de 30%-regeling in 2027 echt 27%?',
          answer: 'Ja, dat is vastgelegd. Voor regelingen die op of na 1 januari 2024 zijn gestart, daalt het maximale percentage per 1 januari 2027 naar 27% en stijgt de salarisnorm naar € 50.436 (plus indexatie). Wie de regeling al vóór 2024 toepaste, houdt 30% tot het einde van de looptijd.',
        },
        {
          question: 'Zit het vakantiegeld in die € 75.000?',
          answer: 'Dat hangt van je contract af. Is € 75.000 exclusief vakantiegeld, dan komt er 8% (€ 6.000) bovenop en is je bruto jaarloon € 81.000; netto is dat € 4.529 per maand zonder en € 5.540 met de 30%-regeling. Controleer dus altijd of een aanbod het vakantiegeld wel of niet meerekent.',
        },
      ],
      faqHeading: 'Veelgestelde vragen',
      sources: [
        { name: 'Belastingdienst: voorwaarden expatregeling (30%-regeling), salarisnormen en maximale vergoeding', url: 'https://www.belastingdienst.nl/wps/wcm/connect/nl/buitenland/content/ik-kom-in-nederland-werken-30-procent-regeling-aanvragen' },
        { name: 'Rijksoverheid (business.gov.nl): 30%-regeling wordt 27% vanaf 2027', url: 'https://business.gov.nl/amendments/30-percent-ruling-compensation-down-to-27-percent/' },
        { name: 'Centraal Bureau voor de Statistiek (CBS): prijs- en huurindexen Amsterdam', url: 'https://www.cbs.nl/' },
      ],
      sourcesHeading: 'Bronnen',
      relatedLinks: [
        { href: '/nl/salary-after-tax', label: 'Bereken je eigen netto salaris — met 30%-regeling' },
        { href: '/cities/amsterdam', label: 'Amsterdam in cijfers: salarissen, huur en woonlasten' },
        { href: '/guides/amsterdam-75k', label: 'Engelse versie: Is €75K a good salary in Amsterdam?' },
        { href: '/nl/cost-of-living', label: 'Kosten van levensonderhoud: steden vergelijken' },
      ],
      seoTitle: 'Bruto-netto Amsterdam: € 75.000 bruto → € 4.298 of € 5.210 netto (30%-regeling)',
      seoDescription: '€ 75.000 bruto in Amsterdam levert € 4.298 netto per maand op — en € 5.210 met de 30%-regeling. Loonheffing, heffingskortingen, vakantiegeld, huur en vaste lasten stap voor stap doorgerekend.',
      status: 'PUBLISHED',
    },
  },
  'madrid-50k': {
    en: {
      guideSlug: 'madrid-50k',
      locale: 'en',
      title: 'Is €50K a Good Salary in Madrid? (2026 Reality Check)',
      h1: 'Is €50K a Good Salary in Madrid?',
      directAnswer: 'Yes. €50,000 gross in Madrid leaves €36,190 net per year — €3,016 per month over 12 payments, or €2,585 per payment over 14 pagas. Social contributions are €3,250 (6.50%) and IRPF is €10,560, split between the state cuota (€5,602) and the Madrid regional cuota (€4,958). After derived rent of €1,170 for 50 m² (idealista Sep 2026 asking average €23.4/m², Tier 2/derived) and about €895 of monthly living costs, roughly €951 per month remains.',
      intro: 'Madrid combines Spain’s highest salaries with moderate capital-city costs. This guide walks through the full calculation for €50,000: the two IRPF scales, the 12 vs 14 pagas question, and what is left after Madrid living costs.',
      breakdownNarrative: 'The deductions are Seguridad Social (€3,250 per year at 6.50%) and IRPF (€10,560), which is charged in two parts — a state scale and the Community of Madrid’s own scale, the lightest in mainland Spain. In Catalonia the same salary nets €882 less per year. Net pay of €3,016 per month compares with derived Madrid rent of €1,170 for 50 m², so a single renter keeps just under a third of take-home pay after all benchmark costs.',
      recommendation: 'Judge any Madrid offer by three numbers: the annual net in your autonomous community, a realistic rent in your target district, and your everyday budget. Our salary-after-tax calculator runs your own scenario — including 12 or 14 pagas — in seconds.',
      faq: [
        {
          question: 'How much net is €50,000 gross in Madrid?',
          answer: 'For a single person with no children: €36,190 per year, or €3,016 per month over 12 payments (€2,585 per payment over 14 pagas), after €3,250 of social contributions and €10,560 of IRPF.',
        },
        {
          question: 'Is 12 or 14 pagas better?',
          answer: 'The annual net is identical either way. With 14 pagas each monthly payment is smaller and you receive two extra payments (usually in June/July and December); with 12, the same money arrives in larger monthly payments.',
        },
      ],
      seoTitle: 'Is €50K a Good Salary in Madrid? Net Pay & Living Costs (2026)',
      seoDescription: 'See what €50,000 gross really leaves in Madrid: €3,016 net per month after Seguridad Social and both IRPF scales, minus rent and living costs.',
      status: 'PUBLISHED',
    },
    es: {
      guideSlug: 'madrid-50k',
      locale: 'es',
      title: 'Sueldo neto en Madrid: cuánto te queda de 50.000 € brutos',
      h1: 'De 50.000 € brutos a tu cuenta: el sueldo neto real en Madrid',
      directAnswer: 'Con un sueldo bruto de 50.000 € al año en Madrid, el neto es de 36.190,21 € al año: 3.015,85 € al mes en 12 pagas, o 2.585,02 € por paga en 14 pagas. La Seguridad Social se lleva 3.250 € (el 6,50 %) y el IRPF, 10.559,79 € — 5.602,25 € de cuota estatal y 4.957,54 € de cuota autonómica madrileña. La carga total es del 27,6 %. Tras un alquiler derivado de 1.170 € para 50 m² (media de oferta de idealista de septiembre de 2026, 23,4 €/m², nivel 2/derivado) y unos 895 € de gastos, te quedan unos 951 € al mes.',
      intro: 'En España las ofertas se anuncian en bruto anual, y esa cifra dice muy poco de lo que llega a tu cuenta. En Madrid, además, no basta con aplicar «el IRPF» como si fuera un solo impuesto: hay dos escalas, la estatal y la autonómica, y la de Madrid es la más baja de la España peninsular. Esta guía deshace la cuenta completa de un sueldo de 50.000 € — Seguridad Social, las dos cuotas, 12 o 14 pagas y coste de vida — hasta el número que importa: lo que te queda a fin de mes.',
      breakdownNarrative: 'De 50.000 € brutos se descuentan 3.250 € de Seguridad Social y 10.559,79 € de IRPF (5.602,25 € estatales y 4.957,54 € autonómicos). Quedan 36.190,21 € netos: 3.015,85 € al mes en 12 pagas o 2.585,02 € por paga en 14. En Cataluña el neto bajaría a 35.307,50 €. Tras 1.170 € de alquiler derivado y 895 € de gastos, sobran unos 951 € al mes.',
      sections: [
        {
          heading: 'La cuenta completa, paso a paso',
          paragraphs: [
            'Empezamos por el principio: 50.000 € brutos al año. El primer descuento no es el IRPF, sino la Seguridad Social: el 6,50 % de tu base de cotización, 3.250 € al año (270,83 € al mes). Ese 6,50 % se reparte en 2026 entre contingencias comunes (4,70 %), desempleo (1,55 %), formación profesional (0,10 %) y el mecanismo de equidad intergeneracional, el MEI (0,15 %); tu empresa paga además en torno a otro 30 % que no aparece en tu nómina. La cotización tiene un tope — 61.214,40 € de base anual en 2026 — que con este sueldo aún no se alcanza. Lo que queda tras cotizar, 46.750 €, es tu rendimiento neto del trabajo, el punto de partida del impuesto.',
            'Antes de aplicar las escalas, la ley permite restar dos cosas. La primera es la reducción por rendimientos del trabajo del artículo 20: con 46.750 € ya no te corresponde, porque se agota al llegar a 19.747,50 € (en rentas bajas llega hasta 7.302 €, y por eso los sueldos modestos pagan proporcionalmente mucho menos). La segunda son los 2.000 € fijos de otros gastos deducibles. Tu base liquidable queda así en 44.750 €.',
            'Sobre esos 44.750 € se calculan las dos cuotas del IRPF de la siguiente sección: 5.602,25 € de cuota estatal y 4.957,54 € de cuota autonómica, en total 10.559,79 €. La resta final: 50.000 € menos 3.250 € menos 10.559,79 € igual a 36.190,21 € netos al año. La retención de tu nómina es este impuesto cobrado por adelantado: si tu único ingreso es este sueldo, retención y cuota final coinciden casi al céntimo.',
          ],
        },
        {
          heading: 'Dos escalas, un solo impuesto: así funciona el IRPF en Madrid',
          paragraphs: [
            'El IRPF se cobra en dos mitades. La escala estatal (artículo 63 de la Ley del IRPF) es igual en toda España: del 9,5 % al 24,5 % en seis tramos. La otra mitad la fija cada comunidad autónoma con su propia escala, y ahí Madrid juega en otra liga.',
            'La escala madrileña tiene solo cinco tramos y tipos más bajos: 8,5 % hasta 13.362,22 €, 10,7 % hasta 19.004,63 €, 12,8 % hasta 35.425,68 €, 17,4 % hasta 57.320,40 € y 20,5 % a partir de ahí. Además, el mínimo personal — la parte de renta que no tributa — se aplica dentro de cada escala: 5.550 € en la estatal y 5.956,65 € en la madrileña, porque Madrid lo tiene aumentado. Por eso la cuota estatal del ejemplo es 5.602,25 € y la autonómica, 4.957,54 €, aunque ambas parten de la misma base.',
            'Un detalle clave: tu tipo marginal — lo que pagarías por el próximo euro — suma los dos tramos en los que cae tu base: 18,5 % estatal más 17,4 % madrileño, un 35,9 %. Pero tu tipo efectivo de IRPF es mucho menor, un 21,1 %, porque los primeros euros tributan a los tipos bajos. Confundir marginal y efectivo es el error más común al valorar una oferta.',
          ],
        },
        {
          heading: 'Madrid frente a Cataluña: 883 € al año por el mismo trabajo',
          paragraphs: [
            'Traslada este mismo sueldo a Barcelona y la cuenta cambia sin que cambie el trabajo. Cataluña aplica desde 2025 una escala propia de ocho tramos, del 9,5 % al 25,5 %, y su cuota autonómica sobre la misma base es de 5.840,25 €. El neto anual baja a 35.307,50 €: 882,71 € menos al año que en Madrid, unos 74 € al mes, solo por residir en otra comunidad.',
            'Las comunidades sin escala propia aplican la supletoria del artículo 74, idéntica a la estatal; con ella, el neto de 50.000 € sería de 35.545,50 €, también por debajo de Madrid. El País Vasco y Navarra quedan fuera: recaudan el IRPF con normas forales propias. Conclusión práctica: en España, comparar ofertas entre ciudades sin mirar la escala autonómica es comparar mal.',
          ],
        },
        {
          heading: '12 o 14 pagas: qué cambia y qué no cambia',
          paragraphs: [
            'La pregunta clásica de las calculadoras españolas tiene una respuesta corta: el neto anual no cambia ni un céntimo. Con 12 pagas cobras 3.015,85 € al mes. Con 14, cobras 2.585,02 € por paga — las doce mensuales más las dos extraordinarias, normalmente en junio o julio y en diciembre — y la suma es exactamente los mismos 36.190,21 €. Seguridad Social e IRPF se calculan sobre el salario anual, no sobre el número de pagas.',
            'Lo que sí cambia es tu flujo de caja. Con 14 pagas, el mes a mes es más justo (2.585,02 € frente a unos 2.065 € de gastos típicos) y las extras funcionan como un ahorro forzoso que llega en verano y en Navidad. Con 12 pagas, tú decides qué hacer con la diferencia. Ninguna opción es «mejor» fiscalmente. Eso sí: al comparar ofertas, exige siempre la cifra anual, porque un mensual aparentemente mayor puede ser el mismo salario en 12 pagas.',
          ],
        },
        {
          heading: 'Coste de vida en Madrid: en qué se va el neto',
          paragraphs: [
            'El alquiler manda. Nuestro dato de referencia para Madrid, derivado de la media de oferta de idealista de septiembre de 2026 (23,4 €/m², nivel 2/derivado), sitúa un piso de 50 m² en 1.170 € al mes (el de 70 m² derivaría a 1.638 €, probablemente sobreestimado por el sesgo de los pisos pequeños). Salamanca o Chamberí quedan por encima; los distritos bien comunicados fuera de la M-30, por debajo. Frente a un neto de 3.015,85 €, ese alquiler se lleva el 38,8 %: alto, pero lejos del 45–50 % de París o Londres.',
            'El resto de la cesta mensual suma unos 895 €: 260 € de alimentación, 170 € de restaurantes, 160 € de suministros (luz, agua, calefacción), 35 € de internet, 20 € de móvil, 55 € de transporte — el abono mensual madrileño —, 25 € de salud y 170 € de ocio. En total, 2.065 € al mes de gasto típico para una persona sola que alquila. Son cifras de referencia: compartir piso o elegir un distrito más barato las reduce mucho.',
          ],
        },
        {
          heading: 'Lo que queda a fin de mes',
          paragraphs: [
            'La resta final: 3.015,85 € de neto mensual menos 2.065 € de gastos dejan 950,85 € al mes, unos 11.410 € al año — una capacidad de ahorro del 31,5 % sobre el neto. Permite construir un colchón, invertir con regularidad o asumir un gasto grande sin deuda. Con 14 pagas la foto mensual es más estrecha, pero las extras devuelven el mismo total anual.',
            'Tres factores mueven este resultado: el alquiler (cada 100 € de renta son 100 € de ahorro), la comunidad autónoma (883 € al año entre Madrid y Cataluña) y el bruto negociado: por encima de esta base, cada 1.000 € extra dejan unos 599 € netos tras la Seguridad Social (6,50 %) y el IRPF al marginal combinado del 35,9 %. Quien conoce estas palancas negocia con ventaja.',
          ],
        },
      ],
      recommendation: 'Valora cualquier oferta en Madrid con tres cifras: el neto anual con la escala de tu comunidad, un alquiler realista en tu distrito y tu cesta mensual de gastos. En nuestra calculadora de sueldo neto repites esta cuenta con tu salario, tu comunidad y 12 o 14 pagas en menos de un minuto.',
      recommendationHeading: 'Nuestra recomendación',
      faq: [
        {
          question: '¿Cuánto es el neto de 50.000 € brutos en Madrid?',
          answer: 'Para una persona soltera sin hijos: 36.190,21 € al año — 3.015,85 € al mes en 12 pagas o 2.585,02 € por paga en 14. Se descuentan 3.250 € de Seguridad Social y 10.559,79 € de IRPF.',
        },
        {
          question: '¿Se paga menos IRPF en Madrid que en Cataluña?',
          answer: 'Sí. Con 50.000 € brutos, la cuota autonómica es de 4.957,54 € en Madrid frente a 5.840,25 € en Cataluña: el neto anual es 882,71 € mayor en Madrid. La escala estatal es idéntica; toda la diferencia está en la autonómica.',
        },
        {
          question: '¿Es mejor cobrar en 12 o en 14 pagas?',
          answer: 'Fiscalmente es indiferente: el neto anual es el mismo, 36.190,21 €. Con 14 pagas recibes menos al mes (2.585,02 €) y dos extras en verano y Navidad; con 12, más cada mes (3.015,85 €). Es flujo de caja, no impuestos.',
        },
        {
          question: '¿La retención de mi nómina es el impuesto definitivo?',
          answer: 'La retención es un anticipo mensual. Si tu único ingreso es un sueldo de un solo pagador, coincide casi exactamente con la cuota final del IRPF, como en este ejemplo. Con otros ingresos o deducciones, la declaración ajusta la diferencia.',
        },
      ],
      faqHeading: 'Preguntas frecuentes',
      sources: [
        { name: 'Agencia Tributaria: Manual práctico de Renta — escalas estatal y autonómicas del IRPF', url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos.html' },
        { name: 'BOE: Decreto Legislativo 1/2010 — texto refundido tributario de la Comunidad de Madrid (escala autonómica)', url: 'https://www.boe.es/buscar/act.php?id=BOCM-m-2010-90068' },
        { name: 'Seguridad Social: bases y tipos de cotización', url: 'https://www.seg-social.es' },
        { name: 'Instituto Nacional de Estadística (INE): indicadores de vivienda y precios', url: 'https://www.ine.es' },
      ],
      sourcesHeading: 'Fuentes',
      relatedLinks: [
        { href: '/es/salary-after-tax', label: 'Calcula tu sueldo neto en España' },
        { href: '/countries/es', label: 'España: salarios, impuestos y coste de vida' },
        { href: '/cities/madrid', label: 'Madrid: salarios y coste de vida' },
        { href: '/guides/madrid-50k', label: 'Versión en inglés de esta guía' },
      ],
      seoTitle: 'Sueldo neto en Madrid: 50.000 € brutos → 3.015,85 € al mes',
      seoDescription: '50.000 € brutos en Madrid dejan 36.190,21 € netos al año (3.015,85 €/mes en 12 pagas o 2.585,02 € en 14). IRPF estatal y autonómico, Seguridad Social y coste de vida, paso a paso.',
      status: 'PUBLISHED',
    },
  },
  'paris-65k': {
    en: {
      guideSlug: 'paris-65k',
      locale: 'en',
      title: 'Is €65K a Good Salary in Paris? (2026 Reality Check)',
      h1: 'Is €65K a Good Salary in Paris?',
      directAnswer: 'Yes, with tight housing math. €65,000 gross in Paris leaves €44,029 net per year — €3,669 per month — for a single person. Employee contributions are €13,447 (20.7% of gross) and income tax is €7,523, a 32.3% total burden. The taxable net (net imposable) is €48,064, higher than the €51,553 net before tax suggests once non-deductible CSG is added back. After typical rent of €1,500 and about €1,186 of monthly living costs, roughly €983 per month remains.',
      intro: 'Paris pays France’s top salaries and charges its top rents. This guide walks through the full calculation for €65,000: the cotisations, the quotient familial, withholding at source, and what is left after Paris living costs.',
      breakdownNarrative: 'The deductions are employee cotisations (€13,447 per year: CSG/CRDS, vieillesse pension, Agirc-Arrco, CET) and income tax (€7,523), computed on a net imposable of €48,064 after the 10% work-expenses abattement. A couple filing jointly on the same single salary would pay only €2,490 of tax thanks to the quotient familial. Net pay of €3,669 per month compares with typical Paris 1-bedroom rent of €1,500 — 41% of take-home pay.',
      recommendation: 'Judge any Paris offer by three numbers: the net à payer for your household composition, a realistic rent in your target arrondissement or suburb, and your everyday budget. Our salary-after-tax calculator runs your own scenario — single, couple, or with children — in seconds.',
      faq: [
        {
          question: 'How much net is €65,000 gross in Paris?',
          answer: 'For a single person: €44,029 per year, or €3,669 per month, after €13,447 of employee contributions and €7,523 of income tax.',
        },
        {
          question: 'What is the difference between net imposable and net à payer?',
          answer: 'The net imposable (€48,064 here) is the tax base: gross minus deductible contributions, plus the non-deductible CSG/CRDS share added back, minus the 10% abattement. The net à payer (€44,029) is what actually reaches your bank after tax.',
        },
      ],
      seoTitle: 'Is €65K a Good Salary in Paris? Net Pay & Living Costs (2026)',
      seoDescription: 'See what €65,000 gross really leaves in Paris: €3,669 net per month after cotisations and income tax, minus rent and living costs.',
      status: 'PUBLISHED',
    },
    fr: {
      guideSlug: 'paris-65k',
      locale: 'fr',
      title: 'Salaire net à Paris : ce qu’il reste vraiment de 65 000 € brut',
      h1: 'De 65 000 € brut au net à payer : le vrai calcul à Paris',
      directAnswer: 'Avec un salaire brut de 65 000 € à Paris, le net à payer est de 44 029,34 € par an, soit 3 669,11 € par mois, pour une personne seule. Les cotisations salariales prélèvent 13 447,43 € (20,7 % du brut) et l’impôt sur le revenu 7 523,23 €, soit une charge totale de 32,3 %. Le revenu net imposable, lui, s’établit à 48 064,12 € : c’est sur cette base — et non sur le salaire payé — que l’impôt est calculé. Après un loyer type de 1 500 € et environ 1 186 € de dépenses mensuelles, il reste près de 983 € par mois.',
      intro: 'En France, les offres s’expriment en brut annuel, mais entre le brut et le virement sur votre compte, il y a la fiche de paie la plus dense d’Europe : une vingtaine de lignes de cotisations, puis un impôt calculé par foyer, pas par personne. Ce guide refait le calcul complet pour 65 000 € à Paris — cotisations, net imposable, quotient familial, prélèvement à la source — jusqu’au coût de la vie parisien et à ce qu’il reste à la fin du mois.',
      breakdownNarrative: 'Sur 65 000 € bruts, les cotisations salariales retirent 13 447,43 € et l’impôt sur le revenu 7 523,23 €, calculé sur un net imposable de 48 064,12 € après abattement de 10 %. Il reste 44 029,34 €, soit 3 669,11 € par mois. Un couple imposé en commun sur ce même salaire unique ne paierait que 2 489,66 € d’impôt grâce au quotient familial. Face à un loyer type de 1 500 € et 1 186 € de dépenses, il reste environ 983 € par mois.',
      sections: [
        {
          heading: 'Le calcul complet, étape par étape',
          paragraphs: [
            'Point de départ : 65 000 € bruts annuels, le chiffre de votre contrat. Premier prélèvement, les cotisations salariales : 13 447,43 €, détaillées plus bas. Il reste 51 552,57 €, le « net avant impôt », soit 4 296,05 € par mois. C’est le montant sur lequel votre employeur applique le prélèvement à la source.',
            'Deuxième étape, souvent mal comprise : le revenu net imposable. On réintègre d’abord la part non déductible de la CSG/CRDS — 1 852,01 € — car cette fraction n’a pas vocation à réduire l’impôt. Puis on applique l’abattement forfaitaire de 10 % pour frais professionnels, soit 5 340,46 € (plafonné à 14 555 € pour les revenus 2025). Résultat : un net imposable de 48 064,12 €, supérieur au net réellement perçu avant impôt une fois l’abattement appliqué — c’est normal, et c’est la base du barème.',
            'Troisième étape : le barème progressif, appliqué par part de quotient familial. Pour une personne seule (1 part) : 0 % jusqu’à 11 600 €, 11 % jusqu’à 29 579 €, 30 % jusqu’à 84 577 €. L’impôt ressort à 7 523,23 €, soit 11,6 % du brut — très loin des 30 % de la tranche marginale, qui ne s’applique qu’au dernier euro gagné. Reste le net à payer : 44 029,34 € par an, 3 669,11 € par mois.',
          ],
        },
        {
          heading: 'Trois « nets » à ne pas confondre',
          paragraphs: [
            'La fiche de paie française affiche trois nets différents, et les confondre fausse toutes les comparaisons. Le net avant impôt (51 552,57 € ici) est le brut moins les cotisations. Le net imposable (48 064,12 €) est une base de calcul fiscale : il sert à l’administration, pas à votre budget — il réintègre la CSG non déductible et déduit l’abattement de 10 %. Le net à payer (44 029,34 €) est le seul qui compte au quotidien : c’est le virement mensuel, impôt déjà prélevé.',
            'Quand un employeur ou un simulateur annonce un « net », vérifiez toujours duquel il s’agit. À 65 000 € bruts, l’écart entre le net imposable et le net à payer dépasse 4 000 € par an.',
          ],
        },
        {
          heading: 'Les cotisations : 20,7 % qui financent la protection sociale',
          paragraphs: [
            'Les 13 447,43 € de cotisations se décomposent en quatre blocs. La CSG/CRDS, 6 194,66 € : 9,7 % assis sur 98,25 % du brut, qui finance la protection sociale au sens large. L’assurance vieillesse, 3 576,14 € : 6,90 % dans la limite du plafond de la Sécurité sociale (48 060 € en 2026) plus 0,40 % sur la totalité du salaire. La retraite complémentaire Agirc-Arrco, 3 573,78 € : 4,01 % sous le plafond, 9,72 % au-dessus. Et la CET, 102,85 €, qui équilibre le régime complémentaire.',
            'Ces cotisations ne sont pas un impôt déguisé : elles ouvrent vos droits à la retraite, à l’assurance maladie et au chômage. C’est pour cela qu’un budget parisien ne comporte ni prime d’assurance santé ni épargne retraite obligatoire en plus. Les salariés cadres ajoutent une petite cotisation APEC (0,024 %) ; notre calcul suit le barème salarié non-cadre, le plus courant.',
          ],
        },
        {
          heading: 'Le quotient familial : l’impôt se calcule par foyer',
          paragraphs: [
            'C’est la grande particularité française : l’impôt se calcule sur le foyer fiscal, en divisant le revenu imposable par un nombre de parts. Une personne seule compte 1 part, un couple marié ou pacsé imposé en commun 2 parts, puis chaque enfant ajoute une demi-part (une part entière à partir du troisième). On applique le barème à une part, puis on multiplie : les tranches basses servent ainsi plusieurs fois, ce qui écrase l’impôt des foyers.',
            'Concrètement, sur ce même salaire unique de 65 000 €, un couple sans enfant (2 parts) paie 2 489,66 € d’impôt au lieu de 7 523,23 €, et conserve 4 088,58 € par mois — environ 420 € de plus chaque mois. Autre exemple : un couple avec deux enfants (3 parts) et un seul salaire de 80 000 € paie 2 426,32 € d’impôt pour un net de 61 147,21 €, soit 5 095,60 € par mois. L’avantage des parts supplémentaires est toutefois plafonné : 1 807 € par demi-part pour les revenus 2025 (4 262 € pour la première part d’un parent isolé), afin de limiter l’effet pour les hauts revenus.',
          ],
        },
        {
          heading: 'Le prélèvement à la source : comment l’impôt sort chaque mois',
          paragraphs: [
            'Depuis 2019, l’impôt n’attend plus l’année suivante : votre employeur le prélève chaque mois sur le net avant impôt, à un taux calculé par l’administration à partir de votre dernière déclaration. Pour notre célibataire à 65 000 €, cela représente environ 627 € par mois. Le taux est personnalisé : un couple peut opter pour des taux individualisés afin que le conjoint le moins payé ne supporte pas un taux calculé sur les revenus du foyer. La déclaration de printemps reste obligatoire : elle régularise l’écart entre le prélevé et l’impôt définitif, à l’euro près.',
          ],
        },
        {
          heading: 'Coût de la vie à Paris : où passe le net, et ce qu’il reste',
          paragraphs: [
            'Le loyer décide de tout. Notre référence parisienne, construite sur les données de l’INSEE, situe un logement d’une pièce à 1 500 € par mois (deux pièces autour de 2 200 €). Rapporté au net de 3 669,11 €, c’est 40,9 % du revenu — le ratio le plus tendu des grandes capitales de ce guide. Le reste du panier mensuel type ajoute environ 1 186 € : 350 € d’alimentation, 230 € de restaurants, 210 € de charges et d’énergie, 35 € d’internet, 20 € de mobile, 86 € de transport — le passe Navigo couvre toute l’Île-de-France pour 86,40 € —, 35 € de santé et 220 € de loisirs. Total : 2 686 € de dépenses types pour une personne seule locataire.',
            'La soustraction finale : 3 669,11 € de net moins 2 686 € de dépenses laissent 983,11 € par mois, environ 11 800 € par an, soit une capacité d’épargne de 26,8 % du net. Les deux leviers qui changent vraiment ce résultat sont le loyer (une colocation ou une proche banlieue bien desservie libère plusieurs centaines d’euros) et la composition du foyer : à salaire égal, le quotient familial d’un couple ajoute ici environ 420 € de net chaque mois. Le brut négocié vient ensuite — au-delà de ce niveau, chaque euro supplémentaire est taxé à la tranche de 30 %, après environ 20 % de cotisations.',
          ],
        },
      ],
      recommendation: 'Jugez toute offre parisienne sur trois chiffres : le net à payer pour votre composition de foyer, un loyer réaliste dans le secteur visé et votre budget mensuel réel. Notre calculateur de salaire net refait ce calcul avec votre brut, votre situation — seul, en couple, avec enfants — en quelques secondes.',
      recommendationHeading: 'Notre recommandation',
      faq: [
        {
          question: 'Quel est le net de 65 000 € brut à Paris ?',
          answer: 'Pour une personne seule : 44 029,34 € par an, soit 3 669,11 € par mois, après 13 447,43 € de cotisations salariales et 7 523,23 € d’impôt sur le revenu.',
        },
        {
          question: 'Quelle différence entre net imposable et net à payer ?',
          answer: 'Le net imposable (48 064,12 € ici) est la base de calcul de l’impôt : brut moins cotisations déductibles, plus la CSG non déductible réintégrée, moins l’abattement de 10 %. Le net à payer (44 029,34 €) est ce qui arrive sur votre compte, impôt déjà prélevé.',
        },
        {
          question: 'Comment le quotient familial change-t-il l’impôt ?',
          answer: 'Le revenu du foyer est divisé par le nombre de parts (1 pour un célibataire, 2 pour un couple, plus les enfants) avant l’application du barème. Sur ce même salaire de 65 000 €, un couple sans enfant paie 2 489,66 € d’impôt contre 7 523,23 € pour un célibataire. L’avantage est plafonné à 1 807 € par demi-part supplémentaire.',
        },
        {
          question: 'Le prélèvement à la source est-il l’impôt définitif ?',
          answer: 'C’est un acompte mensuel, prélevé par l’employeur au taux transmis par l’administration (environ 627 € par mois dans notre exemple). La déclaration de printemps régularise : si le prélevé dépasse l’impôt définitif, le trop-perçu est remboursé ; sinon, le solde est prélevé en fin d’année.',
        },
      ],
      faqHeading: 'Questions fréquentes',
      sources: [
        { name: 'Service-public.gouv.fr : calcul de l’impôt sur le revenu (barème, quotient familial, décote)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1419' },
        { name: 'Impots.gouv.fr : le barème de l’impôt sur le revenu', url: 'https://www.impots.gouv.fr' },
        { name: 'URSSAF : taux de cotisations du salarié du secteur privé', url: 'https://www.urssaf.fr' },
        { name: 'INSEE : prix et loyers en Île-de-France', url: 'https://www.insee.fr' },
      ],
      sourcesHeading: 'Sources',
      relatedLinks: [
        { href: '/fr/salary-after-tax', label: 'Calculez votre salaire net' },
        { href: '/countries/fr', label: 'France : salaires, impôts et coût de la vie' },
        { href: '/cities/paris', label: 'Paris : salaires et coût de la vie' },
        { href: '/guides/paris-65k', label: 'Version anglaise de ce guide' },
      ],
      seoTitle: 'Salaire net à Paris : 65 000 € brut → 3 669,11 € net par mois',
      seoDescription: '65 000 € bruts à Paris laissent 44 029,34 € nets par an (3 669,11 €/mois). Cotisations, net imposable, quotient familial, prélèvement à la source et coût de la vie, étape par étape.',
      status: 'PUBLISHED',
    },
  },
  'helsinki-48k': {
    en: {
      guideSlug: 'helsinki-48k',
      locale: 'en',
      title: 'Is €48K a Good Salary in Helsinki? (2026 Reality Check)',
      h1: 'Is €48K a Good Salary in Helsinki?',
      directAnswer: 'Yes. €48,000 gross leaves €36,019.75 net per year — €3,001.65 per month — for a single person in Helsinki with no church tax. Total deductions are €11,980.25 (25.0%): state tax after the work income credit €4,721.28, Helsinki municipal tax at 5.30% €2,273.51, TyEL pension €3,504, unemployment €427.20, health contributions €894.26 and the €160 YLE tax. After typical one-bedroom rent of €1,020 and about €989 of other monthly spending, roughly €993 per month remains.',
      intro: 'Helsinki pairs Nordic public services with a municipal tax system that makes your home town a real pay variable. This guide walks through the full calculation for €48,000: every deduction layer, the church tax variant, and what is left after Helsinki living costs.',
      breakdownNarrative: 'Finland taxes earned income in layers: the progressive state scale (softened by the työtulovähennys work income credit), municipal tax set by your home municipality — Helsinki charges 5.30%, among the lowest in mainland Finland — and statutory employee contributions (TyEL pension 7.30%, unemployment 0.89%, health insurance). Church tax is not included: members of the Evangelical Lutheran church in Helsinki pay an additional 1.00%, which lowers net pay to €2,965.90 per month. At €3,967/month, the Helsinki-region median full-time wage (Statistics Finland) sits almost exactly at this salary.',
      recommendation: 'Judge any Helsinki offer by three numbers: net pay in your real home municipality, a realistic rent in your target district, and your everyday budget. Our salary-after-tax calculator runs your own scenario — 30 Finnish municipalities included — in seconds.',
      faq: [
        {
          question: 'How much net is €48,000 gross in Helsinki?',
          answer: 'For a single person with no church tax: €36,019.75 per year, or €3,001.65 per month, after total deductions of €11,980.25 (25.0%). Church members net €2,965.90 per month.',
        },
        {
          question: 'Why does the municipality matter in Finland?',
          answer: 'Municipal tax is a major part of Finnish income tax and each municipality sets its own rate: 5.30% in Helsinki versus 10.90% in Pomarkku. On €48,000 that difference alone is about €2,402 per year.',
        },
      ],
      seoTitle: 'Is €48K a Good Salary in Helsinki? Net Pay & Living Costs (2026)',
      seoDescription: 'See what €48,000 gross really leaves in Helsinki: €3,001.65 net per month after state tax, municipal tax and TyEL, minus rent and living costs.',
      status: 'PUBLISHED',
    },
    fi: {
      guideSlug: 'helsinki-48k',
      locale: 'fi',
      title: 'Palkkalaskuri ja elinkustannukset: mitä 4 000 €:n palkasta jää käteen Helsingissä',
      h1: 'Palkkalaskuri ja elinkustannukset: mitä 4 000 €:n palkasta jää käteen Helsingissä',
      directAnswer: 'Lyhyt vastaus: 4 000 euron kuukausipalkasta — 48 000 euroa vuodessa — jää Helsingissä käteen 3 001,65 euroa kuukaudessa, kun et kuulu kirkkoon. Veroja ja lakisääteisiä maksuja menee yhteensä 11 980,25 euroa vuodessa eli 25,0 % brutosta. Suurimmat erät ovat valtion tulovero työtulovähennyksen jälkeen (4 721,28 €), TyEL-eläkemaksu (3 504 €) ja Helsingin kunnallisvero 5,30 % (2 273,51 €). Kun netosta vähennetään kaksion vuokra noin 1 020 € ja muu tavallinen arki noin 989 €, säästöön jää noin 993 euroa kuukaudessa. Jos kuulut evankelis-luterilaiseen kirkkoon, kirkollisvero (1,00 %) laskee neton 2 965,90 euroon kuukaudessa.',
      intro: '4 000 euroa kuukaudessa on hyvin tavallinen helsinkiläinen palkka: Tilastokeskuksen mukaan pääkaupunkiseudun kokoaikaisten mediaanitulo on 3 967 € kuukaudessa, eli esimerkkimme osuu lähes tarkalleen keskelle. Silti työtarjouksen brutto kertoo vain puolet totuudesta. Suomessa lopputuloksen ratkaisevat valtion progressiivinen asteikko, kotikuntasi veroprosentti ja se, kuulutko kirkkoon. Tällä sivulla laskemme koko esimerkin auki vaihe vaiheelta: ensin brutosta nettoon, sitten Helsingin vuokraan ja arjen menoihin — ja lopuksi siihen summaan, joka tilillä kuun lopussa oikeasti on jäljellä.',
      breakdownNarrative: '48 000 € brutosta vähennetään 11 980,25 € (25,0 %): valtionvero työtulovähennyksen jälkeen 4 721,28 €, kunnallisvero 2 273,51 €, TyEL 3 504 €, työttömyysvakuutus 427,20 €, sairausvakuutusmaksut 894,26 € ja yleisradiovero 160 €. Netto on 36 019,75 € vuodessa eli 3 001,65 € kuukaudessa. Noin 2 009 €:n kuukausimenojen jälkeen säästöön jää noin 993 €.',
      sections: [
        {
          heading: 'Laskelma vaihe vaiheelta: brutosta nettoon',
          paragraphs: [
            'Aloita aina vuosiluvusta, koska Suomen tulovero lasketaan koko vuoden tulosta. 48 000 euron brutosta vähennetään ensin työntekijän lakisääteiset maksut: TyEL-eläkemaksu 7,30 % eli 3 504 €, työttömyysvakuutusmaksu 0,89 % eli 427,20 € ja sairausvakuutuksen päivärahamaksu 0,88 % eli 422,40 €. Nämä maksut ovat verovähennyskelpoisia, joten ne pienentävät verotettavaa tuloa — se on pieni mutta todellinen helpotus, jonka moni palkkalaskuri jättää huomiotta.',
            'Kun brutosta vähennetään maksut ja 750 euron automaattinen tulonhankkimisvähennys, puhtaaksi ansiotuloksi jää 42 896,40 €. Siihen sovelletaan valtion progressiivista asteikkoa: vero ennen vähennyksiä on 7 993,35 €. Tästä vähennetään työtulovähennys, joka on tässä tuloluokassa 3 272,07 €. Huomaa ero: työtulovähennys pienentää suoraan veroa, ei verotettavaa tuloa, joten se näkyy tilillä eurolleen. Valtionveroksi jää 4 721,28 €.',
            'Kunnallisvero lasketaan samasta tulosta. Helsingissä perusvähennys on tässä tuloluokassa jo nolla, joten vero on suoraan 5,30 % × 42 896,40 € = 2 273,51 €. Lisäksi tulevat sairaanhoitomaksu 471,86 € ja yleisradiovero tasan 160 €, joka on sen vuosienimmäismäärä. Kun kaikki lasketaan yhteen — 4 721,28 + 2 273,51 + 471,86 + 160 + 3 504 + 427,20 + 422,40 — vähennyksiä kertyy 11 980,25 €. Netto on siis 36 019,75 € vuodessa eli 3 001,65 € kuukaudessa.',
          ],
        },
        {
          heading: 'Kunnallisvero: kotikuntasi ratkaisee yllättävän paljon',
          paragraphs: [
            'Suomessa kotikunta ei ole pelkkä osoitetieto: se määrää kunnallisveroprosenttisi. Helsinki perii 5,30 %, mikä on Manner-Suomen alhaisimpia. Espoo on samassa 5,30 %:ssa, Vantaa perii 6,40 %, ja halvin kunta Kauniainen tyytyy 4,70 %:iin. Toisessa ääripäässä Pomarkun 10,90 % on yli kaksinkertainen Helsinkiin verrattuna.',
            'Käytännössä ero näkyy tilillä. Samalla 48 000 euron palkalla Pomarkussa kunnallisveroa menisi noin 2 402 € vuodessa enemmän kuin Helsingissä — noin 200 € kuukaudessa — ilman että palkka muuttuu eurollakaan. Siksi kahden työtarjouksen vertaileminen eri paikkakunnilla pelkän bruttopalkan perusteella johtaa helposti harhaan: katso aina netto omassa kotikunnassasi.',
            'Muista myös, että kunnallisveroprosentit päätetään joka vuosi erikseen. Tämän sivun luvut ovat Verohallinnon vahvistamasta vuoden 2026 luettelosta. Kun muutat tai verovuosi vaihtuu, tarkista prosentti uudelleen — muutto naapurikuntaankin voi liikuttaa nettoasi enemmän kuin pieni palkankorotus.',
          ],
        },
        {
          heading: 'TyEL ja työttömyysvakuutus: maksut eivät ole veroa',
          paragraphs: [
            'TyEL-maksu 7,30 % on laskelman toiseksi suurin yksittäinen erä, mutta sitä ei kannata ajatella verona. Se kartuttaa omaa työeläkettäsi: jokainen maksettu euro kasvattaa tulevaa eläkettäsi. Vuonna 2026 maksu on ensimmäistä kertaa sama kaikille työntekijöille — aiempi 53–62-vuotiaiden korotettu maksu poistui, joten ikä ei enää muuta prosenttia.',
            'Työttömyysvakuutusmaksu 0,89 % rahoittaa ansiosidonnaista työttömyysturvaa, ja sairausvakuutuksen päivärahamaksu 0,88 % peritään, kun vuositulosi ylittää 17 255 €. Molemmat ovat vähennyskelpoisia, minkä laskelmamme huomioi automaattisesti. Työnantaja maksaa näiden päälle vielä omat, selvästi suuremmat osuutensa — ne eivät näy palkkalaskelmallasi eivätkä pienennä nettoasi, mutta ne ovat osa työsi todellista hintaa.',
          ],
        },
        {
          heading: 'Kirkollisvero: vain jäsenet maksavat',
          paragraphs: [
            'Kirkollisvero on Suomen verotuksen erikoisuus: sitä maksavat vain evankelis-luterilaisen ja ortodoksisen kirkon jäsenet. Helsingissä luterilaisen seurakunnan vero on 1,00 % ja ortodoksisen 1,80 % kunnallisveron perusteesta. Tämän sivun päälaskelma on tehty ilman kirkollisveroa, koska jäsenyys on henkilökohtainen valinta — mutta ero kannattaa tuntea, koska se näkyy palkkalaskelmalla joka kuukausi.',
            'Jos kuulut kirkkoon, samasta 48 000 euron palkasta menisi kirkollisveroa 428,96 € vuodessa ja netoksi jäisi 2 965,90 € kuukaudessa — noin 36 € vähemmän joka kuukausi. Kirkosta eroaminen lopettaa veron seuraavan vuoden alusta. Laskurissamme voit kytkeä kirkollisveron päälle ja pois ja katsoa eron omilla luvuillasi, sen sijaan että arvaisit sen vaikutuksen.',
          ],
        },
        {
          heading: 'Elinkustannukset Helsingissä: vuokra nielee kolmanneksen',
          paragraphs: [
            'Helsingin vuokrat ovat Tilastokeskuksen vuokratilaston mukaan keskimäärin 21,37 € neliöltä kuukaudessa (2026). Käytännössä se tarkoittaa noin 800 € yksiöstä ja noin 1 020 € kaksiosta. Kaksio vie 34 % tämän palkan netosta — hieman yli yleisen 30 %:n suositusrajan, kun taas yksiö jää sen alle. Asuntovalinta on siis Helsingissä suurin yksittäinen säästöpäätös.',
            'Muut kuukausimenot asettuvat näin: ruokaostokset noin 340 €, ulkona syöminen 180 €, sähkö ja lämmitys 110 €, internet ja puhelin 50 €, julkisen terveydenhuollon asiakasmaksut noin 25 € ja muu arki ja vapaa-aika 210 €. Julkinen liikenne on helppo pitää edullisena: HSL:n AB-vyöhykkeen kausilippu maksaa 73,90 € kuukaudessa ja kattaa metron, ratikat, bussit, lähijunat ja Suomenlinnan lautan, joten autoa ei useimmiten tarvita lainkaan.',
            'Yhteensä tavallinen yhden hengen arki Helsingissä maksaa vuokran kanssa noin 2 009 € kuukaudessa. Luku ei ole nuukabudjetti vaan normaali taso, joka sallii ravintolat, harrastukset ja kulttuurin — juuri siksi se on reilu vertailukohta työtarjouksia arvioidessa.',
          ],
        },
        {
          heading: 'Palkankorotus: paljonko lisäeurosta jää käteen',
          paragraphs: [
            'Kun arvioit korotusta tai bonusta, katso raja- etkä keskimääräistä veroastetta. Tällä tulotasolla seuraava ansaittu euro verotetaan valtion asteikossa 33,25 %:lla. Sen päälle tulevat kunnallisvero 5,30 %, sairaanhoitomaksu 1,10 % ja työntekijän maksut 9,07 % — yhteensä noin 48,7 % lisäeurosta menee veroihin ja maksuihin, vaikka koko palkan keskimääräinen vähennysaste on vain 25,0 %. Ero johtuu progressiosta ja siitä, että työtulovähennys on jo käytetty täysimääräisenä.',
            'Käytännössä 3 000 €:n vuosikorotuksesta jäisi käteen karkeasti 1 540 € vuodessa eli noin 128 € kuukaudessa. Se ei tee korotuksesta turhaa — netto kasvaa joka kerta — mutta se selittää, miksi bruttona isoltakin tuntuva korotus näyttää tilillä pienemmältä. Neuvottelussa kannattaakin puhua bruton lisäksi myös siitä, mitä korotus tarkoittaa nettona juuri sinun kunnassasi.',
          ],
        },
        {
          heading: 'Mitä kuukauden lopussa jää jäljelle',
          paragraphs: [
            'Lopputulos on yksinkertainen: 3 001,65 € netto miinus noin 2 009 € elinkustannuksia jättää säästöön noin 993 € kuukaudessa — vuodessa lähes 11 900 €. Säästöaste on noin kolmannes netosta, mikä on yhdelle hengelle vahva taso pääkaupunkiseudulla ja riittää esimerkiksi puskurin rakentamiseen tai säännölliseen sijoittamiseen.',
            'Kolme vipua liikuttaa tulosta eniten. Vuokra: yksiö kaksion sijaan vapauttaa heti noin 220 € kuukaudessa. Kotikunta: muutto korkean veroprosentin kuntaan voi syödä 200 € kuukaudessa ilman palkanmuutosta. Ja kirkollisvero: jäsenyys maksaa tässä esimerkissä noin 36 € kuukaudessa. Kun tunnet nämä kolme lukua, osaat lukea minkä tahansa suomalaisen työtarjouksen oikein — nettona, et bruttona.',
          ],
        },
      ],
      recommendation: 'Arvioi jokainen työtarjous samoilla kolmella luvulla: netto omassa kotikunnassasi, realistinen vuokra kohdealueellasi ja oma kuukausibudjettisi. Palkkalaskurimme laskee neton 30 kunnan virallisilla vuoden 2026 luvuilla — kokeile omaa palkkaasi, myös kirkollisverolla ja ilman.',
      recommendationHeading: 'Suosituksemme',
      faq: [
        {
          question: 'Paljonko 4 000 €:n palkasta jää käteen Helsingissä?',
          answer: '3 001,65 € kuukaudessa ilman kirkollisveroa (36 019,75 € vuodessa). Vähennykset ovat yhteensä 11 980,25 € eli 25,0 % brutosta. Kirkon jäsenellä netto on 2 965,90 € kuukaudessa.',
        },
        {
          question: 'Mikä on Helsingin kunnallisveroprosentti vuonna 2026?',
          answer: '5,30 %. Se on Manner-Suomen alhaisimpia: halvin on Kauniainen 4,70 % ja kallein Pomarkku 10,90 % (Verohallinnon päätös VH/6585/00.01.00/2025).',
        },
        {
          question: 'Mikä on TyEL-maksu vuonna 2026?',
          answer: '7,30 % palkasta kaikilla työntekijöillä iästä riippumatta. Maksu kartuttaa omaa työeläkettäsi ja on verovähennyskelpoinen.',
        },
        {
          question: 'Onko kirkollisvero pakko maksaa?',
          answer: 'Ei. Kirkollisveroa maksavat vain evankelis-luterilaisen tai ortodoksisen kirkon jäsenet. Helsingissä luterilainen vero on 1,00 %, joka on 48 000 €:n palkalla 428,96 € vuodessa.',
        },
        {
          question: 'Onko 48 000 € hyvä palkka Helsingissä?',
          answer: 'Kyllä. Se vastaa lähes tarkalleen pääkaupunkiseudun kokoaikaisten mediaanituloa, 3 967 € kuukaudessa (Tilastokeskus). Nettotulo riittää kaksion vuokraan ja jättää noin 993 € kuukaudessa säästöön tavallisella budjetilla.',
        },
        {
          question: 'Miksi nettopalkka eroaa verokortin prosentista?',
          answer: 'Verokortin ennakonpidätysprosentti pyöristetään ylöspäin seuraavaan puoleen prosenttiyksikköön, ja se on vain ennakko. Lopullinen verotus määräytyy verovuoden päätyttyä — tämä laskelma näyttää lopullisen veron vuoden 2026 säännöillä.',
        },
      ],
      sources: [
        { name: 'Verohallinto: ennakonpidätyksen laskentaperusteet vuodelle 2026', url: 'https://www.vero.fi/syventavat-vero-ohjeet/paatokset/47363/verohallinnon-paatos-ennakonpidatysprosenttien-laskentaperusteista-palkkatuloa-varten-ja-ennakonkannossa-maarattavan-ennakkoveron-laskentaperusteista-vuodelle-2026/' },
        { name: 'Laki 1140/2025: valtion tuloveroasteikko 2026 (Finlex)', url: 'https://www.finlex.fi/fi/lainsaadanto/2025/1140' },
        { name: 'Verohallinnon päätös kunnallis- ja kirkollisveroprosenteista 2026 (VH/6585/00.01.00/2025)', url: 'https://www.edilex.fi/saadoskokoelma/20251012.pdf' },
        { name: 'Tilastokeskus: asuntojen vuokrat (StatFin)', url: 'https://stat.fi/en/statistics/asvu' },
        { name: 'HSL: lippujen hinnat 1.1.2026 alkaen', url: 'https://staticfiles.hsl.fi/globalassets/hsl/uutisten-pdf-liitteet/lippujen-hinnat_a4_01012026_fi_final.pdf' },
      ],
      sourcesHeading: 'Lähteet',
      relatedLinks: [
        { href: '/fi/salary-after-tax', label: 'Laske oma nettopalkkasi' },
        { href: '/cities/helsinki', label: 'Helsinki: palkat ja elinkustannukset' },
        { href: '/countries/fi', label: 'Suomi: verotus ja elinkustannukset' },
        { href: '/guides/helsinki-48k', label: 'Tämä opas englanniksi' },
      ],
      seoTitle: 'Palkkalaskuri Helsinki: 48 000 € brutto → 3 001,65 € netto kuukaudessa',
      seoDescription: '4 000 €:n palkasta jää Helsingissä käteen 3 001,65 € kuukaudessa. Valtionvero, kunnallisvero 5,30 %, TyEL, kirkollisvero ja elinkustannukset laskettuna auki vaihe vaiheelta vuoden 2026 virallisilla luvuilla.',
      status: 'PUBLISHED',
    },
  },
  'tokyo-12m': {
    en: {
      guideSlug: 'tokyo-12m',
      locale: 'en',
      title: 'Is ¥12M a Good Salary in Tokyo? (2026 Reality Check)',
      h1: 'Is ¥12M a Good Salary in Tokyo?',
      directAnswer: 'Yes — ¥12,000,000 is a top-tier Tokyo salary. Under the verified NTA 2026 engine it leaves ¥8,561,796 net per year — ¥713,483 per month. Total deductions are ¥3,438,204 (28.7%): income tax of ¥1,244,000 including the 2.1% reconstruction surtax, resident tax of ¥827,800, and social insurance of ¥1,366,404 on the official standard-remuneration grades (Kyokai Kenpo Tokyo). After benchmark one-bedroom rent of ¥150,000 and about ¥162,500 of other monthly spending, roughly ¥401,000 per month remains.',
      intro: 'Tokyo salaries look simple until the three deduction systems — national income tax, resident tax and social insurance on its grade table — each take their own slice on their own timetable. This guide walks the full ¥12,000,000 calculation for 2026, including the reformed employment and basic deductions, and then prices a normal Tokyo month against what is left.',
      breakdownNarrative: 'Japan deducts in layers: social insurance first (health 9.85% Tokyo on the standard-remuneration grade, employees\u2019 pension 18.3% up to the ¥650,000 top grade, employment insurance 0.5%, plus the new 0.23% child-rearing levy), then income tax on what remains after the ¥1,950,000 employment income deduction and the ¥620,000 basic deduction, with the 2.1% reconstruction surtax on top, and resident tax at a flat 10% assessed on the same income. At ¥713,483 net per month, the salary sits far above the Tokyo average of roughly ¥5,500,000 gross.',
      recommendation: 'Judge a Tokyo offer by the take-home figure, not the headline: bonuses change the monthly pattern but not the annual math, and the pension grade cap means very high salaries keep a slightly larger share than mid-range ones. Run your own package through our salary-after-tax calculator.',
      faq: [
        {
          question: 'How much net is ¥12,000,000 gross in Tokyo?',
          answer: 'For a single employee under 40 with Kyokai Kenpo Tokyo: ¥8,561,796 per year, or ¥713,483 per month, after total deductions of ¥3,438,204 (28.7%).',
        },
        {
          question: 'Why is resident tax billed a year behind?',
          answer: 'Resident tax is assessed on the previous year\u2019s income and collected from June to May. The 2026 income modelled here is billed across the following cycle — in your first year in Japan there is usually no resident tax bill at all.',
        },
      ],
      seoTitle: 'Is ¥12M a Good Salary in Tokyo? Take-Home Pay & Living Costs (2026)',
      seoDescription: 'See what ¥12,000,000 gross really leaves in Tokyo: ¥713,483 net per month after 2026 income tax, resident tax and social insurance, minus rent and living costs.',
      status: 'PUBLISHED',
    },
    ja: {
      guideSlug: 'tokyo-12m',
      locale: 'ja',
      title: '年収1,200万円の手取りは？東京の税金・社会保険・生活費を2026年の公式ルールで計算',
      h1: '年収1,200万円の手取りは？東京の税金・社会保険・生活費を2026年の公式ルールで計算',
      directAnswer: '結論から言うと、年収1,200万円（給与のみ、独身、40歳未満、協会けんぽ東京）の手取りは年8,561,796円、月あたり713,483円です。差し引かれるのは合計3,438,204円（年収の28.7%）で、内訳は所得税1,244,000円（復興特別所得税2.1%を含む）、住民税827,800円、社会保険料1,366,404円です。ここから東京の1人暮らしの目安生活費（家賃150,000円＋その他162,500円＝月312,500円）を引くと、月に約40万円が手元に残る計算になります。',
      intro: '年収1,200万円と聞くと「かなり高い」という印象を持つ人が多いはずです。実際、東京都の平均年収はおよそ550万円前後とされ、その2倍を超える水準です。ただし、日本の給与は所得税・住民税・社会保険料という3つの仕組みがそれぞれ別の計算方法で差し引くため、額面だけでは手取りは見えてきません。しかも2026年分からは「年収の壁」改革で給与所得控除と基礎控除が大きく変わりました。このページでは、国税庁の2026年のルールと協会けんぽ・日本年金機構の公式料率を使い、年収1,200万円の計算を一から順番に開いていきます。最後に東京の生活費と突き合わせ、月にいくら残るのかまで確認します。',
      breakdownNarrative: '計算の骨格はシンプルです。まず社会保険料1,366,404円が引かれます。健康保険は標準報酬月額98万円×4.925%（東京9.85%の折半）で月48,265円、厚生年金は上限の65万円×9.15%で月59,475円、雇用保険は賃金の0.5%で年60,000円、2026年4月から始まった子ども・子育て支援金が月1,127円です。次に所得税です。給与所得控除195万円を引いた給与所得は1,005万円、そこから社会保険料と基礎控除62万円を引いた課税所得は806万3千円、税率23%で税額1,218,490円に復興特別所得税2.1%が乗り、100円未満を切り捨てて1,244,000円になります。住民税は課税所得825万3千円×10%から調整控除2,500円を引き、均等割4,000円と森林環境税1,000円を加えて827,800円です。',
      sections: [
        {
          heading: '計算の全体像：年収1,200万円から手取り856万円まで',
          paragraphs: [
            '最初に全体の流れを押さえておきましょう。年収1,200万円から差し引かれるのは、社会保険料1,366,404円、所得税1,244,000円、住民税827,800円の3つで、合計3,438,204円です。残りが手取り8,561,796円、月平均713,483円となります。負担率は28.7%で、年収600万円のケース（負担率約22.3%）と比べると累進課税の影響で6ポイントほど高くなります。',
            '大事なのは、この3つが「別々のルールで、別々のタイミングで」引かれることです。社会保険料は毎月の標準報酬月額をもとに決まり、所得税は年末調整で1年分が確定し、住民税は前年の所得をもとに翌年6月から翌々年5月にかけて徴収されます。このページの住民税は2026年分の所得に対して課される税額そのもので、実際に給与から引かれるのは翌年度のサイクルになる点だけ覚えておいてください。',
            'なお、この計算は給与収入のみ・独身・扶養家族なし・40歳未満（介護保険料なし）・協会けんぽ東京加入という標準ケースです。40歳以上では介護保険料（1.62%の折半）が加わり、配偶者や扶養家族がいれば控除が増えて手取りは上がります。条件を変えた数字は、このサイトの手取り計算ツールで確認できます。',
          ],
        },
        {
          heading: '2026年の改革：給与所得控除74万円と基礎控除の引き上げ',
          paragraphs: [
            '2026年分（令和8年分）からは、いわゆる「年収の壁」改革が本格的に効いてきます。給与所得控除の最低保障額は65万円から74万円に上がり、年収220万円までは一律74万円が控除されます。年収1,200万円の場合は上限の195万円が適用されるため、この最低保障の引き上げ自体は直接効きませんが、年収が低い家族の手取りには大きく効く改正です。',
            '基礎控除も変わりました。合計所得金額が489万円以下なら104万円、655万円以下なら67万円という特例が2026・2027年分に設けられ、それを超える場合は本則の62万円（2,350万円以下）となります。年収1,200万円では給与所得が1,005万円になるため、適用されるのは本則の62万円です。給与所得控除74万円と基礎控除104万円を合わせると、年収178万円まで所得税がかからない計算になり、これが「178万円の壁」と呼ばれる数字の正体です。',
            '一方で住民税の基礎控除は43万円のまま据え置かれました。総務省の改正概要でも、基礎控除の引き上げは所得税のみが対象で住民税は対象外と明記されています。住民税が課税され始めるラインは給与所得45万円、年収に直すと約119万円で、所得税の壁とはズレがある点に注意が必要です。このページの計算でも、所得税の基礎控除62万円と住民税の基礎控除43万円を分けて使っています。',
          ],
        },
        {
          heading: '社会保険料：標準報酬月額という独特の仕組み',
          paragraphs: [
            '社会保険料は実際の月給にそのまま料率を掛けるのではなく、「標準報酬月額」という等級表に当てはめて計算します。健康保険は50等級（5.8万円〜139万円）、厚生年金は32等級（8.8万円〜65万円）です。月給100万円の人は、健康保険では98万円の等級、厚生年金では上限の65万円の等級に当てはまります。年収1,200万円の社会保険料が年収に比例して増え続けないのは、この年金上限があるためです。',
            '料率は2026年度の公式値を使います。協会けんぽ東京の健康保険料率は9.85%で、労使折半のため本人負担は4.925%。厚生年金は18.3%の折半で9.15%。雇用保険は令和8年度から一般の事業で本人負担0.5%に下がりました。そして2026年4月からは、健康保険料と一緒に「子ども・子育て支援金」0.23%（本人負担0.115%）が新たに徴収されます。小さい金額ですが、2026年の給与明細で初めて目にする人も多いはずです。',
            '40歳になると介護保険料が加わります。料率は1.62%（本人負担0.81%）で、標準報酬月額98万円なら保険料は月7,938円、年95,256円です。ただし社会保険料は全額が控除対象になるため、所得税と住民税が軽くなり、手取りの減少は年63,456円（月5,288円）にとどまります。このページの手取りは40歳未満の数字なので、40代の方はその分を差し引いて読んでください。計算ツールでは介護保険の有無を切り替えられます。',
          ],
        },
        {
          heading: '住民税：10% flatに見えて、実は細かい調整がある',
          paragraphs: [
            '住民税の所得割は都道府県民税4%と市区町村民税6%の合計10%が標準です。東京都も合計10%で変わりません。ただし課税所得の計算は所得税と別で、基礎控除は43万円、扶養控除も所得税の38万円に対して住民税は33万円と、人的控除の額が少しずつ違います。年収1,200万円では課税所得は825万3千円（千円未満切り捨て）となり、所得割は825,300円です。',
            'ここに「調整控除」という小さな仕組みが入ります。所得税と住民税の人的控除の差額（基礎控除なら5万円）をもとに、課税所得が200万円を超える場合は最低2,500円が所得割から差し引かれます。金額は小さくても、公開されている計算例と数百円単位で数字を合わせようとすると、この控除の有無でズレることがあります。このページの計算では調整控除2,500円を適用し、均等割4,000円と森林環境税1,000円を加えた827,800円を住民税の総額としています。',
            '徴収のタイミングも所得税と違います。住民税は前年の所得で決まり、翌年6月から翌々年5月の12回に分けて給与から引かれます（特別徴収）。転職や独立の直後は自分で納付書払いになることもあるため、年収が大きく変わった年は「翌年の住民税」を別枠で意識しておくと資金繰りで慌てません。',
          ],
        },
        {
          heading: '東京の生活費：手取り71万円の使い道',
          paragraphs: [
            '次に支出側です。このサイトの東京の生活費ベンチマークでは、1人暮らしの1ベッドルームの家賃を月150,000円と置いています。都心3区の新しめの物件なら20万円を超えることも珍しくありませんが、山手線外側や城南・城西エリアまで広げれば15万円前後は現実的なラインです。家賃は手取りの21%ほどで、一般的な目安とされる「手取りの3分の1」を大きく下回ります。',
            'その他の月額は、食料品48,000円、外食28,000円、光熱費18,000円、インターネット5,000円、携帯4,500円、交通費12,000円、医療費12,000円、日用品や余暇などの生活費35,000円です。東京は電車とバスでほぼ完結するため車が不要で、交通費が月12,000円程度に収まるのが地方都市との大きな違いです。合計すると月の生活費は312,500円になります。',
            '手取り713,483円から312,500円を引くと、残りは400,983円、およそ月40万円です。年間では約481万円。この水準になると、つみたて投資やiDeCoのような長期の資産形成に月20万円以上を回しながら、旅行や趣味にも十分な余裕を持てる計算になります。もちろん家賃を20万円の物件に上げれば残りは月35万円ほどに減ります。逆に言えば、年収1,200万円の東京生活では、家賃の選択がほぼ唯一の大きなレバーだということです。',
          ],
        },
        {
          heading: '年収が上がると負担率はどう変わるか',
          paragraphs: [
            '参考までに、同じ条件で年収600万円なら手取りは年4,662,000円（月388,500円）、負担率は22.3%です。年収1,000万円では手取り7,274,204円（月606,350円）で負担率27.3%。年収が600万円から1,200万円へ倍になっても、手取りは1.84倍までしか増えません。所得税の累進（課税所得806万円は23%のブラケット）と、基礎控除の逓減が効いているためです。',
            'ただし限界税率で見ると話は少し違います。年収1,200万円の人があと100万円稼いだ場合、増えた分にかかるのは所得税23%（復興税込みで約23.5%）、住民税10%、そして厚生年金は上限到達済みのため社会保険は健康保険と雇用保険が中心です。ざっくり4割弱が引かれ、6割強が手取りとして残ります。「年収を上げても半分持っていかれる」という感覚は、この水準では実際には当てはまりません。',
            '昇給や転職の交渉では、額面の差ではなく手取りの差で考えるのが正確です。たとえば年収1,100万円と1,200万円のオファーなら、手取りの差は月額で約5.3万円です。この差と、家賃や生活スタイルの差を並べて比べると、判断を間違えにくくなります。',
          ],
        },
        {
          heading: 'まとめ：月に約40万円残るのが年収1,200万円の実像',
          paragraphs: [
            '年収1,200万円の東京生活は、手取り月713,483円、生活費の目安312,500円、残り約40万円というのが2026年の公式ルールで計算した実像です。負担率28.7%は決して低くありませんが、家賃を手取りの2割程度に抑えられるため、貯蓄と生活の余裕を両立できる水準だと言えます。',
            '数字を左右する要素は3つあります。1つ目は家賃で、物件選びだけで月の残りが5万円単位で動きます。2つ目は年齢と家族構成で、介護保険料や扶養控除が手取りを上下させます。3つ目はボーナスの配分で、年収が同じでも月給と賞与の比率で毎月の手取りの見え方は変わります（年間の総額はほぼ同じです）。自分の条件に合わせた数字は、このサイトの手取り計算ツールでそのまま試せます。',
          ],
        },
      ],
      recommendation: 'オファーを判断するときは額面ではなく手取りで見てください。年収1,200万円なら手取りは月713,483円が目安です。ボーナス比率、40歳以上の介護保険料、扶養家族の有無で数字は動くので、自分の条件は手取り計算ツールで確認するのが確実です。',
      recommendationHeading: '私たちの見立て',
      faq: [
        {
          question: '年収1,200万円の手取りはいくらですか？',
          answer: '独身・40歳未満・協会けんぽ東京の標準ケースで年8,561,796円、月713,483円です。内訳は所得税1,244,000円、住民税827,800円、社会保険料1,366,404円で、負担率は28.7%です。',
        },
        {
          question: '月給100万円なのに、なぜ厚生年金は65万円で計算されるのですか？',
          answer: '厚生年金の標準報酬月額には上限があり、最高等級が65万円だからです。月給が65万円を超えても年金保険料は月59,475円（本人負担）で頭打ちになります。健康保険の上限は139万円です。',
        },
        {
          question: '2026年の「年収の壁」改革で年収1,200万円の人は何が変わりますか？',
          answer: '給与所得控除は上限195万円のままで直接の影響は小さいですが、基礎控除は合計所得に応じて62万円（本則）が適用されます。改革の中心は年収178万円までの所得税の壁の引き上げで、高所得層よりも低〜中所得層の手取り改善が主目的です。',
        },
        {
          question: '住民税はなぜ所得税より後に引かれるのですか？',
          answer: '住民税は前年の所得をもとに翌年6月から翌々年5月に徴収される仕組みだからです。2026年分の所得に対する住民税は、2027年6月からの給与で引かれます。新社会人や来日直後の年は住民税が引かれないことが多いのはこのためです。',
        },
        {
          question: '40歳になると手取りはどれくらい減りますか？',
          answer: '介護保険料（1.62%の本人負担0.81%）が加わります。標準報酬月額98万円なら保険料は月7,938円（年95,256円）ですが、全額が社会保険料控除になるため手取りの減少は年63,456円にとどまり、手取りは月708,195円になります。',
        },
        {
          question: '東京で年収1,200万円は余裕のある生活ですか？',
          answer: 'はい。家賃15万円の物件でも手取りの21%ほどで、生活費の目安を差し引いて月に約40万円が残ります。都心の高額物件を選ばなければ、貯蓄率50%超も可能な水準です。',
        },
      ],
      sources: [
        { name: '国税庁 タックスアンサー No.1410 給与所得控除', url: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm' },
        { name: '国税庁 タックスアンサー No.1199 基礎控除', url: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm' },
        { name: '全国健康保険協会（協会けんぽ）令和8年度 都道府県単位保険料率', url: 'https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08/index.html' },
        { name: '日本年金機構 厚生年金保険料額表（令和8年度版）', url: 'https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/20200825.files/R08ryougaku.pdf' },
        { name: '総務省 地方税法等の一部を改正する法律の概要（令和8年度）', url: 'https://www.soumu.go.jp/main_content/001002521.pdf' },
      ],
      sourcesHeading: '出典',
      relatedLinks: [
        { href: '/ja/salary-after-tax', label: '自分の手取りを計算する' },
        { href: '/cities/tokyo', label: '東京の給与と生活費' },
        { href: '/countries/jp', label: '日本の税金と生活費' },
        { href: '/guides/tokyo-12m', label: 'このガイドを英語で読む' },
      ],
      seoTitle: '年収1,200万円の手取りは713,483円/月｜東京の税金・生活費を2026年ルールで計算',
      seoDescription: '年収1,200万円（東京・独身）の手取りは年8,561,796円。所得税1,244,000円、住民税827,800円、社会保険料1,366,404円の内訳と、家賃15万円の生活費を引いて残る約40万円/月まで、2026年の公式ルールで計算しました。',
      status: 'PUBLISHED',
    },
  },
  'seoul-60m': {
    en: {
      guideSlug: 'seoul-60m',
      locale: 'en',
      title: 'Is ₩60M a Good Salary in Seoul? (2026 Reality Check)',
      h1: 'Is ₩60M a Good Salary in Seoul?',
      directAnswer: 'Yes. ₩60,000,000 gross leaves ₩49,694,940 net per year — ₩4,141,245 per month — for a single employee under the verified NTS 2026 engine. Total deductions are ₩10,305,060 (17.2%): national income tax of ₩4,067,950 after the earned income tax credit, local income tax of ₩406,790, and four-major-insurance contributions of ₩5,830,320. After benchmark one-bedroom rent of ₩1,200,000 and about ₩1,355,000 of other monthly spending, roughly ₩1,586,000 per month remains.',
      intro: 'Korean payslips hide their logic inside four insurance lines and a year-end settlement most employees never check. This guide opens the full ₩60,000,000 calculation for 2026 — the earned income deduction, the insurance stack at the reformed 2026 rates, the earned income tax credit and its salary-banded cap — and then prices a normal Seoul month against the result.',
      breakdownNarrative: 'Korea deducts the four major insurances first (national pension 4.75% employee share in 2026, health 3.595%, long-term care 13.14% of the health premium, employment 0.9%), and those premiums are themselves deductible. The earned income deduction (₩12,750,000 at this salary) and the ₩1,500,000 basic deduction then bring taxable income to ₩39,919,680; the 15% bracket produces ₩4,727,952 of computed tax, cut by the earned income tax credit at its ₩660,000 cap for this salary band, plus 10% local income tax on top.',
      recommendation: 'Judge a Seoul offer by the settlement figure, not the withholding table: the monthly 간이세액표 withholds on a narrower deduction set than the year-end settlement, so the refund (or top-up) is structural, not a bonus. Run your own salary through our salary-after-tax calculator.',
      faq: [
        {
          question: 'How much net is ₩60,000,000 gross in Seoul?',
          answer: 'For a single employee with no dependents: ₩49,694,940 per year, or ₩4,141,245 per month, after total deductions of ₩10,305,060 (17.2%).',
        },
        {
          question: 'Why does the withholding table show a different monthly tax?',
          answer: 'The NTS simplified withholding table (간이세액표) is built on a narrower standard-deduction set than the year-end settlement. At this salary it withholds roughly ₩117,000 more per year than the assessed tax — the difference normally returns as a settlement refund.',
        },
      ],
      seoTitle: 'Is ₩60M a Good Salary in Seoul? Net Pay & Living Costs (2026)',
      seoDescription: 'See what ₩60,000,000 gross really leaves in Seoul: ₩4,141,245 net per month after 2026 income tax, local tax and the four major insurances, minus rent and living costs.',
      status: 'PUBLISHED',
    },
    ko: {
      guideSlug: 'seoul-60m',
      locale: 'ko',
      title: '연봉 6,000만원 실수령액은? 서울의 세금·4대보험·생활비를 2026년 기준으로 계산',
      h1: '연봉 6,000만원 실수령액은? 서울의 세금·4대보험·생활비를 2026년 기준으로 계산',
      directAnswer: '결론부터 말하면, 연봉 6,000만원(급여만, 1인 가구, 부양가족 없음)의 실수령액은 연 49,694,940원, 월 4,141,245원입니다. 공제 총액은 10,305,060원(연봉의 17.2%)으로, 근로소득세액공제를 적용한 소득세 4,067,950원, 지방소득세 406,790원, 4대보험 본인부담금 5,830,320원으로 구성됩니다. 여기에 서울 1인 가구의 표준 생활비(월세 1,200,000원 + 기타 1,355,000원 = 월 2,555,000원)를 빼면 매달 약 159만원이 남는 계산입니다.',
      intro: '연봉 6,000만원은 한국 직장인 평균 임금을 웃도는, 서울에서는 충분히 경쟁력 있는 수준입니다. 그런데 막상 월급명세서를 받아 들면 국민연금, 건강보험, 고용보험에 소득세와 지방소득세까지 빠져나간 뒤의 숫자는 생각보다 작게 느껴지곤 합니다. 더 헷갈리는 건 매달 원천징수되는 간이세액표 금액과 연말정산 결과가 서로 다르다는 점입니다. 이 페이지에서는 국세청의 2026년 규정과 국민연금공단·건강보험공단의 공식 보험료율을 이용해 연봉 6,000만원의 계산을 처음부터 끝까지 단계별로 풀어 보겠습니다. 마지막에는 서울 생활비와 맞춰 보고, 한 달에 실제로 얼마가 남는지도 확인합니다.',
      breakdownNarrative: '계산의 큰 흐름은 이렇습니다. 먼저 4대보험 5,830,320원이 빠집니다. 국민연금은 월 237,500원(2026년 요율 9.5%의 본인부담 4.75%), 건강보험은 월 179,750원(7.19%의 절반 3.595%), 장기요양보험은 월 23,610원(건강보험료의 13.14%를 노사 절반), 고용보험은 월 45,000원(0.9%)입니다. 다음으로 근로소득공제 12,750,000원을 적용해 근로소득금액 47,250,000원을 구하고, 기본공제 150만원과 연금·보험료 공제를 빼면 과세표준은 39,919,680원이 됩니다. 15% 세율 구간에서 산출세액은 4,727,952원, 여기서 근로소득세액공제 한도 660,000원을 빼면 결정세액 4,067,950원, 지방소득세는 그 10%인 406,790원입니다.',
      sections: [
        {
          heading: '계산 전체 그림: 연봉 6,000만원에서 실수령 4,969만원까지',
          paragraphs: [
            '먼저 전체 구조를 잡고 가겠습니다. 연봉 6,000만원에서 빠져나가는 것은 4대보험 5,830,320원, 소득세 4,067,950원, 지방소득세 406,790원으로 총 10,305,060원입니다. 남은 실수령액은 49,694,940원, 월평균 4,141,245원이고 실효 부담률은 17.2%입니다. 독일이나 캐나다의 같은 급 연봉과 비교하면 상당히 낮은 편인데, 이는 한국의 소득세율이 상대적으로 완만하고 근로소득세액공제가 세부담을 한 번 더 눌러 주기 때문입니다.',
            '주의할 점은 이 숫자가 "연말정산 기준"이라는 것입니다. 매달 급여에서 원천징수되는 금액은 간이세액표로 계산되는데, 이 표는 연말정산보다 좁은 공제 항목을 전제로 만들어져 있어서 이 연봉 구간에서는 연 약 11만 7천원 정도를 더 떼는 구조입니다. 그래서 13월의 월급이라 불리는 환급이 생기는 것이고, 반대로 공제 서류를 제대로 챙기지 못하면 추징이 나올 수도 있습니다. 이 페이지의 숫자는 최종 확정 세액 기준입니다.',
            '계산 조건은 급여만 있는 1인 가구, 부양가족 없음, 비과세 식대 등을 제외한 표준 케이스입니다. 부양가족이 있으면 기본공제가 1인당 150만원씩 늘고, 연금저축이나 월세 세액공제 같은 항목을 챙기면 결정세액은 더 내려갑니다. 본인 조건의 숫자는 이 사이트의 실수령액 계산기에서 바로 확인할 수 있습니다.',
          ],
        },
        {
          heading: '근로소득공제와 과세표준: 세금은 연봉 전체에 붙지 않는다',
          paragraphs: [
            '가장 먼저 짚을 부분은, 소득세가 연봉 6,000만원 전체에 붙는 게 아니라는 점입니다. 소득세법 제47조의 근로소득공제는 총급여 구간별로 정해져 있는데, 6,000만원이면 "1,200만원 + 4,500만원 초과분의 5%"가 적용되어 12,750,000원이 공제됩니다. 국세청 안내의 예시처럼 총급여 3,380만원이면 공제가 10,320,000원이 되는 식으로, 같은 표를 그대로 적용한 결과입니다. 이 공제를 빼면 근로소득금액은 47,250,000원이 됩니다.',
            '여기서 본인 기본공제 150만원이 빠지고, 결정적으로 본인이 낸 국민연금 전액(연금보험료공제)과 건강·장기요양·고용보험료 전액(특별소득공제)이 추가로 빠집니다. 보험료로 낸 돈에 다시 세금을 매기지 않는다는 뜻입니다. 4대보험 5,830,320원 중 이 공제에 들어가는 금액을 모두 반영하면 과세표준은 39,919,680원이 됩니다. 연봉의 3분의 2 수준까지 과세 대상이 줄어드는 셈입니다.',
            '과세표준에 세율을 적용하면 산출세액이 나옵니다. 3,991만원대는 15% 구간(1,400만원 초과 5,000만원 이하)에 속하므로 "과세표준 × 15% − 누진공제 126만원"으로 계산해 4,727,952원이 됩니다. 흔히 말하는 "연봉 6,000만원이면 세율 15%"는 이 한계세율을 뜻하고, 실제로 내는 세금의 비율은 공제와 세액공제를 거치며 훨씬 낮아집니다.',
          ],
        },
        {
          heading: '4대보험 2026: 연금개혁 첫해, 요율이 바뀌었다',
          paragraphs: [
            '2026년은 국민연금 개혁이 실제로 급여에 반영되는 첫해입니다. 보험료율이 기존 9%에서 9.5%로 올랐고(본인부담 4.75%), 2033년 13%에 도달할 때까지 매년 0.5%포인트씩 오를 예정입니다. 연봉 6,000만원이면 월 보수 500만원 × 4.75% = 237,500원, 연 2,850,000원입니다. 기준소득월액 상한은 2026년 6월까지 637만원, 7월부터 659만원으로, 이 연봉에서는 상한에 걸리지 않습니다.',
            '건강보험료율은 2026년 7.19%로 정해져 본인부담은 3.595%, 월 179,750원입니다. 장기요양보험료는 건강보험료의 13.14%로, 월 보수 기준으로는 약 0.945%이고 노사가 절반씩 부담해 본인 몫은 월 23,610원입니다. 고용보험 실업급여 계정은 본인부담 0.9%로 월 45,000원입니다. 네 가지를 합치면 월 485,860원, 연 5,830,320원이 됩니다.',
            '이 보험료들은 그냥 사라지는 돈이 아닙니다. 국민연금은 노후 연금으로, 건강보험은 의료비 보장으로 돌아오고, 낸 보험료 전액이 소득공제 대상이라 세금 계산에서도 한 번 더 반영됩니다. 명세서에서 보험료가 크다고 느껴질 때일수록, 이 공제가 과세표준을 583만원 낮추고 있다는 점을 함께 보는 게 정확합니다.',
          ],
        },
        {
          heading: '근로소득세액공제: 한도가 정해져 있는 마지막 할인',
          paragraphs: [
            '산출세액 4,727,952원에서 마지막으로 근로소득세액공제가 빠집니다. 이 공제는 산출세액이 130만원 이하이면 55%, 초과하면 "715,000원 + 130만원 초과분의 30%"로 계산합니다. 연봉 6,000만원이면 계산상으로는 167만원을 넘지만, 총급여 구간별 한도에 걸립니다. 총급여 3,300만원 초과 7,000만원 이하 구간의 한도는 74만원에서 초과분의 0.8%를 차감하되 최소 66만원인데, 이 연봉에서는 하한인 660,000원이 그대로 적용됩니다.',
            '그래서 결정세액은 4,727,952 − 660,000 = 4,067,952원이 되고, 10원 미만을 절사해 4,067,950원이 최종 소득세입니다. 지방소득세는 이 금액의 10%인 406,790원입니다. 세금만 놓고 보면 연 4,474,740원, 연봉 대비 7.5% 수준입니다. 명세서의 소득세가 생각보다 작다고 느껴진다면 이 세액공제와 앞단의 소득공제가 함께 작동한 결과입니다.',
            '참고로 이 공제 한도는 연봉이 오를수록 단계적으로 줄어듭니다. 총급여 7,000만원을 넘으면 한도가 50만원 쪽으로, 1억 2,000만원을 넘으면 20만원 쪽으로 내려갑니다. 연봉 협상에서 인상분의 실수령을 가늠할 때, 한계세율뿐 아니라 이 공제 한도의 변화까지 보면 계산이 더 정확해집니다.',
          ],
        },
        {
          heading: '서울 생활비: 실수령 414만원은 어디에 쓰이나',
          paragraphs: [
            '이제 지출 쪽을 보겠습니다. 이 사이트의 서울 생활비 벤치마크에서 1인 가구 원룸보다 한 단계 큰 1베드 주거의 월세를 1,200,000원으로 잡았습니다. 전세 비중이 큰 서울 특성상 월세만으로 비교하기는 어렵지만, 보증금의 기회비용까지 감안한 비교에서는 이 수준이 표준적인 출발점입니다. 월세는 실수령의 29%로, 흔히 말하는 "월급의 3분의 1" 기준 안에 들어갑니다.',
            '나머지 월 지출은 식료품 420,000원, 외식 250,000원, 공과금 160,000원, 인터넷 35,000원, 휴대폰 55,000원, 대중교통 65,000원, 의료 90,000원, 기타 생활비 280,000원입니다. 서울은 대중교통 정기권으로 이동비가 월 6만 5천원 수준에 묶이는 반면, 식비와 주거비가 지출의 대부분을 차지하는 구조입니다. 전부 합치면 월 생활비는 2,555,000원입니다.',
            '실수령 4,141,245원에서 2,555,000원을 빼면 남는 돈은 1,586,245원, 약 월 159만원이고 연으로 환산하면 약 1,903만원입니다. 이 정도면 연금저축과 IRP의 세액공제 한도를 채우면서도 여유 자금을 따로 굴릴 수 있는 수준입니다. 반대로 월세를 150만원대 주거로 올리면 남는 돈은 월 129만원 정도로 줄어듭니다. 서울에서 연봉 6,000만원의 체감 여유는 결국 주거 선택이 좌우한다고 볼 수 있습니다.',
          ],
        },
        {
          heading: '연봉이 오르면 실수령은 얼마나 늘까',
          paragraphs: [
            '비교를 위해 같은 조건으로 연봉 3,600만원을 계산하면 실수령은 연 31,317,330원(월 2,609,778원), 부담률은 13.0%입니다. 연봉이 3,600만원에서 6,000만원으로 2,400만원 오르는 동안 실수령은 약 1,838만원 늘어, 인상분의 약 77%가 손에 남습니다. 누진세율에도 불구하고 인상분 대부분이 실수령으로 이어지는 구간입니다.',
            '다만 연봉 1억원이 되면 그림이 조금 달라집니다. 국민연금 상한(월 659만원)에 걸려 보험료 증가는 멈추지만, 소득세는 24% 구간에 들어가고 근로소득세액공제 한도는 50만원으로 줄어 실수령은 연 78,401,640원, 부담률 21.6%가 됩니다. 연봉 6,000만원에서 1억원으로의 인상분 4,000만원 중 실수령 증가는 약 2,871만원, 즉 72% 수준입니다.',
            '협상 테이블에서는 연봉 총액보다 이 "인상분 중 실제로 남는 비율"을 아는 게 중요합니다. 같은 500만원 인상이라도 현재 연봉 구간에 따라 손에 쥐는 금액이 달라지기 때문입니다. 본인 연봉의 정확한 숫자는 실수령액 계산기에서 바로 확인할 수 있습니다.',
          ],
        },
        {
          heading: '정리: 월 약 159만원이 남는 것이 연봉 6,000만원의 실상',
          paragraphs: [
            '2026년 공식 규정으로 계산한 연봉 6,000만원의 실상은 실수령 월 4,141,245원, 표준 생활비 2,555,000원, 남는 돈 월 약 159만원입니다. 부담률 17.2%는 선진국 주요 도시와 비교해도 낮은 편이고, 서울의 주거비만 통제하면 저축률을 실수령의 35% 이상으로 가져갈 수 있는 구간입니다.',
            '숫자를 움직이는 변수는 세 가지입니다. 첫째 주거 형태와 월세 수준, 둘째 부양가족과 연금저축 같은 공제 항목, 셋째 매달의 원천징수와 연말정산의 차이입니다. 이 세 가지를 본인 상황에 맞게 넣으면 명세서의 숫자가 왜 그렇게 나왔는지, 그리고 내년에는 얼마가 남을지가 또렷해집니다.',
          ],
        },
      ],
      recommendation: '오퍼를 판단할 때는 연봉 총액이 아니라 연말정산 기준 실수령으로 보세요. 연봉 6,000만원의 기준점은 월 4,141,245원입니다. 부양가족, 연금저축 공제, 비과세 항목에 따라 달라지니 본인 조건은 실수령액 계산기로 확인하는 것이 정확합니다.',
      recommendationHeading: '저희의 판단',
      faq: [
        {
          question: '연봉 6,000만원의 월 실수령액은 얼마인가요?',
          answer: '1인 가구·부양가족 없는 표준 조건에서 월 4,141,245원(연 49,694,940원)입니다. 소득세 4,067,950원, 지방소득세 406,790원, 4대보험 5,830,320원을 합친 공제 총액은 10,305,060원으로 부담률은 17.2%입니다.',
        },
        {
          question: '매달 떼이는 세금과 연말정산 결과가 왜 다른가요?',
          answer: '월 원천징수는 간이세액표 기준인데, 이 표는 연말정산보다 좁은 공제 항목을 전제로 만들어져 있습니다. 연봉 6,000만원에서는 연 약 11만 7천원을 더 떼는 구조라, 공제 서류를 제대로 제출하면 그만큼 환급으로 돌아오는 경우가 많습니다.',
        },
        {
          question: '2026년 국민연금 보험료율은 몇 %인가요?',
          answer: '9.5%이며 본인부담은 절반인 4.75%입니다. 연금개혁에 따라 2025년 9%에서 인상됐고, 2033년 13%까지 매년 0.5%포인트씩 오를 예정입니다. 기준소득월액 상한은 2026년 하반기 659만원입니다.',
        },
        {
          question: '근로소득세액공제는 얼마나 받나요?',
          answer: '연봉 6,000만원이면 계산상 167만원을 넘지만, 총급여 3,300만원 초과 7,000만원 이하 구간의 한도 때문에 660,000원이 적용됩니다. 연봉이 오르면 한도는 50만원, 20만원 쪽으로 단계적으로 줄어듭니다.',
        },
        {
          question: '4대보험은 한 달에 얼마인가요?',
          answer: '월 보수 500만원 기준으로 국민연금 237,500원, 건강보험 179,750원, 장기요양 23,610원, 고용보험 45,000원으로 총 485,860원입니다. 낸 보험료 전액은 소득공제 대상이라 과세표준을 낮추는 역할도 합니다.',
        },
        {
          question: '서울에서 연봉 6,000만원이면 생활이 여유로운가요?',
          answer: '표준 생활비(월세 120만원 포함 월 255만 5천원)를 쓰고도 월 약 159만원이 남습니다. 주거비를 실수령의 30% 안으로 관리하면 저축과 투자를 병행하기에 충분한 수준입니다.',
        },
      ],
      sources: [
        { name: '국세청: 근로소득공제 (소득세법 제47조)', url: 'https://nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=6435&cntntsId=7871' },
        { name: '국세청: 세율 (소득세법 제55조)', url: 'https://nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=6437&cntntsId=7873' },
        { name: '국세청: 근로소득세액공제 (소득세법 제59조)', url: 'https://nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=6439&cntntsId=7875' },
        { name: '국회예산정책처: 대한민국 사회보험 2026', url: 'https://nabo.go.kr/board/file/down.do?fid=33319376' },
      ],
      sourcesHeading: '출처',
      relatedLinks: [
        { href: '/ko/salary-after-tax', label: '내 실수령액 계산하기' },
        { href: '/cities/seoul', label: '서울 급여와 생활비' },
        { href: '/countries/kr', label: '한국의 세금과 생활비' },
        { href: '/guides/seoul-60m', label: '이 가이드를 영어로 읽기' },
      ],
      seoTitle: '연봉 6,000만원 실수령액 월 4,141,245원｜서울 세금·4대보험·생활비 2026',
      seoDescription: '연봉 6,000만원(서울, 1인 가구)의 실수령액은 연 49,694,940원. 소득세 4,067,950원, 지방소득세 406,790원, 4대보험 5,830,320원의 내역과 월세 120만원 생활비를 빼고 남는 월 약 159만원까지 2026년 공식 기준으로 계산했습니다.',
      status: 'PUBLISHED',
    },
  },
};

export function getLocalizedGuide(guideSlug: string, locale: string): LocalizedGuideContent | null {
  const guideDict = LOCALIZED_GUIDES[guideSlug];
  if (!guideDict) return null;
  return guideDict[locale] || guideDict.en || null;
}
