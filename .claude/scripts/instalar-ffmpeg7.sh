#!/bin/sh
# Instala ffmpeg 7.1 (con ffprobe) desde conda-forge en /opt/ffmpeg7
# y lo enlaza en /usr/local/bin, que va antes que /usr/bin en el PATH.
# Idempotente: si ya está instalado, solo rehace los enlaces.
set -e
PREFIX=/opt/ffmpeg7
CA=/root/.ccr/ca-bundle.crt
[ -f "$CA" ] && export MAMBA_SSL_VERIFY="$CA"
if ! "$PREFIX/bin/ffmpeg" -version 2>/dev/null | head -1 | grep -q 'version 7'; then
  T=$(mktemp -d)
  curl -sSLf -o "$T/mm.tar.bz2" https://conda.anaconda.org/conda-forge/linux-64/micromamba-2.0.5-0.tar.bz2
  tar -xjf "$T/mm.tar.bz2" -C "$T" bin/micromamba
  MAMBA_ROOT_PREFIX="$T/root" "$T/bin/micromamba" create -y -q -p "$PREFIX" \
    -c conda-forge --override-channels "ffmpeg=7.1"
  rm -rf "$T"
fi
ln -sf "$PREFIX/bin/ffmpeg" /usr/local/bin/ffmpeg
ln -sf "$PREFIX/bin/ffprobe" /usr/local/bin/ffprobe
ffmpeg -version | head -1
