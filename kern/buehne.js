/* =====================================================================
   Bühne – gemeinsamer Kern aller Tafelbilder
   Übernommen aus mrcsndmnn/tafelbilder (mathe/zahlenraum-1000/gemeinsam/tafel.js),
   aufgeteilt: Zahlen-Darstellungen liegen in kern/darstellungen/, Speicher und Zufall
   in kern/speicher.js und kern/zufall.js.

   Reihenfolge der Skripte in einer Tafelbild-Seite:
     kern/runde/runde-client.js · kern/speicher.js · kern/zufall.js · kern/klasse.js · kern/menue.js · kern/buehne.js
     · gebrauchte Darstellungen (kern/darstellungen/…)

   const T = Tafel, S = T.buehne({ id: "zahlenstrahl-wo-wohnt" });
   T.kopf({ titel, beschreibung, onNeu, onLoesung, extra: [...], hilfen: [...], klasse: K })   → Lehrkraftmenü
                                                    (K aus kern/klasse.js: Bereiche „Klasse“ und „Niveau“)
   T.auftrag("Zeige die Zahl.", "auftrag-legen")    Arbeitsauftrag mit Symbol (G10)
   T.kinderknoepfe(k1, k2, k3)                      unten rechts (G1, G7)
   T.rueck(y)  → Rückmeldung unter der Aufgabe;  T.melde(el, "ok"|"noch"|"", text)
   T.runde({ id, neu(niveau, ausschliessen) }) / T.fertig(ohneFehler)   Übungsrunde
   ===================================================================== */
(function () {
  "use strict";
  // Fach aus dem Pfad (für die Fachfarbe im Buntstift-Rahmen, kern/buntstift.css)
  const fachPfad = location.pathname.match(/\/(mathe|deutsch|sachunterricht|englisch)\//);
  if (fachPfad) document.documentElement.dataset.fach = fachPfad[1];
  const T = {};
  // Wurzel der Seite (Ordner über kern/), für Symbole und Links aus jeder Ordnertiefe
  T.WURZEL = (document.currentScript && document.currentScript.src || "").replace(/kern\/buehne\.js.*$/, "");

  // ---------------- Hilfsfunktionen ----------------
  T.el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  T.esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const Z = window.Zufall;
  T.zufall = (a, b) => Z.zahl(a, b);
  T.wahl = l => Z.wahl(l);
  T.mischen = l => Z.mischen(l);
  T.lob = () => T.wahl(["Super!", "Genau!", "Klasse!", "Richtig!"]);
  T.NOCH = "Noch nicht. Schau noch einmal genau.";

  // Speicher je Tafelbild (Präfix aus T.buehne({ id }))
  let sp = window.Speicher.bereich("tafel");
  T.laden = (k, std) => sp.laden(k, std);
  T.merken = (k, v) => sp.merken(k, v);

  // Animationen: abschaltbar (prefers-reduced-motion), werden beim Verlassen abgebrochen
  T.bewegt = !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const timer = new Set();
  T.nach = (ms, fn) => { const id = setTimeout(() => { timer.delete(id); fn(); }, T.bewegt ? ms : 0); timer.add(id); return id; };
  T.warte = ms => new Promise(res => T.nach(ms, res));
  T.stop = () => { timer.forEach(clearTimeout); timer.clear(); T.lauf = (T.lauf || 0) + 1; };
  addEventListener("pagehide", T.stop);

  // ---------------- Bühne 1600 × 900, skaliert auf jede Tafel ----------------
  T.buehne = (opt = {}) => {
    if (opt.id) sp = window.Speicher.bereich(opt.id);
    const fit = document.getElementById("fit"), S = document.getElementById("stage");
    const resize = () => {
      const r = fit.getBoundingClientRect();
      const scale = Math.min(r.width / 1600, r.height / 900);
      S.style.transform = `scale(${scale})`;
      S.style.left = (r.width - 1600 * scale) / 2 + "px";
      S.style.top = (r.height - 900 * scale) / 2 + "px";
    };
    addEventListener("resize", resize); resize();
    T.S = S;
    return S;
  };
  T.blk = (x, y, w, h, cls) => {
    const d = T.el("div", "blk" + (cls ? " " + cls : ""));
    d.style.left = x + "px"; d.style.top = y + "px";
    if (w) d.style.width = w + "px"; if (h) d.style.height = h + "px";
    T.S.appendChild(d); return d;
  };

  // ---------------- Knöpfe ----------------
  T.knopf = (text, onClick, cls) => {
    const b = T.el("button", "knopf" + (cls ? " " + cls : ""), text); b.type = "button";
    if (onClick) b.addEventListener("click", onClick); return b;
  };
  T.schalter = (text, an, onChange) => {
    const b = T.knopf(`<span class="box" aria-hidden="true"></span>${text}`);
    b.setAttribute("aria-pressed", !!an);
    b.addEventListener("click", () => { const v = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", v); onChange(v); });
    return b;
  };
  // Gruppe sich ausschließender Knöpfe; key = Name zum Merken (optional)
  T.gruppe = (label, optionen, aktiv, onChange, key) => {
    if (key) aktiv = T.laden(key, aktiv);
    if (!optionen.some(o => o.wert === aktiv)) aktiv = optionen[0].wert;
    const g = T.el("div", "gruppe"); g.setAttribute("role", "group");
    if (label) { g.appendChild(T.el("span", "glabel", label)); g.setAttribute("aria-label", label); }
    const knoepfe = optionen.map(o => {
      const b = T.knopf(o.text); if (o.aria) b.setAttribute("aria-label", o.aria);
      b.setAttribute("aria-pressed", o.wert === aktiv);
      b.addEventListener("click", () => { setze(o.wert); onChange(o.wert); });
      g.appendChild(b); return b;
    });
    const setze = w => { knoepfe.forEach((b, i) => b.setAttribute("aria-pressed", optionen[i].wert === w)); g.wert = w; if (key) T.merken(key, w); };
    g.wert = aktiv; g.setze = setze;
    return g;
  };
  // Niveau 1–3 (Basis, Standard, Experte) für Seiten ohne Klassenstufen-System (sonst T.kopf({ klasse: K })).
  T.niveaus = (onChange, key = "niveau") => T.gruppe("Niveau", [1, 2, 3].map(i => ({ wert: i, text: "●".repeat(i), aria: ["Basis", "Standard", "Experte"][i - 1] })), 1, onChange, key);

  // Menübereiche „Klasse“ und „Niveau“ aus dem Klassenstufen-System (kern/klasse.js).
  // Ein Wechsel ruft K.setze; das Tafelbild reagiert über K.wechsel(fn) mit einer neuen Aufgabe.
  const klassenBereiche = (m, K) => {
    const kurz = T.el("p", "lkm-klasse-kurz");
    const zeigeKurz = () => { const t = K.kurz(K.klasse); kurz.textContent = t ? `Klasse ${K.klasse}: ${t}` : ""; kurz.hidden = !t; };
    const gK = T.gruppe("", K.klassen.map(k => ({ wert: k, text: String(k), aria: "Klasse " + k })), K.klasse, v => K.setze({ klasse: v }));
    gK.classList.add("lkm-klassen"); gK.setAttribute("aria-label", "Klasse");
    if (K.klassen.length > 1) m.klasse(gK, kurz); else m.klasse(kurz);
    let gN = null;
    if (K.niveaus.length > 1) {
      gN = T.gruppe("", K.niveaus.map(n => ({ wert: n, text: "●".repeat(n), aria: K.niveauName(n) })), K.niveau, v => K.setze({ niveau: v }));
      gN.setAttribute("aria-label", "Niveau"); m.niveau(gN);
    }
    zeigeKurz();
    K.wechsel(() => { gK.setze(K.klasse); if (gN) gN.setze(K.niveau); zeigeKurz(); });
  };

  // ---------------- Lehrkraftmenü (GESTALTUNG.md, G1) ----------------
  // Kein Titel und keine Leisten auf der Bühne: Einstellungen, Hilfen und Steuerung liegen in der Schublade.
  // Hilfen stehen beim Laden immer auf aus (G6).
  T.kopf = ({ titel, beschreibung = "", onNeu, onLoesung, onZuruecksetzen, extra = [], hilfen = [], onHilfen, onFarben,
    farben = true, farbenText = "Stellenwertfarben", satzmuster = true, start = "../", klasse = null }) => {
    T.S.classList.remove("farben"); T.S.classList.add("hilfen-aus", "ruhig");
    const m = window.Menue.baue({ buehne: T.S, titel, beschreibung, aufgabe: extra,
      steuerung: { neu: onNeu ? () => { T.stop(); onNeu(); } : null, loesung: onLoesung || null, zuruecksetzen: onZuruecksetzen || null },
      hinweise: window.HINWEISE ? { teile: window.HINWEISE.teile } : null, start });
    const sch = [];
    if (farben) sch.push(T.schalter(farbenText, false, v => { T.S.classList.toggle("farben", v); if (onFarben) onFarben(v); }));
    if (satzmuster) sch.push(T.schalter("Satzmuster", false, v => { T.S.classList.toggle("hilfen-aus", !v); if (onHilfen) onHilfen(v); }));
    m.hilfe(...sch, ...hilfen);
    m.farbenSchalter = farben ? sch[0] : null; m.satzSchalter = satzmuster ? sch[farben ? 1 : 0] : null;
    if (klasse) klassenBereiche(m, klasse);
    T.menue = m; return m;
  };
  T.hilfen = () => !T.S.classList.contains("hilfen-aus");

  // ---------------- Arbeitsauftrag mit Symbol (G10) ----------------
  // Symbole: kern/symbole/<id>.webp aus Bilderbogen 2 (auftrag-*, sozial-*, regel-*, strategie-*, fach-*, tag-*),
  // Liste in GESTALTUNG.md. Das Bild ist Schmuck; der Auftrag steht als Text daneben.
  T.symbol = (id, groesse = 72) =>
    `<img class="symbol" src="${T.WURZEL}kern/symbole/${id}.webp" width="${groesse}" height="${groesse}" alt="" draggable="false">`;
  T.auftrag = (text, symbol) => {
    let a = T.S.querySelector(":scope > .auftrag-zeile");
    if (!a) { a = T.el("div", "auftrag-zeile"); a.setAttribute("aria-live", "polite"); T.S.appendChild(a); }
    a.innerHTML = (symbol ? T.symbol(symbol) : "") + `<span>${text}</span>`;
    return a;
  };

  // ---------------- Denk-Anlass mit Figur (G11) ----------------
  // Eine Figur (Mia, Ben, Emre, Lina aus kern/figuren/) sagt etwas, darunter die Frage an die Klasse.
  // Beim Laden ausgeblendet; im Menü unter „Steuerung“ ein- und ausblenden.
  //   const d = T.denkanlass({ figur: "mia", pose: "denkt", sagt: "Ich habe nicht gezählt.", frage: "Wie geht das?" });
  //   d.setze({ … }) · d.zeige(true|false)
  T.FIGUREN = { mia: "Mia", ben: "Ben", emre: "Emre", lina: "Lina" };
  T.figur = (figur, pose = "", hoehe = 200) =>
    `<img class="figur" src="${T.WURZEL}kern/figuren/${figur}${pose ? "-" + pose : ""}.webp" height="${hoehe}" alt="" draggable="false">`;
  T.denkanlass = (inhalt = {}) => {
    const d = T.el("div", "denkanlass mit-figur"); d.hidden = true; d.setAttribute("aria-live", "polite"); T.S.appendChild(d);
    let kn = null;
    const obj = {
      el: d,
      setze({ figur = "mia", pose = "denkt", sagt = "", frage = "" } = {}) {
        d.innerHTML = T.figur(figur, pose, 210) +
          `<div class="sprechblase"><span class="wer">${T.esc(T.FIGUREN[figur] || "")}</span>${sagt ? `<p class="sagt">${sagt}</p>` : ""}${frage ? `<p class="frage">${frage}</p>` : ""}</div>`;
        d.setAttribute("aria-label", `${T.FIGUREN[figur] || ""} sagt: ${d.textContent}`);
      },
      zeige(an) { d.hidden = !an; if (kn) kn.textContent = an ? "Denk-Anlass ausblenden" : "Denk-Anlass zeigen"; },
      get sichtbar() { return !d.hidden; },
    };
    obj.setze(inhalt);
    if (T.menue) kn = T.menue.steuer("Denk-Anlass zeigen", () => obj.zeige(d.hidden));
    return obj;
  };

  // ---------------- Kinderknöpfe unten rechts (G1, G7) ----------------
  T.kinderknoepfe = (...kn) => {
    const d = T.el("div", "kinderknoepfe"); kn.filter(Boolean).forEach(k => { k.classList.add("kind"); d.appendChild(k); });
    T.S.appendChild(d); return d;
  };

  // ---------------- Rückmeldung unter der Aufgabe ----------------
  T.rueck = (y = 700) => { const r = T.el("div", "rueck"); r.style.top = y + "px"; r.setAttribute("aria-live", "polite"); T.S.appendChild(r); return r; };
  T.streifen = (box, cls) => { const s = T.el("div", "streifen" + (cls ? " " + cls : "")); s.setAttribute("aria-live", "polite"); box.appendChild(s); return s; };
  T.melde = (el, art, text) => {
    el.classList.remove("ok", "noch", "grau", "muster", "hilfe");
    if (art) art.split(" ").forEach(a => el.classList.add(a));
    el.innerHTML = Array.isArray(text) ? text.map(t => `<p>${t}</p>`).join("") : text;
    if (art && art.split(" ").includes("noch") && T.bewegt) { el.classList.remove("wackelt"); void el.offsetWidth; el.classList.add("wackelt"); }
  };

  // ---------------- Übungsrunde ----------------
  // Im Rundenmodus (iframe mit ?modus=runde) meldet sich das Tafelbild beim Rahmen an.
  // neu(niveau, ausschliessen) zeigt genau eine Aufgabe und darf eine Aufgaben-ID zurückgeben.
  T.runde = ({ id, oben = 0, neu, hilfe }) => {
    if (!window.Runde || !Runde.aktiv) return false;
    let nr = 0;
    Runde.verbinde({ id, oben,
      neueAufgabe(n, aus) { const aid = neu(n, aus || []); Runde.gestartet(aid != null ? aid : `${id}-${++nr}`); },
      hilfe(an) { T.S.classList.toggle("hilfen-aus", !an); if (hilfe) hilfe(an); } });
    return true;
  };
  T.fertig = ohneFehler => { if (window.Runde) Runde.fertig({ ohneFehler }); };

  window.Tafel = T;
})();
