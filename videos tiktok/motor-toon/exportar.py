#!/usr/bin/env python3
"""Render final (≈1,5 min) + validación + vista previa liviana, en UN comando.

Uso: python3 -I "videos tiktok/motor-toon/exportar.py" <proyecto> <AAAA-MM-DD-titulo>
Escribe exportables/<nombre>.mp4 (1080x1920, 24 fps, −14 LUFS) e instrucciones/<nombre>/final-liviano.mp4.
"""
import os
import pathlib
import subprocess
import sys

MT = pathlib.Path(__file__).resolve().parent
RAIZ = MT.parent


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    p, nombre = pathlib.Path(sys.argv[1]).resolve(), sys.argv[2]
    salida = RAIZ / "exportables" / f"{nombre}.mp4"
    salida.parent.mkdir(parents=True, exist_ok=True)   # en un proyecto nuevo (skill motor-toon) la carpeta no existe
    r = subprocess.run(["sh", str(MT / "construir.sh"), str(p), str(salida)], capture_output=True, text=True)
    if r.returncode or not salida.exists():
        sys.exit("falló la construcción:\n" + (r.stderr or r.stdout)[-1500:])
    import json
    E = json.load(open(p / "events.json"))
    cortes = sorted(e["t"] for e in E["ev"] if e["type"] in ("cut", "whoosh"))
    t_slam = next((e["t"] for e in E["ev"] if e["type"] == "slam"), E["dur"] - 6)
    v = subprocess.run([sys.executable, "-I", str(RAIZ / "motor/validar.py"), str(salida),
                        "--fundidos", ",".join(f"{t:.2f}" for t in cortes),
                        "--sala", f"0-{cortes[0]:.2f},{t_slam - 1.5:.2f}-{E['dur']:.2f}"], capture_output=True, text=True)
    liviano = RAIZ / "instrucciones" / nombre / "final-liviano.mp4"
    liviano.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(salida), "-vf", "scale=720:1280", "-c:v", "libx264", "-crf", "26",
                    "-c:a", "aac", "-b:a", "128k", str(liviano)], check=True)
    print(v.stdout.strip())
    print(f"final: {salida} ({salida.stat().st_size // 1_000_000} MB) · vista previa: {liviano}")
    sys.exit(v.returncode)


if __name__ == "__main__":
    main()
