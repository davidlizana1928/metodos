#!/usr/bin/env python3
"""Crea un video nuevo listo para llenar, en UN comando: voz Alex + proyecto HyperFrames + build.py con la firma.

Uso:
  python3 -I "videos tiktok/motor/nuevo.py" <AAAA-MM-DD-titulo> <guion-voz.txt> "<TÍTULO EN CHILE>" <año> [--genero drama] [--voz carpeta_existente]

Hace:
  1. instrucciones/<nombre>/: copia el guion y genera la voz (voz.py) → voz/voz.wav + voz/tiempos.json.
  2. motor/proyectos/<nombre>/: hyperframes init (9:16) + assets/audio/voz.mp3 (con 1 s de silencio final).
  3. build.py con la firma ya armada: sala inicial con el gancho y entrada a la pantalla, una escena de
     relleno por frase (para reemplazar) y sala final con la tarjeta del título en «Se trata de».
Después: escribir las escenas en build.py y correr revisar.py.
"""
import os
import pathlib
import shutil
import subprocess
import sys

MOTOR = pathlib.Path(__file__).resolve().parent
RAIZ = MOTOR.parent
ENV = dict(os.environ, NODE_USE_ENV_PROXY="1", NODE_NO_WARNINGS="1")

PLANTILLA = '''#!/usr/bin/env python3
"""{titulo} ({anio}) · generado por nuevo.py. Reemplazar las escenas de relleno por las del guion visual."""
import pathlib
import sys

AQUI = pathlib.Path(__file__).resolve().parent
MOTOR = AQUI.parent.parent
sys.path[:0] = [str(MOTOR), str(MOTOR / "biblioteca")]
from ensamble import Video  # noqa: E402
from svgkit import (persona, sillon, silla, mesa, lampara_pie, planta, sala_cine, espectador_pie, lluvia, tono)  # noqa: E402,F401
import escenarios as E  # noqa: E402

# Paleta (3 colores del guion visual) y género (fija el ritmo, ESTILO §5)
PALETA = {{"acento": "#e0a526", "oscuro": "#14202a", "claro": "#f4ead2"}}
v = Video(AQUI, MOTOR.parent / "instrucciones/{nombre}/voz/tiempos.json", paleta=PALETA, genero="{genero}")
d, F = v.d, v.F
E.usar(d, F)
TITULO, SUB = "{titulo}", "{anio}"

# ---------------------------------------------------------------- FICHA DE CONTINUIDAD (ESTILO §7.1 b)
# Cada personaje, objeto y lugar que se repite se define aquí una vez y se reutiliza idéntico.
# Personajes: dicts para persona(**X)
# PROTA = dict(torso="#1d6f86", piernas="#3b3f4a", pelo="moño_blanco", pelo_color="#f2f2ee", piel="#e8b898")

# ---------------------------------------------------------------- escenas de la historia (devuelven SVG)
def relleno(noche=False):
    return E.living(noche=noche)


# (frase_inicial, función de la escena, cámara de, cámara a). Una entrada por escena del guion visual.
HISTORIA = [{historia}]

# ---------------------------------------------------------------- firma: sala inicial → historia → sala final
n_cierre = next(i for i, t in enumerate(v.tiempos, 1) if t["texto"].lower().startswith("se trata de"))
inicio_historia = HISTORIA[0][0]
t0 = v.frase(inicio_historia)[0]
v.plano("p00", 0, t0, sala_cine(d, HISTORIA[0][1]().replace('id="', 'id="s0'), polvo_id="polvo0"),
        {{"scale": 1}}, {{"scale": 1.1}}, pintura=False, cam_dur=t0 - 1.3,
        extra_html=v.gancho_html("{gancho}", t0 - 1.7))
v.tw(f'tl.fromTo("#cp00",{{{{svgOrigin:"540 960",scale:1.1,y:0}}}},{{{{scale:2.6,y:520,duration:1.3,ease:"power2.in",immediateRender:false}}}},{{t0-1.3:.3f}});')
v.tw(f'tl.fromTo("#polvo0",{{{{x:0,y:0}}}},{{{{x:-90,y:40,duration:{{t0:.3f}},ease:"none"}}}},0);')
for k, (n, escena, de, a) in enumerate(HISTORIA):
    fin = v.frase(HISTORIA[k + 1][0])[0] if k + 1 < len(HISTORIA) else v.frase(n_cierre)[0]
    v.plano(f"h{{k:02d}}", v.frase(n)[0], fin, escena(), de, a)
ini = v.frase(n_cierre)[0]
v.plano("p99", ini, v.total, sala_cine(d, HISTORIA[-1][1]().replace('id="', 'id="s9'), polvo_id="polvo9"),
        {{"scale": 2.6, "y": 520}}, {{"scale": 1.0, "y": 0}}, pintura=False, ease="power2.out", cam_dur=1.3,
        extra_html=v.tarjeta_html(TITULO, SUB, v.palabra(n_cierre, "Se")))
v.tw(f'tl.fromTo("#cp99",{{{{svgOrigin:"540 960",scale:1.0,y:0}}}},{{{{scale:1.22,y:-90,duration:{{v.total-ini-1.3:.3f}},ease:"none",immediateRender:false}}}},{{ini+1.3:.3f}});')
v.tw(f'tl.fromTo("#polvo9",{{{{x:0,y:0}}}},{{{{x:-220,y:90,duration:{{v.total-ini:.3f}},ease:"none"}}}},{{ini:.3f}});')
v.escribir()
'''


def main():
    a = sys.argv[1:]
    if len(a) < 4:
        sys.exit(__doc__)
    nombre, guion, titulo, anio = a[0], pathlib.Path(a[1]).resolve(), a[2], a[3]
    inst = RAIZ / "instrucciones" / nombre
    inst.mkdir(parents=True, exist_ok=True)
    if guion != (inst / "guion-voz.txt").resolve():
        shutil.copy(guion, inst / "guion-voz.txt")
    voz = pathlib.Path(a[a.index("--voz") + 1]).resolve() if "--voz" in a else inst / "voz"
    if not (voz / "tiempos.json").exists():
        subprocess.run([sys.executable, "-I", str(MOTOR / "voz.py"), str(inst / "guion-voz.txt"), str(voz)], check=True)
    proy = MOTOR / "proyectos" / nombre
    if not proy.exists():
        subprocess.run(["npx", "hyperframes", "init", str(proy), "--non-interactive", "--skip-skills", "--resolution", "portrait"],
                       cwd=MOTOR, env=ENV, check=True, capture_output=True)
    (proy / "assets/audio").mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(voz / "voz.wav"), "-af", "apad=pad_dur=1", "-b:a", "192k",
                    str(proy / "assets/audio/voz.mp3")], check=True)
    if voz != inst / "voz":
        (inst / "voz").mkdir(exist_ok=True)
        shutil.copy(voz / "tiempos.json", inst / "voz/tiempos.json")
    import json
    t = json.load(open(inst / "voz/tiempos.json", encoding="utf-8"))
    cierre = next(i for i, x in enumerate(t, 1) if x["texto"].lower().startswith("se trata de"))
    # gancho en pantalla: primeras palabras de la frase 1, cortas
    gancho = " ".join(t[0]["texto"].split()[:9]).rstrip(",") + "…"
    historia = ", ".join(f'({n}, relleno, {{"scale": 1.0}}, {{"scale": 1.08}})' for n in range(3, cierre, 2))
    genero = a[a.index("--genero") + 1] if "--genero" in a else "drama"
    (proy / "build.py").write_text(PLANTILLA.format(titulo=titulo, anio=anio, nombre=nombre, historia=historia, genero=genero,
                                                   gancho=gancho.replace('"', "'")), encoding="utf-8")
    print(f"listo: {proy}/build.py · {len(t)} frases · cierre en la frase {cierre} · {t[-1]['fin'] + 1:.1f} s")


if __name__ == "__main__":
    main()
