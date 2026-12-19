/* Rundenprotokoll (Bauplan 7.3): Jedes Tafelbild mit runde: true meldet im iframe
   „bereit“, startet auf „neue-aufgabe“ eine Aufgabe („aufgabe-gestartet“) und meldet
   „aufgabe-fertig“, wenn die Aufgabe gelöst ist. Zum Lösen braucht jedes Tafelbild
   unten in LOESEN einen Weg, wie ein Kind es lösen würde (Tastatur oder Antippen). */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { playwright, server, seiten } = require("./helfer");

// Lösungswege je Tafelbild (Schlüssel: Themenpfad/id). frame = Playwright-Frame des Tafelbilds.
const LOESEN = {
  "mathe/zahlenstrahl/wo-wohnt": async frame => {
    const ziel = +(await frame.locator(".ziel .gross").innerText()).replace(/\D/g, "");
    const schritt = +(await frame.locator("[data-schritt]").getAttribute("data-schritt"));
    const zeiger = frame.locator(".zeiger").first();
    await zeiger.focus();
    for (let i = 0; i < ziel / schritt; i++) await frame.page().keyboard.press("ArrowRight");
    await frame.getByRole("button", { name: "Prüfen" }).click();
  },
};

// Rahmen wie die Übungsrunde: iframe laden, Nachrichten sammeln, Befehle senden
const RAHMEN = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>Testrahmen</title>
<style>html,body{margin:0;height:100%}iframe{width:1600px;height:900px;border:0}</style></head><body><iframe id="f"></iframe>
<script>window.nachrichten=[];addEventListener("message",e=>{if(e.data&&e.data.quelle==="uebungsrunde")nachrichten.push(e.data)});
window.sende=(typ,d)=>document.getElementById("f").contentWindow.postMessage(Object.assign({quelle:"uebungsrunde",typ},d||{}),location.origin);
document.getElementById("f").src=new URLSearchParams(location.search).get("tb");</script></body></html>`;

let browser, srv;
test.before(async () => { srv = await server({ "/__rahmen.html": RAHMEN }); browser = await playwright().chromium.launch(); });
test.after(async () => { await browser.close(); await srv.schliessen(); });

const warte = (seite, typ, n = 1) => seite.waitForFunction(([t, n]) => window.nachrichten.filter(m => m.typ === t).length >= n, [typ, n], { timeout: 5000 });

// Jede Klasse aus „klassen“ in thema.json startet eine Aufgabe (Bauplan 7.3); gelöst wird je Klasse über LOESEN.
for (const s of seiten().filter(s => s.art === "tafelbild" && s.tb.runde)) {
  const schluessel = s.thema + "/" + s.tb.id;
  for (const klasse of s.tb.klassen || [1]) test(`Runde: ${s.titel} (${schluessel}), Klasse ${klasse}`, async () => {
    const seite = await browser.newPage({ viewport: { width: 1600, height: 900 } });
    const fehler = []; seite.on("pageerror", e => fehler.push(e.message));
    const tb = `/${s.pfad}?modus=runde&k=${klasse}&niveau=1`;
    await seite.goto(`${srv.basis}__rahmen.html?tb=${encodeURIComponent(tb)}`);
    await warte(seite, "bereit");
    const bereit = (await seite.evaluate(() => window.nachrichten))[0];
    assert.equal(bereit.id, s.tb.id, "„bereit“ mit falscher id");
    // Zahnrad und Haus sind in der Runde ausgeblendet
    const frame = seite.frames().find(f => f.url().includes(s.pfad));
    assert.equal(await frame.locator(".lkm-zahnrad:visible").count(), 0, "Zahnrad in der Runde sichtbar");
    // Tafelbilder, die die Klasse anzeigen (data-klasse), müssen die aus dem Link übernehmen
    const k = frame.locator("[data-klasse]").first();
    if (await k.count()) assert.equal(+(await k.getAttribute("data-klasse")), klasse, "Klasse aus dem Link nicht übernommen");
    for (const niveau of s.tb.niveaus || [1]) {
      const vorher = (await seite.evaluate(() => window.nachrichten.filter(m => m.typ === "aufgabe-gestartet").length));
      await seite.evaluate(n => window.sende("neue-aufgabe", { niveau: n, ausschliessen: [] }), niveau);
      await warte(seite, "aufgabe-gestartet", vorher + 1);
    }
    if (LOESEN[schluessel]) {
      await seite.evaluate(() => window.sende("neue-aufgabe", { niveau: 1, ausschliessen: [] }));
      await seite.waitForTimeout(200);
      await LOESEN[schluessel](frame);
      await warte(seite, "aufgabe-fertig");
      const fertig = (await seite.evaluate(() => window.nachrichten.filter(m => m.typ === "aufgabe-fertig")))[0];
      assert.equal(fertig.ergebnis, "richtig");
    } else {
      test.diagnostic(`Kein Lösungsweg für ${schluessel} in tests/runde.test.js (LOESEN): „aufgabe-fertig“ nicht geprüft.`);
    }
    await seite.close();
    assert.deepEqual(fehler, []);
  });
}
