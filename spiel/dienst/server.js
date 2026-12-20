#!/usr/bin/env node
/* =====================================================================
   Spiel-Dienst für W9 Team-Rennen (auftraege/steckbriefe/mathe-team-rennen.md)
   Ein kleines Node.js-Programm ohne Zusatzpakete. Es verwaltet Spielräume,
   Teams und Punkte, erzeugt die Aufgaben und prüft die Antworten.

   Datenschutz: Namen liegen nur im Arbeitsspeicher. Nichts wird auf die
   Festplatte geschrieben, Namen erscheinen in keinem Protokoll. Ein Raum
   wird gelöscht, wenn die Lehrkraft das Spiel beendet oder 2 Stunden lang
   nichts passiert. Ein Neustart des Dienstes löscht alles.

   Start:  node spiel/dienst/server.js            (Einstellungen: LIESMICH.md)
           oder als Node.js-App in Plesk (Startdatei spiel/dienst/server.js)
   Umgebung: PORT (8790), HOST (127.0.0.1), PFAD (/spiel-dienst), HERKUNFT (*),
             STATISCH (Ordner mit den Seiten; Standard: das Repo selbst, "aus" = nur der Dienst)

   Schnittstelle (alles unter PFAD, Antworten als JSON):
     GET  /status                         → { ok, version }
     POST /raum            { einst }      → { code, token }                       Lehrkraft eröffnet
     GET  /raum/<code>/live?token=…       → Server-Sent Events „zustand“          Tafel und iPads
     POST /raum/<code>/lehrkraft { token, aktion, … }                             Teams, Start, Pause …
     POST /raum/<code>/beitreten { name } → { token }                             Kind
     POST /raum/<code>/aufgabe   { token }→ { aufgabe }
     POST /raum/<code>/antwort   { token, id, wahl } → { richtig, loesung, sperreMs, aufgabe }
     POST /raum/<code>/verlassen { token }
     POST /raum/<code>/zustand   { token } → Stand wie bei „live“ (Ersatz, falls die Live-Verbindung gepuffert wird)
     POST /raum/<code>/pruefen   { token } → { ok, rolle: "lehrkraft" | "kind" | null }   (nach Verbindungsabbruch)
   ===================================================================== */
"use strict";
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const crypto = require("node:crypto");

const VERSION = "1";
const WURZEL = path.resolve(__dirname, "..", "..");

// ---------------- Aufgaben aus kern/ laden (dieselben Erzeuger wie im Browser) ----------------
function ladeQuiz() {
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  for (const f of ["kern/zufall.js", "kern/mathe/aufgaben.js", "kern/mathe/quiz.js"])
    vm.runInContext(fs.readFileSync(path.join(WURZEL, f), "utf8"), ctx, { filename: f });
  return ctx.Quiz;
}
const Quiz = ladeQuiz();

// ---------------- Feste Werte ----------------
const GRENZE = { raeume: 60, spieler: 40, name: 12, ziel: [5, 300], body: 16 * 1024 };
let SPERRE_MS = 2000;                    // Pause nach einer falschen Antwort (Tests: kürzer)
let COUNTDOWN_MS = 3000;
const LEERLAUF_MS = 2 * 60 * 60 * 1000;  // Raum löschen nach 2 Stunden ohne Aktivität
const MOTIVE = ["rakete", "auto", "laeuferin", "glas", "ballon", "blume"];
const TEAMPAARE = [["Sonne", "Mond"], ["Igel", "Eule"], ["Blitz", "Donner"], ["Stern", "Komet"]];
const FARBEN = ["#6b3fa0", "#a86b00"];   // Violett und Ocker: nicht Stellenwert-, nicht Rückmeldefarben (G4)

const raeume = new Map();
const zufallsZahl = n => crypto.randomInt(n);
const wahl = l => l[zufallsZahl(l.length)];
const mischen = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = zufallsZahl(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const token = () => crypto.randomBytes(16).toString("base64url");

// ---------------- Einstellungen prüfen ----------------
function pruefeEinst(e = {}, alt = {}) {
  const k = [1, 2, 3, 4].includes(+e.klasse) ? +e.klasse : alt.klasse || 2;
  const n = [1, 2, 3].includes(+e.niveau) ? +e.niveau : alt.niveau || 1;
  const moeglich = Quiz.arten(k).map(a => a.id);
  let arten = Array.isArray(e.arten) ? e.arten.filter(a => moeglich.includes(a)) : (alt.arten || []).filter(a => moeglich.includes(a));
  if (!arten.length) arten = moeglich.slice(0, 1);
  const z = Math.round(+e.ziel);
  const ziel = z >= GRENZE.ziel[0] && z <= GRENZE.ziel[1] ? z : alt.ziel || 30;
  const motiv = MOTIVE.includes(e.motiv) ? e.motiv : alt.motiv || wahl(MOTIVE);
  const fehlerAn = typeof e.fehlerAn === "boolean" ? e.fehlerAn : !!alt.fehlerAn;
  return { klasse: k, niveau: n, arten, ziel, motiv, fehlerAn };
}

// ---------------- Raum ----------------
function neuerRaum(einst) {
  let code;
  do code = String(1000 + zufallsZahl(9000)); while (raeume.has(code));
  const paar = wahl(TEAMPAARE);
  const r = {
    code, lehrerToken: token(), einst: pruefeEinst(einst),
    phase: "warten", teamsGebildet: false, startUm: 0, sieger: null,
    teams: paar.map((name, i) => ({ name: "Team " + name, symbol: name.toLowerCase(), farbe: FARBEN[i], punkte: 0 })),
    spieler: new Map(),        // token → { id, name, team, aufgabe, sperreBis, zuletzt: [] }
    abos: new Set(),           // { res, token, lehrer }
    fehler: {},                // nur wenn einst.fehlerAn: "art|fehler" → { art, fehler, n, beispiel }
    aktiv: Date.now(), nr: 0,
  };
  raeume.set(code, r);
  return r;
}

function sicht(r, abo) {
  const basis = {
    code: r.code, phase: r.phase, ziel: r.einst.ziel, motiv: r.einst.motiv, sieger: r.sieger,
    countdownMs: r.phase === "countdown" ? Math.max(0, r.startUm - Date.now()) : 0,
    teams: r.teams.map((t, i) => ({ name: t.name, symbol: t.symbol, farbe: t.farbe, punkte: t.punkte,
      groesse: [...r.spieler.values()].filter(s => s.team === i).length })),
  };
  if (abo.lehrer) {
    return Object.assign(basis, {
      lehrkraft: true, einst: r.einst, teamsGebildet: r.teamsGebildet,
      spieler: [...r.spieler.values()].map(s => ({ id: s.id, name: s.name, team: s.team, verbunden: s.verbunden > 0 || Date.now() - (s.zuletztDa || 0) < 5000 })),
      fehler: r.einst.fehlerAn ? Object.values(r.fehler).sort((a, b) => b.n - a.n).slice(0, 12) : null,
    });
  }
  const s = r.spieler.get(abo.token);
  if (!s) return { phase: "entfernt" };
  return Object.assign(basis, { ich: { name: s.name, team: r.teamsGebildet ? s.team : null } });
}

function sende(abo, ereignis, daten) {
  try { abo.res.write(`event: ${ereignis}\ndata: ${JSON.stringify(daten)}\n\n`); } catch (e) { /* Verbindung weg */ }
}
function verteile(r) { r.aktiv = Date.now(); for (const abo of r.abos) sende(abo, "zustand", sicht(r, abo)); }
// Viele Antworten kurz hintereinander: höchstens alle 150 ms ein Stand
function verteileBald(r) { if (r.bald) return; r.bald = setTimeout(() => { r.bald = null; verteile(r); }, 150); }

function loesche(r, grund = "beendet") {
  for (const abo of r.abos) { sende(abo, "zustand", { phase: grund }); try { abo.res.end(); } catch (e) {} }
  clearTimeout(r.bald); clearTimeout(r.countdown);
  raeume.delete(r.code);
}

// ---------------- Teams ----------------
function teamsBilden(r) {
  const alle = mischen([...r.spieler.values()]);
  alle.forEach((s, i) => { s.team = i % 2; });
  if (alle.length % 2 && zufallsZahl(2)) alle[alle.length - 1].team = 1 - alle[alle.length - 1].team;
  r.teamsGebildet = true;
}
const kleineresTeam = r => {
  const g = [0, 0]; for (const s of r.spieler.values()) if (s.team != null) g[s.team]++;
  return g[0] === g[1] ? zufallsZahl(2) : g[0] < g[1] ? 0 : 1;
};

// ---------------- Aufgaben ----------------
function neueAufgabe(r, s) {
  let t, schluessel;
  for (let v = 0; v < 25; v++) {
    t = Quiz.erzeuge(wahl(r.einst.arten), { klasse: r.einst.klasse, niveau: r.einst.niveau });
    schluessel = t.frage + "|" + (t.hilfe || "") + "|" + JSON.stringify(t.bild || null) + "|" + t.werte[t.richtig];
    if (!s.zuletzt.includes(schluessel)) break;
  }
  s.zuletzt.push(schluessel); if (s.zuletzt.length > 10) s.zuletzt.shift();
  s.aufgabe = { id: ++r.nr, art: t.art, richtig: t.richtig, fehler: t.fehler, antworten: t.antworten, frage: t.frage, hilfe: t.hilfe, bild: t.bild };
  return oeffentlich(s.aufgabe);
}
const oeffentlich = a => a && ({ id: a.id, art: a.art, frage: a.frage, hilfe: a.hilfe || null, bild: a.bild || null, antworten: a.antworten });

// ---------------- Lehrkraft-Aktionen ----------------
const AKTIONEN = {
  einstellen(r, d) { r.einst = pruefeEinst(d.einst, r.einst); },
  teamsBilden(r) { if (!["warten", "ende"].includes(r.phase)) throw fehler(409, "Teams nur vor dem Start"); teamsBilden(r); },
  verschieben(r, d) {
    const s = [...r.spieler.values()].find(x => x.id === d.id); if (!s) throw fehler(404, "Kind nicht gefunden");
    s.team = d.team === 0 || d.team === 1 ? d.team : s.team === 0 ? 1 : 0;
  },
  entfernen(r, d) {
    for (const [t, s] of r.spieler) if (s.id === d.id) {
      r.spieler.delete(t);
      for (const abo of [...r.abos]) if (abo.token === t) { sende(abo, "zustand", { phase: "entfernt" }); try { abo.res.end(); } catch (e) {} r.abos.delete(abo); }
    }
  },
  start(r) {
    if (r.phase !== "warten") throw fehler(409, "Das Spiel läuft schon");
    if (!r.teamsGebildet) teamsBilden(r);
    r.teams.forEach(t => { t.punkte = 0; }); r.sieger = null;
    for (const s of r.spieler.values()) { s.aufgabe = null; s.sperreBis = 0; }
    r.phase = "countdown"; r.startUm = Date.now() + COUNTDOWN_MS;
    r.countdown = setTimeout(() => { if (r.phase === "countdown") { r.phase = "spiel"; verteile(r); } }, COUNTDOWN_MS);
  },
  pause(r) { if (r.phase === "spiel") r.phase = "pause"; else if (r.phase === "pause") r.phase = "spiel"; },
  stopp(r) { if (["spiel", "pause", "countdown"].includes(r.phase)) { clearTimeout(r.countdown); r.phase = "ende"; r.sieger = r.teams[0].punkte === r.teams[1].punkte ? -1 : r.teams[0].punkte > r.teams[1].punkte ? 0 : 1; } },
  neueRunde(r) {
    clearTimeout(r.countdown);
    r.phase = "warten"; r.sieger = null; r.teams.forEach(t => { t.punkte = 0; }); r.fehler = {};
    for (const s of r.spieler.values()) { s.aufgabe = null; s.sperreBis = 0; }
  },
  beenden(r) { loesche(r); return { beendet: true }; },
};

function fehler(status, text) { const e = new Error(text); e.status = status; return e; }

// ---------------- HTTP ----------------
const TYPEN = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".ico": "image/x-icon", ".pdf": "application/pdf", ".mp3": "audio/mpeg", ".woff": "font/woff", ".md": "text/plain; charset=utf-8",
  ".woff2": "font/woff2", ".ttf": "font/ttf", ".webmanifest": "application/manifest+json", ".txt": "text/plain; charset=utf-8" };

function liesJson(req) {
  return new Promise((res, rej) => {
    let n = 0; const teile = [];
    req.on("data", c => { n += c.length; if (n > GRENZE.body) { rej(fehler(413, "zu groß")); req.destroy(); } else teile.push(c); });
    req.on("end", () => { try { res(teile.length ? JSON.parse(Buffer.concat(teile).toString("utf8")) : {}); } catch (e) { rej(fehler(400, "kein JSON")); } });
    req.on("error", rej);
  });
}

function erstelle({ pfad = "/spiel-dienst", herkunft = "*", statisch = null } = {}) {
  pfad = "/" + pfad.replace(/^\/+|\/+$/g, "");
  const kopf = { "access-control-allow-origin": herkunft, "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "content-type",
    "cache-control": "no-store", "x-content-type-options": "nosniff" };
  const json = (rsp, status, daten) => { rsp.writeHead(status, Object.assign({ "content-type": TYPEN[".json"] }, kopf)); rsp.end(JSON.stringify(daten)); };

  async function api(req, rsp, teil) {
    if (req.method === "OPTIONS") { rsp.writeHead(204, kopf); return rsp.end(); }
    if (teil === "/status" && req.method === "GET") return json(rsp, 200, { ok: true, version: VERSION, raeume: raeume.size });
    if (teil === "/raum" && req.method === "POST") {
      if (raeume.size >= GRENZE.raeume) throw fehler(503, "Zu viele Spiele gleichzeitig");
      const d = await liesJson(req), r = neuerRaum(d.einst);
      return json(rsp, 200, { code: r.code, token: r.lehrerToken, einst: r.einst });
    }
    const m = /^\/raum\/(\d{4})\/(live|zustand|pruefen|lehrkraft|beitreten|aufgabe|antwort|verlassen)$/.exec(teil);
    if (!m) throw fehler(404, "unbekannt");
    const r = raeume.get(m[1]);
    if (!r) throw fehler(404, "Spiel nicht gefunden");
    const was = m[2];

    if (was === "live" && req.method === "GET") {
      const t = new URL(req.url, "http://x").searchParams.get("token") || "";
      const lehrer = t === r.lehrerToken, s = r.spieler.get(t);
      if (!lehrer && !s) throw fehler(403, "unbekannt");
      rsp.writeHead(200, Object.assign({ "content-type": "text/event-stream; charset=utf-8", "x-accel-buffering": "no", connection: "keep-alive" }, kopf));
      rsp.write("retry: 2000\n\n");
      const abo = { res: rsp, token: t, lehrer };
      r.abos.add(abo); if (s) { s.verbunden = (s.verbunden || 0) + 1; verteileBald(r); }
      sende(abo, "zustand", sicht(r, abo));
      const puls = setInterval(() => { try { rsp.write(": puls\n\n"); } catch (e) {} }, 20000);
      req.on("close", () => { clearInterval(puls); r.abos.delete(abo); if (s) { s.verbunden--; if (raeume.has(r.code)) verteileBald(r); } });
      return;
    }
    if (req.method !== "POST") throw fehler(405, "nur POST");
    const d = await liesJson(req);
    // Ersatz für die Live-Verbindung, falls ein Webhosting sie puffert: Stand einmal abfragen
    if (was === "zustand") {
      const lehrer = d.token === r.lehrerToken, s = r.spieler.get(d.token);
      if (!lehrer && !s) throw fehler(403, "unbekannt");
      if (s) s.zuletztDa = Date.now();
      r.aktiv = Date.now();
      return json(rsp, 200, sicht(r, { token: d.token, lehrer }));
    }
    if (was === "pruefen") return json(rsp, 200, { ok: true, rolle: d.token === r.lehrerToken ? "lehrkraft" : r.spieler.has(d.token) ? "kind" : null });

    if (was === "lehrkraft") {
      if (d.token !== r.lehrerToken) throw fehler(403, "kein Zugang");
      const f = AKTIONEN[d.aktion]; if (!f) throw fehler(400, "unbekannte Aktion");
      const erg = f(r, d) || {};
      if (raeume.has(r.code)) verteile(r);
      return json(rsp, 200, Object.assign({ ok: true }, erg));
    }
    if (was === "beitreten") {
      let name = String(d.name || "").normalize("NFC").replace(/[\u0000-\u001f\u007f<>&"]/g, "").replace(/\s+/g, " ").trim().slice(0, GRENZE.name);
      if (!name) throw fehler(400, "Bitte einen Namen eingeben.");
      if (r.spieler.size >= GRENZE.spieler) throw fehler(409, "Das Spiel ist voll.");
      const namen = new Set([...r.spieler.values()].map(s => s.name.toLowerCase()));
      if (namen.has(name.toLowerCase())) { let i = 2; while (namen.has((name.slice(0, GRENZE.name - 2) + " " + i).toLowerCase())) i++; name = name.slice(0, GRENZE.name - 2) + " " + i; }
      const t = token(), s = { id: token().slice(0, 8), name, team: null, aufgabe: null, sperreBis: 0, zuletzt: [], verbunden: 0 };
      if (r.teamsGebildet) s.team = kleineresTeam(r);
      r.spieler.set(t, s); verteile(r);
      return json(rsp, 200, { token: t, name });
    }
    const s = r.spieler.get(d.token);
    if (!s) throw fehler(403, "unbekannt");
    if (was === "verlassen") { AKTIONEN.entfernen(r, { id: s.id }); verteile(r); return json(rsp, 200, { ok: true }); }
    if (r.phase !== "spiel") return json(rsp, 200, { phase: r.phase });
    if (s.team == null) s.team = kleineresTeam(r);
    if (was === "aufgabe") return json(rsp, 200, { aufgabe: oeffentlich(s.aufgabe) || neueAufgabe(r, s), sperreMs: Math.max(0, s.sperreBis - Date.now()) });
    if (was === "antwort") {
      const a = s.aufgabe;
      if (!a || a.id !== d.id) return json(rsp, 200, { veraltet: true, aufgabe: oeffentlich(a) || neueAufgabe(r, s) });
      const rest = s.sperreBis - Date.now();
      if (rest > 0) return json(rsp, 200, { gesperrt: true, sperreMs: rest });
      const wahlNr = +d.wahl, richtig = wahlNr === a.richtig;
      if (!(wahlNr >= 0 && wahlNr <= 3)) throw fehler(400, "wahl 0–3");
      if (richtig) {
        const t = r.teams[s.team]; t.punkte++;
        if (t.punkte >= r.einst.ziel && r.phase === "spiel") { r.phase = "ende"; r.sieger = s.team; verteile(r); }
        else verteileBald(r);
      } else {
        s.sperreBis = Date.now() + SPERRE_MS;
        if (r.einst.fehlerAn) {
          const art = Quiz.ARTEN.find(x => x.id === a.art), f = a.fehler[wahlNr] || "anderer Fehler", k = a.art + "|" + f;
          const e = r.fehler[k] || (r.fehler[k] = { art: art ? art.titel : a.art, fehler: f, n: 0, beispiel: null });
          e.n++; e.beispiel = { frage: a.frage, hilfe: a.hilfe || null, bild: a.bild || null, falsch: a.antworten[wahlNr], richtig: a.antworten[a.richtig] };
          if (r.abos.size) verteileBald(r);
        }
      }
      const loesung = a.richtig;
      const naechste = r.phase === "spiel" ? neueAufgabe(r, s) : null;
      return json(rsp, 200, { richtig, loesung, sperreMs: richtig ? 0 : SPERRE_MS, aufgabe: naechste, phase: r.phase });
    }
    throw fehler(404, "unbekannt");
  }

  // Seiten des Repos ausliefern (Webhosting mit Plesk: die Node.js-App bekommt dort alle Aufrufe der Domain).
  // Gesperrt: versteckte Ordner und Dateien (.git, .env …), node_modules, tests, werkzeuge-dev.
  const GESPERRT = new Set(["node_modules", "tests", "werkzeuge-dev"]);
  function datei(req, rsp, p) {
    if (!statisch) { rsp.writeHead(404); return rsp.end("nicht gefunden"); }
    if (req.method !== "GET" && req.method !== "HEAD") { rsp.writeHead(405); return rsp.end(); }
    let rel;
    try { rel = decodeURIComponent(p); } catch (e) { rsp.writeHead(400); return rsp.end(); }
    const teile = rel.split("/").filter(Boolean);
    if (teile.some(t => t.startsWith(".") || t.includes("\\")) || GESPERRT.has(teile[0])) { rsp.writeHead(404); return rsp.end("nicht gefunden"); }
    let d = path.join(statisch, ...teile);
    if (d !== statisch && !d.startsWith(statisch + path.sep)) { rsp.writeHead(403); return rsp.end(); }
    let st = fs.existsSync(d) && fs.statSync(d);
    if (st && st.isDirectory()) {
      if (!p.endsWith("/")) { rsp.writeHead(301, { location: p + "/" + (req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "") }); return rsp.end(); }
      d = path.join(d, "index.html"); st = fs.existsSync(d) && fs.statSync(d);
    }
    if (!st || !st.isFile()) { rsp.writeHead(404, { "content-type": TYPEN[".txt"] }); return rsp.end("nicht gefunden"); }
    const typ = TYPEN[path.extname(d)] || "application/octet-stream";
    rsp.writeHead(200, { "content-type": typ, "content-length": st.size, "x-content-type-options": "nosniff",
      "cache-control": /\.(png|webp|ttf|woff2|jpg)$/.test(d) ? "public, max-age=86400" : "no-cache" });
    if (req.method === "HEAD") return rsp.end();
    fs.createReadStream(d).pipe(rsp);
  }

  if (statisch) statisch = path.resolve(statisch);
  return http.createServer((req, rsp) => {
    const url = new URL(req.url, "http://x");
    if (url.pathname === pfad || url.pathname.startsWith(pfad + "/")) {
      api(req, rsp, url.pathname.slice(pfad.length) || "/").catch(e => {
        if (rsp.headersSent) return rsp.end();
        json(rsp, e.status || 500, { fehler: e.status ? e.message : "Fehler im Dienst" });
        if (!e.status) console.error("Fehler:", e.message);   // ohne Namen und Inhalte
      });
    } else datei(req, rsp, url.pathname);
  });
}

// Aufräumen: Räume ohne Aktivität
const aufraeumer = setInterval(() => { const jetzt = Date.now(); for (const r of raeume.values()) if (jetzt - r.aktiv > LEERLAUF_MS) loesche(r, "abgelaufen"); }, 60 * 1000);
aufraeumer.unref();

function starte({ port = 8790, host = "127.0.0.1", pfad, herkunft, statisch, sperreMs, countdownMs } = {}) {
  if (sperreMs != null) SPERRE_MS = sperreMs;
  if (countdownMs != null) COUNTDOWN_MS = countdownMs;
  return new Promise(res => {
    const srv = erstelle({ pfad, herkunft, statisch });
    srv.listen(port, host, () => res({ srv, port: srv.address().port, schliessen: () => new Promise(r => { for (const raum of [...raeume.values()]) loesche(raum); srv.close(r); srv.closeAllConnections && srv.closeAllConnections(); }) }));
  });
}

module.exports = { starte, erstelle, raeume, Quiz, MOTIVE };

// Direkt gestartet (node server.js) oder als Node.js-App in Plesk/cPanel (Phusion Passenger lädt die Datei selbst)
const unterPassenger = typeof PhusionPassenger !== "undefined" || !!process.env.PASSENGER_APP_ENV;
if (require.main === module || unterPassenger) {
  const e = process.env;
  starte({ port: +e.PORT || 8790, host: e.HOST || "127.0.0.1", pfad: e.PFAD || "/spiel-dienst", herkunft: e.HERKUNFT || "*", statisch: e.STATISCH === "aus" ? null : e.STATISCH || WURZEL })
    .then(({ port }) => console.log(`Spiel-Dienst läuft auf Port ${port}, Pfad ${e.PFAD || "/spiel-dienst"}${e.STATISCH === "aus" ? "" : ", liefert auch die Seiten aus"}.`));
}
