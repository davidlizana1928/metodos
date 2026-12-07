#!/bin/sh
# The fonts this page uses (SIL Open Font License 1.1, named in ../CREDITS) are not kept in git. This fetches each one into
# fonts/, the same files the film was made with: google/fonts pinned to one commit, or a versioned Google Fonts file.
# Files already there are kept; FORCE=1 fetches them again. build.sh runs it first.
# Si fonts.gstatic.com no responde (proxy), cada fuente sale de google/fonts (mismo commit fijo) recortada a latín
# y pasada a woff2 con fontTools + brotli. Playfair Display (Claus Eggers Sørensen; letras arriba, ESTILO §0) sale
# siempre de ahí: deja los mismos archivos que guarda el repositorio. Una fuente que falta no detiene nada: el
# navegador usa otra y el script avisa y termina con código 1.
set -e
D=${1:-$(cd "$(dirname "$0")" && pwd)/plantilla/fonts}; mkdir -p "$D"
GF=https://raw.githubusercontent.com/google/fonts/86aced91de05cd4f96a06838124cca45be337b2b
U="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
FALTAN=""
desde_gf() {  # desde_gf <archivo.woff2> <ruta en ofl/>
  ok=1
  curl -fsSL -g --retry 2 -o "$D/gf.part" "$GF/ofl/$2" &&
    python3 -m fontTools.subset "$D/gf.part" --unicodes="$U" --flavor=woff2 --layout-features='*' --output-file="$D/$1" && ok=0
  rm -f "$D/gf.part"
  return $ok
}
get() {  # get <archivo.woff2> <url de gstatic o «-»> <ruta en ofl/ de google/fonts>
  [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0
  # into a plain name first: Git Bash on Windows hands curl a path with [ ] in it unconverted
  if [ "$2" != "-" ] && curl -fsSL -g --retry 2 -o "$D/download.part" "$2" 2>/dev/null; then
    mv "$D/download.part" "$D/$1"; echo "fonts/$1"; return 0
  fi
  rm -f "$D/download.part"
  if desde_gf "$1" "$3"; then echo "fonts/$1 (google/fonts)"; return 0; fi
  rm -f "$D/$1"; FALTAN="$FALTAN $1"
  echo "✗ could not fetch fonts/$1 (offline, behind a proxy, or no fontTools/brotli for the google/fonts copy)" >&2
}
get baloo2.woff2 "https://fonts.gstatic.com/s/baloo2/v23/wXKrE3kTposypRyd51jcAM4olXc.woff2" 'baloo2/Baloo2[wght].ttf'
get titanone.woff2 "https://fonts.gstatic.com/s/titanone/v17/mFTzWbsGxbbS_J5cQcjClDgm-khykw.woff2" 'titanone/TitanOne-Regular.ttf'
get vt323.woff2 "https://fonts.gstatic.com/s/vt323/v18/pxiKyp0ihIEF2isfFJXUdVNF.woff2" 'vt323/VT323-Regular.ttf'
get bungee.woff2 "https://fonts.gstatic.com/s/bungee/v17/N0bU2SZBIuF2PU_0DXR1C9zfmQ.woff2" 'bungee/Bungee-Regular.ttf'
get playfair.woff2 - 'playfairdisplay/PlayfairDisplay[wght].ttf'
get playfair-italic.woff2 - 'playfairdisplay/PlayfairDisplay-Italic[wght].ttf'
[ -z "$FALTAN" ] || { echo "AVISO: faltan fuentes:$FALTAN (se usará una fuente de reemplazo)" >&2; exit 1; }
