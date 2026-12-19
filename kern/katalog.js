/* =====================================================================
   Katalog – liest katalog.json und die thema.json aller Themen.
   Wird von der Startseite und den Themenseiten genutzt (eine Pflegestelle).

   const k = await Katalog.lade();
   k.themen     → [{ pfad, fach, titel, thema: <Inhalt von thema.json> | null }]
   k.eintraege  → flache Liste aller Tafelbilder, Generatoren und Werkzeuge:
                  { art, titel, beschreibung, fach, klassen, href, themaTitel, themaPfad, nr, svg, lehrplan }
   ===================================================================== */
(function () {
  "use strict";
  const WURZEL = (document.currentScript && document.currentScript.src || "").replace(/kern\/katalog\.js.*$/, "");
  const json = async url => { const r = await fetch(url, { cache: "no-cache" }); if (!r.ok) throw new Error(url + ": " + r.status); return r.json(); };

  async function lade() {
    const kat = await json(WURZEL + "katalog.json");
    const themen = await Promise.all((kat.themen || []).map(async t => {
      try { return Object.assign({}, t, { thema: await json(WURZEL + t.pfad + "/thema.json") }); }
      catch (e) { return Object.assign({}, t, { thema: null, fehler: String(e) }); }
    }));
    const eintraege = [];
    themen.forEach(t => {
      if (!t.thema) return;
      (t.thema.tafelbilder || []).forEach(tb => eintraege.push({
        art: tb.art || "tafelbild", id: tb.id, titel: tb.titel, beschreibung: tb.beschreibung || "", fach: t.fach || t.thema.fach,
        klassen: tb.klassen || [], lehrplan: tb.lehrplan || [], href: WURZEL + t.pfad + "/" + tb.pfad,
        themaTitel: t.titel, themaPfad: t.pfad, themaHref: WURZEL + t.pfad + "/", nr: tb.nr || t.thema.nr || "", svg: tb.svg || "", runde: !!tb.runde,
      }));
    });
    (kat.werkzeuge || []).forEach(w => eintraege.push({
      art: "werkzeug", titel: w.titel, beschreibung: w.beschreibung || "", fach: w.fach || "Übergreifend", klassen: w.klassen || [1, 2, 3, 4],
      lehrplan: [], href: WURZEL + w.pfad + "/", themaTitel: "", themaPfad: w.pfad, svg: w.svg || "",
    }));
    return { katalog: kat, themen, eintraege, wurzel: WURZEL };
  }

  const ART = { tafelbild: "Tafelbild", generator: "Generator", werkzeug: "Werkzeug" };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const klassenText = k => !k.length ? "" : k.length === 1 ? `Klasse ${k[0]}` : `Klasse ${k[0]}–${k[k.length - 1]}`;
  const symbol = e => e.svg
    ? `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e.svg}</svg>`
    : `<span aria-hidden="true">${esc((e.titel || "?").charAt(0))}</span>`;
  // Kachel für einen Eintrag (Startseite und Themenseite)
  const kachel = (e, { mitThema = true } = {}) =>
    `<a class="kachel fach-${esc(fachKlasse(e.fach))}" href="${esc(e.href)}">
      <span class="kopfzeile"><span class="sym">${symbol(e)}</span><span class="art">${esc(ART[e.art] || e.art)}</span><span class="kl">${esc(klassenText(e.klassen))}</span></span>
      <strong>${esc(e.titel)}</strong>
      ${e.beschreibung ? `<span class="desc">${esc(e.beschreibung)}</span>` : ""}
      ${mitThema && e.themaTitel ? `<span class="thema">${esc(e.nr ? e.nr + " · " : "")}${esc(e.themaTitel)}</span>` : ""}
    </a>`;
  const fachKlasse = f => ({ "Mathematik": "mathe", "Deutsch": "deutsch", "Sachunterricht": "su", "Englisch": "englisch" }[f] || "ueber");

  window.Katalog = { lade, kachel, klassenText, esc, ART, fachKlasse, WURZEL };
})();
