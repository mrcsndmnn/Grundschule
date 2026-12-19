/* =====================================================================
   Klasse und Niveau – Klassenstufen-System (Bauplan 4.3)
   Braucht kern/speicher.js. Optional kern/runde/runde-client.js (Rundenmodus).

   const K = await Klasse.start({ id: "wo-wohnt" });   // liest ../thema.json und einstellungen/klassenprofile.json
   K.klasse   1–4            K.niveau   1–3
   K.klassen  erlaubte Klassen aus thema.json      K.niveaus  erlaubte Niveaus
   K.profil   zusammengeführt: klassenprofile.json[klasse] + profil[klasse] aus thema.json
   K.kurz(k)  kurze Beschreibung der Klasse („Zahlenraum bis 1000 …“)
   K.setze({ klasse, niveau })   wechselt, merkt und ruft die Wechsel-Funktionen
   K.wechsel(fn)                  fn(K, { klasse: geändert?, niveau: geändert? })

   Woher die Klasse kommt: ?k=<1–4> im Link, sonst die zuletzt gewählte Klasse der
   Lehrkraft (gilt für alle Tafelbilder und die Startseite), sonst die erste erlaubte.
   Niveau: ?n=<1–3> (in der Übungsrunde ?niveau=), sonst zuletzt gewählt je Tafelbild, sonst das erste.
   ===================================================================== */
(function () {
  "use strict";
  const WURZEL = (document.currentScript && document.currentScript.src || "").replace(/kern\/klasse\.js.*$/, "");
  const ALLE = [1, 2, 3, 4];
  const global = () => window.Speicher.bereich("klasse");
  let profile = null;

  const json = async url => { const r = await fetch(url, { cache: "no-cache" }); if (!r.ok) throw new Error(url + ": " + r.status); return r.json(); };
  // Klassenprofile einmal laden (auch für Startseite, Runde und Kompass)
  const ladeProfile = () => profile || (profile = json(WURZEL + "einstellungen/klassenprofile.json").catch(() => ({ klassen: {}, niveaus: {} })));

  // Zuletzt gewählte Klasse der Lehrkraft (global) – null, wenn keine
  const zuletzt = () => { const k = global().laden("zuletzt", null); return ALLE.includes(k) ? k : null; };
  const merkeZuletzt = k => { if (ALLE.includes(k)) global().merken("zuletzt", k); else global().weg("zuletzt"); };

  async function start({ id = "", thema = "../thema.json", tafelbild = null } = {}) {
    const [kp, th] = await Promise.all([ladeProfile(), tafelbild ? Promise.resolve(null) : json(thema)]);
    let tb = tafelbild;
    if (!tb) {
      // Tafelbild in thema.json: über die ID oder über den Ordnernamen der Seite
      const ordner = location.pathname.replace(/\/[^/]*$/, "").split("/").pop();
      tb = (th.tafelbilder || []).find(t => t.id === id) || (th.tafelbilder || []).find(t => t.pfad.replace(/\/$/, "") === ordner);
      if (!tb) throw new Error("Tafelbild nicht in thema.json: " + (id || ordner));
    }
    const klassen = (tb.klassen && tb.klassen.length ? tb.klassen : ALLE).filter(k => ALLE.includes(k));
    const niveaus = tb.niveaus && tb.niveaus.length ? tb.niveaus : [1];
    const sp = window.Speicher.bereich(id || tb.id);
    const p = new URLSearchParams(location.search);
    const R = window.Runde && window.Runde.aktiv ? window.Runde : null;

    const kLink = +p.get("k"), nLink = +(p.get("n") || p.get("niveau"));
    let klasse = [kLink, zuletzt()].find(k => klassen.includes(k)) || klassen[0];
    let niveau = [nLink, R && R.niveau, sp.laden("niveau", null)].find(n => niveaus.includes(n)) || niveaus[0];
    // Klasse aus dem Link wird zur zuletzt gewählten (nicht in Runde und Paket: dort gilt sie nur für diese Seite)
    if (kLink === klasse && !R && !(window.Runde && (window.Runde.einstellen || p.has("einst")))) merkeZuletzt(klasse);

    const K = { klassen, niveaus, profile: kp, tafelbild: tb, thema: th };
    const hoerer = [];
    const profilVon = k => Object.assign({}, (kp.klassen || {})[k] || {}, (tb.profil || {})[k] || {});
    const setzeFelder = () => { K.klasse = klasse; K.niveau = niveau; K.profil = profilVon(klasse); };
    setzeFelder();
    K.profilVon = profilVon;
    K.kurz = k => (profilVon(k).kurz || "");
    K.niveauName = n => ((kp.niveaus || {})[n] || {}).name || ["Basis", "Standard", "Experte"][n - 1] || "";
    K.wechsel = fn => { hoerer.push(fn); return K; };
    K.setze = ({ klasse: k = klasse, niveau: n = niveau } = {}, { still = false } = {}) => {
      if (!klassen.includes(k)) k = klasse;
      if (!niveaus.includes(n)) n = niveau;
      const geaendert = { klasse: k !== klasse, niveau: n !== niveau };
      if (!geaendert.klasse && !geaendert.niveau) return K;
      klasse = k; niveau = n; setzeFelder();
      if (geaendert.klasse && !R) {
        merkeZuletzt(k);
        // Link mitführen, damit ein Neuladen dieselbe Klasse zeigt
        try { const u = new URL(location.href); u.searchParams.set("k", k); history.replaceState(history.state, "", u); } catch (e) {}
      }
      if (geaendert.niveau) sp.merken("niveau", n);
      if (!still) hoerer.forEach(fn => fn(K, geaendert));
      return K;
    };
    return K;
  }

  window.Klasse = { start, ladeProfile, zuletzt, merkeZuletzt, ALLE, WURZEL };
})();
