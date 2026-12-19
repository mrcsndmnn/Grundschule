/* Gemeinsame Helfer für die Tests: kleiner Webserver ohne Abhängigkeiten,
   Playwright laden, Katalog lesen. Start: npm test (siehe package.json). */
"use strict";
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { execSync } = require("node:child_process");

const WURZEL = path.resolve(__dirname, "..");

// Playwright: zuerst aus dem Projekt (npm install), sonst eine global installierte Version
function playwright() {
  try { return require("playwright"); } catch (e) {}
  const global = execSync("npm root -g").toString().trim();
  return require(path.join(global, "playwright"));
}

const TYPEN = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp",
  ".woff2": "font/woff2", ".webmanifest": "application/manifest+json", ".txt": "text/plain; charset=utf-8", ".md": "text/plain; charset=utf-8" };

// Statischer Server für das Repo (wie GitHub Pages: Ordner → index.html)
function server(extra = {}) {
  return new Promise(res => {
    const s = http.createServer((req, rsp) => {
      const url = new URL(req.url, "http://x");
      if (extra[url.pathname]) { rsp.writeHead(200, { "content-type": TYPEN[".html"] }); return rsp.end(extra[url.pathname]); }
      let datei = path.join(WURZEL, decodeURIComponent(url.pathname));
      if (!datei.startsWith(WURZEL)) { rsp.writeHead(403); return rsp.end(); }
      if (fs.existsSync(datei) && fs.statSync(datei).isDirectory()) datei = path.join(datei, "index.html");
      if (!fs.existsSync(datei)) { rsp.writeHead(404); return rsp.end("nicht gefunden"); }
      rsp.writeHead(200, { "content-type": TYPEN[path.extname(datei)] || "application/octet-stream" });
      fs.createReadStream(datei).pipe(rsp);
    });
    s.listen(0, "127.0.0.1", () => res({ basis: `http://127.0.0.1:${s.address().port}/`, schliessen: () => new Promise(r => s.close(r)) }));
  });
}

const json = p => JSON.parse(fs.readFileSync(path.join(WURZEL, p), "utf8"));

// Alle Seiten aus dem Katalog: Themenseiten, Tafelbilder (mit thema.json-Eintrag), Werkzeuge
function seiten() {
  const kat = json("katalog.json"), l = [];
  (kat.themen || []).forEach(t => {
    const th = json(t.pfad + "/thema.json");
    l.push({ art: "themenseite", pfad: t.pfad + "/", titel: th.titel });
    (th.tafelbilder || []).forEach(tb => l.push({ art: tb.art || "tafelbild", pfad: t.pfad + "/" + tb.pfad, titel: tb.titel, tb, thema: t.pfad }));
  });
  (kat.werkzeuge || []).forEach(w => l.push({ art: "werkzeug", pfad: w.pfad + "/", titel: w.titel }));
  return l;
}

// Fehlende Schriftdateien (fonts/ noch leer) sind bekannt und zählen nicht als Fehler
const schriftFehlt = url => /\/fonts\/[^/]+\.woff2$/.test(url) && !fs.existsSync(path.join(WURZEL, new URL(url).pathname));

// Seite öffnen und Fehler sammeln (Konsole, Skriptfehler, fehlende Dateien)
async function oeffne(browser, url, { breite = 1600, hoehe = 900 } = {}) {
  const seite = await browser.newPage({ viewport: { width: breite, height: hoehe } });
  const fehler = [];
  seite.on("pageerror", e => fehler.push("Skriptfehler: " + e.message));
  seite.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) fehler.push("Konsole: " + m.text()); });
  seite.on("response", r => { if (r.status() >= 400 && !schriftFehlt(r.url())) fehler.push(r.status() + " " + r.url()); });
  seite.on("requestfailed", r => { if (!schriftFehlt(r.url())) fehler.push("nicht geladen: " + r.url()); });
  await seite.goto(url, { waitUntil: "load" });
  await seite.waitForTimeout(300);
  return { seite, fehler };
}

module.exports = { WURZEL, playwright, server, json, seiten, oeffne };
