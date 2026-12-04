/**
 * German Brutto-Netto-Rechner landing page (Gap 2, Phase 1).
 *
 * A single deep German landing page for the "Gehaltsrechner /
 * Brutto-Netto-Rechner" search intent. It explains how the German
 * gross-to-net calculation works and routes readers to the verified
 * German salary-after-tax tool at /de/salary-after-tax. It is the only
 * page of its kind — there are no per-locale copies — so it is promoted
 * to indexable on its own path (/de/gehaltsrechner) while the rest of
 * the /de/ long-form tree stays noindex.
 */

const CTA = (label: string) =>
  `<div class="mt-6"><a class="inline-block px-5 py-3 bg-[#167D75] text-white font-bold rounded-xl hover:bg-[#0D524D] transition-colors" href="/de/salary-after-tax">${label} →</a></div>`;

const H2 = 'mt-10 text-xl font-bold text-[#102A2E]';
const P = 'mt-3 text-slate-700 leading-relaxed';
const CARD = 'p-4 bg-white border border-slate-200 rounded-xl';

export const DE_GEHALTSRECHNER_PAGE = {
  title: 'Brutto-Netto-Rechner: Nettogehalt berechnen',
  description:
    'Mit dem Brutto-Netto-Rechner von LivWorthy berechnest du dein Nettogehalt in wenigen Sekunden: Lohnsteuer, Steuerklasse, Kirchensteuer und Sozialabgaben – Schritt für Schritt erklärt, kostenlos und ohne Anmeldung.',
  body: `
          <h1 class="text-3xl font-extrabold text-[#102A2E]">Brutto-Netto-Rechner: Dein Nettogehalt in wenigen Sekunden</h1>
          <p class="${P}">Du hast ein Jobangebot vor dir – und fragst dich, was von dem genannten Bruttogehalt am Ende wirklich auf deinem Konto landet? Genau dafür ist dieser Rechner da. Du gibst dein Bruttogehalt ein, wählst deine Steuerklasse und sagst, ob du Kirchensteuer zahlst. Der Rechner zeigt dir dann dein Monats- und Jahresnetto und jeden einzelnen Abzug im Detail: Lohnsteuer, Solidaritätszuschlag, Kirchensteuer und die vier Sozialversicherungen. Kostenlos, ohne Anmeldung und ohne dass deine Daten den Browser verlassen müssen, um gespeichert zu werden.</p>
          ${CTA('Jetzt Nettogehalt berechnen')}

          <h2 class="${H2}">So funktioniert die Berechnung – in vier Schritten</h2>
          <p class="${P}"><strong>Schritt 1: Bruttogehalt eingeben.</strong> Trage dein Jahresbrutto ein, so wie es im Arbeitsvertrag steht. Wenn du nur dein Monatsgehalt kennst, rechne es mal zwölf – achte aber darauf, ob ein 13. Gehalt, Weihnachts- oder Urlaubsgeld obendrauf kommt, denn auch das gehört zum Jahresbrutto und verändert das Ergebnis.</p>
          <p class="${P}"><strong>Schritt 2: Steuerklasse wählen.</strong> Die Steuerklasse steht auf deiner Lohnabrechnung und entscheidet, wie viel Lohnsteuer monatlich einbehalten wird. Klasse I ist der Standard für Ledige, Klasse II für Alleinerziehende, die Klassen III bis V für Verheiratete und Klasse VI für einen Zweitjob. Weiter unten erklären wir alle sechs Klassen im Überblick.</p>
          <p class="${P}"><strong>Schritt 3: Kirchensteuer angeben.</strong> Bist du Kirchenmitglied, behält der Arbeitgeber zusätzlich Kirchensteuer ein – 8 % deiner Lohnsteuer in Bayern und Baden-Württemberg, 9 % in allen anderen Bundesländern. Dieser eine Klick verändert das Monatsnetto spürbar, deshalb wird er in vielen groben Schätzungen vergessen.</p>
          <p class="${P}"><strong>Schritt 4: Ergebnis lesen.</strong> Du siehst dein Netto pro Monat und pro Jahr, dazu die komplette Liste der Abzüge. So kannst du direkt vergleichen: Wie viel bleibt nach Miete und Alltag übrig? Reicht das Gehalt für die Stadt, in die du ziehen willst? Genau dafür verlinken wir am Ende dieser Seite zwei durchgerechnete Beispiele aus Berlin und München.</p>

          <h2 class="${H2}">Die Steuerklassen im Überblick</h2>
          <p class="${P}">Deutschland kennt sechs Steuerklassen. Sie steuern nur den monatlichen Lohnsteuer-Einbehalt – die endgültige Steuerlast eines Jahres klärt die Steuererklärung. Trotzdem entscheidet die Klasse darüber, wie sich dein Gehalt Monat für Monat anfühlt:</p>
          <ul class="mt-3 space-y-2 text-slate-700 leading-relaxed list-disc pl-6">
            <li><strong>Klasse I:</strong> Ledige, Geschiedene und Verwitwete ohne Kinder – der Standard für die meisten Singles.</li>
            <li><strong>Klasse II:</strong> Alleinerziehende mit mindestens einem Kind und Entlastungsbetrag.</li>
            <li><strong>Klasse III:</strong> Verheiratete, wenn der Partner Klasse V hat oder nicht arbeitet – hier ist das Monatsnetto am höchsten.</li>
            <li><strong>Klasse IV:</strong> Verheiratete mit ähnlichem Einkommen beider Partner; mit Faktorverfahren auch als IV/IV mit Faktor möglich.</li>
            <li><strong>Klasse V:</strong> Der Gegenpart zu Klasse III – hier ist der monatliche Einbehalt am höchsten.</li>
            <li><strong>Klasse VI:</strong> Für einen zweiten Job parallel zum Hauptjob, ohne Grundfreibetrag im Einbehalt.</li>
          </ul>
          <p class="${P}">Wichtig: Ein Wechsel zwischen III/V und IV/IV verändert über das Jahr gerechnet meist wenig an der Gesamtsteuer – er verteilt sie nur anders über die Monate. Wer III/V wählt, muss in der Regel eine Steuererklärung abgeben und sollte mit einer Nachzahlung rechnen, statt sich über das höhere Monatsnetto zu freuen und das Geld auszugeben.</p>

          <h2 class="${H2}">Diese Abzüge berechnet der Rechner für dich</h2>
          <p class="${P}"><strong>Lohnsteuer.</strong> Der größte Block. Sie wird auf das Jahreseinkommen berechnet und steigt progressiv: Bis zum Grundfreibetrag fällt keine Steuer an, danach wächst der Satz mit jedem Euro, bis zum Spitzensteuersatz. Deshalb sagt die Bruttosumme allein fast nichts darüber aus, was übrig bleibt.</p>
          <p class="${P}"><strong>Solidaritätszuschlag.</strong> Er fällt seit der Reform nur noch bei höheren Steuerlasten an. Die meisten Arbeitnehmer zahlen ihn gar nicht mehr – bei höheren Gehältern kommt er aber wieder ins Spiel und gehört in eine ehrliche Rechnung.</p>
          <p class="${P}"><strong>Kirchensteuer.</strong> Nur für Kirchenmitglieder: 8 % der Lohnsteuer in Bayern und Baden-Württemberg, 9 % im Rest der Republik. Sie wird wie die Lohnsteuer direkt vom Arbeitgeber einbehalten.</p>
          <p class="${P}"><strong>Sozialabgaben.</strong> Renten-, Kranken-, Pflege- und Arbeitslosenversicherung werden prozentual vom Brutto berechnet, Kranken- und Pflegeversicherung nur bis zur Beitragsbemessungsgrenze. Was du auf der Abrechnung siehst, ist nur dein Arbeitnehmeranteil – dein Arbeitgeber zahlt zusätzlich ungefähr denselben Betrag, ohne dass er dein Netto schmälert.</p>

          <h2 class="${H2}">Häufige Fehler beim Schätzen des Nettogehalts</h2>
          <p class="${P}"><strong>Fehler 1: Einfach einen Prozentsatz raten.</strong> „Vom Brutto bleiben ungefähr 60 %" stimmt nur für bestimmte Einkommen und Steuerklassen. Bei einem anderen Gehalt oder mit Kirchensteuer liegst du mit der Faustformel schnell mehrere hundert Euro im Monat daneben.</p>
          <p class="${P}"><strong>Fehler 2: Die falsche Steuerklasse annehmen.</strong> Wer als Verheirateter mit Klasse III rechnet, aber in Klasse IV ist, überschätzt sein Netto deutlich. Ein Blick auf die letzte Lohnabrechnung schafft Klarheit – die Klasse steht dort schwarz auf weiß.</p>
          <p class="${P}"><strong>Fehler 3: Die Kirchensteuer vergessen.</strong> Sie steht in kaum einer Faustformel, kostet Kirchenmitglieder aber Monat für Monat einen spürbaren Betrag. Umgekehrt rechnen manche mit Kirchensteuer, obwohl sie längst ausgetreten sind – auch das verzerrt den Vergleich.</p>
          <p class="${P}"><strong>Fehler 4: Einmalzahlungen übersehen.</strong> Weihnachtsgeld, Boni und ein 13. Gehalt erhöhen das Jahresbrutto und damit die Steuerlast. Wer nur das Monatsgehalt mal zwölf rechnet, unterschätzt sowohl das Brutto als auch die Abzüge.</p>
          <p class="${P}"><strong>Fehler 5: Netto mit Netto vergleichen – in verschiedenen Städten.</strong> Dasselbe Nettogehalt ist in München wegen der Mieten deutlich weniger wert als in Berlin oder Leipzig. Ein Gehaltsvergleich ist erst dann ehrlich, wenn du Miete und Lebenshaltungskosten der Zielstadt dagegen rechnest.</p>

          <h2 class="${H2}">Für wen sich der Gehaltsrechner besonders lohnt</h2>
          <p class="${P}">Vor einer <strong>Gehaltsverhandlung</strong> zeigt dir der Rechner, was eine Bruttoerhöhung netto wirklich bringt – wegen der Progression ist es weniger, als die meisten erwarten, und genau das solltest du wissen, bevor du verhandelst. Bei einem <strong>Jobwechsel</strong> vergleichst du Angebote auf Nettobasis statt auf Bruttobasis. Vor einem <strong>Umzug</strong> prüfst du, ob das höhere Gehalt der teureren Stadt die höhere Miete wirklich ausgleicht. Und wenn du ein konkretes Angebot prüfst, rechnest du am besten gleich weiter: In unseren durchgerechneten Beispielen siehst du, was von <a class="text-teal-800 font-semibold hover:underline" href="/de/guides/berlin-80k">80.000 € in Berlin</a> und von <a class="text-teal-800 font-semibold hover:underline" href="/de/guides/munich-90k">90.000 € in München</a> nach allen Abzügen und Kosten übrig bleibt.</p>

          <h2 class="${H2}">Häufige Fragen</h2>
          <div class="mt-4 space-y-3">
            <div class="${CARD}">
              <h3 class="font-bold text-sm text-slate-900">Ist der Brutto-Netto-Rechner kostenlos?</h3>
              <p class="text-xs text-slate-600 mt-1">Ja. Der Rechner ist kostenlos und ohne Anmeldung nutzbar. Du gibst deine Werte ein und bekommst sofort dein Ergebnis mit allen Abzügen im Detail.</p>
            </div>
            <div class="${CARD}">
              <h3 class="font-bold text-sm text-slate-900">Wie genau ist das Ergebnis?</h3>
              <p class="text-xs text-slate-600 mt-1">Der Rechner arbeitet mit den gesetzlichen Regeln für Lohnsteuer und Sozialabgaben und bildet den Standardfall ab: Steuerklasse, Kirchensteuer und die Beitragsbemessungsgrenzen sind berücksichtigt. Individuelle Besonderheiten wie Freibeträge, eine private Krankenversicherung oder vermögenswirksame Leistungen können deine persönliche Abrechnung zusätzlich verändern.</p>
            </div>
            <div class="${CARD}">
              <h3 class="font-bold text-sm text-slate-900">Gebe ich mein Monats- oder Jahresgehalt ein?</h3>
              <p class="text-xs text-slate-600 mt-1">Am sichersten ist das Jahresbrutto aus deinem Arbeitsvertrag, inklusive fester Einmalzahlungen wie einem 13. Gehalt. Die Lohnsteuer wird in Deutschland auf das Jahreseinkommen berechnet – mit dem Jahreswert vermeidest du Rundungsfehler.</p>
            </div>
            <div class="${CARD}">
              <h3 class="font-bold text-sm text-slate-900">Warum ist mein Netto niedriger als erwartet?</h3>
              <p class="text-xs text-slate-600 mt-1">Meist liegt es an einer von drei Stellen: der Steuerklasse, der Kirchensteuer oder daran, dass die Sozialabgaben bei mittleren Einkommen prozentual voll durchschlagen. Prüfe die drei Punkte in dieser Reihenfolge – fast immer findest du dort die Erklärung.</p>
            </div>
          </div>

          <h2 class="${H2}">Bereit? Rechne dein Gehalt durch</h2>
          <p class="${P}">Ein Jobangebot, eine Verhandlung, ein Umzug – in allen drei Fällen ist die wichtigste Zahl nicht das Brutto auf dem Papier, sondern das Netto auf deinem Konto, nach Miete und Alltag. Rechne es jetzt für deine Situation durch:</p>
          ${CTA('Zum Brutto-Netto-Rechner')}
  `,
};
