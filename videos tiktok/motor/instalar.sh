#!/usr/bin/env bash
# Reinstala el motor de video en un contenedor nuevo. Uso: bash "videos tiktok/motor/instalar.sh"
set -e
D=$(cd "$(dirname "$0")" && pwd)   # ruta absoluta: "videos tiktok" lleva espacio y el cd la rompía
cd "$D"
npm install
npx hyperframes telemetry disable >/dev/null 2>&1 || true
pip install -q yt-dlp || true
# voz Alex (Kokoro em_alex, modelo v1.0, velocidad 1.1, pausas 0,12/0,35 s en voz.py): versiones FIJAS,
# las mismas con que la voz salió fluida (04-12-2026). No subirlas sin probar la voz antes; si se cambian, también en motor-toon/instalar.sh.
VOZ_PKGS="kokoro-onnx==0.6.1 soundfile==0.14.0"
pip install -q $VOZ_PKGS || pip install -q --break-system-packages $VOZ_PKGS || true
python3 -c "import kokoro_onnx, soundfile" 2>/dev/null && echo "Voz Alex lista (kokoro-onnx 0.6.1)" || echo "AVISO: falta la voz Alex (kokoro-onnx/soundfile)"
# Blender (3D), instalado para más adelante
command -v blender >/dev/null || apt-get install -y -qq blender || true
# Skills de HyperFrames: el repo ya las trae en .claude/skills. Para refrescarlas:
#   npx hyperframes skills update
sh "$D/../motor-toon/instalar.sh" || true
echo "Motor listo: HyperFrames, Remotion, ffmpeg, yt-dlp, Blender"
