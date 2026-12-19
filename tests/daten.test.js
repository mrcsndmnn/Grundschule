/* Datenprüfung (Bauplan 7.3): thema.json gültig, Lehrplan-IDs vorhanden,
   jeder Katalogpfad hat eine Seite, keine externen URLs im Code. Ohne Browser. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { WURZEL, json } = require("./helfer");

const katalog = json("katalog.json");
const lehrplan = json("lehrplan/lehrplan-nrw.json");
const LP_IDS = new Set();
lehrplan.faecher.forEach(f => f.bereiche.forEach(b => (b.schwerpunkte || []).forEach(s => (s.erwartungen || []).forEach(e => LP_IDS.add(e.id)))));

test("Lehrplan: IDs folgen dem Schema und sind eindeutig", () => {
  const alle = [];
  lehrplan.faecher.forEach(f => f.bereiche.forEach(b => (b.schwerpunkte || []).forEach(s => (s.erwartungen || []).forEach(e => {
    alle.push(e.id);
    assert.equal(e.id, `${f.id}.${b.id}.${s.id}.${e.stufe}.${e.id.split(".").pop()}`, "ID passt nicht zu Fach/Bereich/Schwerpunkt/Stufe: " + e.id);
    assert.ok([2, 4].includes(e.stufe), "Stufe muss 2 oder 4 sein: " + e.id);
  }))));
  assert.equal(new Set(alle).size, alle.length, "doppelte Lehrplan-IDs");
});

test("Lehrplan: jede Erwartung hat Wortlaut, gemeinsame stehen bei Stufe 2 und 4", () => {
  lehrplan.faecher.forEach(f => f.bereiche.forEach(b => (b.schwerpunkte || []).forEach(s => {
    const erw = s.erwartungen || [];
    erw.forEach(e => {
      assert.ok(typeof e.wortlaut === "string" && e.wortlaut.length > 10, "Wortlaut fehlt: " + e.id);
      if (e.gemeinsam) assert.ok(erw.some(x => x.gemeinsam && x.stufe !== e.stufe && x.wortlaut === e.wortlaut), "Gegenstück fehlt: " + e.id);
    });
  })));
});

test("Katalog: jedes Thema hat thema.json und Themenseite", () => {
  for (const t of katalog.themen) {
    assert.ok(t.pfad && t.fach && t.titel, "Katalogeintrag unvollständig: " + JSON.stringify(t));
    assert.ok(fs.existsSync(path.join(WURZEL, t.pfad, "thema.json")), "thema.json fehlt: " + t.pfad);
    assert.ok(fs.existsSync(path.join(WURZEL, t.pfad, "index.html")), "Themenseite fehlt: " + t.pfad);
  }
  for (const w of katalog.werkzeuge || []) assert.ok(fs.existsSync(path.join(WURZEL, w.pfad, "index.html")), "Werkzeug-Seite fehlt: " + w.pfad);
});

test("thema.json: Pflichtfelder, Klassen, Lehrplan-IDs, Seiten", () => {
  for (const t of katalog.themen) {
    const th = json(t.pfad + "/thema.json");
    assert.ok(th.titel && Array.isArray(th.tafelbilder), t.pfad + ": titel oder tafelbilder fehlt");
    const ids = new Set();
    for (const tb of th.tafelbilder) {
      const wo = `${t.pfad}/${tb.id}`;
      assert.ok(tb.id && /^[a-z0-9-]+$/.test(tb.id), wo + ": id fehlt oder ungültig");
      assert.ok(!ids.has(tb.id), wo + ": id doppelt"); ids.add(tb.id);
      assert.ok(tb.titel, wo + ": titel fehlt");
      assert.ok(tb.pfad && fs.existsSync(path.join(WURZEL, t.pfad, tb.pfad, "index.html")), wo + ": Seite fehlt (" + tb.pfad + ")");
      assert.ok(Array.isArray(tb.klassen) && tb.klassen.length && tb.klassen.every(k => [1, 2, 3, 4].includes(k)), wo + ": klassen fehlt (1–4)");
      assert.ok(Array.isArray(tb.lehrplan) && tb.lehrplan.length, wo + ": lehrplan fehlt");
      tb.lehrplan.forEach(id => assert.ok(LP_IDS.has(id), wo + ": Lehrplan-ID unbekannt: " + id));
      if (tb.niveaus) assert.ok(tb.niveaus.every(n => [1, 2, 3].includes(n)), wo + ": niveaus nur 1–3");
      if (tb.profil) Object.keys(tb.profil).forEach(k => assert.ok(tb.klassen.includes(+k), wo + ": profil für Klasse " + k + " ohne Eintrag in klassen"));
      if (tb.runde) assert.ok(["auto", "lehrkraft"].includes(tb.pruefung), wo + ": pruefung auto|lehrkraft fehlt");
    }
  }
});

// Alle eigenen Dateien (ohne Bibliotheken in kern/lib)
function dateien(dir = WURZEL, l = []) {
  for (const n of fs.readdirSync(dir)) {
    if ([".git", "node_modules", "lib", "werkzeuge-dev", "auftraege", "tests"].includes(n)) continue;
    const p = path.join(dir, n), st = fs.statSync(p);
    if (st.isDirectory()) dateien(p, l); else if (/\.(html|js|css)$/.test(n)) l.push(p);
  }
  return l;
}

test("Keine externen URLs in HTML/JS/CSS (außer Links in Hinweistexten)", () => {
  const verboten = [];
  for (const p of dateien()) {
    const s = fs.readFileSync(p, "utf8");
    // Geladene Adressen: src=, url(), @import, fetch(), <link href> außer rel=noopener-Links in Texten
    const muster = [/\bsrc\s*=\s*["']\s*(https?:)?\/\//gi, /url\(\s*["']?\s*(https?:)?\/\//gi, /@import\s+["']?(https?:)?\/\//gi,
      /fetch\(\s*["'`]\s*https?:/gi, /<link[^>]+href\s*=\s*["']\s*(https?:)?\/\//gi, /<script[^>]+src\s*=\s*["']\s*(https?:)?\/\//gi];
    muster.forEach(m => { const t = s.match(m); if (t) verboten.push(path.relative(WURZEL, p) + ": " + t[0]); });
  }
  assert.deepEqual(verboten, [], "externe Adressen gefunden");
});

test("Jede HTML-Seite: lang=de und noindex", () => {
  const fehlt = [];
  for (const p of dateien().filter(p => p.endsWith(".html"))) {
    const s = fs.readFileSync(p, "utf8");
    if (!/<html[^>]*\slang="de"/.test(s)) fehlt.push(path.relative(WURZEL, p) + ": lang=\"de\"");
    if (!/<meta name="robots" content="noindex, nofollow">/.test(s)) fehlt.push(path.relative(WURZEL, p) + ": noindex");
  }
  assert.deepEqual(fehlt, []);
});

test("Kern-Code liegt nur in kern/ (keine Kopien in Themenordnern)", () => {
  const kern = ["buehne.js", "menue.js", "speicher.js", "zufall.js", "runde-client.js", "zahlenstrahl.js"];
  const kopien = dateien().filter(p => !p.startsWith(path.join(WURZEL, "kern")) && kern.includes(path.basename(p)));
  assert.deepEqual(kopien.map(p => path.relative(WURZEL, p)), []);
});

test("Symbole: jedes in T.auftrag oder T.symbol genutzte Symbol liegt in kern/symbole/", () => {
  const html = [];
  (function such(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (["node_modules", ".git", "lib", "tests"].includes(e.name)) continue;
      const p = path.join(dir, e.name);
      if (e.isDirectory()) such(p); else if (/\.(html|js)$/.test(e.name)) html.push(p);
    }
  })(WURZEL);
  let n = 0;
  for (const p of html) {
    const text = fs.readFileSync(p, "utf8");
    for (const m of text.matchAll(/T\.(?:auftrag\([^)]*?,\s*|symbol\()"([a-z0-9-]+)"/g)) {
      n++;
      assert.ok(fs.existsSync(path.join(WURZEL, "kern/symbole", m[1] + ".webp")), `Symbol fehlt: ${m[1]} (${path.relative(WURZEL, p)})`);
    }
  }
  assert.ok(n > 0, "keine Symbol-Verwendung gefunden");
});
