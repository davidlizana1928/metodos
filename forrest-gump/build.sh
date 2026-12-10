#!/bin/sh
# Reconstruye el corto completo: voces → subtítulos → eventos → mezcla → video → master
set -e
LIB=/home/user/metodos/lemo-opuscar
P="$(cd "$(dirname "$0")" && pwd)"
PY="$LIB/.venv/bin/python"
cd "$P"
[ -d node_modules ] || npm install
[ -f paper.jpg ] || "$PY" paper.py
[ -f voices/dur.json ] || "$PY" "$LIB/core/tts/tts.py" lines.json voices
"$PY" make_cues.py
"$PY" "$LIB/core/render/srt.py" subs.json subtitles_es.srt
cd "$LIB"
node core/render/events.mjs "$P" --size 1080x1920
node core/render/readcheck.mjs "$P" --size 1080x1920
LIB="$LIB" "$PY" "$P/mix.py" "$P/mix.wav"
node core/render/video.mjs "$P" --fps 60 --workers 4 --size 1080x1920 --out "$P/video.mp4"
sh core/render/mux.sh "$P/video.mp4" "$P/mix.wav" "$P/forrest-gump.mp4" 60 0
node core/render/still.mjs "$P" 61.5 --size 1080x1920 && cp "$P/stills/t_61.5.jpg" "$P/poster.jpg"
