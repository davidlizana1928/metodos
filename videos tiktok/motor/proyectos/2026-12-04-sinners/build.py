#!/usr/bin/env python3
"""Pecadores (2025) · generado por nuevo.py. Reemplazar las escenas de relleno por las del guion visual."""
import pathlib
import sys

AQUI = pathlib.Path(__file__).resolve().parent
MOTOR = AQUI.parent.parent
sys.path[:0] = [str(MOTOR), str(MOTOR / "biblioteca")]
from ensamble import Video  # noqa: E402
from svgkit import (persona, sillon, silla, mesa, lampara_pie, planta, sala_cine, espectador_pie, lluvia, tono)  # noqa: E402,F401
import escenarios as E  # noqa: E402

# Paleta (3 colores del guion visual) y género (fija el ritmo, ESTILO §5)
PALETA = {"acento": "#d9a22e", "oscuro": "#1b0d0a", "claro": "#f1e3c4"}
v = Video(AQUI, MOTOR.parent / "instrucciones/2026-12-04-sinners/voz/tiempos.json", paleta=PALETA, genero="terror")
d, F = v.d, v.F
E.usar(d, F)
TITULO, SUB = "Pecadores", "2025"

# ---------------------------------------------------------------- FICHA DE CONTINUIDAD (ESTILO §7.1 b)
# TÚ: camisa de lino, chaleco azul petróleo, sombrero de ala ancha. GEMELO: chaqueta de cuero y pañuelo rojo.
TU = dict(torso="#1f4e5a", piernas="#2f2b3a", pelo="corto_oscuro", pelo_color="#1d1412", piel="#8a5a3c", chal="#f4f1ea")
GEMELO = dict(torso="#6b3e26", piernas="#2f2b3a", pelo="corto_flequillo", pelo_color="#2a1d18", piel="#c9a27e", chal="#9c1f2e")
AMOR = dict(torso="#3a6ea5", piernas="#3a6ea5", falda="#3a6ea5", pelo="moño_castaño", pelo_color="#1b0d0a", piel="#7a4a2e", chal="#e0b13a")
MUSICO = dict(torso="#7a4b2a", piernas="#3b2f28", pelo="rapado", pelo_color="#8a8478", piel="#6e4630", barba="#8a8478")
GUITA, MARCO, LUNA = "#8b5a2b", "#5a3a22", "#b3262e"


def sombrero(x, y, alto, col, mira="der", pose="pie", ala=0.8):
    """Sombrero de ala ancha sobre la cabeza de persona() (ficha de continuidad)."""
    u = alto / 8.0
    cy = (-7.45 if pose == "pie" else -5.7) * u - 0.42 * u
    flip = " scale(-1 1)" if mira == "izq" else ""
    return (f'<g transform="translate({x:.1f} {y:.1f}){flip}"><ellipse cx="{0.04*u:.1f}" cy="{cy:.1f}" rx="{ala*u:.1f}" ry="{0.15*u:.1f}" fill="{col}"/>'
            f'<path d="M{-0.4*u:.1f} {cy:.1f} Q{-0.4*u:.1f} {cy-0.75*u:.1f} {0.04*u:.1f} {cy-0.75*u:.1f} Q{0.48*u:.1f} {cy-0.75*u:.1f} {0.48*u:.1f} {cy:.1f} Z" fill="{col}"/>'
            f'<path d="M{-0.4*u:.1f} {cy-0.12*u:.1f} H{0.48*u:.1f}" stroke="#1b0d0a" stroke-width="{0.08*u:.1f}"/></g>')


def tu(x, y, mira="der", alto=440, **kw):
    return persona(d, x, y, alto, pose="pie", mira=mira, **{**TU, **kw}) + sombrero(x, y, alto, "#3b2a1e", mira)


def gemelo(x, y, mira="der", alto=440, **kw):
    return persona(d, x, y, alto, pose="pie", mira=mira, **{**GEMELO, **kw})


def guitarra(x, y, rot=0, k=1.0):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({k})"><ellipse cx="0" cy="0" rx="62" ry="50" fill="{GUITA}"/>'
            f'<ellipse cx="54" cy="-4" rx="42" ry="36" fill="{GUITA}"/><circle cx="36" cy="-2" r="19" fill="#1b0d0a"/>'
            f'<path d="M90 -6 L330 -22" stroke="#5a3a22" stroke-width="14" stroke-linecap="round"/>'
            f'<rect x="318" y="-42" width="46" height="34" rx="8" fill="#3b2a1e"/></g>')


def puerta(x, y, w, h, luz=True):
    s = (f'<rect x="{x-w/2-20}" y="{y-20}" width="{w+40}" height="{h+20}" rx="8" fill="{MARCO}"/>'
         f'<rect x="{x-w/2}" y="{y}" width="{w}" height="{h}" fill="#150a08"/>')
    if luz:
        s += f'<rect x="{x-w*.17}" y="{y}" width="{w*.34}" height="{h}" fill="#f1e3c4"/>'
    return s


def luna(x, y, r=96):
    return (f'<circle cx="{x}" cy="{y}" r="{r*1.5}" fill="{LUNA}" opacity=".25"/><circle cx="{x}" cy="{y}" r="{r}" fill="{LUNA}"/>'
            f'<circle cx="{x+r*.3}" cy="{y-r*.1}" r="{r*.42}" fill="#8f1d25"/>')


def siluetas(y, col="#12070a"):
    return "".join(f'<rect x="{60+i*120-34}" y="{y-100}" width="68" height="110" rx="24" fill="{col}"/>'
                   f'<circle cx="{60+i*120}" cy="{y-130}" r="30" fill="{col}"/>' for i in range(9))


def criatura(x, y, alto=620, espalda=False, mira="der"):
    u = alto / 620
    flip = " scale(-1 1)" if mira == "izq" else ""
    cara = ('<path d="M-52 -10 Q-40 -60 0 -72 Q40 -60 52 -10 L30 20 L-30 20 Z" fill="#14141c"/>' if espalda else
            '<ellipse cx="-20" cy="-8" rx="20" ry="26" fill="#fff"/><ellipse cx="22" cy="-8" rx="20" ry="26" fill="#fff"/>'
            '<path d="M-30 30 L30 30 L22 70 L0 76 L-22 70 Z" fill="#3a0f14"/>'
            '<path d="M-18 31 L-8 31 L-13 70 Z M8 31 L18 31 L13 70 Z" fill="#fff" stroke="#14141c" stroke-width="4"/>')
    return (f'<g transform="translate({x} {y}){flip} scale({u})"><ellipse cx="0" cy="0" rx="140" ry="18" fill="#000" opacity=".4"/>'
            f'<path d="M-34 -520 L34 -520 L96 -330 L150 0 L-150 0 L-96 -330 Z" fill="#14141c"/>'
            f'<path d="M20 -500 L60 -380 L110 0 L40 0 Z" fill="#0d0d14"/>'
            f'<g transform="translate(0 -590)"><ellipse cx="0" cy="0" rx="52" ry="66" fill="#d8d2c8"/>{cara}</g></g>')


def interior(pared, piso, y=1500, luz=None):
    vg = d.lineal("vg", [(0, "#000", .6), (.3, "#000", 0), (.5, "#000", 0), (1, "#000", .85)])
    return (f'<rect width="1080" height="1920" fill="{pared}"/><rect y="{y}" width="1080" height="{1920-y}" fill="{piso}"/><rect width="1080" height="1920" fill="{vg}"/>'
            + (f'<ellipse cx="{luz[0]}" cy="{luz[1]}" rx="{luz[2]}" ry="{luz[2]}" fill="#fff3d0" opacity=".42"/>' if luz else ""))


# ---------------------------------------------------------------- escenas de la historia (devuelven SVG)
def calle():
    # Frase 3 · calle de polvo: dos entradas, cerca baja, luna roja, el tren al fondo
    cielo = d.lineal("cielo_c", [(0, "#2f4a96", 1), (.6, "#6a6ac0", 1), (1, "#f0b060", 1)])
    return (f'<rect width="1080" height="1100" fill="{cielo}"/>' + luna(840, 380)
            + '<rect y="940" width="1080" height="130" fill="#242c5a"/>'
            + "".join(f'<path d="M{i*190} 940 L{i*190+95} 880 L{i*190+190} 940 Z" fill="#242c5a"/>' for i in range(6))
            + '<rect x="120" y="990" width="640" height="64" fill="#14100e"/><circle cx="700" cy="950" r="34" fill="#f0b060" opacity=".6"/>'
            + '<rect y="1060" width="1080" height="860" fill="#d6964a"/><rect y="1060" width="1080" height="60" fill="#b87a36"/>'
            + "".join(f'<rect x="{i*110-20}" y="1110" width="14" height="110" fill="{MARCO}"/>' for i in range(12))
            + f'<rect y="1130" width="1080" height="12" fill="{MARCO}"/>'
            + puerta(210, 780, 200, 340, False) + puerta(870, 780, 200, 340, False)
            + '<rect x="120" y="690" width="180" height="90" rx="8" fill="#e8d49a"/>'
            + tu(400, 1700) + gemelo(660, 1700))


def aserradero():
    # Frase 4 · aserradero abandonado: maderas apiladas, haz de luz con polvo, dos barriles
    pila = "".join(f'<rect x="{40+c*130}" y="{1160+r*80}" width="124" height="74" fill="{"#a8703a" if (r+c)%2 else "#8a5a2b"}" stroke="#1b0d0a" stroke-width="5"/>'
                   for r in range(4) for c in range(3))
    barril = "".join(f'<rect x="{bx-80}" y="1240" width="160" height="240" rx="40" fill="#9a5a2a" stroke="#1b0d0a" stroke-width="6"/>'
                     f'<rect x="{bx-78}" y="1296" width="156" height="12" fill="#14100e"/><rect x="{bx-78}" y="1416" width="156" height="12" fill="#14100e"/>'
                     for bx in (520, 700))
    polvo = "".join(f'<circle cx="{300+(i*137)%700}" cy="{360+(i*211)%1100}" r="{4+i%3}" fill="#f1e3c4" opacity=".7"/>' for i in range(24))
    return (interior("#8a6850", "#6a3e22", 1500)
            + '<path d="M300 -100 L560 -100 L900 1500 L-100 1500 Z" fill="#f1e3c4" opacity=".32"/>'
            + pila + barril + '<circle cx="520" cy="1360" r="30" fill="#d9a22e" stroke="#1b0d0a" stroke-width="5"/><circle cx="520" cy="1360" r="12" fill="#1b0d0a"/>'
            + polvo + puerta(940, 900, 170, 560, True) + tu(790, 1700, mira="izq", brazo="adelante"))


def club_obra():
    # Frase 6 · club en construcción: músico en el banco con la guitarra, cartel vacío, farol
    return (interior("#6f9a3a", "#8a5a2a", 1600, luz=(300, 1180, 420))
            + '<line x1="130" y1="0" x2="130" y2="700" stroke="#1b0d0a" stroke-width="5"/>'
            + '<rect x="100" y="700" width="60" height="80" rx="12" fill="#f0b030" stroke="#1b0d0a" stroke-width="5"/>'
            + '<rect x="660" y="760" width="330" height="240" rx="10" fill="#e8d49a" stroke="#1b0d0a" stroke-width="6"/>'
            + '<rect x="120" y="1560" width="440" height="24" fill="#6b4423"/><rect x="150" y="1584" width="30" height="100" fill="#4a2c18"/><rect x="500" y="1584" width="30" height="100" fill="#4a2c18"/>'
            + persona(d, 240, 1585, 400, pose="sentada", mira="der", **MUSICO)
            + sombrero(240, 1585, 400, "#d9c58a", "der", "sentada", 0.7)
            + guitarra(330, 1360, -12, .95)
            + tu(760, 1700, mira="izq", brazo="arriba") + gemelo(930, 1700, mira="izq", brazo="arriba"))


def musico_cerca():
    # Frase 7 · primer plano del músico con la guitarra
    return (interior("#6f9a3a", "#8a5a2a", 1600, luz=(540, 1000, 480))
            + '<rect x="120" y="1520" width="840" height="30" fill="#6b4423"/>'
            + persona(d, 500, 1530, 760, pose="sentada", mira="der", **MUSICO)
            + sombrero(500, 1530, 760, "#d9c58a", "der", "sentada", 0.7)
            + guitarra(660, 1150, -12, 1.7))


def puerta_club():
    # Frase 8 · puerta del club: el amor del pasado entra, franja de luz, multitud en siluetas
    return (interior("#8a2e3c", "#4a2028", 1500)
            + puerta(540, 560, 300, 940) + '<path d="M390 1500 L690 1500 L900 1760 L180 1760 Z" fill="#f1e3c4" opacity=".45"/>'
            + siluetas(1520) + tu(380, 1750, brazo="abajo")
            + persona(d, 700, 1750, 440, pose="pie", mira="izq", **AMOR))


def barra(brindis=True, criat=False):
    lampara = ('<line x1="540" y1="-50" x2="540" y2="300" stroke="#5a3a22" stroke-width="6"/><ellipse cx="540" cy="420" rx="520" ry="380" fill="#f1c04a" opacity=".3"/>'
               '<ellipse cx="540" cy="340" rx="60" ry="46" fill="#f6c64a" stroke="#1b0d0a" stroke-width="5"/>')
    estante = "".join(f'<rect x="{80+i*200}" y="1000" width="90" height="300" fill="#2a1710"/>' for i in range(5))
    vaso = lambda x, y: f'<rect x="{x}" y="{y}" width="44" height="70" rx="6" fill="#d9a22e" stroke="#1b0d0a" stroke-width="5"/>'
    return (interior("#7a3a22", "#2a1810", 1500) + lampara + estante
            + tu(330, 1700, brazo="adelante") + vaso(500, 1330)
            + gemelo(760, 1700, mira="izq", brazo="adelante") + vaso(520, 1330 if not brindis else 1324)
            + (criatura(540, 1560, 560) if criat else "")
            + '<rect x="-40" y="1380" width="1160" height="340" fill="#4a2514" stroke="#1b0d0a" stroke-width="6"/>'
            + '<rect x="-40" y="1360" width="1160" height="40" fill="#f6c64a" stroke="#1b0d0a" stroke-width="5"/>'
            + guitarra(430, 1340, -3, .55))


def barra_gemelo():
    # Frase 10 · primer plano del gemelo, la sonrisa se apaga
    return (interior("#7a3a22", "#2a1810", 1500, luz=(540, 900, 480))
            + gemelo(540, 1800, mira="der", alto=900, ojos="abiertos")
            + '<rect x="-40" y="1560" width="1160" height="360" fill="#4a2514" stroke="#1b0d0a" stroke-width="6"/>'
            + '<rect x="-40" y="1540" width="1160" height="40" fill="#f6c64a" stroke="#1b0d0a" stroke-width="5"/>')


def sombra():
    # Frase 11 · sombra en el suelo: la criatura en la puerta, de espaldas; el haz y la luna roja
    return (interior("#8a2a38", "#1a0a0e", 1250) + luna(180, 360, 110)
            + puerta(540, 380, 400, 870, True)
            + '<path d="M430 1250 L650 1250 L1000 1900 L80 1900 Z" fill="#f1e3c4" opacity=".4"/>'
            + '<path d="M500 1260 L580 1260 L610 1500 L700 1760 L330 1760 L440 1500 Z" fill="#0a0406" opacity=".92"/>'
            + '<path d="M515 1752 L530 1752 L522 1790 Z M610 1752 L625 1752 L617 1790 Z" fill="#f1e3c4"/>'
            + '<ellipse cx="300" cy="1650" rx="40" ry="130" fill="#0a0406" opacity=".85"/>'
            + criatura(540, 1250, 560, espalda=True))


def reaccion_tu():
    # Frase 12 · primer plano de TÚ, ojos muy abiertos
    return (interior("#a02438", "#3a1018", 1500, luz=(540, 1100, 440)) + luna(800, 400, 120)
            + tu(540, 1900, alto=1000, ojos="abiertos"))


def barra_criatura():
    # Frase 13 · la criatura se levanta detrás de la barra
    return barra(brindis=False, criat=True)


def club_noche():
    # Frase 14 · el club a toda música
    luces = "".join(f'<line x1="{120+i*210}" y1="-50" x2="{120+i*210}" y2="260" stroke="#5a3a22" stroke-width="5"/>'
                    f'<ellipse cx="{120+i*210}" cy="310" rx="110" ry="80" fill="#f6c64a" opacity=".35"/><ellipse cx="{120+i*210}" cy="300" rx="26" ry="20" fill="#f6c64a" stroke="#1b0d0a" stroke-width="4"/>'
                    for i in range(5))
    return (interior("#7a3a8a", "#1a0f22", 1500) + luces + siluetas(1560, "#0d0610")
            + persona(d, 280, 1700, 420, pose="sentada", mira="der", **MUSICO) + sombrero(280, 1700, 420, "#d9c58a", "der", "sentada", 0.7)
            + guitarra(370, 1470, -10, .95) + tu(790, 1750, mira="izq"))


def tu_duda():
    # Frase 15 · TÚ decide, de cerca
    return (interior("#7a3a9a", "#1a0f22", 1500, luz=(540, 1100, 440)) + siluetas(1500, "#0d0610") + luna(180, 420, 90)
            + tu(540, 1900, alto=1000))


def linea():
    # Frase 16 · la línea en el suelo frente a la puerta
    return (interior("#8a2e3c", "#4a2028", 1250) + puerta(540, 330, 300, 920)
            + '<rect y="1470" width="1080" height="16" fill="#f1e3c4"/>'
            + "".join(f'<rect x="{i*110}" y="1470" width="70" height="16" fill="#d9a22e"/>' for i in range(10))
            + tu(480, 1560, brazo="abajo") + gemelo(830, 1720, mira="izq", brazo="abajo"))


def pasado():
    # Frase 17 · el pasado entra por la puerta
    fig = "".join(f'<path d="M{450+i*90-36} 1250 Q{450+i*90-30} {1250-(460-i%2*70)*.7} {450+i*90} {1250-(460-i%2*70)} Q{450+i*90+30} {1250-(460-i%2*70)*.7} {450+i*90+36} 1250 Z" fill="#06020a"/>' for i in range(3))
    return (interior("#6a1e28", "#34161a", 1250) + puerta(540, 330, 340, 920)
            + '<path d="M400 1250 L680 1250 L1050 1900 L30 1900 Z" fill="#f1e3c4" opacity=".4"/>' + fig + tu(540, 1760, mira="izq"))


def cliffhanger():
    # Frase 18 · corte en suspenso: la criatura aparece detrás de TÚ
    return (interior("#7a2634", "#3a1a1e", 1500, luz=(540, 1200, 500)) + luna(820, 380, 130)
            + tu(300, 1760) + criatura(790, 1850, 1000, mira="izq"))


# (frase_inicial, función de la escena, cámara de, cámara a). Una entrada por escena del guion visual.
HISTORIA = [
    (3, calle, {"scale": 1.0}, {"scale": 1.1}),
    (4, aserradero, {"scale": 1.0}, {"scale": 1.1}),
    (5, aserradero, {"scale": 1.3, "x": -200, "y": -420}, {"scale": 1.9, "x": -260, "y": -640}),
    (6, club_obra, {"scale": 1.0}, {"scale": 1.1}),
    (7, musico_cerca, {"scale": 1.0}, {"scale": 1.14}),
    (8, puerta_club, {"scale": 1.0}, {"scale": 1.12}),
    (9, barra, {"scale": 1.0}, {"scale": 1.12}),
    (10, barra_gemelo, {"scale": 1.0}, {"scale": 1.14}),
    (11, sombra, {"scale": 1.0}, {"scale": 1.18}),
    (12, reaccion_tu, {"scale": 1.0}, {"scale": 1.16}),
    (13, barra_criatura, {"scale": 1.0}, {"scale": 1.2}),
    (14, club_noche, {"scale": 1.0}, {"scale": 1.14}),
    (15, tu_duda, {"scale": 1.0}, {"scale": 1.16}),
    (16, linea, {"scale": 1.0}, {"scale": 1.14}),
    (17, pasado, {"scale": 1.0}, {"scale": 1.18}),
    (18, cliffhanger, {"scale": 1.0}, {"scale": 1.25}),
]

# textos en pantalla: cabeceras de lugar, una ficha y la palabra clave del susto (uno a la vez)
EXTRAS = {
    3: v.cabecera("cab1", "MISSISSIPPI · AÑOS 30", v.frase(3)[0] + .2, v.frase(3)[0] + 3.2),
    4: v.ficha("fic1", "ASERRADERO", "1930 · abandonado", 4, "aserradero", 330, v.frase(4)[1]),
    6: v.cabecera("cab2", "EL CLUB · EN OBRAS", v.frase(6)[0] + .2, v.frase(6)[0] + 3.2),
    9: v.cabecera("cab3", "EL CLUB · NOCHE DE APERTURA", v.frase(9)[0] + .2, v.frase(9)[0] + 3.2),
    11: v.banner("ban1", "COLMILLOS", 11, "colmillos", 330, v.palabra(11, "colmillos") + 1.2),
}

# ---------------------------------------------------------------- firma: sala inicial → historia → sala final
n_cierre = next(i for i, t in enumerate(v.tiempos, 1) if t["texto"].lower().startswith("se trata de"))
inicio_historia = HISTORIA[0][0]
t0 = v.frase(inicio_historia)[0]
v.plano("p00", 0, t0, sala_cine(d, HISTORIA[0][1]().replace('id="', 'id="s0'), polvo_id="polvo0"),
        {"scale": 1}, {"scale": 1.1}, pintura=False, cam_dur=t0 - 1.3,
        extra_html=v.gancho_html("Imagina que inauguras un club de blues y llegan…", t0 - 1.7))
v.tw(f'tl.fromTo("#cp00",{{svgOrigin:"540 960",scale:1.1,y:0}},{{scale:2.6,y:520,duration:1.3,ease:"power2.in",immediateRender:false}},{t0-1.3:.3f});')
v.tw(f'tl.fromTo("#polvo0",{{x:0,y:0}},{{x:-90,y:40,duration:{t0:.3f},ease:"none"}},0);')
for k, (n, escena, de, a) in enumerate(HISTORIA):
    fin = v.frase(HISTORIA[k + 1][0])[0] if k + 1 < len(HISTORIA) else v.frase(n_cierre)[0]
    v.plano(f"h{k:02d}", v.frase(n)[0], fin, escena(), de, a, extra_html=EXTRAS.get(n, ""))
ini = v.frase(n_cierre)[0]
v.plano("p99", ini, v.total, sala_cine(d, HISTORIA[-1][1]().replace('id="', 'id="s9'), polvo_id="polvo9"),
        {"scale": 2.6, "y": 520}, {"scale": 1.0, "y": 0}, pintura=False, ease="power2.out", cam_dur=1.3,
        extra_html=v.tarjeta_html(TITULO, SUB, v.palabra(n_cierre, "Se")))
v.tw(f'tl.fromTo("#cp99",{{svgOrigin:"540 960",scale:1.0,y:0}},{{scale:1.22,y:-90,duration:{v.total-ini-1.3:.3f},ease:"none",immediateRender:false}},{ini+1.3:.3f});')
v.tw(f'tl.fromTo("#polvo9",{{x:0,y:0}},{{x:-220,y:90,duration:{v.total-ini:.3f},ease:"none"}},{ini:.3f});')
v.escribir()
