/* =====================================================================
   Zufall – mit und ohne Startwert (seed)
   Gleicher Startwert = gleiche Aufgabenfolge: an der Tafel, auf dem Arbeitsblatt
   und im iPad-Paket (Bauplan, Idee 9).

   const rnd = Zufall.mit(4711);        // Funktion wie Math.random, aber wiederholbar
   Zufall.zahl(1, 10, rnd)              // ganze Zahl von 1 bis 10 (rnd optional)
   Zufall.wahl(liste, rnd) · Zufall.mischen(liste, rnd) · Zufall.startwert()
   ===================================================================== */
(function () {
  "use strict";
  const Z = {};
  // mulberry32: klein, schnell, gut genug für Aufgaben
  Z.mit = seed => {
    let a = (seed >>> 0) || 1;
    return () => {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  };
  Z.rnd = Math.random;
  Z.zahl = (a, b, rnd = Z.rnd) => a + Math.floor(rnd() * (b - a + 1));
  Z.wahl = (l, rnd = Z.rnd) => l[Math.floor(rnd() * l.length)];
  Z.mischen = (l, rnd = Z.rnd) => {
    const a = [...l];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  // Vierstelliger Startwert, der klein auf Blättern stehen kann
  Z.startwert = () => 1000 + Math.floor(Math.random() * 9000);
  window.Zufall = Z;
})();
