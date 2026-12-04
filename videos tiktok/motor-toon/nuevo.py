#!/usr/bin/env python3
"""Crea un video nuevo en estilo Sci-Fi Sitcom Toon (lemo-opuscar), en UN comando.

Uso:
  python3 -I "videos tiktok/motor-toon/nuevo.py" <AAAA-MM-DD-titulo> <guion-voz.txt> "<TÍTULO EN CHILE>" <año> [--genero drama] [--voz carpeta]

Hace: voz Alex (motor/voz.py) → copia la plantilla a motor-toon/proyectos/<nombre>/ → pelicula.js con la firma lista
(sala inicial, sala final con el título) y una escena de relleno por cada 2 frases, para reemplazar por las del guion visual.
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
import {{ monitor, flujo, dudas, contador, barra, reloj, luces }} from './vida.js';   // elementos que no paran (ESTILO §0, ref07)

export const TITULO = '{titulo_js}';
export const SUB = '{anio}';
export const GENERO = '{genero}';           // ritmo: un cambio visual cada ~{ritmo} s
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = {{ acento: '#ff7a4d', oscuro: '#1c2b45', claro: '#fff3d6' }};
export const PORTAL = ['#7cf0ff', '#2a9df4', '#e9fbff'];
// Letras arriba (ESTILO §0): cada bloque termina en un remate grande. CLAVES fuerza el corte justo después de esa palabra
// para que salga en grande: una cada 6-10 s, la que carga la idea (regla, giro, incógnita). Nunca un nombre.
export const CLAVES = [];
// Imágenes de la película que entregó el usuario (instrucciones/<carpeta>/imagenes/), solo si el guion visual las pide:
// {{ archivo: 'imagenes/01.jpg', frase: n, dt: 0, dur: 3, y: 760 }}. Disponibles: {imagenes}
export const IMAGENES = [];
export const POSTER = {poster};   // en «Se trata de…», el póster va en la pantalla del cine

// —— FICHA DE CONTINUIDAD: personajes definidos una vez (persona(...PROTA)) y objetos recurrentes
const PROTA = {{ piel: '#f2c9a0', pelo: '#3a2a22', peinado: 'corto', top: '#3a6fd6', pant: '#4a4f5a' }};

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
    img = inst / "imagenes"
    if img.is_dir():
        (proy / "imagenes").mkdir(exist_ok=True)
        for f in sorted(img.iterdir()):
            if f.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp"):
                shutil.copy(f, proy / "imagenes" / f.name)
    fotos = sorted(f.name for f in (proy / "imagenes").glob("*") if f.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp")) if (proy / "imagenes").is_dir() else []
    poster = next((f for f in fotos if f.lower().startswith("poster")), None)
    shutil.copy(voz / "tiempos.json", proy / "voz/tiempos.json")
    shutil.copy(voz / "voz.wav", proy / "voz/voz.wav")
    if voz != inst / "voz":
        (inst / "voz").mkdir(exist_ok=True)
        shutil.copy(voz / "tiempos.json", inst / "voz/tiempos.json")
    t = json.load(open(proy / "voz/tiempos.json", encoding="utf-8"))
    cierre = next(i for i, x in enumerate(t, 1) if x["texto"].lower().startswith("se trata de"))
    planos = ",\n".join(f"  {{ frase: {n}, escena: 'relleno', cam: [540, 1300, 1.0, 1.1]{', wipe: true' if k else ''}, musica: '{'tema' if not k else 'tension'}' }}"
                        for k, n in enumerate(range(3, cierre, 2)))
    if not (proy / "pelicula.js").exists():
        (proy / "pelicula.js").write_text(ESQ.format(titulo=titulo, titulo_js=titulo.replace("'", "\\'"), anio=anio, genero=genero,
                                                     ritmo=RITMO.get(genero, 2.3), planos=planos,
                                                     imagenes=", ".join(f for f in fotos if f != poster) or "ninguna",
                                                     poster=f"'imagenes/{poster}'" if poster else "null"), encoding="utf-8")
    print(f"listo: {proy}/pelicula.js · {len(t)} frases · cierre en la frase {cierre} · {t[-1]['fin'] + 1:.1f} s · sala inicial hasta la frase 3")


if __name__ == "__main__":
    main()
