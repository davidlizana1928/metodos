#!/usr/bin/env python3
"""construir.py - estilo «Pantalla Ancha CGI» de creador-tendencias: guion.json -> MP4 9:16.

    python3 construir.py <carpeta>            # lee <carpeta>/guion.json, deja <carpeta>/video.mp4
    python3 construir.py <carpeta> --sin-render   # arma el proyecto y corre check, sin render

Pasos: voz Alex por frase (Kokoro em_alex) -> música propia (numpy) -> proyecto HyperFrames:
cada frase es un plano 3D animado (personajes caricaturescos en su ambiente, cámara de cine; motor
propio cgi/mundo.js sobre Three.js) a pantalla completa, con palabra clave, subtítulos palabra a
palabra, grano, destellos, barra de progreso y tarjeta del título encima -> check -> render.
Render: ~20 s de proceso por segundo de video (software GL); un video de 80 s tarda ~25-30 min.

guion.json:
{
 "titulo": "Perdida", "anio": 2014, "tipo": "película" | "serie",
 "animo": "suspenso" | "drama" | "accion" | "misterio" | "emocion" | "terror" | "comedia",
 "paleta": {"a": "#0e3a52", "b": "#c8783c", "acento": "#ffb347"},
 "frases": [
   {"texto": "Imagina que tu esposa desaparece el día de tu aniversario.", "clave": "DESAPARECE", "kicker": "IMAGINA QUE…",
    "escena": {"ambiente": "casa", "hora": "noche", "camara": "acercar",
               "personajes": [{"tipo": "hombre", "ropa": "#3b5a7a", "pose": "buscar", "emocion": "miedo"}]}},
   ...,
   {"texto": "Se trata de Perdida.", "titulo": true},
   {"texto": "Si fueras tú, ¿le creerías?", "clave": "¿LE CREERÍAS?"}
 ]
}
"""
import html, json, math, os, pathlib, random, shutil, subprocess, sys

import numpy as np
import soundfile as sf

AQUI = pathlib.Path(__file__).resolve().parent
PLANTILLA = AQUI / "plantilla"
SFX = AQUI.parent.parent / "media-use" / "audio" / "assets" / "sfx"
HF_VOZ = "hyperframes@0.9.104"          # versión con la que la voz Alex salió fluida (04-12-2026)
CLI = AQUI.parent.parent / "hyperframes" / "scripts" / "plugin-cli.mjs"
SR = 48000
W, H = 1080, 1920
PANEL_Y, PANEL_H = 734, 452             # franja 2,39:1 centrada en la zona segura de TikTok
PAUSA, PAUSA_SUSP = 0.12, 0.35
COLA = 2.0                              # segundos de imagen después de la última frase

ANIMOS = {  # bpm, acordes (midi de la fundamental, menor=1)
    "suspenso": (92, [(57, 1), (53, 0), (60, 0), (55, 0)]),
    "misterio": (84, [(50, 1), (46, 0), (53, 0), (52, 1)]),
    "drama":    (76, [(52, 1), (48, 0), (55, 0), (50, 1)]),
    "emocion":  (80, [(48, 0), (55, 0), (57, 1), (53, 0)]),
    "accion":   (118, [(45, 1), (41, 0), (48, 0), (43, 0)]),
    "terror":   (70, [(49, 1), (50, 1), (49, 1), (44, 0)]),
    "comedia":  (108, [(48, 0), (53, 0), (55, 0), (48, 0)]),
}


def run(cmd, **kw):
    return subprocess.run(cmd, check=True, capture_output=True, text=True, **kw)


def dur(wav):
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(wav)]).stdout)


# ───────────────────────── voz ─────────────────────────
def voz(frases, d):
    tmp = d / "_voz"
    tmp.mkdir(exist_ok=True)
    piezas, t, tiempos = [], 0.0, []
    for i, f in enumerate(frases):
        texto = f["texto"].strip()
        crudo, norm = tmp / f"{i:02d}.wav", tmp / f"{i:02d}n.wav"
        if not norm.exists():
            run(["npx", "--yes", HF_VOZ, "tts", texto.rstrip("…").strip() + ("." if texto.endswith("…") else ""),
                 "--voice", "em_alex", "--lang", "es", "--speed", "1.1", "-o", str(crudo)])
            run(["ffmpeg", "-v", "error", "-y", "-i", str(crudo), "-ar", str(SR), "-ac", "1", str(norm)])
        x, _ = sf.read(norm)
        pausa = PAUSA_SUSP if texto.endswith("…") else PAUSA
        tiempos.append({"inicio": t, "fin": t + len(x) / SR})
        piezas += [x, np.zeros(int(pausa * SR))]
        t += len(x) / SR + pausa
    y = np.concatenate(piezas)
    sf.write(tmp / "voz_cruda.wav", y, SR)
    run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp / "voz_cruda.wav"), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
         "-ar", str(SR), str(d / "assets" / "voz.wav")])
    return tiempos, t


def palabras(texto, a, b):
    ws = texto.split()
    pesos = [len(w.strip("¿?¡!.,;:…«»\"")) + 2 for w in ws]
    tot, t, out = sum(pesos), a, []
    for w, p in zip(ws, pesos):
        dt = (b - a) * p / tot
        out.append((w, t, t + dt))
        t += dt
    return out


# ───────────────────────── música ─────────────────────────
def musica(animo, total, t_titulo, d):
    bpm, acordes = ANIMOS.get(animo, ANIMOS["suspenso"])
    beat, n = 60 / bpm, int(total * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(7)
    y = np.zeros(n)
    compas = 4 * beat
    f = lambda m: 440 * 2 ** ((m - 69) / 12)
    for k in range(int(total / compas) + 1):
        raiz, menor = acordes[k % len(acordes)]
        a, b = int(k * compas * SR), min(n, int((k + 1) * compas * SR) + int(.4 * SR))
        if a >= n:
            break
        tt = t[a:b] - t[a]
        env = np.minimum(1, tt / .6) * np.minimum(1, (tt[-1] - tt + 1e-3) / .5)
        for m in (raiz, raiz + 3 + (0 if menor else 1), raiz + 7, raiz + 12):
            fr = f(m)
            y[a:b] += env * .06 * (np.sin(2 * np.pi * fr * tt) + .35 * np.sin(2 * np.pi * 2 * fr * tt + .3)
                                    + .15 * np.sin(2 * np.pi * 3.01 * fr * tt))
        y[a:b] += env * .05 * np.sin(2 * np.pi * f(raiz - 12) * tt)
    for k in range(int(total / beat)):          # pulso grave + aire en contratiempo
        a = int(k * beat * SR)
        L = min(int(.35 * SR), n - a)
        if L <= 0:
            break
        tt = np.arange(L) / SR
        y[a:a + L] += .22 * np.exp(-tt * 9) * np.sin(2 * np.pi * (55 + 40 * np.exp(-tt * 30)) * tt)
        h = a + int(beat / 2 * SR)
        Lh = min(int(.05 * SR), n - h)
        if Lh > 0:
            y[h:h + Lh] += .02 * rng.standard_normal(Lh) * np.exp(-np.arange(Lh) / SR * 80)
    r0 = max(0, int((t_titulo - 2.5) * SR))      # subida antes del título
    r1 = min(n, int(t_titulo * SR))
    if r1 > r0:
        tt = np.arange(r1 - r0) / SR
        y[r0:r1] += .05 * (tt / tt[-1]) ** 2 * rng.standard_normal(r1 - r0)
    fade = int(1.5 * SR)
    y[-fade:] *= np.linspace(1, 0, fade)
    y[:int(.3 * SR)] *= np.linspace(0, 1, int(.3 * SR))
    y = y / (np.abs(y).max() + 1e-9) * .32
    sf.write(d / "assets" / "musica.wav", np.stack([y, y], 1), SR)


# ───────────────────────── HTML ─────────────────────────
def e(s):
    return html.escape(str(s), quote=True)


CAMS = ["acercar", "medio", "orbitar", "lateral", "primer_plano", "contrapicado", "general", "picado"]


def escenas(frases):
    """Cada frase lleva su escena 3D; si falta, repite la anterior con otra cámara."""
    out, previa = [], {"ambiente": "calle", "personajes": [{"tipo": "hombre", "pose": "parado"}]}
    for i, f in enumerate(frases):
        esc = f.get("escena")
        if esc:
            previa = dict(esc)
        else:
            esc = dict(previa)
            esc["camara"] = CAMS[i % len(CAMS)]
        esc.setdefault("camara", CAMS[i % len(CAMS)])
        out.append(esc)
    return out


def construir_html(g, tiempos, total):
    P = g["paleta"]
    rnd = random.Random(g["titulo"])
    frases = g["frases"]
    clips, js, audio, planos = [], [], [], []
    idx_titulo = next((i for i, f in enumerate(frases) if f.get("titulo")), len(frases) - 1)
    ini = [x["inicio"] for x in tiempos]
    esc = escenas(frases)

    def tramo(i):
        a = 0.0 if i == 0 else ini[i] - 0.06
        b = (ini[i + 1] - 0.06) if i + 1 < len(frases) else total
        return round(a, 3), round(b - a, 3)

    for i, f in enumerate(frases):
        a, dd = tramo(i)
        planos.append({"a": a, "d": dd, "escena": esc[i]})
        if f.get("titulo"):
            letras = "".join(f'<span class="letra">{e(c) if c != " " else "&nbsp;"}</span>' for c in g["titulo"].upper())
            clips.append(f'<div id="p{i}" class="clip tarjeta" data-start="{a}" data-duration="{dd}" data-track-index="1">'
                         f'<div class="velo"></div><div class="titulo">{letras}</div>'
                         f'<div class="ficha">{e(g.get("anio", ""))} · {e(g.get("tipo", "película")).upper()} · RESEÑA SIN SPOILERS</div></div>')
            js.append(f'tl.from("#p{i} .velo", {{opacity: 0, duration: .35}}, {a});')
            js.append(f'tl.from("#p{i} .letra", {{yPercent: 110, opacity: 0, duration: .5, stagger: .035, ease: "power4.out"}}, {a + .1});')
            js.append(f'tl.from("#p{i} .ficha", {{opacity: 0, y: 14, duration: .4, ease: "power2.out"}}, {a + .6});')
        elif f.get("clave"):
            clave = f["clave"]
            larga = max((len(x) for x in clave.split()), default=1)
            fs = min(140, int(700 / (0.45 * max(larga, 1))))
            clips.append(f'<div id="p{i}" class="clip clavebox" data-start="{a}" data-duration="{dd}" data-track-index="1">'
                         f'<div class="clave" style="font-size:{fs}px">{e(clave)}</div></div>')
            if i > 0:
                js.append(f'tl.fromTo("#p{i} .clave", {{scale: 1.5, opacity: 0, filter: "blur(14px)"}}, {{scale: 1, opacity: 1, filter: "blur(0px)", duration: .28, ease: "expo.out"}}, {a + .04});')
        if f.get("kicker"):
            clips.append(f'<div id="k{i}" class="clip kicker" data-start="{a}" data-duration="{dd}" data-track-index="2"><span>{e(f["kicker"])}</span></div>')
            if i > 0:
                js.append(f'tl.from("#k{i} span", {{opacity: 0, y: -16, duration: .45, ease: "power3.out"}}, {a});')
        ws = palabras(f["texto"], tiempos[i]["inicio"], tiempos[i]["fin"])
        for gi in range(0, len(ws), 4):
            grupo = ws[gi:gi + 4]
            ga = round(grupo[0][1], 3)
            sig = ini[i + 1] - .02 if i + 1 < len(frases) else total
            gb = round((ws[gi + 4][1] if gi + 4 < len(ws) else min(sig, tiempos[i]["fin"] + .9)) - ga, 3)
            gid = f"s{i}_{gi}"
            spans = "".join(f'<span class="w" id="{gid}_{k}"><i></i><b>{e(w.upper())}</b></span>' for k, (w, _, _) in enumerate(grupo))
            clips.append(f'<div id="{gid}" class="clip sub" data-start="{ga}" data-duration="{gb}" data-track-index="3">{spans}</div>')
            for k, (_, wa, wb) in enumerate(grupo):
                js.append(f'tl.fromTo("#{gid}_{k} i", {{scaleX: 0, opacity: 0}}, {{scaleX: 1, opacity: 1, duration: .1, ease: "power2.out"}}, {wa:.3f});')
                js.append(f'tl.to("#{gid}_{k} i", {{opacity: 0, duration: .08}}, {wb:.3f});')
            js.append(f'tl.from("#{gid} .w", {{y: 18, opacity: 0, duration: .14, stagger: .03, ease: "power2.out"}}, {ga});')
        # corte de escena: destello + whoosh cuando cambia el ambiente, cada 3 frases y en el título
        cambia = i > 0 and esc[i].get("ambiente") != esc[i - 1].get("ambiente")
        if i > 0 and (cambia or i % 3 == 0 or i == idx_titulo):
            js.append(f'tl.fromTo("#flash", {{opacity: .5}}, {{opacity: 0, duration: .22, ease: "power2.out"}}, {a});')
            audio.append((f"sw{i}", "whoosh-cinematic.mp3", max(0, a - .25), .5))
    t_tit = tramo(idx_titulo)[0]
    audio.append(("impacto", "impact-bass-1.mp3", t_tit, .7))
    for k in range(int(total * 15)):
        js.append(f'tl.set("#grano", {{x: {rnd.randint(-40, 40)}, y: {rnd.randint(-40, 40)}}}, {k / 15:.3f});')
    js.append(f'tl.fromTo("#barra", {{scaleX: 0}}, {{scaleX: 1, duration: {total}, ease: "none"}}, 0);')
    for nombre, at in (("leak1", 0.0), ("leak2", t_tit - .3)):
        js.append(f'tl.fromTo("#{nombre} .lk", {{opacity: 0, xPercent: -25}}, {{opacity: .7, xPercent: 0, duration: .5, ease: "sine.out"}}, {at + .05});')
        js.append(f'tl.to("#{nombre} .lk", {{opacity: 0, xPercent: 25, duration: .9, ease: "sine.in"}}, {at + .6});')
    aud = "".join(f'<audio id="{n}" class="clip" src="assets/{a}" data-start="{s:.3f}" data-duration="1.6" data-volume="{v}"></audio>'
                  for n, a, s, v in audio)
    spec = json.dumps({"W": W, "H": H, "paleta": P, "semilla": sum(map(ord, g["titulo"])), "planos": planos}, ensure_ascii=False)
    return f"""<!doctype html>
<html lang="es" data-composition-variables='[{{"id":"color-acento","type":"color","label":"Acento","default":"{P["acento"]}"}}]'>
<head><meta charset="UTF-8" /><meta name="viewport" content="width={W}, height={H}" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
:root {{ --acento: {P["acento"]}; }}
* {{ margin: 0; padding: 0; box-sizing: border-box; }}
html, body {{ width: {W}px; height: {H}px; overflow: hidden; background: #050505; }}
#root {{ position: relative; width: {W}px; height: {H}px; background: #050505; overflow: hidden; }}
#mundo {{ position: absolute; inset: 0; width: {W}px; height: {H}px; }}
.sombra {{ position: absolute; left: 0; width: {W}px; pointer-events: none; }}
.clavebox, .tarjeta {{ position: absolute; inset: 0; }}
.clave {{ position: absolute; left: 120px; width: 768px; top: 370px; height: 230px; display: flex; align-items: center; justify-content: center; text-align: center;
  font-family: "League Gothic"; line-height: .92; color: #fff; text-transform: uppercase; letter-spacing: .01em; text-shadow: 0 6px 0 rgba(0,0,0,.35), 0 10px 40px rgba(0,0,0,.7); }}
.velo {{ position: absolute; inset: 0; background: radial-gradient(ellipse 80% 40% at 50% 46%, rgba(0,0,0,.25), rgba(0,0,0,.78)); }}
.titulo {{ position: absolute; left: 120px; width: 768px; top: 760px; text-align: center; font-family: "League Gothic"; font-size: 168px; line-height: .9; color: var(--acento); overflow: hidden; white-space: nowrap; text-shadow: 0 10px 40px rgba(0,0,0,.6); }}
.letra {{ display: inline-block; }}
.ficha {{ position: absolute; left: 120px; width: 768px; top: 936px; text-align: center; white-space: nowrap; font-family: "Oswald"; font-weight: 500; font-size: 24px; letter-spacing: .16em; color: #fff; opacity: .9; }}
.kicker span {{ display: inline-block; }}
.kicker {{ position: absolute; left: 120px; width: 768px; top: 300px; text-align: center; font-family: "Oswald"; font-weight: 600; font-size: 40px; letter-spacing: .32em; color: var(--acento); text-shadow: 0 3px 12px rgba(0,0,0,.8); }}
.sub {{ position: absolute; left: 120px; width: 768px; top: 1010px; height: 230px; display: flex; flex-wrap: wrap; align-content: flex-end; justify-content: center; gap: 6px 12px; }}
.w {{ position: relative; display: inline-block; padding: 4px 12px 6px; }}
.w i {{ position: absolute; inset: 0; background: var(--acento); border-radius: 8px; transform-origin: 0 50%; opacity: 0; }}
.w b {{ position: relative; font-family: "Montserrat"; font-weight: 800; font-size: 62px; line-height: 1.05; color: #fff; text-shadow: 0 4px 0 rgba(0,0,0,.45), 0 4px 18px rgba(0,0,0,.8); }}
#barra {{ position: absolute; left: 0; top: 0; width: {W}px; height: 8px; background: var(--acento); transform-origin: 0 50%; }}
#flash {{ position: absolute; inset: 0; background: #fff; opacity: 0; }}
#grano {{ position: absolute; inset: -60px; opacity: .1; pointer-events: none; background: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }}
#vineta {{ position: absolute; inset: 0; pointer-events: none; background: radial-gradient(ellipse 75% 60% at 50% 50%, transparent 55%, rgba(0,0,0,.55)); }}
.leak {{ position: absolute; inset: 0; overflow: hidden; mix-blend-mode: screen; }}
.lk {{ position: absolute; inset: -20%; opacity: 0; background: radial-gradient(ellipse 50% 60% at 20% 45%, rgb(255 236 190 / 85%), transparent 50%), radial-gradient(ellipse 60% 50% at 75% 60%, rgb(255 90 60 / 60%), transparent 70%); filter: blur(30px); }}
</style></head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{total:.3f}" data-width="{W}" data-height="{H}" data-fps="30" data-layout-allow-overflow data-layout-allow-overlap>
<canvas id="mundo" width="{W}" height="{H}"></canvas>
<div id="vineta"></div>
<div class="sombra" style="top:0;height:700px;background:linear-gradient(rgba(0,0,0,.72),transparent)"></div>
<div class="sombra" style="top:880px;height:1040px;background:linear-gradient(transparent,rgba(0,0,0,.78) 45%)"></div>
{''.join(clips)}
<div id="flash"></div>
<div id="leak1" class="clip leak" data-start="0" data-duration="1.6" data-track-index="4"><div class="lk"></div></div>
<div id="leak2" class="clip leak" data-start="{max(0, t_tit - .3):.3f}" data-duration="1.6" data-track-index="4"><div class="lk"></div></div>
<div id="barra"></div>
<div id="grano"></div>
<audio id="voz" class="clip" src="assets/voz.wav" data-start="0" data-duration="{total:.3f}" data-volume="1"></audio>
<audio id="musica" class="clip" src="assets/musica.wav" data-start="0" data-duration="{total:.3f}" data-volume="0.45"></audio>
{aud}
</div>
<script>
window.__timelines = window.__timelines || {{}};
const tl = gsap.timeline({{ paused: true }});
{chr(10).join(js)}
tl.set("#flash", {{ opacity: 0 }}, 0);
tl.to({{}}, {{ duration: {total:.3f} }}, 0);
window.__timelines["main"] = tl;
tl.seek(0);
</script>
<script type="module">
import {{ crearMundo }} from "./cgi/mundo.js";
const SPEC = {spec};
window.__hf = window.__hf || {{}}; window.__hf.buildReady = window.__hf.buildReady || {{}};
let mundo = null, cola = Promise.resolve();
const listo = crearMundo(document.getElementById("mundo"), SPEC).then(m => {{ mundo = m; }});
window.__hf.buildReady["mundo3d"] = listo;
window.addEventListener("hf-seek", ev => {{
  const t = ev.detail.time;
  cola = cola.then(async () => {{ if (!mundo) await listo; mundo.render(t); }});
  ev.detail.waitUntil(cola);
}});
</script>
</body></html>
"""


def main():
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    d = pathlib.Path(a[0]).resolve()
    g = json.loads((d / "guion.json").read_text(encoding="utf-8"))
    proy = d / "proyecto"
    if not proy.exists():
        shutil.copytree(PLANTILLA, proy, ignore=shutil.ignore_patterns("index.html", "renders", "snapshots", ".hyperframes", ".gitignore"))
    (proy / "assets").mkdir(exist_ok=True)
    tiempos, fin_voz = voz(g["frases"], proy)
    total = round(fin_voz + COLA, 3)
    idx_t = next((i for i, f in enumerate(g["frases"]) if f.get("titulo")), len(g["frases"]) - 1)
    musica(g.get("animo", "suspenso"), total, tiempos[idx_t]["inicio"], proy)
    for s in ("whoosh-cinematic.mp3", "impact-bass-1.mp3"):
        shutil.copy(SFX / s, proy / "assets" / s)
    shutil.copytree(AQUI / "cgi", proy / "cgi", dirs_exist_ok=True)
    (proy / "index.html").write_text(construir_html(g, tiempos, total), encoding="utf-8")
    print(f"voz {fin_voz:.1f} s · video {total:.1f} s · {sum(len(f['texto'].split()) for f in g['frases'])} palabras")
    if fin_voz < 61:
        print("AVISO: la voz dura menos de 61 s; alarga el guion (objetivo 70-90 s).")
    chk = subprocess.run(["node", str(CLI), "check", "--json"], cwd=proy, capture_output=True, text=True)
    (d / "check.json").write_text(chk.stdout or chk.stderr, encoding="utf-8")
    print("check:", "ok" if chk.returncode == 0 else f"con avisos/errores (ver {d / 'check.json'})")
    if "--sin-render" in a:
        return
    salida = d / "video.mp4"
    run(["node", str(CLI), "render", "-o", str(salida), "--crf", "20", "--skill=hyperframes"], cwd=proy)
    print(f"listo: {salida} ({dur(salida):.1f} s)")


if __name__ == "__main__":
    main()
