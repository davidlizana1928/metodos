#!/usr/bin/env bash
# Reinstala el motor de video en un contenedor nuevo. Uso: bash "videos tiktok/motor/instalar.sh"
set -e
D=$(cd "$(dirname "$0")" && pwd)   # ruta absoluta: "videos tiktok" lleva espacio y el cd la rompía
cd "$D"
npm install
npx hyperframes telemetry disable >/dev/null 2>&1 || true
pip install -q yt-dlp || true
# voz Alex (Kokoro) y audio: sin estos paquetes nuevo.py falla al generar la voz
pip install -q kokoro-onnx soundfile || pip install -q --break-system-packages kokoro-onnx soundfile || true
# Blender (3D), instalado para más adelante
command -v blender >/dev/null || apt-get install -y -qq blender || true
# Skills de HyperFrames: el repo ya las trae en .claude/skills. Para refrescarlas:
#   npx hyperframes skills update
sh "$D/../motor-toon/instalar.sh" || true
echo "Motor listo: HyperFrames, Remotion, ffmpeg, yt-dlp, Blender"
