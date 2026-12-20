/* =====================================================================
   W9 Team-Rennen – iPad des Kindes
   Beitreten (Code aus dem QR-Link ?r=…, Name), warten, Aufgaben lösen,
   Siegerbild. Nach einer falschen Antwort: richtige Karte zeigen, 2 Sekunden Pause.
   Namen und Teamnamen werden nur über textContent gesetzt.
   ===================================================================== */
(function () {
  "use strict";
  const V = window.Verbindung, G = window.Grafik;
  const app = document.getElementById("app"), leiste = document.getElementById("leiste");
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const leer = () => { app.innerHTML = ""; };

  let code = (new URLSearchParams(location.search).get("r") || "").replace(/\D/g, "").slice(0, 4);
  let token = null, live = null, z = null, ansicht = null;
  let aufgabe = null, sperre = false, holt = false, rueckTimer = null;

  // ---------------- Beitreten ----------------
  function beitreten(hinweis = "") {
    ansicht = "beitreten"; leer(); leiste.hidden = true;
    const f = el("form"); f.setAttribute("autocomplete", "off");
    f.appendChild(el("h1", "", "Team-Rennen"));
    let codeFeld = null;
    if (!/^\d{4}$/.test(code)) {
      f.appendChild(el("label", "", "Spielcode")); codeFeld = el("input", "feld code");
      codeFeld.inputMode = "numeric"; codeFeld.maxLength = 4; codeFeld.setAttribute("aria-label", "Spielcode"); f.appendChild(codeFeld);
    }
    f.appendChild(el("label", "", "Dein Name"));
    const name = el("input", "feld"); name.maxLength = 12; name.setAttribute("aria-label", "Dein Name"); name.autocapitalize = "words"; name.spellcheck = false; f.appendChild(name);
    const h = el("div", "hinweis", hinweis); f.appendChild(h);
    const b = el("button", "knopf", "Mitspielen"); b.type = "submit"; f.appendChild(b);
    f.addEventListener("submit", async e => {
      e.preventDefault();
      if (codeFeld) code = codeFeld.value.replace(/\D/g, "");
      if (!/^\d{4}$/.test(code)) { h.textContent = "Der Spielcode hat 4 Ziffern."; return; }
      if (!name.value.trim()) { h.textContent = "Bitte schreibe deinen Namen."; return; }
      b.disabled = true;
      try {
        const r = await V.post(`/raum/${code}/beitreten`, { name: name.value });
        token = r.token; V.merke(code, "kind", token);
        verbinde();
      } catch (x) {
        h.textContent = x.status === 404 ? "Dieses Spiel gibt es nicht. Schau noch einmal auf den Code." : x.message;
        if (codeFeld) code = ""; b.disabled = false;
      }
    });
    app.appendChild(f);
    (codeFeld || name).focus();
  }

  function verbinde() {
    if (live) live.schliessen();
    live = V.live(code, token, zustand => { z = zustand; zeige(); }, status => {
      document.body.classList.toggle("getrennt", status === "getrennt");
      if (status === "weg") ende("Das Spiel ist beendet.");
    }, { abfrageMs: 1500 });
  }
  function ende(text) {
    if (live) live.schliessen(); live = null;
    V.vergiss(code, "kind"); token = null; aufgabe = null;
    ansicht = "aus"; leer(); leiste.hidden = true;
    app.appendChild(el("h1", "", text));
    const b = el("button", "knopf", "Neu mitspielen"); b.type = "button";
    b.addEventListener("click", () => beitreten()); app.appendChild(b);
  }

  // ---------------- Ansichten ----------------
  function teamLeiste() {
    const i = z.ich && z.ich.team;
    if (i !== 0 && i !== 1) { leiste.hidden = true; return; }
    const t = z.teams[i];
    leiste.hidden = false; leiste.className = "t" + i; leiste.innerHTML = "";
    const n = el("span", "teamname t" + i); n.innerHTML = G.symbol(t.symbol, 40); n.appendChild(el("span", "tn", t.name)); leiste.appendChild(n);
    leiste.appendChild(el("span", "pk", `${t.punkte} von ${z.ziel}`));
  }

  function zeige() {
    if (["beendet", "abgelaufen"].includes(z.phase)) return ende("Das Spiel ist beendet.");
    if (z.phase === "entfernt") return ende("Du bist nicht mehr im Spiel.");
    teamLeiste();
    if (z.phase === "spiel") {
      if (ansicht !== "spiel") { ansicht = "spiel"; aufgabe = null; leer(); holeAufgabe(); }
      return;
    }
    if (z.phase === "countdown") {
      if (ansicht !== "countdown") {
        ansicht = "countdown"; leer();
        const zahl = el("div", "zahlgross"); app.appendChild(zahl);
        const endeZeit = Date.now() + z.countdownMs;
        const tick = () => { if (ansicht !== "countdown") return; const r = Math.ceil((endeZeit - Date.now()) / 1000); zahl.textContent = r > 0 ? String(r) : "Los!"; if (r > 0) setTimeout(tick, 200); };
        tick();
      }
      return;
    }
    if (z.phase === "pause") { ansicht = "pause"; leer(); app.appendChild(el("h1", "", "Pause")); app.appendChild(el("p", "gross", "Gleich geht es weiter.")); return; }
    if (z.phase === "ende") { siegerbild(); return; }
    // warten
    ansicht = "warten"; leer();
    app.appendChild(el("h1", "", `Hallo ${z.ich.name}!`));
    const i = z.ich.team;
    if (i === 0 || i === 1) {
      const t = z.teams[i], d = el("div", "teamgross");
      const n = el("span", "teamname t" + i); n.innerHTML = G.symbol(t.symbol, 180); d.appendChild(n);
      d.appendChild(el("p", "gross", `Du bist im ${t.name}.`));
      app.appendChild(d);
      app.appendChild(el("p", "gross", "Gleich geht es los."));
    } else app.appendChild(el("p", "gross", "Warte, bis die Teams fertig sind."));
  }

  function siegerbild() {
    ansicht = "ende"; leer(); clearTimeout(rueckTimer);
    const s = z.sieger;
    if (s === 0 || s === 1) {
      const t = z.teams[s], d = el("div", "teamgross sieg");
      const n = el("span", "teamname t" + s); n.innerHTML = G.symbol(t.symbol, 220); d.appendChild(n);
      d.appendChild(el("h1", "", `${t.name} gewinnt!`));
      app.appendChild(d);
      if (z.ich.team === s) app.appendChild(el("p", "gross", "Dein Team hat gewonnen!"));
      else app.appendChild(el("p", "gross", "Gut gekämpft!"));
    } else { app.appendChild(el("h1", "", "Unentschieden!")); }
  }

  // ---------------- Aufgaben ----------------
  async function holeAufgabe() {
    if (holt) return; holt = true;
    try {
      const r = await V.post(`/raum/${code}/aufgabe`, { token });
      if (r.aufgabe && ansicht === "spiel") { if (r.sperreMs) await warte(r.sperreMs); zeigeAufgabe(r.aufgabe); }
    } catch (x) { if (x.status === 403) ende("Du bist nicht mehr im Spiel."); else setTimeout(() => { if (ansicht === "spiel" && !aufgabe) holeAufgabe(); }, 2000); }
    holt = false;
  }
  const warte = ms => new Promise(r => setTimeout(r, ms));

  function zeigeAufgabe(a) {
    if (ansicht !== "spiel") return;
    aufgabe = a; sperre = false; leer();
    if (a.hilfe) app.appendChild(el("div", "hilfe", a.hilfe));
    if (a.bild) { const b = el("div", "aufgabenbild"); app.appendChild(b); window.AufgabenBild.zeige(b, a.bild); }
    if (a.frage) app.appendChild(el("div", "frage" + (a.frage.length > 18 ? " lang" : ""), a.frage));
    const k = el("div", "karten");
    a.antworten.forEach((t, i) => {
      const b = el("button", "karte", t); b.type = "button";
      b.addEventListener("click", () => antworte(i, b, k));
      k.appendChild(b);
    });
    app.appendChild(k);
    app.appendChild(el("div", "rueck"));
  }

  async function antworte(i, b, k) {
    if (sperre || !aufgabe) return;
    sperre = true;
    [...k.children].forEach(x => { x.disabled = true; });
    let r;
    try { r = await V.post(`/raum/${code}/antwort`, { token, id: aufgabe.id, wahl: i }); }
    catch (x) { sperre = false; [...k.children].forEach(y => { y.disabled = false; }); return; }
    if (r.phase && r.phase !== "spiel" && !("richtig" in r)) return;         // Spiel vorbei oder Pause
    if (r.gesperrt) { await warte(r.sperreMs); sperre = false; [...k.children].forEach(y => { y.disabled = false; }); return; }
    if (r.veraltet) { zeigeAufgabe(r.aufgabe); return; }
    const rueck = app.querySelector(".rueck");
    if (ansicht !== "spiel" || !rueck) return;                               // inzwischen Ende oder Pause
    if (r.richtig) {
      b.classList.add("gewaehlt-ok"); rueck.className = "rueck ok"; rueck.textContent = "Richtig!";
      rueckTimer = setTimeout(() => { if (r.aufgabe) zeigeAufgabe(r.aufgabe); }, 600);
    } else {
      b.classList.add("gewaehlt-noch"); k.children[r.loesung].classList.add("loesung");
      rueck.className = "rueck noch"; rueck.textContent = "Noch nicht.";
      const balken = el("div", "balken"), innen = el("i"); balken.appendChild(innen); app.appendChild(balken);
      requestAnimationFrame(() => requestAnimationFrame(() => { innen.style.transition = `transform ${r.sperreMs}ms linear`; innen.style.transform = "scaleX(0)"; }));
      rueckTimer = setTimeout(() => { if (r.aufgabe) zeigeAufgabe(r.aufgabe); }, r.sperreMs);
    }
  }

  // ---------------- Start ----------------
  (async () => {
    await V.start();
    const alt = /^\d{4}$/.test(code) && V.hole(code, "kind");
    if (alt) {
      try { const p = await V.post(`/raum/${code}/pruefen`, { token: alt }); if (p.rolle === "kind") { token = alt; verbinde(); return; } } catch (e) {}
      V.vergiss(code, "kind");
    }
    beitreten();
  })();
})();
