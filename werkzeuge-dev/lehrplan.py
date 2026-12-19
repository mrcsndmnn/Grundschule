#!/usr/bin/env python3
"""Erzeugt lehrplan/lehrplan-nrw.json und lehrplan/begriffe.json aus der
Textfassung des Lehrplans (lehrplan/quelle/ps_lp_sammelband_2021_08_02.txt).

Aufruf im Repo-Wurzelordner:  python3 werkzeuge-dev/lehrplan.py

Die Textfassung ist zweispaltig gesetzt (links Ende der Schuleingangsphase,
rechts Ende Klasse 4). Die Tabellen sind unten mit ihrer Kopfzeile
(„Kompetenzerwartungen am Ende“) fest eingetragen; ändert sich die
Textfassung, müssen die Zeilennummern angepasst werden. Zur Kontrolle prüft
das Skript, ob die Zahl der Aufzählungspunkte je Tabelle zur Zahl der
erkannten Erwartungen passt.
"""
import json, re, sys
SRC = 'lehrplan/quelle/ps_lp_sammelband_2021_08_02.txt'
L = [l.rstrip("\n").replace("\f", "") for l in open(SRC, encoding="utf-8")]
BUL = '\uf0b7'
# (header line 1-based, fach, bereich, sp-id, sp-name, zweispaltig)
TAB = [
 (538,'D','SZ','MA','Mit anderen sprechen',1),(571,'D','SZ','VA','Vor anderen sprechen',1),
 (598,'D','SZ','ZH','Zuhörstrategien nutzen und verstehend zuhören',1),
 (636,'D','SC','SF','Über Schreibfertigkeiten verfügen',1),(656,'D','SC','TV','Schreibstrategien nutzen und Texte verfassen',1),
 (697,'D','SC','RS','Rechtschreibstrategien nutzen und richtig schreiben',1),
 (735,'D','LE','LF','Über Lesefähigkeiten verfügen',1),(768,'D','LE','LS','Lesestrategien nutzen',1),
 (793,'D','LE','TM','Sich mit Texten und Medien auseinandersetzen',1),(857,'D','LE','LR','Über Leseerfahrungen verfügen',1),
 (895,'D','LE','IP','Inhalte präsentieren',1),
 (914,'D','SU','SV','Sprachliche Verständigung erforschen',1),(944,'D','SU','WS','An Wörtern, Sätzen und Texten arbeiten',1),
 (995,'D','SU','SP','Gemeinsamkeiten und Unterschiede von Sprachen entdecken',1),
 (3024,'M','P','PL','Problemlösen',0),(3051,'M','P','MO','Modellieren',0),(3077,'M','P','KO','Kommunizieren',0),
 (3111,'M','P','AR','Argumentieren',0),(3140,'M','P','DA','Darstellen',0),
 (3185,'M','ZO','ZV','Zahlverständnis',1),(3231,'M','ZO','OV','Operationsverständnis',1),(3269,'M','ZO','SK','Schnelles Kopfrechnen',1),
 (3297,'M','ZO','ZR','Zahlenrechnen',1),(3329,'M','ZO','ZI','Ziffernrechnen',1),(3356,'M','ZO','UE','Überschlagendes Rechnen',1),
 (3378,'M','ZO','FR','Flexibles Rechnen',1),
 (3396,'M','RF','RO','Raumorientierung und Raumvorstellung',1),(3427,'M','RF','EF','Ebene Figuren',1),(3461,'M','RF','KP','Körper',1),
 (3495,'M','RF','SY','Symmetrie',1),(3512,'M','RF','ZE','Zeichnen',1),
 (3533,'M','GM','GV','Größenvorstellung und Umgang mit Größen',1),(3578,'M','GM','SS','Sachsituationen',1),
 (3612,'M','DW','DH','Daten und Häufigkeiten',1),(3640,'M','DW','WK','Wahrscheinlichkeiten',1),
 (7259,'SU','DG','ZL','Zusammenleben in der Klasse, in der Schule und in der Gesellschaft',1),
 (7305,'SU','DG','MK','Leben in der Medien- und Konsumgesellschaft',1),(7331,'SU','DG','LV','Leben in Vielfalt',1),
 (7368,'SU','KG','KL','Körper und gesunde Lebensführung',1),(7388,'SU','KG','KE','Körper und Entwicklung',1),
 (7420,'SU','NU','TP','Tiere, Pflanzen, Lebensräume',1),(7447,'SU','NU','SK','Stoffe, ihre Umwandlung und Stoffkreisläufe',1),
 (7478,'SU','NU','ER','Energie und Ressourcen',1),
 (7511,'SU','RM','OR','Orientierung in Räumen',1),(7534,'SU','RM','RN','Räume nutzen und schützen',1),(7562,'SU','RM','MR','Mobilität im Raum',1),
 (7588,'SU','TD','BK','Bauen und Konstruieren',1),(7622,'SU','TD','TE','Technische und digitale Entwicklungen',1),
 (7644,'SU','TD','AB','Arbeit und Beruf',1),
 (7666,'SU','ZW','OZ','Orientierung in der Zeit',1),(7697,'SU','ZW','FH','Früher, heute und morgen',1),(7723,'SU','ZW','FF','Fakten und Fiktion',1),
]
ENDE = {'D':1014,'M':3651,'SU':7741}  # erste Zeile nach der letzten Tabelle (Seitenzahl davor)
ABK = ('u. a.','z. B.','bzw.','ggf.','usw.','etc.','u.a.')
def fertig(t, ganz=None):
    t = t.rstrip()
    g = ganz if ganz is not None else t
    if g.count('(') > g.count(')'): return False
    return t.endswith(',') or (t.endswith('.') and not t.endswith(ABK))
def verbinde(frags):
    s = ''
    for f in frags:
        f = re.sub(r'\s+', ' ', f.strip())
        if not f: continue
        if not s: s = f; continue
        if False: pass
        elif s.endswith('-') and not s.endswith(' -'):
            w = f.split(' ')[0]
            if f[0] == ')' or f[0].isupper() or w in ('und','oder','bzw.','sowie'):
                s += ('' if f[0] == ')' or f[0].isupper() else ' ') + f
            elif f[0].islower():
                s = s[:-1] + f
            else: s += f
        else: s += ' ' + f
    return re.sub(r' ,(\S)', r', \1', s)
def titelzeile(n):
    # erste Zeile des Titelblocks vor Header n (Bereichs-/Schwerpunkttitel), 1-based
    i = n - 2
    while i > 0 and (not L[i].strip() or L[i].strip() in [t[4] for t in TAB] or L[i].strip() in BEREICHS_TITEL or re.fullmatch(r'\d+', L[i].strip())):
        i -= 1
    return i + 2  # 1-based Zeile nach dem letzten Inhalt
BEREICHS_TITEL = {'Sprechen und Zuhören','Schreiben','Lesen – mit Texten und Medien umgehen','Sprache und Sprachgebrauch untersuchen',
 'Zahlen und Operationen','Raum und Form','Größen und Messen','Daten, Häufigkeiten, Wahrscheinlichkeiten',
 'Demokratie und Gesellschaft','Körper und Gesundheit','Natur und Umwelt','Raum und Mobilität','Technik, digitale Technologie und Arbeit','Zeit und Wandel'}
def parse(i0, i1, zwei, S):
    cols = {2: [], 4: []}  # Listen von [frags, gemeinsam]
    cur = {2: None, 4: None}
    span = None
    leer = [True]
    def add(st, txt, gem=False):
        t = txt.strip()
        if not t: return
        if t.startswith(BUL):
            it = [[t[1:]], gem]; cols[st].append(it); cur[st] = it
        elif cur[st] is not None and (not leer[0] or not fertig(cur[st][0][-1], ' '.join(cur[st][0]))):
            cur[st][0].append(t)
        else:
            it = [[t], gem]; cols[st].append(it); cur[st] = it
    for i in range(i0, i1):
        line = L[i]; s = line.strip()
        if re.match(r'^\d+(\.\d+)+\s', s): break
        if not s: leer[0] = True; continue
        if re.fullmatch(r'\d+', s): leer[0] = False; continue
        if s.startswith('Die Schülerinnen und Schüler'): continue
        if not zwei:
            if s.startswith(BUL) or cur[4] is None: add(4, line)
            else: cur[4][0].append(s)
            leer[0] = False
            continue
        if span is not None:
            span[0].append(s)
            if fertig(s, ' '.join(span[0])): span = None
            leer[0] = False
            continue
        first = len(line) - len(line.lstrip())
        if first >= S - 3:
            add(4, line); continue
        r = None
        for k in range(S - 3, min(S + 9, len(line))):
            if line[k] != ' ' and line[k-1] == ' ' and line[k-2] == ' ':
                r = k; break
        if r is not None:
            add(2, line[:r]); add(4, line[r:])
        elif len(line) > S + 3 and s.startswith(BUL):
            it = [[s[1:]], True]; cols[2].append(it); cols[4].append(it); cur[2] = cur[4] = None
            if not fertig(s): span = it
        else:
            add(2, line)
        leer[0] = False
    return cols
FAECHER = {'D':'Deutsch','M':'Mathematik','SU':'Sachunterricht'}
BEREICHE = {('D','SZ'):'Sprechen und Zuhören',('D','SC'):'Schreiben',('D','LE'):'Lesen – mit Texten und Medien umgehen',
 ('D','SU'):'Sprache und Sprachgebrauch untersuchen',('M','P'):'Prozessbezogene Kompetenzen',('M','ZO'):'Zahlen und Operationen',
 ('M','RF'):'Raum und Form',('M','GM'):'Größen und Messen',('M','DW'):'Daten, Häufigkeiten, Wahrscheinlichkeiten',
 ('SU','DG'):'Demokratie und Gesellschaft',('SU','KG'):'Körper und Gesundheit',('SU','NU'):'Natur und Umwelt',
 ('SU','RM'):'Raum und Mobilität',('SU','TD'):'Technik, digitale Technologie und Arbeit',('SU','ZW'):'Zeit und Wandel'}
faecher = {}
for idx, (h, f, b, sp, name, zwei) in enumerate(TAB):
    hz = L[h-1]
    S = hz.find('Kompetenzerwartungen', 10) if zwei else 0
    dz = L[h+1]; k = dz.find('Die Schülerinnen', 10)
    if zwei and k > 0: S = k
    nxt = TAB[idx+1] if idx + 1 < len(TAB) and TAB[idx+1][1] == f else None
    i1 = titelzeile(nxt[0]) - 1 if nxt else ENDE[f] - 1
    cols = parse(h + 2, i1, zwei, S)
    erw = []
    for st in (2, 4):
        for n, (frags, gem) in enumerate(cols[st], 1):
            w = verbinde(frags).rstrip(',.').strip()
            e = {'id': f'{f}.{b}.{sp}.{st}.{n}', 'stufe': st, 'wortlaut': w}
            if gem: e['gemeinsam'] = True
            erw.append(e)
    fe = faecher.setdefault(f, {'id': f, 'name': FAECHER[f], 'bereiche': {}})
    be = fe['bereiche'].setdefault(b, {'id': b, 'name': BEREICHE[(f, b)], 'schwerpunkte': []})
    be['schwerpunkte'].append({'id': sp, 'name': name, 'zeilen': [h, i1], 'erwartungen': erw})

# Kontrolle: Aufzählungspunkte je Tabelle = erkannte Erwartungen
fehler = []
for fe in faecher.values():
    for be in fe['bereiche'].values():
        for s in be['schwerpunkte']:
            a, e = s.pop('zeilen')
            punkte = sum(l.count(BUL) for l in L[a + 1:e])
            E = s['erwartungen']
            n = sum(1 for x in E if not x.get('gemeinsam')) + sum(1 for x in E if x.get('gemeinsam')) // 2
            if punkte != n: fehler.append(f"{fe['id']}.{be['id']}.{s['id']}: {punkte} Punkte, {n} Erwartungen")
            fehler += [x['id'] + ': beginnt nicht klein' for x in E if not x['wortlaut'][:1].islower()]
if fehler:
    sys.exit('Abweichungen:\n' + '\n'.join(fehler))

HINWEISE = {
 'M': 'Prozessbezogene Kompetenzen nennt der Lehrplan nur für das Ende der Klasse 4. Erwartungen, die über beide Spalten laufen (gemeinsam: true), stehen mit gleichem Wortlaut bei Stufe 2 und 4. Lehrplan S. 85: Sie sollen schon am Ende der Schuleingangsphase erworben sein und werden in Klasse 3 und 4 vertieft und abgesichert.',
 'D': 'Erwartungen, die über beide Spalten laufen (gemeinsam: true), stehen mit gleichem Wortlaut bei Stufe 2 und 4. Lehrplan S. 19: Sie werden in der Schuleingangsphase angebahnt und in Klasse 3 und 4 erweitert und vertieft.',
 'SU': 'Im Sachunterricht sind alle Erwartungen getrennt nach Schuleingangsphase und Klasse 4 ausgewiesen.',
}
STAND = 'Lehrplan für die Primarstufe in Nordrhein-Westfalen, Sammelband 2021 (Stand 02.08.2021)'
QUELLE = SRC + ' (Textfassung der PDF im selben Ordner); erzeugt mit werkzeuge-dev/lehrplan.py'
lp = {
 'stand': STAND,
 'quelle': QUELLE,
 'hinweis': 'Wortlaut der Kompetenzerwartungen ohne das einleitende „Die Schülerinnen und Schüler“ und ohne Satzzeichen am Ende. Silbentrennungen und Blocksatz-Lücken der Druckfassung sind entfernt; fünf Druckfehler der Form „Raum ,auch“ sind zu „Raum, auch“ berichtigt. Nummern zählen je Schwerpunkt und Stufe in der Reihenfolge des Lehrplans.',
 'idSchema': '<Fach>.<Bereich>.<Schwerpunkt>.<Stufe>.<Nr>; Stufe 2 = Ende der Schuleingangsphase, 4 = Ende Klasse 4; prozessbezogen (Mathematik): M.P.<PL|MO|KO|AR|DA>.4.<Nr>',
 'faecher': [],
}
for k in ('M', 'D', 'SU'):
    fe = faecher[k]
    lp['faecher'].append({'id': fe['id'], 'name': fe['name'], 'hinweis': HINWEISE[k], 'bereiche': list(fe['bereiche'].values())})
alle = {e['id']: e for f in lp['faecher'] for b in f['bereiche'] for s in b['schwerpunkte'] for e in s['erwartungen']}

def schreibe(pfad, daten):
    txt = json.dumps(daten, ensure_ascii=False, indent=1)
    # reine Wortlisten auf eine Zeile, danach kurze Objekte (Erwartungen, Begriffe)
    txt = re.sub(r'\[\n\s+("[^"\n]*"(?:,\n\s+"[^"\n]*")*)\n\s+\]', lambda m: '[' + re.sub(r',\n\s+', ', ', m.group(1)) + ']', txt)
    zeile = r'(?:[^{}\[\]\n]|\[[^\[\]\n]*\])+'
    txt = re.sub(r'\{\n\s+(' + zeile + r'(?:,\n\s+' + zeile + r')*)\n\s+\}', lambda m: '{ ' + re.sub(r',\n\s+', ', ', m.group(1)) + ' }', txt)
    open(pfad, 'w', encoding='utf-8').write(txt + '\n')
schreibe('lehrplan/lehrplan-nrw.json', lp)

# ---- Begriffe ----
# Deutsch: Liste „Unterrichtsrelevante Begriffe“ (Lehrplan S. 30)
a = next(i for i, l in enumerate(L) if l.strip() == 'Unterrichtsrelevante Begriffe')
gruppen, cur = [], None
for l in L[a + 3:]:
    s = l.strip()
    if re.fullmatch(r'\d+', s): break
    if not s: continue
    m = re.match(r'^ (\S+)\s+' + BUL + r'\s+(.*)$', l)
    if m:
        gruppen.append({'name': m.group(1), 'eintraege': []}); cur = gruppen[-1]['eintraege']; cur.append(m.group(2)); continue
    if s.startswith(BUL): cur.append(s[1:].strip()); continue
    cur[-1] = verbinde([cur[-1], s])
def teile(t):
    xs = [x.strip() for x in t.split(',')]
    # Ergänzungsstrich: „Aussage-, Frage-, Ausrufesatz“
    if any(x.endswith('-') for x in xs):
        m = re.search(r'(satz|wort|text|form)$', xs[-1])
        if m: xs = [x[:-1] + m.group(1) if x.endswith('-') else x for x in xs]
    return xs
def zerlege(t):
    if ':' in t:
        k, rest = t.split(':', 1)
        return {'begriff': k.strip(), 'unterbegriffe': teile(rest)}
    return {'begriffe': teile(t)}
deutsch = []
for g in gruppen:
    deutsch.append({'gruppe': g['name'], 'eintraege': [zerlege(t) for t in g['eintraege']]})
def flach(eintraege):
    w = []
    for e in eintraege:
        for x in ([e['begriff']] + e['unterbegriffe'] if 'begriff' in e else e['begriffe']):
            m = re.fullmatch(r'(.+?) \((.+)\)', x)          # „Satzkern (Prädikat)“
            xs = [m.group(1), m.group(2)] if m else [x]
            for y in xs:
                w += y.split('/') if '/' in y and ' ' not in y else [y]   # „Autorin/Autor“
    return list(dict.fromkeys(w))

# Mathematik: keine eigene Liste im Lehrplan; Fachbegriffe, die die
# Kompetenzerwartungen ausdrücklich nennen, mit Fundstelle.
MATHE = [
 ('M.ZO.OV.2.8', 'plus, minus, mal, geteilt'),
 ('M.ZO.OV.4.8', 'Summe, Differenz, Produkt, Quotient, addieren, subtrahieren, multiplizieren, dividieren'),
 ('M.ZO.ZV.2.7', 'Vorgänger, Nachfolger, Hälfte, Doppelte'),
 ('M.ZO.ZV.2.3', 'Zehnersystem, Bündelung, Stellenwertschreibweise'),
 ('M.ZO.OV.2.6', 'Kommutativgesetz, Assoziativgesetz, Distributivgesetz, Konstanzgesetz'),
 ('M.ZO.ZV.4.5', 'Dezimalsystem, Binärsystem'),
 ('M.RF.RO.2.2', 'rechts, links, über, unter, hinter, vor'),
 ('M.RF.EF.2.1', 'Rechteck, Quadrat, Dreieck, Kreis, Seite, Ecke, Kante, Fläche'),
 ('M.RF.EF.4.1', 'Sechseck, Achteck, Parallelogramm, senkrecht, waagerecht, parallel, rechter Winkel'),
 ('M.RF.EF.4.3', 'Flächeninhalt, Umfang'),
 ('M.RF.KP.2.1', 'Würfel, Quader, Kugel'),
 ('M.RF.KP.4.1', 'Pyramide, Zylinder'),
 ('M.RF.KP.4.3', 'Würfelnetze'),
 ('M.RF.KP.4.4', 'Rauminhalt'),
 ('M.RF.SY.2.1', 'Achsensymmetrie'),
 ('M.RF.ZE.4.1', 'Zirkel, Geodreieck'),
 ('M.GM.GV.2.4', 'volle Stunde, halbe Stunde, Viertelstunde, Dreiviertelstunde'),
 ('M.GM.GV.2.5', 'ct, €, cm, m, Minute, Stunde, Tag, Woche, Monat, Jahr'),
 ('M.GM.GV.4.5', 'mm, km, Sekunde, g, kg, t, ml, l, Byte, kB, MB'),
 ('M.DW.DH.2.2', 'Diagramm, Tabelle'),
 ('M.DW.WK.2.2', 'sicher, wahrscheinlich, unwahrscheinlich, möglich, unmöglich'),
]
# Wörter, die der Bauplan (Abschnitt 2) für Tafelbilder vorsieht und die der
# Lehrplan nur umschreibt
MATHE_ERGAENZT = ['Zahlenstrahl', 'Stellenwert', 'Einer', 'Zehner', 'Hunderter', 'Tausender']
mathe = []
for id_, ws in MATHE:
    w0 = alle[id_]['wortlaut'].replace('/', ' ')
    w = w0.replace('(un-)', 'un') + ' ' + w0.replace('(un-)', '')
    for b in [x.strip() for x in ws.split(',')]:
        if not re.search(r'(?<![\w])' + re.escape(b), w):
            fehler.append(f'Begriff „{b}“ steht nicht in {id_}')
        mathe.append({'begriff': b, 'ab': alle[id_]['stufe'], 'quelle': id_})
if fehler:
    sys.exit('Abweichungen:\n' + '\n'.join(fehler))

begriffe = {
 'stand': STAND,
 'quelle': QUELLE,
 'hinweis': 'Tafelbilder nutzen nur Fachwörter aus dieser Datei (GESTALTUNG.md, G10). Die Liste „begriffe“ je Fach dient zum schnellen Nachschlagen; die Einträge darunter nennen die Herkunft.',
 'deutsch': {
  'herkunft': 'Lehrplan Deutsch, „Unterrichtsrelevante Begriffe“ (S. 30): orientierender Charakter; ihr Gebrauch im Unterricht ist anzuregen.',
  'begriffe': flach([e for g in deutsch for e in g['eintraege']]),
  'gruppen': deutsch,
 },
 'mathematik': {
  'herkunft': 'Der Lehrplan Mathematik hat keine eigene Begriffsliste. Aufgenommen sind die Fachbegriffe, die Kompetenzerwartungen ausdrücklich nennen („ab“: Stufe 2 oder 4, „quelle“: ID der Erwartung), dazu wenige Wörter aus dem Bauplan („ergaenzt“).',
  'begriffe': list(dict.fromkeys([m['begriff'] for m in mathe] + MATHE_ERGAENZT)),
  'ausLehrplan': mathe,
  'ergaenzt': MATHE_ERGAENZT,
 },
 'sachunterricht': {
  'herkunft': 'Der Lehrplan Sachunterricht hat keine eigene Begriffsliste. Fachwörter werden je Tafelbild aus dem Wortlaut der Kompetenzerwartungen genommen und in werkzeuge-dev/lehrplan.py nachgetragen.',
  'begriffe': [],
 },
}
schreibe('lehrplan/begriffe.json', begriffe)
print(f"{len(alle)} Erwartungen, {len(begriffe['deutsch']['begriffe'])} Begriffe Deutsch, {len(begriffe['mathematik']['begriffe'])} Begriffe Mathematik")
