#!/usr/bin/env python3
"""Copia a prompts.json el estilo de cada película desde fichas_estilo.json.

Uso: python3 aplicar_fichas.py "videos tiktok/instrucciones/AAAA-MM-DD-listado-tema"

La ficha se busca por el título en Chile de carrusel.json. Si una película no tiene
ficha, el script lo dice y no inventa un estilo.
"""
import json
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
carpeta = Path(sys.argv[1])
cfg = json.loads((carpeta / "carrusel.json").read_text(encoding="utf-8"))
ficha_doc = json.loads((AQUI / "fichas_estilo.json").read_text(encoding="utf-8"))
fichas = ficha_doc["peliculas"]
prompts_f = carpeta / "prompts.json"
prompts = json.loads(prompts_f.read_text(encoding="utf-8"))
por_archivo = {x["archivo"]: x for x in prompts["imagenes"]}

faltan = []
for it in (it for it in cfg["imagenes"] if "posicion" not in it):
    por_archivo[Path(it["fondo"]).name]["estilo"] = ficha_doc["canal"]["estilo"]
for p in (it for it in cfg["imagenes"] if "posicion" in it):
    ficha = fichas.get(p["titulo"])
    if not ficha:
        faltan.append(p["titulo"])
        continue
    por_archivo[Path(p["fondo"]).name]["estilo"] = ficha["estilo"]

prompts_f.write_text(json.dumps(prompts, ensure_ascii=False, indent=2), encoding="utf-8")
print("prompts.json actualizado")
if faltan:
    print("Sin ficha de estilo (crear en fichas_estilo.json):", ", ".join(faltan))
