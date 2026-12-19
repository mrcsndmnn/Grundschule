/* =====================================================================
   Zahlwörter 0 bis 1 000 000 (deutsche Rechtschreibung, ein Wort)
   Zahlwort.wort(347)         → "dreihundertsiebenundvierzig"
   Zahlwort.html(305217)      → Wort mit Umbruchstelle nach „tausend“ (<wbr>)
   Zahlwort.dreher(35)        → 53 (Zahlendreher der letzten zwei Stellen) oder null
   „hundert“ und „tausend“ mit „ein“: „einhundert“, „eintausend“ (wie in den meisten Lehrwerken).
   ===================================================================== */
(function () {
  "use strict";
  const EINS = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf",
    "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
  const ZEHN = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];
  // 1–99; vorne = in Zusammensetzungen „ein“ statt „eins“
  const bis99 = (n, vorne) => {
    if (n === 1) return vorne ? "ein" : "eins";
    if (n < 20) return EINS[n];
    const z = Math.floor(n / 10), e = n % 10;
    return e ? (e === 1 ? "ein" : EINS[e]) + "und" + ZEHN[z] : ZEHN[z];
  };
  const bis999 = (n, vorne) => {
    const h = Math.floor(n / 100), r = n % 100;
    return (h ? (h === 1 ? "ein" : EINS[h]) + "hundert" : "") + (r ? bis99(r, vorne) : "");
  };
  const wort = n => {
    n = Math.floor(n);
    if (n === 0) return "null";
    if (n === 1000000) return "eine Million";
    const t = Math.floor(n / 1000), r = n % 1000;
    return (t ? bis999(t, true) + "tausend" : "") + (r ? bis999(r, false) : "");
  };
  const html = n => wort(n).replace("tausend", "tausend<wbr>");
  // Zahlendreher der Zehner- und Einerstelle (nur wenn beide verschieden und Zehner > 0)
  const dreher = n => {
    const z = Math.floor(n / 10) % 10, e = n % 10;
    if (!z || !e || z === e) return null;
    return n - z * 10 - e + e * 10 + z;
  };
  window.Zahlwort = { wort, html, dreher };
})();
