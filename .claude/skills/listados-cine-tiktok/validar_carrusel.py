#!/usr/bin/env python3
"""Valida un carrusel de listados antes de publicar.

Uso: python3 validar_carrusel.py "videos tiktok/instrucciones/AAAA-MM-DD-listado-tema"

Errores (bloquean la entrega): cantidad u orden incorrectos, cifra del gancho que no
coincide, notas mal escritas o fuera de orden, estilo genérico o repetido entre películas,
archivos que faltan, letras detectadas en un fondo (OCR).
Avisos (revisar antes de publicar): notas con una sola fuente, sin fecha de consulta,
sin plataforma verificada, avisos de tema sensible.
Sin tesseract instalado, el chequeo de letras se omite y se avisa.
"""
import json
import re
import shutil
import subprocess
import sys
from datetime import date
from pathlib import Path

GENERICO = ["teal-green", "mustard-yellow and crimson"]   # paleta por defecto: no debe repetirse en películas
errores, avisos = [], []


def nota(s):
    return float(s.replace(",", "."))


def letras(png):
    """Palabras que OCR lee con seguridad (confianza >= 80, 4 o más letras).
    Las texturas de la pintura dan letras falsas con poca confianza; por eso se filtra.
    None si no hay tesseract."""
    if not shutil.which("tesseract"):
        return None
    r = subprocess.run(["tesseract", str(png), "-", "--psm", "11", "tsv"],
                       capture_output=True, text=True, timeout=120)
    palabras = []
    for linea in r.stdout.splitlines()[1:]:
        cols = linea.split("\t")
        if len(cols) == 12 and cols[11].strip():
            texto, conf = cols[11].strip(), float(cols[10])
            if conf >= 80 and len(texto) >= 4 and re.fullmatch(r"[A-Za-zÁÉÍÓÚáéíóúñÑ]+", texto):
                palabras.append(texto)
    return palabras


def main():
    carpeta = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(".")
    cfg = json.loads((carpeta / "carrusel.json").read_text(encoding="utf-8"))
    prompts_f = carpeta / "prompts.json"
    prompts = json.loads(prompts_f.read_text(encoding="utf-8")) if prompts_f.exists() else None
    imgs = cfg["imagenes"]
    peliculas = [it for it in imgs if "posicion" in it]    # vienen de #10 a #1
    portada = imgs[0]

    if len(imgs) != 11:
        errores.append(f"El carrusel tiene {len(imgs)} imágenes; deben ser 11 (portada + top 10).")
    if any(it.get("tipo") == "cierre" for it in imgs):
        errores.append("El cierre ya no va: el carrusel termina en la #1.")
    if portada.get("tipo") != "portada":
        errores.append("La primera imagen debe ser la portada.")
    if len(peliculas) != 10:
        errores.append(f"Hay {len(peliculas)} películas; el formato es de 10.")

    cifras = [int(n) for l in portada.get("lineas", []) for n in re.findall(r"\d+", l)]
    if not cifras or cifras[0] != len(peliculas):
        errores.append(f"La cifra del gancho ({cifras[:1]}) no coincide con las {len(peliculas)} películas.")

    posiciones = [p.get("posicion") for p in peliculas]
    if posiciones != list(range(len(peliculas), 0, -1)):
        errores.append(f"El orden debe ser de {len(peliculas)} a 1; hay {posiciones}.")

    notas, sin_plataforma = [], []
    for p in peliculas:
        n = f"#{p.get('posicion')} {p.get('titulo', '?')}"
        if not re.fullmatch(r"\d,\d", p.get("nota", "")):
            errores.append(f"{n}: la nota debe llevar coma y un decimal (ej. 8,5).")
        else:
            notas.append(nota(p["nota"]))
        if not re.fullmatch(r"\d{4}", str(p.get("anio", ""))):
            errores.append(f"{n}: falta el año de 4 dígitos.")
        try:
            date.fromisoformat(p.get("fecha_nota", ""))
        except ValueError:
            avisos.append(f"{n}: sin fecha de consulta válida (fecha_nota, AAAA-MM-DD).")
        fuentes = p.get("fuentes_nota", [])
        if len(fuentes) < 2:
            avisos.append(f"{n}: nota con {len(fuentes)} fuente(s). Confirmar en IMDb antes de publicar.")
        if not p.get("plataforma"):
            sin_plataforma.append(str(p.get("posicion")))
        if p.get("aviso"):
            avisos.append(f"{n}: {p['aviso']}")
    if sin_plataforma:
        avisos.append(f"Sin plataforma verificada en #{', #'.join(sin_plataforma)} (va en la descripción; verificar en 2 fuentes).")
    if notas != sorted(notas):
        errores.append("Las notas deben ir de menor a mayor (la mejor en el #1).")

    for it in imgs:
        ruta = carpeta / it.get("fondo", "")
        if not it.get("fondo") or not ruta.exists():
            errores.append(f"Falta el fondo {it.get('fondo', '(sin ruta)')}.")

    # Revisión visual de los fondos: obligatoria antes de componer.
    from revisar_fondos import estado
    aprob, rech, pend = estado(carpeta)
    if rech:
        errores.append(f"Fondos rechazados en la revisión visual: {', '.join(r[:2] for r in rech)}.")
    if pend:
        errores.append(f"Fondos sin revisión visual: {', '.join(p[:2] for p in pend)} (revisar_fondos.py --aprobar).")

    if prompts is None:
        avisos.append("No hay prompts.json: los fondos no se pueden regenerar con su estilo.")
    else:
        por_archivo = {x["archivo"]: x for x in prompts["imagenes"]}
        est_portada = por_archivo.get(Path(portada.get("fondo", "")).name, {}).get("estilo", "")
        if len(est_portada) < 60:
            errores.append("La portada no tiene estilo propio en prompts.json: escríbelo según el tema del carrusel.")
        elif any(g in est_portada for g in GENERICO):
            avisos.append("La portada usa la paleta genérica del canal: confirma que el color salga del tema.")
        usados = {}
        for p in peliculas:
            archivo = Path(p.get("fondo", "")).name
            est = por_archivo.get(archivo, {}).get("estilo", "")
            if len(est) < 60:
                errores.append(f"{archivo} ({p.get('titulo')}): falta el estilo propio de la película en prompts.json.")
            if any(g in est for g in GENERICO):
                errores.append(f"{archivo} ({p.get('titulo')}): usa la paleta genérica del canal; el color debe salir de la película.")
            if est:
                usados.setdefault(est, []).append(p.get("titulo"))
        for est, titulos in usados.items():
            if len(titulos) > 1:
                errores.append(f"Estilo repetido en {', '.join(titulos)}: cada película debe tener el suyo.")

    salida = carpeta / "salida"
    if salida.exists():
        from PIL import Image
        for it in imgs:
            png = salida / Path(it.get("fondo", "x")).name
            if png.exists() and Image.open(png).size != (1080, 1920):
                errores.append(f"{png.name} no mide 1080 x 1920.")
    fondos = carpeta / "fondos"
    if fondos.exists():
        sin_ocr = False
        for it in imgs:
            ruta = carpeta / it.get("fondo", "")
            if not ruta.exists():
                continue
            palabras = letras(ruta)
            if palabras is None:
                sin_ocr = True
            elif palabras:
                errores.append(f"{ruta.name}: se detectan letras ({', '.join(palabras[:5])}). Los fondos no llevan texto.")
        if sin_ocr:
            avisos.append("tesseract no instalado: no se revisaron letras en los fondos. Revisar a ojo.")

    for e in errores:
        print("❌", e)
    for a in avisos:
        print("⚠️ ", a)
    print("\nResultado:", "NO APTO" if errores else ("APTO con avisos" if avisos else "APTO"))
    sys.exit(1 if errores else 0)


if __name__ == "__main__":
    main()
