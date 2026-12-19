/* Klassenstufen in Übungsrunde und Paketen (Bauplan Phase 1, Schritt 4):
   Paketformat v2 mit Klasse, v1 bleibt lesbar (Klasse = erste erlaubte),
   die Übungsrunde reicht die gewählte Klasse an das Tafelbild weiter (&k=). */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { playwright, server, oeffne } = require("./helfer");

const LEER = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>Paket-Test</title></head><body>
<script src="/kern/paket/paket.js"></script></body></html>`;

let browser, srv;
test.before(async () => { srv = await server({ "/__paket.html": LEER }); browser = await playwright().chromium.launch(); });
test.after(async () => { await browser.close(); await srv.schliessen(); });

test("Paket v2: Klasse und Niveau bleiben erhalten", async () => {
  const { seite, fehler } = await oeffne(browser, srv.basis + "__paket.html");
  const r = await seite.evaluate(async () => {
    const P = window.Paket;
    const frag = P.kodiere({ id: "ab12", t: "Test", a: [P.teil("mathe/zahlenstrahl", "wo-wohnt", 3, 2, 4)], o: {} });
    const p = P.dekodiere(frag), pr = await P.pruefe(frag);
    return { v: JSON.parse(P.unb64(frag)).v, a: p.a, teil: pr && { klasse: pr.teile[0].klasse, niveau: pr.teile[0].niveau, anzahl: pr.teile[0].anzahl }, summe: P.anzahlGesamt(p) };
  });
  assert.equal(r.v, 2);
  assert.deepEqual(r.a, [["mathe/zahlenstrahl", "wo-wohnt", 3, 2, 4]]);
  assert.deepEqual(r.teil, { klasse: 3, niveau: 2, anzahl: 4 });
  assert.equal(r.summe, 4);
  assert.deepEqual(fehler, []);
  await seite.close();
});

test("Paket v1 ist weiter lesbar: Klasse = erste erlaubte", async () => {
  const { seite, fehler } = await oeffne(browser, srv.basis + "__paket.html");
  const r = await seite.evaluate(async () => {
    const P = window.Paket;
    const alt = P.b64(JSON.stringify({ v: 1, id: "cd34", t: "Alt", a: [["mathe/zahlenstrahl", "wo-wohnt", 3, 5, { "bereich-20": "\"ganz\"" }]], o: { hilfe: 1 } }));
    const pr = await P.pruefe(alt), t = pr && pr.teile[0];
    return t && { klasse: t.klasse, niveau: t.niveau, anzahl: t.anzahl, einst: t.einst, alt: pr.paket.alt };
  });
  assert.deepEqual(r, { klasse: 1, niveau: 3, anzahl: 5, einst: { "bereich-20": "\"ganz\"" }, alt: true });
  assert.deepEqual(fehler, []);
  await seite.close();
});

test("Paket v2 mit nicht erlaubter oder fehlender Klasse wird abgelehnt", async () => {
  const { seite } = await oeffne(browser, srv.basis + "__paket.html");
  const r = await seite.evaluate(async () => {
    const P = window.Paket;
    const ohne = P.b64(JSON.stringify({ v: 2, id: "ef56", t: "X", a: [["mathe/zahlenstrahl", "wo-wohnt", 0, 1, 3]], o: {} }));
    const fuenf = P.b64(JSON.stringify({ v: 2, id: "ef56", t: "X", a: [["mathe/zahlenstrahl", "wo-wohnt", 5, 1, 3]], o: {} }));
    return [P.dekodiere(ohne), P.dekodiere(fuenf)];
  });
  assert.deepEqual(r, [null, null]);
  await seite.close();
});

test("Übungsrunde: Klasse aus dem Link geht an das Tafelbild (&k=)", async () => {
  const { seite, fehler } = await oeffne(browser, srv.basis + "kern/runde/?thema=mathe/zahlenstrahl&k=3");
  await seite.getByRole("group", { name: "Klasse" }).getByRole("button", { name: "Klasse 3" }).waitFor();
  assert.equal(await seite.getByRole("button", { name: "Klasse 3" }).getAttribute("aria-pressed"), "true");
  await seite.getByRole("button", { name: "Runde starten" }).click();
  // Fenster-Modus: erstes Kind wählen, dann lädt das Tafelbild
  const karte = seite.locator(".karte-k").first();
  if (await karte.count()) await karte.click();
  const frame = seite.locator("iframe").first();
  await frame.waitFor({ state: "attached" });
  await seite.waitForFunction(() => /[?&]k=3(&|$)/.test(document.querySelector("iframe").src), null, { timeout: 5000 });
  assert.match(await seite.locator("#rThema").innerText(), /Klasse 3/);
  assert.deepEqual(fehler, []);
  await seite.close();
});
