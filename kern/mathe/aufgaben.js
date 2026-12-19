/* =====================================================================
   Aufgaben-Erzeuger – gemeinsam für Tafelbilder, Übungsrunde und Druck-Generatoren
   Alle Erzeuger nehmen einen Zufall rnd (wie Math.random; mit Startwert: Zufall.mit(n)).
   Zahlenräume nach Klasse: 1 → 20 (Plus/Minus: ● ohne, ●● mit Zehnerübergang, ●●● mit 8 oder 9), 2 → 100, 3 → 1000, 4 → 1 000 000 (wenige Nicht-Null-Stellen).

   Aufgaben.zahl(n)                         → "125 000" (ab 10 000 mit Leerzeichen gegliedert)
   Aufgaben.plusMinus({ klasse, niveau, op: "plus"|"minus"|"gemischt" }, rnd)
       → { a, b, op, r, text: "63 − 59", art: "ohne"|"mit"|"hilfsaufgabe"|"ergaenzen" }
       niveau 1 ohne Übergang · 2 mit Übergang · 3 Hilfsaufgabe oder Ergänzen geschickt
   Aufgaben.mauer({ klasse, niveau, stufen: 3|4 }, rnd)
       → { reihen: [[Grundsteine], …, [Deckstein]], gegeben: [[reihe, i], …] }
       niveau 1 Grundsteine gegeben · 2 Lücken unten (schrittweise lösbar) · 3 Deckstein und einzelne Steine
   Aufgaben.dreieck({ klasse, niveau }, rnd)
       → { innen: [x, y, z], aussen: [x+y, y+z, z+x], gegeben: { innen: [bool×3], aussen: [bool×3] } }
   Aufgaben.kette({ klasse, niveau, laenge: 5 }, rnd)
       → { glieder: [a, b, a+b, …], gegeben: [bool, …] }  (jedes Glied ist die Summe der zwei davor)
   Aufgaben.paeckchen({ klasse, niveau, op, entdecker }, rnd) → [{ a, b, op, r, text }, …] (5 Aufgaben)
   Aufgaben.mauerWert(reihen, r, i) · Aufgaben.loesbar(stufen, gegeben) (für Tests)
   ===================================================================== */
(function () {
  "use strict";
  const A = {};
  const Z = (a, b, rnd) => a + Math.floor(rnd() * (b - a + 1));
  const W = (l, rnd) => l[Math.floor(rnd() * l.length)];
  const R = rnd => rnd || Math.random;

  A.RAUM = { 1: 20, 2: 100, 3: 1000, 4: 1000000 };
  A.zahl = n => n >= 10000 || n <= -10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : String(n);
  const OPZ = { plus: "+", minus: "−" };

  // ---------- Plus und Minus ----------
  // Ziffernweise erzeugen: d Stellen, Einheit u (Kl. 4: Tausender, damit wenige Nicht-Null-Stellen)
  const STELLEN = { 2: [2, 1], 3: [3, 1], 4: [3, 1000] };
  function ohneUebergang(d, rnd) {   // a + b ohne Übertrag, a + b < 10^d
    let a = 0, b = 0;
    for (let s = 0; s < d; s++) {
      const p = 10 ** s, oben = s === d - 1;
      const x = Z(oben ? 1 : 0, oben ? 7 : 8, rnd), y = Z(oben ? 1 : 0, 9 - x, rnd);   // Stellen zusammen höchstens 9
      a += x * p; b += y * p;
    }
    return [a, b];
  }
  function mitUebergang(d, rnd) {   // mindestens ein Übertrag (in der Einerstelle), a + b < 10^d
    for (let n = 0; n < 200; n++) {
      const a = Z(10 ** (d - 1), 10 ** d - 1, rnd), b = Z(d === 2 ? 11 : 10 ** (d - 1), 10 ** d - 1 - a, rnd);
      if (b < 1 || a + b >= 10 ** d) continue;
      if ((a % 10) + (b % 10) >= 10 && a % 10 && b % 10) return [a, b];
    }
    return d === 2 ? [37, 48] : [367, 258];
  }
  A.plusMinus = ({ klasse = 2, niveau = 1, op = "plus" } = {}, rnd) => {
    rnd = R(rnd);
    if (op === "gemischt") op = rnd() < .5 ? "plus" : "minus";
    if (klasse === 1) {                 // bis 20: ● ohne Zehnerübergang · ●● mit · ●●● mit 9 oder 8 (Hilfsaufgabe mit 10)
      let x, y;
      if (niveau === 1) { if (rnd() < .5) { x = Z(1, 9, rnd); y = Z(1, 10 - x, rnd); } else { const e = Z(0, 8, rnd); x = 10 + e; y = Z(1, 9 - e, rnd); } }
      else if (niveau === 2) { x = Z(2, 9, rnd); y = Z(11 - x, 9, rnd); }
      else { y = W([8, 9], rnd); x = Z(12 - y, 9, rnd); }
      const [a, b] = op === "plus" ? (rnd() < .5 ? [x, y] : [y, x]) : [x + y, niveau === 3 ? y : W([x, y], rnd)];
      const r = op === "plus" ? a + b : a - b;
      return { a, b, op, r, art: ["ohne", "mit", "hilfsaufgabe"][niveau - 1], text: `${a} ${OPZ[op]} ${b}` };
    }
    const [d, u] = STELLEN[klasse] || STELLEN[2];
    let a, b, r, art;
    if (niveau === 3) {
      const rund = 10 ** (d - 1);      // nah an einer Zehner- bzw. Hunderterzahl
      if (op === "minus" && rnd() < .5) {          // Ergänzen geschickt: Zahlen liegen nah beieinander
        b = Z(2 * rund, 10 ** d - 2 * rund, rnd); a = b + Z(2, 9, rnd) * (d === 3 ? W([1, 1, 10], rnd) : 1);
        art = "ergaenzen";
      } else {                                      // Hilfsaufgabe: zweite Zahl knapp unter einer runden Zahl
        const nah = d === 2 ? 10 : W([10, 100], rnd);
        b = (d === 3 && nah === 10 ? Z(11, 79, rnd) : Z(2, 8, rnd)) * nah - Z(1, 2, rnd);
        if (op === "plus") { const lo = d === 3 ? 100 : 12; a = Z(lo, Math.max(lo, 10 ** d - 1 - b), rnd); if (a + b >= 10 ** d) { b = Z(2, 4, rnd) * nah - 1; a = Z(lo, 10 ** d - 1 - b, rnd); } }
        else { a = Z(Math.max(b + 3, d === 3 ? 100 : 12), Math.min(10 ** d - 1, b + 6 * nah), rnd); }
        art = "hilfsaufgabe";
      }
    } else {
      const [x, y] = niveau === 1 ? ohneUebergang(d, rnd) : mitUebergang(d, rnd);
      if (op === "plus") { a = x; b = y; } else { a = x + y; b = rnd() < .5 ? y : x; }
      art = niveau === 1 ? "ohne" : "mit";
    }
    a *= u; b *= u;
    r = op === "plus" ? a + b : a - b;
    return { a, b, op, r, art, text: `${A.zahl(a)} ${OPZ[op]} ${A.zahl(b)}` };
  };

  // ---------- Zahlenmauern ----------
  // Grundsteine so wählen, dass der Deckstein im Zahlenraum bleibt
  const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  A.mauerAus = basis => { const r = [basis.slice()]; while (r[r.length - 1].length > 1) { const l = r[r.length - 1]; r.push(l.slice(1).map((v, i) => l[i] + v)); } return r; };
  A.mauerWert = (reihen, r, i) => reihen[r][i];
  // Koeffizienten: Stein (r, i) = Σ binom(r, j) · Grundstein(i + j)
  const koeff = (n, r, i) => { const k = new Array(n).fill(0); for (let j = 0; j <= r; j++) k[i + j] = binom(r, j); return k; };
  const alleSteine = n => { const l = []; for (let r = 0; r < n; r++) for (let i = 0; i < n - r; i++) l.push([r, i]); return l; };
  // Eindeutig lösbar? (Rang der Koeffizienten = Zahl der Grundsteine)
  const rang = zeilen => {
    const m = zeilen.map(z => z.slice()); let rg = 0; const n = m[0] ? m[0].length : 0;
    for (let c = 0; c < n && rg < m.length; c++) {
      let p = m.findIndex((z, i) => i >= rg && Math.abs(z[c]) > 1e-9); if (p < 0) continue;
      [m[rg], m[p]] = [m[p], m[rg]];
      for (let i = 0; i < m.length; i++) if (i !== rg) { const f = m[i][c] / m[rg][c]; for (let j = c; j < n; j++) m[i][j] -= f * m[rg][j]; }
      rg++;
    }
    return rg;
  };
  // Schrittweise lösbar? (immer zwei bekannte Steine eines Dreiers → dritter)
  const schrittweise = (n, gegeben) => {
    const k = new Set(gegeben.map(([r, i]) => r + "," + i)), has = (r, i) => k.has(r + "," + i);
    let neu = true;
    while (neu) {
      neu = false;
      for (let r = 0; r < n - 1; r++) for (let i = 0; i < n - r - 1; i++) {
        const drei = [[r, i], [r, i + 1], [r + 1, i]], bek = drei.filter(([a, b]) => has(a, b));
        if (bek.length === 2) { drei.forEach(([a, b]) => k.add(a + "," + b)); neu = true; }
      }
    }
    return k.size === n * (n + 1) / 2;
  };
  A.loesbar = (n, gegeben) => rang(gegeben.map(([r, i]) => koeff(n, r, i))) === n;
  A.schrittweise = schrittweise;
  const teilmengen = (l, k) => { const e = []; const f = (s, a) => { if (a.length === k) return e.push(a); for (let i = s; i < l.length; i++) f(i + 1, a.concat([l[i]])); }; f(0, []); return e; };

  A.mauer = ({ klasse = 2, niveau = 1, stufen = 3 } = {}, rnd) => {
    rnd = R(rnd);
    const n = stufen, max = A.RAUM[klasse] || 100, summe = 2 ** (n - 1);   // Deckstein ≈ summe · Mittel der Grundsteine
    const u = klasse === 4 ? 1000 : 1, oben = Math.floor(max / u / summe);
    let basis;
    for (let v = 0; v < 200; v++) {
      basis = Array.from({ length: n }, () => Z(klasse === 1 ? 1 : 2, Math.max(2, Math.floor(oben * (klasse === 1 ? 1.3 : 1.2))), rnd));
      const top = A.mauerAus(basis)[n - 1][0];
      if (top <= max / u && (klasse === 1 || top >= max / u / 4)) break;
    }
    basis = basis.map(v => v * u);
    const reihen = A.mauerAus(basis);
    const steine = alleSteine(n);
    let gegeben;
    if (niveau === 1) gegeben = basis.map((_, i) => [0, i]);
    else {
      const kand = teilmengen(steine, n).filter(g => A.loesbar(n, g));
      const passt = niveau === 2
        ? kand.filter(g => schrittweise(n, g) && g.some(([r]) => r > 0) && g.some(([r]) => r === 0) && !g.some(([r]) => r === n - 1 && n > 3))
        : kand.filter(g => g.some(([r]) => r === n - 1) && !schrittweise(n, g));
      gegeben = W(passt.length ? passt : kand, rnd);
    }
    return { reihen, gegeben, stufen: n };
  };

  // ---------- Rechendreieck ----------
  A.dreieck = ({ klasse = 1, niveau = 1 } = {}, rnd) => {
    rnd = R(rnd);
    const max = A.RAUM[klasse] || 20, u = klasse === 4 ? 1000 : klasse === 3 ? W([1, 10], rnd) : 1;
    const g = Math.floor(max / u / 2);
    let innen;
    for (let v = 0; v < 100; v++) {
      innen = [0, 0, 0].map(() => Z(1, Math.max(2, g), rnd) * u);
      if (Math.max(innen[0] + innen[1], innen[1] + innen[2], innen[2] + innen[0]) <= max) break;
    }
    const aussen = [innen[0] + innen[1], innen[1] + innen[2], innen[2] + innen[0]];
    let gegeben;
    if (niveau === 1) gegeben = { innen: [true, true, true], aussen: [false, false, false] };
    else if (niveau === 2) { const i = Z(0, 2, rnd); const a = [false, false, false]; a[i] = true; a[(i + 1) % 3] = true;
      gegeben = { innen: [0, 1, 2].map(j => j === i), aussen: a }; }
    else gegeben = { innen: [false, false, false], aussen: [true, true, true] };
    return { innen, aussen, gegeben };
  };

  // ---------- Zahlenkette ----------
  A.kette = ({ klasse = 4, niveau = 1, laenge = 5 } = {}, rnd) => {
    rnd = R(rnd);
    const max = A.RAUM[klasse] || 100, u = klasse === 4 ? 1000 : klasse === 3 ? 10 : 1;
    const f = [0, 1, 1, 2, 3, 5, 8][laenge - 1] + [1, 0, 1, 1, 2, 3, 5][laenge - 1];   // Anteil von a und b am letzten Glied (grob)
    let gl;
    for (let v = 0; v < 200; v++) {
      const a = Z(1, Math.max(2, Math.floor(max / u / (f * 2))), rnd) * u, b = Z(1, Math.max(2, Math.floor(max / u / (f * 2))), rnd) * u;
      gl = [a, b]; while (gl.length < laenge) gl.push(gl[gl.length - 1] + gl[gl.length - 2]);
      if (gl[laenge - 1] <= max && gl[laenge - 1] >= max / 20) break;
    }
    const gegeben = gl.map((_, i) => niveau === 1 ? i < 2 : niveau === 2 ? i === 0 || i === 2 : i === 0 || i === laenge - 1);
    return { glieder: gl, gegeben };
  };

  // ---------- Päckchen ----------
  // entdecker: eine Zahl wächst schrittweise (Muster), die Kinder sollen es beschreiben
  A.paeckchen = ({ klasse = 2, niveau = 1, op = "plus", entdecker = false } = {}, rnd) => {
    rnd = R(rnd);
    if (!entdecker) return Array.from({ length: 5 }, () => A.plusMinus({ klasse, niveau, op }, rnd));
    const o = op === "gemischt" ? (rnd() < .5 ? "plus" : "minus") : op;
    const u = klasse === 4 ? 1000 : klasse === 3 ? 10 : 1, max = A.RAUM[klasse] || 100;
    for (let v = 0; v < 200; v++) {
      const s = W(niveau === 1 ? [1] : niveau === 2 ? [1, 2, 10] : [9, 11, 5], rnd) * u, wer = W(["a", "b", "beide"], rnd);
      let a = Z(2, Math.floor(max / u / 2), rnd) * u, b = Z(2, Math.floor(max / u / 3), rnd) * u;
      const l = [];
      for (let i = 0; i < 5; i++) {
        const x = a + (wer !== "b" ? i * s : 0), y = b + (wer !== "a" ? i * (wer === "beide" && o === "plus" ? -s : s) : 0);
        const r = o === "plus" ? x + y : x - y;
        l.push({ a: x, b: y, op: o, r, text: `${A.zahl(x)} ${OPZ[o]} ${A.zahl(y)}` });
      }
      if (l.every(t => t.a > 0 && t.b > 0 && t.r >= 0 && t.r <= max && t.a <= max)) return l;
    }
    return Array.from({ length: 5 }, () => A.plusMinus({ klasse, niveau, op: o }, rnd));
  };

  window.Aufgaben = A;
})();
