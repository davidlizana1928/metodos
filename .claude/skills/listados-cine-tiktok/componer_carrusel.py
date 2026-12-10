#!/usr/bin/env python3
"""Compone las 12 imágenes finales del carrusel: fondo IA + texto del canal.

Uso:
  python3 componer_carrusel.py carrusel.json carpeta_salida/

carrusel.json:
{
  "imagenes": [
    {"fondo": "fondos/01.png", "lineas": ["10 PELÍCULAS DESTACADAS", "DE 2026"], "tipo": "portada"},
    {"fondo": "fondos/02.png", "posicion": 10, "titulo": "Caminos del crimen", "anio": 2026, "nota": "6,8"},
    ...
    {"fondo": "fondos/12.png", "lineas": ["¿Cuál ves primero?"], "sub": "¿O cuál le falta a la lista?", "tipo": "cierre"}
  ]
}

Formato del texto (igual a la referencia del canal):
  #10
  Título  2026
  ★ 8,8 IMDb
Blanco, contorno negro grueso, sombra suave, inclinado como cursiva,
centrado y a la misma altura en todas las imágenes (zona segura de TikTok).
"""
import json
import math
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1080, 1920
AQUI = Path(__file__).resolve().parent
FUENTE = AQUI / "fuentes" / "LilitaOne-Regular.ttf"
INCLINACION = 0.18          # cursiva falsa, como la referencia
CENTRO_Y = 0.43             # centro del bloque de texto (43 % del alto)
ANCHO_MAX = 0.80            # el texto nunca pasa del 80 % del ancho
BLANCO = (255, 255, 255, 255)
NEGRO = (0, 0, 0, 255)
DORADO = (255, 200, 40, 255)


def fondo_916(ruta):
    """Recorta y escala cualquier imagen a 1080x1920 sin deformarla."""
    img = Image.open(ruta).convert("RGB")
    r = W / H
    w, h = img.size
    if w / h > r:
        nw = int(h * r)
        img = img.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / r)
        img = img.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    return img.resize((W, H), Image.LANCZOS)


def fuente(tam):
    return ImageFont.truetype(str(FUENTE), tam)


def estrella(tam):
    """Estrella dorada con contorno, dibujada (sin depender de emojis)."""
    capa = Image.new("RGBA", (tam, tam), (0, 0, 0, 0))
    d = ImageDraw.Draw(capa)
    c = tam / 2
    pts = []
    for i in range(10):
        r = (tam * 0.47) if i % 2 == 0 else (tam * 0.20)
        a = math.pi / 2 + i * math.pi / 5
        pts.append((c + r * math.cos(a), c - r * math.sin(a)))
    d.polygon(pts, fill=DORADO, outline=(150, 90, 0, 255), width=max(2, tam // 18))
    return capa


def ancho_linea(partes):
    total = 0
    for p in partes:
        if p[0] == "txt":
            total += fuente(p[2]).getbbox(p[1], stroke_width=p[3])[2]
        else:
            total += p[1] + p[2]
    return total


def dibujar_bloque(lineas):
    """lineas: lista de (partes, alto). partes: ("txt", texto, tam, borde) o ("star", tam, espacio)."""
    capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(capa)
    alto_total = sum(a for _, a in lineas)
    y = int(H * CENTRO_Y - alto_total / 2)
    for partes, alto in lineas:
        x = (W - ancho_linea(partes)) // 2
        for p in partes:
            if p[0] == "txt":
                f = fuente(p[2])
                d.text((x, y), p[1], font=f, fill=BLANCO, stroke_width=p[3], stroke_fill=NEGRO)
                x += f.getbbox(p[1], stroke_width=p[3])[2]
            else:
                st = estrella(p[1])
                capa.alpha_composite(st, (int(x), int(y + alto * 0.08)))
                x += p[1] + p[2]
        y += alto
    # cursiva falsa: inclina la capa alrededor del centro del bloque
    cy = H * CENTRO_Y
    capa = capa.transform((W, H), Image.AFFINE, (1, INCLINACION, -INCLINACION * cy, 0, 1, 0), Image.BICUBIC)
    # sombra suave para separar del fondo
    sombra = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sombra.putalpha(capa.split()[3].point(lambda a: int(a * 0.55)))
    sombra = sombra.filter(ImageFilter.GaussianBlur(10))
    final = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    final.alpha_composite(sombra, (6, 8))
    final.alpha_composite(capa)
    return final


def ajustar(texto, tam, borde):
    """Reduce el tamaño hasta que la línea quepa en el ancho máximo."""
    while tam > 30 and fuente(tam).getbbox(texto, stroke_width=borde)[2] > W * ANCHO_MAX:
        tam -= 2
    return tam


def partir_titulo(titulo, anio, tam, borde):
    """Título y año en una línea; si no cabe, corta en ':' o en la palabra central."""
    una = f"{titulo}  {anio}"
    if fuente(tam).getbbox(una, stroke_width=borde)[2] <= W * ANCHO_MAX:
        return [una]
    if ":" in titulo:
        a, b = titulo.split(":", 1)
        return [a.strip() + ":", f"{b.strip()}  {anio}"]
    pal = titulo.split()
    m = max(1, len(pal) // 2)
    return [" ".join(pal[:m]), f"{' '.join(pal[m:])}  {anio}"]


def bloque_pelicula(it):
    tam, borde = 92, 9
    lineas = [([("txt", f"#{it['posicion']}", tam, borde)], int(tam * 1.18))]
    for l in partir_titulo(it["titulo"], it["anio"], tam, borde):
        t = ajustar(l, tam, borde)
        lineas.append(([("txt", l, t, borde)], int(t * 1.18)))
    lineas.append(([("star", int(tam * 0.95), 34), ("txt", f"{it['nota']} IMDb", tam, borde)], int(tam * 1.18)))
    return lineas


def bloque_libre(it):
    tam, borde = 96, 9
    lineas = []
    for l in it["lineas"]:
        t = ajustar(l, tam, borde)
        lineas.append(([("txt", l, t, borde)], int(t * 1.2)))
    if it.get("sub"):
        t = ajustar(it["sub"], 56, 6)
        lineas.append(([("txt", it["sub"], t, 6)], int(t * 1.3)))
    return lineas


def main():
    cfg = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    base = Path(sys.argv[1]).resolve().parent
    salida = Path(sys.argv[2])
    if "--sin-revision" not in sys.argv:
        from revisar_fondos import estado
        aprobados, rechazados, pendientes = estado(base)
        if rechazados or pendientes or not aprobados:
            raise SystemExit(
                "❌ No componer: falta la revisión visual de los fondos.\n"
                f"   Rechazados: {rechazados or '-'}\n   Pendientes: {pendientes or '-'}\n"
                "   Revisa cada fondo y usa revisar_fondos.py --aprobar NN,NN."
            )
    salida.mkdir(parents=True, exist_ok=True)
    for i, it in enumerate(cfg["imagenes"], 1):
        img = fondo_916(base / it["fondo"]).convert("RGBA")
        lineas = bloque_pelicula(it) if "posicion" in it else bloque_libre(it)
        img.alpha_composite(dibujar_bloque(lineas))
        destino = salida / f"{i:02d}.png"
        img.convert("RGB").save(destino, optimize=True)
        print(destino)


if __name__ == "__main__":
    main()
