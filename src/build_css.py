#!/usr/bin/env python3
"""Costruisce ws.css: base del motore + strato funzionale + identita' e finiture di Westeros."""
import re, sys, pathlib, os
LAYERS = os.environ.get("WS_LAYERS", "orn.css,v12.css,v16.css,v17.css").split(",")

ROOT = pathlib.Path(__file__).resolve().parent.parent
tc = (ROOT.parent / "remonplague/tre-cieli/tc.css").read_text().split("\n")
tokens = (ROOT / "src/tokens.css").read_text()
layer = "\n".join((ROOT / "src" / f).read_text() for f in LAYERS)

i_id = next(i for i, l in enumerate(tc) if l.startswith("/* =====") and "TRE CIELI - identita'" in tc[i + 1])
i_fin = next(i for i, l in enumerate(tc) if l.startswith("/* =====") and "TRE CIELI - finiture" in tc[i + 1])
base = "\n".join(tc[1:i_id])
mid = "\n".join(tc[i_id:i_fin])

# l'identita' di Tre Cieli (variabili) lascia il posto a quella di Westeros
a = mid.index(":root{")
b = mid.index("color-scheme:light;\n}", a) + len("color-scheme:light;\n}")
mid = tokens.rstrip("\n") + mid[b:]

def rep(a, b):
    global mid
    if mid.count(a) != 1:
        sys.exit("non trovato (o doppio): %r" % a[:80])
    mid = mid.replace(a, b)

rep(".header a::before{content:'\\2726  ataraxia \\00B7  midgard \\00B7  iphraxia  \\2726';", ".header a::before{content:'\\25C6  cronache dei sette regni  \\25C6';")
mid = re.sub(r"\.av-cat-ataraxia\{[^\n]*\n", "", mid)
mid = re.sub(r"html\.wg-light \.av-cat-ataraxia\{[^\n]*\n", "", mid)
mid = mid.replace("/* iniziali gotiche (mondi, scorciatoie, sigilli) */", "/* iniziali (regioni, scorciatoie, sigilli) */")
mid = mid.replace("cupola con foto, filigrana e titolo gotico", "stendardi")

head = "/* Cronache dei Sette Regni - skin (cdsrgdr.forumfree.it). Codice di Skylark. Tutti i diritti riservati. */\n"
out = head + base + "\n" + mid + "\n" + layer
for bad in ["Tre Cieli", "TRE CIELI", "ataraxia", "midgard", "iphraxia", "tc-"]:
    if bad in out:
        i = out.index(bad)
        print("attenzione, resta %r: %s" % (bad, out[max(0, i - 60):i + 40].replace("\n", " ")))
(ROOT / os.environ.get("WS_OUT", "ws.css")).write_text(out)
print("ws.css", len(out))
