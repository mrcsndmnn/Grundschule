/* Rauchtests (Bauplan 7.3): jede Seite aus dem Katalog lädt bei 1600 × 900 ohne Fehler.
   Tafelbilder: Zahnrad vorhanden, höchstens 2 (Kl. 1/2) bzw. 3 (Kl. 3/4) Kinderknöpfe sichtbar,
   Hilfen beim Laden aus, jede Klasse aus „klassen“ startet eine Aufgabe.
   Mit FOTOS=1 entstehen Bildschirmfotos der Startzustände in tests/fotos/. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { playwright, server, seiten, oeffne } = require("./helfer");

const FOTOS = process.env.FOTOS ? path.join(__dirname, "fotos") : null;
if (FOTOS) fs.mkdirSync(FOTOS, { recursive: true });
const fotoName = p => (p.replace(/\/$/, "").replace(/[^a-z0-9]+/gi, "-") || "start") + ".png";

let browser, srv;
test.before(async () => { srv = await server(); browser = await playwright().chromium.launch(); });
test.after(async () => { await browser.close(); await srv.schliessen(); });

const FESTE = ["", "impressum.html", "datenschutz.html", "kern/runde/?thema=mathe/zahlenstrahl", "kern/paket/bauen/", "kern/paket/einsammeln/", "p/", "s/"];

for (const p of FESTE) {
  test(`Seite lädt ohne Fehler: /${p}`, async () => {
    const { seite, fehler } = await oeffne(browser, srv.basis + p);
    if (FOTOS) await seite.screenshot({ path: path.join(FOTOS, fotoName(p)) });
    await seite.close();
    assert.deepEqual(fehler, []);
  });
}

test("Startseite zeigt alle Einträge aus dem Katalog", async () => {
  const { seite, fehler } = await oeffne(browser, srv.basis);
  const n = await seite.locator("a.kachel").count();
  await seite.close();
  assert.deepEqual(fehler, []);
  assert.equal(n, seiten().filter(s => s.art !== "themenseite").length);
});

for (const s of seiten()) {
  test(`${s.art}: ${s.titel} (/${s.pfad}) lädt ohne Fehler`, async () => {
    const { seite, fehler } = await oeffne(browser, srv.basis + s.pfad);
    if (FOTOS) await seite.screenshot({ path: path.join(FOTOS, fotoName(s.pfad)) });
    if (s.art === "tafelbild") {
      assert.equal(await seite.locator("#stage .lkm-zahnrad").count(), 1, "Zahnrad fehlt");
      const knoepfe = await seite.locator("#stage .kinderknoepfe button:visible").count();
      const max = Math.min(...s.tb.klassen) <= 2 ? 2 : 3;
      assert.ok(knoepfe >= 1 && knoepfe <= max, `${knoepfe} Kinderknöpfe sichtbar, erlaubt höchstens ${max}`);
      const hilfen = await seite.evaluate(() => { const S = document.getElementById("stage"); return { aus: S.classList.contains("hilfen-aus"), farben: S.classList.contains("farben") }; });
      assert.ok(hilfen.aus && !hilfen.farben, "Hilfen müssen beim Laden aus sein (G6)");
      assert.equal(await seite.locator("#stage .lkm-schublade.offen").count(), 0, "Menü darf beim Laden nicht offen sein");
    }
    await seite.close();
    assert.deepEqual(fehler, []);
  });

  if (s.art === "tafelbild") {
    for (const k of s.tb.klassen) {
      test(`${s.titel}: Klasse ${k} startet eine Aufgabe (?k=${k})`, async () => {
        const { seite, fehler } = await oeffne(browser, `${srv.basis}${s.pfad}?k=${k}`);
        const inhalt = await seite.evaluate(() => document.getElementById("stage").innerText.trim().length);
        await seite.close();
        assert.deepEqual(fehler, []);
        assert.ok(inhalt > 0, "Bühne ist leer");
      });
    }
  }
}

test("Lehrkraftmenü öffnet und schließt (Zahnrad, Esc)", async () => {
  const tb = seiten().find(s => s.art === "tafelbild");
  const { seite, fehler } = await oeffne(browser, srv.basis + tb.pfad);
  await seite.click("#stage .lkm-zahnrad");
  assert.equal(await seite.locator("#stage .lkm-schublade.offen").count(), 1);
  if (FOTOS) { await seite.waitForTimeout(400); await seite.screenshot({ path: path.join(FOTOS, fotoName(tb.pfad + "-menue")) }); }
  await seite.keyboard.press("Escape");
  assert.equal(await seite.locator("#stage .lkm-schublade.offen").count(), 0);
  await seite.close();
  assert.deepEqual(fehler, []);
});
