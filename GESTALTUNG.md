# Gestaltungsregeln für Tafelbilder (Regelgrundschule, Klasse 1–4)

Diese Regeln gelten für alle neuen Tafelbilder und für jede Überarbeitung. Grundlage sind die Regeln R1–R10 aus `mrcsndmnn/tafelbilder` (Förderschule). Sie sind **nach Klassenstufe abgestuft**, weil der Lehrplan in Klasse 3/4 ausdrücklich Darstellungswechsel, Vergleichen und Begründen verlangt. Die strengen Regeln bleiben als Profil „Fokus“ erhalten (G12).

## Die Regeln

| Nr. | Regel | Klasse 1/2 | Klasse 3/4 |
| --- | --- | --- | --- |
| G1 | Kinderansicht und Lehrkraftmenü trennen | höchstens 2 Kinderknöpfe + Zahnrad | höchstens 3 Kinderknöpfe + Zahnrad |
| G2 | Ein Lernfokus pro Bildschirm | eine Aufgabe, eine Darstellung | eine Aufgabe; bis zu zwei verknüpfte Darstellungen, wenn der Darstellungswechsel das Lernziel ist (z. B. Punktefeld und Malaufgabe). Verknüpfung durch gemeinsames Hervorheben. |
| G3 | Blickpunkt in der Mitte, groß | Zahlen ≥ 96 px, Wörter ≥ 72 px | Zahlen ≥ 72 px, Wörter ≥ 56 px |
| G4 | Farbe hat genau eine Bedeutung | Stellenwertfarben einheitlich und im Menü umstellbar; Wortartfarben ebenfalls einheitlich und umstellbar | gleich |
| G5 | Ansprechend, aber nicht überladen | Einheitlich illustrierte Bilder im Kinderbuch-Stil (Figuren Mia, Ben, Emre, Lina; Bildkarten; Szenen) sind erwünscht, wenn sie zur Aufgabe gehören. Der gemeinsame **Buntstift-Look** aus `kern/buntstift.css` (Papiergrund, gemalte Rahmen, Schraffur in der Fachfarbe, Wellenlinie unter dem Auftrag, Kritzeleien nur auf Übersichtsseiten) ist der Rahmen aller Seiten. Er kommt nur aus dem Kern; Tafelbilder fügen keine eigene Deko, Muster oder Zierrahmen hinzu, und die Aufgabenfläche bleibt ruhig. Im Profil „Fokus“ (`html.fokus`) und im dunklen Modus ist der Look aus. | gleich; realistische Sachsituationen sind Inhalt (Modellieren) |
| G6 | Hilfen erst auf Anfrage | Startzustand ohne Satzmuster, Beschriftungen und Farbhilfen | gleich |
| G7 | Immer gleicher Aufbau | Auftrag oben, Aufgabe in der Mitte, Rückmeldung unter der Aufgabe, Kinderknöpfe unten rechts, Zahnrad oben rechts | gleich |
| G8 | Schrittweise statt gleichzeitig | Was nacheinander gedacht wird, erscheint nacheinander | dazu Knopf „Alles zeigen“ im Menü für die Sicherung |
| G9 | Viel weiße Fläche | ≥ 40 % frei | ≥ 30 % frei |
| G10 | Wenig Text; Arbeitsauftrag mit Symbol | ein Symbol + eine Zeile, Vorlesen möglich | bis zu zwei Zeilen, Fachbegriffe aus `lehrplan/begriffe.json` |
| G11 | Jedes Thema hat einen Denk-Anlass | „Was fällt dir auf?“ | „Stimmt das? Begründe.“ / „Vergleiche die Wege.“ |
| G12 | Profil „Fokus“ | Im Menü einschaltbar: Es gelten dann die strengen Förderschul-Regeln R1–R10 (siehe unten). | gleich |

Dazu für alle Klassen: Jedes Tafelbild sieht mindestens **eine Handlung des Kindes an der Tafel** vor (verschieben, zuordnen, antippen, begründen). Eine digitale Tafel als reine Präsentationsfläche bringt wenig.

### Farben (G4)

| Bedeutung | Farbe | CSS-Variable (`kern/buehne.css`) |
| --- | --- | --- |
| Einer | Blau `#2667c9` | `--E` |
| Zehner | Rot `#d03a32` | `--Z` |
| Hunderter | Grün `#2e8b3e` | `--H` |
| Tausender | Grau `#444444` | `--T` |
| richtig | dezentes Grün, nur als Rahmen/Text, kurz | `--ok` |
| noch nicht | Orange, kurz (nie „falsch“) | `--noch` |
| Plättchen und Punkte (ohne Bedeutung) | Dunkelgrau `#3a3f3c` | `--plaettchen` |

Die Stellenwertfarben sind vorläufig die des alten Repos. Welche Farben an der Schule gelten (auch für Wortarten), ist noch offen (Bauplan, Abschnitt 8). Sie werden nur über die CSS-Variablen gesetzt, damit ein Wechsel an einer Stelle reicht.

### Arbeitsauftrags-Symbole (G10)

Bilder aus Bilderbogen 2 in `kern/symbole/` (600 × 600, WebP, eigene Canva-Grafiken, keine Verlagssymbole). Einbinden mit `T.auftrag(text, symbol)` oder `T.symbol(id, größe)`:

- Arbeitsaufträge: `auftrag-lesen`, `auftrag-schreiben`, `auftrag-rechnen`, `auftrag-legen`, `auftrag-zeichnen`, `auftrag-sprechen`, `auftrag-zuhoeren`, `auftrag-nachdenken` (nachdenken und begründen)
- Sozialformen: `sozial-allein`, `sozial-partner`, `sozial-gruppe`, `sozial-sitzkreis`
- Regeln: `regel-leise`, `regel-fluestern`, `regel-melden`, `regel-aufraeumen`
- Rechtschreibstrategien: `strategie-schwingen`, `strategie-verlaengern`, `strategie-ableiten`, `strategie-zerlegen`, `strategie-merken`, `strategie-nachschlagen`, `strategie-mitsprechen`, `strategie-detektiv`
- Fächer: `fach-deutsch`, `fach-mathe`, `fach-sachunterricht`, `fach-englisch`, `fach-sport`, `fach-musik`, `fach-kunst`, `fach-religion`
- Tagesplan: `tag-fruehstueck`, `tag-pause`, `tag-mittagessen`, `tag-morgenkreis`, `tag-klassenrat`, `tag-buecherei`, `tag-ausflug`, `tag-schulschluss`

## Prüfliste je Tafelbild

Grenzwerte je nach Klasse aus der Tabelle oben.

- [ ] Ohne geöffnetes Menü: höchstens 2 (Kl. 1/2) bzw. 3 (Kl. 3/4) Kinderknöpfe plus Zahnrad sichtbar?
- [ ] Ein Lernfokus; bei zwei Darstellungen (Kl. 3/4) sind sie sichtbar verknüpft?
- [ ] Zahlen und Wörter der Aufgabe groß genug (G3)?
- [ ] Jede Farbe nur einmal belegt?
- [ ] Bilder gehören zur Aufgabe; Deko nur über den Buntstift-Look aus `kern/`, keine eigenen Muster oder Zierrahmen im Tafelbild?
- [ ] Startet die Seite ohne eingeblendete Hilfen?
- [ ] Auftrag, Aufgabe, Knöpfe und Rückmeldung an den Standardplätzen (G7)?
- [ ] Genug freie Fläche (G9)?
- [ ] Arbeitsauftrag mit Symbol, kurz (G10)?
- [ ] Denk-Anlass vorhanden (G11)?
- [ ] Mindestens eine Handlung des Kindes an der Tafel?
- [ ] Per Tastatur bedienbar, `prefers-reduced-motion` beachtet, Textkontrast mindestens 7:1?

Sonderfälle: Bei Druckvorlagen nur G4, G5, G9, G10 prüfen. Bei Lehrkraft-Werkzeugen (Generatoren, Paket-Bauer, Kompass) gelten die Regeln nur für das, was die Klasse sieht. Silbenschrift und Bilder, die zur Aufgabe gehören, sind Inhalt, keine Deko.

## Profil „Fokus“ (G12): die Förderschul-Regeln R1–R10

Gilt, wenn die Lehrkraft im Menü „Fokus“ einschaltet (ab Phase 7; bis dahin als Leitlinie für inklusive Klassen).

| Nr. | Regel | Konkret |
| --- | --- | --- |
| R1 | Kinderansicht und Lehrkraftmenü trennen | Sichtbar sind nur Aufgabe, höchstens 2 Aktionsknöpfe für Kinder und ein kleines Zahnrad. |
| R2 | Eine Aufgabe pro Bildschirm | Eine Zahl, eine Gleichung oder eine Karte. |
| R3 | Ein Blickpunkt in der Mitte | Die Aufgabe steht mittig und groß (Zahlen ab 96 px). |
| R4 | Farbe hat genau eine Bedeutung | Grün/Rot/Blau nur für H/Z/E. Richtig = dezentes Grün, „noch nicht“ = Orange, beide nur kurz. |
| R5 | Keine Deko | Keine Szenen, Figuren, Muster, Schatten oder Papiereffekte. |
| R6 | Hilfen erst auf Anfrage | Startzustand ohne Satzmuster, Beschriftungen und Farbhilfen. |
| R7 | Immer gleicher Aufbau | Aufgabe in der Mitte, Kinderknöpfe unten rechts, Rückmeldung unter der Aufgabe, Zahnrad oben rechts. |
| R8 | Schrittweise statt gleichzeitig | Was nacheinander gedacht wird, erscheint nacheinander und verschwindet wieder. |
| R9 | Viel weiße Fläche | Mindestens 40 % der Bühne bleiben leer. |
| R10 | Wenig Text | Arbeitsauftrag höchstens eine Zeile, Satzstreifen höchstens zwei kurze Sätze. |

## Lehrkraftmenü (`kern/menue.js`, `kern/menue.css`)

- Geschlossen: nur ein Zahnrad oben rechts (56 px) und ein kleines Haus oben links (zur Themenseite). Geöffnet: Schublade von rechts (440 px), die Bühne bleibt sichtbar.
- Schließen über Zahnrad, „×“ oder Esc. Antippen der Bühne schließt das Menü **nicht**.
- Reihenfolge: Titel und Beschreibung · **Klasse** (nur erlaubte Klassen, mit Kurzbeschreibung) · **Niveau** (● Basis, ●● Standard, ●●● Experte) · **Aufgabe** (Einstellungen) · **Hilfen** (alle beim Laden aus) · **Steuerung** (Neue Aufgabe, Lösung zeigen, Denk-Anlass, Zurücksetzen) · Hinweise für die Lehrkraft · Zur Themenseite.
- In der Übungsrunde und in Aufgaben-Paketen sind Zahnrad und Haus ausgeblendet (`data-runde="aus"`).

In Tafelbildern: `T.kopf({ titel, beschreibung, klasse: K, onNeu, onLoesung, extra: [...], hilfen: [...] })` (siehe `kern/buehne.js`).

## Klasse und Niveau (`kern/klasse.js`, `einstellungen/klassenprofile.json`)

- `const K = await Klasse.start({ id })` liest `thema.json` und die Klassenprofile. `K.klasse`, `K.niveau`, `K.profil` (Profil der Klasse, ergänzt um `profil[klasse]` aus `thema.json`), `K.wechsel(fn)` bei Wechsel im Menü.
- Woher die Klasse kommt: `?k=` im Link, sonst die zuletzt gewählte Klasse der Lehrkraft (Startseite, Themenseite, Kompass und Tafelbilder teilen sie), sonst die erste erlaubte. In Übungsrunde und Paket gilt `?k=` nur für diese Aufgabe.
- Ein Tafelbild bietet nur die Klassen aus `klassen` in `thema.json` an. Was sich je Klasse ändert, steht im Steckbrief und in `profil`.
- Übungsrunde und Pakete geben die Klasse mit (`&k=`). Paketformat v2: `[themenpfad, id, klasse, niveau, anzahl, einst?]`; v1-Links bleiben lesbar (Klasse = erste erlaubte).

## Denk-Anlass mit Figur (G11)

Den Denk-Anlass spricht immer eine Figur (Mia, Ben, Emre, Lina aus `kern/figuren/`): Sie sagt etwas, darunter steht die Frage an die Klasse. Beim Laden ist er ausgeblendet; die Lehrkraft zeigt ihn über „Denk-Anlass zeigen“ (Steuerung).

```js
const d = T.denkanlass({ figur: "mia", pose: "erklaert", sagt: "Ich habe gar nicht gezählt.", frage: "Wie geht das?" });
d.setze({ … })   // z. B. passend zur Aufgabe
```

Posen: `denkt`, `erklaert`, `freut`, `meldet`, `unsicher`, `zeigt`. Die Figuren wechseln sich zwischen den Tafelbildern ab.

## Eingabe an der Tafel (`kern/eingabe.js`)

- **Ziffernfeld** (`Eingabe.neu`): erscheint rechts, sobald ein Eingabefeld angetippt ist; Tasten 80 px. Tastatur geht auch (Ziffern, Rücktaste, Enter).
- **Antwortkarten** (`Eingabe.karten`): große Karten zum Antippen.
- Große Zahlen in Feldern ab 5 Stellen gegliedert anzeigen (`gliedern: true` → 125 000), wie in `Aufgaben.zahl`.
- Ziffernfeld, Karten, Material und Zeiger zählen nicht als Kinderknöpfe (G1). Auch Richtungsknöpfe am Rechenstrich (◀ ▶) und Schieber (▲ ▼) gehören zur Aufgabe.
- **Aufgaben** kommen aus `kern/mathe/aufgaben.js` (Plus/Minus, Zahlenmauer, Rechendreieck, Zahlenkette, Päckchen) – dieselben Erzeuger für Tafelbild, Runde und Druck-Generator.

## Kinderknöpfe auf der Bühne

Unten rechts, 72 px hoch, mit Wort (meist „Prüfen“ und „Weiter“). Höchstens 2 (Kl. 1/2) bzw. 3 (Kl. 3/4). Antwortkarten, Zeiger und antippbare Zahlen zählen nicht als Knöpfe, sie sind Teil der Aufgabe. In `kern/buehne.js`: `T.kinderknoepfe(k1, k2, k3)`.

## Aufbau einer Tafelbild-Seite

```html
<link rel="stylesheet" href="…/kern/buehne.css">
<link rel="stylesheet" href="…/kern/menue.css">
<!-- dazu gebrauchte Darstellungen, z. B. kern/darstellungen/zahlenstrahl.css -->
<div id="fit"><div id="stage"></div></div>
<script src="…/kern/runde/runde-client.js"></script>
<script src="…/kern/speicher.js"></script>
<script src="…/kern/zufall.js"></script>
<script src="…/kern/klasse.js"></script>
<script src="…/kern/menue.js"></script>
<script src="…/kern/buehne.js"></script>
<!-- bei Bedarf: kern/eingabe.js, kern/mathe/*.js, kern/darstellungen/*.js -->
```

Beispiel und Referenz: `mathe/zahlenstrahl/wo-wohnt/`.
