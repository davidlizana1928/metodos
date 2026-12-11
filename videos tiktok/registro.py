#!/usr/bin/env python3
"""Registro anti-repetición de películas (videos tiktok/peliculas-usadas.txt).

Uso:
  python3 -I "videos tiktok/registro.py" elegir "Título Chile | Título original | Año" ...
      Descarta las usadas (o de la misma saga) y sortea una al azar. Exit 1 si no queda ninguna.
  python3 -I "videos tiktok/registro.py" libre "Título Chile" ["Título original"]
      LIBRE (exit 0) o USADA (exit 1) con la línea que coincide.
  python3 -I "videos tiktok/registro.py" reservar "Título Chile | Título original | Año" "AAAA-MM-DD HH:MM" [--rehacer]
      Agrega la película con estado «reservada». Exit 1 si ya estaba usada.
      Con --rehacer (solo si el usuario lo pide: versión nueva de una película ya hecha) no revisa repetidas
      y la marca «rehecha».
  python3 -I "videos tiktok/registro.py" estado "Título Chile" "video ok 2026-12-04 07:37"
      Cambia el estado de esa película.
"""
import random
import re
import sys
import unicodedata
from difflib import SequenceMatcher
from pathlib import Path

BASE = Path(__file__).resolve().parent
REG = BASE / "peliculas-usadas.txt"
CARPETAS = (BASE / "instrucciones", BASE / "exportables")  # videos ya hechos, aunque falte la línea en el registro
ARTICULOS = {"el", "la", "los", "las", "lo", "un", "una", "the", "a", "an"}
ROMANOS = {"ii", "iii", "iv", "v", "vi"}


def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    pal = re.sub(r"[^a-z0-9]+", " ", s).split()
    while pal and pal[0] in ARTICULOS:
        pal = pal[1:]
    while len(pal) > 1 and (pal[-1].isdigit() or pal[-1] in ROMANOS):
        pal = pal[:-1]
    return " ".join(pal)


def claves(nombres):
    """Título completo y título principal (antes de ':'), normalizados."""
    out = set()
    for n in nombres:
        n = n.strip()
        if not n or n == "-":
            continue
        for k in (norm(n), norm(re.split(r"[:–—]", n)[0])):
            if k:
                out.add(k)
    return out


def partir(linea):
    campos = [c.strip() for c in linea.split("|")]
    while len(campos) < 4:
        campos.append("-")
    nombres = campos[0].split("/") + campos[1].split("/")
    return campos, nombres


def registro():
    if not REG.exists():
        sys.exit(f"no existe {REG}")
    filas = []
    for l in REG.read_text(encoding="utf-8").splitlines():
        if l.strip() and not l.lstrip().startswith("#"):
            filas.append((l, claves(partir(l)[1])))
    return filas


def parecidas(a, b):
    """Mismo título con un error de tipeo (≥ 8 letras y 90 % de parecido)."""
    if min(len(a), len(b)) < 8:
        return False
    return SequenceMatcher(None, a, b).ratio() >= 0.9


def hechas():
    """Carpetas y archivos de videos ya hechos: «2026-12-04-coco» -> «coco»."""
    out = []
    for c in CARPETAS:
        if c.exists():
            for x in c.iterdir():
                n = re.sub(r"^\d{4}-\d{2}-\d{2}-", "", x.stem).replace("-", " ")
                if n and not n.startswith("."):
                    out.append((f"{c.name}/{x.name}", claves([n])))
    return out


def buscar(nombres):
    k = claves(nombres)
    for linea, kk in registro() + hechas():
        if k & kk or any(parecidas(x, y) for x in k for y in kk):
            return linea
    return None


def main(a):
    if len(a) < 2:
        sys.exit(__doc__)
    cmd = a[0]
    if cmd == "libre":
        hit = buscar(a[1:3])
        print(f"USADA: {hit}" if hit else "LIBRE")
        return 1 if hit else 0
    if cmd == "elegir":
        libres = []
        for c in a[1:]:
            hit = buscar(partir(c)[1])
            print(f"  descartada: {c}  ←  {hit}" if hit else f"  libre: {c}")
            if not hit:
                libres.append(c)
        if not libres:
            print("NINGUNA LIBRE: arma candidatas nuevas")
            return 1
        print(f"ELEGIDA: {random.SystemRandom().choice(libres)}")
        return 0
    if cmd == "reservar":
        rehacer = "--rehacer" in a
        a = [x for x in a if x != "--rehacer"]
        campos, nombres = partir(a[1])
        hit = buscar(nombres)
        if hit and not rehacer:
            print(f"USADA: {hit}")
            return 1
        hora = a[2] if len(a) > 2 else "-"
        marca = "rehecha" if rehacer else "reservada"
        linea = " | ".join(campos[:3] + [f"{marca} {hora}"])
        with REG.open("a", encoding="utf-8") as f:
            f.write(linea + "\n")
        print(f"RESERVADA: {linea}")
        return 0
    if cmd == "estado":
        if len(a) < 3:
            sys.exit(__doc__)
        k = claves(a[1].split("/"))
        lineas = REG.read_text(encoding="utf-8").splitlines()
        for i in reversed(range(len(lineas))):  # la reserva más reciente (una remake va después de la original)
            l = lineas[i]
            kk = claves(partir(l)[1]) if l.strip() and not l.lstrip().startswith("#") else set()
            if k & kk or any(parecidas(x, y) for x in k for y in kk):
                campos, _ = partir(l)
                lineas[i] = " | ".join(campos[:3] + [a[2]])
                REG.write_text("\n".join(lineas) + "\n", encoding="utf-8")
                print(f"ESTADO: {lineas[i]}")
                return 0
        print("NO ENCONTRADA")
        return 1
    sys.exit(__doc__)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
