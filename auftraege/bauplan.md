# Bauplan: Tafelbilder für die Regelgrundschule (Klasse 1–4, NRW)

Stand: 18.12.2026 · Grundlage: Repo `mrcsndmnn/tafelbilder` (Stand 16.12.2026), Lehrpläne für die Primarstufe NRW (2021), ergänzende Quellen (siehe Anhang C)

## So nutzt du diesen Bauplan

Dieser Bauplan beschreibt ein **neues, eigenständiges Projekt** „Tafelbilder Grundschule“. Es übernimmt die bewährte Technik aus dem Förderschul-Repo (statische Seiten, kein Server, Lehrkraftmenü, Übungsrunde, Aufgaben-Pakete, Druck-Generatoren), richtet aber Inhalte, Gestaltung und Einstellungen auf Kinder einer Regelgrundschule in Klasse 1 bis 4 aus.

1. Neues Repo anlegen (Vorschlag: `tafelbilder-grundschule`), dieses Dokument dort als `auftraege/bauplan.md` ablegen, dazu `grafiken.md` und `grafiken-zuordnung.json` nach `auftraege/`.
2. In Claude Code im neuen Repo schreiben: *„Lies auftraege/bauplan.md und setze Phase 0 um. Übernimm die genannten Bausteine aus dem Repo mrcsndmnn/tafelbilder. Zeig mir danach die Startseite und ein Beispiel-Tafelbild.“*
3. Danach Phase für Phase weiter. Nach jeder Phase im Browser bei 1600 × 900 und auf der echten Tafel prüfen, Rückmeldungen direkt an Claude Code geben.
4. Für jede Inhaltsphase (ab Phase 2) soll Claude Code zuerst je Tafelbild einen kurzen Steckbrief schreiben (Abschnitt 7.2) und erst nach deiner Freigabe bauen. So bleibt die Didaktik in deiner Hand.

| Phase | Inhalt | Ergebnis |
| --- | --- | --- |
| 0 | Repo-Grundgerüst, Kern-Bausteine übernehmen und aufräumen, Regeln, Lehrplan-Datei | lauffähige Startseite, `kern/`, `GESTALTUNG.md`, `lehrplan/`, Tests |
| 1 | Klassenstufen-System (Klasse + Niveau), Katalog statt fest verdrahteter Startseite | jedes Tafelbild per Menü und Link auf Klasse 1–4 einstellbar |
| 2 | Mathematik: Zahlen und Operationen (Kern über alle Klassen) | 12 Tafelbilder, Rechenblatt-Generator |
| 3 | Deutsch: Lesen, Rechtschreiben, Sprache untersuchen (Kern) | 10 Tafelbilder, Wort- und Lese-Generator |
| 4 | Sachunterricht: Baukasten-Motoren und vier Pilotthemen | 6 Motoren, 4 Themen |
| 5 | Mathematik: Raum und Form, Größen und Messen, Daten und Zufall | 12 Tafelbilder, 3 Generatoren |
| 6 | Weitere Themen Deutsch und SU, Klassen-Werkzeuge, Lehrplan-Kompass | Ausbau |
| 7 | Optional: Englisch (Klasse 3/4), Förderprofil „Fokus“ für inklusive Klassen | Ausbau |

Die Phasen 2–5 sind unabhängig voneinander und können in beliebiger Reihenfolge laufen, sobald Phase 0 und 1 fertig sind.

---

## 1. Befund: Was das bestehende Repo kann

### 1.1 Was übernommen wird (bewährt)

| Baustein | Wo heute | Bewertung |
| --- | --- | --- |
| Statische Seiten auf GitHub Pages, kein Server, `noindex` | ganzes Repo | übernehmen. Datenschutzfreundlich, ohne Build lauffähig. |
| Bühne 1600 × 900, skaliert auf jede Tafel | `mathe/zahlenraum-1000/gemeinsam/tafel.js` (`T.buehne`) | übernehmen, in `kern/` verschieben |
| Lehrkraftmenü (Zahnrad, Schublade rechts) | `gemeinsam/lehrkraftmenue.js/.css` | übernehmen, um Bereich „Klasse“ erweitern |
| Kinderknöpfe unten rechts, Rückmeldung unter der Aufgabe | `T.kinderknoepfe` | übernehmen |
| Übungsrunde (Tafelbilder im iframe, Ergebnis „richtig/mit Hilfe/offen“, nie „falsch“) | `gemeinsam/uebungsrunde/` | übernehmen, um Parameter `klasse` erweitern |
| Aufgaben-Pakete per QR-Code für iPads, Einsammeln per Kamera | `gemeinsam/paket/`, `p/` | übernehmen, Paketformat v2 mit Klasse |
| `thema.json` je Thema (id, titel, svg, runde, niveaus, dauerSek, pruefung) | je Themenordner | übernehmen und erweitern (Abschnitt 4.3) |
| Druck/PDF lokal (jsPDF, html2canvas), QR-Bibliotheken lokal | `gemeinsam/lib/`, `vertretung/gemeinsam/druck.js` | übernehmen |
| Silbenschrift-Editor mit Trennmustern | `uebergreifend/silbenschrift/` | übernehmen, im Unterricht optional statt Standard |
| Schrift Andika lokal (kein Google Fonts) | `fonts/` | übernehmen; die Schriftdateien fehlen im Repo noch (nur `LIESMICH.txt`) |
| Bildquellen in `QUELLEN.md` je Bilderordner | `su/*/gemeinsam/bilder/` | Verfahren übernehmen |
| Arbeitsweise „erst Prüfbericht, dann Freigabe“ | `auftraege/` | übernehmen (Steckbrief vor dem Bau) |

### 1.2 Was im neuen Repo besser gemacht wird

| Befund | Folge | Lösung im Bauplan |
| --- | --- | --- |
| Der gemeinsame Baustein `tafel.js` liegt in `mathe/zahlenraum-1000/gemeinsam/` und wird von rund 40 Seiten aller Fächer geladen. | Ordnerstruktur täuscht, Änderungen am Thema „Zahlenraum 1000“ treffen alle. | Alles Gemeinsame in `kern/`. |
| `su/hygiene/gemeinsam/tafel.js` und `su/pilze/gemeinsam/tafel.js` sind fast gleiche Kopien (je ca. 370 Zeilen). | Fehler müssen dreimal behoben werden. | Ein Kern, Themen liefern nur Inhalte. |
| Die Startseite führt alle Einträge noch einmal fest im HTML (`EINTRAEGE` in `index.html`, 54 KB), zusätzlich zu `thema.json` und `gemeinsam/paket/themen.json`. | Drei Stellen pflegen; Einträge laufen auseinander. | Ein Katalog `katalog.json`, Startseite, Paket-Bauer und Übungsrunde lesen nur daraus. |
| Klassen sind Beschriftungen („SEP 1“, „Klasse 3“), Schwierigkeit nur Stufe 1–3. Zahlenraum 100 und 1000 sind getrennte Ordner mit Präfix-Trick (`TAFEL_PREFIX`). | Für vier Klassenstufen müsste jedes Tafelbild viermal kopiert werden. | Klasse (1–4) und Niveau (1–3) als zwei getrennte Einstellungen, Klassenprofile als Daten (Abschnitt 4). |
| Inhalte (Wörter, Sätze, Zahlenbereiche) stecken im Code der Seiten. | Lehrkräfte können nichts ergänzen, ohne Code anzufassen. | Inhalte in `inhalte/*.json`; eigene Wortlisten über das Menü (lokal gespeichert). |
| Kein Lehrplanbezug in den Daten. | Man sieht nicht, was abgedeckt ist und was fehlt. | Lehrplan als Datei mit IDs, jedes Tafelbild verweist darauf, Seite „Lehrplan-Kompass“. |
| Keine automatischen Tests (nur `gemeinsam/uebungsrunde/test/platzhalter`). | Bei 150+ Seiten fallen Fehler erst im Unterricht auf. | Rauchtests mit Playwright, Prüfung der Daten, GitHub Action. |
| Gestaltungsregeln R1–R10 sind für Förderschule Sprache geschrieben (z. B. höchstens zwei Knöpfe, eine Darstellung, wenig Text). | Für Klasse 3/4 einer Regelschule zu eng: Der Lehrplan verlangt Darstellungswechsel, Vergleichen von Rechenwegen, Begründen. | Regeln je Klassenstufe abgestuft (Abschnitt 3); die strengen Regeln bleiben als Profil „Fokus“ erhalten. |

---

## 2. Befund: Was der Lehrplan verlangt (Auszug für die Planung)

Der Lehrplan weist Kompetenzerwartungen **am Ende der Schuleingangsphase (Klasse 2)** und **am Ende der Klasse 4** aus. Die Verteilung auf Klasse 1 und 2 bzw. 3 und 4 legt die Schule in ihrem schulinternen Lehrplan fest. Der Bauplan nutzt deshalb eine **Vorschlagsverteilung** (Abschnitt 4.2), die über eine Datei anpassbar ist.

### 2.1 Mathematik

Prozessbezogene Kompetenzen (in jedem Tafelbild mitdenken): Problemlösen, Modellieren, Kommunizieren, Argumentieren, Darstellen. Ausdrücklich genannt sind u. a. „Kraft der 5, Kraft der 10, Darstellung von Kernaufgaben“, „Mathekonferenzen“, „Forscherfragen“, „digitale Mathematikwerkzeuge“, „Darstellung in eine andere übertragen“.

| Bereich / Schwerpunkt | Ende Klasse 2 | Ende Klasse 4 |
| --- | --- | --- |
| Zahlverständnis | ZR 100: zählen, darstellen (Bündeln, Stellenwert), Darstellungswechsel, ordnen, vergleichen, Beziehungen (Vorgänger, Hälfte, um x größer) | ZR 1.000.000; **Dezimal- ↔ Binärsystem** |
| Operationsverständnis | Situationen ↔ Aufgaben für alle vier Operationen, Darstellungswechsel, Rechengesetze an Beispielen, Begriffe plus/minus/mal/geteilt | Fachbegriffe Summe, Differenz, Produkt, Quotient |
| Schnelles Kopfrechnen | strukturierte Anzahlen, Zerlegen bis 10, Ergänzen, Zehnerzahlen, Verdoppeln/Halbieren, 1+1 automatisiert, Kernaufgaben 1·1 | ganzes 1·1 automatisiert mit Umkehraufgaben |
| Zahlenrechnen | +/− bis 100 halbschriftlich, Nachbarzahlen, Rechenwege beschreiben | alle vier Grundrechenarten halbschriftlich, Distributiv- und Konstanzgesetz, Rechenwege bewerten |
| Ziffernrechnen | – | schriftliche Addition, Subtraktion, Multiplikation sicher; Division durch einstellige Divisoren erläutern (mit Rest) |
| Überschlagen | Größenordnung bis 100 | runden, überschlagen bis 1.000.000, Plausibilität |
| Flexibles Rechnen | Strategie wählen (stellenweise, schrittweise, Hilfsaufgabe) | Strategie oder Normalverfahren wählen |
| Raum und Form | Lagebeziehungen, Wege; Grundformen; Muster; Würfel, Quader, Kugel; Würfelgebäude nach Plan; Achsensymmetrie erkennen; zeichnen mit Lineal/Gitter | Wegepläne, Kippbewegungen; Sechseck, Parallelogramm, rechter Winkel, parallel; Fläche und Umfang; Vergrößern; Pyramide, Zylinder, Würfelnetze, Rauminhalt; Spiegelbilder zeichnen; Zirkel, Geodreieck |
| Größen und Messen | Längen messen; Stützpunkte 1 cm, 1 m, 1 €; Uhr (volle, halbe, Viertel); ct, €, cm, m, Zeitspannen; rechnen mit ganzen Maßzahlen | Gewichte, Rauminhalte, **Datenmengen (Byte, kB, MB)**; Stützpunkte 1 g … 1 km; mm, km, s, g, kg, t, ml, l; ¼ ½ ¾; Dezimalzahlen bei Größen |
| Sachsituationen | Rechengeschichten, Bildsachaufgaben, Skizzen, Geschichten zu Gleichungen | Tabellen, Skizzen, Diagramme; Näherung oder genau?; Sachaufgaben zu Modellen erfinden |
| Daten und Wahrscheinlichkeit | (über beide Stufen) Daten erheben, Diagramme und Tabellen, Kalender lesen, Kombinatorik, sicher/(un)wahrscheinlich/(un)möglich | dazu digitale Werkzeuge |

### 2.2 Deutsch

| Bereich | Schwerpunkte mit Bezug zu Tafelbildern |
| --- | --- |
| Sprechen und Zuhören | Gesprächsregeln, Gefühle mit Symbolen beschreiben (Kl. 1/2), erzählen und nacherzählen mit Bildern, Hörstrategien (Hörauftrag, Notizen, W-Fragen), szenisches Spiel, präsentieren |
| Schreiben | Druckschrift (Kl. 1/2), verbundene Handschrift (bis Kl. 4), digital schreiben; Ideen finden, planen, schreiben, überarbeiten (Schreibkonferenz, Kriterien); **Lautprinzip sicher (Kl. 2)**; Rechtschreibstrategien: **silbierendes Sprechen, Verlängern, Ableiten, Wörter zerlegen, Nachschlagen, Merken**; Rechtschreibwortschatz = Grundwortschatz + individueller Wortschatz; Wörterbuch nach Alphabet (Kl. 2), Zweifelsfälle klären (Kl. 4) |
| Lesen | Morpheme und Silben auf einen Blick, Sichtwortschatz; Einzelinformation, lokale und globale Kohärenz; Lesestrategien vor/während/nach dem Lesen; Sach- vs. literarische Texte; Tabellen und Text-Bild-Kombinationen; Kindersuchmaschinen, Internet als öffentliche Kommunikation, Qualität von Quellen |
| Sprache untersuchen | Buchstabe/Silbe/Wort/Satz; Wortarten (Nomen, Verben, Adjektive, Artikel, Pronomen); Satzarten, Satzzeichen, wörtliche Rede; Satzglieder, Subjekt, Prädikat, Orts- und Zeitangabe; Umstell-, Ersatz-, Ergänzungs-, Weglassprobe (Kl. 4); Wortbildung (Zusammensetzung, Ableitung); Wortfamilie, Wortfeld; Zeitformen; Vergleichsstufen; Sprachen vergleichen, Fremdwörter, Alltags- vs. Bildungssprache |

Der Lehrplan enthält am Ende eine Liste „Unterrichtsrelevante Begriffe“. Sie wird in `lehrplan/begriffe.json` übernommen; Tafelbilder nutzen nur diese Fachwörter.

**Grundwortschatz NRW:** 533 Wörter (422 Nachdenkwörter, 111 Merkwörter), dazu 200–300 individuelle Wörter je Schule/Klasse. Die Website grundwortschatz.nrw.de filtert nach Rechtschreibphänomenen und gibt Wortkarten aus; für 145 Nomen gibt es Bilder, die Lehrkräfte in NRW kostenlos erhalten. Eine Lizenz zur Weitergabe auf einer öffentlichen Seite ist dort nicht genannt (siehe Abschnitt 8, offene Punkte).

### 2.3 Sachunterricht

Fünf Perspektiven mit Kompetenzerwartungen Ende Kl. 2 / Ende Kl. 4 (Auswahl, die sich für Tafelbilder eignet):

- **Demokratie und Gesellschaft**: Klassenregeln, Abstimmungen und Mehrheiten (Kl. 2); Kommune (Rathaus, Polizei, Verkehrsbetriebe), Wahlen, Kinderrechte, (Cyber-)Mobbing, **Codierung vs. Verschlüsselung, Schutz persönlicher Daten** (Kl. 4); Bedürfnisse/Wünsche, Werbung, Taschengeld; Medien bewerten; Leben in Vielfalt, Feste und Bräuche.
- **Körper und Gesundheit**: Körperpflege, Zahnpflege, Ernährung, Bewegung, Schlaf; Körperteile, Sinne, Grenzen achten (Kl. 2); Blutkreislauf, Verdauung, Pubertät, Entstehung des Lebens, Prävention (Kl. 4).
- **Natur und Umwelt**: Tiere und Pflanzen in Lebensräumen, Pflanzenteile und Entwicklung (Kl. 2); Angepasstheit (u. a. Wald), Einfluss des Menschen, Umweltschutz (Kl. 4); Materialien ordnen, Stoffeigenschaften, Magnetismus (Kl. 2); Stoffkreisläufe, Lösen, Verbrennung und Löschen (Kl. 4); Energie im Alltag (Kl. 2); **einfache Stromkreise**, Sicherheitsregeln, endliche/erneuerbare Energieträger (Kl. 4).
- **Raum und Mobilität**: subjektive Karten, einfache Pläne, Stadt/Land (Kl. 2); Karten, Kompass, Sonnenstand, Modelle, NRW–Deutschland–Europa–Welt (Kl. 4); Verkehrsregeln und -zeichen, Fahrrad, ÖPNV.
- **Technik, digitale Technologie und Arbeit**: rollende Fahrzeuge, Modellzeichnungen, Werkzeuge, Berufe (Kl. 2); Stabilität, **EVA-Prinzip, eine Sequenz programmieren** (Kl. 4), Geräte untersuchen.
- **Zeit und Wandel**: Jahreszeiten, Uhrzeit, Kalender, eigene Zeitleiste, früher–heute–morgen (Kl. 2); historische Zeitleiste, Jahrhundert/Jahrtausend, Steinzeit, Fakt und Fiktion (Kl. 4).

### 2.4 Englisch

Kompetenzerwartungen nur am Ende von Klasse 4 (Niveau A1): Hör-/Sehverstehen mit visueller Unterstützung, classroom language, Wortschatz zu Themen der Lebenswelt (animals, shopping, all about me …), Schreiben mit Satzbausteinen, einfache Grammatik implizit. Darum nur als optionale Phase 7.

---

## 3. Gestaltungsregeln für die Regelgrundschule

Die Regeln R1–R10 aus dem Förderschul-Repo bleiben die Grundlage. Sie werden **nach Klassenstufe abgestuft**, weil der Lehrplan in Klasse 3/4 ausdrücklich Darstellungswechsel, Vergleichen und Begründen verlangt. Claude Code legt diese Fassung als `GESTALTUNG.md` an.

| Nr. | Regel | Klasse 1/2 | Klasse 3/4 |
| --- | --- | --- | --- |
| G1 | Kinderansicht und Lehrkraftmenü trennen (wie R1) | höchstens 2 Kinderknöpfe + Zahnrad | höchstens 3 Kinderknöpfe + Zahnrad |
| G2 | Ein Lernfokus pro Bildschirm | eine Aufgabe, eine Darstellung | eine Aufgabe; **bis zu zwei verknüpfte Darstellungen**, wenn der Darstellungswechsel das Lernziel ist (z. B. Punktefeld und Malaufgabe). Verknüpfung durch gemeinsames Hervorheben. |
| G3 | Blickpunkt in der Mitte, groß | Zahlen ≥ 96 px, Wörter ≥ 72 px | Zahlen ≥ 72 px, Wörter ≥ 56 px |
| G4 | Farbe hat genau eine Bedeutung (wie R4) | Stellenwertfarben einheitlich und im Menü umstellbar (Schulen nutzen unterschiedliche Konventionen); Wortartfarben ebenfalls einheitlich und umstellbar | gleich |
| G5 | Ansprechend, aber nicht überladen | Einheitlich illustrierte Bilder im Kinderbuch-Stil (Figuren Mia, Ben, Emre, Lina; Bildkarten; Szenen) sind ausdrücklich erwünscht, wenn sie zur Aufgabe gehören. Keine Muster, Papiereffekte oder Zierrahmen. | gleich; realistische Sachsituationen sind Inhalt (Modellieren) |
| G6 | Hilfen erst auf Anfrage (wie R6) | gleich | gleich |
| G7 | Immer gleicher Aufbau (wie R7) | gleich | gleich |
| G8 | Schrittweise statt gleichzeitig (wie R8) | gleich | dazu Knopf „Alles zeigen“ im Menü für die Sicherung |
| G9 | Viel weiße Fläche | ≥ 40 % frei | ≥ 30 % frei |
| G10 | Wenig Text; Arbeitsauftrag mit Symbol | ein Symbol + eine Zeile, Vorlesen möglich | bis zu zwei Zeilen, Fachbegriffe aus `lehrplan/begriffe.json` |
| G11 | Jedes Thema hat einen Denk-Anlass | „Was fällt dir auf?“ | „Stimmt das? Begründe.“ / „Vergleiche die Wege.“ |
| G12 | Profil „Fokus“ | Im Menü einschaltbar: Es gelten dann die strengen Förderschul-Regeln R1–R10 (z. B. für Kinder mit Unterstützungsbedarf in inklusiven Klassen). | gleich |

**Einheitliche Arbeitsauftrags-Symbole** (G10): lesen, schreiben, rechnen, legen, zeichnen, sprechen, zuhören, mit Partner, in der Gruppe, begründen. Als Bilder aus Bilderbogen 2 in `kern/symbole/` (eigene Canva-Grafiken, keine Verlagssymbole), eingebunden mit `T.auftrag(text, symbol)`; dort liegen auch die Symbole für Sozialformen, Regeln, Rechtschreibstrategien, Fächer und Tagesplan (Liste in `GESTALTUNG.md`).

Prüfliste und Sonderfälle (Druckvorlagen, Lehrkraft-Werkzeuge) wie in der bisherigen `GESTALTUNG.md`, mit den Grenzwerten aus der Tabelle.

---

## 4. Klassenstufen: ein Tafelbild oder vier?

### 4.1 Entscheidungsregel

Ein Tafelbild wird **über Einstellungen an Klassen angepasst**, wenn sich nur Zahlenraum, Wortmaterial, Tempo oder Umfang ändern und Darstellung und Grundvorstellung gleich bleiben (Spiralcurriculum).

Ein **eigenes Tafelbild je Klasse** gibt es, wenn sich die Darstellung oder der Begriff ändert, also wenn ein Kind der einen Klasse mit der Darstellung der anderen nichts anfangen könnte. Beispiele: Zwanzigerfeld (Kl. 1) vs. Tausenderbuch (Kl. 3); Anlauttabelle (Kl. 1) vs. Ableiten (Kl. 3/4); halbschriftliches Rechnen vs. schriftliches Normalverfahren.

In den Katalog-Tabellen (Abschnitt 6) steht deshalb je Tafelbild: **K** = eines für mehrere Klassen (über Einstellung), **E** = eigenes Tafelbild für diese Klasse.

### 4.2 Klassenprofile (Vorschlagsverteilung)

Datei `einstellungen/klassenprofile.json`. Die Schule kann die Werte ändern, ohne Code anzufassen. Die Verteilung folgt den Kompetenzerwartungen und der üblichen Abfolge, wie sie z. B. PIKAS (DZLM, NRW) je Klasse vorschlägt.

| Merkmal | Klasse 1 | Klasse 2 | Klasse 3 | Klasse 4 |
| --- | --- | --- | --- | --- |
| Zahlenraum | 20 | 100 | 1.000 | 1.000.000 |
| Rechnen | +/− bis 20, Zerlegen, 1+1 | +/− bis 100 halbschriftlich, Einführung · und :, Kernaufgaben 1·1 | halbschriftlich alle vier, 1·1 automatisieren, schriftl. + und − | schriftl. · und :, Überschlag, flexibles Rechnen |
| Darstellungsmittel | Zehnerfeld, Zwanzigerfeld, Zwanzigerreihe, Rechenschiffchen, Zahlenstrahl bis 20 | Hunderterfeld, Hundertertafel, Rechenstrich, Punktefeld (1·1) | Tausenderbuch/-feld, Stellenwerttafel bis H, Rechenstrich, Malkreuz | Stellenwerttafel bis M, Zahlenstrahl-Ausschnitte, Malkreuz |
| Geld | Cent bis 1 € / Euro bis 20 € | bis 100 € | Kommaschreibweise | Kommaschreibweise, Überschlag |
| Uhr | volle, halbe Stunde | Viertel, Dreiviertel, 5-Minuten | Minuten, Zeitspannen | Sekunden, Zeitspannen über Tage |
| Lesen | Laute, Silben, Sichtwörter | Wörter, kurze Sätze | Sätze, kurze Texte | Texte, Sachtexte, Tabellen |
| Schrift | Druckschrift | Druckschrift, Beginn verbundene Schrift | verbundene Schrift | verbundene Schrift |
| Grundwortschatz | Auswahl Kl. 1/2 | Auswahl Kl. 1/2 | Auswahl Kl. 3/4 | Auswahl Kl. 3/4 |

Dazu das **Niveau 1–3** innerhalb jeder Klasse (Differenzierung: Basis, Standard, Experte). Klasse und Niveau sind zwei getrennte Einstellungen.

### 4.3 Technik der Klassenstufen

- Jedes Tafelbild liest beim Start: `?k=<1–4>&n=<1–3>` aus dem Link, sonst die zuletzt gewählte Klasse der Lehrkraft (localStorage, mit try/catch), sonst die erste Klasse des Tafelbilds.
- Lehrkraftmenü bekommt oben einen neuen Bereich **„Klasse“** (Knöpfe 1–4, nur die erlaubten) und darunter **„Niveau“** (●, ●●, ●●●). Ein Wechsel startet eine neue Aufgabe.
- Auf der Startseite eine **globale Klassenwahl** („Ich unterrichte heute Klasse 3“). Sie filtert die Startseite und setzt `k` in allen Links.
- `thema.json` je Tafelbild erweitert:

```json
{
  "id": "rechenstrich",
  "titel": "Rechenstrich",
  "pfad": "rechenstrich/",
  "art": "tafelbild",
  "klassen": [2, 3, 4],
  "lehrplan": ["M.ZO.ZR.2.1", "M.ZO.ZR.4.1", "M.ZO.FR.2.1", "M.P.DA.4.2"],
  "profil": {
    "2": { "zahlenraum": 100, "operationen": ["+", "-"] },
    "3": { "zahlenraum": 1000, "operationen": ["+", "-"] },
    "4": { "zahlenraum": 1000000, "operationen": ["+", "-"] }
  },
  "niveaus": [1, 2, 3],
  "runde": true,
  "pruefung": "auto",
  "dauerSek": 40,
  "svg": "<path d=\"M4 26 H40\"/>"
}
```

- `kern/klasse.js` liefert `K.klasse`, `K.niveau`, `K.profil` (zusammengeführt aus `klassenprofile.json` und dem `profil` des Tafelbilds) und `K.wechsel(fn)`.
- Übungsrunde und Aufgaben-Pakete: Paketformat `v: 2`, jede Aufgabe `[themenpfad, id, klasse, niveau, anzahl]`. Pakete mit `v: 1` werden weiter gelesen (Klasse = erste erlaubte).

---

## 5. Architektur des neuen Repos

```
/
├─ index.html                 Startseite (liest katalog.json)
├─ katalog.json               Liste aller Themenpfade (einzige Pflegestelle)
├─ CLAUDE.md  GESTALTUNG.md  README.md
├─ kern/                      gemeinsame Bausteine (aus altem Repo übernommen, aufgeräumt)
│   ├─ buehne.js/.css         Bühne 1600×900, Skalierung, Kinderknöpfe, Rückmeldung
│   ├─ menue.js/.css          Lehrkraftmenü inkl. Klasse/Niveau/Fokus
│   ├─ klasse.js              Klassen und Niveaus, Profile
│   ├─ speicher.js            localStorage/sessionStorage mit try/catch, Präfix je Tafelbild
│   ├─ zufall.js              Zufall mit Startwert (seed) für wiederholbare Aufgaben und Generatoren
│   ├─ darstellungen/         wiederverwendbare Bausteine: zehnerfeld, zwanzigerfeld, hunderterfeld,
│   │                         punktefeld, stellenwerttafel, zahlenstrahl, rechenstrich, malkreuz,
│   │                         geldbild, uhr, waage, lineal, gitter, wuerfelgebaeude
│   ├─ sprache/               silben.js, wortarten.js, vorlesen.js (Web Speech API, nur lokal)
│   ├─ runde/                 Übungsrunde (aus gemeinsam/uebungsrunde)
│   ├─ paket/                 Aufgaben-Pakete (aus gemeinsam/paket)
│   ├─ druck/                 Generator-Gerüst: Einstellungen links, Vorschau rechts, PDF, Lösungsblatt
│   ├─ symbole/               Symbole aus Bilderbogen 2 (Aufträge, Sozialformen, Strategien, Tagesplan)
│   └─ lib/                   jsPDF, html2canvas, qrcode, jsQR (+ LIZENZEN.md)
├─ einstellungen/klassenprofile.json
├─ lehrplan/                  lehrplan-nrw.json, begriffe.json, kompass/ (Abdeckungsseite)
├─ inhalte/                   Daten ohne Code: wortlisten/, saetze/, texte/, sachthemen/,
│                             bilder/ (zugeschnittene Canva-Bilder; Bögen vorübergehend in bilder/_boegen/)
├─ mathe/<thema>/<tafelbild>/   je Thema thema.json + index.html der Sammlung
├─ deutsch/<thema>/<tafelbild>/
├─ su/<thema>/<tafelbild>/       nutzen die SU-Motoren (Abschnitt 6.3)
├─ englisch/                  (Phase 7)
├─ generatoren/<name>/        Druck-Generatoren für die Lehrkraft
├─ werkzeuge/<name>/          Klassen-Werkzeuge (Timer, Tagesplan, Abstimmung …)
├─ p/                         Paket-Seite für iPads (kurzer Pfad bleibt)
├─ tests/                     Playwright-Rauchtests, Datenprüfungen
└─ fonts/                     Andika (lokal), ggf. Schulschrift
```

**Verbindliche Vorgaben für Claude Code** (übernommen und ergänzt):

- Kein Server, keine Datenbank, keine fremden Dienste, keine Analyse- oder Zählskripte, keine CDN-Links. Alle Bibliotheken und Schriften liegen im Repo. Einzige Ausnahme: der Spiel-Dienst für W9 Team-Rennen (`spiel/dienst/`) auf dem eigenen Webserver der Lehrkraft.
- Jede Seite: `<meta name="robots" content="noindex, nofollow">`, `lang="de"`.
- Ohne Build-Schritt lauffähig (GitHub Pages). Node wird nur für Tests gebraucht (`package.json` mit `devDependencies`).
- Keine Namen von Kindern speichern. Wo Namen nötig sind (Zufallsauswahl, Gruppen), nur im Arbeitsspeicher des Lehrkraftgeräts oder als Kürzel; Knopf „Alles löschen“.
- Keine Inhalte, Figuren oder Layouts von Schulbuchverlagen nachbauen (z. B. eigene Anlauttabelle mit eigenen Bildern, keine Figuren aus Lehrwerken).
- Bilder: Illustrationen aus Canva-Bilderbögen nach `auftraege/grafiken.md` (einheitlicher Stil, Zuschnitt per Skript), Nachweis in `QUELLEN.md`. Was exakt sein muss (Anzahlen, Maße, Uhr, Geld, Verkehrszeichen, Karten), zeichnet der Code als SVG.
- `prefers-reduced-motion` beachten; alle Bedienelemente per Tastatur erreichbar; Kontrast für Beamer (mindestens 7:1 für Text).
- Jedes Tafelbild: `thema.json`-Eintrag mit `klassen` und `lehrplan`, Lehrkraftmenü, Rundenmodus, wenn sinnvoll.

---

## 6. Katalog der Tafelbilder und Generatoren

Lesart: **Kl.** = Klassen, **Art** = K (eines für mehrere Klassen) oder E (eigenes je Klasse), **LP** = Lehrplanbezug (Kurzform), **alt** = kann aus dem Förderschul-Repo portiert werden. Die Lehrplan-IDs vergibt Claude Code in Phase 0 nach dem Schema in Abschnitt 7.1.

### 6.1 Mathematik

**Zahlen und Operationen (Phase 2)**

| Nr. | Tafelbild | Kl. | Art | Inhalt und Klassenanpassung | LP | alt |
| --- | --- | --- | --- | --- | --- | --- |
| M1 | Blitzblick | 1–4 | K | Strukturierte Anzahl kurz zeigen, Kinder nennen die Zahl. Kl. 1 Zehner-/Zwanzigerfeld (Kraft der 5), Kl. 2 Hunderterfeld, Kl. 3 Tausenderfeld, Kl. 4 Stellenwertkarten. Danach: „Wie hast du gesehen?“ | Zahlverständnis, Kopfrechnen, Darstellen | – |
| M2 | Zahlen darstellen (Darstellungswechsel) | 1–4 | K | Eine Zahl in vier Formen: Material/Bild, Stellenwerttafel, Ziffern, Zahlwort. Kinder ergänzen die fehlende Form. Zahlenraum nach Klasse. | Zahlverständnis | teilw. (`zahlenraum-1000/entdecken`) |
| M3 | Zahlenstrahl | 1–4 | K | Zahlen verorten, Nachbarn, Ausschnitte, Mitte. Kl. 1 bis 20, Kl. 2 bis 100, Kl. 3 bis 1000, Kl. 4 Ausschnitte bis 1 Mio. | Zahlverständnis | ja (`mathe/zahlenstrahl*`) |
| M4 | Hundertertafel / Tausenderbuch | 2–3 | K | Struktur entdecken, Zahlenkreuz, Wege, Zahlendetektiv | Zahlverständnis | ja (`zahlenraum-100/-1000`) |
| M5 | Zahlenhaus und Schüttelbox | 1 | E | Zerlegen bis 10/20, „Wie viele sind versteckt?“, systematisch alle Zerlegungen finden | Kopfrechnen, Problemlösen | – |
| M6 | 1+1-Tafel und Nachbaraufgaben | 1–2 | K | Kernaufgaben (Verdoppeln, +10, Zerlegungen der 10), Tausch-, Nachbar- und Umkehraufgaben farbig verbunden; Kl. 2 als 1−1-Tafel | Kopfrechnen | – |
| M7 | Rechenstrich (halbschriftlich) | 2–4 | K | Strategien schrittweise, stellenweise, Hilfsaufgabe, Ergänzen; Kinder wählen und zeichnen Sprünge. Zahlenraum nach Klasse. | Zahlenrechnen, Flexibles Rechnen | – |
| M8 | Mathekonferenz: Rechenwege vergleichen | 2–4 | K | Zwei bis drei (erfundene) Kinderlösungen nebeneinander; Fragen „Was ist gleich? Was ist anders? Was ist geschickt?“ Lehrkraft kann eigene Lösungen eintippen. | Kommunizieren, Argumentieren | – |
| M9 | Einmaleins am Punktefeld | 2–3 | K | Malaufgabe ↔ Punktefeld ↔ Situation; Kernaufgaben (1·, 2·, 5·, 10·) und Ableiten (7·6 = 5·6 + 2·6) mit Abdeckwinkel | Operationsverständnis, Kopfrechnen | – |
| M10 | Einmaleins-Blitzrunde | 2–4 | K | Automatisieren mit Umkehraufgaben; Kl. 4 auch Zehnereinmaleins (30·7) | Kopfrechnen | teilw. (`vertretung/mathe/einmaleins-rakete`) |
| M11 | Malkreuz | 3–4 | K | Halbschriftliche Multiplikation nach dem Distributivgesetz; Kl. 4 mehrstellig | Zahlenrechnen | – |
| M12 | Teilen: Aufteilen und Verteilen | 2–4 | K | Situation ↔ Divisionsaufgabe; Kl. 3/4 mit Rest und Umkehraufgabe | Operationsverständnis | – |
| M13 | Schriftliche Addition | 3 | E | Schritt für Schritt mit Stellenwertfarben und Übertrag; Kinder erklären jeden Schritt (Satzmuster als Hilfe) | Ziffernrechnen | – |
| M14 | Schriftliche Subtraktion | 3 | E | Verfahren im Menü wählbar (Abziehen mit Entbündeln oder Ergänzen mit Auffüllen), damit es zum Lehrwerk der Schule passt | Ziffernrechnen | – |
| M15 | Schriftliche Multiplikation | 4 | E | mehrstellige Faktoren, Teilprodukte sichtbar | Ziffernrechnen | – |
| M16 | Schriftliche Division | 4 | E | einstelliger Divisor, mit Rest, jeder Schritt erläutert | Ziffernrechnen | – |
| M17 | Runden und Überschlagen | 3–4 | K | Rundungsberg, Zahlenstrahl-Lupe, „genau oder ungefähr?“ | Überschlagen | ja (`mathe/runden`) |
| M18 | Zahlenmauern, Rechendreiecke, Zahlenketten | 1–4 | K | Substanzielle Aufgabenformate: ausrechnen, dann „Was passiert, wenn …?“ (operative Veränderung), Forscherfragen. Zahlenraum nach Klasse. | Argumentieren, Problemlösen | – |
| M19 | Zweiersystem | 4 | E | Zahlen 0–31 mit Lämpchen/Karten (1, 2, 4, 8, 16) darstellen; Brücke zu SU (Codierung) | Zahlverständnis (Binärsystem) | – |
| M20 | Verdoppeln und Halbieren | 1–4 | K | Spiegelbild am Zwanzigerfeld bis zur Hälfte großer Zahlen | Kopfrechnen | teilw. (`geld/doppelt-halb`) |

**Raum und Form (Phase 5)**

| Nr. | Tafelbild | Kl. | Art | Inhalt und Klassenanpassung | alt |
| --- | --- | --- | --- | --- | --- |
| M21 | Wo ist was? Lagebeziehungen und Wege | 1–4 | K | Kl. 1/2 links/rechts/über/unter mit Gegenständen; Kl. 3/4 Wegeplan mit Pfeilen, Brücke zu „Programmieren“ (SU) | teilw. (`wege`) |
| M22 | Geobrett | 1–4 | K | Figuren spannen; Kl. 1/2 Grundformen, Ecken, Seiten; Kl. 3/4 Fläche (Einheitsquadrate), Umfang, rechter Winkel, parallel, Vergrößern | – |
| M23 | Formen-Detektiv | 1–4 | K | Formen sortieren nach Eigenschaften; Kl. 3/4 Sechseck, Achteck, Parallelogramm | – |
| M24 | Symmetrie-Spiegel | 1–4 | K | Kl. 1/2 Achse finden, Klappen; Kl. 3/4 Spiegelbild auf Gitter ergänzen | – |
| M25 | Würfelgebäude und Baupläne | 2–4 | K | Gebäude ↔ Bauplan (Zahlen von oben) ↔ Ansichten; Kl. 4 komplexere Gebäude | – |
| M26 | Würfelnetze und Kippen | 4 | E | Ist das ein Würfelnetz? Welche Fläche liegt nach dem Kippen oben? | – |
| M27 | Körper | 1–4 | K | Kl. 1/2 Würfel, Quader, Kugel; Kl. 3/4 Pyramide, Zylinder, Kegel, Ecken/Kanten/Flächen zählen | – |
| M28 | Muster und Parkette | 1–4 | K | Muster fortsetzen und erfinden; Kl. 3/4 Bandornamente, Parkettierungen | – |

**Größen und Messen (Phase 5)**

| Nr. | Tafelbild | Kl. | Art | Inhalt und Klassenanpassung | alt |
| --- | --- | --- | --- | --- | --- |
| M29 | Geld | 1–4 | K | Münzen und Scheine, Beträge legen, Rückgeld durch Ergänzen; Kl. 3/4 Kommaschreibweise, Überschlag beim Einkauf | ja (`mathe/geld`) |
| M30 | Uhr | 1–4 | K | analog ↔ digital, einstellen; Zeitspannen am Zeitstrahl; Feinheit nach Klasse | teilw. (`vertretung/mathe/uhr-werkstatt`) |
| M31 | Messen mit dem Lineal | 1–4 | K | Lineal auf der Tafel, Strecken messen und zeichnen; Kl. 3/4 mm, Kommaschreibweise, Umwandeln | – |
| M32 | Stützpunkte: Wie groß, wie schwer? | 1–4 | K | Schätzen mit Stützpunkten (1 cm, 1 m; Kl. 3/4 1 g, 1 kg, 1 km, 1 l) | – |
| M33 | Balkenwaage | 3–4 | K | Gewichte vergleichen, g/kg/t, Brüche ¼ ½ ¾ kg | – |
| M34 | Datenmengen | 4 | E | Byte, kB, MB an Alltagsbeispielen (Foto, Lied, Text) ordnen | – |
| M35 | Kalender | 1–4 | K | Wochentage, Monate, Datum, Zeitspannen zählen | – |
| M36 | Sachaufgaben-Werkstatt | 1–4 | K | Kl. 1/2 Bildsachaufgabe und Rechengeschichte; Kl. 3/4: Informationen markieren, Frage finden, Skizze/Tabelle, Antwortsatz, „Reicht ein Überschlag?“; Kapitänsaufgaben als Denk-Anlass | teilw. (`runden/schulfest`) |

**Daten, Häufigkeiten, Wahrscheinlichkeiten (Phase 5)**

| Nr. | Tafelbild | Kl. | Art | Inhalt | alt |
| --- | --- | --- | --- | --- | --- |
| M37 | Klassen-Umfrage live | 1–4 | K | Lehrkraft tippt Striche ein (keine Namen), daraus wächst das Diagramm; Kl. 1/2 Bilddiagramm, Kl. 3/4 Säulendiagramm mit Skala, Tabelle | – |
| M38 | Diagramme lesen | 2–4 | K | Fragen zu Tabellen, Kalendern, Diagrammen; Kl. 4 verbraucherrelevant (Taschengeld, Preise) | – |
| M39 | Wie viele Möglichkeiten? | 1–4 | K | Kombinatorik: Eiskugeln, Anziehen, Zahlen aus Ziffern; systematisch notieren | – |
| M40 | Zufall: sicher, möglich, unmöglich | 2–4 | K | Glücksrad und Würfel; Kl. 3/4 Simulation mit vielen Würfen und Häufigkeitsdiagramm | teilw. (`vertretung/spiele/gluecksrad`) |

**Generatoren Mathematik**

| Nr. | Generator | Kl. | Inhalt |
| --- | --- | --- | --- |
| MG1 | Rechenblätter | 1–4 | Päckchen (auch „Entdeckerpäckchen“ mit Muster), Zahlenmauern, Rechendreiecke, Rechenstrich-Aufgaben, schriftliche Verfahren auf Karo-Raster; drei Niveaus auf einen Klick; Lösungsblatt; Startwert für dieselben Aufgaben | 
| MG2 | Einmaleins-Pässe | 2–4 | Pass je Reihe mit Abhak-Feldern und Lernstandsbogen (Pässe nennt der Lehrplan bei „Sonstige Leistungen“) |
| MG3 | Uhrzeit- und Geldblätter | 1–4 | aus den bisherigen Generatoren, mit Klassenprofil |
| MG4 | Größen umwandeln | 3–4 | Tabellen und Sachaufgaben zu Längen, Gewichten, Rauminhalten |
| MG5 | Geometrie-Blätter | 1–4 | Spiegelbilder auf Gitter, Würfelbaupläne, Geobrett-Vorlagen |
| MG6 | Zahlenstrahl- und Stellenwertblätter | 1–4 | aus den bisherigen Generatoren, mit Klassenprofil |

### 6.2 Deutsch

**Lesen und Schriftspracherwerb (Phase 3)**

| Nr. | Tafelbild | Kl. | Art | Inhalt und Klassenanpassung | alt |
| --- | --- | --- | --- | --- | --- |
| D1 | Anlauttabelle interaktiv | 1 | E | eigene Anlauttabelle mit eigenen Bildern; Laut hören (Vorlesen), Bild antippen, Buchstabe erscheint; Lehrkraft blendet nur schon eingeführte Buchstaben ein | – |
| D2 | Buchstaben-Einführung | 1 | E | Buchstabe des Tages: Schreibbewegung als Animation (Druckschrift), Anlaut-/Inlaut-/Auslaut-Wörter | – |
| D3 | Silben schwingen | 1–2 | K | Wort erscheint, Silbenbögen werden geschwungen, Vokale markiert; Kl. 2 Silben zusammensetzen | ja (`silbenschrift`, `vertretung/spiele/silben`) |
| D4 | Blitzlesen | 1–4 | K | Silben → Sichtwörter → Wortbausteine → Sätze; Anzeigezeit im Menü; Wortlisten aus `inhalte/` oder eigene | ja (`vertretung`) |
| D5 | Lesen und verstehen | 2–4 | K | kurzer Text (eigene Eingabe oder Vorlage) mit Fragen zu Einzelinformation, Zusammenhang, Ganzem; Kl. 3/4 Sinnabschnitte markieren, Überschriften finden | – |
| D6 | Sachtext oder Geschichte? | 2–4 | K | Textausschnitte sortieren; Kl. 4 Funktionen (informieren, werben, argumentieren) | – |
| D7 | Tabelle, Fahrplan, Plan lesen | 3–4 | K | diskontinuierliche Texte, Fragen dazu; Brücke zu M38 und SU (ÖPNV) | – |
| D8 | Kindersuchmaschine und Quellen prüfen | 3–4 | K | nachgebaute, ausgedachte Trefferliste (keine echte Suche): Welche Quelle passt, welche ist Werbung, wer hat das geschrieben? | – |

**Rechtschreiben (Phase 3)**

| Nr. | Tafelbild | Kl. | Art | Inhalt und Klassenanpassung | alt |
| --- | --- | --- | --- | --- | --- |
| D9 | Strategie-Detektiv | 2–4 | K | Wort mit Lücke; Kinder wählen die passende Strategie (Schwingen, Verlängern, Ableiten, Zerlegen, Merken, Nachschlagen) und prüfen. Strategie-Symbole einheitlich. Wortauswahl nach Klasse. | – |
| D10 | Verlängern | 2–4 | K | Hund → Hunde, Berg → Berge, klug → kluger | – |
| D11 | Ableiten | 3–4 | K | ä/äu aus a/au: Bäume ← Baum | – |
| D12 | Kurz oder lang? Doppelkonsonant, ck, tz, ß | 2–4 | K | Vokallänge hören, Silbengelenk; ß nach langem Vokal | ja (`deutsch/eszett`) |
| D13 | Groß oder klein? | 1–4 | K | Satzanfang, Nomen (Artikelprobe); Kl. 3/4 Nominalisierung einfach | – |
| D14 | Abc und Wörterbuch | 1–4 | K | Kl. 1 Alphabet; Kl. 2 nach erstem Buchstaben ordnen, im Wörterbuch finden; Kl. 3/4 nach 2./3. Buchstaben, Grundform suchen | – |
| D15 | Wortbausteine | 2–4 | K | Vorsilben (ver-, vor-, nach-), Wortstamm, Endungen (-ung, -heit, -keit); Wörter bauen | – |

**Sprache und Sprachgebrauch untersuchen (Phase 3 und 6)**

| Nr. | Tafelbild | Kl. | Art | Inhalt und Klassenanpassung | alt |
| --- | --- | --- | --- | --- | --- |
| D16 | Wortarten-Sortierer | 1–4 | K | Nomen/Verben/Adjektive/Artikel; Kl. 3/4 Pronomen; Farben einheitlich und umstellbar | – |
| D17 | Satzbaustelle (Umstellprobe) | 3–4 | K | Satzglieder als verschiebbare Streifen; Prädikat bleibt an Stelle 2; Subjekt, Orts- und Zeitangabe | teilw. (`pilze/satzbaukasten`) |
| D18 | Satzarten und Satzzeichen | 1–4 | K | Punkt, Fragezeichen, Ausrufezeichen; Kl. 3/4 wörtliche Rede und Redebegleitsatz | – |
| D19 | Zeitreise der Verben | 3–4 | K | Zeitstrahl gestern/heute/morgen, Präsens, Präteritum, Perfekt, Futur | – |
| D20 | Wortfamilie und Wortfeld | 2–4 | K | Netz um ein Stammwort; Wortfeld „sagen“, „gehen“ | – |
| D21 | Zusammengesetzte Nomen | 2–4 | K | Haus + Tür = Haustür, Artikel vom Grundwort | – |
| D22 | Adjektive vergleichen | 3–4 | K | groß – größer – am größten | – |
| D23 | Sprachen der Klasse | 1–4 | K | „Hallo“, Zahlen, Tiere in vielen Sprachen; Klang und Schrift vergleichen | ja (`vertretung/spiele/hallo`) |

**Sprechen, Zuhören, Schreiben (Phase 6)**

| Nr. | Tafelbild | Kl. | Art | Inhalt | alt |
| --- | --- | --- | --- | --- | --- |
| D24 | Erzählkette / Bildergeschichte | 1–4 | K | Bilder ordnen, erzählen (zuerst, dann, zum Schluss); Kl. 3/4 Erzählplan mit Einleitung, Höhepunkt, Schluss | ja (`vertretung/deutsch/bildergeschichte`) |
| D25 | Hörauftrag | 1–4 | K | Vor dem Vorlesen: Hörauftrag und W-Fragen einblenden; danach Antworten sammeln | – |
| D26 | Gefühle-Barometer | 1–2 | E | Gefühlssymbole, Satzanfänge „Ich fühle mich …, weil …“ | – |
| D27 | Schreibkonferenz und Textlupe | 3–4 | K | Kriterien-Karten, Kindertext (eingetippt) mit Markierungen „gelungen/überarbeiten“ | – |
| D28 | Brief und E-Mail | 2–4 | K | Aufbau, Anrede, Gruß; Kl. 4 E-Mail und öffentliche/private Kommunikation | ja (`deutsch/briefe`) |

**Generatoren Deutsch**

| Nr. | Generator | Inhalt |
| --- | --- | --- |
| DG1 | Wortlisten und Wortkarten | aus Grundwortschatz (sofern lizenzrechtlich möglich, sonst eigene Liste) und individuellem Wortschatz, nach Rechtschreibphänomen gefiltert |
| DG2 | Lese- und Schreibblätter | aus dem bisherigen Generator, mit Klassenprofil; Silbenschrift optional |
| DG3 | Übungsformen | Lückentext, Wortsalat, Satzpuzzle, Silbenrätsel, Abschreibtext, Laufdiktat-Karten, Partnerdiktat |
| DG4 | Leseverständnis | eigener Text → Fragen in drei Niveaus (Lehrkraft formuliert, Generator setzt das Blatt) |
| DG5 | Bildergeschichte | aus dem bisherigen Generator |

### 6.3 Sachunterricht

Sachunterricht hat sehr viele Themen. Statt für jedes Thema neue Tafelbilder zu programmieren, baut Claude Code **sechs Motoren** (Tafelbild-Typen), die ihren Inhalt aus `inhalte/sachthemen/<thema>.json` holen. Ein neues Thema ist dann vor allem Inhaltsarbeit. Die bisherigen Pilze- und Hygiene-Seiten zeigen, dass genau diese Typen immer wiederkehren.

| Motor | Wofür | Beispiel |
| --- | --- | --- |
| S1 Beschriften | Teile eines Bildes benennen | Pflanze, Körper, Fahrrad, Pilz |
| S2 Sortieren (Körbe) | Karten zwei bis vier Gruppen zuordnen | Stoffe magnetisch/nicht; früher/heute; essbar/giftig |
| S3 Reihenfolge und Kreislauf | Schritte ordnen, Kreislauf schließen | Bohne keimt; Händewaschen; Wasserkreislauf |
| S4 Zeitleiste | Ereignisse auf einer Zeitleiste verorten, Maßstab einstellbar | eigenes Leben (Kl. 1/2), Steinzeit bis heute (Kl. 4) |
| S5 Zuordnen (Paare) | Bild ↔ Wort, Ursache ↔ Wirkung | Tier ↔ Lebensraum, Beruf ↔ Werkzeug |
| S6 Quiz und Lösungswort | Abschluss, Wiederholung | jedes Thema |

Dazu **Sonder-Tafelbilder**, die kein Motor abdeckt:

| Nr. | Tafelbild | Kl. | LP | alt |
| --- | --- | --- | --- | --- |
| S7 | Stromkreis-Baukasten (Batterie, Lämpchen, Schalter, Leiter/Nichtleiter) | 3–4 | Energie: einfache Stromkreise | – |
| S8 | Geheimschrift: Codieren vs. Verschlüsseln (Caesar-Scheibe, Bildercode) | 3–4 | Demokratie: Codierung und Verschlüsselung | teilw. (`zahlenraum-*/geheimschrift`) |
| S9 | Roboter programmieren (Pfeil-Sequenz auf Gitter, EVA-Prinzip) | 2–4 | Technik: Sequenz programmieren, EVA | – |
| S10 | Karte und Kompass (Himmelsrichtungen, Plan der Schule, NRW/Deutschland) | 2–4 | Orientierung in Räumen | – |
| S11 | Verkehrszeichen und Schulweg | 1–2 | Mobilität | – |
| S12 | Abstimmen in der Klasse (Mehrheit, geheime Wahl, Ergebnis als Diagramm) | 1–4 | Demokratie | – |
| S13 | Feuerdreieck: Verbrennen und Löschen | 3–4 | Stoffe | – |
| S14 | Wetter und Jahreszeiten (Messwerte eintragen, Diagramm) | 1–4 | Zeit, Natur; Brücke zu M37 | – |

**Pilotthemen in Phase 4** (je eins pro Klassenstufe, um die Motoren zu prüfen): Kl. 1 „Unsere Sinne“, Kl. 2 „Tiere und ihre Lebensräume“, Kl. 3 „Wald und Pilze“ (Port der Pilze-Seiten), Kl. 4 „Strom“ (mit S7). Danach Hygiene/Zahnpflege (Kl. 1/2, Port) und weitere Themen nach Wunsch.

Sensible Themen (Pubertät, Entstehung des Lebens, Prävention sexualisierter Gewalt) werden **nicht** als Tafelbild geplant, sondern nur auf Wunsch und mit geprüftem Material der Schule.

### 6.4 Klassen-Werkzeuge (Phase 6)

| Nr. | Werkzeug | Inhalt |
| --- | --- | --- |
| W1 | Tagesplan an der Tafel | Stundensymbole, aktueller Block hervorgehoben, Pausen; nur lokal gespeichert |
| W2 | Timer und Sanduhr | groß, ruhig, mit Arbeitsauftrags-Symbol und Sozialform |
| W3 | Arbeitsauftrag-Karte | Symbol + Satz + Sozialform + Zeit; ersetzt das Anschreiben |
| W4 | Zufall: Wer ist dran? | Kürzel oder Nummern, keine Namen gespeichert (nur Arbeitsspeicher) |
| W5 | Gruppen bilden | wie W4 |
| W6 | Aufgaben-Pakete und Übungsrunde | übernommen, mit Klasse |
| W7 | Stundenpfad | mehrere Tafelbilder zu einer Stunde verbinden (Einstieg → Erarbeitung → Sicherung), Weiter-Pfeil für die Lehrkraft |
| W8 | Vertretungsbaukasten | übernommen, Klassenwahl statt SEP |
| W9 | Team-Rennen (Mathe-Klassenspiel mit iPads) | zwei Teams, kurze Aufgaben mit vier Antworten, Wettrennen an der Tafel; braucht den Spiel-Dienst `spiel/dienst/` (Ausnahme von „kein Server“, Steckbrief `mathe-team-rennen.md`) |

---

## 7. Arbeitsweise für Claude Code

### 7.1 Lehrplan als Daten (Phase 0)

- Claude Code legt `lehrplan/lehrplan-nrw.json` an: Fach → Bereich → Schwerpunkt → Kompetenzerwartung mit Stufe `2` (Ende Schuleingangsphase) oder `4` (Ende Klasse 4) und dem Wortlaut.
- ID-Schema: `<Fach>.<Bereich>.<Schwerpunkt>.<Stufe>.<Nr>`, z. B. `M.ZO.ZV.2.3` (Mathe, Zahlen und Operationen, Zahlverständnis, Ende Kl. 2, dritte Erwartung). Prozessbezogene Kompetenzen: `M.P.<PL|MO|KO|AR|DA>.4.<Nr>`.
- Grundlage ist die PDF `ps_lp_sammelband_2021_08_02.pdf` (sie wird dazu ins Repo-Verzeichnis `lehrplan/quelle/` gelegt oder Claude Code bekommt sie im Chat). Nur Deutsch, Mathematik, Sachunterricht, später Englisch.
- `lehrplan/kompass/`: Seite mit Matrix „Kompetenzerwartung × Tafelbilder“, Lücken rot markiert, Filter nach Klasse. Wird zur Laufzeit aus Katalog und Lehrplan-Datei berechnet.

### 7.2 Steckbrief vor jedem neuen Tafelbild

Bevor Claude Code ein Tafelbild baut, schreibt es in `auftraege/steckbriefe/<fach>-<id>.md`:

- Ziel in einem Satz, Lehrplan-IDs, Klassen und was sich je Klasse ändert (Profil)
- Ablauf an der Tafel in 3–6 Schritten (was sieht das Kind, was tippt es an)
- Kinderknöpfe, Inhalt des Lehrkraftmenüs (Aufgabe, Hilfen, Steuerung)
- Rückmeldung bei richtig / noch nicht, typische Fehlvorstellung und wie das Tafelbild darauf reagiert
- Denk-Anlass (G11)
- Rundenmodus ja/nein, Prüfung auto/lehrkraft

Gebaut wird erst nach deiner Freigabe (z. B. „Steckbriefe M1–M6 freigegeben“).

### 7.3 Tests und Qualität

- `tests/rauch.spec.js` (Playwright): jede Seite aus dem Katalog lädt bei 1600 × 900 ohne Konsolenfehler; Zahnrad vorhanden; höchstens 2 bzw. 3 Kinderknöpfe sichtbar; Hilfen beim Laden aus; jede Klasse aus `klassen` startet eine Aufgabe.
- `tests/daten.spec.js`: alle `thema.json` gültig, alle Lehrplan-IDs existieren, jeder Katalogpfad hat eine Seite, keine externen URLs in HTML/JS/CSS (außer Links in Hinweisen).
- `tests/runde.spec.js`: Rundenprotokoll (bereit, aufgabe-gestartet, aufgabe-fertig) für jedes Tafelbild mit `runde: true`.
- GitHub Action führt die Tests bei jedem Push aus; Bildschirmfotos der Startzustände als Artefakt.
- Nach jeder Phase: kurzer Prüfbericht mit Fotos (wie `auftraege/pruefbericht-gestaltung.md`).

### 7.4 CLAUDE.md für das neue Repo (Entwurf)

```markdown
# Hinweise für Claude

## Git
- Fertige Änderungen direkt in `main` übernehmen und pushen. Keinen Pull Request anlegen, es sei denn, er wird ausdrücklich verlangt.

## Grundsätze
- Zielgruppe: Kinder einer Regelgrundschule in NRW, Klasse 1–4. Grundlage: Lehrplan Primarstufe NRW 2021 (`lehrplan/`).
- Gestaltung: `GESTALTUNG.md` (Regeln G1–G12, abgestuft nach Klasse).
- Neue Tafelbilder: erst Steckbrief in `auftraege/steckbriefe/`, bauen erst nach Freigabe.
- Alles Gemeinsame liegt in `kern/`. Keine Kopien von Kern-Code in Themenordnern.
- Neue Themen in `katalog.json` eintragen; jedes Tafelbild braucht `klassen` und `lehrplan` in `thema.json`.
- Kein Server, keine fremden Dienste, keine CDN-Links, keine Namen von Kindern speichern.
- Keine Inhalte oder Figuren von Schulbuchverlagen nachbauen.
- Vor dem Push: `npm test`.
```

---

## 8. Ideen und Verbesserungsvorschläge

1. **Ein Tafelbild, vier Klassen (Spiralcurriculum sichtbar machen).** Das Menü zeigt beim Klassenwechsel kurz, was sich ändert („Klasse 3: Zahlenraum bis 1000“). Für Lehrkräfte, die mehrere Klassen unterrichten, ist das der größte Zeitgewinn.
2. **Mathekonferenz-Modus (M8)** als Querschnitt: In jedem Rechen-Tafelbild kann die Lehrkraft „Lösungswege vergleichen“ öffnen und zwei Wege nebeneinanderstellen. Deckt die prozessbezogenen Kompetenzen Kommunizieren und Argumentieren ab, die in vielen digitalen Übungen fehlen.
3. **Stundenpfad (W7).** Die Aufgaben-Pakete gibt es schon für iPads; dasselbe Prinzip für die Tafel: eine Stunde aus mehreren Tafelbildern mit festen Einstellungen, abrufbar über einen Link oder QR-Code. Spart das Zusammenklicken vor der Stunde.
4. **Sicherung als Hefteintrag.** Zu jedem Tafelbild ein Knopf „Merkbild drucken“: das Ergebnis der Stunde als A5-Seite fürs Heft oder Lernplakat. Lehrkräfte nennen das Abschreiben von Tafelbildern als Zeitfresser.
5. **Profil „Fokus“ (G12).** Die strengen Förderschul-Regeln werden nicht verworfen, sondern als Schalter angeboten. So passt das Projekt auch für inklusive Klassen, und beide Repos können später zusammenwachsen.
6. **Vorlesen.** Arbeitsaufträge und Wörter per Web Speech API vorlesen (läuft im Browser, ohne Server). Hilft Leseanfängern und Kindern mit Deutsch als Zweitsprache. Stimmen unterscheiden sich je Gerät; vorher auf der Schultafel testen.
7. **Eigene Inhalte ohne Code.** Wortlisten, Sätze und Lesetexte kann die Lehrkraft im Menü eintippen; sie bleiben lokal gespeichert und lassen sich als Datei exportieren/importieren (zum Teilen im Kollegium ohne Server).
8. **Lernstand mit Lehrplanbezug.** Die Einsammel-Seite der Aufgaben-Pakete kann Ergebnisse den Lehrplan-IDs zuordnen („Zahlverständnis: 18 von 24 Kindern sicher“). Weiterhin nur lokal und ohne Namen.
9. **Wiederholbare Aufgaben.** Zufall mit Startwert: Dieselbe Aufgabenfolge lässt sich an der Tafel, auf dem Arbeitsblatt und im iPad-Paket nutzen (Startwert steht klein auf dem Blatt).
10. **Fehler als Lernanlass.** Die Fehler-Detektiv-Idee aus „Runden“ als Muster für alle Fächer: typische Fehlvorstellungen (z. B. 34 + 5 = 84, „Hunt“) als Aufgaben, die die Kinder erklären.
11. **Interaktiv statt Folie.** Rückmeldungen aus Unterricht und Forschung zu digitalen Tafeln: Der Mehrwert entsteht, wenn Kinder an der Tafel selbst verschieben, zuordnen und begründen; als reine Präsentationsfläche bringt die digitale Tafel wenig. Jedes Tafelbild sollte deshalb mindestens eine Handlung des Kindes an der Tafel vorsehen.

**Offene Punkte, die du entscheiden oder liefern müsstest**

- **Ort des Codes:** entschieden am 18.12.2026: eigenes neues Repo (`tafelbilder-grundschule`).
- **Grundwortschatz NRW:** Die 533 Wörter stehen auf grundwortschatz.nrw.de; eine Lizenz für die Veröffentlichung auf einer öffentlichen Seite ist dort nicht genannt. Vorschlag: Die Liste wird nicht ins öffentliche Repo kopiert, sondern die Lehrkraft lädt sie einmal als Datei in den Browser (lokal gespeichert). Bis dahin nutzen die Tafelbilder eine eigene, freie Wortliste.
- **Stellenwertfarben und Wortartfarben**, die an deiner Schule gelten (z. B. Einer blau, Zehner rot, Hunderter grün wie im alten Repo).
- **Verfahren der schriftlichen Subtraktion** an deiner Schule (Abziehen oder Ergänzen; Entbündeln oder Auffüllen).
- **Schulschrift** (Vereinfachte Ausgangsschrift, Lateinische Ausgangsschrift, Schulausgangsschrift oder Grundschrift). Für Schreibbewegungs-Animationen braucht es eine Schrift mit passender Lizenz; die freien Schulschriften auf CTAN liegen nur als METAFONT für LaTeX vor und müssten umgewandelt werden.
- **Lehrwerke** an deiner Schule (Mathe, Deutsch): Damit Begriffe und Darstellungsmittel zum Buch der Kinder passen, ohne Verlagsmaterial zu kopieren.
- **Tafel-Hardware** (Größe, Auflösung, Touch, Browser), damit Schriftgrößen und Touch-Ziele stimmen.

---

## Anhang A: Was aus dem alten Repo portiert wird

| Altes Thema | Neue Einordnung | Anpassung |
| --- | --- | --- |
| `mathe/zahlenraum-100`, `zahlenraum-1000` | M4 Hundertertafel/Tausenderbuch, Kl. 2–3 | ein Tafelbild mit Klassenprofil statt zwei Ordnern; Präfix-Trick entfällt |
| `mathe/zahlenstrahl`, `zahlenstrahl-100` | M3 Zahlenstrahl, Kl. 1–4 | Zahlenraum über Profil |
| `mathe/runden` | M17, Kl. 3–4 | bis 1 Mio. erweitern |
| `mathe/geld` | M29, Kl. 1–4 | Klassenprofil, Kommaschreibweise |
| `deutsch/eszett` | D12, Kl. 2–4 | Figur „Herr Eszett“ als Option, Silbenschrift optional |
| `deutsch/briefe` | D28, Kl. 2–4 | E-Mail ergänzen |
| `su/pilze` | Pilotthema Kl. 3 „Wald und Pilze“ | auf Motoren S1–S6 umstellen |
| `su/hygiene` | Thema Kl. 1/2 „Körperpflege und Zähne“ | auf Motoren umstellen; Bilder mit Quellen übernehmen |
| `vertretung/*` | W8 Vertretungsbaukasten, Generatoren MG3, DG2, DG5 | Klassenwahl statt SEP |
| `uebergreifend/silbenschrift` | Werkzeug + `kern/sprache/silben.js` | unverändert |
| `gemeinsam/uebungsrunde`, `gemeinsam/paket`, `p/` | `kern/runde`, `kern/paket`, `p/` | Paketformat v2 mit Klasse |

## Anhang B: Phase 0 und 1 im Detail

**Phase 0 – Grundgerüst**

1. Repo-Struktur nach Abschnitt 5 anlegen, `README.md`, `CLAUDE.md` (Abschnitt 7.4), `GESTALTUNG.md` (Abschnitt 3).
2. Kern aus dem alten Repo übernehmen: `T.*`-Helfer aus `mathe/zahlenraum-1000/gemeinsam/tafel.js` aufteilen in `kern/buehne.js`, `kern/speicher.js`, `kern/zufall.js` und `kern/darstellungen/*`; `gemeinsam/lehrkraftmenue.*` → `kern/menue.*`; Übungsrunde, Paket, Druck, Bibliotheken mit Lizenzen.
3. Bilderbögen 1 (Figuren) und 2 (Symbole) nach `auftraege/grafiken.md` zuschneiden (`werkzeuge-dev/zuschnitt.py`), sobald sie hochgeladen sind.
4. Schrift Andika (SIL Open Font License) als woff2 in `fonts/` (im alten Repo fehlen die Dateien).
5. `lehrplan/lehrplan-nrw.json` und `begriffe.json` aus der PDF erstellen (Abschnitt 7.1).
6. `katalog.json`, neue Startseite (liest Katalog, Filter nach Fach, Klasse, Art, Suche), Impressum und Datenschutz übernehmen.
7. Ein Beispiel-Tafelbild zum Testen des Kerns: M3 Zahlenstrahl (Port), nur Klasse 3.
8. Tests (Abschnitt 7.3) und GitHub Action.

**Phase 1 – Klassenstufen**

1. `einstellungen/klassenprofile.json` mit der Tabelle aus 4.2.
2. `kern/klasse.js`, Menübereiche „Klasse“ und „Niveau“, globale Klassenwahl auf der Startseite.
3. M3 Zahlenstrahl auf Klasse 1–4 erweitern, als Referenz für alle weiteren Tafelbilder.
4. Übungsrunde und Pakete auf Format v2.
5. Lehrplan-Kompass (erste Fassung).

## Anhang C: Quellen

- Lehrpläne für die Primarstufe in Nordrhein-Westfalen (2021), Sammelband (PDF im Projektordner).
- Repo `mrcsndmnn/tafelbilder`, insbesondere `GESTALTUNG.md`, `auftraege/*.md`, `index.html`, `gemeinsam/`.
- Bildungsportal NRW: Gute Praxis – Grundwortschatz für die Primarstufe. https://www.schulministerium.nrw/gute-praxis-grundwortschatz-fuer-die-primarstufe
- PIKAS (DZLM): Mathematische Themen Klasse 1–4 (Reihenfolge der Themen je Klasse). https://pikas.dzlm.de/pikasfiles/uploads/upload/Material/unterricht_neu/lad-mathematische-themen-klasse1-komplett_2022.pdf, …-klasse-2-komplett_2022.pdf, …-klasse-3-komplett_2022.pdf, lad_mathematische_themen_klasse_4_komplett_2022.pdf
- PIKAS: Schriftliche Subtraktion (Kl. 3, Auffüllen/Entbündeln). https://pikas.dzlm.de/pikasfiles/uploads/upload/Material/unterricht_neu/zahlen_und_operationen/zr_1000/schriftliche_subtraktion/lad-mathematische-themen-klasse-3-komplett_2022_schriftlichesubtraktion.pdf
- news4teachers (2023): Uni-Projekt zu digitalen Tafeln, Mehrwert durch Interaktivität. https://www.news4teachers.de/2023/11/uni-projekt-was-bringt-es-mit-einer-digitalen-tafel-zu-unterrichten-interaktivitaet/
- CTAN: Paket „schulschriften“ (LA, VA, SAS als METAFONT, LPPL). https://ctan.org/tex-archive/fonts/schulschriften
