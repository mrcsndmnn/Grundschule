/* =====================================================================
   Verbindung zum Spiel-Dienst (W9 Team-Rennen) – für Tafel und iPads
   Adresse aus einstellungen/spiel.json („dienst“). Live-Stand über
   Server-Sent Events, alles andere über kurze POST-Anfragen.

   const V = await Verbindung.start();           → liest die Adresse
   V.post("/raum", { einst })                     → Antwort als Objekt (wirft bei Fehler: e.status, e.message)
   V.live(code, token, onZustand, onStatus, { abfrageMs }) → { schliessen() }  onStatus("verbunden" | "getrennt" | "weg")
   (fällt auf regelmäßiges Abfragen zurück, wenn der Webserver die Live-Verbindung puffert)
   Der Spielerkennung (token) steht nur in sessionStorage, nie ein Name.
   ===================================================================== */
(function () {
  "use strict";
  const WURZEL = (document.currentScript && document.currentScript.src || "").replace(/kern\/spiel\/verbindung\.js.*$/, "");
  const V = { WURZEL };

  V.start = async () => {
    let dienst = "/spiel-dienst";
    try { const r = await fetch(WURZEL + "einstellungen/spiel.json", { cache: "no-store" }); if (r.ok) dienst = (await r.json()).dienst || dienst; } catch (e) {}
    V.basis = /^https?:\/\//.test(dienst) ? dienst.replace(/\/+$/, "") : location.origin + "/" + dienst.replace(/^\/+|\/+$/g, "");
    return V;
  };

  V.post = async (pfad, daten = {}) => {
    let r;
    try {
      r = await fetch(V.basis + pfad, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(daten), cache: "no-store" });
    } catch (e) { const f = new Error("Der Spiel-Dienst ist nicht erreichbar."); f.status = 0; throw f; }
    let j = {};
    try { j = await r.json(); } catch (e) {}
    if (!r.ok) { const f = new Error(j.fehler || "Der Spiel-Dienst ist nicht erreichbar."); f.status = r.status; throw f; }
    return j;
  };
  V.status = async () => {
    try { const r = await fetch(V.basis + "/status", { cache: "no-store" }); return r.ok && (await r.json()).ok; } catch (e) { return false; }
  };

  // Live-Stand. EventSource verbindet sich selbst neu; ist es endgültig zu,
  // prüfen wir, ob Raum und Kennung noch gelten, und versuchen es sonst weiter.
  // Kommt nach dem Verbinden 5 Sekunden lang kein Stand an (manche Webhostings puffern
  // Server-Sent Events), fragt die Seite den Stand stattdessen regelmäßig ab.
  V.live = (code, token, onZustand, onStatus = () => {}, { abfrageMs = 1000 } = {}) => {
    let es = null, zu = false, timer = null, wache = null, abfrage = null, angekommen = false, letzter = "";
    const melde = z => { angekommen = true; const t = JSON.stringify(z); if (t === letzter) return; letzter = t; onZustand(z); };   // gleicher Stand: nichts neu zeichnen
    const frageAb = async () => {
      if (zu) return;
      try { melde(await V.post(`/raum/${code}/zustand`, { token })); onStatus("verbunden"); }
      catch (x) { if (x.status === 403 || x.status === 404) { onStatus("weg"); return; } onStatus("getrennt"); }
      abfrage = setTimeout(frageAb, abfrageMs);
    };
    const aufAbfrage = () => { if (es) es.close(); es = null; clearTimeout(timer); V.abfrage = true; if (!abfrage) frageAb(); };
    const verbinde = () => {
      if (zu || V.abfrage) return aufAbfrage();
      es = new EventSource(`${V.basis}/raum/${code}/live?token=${encodeURIComponent(token)}`);
      clearTimeout(wache); wache = setTimeout(() => { if (!angekommen) aufAbfrage(); }, 5000);
      es.addEventListener("open", () => onStatus("verbunden"));
      es.addEventListener("zustand", e => { let z; try { z = JSON.parse(e.data); } catch (x) { return; } melde(z); });
      es.addEventListener("error", () => {
        onStatus("getrennt");
        if (!es || es.readyState !== EventSource.CLOSED) return;
        clearTimeout(timer);
        timer = setTimeout(async () => {
          try { const p = await V.post(`/raum/${code}/pruefen`, { token }); if (!p.rolle) { onStatus("weg"); return; } }
          catch (x) { if (x.status === 404) { onStatus("weg"); return; } }
          verbinde();
        }, 2500);
      });
    };
    verbinde();
    return { schliessen() { zu = true; clearTimeout(timer); clearTimeout(wache); clearTimeout(abfrage); if (es) es.close(); } };
  };

  // Spielerkennung je Spielcode, nur für diesen Tab
  V.merke = (code, rolle, token) => { try { sessionStorage.setItem(`team-rennen:${rolle}:${code}`, token); } catch (e) {} };
  V.hole = (code, rolle) => { try { return sessionStorage.getItem(`team-rennen:${rolle}:${code}`); } catch (e) { return null; } };
  V.vergiss = (code, rolle) => { try { sessionStorage.removeItem(`team-rennen:${rolle}:${code}`); } catch (e) {} };

  window.Verbindung = V;
})();
