# Tafelbilder Grundschule

Interaktive Tafelbilder, Generatoren und Werkzeuge für die Regelgrundschule in NRW (Klasse 1–4), auf Grundlage des Lehrplans für die Primarstufe NRW (2021). Statische Seiten ohne Server, ohne fremde Dienste, für GitHub Pages.

- Bauplan: [auftraege/bauplan.md](auftraege/bauplan.md) · Grafiken: [auftraege/grafiken.md](auftraege/grafiken.md)
- Gestaltungsregeln G1–G12: [GESTALTUNG.md](GESTALTUNG.md)
- Stand der Phasen: [auftraege/pruefbericht-phase-0.md](auftraege/pruefbericht-phase-0.md)

Die Technik stammt aus dem Repo `mrcsndmnn/tafelbilder` (Förderschule, Schwerpunkt Sprache).

## Aufbau

```
index.html          Startseite (liest katalog.json; Filter nach Fach, Klasse, Art, Suche)
katalog.json        einzige Pflegestelle für Themen und Werkzeuge
kern/               alles Gemeinsame
  buehne.js/.css      Bühne 1600 × 900, Kinderknöpfe, Auftrag mit Symbol, Rückmeldung, Runde
  menue.js/.css       Lehrkraftmenü (Zahnrad, Schublade rechts)
  speicher.js         localStorage/sessionStorage mit try/catch, Präfix je Tafelbild
  zufall.js           Zufall mit Startwert
  darstellungen/      zahlenstrahl, stellenwerte (Stellenwerttafel, Material), hunderterfeld
  sprache/            Silbenschrift und Silbentrennung
  runde/              Übungsrunde       paket/   Aufgaben-Pakete (iPads, QR-Code)
  druck/              Gerüst für Druck-Generatoren
  katalog.js, sammlung.js, seiten.css   Startseite und Themenseiten
  symbole.svg         Arbeitsauftrags-Symbole     figuren/   Mia, Ben, Emre, Lina
  lib/                jsPDF, html2canvas, qrcode, jsQR (mit LIZENZEN.md)
lehrplan/           lehrplan-nrw.json, begriffe.json (erzeugt mit werkzeuge-dev/lehrplan.py)
mathe/<thema>/      thema.json, Themenseite und je Tafelbild ein Ordner
werkzeuge/          Silbenschrift-Editor
p/                  Paket-Seite für die iPads
tests/              Datenprüfung, Rauchtests, Rundenprotokoll
fonts/              Andika 7.000 von SIL (OFL), lokal eingebunden
```

## Neues Tafelbild

1. Steckbrief nach [auftraege/steckbriefe/VORLAGE.md](auftraege/steckbriefe/VORLAGE.md) schreiben, Freigabe abwarten.
2. Ordner `mathe/<thema>/<tafelbild>/index.html` nach dem Muster `mathe/zahlenstrahl/wo-wohnt/`.
3. Eintrag in `<thema>/thema.json` mit `klassen` und `lehrplan`; neues Thema zusätzlich in `katalog.json`.
4. `npm test`.

## Tests

Node 22 und Playwright werden nur für die Tests gebraucht:

```
npm install
npx playwright install chromium
npm test            # Datenprüfung, Rauchtests bei 1600 × 900, Übungsrunde
npm run fotos       # Bildschirmfotos der Startzustände nach tests/fotos/
```

Die GitHub Action `.github/workflows/tests.yml` führt die Tests bei jedem Push aus und legt die Fotos als Artefakt ab.

Lokal ansehen: im Repo-Ordner `python3 -m http.server` starten und `http://localhost:8000/` öffnen (als Datei geöffnet lädt der Katalog nicht).
