#!/usr/bin/env python3
"""Costruisce ws.js partendo dal motore di Tre Cieli: configurazione, regioni, sistema di gioco e testi di Westeros."""
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
src = (ROOT.parent / "remonplague/tre-cieli/tc.js").read_text()
cfg = (ROOT / "src/config.js").read_text()
realms = (ROOT / "src/realms.js").read_text()
extra = (ROOT / "src/extra.js").read_text()

lines = src.split("\n")
# 1) intestazione + configurazione (righe 1..147 del motore) -> config.js
i_cfg_end = next(i for i, l in enumerate(lines) if l.startswith("(function (c) {"))
s = cfg.rstrip("\n") + "\n" + "\n".join(lines[i_cfg_end:])

def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n:
        sys.exit("ATTESO %d, TROVATO %d: %r" % (n, c, a[:90]))
    s = s.replace(a, b)

# 2) regioni e sistema di gioco
a = s.index("  /* i tre mondi: il personaggio appartiene")
b = s.index("  function growth() {\n    return \"\";\n  }\n", a) + len("  function growth() {\n    return \"\";\n  }\n")
s = s[:a] + realms + s[b:]
rep("    statTiles: statTiles,\n", "    statTiles: statTiles,\n    abilities: abilities,\n    sheetSys: sheetSys,\n    derived: derived,\n    hasSystem: hasSystem,\n    rank: rank,\n    RI: RI,\n")

# 3) id delle sezioni: Tre Cieli -> Westeros
IDS = {
    "65116514": "65112849", "65116515": "65112850", "65116516": "65112851",
    "65116527": "65112852", "65116528": "65112853", "65116529": "65112855",
    "65123165": "65112856", "65123098": "65112852",
    "65123184": "65123238", "65123185": "65123239", "65123186": "65123241",
    "65123187": "65123242", "65123188": "65123243",
}
for k, v in IDS.items():
    s = s.replace(k, v)
left = sorted(set(re.findall(r"651\d{5}", s)) - set(IDS.values()) - set(re.findall(r"651\d{5}", cfg)) - set(re.findall(r"651\d{5}", realms)))
# i resti dei vecchi mondi stanno solo nei salti rapidi (JUMPS), riscritti sotto

# 4) salti rapidi della barra a destra
a = s.index("    var JUMPS = [")
b = s.index("];\n", a) + 3
s = s[:a] + """    var JUMPS = [
      ["f65112849", "Le Porte", "P"],
      ["f65112852", "La Cittadella", "C"],
      ["f65112857", "I Sette Regni", "R"],
      ["f65123236", "Oltre i Regni", "O"],
      ["f65123238", "Corvi e trame", "T"],
      ["f65123241", "Fuori dal gioco", "F"],
      ["al-registry", "Registro dei regni", "\\u25C6"],
    ];
""" + s[b:]
left = sorted(set(re.findall(r"651(?:16|23)\d{3}", s)) - set(re.findall(r"651\d{5}", cfg)) - set(re.findall(r"651\d{5}", realms)) - set(IDS.values()))
if left:
    sys.exit("id rimasti: %s" % left)

# 5) campi della scheda
a = s.index("  /* campi della scheda di Tre Cieli (nome interno, etichetta) */")
b = s.index("  var KEYMAP = {};", a)
s = s[:a] + """  /* campi della scheda di Westeros (nome interno, etichetta) - sistema Forged in the Dark */
  var FIELDS = [
    ["villaggio", "Regione"],
    ["regno", "Titolo"],
    ["natale", "Luogo di nascita"],
    ["casata", "Casata"],
    ["ruolo", "Ruolo"],
    ["stile", "Fede"],
    ["atteggiamento", "Temperamento"],
    ["eta", "Et\\u00e0"],
    ["stato", "Stato"],
    ["pv", "Volto"],
    ["player", "Interpretato da"],
    ["citazione", "Citazione"],
    ["galleria", "Galleria"],
    ["scheda", "Scheda"],
    ["nome", "Nome"],
    ["ritratto", "Ritratto"],
    ["archetipo", "Archetipo"],
    ["principi", "Principi"],
    ["bilancia", "Bilancia"],
    ["rango", "Rango"],
    ["monete", "Monete"],
    ["forziere", "Forziere"],
    ["tensione", "Tensione"],
    ["cicatrici", "Cicatrici"],
    ["ferite", "Ferite"],
    ["armatura", "Armatura"],
    ["conforto", "Conforto"],
    ["doti", "Doti"],
    ["doni", "Doni"],
    ["esperienza", "Esperienza"],
    ["osservare", "Osservare"],
    ["studiare", "Studiare"],
    ["cacciare", "Cacciare"],
    ["tramare", "Tramare"],
    ["combattere", "Combattere"],
    ["tirare", "Tirare"],
    ["cavalcare", "Cavalcare"],
    ["muoversi", "Muoversi"],
    ["persuadere", "Persuadere"],
    ["ingannare", "Ingannare"],
    ["comandare", "Comandare"],
    ["frequentare", "Frequentare"],
  ];
  var ALIASES = {
    regione: "villaggio",
    terra: "villaggio",
    provenienza: "villaggio",
    titolo: "regno",
    "citta natale": "natale",
    origine: "natale",
    famiglia: "casata",
    lignaggio: "casata",
    professione: "ruolo",
    religione: "stile",
    "dei": "stile",
    carattere: "atteggiamento",
    prestavolto: "pv",
    faceclaim: "pv",
    giocatore: "player",
    "nome completo": "nome",
    moodboard: "galleria",
    immagini: "galleria",
    vizio: "conforto",
    stress: "tensione",
    trauma: "cicatrici",
    traumi: "cicatrici",
    xp: "esperienza",
    denaro: "monete",
    dono: "doni",
    "doni del sangue": "doni",
    dote: "doti",
    principio: "principi",
  };

""" + s[b:]

# 6) scheda del personaggio: identita' di Westeros e sistema di gioco
rep('''      /* scheda di Tre Cieli: identita' e racconto (il sistema di gioco si aggiunge piu' avanti) */
      var c = {
        villaggio: pick(F, "mondo"),
        regno: pick(F, "corte", "regno", "appartenenza", "fazione"),
        natale: pick(F, "luogo di nascita", "citta natale", "citta", "origine"),
        casata: pick(F, "casata", "famiglia", "lignaggio"),
        ruolo: pick(F, "razza", "specie", "natura"),
        stile: pick(F, "dono", "potere", "poteri"),
        atteggiamento: pick(F, "temperamento", "atteggiamento"),
        eta: pick(F, "eta"),
      };''', '''      /* scheda di Westeros: identita', racconto e sistema di gioco */
      var c = {
        villaggio: pick(F, "regione", "terra", "provenienza"),
        regno: pick(F, "titolo", "rango"),
        natale: pick(F, "luogo di nascita", "citta natale", "citta", "origine"),
        casata: pick(F, "casata", "famiglia", "lignaggio"),
        ruolo: pick(F, "ruolo", "archetipo", "professione"),
        stile: pick(F, "fede", "religione", "dei"),
        atteggiamento: pick(F, "temperamento", "carattere"),
        eta: pick(F, "eta"),
      };
      /* abilita': nei campi in alto oppure nella parte "Abilita'" (righe "Agilita': 3 (Schivare 1B)") */
      var AB = {},
        abSec = secOf(S, /^abilit|^azioni/);
      (AL.STATS || []).forEach(function (st) {
        var v = F[st[0]] || F[fold(st[1])];
        if (v) AB[st[0]] = v;
      });
      if (abSec)
        abSec.body.forEach(function (l) {
          var m = String(l).match(/^\\s*([^:]{2,32}):\\s*(.+)$/);
          if (!m) return;
          var k = fold(m[1]),
            hit = (AL.STATS || []).filter(function (st) {
              return st[0] === k || fold(st[1]) === k;
            })[0];
          if (hit) AB[hit[0]] = m[2].trim();
        });
      ["archetipo", "principi", "bilancia", "rango", "monete", "forziere", "tensione", "cicatrici", "ferite", "armatura", "conforto", "doti", "doni", "esperienza"].forEach(function (k) {
        var v = pick(F, k);
        if (v) AB[k] = v;
      });
      if (!AB.doni) AB.doni = pick(F, "doni del sangue", "dono");
      if (!AB.esperienza) AB.esperienza = pick(F, "xp");
      if (!AB.tensione) AB.tensione = pick(F, "stress");''')
rep('''        ["gate", "Mondo", v.name || c.villaggio, v.f],
        ["rank", "Razza", c.ruolo],
        ["pin", "Corte o regno", c.regno],''', '''        ["gate", "Regione", v.name || c.villaggio, v.f],
        ["rank", "Ruolo", c.ruolo],
        ["pin", "Titolo", c.regno],''')
rep('''"Dono</span><p>" +
        esc(c.stile || "-") +''', '''"Fede</span><p>" +
        esc(c.stile || "-") +''')
rep('''      var dn = secOf(S, /^doni|^poteri|^potere|^magia/),
        cn = secOf(S, /^legami|^connession|^relazioni/);
      if (dn && sheetLines(dn).length)
        h +=
          '<section class="al3-sh-sec"><h3 class="al-box-h">' +
          ico("spark") +
          "Doni e poteri</h3>" +
          '<div class="av-ft">' +
          richBody(dn.body, true) +
          "</div></section>";''', '''      var dn = secOf(S, /^benefici|^qualita|^pregi/),
        sv = secOf(S, /^svantaggi|^difetti|^inconvenienti/),
        cn = secOf(S, /^legami|^connession|^relazioni/);
      if (AL.hasSystem && AL.hasSystem(AB))
        h +=
          '<section class="al3-sh-sec ws-sys"><h3 class="al-box-h">' +
          ico("spark") +
          "Il personaggio in gioco</h3>" +
          AL.abilities(AB) +
          '<p class="al3-note">Azioni da 0 a 4. Il valore di un attributo \\u00e8 il numero delle sue azioni con almeno un punto (capitolo IV del manuale).</p></section>';
      /* le parti in piu' della scheda (il drago, i sogni, un giuramento...) */
      S.forEach(function (x) {
        var t = fold(x.title || "");
        if (!t || /^(aspetto|carattere|storia|abilit|azioni|legami|connession|relazioni|benefici|qualita|pregi|svantaggi|difetti|inconvenienti|moodboard|immagini|galleria)/.test(t)) return;
        if (!sheetLines(x).length) return;
        h +=
          '<section class="al3-sh-sec ws-extra"><h3 class="al-box-h">' +
          ico("spark") +
          esc(x.title) +
          '</h3><div class="av-ft">' +
          richBody(x.body, false) +
          "</div></section>";
      });
      if ((dn && sheetLines(dn).length) || (sv && sheetLines(sv).length))
        h +=
          '<section class="al3-sh-sec ws-qual"><h3 class="al-box-h">' +
          ico("spark") +
          "Benefici e svantaggi</h3>" +
          '<div class="ws-qual-grid">' +
          (dn && sheetLines(dn).length ? '<div class="av-ft ws-q-good"><h4>Benefici</h4>' + richBody(dn.body, true) + "</div>" : "") +
          (sv && sheetLines(sv).length ? '<div class="av-ft ws-q-bad"><h4>Svantaggi</h4>' + richBody(sv.body, true) + "</div>" : "") +
          "</div></section>";''')

# 7) testi: dai tre cieli a Westeros
T = [
    ("Senza mondo</button>", "Senza regione</button>", 1),
    ('placeholder="Cerca per nome, mondo o giocatore"', 'placeholder="Cerca per nome, regione o giocatore"', 1),
    ('<span class="al-kick">Lo Schedario</span>', '<span class="al-kick">La Cittadella</span>', 1),
    ("esc(grp || \"Viandante\")", "esc(grp || \"Forestiero\")", 1),
    ('esc(v.name || "Senza mondo")', 'esc(v.name || "Senza regione")', 1),
    ('"Cerca nei tre cieli"', '"Cerca a Westeros"', 1),
    ("<b>viandante</b></span>", "<b>forestiero</b></span>", 1),
    ("ritratto, mondo, razza e doni compariranno qui.", "ritratto, casata, regione e abilit\\u00e0 compariranno qui.", 1),
    ('["Mondo", v.name || c.villaggio],\n        ["Corte o regno", c.regno],', '["Regione", v.name || c.villaggio],\n        ["Titolo", c.regno],', 1),
    ('<span class="al-kick">Registro dei mondi</span><h2 class="al-h2">Lo stato dei tre cieli</h2>', '<span class="al-kick">Registro dei regni</span><h2 class="al-h2">Lo stato dei regni</h2>', 1),
    ("Personaggi per mondo</h3>", "Personaggi per regione</h3>", 1),
    ('data-tip="Personaggi dei tre cieli"', 'data-tip="Personaggi di Westeros"', 1),
    ('a.setAttribute("aria-label", "Personaggi dei tre cieli");', 'a.setAttribute("aria-label", "Personaggi di Westeros");', 1),
    ("<span>Personaggi dei tre cieli</span>", "<span>Personaggi di Westeros</span>", 1),
    ("<small>Tre Cieli · ", "<small>Westeros · ", 1),
    ("Tre Cieli \\u00b7 Turni, eventi e assenze", "Westeros \\u00b7 Turni, eventi e assenze", 1),
]
for a_, b_, n in T:
    rep(a_, b_, n)
rep("Sto interrogando le stelle\\u2026", "Sto consultando gli archivi\\u2026", 2)

# marchio nella barra in alto: corona trafitta dalla spada
a = s.index("'<span class=\"al-brand-plate al-mark\" aria-hidden=\"true\">")
b = s.index(";\n", a)
s = s[:a] + ("'<span class=\"al-brand-plate al-mark\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><circle cx=\"20\" cy=\"20\" r=\"18\"/>"
             "<path d=\"M20 6.5v27M16.5 12h7M20 7.5\"/><path class=\"al-dot\" d=\"M11 25.5v-7l2.6 2.8 2.8-5 2.2 3.6L20 15l1.4 4.9 2.2-3.6 2.8 5 2.6-2.8v7z\"/>"
             "<path d=\"M11 28h18\"/></svg></span><span class=\"al-brand-name\"><em>Cronache</em> dei Sette Regni</span>'") + s[b:]

# v6: le righe della tagboard servono anche fuori dal pannello a schede
rep("    function buildHub() {\n      var hub = q(\".wg-hub\");", "    W.tagRows = tagRows;\n    function buildHub() {\n      var hub = q(\".wg-hub\");")

# 8) homepage: dagli archi agli stendardi
rep('''/* ===== TRE CIELI - arrivo in homepage: gli archi scorrono fino al mondo ===== */''', '''/* ===== WESTEROS - homepage: gli stendardi portano alla regione ===== */''')
rep('e.target.closest("a.tc-arch, a.tc-land-cue")', 'e.target.closest("a.ws-bn, a.ws-cue")')
rep("/* ===== TRE CIELI - homepage: lo staff nel cruscotto, con i ritratti ===== */", "/* ===== WESTEROS - homepage: il Concilio Ristretto, con i ritratti ===== */")
rep('document.querySelector(".tc-staff-list[data-auto]")', 'document.querySelector(".ws-council-list[data-auto]")')
rep("W.tcStaffDone", "W.wsStaffDone", 2)
s = s.replace('\'<a class="tc-mem" href="/?act=Profile&amp;MID=\' +', '\'<a class="ws-mem" href="/?act=Profile&amp;MID=\' +')
rep("'\"><span class=\"tc-pic\">' +", "'\"><span class=\"ws-pic\">' +")
rep("'</span><span class=\"tc-mem-t\"><b>' +", "'</span><span class=\"ws-mem-t\"><b>' +")
rep("esc(tcGroup(u).toLowerCase()) +", "esc(wsGroup(u) === \"Amministrazione\" ? \"Primo Cavaliere\" : wsGroup(u) === \"Moderazione\" ? \"Consigliere\" : wsGroup(u)) +")

# nomi rimasti
s = s.replace("tcGroup(", "wsGroup(").replace("tcPhoto(", "wsPhoto(")
s = s.replace("/* ===== TRE CIELI - ", "/* ===== WESTEROS - ")
s = s.replace("TRE CIELI", "WESTEROS")
s = s.rstrip("\n") + "\n" + extra + "\n" + (ROOT / "src/v6.js").read_text() + "\n" + (ROOT / "src/v10.js").read_text() + "\n" + (ROOT / "src/regions.js").read_text() + "\n" + (ROOT / "src/v12.js").read_text() + "\n" + (ROOT / "src/v17.js").read_text()

for bad in ["Tre Cieli", "tre cieli", "Ataraxia", "Midgard", "Iphraxia", "Prythian", "Erilea", "acotar", "Tre-Cieli", "tcGroup", "tcPhoto"]:
    if bad in s:
        idx = s.index(bad)
        sys.exit("resta %r: ...%s..." % (bad, s[max(0, idx - 80):idx + 60]))

# v17: le icone medievali della configurazione vincono su quelle del motore, con un tratto piu' sottile
rep('      (ICONS[name] || (C.icons || {})[name] || ICONS.home) +', '      ((C.icons || {})[name] || ICONS[name] || ICONS.home) +')
rep('''      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +''', '''      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +''')
# v17: nella pagina della scheda il sistema sta subito sotto la testata, come cruscotto
rep('''      if (AL.hasSystem && AL.hasSystem(AB))
        h +=
          '<section class="al3-sh-sec ws-sys"><h3 class="al-box-h">' +
          ico("spark") +
          "Il personaggio in gioco</h3>" +
          AL.abilities(AB) +
          '<p class="al3-note">Azioni da 0 a 4. Il valore di un attributo \\u00e8 il numero delle sue azioni con almeno un punto (capitolo IV del manuale).</p></section>';''', "")
rep('''      var T = [
        ["aspetto", "Aspetto", "eye"],''', '''      if (AL.hasSystem && AL.hasSystem(AB))
        h +=
          '<section class="ws-sys2"><header class="ws-sys2-h"><span class="ws-k">Il personaggio in gioco</span><h3>Sistema</h3><p>Azioni da 0 a 4: il valore di un attributo \\u00e8 il numero delle sue azioni con almeno un punto (capitolo IV del manuale).</p></header>' +
          AL.sheetSys(AB) +
          "</section>";
      var T = [
        ["aspetto", "Aspetto", "eye"],''')
(ROOT / "ws.js").write_text(s)
print("ws.js", len(s))
