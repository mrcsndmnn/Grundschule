/* =====================================================================
   W9 Team-Rennen – Tafel (Lehreransicht)
   Steckbrief: auftraege/steckbriefe/mathe-team-rennen.md
   Ansichten: einrichten → warten (QR-Code, Teams) → countdown → spiel/pause → ende
   Namen der Kinder kommen nur vom Spiel-Dienst und werden nur angezeigt
   (immer über textContent), nie gespeichert.
   ===================================================================== */
(function () {
  "use strict";
  const T = window.Tafel, Q = window.Quiz, G = window.Grafik, V = window.Verbindung;
  const S = T.buehne({ id: "team-rennen" });
  const A = document.getElementById("ansicht");
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const knopf = (text, fn, cls) => { const b = el("button", "knopf" + (cls ? " " + cls : ""), text); b.type = "button"; if (fn) b.addEventListener("click", fn); return b; };
  const teamKopf = (t, i, px = 56) => { const d = el("span", "teamname t" + i); d.innerHTML = G.symbol(t.symbol, px); d.appendChild(el("span", "tn", t.name)); return d; };

  let code = null, token = null, live = null, z = null, ansicht = null, rennen = null, motivJetzt = null;

  // ---------------- Einstellungen (nur Unterrichtsdaten, keine Namen) ----------------
  const einst = Object.assign({ klasse: 2, niveau: 1, arten: null, ziel: 30, motiv: "zufall", fehlerAn: false }, T.laden("einst", {}));
  const merkeEinst = () => T.merken("einst", einst);

  // ---------------- Lehrkraftmenü ----------------
  const menueInhalt = el("div", "lkm-spiel");
  const m = window.Menue.baue({ buehne: S, titel: "Team-Rennen", beschreibung: "Mathe-Spiel mit iPads: zwei Teams, kurze Aufgaben, ein Wettrennen an der Tafel.",
    aufgabe: [menueInhalt], hinweise: { teile: window.HINWEISE.teile }, start: "../../" });

  function baueMenue() {
    menueInhalt.innerHTML = "";
    if (!z || !code) { menueInhalt.appendChild(el("p", "lkm-klein", "Noch kein Spiel eröffnet.")); return; }
    menueInhalt.appendChild(el("p", "lkm-klein", `Spielcode ${code} · ${z.spieler ? z.spieler.length : 0} Kinder`));
    if (z.phase === "spiel" || z.phase === "pause") menueInhalt.appendChild(knopf(z.phase === "pause" ? "Weiter" : "Pause", () => aktion("pause")));
    // Motiv
    const gm = el("div", "lkm-reihe"); gm.appendChild(el("span", "glabel", "Motiv"));
    G.MOTIVE.forEach(mo => { const b = knopf(mo.name, () => aktion("einstellen", { einst: { motiv: mo.id } })); b.setAttribute("aria-pressed", z.motiv === mo.id); gm.appendChild(b); });
    menueInhalt.appendChild(gm);
    // Ziel
    const gz = el("div", "lkm-reihe"); gz.appendChild(el("span", "glabel", "Ziel"));
    gz.appendChild(knopf("−5", () => aktion("einstellen", { einst: { ziel: Math.max(5, z.ziel - 5) } })));
    gz.appendChild(el("b", "lkm-wert", String(z.ziel)));
    gz.appendChild(knopf("+5", () => aktion("einstellen", { einst: { ziel: Math.min(300, z.ziel + 5) } })));
    menueInhalt.appendChild(gz);
    if (["spiel", "pause", "countdown"].includes(z.phase)) menueInhalt.appendChild(knopf("Runde jetzt beenden", () => aktion("stopp")));
    if (z.phase !== "warten") menueInhalt.appendChild(knopf("QR-Code zeigen", () => { m.schliessen(); zeigeQrOverlay(); }));
    menueInhalt.appendChild(knopf("Spiel schließen und neu einrichten", async () => { m.schliessen(); await aktion("beenden"); schliesseSpiel(); }));
  }

  // ---------------- Verbindung ----------------
  async function aktion(name, daten = {}) {
    try { return await V.post(`/raum/${code}/lehrkraft`, Object.assign({ token, aktion: name }, daten)); }
    catch (e) { meldung(e.message); return null; }
  }
  function verbinde() {
    if (live) live.schliessen();
    live = V.live(code, token, zustand => {
      if (["beendet", "abgelaufen", "entfernt"].includes(zustand.phase)) { schliesseSpiel(zustand.phase === "abgelaufen" ? "Das Spiel war 2 Stunden ohne Aktivität und wurde gelöscht." : ""); return; }
      z = zustand; zeige();
    }, status => {
      S.classList.toggle("getrennt", status === "getrennt");
      if (status === "weg") schliesseSpiel("Das Spiel gibt es nicht mehr.");
    });
  }
  function schliesseSpiel(text = "") {
    if (live) live.schliessen(); live = null;
    if (code) V.vergiss(code, "lehrkraft");
    try { sessionStorage.removeItem("team-rennen:aktiv"); } catch (e) {}
    code = token = null; z = null; rennen = null;
    einrichten(text);
  }

  let meldTimer = null;
  function meldung(text) {
    let d = S.querySelector(".tr-meldung");
    if (!d) { d = el("div", "tr-meldung"); d.setAttribute("role", "status"); S.appendChild(d); }
    d.textContent = text; d.hidden = !text;
    clearTimeout(meldTimer); if (text) meldTimer = setTimeout(() => { d.hidden = true; }, 6000);
  }

  // ---------------- Ansicht wählen ----------------
  function zeige() {
    baueMenue();
    const soll = z.phase === "warten" ? "warten" : z.phase === "ende" ? "ende" : "spiel";
    if (soll !== ansicht || (soll === "spiel" && motivJetzt !== z.motiv)) {
      ansicht = soll; A.innerHTML = ""; A.className = "a-" + soll;
      ({ warten: baueWarten, spiel: baueSpiel, ende: baueEnde })[soll]();
    }
    ({ warten: aktualisiereWarten, spiel: aktualisiereSpiel, ende: aktualisiereEnde })[soll]();
  }

  // ---------------- 1. Einrichten ----------------
  function einrichten(text = "") {
    ansicht = "einrichten"; A.innerHTML = ""; A.className = "a-einrichten"; baueMenue();
    const kopf = el("div", "tr-titel"); kopf.innerHTML = T.symbol("fach-mathe", 80); kopf.appendChild(el("h1", "", "Team-Rennen"));
    A.appendChild(kopf);
    const form = el("div", "tr-form"); A.appendChild(form);
    const zeile = (label, inhalt) => { const r = el("div", "tr-zeile"); r.appendChild(el("div", "tr-label", label)); r.appendChild(inhalt); form.appendChild(r); return r; };
    const auswahl = (werte, aktiv, fn) => {
      const g = el("div", "tr-gruppe");
      werte.forEach(w => { const b = knopf(w.text, () => { [...g.children].forEach(x => x.setAttribute("aria-pressed", x === b)); fn(w.wert); }); b.setAttribute("aria-pressed", w.wert === aktiv); if (w.aria) b.setAttribute("aria-label", w.aria); g.appendChild(b); });
      return g;
    };
    zeile("Klasse", auswahl([1, 2, 3, 4].map(k => ({ wert: k, text: String(k), aria: "Klasse " + k })), einst.klasse, k => { einst.klasse = k; einst.arten = null; merkeEinst(); baueArten(); }));
    zeile("Niveau", auswahl([1, 2, 3].map(n => ({ wert: n, text: "●".repeat(n), aria: ["Basis", "Standard", "Experte"][n - 1] })), einst.niveau, n => { einst.niveau = n; merkeEinst(); }));
    const arten = el("div", "tr-arten"); zeile("Aufgaben", arten).classList.add("tr-hoch");
    function baueArten() {
      arten.innerHTML = "";
      const moeglich = Q.arten(einst.klasse);
      if (!einst.arten || !einst.arten.some(a => moeglich.some(x => x.id === a))) einst.arten = moeglich.slice(0, 2).map(a => a.id);
      moeglich.forEach(a => {
        const b = knopf("", () => {
          const an = einst.arten.includes(a.id);
          if (an && einst.arten.length === 1) return;          // mindestens eine Art
          einst.arten = an ? einst.arten.filter(x => x !== a.id) : einst.arten.concat(a.id);
          b.setAttribute("aria-pressed", !an); merkeEinst();
        }, "tr-art");
        b.appendChild(el("b", "", a.titel)); b.appendChild(el("small", "", a.beispiel));
        b.setAttribute("aria-pressed", einst.arten.includes(a.id));
        arten.appendChild(b);
      });
    }
    baueArten();
    const zg = el("div", "tr-gruppe"), zw = el("b", "tr-wert", String(einst.ziel));
    const setzeZiel = d => { einst.ziel = Math.max(5, Math.min(300, einst.ziel + d)); zw.textContent = einst.ziel; merkeEinst(); };
    zg.append(knopf("−5", () => setzeZiel(-5)), zw, knopf("+5", () => setzeZiel(5)), el("span", "tr-klein", "Punkte"));
    zeile("Ziel", zg);
    zeile("Motiv", auswahl([{ wert: "zufall", text: "Zufall" }].concat(G.MOTIVE.map(mo => ({ wert: mo.id, text: mo.name }))), einst.motiv, w => { einst.motiv = w; merkeEinst(); }));
    const fs = T.schalter("Fehlerübersicht nach der Runde", einst.fehlerAn, v => { einst.fehlerAn = v; merkeEinst(); });
    zeile("Auswertung", fs);
    const fehlerText = el("div", "tr-fehler", text); A.appendChild(fehlerText);
    const los = knopf("Spiel eröffnen", async () => {
      los.disabled = true; fehlerText.textContent = "";
      try {
        const e = Object.assign({}, einst); if (e.motiv === "zufall") delete e.motiv;
        const r = await V.post("/raum", { einst: e });
        code = r.code; token = r.token;
        V.merke(code, "lehrkraft", token);
        try { sessionStorage.setItem("team-rennen:aktiv", code); } catch (x) {}
        verbinde();
      } catch (x) {
        fehlerText.textContent = x.status === 0 || x.status === 404 ? "Der Spiel-Dienst ist nicht erreichbar. Die Einrichtung steht in spiel/dienst/LIESMICH.md." : x.message;
        los.disabled = false;
      }
    }, "haupt tr-los");
    A.appendChild(los);
  }

  // ---------------- 2. Warten: QR-Code und Teams ----------------
  const kindLink = () => V.WURZEL + "s/?r=" + code;
  function qrBlock(px) {
    const d = el("div", "tr-qr");
    d.appendChild(window.Paket.qr(kindLink(), px));
    const c = el("div", "tr-code"); c.appendChild(el("span", "", "Code ")); c.appendChild(el("b", "", code)); d.appendChild(c);
    d.appendChild(el("div", "tr-link", kindLink().replace(/^https?:\/\//, "").replace(/\?r=\d+$/, "")));
    return d;
  }
  let teamsBox, kopfZahl, knoepfe;
  function baueWarten() {
    A.appendChild(qrBlock(360));
    const r = el("div", "tr-rechts"); A.appendChild(r);
    kopfZahl = el("h2", "tr-zahl"); r.appendChild(kopfZahl);
    teamsBox = el("div", "tr-teams"); r.appendChild(teamsBox);
    knoepfe = el("div", "tr-knoepfe"); A.appendChild(knoepfe);
  }
  let entfernenId = null, entfernenTimer = null;
  function chip(s) {
    const c = el("div", "tr-chip" + (s.verbunden ? "" : " weg")); c.dataset.id = s.id;
    const n = el("button", "tr-name", s.name); n.type = "button"; n.title = "Ins andere Team"; c.appendChild(n);
    const x = el("button", "tr-x" + (entfernenId === s.id ? " sicher" : ""), entfernenId === s.id ? "Entfernen?" : "×"); x.type = "button";
    x.setAttribute("aria-label", "Kind entfernen");
    x.addEventListener("click", () => {
      if (entfernenId === s.id) { entfernenId = null; aktion("entfernen", { id: s.id }); return; }
      entfernenId = s.id; clearTimeout(entfernenTimer); entfernenTimer = setTimeout(() => { entfernenId = null; if (z) zeige(); }, 3000); zeige();
    });
    c.appendChild(x);
    ziehbar(n, s);
    return c;
  }
  // Antippen: ins andere Team. Ziehen: in die Spalte, über der losgelassen wird.
  function ziehbar(n, s) {
    n.addEventListener("pointerdown", e => {
      if (!z.teamsGebildet) return;
      const x0 = e.clientX, y0 = e.clientY; let bewegt = false;
      n.setPointerCapture(e.pointerId);
      const zieh = ev => { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) > 12) { bewegt = true; n.parentNode.classList.add("zieht"); markiere(ev); } };
      const markiere = ev => { const sp = spalteUnter(ev); teamsBox.querySelectorAll(".tr-spalte").forEach(x => x.classList.toggle("ziel", x === sp)); };
      const los = ev => {
        n.removeEventListener("pointermove", zieh); n.removeEventListener("pointerup", los); n.removeEventListener("pointercancel", los);
        n.parentNode && n.parentNode.classList.remove("zieht"); teamsBox.querySelectorAll(".tr-spalte").forEach(x => x.classList.remove("ziel"));
        if (ev.type === "pointercancel") return;
        const sp = bewegt ? spalteUnter(ev) : null;
        const ziel = bewegt ? (sp ? +sp.dataset.team : s.team) : 1 - s.team;
        if (ziel !== s.team) aktion("verschieben", { id: s.id, team: ziel });
      };
      n.addEventListener("pointermove", zieh); n.addEventListener("pointerup", los); n.addEventListener("pointercancel", los);
    });
  }
  const spalteUnter = ev => { const hit = document.elementFromPoint(ev.clientX, ev.clientY); return hit && hit.closest(".tr-spalte"); };

  function aktualisiereWarten() {
    const sp = z.spieler || [];
    kopfZahl.textContent = sp.length === 1 ? "1 Kind ist da" : `${sp.length} Kinder sind da`;
    teamsBox.innerHTML = "";
    if (!z.teamsGebildet) {
      const l = el("div", "tr-alle"); sp.forEach(s => l.appendChild(chip(s)));
      if (!sp.length) l.appendChild(el("p", "tr-leer", "Scannt den QR-Code mit dem iPad."));
      teamsBox.appendChild(l);
    } else {
      z.teams.forEach((t, i) => {
        const c = el("div", "tr-spalte t" + i + "bg"); c.dataset.team = i;
        const h = el("div", "tr-spaltenkopf"); h.appendChild(teamKopf(t, i, 48)); h.appendChild(el("span", "tr-anzahl", String(sp.filter(s => s.team === i).length))); c.appendChild(h);
        const l = el("div", "tr-liste"); sp.filter(s => s.team === i).forEach(s => l.appendChild(chip(s))); c.appendChild(l);
        teamsBox.appendChild(c);
      });
    }
    knoepfe.innerHTML = "";
    if (z.teamsGebildet) knoepfe.appendChild(knopf("Neu mischen", () => aktion("teamsBilden")));
    else knoepfe.appendChild(knopf("Teams bilden", () => aktion("teamsBilden"), sp.length >= 2 ? "haupt" : ""));
    const los = knopf("Los!", () => aktion("start"), z.teamsGebildet ? "haupt" : "");
    los.disabled = sp.length < 2; knoepfe.appendChild(los);
  }

  // ---------------- 3. Spiel: Wettrennen ----------------
  let kopfTeams, pauseEl, countEl, countTimer;
  function baueSpiel() {
    motivJetzt = z.motiv;
    kopfTeams = el("div", "tr-kopf " + (["auto", "laeuferin"].includes(z.motiv) ? "quer" : "hoch")); A.appendChild(kopfTeams);
    const box = el("div", "tr-bahn"); A.appendChild(box);
    rennen = G.rennen(box, z.motiv, z.teams);
    A.appendChild(el("div", "tr-ecke", `Mitspielen: Code ${code}`));
    pauseEl = el("div", "tr-overlay", "Pause"); pauseEl.hidden = true; A.appendChild(pauseEl);
    countEl = el("div", "tr-overlay tr-count"); countEl.hidden = true; A.appendChild(countEl);
  }
  function aktualisiereSpiel() {
    kopfTeams.innerHTML = "";
    z.teams.forEach((t, i) => {
      const b = el("div", "tr-team t" + i);
      b.appendChild(teamKopf(t, i, 64));
      const p = el("div", "tr-punkte"); p.appendChild(el("b", "", String(t.punkte))); p.appendChild(el("span", "", ` von ${z.ziel}`)); b.appendChild(p);
      kopfTeams.appendChild(b);
    });
    rennen.setze(z.teams[0].punkte, z.teams[1].punkte, z.ziel);
    pauseEl.hidden = z.phase !== "pause";
    clearInterval(countTimer);
    countEl.hidden = z.phase !== "countdown";
    if (z.phase === "countdown") {
      const ende = Date.now() + z.countdownMs;
      const tick = () => { const r = Math.ceil((ende - Date.now()) / 1000); countEl.textContent = r > 0 ? String(r) : "Los!"; if (r <= 0) clearInterval(countTimer); };
      tick(); countTimer = setInterval(tick, 200);
    }
  }

  // ---------------- 4. Ende ----------------
  let endeBox;
  function baueEnde() {
    const box = el("div", "tr-bahn gedimmt"); A.appendChild(box);
    G.rennen(box, z.motiv, z.teams).setze(z.teams[0].punkte, z.teams[1].punkte, z.ziel);
    endeBox = el("div", "tr-ende"); A.appendChild(endeBox);
  }
  function aktualisiereEnde() {
    endeBox.innerHTML = "";
    const k = el("div", "tr-sieger");
    if (z.sieger === 0 || z.sieger === 1) {
      const t = z.teams[z.sieger];
      const sy = el("div", "tr-siegersymbol t" + z.sieger); sy.innerHTML = G.symbol(t.symbol, 200); k.appendChild(sy);
      k.appendChild(el("h2", "", `${t.name} gewinnt!`));
    } else k.appendChild(el("h2", "", "Unentschieden!"));
    k.appendChild(el("p", "tr-stand", z.teams.map(t => `${t.name}: ${t.punkte}`).join("   ·   ")));
    endeBox.appendChild(k);
    const kn = el("div", "tr-knoepfe");
    if (z.fehler) kn.appendChild(knopf("Häufige Fehler", zeigeFehler));
    kn.appendChild(knopf("Teams ändern", () => aktion("neueRunde")));
    kn.appendChild(knopf("Neue Runde", async () => { if (await aktion("neueRunde")) aktion("start"); }, "haupt"));
    endeBox.appendChild(kn);
  }

  // Fehlerübersicht (nur wenn eingeschaltet): Fehlerarten ohne Namen, dazu ein Denk-Anlass mit Figur
  function zeigeFehler() {
    const o = el("div", "tr-fehlerblatt"); A.appendChild(o);
    const zu = knopf("Schließen", () => o.remove(), "tr-zu"); o.appendChild(zu);
    o.appendChild(el("h2", "", "Häufige Fehler"));
    const f = z.fehler || [];
    if (!f.length) { o.appendChild(el("p", "", "In dieser Runde gab es keine falschen Antworten.")); return; }
    const l = el("ol", "tr-fliste");
    f.slice(0, 6).forEach(x => { const li = el("li"); li.appendChild(el("b", "", x.fehler)); li.appendChild(el("span", "", ` · ${x.art} · ${x.n}-mal`)); l.appendChild(li); });
    o.appendChild(l);
    const b = f[0].beispiel;
    if (b) {
      const d = el("div", "tr-denk");
      const fig = el("div", "tr-fig"); fig.innerHTML = T.figur("lina", "denkt", 230); d.appendChild(fig);
      const r = el("div", "tr-denkinhalt");
      if (b.hilfe) r.appendChild(el("div", "tr-hilfe", b.hilfe));
      if (b.frage) r.appendChild(el("div", "tr-frage", b.frage));
      if (b.bild) { const bb = el("div", "aufgabenbild"); r.appendChild(bb); window.AufgabenBild.zeige(bb, b.bild); }
      r.appendChild(el("p", "tr-sagt", `Lina hat ${b.falsch} getippt.`));
      r.appendChild(el("p", "tr-frage-klasse", "Wie kann das passieren?"));
      d.appendChild(r); o.appendChild(d);
    }
  }

  // QR-Code während des Spiels (Nachzügler)
  function zeigeQrOverlay() {
    const o = el("div", "tr-qr-overlay"); o.appendChild(qrBlock(420));
    o.appendChild(knopf("Schließen", () => o.remove(), "tr-zu")); A.appendChild(o);
  }

  // ---------------- Start ----------------
  (async () => {
    await V.start();
    let alt = null; try { alt = sessionStorage.getItem("team-rennen:aktiv"); } catch (e) {}
    const altToken = alt && V.hole(alt, "lehrkraft");
    if (alt && altToken) {
      try {
        const p = await V.post(`/raum/${alt}/pruefen`, { token: altToken });
        if (p.rolle === "lehrkraft") { code = alt; token = altToken; verbinde(); return; }
      } catch (e) {}
      V.vergiss(alt, "lehrkraft");
    }
    einrichten();
  })();
})();
