# Grafiken für die Tafelbilder Grundschule

Stand: 18.12.2026 · gehört zu [bauplan.md](bauplan.md) · Zuordnung maschinenlesbar in `grafiken-zuordnung.json`

## So nutzt du dieses Dokument

1. Bogen auswählen (Reihenfolge nach Bau-Phase, Abschnitt 4). Prompt kopieren, in Canva eine **Präsentation** daraus erstellen lassen.
2. Jede Seite prüfen: Stimmen Anzahl und Reihenfolge der Motive? Ist nirgends Text, eine Zahl oder ein Rahmen im Bild? Berühren sich Motive? Einzelne misslungene Bilder direkt in Canva neu erzeugen lassen und an dieselbe Stelle setzen.
3. Herunterladen: Teilen → Herunterladen → PNG, alle Seiten, Größe ×2 (sofern angeboten). Dateiname: `bogen-<kürzel>.png` bzw. die ZIP-Datei `bogen-<kürzel>.zip`.
4. Dateien im neuen Repo nach `inhalte/bilder/_boegen/<kürzel>/` hochladen.
5. In Claude Code schreiben: *„Schneide den Bogen `<kürzel>` nach auftraege/grafiken.md zu und zeig mir den Kontaktbogen.“*

Lange Prompts (ab ca. 3.000 Zeichen) kann Canva kürzen. Wenn eine Präsentation weniger Seiten hat als verlangt, den Prompt teilen: Stil-Absätze behalten, nur die fehlenden Seiten einfügen und die Seitenzahl im ersten Satz anpassen.

---

## 1. Prüfergebnis: Welche Tafelbilder brauchen Grafiken?

Die Tafelbilder aus dem Bauplan wurden einzeln durchgesehen. Grundsatz: **Canva liefert Figuren, Einzelobjekte und Hintergrund-Szenen. Was exakt sein muss, zeichnet der Code** (genaue Anzahlen, Maße, Uhrzeiten, Münzen, Verkehrszeichen, Karten). Bild-KIs zählen unzuverlässig und schreiben fehlerhaft; eine Menge wie „7 Äpfel auf 2 Tellern“ setzt deshalb der Code aus einem Apfel- und einem Teller-Bild zusammen.

| Bereich | Tafelbilder | Grafiken aus Canva | Zeichnet der Code |
| --- | --- | --- | --- |
| Übergreifend | alle | Kinderfiguren (4 Kinder in Posen), Gefühle, Arbeitsauftrags- und Sozialform-Symbole, Fach- und Tagesplan-Symbole | Zahnrad, Knöpfe, Pfeile, Rückmelde-Rahmen |
| Mathe Zahlen und Operationen | M1–M20 | Zählobjekte, Behälter, Sachsituations-Szenen (M10, M12, M36); Kinderfiguren für Mathekonferenz (M8) | Zehner-/Zwanzigerfeld, Hunderterfeld, Punktefeld, Stellenwerttafel, Zahlenstrahl, Rechenstrich, Malkreuz, Zahlenmauern, schriftliche Verfahren, Zweiersystem-Lämpchen |
| Mathe Raum und Form | M21–M28 | Körper in der Umwelt, Kinderzimmer-Szene mit einzeln platzierbaren Gegenständen, Roboter und Weg-Motive in Draufsicht, symmetrische Naturmotive | Geobrett, Formen, Gitter, Würfelgebäude, Würfelnetze, Muster und Parkette, Spiegelachse |
| Mathe Größen | M29–M36 | Stützpunkt-Gegenstände, Gegenstände zum Wiegen und Messen, Datenmengen-Motive | Münzen und Scheine, Uhr, Lineal, Balkenwaage, Messbecher, Kalender |
| Mathe Daten und Zufall | M37–M40 | Umfrage-Motive (Obst, Haustiere, Schulweg, Wetter), Eiskugeln und Kleidung für Kombinatorik | Diagramme, Tabellen, Strichlisten, Glücksrad, Würfel |
| Deutsch | D1–D3, D10–D12, D16, D21, D22 | Anlautbilder, Wortbilder (Silben, Verlängern, Ableiten, Zusammensetzungen, kurze und lange Vokale), Verben mit den Kinderfiguren, Adjektiv-Gegensätze | Buchstaben, Silbenbögen, Wortkarten, Satzstreifen, Schreibbewegung (aus der Schrift) |
| Deutsch ohne neue Bilder | D4–D9, D13–D15, D17–D20, D23, D25, D27 | nutzen Wortbilder und Symbole der übrigen Bögen | Texte, Markierungen |
| Deutsch, später | D24 Erzählkette, D28 Brief | Bildergeschichten und Brief-Bilder aus dem alten Repo übernehmen; neue Geschichten in Phase 6 | – |
| Sachunterricht, Pilotthemen | Sinne, Tiere und Lebensräume, Wald, Strom | Sinnesorgane und Sinnesreize, Lebensraum-Szenen, heimische Tiere und Futter, Waldschichten, Blätter und Früchte, Stromkreis-Bauteile, Leiter und Nichtleiter, Geräte, Gefahren, Energie | Stromkreis-Leitungen und Lampe an/aus, Zeitleisten, Körbe der Sortier-Motoren |
| Sachunterricht, übernommen | Pilze, Hygiene | Bilder aus dem alten Repo (Canva, gleicher Stil) | – |
| Sachunterricht, später | S8, S10–S14 und weitere Themen | eigene Bögen, sobald die Themen anstehen (Phase 6) | Verkehrszeichen und Karten immer im Code (KI-Bilder sind dort fehlerhaft) |
| Werkzeuge | W1–W8 | Fach-, Tagesplan- und Sozialform-Symbole (Bogen 2) | Timer, Sanduhr |

**Summe:** 10 Bögen, 57 Seiten, 426 Motive.

## 2. Regeln für die Bögen

- **Einheitlicher Stil:** freundliche Kinderbuch-Illustration mit dunkelgrauen Konturen und warmen Farben (wie die Canva-Bilder im alten Repo, nur durchgehend gleich). Symbole sind bewusst schlichter (flache Piktogramme), damit sie klein lesbar bleiben.
- **Feste Figuren:** Mia, Ben, Emre und Lina. Mia ist an das Mädchen aus den Bildergeschichten im alten Repo angelehnt. Wenn du in Canva noch das alte Figurenblatt hast, lade es bei Bogen 1 als Referenzbild hoch. Lina sitzt im Rollstuhl; der Lehrplan verlangt die Auseinandersetzung mit Vielfalt, und so kommt sie ganz selbstverständlich vor.
- **Weißer Grund, nichts berührt sich, kein Text:** Nur so kann Claude Code die Motive sauber ausschneiden und freistellen.
- **Ein Exemplar pro Bild.** Mengen setzt der Code zusammen. Ausnahme: Mehrzahl-Wortbilder (drei Exemplare).
- **Szenen** sind Hintergründe ohne Personen und ohne Gegenstände, die gezählt werden sollen; der Code setzt Figuren, Preisschilder und Objekte darauf.
- **Keine Verlagsfiguren und keine echten Marken.** Verpackungen bleiben ohne Schrift.

## 3. Auftrag an Claude Code: Bögen zuschneiden

Claude Code legt dazu `werkzeuge-dev/zuschnitt.py` an (nur für die Entwicklung, nicht Teil der Seiten) und geht für jeden Bogen so vor:

1. Bögen aus `inhalte/bilder/_boegen/<kürzel>/` lesen, Seiten in Reihenfolge (Canva nummeriert die PNG-Dateien).
2. **Objekt- und Symbolseiten:** Hintergrund als „fast weiß“ erkennen (Schwelle ca. 245), zusammenhängende Motive finden, nahe Teile eines Motivs zusammenfassen, nach Reihen und Spalten sortieren. Ergibt sich eine andere Anzahl als in der Zuordnung, wird die Seite **nicht** geraten, sondern im Bericht gemeldet.
3. Freistellen: weißen Rand von außen her transparent machen (eingeschlossene weiße Flächen wie Augen bleiben), auf das Motiv zuschneiden, quadratisch mit 6 % Rand auffüllen, 600 × 600 px, WebP (Qualität 85).
4. **Szenenseiten:** im Raster zuschneiden, nicht freistellen, 1600 × 900 px, WebP.
5. Dateinamen und Zielordner aus `grafiken-zuordnung.json` (liegt im Repo unter `auftraege/`).
6. Kontaktbogen `auftraege/kontaktbogen-<kürzel>.png` mit allen Motiven und Dateinamen darunter, damit die Lehrkraft prüfen kann, ob jedes Bild richtig zugeordnet ist.
7. `QUELLEN.md` im Zielordner ergänzen (Canva-Bild-KI, Datum, Bogen).
8. Nach Freigabe die Original-Bögen aus dem Repo entfernen (sie bleiben in der Git-Geschichte).

## 4. Reihenfolge

| Bogen | Bau-Phase | Wann erzeugen |
| --- | --- | --- |
| 1 Figuren, 2 Symbole | 0 | zuerst; legen den Stil fest |
| 3 Mathe Zählen | 2 | vor Phase 2 |
| 6 Anlaute, 7 und 8 Wortbilder | 3 | vor Phase 3 |
| 9 Sinne und Tiere, 10 Wald und Strom | 4 | vor Phase 4 |
| 4 Raum, 5 Größen | 5 | vor Phase 5 |

Tipp: Erst Bogen 1 erzeugen und prüfen. Wenn dir der Stil gefällt, in Canva bei den weiteren Bögen ein Bild aus Bogen 1 als Stil-Referenz angeben, damit alle Bögen zusammenpassen.

---

## 5. Die Prompts und Zuordnungen

### Bogen 1: Kinderfiguren und Gefühle (`figuren`)

Phase 0 · 5 Seiten · 36 Motive · Zielordner `kern/figuren/` · für: Arbeitsaufträge, Mathekonferenz (Lösungswege der Kinder), Hilfe und Rückmeldung, Gefühle-Barometer, Verben

**Prompt für Canva:**

```text
Erstelle eine Präsentation im Querformat 16:9 mit genau 5 Seiten. Die Präsentation ist ein Bilderbogen für Unterrichtsmaterial: Auf jeder Seite stehen nur Illustrationen, ohne Titel, ohne Text und ohne Seitenzahlen.

Stil für alle Bilder: freundliche, hochwertige Kinderbuch-Illustration für Grundschulkinder (6 bis 10 Jahre), klare dunkelgraue Konturen, flächige warme Farben mit sanfter Schattierung, lebendig, aber nicht grell. Auf allen Seiten genau derselbe Stil. Reinweißer Hintergrund, keine Bodenschatten, keine Verzierungen, kein Rahmen, kein Text, keine Buchstaben, keine Zahlen, keine Überschrift. Jedes Motiv vollständig sichtbar, mittig in seinem Feld, mit viel weißem Abstand zu den Nachbarn: Motive berühren und überlappen sich nie. Alle Motive einer Seite ungefähr gleich groß.

Die vier Kinder sehen immer gleich aus: MIA (8 Jahre, schwarze Haare mit zwei Zöpfen, grünes Langarmshirt, dunkle Latzhose, weiße Turnschuhe), BEN (8 Jahre, kurze blonde Haare, blauer Kapuzenpulli, Jeans, rote Turnschuhe), EMRE (8 Jahre, dunkelbraune Locken, runde Brille, orangefarbenes T-Shirt, graue Hose), LINA (8 Jahre, rotbraune schulterlange Haare, gelber Pullover, sitzt in einem blauen Rollstuhl).

Seite 1: 4 Motive nebeneinander in einer Reihe, in dieser Reihenfolge von links oben nach rechts unten:
1. MIA, ganzer Körper, steht frontal und lächelt
2. BEN, ganzer Körper, steht frontal und lächelt
3. EMRE, ganzer Körper, steht frontal und lächelt
4. LINA im Rollstuhl, ganzer Körper, frontal, lächelt

Seite 2: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. MIA zeigt mit ausgestrecktem Arm nach rechts
2. MIA denkt nach, Hand am Kinn, Blick nach oben
3. MIA meldet sich mit gestrecktem Arm
4. MIA freut sich, beide Arme hoch
5. BEN zeigt mit ausgestrecktem Arm nach rechts
6. BEN denkt nach, Hand am Kinn, Blick nach oben
7. BEN meldet sich mit gestrecktem Arm
8. BEN freut sich, beide Arme hoch

Seite 3: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. EMRE zeigt mit ausgestrecktem Arm nach rechts
2. EMRE denkt nach, Hand am Kinn, Blick nach oben
3. EMRE meldet sich mit gestrecktem Arm
4. EMRE freut sich, beide Arme hoch
5. LINA im Rollstuhl zeigt mit ausgestrecktem Arm nach rechts
6. LINA im Rollstuhl denkt nach, Hand am Kinn
7. LINA im Rollstuhl meldet sich mit gestrecktem Arm
8. LINA im Rollstuhl freut sich, beide Arme hoch

Seite 4: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. MIA, Oberkörper, erklärt etwas mit offener Hand, freundlich
2. BEN, Oberkörper, erklärt etwas mit offener Hand
3. EMRE, Oberkörper, erklärt etwas mit offener Hand
4. LINA, Oberkörper, erklärt etwas mit offener Hand
5. MIA, Oberkörper, zuckt unsicher mit den Schultern
6. BEN, Oberkörper, zuckt unsicher mit den Schultern
7. EMRE, Oberkörper, zuckt unsicher mit den Schultern
8. LINA, Oberkörper, zuckt unsicher mit den Schultern

Seite 5: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. Kindergesicht mit Schultern, fröhlich lachend
2. Kindergesicht, traurig mit einer kleinen Träne
3. Kindergesicht, wütend mit zusammengezogenen Augenbrauen
4. Kindergesicht, ängstlich mit großen Augen
5. Kindergesicht, überrascht mit offenem Mund
6. Kindergesicht, müde und gähnend
7. Kindergesicht, stolz mit erhobenem Kinn und Lächeln
8. Kindergesicht, aufgeregt und kribbelig, leuchtende Augen

Halte die Reihenfolge und die Anzahl der Motive auf jeder Seite genau ein.
```

**Zuordnung für Claude Code** (Seite, Position von links oben nach rechts unten → Datei):

| Seite | Pos. | Datei | Motiv |
| --- | --- | --- | --- |
| 1 | 1 | `mia.webp` | MIA, ganzer Körper, steht frontal und lächelt |
| 1 | 2 | `ben.webp` | BEN, ganzer Körper, steht frontal und lächelt |
| 1 | 3 | `emre.webp` | EMRE, ganzer Körper, steht frontal und lächelt |
| 1 | 4 | `lina.webp` | LINA im Rollstuhl, ganzer Körper, frontal, lächelt |
| 2 | 1 | `mia-zeigt.webp` | MIA zeigt mit ausgestrecktem Arm nach rechts |
| 2 | 2 | `mia-denkt.webp` | MIA denkt nach, Hand am Kinn, Blick nach oben |
| 2 | 3 | `mia-meldet.webp` | MIA meldet sich mit gestrecktem Arm |
| 2 | 4 | `mia-freut.webp` | MIA freut sich, beide Arme hoch |
| 2 | 5 | `ben-zeigt.webp` | BEN zeigt mit ausgestrecktem Arm nach rechts |
| 2 | 6 | `ben-denkt.webp` | BEN denkt nach, Hand am Kinn, Blick nach oben |
| 2 | 7 | `ben-meldet.webp` | BEN meldet sich mit gestrecktem Arm |
| 2 | 8 | `ben-freut.webp` | BEN freut sich, beide Arme hoch |
| 3 | 1 | `emre-zeigt.webp` | EMRE zeigt mit ausgestrecktem Arm nach rechts |
| 3 | 2 | `emre-denkt.webp` | EMRE denkt nach, Hand am Kinn, Blick nach oben |
| 3 | 3 | `emre-meldet.webp` | EMRE meldet sich mit gestrecktem Arm |
| 3 | 4 | `emre-freut.webp` | EMRE freut sich, beide Arme hoch |
| 3 | 5 | `lina-zeigt.webp` | LINA im Rollstuhl zeigt mit ausgestrecktem Arm nach rechts |
| 3 | 6 | `lina-denkt.webp` | LINA im Rollstuhl denkt nach, Hand am Kinn |
| 3 | 7 | `lina-meldet.webp` | LINA im Rollstuhl meldet sich mit gestrecktem Arm |
| 3 | 8 | `lina-freut.webp` | LINA im Rollstuhl freut sich, beide Arme hoch |
| 4 | 1 | `mia-erklaert.webp` | MIA, Oberkörper, erklärt etwas mit offener Hand, freundlich |
| 4 | 2 | `ben-erklaert.webp` | BEN, Oberkörper, erklärt etwas mit offener Hand |
| 4 | 3 | `emre-erklaert.webp` | EMRE, Oberkörper, erklärt etwas mit offener Hand |
| 4 | 4 | `lina-erklaert.webp` | LINA, Oberkörper, erklärt etwas mit offener Hand |
| 4 | 5 | `mia-unsicher.webp` | MIA, Oberkörper, zuckt unsicher mit den Schultern |
| 4 | 6 | `ben-unsicher.webp` | BEN, Oberkörper, zuckt unsicher mit den Schultern |
| 4 | 7 | `emre-unsicher.webp` | EMRE, Oberkörper, zuckt unsicher mit den Schultern |
| 4 | 8 | `lina-unsicher.webp` | LINA, Oberkörper, zuckt unsicher mit den Schultern |
| 5 | 1 | `gefuehl-froh.webp` | Kindergesicht mit Schultern, fröhlich lachend |
| 5 | 2 | `gefuehl-traurig.webp` | Kindergesicht, traurig mit einer kleinen Träne |
| 5 | 3 | `gefuehl-wuetend.webp` | Kindergesicht, wütend mit zusammengezogenen Augenbrauen |
| 5 | 4 | `gefuehl-aengstlich.webp` | Kindergesicht, ängstlich mit großen Augen |
| 5 | 5 | `gefuehl-ueberrascht.webp` | Kindergesicht, überrascht mit offenem Mund |
| 5 | 6 | `gefuehl-muede.webp` | Kindergesicht, müde und gähnend |
| 5 | 7 | `gefuehl-stolz.webp` | Kindergesicht, stolz mit erhobenem Kinn und Lächeln |
| 5 | 8 | `gefuehl-aufgeregt.webp` | Kindergesicht, aufgeregt und kribbelig, leuchtende Augen |

### Bogen 2: Symbole für Aufträge, Sozialformen, Strategien und Tagesplan (`symbole`)

Phase 0 und 6 · 5 Seiten · 40 Motive · Zielordner `kern/symbole/` · für: Arbeitsauftrag-Karten (G10), Rechtschreibstrategien (D9), Tagesplan (W1), Sozialformen (W3)

**Prompt für Canva:**

```text
Erstelle eine Präsentation im Querformat 16:9 mit genau 5 Seiten. Die Präsentation ist ein Bilderbogen für Unterrichtsmaterial: Auf jeder Seite stehen nur Illustrationen, ohne Titel, ohne Text und ohne Seitenzahlen.

Stil für alle Bilder: einfache, flache Piktogramme für eine Grundschul-Tafel, dicke abgerundete dunkelgraue Linien, höchstens zwei ruhige Füllfarben pro Symbol (warmes Blau und Gelb), sofort erkennbar auch klein. Auf allen Seiten genau derselbe Stil. Reinweißer Hintergrund, kein Text, keine Buchstaben, keine Zahlen, kein Kreis oder Kasten um das Symbol. Jedes Symbol mittig in seinem Feld, mit viel weißem Abstand zu den Nachbarn.

Seite 1: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. Symbol lesen: offenes Buch mit Auge darüber
2. Symbol schreiben: Bleistift, der eine Wellenlinie schreibt
3. Symbol rechnen: Pluszeichen und Minuszeichen auf einem Rechenblatt
4. Symbol legen: Hand legt ein rundes Plättchen
5. Symbol zeichnen: Lineal und Bleistift
6. Symbol sprechen: Kopf im Profil mit Sprechblase
7. Symbol zuhören: Ohr mit Schallwellen
8. Symbol nachdenken und begründen: Kopf im Profil mit Glühbirne

Seite 2: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. Symbol Einzelarbeit: ein Kind am Tisch
2. Symbol Partnerarbeit: zwei Kinder nebeneinander
3. Symbol Gruppenarbeit: vier Kinder um einen Tisch
4. Symbol Sitzkreis: Stühle im Kreis von oben
5. Symbol leise arbeiten: Finger vor dem Mund
6. Symbol flüstern: Mund nah an einem Ohr
7. Symbol melden: erhobene Hand
8. Symbol aufräumen: Kiste mit Stiften und Heft

Seite 3: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. Symbol Silben schwingen: Hand mit zwei Bögen darunter
2. Symbol verlängern: Gummiband, das in beide Richtungen gezogen wird
3. Symbol ableiten: kleiner Baum mit Pfeil zu mehreren Bäumen
4. Symbol Wörter zerlegen: Schere schneidet einen Streifen
5. Symbol merken: Kopf mit Knoten-Schleife
6. Symbol nachschlagen: dickes Wörterbuch mit Lupe
7. Symbol deutlich mitsprechen: lächelnder Mund mit Schallbogen
8. Symbol Rechtschreib-Detektiv: Lupe mit Fragezeichen-Form

Seite 4: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. Symbol Deutsch: Füller und aufgeschlagenes Heft
2. Symbol Mathematik: Lineal, Zirkel und Spielwürfel
3. Symbol Sachunterricht: Lupe über einem Blatt
4. Symbol Englisch: zwei Sprechblasen und kleine Weltkugel
5. Symbol Sport: Turnschuh und Ball
6. Symbol Musik: Notenpaar und Blockflöte
7. Symbol Kunst: Pinsel und Farbpalette
8. Symbol Religion und Philosophie: Kerze und Herz

Seite 5: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. Symbol Frühstück: Brotdose und Apfel
2. Symbol Pause: Schaukel auf dem Schulhof
3. Symbol Mittagessen: Teller mit Besteck
4. Symbol Morgenkreis: Sonne über einem Stuhlkreis
5. Symbol Klassenrat: Tisch mit drei Sprechblasen
6. Symbol Bücherei: Bücherregal
7. Symbol Ausflug: Bus mit Wanderrucksack
8. Symbol Schulschluss: Schulranzen vor einem Haus

Halte die Reihenfolge und die Anzahl der Motive auf jeder Seite genau ein.
```

**Zuordnung für Claude Code** (Seite, Position von links oben nach rechts unten → Datei):

| Seite | Pos. | Datei | Motiv |
| --- | --- | --- | --- |
| 1 | 1 | `auftrag-lesen.webp` | Symbol lesen: offenes Buch mit Auge darüber |
| 1 | 2 | `auftrag-schreiben.webp` | Symbol schreiben: Bleistift, der eine Wellenlinie schreibt |
| 1 | 3 | `auftrag-rechnen.webp` | Symbol rechnen: Pluszeichen und Minuszeichen auf einem Rechenblatt |
| 1 | 4 | `auftrag-legen.webp` | Symbol legen: Hand legt ein rundes Plättchen |
| 1 | 5 | `auftrag-zeichnen.webp` | Symbol zeichnen: Lineal und Bleistift |
| 1 | 6 | `auftrag-sprechen.webp` | Symbol sprechen: Kopf im Profil mit Sprechblase |
| 1 | 7 | `auftrag-zuhoeren.webp` | Symbol zuhören: Ohr mit Schallwellen |
| 1 | 8 | `auftrag-nachdenken.webp` | Symbol nachdenken und begründen: Kopf im Profil mit Glühbirne |
| 2 | 1 | `sozial-allein.webp` | Symbol Einzelarbeit: ein Kind am Tisch |
| 2 | 2 | `sozial-partner.webp` | Symbol Partnerarbeit: zwei Kinder nebeneinander |
| 2 | 3 | `sozial-gruppe.webp` | Symbol Gruppenarbeit: vier Kinder um einen Tisch |
| 2 | 4 | `sozial-sitzkreis.webp` | Symbol Sitzkreis: Stühle im Kreis von oben |
| 2 | 5 | `regel-leise.webp` | Symbol leise arbeiten: Finger vor dem Mund |
| 2 | 6 | `regel-fluestern.webp` | Symbol flüstern: Mund nah an einem Ohr |
| 2 | 7 | `regel-melden.webp` | Symbol melden: erhobene Hand |
| 2 | 8 | `regel-aufraeumen.webp` | Symbol aufräumen: Kiste mit Stiften und Heft |
| 3 | 1 | `strategie-schwingen.webp` | Symbol Silben schwingen: Hand mit zwei Bögen darunter |
| 3 | 2 | `strategie-verlaengern.webp` | Symbol verlängern: Gummiband, das in beide Richtungen gezogen wird |
| 3 | 3 | `strategie-ableiten.webp` | Symbol ableiten: kleiner Baum mit Pfeil zu mehreren Bäumen |
| 3 | 4 | `strategie-zerlegen.webp` | Symbol Wörter zerlegen: Schere schneidet einen Streifen |
| 3 | 5 | `strategie-merken.webp` | Symbol merken: Kopf mit Knoten-Schleife |
| 3 | 6 | `strategie-nachschlagen.webp` | Symbol nachschlagen: dickes Wörterbuch mit Lupe |
| 3 | 7 | `strategie-mitsprechen.webp` | Symbol deutlich mitsprechen: lächelnder Mund mit Schallbogen |
| 3 | 8 | `strategie-detektiv.webp` | Symbol Rechtschreib-Detektiv: Lupe mit Fragezeichen-Form |
| 4 | 1 | `fach-deutsch.webp` | Symbol Deutsch: Füller und aufgeschlagenes Heft |
| 4 | 2 | `fach-mathe.webp` | Symbol Mathematik: Lineal, Zirkel und Spielwürfel |
| 4 | 3 | `fach-sachunterricht.webp` | Symbol Sachunterricht: Lupe über einem Blatt |
| 4 | 4 | `fach-englisch.webp` | Symbol Englisch: zwei Sprechblasen und kleine Weltkugel |
| 4 | 5 | `fach-sport.webp` | Symbol Sport: Turnschuh und Ball |
| 4 | 6 | `fach-musik.webp` | Symbol Musik: Notenpaar und Blockflöte |
| 4 | 7 | `fach-kunst.webp` | Symbol Kunst: Pinsel und Farbpalette |
| 4 | 8 | `fach-religion.webp` | Symbol Religion und Philosophie: Kerze und Herz |
| 5 | 1 | `tag-fruehstueck.webp` | Symbol Frühstück: Brotdose und Apfel |
| 5 | 2 | `tag-pause.webp` | Symbol Pause: Schaukel auf dem Schulhof |
| 5 | 3 | `tag-mittagessen.webp` | Symbol Mittagessen: Teller mit Besteck |
| 5 | 4 | `tag-morgenkreis.webp` | Symbol Morgenkreis: Sonne über einem Stuhlkreis |
| 5 | 5 | `tag-klassenrat.webp` | Symbol Klassenrat: Tisch mit drei Sprechblasen |
| 5 | 6 | `tag-buecherei.webp` | Symbol Bücherei: Bücherregal |
| 5 | 7 | `tag-ausflug.webp` | Symbol Ausflug: Bus mit Wanderrucksack |
| 5 | 8 | `tag-schulschluss.webp` | Symbol Schulschluss: Schulranzen vor einem Haus |

### Bogen 3: Mathe: Zählobjekte, Behälter und Sachsituationen (`mathe-zaehlen`)

Phase 2 · 6 Seiten · 40 Motive · Zielordner `inhalte/bilder/mathe/` · für: Rechengeschichten und Operationsverständnis (M10, M12), Blitzblick-Kontexte (M1), Sachaufgaben (M36), Umfragen (M37). Mengen setzt der Code aus Einzelobjekten zusammen.

**Prompt für Canva:**

```text
Erstelle eine Präsentation im Querformat 16:9 mit genau 6 Seiten. Die Präsentation ist ein Bilderbogen für Unterrichtsmaterial: Auf jeder Seite stehen nur Illustrationen, ohne Titel, ohne Text und ohne Seitenzahlen.

Stil für alle Bilder: freundliche, hochwertige Kinderbuch-Illustration für Grundschulkinder (6 bis 10 Jahre), klare dunkelgraue Konturen, flächige warme Farben mit sanfter Schattierung, lebendig, aber nicht grell. Auf allen Seiten genau derselbe Stil. Reinweißer Hintergrund, keine Bodenschatten, keine Verzierungen, kein Rahmen, kein Text, keine Buchstaben, keine Zahlen, keine Überschrift. Jedes Motiv vollständig sichtbar, mittig in seinem Feld, mit viel weißem Abstand zu den Nachbarn: Motive berühren und überlappen sich nie. Alle Motive einer Seite ungefähr gleich groß.

Jedes Motiv zeigt genau EIN Exemplar.

Ausnahme für die als Szene bezeichneten Seiten: Stil: freundliche, hochwertige Kinderbuch-Illustration, klare dunkelgraue Konturen, warme flächige Farben, ruhige Gestaltung mit großen freien Flächen. Jede Szene ist ein eigenes Querformat-Bild (16:9), deutlich durch weißen Abstand von den anderen getrennt. Kein Text, keine Schilder mit Schrift, keine Zahlen, keine Preise.

Seite 1: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein roter Apfel
2. eine grüne Birne
3. eine gelbe Banane
4. eine Erdbeere
5. eine einzelne Kirsche mit Stiel
6. ein Schoko-Muffin
7. ein runder Keks
8. ein braunes Ei

Seite 2: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein bunter Spielball
2. eine Glasmurmel
3. ein Buntstift
4. ein geschlossenes Buch
5. ein rotes Spielzeugauto
6. ein Teddybär
7. ein Holzkreisel
8. ein Spiel-Baustein

Seite 3: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine Blume mit Stiel
2. ein Marienkäfer von der Seite
3. ein bunter Fisch
4. ein kleiner Vogel
5. ein Schmetterling
6. eine Schnecke mit Haus
7. eine Muschel
8. eine glänzende Kastanie

Seite 4: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein leerer Teller, leicht von oben
2. ein leerer Weidenkorb
3. eine leere Schale
4. eine leere Papiertüte
5. eine leere Vase
6. eine offene leere Holzkiste
7. ein leeres Aquarium mit Wasser
8. eine offene leere Keksdose

Seite 5 (Szene): 4 Szenen in 2 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. Bäckerei-Theke von vorne, Theke und Regale leer, ohne Personen
2. Obststand auf dem Wochenmarkt, Kisten leer, ohne Personen
3. Zoo-Eingang mit Kassenhäuschen, ohne Personen
4. Stand auf einem Schulfest mit Tisch und Wimpelkette, Tisch leer, ohne Personen

Seite 6 (Szene): 4 Szenen in 2 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. Bushaltestelle mit wartendem Bus, ohne Personen
2. Spielplatz mit Rutsche, Schaukel und Sandkasten, ohne Personen
3. Supermarkt-Kasse mit leerem Förderband, ohne Personen
4. Eingang eines Schwimmbads mit Kasse, ohne Personen

Halte die Reihenfolge und die Anzahl der Motive auf jeder Seite genau ein.
```

**Zuordnung für Claude Code** (Seite, Position von links oben nach rechts unten → Datei):

| Seite | Pos. | Datei | Motiv |
| --- | --- | --- | --- |
| 1 | 1 | `apfel.webp` | ein roter Apfel |
| 1 | 2 | `birne.webp` | eine grüne Birne |
| 1 | 3 | `banane.webp` | eine gelbe Banane |
| 1 | 4 | `erdbeere.webp` | eine Erdbeere |
| 1 | 5 | `kirsche.webp` | eine einzelne Kirsche mit Stiel |
| 1 | 6 | `muffin.webp` | ein Schoko-Muffin |
| 1 | 7 | `keks.webp` | ein runder Keks |
| 1 | 8 | `ei.webp` | ein braunes Ei |
| 2 | 1 | `ball.webp` | ein bunter Spielball |
| 2 | 2 | `murmel.webp` | eine Glasmurmel |
| 2 | 3 | `stift.webp` | ein Buntstift |
| 2 | 4 | `buch.webp` | ein geschlossenes Buch |
| 2 | 5 | `spielauto.webp` | ein rotes Spielzeugauto |
| 2 | 6 | `teddy.webp` | ein Teddybär |
| 2 | 7 | `kreisel.webp` | ein Holzkreisel |
| 2 | 8 | `baustein.webp` | ein Spiel-Baustein |
| 3 | 1 | `blume.webp` | eine Blume mit Stiel |
| 3 | 2 | `marienkaefer.webp` | ein Marienkäfer von der Seite |
| 3 | 3 | `fisch.webp` | ein bunter Fisch |
| 3 | 4 | `vogel.webp` | ein kleiner Vogel |
| 3 | 5 | `schmetterling.webp` | ein Schmetterling |
| 3 | 6 | `schnecke.webp` | eine Schnecke mit Haus |
| 3 | 7 | `muschel.webp` | eine Muschel |
| 3 | 8 | `kastanie.webp` | eine glänzende Kastanie |
| 4 | 1 | `teller.webp` | ein leerer Teller, leicht von oben |
| 4 | 2 | `korb.webp` | ein leerer Weidenkorb |
| 4 | 3 | `schale.webp` | eine leere Schale |
| 4 | 4 | `tuete.webp` | eine leere Papiertüte |
| 4 | 5 | `vase.webp` | eine leere Vase |
| 4 | 6 | `kiste.webp` | eine offene leere Holzkiste |
| 4 | 7 | `aquarium.webp` | ein leeres Aquarium mit Wasser |
| 4 | 8 | `keksdose.webp` | eine offene leere Keksdose |
| 5 | 1 | `szene-baeckerei.webp` | Bäckerei-Theke von vorne, Theke und Regale leer, ohne Personen |
| 5 | 2 | `szene-markt.webp` | Obststand auf dem Wochenmarkt, Kisten leer, ohne Personen |
| 5 | 3 | `szene-zoo.webp` | Zoo-Eingang mit Kassenhäuschen, ohne Personen |
| 5 | 4 | `szene-schulfest.webp` | Stand auf einem Schulfest mit Tisch und Wimpelkette, Tisch leer, ohne Personen |
| 6 | 1 | `szene-bus.webp` | Bushaltestelle mit wartendem Bus, ohne Personen |
| 6 | 2 | `szene-spielplatz.webp` | Spielplatz mit Rutsche, Schaukel und Sandkasten, ohne Personen |
| 6 | 3 | `szene-supermarkt.webp` | Supermarkt-Kasse mit leerem Förderband, ohne Personen |
| 6 | 4 | `szene-schwimmbad.webp` | Eingang eines Schwimmbads mit Kasse, ohne Personen |

### Bogen 4: Mathe: Körper, Lage, Wege, Symmetrie (`mathe-raum`)

Phase 5 · 6 Seiten · 41 Motive · Zielordner `inhalte/bilder/mathe/` · für: Körper (M27), Lagebeziehungen und Wege (M21), Programmieren (S9), Symmetrie (M24)

**Prompt für Canva:**

```text
Erstelle eine Präsentation im Querformat 16:9 mit genau 6 Seiten. Die Präsentation ist ein Bilderbogen für Unterrichtsmaterial: Auf jeder Seite stehen nur Illustrationen, ohne Titel, ohne Text und ohne Seitenzahlen.

Stil für alle Bilder: freundliche, hochwertige Kinderbuch-Illustration für Grundschulkinder (6 bis 10 Jahre), klare dunkelgraue Konturen, flächige warme Farben mit sanfter Schattierung, lebendig, aber nicht grell. Auf allen Seiten genau derselbe Stil. Reinweißer Hintergrund, keine Bodenschatten, keine Verzierungen, kein Rahmen, kein Text, keine Buchstaben, keine Zahlen, keine Überschrift. Jedes Motiv vollständig sichtbar, mittig in seinem Feld, mit viel weißem Abstand zu den Nachbarn: Motive berühren und überlappen sich nie. Alle Motive einer Seite ungefähr gleich groß.

Ausnahme für die als Szene bezeichneten Seiten: Stil: freundliche, hochwertige Kinderbuch-Illustration, klare dunkelgraue Konturen, warme flächige Farben, ruhige Gestaltung mit großen freien Flächen. Jede Szene ist ein eigenes Querformat-Bild (16:9), deutlich durch weißen Abstand von den anderen getrennt. Kein Text, keine Schilder mit Schrift, keine Zahlen, keine Preise.

Seite 1: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Spielwürfel (Würfel), schräg von oben, Punkte nur angedeutet
2. ein würfelförmiges Geschenkpaket
3. ein geschlossener Schuhkarton (Quader)
4. ein Ziegelstein (Quader)
5. eine Orange (Kugel)
6. eine Konservendose ohne Etikett-Schrift (Zylinder)
7. eine leere Eiswaffel (Kegel)
8. ein pyramidenförmiges Zelt (Pyramide)

Seite 2: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine dicke Kerze (Zylinder)
2. ein Verkehrskegel (Kegel)
3. eine große Glaskugel (Kugel)
4. eine quaderförmige Saftpackung ohne Schrift
5. eine Steinpyramide in der Wüste, freigestellt
6. eine Küchenpapierrolle (Zylinder)
7. ein Partyhut (Kegel)
8. ein Holz-Bauklotz als Würfel

Seite 3 (Szene): eine einzige Szene, die die ganze Seite füllt, in dieser Reihenfolge von links oben nach rechts unten:
1. Kinderzimmer von vorne: Tisch, Stuhl, Regal mit leeren Fächern, Bett, offene Spielzeugkiste; ohne Tiere, ohne Spielzeug, ohne Personen; viel freie Fläche auf und unter den Möbeln

Seite 4: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine sitzende Katze von der Seite
2. ein sitzender Hund von der Seite
3. eine kleine Maus
4. ein Kinderschuh
5. eine Wollmütze
6. ein Kuscheltier-Hase
7. ein Kinderrucksack
8. eine kleine Tischlampe

Seite 5: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein freundlicher kleiner Roboter, genau von oben gesehen, schaut nach oben
2. derselbe Roboter von vorne
3. ein Marienkäfer genau von oben, Kopf nach oben
4. eine Zielflagge ohne Muster
5. eine Schatztruhe
6. ein Baum genau von oben
7. ein großer Stein genau von oben
8. ein kleines Haus genau von oben, rotes Dach

Seite 6: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Schmetterling genau von oben, perfekt spiegelsymmetrisch
2. ein anderer Schmetterling, perfekt spiegelsymmetrisch
3. ein Käfer von oben, perfekt spiegelsymmetrisch
4. ein Ahornblatt, perfekt spiegelsymmetrisch
5. ein Lindenblatt, perfekt spiegelsymmetrisch
6. eine Libelle von oben, perfekt spiegelsymmetrisch
7. eine Schneeflocke
8. ein Tannenbaum von vorne, perfekt spiegelsymmetrisch

Halte die Reihenfolge und die Anzahl der Motive auf jeder Seite genau ein.
```

**Zuordnung für Claude Code** (Seite, Position von links oben nach rechts unten → Datei):

| Seite | Pos. | Datei | Motiv |
| --- | --- | --- | --- |
| 1 | 1 | `koerper-spielwuerfel.webp` | ein Spielwürfel (Würfel), schräg von oben, Punkte nur angedeutet |
| 1 | 2 | `koerper-geschenk.webp` | ein würfelförmiges Geschenkpaket |
| 1 | 3 | `koerper-schuhkarton.webp` | ein geschlossener Schuhkarton (Quader) |
| 1 | 4 | `koerper-ziegel.webp` | ein Ziegelstein (Quader) |
| 1 | 5 | `koerper-orange.webp` | eine Orange (Kugel) |
| 1 | 6 | `koerper-dose.webp` | eine Konservendose ohne Etikett-Schrift (Zylinder) |
| 1 | 7 | `koerper-eistuete.webp` | eine leere Eiswaffel (Kegel) |
| 1 | 8 | `koerper-zelt.webp` | ein pyramidenförmiges Zelt (Pyramide) |
| 2 | 1 | `koerper-kerze.webp` | eine dicke Kerze (Zylinder) |
| 2 | 2 | `koerper-pylone.webp` | ein Verkehrskegel (Kegel) |
| 2 | 3 | `koerper-murmel.webp` | eine große Glaskugel (Kugel) |
| 2 | 4 | `koerper-tetrapack.webp` | eine quaderförmige Saftpackung ohne Schrift |
| 2 | 5 | `koerper-pyramide.webp` | eine Steinpyramide in der Wüste, freigestellt |
| 2 | 6 | `koerper-rolle.webp` | eine Küchenpapierrolle (Zylinder) |
| 2 | 7 | `koerper-partyhut.webp` | ein Partyhut (Kegel) |
| 2 | 8 | `koerper-bauklotz.webp` | ein Holz-Bauklotz als Würfel |
| 3 | 1 | `szene-kinderzimmer.webp` | Kinderzimmer von vorne: Tisch, Stuhl, Regal mit leeren Fächern, Bett, offene Spielzeugkiste; ohne Tiere, ohne Spielzeug, ohne Personen; viel freie Fläche auf und unter den Möbeln |
| 4 | 1 | `lage-katze.webp` | eine sitzende Katze von der Seite |
| 4 | 2 | `lage-hund.webp` | ein sitzender Hund von der Seite |
| 4 | 3 | `lage-maus.webp` | eine kleine Maus |
| 4 | 4 | `lage-schuh.webp` | ein Kinderschuh |
| 4 | 5 | `lage-muetze.webp` | eine Wollmütze |
| 4 | 6 | `lage-hase.webp` | ein Kuscheltier-Hase |
| 4 | 7 | `lage-rucksack.webp` | ein Kinderrucksack |
| 4 | 8 | `lage-lampe.webp` | eine kleine Tischlampe |
| 5 | 1 | `weg-roboter-oben.webp` | ein freundlicher kleiner Roboter, genau von oben gesehen, schaut nach oben |
| 5 | 2 | `weg-roboter-vorne.webp` | derselbe Roboter von vorne |
| 5 | 3 | `weg-kaefer-oben.webp` | ein Marienkäfer genau von oben, Kopf nach oben |
| 5 | 4 | `weg-flagge.webp` | eine Zielflagge ohne Muster |
| 5 | 5 | `weg-schatztruhe.webp` | eine Schatztruhe |
| 5 | 6 | `weg-baum-oben.webp` | ein Baum genau von oben |
| 5 | 7 | `weg-stein-oben.webp` | ein großer Stein genau von oben |
| 5 | 8 | `weg-haus-oben.webp` | ein kleines Haus genau von oben, rotes Dach |
| 6 | 1 | `sym-schmetterling.webp` | ein Schmetterling genau von oben, perfekt spiegelsymmetrisch |
| 6 | 2 | `sym-schmetterling-2.webp` | ein anderer Schmetterling, perfekt spiegelsymmetrisch |
| 6 | 3 | `sym-kaefer.webp` | ein Käfer von oben, perfekt spiegelsymmetrisch |
| 6 | 4 | `sym-ahornblatt.webp` | ein Ahornblatt, perfekt spiegelsymmetrisch |
| 6 | 5 | `sym-lindenblatt.webp` | ein Lindenblatt, perfekt spiegelsymmetrisch |
| 6 | 6 | `sym-libelle.webp` | eine Libelle von oben, perfekt spiegelsymmetrisch |
| 6 | 7 | `sym-schneeflocke.webp` | eine Schneeflocke |
| 6 | 8 | `sym-tannenbaum.webp` | ein Tannenbaum von vorne, perfekt spiegelsymmetrisch |

### Bogen 5: Mathe: Größen, Daten und Kombinatorik (`mathe-groessen`)

Phase 5 · 7 Seiten · 56 Motive · Zielordner `inhalte/bilder/mathe/` · für: Stützpunktvorstellungen (M32), Waage (M33), Messen (M31), Datenmengen (M34), Umfragen (M37), Kombinatorik (M39), Wetter (S14)

**Prompt für Canva:**

```text
Erstelle eine Präsentation im Querformat 16:9 mit genau 7 Seiten. Die Präsentation ist ein Bilderbogen für Unterrichtsmaterial: Auf jeder Seite stehen nur Illustrationen, ohne Titel, ohne Text und ohne Seitenzahlen.

Stil für alle Bilder: freundliche, hochwertige Kinderbuch-Illustration für Grundschulkinder (6 bis 10 Jahre), klare dunkelgraue Konturen, flächige warme Farben mit sanfter Schattierung, lebendig, aber nicht grell. Auf allen Seiten genau derselbe Stil. Reinweißer Hintergrund, keine Bodenschatten, keine Verzierungen, kein Rahmen, kein Text, keine Buchstaben, keine Zahlen, keine Überschrift. Jedes Motiv vollständig sichtbar, mittig in seinem Feld, mit viel weißem Abstand zu den Nachbarn: Motive berühren und überlappen sich nie. Alle Motive einer Seite ungefähr gleich groß.

Auf Seite 3 alle Gegenstände genau von oben, flach liegend, waagerecht ausgerichtet.

Seite 1: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Kinder-Zeigefinger von vorne
2. eine Zimmertür
3. eine Tafel Schokolade in neutraler Verpackung ohne Schrift
4. ein Päckchen Butter ohne Schrift
5. eine Packung Mehl ohne Schrift
6. eine Flasche Wasser
7. eine Büroklammer
8. ein Familienauto

Seite 2: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Elefant
2. eine Ananas
3. ein Kürbis
4. eine Feder
5. ein Teelöffel
6. eine Tasse
7. ein Eimer
8. eine Badewanne

Seite 3: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Bleistift
2. ein Radiergummi
3. ein Anspitzer
4. ein Schlüssel
5. eine Kinderschere
6. ein kurzer Buntstift
7. ein Löffel
8. eine Wäscheklammer

Seite 4: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Handy mit einer Sprechblase
2. ein Foto mit Landschaft
3. Kopfhörer mit Musiknote
4. eine Filmklappe
5. ein Buch mit Kopfhörer
6. ein Spiele-Controller
7. ein Briefumschlag mit Blitz-Linien
8. ein Tablet mit Buchseite

Seite 5: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine rosa Eiskugel ohne Waffel
2. eine braune Eiskugel ohne Waffel
3. eine hellgelbe Eiskugel ohne Waffel
4. eine hellgrüne Eiskugel ohne Waffel
5. eine leere Eiswaffel
6. ein rotes T-Shirt
7. ein blaues T-Shirt
8. ein gelbes T-Shirt

Seite 6: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine Jeans
2. eine grüne Hose
3. ein Hamster
4. ein Kaninchen
5. ein Meerschweinchen
6. ein Wellensittich
7. ein Goldfisch
8. eine Schildkröte

Seite 7: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Paar Kinder-Turnschuhe (zu Fuß)
2. ein Kinderfahrrad
3. ein Tretroller
4. Wettersymbol Sonne
5. Wettersymbol Wolke
6. Wettersymbol Regenwolke
7. Wettersymbol Schneewolke
8. Wettersymbol Gewitterwolke mit Blitz

Halte die Reihenfolge und die Anzahl der Motive auf jeder Seite genau ein.
```

**Zuordnung für Claude Code** (Seite, Position von links oben nach rechts unten → Datei):

| Seite | Pos. | Datei | Motiv |
| --- | --- | --- | --- |
| 1 | 1 | `stuetz-finger.webp` | ein Kinder-Zeigefinger von vorne |
| 1 | 2 | `stuetz-tuer.webp` | eine Zimmertür |
| 1 | 3 | `stuetz-schokolade.webp` | eine Tafel Schokolade in neutraler Verpackung ohne Schrift |
| 1 | 4 | `stuetz-butter.webp` | ein Päckchen Butter ohne Schrift |
| 1 | 5 | `stuetz-mehl.webp` | eine Packung Mehl ohne Schrift |
| 1 | 6 | `stuetz-wasserflasche.webp` | eine Flasche Wasser |
| 1 | 7 | `stuetz-bueroklammer.webp` | eine Büroklammer |
| 1 | 8 | `stuetz-auto.webp` | ein Familienauto |
| 2 | 1 | `gewicht-elefant.webp` | ein Elefant |
| 2 | 2 | `gewicht-ananas.webp` | eine Ananas |
| 2 | 3 | `gewicht-kuerbis.webp` | ein Kürbis |
| 2 | 4 | `gewicht-feder.webp` | eine Feder |
| 2 | 5 | `raum-teeloeffel.webp` | ein Teelöffel |
| 2 | 6 | `raum-tasse.webp` | eine Tasse |
| 2 | 7 | `raum-eimer.webp` | ein Eimer |
| 2 | 8 | `raum-badewanne.webp` | eine Badewanne |
| 3 | 1 | `mess-bleistift.webp` | ein Bleistift |
| 3 | 2 | `mess-radiergummi.webp` | ein Radiergummi |
| 3 | 3 | `mess-spitzer.webp` | ein Anspitzer |
| 3 | 4 | `mess-schluessel.webp` | ein Schlüssel |
| 3 | 5 | `mess-schere.webp` | eine Kinderschere |
| 3 | 6 | `mess-buntstift.webp` | ein kurzer Buntstift |
| 3 | 7 | `mess-loeffel.webp` | ein Löffel |
| 3 | 8 | `mess-klammer.webp` | eine Wäscheklammer |
| 4 | 1 | `daten-nachricht.webp` | ein Handy mit einer Sprechblase |
| 4 | 2 | `daten-foto.webp` | ein Foto mit Landschaft |
| 4 | 3 | `daten-lied.webp` | Kopfhörer mit Musiknote |
| 4 | 4 | `daten-video.webp` | eine Filmklappe |
| 4 | 5 | `daten-hoerbuch.webp` | ein Buch mit Kopfhörer |
| 4 | 6 | `daten-spiel.webp` | ein Spiele-Controller |
| 4 | 7 | `daten-email.webp` | ein Briefumschlag mit Blitz-Linien |
| 4 | 8 | `daten-ebook.webp` | ein Tablet mit Buchseite |
| 5 | 1 | `eis-erdbeere.webp` | eine rosa Eiskugel ohne Waffel |
| 5 | 2 | `eis-schoko.webp` | eine braune Eiskugel ohne Waffel |
| 5 | 3 | `eis-vanille.webp` | eine hellgelbe Eiskugel ohne Waffel |
| 5 | 4 | `eis-pistazie.webp` | eine hellgrüne Eiskugel ohne Waffel |
| 5 | 5 | `eis-waffel.webp` | eine leere Eiswaffel |
| 5 | 6 | `kleid-tshirt-rot.webp` | ein rotes T-Shirt |
| 5 | 7 | `kleid-tshirt-blau.webp` | ein blaues T-Shirt |
| 5 | 8 | `kleid-tshirt-gelb.webp` | ein gelbes T-Shirt |
| 6 | 1 | `kleid-hose-jeans.webp` | eine Jeans |
| 6 | 2 | `kleid-hose-gruen.webp` | eine grüne Hose |
| 6 | 3 | `tier-hamster.webp` | ein Hamster |
| 6 | 4 | `tier-kaninchen.webp` | ein Kaninchen |
| 6 | 5 | `tier-meerschweinchen.webp` | ein Meerschweinchen |
| 6 | 6 | `tier-wellensittich.webp` | ein Wellensittich |
| 6 | 7 | `tier-goldfisch.webp` | ein Goldfisch |
| 6 | 8 | `tier-schildkroete.webp` | eine Schildkröte |
| 7 | 1 | `weg-fuss.webp` | ein Paar Kinder-Turnschuhe (zu Fuß) |
| 7 | 2 | `weg-fahrrad.webp` | ein Kinderfahrrad |
| 7 | 3 | `weg-roller.webp` | ein Tretroller |
| 7 | 4 | `wetter-sonne.webp` | Wettersymbol Sonne |
| 7 | 5 | `wetter-wolke.webp` | Wettersymbol Wolke |
| 7 | 6 | `wetter-regen.webp` | Wettersymbol Regenwolke |
| 7 | 7 | `wetter-schnee.webp` | Wettersymbol Schneewolke |
| 7 | 8 | `wetter-gewitter.webp` | Wettersymbol Gewitterwolke mit Blitz |

### Bogen 6: Deutsch: Anlautbilder (`deutsch-anlaute`)

Phase 3 · 5 Seiten · 40 Motive · Zielordner `inhalte/bilder/deutsch/anlaute/` · für: Anlauttabelle (D1), Buchstaben-Einführung (D2), Silben (D3)

**Prompt für Canva:**

```text
Erstelle eine Präsentation im Querformat 16:9 mit genau 5 Seiten. Die Präsentation ist ein Bilderbogen für Unterrichtsmaterial: Auf jeder Seite stehen nur Illustrationen, ohne Titel, ohne Text und ohne Seitenzahlen.

Stil für alle Bilder: freundliche, hochwertige Kinderbuch-Illustration für Grundschulkinder (6 bis 10 Jahre), klare dunkelgraue Konturen, flächige warme Farben mit sanfter Schattierung, lebendig, aber nicht grell. Auf allen Seiten genau derselbe Stil. Reinweißer Hintergrund, keine Bodenschatten, keine Verzierungen, kein Rahmen, kein Text, keine Buchstaben, keine Zahlen, keine Überschrift. Jedes Motiv vollständig sichtbar, mittig in seinem Feld, mit viel weißem Abstand zu den Nachbarn: Motive berühren und überlappen sich nie. Alle Motive einer Seite ungefähr gleich groß.

Jedes Bild zeigt EIN eindeutig erkennbares Ding, so typisch wie möglich.

Seite 1: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine Ameise
2. eine goldene Getreideähre
3. ein Auto
4. ein brauner Bär
5. eine Blechdose ohne Schrift
6. ein Esel
7. eine Eistüte mit zwei Kugeln
8. eine Eule

Seite 2: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Fisch
2. eine Gabel
3. ein Hut
4. ein Igel
5. ein Jo-Jo
6. eine brennende Kerze
7. eine Leiter
8. eine Maus

Seite 3: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine Kindernase im Profil
2. ein Holzofen
3. eine Flasche Speiseöl ohne Schrift
4. ein Pinsel
5. eine Qualle
6. eine Rakete
7. eine lachende Sonne
8. ein Schaf

Seite 4: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine freundliche Spinne
2. ein Stern
3. eine Tomate
4. ein Uhu
5. eine gefüllte Einkaufstüte aus Papier
6. ein Vogel auf einem Zweig
7. ein Wal
8. ein Zebra

Seite 5: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine freundliche Hexe auf einem Besen
2. ein Pony
3. ein goldener Ring
4. ein Pferd
5. ein Clown
6. ein aufgeschlagenes Buch
7. eine Biene
8. ein Hühnerei

Halte die Reihenfolge und die Anzahl der Motive auf jeder Seite genau ein.
```

**Zuordnung für Claude Code** (Seite, Position von links oben nach rechts unten → Datei):

| Seite | Pos. | Datei | Motiv |
| --- | --- | --- | --- |
| 1 | 1 | `ameise.webp` | eine Ameise |
| 1 | 2 | `aehre.webp` | eine goldene Getreideähre |
| 1 | 3 | `auto.webp` | ein Auto |
| 1 | 4 | `baer.webp` | ein brauner Bär |
| 1 | 5 | `dose.webp` | eine Blechdose ohne Schrift |
| 1 | 6 | `esel.webp` | ein Esel |
| 1 | 7 | `eis.webp` | eine Eistüte mit zwei Kugeln |
| 1 | 8 | `eule.webp` | eine Eule |
| 2 | 1 | `fisch.webp` | ein Fisch |
| 2 | 2 | `gabel.webp` | eine Gabel |
| 2 | 3 | `hut.webp` | ein Hut |
| 2 | 4 | `igel.webp` | ein Igel |
| 2 | 5 | `jojo.webp` | ein Jo-Jo |
| 2 | 6 | `kerze.webp` | eine brennende Kerze |
| 2 | 7 | `leiter.webp` | eine Leiter |
| 2 | 8 | `maus.webp` | eine Maus |
| 3 | 1 | `nase.webp` | eine Kindernase im Profil |
| 3 | 2 | `ofen.webp` | ein Holzofen |
| 3 | 3 | `oel.webp` | eine Flasche Speiseöl ohne Schrift |
| 3 | 4 | `pinsel.webp` | ein Pinsel |
| 3 | 5 | `qualle.webp` | eine Qualle |
| 3 | 6 | `rakete.webp` | eine Rakete |
| 3 | 7 | `sonne.webp` | eine lachende Sonne |
| 3 | 8 | `schaf.webp` | ein Schaf |
| 4 | 1 | `spinne.webp` | eine freundliche Spinne |
| 4 | 2 | `stern.webp` | ein Stern |
| 4 | 3 | `tomate.webp` | eine Tomate |
| 4 | 4 | `uhu.webp` | ein Uhu |
| 4 | 5 | `tuete.webp` | eine gefüllte Einkaufstüte aus Papier |
| 4 | 6 | `vogel.webp` | ein Vogel auf einem Zweig |
| 4 | 7 | `wal.webp` | ein Wal |
| 4 | 8 | `zebra.webp` | ein Zebra |
| 5 | 1 | `hexe.webp` | eine freundliche Hexe auf einem Besen |
| 5 | 2 | `pony.webp` | ein Pony |
| 5 | 3 | `ring.webp` | ein goldener Ring |
| 5 | 4 | `pferd.webp` | ein Pferd |
| 5 | 5 | `clown.webp` | ein Clown |
| 5 | 6 | `buch.webp` | ein aufgeschlagenes Buch |
| 5 | 7 | `biene.webp` | eine Biene |
| 5 | 8 | `ei.webp` | ein Hühnerei |

### Bogen 7: Deutsch: Wortbilder für Silben, Verlängern, Ableiten, Zusammensetzungen (`deutsch-woerter-1`)

Phase 3 · 5 Seiten · 40 Motive · Zielordner `inhalte/bilder/deutsch/woerter/` · für: Silben schwingen (D3), Verlängern (D10), Ableiten (D11), Zusammengesetzte Nomen (D21)

**Prompt für Canva:**

```text
Erstelle eine Präsentation im Querformat 16:9 mit genau 5 Seiten. Die Präsentation ist ein Bilderbogen für Unterrichtsmaterial: Auf jeder Seite stehen nur Illustrationen, ohne Titel, ohne Text und ohne Seitenzahlen.

Stil für alle Bilder: freundliche, hochwertige Kinderbuch-Illustration für Grundschulkinder (6 bis 10 Jahre), klare dunkelgraue Konturen, flächige warme Farben mit sanfter Schattierung, lebendig, aber nicht grell. Auf allen Seiten genau derselbe Stil. Reinweißer Hintergrund, keine Bodenschatten, keine Verzierungen, kein Rahmen, kein Text, keine Buchstaben, keine Zahlen, keine Überschrift. Jedes Motiv vollständig sichtbar, mittig in seinem Feld, mit viel weißem Abstand zu den Nachbarn: Motive berühren und überlappen sich nie. Alle Motive einer Seite ungefähr gleich groß.

Bei Mehrzahl-Bildern zeigt das Bild drei Exemplare nebeneinander.

Seite 1: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine Tafel Schokolade, angebrochen, ohne Schrift
2. ein Krokodil
3. ein Papagei
4. eine Giraffe
5. eine Dampflokomotive
6. eine Wassermelone
7. ein Salatkopf
8. ein Glas Limonade mit Strohhalm

Seite 2: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Hund
2. ein Berg mit Schneespitze
3. ein Einkaufskorb
4. ein Gartenzwerg
5. ein Fahrradreifen
6. ein Zug
7. ein Kleid
8. ein Laib Brot

Seite 3: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Laubbaum
2. drei Laubbäume
3. ein Haus
4. drei Häuser
5. eine Hand
6. zwei Hände
7. ein Apfel
8. drei Äpfel

Seite 4: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine Tür
2. eine Haustür an einer Hauswand
3. ein Haufen Schnee
4. ein Mann
5. ein Schneemann
6. ein nackter Fuß
7. ein Fußball
8. ein Handschuh

Seite 5: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine Regenwolke mit Tropfen
2. ein geschlossener Regenschirm
3. ein aufgespannter Regenschirm
4. eine Sonnenblume
5. ein Apfelbaum mit Äpfeln
6. ein Tisch
7. eine Tischlampe
8. ein Hausschuh

Halte die Reihenfolge und die Anzahl der Motive auf jeder Seite genau ein.
```

**Zuordnung für Claude Code** (Seite, Position von links oben nach rechts unten → Datei):

| Seite | Pos. | Datei | Motiv |
| --- | --- | --- | --- |
| 1 | 1 | `schokolade.webp` | eine Tafel Schokolade, angebrochen, ohne Schrift |
| 1 | 2 | `krokodil.webp` | ein Krokodil |
| 1 | 3 | `papagei.webp` | ein Papagei |
| 1 | 4 | `giraffe.webp` | eine Giraffe |
| 1 | 5 | `lokomotive.webp` | eine Dampflokomotive |
| 1 | 6 | `melone.webp` | eine Wassermelone |
| 1 | 7 | `salat.webp` | ein Salatkopf |
| 1 | 8 | `limonade.webp` | ein Glas Limonade mit Strohhalm |
| 2 | 1 | `hund.webp` | ein Hund |
| 2 | 2 | `berg.webp` | ein Berg mit Schneespitze |
| 2 | 3 | `korb.webp` | ein Einkaufskorb |
| 2 | 4 | `zwerg.webp` | ein Gartenzwerg |
| 2 | 5 | `rad.webp` | ein Fahrradreifen |
| 2 | 6 | `zug.webp` | ein Zug |
| 2 | 7 | `kleid.webp` | ein Kleid |
| 2 | 8 | `brot.webp` | ein Laib Brot |
| 3 | 1 | `baum.webp` | ein Laubbaum |
| 3 | 2 | `baeume.webp` | drei Laubbäume |
| 3 | 3 | `haus.webp` | ein Haus |
| 3 | 4 | `haeuser.webp` | drei Häuser |
| 3 | 5 | `hand.webp` | eine Hand |
| 3 | 6 | `haende.webp` | zwei Hände |
| 3 | 7 | `apfel.webp` | ein Apfel |
| 3 | 8 | `aepfel.webp` | drei Äpfel |
| 4 | 1 | `tuer.webp` | eine Tür |
| 4 | 2 | `haustuer.webp` | eine Haustür an einer Hauswand |
| 4 | 3 | `schnee.webp` | ein Haufen Schnee |
| 4 | 4 | `mann.webp` | ein Mann |
| 4 | 5 | `schneemann.webp` | ein Schneemann |
| 4 | 6 | `fuss.webp` | ein nackter Fuß |
| 4 | 7 | `fussball.webp` | ein Fußball |
| 4 | 8 | `handschuh.webp` | ein Handschuh |
| 5 | 1 | `regen.webp` | eine Regenwolke mit Tropfen |
| 5 | 2 | `schirm.webp` | ein geschlossener Regenschirm |
| 5 | 3 | `regenschirm.webp` | ein aufgespannter Regenschirm |
| 5 | 4 | `sonnenblume.webp` | eine Sonnenblume |
| 5 | 5 | `apfelbaum.webp` | ein Apfelbaum mit Äpfeln |
| 5 | 6 | `tisch.webp` | ein Tisch |
| 5 | 7 | `tischlampe.webp` | eine Tischlampe |
| 5 | 8 | `hausschuh.webp` | ein Hausschuh |

### Bogen 8: Deutsch: Verben, Adjektive, kurze und lange Vokale (`deutsch-woerter-2`)

Phase 3 · 6 Seiten · 48 Motive · Zielordner `inhalte/bilder/deutsch/woerter/` · für: Wortarten (D16), Adjektive (D22), Kurz oder lang (D12)

**Prompt für Canva:**

```text
Erstelle eine Präsentation im Querformat 16:9 mit genau 6 Seiten. Die Präsentation ist ein Bilderbogen für Unterrichtsmaterial: Auf jeder Seite stehen nur Illustrationen, ohne Titel, ohne Text und ohne Seitenzahlen.

Stil für alle Bilder: freundliche, hochwertige Kinderbuch-Illustration für Grundschulkinder (6 bis 10 Jahre), klare dunkelgraue Konturen, flächige warme Farben mit sanfter Schattierung, lebendig, aber nicht grell. Auf allen Seiten genau derselbe Stil. Reinweißer Hintergrund, keine Bodenschatten, keine Verzierungen, kein Rahmen, kein Text, keine Buchstaben, keine Zahlen, keine Überschrift. Jedes Motiv vollständig sichtbar, mittig in seinem Feld, mit viel weißem Abstand zu den Nachbarn: Motive berühren und überlappen sich nie. Alle Motive einer Seite ungefähr gleich groß.

Die vier Kinder sehen immer gleich aus: MIA (8 Jahre, schwarze Haare mit zwei Zöpfen, grünes Langarmshirt, dunkle Latzhose, weiße Turnschuhe), BEN (8 Jahre, kurze blonde Haare, blauer Kapuzenpulli, Jeans, rote Turnschuhe), EMRE (8 Jahre, dunkelbraune Locken, runde Brille, orangefarbenes T-Shirt, graue Hose), LINA (8 Jahre, rotbraune schulterlange Haare, gelber Pullover, sitzt in einem blauen Rollstuhl). Auf den Seiten 1 und 2 macht jeweils eines dieser Kinder die genannte Tätigkeit, ganzer Körper.

Seite 1: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. MIA läuft
2. BEN springt hoch
3. EMRE liest ein Buch
4. LINA schreibt in ein Heft
5. MIA malt mit einem Pinsel
6. BEN singt
7. EMRE schläft
8. LINA isst einen Apfel

Seite 2: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. MIA trinkt aus einem Glas
2. BEN lacht laut
3. EMRE weint
4. MIA schwimmt
5. BEN wirft einen Ball
6. LINA tanzt im Rollstuhl
7. EMRE klettert
8. MIA ruft mit den Händen am Mund

Seite 3: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein großer Hund
2. ein kleiner Hund (gleiche Rasse)
3. eine dampfende Tasse
4. ein Eiswürfel
5. ein tropfnasses Handtuch
6. ein trockenes, gefaltetes Handtuch
7. ein volles Glas Wasser
8. ein leeres Glas

Seite 4: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein alter, kaputter Schuh
2. ein neuer, glänzender Schuh
3. ein dickes Buch
4. ein dünnes Heft
5. ein rennender Hase
6. eine kriechende Schnecke
7. ein langer Schal
8. ein kurzer Schal

Seite 5: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Bett
2. ein Kamm
3. eine Puppe
4. eine Tasse
5. eine Hose
6. eine Rose
7. ein Hase
8. eine Jacke

Seite 6: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine Glocke
2. ein Blitz
3. eine Pfütze
4. eine gefaltete Decke
5. eine Brille
6. eine Katze
7. eine Mütze
8. eine Socke

Halte die Reihenfolge und die Anzahl der Motive auf jeder Seite genau ein.
```

**Zuordnung für Claude Code** (Seite, Position von links oben nach rechts unten → Datei):

| Seite | Pos. | Datei | Motiv |
| --- | --- | --- | --- |
| 1 | 1 | `verb-laufen.webp` | MIA läuft |
| 1 | 2 | `verb-springen.webp` | BEN springt hoch |
| 1 | 3 | `verb-lesen.webp` | EMRE liest ein Buch |
| 1 | 4 | `verb-schreiben.webp` | LINA schreibt in ein Heft |
| 1 | 5 | `verb-malen.webp` | MIA malt mit einem Pinsel |
| 1 | 6 | `verb-singen.webp` | BEN singt |
| 1 | 7 | `verb-schlafen.webp` | EMRE schläft |
| 1 | 8 | `verb-essen.webp` | LINA isst einen Apfel |
| 2 | 1 | `verb-trinken.webp` | MIA trinkt aus einem Glas |
| 2 | 2 | `verb-lachen.webp` | BEN lacht laut |
| 2 | 3 | `verb-weinen.webp` | EMRE weint |
| 2 | 4 | `verb-schwimmen.webp` | MIA schwimmt |
| 2 | 5 | `verb-werfen.webp` | BEN wirft einen Ball |
| 2 | 6 | `verb-tanzen.webp` | LINA tanzt im Rollstuhl |
| 2 | 7 | `verb-klettern.webp` | EMRE klettert |
| 2 | 8 | `verb-rufen.webp` | MIA ruft mit den Händen am Mund |
| 3 | 1 | `adj-gross.webp` | ein großer Hund |
| 3 | 2 | `adj-klein.webp` | ein kleiner Hund (gleiche Rasse) |
| 3 | 3 | `adj-heiss.webp` | eine dampfende Tasse |
| 3 | 4 | `adj-kalt.webp` | ein Eiswürfel |
| 3 | 5 | `adj-nass.webp` | ein tropfnasses Handtuch |
| 3 | 6 | `adj-trocken.webp` | ein trockenes, gefaltetes Handtuch |
| 3 | 7 | `adj-voll.webp` | ein volles Glas Wasser |
| 3 | 8 | `adj-leer.webp` | ein leeres Glas |
| 4 | 1 | `adj-alt.webp` | ein alter, kaputter Schuh |
| 4 | 2 | `adj-neu.webp` | ein neuer, glänzender Schuh |
| 4 | 3 | `adj-dick.webp` | ein dickes Buch |
| 4 | 4 | `adj-duenn.webp` | ein dünnes Heft |
| 4 | 5 | `adj-schnell.webp` | ein rennender Hase |
| 4 | 6 | `adj-langsam.webp` | eine kriechende Schnecke |
| 4 | 7 | `adj-lang.webp` | ein langer Schal |
| 4 | 8 | `adj-kurz.webp` | ein kurzer Schal |
| 5 | 1 | `bett.webp` | ein Bett |
| 5 | 2 | `kamm.webp` | ein Kamm |
| 5 | 3 | `puppe.webp` | eine Puppe |
| 5 | 4 | `tasse.webp` | eine Tasse |
| 5 | 5 | `hose.webp` | eine Hose |
| 5 | 6 | `rose.webp` | eine Rose |
| 5 | 7 | `hase.webp` | ein Hase |
| 5 | 8 | `jacke.webp` | eine Jacke |
| 6 | 1 | `glocke.webp` | eine Glocke |
| 6 | 2 | `blitz.webp` | ein Blitz |
| 6 | 3 | `pfuetze.webp` | eine Pfütze |
| 6 | 4 | `decke.webp` | eine gefaltete Decke |
| 6 | 5 | `brille.webp` | eine Brille |
| 6 | 6 | `katze.webp` | eine Katze |
| 6 | 7 | `muetze.webp` | eine Mütze |
| 6 | 8 | `socke.webp` | eine Socke |

### Bogen 9: Sachunterricht: Sinne, Tiere und Lebensräume (`su-sinne-tiere`)

Phase 4 · 6 Seiten · 44 Motive · Zielordner `inhalte/bilder/su/` · für: Pilotthemen „Unsere Sinne“ (Kl. 1) und „Tiere und ihre Lebensräume“ (Kl. 2) mit den Motoren S1–S6

**Prompt für Canva:**

```text
Erstelle eine Präsentation im Querformat 16:9 mit genau 6 Seiten. Die Präsentation ist ein Bilderbogen für Unterrichtsmaterial: Auf jeder Seite stehen nur Illustrationen, ohne Titel, ohne Text und ohne Seitenzahlen.

Stil für alle Bilder: freundliche, hochwertige Kinderbuch-Illustration für Grundschulkinder (6 bis 10 Jahre), klare dunkelgraue Konturen, flächige warme Farben mit sanfter Schattierung, lebendig, aber nicht grell. Auf allen Seiten genau derselbe Stil. Reinweißer Hintergrund, keine Bodenschatten, keine Verzierungen, kein Rahmen, kein Text, keine Buchstaben, keine Zahlen, keine Überschrift. Jedes Motiv vollständig sichtbar, mittig in seinem Feld, mit viel weißem Abstand zu den Nachbarn: Motive berühren und überlappen sich nie. Alle Motive einer Seite ungefähr gleich groß.

Tiere naturgetreu in Farbe und Körperbau, aber im freundlichen Kinderbuch-Stil, ganzer Körper von der Seite.

Ausnahme für die als Szene bezeichneten Seiten: Stil: freundliche, hochwertige Kinderbuch-Illustration, klare dunkelgraue Konturen, warme flächige Farben, ruhige Gestaltung mit großen freien Flächen. Jede Szene ist ein eigenes Querformat-Bild (16:9), deutlich durch weißen Abstand von den anderen getrennt. Kein Text, keine Schilder mit Schrift, keine Zahlen, keine Preise.

Seite 1: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Auge
2. ein Ohr
3. eine Nase
4. ein lachender Mund
5. eine herausgestreckte Zunge
6. eine offene Hand
7. ein freundliches Gehirn
8. ein Unterarm mit Gänsehaut

Seite 2: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine aufgeschnittene Zitrone
2. ein Glas Honig ohne Etikett-Schrift
3. eine Schale Chips
4. eine duftende Rose
5. ein Stück Käse
6. eine Trommel
7. eine weiche Feder
8. ein stacheliger Kaktus

Seite 3 (Szene): 4 Szenen in 2 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. Lebensraum Mischwald, ohne Tiere
2. Lebensraum Blumenwiese, ohne Tiere
3. Lebensraum Teich mit Schilf, ohne Tiere
4. Lebensraum Garten mit Hecke, ohne Tiere

Seite 4: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Reh
2. ein Fuchs
3. ein Eichhörnchen
4. ein Buntspecht
5. ein Wildschwein
6. ein Dachs
7. ein Hirsch mit Geweih
8. ein Igel

Seite 5: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine Honigbiene
2. ein Regenwurm
3. ein Maulwurf
4. ein Feldhase
5. ein Grashüpfer
6. ein Grasfrosch
7. eine Stockente
8. eine Libelle

Seite 6: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine Amsel
2. eine Taube
3. einige Haselnüsse
4. ein Zweig mit Beeren
5. ein Grasbüschel
6. ein kleiner Laubhaufen
7. ein Käfer
8. einige Sonnenblumenkerne

Halte die Reihenfolge und die Anzahl der Motive auf jeder Seite genau ein.
```

**Zuordnung für Claude Code** (Seite, Position von links oben nach rechts unten → Datei):

| Seite | Pos. | Datei | Motiv |
| --- | --- | --- | --- |
| 1 | 1 | `sinn-auge.webp` | ein Auge |
| 1 | 2 | `sinn-ohr.webp` | ein Ohr |
| 1 | 3 | `sinn-nase.webp` | eine Nase |
| 1 | 4 | `sinn-mund.webp` | ein lachender Mund |
| 1 | 5 | `sinn-zunge.webp` | eine herausgestreckte Zunge |
| 1 | 6 | `sinn-hand.webp` | eine offene Hand |
| 1 | 7 | `sinn-gehirn.webp` | ein freundliches Gehirn |
| 1 | 8 | `sinn-haut.webp` | ein Unterarm mit Gänsehaut |
| 2 | 1 | `reiz-zitrone.webp` | eine aufgeschnittene Zitrone |
| 2 | 2 | `reiz-honig.webp` | ein Glas Honig ohne Etikett-Schrift |
| 2 | 3 | `reiz-chips.webp` | eine Schale Chips |
| 2 | 4 | `reiz-rose.webp` | eine duftende Rose |
| 2 | 5 | `reiz-kaese.webp` | ein Stück Käse |
| 2 | 6 | `reiz-trommel.webp` | eine Trommel |
| 2 | 7 | `reiz-feder.webp` | eine weiche Feder |
| 2 | 8 | `reiz-kaktus.webp` | ein stacheliger Kaktus |
| 3 | 1 | `raum-wald.webp` | Lebensraum Mischwald, ohne Tiere |
| 3 | 2 | `raum-wiese.webp` | Lebensraum Blumenwiese, ohne Tiere |
| 3 | 3 | `raum-teich.webp` | Lebensraum Teich mit Schilf, ohne Tiere |
| 3 | 4 | `raum-garten.webp` | Lebensraum Garten mit Hecke, ohne Tiere |
| 4 | 1 | `tier-reh.webp` | ein Reh |
| 4 | 2 | `tier-fuchs.webp` | ein Fuchs |
| 4 | 3 | `tier-eichhoernchen.webp` | ein Eichhörnchen |
| 4 | 4 | `tier-specht.webp` | ein Buntspecht |
| 4 | 5 | `tier-wildschwein.webp` | ein Wildschwein |
| 4 | 6 | `tier-dachs.webp` | ein Dachs |
| 4 | 7 | `tier-hirsch.webp` | ein Hirsch mit Geweih |
| 4 | 8 | `tier-igel.webp` | ein Igel |
| 5 | 1 | `tier-biene.webp` | eine Honigbiene |
| 5 | 2 | `tier-regenwurm.webp` | ein Regenwurm |
| 5 | 3 | `tier-maulwurf.webp` | ein Maulwurf |
| 5 | 4 | `tier-feldhase.webp` | ein Feldhase |
| 5 | 5 | `tier-grashuepfer.webp` | ein Grashüpfer |
| 5 | 6 | `tier-frosch.webp` | ein Grasfrosch |
| 5 | 7 | `tier-ente.webp` | eine Stockente |
| 5 | 8 | `tier-libelle.webp` | eine Libelle |
| 6 | 1 | `tier-amsel.webp` | eine Amsel |
| 6 | 2 | `tier-taube.webp` | eine Taube |
| 6 | 3 | `futter-nuesse.webp` | einige Haselnüsse |
| 6 | 4 | `futter-beeren.webp` | ein Zweig mit Beeren |
| 6 | 5 | `futter-gras.webp` | ein Grasbüschel |
| 6 | 6 | `futter-laub.webp` | ein kleiner Laubhaufen |
| 6 | 7 | `futter-kaefer.webp` | ein Käfer |
| 6 | 8 | `futter-samen.webp` | einige Sonnenblumenkerne |

### Bogen 10: Sachunterricht: Wald und Strom (`su-wald-strom`)

Phase 4 · 6 Seiten · 41 Motive · Zielordner `inhalte/bilder/su/` · für: Pilotthemen „Wald und Pilze“ (Kl. 3, ergänzt die Pilz-Bilder aus dem alten Repo) und „Strom“ (Kl. 4, Stromkreis-Baukasten S7)

**Prompt für Canva:**

```text
Erstelle eine Präsentation im Querformat 16:9 mit genau 6 Seiten. Die Präsentation ist ein Bilderbogen für Unterrichtsmaterial: Auf jeder Seite stehen nur Illustrationen, ohne Titel, ohne Text und ohne Seitenzahlen.

Stil für alle Bilder: freundliche, hochwertige Kinderbuch-Illustration für Grundschulkinder (6 bis 10 Jahre), klare dunkelgraue Konturen, flächige warme Farben mit sanfter Schattierung, lebendig, aber nicht grell. Auf allen Seiten genau derselbe Stil. Reinweißer Hintergrund, keine Bodenschatten, keine Verzierungen, kein Rahmen, kein Text, keine Buchstaben, keine Zahlen, keine Überschrift. Jedes Motiv vollständig sichtbar, mittig in seinem Feld, mit viel weißem Abstand zu den Nachbarn: Motive berühren und überlappen sich nie. Alle Motive einer Seite ungefähr gleich groß.

Bauteile auf den Seiten 4 und 5 sachlich richtig, wie im Schul-Experimentierkasten, schräg von oben.

Ausnahme für die als Szene bezeichneten Seiten: Stil: freundliche, hochwertige Kinderbuch-Illustration, klare dunkelgraue Konturen, warme flächige Farben, ruhige Gestaltung mit großen freien Flächen. Jede Szene ist ein eigenes Querformat-Bild (16:9), deutlich durch weißen Abstand von den anderen getrennt. Kein Text, keine Schilder mit Schrift, keine Zahlen, keine Preise.

Seite 1 (Szene): eine einzige Szene, die die ganze Seite füllt, in dieser Reihenfolge von links oben nach rechts unten:
1. Querschnitt durch einen Wald von der Seite: Wurzelschicht im Boden, Moosschicht, Krautschicht, Strauchschicht, Baumschicht; deutlich unterscheidbare Schichten, ohne Beschriftung

Seite 2: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Eichenblatt
2. eine Eichel
3. ein Buchenblatt
4. eine Buchecker
5. ein Ahornblatt
6. ein Ahornsamen (Propeller)
7. ein Kastanienblatt
8. eine Kastanie in aufgeplatzter Schale

Seite 3: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Fichtenzweig
2. ein Fichtenzapfen
3. ein Kiefernzweig
4. ein Kiefernzapfen
5. eine ganze Eiche
6. eine ganze Buche
7. eine ganze Fichte
8. ein ganzer Ahorn

Seite 4: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. eine 4,5-Volt-Flachbatterie ohne Schrift
2. eine Mignon-Rundbatterie ohne Schrift
3. eine kleine Glühlampe
4. eine Lampenfassung mit eingeschraubter Lampe
5. ein Experimentier-Schalter, offen
6. derselbe Schalter, geschlossen
7. ein Kabel mit zwei Krokodilklemmen
8. ein kleiner Summer

Seite 5: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Eisennagel
2. ein Stück Alufolie
3. eine Münze ohne Prägung
4. ein Holzstab
5. ein Plastiklöffel
6. ein Wollfaden
7. ein Gummiband
8. ein Korken

Seite 6: 8 Motive in 4 Spalten und 2 Reihen, in dieser Reihenfolge von links oben nach rechts unten:
1. ein Toaster
2. ein Wasserkocher
3. ein Handy mit Ladekabel
4. eine Steckdose mit Kindersicherung
5. ein beschädigtes Kabel
6. ein Drachen, der sich in einer Hochspannungsleitung verfangen hat
7. ein Windrad
8. ein Hausdach mit Solarzellen

Halte die Reihenfolge und die Anzahl der Motive auf jeder Seite genau ein.
```

**Zuordnung für Claude Code** (Seite, Position von links oben nach rechts unten → Datei):

| Seite | Pos. | Datei | Motiv |
| --- | --- | --- | --- |
| 1 | 1 | `wald-stockwerke.webp` | Querschnitt durch einen Wald von der Seite: Wurzelschicht im Boden, Moosschicht, Krautschicht, Strauchschicht, Baumschicht; deutlich unterscheidbare Schichten, ohne Beschriftung |
| 2 | 1 | `blatt-eiche.webp` | ein Eichenblatt |
| 2 | 2 | `frucht-eichel.webp` | eine Eichel |
| 2 | 3 | `blatt-buche.webp` | ein Buchenblatt |
| 2 | 4 | `frucht-buchecker.webp` | eine Buchecker |
| 2 | 5 | `blatt-ahorn.webp` | ein Ahornblatt |
| 2 | 6 | `frucht-ahorn.webp` | ein Ahornsamen (Propeller) |
| 2 | 7 | `blatt-kastanie.webp` | ein Kastanienblatt |
| 2 | 8 | `frucht-kastanie.webp` | eine Kastanie in aufgeplatzter Schale |
| 3 | 1 | `zweig-fichte.webp` | ein Fichtenzweig |
| 3 | 2 | `zapfen-fichte.webp` | ein Fichtenzapfen |
| 3 | 3 | `zweig-kiefer.webp` | ein Kiefernzweig |
| 3 | 4 | `zapfen-kiefer.webp` | ein Kiefernzapfen |
| 3 | 5 | `baum-eiche.webp` | eine ganze Eiche |
| 3 | 6 | `baum-buche.webp` | eine ganze Buche |
| 3 | 7 | `baum-fichte.webp` | eine ganze Fichte |
| 3 | 8 | `baum-ahorn.webp` | ein ganzer Ahorn |
| 4 | 1 | `strom-flachbatterie.webp` | eine 4,5-Volt-Flachbatterie ohne Schrift |
| 4 | 2 | `strom-rundbatterie.webp` | eine Mignon-Rundbatterie ohne Schrift |
| 4 | 3 | `strom-gluehlampe.webp` | eine kleine Glühlampe |
| 4 | 4 | `strom-fassung.webp` | eine Lampenfassung mit eingeschraubter Lampe |
| 4 | 5 | `strom-schalter-offen.webp` | ein Experimentier-Schalter, offen |
| 4 | 6 | `strom-schalter-zu.webp` | derselbe Schalter, geschlossen |
| 4 | 7 | `strom-kabel.webp` | ein Kabel mit zwei Krokodilklemmen |
| 4 | 8 | `strom-summer.webp` | ein kleiner Summer |
| 5 | 1 | `leiter-nagel.webp` | ein Eisennagel |
| 5 | 2 | `leiter-alufolie.webp` | ein Stück Alufolie |
| 5 | 3 | `leiter-muenze.webp` | eine Münze ohne Prägung |
| 5 | 4 | `nicht-holzstab.webp` | ein Holzstab |
| 5 | 5 | `nicht-plastikloeffel.webp` | ein Plastiklöffel |
| 5 | 6 | `nicht-wolle.webp` | ein Wollfaden |
| 5 | 7 | `nicht-gummiband.webp` | ein Gummiband |
| 5 | 8 | `nicht-korken.webp` | ein Korken |
| 6 | 1 | `geraet-toaster.webp` | ein Toaster |
| 6 | 2 | `geraet-wasserkocher.webp` | ein Wasserkocher |
| 6 | 3 | `geraet-ladekabel.webp` | ein Handy mit Ladekabel |
| 6 | 4 | `gefahr-steckdose.webp` | eine Steckdose mit Kindersicherung |
| 6 | 5 | `gefahr-kabel.webp` | ein beschädigtes Kabel |
| 6 | 6 | `gefahr-drachen.webp` | ein Drachen, der sich in einer Hochspannungsleitung verfangen hat |
| 6 | 7 | `energie-windrad.webp` | ein Windrad |
| 6 | 8 | `energie-solar.webp` | ein Hausdach mit Solarzellen |
