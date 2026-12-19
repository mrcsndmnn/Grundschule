# Prüfbericht Phase 0 – Grundgerüst

Stand: 19.12.2026 · Grundlage: Bauplan Anhang B, Phase 0 · Vorlage: `mrcsndmnn/tafelbilder` (Stand 19.12.2026)

## Erledigt

| Schritt | Ergebnis |
| --- | --- |
| 1 Struktur, README, CLAUDE.md, GESTALTUNG.md | Ordner nach Abschnitt 5 (leere Ordner entstehen erst mit Inhalt). `GESTALTUNG.md` mit G1–G12, Prüfliste, Profil „Fokus“ (R1–R10), Farben und Symbolen. |
| 2 Kern übernehmen | `tafel.js` aufgeteilt in `kern/buehne.js`, `kern/speicher.js`, `kern/zufall.js`, `kern/darstellungen/` (zahlenstrahl, stellenwerte bis Millionen, hunderterfeld). `gemeinsam/lehrkraftmenue.*` → `kern/menue.*`. Übungsrunde → `kern/runde/`, Pakete → `kern/paket/` und `p/`, Druck-Gerüst → `kern/druck/` (Niveau „Basis/Standard/Experte“, Druckschrift als Standard), Bibliotheken mit Lizenzen → `kern/lib/`, Silbenschrift → `kern/sprache/` und `werkzeuge/silbenschrift/`. Der Paket-Bauer liest jetzt `katalog.json` statt einer eigenen Themenliste. |
| 6 Katalog, Startseite, Rechtliches | `katalog.json`; Startseite mit Filter nach Fach, Klasse, Art und Suche (Klasse auch per `?k=`); Themenseiten aus `thema.json` (`kern/sammlung.js`). Impressum und Datenschutz übernommen und angepasst (Lücken weiterhin gelb markiert). |
| 7 Beispiel-Tafelbild | M3 Zahlenstrahl „Wo wohnt die Zahl?“ (Port), nur Klasse 3: Modi Ablesen, Zeigen, Partner; Bereich 0–1000, zwei Zeilen oder Ausschnitt; Niveau 1–3; Hilfen Stellenwertfarben und Satzmuster (beim Laden aus); Denk-Anlass im Menü; Rundenmodus. |
| 8 Tests und GitHub Action | `npm test`: 21 Tests (Daten, Rauchtests bei 1600 × 900, Rundenprotokoll bis „aufgabe-fertig“), alle bestanden. Action mit Bildschirmfotos als Artefakt. |
| 4 Schrift Andika | Andika 7.000 (Regular, Bold) als TTF aus dem offiziellen SIL-Repository `silnrsi/font-andika`, mit `OFL.txt`, in `fonts/`. Alle Seiten binden sie lokal ein. |
| Symbole | `kern/symbole.svg`: 10 eigene Strich-Symbole (8 Arbeitsaufträge, Partner, Gruppe), Namen wie Bogen 2. |

## Noch offen (braucht Zulieferung oder Entscheidung)

| Schritt | Was fehlt |
| --- | --- |
| 3 Bilderbogen 2 (Symbole) | Bogen 1 (Figuren) liegt schon in `kern/figuren/`. Bogen 2 ist noch nicht hochgeladen (`inhalte/bilder/_boegen/symbole/`). |
| 5 Lehrplan-Datei | Die PDF `ps_lp_sammelband_2021_08_02.pdf` liegt nicht im Repo. `lehrplan-nrw.json` enthält deshalb nur Gerüst (Fächer, Bereiche, Schwerpunkte) und die zwei Erwartungen, auf die das Beispiel verweist (Kurzfassung, `wortlaut: null`). `begriffe.json` ist ein Auszug aus dem Bauplan. |
| Farben | Stellenwertfarben vorläufig wie im alten Repo (Einer blau, Zehner rot, Hunderter grün). |

## Prüfung nach GESTALTUNG.md (Wo wohnt die Zahl?, Klasse 3)

- [x] Ohne Menü: 2 Kinderknöpfe (Prüfen/Aufdecken, Weiter) + Zahnrad
- [x] Ein Lernfokus: eine Zahl, ein Strahl
- [x] Zahl 120 px (≥ 72 px), Strahlzahlen 34 px
- [x] Farben nur für Stellenwerte (als Hilfe), richtig grün, noch nicht orange
- [x] Hilfen beim Laden aus
- [x] Auftrag oben mit Symbol, Aufgabe Mitte, Rückmeldung darunter, Knöpfe unten rechts
- [x] Denk-Anlass („Stimmt das? Begründe …“)
- [x] Handlung des Kindes: Zeiger ziehen oder Strahl antippen; per Tastatur (Pfeiltasten) bedienbar
- [ ] Auf der echten Tafel prüfen (Größe, Touch, Browser)

![Startseite](pruefbericht-bilder/phase0-startseite.webp)

![Wo wohnt die Zahl?](pruefbericht-bilder/phase0-wo-wohnt.webp)
