/* =====================================================================
   Eingabe an der Tafel – Ziffernfeld, Eingabefelder, Antwortkarten
   Braucht kern/buehne.js (Tafel). Ziffernfeld und Karten zählen nicht als Kinderknöpfe (G1):
   Sie sind Teil der Aufgabe.

   const E = Eingabe.neu({ x: 1300, y: 150 });       // Ziffernfeld auf der Bühne (erscheint, sobald ein Feld aktiv ist)
   const f = E.feld(box, { stellen: 3, label: "Zahl", onEingabe(wert, f) {}, onFertig(f) {}, gliedern: true });
   gliedern: ab 5 Stellen in Dreiergruppen mit Leerzeichen anzeigen (125 000)
   f.wert (Zahl oder null) · f.text · f.setze(347) · f.leere() · f.markiere("ok"|"noch"|"") · f.sperre(true)
   E.aktiviere(f) · E.naechstes() · E.felder · E.leere()
   Tastatur: Ziffern, ⌫ (Rücktaste), Enter (OK, weiter zum nächsten Feld), Tab wechselt das Feld.

   const k = Eingabe.karten(box, [12, 21, 13], { onWahl(wert, knopf) {}, text: v => String(v), groesse: 64 });
   k.markiere(wert, "ok"|"noch"|"") · k.sperre(true) · k.knoepfe
   ===================================================================== */
(function () {
  "use strict";
  const T = window.Tafel;

  function neu({ x = 1310, y = 150, buehne } = {}) {
    const S = buehne || T.S;
    const panel = T.el("div", "ziffernfeld"); panel.style.left = x + "px"; panel.style.top = y + "px"; panel.hidden = true;
    panel.setAttribute("role", "group"); panel.setAttribute("aria-label", "Ziffernfeld");
    S.appendChild(panel);
    const tasten = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "⌫", "0", "OK"];
    tasten.forEach(t => {
      const b = T.el("button", "zf-taste" + (t === "OK" ? " zf-ok" : t === "⌫" ? " zf-weg" : ""), t); b.type = "button";
      b.setAttribute("aria-label", t === "⌫" ? "Ziffer löschen" : t === "OK" ? "Fertig" : "Ziffer " + t);
      b.addEventListener("pointerdown", e => e.preventDefault());   // Fokus bleibt im Feld
      b.addEventListener("click", () => taste(t));
      panel.appendChild(b);
    });
    const E = { felder: [], aktiv: null, panel };

    function taste(t) {
      const f = E.aktiv; if (!f || f.gesperrt) return;
      if (t === "OK") { if (f.onFertig) f.onFertig(f); return E.naechstes(); }
      if (t === "⌫") f.text = f.text.slice(0, -1);
      else if (f.text.length < f.stellen) f.text = (f.text === "0" ? "" : f.text) + t;
      else if (f.stellen === 1) f.text = t;                    // einstelliges Feld: Ziffer ersetzen
      f.zeichne(); f.markiere("");
      if (f.onEingabe) f.onEingabe(f.wert, f);
    }

    E.feld = (box, { stellen = 3, label = "Zahl", onEingabe, onFertig, klein = false, gross, gliedern = false } = {}) => {
      const b = T.el("button", "e-feld" + (klein ? " klein" : "")); b.type = "button";
      if (gross) b.style.fontSize = gross + "px";
      b.setAttribute("aria-label", label);
      const f = { el: b, text: "", stellen, onEingabe, onFertig, gesperrt: false, label,
        get wert() { return f.text === "" ? null : +f.text; },
        zeichne() { b.innerHTML = f.text === "" ? '<span class="leer" aria-hidden="true"></span>' : T.esc(gliedern && f.text.length > 4 ? f.text.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : f.text); b.setAttribute("aria-label", `${label}: ${f.text || "leer"}`); },
        setze(v) { f.text = v == null ? "" : String(v); f.zeichne(); },
        leere() { f.setze(null); f.markiere(""); },
        markiere(art) { b.classList.remove("ok", "noch"); if (art) b.classList.add(art); },
        sperre(an = true) { f.gesperrt = an; b.classList.toggle("gesperrt", an); if (an && E.aktiv === f) E.aktiviere(null); },
      };
      b.addEventListener("click", () => { if (!f.gesperrt) E.aktiviere(f); });
      b.addEventListener("keydown", e => {
        if (/^[0-9]$/.test(e.key)) { e.preventDefault(); E.aktiviere(f); taste(e.key); }
        else if (e.key === "Backspace") { e.preventDefault(); E.aktiviere(f); taste("⌫"); }
        else if (e.key === "Enter") { e.preventDefault(); E.aktiviere(f); taste("OK"); }
      });
      f.zeichne(); box.appendChild(b); E.felder.push(f);
      return f;
    };
    E.aktiviere = f => {
      E.felder.forEach(x => x.el.classList.toggle("aktiv", x === f));
      E.aktiv = f; panel.hidden = !f;
      if (f) f.el.focus({ preventScroll: true });
    };
    E.naechstes = () => {
      const offen = E.felder.filter(x => !x.gesperrt && x.el.isConnected && !x.el.closest("[hidden]"));
      const i = offen.indexOf(E.aktiv), n = offen.slice(i + 1).find(x => x.text === "") || null;
      E.aktiviere(n);
    };
    E.leere = () => { E.felder.forEach(f => f.el.remove()); E.felder = []; E.aktiviere(null); };
    // Ein Tippen auf die Bühne außerhalb von Feld und Ziffernfeld schließt das Ziffernfeld
    S.addEventListener("pointerdown", e => { if (E.aktiv && !e.target.closest(".e-feld, .ziffernfeld")) E.aktiviere(null); });
    return E;
  }

  function karten(box, werte, { onWahl, text = v => String(v), groesse = 64, aria } = {}) {
    const z = T.el("div", "karten"); box.appendChild(z);
    const k = { knoepfe: [], gesperrt: false };
    werte.forEach(w => {
      const b = T.el("button", "karte", text(w)); b.type = "button"; b.style.fontSize = groesse + "px";
      if (aria) b.setAttribute("aria-label", aria(w));
      b.wert = w;
      b.addEventListener("click", () => { if (!k.gesperrt && onWahl) onWahl(w, b); });
      z.appendChild(b); k.knoepfe.push(b);
    });
    k.markiere = (w, art) => k.knoepfe.forEach(b => { if (b.wert === w || w === undefined) { b.classList.remove("ok", "noch", "gewaehlt"); if (art) b.classList.add(art); } });
    k.sperre = (an = true) => { k.gesperrt = an; z.classList.toggle("gesperrt", an); };
    k.el = z;
    return k;
  }

  window.Eingabe = { neu, karten };
})();
