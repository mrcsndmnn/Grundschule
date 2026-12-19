/* =====================================================================
   Darstellungen zu Stellenwerten: Ziffern je Stelle, Zahl mit Stellenwertfarben,
   Stellenwerttafel (bis Millionen) und Material (Einer, Zehner, Hunderter, Tausender).
   Übernommen aus mrcsndmnn/tafelbilder (tafel.js: T.stellen, T.zahlHTML,
   T.stellenwerttafel, T.material), erweitert bis 1.000.000 für Klasse 4.

   Stellenwerte.stellen(347)          → { M:"", HT:"", ZT:"", T:"", H:"3", Z:"4", E:"7" }
   Stellenwerte.zahlHTML(347)         → Ziffern mit Klassen h/z/e (Farben mit .farben)
   Stellenwerte.tafel(box, { ab })    → { zeige(n, vorher) }   Stellenwerttafel
   Stellenwerte.material(box)         → { zeige(n) }           Material bis 9999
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
  W.material = (box, max = 12) => {
    const m = document.createElement("div"); m.className = "material farbig"; box.appendChild(m);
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
      zeige(n) {
        const s = W.stellen(n);
        const g = (k, cls, art) => { const d = document.createElement("div"); d.className = "grp " + art; for (let i = 0; i < k; i++) { const x = document.createElement("i"); x.className = cls; d.appendChild(x); } return d; };
        m.innerHTML = "";
        if (+s.T) m.appendChild(g(+s.T, "tausender", "t"));
        if (+s.H) m.appendChild(g(+s.H, "gs gs-h", "h"));
        if (+s.Z) m.appendChild(g(+s.Z, "gs gs-z", "z"));
        if (+s.E) m.appendChild(g(+s.E, "gs gs-e", "e"));
        m.setAttribute("aria-label", `Material: ${+s.T || 0} Tausender, ${+s.H || 0} Hunderter, ${+s.Z || 0} Zehner, ${+s.E || 0} Einer`);
        passe();
      },
      passe,
    };
  };

  window.Stellenwerte = W;
})();
