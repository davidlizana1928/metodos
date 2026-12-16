#!/usr/bin/env python3
"""construir_acertijo.py - «Adivina la película»: acertijo.json -> acertijo.mp4 + respuesta.mp4, o trivia.mp4 (9:16, Toon de cine).

    python3 construir_acertijo.py <carpeta>                  # los dos videos
    python3 construir_acertijo.py <carpeta> --sin-render     # arma los proyectos y valida cuadros, sin render
    python3 construir_acertijo.py <carpeta> --solo acertijo  # uno solo (acertijo | respuesta | trivia)
    --forzar                                                 # sigue aunque haya errores de escena o la obra no esté reseñada

Usa el motor de creador-tendencias (voz Alex, toon.js, música propia, HyperFrames) con dos formatos cortos:
  acertijo:  pistas con cronómetro y tictac; al llegar a 0 suena la alarma y cierra «¿La adivinaste? Te leo en comentarios».
  respuesta: «¡Sí! Se trata de…» con la tarjeta del título y el llamado al video anclado del perfil.
  trivia:    «¿Conocías <obra> de verdad?»: 3 a 5 preguntas, cada una con un reloj corto y tictac, la respuesta
             con sonido de acierto, y el cierre «¿Cuántas acertaste?». Si acertijo.json trae «trivia» y no «acertijo»,
             se arma solo la trivia.
"""
import json, pathlib, re, shutil, subprocess, sys
import unicodedata

import numpy as np
import soundfile as sf

AQUI = pathlib.Path(__file__).resolve().parent
ESTILO = AQUI.parent / "creador-tendencias" / "estilo"
REPO = AQUI.parents[2]
USADAS = REPO / "videos tiktok" / "peliculas-usadas.txt"
sys.path.insert(0, str(ESTILO))
import construir as C  # noqa: E402

COLA = {"acertijo": 1.4, "respuesta": 1.6, "trivia": 1.6}
LARGO = {"acertijo": (16, 30), "respuesta": (9, 20), "trivia": (25, 50)}  # segundos de video aceptados
ESPERA = (2.5, 4.0)  # segundos para pensar cada pregunta de la trivia


def plano(t):
    return unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode().lower().strip()


def reseniada(titulo):
    """La respuesta manda al video anclado: la obra tiene que tener su reseña publicada."""
    if not USADAS.exists():
        return False
    for ln in USADAS.read_text(encoding="utf-8").splitlines():
        partes = [plano(x) for x in ln.split("|")]
        if partes and plano(titulo) in partes[:2] and re.search(r"video ok|resenada", plano(ln)):
            return True
    return False


# ───────────────────────── sonido ─────────────────────────
def tono(f, d, vol, decae, sr=C.SR):
    t = np.arange(int(d * sr)) / sr
    return vol * np.exp(-t * decae) * np.sin(2 * np.pi * f * t)


def tictac(t0, t1, total, d, tramos=None):
    """Tic-tac cada medio segundo, más rápido en los últimos 3 s, y alarma al llegar a 0.
    `tramos` = [(t0, t1), ...] para varios relojes (trivia); si falta, un solo tramo t0-t1."""
    sr = C.SR
    y = np.zeros(int((total + 1) * sr))
    for t0, t1 in (tramos or [(t0, t1)]):
        t, k = t0, 0
        while t < t1 - 0.05:
            s = tono(1900 if k % 2 == 0 else 1350, 0.05, 0.5, 70)
            s[:int(0.02 * sr)] += tono(3800, 0.02, 0.15, 160)
            a = int(t * sr)
            y[a:a + len(s)] += s[:len(y) - a]
            t += 0.25 if t1 - t <= 3 else 0.5
            k += 1
        a = int(t1 * sr)
        tt = np.arange(int(0.9 * sr)) / sr
        alarma = 0.32 * np.sign(np.sin(2 * np.pi * 880 * tt)) * (np.sin(2 * np.pi * 8 * tt) > 0) * np.minimum(1, (0.9 - tt) * 5)
        y[a:a + len(alarma)] += alarma[:len(y) - a]
    y = y[:int(total * sr)]
    sf.write(d / "assets" / "tictac.wav", np.stack([y, y], 1), sr)


def acierto(d):
    """Arpegio corto de «respuesta correcta»."""
    sr = C.SR
    y = np.zeros(int(1.2 * sr))
    for i, f in enumerate((1046.5, 1318.5, 1568.0, 2093.0)):
        s = tono(f, 0.7, 0.28, 5)
        s[:int(0.4 * sr)] += tono(f * 2, 0.4, 0.06, 9)
        a = int(i * 0.09 * sr)
        y[a:a + len(s)] += s[:len(y) - a]
    sf.write(d / "assets" / "acierto.wav", np.stack([y, y], 1), sr)


# ───────────────────────── capas extra ─────────────────────────
def cronometro(t0, t1, acento, n="", ocultar=None):
    """Reloj redondo arriba al centro: el arco se vacía y el número baja de a 1 segundo hasta 0.
    `n` distingue varios relojes en un mismo video; `ocultar` = segundo en que se va (trivia)."""
    R, CIR = 76, 2 * np.pi * 76
    n0 = int(np.ceil(t1 - t0))
    html = (f'<div id="crono{n}" class="crono"><svg width="180" height="180" viewBox="0 0 180 180">'
            f'<circle cx="90" cy="90" r="{R}" fill="rgba(8,10,16,.72)" stroke="rgba(255,255,255,.22)" stroke-width="14"/>'
            f'<circle id="crono{n}-arco" cx="90" cy="90" r="{R}" fill="none" stroke="{acento}" stroke-width="14" stroke-linecap="round"'
            f' transform="rotate(-90 90 90)" stroke-dasharray="{CIR:.1f}" stroke-dashoffset="0"/></svg>'
            f'<div id="crono{n}-n" class="crono-n">{n0}</div></div>')
    js = [f'tl.from("#crono{n}", {{scale: 0, opacity: 0, duration: .35, ease: "back.out(2)"}}, {max(0, t0 - .35):.3f});',
          f'tl.fromTo("#crono{n}-arco", {{attr: {{"stroke-dashoffset": 0}}}}, {{attr: {{"stroke-dashoffset": {CIR:.1f}}}, duration: {t1 - t0:.3f}, ease: "none"}}, {t0:.3f});']
    for s in range(n0, -1, -1):
        at = t1 - s
        if at < t0:
            continue
        js.append(f'tl.set("#crono{n}-n", {{textContent: "{s}"}}, {at:.3f});')
        if s <= 3:
            js.append(f'tl.fromTo("#crono{n}", {{scale: 1.18}}, {{scale: 1, duration: .3, ease: "power2.out"}}, {at:.3f});')
    js.append(f'tl.set("#crono{n}-arco", {{attr: {{stroke: "#ff3b3b"}}}}, {max(t0, t1 - 3):.3f});')
    js.append(f'tl.set("#crono{n}-n", {{color: "#ff3b3b"}}, {max(t0, t1 - 3):.3f});')
    if ocultar is not None:
        js.append(f'tl.to("#crono{n}", {{opacity: 0, scale: .6, duration: .3}}, {ocultar:.3f});')
    js.append(f'tl.fromTo("#crono{n}", {{rotation: -8}}, {{rotation: 0, duration: .5, ease: "elastic.out(1.4, .3)"}}, {t1:.3f});')
    css = ('.crono { position: absolute; left: 450px; top: 118px; width: 180px; height: 180px; }'
           '.crono-n { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;'
           ' font-family: "League Gothic"; font-size: 104px; color: #fff; text-shadow: 0 4px 14px rgba(0,0,0,.7); }'
           '.kicker { top: 322px !important; } .clave { top: 392px !important; }')
    return html, js, css


def anclado(a, d, titulo, acento):
    """Tarjeta de perfil con el video anclado (📌) y una flecha que sube hacia la foto de perfil."""
    pin = ('<svg width="54" height="54" viewBox="0 0 24 24"><path d="M14 3l7 7-3 1-4 4 1 4-2 2-4-4-5 5-1-1 5-5-4-4 2-2 4 1 4-4z"'
           f' fill="{acento}" stroke="#15101a" stroke-width="1.2"/></svg>')
    html = (f'<div id="anc" class="clip" data-start="{a:.3f}" data-duration="{d:.3f}" data-track-index="5">'
            f'<div class="anc-flecha">▲</div><div class="anc-perfil">VE A MI PERFIL</div>'
            f'<div class="anc-tile"><div class="anc-pin">{pin}<span>ANCLADO</span></div>'
            f'<div class="anc-tit">{C.e(titulo.upper())}</div><div class="anc-res">RESEÑA COMPLETA</div><div class="anc-play">▶</div></div></div>')
    js = [f'tl.from("#anc .anc-tile", {{y: 120, opacity: 0, rotation: 6, duration: .5, ease: "back.out(1.6)"}}, {a + .15:.3f});',
          f'tl.from("#anc .anc-pin", {{scale: 2.4, opacity: 0, duration: .35, ease: "back.out(3)"}}, {a + .55:.3f});',
          f'tl.from("#anc .anc-perfil", {{opacity: 0, y: 20, duration: .35}}, {a + .3:.3f});']
    k = a + .4
    while k < a + d - .3:
        js.append(f'tl.fromTo("#anc .anc-flecha", {{y: 0}}, {{y: -26, duration: .3, ease: "power2.out", yoyo: true, repeat: 1}}, {k:.3f});')
        k += .7
    css = ('#anc { position: absolute; inset: 0; pointer-events: none; }'
           '.anc-flecha { position: absolute; left: 0; width: 1080px; top: 124px; text-align: center; font-size: 84px; color: var(--acento); text-shadow: 0 4px 16px rgba(0,0,0,.7); }'
           '.anc-perfil { position: absolute; left: 0; width: 1080px; top: 226px; text-align: center; font-family: "Oswald"; font-weight: 600; font-size: 44px; letter-spacing: .2em; color: #fff; text-shadow: 0 3px 12px rgba(0,0,0,.85); }'
           '.anc-tile { position: absolute; left: 618px; top: 640px; width: 270px; height: 350px; border-radius: 22px; background: linear-gradient(160deg, #1b2430, #0b0e14);'
           ' border: 5px solid #fff; box-shadow: 0 20px 50px rgba(0,0,0,.7); overflow: hidden; }'
           '.anc-pin { position: absolute; left: 14px; top: 14px; display: flex; align-items: center; gap: 6px; font-family: "Oswald"; font-weight: 700; font-size: 26px; color: #fff; }'
           '.anc-tit { position: absolute; left: 14px; right: 14px; top: 92px; text-align: center; font-family: "League Gothic"; font-size: 60px; line-height: .95; color: var(--acento); }'
           '.anc-res { position: absolute; left: 0; right: 0; top: 214px; text-align: center; font-family: "Oswald"; font-weight: 500; font-size: 22px; letter-spacing: .14em; color: #fff; }'
           '.anc-play { position: absolute; left: 0; right: 0; top: 256px; text-align: center; font-size: 52px; color: #fff; opacity: .9; }')
    return html, js, css


def inyectar(html, extra_html, js, css, audios, vol_musica):
    css += (".kicker span { background: rgba(10,12,18,.72); color: #fff; padding: 10px 24px; border-radius: 14px;"
            " letter-spacing: .16em; font-size: 42px; box-shadow: 0 6px 20px rgba(0,0,0,.45); }")
    html = html.replace("</style>", css + "\n</style>", 1)
    html = html.replace('<div id="flash"></div>', extra_html + '\n<div id="flash"></div>', 1)
    html = re.sub(r'(id="musica"[^>]*data-volume=")[\d.]+', rf'\g<1>{vol_musica}', html, count=1)
    aud = "".join(f'<audio id="{n}" class="clip" src="assets/{f}" data-start="{s:.3f}" data-duration="{dd:.3f}" data-volume="{v}"></audio>'
                  for n, f, s, dd, v in audios)
    html = html.replace('<audio id="voz"', aud + '<audio id="voz"', 1)
    return html.replace("tl.set(\"#flash\", { opacity: 0 }, 0);", "\n".join(js) + '\ntl.set("#flash", { opacity: 0 }, 0);', 1)


# ───────────────────────── armado ─────────────────────────
def revisar_trivia(frases, titulo):
    """«¿Conocías <obra> de verdad?»: gancho con reto, 3-5 preguntas con su respuesta y cierre que pide el puntaje."""
    err = []
    if "de verdad" not in plano(frases[0]["texto"]):
        err.append("frase 1: el gancho es el reto «¿Conocías <obra> de verdad?»")
    preg = [i for i, f in enumerate(frases) if f.get("pregunta")]
    if not 3 <= len(preg) <= 5:
        err.append(f"trivia: lleva entre 3 y 5 preguntas (hay {len(preg)})")
    for n, i in enumerate(preg, 1):
        f = frases[i]
        f.setdefault("espera", 3.0)
        if not ESPERA[0] <= float(f["espera"]) <= ESPERA[1]:
            err.append(f"pregunta {n}: «espera» va entre {ESPERA[0]} y {ESPERA[1]} s")
        if "?" not in f["texto"]:
            err.append(f"pregunta {n}: la frase debe ser una pregunta («¿…?»)")
        if i + 1 >= len(frases) or not frases[i + 1].get("respuesta"):
            err.append(f"pregunta {n}: la frase siguiente es su respuesta, con \"respuesta\": true")
        if re.search(r"\bpregunta\b", plano(f["texto"])) or re.search(r"pregunta|\d+ de \d+", plano(f.get("kicker", ""))):
            err.append(f"pregunta {n}: sin numerar en la voz ni en el kicker; el número va solo en «clave» si hace falta")
    cierre = next((f for f in reversed(frases) if not f.get("perfil")), frases[-1])
    if "acertaste" not in plano(cierre["texto"]):
        err.append("cierre: pide el puntaje, p. ej. «¿Cuántas acertaste? Te leo en comentarios.»")
    return err


def armar(d, A, parte, flags):
    g = {k: A[k] for k in ("titulo", "anio", "tipo", "paleta", "reparto") if k in A}
    g["firma"] = {"tratamiento": {"genero": A.get("genero", "")}}
    g["frases"] = A[parte]
    esc, errores = C.escenas(g)
    if parte == "acertijo":
        for i, f in enumerate(g["frases"][1:-1], 2):
            if re.match(r"\s*pista\b", plano(f["texto"])) or re.search(r"pista|\d+ de \d+", plano(f.get("kicker", ""))):
                errores.append(f"frase {i}: la pista va sin numerar («Pista uno:», «PISTA 1 DE 5»); solo el detalle")
    if parte == "trivia":
        errores += revisar_trivia(g["frases"], A["titulo"])
    for x in errores:
        print(f"ERROR {parte}:", x)
    if errores and "--forzar" not in flags:
        sys.exit(f"Corrige las escenas de «{parte}» en acertijo.json y vuelve a correr.")
    g["_escenas"] = esc
    proy = d / f"proyecto-{parte}"
    shutil.copytree(C.PLANTILLA, proy, dirs_exist_ok=True,
                    ignore=shutil.ignore_patterns("index.html", "renders", "snapshots", ".hyperframes", ".gitignore"))
    (proy / "assets").mkdir(exist_ok=True)
    shutil.copytree(ESTILO / "toon", proy / "toon", dirs_exist_ok=True)
    for s in ("whoosh-cinematic.mp3", "impact-bass-1.mp3"):
        shutil.copy(C.SFX / s, proy / "assets" / s)
    tiempos, fin_voz = C.voz(g["frases"], proy)
    total = round(fin_voz + COLA[parte], 3)
    ini = [x["inicio"] for x in tiempos]
    if parte == "acertijo":
        t0 = ini[1] if len(ini) > 2 else 0.4         # el reloj parte con la primera pista
        t1 = ini[-1] - 0.06                          # y llega a 0 justo antes del cierre
        C.musica(A.get("animo", "suspenso"), total, t1, proy)
        tictac(t0, t1, total, proy)
        h, js, css = cronometro(t0, t1, g["paleta"]["acento"])
        audios = [("tictac", "tictac.wav", 0, total, 0.75)]
        vol = 0.28
    elif parte == "trivia":
        C.musica(A.get("animo", "suspenso"), total, ini[-1] - 0.06, proy)
        acierto(proy)
        tramos, h, js, css, audios = [], "", [], "", []
        for k, i in enumerate(i for i, f in enumerate(g["frases"]) if f.get("pregunta")):
            t0, t1 = tiempos[i]["fin"] + 0.05, ini[i + 1] - 0.06   # el reloj corre en el silencio tras la pregunta
            tramos.append((t0, t1))
            hh, jj, cc = cronometro(t0, t1, g["paleta"]["acento"], n=f"-{k}", ocultar=ini[i + 1] + 0.5)
            h, js, css = h + hh, js + jj, cc
            audios.append((f"acierto{k}", "acierto.wav", ini[i + 1] + 0.02, 1.2, 0.8))
        tictac(0, 0, total, proy, tramos)
        audios.insert(0, ("tictac", "tictac.wav", 0, total, 0.75))
        vol = 0.3
        k = next((i for i, f in enumerate(g["frases"]) if f.get("perfil")), None)
        if k is not None:
            a = ini[k] - 0.06
            hh, jj, cc = anclado(a, total - a, A["titulo"], g["paleta"]["acento"])
            h, js, css = h + hh, js + jj, css + cc
    else:
        C.musica(A.get("animo", "suspenso"), total, 0.2, proy)
        acierto(proy)
        k = next((i for i, f in enumerate(g["frases"]) if f.get("perfil")), len(g["frases"]) - 1)
        a = ini[k] - 0.06
        h, js, css = anclado(a, total - a, A["titulo"], g["paleta"]["acento"])
        audios = [("acierto", "acierto.wav", 0.05, 1.2, 0.8)]
        vol = 0.4
    html = inyectar(C.construir_html(g, tiempos, total), h, js, css, audios, vol)
    (proy / "index.html").write_text(html, encoding="utf-8")
    lo, hi = LARGO[parte]
    print(f"{parte}: voz {fin_voz:.1f} s · video {total:.1f} s")
    if not lo <= total <= hi:
        print(f"AVISO {parte}: el video dura {total:.1f} s; se espera entre {lo} y {hi} s. Ajusta las frases.")
    fr = subprocess.run(["node", str(ESTILO / "validar_frames.mjs"), str(proy), str(d / f"frames-{parte}")], capture_output=True, text=True)
    print((fr.stdout or "").strip() or fr.stderr.strip()[-800:])
    if "--sin-render" in flags:
        return
    salida = d / f"{parte}.mp4"
    C.run(["node", str(C.CLI), "render", "-o", str(salida), "--crf", "20", "--skill=hyperframes"], cwd=proy)
    print(f"listo: {salida} ({C.dur(salida):.1f} s)")


def main():
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    d = pathlib.Path(a[0]).resolve()
    A = json.loads((d / "acertijo.json").read_text(encoding="utf-8"))
    if "--solo" in a:
        partes = [a[a.index("--solo") + 1]]
    else:
        partes = ["trivia"] if "trivia" in A and "acertijo" not in A else ["acertijo", "respuesta"]
    # El video anclado tiene que existir: lo exigen la respuesta y la trivia que cierra con «perfil».
    manda_al_perfil = set(partes) & {"acertijo", "respuesta"} or any(f.get("perfil") for f in A.get("trivia", []) if "trivia" in partes)
    if manda_al_perfil and not reseniada(A["titulo"]) and "--forzar" not in a:
        sys.exit(f"«{A['titulo']}» no figura reseñada en {USADAS}: el llamado al video anclado no tendría destino.")
    for p in partes:
        armar(d, A, p, a)


if __name__ == "__main__":
    main()
