/* =====================================================================
   Quiz-Aufgaben – kurze Mathe-Aufgaben mit vier Antworten (W9 Team-Rennen)
   Eine richtige Antwort, drei falsche. Die falschen sind typische Fehler
   (verzählt, Zehnerfehler, Rechenzeichen verwechselt …), kein Zufallsrauschen.
   Baut auf kern/zufall.js und kern/mathe/aufgaben.js auf. Läuft im Browser
   und im Spiel-Dienst (spiel/dienst/, dort per vm mit window-Ersatz geladen).

   Quiz.ARTEN                                  → [{ id, titel, klassen, lehrplan, bild }]
   Quiz.arten(klasse)                          → Arten, die es in dieser Klasse gibt
   Quiz.erzeuge(art, { klasse, niveau }, rnd)  →
       { art, frage, bild?, antworten: ["13", …4], richtig: 0–3, fehler: [null | "Zehnerfehler", …] }
   bild (vom iPad gezeichnet, kern/spiel/bild.js):
       { typ: "punktfeld", zeilen, spalten, n } · { typ: "zahlenstrahl", von, bis, schritt, beschriftet: [..], ziel }
       { typ: "stellenwerttafel", n } · { typ: "material", n } · { typ: "ausschnitt", zeilen: [[24, 25, 26], …], frage: [r, c] }
       { typ: "mauer", reihen: [[…], …], frage: [r, i] } · { typ: "zahlenhaus", dach, links }
   ===================================================================== */
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const Zu = W.Zufall, A = W.Aufgaben;
  const Q = {};
  const Z = (a, b, rnd) => Zu.zahl(a, b, rnd);
  const wahl = (l, rnd) => Zu.wahl(l, rnd);
  const fz = n => A.zahl(n);

  Q.ARTEN = [
    { id: "plusminus", titel: "Plus und Minus", klassen: [1, 2, 3, 4], lehrplan: ["M.ZO.SK.2.1", "M.ZO.ZR.2.1", "M.ZO.SK.4.1", "M.ZO.ZR.4.1"], beispiel: "8 + 5 = ?" },
    { id: "zahlenhaus", titel: "Zahlenhaus", klassen: [1], lehrplan: ["M.ZO.SK.2.1", "M.ZO.SK.2.2"], beispiel: "10 = 6 + ?" },
    { id: "nachbarn", titel: "Nachbaraufgaben", klassen: [1, 2], lehrplan: ["M.ZO.SK.2.2", "M.ZO.ZR.2.2"], beispiel: "6 + 6 = 12 → 6 + 7 = ?" },
    { id: "blitzblick", titel: "Wie viele Punkte?", klassen: [1, 2], lehrplan: ["M.ZO.SK.2.1", "M.ZO.ZV.2.5"], beispiel: "Zwanzigerfeld mit 14 Punkten", bild: true },
    { id: "zahlenstrahl", titel: "Zahlenstrahl", klassen: [1, 2, 3, 4], lehrplan: ["M.ZO.ZV.2.6", "M.ZO.ZV.4.7"], beispiel: "Pfeil zeigt auf einen Strich", bild: true },
    { id: "darstellen", titel: "Zahlen darstellen", klassen: [1, 2, 3, 4], lehrplan: ["M.ZO.ZV.2.3", "M.ZO.ZV.4.3"], beispiel: "3 H 0 Z 7 E → ?", bild: true },
    { id: "hundertertafel", titel: "Hundertertafel", klassen: [2, 3], lehrplan: ["M.ZO.ZV.2.7", "M.ZO.ZV.4.8"], beispiel: "Welche Zahl steht unter 34?", bild: true },
    { id: "vergleichen", titel: "Zahlen vergleichen", klassen: [1, 2, 3, 4], lehrplan: ["M.ZO.ZV.2.6", "M.ZO.ZV.4.7"], beispiel: "Welche Zahl ist am größten?" },
    { id: "zahlenmauer", titel: "Zahlenmauer", klassen: [1, 2, 3, 4], lehrplan: ["M.ZO.ZR.2.1", "M.ZO.ZR.4.1"], beispiel: "Ein Stein fehlt", bild: true },
    { id: "einmaleins", titel: "Einmaleins", klassen: [2, 3, 4], lehrplan: ["M.ZO.SK.2.3", "M.ZO.SK.4.2"], beispiel: "7 · 8 = ?" },
    { id: "geteilt", titel: "Geteilt", klassen: [2, 3, 4], lehrplan: ["M.ZO.SK.2.3", "M.ZO.SK.4.2"], beispiel: "42 : 6 = ?" },
  ];
  Q.arten = klasse => Q.ARTEN.filter(a => a.klassen.includes(klasse));

  /* Antworten zusammenstellen: richtig + Kandidaten [wert, fehlerart] (in Reihenfolge der Wichtigkeit).
     Ungültige (negativ, doppelt, außerhalb von max) fallen weg; fehlt etwas, kommen Nachbarzahlen dazu. */
  function antworten(richtig, kandidaten, rnd, { max = Infinity, min = 0, schritt = 1, text = fz } = {}) {
    const gewaehlt = [], schon = new Set([richtig]);
    const nimm = (w, f) => {
      if (gewaehlt.length >= 3 || !Number.isFinite(w) || w < min || w > max || schon.has(w)) return;
      schon.add(w); gewaehlt.push([w, f]);
    };
    // Die ersten zwei wichtigen Fehler fest, danach gemischt aus dem Rest
    const k = kandidaten.slice(0, 2), rest = Zu.mischen(kandidaten.slice(2), rnd);
    k.concat(rest).forEach(([w, f]) => nimm(w, f));
    for (let d = 1; gewaehlt.length < 3 && d < 50; d++) { nimm(richtig + d * schritt, "verzählt"); nimm(richtig - d * schritt, "verzählt"); }
    const alle = Zu.mischen([[richtig, null], ...gewaehlt], rnd);
    return { antworten: alle.map(([w]) => text(w)), richtig: alle.findIndex(([, f]) => f === null), fehler: alle.map(([, f]) => f), werte: alle.map(([w]) => w) };
  }
  // kleinste Zehnerpotenz, in der sich die Zahlen bewegen (Kl. 4: Tausender)
  const einheit = (...z) => { let u = 1; while (u < 1e5 && z.every(n => n % (u * 10) === 0)) u *= 10; return u; };
  const dreher = n => { const s = String(n); return s.length === 2 && s[0] !== s[1] && s[1] !== "0" ? +(s[1] + s[0]) : null; };

  const E = {};

  // ---------- Plus und Minus ----------
  E.plusminus = ({ klasse, niveau }, rnd) => {
    const t = A.plusMinus({ klasse, niveau, op: "gemischt" }, rnd);
    const u = einheit(t.a, t.b), anders = t.op === "plus" ? t.a - t.b : t.a + t.b;
    const kand = [[t.r + (rnd() < .5 ? u : -u), "verzählt"], [t.r + (rnd() < .5 ? 10 * u : -10 * u), "Zehnerfehler"], [anders, "Rechenzeichen verwechselt"],
      [t.r - u, "verzählt"], [t.r + u, "verzählt"]];
    const dr = klasse === 2 ? dreher(t.r) : null; if (dr) kand.push([dr, "Zahlendreher"]);
    return { frage: `${t.text} = ?`, ...antworten(t.r, kand, rnd, { max: A.RAUM[klasse] * (klasse === 1 ? 1 : 1), schritt: u }) };
  };

  // ---------- Zahlenhaus (Zerlegen), Klasse 1 ----------
  E.zahlenhaus = ({ niveau }, rnd) => {
    const dach = niveau === 1 ? Z(4, 9, rnd) : niveau === 2 ? 10 : Z(11, 20, rnd);
    const links = Z(niveau === 3 ? 2 : 1, dach - 1, rnd), r = dach - links;
    const kand = [[r + (rnd() < .5 ? 1 : -1), "verzählt"], [dach + links, "plus statt zerlegen"], [dach, "Dachzahl genommen"], [links, "gleiche Zahl genommen"]];
    return { frage: "", bild: { typ: "zahlenhaus", dach, links }, ...antworten(r, kand, rnd, { max: 40, min: 0 }) };
  };

  // ---------- Nachbaraufgaben (Verdoppeln, Zehner) ----------
  E.nachbarn = ({ klasse, niveau }, rnd) => {
    let hilfe, frage, r, kand;
    const k = niveau === 1 ? Z(1, 5, rnd) : Z(2, 9, rnd);
    const zehner = niveau === 3 && rnd() < .5;
    if (zehner) {                                   // 10 + 6 = 16 → 9 + 6 = ?
      const x = Z(2, 9, rnd), groesser = klasse === 2 && rnd() < .5;
      const basis = groesser ? 20 : 10, n = basis - 1;
      hilfe = `${basis} + ${x} = ${basis + x}`; frage = `${n} + ${x} = ?`; r = n + x;
      kand = [[basis + x, "Ausgangsaufgabe"], [r + 2, "falsche Richtung"], [r - 1, "verzählt"]];
    } else {
      const d = niveau === 1 ? 1 : (rnd() < .5 ? 1 : -1);
      hilfe = `${k} + ${k} = ${2 * k}`; frage = `${k} + ${k + d} = ?`; r = 2 * k + d;
      kand = [[2 * k, "Ausgangsaufgabe"], [2 * k - d, "falsche Richtung"], [2 * k + 2 * d, "doppelt verändert"]];
      if (klasse === 2 && niveau === 3) { const z = 10 * Z(1, 4, rnd); hilfe = `${k + z} + ${k + z} = ${2 * (k + z)}`; frage = `${k + z} + ${k + z + d} = ?`; r = 2 * (k + z) + d;
        kand = [[2 * (k + z), "Ausgangsaufgabe"], [2 * (k + z) - d, "falsche Richtung"], [r + 10, "Zehnerfehler"]]; }
    }
    return { frage, hilfe, ...antworten(r, kand, rnd, { max: A.RAUM[klasse] }) };
  };

  // ---------- Wie viele Punkte? (Blitzblick) ----------
  E.blitzblick = ({ klasse, niveau }, rnd) => {
    let n, zeilen, spalten;
    if (klasse === 1) { zeilen = 2; spalten = 10; n = niveau === 1 ? Z(3, 10, rnd) : niveau === 2 ? Z(11, 20, rnd) : Z(6, 19, rnd); }
    else { zeilen = 10; spalten = 10; n = niveau === 1 ? 10 * Z(2, 9, rnd) : niveau === 2 ? Z(21, 99, rnd) : Z(51, 99, rnd); if (niveau > 1 && n % 10 === 0) n++; }
    const kand = [[n + (rnd() < .5 ? 1 : -1), "verzählt"], [n + (rnd() < .5 ? 5 : -5), "Fünferstruktur"], [n + (rnd() < .5 ? 10 : -10), "Zehnerstruktur"]];
    const dr = dreher(n); if (dr) kand.splice(1, 0, [dr, "Zahlendreher"]);
    return { frage: "Wie viele?", bild: { typ: "punktfeld", zeilen, spalten, n }, ...antworten(n, kand, rnd, { max: zeilen * spalten, min: 1 }) };
  };

  // ---------- Zahlenstrahl: Welche Zahl zeigt der Pfeil? ----------
  // je Klasse und Niveau: Spanne, Wert eines Strichs, beschriftete Striche
  const STRAHL = {
    1: { 1: [20, 1, 10, 5], 2: [20, 1, 5, 1], 3: [20, 1, 10, 1] },          // [spanne, schritt, beschriftung alle, ziel-raster]
    2: { 1: [100, 10, 50, 10], 2: [20, 1, 10, 1], 3: [100, 5, 50, 5] },
    3: { 1: [1000, 100, 500, 100], 2: [200, 10, 100, 10], 3: [20, 1, 10, 1] },
    4: { 1: [1000000, 100000, 500000, 100000], 2: [200000, 10000, 100000, 10000], 3: [20000, 1000, 10000, 1000] },
  };
  E.zahlenstrahl = ({ klasse, niveau }, rnd) => {
    const [spanne, schritt, lab, raster] = STRAHL[klasse][niveau], max = A.RAUM[klasse];
    const von = spanne >= max ? 0 : Z(0, (max - spanne) / (lab), rnd) * lab, bis = von + spanne;
    let ziel;
    for (let v = 0; v < 50; v++) { ziel = von + Z(1, spanne / raster - 1, rnd) * raster; if (ziel % lab || v > 40) break; }
    const beschriftet = []; for (let w = von; w <= bis; w += lab) beschriftet.push(w);
    const idx = (ziel - von) / schritt;
    const kand = [[ziel + (rnd() < .5 ? schritt : -schritt), "Nachbarstrich"], [von + idx * (schritt === 1 ? 10 : schritt / 10 >= 1 ? schritt / 10 : schritt * 10), "Strichwert falsch"],
      [ziel + (rnd() < .5 ? 2 : -2) * schritt, "verzählt"], [ziel - schritt, "Nachbarstrich"], [ziel + schritt, "Nachbarstrich"]];
    return { frage: "Welche Zahl?", bild: { typ: "zahlenstrahl", von, bis, schritt, beschriftet, ziel }, ...antworten(ziel, kand, rnd, { max, schritt }) };
  };

  // ---------- Zahlen darstellen: Welche Zahl ist das? ----------
  E.darstellen = ({ klasse, niveau }, rnd) => {
    let n;
    if (klasse === 1) n = niveau === 1 ? Z(10, 15, rnd) : Z(11, 20, rnd);
    else if (klasse === 2) n = niveau === 3 ? 10 * Z(1, 9, rnd) + Z(1, 9, rnd) : Z(21, 99, rnd);
    else if (klasse === 3) { n = Z(101, 999, rnd); if (niveau === 3) n = 100 * Z(1, 9, rnd) + Z(1, 9, rnd) * (rnd() < .5 ? 1 : 10); }
    else { const st = niveau === 1 ? 2 : niveau === 2 ? 3 : 4; n = 0; const pos = Zu.mischen([1e5, 1e4, 1e3, 100, 10, 1], rnd).slice(0, st); pos.forEach(p => { n += p * Z(1, 9, rnd); }); if (n < 1e5) n += 1e5 * Z(1, 9, rnd); }
    const typ = klasse === 1 ? "material" : klasse === 4 ? "stellenwerttafel" : (rnd() < .5 ? "material" : "stellenwerttafel");
    const s = String(n), ohneNull = s.includes("0") ? +s.replace(/0/g, "") : null;
    const kand = [];
    if (ohneNull && ohneNull !== n) kand.push([ohneNull, "Null vergessen"]);
    const dr = s.length >= 2 ? +(s.slice(0, -2) + s.slice(-1) + s.slice(-2, -1)) : null;
    if (dr && dr !== n && s.slice(-1) !== "0") kand.push([dr, "Stellen vertauscht"]);
    const p = klasse === 4 ? 1000 : 1;
    kand.push([n + (rnd() < .5 ? 10 : -10) * p, "Stellenwert"], [n + (rnd() < .5 ? 1 : -1) * p, "verzählt"], [n * 10, "Stellenwert"], [n + 100 * p, "Stellenwert"]);
    return { frage: "Welche Zahl?", bild: { typ, n }, ...antworten(n, kand, rnd, { max: A.RAUM[klasse] * 10, min: 1 }) };
  };

  // ---------- Hundertertafel / Tausenderbuch: Ausschnitt ----------
  E.hundertertafel = ({ klasse, niveau }, rnd) => {
    const basis = klasse === 3 ? 100 * Z(1, 9, rnd) : 0;
    const r = Z(1, 8, rnd), c = Z(1, 8, rnd);                     // Mitte nicht am Rand (3 × 3 passt)
    const nr = (rr, cc) => basis + rr * 10 + cc + 1;
    // gefragt: ein Nachbarfeld der Mitte; Niveau 1 links/rechts, 2 oben/unten, 3 schräg
    const richtungen = niveau === 1 ? [[0, -1], [0, 1]] : niveau === 2 ? [[-1, 0], [1, 0]] : [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    const [dr, dc] = wahl(richtungen, rnd);
    const zeilen = [-1, 0, 1].map(a => [-1, 0, 1].map(b => (a === 0 && b === 0) || (a === dr && b === dc) ? nr(r + a, c + b) : null));
    const mitte = nr(r, c), ziel = nr(r + dr, c + dc);
    const kand = [[mitte + dc * 10 + dr, "Zeile und Spalte verwechselt"], [mitte - (ziel - mitte), "Richtung verwechselt"], [ziel + (rnd() < .5 ? 1 : -1), "verzählt"],
      [mitte + dr * 10, "Zeile"], [mitte + dc, "Spalte"]];
    return { frage: "Welche Zahl gehört in das Feld?", bild: { typ: "ausschnitt", zeilen, frage: [dr + 1, dc + 1] }, ...antworten(ziel, kand, rnd, { max: basis + 100, min: basis + 1 }) };
  };

  // ---------- Zahlen vergleichen ----------
  E.vergleichen = ({ klasse, niveau }, rnd) => {
    const max = A.RAUM[klasse], groesste = rnd() < .5;
    const st = { 1: 2, 2: 2, 3: 3, 4: 6 }[klasse], lo = klasse === 1 ? 1 : 10 ** (st - 1);
    let n = klasse === 1 ? Z(5, 20, rnd) : Z(lo, max - 1, rnd);
    const set = new Set([n]), s = String(n);
    // ähnliche Zahlen: letzte zwei Ziffern vertauscht, eine Stelle verändert
    if (niveau > 1 && s.length >= 2) { const t = s.split(""); [t[t.length - 1], t[t.length - 2]] = [t[t.length - 2], t[t.length - 1]]; const m = +t.join(""); if (t[0] !== "0" && m <= max) set.add(m); }
    for (let v = 0; set.size < 4 && v < 500; v++) {
      const p = 10 ** Z(0, s.length - 1, rnd), d = Z(1, niveau === 3 ? 2 : 5, rnd) * (rnd() < .5 ? 1 : -1);
      const m = v > 300 ? Z(lo, max, rnd) : n + d * p;
      if (m >= lo && m <= max) set.add(m);
    }
    const zahlen = [...set].slice(0, 4);
    const sort = zahlen.slice().sort((a, b) => a - b), ziel = groesste ? sort[3] : sort[0], gegenteil = groesste ? sort[0] : sort[3];
    const kand = zahlen.filter(z => z !== ziel).map(z => [z, z === gegenteil ? "größer und kleiner verwechselt" : "Stellenwert"]);
    kand.sort((a, b) => (a[1] === "Stellenwert") - (b[1] === "Stellenwert"));
    return { frage: groesste ? "Welche Zahl ist am größten?" : "Welche Zahl ist am kleinsten?", ...antworten(ziel, kand, rnd, { max }) };
  };

  // ---------- Zahlenmauer: ein Stein fehlt ----------
  E.zahlenmauer = ({ klasse, niveau }, rnd) => {
    const m = A.mauer({ klasse, niveau: 1, stufen: 3 }, rnd), R = m.reihen;
    let frage, kand, ziel;
    if (niveau === 1) { frage = [2, 0]; ziel = R[2][0]; kand = [[R[1][0] - R[1][1] < 0 ? R[1][1] - R[1][0] : R[1][0] - R[1][1], "minus statt plus"]]; }
    else if (niveau === 2) { const i = Z(0, 1, rnd); frage = [1, i]; ziel = R[1][i]; kand = [[Math.abs(R[0][i] - R[0][i + 1]), "minus statt plus"], [R[2][0], "Deckstein genommen"]]; }
    else { const i = wahl([0, 2], rnd); frage = [0, i]; ziel = R[0][i]; const ob = R[1][i === 0 ? 0 : 1]; kand = [[ob + R[0][1], "plus statt minus"], [ob, "Stein darüber genommen"]]; }
    const u = einheit(...R.flat());
    kand.push([ziel + (rnd() < .5 ? u : -u), "verzählt"], [ziel + (rnd() < .5 ? 10 * u : -10 * u), "Zehnerfehler"]);
    return { frage: "", bild: { typ: "mauer", reihen: R, frage }, ...antworten(ziel, kand, rnd, { max: A.RAUM[klasse] * 2, min: klasse === 1 ? 0 : 1, schritt: u }) };
  };

  // ---------- Einmaleins und Geteilt ----------
  const KERN = [1, 2, 5, 10];
  const malPaar = ({ klasse, niveau }, rnd) => {
    let a = niveau === 1 ? wahl(KERN, rnd) : Z(2, 10, rnd), b = Z(niveau === 1 ? 1 : 2, 10, rnd);
    if (rnd() < .5) [a, b] = [b, a];
    let f = 1;
    if (niveau === 3 && klasse >= 3) f = klasse === 4 && rnd() < .5 ? 100 : 10;   // Zehnereinmaleins: 7 · 30
    return { a, b: b * f, f };
  };
  E.einmaleins = (o, rnd) => {
    const { a, b, f } = malPaar(o, rnd), r = a * b;
    const kand = [[a * (b + f * (rnd() < .5 ? 1 : -1)), "Nachbaraufgabe"], [a + b, "plus statt mal"], [(a + (rnd() < .5 ? 1 : -1)) * b, "Nachbaraufgabe"], [r + (rnd() < .5 ? f : -f), "verzählt"], [r + 10 * f, "Zehnerfehler"]];
    return { frage: `${fz(a)} · ${fz(b)} = ?`, ...antworten(r, kand, rnd, { min: 0 }) };
  };
  E.geteilt = (o, rnd) => {
    const { a, b } = malPaar(o, rnd), r = a * b;
    if (a === 0) return E.einmaleins(o, rnd);
    const kand = [[b + (rnd() < .5 ? 1 : -1) * (b >= 10 && b % 10 === 0 ? 10 : 1), "Nachbaraufgabe"], [r - a, "minus statt geteilt"], [r * a, "mal statt geteilt"], [a, "Teiler genommen"], [b + 1, "verzählt"]];
    return { frage: `${fz(r)} : ${fz(a)} = ?`, ...antworten(b, kand, rnd, { min: 1, max: 1e6 }) };
  };

  Q.erzeuge = (art, { klasse = 2, niveau = 1 } = {}, rnd = Math.random) => {
    const a = Q.ARTEN.find(x => x.id === art);
    if (!a) throw new Error("Unbekannte Aufgabenart: " + art);
    if (!a.klassen.includes(klasse)) klasse = a.klassen.reduce((p, k) => Math.abs(k - klasse) < Math.abs(p - klasse) ? k : p);
    niveau = Math.min(3, Math.max(1, niveau | 0 || 1));
    const t = E[art]({ klasse, niveau }, rnd);
    t.art = art;
    return t;
  };

  W.Quiz = Q;
})();
