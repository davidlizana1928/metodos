#!/usr/bin/env python3
"""Referencias del usuario (videos tiktok/referencias/): qué falta revisar.

Uso: python3 -I .claude/skills/creador-tendencias/referencias.py
Lista los videos o imágenes sin entrada en GUSTOS.md y las entradas con «pendiente».
Exit 0 siempre: es un aviso para la entrega, nunca detiene la producción.
"""
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[3] / "videos tiktok" / "referencias"
MEDIOS = {".mp4", ".mov", ".webm", ".jpg", ".jpeg", ".png", ".gif", ".pdf"}


def main():
    if not RAIZ.exists():
        print("sin carpeta de referencias")
        return 0
    gustos = (RAIZ / "GUSTOS.md").read_text(encoding="utf-8") if (RAIZ / "GUSTOS.md").exists() else ""
    entradas = re.split(r"\n(?=## )", gustos)
    sin_entrada, pendientes = [], []
    for f in sorted(RAIZ.iterdir()):
        if f.suffix.lower() not in MEDIOS:
            continue
        m = re.search(r"ref\d+", f.stem)
        clave = m.group(0) if m else f.stem
        bloque = next((e for e in entradas if e.startswith("## ") and (clave in e.splitlines()[0] or f.name in e.splitlines()[0])), None)
        if bloque is None:
            sin_entrada.append(f.name)
        elif re.search(r"Te gusta:\s*\**pendiente", bloque, re.I):
            pendientes.append(f.name)
    for x in sin_entrada:
        print(f"NUEVA: {x} (sin entrada en GUSTOS.md)")
    for x in pendientes:
        print(f"PENDIENTE: {x} (falta saber qué te gusta)")
    if not sin_entrada and not pendientes:
        print("referencias al día")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
