#!/usr/bin/env python3
"""Arma las skills de la cuenta de claude.ai: un archivo .md por skill, generado desde el repositorio.

Uso:  python3 -I "videos tiktok/skills-cuenta/construir.py"

Deja en esta carpeta:
  guion-pelicula.md  la skill + extracto de ESTILO (§0 sin lo técnico del motor, §1, §1.1, §5, §6).
  video-pelicula.md  la skill sin el motor de respaldo 2D + extracto de ESTILO (§0, §1, §1.1, §5, §6,
                     §7.1 b, §7.1 c, §7.2). Sin historial ni gustos.
  motor-toon.md      el motor toon (plantilla y scripts) + la voz y la validación de motor/, con su extractor.

Cada cambio de texto se aplica una sola vez y se comprueba: si la skill del repositorio cambió y un cambio ya no
calza, el script se detiene y dice cuál (ajustar CAMBIOS_VIDEO o las listas de secciones).
Correrlo después de cambiar una skill, ESTILO.md o motor-toon/, y entregar los .md que cambiaron.
"""
import pathlib
import re
import subprocess
import sys

RAIZ = pathlib.Path(__file__).resolve().parents[2]
SK = RAIZ / ".claude/skills"
TT = RAIZ / "videos tiktok"
SALIDA = pathlib.Path(__file__).resolve().parent
REPO = "davidlizana1928/metodos"


def falla(msg):
    sys.exit(f"construir.py: {msg}")


def leer(p):
    return pathlib.Path(p).read_text(encoding="utf-8")


def reemplazar(texto, viejo, nuevo, que):
    n = texto.count(viejo)
    if n != 1:
        falla(f"«{que}»: se esperaba 1 coincidencia y hay {n}")
    return texto.replace(viejo, nuevo)


def frontmatter(texto):
    m = re.match(r"^---\n.*?\n---\n", texto, re.S)
    if not m:
        falla("skill sin frontmatter")
    return m.group(0), texto[m.end():]


# ---------- ESTILO ----------

def estilo_secciones():
    t = leer(TT / "ESTILO.md")
    version = re.match(r"# [^\n]*versión ([0-9.]+)", t)
    if not version:
        falla("ESTILO.md sin «versión» en el título")
    return t, version.group(1)


def seccion(t, rotulo):
    """Texto desde el encabezado que empieza con `rotulo` (p. ej. '## 6.', '### 7.1 b') hasta el siguiente del mismo
    nivel o superior."""
    nivel = len(rotulo.split()[0])
    lineas = t.split("\n")
    ini = [i for i, l in enumerate(lineas) if l.startswith(rotulo)]
    if len(ini) != 1:
        falla(f"ESTILO.md: encabezado «{rotulo}» encontrado {len(ini)} veces")
    i = ini[0]
    fin = len(lineas)
    for j in range(i + 1, len(lineas)):
        m = re.match(r"^(#+) ", lineas[j])
        if m and len(m.group(1)) <= nivel:
            fin = j
            break
    return "\n".join(lineas[i:fin]).rstrip() + "\n"


def seccion0(t, quitar):
    """§0 sin las viñetas de primer nivel cuyo título en negrita empieza con alguno de `quitar`."""
    s = seccion(t, "## 0.")
    bloques, actual = [], []
    for l in s.split("\n"):
        if l.startswith("- **") or (actual and not l.startswith("  ") and not l.startswith("- ")):
            if actual:
                bloques.append(actual)
            actual = [l]
        else:
            actual.append(l)
    bloques.append(actual)
    usados = {q: 0 for q in quitar}
    salida = []
    for b in bloques:
        q = next((q for q in quitar if b[0].startswith("- **" + q)), None)
        if q:
            usados[q] += 1
        else:
            salida.extend(b)
    for q, n in usados.items():
        if n != 1:
            falla(f"ESTILO §0: la viñeta «{q}» aparece {n} veces")
    return "\n".join(salida).rstrip() + "\n"


def anexo_estilo(t, version, partes, nota):
    cuerpo = "\n".join(p.rstrip() + "\n" for p in partes)
    return (f"\n---\n\n# Anexo: ESTILO (extracto de la versión {version})\n\n"
            f"> {nota} Si el repositorio está presente, manda `videos tiktok/ESTILO.md`.\n\n" + cuerpo)


# ---------- guion-pelicula ----------

QUITAR_GUION = ["Motor:", "Voz:", "Letras arriba", "Textos:", "Motor de respaldo", "Toon forzado", "Rendimiento:"]


def guion():
    fm, cuerpo = frontmatter(leer(SK / "guion-pelicula/SKILL.md"))
    t, version = estilo_secciones()
    nota_ini = (f"> **Versión para la cuenta** (generada desde el repositorio `{REPO}` con "
                "`videos tiktok/skills-cuenta/construir.py`). Las reglas de ESTILO que usa el guion van en el anexo "
                "al final de este archivo; si el repositorio está presente, manda `videos tiktok/ESTILO.md`.\n")
    cuerpo = reemplazar(cuerpo, "# Guion película\n", "# Guion película\n\n" + nota_ini, "título del guion")
    anexo = anexo_estilo(t, version, [seccion0(t, QUITAR_GUION), seccion(t, "## 1. "), seccion(t, "## 1.1"),
                                      seccion(t, "## 5."), seccion(t, "## 6.")],
                         "Solo lo que usa el guion: §0 sin los detalles técnicos del motor, firma, duración, ritmo y narración.")
    return fm + cuerpo.rstrip() + "\n" + anexo


# ---------- video-pelicula ----------

DESC_VIDEO = ("description: Crea el video de TikTok de una película (9:16, 70-90 s) en el estilo Sci-Fi Sitcom Toon "
              "(lemo-opuscar); voz Alex, firma del canal (sala de cine, «Imagina que…», «Se trata de…»), paleta y ritmo "
              "según la película. Parte del guion de la skill guion-pelicula, instala el motor con la skill motor-toon, "
              "valida ritmo y look de forma automática y exporta el MP4. Usar al pedir «video de [título]», «reseña y "
              "video de [título]», «analiza esta referencia» o «actualiza el estilo».\n")

MOTOR_CUENTA = """## Motor

**Sci-Fi Sitcom Toon:** `videos tiktok/motor-toon/` sobre la librería lemo-opuscar. Mandan ESTILO §0 (anexo al final de este archivo) y `~/lemo-opuscar/styles/scifi-toon/STYLE.md` (invariantes del dibujo). Si falta `videos tiktok/motor-toon/`, la skill `motor-toon` lo escribe en el proyecto.

{forzado}
**Si el toon falla** por una falla técnica que sigue después de 2 intentos (un script que se cae o un render que no deja archivo): detenerse y decir en qué paso falló. El respaldo 2D con volumen no va en esta versión; solo existe en el repositorio (`{repo}`). Un video de menos de 61 s no se entrega: se alargan los planos o el guion y se exporta de nuevo.

"""


def video():
    fm, cuerpo = frontmatter(leer(SK / "video-pelicula/SKILL.md"))
    fm = re.sub(r"(?m)^description: .*\n", lambda m: DESC_VIDEO, fm, count=1)
    t, version = estilo_secciones()

    nota_ini = (f"> **Versión para la cuenta** (generada desde el repositorio `{REPO}` con "
                "`videos tiktok/skills-cuenta/construir.py`): sin el motor de respaldo 2D. ESTILO va en el anexo al "
                "final de este archivo; si el repositorio está presente, manda `videos tiktok/ESTILO.md`. El motor "
                "se instala con la skill `motor-toon`.\n")
    cuerpo = reemplazar(cuerpo, "# Video película · modo eficiente\n",
                        "# Video película · modo eficiente\n\n" + nota_ini, "título")

    m = re.search(r"## Motores\n.*?(?=## Presupuesto)", cuerpo, re.S)
    if not m:
        falla("sección «## Motores» no encontrada")
    forzado = re.search(r"\*\*El toon se fuerza siempre.*?\n", m.group(0))
    if not forzado:
        falla("párrafo «El toon se fuerza siempre» no encontrado")
    cuerpo = cuerpo[:m.start()] + MOTOR_CUENTA.format(forzado=forzado.group(0), repo=REPO) + cuerpo[m.end():]

    m = re.search(r"## Flujo · respaldo 2D.*?(?=## Entrega)", cuerpo, re.S)
    if not m:
        falla("sección «## Flujo · respaldo 2D» no encontrada")
    cuerpo = cuerpo[:m.start()] + cuerpo[m.end():]

    m = re.search(r"(?m)^2\. \*\*Preparar\*\*.*\n", cuerpo)
    if not m:
        falla("paso «2. Preparar» no encontrado")
    cuerpo = (cuerpo[:m.start()] + "2. **Preparar** (contenedor nuevo): si no existe `videos tiktok/motor-toon/`, "
              "usar la skill `motor-toon` (escribe el motor en el proyecto). Después: "
              "`sh \"videos tiktok/motor-toon/instalar.sh\"` (librería lemo-opuscar, voz Alex, ffmpeg y fuentes).\n"
              + cuerpo[m.end():])

    for viejo, nuevo, que in [
        ("de `ESTILO.md` §0 y de `STYLE.md` por sesión. El resto de `ESTILO.md` y `references/notas-tecnicas.md`, "
         "solo al pasar al respaldo.",
         "del anexo de ESTILO (al final de este archivo) y de `STYLE.md` por sesión.", "presupuesto de lectura"),
        ("Si se usó el respaldo o quedaron avisos de validación, una línea más por cada uno (motivo o qué marcó).",
         "Si quedaron avisos de validación, una línea más por cada uno (qué marcó).", "entrega"),
        (" (más el aviso de respaldo si aplica)", "", "entregable"),
        ("; el respaldo solo por falla técnica («Cuándo pasar al respaldo»)", "", "regla del motor"),
        ("; en el respaldo, solo palabras de énfasis (banner) en la palabra exacta, sin subtítulos continuos", "",
         "texto en pantalla"),
        (" (pasos completos en `references/notas-tecnicas.md` §5)", "", "referencia nueva"),
    ]:
        cuerpo = reemplazar(cuerpo, viejo, nuevo, que)
    if "notas-tecnicas" in cuerpo:
        falla("quedó una mención a references/notas-tecnicas.md")

    anexo = anexo_estilo(t, version, [seccion0(t, ["Motor de respaldo"]), seccion(t, "## 1. "), seccion(t, "## 1.1"),
                                      seccion(t, "## 5."), seccion(t, "## 6."), seccion(t, "### 7.1 b"),
                                      seccion(t, "### 7.1 c"), seccion(t, "### 7.2")],
                         "Sin historial, sin gustos y sin las secciones propias del respaldo 2D (§2-§4 y §7).")
    return fm + cuerpo.rstrip() + "\n" + anexo


# ---------- motor-toon ----------

EXTRAER = r'''#!/usr/bin/env python3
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
'''

MOTOR_SKILL = """---
name: motor-toon
description: Instala el motor Sci-Fi Sitcom Toon de la cuenta de cine (plantilla toon, voz Alex, revisión y exportación) en el proyecto cuando falta «videos tiktok/motor-toon/». La usa video-pelicula antes de crear un video; usar también al pedir «instala el motor toon».
---

# Motor toon (paquete)

> **Versión para la cuenta** (generada desde el repositorio `{repo}` con `videos tiktok/skills-cuenta/construir.py`). Trae {n} archivos de texto del motor; las fuentes `.woff2` no van aquí: las baja `fonts.sh` al instalar.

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
{extraer}```

## Archivos
"""


def bloque(rel, lang):
    texto = leer(RAIZ / rel).rstrip("\n")
    largo = max([len(x) for x in re.findall(r"`+", texto)] + [0])
    cerca = "`" * max(3, largo + 1)
    return f"#### Archivo: `{rel}`\n\n{cerca}{lang}\n{texto}\n{cerca}\n"


LENG = {".py": "python", ".js": "javascript", ".sh": "bash", ".html": "html", ".css": "css"}


def archivos_motor():
    out = subprocess.run(["git", "-C", str(RAIZ), "ls-files", "videos tiktok/motor-toon"],
                         capture_output=True, text=True, check=True).stdout.split("\n")
    toon = sorted(f for f in out if f and pathlib.Path(f).suffix in LENG and "/proyectos/" not in f)
    if not toon:
        falla("no hay archivos de motor-toon en git")
    return toon + ["videos tiktok/motor/voz.py", "videos tiktok/motor/validar.py"]


def motor():
    fs = archivos_motor()
    cab = MOTOR_SKILL.format(repo=REPO, n=len(fs), extraer=EXTRAER.lstrip("\n"))
    return cab + "\n" + "\n".join(bloque(f, LENG[pathlib.Path(f).suffix]) for f in fs)


def prueba_extractor(md_motor):
    """Extrae el paquete en una carpeta temporal y lo compara con el repositorio."""
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        ex = pathlib.Path(d) / "extraer.py"
        ex.write_text(EXTRAER, encoding="utf-8")
        pkg = pathlib.Path(d) / "motor-toon.md"
        pkg.write_text(md_motor, encoding="utf-8")
        destino = pathlib.Path(d) / "raiz"
        subprocess.run([sys.executable, "-I", str(ex), str(pkg), str(destino)], check=True, capture_output=True)
        for f in archivos_motor():
            a = (destino / f).read_text(encoding="utf-8").rstrip("\n")
            b = leer(RAIZ / f).rstrip("\n")
            if a != b:
                falla(f"el extractor no reproduce {f}")


if __name__ == "__main__":
    salidas = {"guion-pelicula.md": guion(), "video-pelicula.md": video(), "motor-toon.md": motor()}
    prueba_extractor(salidas["motor-toon.md"])
    for nombre, texto in salidas.items():
        p = SALIDA / nombre
        antes = p.read_text(encoding="utf-8") if p.exists() else None
        p.write_text(texto, encoding="utf-8")
        estado = "sin cambios" if antes == texto else "ACTUALIZADO"
        print(f"{nombre:20} {len(texto.encode()) / 1024:6.1f} KB  {estado}")
