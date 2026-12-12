#!/usr/bin/env python3
"""ganchos.py - elige el gancho que más puntúa con hookscore.py (skill yt-script).

hookscore.py solo lee inglés: con frases en español casi todo empata. Por eso cada gancho
va con su traducción fiel al inglés, y el orden sale del puntaje de esa traducción.
Si hay empate, desempata el puntaje de la frase en español.

    python3 ganchos.py ganchos.txt            # una línea por gancho: español | english
    python3 ganchos.py --json ganchos.txt     # salida para guardar en evaluacion.md

Imprime el ranking completo y, al final, el ganador (el único que se usa).

Tres formas de apertura (pedido del usuario, 12-12-2026), por prioridad:
  1. «cifra»: la cifra o la regla en las 3 primeras palabras («125 años encerrado con extraños…»). +10 puntos.
  2. «imagina»: «Imagina que…», la insignia del canal. +4 puntos.
  3. «pregunta»: una pregunta-gancho «¿…?». Sin bonificación.
Los 5 ganchos traen al menos 3 de la forma 1 y uno de cada forma 2 y 3, para tener una gama amplia.
"""
import json, os, sys

YT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "yt-script")
sys.path.insert(0, os.path.abspath(YT))
from hookscore import score, band  # noqa: E402


BONO = {"cifra": 10, "imagina": 4, "pregunta": 0}


def forma(es):
    t = es.strip().lower()
    if t.startswith("imagina que"):
        return "imagina"
    if t.startswith("¿"):
        return "pregunta"
    return "cifra"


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
        fm = forma(es)
        salida.append({"gancho": es, "ingles": en, "forma": fm, "puntaje": veredicto + BONO[fm],
                       "puntaje_base": veredicto, "banda": band(veredicto), "formula": formula,
                       "puntaje_es": veredicto_es, "propiedades": partes})
    salida.sort(key=lambda r: (-r["puntaje"], -r["puntaje_es"]))
    formas = [r["forma"] for r in salida]
    falta = []
    if formas.count("cifra") < 3:
        falta.append("al menos 3 ganchos de la forma 1 (cifra o regla primero)")
    for f, nombre in (("imagina", "«Imagina que…»"), ("pregunta", "pregunta-gancho «¿…?»")):
        if f not in formas:
            falta.append(f"uno con {nombre}")
    if falta:
        sys.exit("faltan formas de apertura: " + "; ".join(falta))
    if como_json:
        print(json.dumps({"ganador": salida[0], "ranking": salida}, ensure_ascii=False, indent=1))
        return
    for i, r in enumerate(salida, 1):
        print(f"{i}. {r['puntaje']:3d} {r['forma']:<8} {r['banda']:<8} {r['formula']:<20} {r['gancho']}")
    g = salida[0]
    print(f"\nGANADOR ({g['puntaje']}, forma {g['forma']}, {g['banda']}, {g['formula']}): {g['gancho']}")


if __name__ == "__main__":
    main()
