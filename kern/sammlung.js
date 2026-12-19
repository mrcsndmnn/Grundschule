/* =====================================================================
   Themenseite – baut die Übersicht eines Themas aus seiner thema.json.
   Jede Themenseite (mathe/<thema>/index.html) ist nur eine Hülle:
     <div class="wrap" id="sammlung"></div>
     <script src="../../kern/speicher.js"></script><script src="../../kern/klasse.js"></script>
     <script src="../../kern/katalog.js"></script><script src="../../kern/sammlung.js"></script>
   ===================================================================== */
(async function () {
  "use strict";
  const K = window.Katalog, box = document.getElementById("sammlung");
  const RUNDE_SYM = '<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M34 14 A13 13 0 0 0 10 16"/><path d="M10 9 V16 H17"/><path d="M10 30 A13 13 0 0 0 34 28"/><path d="M34 35 V28 H27"/><path d="M22 15.5 L24 20 L28.8 20.4 L25.2 23.6 L26.3 28.3 L22 25.8 L17.7 28.3 L18.8 23.6 L15.2 20.4 L20 20 Z" fill="currentColor" stroke-width="1.5"/></svg>';
  let thema;
  try { const r = await fetch("thema.json", { cache: "no-cache" }); if (!r.ok) throw new Error(r.status); thema = await r.json(); }
  catch (e) { box.innerHTML = '<p class="leer">Dieses Thema lässt sich nicht laden.</p>'; return; }
  // Pfad des Themas relativ zur Wurzel, z. B. "mathe/zahlenstrahl" (für die Übungsrunde)
  const themaPfad = new URL(".", location.href).href.replace(K.WURZEL, "").replace(/\/$/, "");
  document.title = thema.titel + " – Tafelbilder Grundschule";
  const eintraege = (thema.tafelbilder || []).map(tb => ({
    art: tb.art || "tafelbild", titel: tb.titel, beschreibung: tb.beschreibung || "", fach: thema.fach, klassen: tb.klassen || [],
    href: tb.pfad, svg: tb.svg || "", themaTitel: "",
  }));
  // Globale Klassenwahl (Startseite oder ?k=): nur passende Tafelbilder zeigen und die Klasse weitergeben
  const kLink = +new URLSearchParams(location.search).get("k");
  const kl = window.Klasse ? ([1, 2, 3, 4].includes(kLink) ? kLink : Klasse.zuletzt()) : null;
  if (kl) eintraege.forEach(e => { if (e.klassen.includes(kl)) e.href += (e.href.includes("?") ? "&" : "?") + "k=" + kl; });
  const mitRunde = (thema.tafelbilder || []).some(t => t.runde);
  box.innerHTML = `
    <div class="oben">
      <a class="knopf-link" href="${K.WURZEL}"><span aria-hidden="true">←</span> Startseite</a>
      ${mitRunde ? `<a class="knopf-link gruen" href="${K.WURZEL}kern/runde/?thema=${encodeURIComponent(themaPfad).replace(/%2F/g, "/")}${kl ? "&k=" + kl : ""}">${RUNDE_SYM} Übungsrunde</a>` : ""}
    </div>
    <header><h1>${K.esc(thema.titel)}</h1>${thema.beschreibung ? `<p>${K.esc(thema.beschreibung)}</p>` : ""}</header>
    <h2>Tafelbilder${kl ? ` für Klasse ${kl}` : ""}</h2>
    <div class="grid">${eintraege.filter(e => !kl || e.klassen.includes(kl)).map(e => K.kachel(e, { mitThema: false })).join("")}</div>
    ${kl && eintraege.some(e => !e.klassen.includes(kl)) ? `<h2>Andere Klassen</h2><div class="grid">${eintraege.filter(e => !e.klassen.includes(kl)).map(e => K.kachel(e, { mitThema: false })).join("")}</div>` : ""}
    <footer><a href="${K.WURZEL}impressum.html">Impressum</a> · <a href="${K.WURZEL}datenschutz.html">Datenschutz</a></footer>`;
})();
