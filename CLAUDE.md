# Hinweise für Claude

## Git
- Fertige Änderungen direkt in `main` übernehmen und pushen. Keinen Pull Request anlegen, es sei denn, er wird ausdrücklich verlangt.

## Grundsätze
- Zielgruppe: Kinder einer Regelgrundschule in NRW, Klasse 1–4. Grundlage: Lehrplan Primarstufe NRW 2021 (`lehrplan/`).
- Bauplan: `auftraege/bauplan.md`. Grafiken: `auftraege/grafiken.md` mit `auftraege/grafiken-zuordnung.json`.
- Gestaltung: `GESTALTUNG.md` (Regeln G1–G12, abgestuft nach Klasse). Referenz-Tafelbild: `mathe/zahlenstrahl/wo-wohnt/`.
- Neue Tafelbilder: erst Steckbrief in `auftraege/steckbriefe/`, bauen erst nach Freigabe.
- Alles Gemeinsame liegt in `kern/`. Keine Kopien von Kern-Code in Themenordnern.
- Neue Themen in `katalog.json` eintragen; jedes Tafelbild braucht `klassen` und `lehrplan` in `thema.json`.
- Kein Server, keine fremden Dienste, keine CDN-Links, keine Namen von Kindern speichern.
- Einzige Ausnahme: der Spiel-Dienst für W9 Team-Rennen in `spiel/dienst/` (Node.js ohne Zusatzpakete, läuft auf dem eigenen Webserver der Lehrkraft). Namen dort nur im Arbeitsspeicher, nie auf der Festplatte oder in Protokollen.
- Keine Inhalte oder Figuren von Schulbuchverlagen nachbauen.
- Vor dem Push: `npm test`. Ein Tafelbild mit `runde: true` braucht in `tests/runde.test.js` (LOESEN) einen Lösungsweg.
