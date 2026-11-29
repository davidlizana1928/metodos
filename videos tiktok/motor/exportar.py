#!/usr/bin/env python3
"""Render final + validación + vista previa liviana, en UN comando (lanzarlo en segundo plano y esperar la notificación).

Uso:
  python3 -I "videos tiktok/motor/exportar.py" <proyecto> <AAAA-MM-DD-titulo> --sala INI-FIN[,INI-FIN]

Escribe:
  videos tiktok/exportables/<nombre>.mp4         (1080x1920, para publicar)
  videos tiktok/instrucciones/<nombre>/final-liviano.mp4  (720p, para enviar al usuario)
y valida el MP4 (duración, quietud, look; fundidos exentos con fundidos.txt).
"""
import os
import pathlib
import subprocess
import sys

MOTOR = pathlib.Path(__file__).resolve().parent
RAIZ = MOTOR.parent
ENV = dict(os.environ, NODE_USE_ENV_PROXY="1", NODE_NO_WARNINGS="1")


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    p, nombre = pathlib.Path(sys.argv[1]).resolve(), sys.argv[2]
    salida = RAIZ / "exportables" / f"{nombre}.mp4"
    r = subprocess.run(["npx", "hyperframes", "render", "-o", str(salida), "--quiet"], cwd=p, env=ENV,
                       capture_output=True, text=True)
    if r.returncode or not salida.exists():
        sys.exit("render falló:\n" + (r.stderr or r.stdout)[-800:])
    cmd = [sys.executable, "-I", str(MOTOR / "validar.py"), str(salida)]
    if (p / "fundidos.txt").exists():
        cmd += ["--fundidos", (p / "fundidos.txt").read_text().strip()]
    if "--sala" in sys.argv:
        cmd += ["--sala", sys.argv[sys.argv.index("--sala") + 1]]
    v = subprocess.run(cmd, capture_output=True, text=True)
    liviano = RAIZ / "instrucciones" / nombre / "final-liviano.mp4"
    liviano.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(salida), "-vf", "scale=720:1280", "-c:v", "libx264",
                    "-crf", "26", "-c:a", "aac", "-b:a", "128k", str(liviano)], check=True)
    print(v.stdout.strip())
    print(f"final: {salida} ({salida.stat().st_size // 1_000_000} MB) · vista previa: {liviano}")
    sys.exit(v.returncode)


if __name__ == "__main__":
    main()
