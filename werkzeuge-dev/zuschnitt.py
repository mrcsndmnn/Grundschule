#!/usr/bin/env python3
"""Canva-Bilderbögen zuschneiden, freistellen und nach auftraege/grafiken-zuordnung.json benennen.

Aufruf (im Repo-Hauptordner):
    python3 werkzeuge-dev/zuschnitt.py <kürzel> <seite-1.png> <seite-2.png> ...
Die Seiten werden in der Reihenfolge der Zuordnung übergeben.
Ohne --schreiben entsteht nur der Kontaktbogen (auftraege/kontaktbogen-<kürzel>.png) zur Prüfung.
Mit --schreiben werden die WebP-Dateien im Zielordner abgelegt.

Benötigt: Pillow, numpy, scipy (nur für die Entwicklung, nicht Teil der Seiten).
"""
import json, sys, pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy import ndimage

WURZEL = pathlib.Path(__file__).resolve().parent.parent
ZUORDNUNG = WURZEL / "auftraege" / "grafiken-zuordnung.json"

# Ausgabeformat je Bogen: "quadrat" = 600×600 mit 6 % Rand; "frei" = Seitenverhältnis bleibt, Höhe 900 px
FORMAT = {"figuren": "frei"}
# Trennung der Motive: "flecken" = zusammenhängende Flächen zählen (Standard);
# "raster" = jedes Teil gehört zu der Rasterzelle, in der es liegt (für Symbole aus mehreren
# getrennten Teilen, z. B. Auge über Buch, Sonnenstrahlen). Teile, die über eine Zellgrenze
# ragen, und leere Zellen werden gemeldet statt geraten.
TRENNUNG = {"symbole": "raster", "mathe-zaehlen": "raster"}
MIN_PIXEL = 60
# Eingeschlossene weiße Flächen: bei Figuren werden große durchsichtig (Lücke zwischen Arm und Körper),
# bei Symbolen bleiben alle weiß (Buchseiten, Blatt, Teller, Kerze)
INNEN_WEISS = {"symbole", "mathe-zaehlen"}       # Raster-Modus: kleinere Flecken gelten als Rauschen
WEISS = 232          # ab diesem Wert (kleinster Farbkanal) gilt ein Pixel als Hintergrund
MIN_ANTEIL = 0.002   # kleinere Flecken werden dem nächsten Motiv zugeschlagen


def vordergrund(arr):
    return arr.min(axis=2) < WEISS


def motive_finden(arr, anzahl, raster):
    """Liefert eine Liste von Masken, sortiert von links oben nach rechts unten."""
    fg = vordergrund(arr)
    fg = ndimage.binary_closing(fg, iterations=4)
    lab, n = ndimage.label(fg)
    groessen = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
    gross = [i + 1 for i, g in enumerate(groessen) if g >= MIN_ANTEIL * fg.size]
    if len(gross) != anzahl:
        return None, f"{len(gross)} Motive gefunden, {anzahl} erwartet"
    zentren = {i: ndimage.center_of_mass(lab == i) for i in gross}
    # kleine Teile (z. B. abgetrennte Finger) dem nächsten großen Motiv zuordnen
    zuordnung = np.zeros(n + 1, dtype=int)
    for i in gross:
        zuordnung[i] = i
    for j in range(1, n + 1):
        if zuordnung[j]:
            continue
        cy, cx = ndimage.center_of_mass(lab == j)
        zuordnung[j] = min(gross, key=lambda i: (zentren[i][0] - cy) ** 2 + (zentren[i][1] - cx) ** 2)
    lab = zuordnung[lab]
    spalten, reihen = (int(x) for x in raster.split("x"))
    h = arr.shape[0]
    def schluessel(i):
        cy, cx = zentren[i]
        return (int(cy / (h / reihen)), cx)
    return [lab == i for i in sorted(gross, key=schluessel)], None


def grenzen(belegt, anzahl):
    """Teilt eine Achse an den breitesten leeren Streifen in `anzahl` Abschnitte; liefert die Trennstellen."""
    luecken, start = [], None
    innen = np.where(belegt)[0]
    if len(innen) == 0:
        return None
    for i in range(innen[0], innen[-1] + 1):
        if not belegt[i] and start is None:
            start = i
        elif belegt[i] and start is not None:
            luecken.append((i - start, (start + i) // 2)); start = None
    if len(luecken) < anzahl - 1:
        return None
    return sorted(m for _, m in sorted(luecken, reverse=True)[:anzahl - 1])


def motive_im_raster(arr, anzahl, raster):
    fg = vordergrund(arr)
    lab, n = ndimage.label(ndimage.binary_closing(fg, iterations=2))
    spalten, reihen = (int(x) for x in raster.split("x"))
    if spalten * reihen != anzahl:
        return None, f"Raster {raster} passt nicht zu {anzahl} Motiven"
    # Teile ohne Rauschen; Zeilen- und Spaltengrenzen aus den leeren Streifen dazwischen
    teile = [(k, sl) for k, sl in enumerate(ndimage.find_objects(lab), 1) if (lab[sl] == k).sum() >= MIN_PIXEL]
    sauber = np.isin(lab, [k for k, _ in teile])
    rg = grenzen(sauber.any(axis=1), reihen)
    if rg is None:
        return None, "Reihen lassen sich nicht trennen"
    rg = [0] + rg + [fg.shape[0]]
    sg = []
    for r in range(reihen):
        g = grenzen(sauber[rg[r]:rg[r + 1]].any(axis=0), spalten)
        if g is None:
            return None, f"Reihe {r + 1}: Spalten lassen sich nicht trennen"
        sg.append([0] + g + [fg.shape[1]])
    def zelle(y, x):
        r = int(np.searchsorted(rg, y, side="right") - 1)
        c = int(np.searchsorted(sg[r], x, side="right") - 1)
        return r, c
    masken = [np.zeros_like(fg) for _ in range(anzahl)]
    fehler = []
    for k, sl in teile:
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        a, b = zelle(y0, x0), zelle(y1 - 1, x1 - 1)
        if a != b:
            fehler.append(f"Teil bei x={x0}–{x1}, y={y0}–{y1} ragt über eine Rastergrenze")
            continue
        masken[a[0] * spalten + a[1]][sl] |= lab[sl] == k
    leer = [i + 1 for i, m in enumerate(masken) if m.sum() < 0.002 * fg.size]
    if leer:
        fehler.append(f"Position {leer} ohne Motiv")
    return (None, "; ".join(fehler)) if fehler else (masken, None)


def freistellen(arr, maske, innen_weiss=False):
    ys, xs = np.where(maske)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    teil = arr[y0:y1, x0:x1]
    m = maske[y0:y1, x0:x1]
    # Hintergrund = fast weiße Pixel, die mit dem Rand verbunden sind (eingeschlossenes Weiß wie Augen bleibt)
    hell = teil.min(axis=2) >= WEISS
    hell_lab, _ = ndimage.label(np.pad(hell, 1, constant_values=True))
    rand = hell_lab[0, 0]
    m = ndimage.binary_fill_holes(m)
    hg = (hell_lab == rand)[1:-1, 1:-1] | ~m
    # Eingeschlossene helle Flächen: kleine bleiben weiß (Augen, Zähne), große werden durchsichtig (z. B. Lücke zwischen Arm und Körper)
    innen, k = ndimage.label(hell & ~hg)
    if k and not innen_weiss:
        flaechen = ndimage.sum(np.ones_like(innen), innen, range(1, k + 1))
        gross = [i + 1 for i, f in enumerate(flaechen) if f > 0.02 * innen.size]
        hg |= np.isin(innen, gross)
    alpha = np.where(hg, 0, 255).astype(np.uint8)
    alpha = np.array(Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(0.8)))
    alpha = np.where(hg & (alpha < 255), alpha // 2, alpha).astype(np.uint8)
    rgba = np.dstack([teil, alpha])
    return Image.fromarray(rgba, "RGBA")


def formatieren(bild, fmt):
    if fmt == "szene":
        b = bild.copy()
        b.thumbnail((1600, 900), Image.LANCZOS)
        return b
    if fmt == "frei":
        rand = int(bild.height * 0.04)
        neu = Image.new("RGBA", (bild.width + 2 * rand, bild.height + 2 * rand), (0, 0, 0, 0))
        neu.paste(bild, (rand, rand))
        f = 900 / neu.height
        return neu.resize((max(1, round(neu.width * f)), 900), Image.LANCZOS)
    seite = round(max(bild.size) / 0.88)
    neu = Image.new("RGBA", (seite, seite), (0, 0, 0, 0))
    neu.paste(bild, ((seite - bild.width) // 2, (seite - bild.height) // 2))
    return neu.resize((600, 600), Image.LANCZOS)


def kontaktbogen(eintraege, ziel):
    kachel, text = 260, 34
    spalten = 8
    reihen = (len(eintraege) + spalten - 1) // spalten
    bogen = Image.new("RGB", (spalten * kachel, reihen * (kachel + text)), "white")
    zeichnen = ImageDraw.Draw(bogen)
    try:
        schrift = ImageFont.truetype("DejaVuSans.ttf", 15)
    except OSError:
        schrift = ImageFont.load_default()
    for k, (name, bild) in enumerate(eintraege):
        x, y = (k % spalten) * kachel, (k // spalten) * (kachel + text)
        # Schachbrett zeigt, ob der Hintergrund wirklich transparent ist
        for a in range(0, kachel, 20):
            for b in range(0, kachel, 20):
                if (a + b) // 20 % 2:
                    zeichnen.rectangle([x + a, y + b, x + a + 19, y + b + 19], fill=(232, 232, 232))
        b = bild.copy()
        b.thumbnail((kachel - 16, kachel - 16))
        bogen.paste(b, (x + (kachel - b.width) // 2, y + (kachel - b.height) // 2), b)
        zeichnen.text((x + 8, y + kachel + 6), name, fill=(30, 30, 30), font=schrift)
    bogen.save(ziel)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    schreiben = "--schreiben" in sys.argv
    kuerzel, seiten = args[0], args[1:]
    z = json.loads(ZUORDNUNG.read_text())[kuerzel]
    if len(seiten) != len(z["seiten"]):
        sys.exit(f"{len(seiten)} Seiten übergeben, {len(z['seiten'])} erwartet")
    fmt = FORMAT.get(kuerzel, "quadrat")
    ziel = WURZEL / z["ordner"]
    eintraege, fehler = [], []
    for nr, (pfad, seite) in enumerate(zip(seiten, z["seiten"]), 1):
        arr = np.asarray(Image.open(pfad).convert("RGB"))
        # Szenen: im Raster trennen, freistellen (eingeschlossenes Weiß bleibt), höchstens 1600 × 900 px
        szene = seite["art"] == "szene"
        finden = motive_im_raster if szene or TRENNUNG.get(kuerzel) == "raster" else motive_finden
        masken, f = finden(arr, len(seite["dateien"]), seite["raster"])
        if f:
            fehler.append(f"Seite {nr} ({pfad}): {f}")
            continue
        for name, m in zip(seite["dateien"], masken):
            bild = freistellen(arr, m, szene or kuerzel in INNEN_WEISS)
            eintraege.append((name, formatieren(bild, "szene" if szene else fmt)))
    for f in fehler:
        print("FEHLER", f)
    kb = WURZEL / "auftraege" / f"kontaktbogen-{kuerzel}.png"
    if eintraege:
        kontaktbogen(eintraege, kb)
        print("Kontaktbogen:", kb)
    if schreiben and not fehler:
        ziel.mkdir(parents=True, exist_ok=True)
        for name, bild in eintraege:
            bild.save(ziel / f"{name}.webp", "WEBP", quality=85, method=6)
        print(len(eintraege), "Dateien in", ziel)


if __name__ == "__main__":
    main()
