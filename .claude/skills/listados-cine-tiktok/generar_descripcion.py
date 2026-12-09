#!/usr/bin/env python3
"""Genera titulo.txt, descripcion.txt y comentario.txt desde carrusel.json.

Uso: python3 generar_descripcion.py "videos tiktok/instrucciones/AAAA-MM-DD-listado-tema"

Así el orden y los títulos de la descripción coinciden siempre con las imágenes.
"""
import json
import sys
from pathlib import Path

carpeta = Path(sys.argv[1])
cfg = json.loads((carpeta / "carrusel.json").read_text(encoding="utf-8"))
peliculas = [it for it in cfg["imagenes"] if "posicion" in it]    # ya vienen de #10 a #1

lineas = [cfg["gancho_descripcion"], ""]
for p in peliculas:
    extra = f" · {p['plataforma']}" if p.get("plataforma") else ""
    lineas.append(f"#{p['posicion']} {p['titulo']} ({p['anio']}){extra}")
lineas += ["", cfg.get("cierre_descripcion", "Guárdalo para tu próximo maratón."),
           "Contenido hecho con IA.", " ".join(cfg["hashtags"])]

(carpeta / "titulo.txt").write_text(cfg["titulo_carrusel"] + "\n", encoding="utf-8")
(carpeta / "descripcion.txt").write_text("\n".join(lineas) + "\n", encoding="utf-8")
(carpeta / "comentario.txt").write_text(cfg["comentario_fijado"] + "\n", encoding="utf-8")
for f in ("titulo.txt", "descripcion.txt", "comentario.txt"):
    print(carpeta / f)
