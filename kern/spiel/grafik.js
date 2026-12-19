/* =====================================================================
   Grafiken für W9 Team-Rennen: Teamsymbole und Wettrennen-Motive
   Eigene, schlichte SVG-Zeichnungen (keine fremden Grafiken).

   Grafik.symbol(id, px)                 → SVG-Text: sonne, mond, igel, eule, blitz, donner, stern, komet
   Grafik.MOTIVE                         → [{ id, name }]
   Grafik.rennen(box, motiv, teams)      → { setze(punkte0, punkte1, ziel), motiv }
       teams: [{ name, farbe, symbol }, …]   Bewegung abschaltbar (prefers-reduced-motion, siehe spiel.css)
   ===================================================================== */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const G = {};

  // ---------------- Teamsymbole (viewBox 0 0 100 100, Farbe über currentColor) ----------------
  const SYM = {
    sonne: '<circle cx="50" cy="50" r="22" fill="currentColor"/><g stroke="currentColor" stroke-width="7" stroke-linecap="round">' +
      [0, 45, 90, 135, 180, 225, 270, 315].map(w => `<line x1="50" y1="12" x2="50" y2="20" transform="rotate(${w} 50 50)"/>`).join("") + "</g>",
    mond: '<path d="M62 12 A40 40 0 1 0 88 66 A32 32 0 1 1 62 12 Z" fill="currentColor"/>',
    igel: '<path d="M14 70 L18 52 L10 46 L24 40 L22 26 L36 30 L42 16 L52 28 L62 16 L66 32 L80 30 L76 44 L90 50 L80 58 L84 70 Z" fill="currentColor"/>' +
      '<path d="M64 70 Q70 50 86 58 Q96 64 92 70 Z" fill="#e9d8b8" stroke="currentColor" stroke-width="3"/><circle cx="94" cy="67" r="4" fill="#1d2320"/><circle cx="80" cy="61" r="3" fill="#1d2320"/>' +
      '<line x1="30" y1="70" x2="30" y2="80" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><line x1="60" y1="70" x2="60" y2="80" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>',
    eule: '<path d="M22 30 L30 12 L42 24 Q50 20 58 24 L70 12 L78 30 Q90 52 80 76 Q70 92 50 92 Q30 92 20 76 Q10 52 22 30 Z" fill="currentColor"/>' +
      '<circle cx="37" cy="42" r="13" fill="#fff"/><circle cx="63" cy="42" r="13" fill="#fff"/><circle cx="37" cy="43" r="6" fill="#1d2320"/><circle cx="63" cy="43" r="6" fill="#1d2320"/>' +
      '<path d="M45 54 L55 54 L50 64 Z" fill="#f2c14e"/><path d="M34 72 Q50 80 66 72" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>',
    blitz: '<path d="M58 6 L22 56 H46 L38 94 L80 38 H54 Z" fill="currentColor" stroke-linejoin="round"/>',
    donner: '<path d="M26 62 Q8 62 10 46 Q12 32 28 34 Q32 16 52 16 Q70 16 74 32 Q92 30 92 46 Q92 62 74 62 Z" fill="currentColor"/>' +
      '<path d="M48 62 L38 80 H50 L44 96 L62 72 H50 L56 62 Z" fill="#f2c14e"/>',
    stern: '<path d="M50 8 L61 37 L92 38 L67 57 L76 88 L50 70 L24 88 L33 57 L8 38 L39 37 Z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
    komet: '<path d="M10 90 L52 40 L60 48 Z M18 72 L46 34 L52 40 Z M34 92 L60 48 L66 56 Z" fill="currentColor" opacity=".55"/><circle cx="66" cy="34" r="22" fill="currentColor"/>',
  };
  G.symbol = (id, px = 48) => `<svg class="sym" viewBox="0 0 100 100" width="${px}" height="${px}" aria-hidden="true">${SYM[id] || SYM.stern}</svg>`;

  // ---------------- Motive ----------------
  G.MOTIVE = [
    { id: "rakete", name: "Raketen" }, { id: "auto", name: "Autos" }, { id: "laeuferin", name: "Läuferinnen" },
    { id: "glas", name: "Gläser" }, { id: "ballon", name: "Ballons" }, { id: "blume", name: "Blumen" },
  ];
  const B = 1600, H = 640;
  const el = (tag, att, p) => { const e = document.createElementNS(NS, tag); for (const k in att) e.setAttribute(k, att[k]); if (p) p.appendChild(e); return e; };
  const gruppe = (p, html, cls) => { const g = el("g", cls ? { class: cls } : {}, p); g.innerHTML = html; return g; };

  // Figuren (um den Nullpunkt gezeichnet)
  const FIG = {
    auto: f => `<g transform="translate(-90 -62)"><path d="M10 70 Q10 46 34 44 L60 44 L82 20 Q90 14 104 14 L132 14 Q146 14 154 26 L166 44 Q180 46 180 62 L180 70 Q180 78 172 78 L18 78 Q10 78 10 70 Z" fill="${f}"/>` +
      `<path d="M88 24 Q92 20 104 20 L118 20 L118 44 L72 44 Z M124 20 L132 20 Q142 20 148 30 L156 44 L124 44 Z" fill="#dff1ff"/>` +
      `<circle cx="46" cy="80" r="17" fill="#2b2f2d"/><circle cx="46" cy="80" r="7" fill="#c9d0cc"/><circle cx="144" cy="80" r="17" fill="#2b2f2d"/><circle cx="144" cy="80" r="7" fill="#c9d0cc"/>` +
      `<rect x="170" y="52" width="10" height="8" rx="3" fill="#f2c14e"/></g>`,
    laeuferin: f => `<g transform="translate(-50 -100)"><circle cx="58" cy="18" r="14" fill="#c98b5e"/><path d="M46 10 Q50 0 62 4 Q72 8 70 18 Q60 10 46 14 Z" fill="#4a3426"/>` +
      `<path d="M47 12 Q30 10 26 24 Q36 22 44 20" fill="#4a3426"/>` +
      `<path d="M50 34 L66 34 L70 66 L46 66 Z" fill="${f}"/>` +
      `<path d="M52 38 L30 52 L22 46" stroke="#c98b5e" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M64 38 L80 54 L94 44" stroke="#c98b5e" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M52 66 L36 86 L18 84" stroke="#2b2f2d" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M64 66 L76 86 L74 104" stroke="#2b2f2d" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    rakete: f => `<g transform="translate(-40 -80)"><path d="M40 0 Q66 26 64 92 L16 92 Q14 26 40 0 Z" fill="#f4f6f5" stroke="#2b2f2d" stroke-width="3"/>` +
      `<circle cx="40" cy="44" r="12" fill="#dff1ff" stroke="${f}" stroke-width="5"/><path d="M40 0 Q52 12 57 26 L23 26 Q28 12 40 0 Z" fill="${f}"/>` +
      `<path d="M16 66 L0 96 L18 92 Z M64 66 L80 96 L62 92 Z" fill="${f}"/><path d="M24 94 Q40 140 56 94 Z" fill="#f2c14e" class="flamme"/></g>`,
    ballon: f => `<g transform="translate(-60 -150)"><path d="M60 4 Q116 4 114 58 Q112 92 72 120 L48 120 Q8 92 6 58 Q4 4 60 4 Z" fill="${f}"/>` +
      `<path d="M60 4 Q84 30 70 120 M60 4 Q36 30 50 120" stroke="#fff" stroke-width="4" fill="none" opacity=".45"/>` +
      `<path d="M50 120 L46 136 M70 120 L74 136" stroke="#6b4a2f" stroke-width="3"/><rect x="42" y="136" width="36" height="22" rx="4" fill="#8a5d36"/></g>`,
  };

  G.rennen = (box, motiv, teams) => {
    box.innerHTML = "";
    const svg = el("svg", { viewBox: `0 0 ${B} ${H}`, class: "rennen motiv-" + motiv, role: "img", "aria-label": "Wettrennen der Teams" }, box);
    const api = { motiv, svg };
    const lauf = [];
    if (motiv === "auto" || motiv === "laeuferin") {
      const x0 = 250, x1 = 1400;
      teams.forEach((t, i) => {
        const y = 170 + i * 300;
        el("rect", { x: 40, y: y - 110, width: 1520, height: 200, rx: 24, fill: motiv === "auto" ? "#e4e8e5" : "#f3e1d4" }, svg);
        el("rect", { x: 40, y: y - 110, width: 14, height: 200, rx: 6, fill: t.farbe }, svg);
        if (motiv === "auto") for (let x = 100; x < 1480; x += 90) el("rect", { x, y: y - 12, width: 46, height: 8, rx: 4, fill: "#fff" }, svg);
        else for (const dy of [-60, 60]) el("line", { x1: 60, x2: 1540, y1: y + dy, y2: y + dy, stroke: "#fff", "stroke-width": 5 }, svg);
        // Ziellinie (Schachbrett)
        for (let r = 0; r < 10; r++) for (let c = 0; c < 2; c++) el("rect", { x: 1480 + c * 20, y: y - 110 + r * 20, width: 20, height: 20, fill: (r + c) % 2 ? "#2b2f2d" : "#fff" }, svg);
        gruppe(svg, `<g transform="translate(72 ${y - 36}) scale(.72)" style="color:${t.farbe}">${SYM[t.symbol] || SYM.stern}</g>`);
        const fig = gruppe(svg, FIG[motiv](t.farbe), "figur");
        lauf.push(p => { fig.style.transform = `translate(${x0 + (x1 - x0) * p}px, ${y + (motiv === "auto" ? 10 : 20)}px)`; });
      });
    } else if (motiv === "rakete" || motiv === "ballon" || motiv === "blume") {
      const y0 = motiv === "blume" ? 590 : 540, y1 = motiv === "rakete" ? 150 : motiv === "ballon" ? 190 : 150;
      if (motiv === "rakete") {
        el("rect", { x: 0, y: 0, width: B, height: H, fill: "#1f2d4a" }, svg);
        for (let s = 0; s < 70; s++) el("circle", { cx: (s * 397) % B, cy: (s * 211) % 520, r: s % 3 + 1.5, fill: "#fff", opacity: .7 }, svg);
        el("ellipse", { cx: B / 2, cy: H + 330, rx: 1100, ry: 400, fill: "#3f8f5a" }, svg);
      } else if (motiv === "ballon") {
        el("rect", { x: 0, y: 0, width: B, height: H, fill: "#e8f3fb" }, svg);
        el("rect", { x: 0, y: 600, width: B, height: 40, fill: "#8cc084" }, svg);
      } else {
        el("rect", { x: 0, y: 0, width: B, height: H, fill: "#f5fbff" }, svg);
        el("rect", { x: 0, y: 600, width: B, height: 40, fill: "#8a6a4a" }, svg);
      }
      teams.forEach((t, i) => {
        const x = 480 + i * 640;
        if (motiv === "rakete") gruppe(svg, `<circle cx="${x}" cy="70" r="50" fill="#e9ecea"/><circle cx="${x - 16}" cy="58" r="10" fill="#cfd5d1"/><circle cx="${x + 18}" cy="86" r="7" fill="#cfd5d1"/>`);
        if (motiv === "ballon") gruppe(svg, `<path d="M${x - 110} 100 Q${x - 110} 50 ${x - 60} 56 Q${x - 40} 20 ${x} 30 Q${x + 50} 10 ${x + 70} 50 Q${x + 120} 50 ${x + 110} 100 Z" fill="#fff" stroke="#c9d6df" stroke-width="3"/>`);
        if (motiv === "blume") gruppe(svg, `<circle cx="${x}" cy="62" r="40" fill="#f2c14e"/>` + [0, 60, 120, 180, 240, 300].map(w => `<line x1="${x}" y1="6" x2="${x}" y2="16" stroke="#f2c14e" stroke-width="6" stroke-linecap="round" transform="rotate(${w} ${x} 62)"/>`).join(""));
        // Ziel-Linie in Teamfarbe
        el("line", { x1: x - 150, x2: x + 150, y1: y1 - (motiv === "blume" ? 40 : 30), y2: y1 - (motiv === "blume" ? 40 : 30), stroke: t.farbe, "stroke-width": 6, "stroke-dasharray": "18 12" }, svg);
        if (motiv === "blume") {
          const stiel = el("rect", { x: x - 6, y: y1, width: 12, height: y0 - y1, rx: 6, fill: "#3f8f5a", class: "stiel" }, svg);
          const kopf = gruppe(svg, `<g>${[0, 60, 120, 180, 240, 300].map(w => `<ellipse cx="0" cy="-30" rx="18" ry="30" fill="${t.farbe}" transform="rotate(${w})"/>`).join("")}<circle r="20" fill="#f2c14e"/></g>`, "figur");
          const blatt = gruppe(svg, `<path d="M0 0 Q40 -30 70 -4 Q36 14 0 0 Z" fill="#5aa46e"/>`, "figur");
          lauf.push(p => {
            const h = 30 + (y0 - y1 - 30) * p;
            stiel.style.transform = `scaleY(${h / (y0 - y1)})`;
            kopf.style.transform = `translate(${x}px, ${y0 - h}px)`;
            blatt.style.transform = `translate(${x + 4}px, ${y0 - h * .45}px)`;
          });
        } else {
          const fig = gruppe(svg, FIG[motiv](t.farbe), "figur");
          lauf.push(p => { fig.style.transform = `translate(${x}px, ${y0 - (y0 - y1) * p}px)`; });
        }
      });
    } else {   // glas
      teams.forEach((t, i) => {
        const x = 480 + i * 640, oben = 90, unten = 600, bo = 300, bu = 230;
        const id = "glas-" + i + "-" + Math.random().toString(36).slice(2, 7);
        const form = `M${x - bo / 2} ${oben} L${x + bo / 2} ${oben} L${x + bu / 2} ${unten} Q${x + bu / 2} ${unten + 20} ${x + bu / 2 - 20} ${unten + 20} L${x - bu / 2 + 20} ${unten + 20} Q${x - bu / 2} ${unten + 20} ${x - bu / 2} ${unten} Z`;
        const cp = el("clipPath", { id }, svg); el("path", { d: form }, cp);
        const g = el("g", { "clip-path": `url(#${id})` }, svg);
        el("rect", { x: x - bo / 2, y: oben, width: bo, height: unten + 20 - oben, fill: "#f3f7fa" }, g);
        const wasser = el("rect", { x: x - bo / 2, y: oben, width: bo, height: unten + 20 - oben, fill: t.farbe, opacity: .8, class: "fuellung" }, g);
        el("path", { d: form, fill: "none", stroke: "#2b2f2d", "stroke-width": 6, "stroke-linejoin": "round" }, svg);
        el("line", { x1: x - bo / 2 - 30, x2: x + bo / 2 + 30, y1: oben, y2: oben, stroke: t.farbe, "stroke-width": 6, "stroke-dasharray": "18 12" }, svg);
        lauf.push(p => { wasser.style.transform = `scaleY(${Math.max(.02, p)})`; });
      });
    }
    api.setze = (a, b, ziel) => { [a, b].forEach((pk, i) => lauf[i](Math.max(0, Math.min(1, pk / Math.max(1, ziel))))); };
    api.setze(0, 0, 1);
    return api;
  };

  window.Grafik = G;
})();
