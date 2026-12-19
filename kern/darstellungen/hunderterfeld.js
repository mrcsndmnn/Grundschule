/* =====================================================================
   Darstellung Hundertertafel (10 × 10 Felder), auch als Ausschnitt einer
   Tausender-Tafel: Quadrat s (0–9) zeigt die Zahlen s·100+1 bis s·100+100.
   Übernommen aus mrcsndmnn/tafelbilder (tafel.js: T.quadrat). Braucht stellenwerte.js.

   const q = Hunderterfeld.baue(box, { zelle: 58, onTap(n, feld), zeige(n) → bool });
   q.zeigeQuadrat(s) · q.mark(n, "sel") · q.leere() · q.feld(n) · q.mitte(n)
   ===================================================================== */
(function () {
  "use strict";
  const H = {};
  H.pos = n => { const k = n - 1; return { s: Math.floor(k / 100), r: Math.floor((k % 100) / 10), c: k % 10 }; };
  H.num = (s, r, c) => s * 100 + r * 10 + c + 1;

  H.baue = (box, opts = {}) => {
    const z = opts.zelle || 58;
    const q = document.createElement("div"); q.className = "quadrat"; q.style.setProperty("--z", z + "px");
    box.classList.add("qbox"); box.appendChild(q);
    const felder = [];
    for (let i = 0; i < 100; i++) {
      const f = document.createElement("button"); f.className = "feld"; f.type = "button";
      f.addEventListener("click", () => { if (opts.onTap) opts.onTap(f.n, f); });
      q.appendChild(f); felder.push(f);
    }
    const marken = new Map();   // n → Set von Klassen (bleibt beim Quadratwechsel erhalten)
    const obj = {
      s: 0, box, q, felder, zelle: z,
      zeigeQuadrat(s) { obj.s = s; obj.zeichne(); },
      zeichne() {
        felder.forEach((f, i) => {
          const n = obj.s * 100 + i + 1; f.n = n;
          const sichtbar = !opts.zeige || opts.zeige(n);
          f.innerHTML = sichtbar ? window.Stellenwerte.zahlHTML(n) : "";
          f.setAttribute("aria-label", sichtbar ? String(n) : "Feld " + (i + 1));
          f.className = "feld zahl"; (marken.get(n) || []).forEach(c => f.classList.add(c));
        });
      },
      feld: n => (n > obj.s * 100 && n <= obj.s * 100 + 100) ? felder[n - obj.s * 100 - 1] : null,
      mark(n, cls, an = true) {
        if (!marken.has(n)) marken.set(n, new Set());
        an ? marken.get(n).add(cls) : marken.get(n).delete(cls);
        const f = obj.feld(n); if (f) f.classList.toggle(cls, an);
      },
      leere(cls) { marken.forEach(s => cls ? s.delete(cls) : s.clear()); felder.forEach(f => cls ? f.classList.remove(cls) : (f.className = "feld zahl")); },
      hat: (n, cls) => !!(marken.get(n) && marken.get(n).has(cls)),
      mitte(n) { const p = H.pos(n); return { x: p.c * (z + 3) + z / 2, y: p.r * (z + 3) + z / 2 }; },
      groesse: 10 * z + 27,
    };
    obj.zeichne();
    return obj;
  };

  window.Hunderterfeld = H;
})();
