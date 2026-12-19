/* =====================================================================
   Punktfeld – Zehnerfeld (2 × 5), Zwanzigerfeld (2 × 10), Hunderterfeld (10 × 10)
   als SVG, mit Lücke nach je 5 Spalten und 5 Zeilen (Kraft der 5).
   Gebraucht von M1 Blitzblick, später M6 (Zwanzigerfeld) und M9 (Punktefeld 1·1).
   Farbe der Plättchen: --plaettchen (keine Stellenwertfarbe, G4).

   const pf = Punktfeld.baue(box, { zeilen: 2, spalten: 10, d: 56, abstand: 12 });
   pf.fuelle(n)                  n Plättchen zeilenweise (erst Zeile 1 links nach rechts, dann Zeile 2 …)
   pf.setze((r, c) => bool)       beliebiges Muster
   pf.gruppen(an)                Fünfer-/Zehnerrahmen um volle Gruppen (Hilfe)
   pf.breite · pf.hoehe · pf.svg · pf.voll (Anzahl)
   ===================================================================== */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const mach = (tag, att) => { const e = document.createElementNS(NS, tag); for (const k in att) e.setAttribute(k, att[k]); return e; };

  function baue(box, { zeilen = 2, spalten = 10, d = 56, abstand = 12, luecke = null, rahmen = true } = {}) {
    const L = luecke == null ? d * 0.6 : luecke;           // zusätzliche Lücke nach je 5
    const rand = Math.round(d * 0.35);
    const x = c => rand + c * (d + abstand) + Math.floor(c / 5) * L;
    const y = r => rand + r * (d + abstand) + Math.floor(r / 5) * L;
    const B = x(spalten - 1) + d + rand, H = y(zeilen - 1) + d + rand;
    const svg = mach("svg", { viewBox: `0 0 ${B} ${H}`, width: B, height: H, class: "punktfeld", role: "img" });
    if (rahmen) svg.appendChild(mach("rect", { x: 1.5, y: 1.5, width: B - 3, height: H - 3, rx: 14, class: "pf-rahmen" }));
    // Trennlinien zwischen den Fünfern
    for (let c = 5; c < spalten; c += 5) svg.appendChild(mach("line", { x1: x(c) - (abstand + L) / 2, x2: x(c) - (abstand + L) / 2, y1: 6, y2: H - 6, stroke: "#c7cec9", "stroke-width": 2 }));
    for (let r = 5; r < zeilen; r += 5) svg.appendChild(mach("line", { y1: y(r) - (abstand + L) / 2, y2: y(r) - (abstand + L) / 2, x1: 6, x2: B - 6, stroke: "#c7cec9", "stroke-width": 2 }));
    const gGruppen = mach("g", {}); svg.appendChild(gGruppen);
    const punkte = [];
    for (let r = 0; r < zeilen; r++) for (let c = 0; c < spalten; c++) {
      const k = mach("circle", { cx: x(c) + d / 2, cy: y(r) + d / 2, r: d / 2 - 1, class: "pf-leer" });
      k.r_ = r; k.c_ = c; svg.appendChild(k); punkte.push(k);
    }
    box.appendChild(svg);
    const pf = { svg, breite: B, hoehe: H, punkte, voll: 0, zeilen, spalten,
      setze(fn) {
        let n = 0;
        punkte.forEach(k => { const v = !!fn(k.r_, k.c_); k.setAttribute("class", v ? "pf-voll" : "pf-leer"); if (v) n++; });
        pf.voll = n; pf.muster = fn; svg.setAttribute("aria-label", `Punktfeld mit ${n} Plättchen`);
        if (pf.gruppenAn) pf.gruppen(true);
      },
      fuelle(n) { pf.setze((r, c) => r * spalten + c < n); },
      // Rahmen um jede volle Fünfergruppe einer Zeile (Hilfe „Fünfer zeigen“)
      gruppen(an) {
        pf.gruppenAn = an; gGruppen.innerHTML = "";
        if (!an) return;
        for (let r = 0; r < zeilen; r++) for (let c0 = 0; c0 < spalten; c0 += 5) {
          const voll = punkte.filter(k => k.r_ === r && k.c_ >= c0 && k.c_ < c0 + 5 && k.getAttribute("class") === "pf-voll").length;
          if (voll === 5) gGruppen.appendChild(mach("rect", { x: x(c0) - 5, y: y(r) - 5, width: x(c0 + 4) + d - x(c0) + 10, height: d + 10, rx: d / 2 + 4, class: "pf-gruppe" }));
        }
      },
    };
    return pf;
  }

  window.Punktfeld = { baue };
})();
