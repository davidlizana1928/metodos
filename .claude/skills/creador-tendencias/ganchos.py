#!/usr/bin/env python3
"""ganchos.py - elige el gancho que más puntúa con hookscore.py (skill yt-script).

hookscore.py solo lee inglés: con frases en español casi todo empata. Por eso cada gancho
va con su traducción fiel al inglés, y el orden sale del puntaje de esa traducción.
Si hay empate, desempata el puntaje de la frase en español.

    python3 ganchos.py ganchos.txt            # una línea por gancho: español | english
    python3 ganchos.py --json ganchos.txt     # salida para guardar en evaluacion.md

Imprime el ranking completo y, al final, el ganador (el único que se usa).
"""
import json, os, sys

YT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "yt-script")
sys.path.insert(0, os.path.abspath(YT))
from hookscore import score, band  # noqa: E402


def leer(ruta):
    filas = []
    for n, linea in enumerate(open(ruta, encoding="utf-8").read().splitlines(), 1):
        if not linea.strip():
            continue
        if "|" not in linea:
            sys.exit(f"línea {n}: falta «|» entre el gancho en español y su traducción")
        es, en = (p.strip() for p in linea.split("|", 1))
        filas.append((es, en))
    if not filas:
        sys.exit("no hay ganchos en el archivo")
    return filas


def main():
    args = sys.argv[1:]
    como_json = "--json" in args
    args = [a for a in args if a != "--json"]
    if not args or not os.path.exists(args[0]):
        print(__doc__)
        sys.exit(1)
    salida = []
    for es, en in leer(args[0]):
        partes, veredicto, formula, _ = score(en)
        _, veredicto_es, _, _ = score(es)
        salida.append({"gancho": es, "ingles": en, "puntaje": veredicto,
                       "banda": band(veredicto), "formula": formula,
                       "puntaje_es": veredicto_es, "propiedades": partes})
    salida.sort(key=lambda r: (-r["puntaje"], -r["puntaje_es"]))
    if como_json:
        print(json.dumps({"ganador": salida[0], "ranking": salida}, ensure_ascii=False, indent=1))
        return
    for i, r in enumerate(salida, 1):
        print(f"{i}. {r['puntaje']:3d} {r['banda']:<8} {r['formula']:<20} {r['gancho']}")
    g = salida[0]
    print(f"\nGANADOR ({g['puntaje']}, {g['banda']}, {g['formula']}): {g['gancho']}")


if __name__ == "__main__":
    main()
