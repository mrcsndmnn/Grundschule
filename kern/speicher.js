/* =====================================================================
   Speicher – localStorage und sessionStorage, immer mit try/catch
   (privater Modus, volle Speicher und gesperrte Speicher führen nie zu Fehlern).

   const sp = Speicher.bereich("zahlenstrahl-wo-wohnt");   // eigener Präfix je Tafelbild
   sp.laden("niveau", 1)  ·  sp.merken("niveau", 2)  ·  sp.weg("niveau")
   Speicher.sitzung.laden(k, std) / .merken(k, v) / .weg(k)   nur dieser Tab
   Alle Schlüssel beginnen mit "gs-" (Grundschule), damit nichts mit anderen Seiten
   derselben Domain zusammenstößt. Keine Namen von Kindern speichern!
   ===================================================================== */
(function () {
  "use strict";
  const PRE = "gs-";
  const mache = (art, praefix) => {
    const hol = () => { try { return window[art]; } catch (e) { return null; } };
    return {
      laden(k, std) {
        try { const v = hol().getItem(PRE + praefix + k); return v === null ? std : JSON.parse(v); } catch (e) { return std; }
      },
      merken(k, v) { try { hol().setItem(PRE + praefix + k, JSON.stringify(v)); } catch (e) {} },
      weg(k) { try { hol().removeItem(PRE + praefix + k); } catch (e) {} },
    };
  };
  const Speicher = {
    PRAEFIX: PRE,
    bereich: name => mache("localStorage", name ? name + ":" : ""),
    sitzung: mache("sessionStorage", ""),
    dauer: mache("localStorage", ""),
  };
  window.Speicher = Speicher;
})();
