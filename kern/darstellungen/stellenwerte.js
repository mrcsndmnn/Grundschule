/* =====================================================================
   Darstellungen zu Stellenwerten: Ziffern je Stelle, Zahl mit Stellenwertfarben,
   Stellenwerttafel (bis Millionen) und Material (Einer, Zehner, Hunderter, Tausender).
   Übernommen aus mrcsndmnn/tafelbilder (tafel.js: T.stellen, T.zahlHTML,
   T.stellenwerttafel, T.material), erweitert bis 1.000.000 für Klasse 4.

   Stellenwerte.stellen(347)          → { M:"", HT:"", ZT:"", T:"", H:"3", Z:"4", E:"7" }
   Stellenwerte.zahlHTML(347)         → Ziffern mit Klassen h/z/e (Farben mit .farben)
   Stellenwerte.tafel(box, { ab })    → { zeige(n, vorher) }   Stellenwerttafel
   Stellenwerte.material(box)         → { zeige(n), zeigeTeile({ T, H, Z, E }) }   Material bis 9999, auch ungebündelt
   Stellenwerte.plaettchen(box, { spalten, onTap }) → { zeige({ HT, ZT, T, H, Z, E }) }   Plättchen in der Stellenwerttafel
   Stellenwerte.teile(n, spalten)     → { H: 3, Z: 4, E: 7 }     Anzahl je Stelle
   Stellenwerte.wert(teile)           → Zahl aus (auch ungebündelten) Teilen
   Stellenwerte.punkte(n)             → "1.000.000" (Punkt als Tausendertrenner)
   ===================================================================== */
(function () {
  "use strict";
  const W = {};
  W.ORDNUNG = ["M", "HT", "ZT", "T", "H", "Z", "E"];
  W.NAME = { M: "Millionenstelle", HT: "Hunderttausenderstelle", ZT: "Zehntausenderstelle", T: "Tausenderstelle", H: "Hunderterstelle", Z: "Zehnerstelle", E: "Einerstelle" };
  W.KURZ = { M: "Millionen", HT: "Hunderttausender", ZT: "Zehntausender", T: "Tausender", H: "Hunderter", Z: "Zehner", E: "Einer" };

  // Ziffern je Stelle; führende Stellen leer ("" statt 0)
  W.stellen = n => {
    const t = String(Math.floor(n)).padStart(7, " ");
    const o = {}; W.ORDNUNG.forEach((p, i) => { o[p] = t[i].trim(); }); return o;
  };
  W.punkte = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  W.WERT = { M: 1e6, HT: 1e5, ZT: 1e4, T: 1000, H: 100, Z: 10, E: 1 };
  W.teile = (n, spalten = W.ORDNUNG) => { const s = W.stellen(n), o = {}; spalten.forEach(p => { o[p] = +(s[p] || 0); }); return o; };
  W.wert = teile => Object.keys(teile).reduce((a, p) => a + (teile[p] || 0) * W.WERT[p], 0);
  // Spalten, die eine Zahl braucht (mindestens ab)
  W.spalten = (n, ab = 2) => W.ORDNUNG.slice(7 - Math.min(7, Math.max(ab, String(n).length)));

  // Zahl als HTML mit Stellen-Klassen (für die Stellenwertfarben)
  W.zahlHTML = n => {
    const s = W.stellen(n);
    return '<span class="ziffern">' + W.ORDNUNG.filter(p => s[p] !== "").map(p => `<span class="${p.toLowerCase()}">${s[p]}</span>`).join("") + "</span>";
  };

  // Welche Stellen ändern sich von a nach b? (fehlende Stelle zählt als 0)
  W.aenderungen = (a, b) => {
    const sa = W.stellen(a), sb = W.stellen(b);
    return W.ORDNUNG.filter(p => (sa[p] || "0") !== (sb[p] || "0"))
      .map(p => ({ stelle: p, name: W.NAME[p], kurz: W.KURZ[p], alt: +(sa[p] || 0), neu: +(sb[p] || 0) }));
  };

  // ---------------- Stellenwerttafel ----------------
  // opt.ab: kleinste Zahl von Spalten (z. B. 3 für H, Z, E); es kommen so viele Spalten dazu, wie die Zahl braucht
  W.tafel = (box, opt = {}) => {
    const t = document.createElement("table"); t.className = "swt"; box.appendChild(t);
    return {
      zeige(n, vorher) {
        const laenge = Math.max(opt.ab || 2, String(n).length, vorher != null ? String(vorher).length : 0);
        const sp = W.ORDNUNG.slice(7 - Math.min(7, laenge));
        const s = W.stellen(n), sv = vorher != null ? W.stellen(vorher) : null;
        t.innerHTML = "<tr>" + sp.map(p => `<th class="${p.toLowerCase()}">${p}</th>`).join("") + "</tr><tr>" +
          sp.map(p => `<td class="${p.toLowerCase()}${sv && (sv[p] || "0") !== (s[p] || "0") ? " neu" : ""}">${s[p]}</td>`).join("") + "</tr>";
        t.setAttribute("aria-label", `Stellenwerttafel: ${sp.map(p => W.KURZ[p] + " " + (s[p] || "leer")).join(", ")}`);
      },
    };
  };

  // ---------------- Material ----------------
  // Einer = 1 Kästchen, Zehner = Stange, Hunderter = Platte, Tausender = Würfel (bis 9999).
  // Größe der Kästchen so wählen, dass alles in die Box passt.
  // opt.fuenfer: Gruppen mit Lücke nach je 5 (Kraft der 5); opt.onTap(stelle): ein Teil wurde angetippt
  W.material = (box, max = 12, opt = {}) => {
    const m = document.createElement("div"); m.className = "material farbig" + (opt.fuenfer ? " fuenfer" : ""); box.appendChild(m);
    if (opt.onTap) m.addEventListener("click", e => { const g = e.target.closest(".grp"); if (g && e.target.tagName === "I") opt.onTap({ t: "T", h: "H", z: "Z", e: "E" }[g.dataset.art]); });
    const passe = () => {
      if (!m.children.length) return;
      const versteckt = box.hidden; box.hidden = false;
      m.style.height = "auto";
      const passt = () => m.offsetHeight <= box.clientHeight + 1 && m.scrollWidth <= box.clientWidth + 1;
      let s = max;
      m.style.flexWrap = "nowrap";
      for (; s >= 6; s -= .5) { m.style.setProperty("--s", s + "px"); if (passt()) break; }
      if (s < 6) { m.style.flexWrap = ""; for (s = max; s >= 3; s -= .5) { m.style.setProperty("--s", s + "px"); if (passt()) break; } }
      m.style.height = ""; box.hidden = versteckt;
    };
    return {
      zeige(n) { const s = W.stellen(n); this.zeigeTeile({ T: +s.T || 0, H: +s.H || 0, Z: +s.Z || 0, E: +s.E || 0 }); },
      // Teile dürfen ungebündelt sein (z. B. 14 Zehner)
      zeigeTeile(t) {
        const g = (k, cls, art) => { const d = document.createElement("div"); d.className = "grp " + art; d.dataset.art = art; for (let i = 0; i < k; i++) { const x = document.createElement("i"); x.className = cls; d.appendChild(x); } return d; };
        m.innerHTML = "";
        if (t.T) m.appendChild(g(t.T, "tausender", "t"));
        if (t.H) m.appendChild(g(t.H, "gs gs-h", "h"));
        if (t.Z) m.appendChild(g(t.Z, "gs gs-z", "z"));
        if (t.E) m.appendChild(g(t.E, "gs gs-e", "e"));
        m.setAttribute("aria-label", `Material: ${t.T || 0} Tausender, ${t.H || 0} Hunderter, ${t.Z || 0} Zehner, ${t.E || 0} Einer`);
        passe();
      },
      el: m,
      passe,
    };
  };

  // ---------------- Plättchen in der Stellenwerttafel (Klasse 4) ----------------
  // Je Spalte bis zu 9 Plättchen (auch mehr, ungebündelt) in Fünferreihen. onTap(stelle, artDesTippens): "spalte" oder "plaettchen"
  W.plaettchen = (box, { spalten = ["HT", "ZT", "T", "H", "Z", "E"], onTap } = {}) => {
    const t = document.createElement("table"); t.className = "swt pl-tafel"; box.appendChild(t);
    t.innerHTML = "<tr>" + spalten.map(p => `<th class="${p.toLowerCase()}">${p}</th>`).join("") + "</tr><tr>" +
      spalten.map(p => `<td class="${p.toLowerCase()}" data-stelle="${p}"><div class="pl"></div></td>`).join("") + "</tr>";
    if (onTap) t.addEventListener("click", e => {
      const td = e.target.closest("td"); if (!td) return;
      onTap(td.dataset.stelle, e.target.classList.contains("pk") ? "plaettchen" : "spalte");
    });
    return {
      el: t, spalten,
      zeige(teile) {
        spalten.forEach(p => {
          const k = teile[p] || 0, d = t.querySelector(`td[data-stelle="${p}"] .pl`);
          d.innerHTML = Array.from({ length: k }, () => '<i class="pk"></i>').join("");
          d.classList.toggle("viele", k > 10);
        });
        t.setAttribute("aria-label", "Plättchen in der Stellenwerttafel: " + spalten.map(p => `${W.KURZ[p]} ${teile[p] || 0}`).join(", "));
      },
    };
  };

  window.Stellenwerte = W;
})();
