# Steckbrief: Mathe-W9 Team-Rennen (Klassenspiel mit iPads)

Vorlage nach Bauplan Abschnitt 7.2, erweitert um Technik und Datenschutz, weil das Spiel als einziges Angebot im Repo einen kleinen Dienst auf dem Webserver der Lehrkraft braucht. Freigegeben am 20.12.2026 mit den Antworten unten.

- **Ziel** (ein Satz): Zwei Teams lösen auf ihren iPads kurze Mathe-Aufgaben mit vier Antworten; jede richtige Antwort bringt dem eigenen Team einen Punkt, und an der Tafel läuft ein Wettrennen, bis ein Team die Zielpunktzahl erreicht.
- **Lehrplan-IDs**: M.ZO.SK.2.1, M.ZO.SK.2.2, M.ZO.SK.2.3, M.ZO.SK.4.1, M.ZO.SK.4.2, M.ZO.ZR.2.1, M.ZO.ZR.4.1, M.ZO.ZV.2.5, M.ZO.ZV.2.6, M.ZO.ZV.2.7, M.ZO.ZV.4.7 (je nach gewählten Aufgabenarten).
- **Klassen und Profil**: Klasse 1–4. Die Lehrkraft wählt Klasse und Niveau (● ●● ●●●); Zahlenraum und Operationen kommen aus `einstellungen/klassenprofile.json`, die Aufgaben aus denselben Erzeugern wie die Tafelbilder (`kern/mathe/aufgaben.js`). Klasse 1/2: mehr Aufgaben mit Bild (Zwanzigerfeld, Hunderterfeld, Zahlenstrahl), sehr kurze Fragen. Klasse 3/4: größere Zahlen, Einmaleins und Umkehraufgaben.

## Aufgabenarten (Mehrfachauswahl durch die Lehrkraft)

Nur Aufgaben, die man in wenigen Sekunden lösen kann, ohne langen Fragetext. Die drei falschen Antworten sind typische Fehler, kein Zufallsrauschen. So lohnt sich Raten weniger, und die Lehrkraft sieht an der Tafel-Auswertung, welche Fehler häufig sind.

| Aufgabenart | Kl. | Grundlage im Repo | Beispiel | Falsche Antworten |
| --- | --- | --- | --- | --- |
| Plus und Minus | 1–4 | `A.plusMinus`, M7, MG1 | 8 + 5 = ? | ±1 (verzählt), ±10 (Zehnerfehler), Plus statt Minus |
| Zahlenhaus (Zerlegen) | 1 | M5 Zahlenhaus | 10 = 6 + ? | Nachbarzahlen, die Zahl selbst |
| Einspluseins-Nachbarn | 1–2 | M6 1+1-Tafel | 6 + 6 = 12, also 6 + 7 = ? | 12, 14, 11 |
| Blitzblick (mit Bild) | 1–2 | M1 Blitzblick | Zwanzigerfeld mit 14 Punkten: Wie viele? | ±1, ±5, Zahlendreher |
| Zahlenstrahl (mit Bild) | 1–4 | M3 Wo wohnt die Zahl? | Pfeil auf dem Strich: Welche Zahl? | Nachbarstrich, falscher Schritt |
| Zahlen darstellen (mit Bild) | 1–4 | M2 Zahlen darstellen | Stellenwerttafel 3 H 0 Z 7 E → ? | 37, 370, 307 vertauscht |
| Hundertertafel | 2–3 | M4 Hundertertafel | Welche Zahl steht unter 34? | 35, 33, 24 |
| Zahlen vergleichen | 1–4 | M4, M3 | Welche Zahl ist am größten? | Zahlen mit gleichen Ziffern |
| Zahlenmauer (ein Stein fehlt) | 1–4 | M18 Zahlenmauern | kleine Mauer, oberster Stein fehlt | Differenz statt Summe, ±1 |
| Einmaleins | 2–4 | Steckbriefe M9, M10 | 7 · 8 = ? | Nachbaraufgaben (49, 64), 54 |
| Geteilt (Umkehraufgabe) | 2–4 | Steckbrief M12 | 42 : 6 = ? | ±1, Produkt statt Quotient |

Jedes Kind bekommt seine eigene zufällige Aufgabenfolge; dieselbe Aufgabe kommt bei einem Kind frühestens nach 10 anderen wieder. Die Lehrkraft sieht vorab je Art eine Beispielaufgabe.

## Ablauf

**An der Tafel (Lehreransicht):**

1. **Einrichten:** Klasse, Niveau, Aufgabenarten (Häkchen), Zielpunktzahl (Vorschlag: 5 je Kind im kleineren Team, änderbar von 10 bis 200). Das Motiv der Animation ist zufällig gewählt und lässt sich hier und später im Menü ändern.
2. **Beitreten:** Großer QR-Code in der Mitte, darunter ein vierstelliger Spielcode zum Abtippen. Rechts erscheinen die Namen der beigetretenen Kinder.
3. **Teams:** Ein Tipp auf „Teams bilden“ verteilt die Kinder zufällig und gleich groß auf zwei Teams. Die Teamnamen werden automatisch vergeben (Paare wie „Team Sonne“ und „Team Mond“, „Team Igel“ und „Team Eule“), mit einer eigenen Farbe und einem Symbol. Die Lehrkraft verschiebt Kinder durch Ziehen oder Antippen ins andere Team, kann neu mischen und einen unpassenden Namen entfernen. Kinder, die später kommen, landen automatisch im kleineren Team.
4. **Start:** „Los!“ zeigt auf Tafel und iPads einen Countdown 3–2–1.
5. **Spiel:** Die Tafel zeigt nur das Wettrennen: zwei Figuren des gewählten Motivs mit Teamnamen, Punktestand und Ziellinie. Keine Namen von Kindern, keine Einzelwertung.
6. **Ende:** Erreicht ein Team die Zielpunktzahl, stoppen alle iPads. Tafel und iPads zeigen das Siegerteam. Danach: „Neue Runde“ (gleiche Teams, Punkte auf 0) oder „Teams ändern“.

**Auf dem iPad (Kinderansicht):**

1. QR-Code scannen, Namen eintippen (höchstens 12 Zeichen), „Mitspielen“.
2. Warten: Das Kind sieht seinen Namen, danach Teamname, Teamfarbe und Symbol.
3. Spiel: Oben klein Teamname und Teampunkte, in der Mitte die Aufgabe groß, darunter vier große Antwortkarten (2 × 2).
4. Richtig: Karte leuchtet kurz grün, „Richtig!“, nach 0,6 s kommt die nächste Aufgabe.
5. Noch nicht: Karte leuchtet orange, „Noch nicht.“, die richtige Karte wird grün markiert, und 2 Sekunden Pause mit sichtbar ablaufendem Balken; die Karten sind gesperrt. Danach die nächste Aufgabe.
6. Ende: Großes Siegerbild mit dem Namen des Siegerteams, auf allen Geräten gleich.

## Animationen (Motiv)

Zufällig gewählt, in der Lehreransicht änderbar. Alle als eigene, schlichte SVG-Zeichnungen im Repo (keine Verlagsfiguren, keine fremden Grafiken):

- **Raketen** fliegen von der Erde zum Mond.
- **Autos** fahren zur Zielflagge.
- **Läuferinnen** laufen auf zwei Bahnen ins Ziel.
- **Gläser** füllen sich bis zum Rand.
- **Heißluftballons** steigen zu den Wolken.
- **Blumen** wachsen bis zur Sonne.

Jeder Punkt bewegt die Figur des Teams um einen Schritt, sanft animiert. Bei `prefers-reduced-motion` springt die Figur ohne Bewegung weiter.

## Bedienung und Gestaltung

- **Kinderknöpfe** auf dem iPad: keine außer „Mitspielen“; die vier Antwortkarten sind Teil der Aufgabe (G1).
- **Lehrkraftmenü** (Zahnrad an der Tafel): Spiel pausieren, Motiv wechseln, Zielpunktzahl ändern, Kind entfernen, Spiel beenden. Hinweise: Was tun, wenn ein iPad die Verbindung verliert.
- **Farben (G4):** Die Teamfarben dürfen nicht mit den Stellenwertfarben (Blau, Rot, Grün) und nicht mit „richtig“/„noch nicht“ verwechselt werden. Vorschlag: Violett und Ocker, dazu immer ein Symbol, damit Farbe nicht allein unterscheidet.
- **Rückmeldung:** „Richtig!“ in dezentem Grün, „Noch nicht.“ in Orange, nie „falsch“ (GESTALTUNG.md).
- **Texte:** Aufgaben ohne Satz, wo möglich; Zahlen ≥ 96 px auf dem iPad in Klasse 1/2. Keine Vorlesefunktion.
- **Typische Fehlvorstellung:** Steckt in den falschen Antworten (siehe Tabelle). Nur wenn die Lehrkraft beim Einrichten „Fehlerübersicht“ ausdrücklich einschaltet (Standard: aus), zählt der Dienst Fehlerarten, und nach der Runde gibt es „Häufige Fehler“: z. B. „Zehnerfehler 9-mal“, ohne Namen.
- **Denk-Anlass (G11):** Nur mit eingeschalteter Fehlerübersicht, nach dem Spiel abrufbar. Eine Figur zeigt eine häufig falsch gelöste Aufgabe und die häufigste falsche Antwort: „Lina hat 54 getippt. Wie kann das passieren?“
- **Rundenmodus / Prüfung:** nein (eigenes Spiel) · Prüfung auto.

## Technik

- **Seiten im Repo** (statisch, wie bisher): `spiel/team-rennen/` für die Tafel, kurzer Pfad `s/` für die iPads (wie `p/` bei den Paketen). Aufgaben-Erzeuger in `kern/mathe/quiz.js`, aufbauend auf `kern/mathe/aufgaben.js`, Darstellungen aus `kern/darstellungen/`.
- **Spiel-Dienst** in `spiel/dienst/`: ein kleines Node.js-Programm ohne Zusatzpakete. Es verwaltet Spielräume, Teams und Punkte. Die Live-Verbindung läuft über Server-Sent Events (Dienst → Geräte) und kurze Anfragen (Antworten der Kinder → Dienst). Das ist eingebaut in Browser und Node, funktioniert auf iPads zuverlässig und baut sich nach einer Unterbrechung selbst wieder auf.
- **Wer rechnet:** Der Dienst erzeugt die Aufgaben und prüft die Antworten, damit ein Kind seine Punkte nicht im Browser verändern kann.
- **Verbindungsabbruch:** Das iPad merkt sich nur eine zufällige Spielerkennung (nicht den Namen) bis zum Ende der Runde. Nach dem Entsperren ist das Kind sofort wieder in seinem Team.
- **Ohne Dienst** (z. B. auf GitHub Pages oder lokal ohne Node) zeigt die Tafel: „Der Spiel-Dienst ist nicht erreichbar“ mit einem Hinweis zur Einrichtung. Alle anderen Tafelbilder bleiben davon unberührt.
- **Einrichtung:** Anleitung in `spiel/dienst/LIESMICH.md`: Start mit `node spiel/dienst/server.js`, Port und Pfad einstellbar, Beispiel für Apache und nginx (Weiterleitung von `/spiel-dienst/` an den Node-Dienst) und für dauerhaften Betrieb.
- **Tests:** Dienst (Beitritt, Teams, Punkte, 2-Sekunden-Sperre, Sieg, Aufräumen), Aufgaben-Erzeuger (genau eine richtige von vier verschiedenen Antworten, Zahlenraum der Klasse), Rauchtest mit Tafel und zwei simulierten iPads in Playwright.
- **Katalog:** Eintrag unter `werkzeuge` in `katalog.json` mit `klassen` und `lehrplan`.

## Datenschutz

- Namen liegen nur im Arbeitsspeicher des Dienstes, nie auf der Festplatte, nie in Protokollen, nie in einem Link.
- Ein Spielraum wird gelöscht, wenn die Lehrkraft das Spiel beendet oder 2 Stunden nichts passiert. Ein Neustart des Dienstes löscht alles.
- Kein Konto, keine Auswertung je Kind; die Fehlerübersicht nach der Runde zählt nur Fehlerarten.
- `datenschutz.html` bekommt einen Abschnitt zum Spiel-Dienst.
- `CLAUDE.md` und Bauplan bekommen eine Ausnahme: „Kein Server“ gilt für alles außer `spiel/dienst/`, das auf dem eigenen Webserver der Lehrkraft läuft.

## Antworten der Lehrkraft (20.12.2026)

1. **Webserver:** Apache und nginx laufen, HTTPS ist vorhanden, der Server ist im Schulnetz erreichbar. Der Node-Dienst läuft hinter einer Weiterleitung von `/spiel-dienst/`.
2. **Lösung zeigen:** Ja, während der 2-Sekunden-Pause wird die richtige Karte markiert.
3. **Name und Teamnamen:** „Team-Rennen“ und die Teamnamen-Paare passen.
4. **Fehlerübersicht:** Nur, wenn die Lehrkraft sie vorher ausdrücklich einschaltet.
