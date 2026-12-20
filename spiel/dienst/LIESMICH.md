# Spiel-Dienst für das Team-Rennen (W9)

Das Team-Rennen braucht einen kleinen Dienst, über den sich Tafel und iPads austauschen. Er ist ein einzelnes Node.js-Programm (`server.js`) ohne Zusatzpakete. Alle anderen Seiten des Repos funktionieren ohne ihn. Für ein Webhosting-Paket mit Plesk gilt Teil A, für einen eigenen Server Teil B.

**Datenschutz:** Namen der Kinder liegen nur im Arbeitsspeicher. Der Dienst schreibt nichts auf die Festplatte und keine Namen ins Protokoll. Ein Spiel wird gelöscht, wenn die Lehrkraft es schließt oder 2 Stunden nichts passiert. Ein Neustart des Dienstes löscht alles.

## A. Webhosting mit Plesk (z. B. Netcup Webhosting)

Auf einem Webhosting-Paket gibt es keinen Zugriff auf nginx-, Apache- oder systemd-Einstellungen. Dafür bietet Plesk eine Node.js-Funktion (Phusion Passenger). Der Dienst läuft dann **auf derselben Domain** wie die Seiten, z. B. `grundschule.deine-domain.de`. In Plesk bekommt die Node.js-App meist alle Aufrufe der Domain. Deshalb liefert der Dienst die Seiten des Repos (alle Tafelbilder) selbst mit aus, versteckte Dateien wie `.git` und die Ordner `tests`, `node_modules` und `werkzeuge-dev` ausgenommen. `einstellungen/spiel.json` bleibt unverändert (`"dienst": "/spiel-dienst"`).

1. In Plesk **Websites & Domains** öffnen und bei der Domain auf **Node.js** gehen.
2. Die Felder so ausfüllen:

   | Feld | Wert |
   | --- | --- |
   | Node.js-Version | die höchste angebotene, mindestens 18 |
   | Anwendungsstamm | der Ordner, in dem `index.html`, `package.json` und `katalog.json` des Repos liegen |
   | Dokumentstamm | der Unterordner `public` darin (z. B. `/grundschule.deine-domain.de/public`) |
   | Anwendungsstartdatei | `spiel/dienst/server.js` |
   | Anwendungsmodus | `production` |

   Der Dokumentstamm muss auf `/public` enden, sonst leitet Plesk (Phusion Passenger) die Aufrufe nicht an die App weiter und zeigt die eigene Seite „404 Page Not Found“. Im Ordner `public` liegt absichtlich nur `robots.txt`: Alle Seiten liefert der Dienst selbst aus.

   „NPM install“ ist nicht nötig, der Dienst braucht keine Pakete. Umgebungsvariablen müssen nicht gesetzt werden.
3. **Node.js aktivieren** bzw. **App neu starten** tippen.
4. Im Browser `https://grundschule.deine-domain.de/spiel-dienst/status` öffnen. Dort muss `{"ok":true,…}` stehen.
5. An der Tafel `https://grundschule.deine-domain.de/spiel/team-rennen/` öffnen und „Spiel eröffnen“ tippen.

**Assistent „Node.js-App bereitstellen“** (neuere Plesk-Versionen, Quelle z. B. das Git-Repo): Er liest die Startdatei aus `package.json` (`"main"` und `"start"` zeigen auf `spiel/dienst/server.js`). Framework „Vanilla Node.js“ und „Keine Abhängigkeiten“ sind richtig. Den Dokumentstamm wie oben auf den Unterordner `public` setzen.

Nach einem Update des Repos mit Änderungen in `spiel/dienst/` oder `kern/mathe/` in Plesk unter Node.js auf **App neu starten** tippen. Laufende Spiele werden dabei beendet.

Hinweise zum Webhosting:

- Plesk hält den Dienst an, wenn einige Minuten lang niemand ein Spiel offen hat, und startet ihn bei der nächsten Anfrage automatisch neu. Während eines Spiels passiert das nicht, weil Tafel und iPads ständig verbunden sind. Ein Spiel, das vor einer längeren Pause eröffnet wurde, ist danach weg. Dann einfach neu eröffnen.
- Manche Webhostings halten die Live-Verbindung (Server-Sent Events) zurück. Kommt 5 Sekunden lang kein Stand an, fragen Tafel und iPads den Stand von selbst regelmäßig ab (Tafel jede Sekunde, iPads alle 1,5 Sekunden). Für das Spiel ändert sich dadurch nichts.

## B. Eigener Server (mit Root-Zugang)

### Voraussetzungen

- Node.js ab Version 18 (empfohlen 22) auf dem Webserver: `node -v`
- Das Repo liegt auf dem Server, z. B. in `/var/www/grundschule`
- Die Seiten werden wie bisher von nginx oder Apache ausgeliefert. Der Webserver leitet nur den Pfad `/spiel-dienst/` an den Dienst weiter.

### 1. Ausprobieren

```
cd /var/www/grundschule
node spiel/dienst/server.js
```

Der Dienst läuft dann auf `127.0.0.1:8790` und antwortet unter `http://127.0.0.1:8790/spiel-dienst/status` mit `{"ok":true,…}`.

Der Dienst liefert die Seiten auch selbst aus. Für einen schnellen Test ohne Webserver:

```
HOST=0.0.0.0 node spiel/dienst/server.js
```

Dann ist die Tafel unter `http://<server>:8790/spiel/team-rennen/` erreichbar. Für den Unterricht bitte über HTTPS und den Webserver gehen (Schritt 2).

#### Einstellungen (Umgebungsvariablen)

| Variable | Standard | Bedeutung |
| --- | --- | --- |
| `PORT` | `8790` | Port des Dienstes |
| `HOST` | `127.0.0.1` | nur lokal erreichbar (hinter dem Webserver) |
| `PFAD` | `/spiel-dienst` | Pfad, unter dem der Dienst antwortet |
| `HERKUNFT` | `*` | erlaubte Herkunft (CORS), nur nötig, wenn Seiten und Dienst auf verschiedenen Domains liegen |
| `STATISCH` | das Repo | Ordner mit den Seiten, die der Dienst mit ausliefert; `aus` = nur der Dienst (wenn nginx/Apache die Seiten ausliefern) |

Die Seiten finden den Dienst über `einstellungen/spiel.json` (`"dienst": "/spiel-dienst"`). Liegt der Dienst auf einer anderen Domain, dort die volle Adresse eintragen, z. B. `"https://spiel.meine-schule.de/spiel-dienst"`.

### 2. Weiterleitung im Webserver

Wichtig ist, dass der Webserver die Live-Verbindung (Server-Sent Events) nicht puffert und nicht nach kurzer Zeit trennt.

#### nginx

Im `server { … }`-Block der Seite (mit HTTPS):

```nginx
location /spiel-dienst/ {
    proxy_pass http://127.0.0.1:8790;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_buffering off;
    proxy_cache off;
    proxy_read_timeout 1h;
    access_log off;          # keine Spielcodes im Protokoll
}
```

Danach: `sudo nginx -t && sudo systemctl reload nginx`

#### Apache

Module einschalten: `sudo a2enmod proxy proxy_http`, dann im `<VirtualHost *:443>` der Seite:

```apache
ProxyPass        /spiel-dienst/ http://127.0.0.1:8790/spiel-dienst/ flushpackets=on timeout=3600
ProxyPassReverse /spiel-dienst/ http://127.0.0.1:8790/spiel-dienst/
SetEnvIf Request_URI "^/spiel-dienst/" dontlog
```

Danach: `sudo apachectl configtest && sudo systemctl reload apache2`

Laufen nginx und Apache hintereinander (nginx vorne, Apache dahinter), reicht der nginx-Block. Der Dienst muss dann nicht durch Apache.

### 3. Dauerhaft betreiben (systemd)

Datei `/etc/systemd/system/spiel-dienst.service`:

```ini
[Unit]
Description=Spiel-Dienst Team-Rennen
After=network.target

[Service]
WorkingDirectory=/var/www/grundschule
ExecStart=/usr/bin/node spiel/dienst/server.js
Environment=PORT=8790
Environment=STATISCH=aus
User=www-data
Restart=on-failure
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```

```
sudo systemctl daemon-reload
sudo systemctl enable --now spiel-dienst
systemctl status spiel-dienst
```

Nach einem `git pull` mit Änderungen am Dienst: `sudo systemctl restart spiel-dienst` (laufende Spiele werden dabei beendet).

### 4. Prüfen

1. `https://<ihre-domain>/spiel-dienst/status` zeigt `{"ok":true,…}`.
2. An der Tafel `spiel/team-rennen/` öffnen und „Spiel eröffnen“ tippen. Es erscheint ein QR-Code.
3. Mit einem iPad im Schul-WLAN den QR-Code scannen und einen Namen eingeben. Der Name erscheint an der Tafel.

Erscheint an der Tafel „Der Spiel-Dienst ist nicht erreichbar“, prüfen Sie Schritt 1 und 2. Bleiben die iPads beim Warten hängen, puffert meist der Webserver die Live-Verbindung (`proxy_buffering off` bzw. `flushpackets=on`).

## Grenzen

- Bis zu 60 Spiele gleichzeitig, bis zu 40 Kinder je Spiel.
- Nach einer falschen Antwort wartet das iPad 2 Sekunden; der Dienst zählt in dieser Zeit keine Antwort.
- Die Aufgaben erzeugt und prüft der Dienst selbst (`kern/mathe/quiz.js`), damit niemand im Browser Punkte verändern kann.
