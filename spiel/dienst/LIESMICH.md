# Spiel-Dienst für das Team-Rennen (W9)

Das Team-Rennen braucht einen kleinen Dienst, über den sich Tafel und iPads austauschen. Er ist ein einzelnes Node.js-Programm (`server.js`) ohne Zusatzpakete. Alle anderen Seiten des Repos funktionieren ohne ihn.

**Datenschutz:** Namen der Kinder liegen nur im Arbeitsspeicher. Der Dienst schreibt nichts auf die Festplatte und keine Namen ins Protokoll. Ein Spiel wird gelöscht, wenn die Lehrkraft es schließt oder 2 Stunden nichts passiert. Ein Neustart des Dienstes löscht alles.

## Voraussetzungen

- Node.js ab Version 18 (empfohlen 22) auf dem Webserver: `node -v`
- Das Repo liegt auf dem Server, z. B. in `/var/www/grundschule`
- Die Seiten werden wie bisher von nginx oder Apache ausgeliefert. Der Webserver leitet nur den Pfad `/spiel-dienst/` an den Dienst weiter.

## 1. Ausprobieren

```
cd /var/www/grundschule
node spiel/dienst/server.js
```

Der Dienst läuft dann auf `127.0.0.1:8790` und antwortet unter `http://127.0.0.1:8790/spiel-dienst/status` mit `{"ok":true,…}`.

Für einen schnellen Test ohne Webserver liefert der Dienst die Seiten auch selbst aus:

```
STATISCH=. HOST=0.0.0.0 node spiel/dienst/server.js
```

Dann ist die Tafel unter `http://<server>:8790/spiel/team-rennen/` erreichbar. Für den Unterricht bitte über HTTPS und den Webserver gehen (Schritt 2).

### Einstellungen (Umgebungsvariablen)

| Variable | Standard | Bedeutung |
| --- | --- | --- |
| `PORT` | `8790` | Port des Dienstes |
| `HOST` | `127.0.0.1` | nur lokal erreichbar (hinter dem Webserver) |
| `PFAD` | `/spiel-dienst` | Pfad, unter dem der Dienst antwortet |
| `HERKUNFT` | `*` | erlaubte Herkunft (CORS), nur nötig, wenn Seiten und Dienst auf verschiedenen Domains liegen |
| `STATISCH` | – | Ordner, der zusätzlich als Webseite ausgeliefert wird (nur zum Testen) |

Die Seiten finden den Dienst über `einstellungen/spiel.json` (`"dienst": "/spiel-dienst"`). Liegt der Dienst auf einer anderen Domain, dort die volle Adresse eintragen, z. B. `"https://spiel.meine-schule.de/spiel-dienst"`.

## 2. Weiterleitung im Webserver

Wichtig ist, dass der Webserver die Live-Verbindung (Server-Sent Events) nicht puffert und nicht nach kurzer Zeit trennt.

### nginx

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

### Apache

Module einschalten: `sudo a2enmod proxy proxy_http`, dann im `<VirtualHost *:443>` der Seite:

```apache
ProxyPass        /spiel-dienst/ http://127.0.0.1:8790/spiel-dienst/ flushpackets=on timeout=3600
ProxyPassReverse /spiel-dienst/ http://127.0.0.1:8790/spiel-dienst/
SetEnvIf Request_URI "^/spiel-dienst/" dontlog
```

Danach: `sudo apachectl configtest && sudo systemctl reload apache2`

Laufen nginx und Apache hintereinander (nginx vorne, Apache dahinter), reicht der nginx-Block. Der Dienst muss dann nicht durch Apache.

## 3. Dauerhaft betreiben (systemd)

Datei `/etc/systemd/system/spiel-dienst.service`:

```ini
[Unit]
Description=Spiel-Dienst Team-Rennen
After=network.target

[Service]
WorkingDirectory=/var/www/grundschule
ExecStart=/usr/bin/node spiel/dienst/server.js
Environment=PORT=8790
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

## 4. Prüfen

1. `https://<ihre-domain>/spiel-dienst/status` zeigt `{"ok":true,…}`.
2. An der Tafel `spiel/team-rennen/` öffnen und „Spiel eröffnen“ tippen. Es erscheint ein QR-Code.
3. Mit einem iPad im Schul-WLAN den QR-Code scannen und einen Namen eingeben. Der Name erscheint an der Tafel.

Erscheint an der Tafel „Der Spiel-Dienst ist nicht erreichbar“, prüfen Sie Schritt 1 und 2. Bleiben die iPads beim Warten hängen, puffert meist der Webserver die Live-Verbindung (`proxy_buffering off` bzw. `flushpackets=on`).

## Grenzen

- Bis zu 60 Spiele gleichzeitig, bis zu 40 Kinder je Spiel.
- Nach einer falschen Antwort wartet das iPad 2 Sekunden; der Dienst zählt in dieser Zeit keine Antwort.
- Die Aufgaben erzeugt und prüft der Dienst selbst (`kern/mathe/quiz.js`), damit niemand im Browser Punkte verändern kann.
