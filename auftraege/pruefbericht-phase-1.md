# Prüfbericht Phase 1 – Klassenstufen

Stand: 19.12.2026 · Grundlage: Bauplan Anhang B, Phase 1

## Erledigt

| Schritt | Ergebnis |
| --- | --- |
| 1 Klassenprofile | `einstellungen/klassenprofile.json` nach Tabelle 4.2. Je Klasse stehen dort: Kurzbeschreibung, Zahlenraum, Rechnen, Operationen, Darstellungen, Geld, Uhr, Lesen, Schrift, Grundwortschatz und Lehrplan-Stufe (Kl. 1/2 → 2, Kl. 3/4 → 4). Dazu die Niveaus Basis ●, Standard ●●, Experte ●●●. |
| 2 `kern/klasse.js`, Menü, Startseite | `Klasse.start()` bestimmt die Klasse in dieser Reihenfolge: `?k=`, dann die zuletzt gewählte Klasse der Lehrkraft, dann die erste erlaubte. Das Niveau kommt aus `?n=`/Runde, sonst aus dem zuletzt gewählten. `K.profil` führt das Klassenprofil mit `profil` aus `thema.json` zusammen. Das Lehrkraftmenü hat neue Bereiche „Klasse“ (nur erlaubte Klassen, mit Kurzbeschreibung) und „Niveau“. Auf der Startseite heißt es jetzt „Ich unterrichte heute Klasse …“. Diese Wahl gilt global für Startseite, Themenseiten, Tafelbilder und Kompass. |
| 3 M3 Zahlenstrahl Kl. 1–4 | Bereiche bis 20, 100, 1000 und 1 000 000 mit eigener Einteilung, zwei Zeilen, ab Kl. 3 mit Ausschnitt. Niveaus je Klasse. Hinweise je Klasse. Zahlen ab 10 000 werden gruppiert. Neue Stellenwertfarben für Tausender. Steckbrief nachgetragen: `auftraege/steckbriefe/mathe-wo-wohnt.md`. |
| 4 Übungsrunde und Pakete v2 | Die Übungsrunde hat eine Klassenwahl (aus `?k=` der Themenseite oder der zuletzt gewählten Klasse). Sie bietet nur Tafelbilder an, die diese Klasse erlauben, und gibt `&k=` an das Tafelbild weiter. Paketformat v2: `[themenpfad, id, klasse, niveau, anzahl, einst?]`. v1-Links und alte Vorlagen bleiben lesbar (Klasse = erste erlaubte). Der Paket-Bauer hat je Tafelbild die Knöpfe „Klasse“ und „Niveau“. Die Ergebnis-Zeile (TB1) bleibt unverändert. |
| 5 Lehrplan-Kompass | `lehrplan/kompass/` zeigt eine Matrix aus Kompetenzerwartungen und Tafelbildern. Lücken sind rot hinterlegt und mit „Lücke“ beschriftet. Filter: Klasse (1/2 → Stufe 2, 3/4 → Stufe 4), Fach, „nur Lücken“. Oben steht die Abdeckung je Fach. Die Seite rechnet beim Öffnen aus Katalog, `thema.json` und `lehrplan-nrw.json`. Sie ist als Werkzeug im Katalog eingetragen. |

## Tests

`npm test`: 34 Tests, alle bestanden. Neu sind:

- Rauchtest „Klasse N startet eine Aufgabe (?k=N)“ für jede Klasse aus `klassen`.
- Rundenprotokoll je Klasse bis „aufgabe-fertig“; dabei wird geprüft, ob das Tafelbild die Klasse aus dem Link übernimmt.
- `tests/klasse.test.js` prüft:
  - Paket v2 hin und zurück;
  - v1 lesbar;
  - ungültige Klasse abgelehnt;
  - Übungsrunde gibt `&k=` weiter.

## Prüfung nach GESTALTUNG.md (Wo wohnt die Zahl?, Klasse 1 und 4)

- [x] Kinderknöpfe: 2 in allen Klassen (Kl. 1/2 höchstens 2)
- [x] Klasse 1: Zahlenraum 20, lange Striche bei 5 und 10, Zahl 120 px, Strahlzahlen 40 px
- [x] Klasse 4: Zahlen gruppiert (`500 000`), Strahlzahlen 28 px, Ausschnitt mit Tausenderstrichen
- [x] Menü-Reihenfolge: Titel · Klasse · Niveau · Aufgabe · Hilfen · Steuerung · Hinweise
- [x] Hilfen beim Laden aus
- [ ] Auf der echten Tafel prüfen (Größe, Touch, Browser)

## Noch offen

| Punkt | Was fehlt |
| --- | --- |
| Klassenprofile | Die Felder Geld, Uhr, Lesen und Grundwortschatz nutzt noch kein Tafelbild. Sie werden mit den nächsten Themen (Phase 2) erprobt. |
| Kompass | Werkzeuge haben noch keine Lehrplan-IDs und erscheinen deshalb nicht in der Matrix. |

![Startseite mit Klassenwahl](pruefbericht-bilder/phase1-startseite.webp)

![Wo wohnt die Zahl? Klasse 1](pruefbericht-bilder/phase1-wo-wohnt-k1.webp)

![Wo wohnt die Zahl? Klasse 4](pruefbericht-bilder/phase1-wo-wohnt-k4.webp)

![Lehrkraftmenü mit Klasse und Niveau](pruefbericht-bilder/phase1-menue.webp)

![Übungsrunde mit Klassenwahl](pruefbericht-bilder/phase1-runde.webp)

![Lehrplan-Kompass](pruefbericht-bilder/phase1-kompass.webp)
