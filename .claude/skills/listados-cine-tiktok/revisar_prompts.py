#!/usr/bin/env python3
"""Revisa las escenas de prompts.json ANTES de gastar cupo en generar.

Uso:
  python3 revisar_prompts.py prompts.json [--solo 08,12]

Qué busca:
- ❌ Escena con personas que no pide explícitamente cuerpo completo y cabeza visible.
  Es el caso de la silueta sobre el techo de Spider-Man: el generador corta la cabeza.
- ⚠️ Personas diminutas, lejanas, de espaldas o desde arriba: riesgo de cabezas cortadas
  o cuerpos deformados.
- ⚠️ Manos, caras o multitudes: riesgo alto de deformación.

Las frases negadas ("no people", "sin personas") no cuentan como personas.
Sale con código 1 si hay ❌, para que generar_fondos.py se detenga.
"""
import json
import re
import sys
from pathlib import Path

PERSONA = re.compile(
    r"\b(person|people|man|men|woman|women|figure|silhouette|traveler|traveller|adult|child|"
    r"children|girl|boy|crowd|rider|character|someone|cloaked|guy|soldier|worker|"
    r"figura|persona|personas|hombre|mujer|silueta|niño|niña|multitud|gente|viajero|adulto)\b",
    re.IGNORECASE,
)
NEGADA = re.compile(
    r"\b(no|not|without|none|sin|ni)\b[^.;,]*", re.IGNORECASE
)
GUARDA = re.compile(
    r"(full body|whole body|head fully visible|head visible|head and shoulders|"
    r"cuerpo completo|cabeza visible|cabeza completa|cuerpo entero)",
    re.IGNORECASE,
)
RIESGO_TAMANO = re.compile(
    r"\b(tiny|small|distant|far|diminutive|minuscule|lone|from behind|seen from behind|"
    r"from above|high above|looking down|pequeñ[oa]s?|diminut[oa]|lejan[oa]s?|de espaldas|"
    r"desde arriba|desde lo alto)\b",
    re.IGNORECASE,
)
RIESGO_DETALLE = re.compile(
    r"\b(hands?|faces?|fingers?|crowd|multitude|manos?|caras?|dedos?|multitud)\b",
    re.IGNORECASE,
)


def revisar_escena(texto):
    """Devuelve (errores, avisos) para una escena en texto."""
    limpio = NEGADA.sub(" ", texto)
    errores, avisos = [], []
    if PERSONA.search(limpio):
        if not GUARDA.search(texto):
            errores.append(
                "Hay personas sin 'cuerpo completo' ni 'cabeza visible'. "
                "Pide la figura en cuerpo completo y cabeza visible, o quítala."
            )
        if RIESGO_TAMANO.search(limpio):
            avisos.append(
                "Persona pequeña, lejana, de espaldas o desde arriba: riesgo de cabeza cortada. "
                "Hazla grande y con la cabeza visible."
            )
    if RIESGO_DETALLE.search(limpio):
        avisos.append("Manos, caras o multitudes: riesgo alto de deformación.")
    return errores, avisos


def main():
    args = sys.argv[1:]
    if not args:
        raise SystemExit(__doc__)
    prompts = Path(args[0])
    solo = set()
    if "--solo" in args:
        solo = {s.zfill(2) for s in args[args.index("--solo") + 1].split(",") if s}
    cfg = json.loads(prompts.read_text(encoding="utf-8"))
    hay_error = False
    for it in cfg["imagenes"]:
        nombre = it["archivo"]
        if solo and Path(nombre).stem.zfill(2) not in solo:
            continue
        errores, avisos = revisar_escena(it.get("escena", ""))
        if not errores and not avisos:
            print(f"✅ {nombre}: sin riesgos de personas o deformación.")
            continue
        for e in errores:
            hay_error = True
            print(f"❌ {nombre}: {e}")
        for a in avisos:
            print(f"⚠️  {nombre}: {a}")
    if hay_error:
        print("\nResultado: NO GENERAR todavía. Corrige las escenas marcadas con ❌.")
        sys.exit(1)
    print("\nResultado: listo para generar (revisa los ⚠️ antes).")


if __name__ == "__main__":
    main()
