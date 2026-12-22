# Aufruf: python3 werkzeuge-dev/buntstift-texturen.py kern/buntstift
# Erzeugt Buntstift-Texturen für kern/buntstift/ (einmalig, Ergebnis sind kleine WebP)
import numpy as np, math, sys, os
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter
R = np.random.default_rng(7)
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)

def korn(h, w, sx=0.7, sy=0.7, wrap=True):
    n = R.random((h, w))
    n = gaussian_filter(n, (sy, sx), mode="wrap" if wrap else "reflect")
    n = (n - n.mean()) / n.std()
    return n

def stiftmaske(linienmaske, staerke=1.0, streifen=(1.0, 0.9)):
    """Weiche Linienmaske (0..1) mit Papierkorn: Lücken wie beim Buntstift."""
    h, w = linienmaske.shape
    k = korn(h, w, *streifen, wrap=False)
    a = linienmaske * np.clip(0.78 + 0.32 * k, 0, 1) * staerke
    return np.clip(a, 0, 1)

def rgba(farbe, alpha):
    h, w = alpha.shape
    r, g, b = [int(farbe[i:i+2], 16) for i in (1, 3, 5)]
    arr = np.zeros((h, w, 4), np.uint8)
    arr[..., 0], arr[..., 1], arr[..., 2] = r, g, b
    arr[..., 3] = (alpha * 255).astype(np.uint8)
    return Image.fromarray(arr, "RGBA")

def zeichne(size, pfade, breite):
    """Pfade (Listen von Punkten) mit Breite in eine Maske zeichnen, 2x überabgetastet."""
    W, H = size; s = 2
    im = Image.new("L", (W*s, H*s), 0); d = ImageDraw.Draw(im)
    for p, deck in pfade:
        pts = [(x*s, y*s) for x, y in p]
        tmp = Image.new("L", im.size, 0); dt = ImageDraw.Draw(tmp)
        dt.line(pts, fill=int(255*deck), width=int(breite*s), joint="curve")
        for x, y in (pts[0], pts[-1]):
            r = breite*s/2; dt.ellipse((x-r, y-r, x+r, y+r), fill=int(255*deck))
        im = Image.fromarray(np.maximum(np.array(im), np.array(tmp)))
    im = im.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.4))
    return np.array(im) / 255.0

def rundrechteck(W, H, inset, rad, wackel=0.0, phase=0.0):
    pts = []
    x0, y0, x1, y1 = inset, inset, W-inset, H-inset
    def seg(ax, ay, bx, by, n=120):
        for i in range(n):
            t = i / n; yield ax + (bx-ax)*t, ay + (by-ay)*t
    def bogen(cx, cy, a0, n=24):
        for i in range(n):
            a = a0 + (math.pi/2)*i/n; yield cx + rad*math.cos(a), cy + rad*math.sin(a)
    raw = []
    raw += list(seg(x0+rad, y0, x1-rad, y0)); raw += list(bogen(x1-rad, y0+rad, -math.pi/2))
    raw += list(seg(x1, y0+rad, x1, y1-rad)); raw += list(bogen(x1-rad, y1-rad, 0))
    raw += list(seg(x1-rad, y1, x0+rad, y1)); raw += list(bogen(x0+rad, y1-rad, math.pi/2))
    raw += list(seg(x0, y1-rad, x0, y0+rad)); raw += list(bogen(x0+rad, y0+rad, math.pi))
    # nur in den Ecken wackeln (Kanten werden gestreckt und müssen gerade bleiben)
    for i, (x, y) in enumerate(raw):
        ecke = (x < inset + rad + 4 or x > W - inset - rad - 4) and (y < inset + rad + 4 or y > H - inset - rad - 4)
        d = wackel * math.sin(i * 0.11 + phase) if ecke else 0
        pts.append((x + d * 0.5, y + d * 0.5))
    pts.append(pts[0])
    return pts

FARBEN = {"stift": "#2e3330", "mathe": "#2a63a0", "deutsch": "#c0502a", "su": "#7a4fb0",
          "englisch": "#c79a00", "ueber": "#23807b", "ok": "#2f8a4f", "noch": "#e08a1e", "grau": "#9aa39d"}

# Rahmen: 240 x 240, Schnitt 60 (border-image-slice), Strich 9 px bei Abstand 14
def rahmen(name, farbe):
    W = H = 240
    m1 = zeichne((W, H), [(rundrechteck(W, H, 14, 44, 1.5, 0), 1.0)], 8)
    m2 = zeichne((W, H), [(rundrechteck(W, H, 16, 46, 2.0, 2.0), 0.55)], 6)
    a = stiftmaske(np.maximum(m1, m2 * 0.8), 0.95)
    rgba(farbe, a).save(f"{OUT}/rahmen-{name}.webp", lossless=True, quality=100)

# Schraffur: kachelbare Maske (weiß = Farbe), diagonale Striche
def schraffur(name, farbe):
    W = H = 96; s = 2
    im = Image.new("L", (W*s, H*s), 0); d = ImageDraw.Draw(im)
    for i in range(-H, W + H, 8):
        off = R.uniform(-1.5, 1.5)
        for dx in (-W, 0, W):  # kachelbar
            d.line([((i + dx + off)*s, (H + 2)*s), ((i + dx + H + off)*s, -2*s)], fill=int(255*R.uniform(.55, .9)), width=int(R.uniform(1.6, 2.6)*s))
    a = np.array(im.resize((W, H), Image.LANCZOS)) / 255.0
    k = korn(H, W, 0.9, 0.9)
    a = np.clip(a * (0.75 + 0.3 * k), 0, 1) * 0.85 + 0.06 * np.clip(1 + k * .5, 0, 2)
    Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8), "L").convert("RGBA")
    im = rgba(farbe, np.clip(a, 0, 1))
    im.save(f"{OUT}/schraffur-{name}.webp", quality=80, alpha_quality=80)
    st = np.array(im.crop((0, 0, 18, H))).astype(float)
    x = np.arange(18)[None, :] + R.normal(0, 1.2, (H, 1)) * np.ones((1, 18))
    rand = np.clip(np.minimum(x - 1, 16 - x) / 2, 0, 1)
    st[..., 3] = np.minimum(255, st[..., 3] * 1.35)
    st[..., 3] *= rand
    Image.fromarray(st.astype(np.uint8), "RGBA").save(f"{OUT}/streifen-{name}.webp", quality=85, alpha_quality=85)

# Papier: warm, feines Korn, kachelbar
def papier(name, grund, staerke):
    W = H = 256
    k = korn(H, W, 0.6, 0.6) * 0.6 + korn(H, W, 6, 6) * 0.4
    r, g, b = [int(grund[i:i+2], 16) for i in (1, 3, 5)]
    arr = np.zeros((H, W, 3))
    for c, v in enumerate((r, g, b)): arr[..., c] = v + k * staerke
    Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).save(f"{OUT}/{name}.webp", quality=82)

# Wellenlinie zum Unterstreichen (Maske)
def welle(name, farbe):
    W, H = 600, 36
    p = [(10 + x, 18 + 7 * math.sin(x / 600 * 2 * math.pi * 4) + R.uniform(-.4, .4)) for x in range(0, 581, 3)]
    p2 = [(x + 6, y + 2.5) for x, y in p[3:-2]]
    a = stiftmaske(np.maximum(zeichne((W, H), [(p, 1.0)], 7), zeichne((W, H), [(p2, .5)], 5) * .7))
    rgba(farbe, a).save(f"{OUT}/welle-{name}.webp", lossless=True)

# Kritzeleien für die Startseite (farbig)
def stern(cx, cy, r1, r2, n=5, rot=-math.pi/2):
    pts = []
    for i in range(2*n + 1):
        r = r1 if i % 2 == 0 else r2; a = rot + math.pi * i / n
        pts.append((cx + r*math.cos(a) + R.uniform(-1, 1), cy + r*math.sin(a) + R.uniform(-1, 1)))
    return pts
def kritzel(name, farbe, pfade, size, breite=6):
    a = stiftmaske(zeichne(size, [(p, 1.0) for p in pfade], breite))
    rgba(farbe, a).save(f"{OUT}/{name}.webp", lossless=True)

for n, f in FARBEN.items(): rahmen(n, f)
rahmen("weiss", "#ffffff")
for n, f in FARBEN.items(): schraffur(n, f)
schraffur("gelb", "#ffd23f")
welle("orange", "#f08a24"); welle("mathe", FARBEN["mathe"]); welle("deutsch", FARBEN["deutsch"]); welle("su", FARBEN["su"]); welle("ueber", FARBEN["ueber"]); welle("englisch", FARBEN["englisch"])
papier("papier-hell", "#fffdf6", 3.5)
papier("papier", "#fbf6ea", 7)
papier("papier-raum", "#e9e1cf", 9)
kritzel("stern", "#e0a800", [stern(60, 62, 50, 22)], (120, 120))
sonne = [[(80 + 26*math.cos(a), 80 + 26*math.sin(a)) for a in np.linspace(0, 2*math.pi, 60)]]
for i in range(10):
    a = i * 2*math.pi/10; sonne.append([(80 + 38*math.cos(a), 80 + 38*math.sin(a)), (80 + 58*math.cos(a), 80 + 58*math.sin(a))])
kritzel("sonne", "#f08a24", sonne, (160, 160))
spirale = [(70 + (4 + t*4.5)*math.cos(t), 70 + (4 + t*4.5)*math.sin(t)) for t in np.linspace(0, 4*math.pi, 160)]
kritzel("spirale", "#2a63a0", [spirale], (140, 140), 5)
herz = [(60 + 16*math.sin(t)**3*2.6, 58 - (13*math.cos(t) - 5*math.cos(2*t) - 2*math.cos(3*t) - math.cos(4*t))*2.6) for t in np.linspace(0, 2*math.pi, 120)]
kritzel("herz", "#d6455b", [herz], (120, 120))
pfeil = [[(10 + x, 40 + 14*math.sin(x/40)) for x in range(0, 170, 2)], [(160, 30), (182, 46), (158, 58)]]
kritzel("pfeil", "#7a4fb0", pfeil, (200, 80))
