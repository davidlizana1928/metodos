#!/bin/sh
# construir.sh <proyecto> <salida.mp4>: eventos → música → mezcla → render 1080x1920 a 24 fps → mux a −14 LUFS
set -e
P=$(cd "$1" && pwd); OUT=$2; LIB=${LEMO_OPUSCAR_HOME:-$HOME/lemo-opuscar}; M=$(cd "$(dirname "$0")" && pwd)
PY=$LIB/.venv/bin/python
cd "$LIB"
node core/render/events.mjs "$P" --size 1080x1920 >/dev/null
$PY "$M/musica.py" "$P"
$PY "$M/mezcla.py" "$P" "$LIB"
mkdir -p "$P/out"
node core/render/video.mjs "$P" --size 1080x1920 --fps 24 --workers ${WORKERS:-3} --out "$P/out/video.mp4"
PATH=/root/ff9/bin:$PATH sh core/render/mux.sh "$P/out/video.mp4" "$P/mix.wav" "$OUT" 24 1
