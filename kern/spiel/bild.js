/* =====================================================================
   Bilder zu Quiz-Aufgaben (kern/mathe/quiz.js) – für das iPad im Team-Rennen
   Nutzt die gemeinsamen Darstellungen aus kern/darstellungen/ (Punktfeld,
   Zahlenstrahl, Stellenwerttafel, Material); kleine Formen (Zahlenhaus,
   Mauer, Ausschnitt der Hundertertafel) entstehen hier.

   AufgabenBild.zeige(box, bild)   zeichnet das Bild in box (leert box vorher)
   ===================================================================== */
(function () {
  "use strict";
  const fz = n => window.Aufgaben ? window.Aufgaben.zahl(n) : String(n);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  const ZEICHNE = {
    punktfeld(box, b) {
      const zehn = b.zeilen === 10;
      const pf = window.Punktfeld.baue(box, { zeilen: b.zeilen, spalten: b.spalten, d: zehn ? 26 : 44, abstand: zehn ? 6 : 10 });
      pf.fuelle(b.n);
      pf.svg.removeAttribute("width"); pf.svg.removeAttribute("height");
      pf.svg.classList.add("ab-svg", zehn ? "ab-hoch" : "ab-breit");
    },
    zahlenstrahl(box, b) {
      const Z = window.Zahlenstrahl;
      const s = Z.zeichneStrahl(box, { von: b.von, bis: b.bis, schritt: b.schritt, beschriftung: b.beschriftet, pfeil: true,
        breite: 1000, hoehe: 230, y: 160, links: 60, rechts: 70, L: 60, schrift: b.bis >= 100000 ? 26 : 34, dicke: 4 });
      s.markiere({ wert: b.ziel, seite: "oben", text: "?", kb: 70, kh: 50 });
      s.svg.removeAttribute("width"); s.svg.removeAttribute("height");
      s.svg.classList.add("ab-svg", "ab-breit");
    },
    stellenwerttafel(box, b) { window.Stellenwerte.tafel(box, { ab: String(b.n).length }).zeige(b.n); },
    material(box, b) {
      const h = el("div", "ab-material"); box.appendChild(h);
      requestAnimationFrame(() => window.Stellenwerte.material(h, 44, { fuenfer: true }).zeige(b.n));
    },
    ausschnitt(box, b) {
      const t = el("div", "ab-ausschnitt");
      b.zeilen.forEach((z, r) => z.forEach((n, c) => {
        const f = el("div", "ab-feld");
        if (r === b.frage[0] && c === b.frage[1]) { f.classList.add("frage"); f.textContent = "?"; }
        else if (n != null) f.textContent = fz(n);
        else f.classList.add("leer");
        t.appendChild(f);
      }));
      box.appendChild(t);
    },
    mauer(box, b) {
      const m = el("div", "ab-mauer");
      for (let r = b.reihen.length - 1; r >= 0; r--) {
        const z = el("div", "ab-reihe");
        b.reihen[r].forEach((n, i) => {
          const s = el("div", "ab-stein");
          if (r === b.frage[0] && i === b.frage[1]) { s.classList.add("frage"); s.textContent = "?"; } else s.textContent = fz(n);
          z.appendChild(s);
        });
        m.appendChild(z);
      }
      box.appendChild(m);
    },
    zahlenhaus(box, b) {
      const h = el("div", "ab-haus");
      const d = el("div", "ab-dach");
      d.innerHTML = `<svg viewBox="0 0 340 130" aria-hidden="true"><path d="M6 127 L170 6 L334 127 Z" fill="#e2e8e4" stroke="#1d2320" stroke-width="5" stroke-linejoin="round"/><text x="170" y="108" text-anchor="middle" font-size="62" font-weight="700" fill="#1d2320">${+b.dach}</text></svg>`;
      h.appendChild(d);
      const z = el("div", "ab-stock");
      z.appendChild(el("div", "ab-zimmer", String(b.links)));
      const f = el("div", "ab-zimmer frage", "?"); z.appendChild(f);
      h.appendChild(z);
      box.appendChild(h);
    },
  };

  window.AufgabenBild = {
    zeige(box, bild) {
      box.innerHTML = "";
      box.hidden = !bild;
      if (!bild || !ZEICHNE[bild.typ]) return;
      box.dataset.typ = bild.typ;
      ZEICHNE[bild.typ](box, bild);
    },
  };
})();
