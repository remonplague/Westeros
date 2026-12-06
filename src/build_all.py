#!/usr/bin/env python3
"""Costruisce tutti i file di Westeros. Uso: python3 src/build_all.py v1"""
import re, sys, subprocess, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
V = sys.argv[1] if len(sys.argv) > 1 else "v1"
TC = ROOT.parent / "remonplague/tre-cieli"

subprocess.run([sys.executable, "-I", str(ROOT / "src/build_js.py")], check=True)
subprocess.run([sys.executable, "-I", str(ROOT / "src/build_css.py")], check=True)

# homepage: parte del motore (attivita', tagboard) + la sala di Westeros
th = (TC / "tc-home.css").read_text().split("\n")
i = next(k for k, l in enumerate(th) if l.startswith("/* =====") and "TRE CIELI" in th[k + 1])
home = "/* Westeros - homepage (tentativiwesteros.forumfree.it). Codice di Skylark. Tutti i diritti riservati. */\n" + "\n".join(th[1:i]) + "\n" + (ROOT / "src/home.css").read_text()
(ROOT / "ws-home.css").write_text(home)

(ROOT / "ws-boot.js").write_text((ROOT / "src/boot.js").read_text())
(ROOT / "forumfree/1-in-cima.html").write_text((ROOT / "src/1-in-cima.html").read_text().replace("VERSIONE", V))
hp = ROOT / "forumfree/3-homepage.html"
hp.write_text(re.sub(r"Westeros@[^/]+/", "Westeros@" + V + "/", hp.read_text()))
empty = "<!-- WESTEROS: riquadro vuoto. Tutto il codice sta nei file ws.js e ws.css su GitHub (remonplague/Westeros). -->\n"
(ROOT / "forumfree/2-sotto-il-logo.html").write_text(empty)
(ROOT / "forumfree/4-in-fondo.html").write_text(empty)

# base di emergenza (Colori e stili): stessi colori e caratteri della notte
e = (TC / "forumfree/colori-e-stili.css").read_text()
COL = {
    "#0B0B0C": "#0D0B09", "#111112": "#13100D", "#141415": "#181410", "#18181A": "#1D1813", "#1D1D20": "#241E17",
    "#232327": "#2B241C", "#0D0D0E": "#100D0A", "#222225": "#2A231B", "#2C2C30": "#3A3026", "#46454C": "#5C4B38",
    "#BCB7C1": "#CDBFA6", "#EFEBF2": "#F2E7D1", "#D0CBD4": "#DCCFB6", "#9E99A4": "#A8977C", "#8B8691": "#958469",
    "#79747E": "#7F705A", "#AB9DC8": "#C39A52", "#C4B8DE": "#DCBB7C", "#A86A88": "#A63A2A", "#C9A3B6": "#C2633C",
    "#09090A": "#0A0806", "#151318": "#1B1209", "#7A6A9A": "#8A6322", "#3A3248": "#4A3A20",
}
for a, b in COL.items():
    e = e.replace(a, b)
e = e.replace("200,71,58", "195,154,82")
e = e.replace("'EB Garamond'", "'Cinzel'").replace("'Quicksand'", "'Alegreya Sans'").replace("'Crimson Pro'", "'Alegreya'")
e = e.replace("Tre Cieli: la grafica completa arriva da GitHub (tc.css)", "Westeros: la grafica completa arriva da GitHub (ws.css)")
e = e.replace("html:not(.tc-skin)", "html:not(.ws-skin)").replace(".tc-skin", ".ws-skin")
e = e.replace("content:'tre cieli'", "content:'westeros'")
for bad in ["Tre Cieli", "tre cieli", "tc-skin", "tc.css"]:
    if bad in e:
        sys.exit("emergenza: resta %r" % bad)
(ROOT / "forumfree/colori-e-stili.css").write_text(e)
print("ok", V)
