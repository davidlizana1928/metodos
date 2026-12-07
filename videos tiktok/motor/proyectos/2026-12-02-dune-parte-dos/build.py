#!/usr/bin/env python3
"""Dune: Parte dos (2024) · escenas del guion visual (instrucciones/2026-12-02-dune-parte-dos/guion-visual.txt)."""
import pathlib
import sys

AQUI = pathlib.Path(__file__).resolve().parent
MOTOR = AQUI.parent.parent
sys.path[:0] = [str(MOTOR), str(MOTOR / "biblioteca")]
from ensamble import Video  # noqa: E402
from svgkit import (persona, sillon, silla, mesa, lampara_pie, planta, sala_cine, espectador_pie, lluvia, tono)  # noqa: E402,F401
import escenarios as E  # noqa: E402

# Paleta (3 colores del guion visual) y género (fija el ritmo, ESTILO §5)
PALETA = {"acento": "#D9A441", "oscuro": "#1B1410", "claro": "#F2E6C9"}
v = Video(AQUI, MOTOR.parent / "instrucciones/2026-12-02-dune-parte-dos/voz/tiempos.json", paleta=PALETA, genero="ciencia-ficcion")
d, F = v.d, v.F
E.usar(d, F)
TITULO, SUB = "Dune: Parte dos", "2024"

# ---------------------------------------------------------------- FICHA DE CONTINUIDAD (ESTILO §7.1 b)
# Mismo personaje en todas las escenas: túnica oscura, chal dorado, silueta de perfil.
PROTA = dict(torso="#6a4f36", piernas="#4a3a2a", pelo="corto_oscuro", pelo_color="#2a1c14", piel="#c8906a", chal="#D9A441")
# Figura secundaria (grupo del desierto): túnica clara.
GENTE = dict(torso="#7a5a3a", piernas="#5a4632", pelo="corto_oscuro", pelo_color="#3a2a1c", piel="#b57e5c", chal="#F2E6C9")


def _cielo(id_, noche=False):
    if noche:
        return d.lineal(f"cielo_{id_}", [(0, "#0d0a14", 1), (1, "#2a1a14", 1)])
    return d.lineal(f"cielo_{id_}", [(0, "#f8d58a", 1), (1, "#e88a3a", 1)])


def _arena(id_):
    return d.lineal(f"arena_{id_}", [(0, "#e0a040", 1), (1, "#7a4418", 1)])


def _desierto(id_, sol=True, velo=0.0):
    """Fondo del desierto: cielo, sol y dunas en capas. `velo` oscurece (tormenta, visión)."""
    cielo = _cielo(id_)
    arena = _arena(id_)
    s = [f'<rect width="1080" height="1920" fill="{cielo}"/>']
    if sol:
        s.append('<circle cx="540" cy="560" r="170" fill="#D9A441" opacity=".35"/>'
                 '<circle cx="540" cy="560" r="120" fill="#fff3c4"/>')
    s.append(f'<path d="M0 1180 Q270 1000 540 1150 T1080 1110 V1920 H0 Z" fill="{arena}"/>')
    s.append(f'<path d="M0 1340 Q300 1220 620 1330 T1080 1300 V1920 H0 Z" fill="{tono("#c07a30", -.1)}"/>')
    if velo:
        s.append(f'<rect width="1080" height="1920" fill="#1B1410" opacity="{velo}"/>')
    return "".join(s)


# ---------------------------------------------------------------- escenas (devuelven SVG, sin parámetros)
def escena_desierto():
    # Frase 3 · Sala → desierto abierto: el hombre de perfil camina por la arena.
    return _desierto("e1") + persona(d, 540, 1520, 420, pose="pie", mira="der", **PROTA)


def escena_campamento():
    # Frase 5 · Campamento: tiendas bajas, personas sentadas, el hombre llega a la entrada.
    tiendas = ('<path d="M150 1420 L300 1200 L450 1420 Z" fill="#5a3a22"/>'
               '<path d="M640 1400 L780 1210 L920 1400 Z" fill="#6a4426"/>')
    return (_desierto("e2") + tiendas
            + persona(d, 330, 1560, 300, pose="sentada", mira="der", **GENTE)
            + persona(d, 700, 1560, 300, pose="sentada", mira="izq", **GENTE)
            + persona(d, 900, 1560, 420, pose="pie", mira="izq", **PROTA))


def escena_tormenta():
    # Frase 7 · Tormenta: muro de arena avanza, el hombre se cubre con la tela.
    muro = d.lineal("muro_e3", [(0, "#c98a3a", 1), (1, "#6a3a14", 1)])
    return (_desierto("e3", sol=False, velo=0)
            + f'<rect y="700" width="1080" height="1100" fill="{muro}" opacity=".6"/>'
            + lluvia("arena_e3", seed=7, n=160, color="#e8c27a")
            + persona(d, 540, 1560, 420, pose="pie", mira="der", **PROTA))


def escena_vision():
    # Frase 9 · Visión: pantalla oscura con destellos dorados; el hombre se arrodilla.
    halo = d.lineal("halo_e4", [(0, "#7fb4e0", .85), (1, "#7fb4e0", 0)])
    return ('<rect width="1080" height="1920" fill="#5a3c22"/>'
            f'<circle cx="540" cy="1300" r="520" fill="{halo}"/>'
            '<circle cx="300" cy="700" r="6" fill="#F2E6C9"/><circle cx="800" cy="480" r="5" fill="#F2E6C9"/>'
            '<ellipse cx="540" cy="1640" rx="420" ry="90" fill="none" stroke="#D9A441" stroke-width="5" opacity=".7"/>'
            + persona(d, 540, 1660, 330, pose="arrodillado", mira="der", **PROTA))


def escena_alianza():
    # Frase 11 · Alianza: dos siluetas frente a frente; el hombre extiende la mano.
    return (_desierto("e5")
            + persona(d, 330, 1560, 420, pose="pie", mira="der", **GENTE)
            + persona(d, 760, 1560, 420, pose="pie", mira="izq", **PROTA))


def escena_grieta():
    # Frase 13 · Corte en suspenso: el hombre al borde de una grieta en la arena.
    grieta = d.lineal("grieta_e6", [(0, "#2a1a10", 1), (1, "#0d0806", 1)])
    return (_desierto("e6")
            + f'<path d="M0 1520 L340 1500 L430 1640 L540 1520 L1080 1540 V1920 H0 Z" fill="{grieta}"/>'
            + persona(d, 280, 1460, 420, pose="pie", mira="der", **PROTA))


def escena_hueco():
    # Frase 15 · El desierto se abre: la arena cae hacia el hueco.
    grieta = d.lineal("hueco_e7", [(0, "#2a1a10", 1), (1, "#000", 1)])
    return (_desierto("e7")
            + f'<ellipse cx="540" cy="1700" rx="520" ry="150" fill="{grieta}"/>'
            + lluvia("arena_e7", seed=11, n=120, color="#e8c27a", x0=200, y0=1300, w=680, h=400)
            + persona(d, 260, 1440, 420, pose="pie", mira="der", **PROTA))


# (frase_inicial, función de la escena, cámara de, cámara a). Una entrada por escena del guion visual.
HISTORIA = [
    (3, escena_desierto, {"scale": 1.0}, {"scale": 1.08}),
    (5, escena_campamento, {"scale": 1.0}, {"scale": 1.08}),
    (7, escena_tormenta, {"scale": 1.0}, {"scale": 1.1}),
    (9, escena_vision, {"scale": 1.0}, {"scale": 1.08}),
    (11, escena_alianza, {"scale": 1.0}, {"scale": 1.06}),
    (13, escena_grieta, {"scale": 1.0}, {"scale": 1.12}),
    (15, escena_hueco, {"scale": 1.0}, {"scale": 1.12}),
]

# ---------------------------------------------------------------- firma: sala inicial → historia → sala final
n_cierre = next(i for i, t in enumerate(v.tiempos, 1) if t["texto"].lower().startswith("se trata de"))
inicio_historia = HISTORIA[0][0]
t0 = v.frase(inicio_historia)[0]
v.plano("p00", 0, t0, sala_cine(d, HISTORIA[0][1]().replace('id="', 'id="s0'), polvo_id="polvo0"),
        {"scale": 1}, {"scale": 1.1}, pintura=False, cam_dur=t0 - 1.3,
        extra_html=v.gancho_html("Imagina que un planeta entero vive bajo un sol…", t0 - 1.7))
v.tw(f'tl.fromTo("#cp00",{{svgOrigin:"540 960",scale:1.1,y:0}},{{scale:2.6,y:520,duration:1.3,ease:"power2.in",immediateRender:false}},{t0-1.3:.3f});')
v.tw(f'tl.fromTo("#polvo0",{{x:0,y:0}},{{x:-90,y:40,duration:{t0:.3f},ease:"none"}},0);')
for k, (n, escena, de, a) in enumerate(HISTORIA):
    fin = v.frase(HISTORIA[k + 1][0])[0] if k + 1 < len(HISTORIA) else v.frase(n_cierre)[0]
    v.plano(f"h{k:02d}", v.frase(n)[0], fin, escena(), de, a)
ini = v.frase(n_cierre)[0]
v.plano("p99", ini, v.total, sala_cine(d, HISTORIA[-1][1]().replace('id="', 'id="s9'), polvo_id="polvo9"),
        {"scale": 2.6, "y": 520}, {"scale": 1.0, "y": 0}, pintura=False, ease="power2.out", cam_dur=1.3,
        extra_html=v.tarjeta_html(TITULO, SUB, v.palabra(n_cierre, "Se")))
v.tw(f'tl.fromTo("#cp99",{{svgOrigin:"540 960",scale:1.0,y:0}},{{scale:1.22,y:-90,duration:{v.total-ini-1.3:.3f},ease:"none",immediateRender:false}},{ini+1.3:.3f});')
v.tw(f'tl.fromTo("#polvo9",{{x:0,y:0}},{{x:-220,y:90,duration:{v.total-ini:.3f},ease:"none"}},{ini:.3f});')
v.escribir()
