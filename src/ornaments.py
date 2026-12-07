#!/usr/bin/env python3
"""Ornamenti della v6 come maschere SVG (nere): il colore lo decide il CSS, cosi' valgono per notte e giorno."""
import pathlib, urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent


def uri(svg):
    svg = " ".join(svg.split())
    return 'url("data:image/svg+xml,' + urllib.parse.quote(svg, safe=" =:/'(),.-") + '")'


S = "fill='none' stroke='#000'"
# angolo: doppia cornice con riccioli e un rombo
CORNER = (
    "<path d='M1.5 46V12.5a11 11 0 0 1 11-11H46' stroke-width='1.3'/>"
    "<path d='M7.5 38V17a9.5 9.5 0 0 1 9.5-9.5h21' stroke-width='.8'/>"
    "<path d='M46 1.5c4 0 6 2.6 4.8 5.2-1.2 2.4-4.8 2-4.8-.4' stroke-width='1.1'/>"
    "<path d='M1.5 46c0 4 2.6 6 5.2 4.8 2.4-1.2 2-4.8-.4-4.8' stroke-width='1.1'/>"
    "<path d='M17 11.5l5.5 5.5-5.5 5.5-5.5-5.5z' fill='#000' stroke='none'/>"
    "<path d='M22.5 17h9M17 22.5v9' stroke-width='.8'/>"
)


def corner(t):
    return uri("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 56 56' " + S + "><g transform='" + t + "'>" + CORNER + "</g></svg>")


TL = corner("")
TR = corner("translate(56 0) scale(-1 1)")
BL = corner("translate(0 56) scale(1 -1)")
BR = corner("translate(56 56) scale(-1 -1)")

# divisore: rombo con occhiello, due rombi minori e fili che si assottigliano
DIV = uri(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 28' " + S + ">"
    "<path d='M0 14h124M196 14h124' stroke-width='1'/>"
    "<path d='M134 14c6-7 14-7 18 0-4 7-12 7-18 0zM186 14c-6-7-14-7-18 0 4 7 12 7 18 0z' stroke-width='1.1'/>"
    "<path d='M160 3l11 11-11 11-11-11z' stroke-width='1.2'/><path d='M160 9l5 5-5 5-5-5z' fill='#000' stroke='none'/>"
    "<path d='M124 14l3.5-3.5 3.5 3.5-3.5 3.5zM189 14l3.5-3.5 3.5 3.5-3.5 3.5z' fill='#000' stroke='none'/>"
    "</svg>"
)

# cimasa: il gigliato sopra l'arco del ritratto
APEX = uri(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 34' " + S + " stroke-width='1.2'>"
    "<path d='M30 2c-5 6-5 13 0 19 5-6 5-13 0-19z' fill='#000' stroke='none'/>"
    "<path d='M28 20c-6-1-12-6-12-11 0-3 3-4 5-2 2 2 1 5-1 5'/><path d='M32 20c6-1 12-6 12-11 0-3-3-4-5-2-2 2-1 5 1 5'/>"
    "<path d='M20 24h20'/><path d='M2 29h24M34 29h24' stroke-width='.9'/><path d='M30 25l3 4-3 4-3-4z' fill='#000' stroke='none'/>"
    "</svg>"
)

# trama a losanghe per lo sfondo (araldica, quasi invisibile)
LOZ = uri(
    "<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44' " + S + " stroke-width='.7'>"
    "<path d='M22 0L44 22 22 44 0 22z'/><circle cx='22' cy='22' r='1.3' fill='#000' stroke='none'/>"
    "</svg>"
)

# la stessa trama, gia' colorata, per lo sfondo della pagina (notte e giorno)
def loz(col, op):
    return uri(
        "<svg xmlns='http://www.w3.org/2000/svg' width='46' height='46' viewBox='0 0 46 46' fill='none' stroke='" + col + "' stroke-opacity='" + op + "' stroke-width='.8'>"
        "<path d='M23 0L46 23 23 46 0 23z'/><circle cx='23' cy='23' r='1.2' fill='" + col + "' fill-opacity='" + op + "' stroke='none'/>"
        "</svg>"
    )
LOZ_D = loz("#c4a467", ".05")
LOZ_L = loz("#5a3e1c", ".07")

# grana fine, neutra
GRAIN = uri(
    "<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/>"
    "<feColorMatrix values='0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  0 0 0 .9 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>"
)

# arco a sesto acuto per i ritratti nei messaggi (180 x 270): doppio filo d'oro
ARCH = uri(
    "<svg xmlns='http://www.w3.org/2000/svg' width='180' height='270' viewBox='0 0 180 270' fill='none'>"
    "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f3dfa8'/><stop offset='.35' stop-color='#b48a45'/>"
    "<stop offset='.6' stop-color='#e9cd8c'/><stop offset='1' stop-color='#7d5a26'/></linearGradient></defs>"
    "<path d='M1.5 268.5V92C1.5 45 39 11 90 1.5 141 11 178.5 45 178.5 92v176.5z' stroke='url(#g)' stroke-width='2'/>"
    "<path d='M7.5 262.5V93.5C7.5 51 41.5 20 90 9.5c48.5 10.5 82.5 41.5 82.5 84v169z' stroke='url(#g)' stroke-width='.9'/>"
    "</svg>"
)

# nebbia: rumore morbido, bianco e trasparente, ripetibile in orizzontale
FOG = uri(
    "<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='400'>"
    "<filter id='f' x='0' y='0'><feTurbulence type='fractalNoise' baseFrequency='.0032 .009' numOctaves='4' seed='7' stitchTiles='stitch'/>"
    "<feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.5 -.62'/></filter>"
    "<rect width='100%' height='100%' filter='url(#f)'/></svg>"
)

# sigillo di ceralacca (forma irregolare) per i timbri
SEAL = uri(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'>"
    "<path d='M20 1.5c3 0 4.5 2 7.2 2.6 2.8.6 5.2-.4 7 1.8 1.8 2.2.6 4.6 1.6 7.2 1 2.6 3.2 4 3 7s-2.4 4.2-3.2 6.8c-.8 2.6.2 5-1.8 7s-4.4.8-7 1.8c-2.6 1-4 3.2-6.8 3.2s-4.2-2.2-6.8-3.2c-2.6-1-5 .2-7-1.8s-.8-4.4-1.8-7S.5 23 .5 20s2.2-4.2 3.2-6.8c1-2.6-.2-5 1.8-7s4.4-.8 7-1.8C15.1 3.4 17 1.5 20 1.5z' fill='#000'/>"
    "</svg>"
)

out = (
    "/* ornamenti della v6 (maschere): generati da src/ornaments.py */\n"
    ":root{\n"
    " --m-tl:" + TL + ";\n --m-tr:" + TR + ";\n --m-bl:" + BL + ";\n --m-br:" + BR + ";\n"
    " --m-div:" + DIV + ";\n --m-apex:" + APEX + ";\n --m-seal:" + SEAL + ";\n"
    " --t-loz:" + LOZ + ";\n --t-fog:" + FOG + ";\n"
    " --t-loz-d:" + LOZ_D + ";\n --t-loz-l:" + LOZ_L + ";\n --t-grain:" + GRAIN + ";\n --t-arch:" + ARCH + ";\n"
    "}\n"
)
(ROOT / "src/orn.css").write_text(out)
print("orn.css", len(out))
