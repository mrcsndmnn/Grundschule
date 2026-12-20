/* Tests für W9 Team-Rennen (auftraege/steckbriefe/mathe-team-rennen.md):
   Quiz-Aufgaben (eine richtige von vier verschiedenen Antworten), Spiel-Dienst
   (Beitreten, Teams, Punkte, 2-Sekunden-Sperre, Sieg, Fehlerübersicht nur wenn an,
   Aufräumen) und ein Probelauf mit Tafel und zwei iPads im Browser. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { playwright, WURZEL } = require("./helfer");
const { starte, raeume, Quiz } = require("../spiel/dienst/server.js");

// ---------------- Quiz ----------------
test("Quiz: jede Art, Klasse und Stufe liefert vier verschiedene Antworten, genau eine richtig", () => {
  for (const a of Quiz.ARTEN) for (const k of a.klassen) for (const n of [1, 2, 3]) for (let i = 0; i < 300; i++) {
    const t = Quiz.erzeuge(a.id, { klasse: k, niveau: n });
    const wo = `${a.id} Kl. ${k} Niveau ${n}: ${t.frage} ${JSON.stringify(t.antworten)}`;
    assert.equal(t.antworten.length, 4, wo);
    assert.equal(new Set(t.antworten).size, 4, wo);
    assert.ok(t.richtig >= 0 && t.richtig < 4, wo);
    assert.equal(t.fehler.filter(f => f === null).length, 1, wo);
    assert.ok(t.werte.every(w => Number.isInteger(w) && w >= 0), wo);
  }
});

test("Quiz: Rechenaufgaben stimmen", () => {
  for (let i = 0; i < 500; i++) {
    const k = 1 + (i % 4), t = Quiz.erzeuge("plusminus", { klasse: k, niveau: 1 + (i % 3) });
    const m = /^([\d ]+) ([+−]) ([\d ]+) = \?$/.exec(t.frage), a = +m[1].replace(/ /g, ""), b = +m[3].replace(/ /g, "");
    assert.equal(t.werte[t.richtig], m[2] === "+" ? a + b : a - b, t.frage);
    assert.ok(t.werte[t.richtig] <= { 1: 20, 2: 100, 3: 1000, 4: 1000000 }[k], t.frage);
  }
  for (let i = 0; i < 300; i++) {
    const t = Quiz.erzeuge("einmaleins", { klasse: 3, niveau: 1 + (i % 3) }), m = /^(\d+) · (\d+) = \?$/.exec(t.frage);
    assert.equal(t.werte[t.richtig], m[1] * m[2], t.frage);
    const g = Quiz.erzeuge("geteilt", { klasse: 2, niveau: 1 + (i % 3) }), d = /^(\d+) : (\d+) = \?$/.exec(g.frage);
    assert.equal(g.werte[g.richtig] * d[2], +d[1], g.frage);
  }
});

// ---------------- Spiel-Dienst ----------------
let dienst, basis;
test.before(async () => { dienst = await starte({ port: 0, statisch: WURZEL, sperreMs: 300, countdownMs: 200 }); basis = `http://127.0.0.1:${dienst.port}`; });
test.after(async () => { await dienst.schliessen(); });

const post = async (pfad, daten) => { const r = await fetch(basis + "/spiel-dienst" + pfad, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(daten) }); return { status: r.status, j: await r.json() }; };
const warte = ms => new Promise(r => setTimeout(r, ms));
const richtigeWahl = (code, token) => raeume.get(code).spieler.get(token).aufgabe.richtig;

test("Dienst: Beitreten, Teams, Punkte, Sperre und Sieg", async () => {
  const { j: raum } = await post("/raum", { einst: { klasse: 2, niveau: 1, arten: ["plusminus", "einmaleins", "gibtsnicht"], ziel: 5, motiv: "auto" } });
  assert.match(raum.code, /^\d{4}$/);
  assert.deepEqual(raum.einst.arten, ["plusminus", "einmaleins"]);
  const L = raum.token, C = raum.code;
  const kinder = [];
  for (const n of ["Mia", "Ben", "Emre", "mia", "<b>Lina</b>"]) kinder.push((await post(`/raum/${C}/beitreten`, { name: n })).j);
  assert.equal(kinder[3].name, "mia 2", "doppelte Namen werden unterscheidbar");
  assert.equal(kinder[4].name, "bLina/b", "keine spitzen Klammern im Namen");
  assert.equal((await post(`/raum/${C}/beitreten`, { name: "   " })).status, 400);
  // Kinder dürfen keine Lehrkraft-Aktionen
  assert.equal((await post(`/raum/${C}/lehrkraft`, { token: kinder[0].token, aktion: "start" })).status, 403);
  await post(`/raum/${C}/lehrkraft`, { token: L, aktion: "teamsBilden" });
  const r = raeume.get(C), groessen = [0, 0];
  for (const s of r.spieler.values()) groessen[s.team]++;
  assert.ok(Math.abs(groessen[0] - groessen[1]) <= 1, "Teams gleich groß: " + groessen);
  // Nachzügler kommt ins kleinere Team
  const spaet = (await post(`/raum/${C}/beitreten`, { name: "Ida" })).j;
  assert.equal(r.spieler.get(spaet.token).team, groessen[0] < groessen[1] ? 0 : 1);
  // Verschieben
  const mia = r.spieler.get(kinder[0].token), vorher = mia.team;
  await post(`/raum/${C}/lehrkraft`, { token: L, aktion: "verschieben", id: mia.id });
  assert.equal(mia.team, 1 - vorher);
  // Vor dem Start keine Aufgaben
  assert.equal((await post(`/raum/${C}/aufgabe`, { token: kinder[0].token })).j.phase, "warten");
  await post(`/raum/${C}/lehrkraft`, { token: L, aktion: "start" });
  assert.equal(r.phase, "countdown");
  await warte(260);
  assert.equal(r.phase, "spiel");
  const k = kinder[1].token, team = r.spieler.get(k).team;
  const a1 = (await post(`/raum/${C}/aufgabe`, { token: k })).j.aufgabe;
  assert.equal(a1.antworten.length, 4); assert.ok(!("richtig" in a1), "die Lösung geht nicht ans iPad");
  // falsche Antwort: kein Punkt, Sperre
  const falsch = (richtigeWahl(C, k) + 1) % 4;
  const f = (await post(`/raum/${C}/antwort`, { token: k, id: a1.id, wahl: falsch })).j;
  assert.equal(f.richtig, false); assert.ok(f.loesung >= 0 && f.loesung <= 3); assert.equal(f.sperreMs, 300);
  assert.equal(r.teams[team].punkte, 0);
  const gesperrt = (await post(`/raum/${C}/antwort`, { token: k, id: f.aufgabe.id, wahl: richtigeWahl(C, k) })).j;
  assert.equal(gesperrt.gesperrt, true, "während der Sperre zählt keine Antwort");
  await warte(320);
  // richtige Antworten bis zum Sieg
  let a = f.aufgabe, letzte;
  for (let i = 0; i < 5; i++) { letzte = (await post(`/raum/${C}/antwort`, { token: k, id: a.id, wahl: richtigeWahl(C, k) })).j; assert.equal(letzte.richtig, true); a = letzte.aufgabe; }
  assert.equal(r.teams[team].punkte, 5);
  assert.equal(r.phase, "ende"); assert.equal(r.sieger, team);
  assert.equal(letzte.aufgabe, null);
  assert.deepEqual(r.fehler, {}, "Fehlerübersicht ist aus: nichts gezählt");
  // Neue Runde: Punkte auf 0, Teams bleiben
  await post(`/raum/${C}/lehrkraft`, { token: L, aktion: "neueRunde" });
  assert.equal(r.phase, "warten"); assert.equal(r.teams[team].punkte, 0); assert.equal(mia.team, 1 - vorher);
  // Entfernen und Beenden
  await post(`/raum/${C}/lehrkraft`, { token: L, aktion: "entfernen", id: mia.id });
  assert.equal((await post(`/raum/${C}/pruefen`, { token: kinder[0].token })).j.rolle, null);
  await post(`/raum/${C}/lehrkraft`, { token: L, aktion: "beenden" });
  assert.equal(raeume.has(C), false, "Raum ist gelöscht");
  assert.equal((await post(`/raum/${C}/pruefen`, { token: L })).status, 404);
});

test("Dienst: Fehlerübersicht nur, wenn eingeschaltet; ohne Namen", async () => {
  const { j: raum } = await post("/raum", { einst: { klasse: 3, arten: ["einmaleins"], ziel: 50, fehlerAn: true } });
  const C = raum.code, k = (await post(`/raum/${C}/beitreten`, { name: "Noah" })).j.token;
  await post(`/raum/${C}/beitreten`, { name: "Ella" });
  await post(`/raum/${C}/lehrkraft`, { token: raum.token, aktion: "start" });
  await warte(260);
  const a = (await post(`/raum/${C}/aufgabe`, { token: k })).j.aufgabe;
  await post(`/raum/${C}/antwort`, { token: k, id: a.id, wahl: (richtigeWahl(C, k) + 1) % 4 });
  const f = Object.values(raeume.get(C).fehler);
  assert.equal(f.length, 1); assert.equal(f[0].n, 1); assert.equal(f[0].art, "Einmaleins");
  assert.ok(!JSON.stringify(f).includes("Noah"), "kein Name in der Fehlerübersicht");
  await post(`/raum/${C}/lehrkraft`, { token: raum.token, aktion: "beenden" });
});

test("Dienst: Live-Stand für Kinder enthält keine Namen anderer Kinder", async () => {
  const { j: raum } = await post("/raum", { einst: { klasse: 1, arten: ["plusminus"] } });
  const C = raum.code, a = (await post(`/raum/${C}/beitreten`, { name: "Anna" })).j.token;
  await post(`/raum/${C}/beitreten`, { name: "Karl" });
  const ctl = new AbortController(), r = await fetch(`${basis}/spiel-dienst/raum/${C}/live?token=${a}`, { signal: ctl.signal });
  assert.match(r.headers.get("content-type"), /text\/event-stream/);
  const leser = r.body.getReader(); let text = "";
  while (!text.includes("\n\n" ) || !text.includes("zustand")) { const { value } = await leser.read(); text += Buffer.from(value).toString("utf8"); }
  ctl.abort();
  assert.ok(text.includes("Anna") && !text.includes("Karl"), text);
  await post(`/raum/${C}/lehrkraft`, { token: raum.token, aktion: "beenden" });
});

// ---------------- Probelauf im Browser ----------------
async function probelauf({ ohneLive = false } = {}) {
  const browser = await playwright().chromium.launch();
  const fehler = [];
  const seite = async opt => {
    const p = await browser.newPage(opt);
    p.on("pageerror", e => fehler.push(e.message));
    p.on("console", m => { if (m.type() === "error" && !(ohneLive && /live\?token|ERR_FAILED/.test(m.text()))) fehler.push(m.text()); });
    if (ohneLive) await p.route("**/live?*", r => r.abort());   // wie ein Webhosting, das die Live-Verbindung nicht durchlässt
    return p;
  };
  try {
    const tafel = await seite({ viewport: { width: 1600, height: 900 } });
    await tafel.goto(basis + "/spiel/team-rennen/");
    await tafel.locator(".tr-los").click();
    await tafel.locator(".tr-code b").waitFor({ timeout: 10000 });
    const code = (await tafel.locator(".tr-code b").textContent()).trim();
    const r = raeume.get(code); r.einst.ziel = 3;
    const ipads = [];
    for (const n of ["Mia", "Ben"]) {
      const p = await seite({ viewport: { width: 1024, height: 768 } });
      await p.goto(`${basis}/s/?r=${code}`);
      await p.locator("input").fill(n); await p.locator("button.knopf").click();
      await p.locator("h1", { hasText: "Hallo " + n }).waitFor({ timeout: 10000 });
      ipads.push(p);
    }
    await tafel.locator(".tr-chip").nth(1).waitFor();
    await tafel.locator("button", { hasText: "Teams bilden" }).click();
    await tafel.locator(".tr-spalte").nth(1).waitFor();
    await ipads[0].locator(".teamgross").waitFor();
    await tafel.locator("button", { hasText: "Los!" }).click();
    // Mia tippt immer die richtige Karte
    const mia = [...r.spieler.values()].find(s => s.name === "Mia");
    for (let i = 0; i < 3; i++) {
      await ipads[0].locator(".karte:not([disabled])").first().waitFor();
      await ipads[0].waitForFunction(() => document.querySelectorAll(".karte:not([disabled])").length === 4);
      await ipads[0].waitForTimeout(50);
      await ipads[0].locator(".karte").nth(mia.aufgabe.richtig).click();
      await ipads[0].waitForTimeout(700);
    }
    await tafel.locator(".tr-sieger h2").waitFor();
    const sieg = await tafel.locator(".tr-sieger h2").textContent();
    assert.match(sieg, new RegExp(r.teams[mia.team].name + " gewinnt!"));
    await ipads[1].locator("h1", { hasText: "gewinnt" }).waitFor();
    assert.deepEqual(fehler, []);
  } finally { await browser.close(); }
}
test("Probelauf: Tafel eröffnet, zwei iPads spielen bis zum Sieg", () => probelauf());
test("Probelauf ohne Live-Verbindung: Tafel und iPads fragen den Stand regelmäßig ab", () => probelauf({ ohneLive: true }));

test("Dienst: Stand abfragen (Ersatz für die Live-Verbindung)", async () => {
  const { j: raum } = await post("/raum", { einst: { klasse: 2, arten: ["plusminus"] } });
  const C = raum.code, k = (await post(`/raum/${C}/beitreten`, { name: "Paul" })).j.token;
  const l = (await post(`/raum/${C}/zustand`, { token: raum.token })).j;
  assert.equal(l.lehrkraft, true); assert.equal(l.spieler[0].name, "Paul"); assert.equal(l.spieler[0].verbunden, false);
  const kz = (await post(`/raum/${C}/zustand`, { token: k })).j;
  assert.equal(kz.ich.name, "Paul"); assert.equal(kz.spieler, undefined);
  assert.equal((await post(`/raum/${C}/zustand`, { token: raum.token })).j.spieler[0].verbunden, true, "abfragendes Kind gilt als verbunden");
  assert.equal((await post(`/raum/${C}/zustand`, { token: "falsch" })).status, 403);
  await post(`/raum/${C}/lehrkraft`, { token: raum.token, aktion: "beenden" });
});

test("Dienst liefert die Seiten mit aus, aber keine versteckten Dateien oder Tests", async () => {
  const hole = async p => (await fetch(basis + p, { redirect: "manual" })).status;
  assert.equal(await hole("/"), 200);
  assert.equal(await hole("/spiel/team-rennen/"), 200);
  assert.equal(await hole("/spiel/team-rennen"), 301);
  assert.equal(await hole("/kern/spiel/grafik.js"), 200);
  assert.equal(await hole("/.git/config"), 404);
  assert.equal(await hole("/kern/.versteckt"), 404);
  assert.equal(await hole("/tests/helfer.js"), 404);
  assert.equal(await hole("/%2e%2e/%2e%2e/etc/passwd"), 404);
});
