#!/usr/bin/env python3
"""Revisión en UN comando para el motor toon: eventos → fotogramas → ritmo → look → hoja de contacto.

Uso: python3 -I "videos tiktok/motor-toon/revisar.py" <proyecto> [--extra 12.5,40]
- Fotogramas (core/render/still.mjs) en el centro de cada plano + 0,5 s + «Se trata de» + el final.
- Ritmo: avisa de planos más largos que 2× el ritmo del género (agregar un cambio dentro del plano: gesto, objeto, cámara).
- Una imagen por frase (ref08): avisa de las frases de la historia (de más de 1,2 s) donde no empieza un plano, y de las
  frases sin palabra clave en CLAVES (pelicula.js).
- Look: validar.py sobre los fotogramas (la sala de inicio y de cierre con contraste mínimo de sala).
- revision.jpg: hoja 270x480 con el segundo de cada fotograma (la única imagen que se mira). Código 1 si algo falla.
"""
import glob
import json
import os
import pathlib
import re
import subprocess
import sys

MT = pathlib.Path(__file__).resolve().parent
LIB = pathlib.Path(os.environ.get("LEMO_OPUSCAR_HOME", pathlib.Path.home() / "lemo-opuscar"))
RITMO = {"accion": 1.8, "suspenso": 1.8, "thriller": 1.8, "ciencia ficcion": 2.3, "aventura": 2.3, "fantasia": 2.3,
         "animacion": 2.3, "comedia": 2.3, "drama": 2.8, "romance": 2.8, "terror": 2.8}


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    p = pathlib.Path(sys.argv[1]).resolve()
    r = subprocess.run(["node", "core/render/events.mjs", str(p), "--size", "1080x1920"], cwd=LIB, capture_output=True, text=True)
    if r.returncode:
        sys.exit("error en la página:\n" + (r.stderr or r.stdout)[-1200:])
    E = json.load(open(p / "events.json"))
    dur = E["dur"]
    cortes = sorted(e["t"] for e in E["ev"] if e["type"] in ("cut", "whoosh"))
    t_slam = next((e["t"] for e in E["ev"] if e["type"] == "slam"), dur - 6)
    t_hist = cortes[0] if cortes else 6
    gen = re.search(r"GENERO = '([^']+)'", (p / "pelicula.js").read_text(encoding="utf-8"))
    ritmo = RITMO.get(gen.group(1) if gen else "drama", 2.3)
    fallo = False
    tramos = list(zip(cortes, cortes[1:] + [t_slam]))
    largos = [(a, b) for a, b in tramos if b - a > 2 * ritmo + 1]
    print(f"ritmo: {gen.group(1) if gen else '?'} · {len(tramos)} planos · cambio objetivo cada {ritmo} s")
    for a, b in largos:
        print(f"  aviso ritmo: plano {a:.1f}-{b:.1f} s ({b - a:.1f} s): agregar un cambio dentro (gesto, objeto, cámara, tag)")
    # —— una imagen y una palabra clave por frase (ESTILO §0, ref08)
    import unicodedata
    norm = lambda w: re.sub(r"[^a-z0-9]", "", "".join(c for c in unicodedata.normalize("NFD", w.lower()) if not unicodedata.combining(c)))
    FR = json.load(open(p / "voz/tiempos.json", encoding="utf-8"))
    src = (p / "pelicula.js").read_text(encoding="utf-8")
    m = re.search(r"CLAVES\s*=\s*\[(.*?)\]", src, re.S)
    claves = {norm(c) for c in re.findall(r"['\"]([^'\"]+)['\"]", m.group(1))} if m else set()
    sin_plano, sin_clave = [], []
    for n, F in enumerate(FR, 1):
        if F["inicio"] < t_hist - .05 or F["inicio"] >= t_slam - .3:
            continue
        if F["fin"] - F["inicio"] > 1.2 and not any(abs(c - F["inicio"]) < .5 for c in cortes):
            sin_plano.append(n)
        if not any(norm(w["p"]) in claves for w in F["palabras"]):
            sin_clave.append(n)
    if sin_plano:
        print(f"  aviso imagen por frase: sin plano propio en las frases {', '.join(map(str, sin_plano))} (una imagen literal por frase)")
    if sin_clave:
        print(f"  aviso palabra clave: frases sin CLAVE: {', '.join(map(str, sin_clave))}")
    tiempos = sorted({.5, round(t_slam + .6, 2), round(dur - .3, 2)} | {round((a + b) / 2, 2) for a, b in tramos})
    if "--extra" in sys.argv:
        tiempos = sorted(set(tiempos) | {float(x) for x in sys.argv[sys.argv.index("--extra") + 1].split(",")})
    out = p / "stills"
    for f in glob.glob(str(out / "*.jpg")):
        os.remove(f)
    r = subprocess.run(["node", "core/render/still.mjs", str(p), *[f"{t:g}" for t in tiempos], "--size", "1080x1920"],
                       cwd=LIB, capture_output=True, text=True)
    if r.returncode:
        sys.exit("error al renderizar fotogramas:\n" + (r.stderr or r.stdout)[-1200:])
    sala = f"0-{t_hist:.2f},{t_slam - 1.5:.2f}-{dur:.2f}"
    v = subprocess.run([sys.executable, "-I", str(MT.parent / "motor/validar.py"), str(out) + os.sep, "--sala", sala], capture_output=True, text=True)
    print(v.stdout.strip())
    fallo |= v.returncode != 0
    from PIL import Image, ImageDraw, ImageFont
    fs = sorted(glob.glob(str(out / "t_*.jpg")), key=lambda f: float(re.search(r"t_([0-9.]+)\.jpg", f).group(1)))
    w, h, col = 270, 480, 6
    filas = (len(fs) + col - 1) // col
    im = Image.new("RGB", (w * col, (h + 34) * filas), "#111")
    dr = ImageDraw.Draw(im)
    fnt = ImageFont.load_default(size=22)
    for i, f in enumerate(fs):
        x, y = (i % col) * w, (i // col) * (h + 34)
        im.paste(Image.open(f).resize((w, h)), (x, y + 34))
        dr.text((x + 8, y + 6), re.search(r"t_([0-9.]+)\.jpg", f).group(1) + " s", fill="#f4ead2", font=fnt)
    im.save(p / "revision.jpg", quality=86)
    print(f"hoja: {p / 'revision.jpg'} ({len(fs)} fotogramas)")
    sys.exit(1 if fallo else 0)


if __name__ == "__main__":
    main()
