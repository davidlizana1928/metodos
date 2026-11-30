#!/usr/bin/env sh
# Prepara el motor toon (Sci-Fi Sitcom Toon de lemo-opuscar) en un contenedor nuevo.
# Uso: sh "videos tiktok/motor-toon/instalar.sh"
set -e
M=$(cd "$(dirname "$0")" && pwd)
LIB=${LEMO_OPUSCAR_HOME:-$HOME/lemo-opuscar}
REPO=https://github.com/lemomo-ai/lemo-opuscar.git
if [ ! -f "$LIB/AGENTS.md" ]; then
  git clone --quiet --depth 1 --filter=blob:none --sparse --branch main "$REPO" "$LIB"
  (cd "$LIB" && git sparse-checkout set --no-cone '/*' '!/styles/*/demo/' '!/styleboard/' '!/docs/readme/' && git config lemo.managed true)
fi
# paquetes de la librería (núcleo + voz + música), una sola vez
SETUP=$(ls -d /root/.claude/skills/synced/*/lemo-opuscar/scripts/setup.sh 2>/dev/null | head -1)
if [ -n "$SETUP" ]; then sh "$SETUP" deps voice music >/dev/null 2>&1 || true
else (cd "$LIB" && npm install --no-audit --no-fund --loglevel=error && node node_modules/playwright-core/cli.js install chromium-headless-shell && python3 -m venv .venv && .venv/bin/python -m pip install -q -r requirements.txt) || true; fi
# ffmpeg 7+ para mux.sh (Ubuntu trae 6): binario estático de imageio-ffmpeg
if [ ! -x /root/ff9/bin/ffmpeg ]; then
  pip install -q --target /root/ff7py imageio-ffmpeg >/dev/null 2>&1 || true
  F=$(ls /root/ff7py/imageio_ffmpeg/binaries/ffmpeg-linux-* 2>/dev/null | head -1)
  [ -n "$F" ] && mkdir -p /root/ff9/bin && ln -sf "$F" /root/ff9/bin/ffmpeg && ln -sf "$(command -v ffprobe)" /root/ff9/bin/ffprobe
fi
# fuentes del estilo (SIL OFL)
sh "$M/fonts.sh" "$M/plantilla/fonts" >/dev/null
echo "Motor toon listo: LIB=$LIB · ffmpeg $(/root/ff9/bin/ffmpeg -version 2>/dev/null | head -1 | cut -d' ' -f3)"
