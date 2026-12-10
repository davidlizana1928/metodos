#!/usr/bin/env python3
"""Registro de la revisión visual de cada fondo, antes de componer el texto.

Uso:
  python3 revisar_fondos.py CARPETA                       # estado actual
  python3 revisar_fondos.py CARPETA --aprobar 01,02,05    # marca como aprobadas
  python3 revisar_fondos.py CARPETA --rechazar 08 --nota "cabeza cortada"
  python3 revisar_fondos.py CARPETA --pendientes          # solo lista lo que falta

Guarda CARPETA/revision_fondos.json. Una imagen rechazada o sin revisar bloquea
componer_carrusel.py, salvo que se use --sin-revision.

Qué revisar al ver cada fondo (no hay detector automático):
- Personas con cabeza, manos y cuerpo completos, y bien proporcionadas.
- Objetos con forma coherente, sin partes cortadas ni fusionadas.
- Sin letras, logos, emblemas ni personajes reconocibles.
- Zona central (30 % a 55 % del alto) calma, sin detalles que compitan con el texto.
- El estilo corresponde a la película del prompt.
"""
import json
import sys
from pathlib import Path

ARCHIVO = "revision_fondos.json"


def cargar(carpeta):
    ruta = carpeta / ARCHIVO
    if ruta.exists():
        return json.loads(ruta.read_text(encoding="utf-8"))
    return {}


def guardar(carpeta, datos):
    (carpeta / ARCHIVO).write_text(json.dumps(datos, ensure_ascii=False, indent=2), encoding="utf-8")


def fondos_esperados(carpeta):
    fondos = carpeta / "fondos"
    return sorted(p.name for p in fondos.glob("*.png")) if fondos.exists() else []


def lista(valor):
    return {s.strip().zfill(2) + ".png" for s in valor.split(",") if s.strip()}


def estado(carpeta):
    """Devuelve (aprobados, rechazados, pendientes) como listas de nombres de archivo."""
    datos = cargar(carpeta)
    aprobados, rechazados, pendientes = [], [], []
    for nombre in fondos_esperados(carpeta):
        r = datos.get(nombre)
        if r is None:
            pendientes.append(nombre)
        elif r.get("aprobado"):
            aprobados.append(nombre)
        else:
            rechazados.append(nombre)
    return aprobados, rechazados, pendientes


def main():
    args = sys.argv[1:]
    if not args:
        raise SystemExit(__doc__)
    carpeta = Path(args[0])
    datos = cargar(carpeta)

    if "--aprobar" in args:
        for n in lista(args[args.index("--aprobar") + 1]):
            datos[n] = {"aprobado": True, "nota": ""}
    if "--rechazar" in args:
        nota = args[args.index("--nota") + 1] if "--nota" in args else "sin nota"
        for n in lista(args[args.index("--rechazar") + 1]):
            datos[n] = {"aprobado": False, "nota": nota}
    if any(f in args for f in ("--aprobar", "--rechazar")):
        guardar(carpeta, datos)

    aprobados, rechazados, pendientes = estado(carpeta)
    if "--pendientes" in args:
        print(",".join(p[:2] for p in pendientes))
        return
    print(f"✅ Aprobados ({len(aprobados)}): {', '.join(p[:2] for p in aprobados) or '-'}")
    for n in rechazados:
        print(f"❌ Rechazado {n[:2]}: {datos[n].get('nota', '')}")
    print(f"⏳ Pendientes ({len(pendientes)}): {', '.join(p[:2] for p in pendientes) or '-'}")
    if not rechazados and not pendientes and fondos_esperados(carpeta):
        print("\nListo para componer.")
    else:
        print("\nNo componer todavía: falta revisar o hay fondos rechazados.")


if __name__ == "__main__":
    main()
