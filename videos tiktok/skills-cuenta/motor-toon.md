---
name: motor-toon
description: Instala el motor Sci-Fi Sitcom Toon de la cuenta de cine (plantilla toon, voz Alex, revisión y exportación) en el proyecto cuando falta «videos tiktok/motor-toon/». La usa video-pelicula antes de crear un video; usar también al pedir «instala el motor toon».
---

# Motor toon (paquete)

> **Versión para la cuenta** (generada desde el repositorio `davidlizana1928/metodos` con `videos tiktok/skills-cuenta/construir.py`). Trae 19 archivos de texto del motor; las fuentes `.woff2` no van aquí: las baja `fonts.sh` al instalar.

Lo usa la skill `video-pelicula` en su paso 2. Si `videos tiktok/motor-toon/nuevo.py` ya existe (repositorio clonado), no hace falta nada de esto: volver a `video-pelicula`.

## Instalar (una vez por contenedor)

1. **Raíz del proyecto:** la carpeta de trabajo; ahí quedan `videos tiktok/motor-toon/` y `videos tiktok/motor/`.
2. **Extractor:** guardar el bloque «extraer.py» de abajo en `/tmp/extraer.py` (sin cambiarlo).
3. **Escribir los archivos:** `python3 -I /tmp/extraer.py <ruta de este archivo> <raíz>`. La ruta es la de este archivo, desde donde se leyó la skill. No pisa archivos que ya existen.
4. **Instalar:** `sh "<raíz>/videos tiktok/motor-toon/instalar.sh"`. Baja la librería lemo-opuscar (GitHub), instala la voz Alex (HyperFrames tts + Kokoro, versiones fijas), ffmpeg 7 y las fuentes. Tarda unos minutos la primera vez.
5. **Volver a `video-pelicula`**, paso 3 (crear el proyecto).

**No volver a leer los archivos** desde el disco: ya están completos en este documento. Para escribir `pelicula.js`, la guía es la `pelicula.js` de ejemplo de la plantilla (abajo).

**Si algo falla:** la red puede bloquear GitHub (librería y fuentes) o el modelo de voz. Decir qué paso falló y con qué mensaje; sin la librería no hay render.

## Qué hace cada archivo

- `motor-toon/nuevo.py`: voz Alex + copia de la plantilla + `pelicula.js` con la firma armada.
- `motor-toon/plantilla/`: `motor.js` (firma, letras arriba, cámara, música), `toon.js` (primitivas de dibujo), `gente.js` (personas y muebles), `cara.js`, `vida.js` (vida de fondo), `iconos.js` (íconos del dato, ref08), `pelicula.js` (ejemplo), `index.html`, `fonts/fonts.css`.
- `motor-toon/revisar.py`: eventos, fotogramas, ritmo, look y hoja `revision.jpg`.
- `motor-toon/exportar.py` y `construir.sh`: render 1080×1920 a 24 fps, música (`musica.py`), mezcla (`mezcla.py`) y validación.
- `motor-toon/instalar.sh` y `fonts.sh`: instalación.
- `motor/voz.py` (voz Alex con tiempos por palabra) y `motor/validar.py` (duración, quietud y look).

## extraer.py

```python
#!/usr/bin/env python3
"""Escribe en el proyecto los archivos que trae el paquete motor-toon.md.
Uso: python3 -I extraer.py <motor-toon.md> [carpeta raíz, por defecto la actual] [--forzar]
No pisa archivos que ya existen (el repositorio manda), salvo con --forzar."""
import pathlib, re, sys
args = [a for a in sys.argv[1:] if a != "--forzar"]
forzar = "--forzar" in sys.argv
md = pathlib.Path(args[0]).read_text(encoding="utf-8")
raiz = pathlib.Path(args[1] if len(args) > 1 else ".")
pat = re.compile(r"^#### Archivo: `([^`]+)`\n\n(`{3,})[^\n]*\n(.*?)\n\2$", re.M | re.S)
escritos = saltados = 0
for m in pat.finditer(md):
    rel = m.group(1)
    if rel.startswith("/") or ".." in pathlib.PurePosixPath(rel).parts:
        sys.exit(f"ruta no permitida: {rel}")
    destino = raiz / rel
    if destino.exists() and not forzar:
        saltados += 1
        continue
    destino.parent.mkdir(parents=True, exist_ok=True)
    destino.write_text(m.group(3) + "\n", encoding="utf-8")
    escritos += 1
print(f"{escritos} archivos escritos, {saltados} ya existían")
```

## Archivos

#### Archivo: `videos tiktok/motor-toon/construir.sh`

```bash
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
```

#### Archivo: `videos tiktok/motor-toon/exportar.py`

```python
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
```

#### Archivo: `videos tiktok/motor-toon/fonts.sh`

```bash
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
```

#### Archivo: `videos tiktok/motor-toon/instalar.sh`

```bash
#!/usr/bin/env sh
# Prepara el motor toon (Sci-Fi Sitcom Toon de lemo-opuscar) en un contenedor nuevo.
# Uso: sh "videos tiktok/motor-toon/instalar.sh"
set -e
M=$(cd "$(dirname "$0")" && pwd)
LIB=${LEMO_OPUSCAR_HOME:-$HOME/lemo-opuscar}
REPO=https://github.com/lemomo-ai/lemo-opuscar.git
# voz Alex (motor/voz.py): HyperFrames tts + Kokoro em_alex. Versiones FIJAS, las mismas de motor/instalar.sh
# (con ellas la voz salió fluida, 04-12-2026); si se cambian, cambiarlas en los dos instaladores.
V=$(cd "$M/../motor" 2>/dev/null && pwd || true)
if [ -n "$V" ] && [ ! -x "$V/node_modules/.bin/hyperframes" ]; then
  npm install --prefix "$V" --no-save --no-audit --no-fund --loglevel=error hyperframes@0.9.104 || true
fi
VOZ_PKGS="kokoro-onnx==0.6.1 soundfile==0.14.0"
python3 -c "import kokoro_onnx, soundfile" 2>/dev/null || pip install -q $VOZ_PKGS 2>/dev/null || pip install -q --break-system-packages $VOZ_PKGS || true
# fontTools + brotli: fonts.sh recorta Playfair Display (letras arriba)
python3 -c "import fontTools, brotli" 2>/dev/null || pip install -q fonttools brotli 2>/dev/null || pip install -q --break-system-packages fonttools brotli || true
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
sh "$M/fonts.sh" "$M/plantilla/fonts" >/dev/null || true   # avisa por stderr si falta alguna
echo "Motor toon listo: LIB=$LIB · ffmpeg $(/root/ff9/bin/ffmpeg -version 2>/dev/null | head -1 | cut -d' ' -f3)"
```

#### Archivo: `videos tiktok/motor-toon/mezcla.py`

```python
#!/usr/bin/env python3
"""mezcla.py — voz (voz/voz.wav) + música (bajo la voz, −7 dB) + efectos sintetizados de los eventos → mix.wav.
Uso: $LIB/.venv/bin/python mezcla.py <proyecto> <LIB>
"""
import json, os, sys, numpy as np, soundfile as sf
P, LIB = sys.argv[1], sys.argv[2]
sys.path.insert(0, os.path.join(LIB, 'core', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, whoosh, pop, thump, ding, crash, limit
from scipy.signal import resample_poly
from scipy.ndimage import uniform_filter1d
E = json.load(open(os.path.join(P, 'events.json'))); DUR = E['dur']; N = int(DUR * SR)
out = np.zeros(N)
def add(x, at, g=1.):
    s = int(at * SR); e = min(N, s + len(x))
    if s < N and e > s: out[s:e] += x[:e - s] * g
def sweep(f0, f1, d): f = np.linspace(f0, f1, int(d * SR)); return np.sin(2 * np.pi * np.cumsum(f) / SR)
def riser(d): x = noise(d); return norm(bp(x, 400, 6000) * np.linspace(0, 1, len(x)) ** 2)
def portal_open(): d = .6; return norm(np.concatenate([thump(1, 50), sweep(200, 900, d) * env_exp(d, .25) * .6]))
def suck(): d = .35; return norm(bp(noise(d), 300, 3000) * np.linspace(.3, 1, int(d * SR)))
def slam():
    x = thump(1.2, 55); c = crash(.6)[:len(x)]; return norm(x + np.pad(c, (0, len(x) - len(c))))
SFX = {'whoosh': lambda e: whoosh(.4), 'cut': lambda e: pop(.5) * .4, 'portalOpen': lambda e: portal_open(), 'suck': lambda e: suck(),
       'slam': lambda e: slam(), 'riser': lambda e: riser(e.get('d', 1.4)), 'pop': lambda e: pop(1), 'thud': lambda e: thump(1, 70), 'ding': lambda e: ding(1)}
for e in E['ev']:
    if e['type'] in SFX: add(SFX[e['type']](e), e['t'], .5 * e.get('v', 1))
# voz
v, sr = sf.read(os.path.join(P, 'voz', 'voz.wav'))
if v.ndim > 1: v = v.mean(1)
if sr != SR: v = resample_poly(v, SR, sr)
v = v / (np.abs(v).max() + 1e-9) * .9
voz = np.zeros(N); voz[:min(N, len(v))] = v[:N]
# música con ducking bajo la voz
mus = np.zeros(N)
if os.path.exists(os.path.join(P, 'musica.wav')):
    m, _ = sf.read(os.path.join(P, 'musica.wav')); m = m.mean(1) if m.ndim > 1 else m; mus[:min(N, len(m))] = m[:N]
env = uniform_filter1d((np.abs(voz) > .02).astype(float), int(.25 * SR))
duck = 1 - .55 * np.clip(env * 3, 0, 1)
mix = voz * 1.0 + mus * .42 * duck + out * .5
mix = limit(mix / (np.abs(mix).max() + 1e-9) * .95)
sf.write(os.path.join(P, 'mix.wav'), np.stack([mix, mix], 1), SR)
print('mix.wav', round(DUR, 1), 's')
```

#### Archivo: `videos tiktok/motor-toon/musica.py`

```python
#!/usr/bin/env python3
"""musica.py — música sintetizada por tramo para video-pelicula (instrumentos tomados de lemo-opuscar scifi-toon/score.py, MIT).
Uso: $LIB/.venv/bin/python musica.py <proyecto>   (lee <proyecto>/events.json, escribe <proyecto>/musica.wav)
Pistas (PLANOS[].musica en pelicula.js): intro, tema, tension, calma, panico, silencio, final. 120 BPM: los cortes caen en el pulso.
"""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
P = sys.argv[1]
E = json.load(open(os.path.join(P, 'events.json'))); DUR = E['dur']
CUES = [e for e in E['ev'] if e['type'] == 'cue']
SR = 48000; N = int(DUR * SR); BEAT = .5
rng = np.random.default_rng(11)

# ———————————————— basics ————————————————
def tt(d): return np.arange(int(round(d * SR))) / SR
def mf(m): return 440 * 2 ** ((m - 69) / 12)
NOTE = {'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'D#': 3, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'Gb': 6, 'G': 7, 'G#': 8, 'Ab': 8, 'A': 9, 'A#': 10, 'Bb': 10, 'B': 11}
def M(s):   # 'D5' → 74
    n, o = (s[:2], s[2:]) if len(s) > 2 and s[1] in '#b' else (s[:1], s[1:]); return 12 * (int(o) + 1) + NOTE[n]
def lp(x, f, o=2): return sosfilt(butter(o, min(f, SR * .45), 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def adsr(n, a=.005, d=.1, s=.6, r=.1, hold=None):
    e = np.zeros(n); A, D, R = int(a * SR), int(d * SR), int(r * SR); H = n - R if hold is None else int(hold * SR)
    H = max(H, 1); i = np.arange(n)
    e = np.where(i < A, i / max(A, 1), np.where(i < A + D, 1 - (1 - s) * (i - A) / max(D, 1), s))
    rel = np.clip(1 - (i - H) / max(R, 1), 0, 1); e = np.where(i >= H, e[min(H, n - 1)] * rel, e)
    return e
def saw(ph): return 2 * (ph % 1) - 1
def sq(ph, w=.5): return np.where(ph % 1 < w, 1., -1.)
def tri(ph): return 2 * np.abs(2 * (ph % 1) - 1) - 1

class Bus:
    def __init__(s, name): s.name = name; s.b = np.zeros((N, 2))
    def add(s, x, at, g=1., pan=0.):
        st = int(round(at * SR))
        if x.ndim == 1: l, r = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414; x = np.stack([x * l, x * r], 1)
        if st < 0: x = x[-st:]; st = 0
        e = min(N, st + len(x));
        if e > st: s.b[st:e] += x[:e - st] * g
    def cut(s, t0, t1, fade=.008):   # silence a range (hard cut)
        a, b = int(t0 * SR), int(t1 * SR); f = int(fade * SR)
        s.b[a:b] = 0
        if a - f > 0: s.b[a - f:a] *= np.linspace(1, 0, f)[:, None]
BUS = {k: Bus(k) for k in ['drums', 'bass', 'lead', 'harm', 'fx']}

# ———————————————— instruments ————————————————
def theremin(notes, glide=.07, vib=.32, rate=5.7, bright=.14, v=1.):
    """notes: [(t, dur, midi)] played legato; returns (start, signal)"""
    t0 = notes[0][0]; t1 = max(t + d for t, d, _ in notes) + .25; n = int((t1 - t0) * SR)
    target = np.full(n, float(notes[0][2])); amp = np.zeros(n)
    for t, d, m in notes:
        a, b = int((t - t0) * SR), int((t + d - t0) * SR); target[a:] = m
        env = adsr(b - a + int(.12 * SR), .035, .08, .85, .12, hold=d); amp[a:a + len(env)] = np.maximum(amp[a:a + len(env)], env[:n - a])
    k = 1 - np.exp(-1 / (glide * SR))
    from scipy.signal import lfilter
    mid = lfilter([k], [1, -(1 - k)], target, zi=[target[0] * (1 - k)])[0]
    # vibrato fades in 150 ms after each note starts
    vib_env = np.zeros(n)
    for t, d, m in notes:
        a = int((t - t0) * SR); L = int((d + .12) * SR); w = np.clip((np.arange(L) / SR - .15) / .25, 0, 1); vib_env[a:a + L] = np.maximum(vib_env[a:a + L], w[:n - a])
    ph_v = np.arange(n) / SR * rate * 2 * np.pi
    f = mf(mid + vib * vib_env * np.sin(ph_v)); ph = np.cumsum(f) / SR
    x = np.sin(2 * np.pi * ph) + bright * np.sin(4 * np.pi * ph) + .05 * np.sin(6 * np.pi * ph)
    return t0, lp(x * amp, 5000) * v
def bass(t, d, m, v=1., cut=900):
    n = int((d + .06) * SR); ph = np.cumsum(np.full(n, mf(m))) / SR
    x = .7 * saw(ph) + .6 * np.sin(2 * np.pi * ph * .5 * 2) ; e = adsr(n, .004, .15, .55, .05, hold=d)
    fe = cut * (.35 + .65 * np.exp(-np.arange(n) / SR / .12))
    y = np.zeros(n); seg = 256
    for i in range(0, n, seg): y[i:i + seg] = lp(x[max(0, i - 2048):i + seg], fe[i])[-len(x[i:i + seg]):]
    return y * e * v
def pluck(t, d, m, v=1., w=.3, cut=3200):
    n = int((d + .15) * SR); ph = np.cumsum(np.full(n, mf(m))) / SR
    return lp(sq(ph, w) * adsr(n, .002, .09, .25, .1, hold=d), cut) * v
def pad(d, ms, v=1., cut=1600, att=.3):
    n = int((d + .6) * SR); x = np.zeros(n)
    for m in ms:
        for dt in (-.08, 0, .09):
            ph = np.cumsum(np.full(n, mf(m + dt))) / SR + rng.random(); x += saw(ph)
    return lp(x / len(ms) / 3, cut, 2) * adsr(n, att, .3, .8, .5, hold=d) * v
def rhodes(d, m, v=1.):
    n = int((d + .8) * SR); tn = np.arange(n) / SR; f = mf(m)
    x = np.sin(2 * np.pi * f * tn) * np.exp(-tn / 1.6) + .35 * np.sin(2 * np.pi * f * 2 * tn) * np.exp(-tn / .35) + .12 * np.sin(2 * np.pi * f * 7.1 * tn) * np.exp(-tn / .04)
    return x * (1 + .15 * np.sin(2 * np.pi * 4.5 * tn)) * adsr(n, .003, .2, 1, .3, hold=d) * v
def vibes(d, m, v=1.):
    n = int(1.6 * SR); tn = np.arange(n) / SR; f = mf(m)
    x = np.sin(2 * np.pi * f * tn) * np.exp(-tn / .9) + .3 * np.sin(2 * np.pi * f * 4 * tn) * np.exp(-tn / .2) + .1 * np.sin(2 * np.pi * f * 10 * tn) * np.exp(-tn / .05)
    return x * (1 + .35 * np.sin(2 * np.pi * 5.5 * tn)) * v
def xylo(m, v=1.):
    n = int(.5 * SR); tn = np.arange(n) / SR; f = mf(m)
    return (np.sin(2 * np.pi * f * tn) * np.exp(-tn / .18) + .4 * np.sin(2 * np.pi * f * 3.93 * tn) * np.exp(-tn / .05) + .2 * hp(rng.standard_normal(n), 3000) * np.exp(-tn / .004)) * v
def ks(m, d=1.2, v=1., bright=.5):   # Karplus-Strong nylon string
    n = int(d * SR); f = mf(m); L = int(SR / f); buf = lp(rng.standard_normal(L), 2000 + 4000 * bright); out = np.zeros(n)
    for i in range(n): out[i] = buf[i % L]; buf[i % L] = .5 * (buf[i % L] + buf[(i + 1) % L]) * .996
    return out * v
def tuba(t, d, m, v=1.):
    n = int((d + .08) * SR); tn = np.arange(n) / SR; f = mf(m) * (1 - .06 * np.exp(-tn / .03))
    ph = np.cumsum(f) / SR; x = saw(ph) + .5 * np.sin(2 * np.pi * ph)
    return lp(x, 700) * adsr(n, .02, .1, .7, .06, hold=d) * v
def wobble_lead(notes, v=1.):   # jelly wobble lead: wide, fast vibrato
    return theremin(notes, glide=.04, vib=.7, rate=7.5, bright=.35, v=v)
def brass(d, ms, v=1.):
    n = int((d + .2) * SR); x = np.zeros(n)
    for m in ms:
        for dt in (-.1, .1): ph = np.cumsum(np.full(n, mf(m + dt))) / SR + rng.random(); x += saw(ph)
    e = adsr(n, .01, .15, .5, .15, hold=d); fe = 400 + 3200 * np.exp(-np.arange(n) / SR / .15)
    y = np.zeros(n)
    for i in range(0, n, 256): y[i:i + 256] = lp(x[max(0, i - 2048):i + 256], fe[i])[-len(x[i:i + 256]):]
    return y * e * v / len(ms)
def strings_trem(d, ms, v=1., rise=0):
    n = int(d * SR); x = np.zeros(n); tn = np.arange(n) / SR
    for m in ms:
        for dt in (-.12, 0, .12): ph = np.cumsum(mf(m + dt + rise * tn / d)) / SR + rng.random(); x += saw(ph)
    return lp(x, 2600) * (.55 + .45 * np.sin(2 * np.pi * 13 * tn)) * adsr(n, .08, .1, 1, .02, hold=d - .02) * v / len(ms)
# Drums
def kick(v=1.):
    n = int(.4 * SR); tn = np.arange(n) / SR; f = 45 + 95 * np.exp(-tn / .04)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tn / .18) + .3 * hp(rng.standard_normal(n), 2000) * np.exp(-tn / .003)) * v
def snare(v=1.):
    n = int(.3 * SR); tn = np.arange(n) / SR
    return (bp(rng.standard_normal(n), 1200, 7000) * np.exp(-tn / .07) * .8 + np.sin(2 * np.pi * 190 * tn) * np.exp(-tn / .04) * .6) * v
def hat(v=1., open_=False):
    n = int((.25 if open_ else .06) * SR); tn = np.arange(n) / SR
    return lp(hp(rng.standard_normal(n), 6500), 12000) * np.exp(-tn / (.08 if open_ else .012)) * v
def clap(v=1.):
    n = int(.25 * SR); tn = np.arange(n) / SR; e = sum(np.exp(-np.maximum(tn - k * .011, 0) / .006) * (tn >= k * .011) for k in range(3)) + .5 * np.exp(-tn / .08)
    return bp(rng.standard_normal(n), 900, 5000) * e * v
def crash(v=1., d=2.2):
    n = int(d * SR); tn = np.arange(n) / SR
    x = lp(hp(rng.standard_normal(n), 3500), 11000) * np.exp(-tn / .7) + .25 * sum(np.sin(2 * np.pi * f * tn) for f in (2523, 3811, 5123, 6579)) / 4 * np.exp(-tn / .4)
    return hp(x, 2500) * v
def tom(m=45, v=1.):
    n = int(.5 * SR); tn = np.arange(n) / SR; f = mf(m) * (1 + .5 * np.exp(-tn / .05))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tn / .2) * v
def brush(v=1., d=.18):
    n = int(d * SR); tn = np.arange(n) / SR
    return bp(rng.standard_normal(n), 2500, 9000) * np.sin(np.pi * tn / d) ** 1.5 * v
def ride(v=1.):
    n = int(.9 * SR); tn = np.arange(n) / SR
    x = bp(rng.standard_normal(n), 3000, 9000) * np.exp(-tn / .3) * .8 + .12 * sum(np.sin(2 * np.pi * f * tn + 3 * np.sin(2 * np.pi * f * 1.41 * tn)) for f in (3150, 4870)) / 2 * np.exp(-tn / .25) + lp(hp(rng.standard_normal(n), 5000), 10000) * np.exp(-tn / .02) * .6
    return hp(x, 2500) * v
def rim(v=1.):
    n = int(.08 * SR); tn = np.arange(n) / SR
    return (np.sin(2 * np.pi * 1700 * tn) * np.exp(-tn / .012) + bp(rng.standard_normal(n), 2000, 6000) * np.exp(-tn / .004)) * v
def shaker(v=1.):
    n = int(.09 * SR); tn = np.arange(n) / SR
    return lp(hp(rng.standard_normal(n), 4500), 10000) * np.sin(np.pi * tn / .09) ** 2 * v
def noise_riser(d, v=1.):
    n = int(d * SR); x = rng.standard_normal(n); y = np.zeros(n)
    for i in range(0, n, 512):
        f = 300 * (8000 / 300) ** (i / n); y[i:i + 512] = bp(x[max(0, i - 4096):i + 512], f * .7, min(f * 1.4, 20000))[-len(x[i:i + 512]):]
    return y * (np.arange(n) / n) ** 2 * v
def rev_swell(d, ms, v=1.):
    x = pad(d, ms, 1, 3000, .02)[:int(d * SR)]; e = (np.arange(len(x)) / len(x)) ** 3; return x * e * v

D, L, Hm, F, B = BUS['drums'], BUS['lead'], BUS['harm'], BUS['fx'], BUS['bass']
CH = [([M('D3'), M('F3'), M('A3')], M('D2')), ([M('Bb2'), M('D3'), M('F3')], M('Bb1')), ([M('G2'), M('Bb2'), M('D3')], M('G1')), ([M('A2'), M('C#3'), M('E3'), M('G3')], M('A1'))]
TEMA = [(0, 1, 'D5'), (1, .5, 'A4'), (1.5, .5, 'Bb4'), (2, 1, 'A4'), (3, 1, 'E4'), (4, .5, 'F4'), (4.5, .5, 'E4'), (5, .75, 'Eb4'), (5.75, 1.25, 'D4'),
        (8, 1, 'D5'), (9, .5, 'F5'), (9.5, .5, 'E5'), (10, 1, 'D5'), (11, 1, 'A4'), (12, 1.5, 'Bb4'), (13.5, .5, 'A4'), (14, 2, 'G4')]

def compases(c): return max(1, int((c['t1'] - c['t0']) / (4 * BEAT)) + 1)
def banda(c, g=1., drums=True, arp=True):
    for bi in range(compases(c)):
        ch, root = CH[bi % 4]; tb = c['t0'] + bi * 4 * BEAT
        Hm.add(pad(4 * BEAT, [m + 12 for m in ch], .5, 1800, .05), tb, .5 * g)
        for k in range(8): B.add(bass(0, .22, [root, root, root + 7, root + 12, root, root, root + 7, root + 10][k], 1., 1100), tb + k * BEAT / 2, .5 * g)
        if arp:
            for k in range(16): Hm.add(pluck(0, .09, (ch + [ch[0] + 12])[k % 4] + 24, 1., .25, 3000), tb + k * BEAT / 4, .1 * g, pan=.35 * (1 if k % 2 else -1))
        if drums:
            for k in range(4):
                if k in (0, 2): D.add(kick(1), tb + k * BEAT, .8 * g)
                if k in (1, 3): D.add(snare(1), tb + k * BEAT, .4 * g)
            for k in range(8): D.add(hat(1), tb + k * BEAT / 2, (.2 if k % 2 else .12) * g, pan=.3)
def melodia(c, g=1., oct_=0):
    beats = (c['t1'] - c['t0']) / BEAT
    ns = [(c['t0'] + b * BEAT, d * BEAT - .02, M(n) + oct_) for b, d, n in TEMA if b < beats - 1]
    if ns: t0, x = theremin(ns); L.add(x, t0, .45 * g, pan=-.1)

for c in CUES:
    n, d = c['name'], c['t1'] - c['t0']
    if d <= .05 or n == 'silencio': continue
    if n == 'intro':
        Hm.add(pad(d, [M('D3'), M('A3'), M('F4')], .35, 900, 1.), c['t0'], .35); F.add(noise_riser(min(d, 1.6), .5), c['t1'] - min(d, 1.6), .45)
    elif n == 'tema':
        D.add(crash(1), c['t0'], .4); banda(c, .9); melodia(c)
    elif n == 'tension':
        for bi in range(compases(c)):
            ch, root = CH[(bi * 2) % 4]; tb = c['t0'] + bi * 4 * BEAT
            Hm.add(strings_trem(4 * BEAT, [m + 12 for m in ch], .7), tb, .35)
            for k in range(8): B.add(bass(0, .18, root, 1., 700), tb + k * BEAT / 2, .45)
            D.add(kick(.8), tb, .6); D.add(tom(43, 1), tb + 3.5 * BEAT, .35)
    elif n == 'calma':
        for bi in range(compases(c)):
            ch, root = CH[bi % 4]; tb = c['t0'] + bi * 4 * BEAT
            for m in ch: Hm.add(rhodes(4 * BEAT, m + 12, .35), tb, .4)
            B.add(bass(0, 4 * BEAT - .1, root + 12, 1., 600), tb, .3)
        melodia(c, .6, 0)
    elif n == 'panico':
        Hm.add(strings_trem(d, [M('D4'), M('F4'), M('Ab4')], .8, rise=2), c['t0'], .45); banda(c, .8, drums=True, arp=False)
    elif n == 'final':
        D.add(crash(1.2), c['t0'], .55); D.add(kick(1.3), c['t0'], .7); banda({**c, 't1': c['t0'] + min(d, 4)}, .8); melodia({**c, 't1': c['t0'] + min(d, 4)}, .9)
    else:
        banda(c, .8); melodia(c)

mix = sum(b.b for b in BUS.values())
mix = mix / (np.abs(mix).max() + 1e-9) * .8
sf.write(os.path.join(P, 'musica.wav'), mix, SR)
print('musica.wav', round(DUR, 1), 's ·', len(CUES), 'pistas')
```

#### Archivo: `videos tiktok/motor-toon/nuevo.py`

```python
#!/usr/bin/env python3
"""Crea un video nuevo en estilo Sci-Fi Sitcom Toon (lemo-opuscar), en UN comando.

Uso:
  python3 -I "videos tiktok/motor-toon/nuevo.py" <AAAA-MM-DD-titulo> <guion-voz.txt> "<TÍTULO EN CHILE>" <año> [--genero drama] [--voz carpeta]

Hace: voz Alex (motor/voz.py) → copia la plantilla a motor-toon/proyectos/<nombre>/ → pelicula.js con la firma lista
(sala inicial, sala final con el título) y un plano de relleno por frase (ref08), para reemplazar por las del guion visual.
"""
import json
import pathlib
import shutil
import subprocess
import sys

MT = pathlib.Path(__file__).resolve().parent
RAIZ = MT.parent
RITMO = {"accion": 1.8, "suspenso": 1.8, "thriller": 1.8, "ciencia ficcion": 2.3, "aventura": 2.3, "fantasia": 2.3,
         "animacion": 2.3, "comedia": 2.3, "drama": 2.8, "romance": 2.8, "terror": 2.8}

ESQ = '''// pelicula.js · {titulo} ({anio}) · lo único que se escribe por película (ver la skill video-pelicula)
import {{ W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text }} from './toon.js';
import {{ persona, sillon, silla, mesa, lampara, ventana, cielo, emisor }} from './gente.js';
import {{ monitor, flujo, dudas, contador, barra, reloj, luces }} from './vida.js';
import {{ icono }} from './iconos.js';   // ícono del dato de la frase en la palabra exacta: icono('calendario', x, y, t, T(frase, 'palabra'), {{ num: 7 }})   // vida de fondo: solo lo que el guion justifica (ESTILO §0)

export const TITULO = '{titulo_js}';
export const SUB = '{anio}';
export const GENERO = '{genero}';           // ritmo: un cambio visual cada ~{ritmo} s
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = {{ acento: '#ff7a4d', oscuro: '#1c2b45', claro: '#fff3d6' }};
export const PORTAL = ['#ffc46b', '#e07a3c', '#fff0cf'];   // caramelo por defecto (ref08)
// Letras arriba (ESTILO §0): cada bloque termina en un remate grande. CLAVES fuerza el corte justo después de esa palabra
// para que salga en grande: una cada 6-10 s, la que carga la idea (regla, giro, incógnita). Nunca un nombre.
export const CLAVES = [];

// —— FICHA DE CONTINUIDAD: personajes definidos una vez (persona(...PROTA)) y objetos recurrentes.
//    PROTA se exporta: el motor lo asoma en la pantalla del cine durante el gancho (ref08).
export const PROTA = {{ piel: '#f2c9a0', pelo: '#3a2a22', peinado: 'corto', top: '#3a6fd6', pant: '#4a4f5a' }};

// —— ESCENAS: una función por lugar. (t, u) = segundo del video y avance del plano
const relleno = (t, u) => {{
  cielo(['#7fd0f2', '#a7e0f6', '#cfeefa'], -400, 1200);
  fillOnly(rect(-400, 1200, W + 800, 1000), '#b8672e', {{ boil: 0 }});
  persona({{ t, x: 540, y: 1650, ...PROTA, look: [.4, 0], boca: {{ sm: .3 }} }});
}};
export const ESCENAS = {{ relleno }};

// —— PLANOS: frase donde empieza, escena, cámara [cx, cy, zoom inicial, zoom final], wipe (cambio de lugar o tiempo),
//    tag ['LUGAR · TIEMPO', 'dato'] (cabecera de terminal), musica (tema|tension|calma|panico|silencio), temblor, sfx [[nombre, dt]]
export const PLANOS = [
{planos}
];
'''


def main():
    a = sys.argv[1:]
    if len(a) < 4:
        sys.exit(__doc__)
    nombre, guion, titulo, anio = a[0], pathlib.Path(a[1]).resolve(), a[2], a[3]
    genero = a[a.index("--genero") + 1] if "--genero" in a else "drama"
    inst = RAIZ / "instrucciones" / nombre
    inst.mkdir(parents=True, exist_ok=True)
    if guion != (inst / "guion-voz.txt").resolve():
        shutil.copy(guion, inst / "guion-voz.txt")
    voz = pathlib.Path(a[a.index("--voz") + 1]).resolve() if "--voz" in a else inst / "voz"
    if not (voz / "tiempos.json").exists():
        subprocess.run([sys.executable, "-I", str(RAIZ / "motor/voz.py"), str(inst / "guion-voz.txt"), str(voz)], check=True)
    proy = MT / "proyectos" / nombre
    if not proy.exists():
        shutil.copytree(MT / "plantilla", proy, ignore=shutil.ignore_patterns("pelicula.js", "voz", "stills", "out", "*.wav", "*.mp4"))
    (proy / "voz").mkdir(exist_ok=True)
    shutil.copy(voz / "tiempos.json", proy / "voz/tiempos.json")
    shutil.copy(voz / "voz.wav", proy / "voz/voz.wav")
    if voz != inst / "voz":
        (inst / "voz").mkdir(exist_ok=True)
        shutil.copy(voz / "tiempos.json", inst / "voz/tiempos.json")
    t = json.load(open(proy / "voz/tiempos.json", encoding="utf-8"))
    cierre = next(i for i, x in enumerate(t, 1) if x["texto"].lower().startswith("se trata de"))
    planos = ",\n".join(f"  {{ frase: {n}, escena: 'relleno', cam: [540, 1300, 1.0, 1.1]{', wipe: true' if k else ''}, musica: '{'tema' if not k else 'tension'}' }}"
                        for k, n in enumerate(range(3, cierre)))   # ref08: una imagen por frase
    if not (proy / "pelicula.js").exists():
        (proy / "pelicula.js").write_text(ESQ.format(titulo=titulo, titulo_js=titulo.replace("'", "\\'"), anio=anio, genero=genero,
                                                     ritmo=RITMO.get(genero, 2.3), planos=planos), encoding="utf-8")
    print(f"listo: {proy}/pelicula.js · {len(t)} frases · cierre en la frase {cierre} · {t[-1]['fin'] + 1:.1f} s · sala inicial hasta la frase 3")


if __name__ == "__main__":
    main()
```

#### Archivo: `videos tiktok/motor-toon/plantilla/cara.js`

```javascript
// cara.js — ojos, bocas y manos del estilo (tomado de lemo-opuscar scifi-toon/chars.js, MIT)
import { clamp, lerp, hash, TAU } from '/core/lib.js';
import { INK, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, spline, rr, rect, noodle, quad, dot, text, S, tx, zoom } from './toon.js';
export const PAL = { white: '#ffffff', mouthIn: '#4a1a2a', tongue: '#e8637a', skinV: '#f2c9a0' };
// Eyes: big white eye + small pupil; lid = fraction covered by the upper eyelid; closed = contented closed eye (arc)
export function eye(cx, cy, rx, ry, { lid = 0, look = [0, 0], pupil = 4.5, skin = PAL.skinV, closed = false, lw = 6, jitter = 0, lower = 0 } = {}) {
  if (closed) { stroke(arc(cx, cy + ry * .15, rx * .8, ry * .45, Math.PI * .1, Math.PI * .9, 14), lw); return; }
  const E = ell(cx, cy, rx, ry, 36);
  shape(E, {
    fill: PAL.white, lw, shade: () => {
      const px = cx + look[0] * rx * .55 + jitter, py = cy + look[1] * ry * .5;
      dot(px, py, pupil);
      if (lid > 0) {   // upper eyelid
        const yl = cy - ry + lid * 2 * ry;
        fillOnly([[cx - rx * 1.3, cy - ry * 1.4], [cx + rx * 1.3, cy - ry * 1.4], [cx + rx * 1.3, yl], [cx - rx * 1.3, yl + ry * .08]], skin, { boil: .5 });
        stroke([[cx - rx * 1.2, yl + ry * .08], [cx + rx * 1.2, yl]], lw);
      }
      if (lower > 0) { const yb = cy + ry - lower * 2 * ry; fillOnly([[cx - rx * 1.3, yb], [cx + rx * 1.3, yb], [cx + rx * 1.3, cy + ry * 1.4], [cx - rx * 1.3, cy + ry * 1.4]], skin, { boil: .5 }); stroke([[cx - rx * 1.2, yb], [cx + rx * 1.2, yb]], lw * .8); }
    }
  });
}
// Mouth: o open 0..1, w width multiplier, sm mouth corners (+ smile, − frown), skew lopsided mouth
export function mouth(cx, cy, mw, { o = 0, w = 1, sm = 0, skew = 0, lw = 6, teeth = true, tongue = true } = {}) {
  const hw = mw * w / 2, k = mw * .22, lc = [cx - hw, cy - sm * k + skew * k], rc = [cx + hw, cy - sm * k - skew * k];
  if (o < .07) {
    stroke(quad(lc, [cx, cy + sm * k * 1.2], rc, 12), lw);
    stroke([[lc[0] - 4, lc[1] - 5 * Math.sign(sm || 1)], [lc[0] + 3, lc[1] + 3]], lw * .7);
    return;
  }
  const h = o * mw * .62;
  const up = quad(lc, [cx, cy - h * .25 + sm * k * .4], rc, 12), dn = quad(rc, [cx, cy + h + sm * k * .6], lc, 14);
  const P = [...up, ...dn];
  shape(P, {
    fill: PAL.mouthIn, lw, shade: () => {
      if (teeth && o > .22) fillOnly(rect(cx - hw * 1.2, cy - h, hw * 2.4, h * .32 + (cy - Math.min(lc[1], rc[1])) * .2 + 6), PAL.white, { boil: .3 });
      if (tongue) fillOnly(ell(cx + hw * .15, cy + h * .95, hw * .6, h * .45, 20), PAL.tongue, { boil: .3 });
    }
  });
}
export function hand(x, y, ang, r = 21, col = PAL.skinV, { fist = false, lw = 6 } = {}) {
  push(); translate(x, y); rotate(ang);
  const pts = fist ? spline([[-r * .6, -r * .8], [r * .7, -r * .9], [r * 1.1, -r * .1], [r * .8, r * .8], [-r * .5, r * .9], [-r * .9, 0]])
    : spline([[-r * .5, -r * .85], [r * .5, -r * 1.05], [r * 1.35, -r * .75], [r * 1.05, -r * .3], [r * 1.5, -r * .1], [r * 1.1, r * .3], [r * 1.35, r * .7], [r * .6, r * .95], [-r * .6, r * .8], [-r * .95, 0]]);
  shape(pts, { fill: col, lw });
  stroke([[r * .2, -r * .15], [r * .75, -r * .45]], lw * .6);   // thumb crease
  pop();
}
export const sweat = (x, y, s = 1) => shape(spline([[x, y - 16 * s], [x + 9 * s, y + 4 * s], [x, y + 12 * s], [x - 9 * s, y + 4 * s]]), { fill: '#bfe9ff', lw: 5 });
```

#### Archivo: `videos tiktok/motor-toon/plantilla/fonts/fonts.css`

```css
/* Google Fonts, SIL Open Font License 1.1 — latin subsets */
@font-face { font-family: 'Baloo 2'; font-weight: 400 800; font-display: block; src: url(baloo2.woff2) format('woff2'); }
@font-face { font-family: 'Titan One'; font-weight: 400; font-display: block; src: url(titanone.woff2) format('woff2'); }
@font-face { font-family: 'VT323'; font-weight: 400; font-display: block; src: url(vt323.woff2) format('woff2'); }
@font-face { font-family: 'Bungee'; font-weight: 400; font-display: block; src: url(bungee.woff2) format('woff2'); }
/* Playfair Display (Claus Eggers Sørensen, SIL OFL 1.1, google/fonts): letras arriba, ESTILO §0 */
@font-face { font-family: 'Playfair Display'; font-style: normal; font-weight: 400 900; font-display: block; src: url(playfair.woff2) format('woff2'); }
@font-face { font-family: 'Playfair Display'; font-style: italic; font-weight: 400 900; font-display: block; src: url(playfair-italic.woff2) format('woff2'); }
```

#### Archivo: `videos tiktok/motor-toon/plantilla/gente.js`

```javascript
// gente.js — personajes, muebles y la sala de cine de la marca en estilo Sci-Fi Sitcom Toon (original; usa toon.js de lemo-opuscar, MIT)
// Origen en los pies, y hacia abajo. face=1 mira a la derecha (vista 3/4), -1 a la izquierda.
import { clamp, lerp, hash, TAU } from '/core/lib.js';
import { INK, W, H, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, spline, rr, rect, noodle, quad, dot, text } from './toon.js';
import { eye, mouth, hand, sweat } from './cara.js';

const osc = (c, k = .14) => {   // misma tinta, un tono más oscuro para la sombra plana
  const n = parseInt(c.slice(1), 16), f = v => Math.max(0, Math.round(v * (1 - k)));
  return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, '0')).join('');
};
let HOLO = null;   // {line, alpha} mientras se dibuja un holograma
const sh = (pts, fill, o = {}) => shape(pts, { fill, ...o, ...(HOLO ? { line: HOLO.line, alpha: HOLO.alpha } : {}) });

// —————————————————— persona ——————————————————
// P = {x,y,s,face, pose:'pie'|'sentada'|'arrodillada', piel,pelo,peinado:'corto'|'largo'|'moño'|'calvo'|'flequillo'|'ondulado',
//      top, pant, zap, lentes, barba, chal, baston, lid, look:[x,y], boca:{o,sm,w}, ceja:-1..1, brazos:'abajo'|'adelante'|'arriba'|'regazo'|'cruzados',
//      blink, sudor, temblor, holo:false|'#7fe8ff'}
export function persona(P) {
  const f = P.face ?? 1, s = P.s ?? 1, pose = P.pose || 'pie';
  const piel = P.piel || '#f2c9a0', top = P.top || '#3a6fd6', pant = P.pant || '#4a4f5a', zap = P.zap || '#2a2228';
  const jit = P.temblor ? (hash(Math.floor((P.t || 0) * 12)) - .5) * P.temblor * 2 : 0;
  if (P.holo) HOLO = { line: P.holo, alpha: .78 };
  push(); translate(P.x + jit, P.y); scale(s * f, s);
  if (!HOLO) fillOnly(ell(10, 0, pose === 'sentada' ? 150 : 90, 16, 24), 'rgba(20,10,30,.28)', { boil: 0 });
  // —— piernas
  let hipY;
  if (pose === 'sentada') {
    hipY = -170;
    for (const [dx, k] of [[-18, .92], [18, 1]]) {
      sh(noodle([dx, hipY], [dx + 120, hipY + 4], 4, 50 * k, 46 * k), pant, { shade: () => fillOnly(rect(-100, hipY + 6, 300, 30), osc(pant), { boil: .3 }) });
      sh(noodle([dx + 120, hipY + 4], [dx + 118, -24], 0, 44 * k, 38 * k), pant);
      sh(spline([[dx + 96, -2], [dx + 100, -30], [dx + 150, -28], [dx + 160, -4]]), zap);
    }
  } else if (pose === 'arrodillada') {
    hipY = -250;
    sh(noodle([-10, hipY], [10, -34], -6, 50, 44), pant); sh(noodle([10, -34], [-120, -24], 0, 42, 36), pant);
    sh(noodle([20, hipY], [120, -170], 6, 50, 46), pant); sh(noodle([120, -170], [118, -24], 0, 44, 38), pant);
    sh(spline([[96, -2], [100, -30], [150, -28], [160, -4]]), zap);
  } else {
    hipY = -170;
    for (const [dx, k] of [[-22, .94], [22, 1]]) {
      sh(noodle([dx, hipY], [dx * 1.1, -26], 0, 50 * k, 42 * k), pant, { shade: () => fillOnly(rect(dx + 6, hipY, 40, 160), osc(pant), { boil: .3 }) });
      sh(spline([[dx * 1.1 - 26, -2], [dx * 1.1 - 22, -32], [dx * 1.1 + 30, -30], [dx * 1.1 + 44, -4]]), zap);
    }
  }
  // —— torso
  const tY = hipY + 10, sY = hipY - 190;
  const torso = spline([[-62, tY], [-74, (tY + sY) / 2], [-58, sY + 10], [0, sY - 6], [60, sY + 10], [76, (tY + sY) / 2], [64, tY], [0, tY + 14]]);
  const brazo = (lado, pos) => {
    const sh0 = [lado * 54, sY + 24];
    const fin = { abajo: [lado * 70, tY - 10], adelante: [lado * 40 + 130, sY + 120], arriba: [lado * 60 + 50, sY - 150],
      regazo: [lado * 10 + 80, tY - 6], cruzados: [-lado * 30, sY + 100] }[pos] || [lado * 70, tY - 10];
    sh(noodle(sh0, fin, lado * 14, 36, 30), P.chal || top);
    if (!HOLO || true) hand(fin[0], fin[1], Math.atan2(fin[1] - sh0[1], fin[0] - sh0[0]), 17, piel, { fist: pos === 'cruzados' });
    return fin;
  };
  brazo(-1, P.brazosAtras || (P.brazos === 'cruzados' ? 'cruzados' : 'abajo'));
  sh(torso, top, { shade: () => { fillOnly(spline([[20, sY], [90, sY], [90, tY + 30], [30, tY + 30]]), osc(top), { boil: .4 }); if (P.chal) fillOnly(spline([[-80, sY - 10], [80, sY - 10], [70, sY + 90], [0, sY + 120], [-70, sY + 90]]), P.chal, { boil: .4 }); } });
  if (P.falda) sh(spline([[-64, tY - 10], [64, tY - 10], [96, tY + 120], [0, tY + 136], [-96, tY + 120]]), P.falda, { shade: () => fillOnly(rect(20, tY - 20, 100, 170), osc(P.falda), { boil: .3 }) });
  // —— cuello y cabeza
  sh(noodle([8, sY + 4], [16, sY - 26], 0, 34, 34), piel);
  push(); translate(26, sY - 120); rotate(P.inclina || 0); cabeza(P, piel); pop();
  const mano = brazo(1, P.brazos || 'abajo');
  if (P.baston) stroke([[mano[0] + 4, mano[1]], [mano[0] + 30, P.pose === 'sentada' ? 0 : 0]], 12, { line: HOLO ? HOLO.line : '#8a5a2b' });
  if (P.sostiene) P.sostiene(mano[0], mano[1]);
  if (P.sudor) sweat(110, sY - 160 + (P.sudor % 1) * 20, 1.1);
  pop(); HOLO = null;
}
function cabeza(P, piel) {
  const pelo = P.pelo || '#3a2a22', est = P.peinado || 'corto';
  if (est === 'largo' || est === 'ondulado') sh(spline([[-96, -40], [-70, -112], [40, -120], [70, -60], [30, 90], [-60, 110], [-110, 60]]), pelo);
  if (est === 'moño') sh(ell(-92, -40, 34, 30, 22), pelo);
  sh(ell(-82, 6, 16, 24, 16), piel);                                 // oreja
  const HD = spline([[-10, -110], [56, -100], [92, -50], [100, 20], [86, 80], [40, 106], [-20, 104], [-74, 70], [-90, 0], [-72, -78]]);
  sh(HD, piel, { shade: () => { fillOnly(spline([[-100, -20], [-40, 40], [-60, 120], [-120, 120]]), osc(piel), { boil: .3 }); if (P.barba) fillOnly(spline([[-40, 50], [40, 60], [100, 40], [96, 130], [-60, 130]]), P.barba, { boil: .4 }); } });
  // pelo encima
  if (est === 'corto' || est === 'flequillo' || est === 'ondulado' || est === 'largo')
    sh(spline([[-96, -10], [-84, -100], [10, -132], [84, -104], [104, -52], est === 'flequillo' ? [96, -34] : [70, -70], [10, -84], [-50, -60], [-70, -10]]), pelo);
  if (est === 'moño') sh(spline([[-96, 0], [-80, -96], [10, -126], [90, -96], [100, -60], [30, -82], [-40, -70], [-74, -10]]), pelo);
  if (est === 'calvo') fillOnly(ell(10, -80, 50, 18, 16), 'rgba(255,255,255,.35)', { boil: .3 });
  // ojos grandes que se tocan (3/4)
  const lid = P.blink ? 1 : clamp(P.lid ?? .2, 0, 1), look = P.look || [.3, 0];
  eye(34, -26, 30, 36, { lid, look, skin: piel, pupil: 5 });
  eye(86, -28, 26, 33, { lid, look, skin: piel, pupil: 5 });
  // cejas: -1 enojo, 0 neutra, 1 sorpresa
  const c = P.ceja || 0;
  stroke([[12, -78 - c * 10], [54, -72 + c * 4 - (c < 0 ? 10 : 0)]], 9, { line: HOLO ? HOLO.line : INK });
  stroke([[70, -72 + c * 4 - (c < 0 ? 10 : 0)], [104, -76 - c * 10]], 9, { line: HOLO ? HOLO.line : INK });
  if (P.lentes) { stroke(rr(2, -64, 64, 72, 18), 7); stroke(rr(64, -66, 52, 70, 18), 7); }
  sh(spline([[104, -6], [126, 10], [104, 22]], false).concat([[100, 14]]), piel);   // nariz
  const b = P.boca || {};
  mouth(64, 52, 52, { o: b.o || 0, w: b.w || 1, sm: b.sm ?? .2, skew: b.skew || 0 });
}

// —————————————————— el Espectador (solo en la sala) ——————————————————
export function espectador(x, y, s = 1) {   // de espaldas, sentado; (x,y) = altura del respaldo de su butaca
  push(); translate(x, y); scale(s);
  shape(spline([[-130, 60], [-120, -40], [-60, -80], [60, -80], [120, -40], [130, 60]]), { fill: '#e0a526', shade: () => fillOnly(rect(30, -100, 120, 200), '#b07e12', { boil: .3 }) });
  shape(spline([[-70, -76], [-60, -120], [0, -132], [60, -120], [70, -76], [0, -60]]), { fill: '#c98e1c' });      // capucha caída
  shape(noodle([0, -110], [0, -150], 0, 40, 40), { fill: '#7a4c36' });
  shape(ell(-62, -205, 14, 22, 14), { fill: '#8a5a44' }); shape(ell(62, -205, 14, 22, 14), { fill: '#6a4030' });
  shape(ell(0, -210, 62, 74, 30), { fill: '#2a1a14', shade: () => fillOnly(rect(-70, -170, 140, 40), '#6a4232', { boil: .3 }) });
  pop();
}

// —————————————————— muebles ——————————————————
export function sillon(x, y, s = 1, col = '#c0462e', face = 1) {
  push(); translate(x, y); scale(s * face, s);
  shape(rr(-90, -330, 70, 250, 26), { fill: col, shade: () => fillOnly(rect(-60, -340, 60, 270), osc(col), { boil: .3 }) });
  shape(rr(-90, -190, 250, 90, 30), { fill: col, shade: () => fillOnly(rect(-100, -140, 280, 60), osc(col), { boil: .3 }) });
  shape(rr(120, -230, 56, 130, 24), { fill: osc(col, .06) });
  stroke([[-70, -100], [-80, 0]], 10); stroke([[150, -100], [160, 0]], 10);
  pop();
}
export function silla(x, y, s = 1, col = '#8a5a2b', face = 1) {
  push(); translate(x, y); scale(s * face, s);
  shape(rr(-70, -360, 26, 360, 8), { fill: col }); shape(rr(-70, -190, 200, 26, 8), { fill: col });
  shape(rr(110, -168, 22, 168, 6), { fill: osc(col) });
  pop();
}
export function mesa(x, y, w = 420, h = 230, col = '#8a5a2b') {
  push(); translate(x, y);
  shape(rr(-w / 2 + 20, -h, 30, h, 8), { fill: osc(col) }); shape(rr(w / 2 - 50, -h, 30, h, 8), { fill: osc(col) });
  shape(rr(-w / 2, -h - 30, w, 34, 10), { fill: col, shade: () => fillOnly(rect(-w / 2, -h - 10, w, 20), osc(col), { boil: .3 }) });
  pop();
}
export function lampara(x, y, h = 520, on = 1) {
  push(); translate(x, y);
  if (on) fillOnly(ell(0, -h + 40, 260, 220, 32), 'rgba(255,214,120,.22)', { boil: .5 });
  stroke([[0, 0], [0, -h + 60]], 9); shape(ell(0, 0, 60, 14, 18), { fill: '#3a3340' });
  shape([[-70, -h + 70], [70, -h + 70], [44, -h], [-44, -h]], { fill: on ? '#ffd36e' : '#a89a7a' });
  pop();
}
export function ventana(x, y, w, h, vista = null, marco = '#6a3e22') {   // vista(x,y,w,h) dibuja el exterior
  shape(rect(x, y, w, h), { fill: '#9fd8ef', shade: () => { if (vista) vista(x, y, w, h); } });
  stroke([[x + w / 2, y], [x + w / 2, y + h]], 12, { line: marco }); stroke(rect(x, y, w, h).concat([[x, y]]), 14, { line: marco });
}
export function cielo(cols, y0, y1) { for (let i = 0; i < cols.length; i++) fillOnly(rect(-2000, lerp(y0, y1, i / cols.length), 6000, (y1 - y0) / cols.length + 2), cols[i], { boil: 0 }); }

// —————————————————— sala de cine (firma) ——————————————————
// pantalla(x0,y0,w,h) dibuja dentro de la pantalla (la escena de la historia, ya escalada)
export function sala(t, pantalla, { polvo = 0 } = {}) {
  fillOnly(rect(-200, -200, W + 400, H + 400), '#3a1020', { boil: 0 });
  for (let x = -40; x < W + 80; x += 90) stroke([[x, -100], [x + 10, 1200]], 6, { line: '#2a0a16' });   // cortina
  const sx = 70, sy = 230, sw = W - 140, sh_ = 640;
  shape(rect(sx - 14, sy - 14, sw + 28, sh_ + 28), { fill: '#120a10' });
  push(); g.save(); const P = new Path2D(); P.rect(sx, sy, sw, sh_); g.setTransform(1, 0, 0, 1, 0, 0); g.clip(P);
  if (pantalla) pantalla(sx, sy, sw, sh_); g.restore(); pop();
  fillOnly([[90, 70], [sx + sw, sy], [sx + sw, sy + sh_], [sx, sy + sh_]], 'rgba(255,240,200,.10)', { boil: .4 });   // haz del proyector
  shape(ell(90, 70, 26, 26, 18), { fill: '#fff6dc' });
  for (let i = 0; i < 40; i++) { const u = hash(i), v = hash(i + 50); dot(90 + u * (sw - 40) + Math.sin(t * .7 + i) * 12 + polvo, 80 + v * 600 * u, 2.5, 'rgba(255,240,210,.7)'); }
  fillOnly(rect(-200, 1180, W + 400, 900), '#1c0810', { boil: 0 });
  const fila = (y, w, h, n, dx = 0, conEsp = -1) => {
    const tot = n * w * 1.12, x0 = W / 2 - tot / 2 + dx;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * w * 1.12;
      if (i === conEsp) espectador(x + w / 2, y + 30, w / 230);
      shape(rr(x, y, w, h, w * .22), { fill: '#c21d3a', shade: () => { fillOnly(rect(x + w * .7, y, w * .4, h), '#8a0f26', { boil: .3 }); fillOnly(rect(x, y, w, h * .14), '#e8475f', { boil: .3 }); } });
    }
  };
  fila(1200, 140, 160, 7); fila(1370, 200, 230, 5, 40, 3); fila(1620, 290, 330, 4);
}

// —————————————————— holograma y portal de la película ——————————————————
export function emisor(x, y, t, col = '#7fe8ff') {
  shape(ell(x, y, 60, 16, 20), { fill: '#cfefff' });
  fillOnly([[x - 30, y - 6], [x + 30, y - 6], [x + 180, y - 520], [x - 140, y - 520]], `rgba(127,232,255,${.18 + .08 * Math.sin(t * 6)})`, { boil: .5 });
}
```

#### Archivo: `videos tiktok/motor-toon/plantilla/iconos.js`

```javascript
// iconos.js — íconos que explican la frase (ESTILO §0, ref08). Cada frase de la historia lleva una imagen literal y, si
// hay un dato (un día, una idea, una duda, algo que sube o cae), un ícono dentro de la escena. Entra con un pop a 12 fps
// en la palabra exacta y queda con un leve balanceo. Dentro, solo una cifra, un signo o un dibujo; nunca un nombre.
//   import { icono } from './iconos.js';
//   icono('calendario', 820, 700, t, T(5, 'lunes'), { num: 7 });      // T(frase, palabra) = segundo en que la voz la dice
//   icono('burbuja', 700, 900, t, T(9, 'piensas'), { dentro: 'cerebro', cola: -1 });
// Tipos: calendario {num, mes}, burbuja {dentro: tipo | texto, cola: 1|-1}, cerebro, pregunta, exclamacion,
//        flecha {dir: 'arriba'|'abajo'}, corazon, bombilla, candado, billete, tv {signo}.
// Más vida (monitor que late, reloj, contador, barra, «?» que flotan): vida.js. Mismo trazo toon: tinta gruesa, colores planos.
import { seg, back, hash, TAU } from '/core/lib.js';
import { INK, push, pop, translate, scale, rotate, shape, fillOnly, stroke, ell, rr, rect, spline, text } from './toon.js';

const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const DIBUJO = {
  calendario: (t, { num = 1, mes = '' }) => {
    shape(rr(-80, -80, 160, 170, 18), { fill: '#fffdf6' });
    shape(rr(-80, -80, 160, 50, 14), { fill: '#e8453c' });
    for (const x of [-40, 40]) shape(rr(x - 8, -100, 16, 40, 8), { fill: '#d9d4c7' });
    if (mes) text(mes, 0, -55, { font: '400 34px VT323', fill: '#ffffff' });
    text(String(num), 0, 32, { font: `400 ${String(num).length > 2 ? 60 : 84}px Bungee`, fill: INK });
  },
  cerebro: t => {
    shape(spline([[-80, 10], [-86, -40], [-50, -78], [0, -70], [50, -80], [88, -40], [82, 14], [50, 50], [0, 44], [-50, 52]]), { fill: '#ff9db5' });
    stroke([[0, -66], [-6, -20], [6, 20], [0, 42]], 6);
    stroke([[-58, -30], [-30, -18], [-44, 10]], 5); stroke([[56, -34], [30, -14], [48, 16]], 5);
  },
  pregunta: t => {
    const k = q12(t);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU + .2, r0 = 92 + 6 * Math.sin(k * 9 + i), r1 = r0 + 34;
      stroke([[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a) * r1, Math.sin(a) * r1]], 7, { line: '#ffd23f' });
    }
    shape(ell(0, 0, 72, 72, 24), { fill: '#ffd23f' });
    text('?', 0, 6, { font: '800 100px "Baloo 2"', fill: INK });
  },
  exclamacion: t => {
    shape(ell(0, 0, 72, 72, 24), { fill: '#ff5a4e' });
    text('!', 0, 6, { font: '800 100px "Baloo 2"', fill: '#ffffff', outlineW: 8 });
  },
  flecha: (t, { dir = 'arriba' }) => {
    const s = dir === 'abajo' ? -1 : 1, c = s > 0 ? '#3ccf6e' : '#ff5a4e', d = 8 * Math.sin(q12(t) * 8);
    shape([[0, -90 * s - d * s], [70, -20 * s - d * s], [28, -20 * s - d * s], [28, 80 * s - d * s], [-28, 80 * s - d * s], [-28, -20 * s - d * s], [-70, -20 * s - d * s]], { fill: c });
  },
  corazon: t => {
    const s = 1 + .1 * Math.max(0, Math.sin(q12(t) * TAU * 1.3)) ** 6;
    scale(s);
    shape(spline([[0, 70], [-80, 0], [-78, -50], [-40, -70], [0, -36], [40, -70], [78, -50], [80, 0]]), { fill: '#e8453c' });
  },
  bombilla: t => {
    const on = Math.floor(q12(t) * 3) % 4 !== 0;
    if (on) for (let i = 0; i < 7; i++) { const a = -Math.PI + i / 6 * Math.PI; stroke([[Math.cos(a) * 96, Math.sin(a) * 96 - 20], [Math.cos(a) * 128, Math.sin(a) * 128 - 20]], 7, { line: '#ffd23f' }); }
    shape(spline([[-60, -20], [-56, -76], [0, -100], [56, -76], [60, -20], [30, 30], [-30, 30]]), { fill: on ? '#ffe680' : '#f4efd8' });
    shape(rr(-32, 30, 64, 46, 10), { fill: '#9aa3ad' });
  },
  candado: t => {
    stroke([[-44, -10], [-44, -60], [-20, -90], [20, -90], [44, -60], [44, -10]], 22, { line: INK });
    stroke([[-44, -10], [-44, -60], [-20, -90], [20, -90], [44, -60], [44, -10]], 10, { line: '#c9ced6' });
    shape(rr(-76, -16, 152, 110, 18), { fill: '#ffb020' });
    shape(ell(0, 30, 14, 18, 12), { fill: INK });
  },
  billete: t => {
    push(); rotate(-.08 + .04 * Math.sin(q12(t) * 4));
    shape(rr(-110, -56, 220, 112, 12), { fill: '#7ed38b' });
    shape(ell(0, 0, 34, 34, 18), { fill: '#bdf0c4' });
    text('$', 0, 4, { font: '800 52px "Baloo 2"', fill: '#1f6b34' });
    pop();
  },
  tv: (t, { signo = '' }) => {
    shape(rr(-110, -80, 220, 160, 20), { fill: '#3b3a48' });
    shape(rr(-90, -62, 180, 124, 14), { fill: '#2a3b36' });
    for (let i = 0; i < 28; i++) { const h = hash(i + Math.floor(q12(t) * 12) * 31); fillOnly(rect(-84 + hash(i * 7 + h) * 160, -56 + h * 110, 14, 5), `rgba(230,240,235,${.25 + h * .5})`, { boil: 0 }); }
    if (signo) text(signo, 0, 4, { font: '400 80px VT323', fill: '#e9fbff' });
  },
};

function burbuja(t, o, dibujar) {
  const c = o.cola ?? 1;
  shape(ell(26 * c, 150, 14, 14, 12), { fill: '#fffdf6', lw: 5 });
  shape(ell(52 * c, 112, 22, 20, 14), { fill: '#fffdf6', lw: 5 });
  shape(spline([[-120, 0], [-104, -70], [-30, -100], [50, -96], [118, -56], [120, 20], [60, 76], [-40, 78], [-104, 50]]), { fill: '#fffdf6' });
  const d = o.dentro || 'pregunta';
  if (DIBUJO[d]) { push(); scale(.62); DIBUJO[d](t, o); pop(); }
  else text(String(d), 0, 0, { font: '400 64px VT323', fill: INK });
}

// Dibuja el ícono `tipo` en (x, y) desde el segundo t0 (pop de 0,25 s a 12 fps) hasta t1 (opcional).
export function icono(tipo, x, y, t, t0 = 0, o = {}) {
  if (t < t0 || (o.t1 != null && t >= o.t1)) return;
  const u = seg(q12(t), t0, t0 + .25), s = (o.s ?? 1) * (u < 1 ? back(u, 2.6) : 1);
  push(); translate(x, y + 6 * Math.sin(q12(t) * 3 + x)); scale(s);
  if (tipo === 'burbuja') burbuja(t, o); else (DIBUJO[tipo] || DIBUJO.pregunta)(t, o);
  pop();
}
```

#### Archivo: `videos tiktok/motor-toon/plantilla/index.html`

```html
<!doctype html>
<html><head><meta charset="utf-8"><title>video-pelicula</title>
<link rel="stylesheet" href="fonts/fonts.css">
<style>html,body{margin:0;background:#000;overflow:hidden}canvas{display:block}</style>
</head><body><canvas id="c" width="1080" height="1920"></canvas>
<script type="module" src="motor.js"></script></body></html>
```

#### Archivo: `videos tiktok/motor-toon/plantilla/motor.js`

```javascript
// motor.js — motor genérico de video-pelicula en estilo Sci-Fi Sitcom Toon (lemo-opuscar). No editar por película:
// cada película define pelicula.js (escenas, planos, paleta, título) y la voz deja voz/tiempos.json.
import { clamp, lerp, seg, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, reset, getM, setM } from './toon.js';
import { sala, persona } from './gente.js';
import * as PEL from './pelicula.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const FR = await J('voz/tiempos.json');
const fr = n => FR[n - 1];
const DUR = +(FR[FR.length - 1].fin + 1.0).toFixed(3);
const PAL = PEL.PALETA, ACENTO = PAL.acento, PORTAL = PEL.PORTAL || ['#ffc46b', '#e07a3c', '#fff0cf'];   // caramelo por defecto (ref08)
const q = t => Math.floor(t * 12 + 1e-6) / 12;   // personajes en dos (12 fps)
window.q = q;
// T(frase, palabra): segundo en que la voz dice esa palabra (texto o índice desde 0). Para íconos y gestos en la palabra exacta.
window.T = (n, w = 0) => {
  const F = fr(n); if (!F) return 0;
  if (typeof w === 'number') return (F.palabras[w] || F.palabras[0]).inicio;
  const k = F.palabras.findIndex(x => norm(x.p).startsWith(norm(w)));
  return (F.palabras[k < 0 ? 0 : k]).inicio;
};

// —— línea de tiempo: sala inicial → planos de la historia → sala final
const nCierre = FR.findIndex(x => x.texto.toLowerCase().startsWith('se trata de')) + 1;
const tCierre = fr(nCierre).inicio, tTitulo = fr(nCierre).palabras[0].inicio;
const PL = PEL.PLANOS.map((p, i) => ({ ...p, t0: p.t ?? fr(p.frase).inicio }));
PL.forEach((p, i) => { p.t1 = i + 1 < PL.length ? PL[i + 1].t0 : tCierre; });
const tHistoria = PL[0].t0;
const ESC = n => PEL.ESCENAS[n] || (() => fillOnly(rect(0, 0, W, H), '#333', { boil: 0 }));

// —— cámara
function cam(cx, cy, z, shake = 0, t = 0) {
  reset(); translate(W / 2, H / 2);
  if (shake) { const f = Math.floor(t * 24); translate((hash(f) - .5) * shake * 2, (hash(f + 77) - .5) * shake * 2); }
  scale(z); translate(-cx, -cy);
}
// —— remolino del portal (transición entre lugares o tiempos): cubre el cuadro en tc
function remolino(t, tc, half = .2) {
  const u = 1 - Math.abs(t - tc) / half; if (u <= 0) return;
  reset(); translate(W / 2, H / 2); rotate(t * 7);
  const R = 1500 * ss(u);
  fillOnly(ell(0, 0, R, R, 60), PORTAL[1], { boil: .5 });
  for (let k = 0; k < 6; k++) {
    const a = [], b = [];
    for (let j = 0; j <= 24; j++) { const v = j / 24, r = R * (1 - v), ang = k / 6 * TAU + v * 4; a.push([Math.cos(ang) * r, Math.sin(ang) * r]); b.push([Math.cos(ang + .5) * r, Math.sin(ang + .5) * r]); }
    fillOnly([...a, ...b.reverse()], k % 2 ? PORTAL[0] : PORTAL[2], { boil: .4 });
  }
  shape(ell(0, 0, R * .2, R * .2, 24), { fill: '#ffffff' });
}

// —— LETRAS ARRIBA (ESTILO §0: ref06 + ref07). Cada bloque es una idea corta en dos líneas: arriba, las palabras que
//    la preparan (serif blanca, cada una aparece cuando la voz la dice); abajo, el remate en grande (serif cursiva en
//    color). Bloques de hasta 6 palabras (~30 caracteres), cortados en la puntuación o justo después de una CLAVE.
const BL_MAX = 30, BL_PAL = 6, REM_MAX = 18, Y1 = 300, Y2 = 408, ALERTA = '#ff5a4e';
const norm = p => p.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ]/g, '');
const CLAVES = new Set((PEL.CLAVES || []).map(norm));
// palabras que no cierran un bloque (artículos, preposiciones, conjunciones): pasan al bloque siguiente
const DEBIL = new Set(['y', 'e', 'o', 'u', 'ni', 'de', 'del', 'a', 'al', 'en', 'con', 'por', 'para', 'sin', 'sobre', 'entre', 'hasta',
  'desde', 'que', 'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'lo', 'le', 'les', 'se', 'me', 'te', 'nos', 'mi', 'mis', 'tu',
  'tus', 'su', 'sus', 'es', 'muy', 'mas', 'pero', 'si', 'no', 'cuando', 'como', 'donde', 'porque']);
const CONJ = new Set(['y', 'e', 'o', 'u', 'ni', 'pero', 'que']);
// palabras que acompañan al remate (determinantes y cuantificadores): «otro lado», «cada día», «más bonita»
const DET = new Set(['otro', 'otra', 'otros', 'otras', 'algo', 'ese', 'esa', 'esos', 'esas', 'este', 'esta', 'estos', 'estas', 'cada',
  'mas', 'menos', 'todo', 'toda', 'todos', 'todas', 'mucho', 'mucha', 'muchos', 'muchas', 'poco', 'poca', 'tan', 'tanto', 'tanta']);
const SUBS = [];
for (const F of FR) {
  const P = F.palabras; let cur = [];
  P.forEach((w, i) => {
    cur.push(w);
    const nx = P[i + 1], largo = cur.map(x => x.p).join(' ').length, cabe = nx && largo + 1 + nx.p.length <= BL_MAX;
    const pausa = /[,;:…]$/.test(w.p), clave = CLAVES.has(norm(w.p));
    let corta = !nx || pausa || clave || cur.length >= BL_PAL || (cur.length >= 2 && !cabe);
    if (corta && nx && !clave && P.length - 1 - i === 1 && cur.length < BL_PAL && largo + 1 + nx.p.length <= BL_MAX + 6) corta = false;
    if (!corta) return;
    const lleva = [], firma = () => /^(imagina que|se trata de)$/.test(cur.map(x => norm(x.p)).join(' '));
    if (nx && !pausa && !clave) while (cur.length > 2 && !firma() && DEBIL.has(norm(cur[cur.length - 1].p))) lleva.unshift(cur.pop());
    const sig = lleva[0] || nx;
    SUBS.push({ F, ws: cur.slice(), t0: cur[0].inicio, t1: sig ? sig.inicio : F.fin + .3 });
    cur = lleva;
  });
}
SUBS.forEach((s, i) => {
  const nx = SUBS[i + 1]; if (nx && s.t1 > nx.t0) s.t1 = nx.t0; s.t1 = Math.max(s.t1, s.t0 + .6);
  // remate: la última palabra con sus artículos, preposiciones y determinantes (máx. 3 palabras, ~18 caracteres)
  const n = s.ws.length; let k = n - 1;
  if (DEBIL.has(norm(s.ws[k].p)) && !/[,;:….?!]$/.test(s.ws[k].p)) k = n;   // «Imagina que», «Se trata de»: sin remate
  else while (k > 0 && n - k < 3) {
    const p = s.ws[k - 1].p, m = norm(p);
    if (/[,;:….?!]$/.test(p) || s.ws.slice(k - 1).map(x => x.p).join(' ').length > REM_MAX || !(DEBIL.has(m) || DET.has(m))) break;
    k--;
  }
  while (k < n - 1 && CONJ.has(norm(s.ws[k].p))) k++;
  s.k = k; s.text = s.ws.map(x => x.p).join(' ');
  const p = PL.find(x => s.t0 >= x.t0 && s.t0 < x.t1);
  s.col = p && /tension|panico/.test(p.musica || '') ? ALERTA : ACENTO;
});
if (SUBS.length) SUBS[0].t0 = 0;                                          // firma: texto ya visible en el primer fotograma
function letra(str, x, y, font, fill, ow, a, sc = 1) {
  g.save(); g.setTransform(sc, 0, 0, sc, x, y); g.globalAlpha = a;
  g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 14; g.shadowOffsetY = 4;
  g.lineWidth = ow; g.strokeStyle = INK; g.strokeText(str, 0, 0);
  g.shadowColor = 'transparent'; g.fillStyle = fill; g.fillText(str, 0, 0); g.restore();
}
function subs(t) {
  const s = SUBS.find(x => t >= x.t0 && t < x.t1); if (!s || s.F === fr(nCierre)) return;   // en «Se trata de…» manda la tarjeta del título
  const sal = 1 - seg(t, s.t1 - .12, s.t1), lead = s.ws.slice(0, s.k), rem = s.ws.slice(s.k);
  const F1 = '500 50px "Playfair Display"';
  g.setTransform(1, 0, 0, 1, 0, 0); g.font = F1;
  const esp = g.measureText(' ').width, an = lead.map(w => g.measureText(w.p).width);
  let x = W / 2 - (an.reduce((a, b) => a + b, 0) + esp * Math.max(0, an.length - 1)) / 2;
  lead.forEach((w, i) => {
    const a = (s === SUBS[0] ? 1 : ss(seg(t, w.inicio - .05, w.inicio + .15))) * sal;
    if (a > 0) letra(w.p, x + an[i] / 2, Y1 + 12 * (1 - a), F1, '#ffffff', 7, a);
    x += an[i] + esp;
  });
  if (!rem.length) return;
  const a = ss(seg(t, rem[0].inicio - .05, rem[0].inicio + .18)) * sal; if (a <= 0) return;
  const txt = rem.map(w => w.p).join(' ');
  let sz = 104; g.setTransform(1, 0, 0, 1, 0, 0); g.font = `italic 600 ${sz}px "Playfair Display"`;
  const tw = g.measureText(txt).width; if (tw > 960) sz = Math.floor(sz * 960 / tw);
  letra(txt, W / 2, lead.length ? Y2 : (Y1 + Y2) / 2, `italic 600 ${sz}px "Playfair Display"`, s.col, 10, a, 1 + .08 * (1 - a));
}
// —— etiqueta de terminal (cabecera de lugar/tiempo o dato), escrita letra a letra, arriba a la izquierda
function etiqueta(t, p) {
  if (!p.tag) return; const a = p.t0 + .25, b = p.t1 - .1; if (t < a || t >= b) return;
  const [cod, desc] = p.tag, n = Math.floor((t - a) * 30), full = `${cod}`, d2 = desc || '';
  reset(); g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = PAL.oscuro || '#14202a'; g.fillRect(70, 500, 620, d2 ? 104 : 62);   // bajo las letras de arriba
  g.fillStyle = ACENTO; g.fillRect(70, 500, 10, d2 ? 104 : 62);
  g.font = '400 44px VT323'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillStyle = ACENTO; g.fillText(full.slice(0, n), 96, 508);
  if (d2) { g.font = '400 36px VT323'; g.fillStyle = '#f4ead2'; g.fillText(d2.slice(0, Math.max(0, n - full.length)), 96, 556); }
}
// —— cierre (ref08): en «Se trata de» la pantalla del cine se vuelve un televisor con estática y el título entra dentro,
//    letras gruesas con sombra dura a 12 fps en el golpe musical. Coordenadas de la sala (pantalla 70,230 · 940x640).
function tele(t) {
  const sx = 70, sy = 230, sw = 940, sh = 640, k = q(t), burst = 1 - seg(t, tTitulo, tTitulo + .35);
  fillOnly(rect(sx, sy, sw, sh), '#2b3a37', { boil: 0 });
  shape(rr(sx + 40, sy + 34, sw - 80, sh - 68, 34), { fill: '#24423b', lw: 8 });
  const n = 90 + Math.round(500 * burst);
  for (let i = 0; i < n; i++) {
    const h = hash(i * 13 + Math.floor(k * 12) * 97), v = hash(i * 7 + h * 50);
    fillOnly(rect(sx + 50 + h * (sw - 120), sy + 44 + v * (sh - 100), 18 + 20 * burst, 6), `rgba(220,235,228,${.18 + .5 * burst * v})`, { boil: 0 });
  }
  for (let y = sy + 40; y < sy + sh - 40; y += 12) fillOnly(rect(sx + 44, y, sw - 88, 3), 'rgba(0,0,0,.18)', { boil: 0 });
  fillOnly(rect(sx + 44, sy + 40 + ((t * .35) % 1) * (sh - 100), sw - 88, 22), 'rgba(255,255,255,.07)', { boil: 0 });
}
function titulo(t, camM) {
  if (t < tTitulo) return;
  const u = seg(q(t), tTitulo, tTitulo + .25), s = u < 1 ? back(u, 2.4) : 1;
  const L = PEL.TITULO.split('\n');
  g.setTransform(1, 0, 0, 1, 0, 0); g.font = '400 120px Bungee';
  const ancho = Math.max(...L.map(l => g.measureText(l).width));
  const sz = Math.min(120, Math.floor(120 * 760 / ancho), L.length > 2 ? 90 : 120), y0 = 600 - (L.length - 1) * sz * .52;
  // en pantalla, no en la cámara: durante la salida de la cámara (zoom) el título ya se lee entero
  reset(); translate(W / 2, y0); scale(s * (.6 + .4 * ss(seg(t, tCierre, tCierre + 1.1)))); rotate(-.03);
  L.forEach((l, i) => {
    text(l, 10, 10 + i * sz * 1.05, { font: `400 ${sz}px Bungee`, fill: PAL.oscuro || '#14202a', outlineW: 20, outlineCol: INK });
    text(l, 0, i * sz * 1.05, { font: `400 ${sz}px Bungee`, fill: PAL.claro || '#fff3d6', outlineW: 20, outlineCol: INK });
  });
  text(PEL.SUB, 0, (L.length - .5) * sz * 1.05 + 40, { font: '400 54px VT323', fill: ACENTO, outlineW: 8, outlineCol: INK });
}
// —— gancho (ref08): el protagonista (PROTA de pelicula.js) se asoma desde el borde de abajo de la pantalla del cine y mira
//    a la sala. Sale de su fila al entrar la cámara.
function asoma(t) {
  if (!PEL.PROTA) return;
  const sube = back(seg(q(t), .15, .75), 1.6), baja = seg(t, tHistoria - 1.0, tHistoria - .4);
  const y = 870 + 300 * (1 - sube) + 260 * baja + 470;
  persona({ t, x: 540, y, s: 1.3, ...PEL.PROTA, brazos: 'abajo', look: [-.2, .45], ceja: .3, boca: { sm: .2 } });
}
// —— dentro de la pantalla del cine se dibuja una escena, encuadrada
const enPantalla = (nombre, t, enc = [540, 1100, .9]) => (x0, y0, w, h) => {
  const m0 = getM(); setM([1, 0, 0, 1, 0, 0]); translate(x0 + w / 2, y0 + h / 2); scale(w / W * enc[2] * 1.6); translate(-enc[0], -enc[1]); ESC(nombre)(t, .5); setM(m0);
};

function render(t) {
  frame(t);
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < tHistoria) {                       // sala inicial: la pantalla ya muestra la historia; la cámara entra
    const k = ss(seg(t, tHistoria - 1.2, tHistoria));
    reset(); translate(W / 2, 550); scale(1 + .06 * t / tHistoria + k * 2.2); translate(-W / 2, -550);
    const camM = getM(), esc = enPantalla(PL[0].escena, t, PL[0].encuadre);
    sala(t, (x0, y0, w, h) => { esc(x0, y0, w, h); const m0 = getM(); setM(camM); asoma(t); setM(m0); }, { polvo: -t * 8 });
  } else if (t < tCierre) {                  // historia
    const p = PL.find(x => t >= x.t0 && t < x.t1) || PL[PL.length - 1];
    const u = seg(t, p.t0, p.t1), [cx, cy, z0, z1] = p.cam || [540, 960, 1, 1.08];
    cam(cx, cy, lerp(z0, z1, ss(u)), p.temblor || 0, t);
    ESC(p.escena)(t, u, p);
    etiqueta(t, p);
  } else {                                   // sala final: la cámara sale de la pantalla; título en «Se trata de»
    const k = ss(seg(t, tCierre, tCierre + 1.1)), ult = PL[PL.length - 1];
    reset(); translate(W / 2, 550); scale(3.2 - 2.2 * k + .05 * seg(t, tCierre + 1.1, DUR)); translate(-W / 2, -550);
    const camM = getM(), esc = enPantalla(ult.escena, t, ult.encuadre);
    sala(t, (x0, y0, w, h) => { if (t < tTitulo) return esc(x0, y0, w, h); const m0 = getM(); setM(camM); tele(t); setM(m0); }, { polvo: -t * 8 });
    titulo(t, camM);
  }
  for (const p of PL) if (p.wipe) remolino(t, p.t0);
  subs(t);
}

// —— eventos de sonido y pistas de música (events.mjs → mezcla.py / musica.py)
function events() {
  const ev = [], add = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  add('riser', Math.max(0, tHistoria - 1.4), { d: 1.4 });
  add('whoosh', tHistoria);
  for (const p of PL) { if (p.wipe) { add('portalOpen', p.t0 - .2); add('whoosh', p.t0); } else add('cut', p.t0); }
  add('suck', tCierre); add('slam', tTitulo);
  for (const p of PL) if (p.sfx) for (const [nombre, dt] of p.sfx) add(nombre, p.t0 + dt);
  // música: una pista por tramo (PL.musica), el silencio también es una pista
  const cues = [{ name: 'intro', t0: 0, t1: tHistoria }];
  for (const p of PL) { const m = p.musica || cues[cues.length - 1].name; if (m !== cues[cues.length - 1].name) cues.push({ name: m, t0: p.t0, t1: 0 }); }
  cues.push({ name: 'final', t0: tTitulo, t1: DUR });
  cues.forEach((c, i) => { c.t1 = i + 1 < cues.length ? cues[i + 1].t0 : DUR; ev.push({ type: 'cue', ...c }); });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = events(); window.SUBS = SUBS.map(s => ({ t0: s.t0, t1: s.t1, text: s.text, k: s.k }));
window.PLANOS = PL.map(p => [p.t0, p.t1, p.escena]);
for (const f of ['800 50px "Baloo 2"', '400 60px Bungee', '400 40px VT323', '500 50px "Playfair Display"', 'italic 600 100px "Playfair Display"']) await document.fonts.load(f);
render(parseFloat(new URLSearchParams(location.search).get('t') ?? '1'));
window.READY = true;
```

#### Archivo: `videos tiktok/motor-toon/plantilla/pelicula.js`

```javascript
// pelicula.js — LO ÚNICO QUE SE ESCRIBE POR PELÍCULA (guion visual → escenas). Ejemplo: Marjorie Prime.
// Coordenadas del mundo: lienzo 1080x1920, y hacia abajo. t = segundo del video, u = avance del plano (0..1).
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';
import { icono } from './iconos.js';   // un ícono por dato de la frase, en la palabra exacta: T(frase, palabra)

export const TITULO = 'MARJORIE\nPRIME';
export const SUB = '2017';
// Paleta de la película (3 colores) + el color del portal (solo el portal brilla con él)
export const PALETA = { acento: '#ff7a4d', oscuro: '#1c2b45', claro: '#fff3d6' };
export const PORTAL = ['#ffc46b', '#e07a3c', '#fff0cf'];   // caramelo (ref08)
// Palabra clave de cada frase: sale en grande, cursiva y en color (ESTILO §0)
export const CLAVES = ['holograma', 'recuerdos', 'mentira'];

// —— FICHA DE CONTINUIDAD: cada personaje se define una vez y se reutiliza idéntico
const ANCIANA = { piel: '#f2c9a0', pelo: '#f4f1ea', peinado: 'moño', top: '#1d6f86', chal: '#cfd2d6', falda: '#1d6f86', pant: '#1d6f86', zap: '#3a2a20', lid: .45 };
// Protagonista ancla: se asoma en la pantalla del cine en el gancho (motor.js) y va al centro en la historia
export const PROTA = ANCIANA;
const ESPOSO = { piel: '#f0bf94', pelo: '#b0844f', peinado: 'ondulado', top: '#253a8a', pant: '#6b6f78', zap: '#2a2228', lid: .15 };

// —— ESCENAS (una función por lugar)
const living = (t, u, { noche = false } = {}) => {
  fillOnly(rect(-400, -400, W + 800, H + 800), noche ? '#28305a' : '#ffcf8a', { boil: 0 });
  ventana(120, 420, 840, 760, (x, y, w, h) => {
    cielo(noche ? ['#0d1640', '#1c2b6a', '#2c3f8a'] : ['#7fd0f2', '#a7e0f6', '#cfeefa'], y, y + h * .55);
    fillOnly(rect(x, y + h * .55, w, h * .45), noche ? '#0f3c66' : '#16a3a8', { boil: 0 });
    for (let i = 0; i < 5; i++) stroke([[x + 40 + i * 170 + (t * 30 % 60), y + h * .65 + i * 22], [x + 100 + i * 170 + (t * 30 % 60), y + h * .65 + i * 22]], 5, { line: noche ? '#6fa8d8' : '#d8fbff' });
  });
  fillOnly(rect(-400, 1300, W + 800, 900), noche ? '#3a2430' : '#b8672e', { boil: 0 });
  shape(ell(540, 1640, 470, 110, 40), { fill: noche ? '#5a2440' : '#c23b3b' });
  lampara(60, 1560, 560, noche ? 0 : 1);
};

export const ESCENAS = {
  holograma: (t, u) => {
    living(t, u);
    sillon(250, 1700, 1, '#d24a2e');
    persona({ t, x: 250, y: 1700, s: 1.05, pose: 'sentada', ...ANCIANA, brazos: 'regazo', look: [.8, 0], boca: { sm: .3 } });
    emisor(560, 1690, t);
    icono('burbuja', 380, 980, t, window.T(7, 'memoria'), { dentro: 'cerebro', cola: -1 });
    sillon(840, 1700, 1, '#d24a2e', -1);
    persona({ t, x: 840, y: 1700, s: 1.1, face: -1, pose: 'sentada', ...ESPOSO, brazos: 'adelante', look: [.6, 0], boca: { sm: .6, o: Math.abs(Math.sin(window.q(t) * 9)) * .4 }, holo: '#7fe8ff' });
  },
  terraza: (t, u) => {
    cielo(['#0d1640', '#18255e', '#24357a'], -400, 1250);
    for (let i = 0; i < 40; i++) dot((i * 137) % W, (i * 251) % 1000 + 60, 3, '#fff');
    fillOnly(rect(-400, 1000, W + 800, 280), '#0f3c66', { boil: 0 });
    fillOnly(rect(-400, 1280, W + 800, 900), '#5a3420', { boil: 0 });
    for (let k = 0; k < 6; k++) stroke([[-400, 1330 + k * 70], [W + 400, 1330 + k * 70]], 5, { line: '#3a2014' });
    mesa(330, 1720, 200, 300, '#6a4026'); silla(220, 1720, 1, '#4a2a16');
    persona({ t, x: 220, y: 1720, pose: 'sentada', piel: '#d9a07c', pelo: '#888', peinado: 'calvo', barba: '#d8d8d0', top: '#8a1f33', pant: '#40444d', brazos: 'adelante', look: [1, 0], ceja: -.3, boca: { o: .25 } });
    persona({ t, x: 760, y: 1720, face: -1, ...ESPOSO, brazos: 'abajo', look: [.8, 0], holo: '#7fe8ff', ceja: .5 });
  },
};

// —— PLANOS: frase de la voz donde empieza, escena, cámara [cx, cy, zoom inicial, zoom final],
//    wipe (remolino del portal al cambiar de lugar o tiempo), tag (cabecera de terminal), musica (tension|calma|panico|tema|silencio), temblor
export const PLANOS = [
  { frase: 3, escena: 'holograma', cam: [560, 1250, 1.0, 1.12], tag: ['FUTURO CERCANO', 'TU ESPOSO ES UN HOLOGRAMA'], musica: 'tema' },
  { frase: 18, escena: 'terraza', cam: [480, 1300, 1.05, 1.2], wipe: true, tag: ['NOCHE · TERRAZA', 'EL YERNO HABLA'], musica: 'tension' },
  { frase: 22, escena: 'holograma', cam: [600, 1200, 1.15, 1.3], wipe: true, musica: 'calma' },
];
```

#### Archivo: `videos tiktok/motor-toon/plantilla/toon.js`

```javascript
// toon.js — 2D cartoon vector engine
// 1) Keeps its own affine matrix: shapes are transformed to screen coordinates before stroking → line width stays constant at every shot size (cartoon close-ups don't get thin lines)
// 2) line boil: resample in screen space every ~7 px and displace along the normal with low-frequency noise; the BOIL state cycles through 3 drawings at 12 fps
// 3) flat colour: fill → draw hard-edged shadow blocks inside the clip → stroke last
import { clamp, lerp, hash, vnoise, TAU } from '/core/lib.js';
export const W = 1080, H = 1920;
export const INK = '#1b1422';
export let g = null;
export function init(canvas) { g = canvas.getContext('2d'); return g; }

// —— matrix stack ——
let M = [1, 0, 0, 1, 0, 0]; const ST = [];
export const push = () => ST.push(M.slice());
export const pop = () => { M = ST.pop(); };
export const reset = () => { M = [1, 0, 0, 1, 0, 0]; ST.length = 0; };
export function translate(x, y) { M = [M[0], M[1], M[2], M[3], M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]]; }
export function rotate(a) { const c = Math.cos(a), s = Math.sin(a); M = [M[0] * c + M[2] * s, M[1] * c + M[3] * s, -M[0] * s + M[2] * c, -M[1] * s + M[3] * c, M[4], M[5]]; }
export function scale(sx, sy = sx) { M = [M[0] * sx, M[1] * sx, M[2] * sy, M[3] * sy, M[4], M[5]]; }
export const tx = (x, y) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]];
export const zoom = () => Math.sqrt(Math.abs(M[0] * M[3] - M[1] * M[2]));
export const mirrored = () => M[0] * M[3] - M[1] * M[2] < 0;
export const getM = () => M.slice();
export const setM = m => { M = m.slice(); };

// —— global state (set every frame)——
export const S = { boil: 0, amp: 1.7, sid: 0, lw: 7, lwScale: 1 };
export function frame(t, { amp = 1.7 } = {}) {
  S.boil = Math.floor(t * 12 + 1e-6) % 3; S.amp = amp; S.sid = 0; reset();
  g.setTransform(1, 0, 0, 1, 0, 0);
}

// —— shape points in local coordinates ——
export function ell(cx, cy, rx, ry, n = 0, a0 = 0) {
  if (!n) n = Math.max(16, Math.min(90, Math.round((rx + ry) * zoom() * .25)));
  const p = []; for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return p;
}
export function arc(cx, cy, rx, ry, a0, a1, n = 24) { const p = []; for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n); p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return p; }
// Catmull-Rom spline
export function spline(c, closed = true, k = 8) {
  const n = c.length, out = [], P = i => closed ? c[(i + n) % n] : c[clamp(i, 0, n - 1)];
  const m = closed ? n : n - 1;
  for (let i = 0; i < m; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    for (let j = 0; j < k; j++) {
      const t = j / k, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(d => .5 * (2 * p1[d] + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3)));
    }
  }
  if (!closed) out.push(c[n - 1]);
  return out;
}
export function rr(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2); const p = [];
  const c = [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]];
  for (const [cx, cy, a] of c) for (let i = 0; i <= 6; i++) { const b = a + i / 6 * Math.PI / 2; p.push([cx + Math.cos(b) * r, cy + Math.sin(b) * r]); }
  return p;
}
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
// Quadratic curve
export function quad(a, c, b, n = 16) { const p = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; p.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]); } return p; }
// Noodle limb: quadratic curve a→b, bend is the perpendicular offset, tapers w0→w1, round caps at both ends
export function noodle(a, b, bend, w0, w1 = w0) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const c = [(a[0] + b[0]) / 2 + nx * bend, (a[1] + b[1]) / 2 + ny * bend];
  const mid = quad(a, c, b, 14), L1 = [], R1 = [];
  for (let i = 0; i < mid.length; i++) {
    const p = mid[i], q = mid[Math.min(mid.length - 1, i + 1)], o = mid[Math.max(0, i - 1)];
    let tx_ = q[0] - o[0], ty_ = q[1] - o[1]; const l = Math.hypot(tx_, ty_) || 1; tx_ /= l; ty_ /= l;
    const w = lerp(w0, w1, i / (mid.length - 1)) / 2;
    L1.push([p[0] - ty_ * w, p[1] + tx_ * w]); R1.push([p[0] + ty_ * w, p[1] - tx_ * w]);
  }
  const endA = Math.atan2(mid[mid.length - 1][1] - mid[mid.length - 2][1], mid[mid.length - 1][0] - mid[mid.length - 2][0]);
  const begA = Math.atan2(mid[1][1] - mid[0][1], mid[1][0] - mid[0][0]);
  const capB = arc(b[0], b[1], w1 / 2, w1 / 2, endA + Math.PI / 2, endA - Math.PI / 2, 8);
  const capA = arc(a[0], a[1], w0 / 2, w0 / 2, begA - Math.PI / 2, begA - Math.PI * 1.5, 8);
  return [...L1, ...capB, ...R1.reverse(), ...capA];
}

// —— transform + resample + boil ——
function toScreen(pts, closed) {
  const s = pts.map(p => tx(p[0], p[1]));
  // resample by arc length (screen space)
  const out = [], step = 7; let acc = 0;
  const n = closed ? s.length : s.length - 1;
  out.push(s[0]);
  for (let i = 0; i < n; i++) {
    const a = s[i], b = s[(i + 1) % s.length], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    let pos = step - acc;
    while (pos < d) { const u = pos / d; out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); pos += step; }
    acc = d - (pos - step);
  }
  if (!closed) out.push(s[s.length - 1]);
  return out;
}
function boilPts(s, closed, amp, seed) {
  if (amp <= 0 || s.length < 3) return s;
  const n = s.length, L = n * 7, out = new Array(n);
  for (let i = 0; i < n; i++) {
    const a = s[(i - 1 + n) % n], b = s[(i + 1) % n];
    const p = s[i], ia = closed ? a : s[Math.max(0, i - 1)], ib = closed ? b : s[Math.min(n - 1, i + 1)];
    let nx = -(ib[1] - ia[1]), ny = ib[0] - ia[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    const x = i * 7 / 38;
    let v = vnoise(x + seed) * 2 - 1;
    if (closed) { const w = i / n; v = lerp(v, vnoise(x - L / 38 + seed) * 2 - 1, w); }
    const v2 = vnoise(x * 2.3 + seed * 1.7 + 50) * 2 - 1;
    const d = (v * .8 + v2 * .35) * amp;
    out[i] = [p[0] + nx * d, p[1] + ny * d];
  }
  return out;
}
function pathOf(s, closed) {
  const P = new Path2D(); P.moveTo(s[0][0], s[0][1]);
  for (let i = 1; i < s.length; i++) P.lineTo(s[i][0], s[i][1]);
  if (closed) P.closePath(); return P;
}
// Main draw: returns a Path2D (reusable for clip / stroke)
export function shape(pts, o = {}) {
  const closed = o.closed !== false, id = S.sid++;
  const seed = hash(id * 1.37 + 3) * 90 + S.boil * 23.7;
  let s = toScreen(pts, closed);
  s = boilPts(s, closed, (o.boil ?? 1) * S.amp, seed);
  const P = pathOf(s, closed);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (o.alpha != null) g.globalAlpha = o.alpha;
  if (o.fill && closed) { g.fillStyle = o.fill; g.fill(P); }
  if (o.shade) { g.save(); g.clip(P); o.shade(); g.restore(); }
  if (o.stroke !== false && o.line !== null) outline(P, o.lw ?? S.lw, o.line ?? INK);
  if (o.alpha != null) g.globalAlpha = 1;
  return P;
}
export function outline(P, lw = S.lw, col = INK) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.lineWidth = lw * S.lwScale; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = col; g.stroke(P);
}
export const fillOnly = (pts, fill, o = {}) => shape(pts, { ...o, fill, stroke: false });
export const stroke = (pts, lw = S.lw, o = {}) => shape(pts, { ...o, closed: false, lw });
export const dot = (x, y, r, col = INK) => { const [a, b] = tx(x, y); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = col; g.beginPath(); g.arc(a, b, Math.max(1.5, r * zoom()), 0, TAU); g.fill(); };

// Text in world coordinates (signs etc.)
export function text(str, x, y, { font = '800 40px "Baloo 2"', fill = INK, align = 'center', base = 'middle', rot = 0, outlineW = 0, outlineCol = INK } = {}) {
  g.save(); g.setTransform(M[0], M[1], M[2], M[3], M[4], M[5]);
  g.translate(x, y); if (rot) g.rotate(rot); if (mirrored()) g.scale(-1, 1);
  g.font = font; g.textAlign = align; g.textBaseline = base;
  if (outlineW) { g.lineWidth = outlineW; g.lineJoin = 'round'; g.strokeStyle = outlineCol; g.strokeText(str, 0, 0); }
  g.fillStyle = fill; g.fillText(str, 0, 0); g.restore();
}

// —— screen-space helpers ——
export function screenRect(col, a = 1) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.fillStyle = col; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
// Flat banded "gradient" (cartoon sky: hard-edged colour bands)
export function bands(cols, y0, y1, x0 = -4000, x1 = 6000) {
  const n = cols.length;
  for (let i = 0; i < n; i++) fillOnly(rect(x0, lerp(y0, y1, i / n), x1 - x0, (y1 - y0) / n + 2), cols[i], { boil: 0 });
}
export const wob = (t, f = 1, ph = 0) => Math.sin(t * TAU * f + ph);
```

#### Archivo: `videos tiktok/motor-toon/plantilla/vida.js`

```javascript
// vida.js — elementos que se mueven siempre (ESTILO §0, ref07). Solo entran si salen del guion (lo que dice la voz, el
// ambiente o el contexto de la escena); nada decorativo. Se usan dentro de las escenas de pelicula.js:
//   import { monitor, flujo, dudas, contador, barra, reloj, luces } from './vida.js';
// Coordenadas del mundo (las de la escena) y t = segundo del video. Mismo trazo toon: tinta gruesa y colores planos.
import { seg, ss, hash, TAU } from '/core/lib.js';
import { INK, shape, fillOnly, stroke, ell, rr, rect, dot, text } from './toon.js';

const q12 = t => Math.floor(t * 12 + 1e-6) / 12;   // a 12 fps, como los personajes

// Pantalla viva: marco + contenido que no para. tipo: 'onda' (latido que corre), 'barras', 'lineas' (texto que sube)
// o 'signo' (un signo que late, p. ej. '?', '!', '0%').
export function monitor(x, y, w, h, t, { tipo = 'onda', col = '#5dff9a', fondo = '#0f2a22', marco = '#d9d4c7', signo = '?' } = {}) {
  shape(rr(x - 16, y - 16, w + 32, h + 32, 18), { fill: marco });
  shape(rect(x, y, w, h), { fill: fondo, lw: 4, boil: .3 });
  const T = q12(t);
  if (tipo === 'onda') {
    const pts = [];
    for (let i = 0; i <= 48; i++) {
      const u = i / 48, f = ((u - T * .45) % .5 + .5) % .5, pico = f > .2 && f < .26 ? Math.sin((f - .2) / .06 * Math.PI) : 0;
      pts.push([x + 12 + u * (w - 24), y + h * .55 - pico * h * .38 + Math.sin(u * 30 + T * 9) * h * .02]);
    }
    stroke(pts, 4, { line: col, boil: 0 });
  } else if (tipo === 'barras') {
    const n = 6, bw = (w - 24) / n;
    for (let i = 0; i < n; i++) { const v = .25 + .7 * Math.abs(Math.sin(T * 3.1 + i * 1.7) * hash(i + 3)); fillOnly(rect(x + 12 + i * bw + 4, y + h - 10 - v * (h - 20), bw - 8, v * (h - 20)), col, { boil: 0 }); }
  } else if (tipo === 'lineas') {
    const lh = h / 7, off = (T * 18) % lh;
    for (let i = -1; i < 8; i++) { const yy = y + 8 + i * lh - off; if (yy < y + 4 || yy > y + h - 12) continue; fillOnly(rect(x + 14, yy, (w - 28) * (.35 + .6 * hash(i + Math.floor(T * 18 / lh) * 7)), lh * .38), col, { boil: 0, alpha: .85 }); }
  } else {
    const s = 1 + .12 * Math.sin(T * TAU * 1.2);
    text(signo, x + w / 2, y + h / 2, { font: `400 ${Math.round(h * .6 * s)}px VT323`, fill: col });
  }
  fillOnly(rect(x, y + ((T * .5) % 1) * (h - 14), w, 14), 'rgba(255,255,255,.10)', { boil: 0 });   // barrido de la pantalla
}

// Flujo por un tubo o manguera: partículas que avanzan por la línea (puntos de inicio a fin) y nunca se detienen.
export function flujo(puntos, t, { col = '#5dff9a', tubo = '#3b4450', ancho = 16, n = 12, vel = .35, r = 7 } = {}) {
  if (tubo) { stroke(puntos, ancho + 8, { line: INK }); stroke(puntos, ancho, { line: tubo, boil: .4 }); }
  const L = [0]; for (let i = 1; i < puntos.length; i++) L.push(L[i - 1] + Math.hypot(puntos[i][0] - puntos[i - 1][0], puntos[i][1] - puntos[i - 1][1]));
  const tot = L[L.length - 1];
  for (let k = 0; k < n; k++) {
    const d = ((k / n + t * vel) % 1) * tot; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
    const u = (d - L[i - 1]) / (L[i] - L[i - 1] || 1), a = puntos[i - 1], b = puntos[i];
    dot(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, r * (.7 + .3 * hash(k)), col);
  }
}

// Dudas sobre personajes secundarios que conversan: un globito con '?', '!' o '…' que sube, se va y vuelve.
// cabezas = [[x, y], ...] (punto sobre la cabeza de cada uno)
export function dudas(cabezas, t, { sig = '?', col = '#ffd23f', ciclo = 1.6 } = {}) {
  cabezas.forEach(([x, y], k) => {
    const f = ((t / ciclo + hash(k + 11)) % 1), a = ss(seg(f, 0, .15)) * (1 - ss(seg(f, .75, 1)));
    if (a <= 0) return;
    const yy = y - 30 - f * 50;
    shape(ell(x, yy, 30, 30, 16), { fill: '#fffdf6', lw: 5, alpha: a });
    text(sig, x, yy + 2, { font: '800 40px "Baloo 2"', fill: col, outlineW: 6 });
  });
}

// Contador que corre de v0 a v1 entre t0 y t1 (miles con punto), en una pantalla. Al llegar, parpadea una vez.
export function contador(x, y, t, t0, t1, v0, v1, { col = '#ff4d4d', fondo = '#141018', tam = 90, ancho = 420 } = {}) {
  const v = Math.round(v0 + (v1 - v0) * ss(seg(q12(t), t0, t1)));
  shape(rr(x - ancho / 2, y - tam * .7, ancho, tam * 1.4, 18), { fill: fondo });
  const fin = t > t1 && t < t1 + .4 && Math.floor(t * 10) % 2 === 0;
  text(v.toLocaleString('es-CL'), x, y, { font: `400 ${tam}px VT323`, fill: fin ? '#ffffff' : col });
}

// Barra que se llena o se vacía (p0 → p1, de 0 a 1) entre t0 y t1, con etiqueta y porcentaje.
export function barra(x, y, w, h, t, t0, t1, p0, p1, { col = '#ffb020', fondo = '#1d1a24', etiqueta = '' } = {}) {
  const p = p0 + (p1 - p0) * ss(seg(q12(t), t0, t1));
  shape(rr(x, y, w, h, 12), { fill: fondo });
  if (p > .005) fillOnly(rect(x + 8, y + h - 8 - (h - 16) * p, w - 16, (h - 16) * p), col, { boil: 0 });
  if (etiqueta) text(etiqueta, x + w / 2, y - 26, { font: '400 40px VT323', fill: '#ffffff', outlineW: 6 });
  text(`${Math.round(p * 100)}%`, x + w + 60, y + h / 2, { font: '400 52px VT323', fill: '#ffffff', outlineW: 6 });
}

// Reloj de pared: el segundero salta cada segundo.
export function reloj(x, y, r, t, { cara = '#fbf7ef' } = {}) {
  shape(ell(x, y, r, r, 24), { fill: cara, lw: 6 });
  const s = Math.floor(t) / 60 * TAU, m = t / 600 * TAU;
  stroke([[x, y], [x + Math.sin(m) * r * .55, y - Math.cos(m) * r * .55]], 7, { boil: 0 });
  stroke([[x, y], [x + Math.sin(s) * r * .8, y - Math.cos(s) * r * .8]], 3, { line: '#d23a3a', boil: 0 });
  dot(x, y, 6);
}

// Ventanas de edificio que se encienden y apagan de a poco (ciudad de noche).
export function luces(x, y, cols, filas, t, { paso = 70, tam = 38, on = '#ffd37a', off = '#2b2a45' } = {}) {
  for (let i = 0; i < cols; i++) for (let j = 0; j < filas; j++) {
    const k = i * 31 + j * 7, prendida = hash(k + Math.floor(t * .8 + hash(k) * 5)) > .35;
    fillOnly(rect(x + i * paso, y + j * paso, tam, tam * 1.2), prendida ? on : off, { boil: 0 });
  }
}
```

#### Archivo: `videos tiktok/motor-toon/revisar.py`

```python
#!/usr/bin/env python3
"""Revisión en UN comando para el motor toon: eventos → fotogramas → ritmo → look → hoja de contacto.

Uso: python3 -I "videos tiktok/motor-toon/revisar.py" <proyecto> [--extra 12.5,40]
- Fotogramas (core/render/still.mjs) en el centro de cada plano + 0,5 s + «Se trata de» + el final.
- Ritmo: avisa de planos más largos que 2× el ritmo del género (agregar un cambio dentro del plano: gesto, objeto, cámara).
- Una imagen por frase (ref08): avisa de las frases de la historia (de más de 1,2 s) donde no empieza un plano, y de las
  frases sin palabra clave en CLAVES (pelicula.js).
- Look: validar.py sobre los fotogramas (la sala de inicio y de cierre con contraste mínimo de sala).
- revision.jpg: hoja 270x480 con el segundo de cada fotograma (la única imagen que se mira). Código 1 si algo falla.
"""
import glob
import json
import os
import pathlib
import re
import subprocess
import sys

MT = pathlib.Path(__file__).resolve().parent
LIB = pathlib.Path(os.environ.get("LEMO_OPUSCAR_HOME", pathlib.Path.home() / "lemo-opuscar"))
RITMO = {"accion": 1.8, "suspenso": 1.8, "thriller": 1.8, "ciencia ficcion": 2.3, "aventura": 2.3, "fantasia": 2.3,
         "animacion": 2.3, "comedia": 2.3, "drama": 2.8, "romance": 2.8, "terror": 2.8}


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    p = pathlib.Path(sys.argv[1]).resolve()
    r = subprocess.run(["node", "core/render/events.mjs", str(p), "--size", "1080x1920"], cwd=LIB, capture_output=True, text=True)
    if r.returncode:
        sys.exit("error en la página:\n" + (r.stderr or r.stdout)[-1200:])
    E = json.load(open(p / "events.json"))
    dur = E["dur"]
    cortes = sorted(e["t"] for e in E["ev"] if e["type"] in ("cut", "whoosh"))
    t_slam = next((e["t"] for e in E["ev"] if e["type"] == "slam"), dur - 6)
    t_hist = cortes[0] if cortes else 6
    gen = re.search(r"GENERO = '([^']+)'", (p / "pelicula.js").read_text(encoding="utf-8"))
    ritmo = RITMO.get(gen.group(1) if gen else "drama", 2.3)
    fallo = False
    tramos = list(zip(cortes, cortes[1:] + [t_slam]))
    largos = [(a, b) for a, b in tramos if b - a > 2 * ritmo + 1]
    print(f"ritmo: {gen.group(1) if gen else '?'} · {len(tramos)} planos · cambio objetivo cada {ritmo} s")
    for a, b in largos:
        print(f"  aviso ritmo: plano {a:.1f}-{b:.1f} s ({b - a:.1f} s): agregar un cambio dentro (gesto, objeto, cámara, tag)")
    # —— una imagen y una palabra clave por frase (ESTILO §0, ref08)
    import unicodedata
    norm = lambda w: re.sub(r"[^a-z0-9]", "", "".join(c for c in unicodedata.normalize("NFD", w.lower()) if not unicodedata.combining(c)))
    FR = json.load(open(p / "voz/tiempos.json", encoding="utf-8"))
    src = (p / "pelicula.js").read_text(encoding="utf-8")
    m = re.search(r"CLAVES\s*=\s*\[(.*?)\]", src, re.S)
    claves = {norm(c) for c in re.findall(r"['\"]([^'\"]+)['\"]", m.group(1))} if m else set()
    sin_plano, sin_clave = [], []
    for n, F in enumerate(FR, 1):
        if F["inicio"] < t_hist - .05 or F["inicio"] >= t_slam - .3:
            continue
        if F["fin"] - F["inicio"] > 1.2 and not any(abs(c - F["inicio"]) < .5 for c in cortes):
            sin_plano.append(n)
        if not any(norm(w["p"]) in claves for w in F["palabras"]):
            sin_clave.append(n)
    if sin_plano:
        print(f"  aviso imagen por frase: sin plano propio en las frases {', '.join(map(str, sin_plano))} (una imagen literal por frase)")
    if sin_clave:
        print(f"  aviso palabra clave: frases sin CLAVE: {', '.join(map(str, sin_clave))}")
    tiempos = sorted({.5, round(t_slam + .6, 2), round(dur - .3, 2)} | {round((a + b) / 2, 2) for a, b in tramos})
    if "--extra" in sys.argv:
        tiempos = sorted(set(tiempos) | {float(x) for x in sys.argv[sys.argv.index("--extra") + 1].split(",")})
    out = p / "stills"
    for f in glob.glob(str(out / "*.jpg")):
        os.remove(f)
    r = subprocess.run(["node", "core/render/still.mjs", str(p), *[f"{t:g}" for t in tiempos], "--size", "1080x1920"],
                       cwd=LIB, capture_output=True, text=True)
    if r.returncode:
        sys.exit("error al renderizar fotogramas:\n" + (r.stderr or r.stdout)[-1200:])
    sala = f"0-{t_hist:.2f},{t_slam - 1.5:.2f}-{dur:.2f}"
    v = subprocess.run([sys.executable, "-I", str(MT.parent / "motor/validar.py"), str(out) + os.sep, "--sala", sala], capture_output=True, text=True)
    print(v.stdout.strip())
    fallo |= v.returncode != 0
    from PIL import Image, ImageDraw, ImageFont
    fs = sorted(glob.glob(str(out / "t_*.jpg")), key=lambda f: float(re.search(r"t_([0-9.]+)\.jpg", f).group(1)))
    w, h, col = 270, 480, 6
    filas = (len(fs) + col - 1) // col
    im = Image.new("RGB", (w * col, (h + 34) * filas), "#111")
    dr = ImageDraw.Draw(im)
    fnt = ImageFont.load_default(size=22)
    for i, f in enumerate(fs):
        x, y = (i % col) * w, (i // col) * (h + 34)
        im.paste(Image.open(f).resize((w, h)), (x, y + 34))
        dr.text((x + 8, y + 6), re.search(r"t_([0-9.]+)\.jpg", f).group(1) + " s", fill="#f4ead2", font=fnt)
    im.save(p / "revision.jpg", quality=86)
    print(f"hoja: {p / 'revision.jpg'} ({len(fs)} fotogramas)")
    sys.exit(1 if fallo else 0)


if __name__ == "__main__":
    main()
```

#### Archivo: `videos tiktok/motor/voz.py`

```python
#!/usr/bin/env python3
"""Genera la voz del canal (Kokoro em_alex) frase por frase y entrega los tiempos exactos.

Uso:
  python3 -I "videos tiktok/motor/voz.py" guion.txt carpeta_salida [--velocidad 1.1]

Entrada: guion de voz en texto plano. Cada oración (termina en . ? ! o …) es una frase.
Los «…» agregan 0,35 s de pausa después de la frase. Entre frases normales: 0,12 s.

Salida en carpeta_salida:
  voz.wav       la narración completa, 48 kHz mono
  tiempos.json  [{"n", "texto", "inicio", "fin", "palabras": [{"p", "inicio", "fin"}]}] en segundos.
                Los tiempos por palabra se estiman repartiendo la frase según el largo de cada
                palabra (error típico < 0,15 s); sirven para subtítulos palabra a palabra.
"""
import json
import pathlib
import re
import subprocess
import sys

MOTOR = pathlib.Path(__file__).resolve().parent
VOZ = "em_alex"
PAUSA_FRASE = 0.12
PAUSA_SUSPENSIVOS = 0.35


def duracion(wav):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(wav)],
        capture_output=True, text=True, check=True,
    )
    return float(out.stdout.strip())


def frases(texto):
    texto = re.sub(r"\s+", " ", texto.replace("...", "…")).strip()
    partes = re.findall(r"[^.?!…]+(?:…|[.?!]+)?", texto)
    return [p.strip() for p in partes if p.strip(" .")]


def palabras_estimadas(frase, inicio, dur):
    """Reparte la duración de la frase entre sus palabras según su largo (+1 por el espacio)."""
    palabras = frase.split()
    pesos = [len(re.sub(r"[^\wáéíóúüñ]", "", w, flags=re.I)) + 1 for w in palabras]
    total, t, out = sum(pesos), inicio + 0.05, []
    util = max(dur - 0.1, 0.1)
    for w, peso in zip(palabras, pesos):
        d = util * peso / total
        out.append({"p": w, "inicio": round(t, 3), "fin": round(t + d, 3)})
        t += d
    return out


def main():
    args = sys.argv[1:]
    if len(args) < 2:
        sys.exit(__doc__)
    guion, salida = pathlib.Path(args[0]), pathlib.Path(args[1])
    velocidad = args[args.index("--velocidad") + 1] if "--velocidad" in args else "1.1"
    salida.mkdir(parents=True, exist_ok=True)
    tmp = salida / "_frases"
    tmp.mkdir(exist_ok=True)

    lista, tiempos, t = [], [], 0.0
    silencios = {}
    for i, f in enumerate(frases(guion.read_text(encoding="utf-8")), 1):
        wav = tmp / f"{i:03d}.wav"
        subprocess.run(
            ["npx", "--prefix", str(MOTOR), "hyperframes", "tts", f.rstrip("…").strip() + ("." if f.endswith("…") else ""),
             "--voice", VOZ, "--lang", "es", "--speed", velocidad, "-o", str(wav)],
            check=True, capture_output=True,
        )
        # Normaliza a 48 kHz mono para concatenar sin saltos
        norm = tmp / f"{i:03d}n.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(wav), "-ar", "48000", "-ac", "1", str(norm)], check=True)
        d = duracion(norm)
        tiempos.append({"n": i, "texto": f, "inicio": round(t, 3), "fin": round(t + d, 3),
                        "palabras": palabras_estimadas(f, t, d)})
        lista.append(norm)
        pausa = PAUSA_SUSPENSIVOS if f.endswith("…") else PAUSA_FRASE
        if pausa not in silencios:
            s = tmp / f"sil_{int(pausa * 1000)}.wav"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono",
                            "-t", str(pausa), str(s)], check=True)
            silencios[pausa] = s
        lista.append(silencios[pausa])
        t += d + pausa
        print(f"{i:02d} {tiempos[-1]['inicio']:6.2f}-{tiempos[-1]['fin']:6.2f}  {f}")

    concat = tmp / "lista.txt"
    concat.write_text("".join(f"file '{p.resolve()}'\n" for p in lista))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(concat),
                    "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", str(salida / "voz.wav")], check=True)
    (salida / "tiempos.json").write_text(json.dumps(tiempos, ensure_ascii=False, indent=2), encoding="utf-8")
    palabras = sum(len(x["texto"].split()) for x in tiempos)
    total = duracion(salida / "voz.wav")
    print(f"\nTotal: {total:.1f} s · {palabras} palabras · {palabras / total:.2f} palabras/s")
    if total < 61:
        print("AVISO: la voz dura menos de 61 s. Alargar el guion (objetivo 70-90 s).")


if __name__ == "__main__":
    main()
```

#### Archivo: `videos tiktok/motor/validar.py`

```python
#!/usr/bin/env python3
"""Valida un video o una carpeta de fotogramas contra ESTILO.md (look, quietud, duración).

Uso:
  python3 -I "videos tiktok/motor/validar.py" video.mp4
  python3 -I "videos tiktok/motor/validar.py" carpeta_con_png/

Revisa:
  - Look por fotograma (1 por segundo): saturación media, luminosidad y contraste dentro de rango.
  - Quietud: ningún tramo de más de 3 s sin cambio visible (solo video).
  - Duración: 61 s mínimo, objetivo 70 a 90 s (solo video).
Opción --fundidos T1,T2,…: segundos donde empieza un fundido entre planos; el segundo que cae dentro
de ese fundido (0,35 s) queda fuera de la medición de look, porque mezcla dos imágenes.
Opción --sala INI-FIN[,INI-FIN]: tramos (en segundos) que muestran la sala de cine de la marca;
ahí el contraste mínimo es CONTRASTE_SALA (la sala es oscura por diseño, ESTILO.md §7.1 punto 8).
Look y quietud son AVISOS: se informan para corregir, pero no rechazan el video (decisión del
usuario, dic-2026: el toon nunca se rechaza por validación; las películas oscuras salen de rango).
Solo la duración bajo 61 s es FALLA y sale con código 1. La revisión visual de §7.1 (forma humana, escala,
textos que tapan sujetos) la hace Claude mirando la hoja de contacto: este script no la reemplaza.
"""
import colorsys
import re
import pathlib
import subprocess
import sys
import tempfile

from PIL import Image, ImageChops, ImageStat

# Rangos de ESTILO.md §7.1 (actualizar aquí si cambia el estilo)
SAT_MIN, SAT_MAX = 0.40, 0.75
CONTRASTE_MIN = 40.0
CONTRASTE_SALA = 30.0
LUMA_MIN, LUMA_MAX = 45.0, 170.0
QUIETO_MAX_S = 3.0
UMBRAL_CAMBIO = 2.0  # diferencia media de píxeles (0-255) por cuadro a 6 fps; bajo esto la imagen se percibe quieta (ref01: 0,5-1,6 en el cierre)
DUR_MIN, DUR_OBJ = 61.0, (70.0, 90.0)


def look(im):
    im = im.convert("RGB").resize((180, 320))
    px = im.get_flattened_data() if hasattr(im, "get_flattened_data") else im.getdata()
    px = list(px)
    sat = sum(colorsys.rgb_to_hsv(*(c / 255 for c in p))[1] for p in px) / len(px)
    st = ImageStat.Stat(im.convert("L"))
    return sat, st.mean[0], st.stddev[0]


def fotogramas_de_video(video, fps, carpeta):
    subprocess.run(["ffmpeg", "-v", "error", "-i", str(video), "-vf", f"fps={fps},scale=180:320",
                    str(carpeta / "f%05d.png")], check=True)
    return sorted(carpeta.glob("f*.png"))


def duracion(video):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                          str(video)], capture_output=True, text=True, check=True)
    return float(out.stdout.strip())


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    ruta = pathlib.Path(sys.argv[1])
    salas = []
    if "--sala" in sys.argv:
        for tramo in sys.argv[sys.argv.index("--sala") + 1].split(","):
            a, b = tramo.split("-")
            salas.append((float(a), float(b)))

    fundidos = [float(x) for x in sys.argv[sys.argv.index("--fundidos") + 1].split(",")] if "--fundidos" in sys.argv else []

    def en_fundido(seg):
        return seg is not None and any(seg - 0.4 <= t <= seg + 1.0 for t in fundidos)

    def en_sala(seg):
        return seg is not None and any(a <= seg <= b for a, b in salas)
    fallas, avisos = [], []
    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp)
        if ruta.is_dir():
            cuadros, es_video = sorted(ruta.glob("*.png")) or sorted(ruta.glob("t_*.jpg")), False
        else:
            es_video = True
            d = duracion(ruta)
            print(f"Duración: {d:.1f} s")
            if d < DUR_MIN:
                fallas.append(f"dura {d:.1f} s, menos de {DUR_MIN:.0f} s")
            elif not DUR_OBJ[0] <= d <= DUR_OBJ[1]:
                print(f"  aviso: fuera del objetivo {DUR_OBJ[0]:.0f}-{DUR_OBJ[1]:.0f} s")
            cuadros = fotogramas_de_video(ruta, 1, tmp / "1fps" if (tmp / "1fps").mkdir() is None else tmp)
        if not cuadros:
            sys.exit("FALLA: no hay fotogramas que validar")
        for i, c in enumerate(cuadros):
            sat, luma, con = look(Image.open(c))
            malo = []
            if es_video:
                seg = float(i)
            else:
                m = re.search(r"at-([0-9.]+)s", c.name) or re.search(r"t_([0-9.]+)\.jpg", c.name)
                seg = float(m.group(1)) if m else None
            if en_fundido(seg):
                continue
            if not SAT_MIN <= sat <= SAT_MAX:
                malo.append(f"saturación {sat:.2f}")
            if con < (CONTRASTE_SALA if en_sala(seg) else CONTRASTE_MIN):
                malo.append(f"contraste {con:.0f}")
            if not LUMA_MIN <= luma <= LUMA_MAX:
                malo.append(f"luminosidad {luma:.0f}")
            etiqueta = f"{i}s" if es_video else c.name
            if malo:
                avisos.append(f"{etiqueta}: " + ", ".join(malo))
        if es_video:
            fps = 6
            cuadros = fotogramas_de_video(ruta, fps, tmp / "q" if (tmp / "q").mkdir() is None else tmp)
            quieto, prev = 0, None
            for i, c in enumerate(cuadros):
                im = Image.open(c).convert("L")
                if prev is not None:
                    dif = ImageStat.Stat(ImageChops.difference(im, prev)).mean[0]
                    quieto = quieto + 1 if dif < UMBRAL_CAMBIO else 0
                    if quieto / fps > QUIETO_MAX_S and quieto % fps == 0:
                        avisos.append(f"{i / fps:.1f}s: imagen quieta más de {QUIETO_MAX_S:.0f} s")
                prev = im
    if avisos:
        print("AVISOS (no bloquean; corregir si se puede):")
        for a in avisos:
            print("  -", a)
    if fallas:
        print("FALLAS:")
        for f in fallas:
            print("  -", f)
        sys.exit(1)
    print("OK: duración válida" + (" (con avisos de look o quietud)." if avisos else "; look y quietud dentro del estilo."))


if __name__ == "__main__":
    main()
```
