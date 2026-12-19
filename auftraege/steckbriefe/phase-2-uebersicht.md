# Phase 2 – Mathematik: Zahlen und Operationen (Übersicht zur Freigabe)

Bauplan: „12 Tafelbilder, Rechenblatt-Generator“. Der Katalog 6.1 nennt M1–M20; M3 ist fertig (Phase 1). Vorschlag für die 12 dieser Phase: der Kern über alle Klassen, mit Schwerpunkt auf Darstellungen und Kopfrechnen. Damit hat jede Klasse mindestens 6 Tafelbilder.

| Nr. | Tafelbild | Kl. | Thema (Ordner) | Steckbrief |
| --- | --- | --- | --- | --- |
| M1 | Blitzblick | 1–4 | `mathe/zahlen` | [mathe-blitzblick](mathe-blitzblick.md) |
| M2 | Zahlen darstellen | 1–4 | `mathe/zahlen` | [mathe-zahlen-darstellen](mathe-zahlen-darstellen.md) |
| M4 | Hundertertafel / Tausenderbuch | 2–3 | `mathe/zahlen` | [mathe-hundertertafel](mathe-hundertertafel.md) |
| M5 | Zahlenhaus und Schüttelbox | 1 | `mathe/einspluseins` | [mathe-zahlenhaus](mathe-zahlenhaus.md) |
| M6 | 1+1-Tafel und Nachbaraufgaben | 1–2 | `mathe/einspluseins` | [mathe-einspluseins](mathe-einspluseins.md) |
| M7 | Rechenstrich | 2–4 | `mathe/rechnen` | [mathe-rechenstrich](mathe-rechenstrich.md) |
| M18 | Zahlenmauern, Rechendreiecke, Zahlenketten | 1–4 | `mathe/rechnen` | [mathe-zahlenmauern](mathe-zahlenmauern.md) |
| M9 | Einmaleins am Punktefeld | 2–3 | `mathe/einmaleins` | [mathe-punktefeld](mathe-punktefeld.md) |
| M10 | Einmaleins-Blitzrunde | 2–4 | `mathe/einmaleins` | [mathe-einmaleins-blitz](mathe-einmaleins-blitz.md) |
| M11 | Malkreuz | 3–4 | `mathe/einmaleins` | [mathe-malkreuz](mathe-malkreuz.md) |
| M12 | Teilen: Aufteilen und Verteilen | 2–4 | `mathe/einmaleins` | [mathe-teilen](mathe-teilen.md) |
| M13 | Schriftliche Addition | 3 | `mathe/schriftlich` | [mathe-schriftlich-plus](mathe-schriftlich-plus.md) |

Abdeckung je Klasse: Kl. 1: 5 (+ M3) · Kl. 2: 10 (+ M3) · Kl. 3: 10 (+ M3) · Kl. 4: 6 (+ M3).

**Später (Phase 2b):**

- M8 Mathekonferenz – sinnvoll, wenn M7 und M11 stehen.
- M14 Schriftliche Subtraktion – wartet auf die Verfahrensentscheidung.
- M15/M16 schriftliche Multiplikation und Division (Kl. 4).
- M17 Runden (Port).
- M19 Zweiersystem.
- M20 Verdoppeln und Halbieren.

**Generator MG1 Rechenblätter** (`mathe/generatoren/rechenblaetter/`), auf dem Druck-Gerüst `kern/druck/`:

- Päckchen (auch Entdeckerpäckchen), Zahlenmauern, Rechendreiecke und Rechenstrich-Aufgaben nach Klassenprofil.
- Drei Niveaus auf einen Klick, Lösungsblatt, Startwert unten auf dem Blatt.
- Die Aufgaben kommen aus denselben Erzeugern wie die Tafelbilder M7 und M18. Deshalb wird der Generator nach diesen beiden gebaut.
- Schriftliche Verfahren auf Karo-Raster folgen mit M13.

**Gemeinsame Bausteine, die dabei in `kern/` entstehen:**

- Ziffernfeld (Eingabe an der Tafel), Antwortkarten
- Zehner-/Zwanzigerfeld und Tausenderfeld in `kern/darstellungen/`
- Aufgaben-Erzeuger je Format in `kern/mathe/` (gemeinsam für Tafelbild, Runde und Generator)

**Reihenfolge beim Bauen:**

1. M1, M2 (Darstellungen als Grundlage)
2. M5, M6
3. M7, M18 + MG1
4. M4
5. M9, M10, M12
6. M11, M13

Nach jedem Block: Tests, Fotos, kurzer Zwischenstand.

## Entscheidungen, die ich von Ihnen brauche

1. **Freigabe** der Auswahl und der Steckbriefe, ganz oder teilweise (z. B. „M1, M2, M5 freigegeben, M6 ändern: …“).
2. **Übertrag bei der schriftlichen Addition (M13)**: über der Zahl, zwischen zweitem Summanden und Strich, oder wählbar?
3. **Altes Repo**: Darf ich für M4 (Hundertertafel/Tausenderbuch, Port laut Anhang A) und für Ideen zu M2 und M10 in `mrcsndmnn/tafelbilder` lesen?
4. **Figuren**: Sollen Mia, Ben, Emre und Lina in Denk-Anlässen sprechen (M1, M11), oder lieber ohne Namen?
