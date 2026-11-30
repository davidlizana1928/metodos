#!/usr/bin/env python3
"""Revisión completa en UN comando (ahorra vueltas de Claude): build → check → fotogramas → validación → hoja.

Uso:
  python3 -I "videos tiktok/motor/revisar.py" <proyecto> --sala INI-FIN[,INI-FIN] [--extra 12.5,40]

Hace:
  1. python3 build.py (si existe) en el proyecto.
  2. npx hyperframes check --json: imprime solo errores (los avisos de Studio se ignoran).
  3. snapshot en el centro de cada plano + 0,5 s + el final (+ --extra).
  4. validar.py sobre esos fotogramas (con --sala y fundidos.txt).
  5. revision.jpg: hoja de contacto 270x480 con el segundo de cada fotograma (la única imagen que Claude mira).
Salida corta: OK o la lista de fallas. Código 1 si algo falla.
"""
import glob
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys

MOTOR = pathlib.Path(__file__).resolve().parent
ENV = dict(os.environ, NODE_USE_ENV_PROXY="1", NODE_NO_WARNINGS="1")


def sh(cmd, cwd):
    return subprocess.run(cmd, cwd=cwd, env=ENV, capture_output=True, text=True)


def coherencia(p, html):
    """Ritmo y coherencia, automático. Imprime cada problema con su arreglo. Devuelve True si hay fallas."""
    problemas, avisos = [], []
    rj = p / "ritmo.json"
    if rj.exists():
        meta = json.load(open(rj))
        lo, hi = meta["ritmo"]
        eventos = sorted(float(x) for x in re.findall(r",([0-9.]+)\);", html))
        for pid, a, b in meta["planos"]:
            evs = sorted({a} | {e for e in eventos if a <= e < b} | {b})
            hueco = max((y - x for x, y in zip(evs, evs[1:])), default=0)
            if hueco > hi + 0.6:
                problemas.append(f"ritmo: plano {pid} ({a:.1f}-{b:.1f} s) pasa {hueco:.1f} s sin cambio (máx. {hi} s): agregar un movimiento o una aparición")
        if not meta.get("paleta"):
            avisos.append("coherencia: sin paleta de la película (Video(paleta=…))")
        print(f"ritmo: {meta['genero']} {lo}-{hi} s · {meta['acentos']} acentos automáticos")
    else:
        avisos.append("ritmo: sin ritmo.json (usar ensamble.Video con genero=…)")
    t_fichas = sorted(float(x) for x in re.findall(r'tl\.fromTo\("#f[^"]*",\{opacity:0,y:24[^;]*,([0-9.]+)\);', html))
    for x, y in zip(t_fichas, t_fichas[1:]):
        if y - x < 10:
            problemas.append(f"fichas: dos fichas a {y - x:.1f} s ({x:.1f} y {y:.1f} s); mínimo 10 s entre fichas")
    src = (p / "build.py").read_text(encoding="utf-8") if (p / "build.py").exists() else ""
    sueltos = [l.strip()[:80] for l in src.splitlines() if "persona(" in l and "**" not in l and "def " not in l]
    if sueltos:
        avisos.append(f"coherencia: {len(sueltos)} persona(...) sin ficha de continuidad (**PERSONAJE): {sueltos[0]}")
    if re.search(r"espectador_pie\(", src):
        avisos.append("coherencia: el Espectador aparece fuera de la sala (solo va en la sala de inicio y de cierre)")
    for x in problemas:
        print("  FALLA", x)
    for x in avisos:
        print("  aviso", x)
    if not problemas:
        print("ritmo y coherencia: OK" + (f" ({len(avisos)} avisos)" if avisos else ""))
    return bool(problemas)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    p = pathlib.Path(sys.argv[1]).resolve()
    arg = lambda k: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else None
    fallo = False
    if (p / "build.py").exists():
        r = sh([sys.executable, "-I", "build.py"], p)
        print(r.stdout.strip() or r.stderr.strip()[-400:])
        if r.returncode:
            sys.exit(1)
    r = sh(["npx", "hyperframes", "check", "--json"], p)
    try:
        rep = json.loads(r.stdout[r.stdout.index("{"):])
        errores = []

        def walk(o):
            if isinstance(o, dict):
                if o.get("severity") == "error":
                    errores.append(f'{o.get("code")}: {str(o.get("message"))[:140]}')
                for v in o.values():
                    walk(v)
            elif isinstance(o, list):
                for v in o:
                    walk(v)
        walk(rep)
        print("check:", "OK" if not errores else f"{len(errores)} errores")
        for e in sorted(set(errores)):
            print("  -", e)
        fallo |= bool(errores)
    except ValueError:
        print("check: sin JSON", r.stderr[-300:])
    html = (p / "index.html").read_text(encoding="utf-8")
    fallo |= coherencia(p, html)
    planos = [(float(a), float(b)) for a, b in re.findall(r'data-start="([0-9.]+)" data-duration="([0-9.]+)" data-track-index="0"', html)]
    total = float(re.search(r'id="root"[^>]*data-duration="([0-9.]+)"', html).group(1))
    tiempos = sorted({0.5, round(total - 0.3, 2)} | {round(a + min(b, 6) / 2, 2) for a, b in planos})
    if arg("--extra"):
        tiempos = sorted(set(tiempos) | {float(x) for x in arg("--extra").split(",")})
    shutil.rmtree(p / ".hyperframes/artifacts/snapshots", ignore_errors=True)
    sh(["npx", "hyperframes", "snapshot", "--at", ",".join(f"{t:g}" for t in tiempos)], p)
    carpeta = max(glob.glob(str(p / ".hyperframes/artifacts/snapshots/*")), key=os.path.getmtime) + os.sep
    cmd = [sys.executable, "-I", str(MOTOR / "validar.py"), carpeta]
    if arg("--sala"):
        cmd += ["--sala", arg("--sala")]
    r = sh(cmd, p)
    print(r.stdout.strip())
    fallo |= r.returncode != 0
    from PIL import Image, ImageDraw, ImageFont
    fs = sorted(glob.glob(carpeta + "*.png"))
    w, h, col = 270, 480, 6
    filas = (len(fs) + col - 1) // col
    im = Image.new("RGB", (w * col, (h + 34) * filas), "#111")
    dr = ImageDraw.Draw(im)
    fnt = ImageFont.load_default(size=22)
    for i, f in enumerate(fs):
        x, y = (i % col) * w, (i // col) * (h + 34)
        im.paste(Image.open(f).resize((w, h)), (x, y + 34))
        t = re.search(r"at-([0-9.]+)s", f).group(1)
        dr.text((x + 8, y + 6), f"{float(t):.1f} s", fill="#f4ead2", font=fnt)
    im.save(p / "revision.jpg", quality=86)
    print(f"hoja: {p / 'revision.jpg'} ({len(fs)} fotogramas)")
    sys.exit(1 if fallo else 0)


if __name__ == "__main__":
    main()
