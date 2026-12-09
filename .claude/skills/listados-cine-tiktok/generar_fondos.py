#!/usr/bin/env python3
"""Genera los 12 fondos del carrusel con Gemini en una sola ejecución.

Uso:
  python3 generar_fondos.py prompts.json fondos/ [--solo 03,07] [--rehacer]

prompts.json:
{
  "estilo": "Moody painterly digital matte painting ... (bloque común)",
  "imagenes": [
    {"archivo": "01.png", "escena": "Interior of an old movie theater ..."},
    ...
  ]
}

- La primera imagen (portada) se genera sola y después se usa como
  referencia de estilo para las otras 11, así todo el carrusel conserva
  paleta, pincelada y bruma.
- Formato 9:16. El texto lo pone después componer_carrusel.py.
- Clave: el proxy del entorno agrega la clave guardada como secreto de red
  (host generativelanguage.googleapis.com, encabezado x-goog-api-key).
  Fuera de la nube, exporta GEMINI_API_KEY.
- Modelo: GEMINI_IMAGE_MODEL (por defecto prueba la lista MODELOS en orden).
"""
import base64
import json
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

API = "https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent"
MODELOS = [m for m in [os.environ.get("GEMINI_IMAGE_MODEL")] if m] + [
    "gemini-3-pro-image-preview",
    "gemini-3.1-flash-image-preview",
    "gemini-2.5-flash-image",
]
CLAVE = os.environ.get("GEMINI_API_KEY", "proxy-inyecta-la-clave")
REGLAS = (
    " The band from 30% to 55% of the image height is calm and hazy with no important detail,"
    " reserved for text added later. Main subject in the lower third."
    " No text, no letters, no logos, no watermarks, no recognizable actors or famous characters,"
    " no weapons pointed at people, no blood. Vertical 9:16."
)


def llamar(modelo, partes):
    cuerpo = {
        "contents": [{"role": "user", "parts": partes}],
        "generationConfig": {
            "responseModalities": ["IMAGE"],
            "imageConfig": {"aspectRatio": "9:16"},
        },
    }
    req = urllib.request.Request(
        API.format(m=modelo),
        data=json.dumps(cuerpo).encode(),
        headers={"Content-Type": "application/json", "x-goog-api-key": CLAVE},
    )
    with urllib.request.urlopen(req, timeout=180) as r:
        datos = json.load(r)
    for cand in datos.get("candidates", []):
        for p in cand.get("content", {}).get("parts", []):
            if "inlineData" in p:
                return base64.b64decode(p["inlineData"]["data"])
    raise RuntimeError("sin imagen en la respuesta: " + json.dumps(datos)[:400])


def generar(partes):
    """Prueba los modelos en orden; devuelve (bytes, modelo)."""
    ultimo = None
    for m in MODELOS:
        for intento in range(3):
            try:
                return llamar(m, partes), m
            except urllib.error.HTTPError as e:
                msg = e.read().decode()[:300]
                ultimo = f"{m}: HTTP {e.code} {msg}"
                if e.code == 404:      # modelo no existe: siguiente
                    break
                if e.code in (429, 500, 503):
                    time.sleep(10 * (intento + 1))
                    continue
                raise SystemExit(ultimo)   # 400/401/403: clave o facturación
            except RuntimeError as e:
                ultimo = f"{m}: {e}"
                time.sleep(3)
    raise SystemExit("No se pudo generar: " + str(ultimo))


def main():
    cfg = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    salida = Path(sys.argv[2])
    salida.mkdir(parents=True, exist_ok=True)
    solo = None
    if "--solo" in sys.argv:
        solo = {s.zfill(2) for s in sys.argv[sys.argv.index("--solo") + 1].split(",")}
    rehacer = "--rehacer" in sys.argv

    imgs = cfg["imagenes"]
    portada = salida / imgs[0]["archivo"]
    for i, it in enumerate(imgs):
        destino = salida / it["archivo"]
        clave = Path(it["archivo"]).stem.zfill(2)
        if solo and clave not in solo:
            continue
        if destino.exists() and not rehacer and not solo:
            print("ya existe", destino)
            continue
        texto = cfg["estilo"] + " Scene: " + it["escena"] + REGLAS
        partes = []
        if i > 0 and portada.exists():
            partes.append({"inlineData": {"mimeType": "image/png",
                                          "data": base64.b64encode(portada.read_bytes()).decode()}})
            texto = ("Use the attached image only as the style reference: match its painting technique,"
                     " teal-green haze, mustard and crimson accents and lighting. Do not copy its content. "
                     + texto)
        partes.append({"text": texto})
        datos, modelo = generar(partes)
        destino.write_bytes(datos)
        print(f"{destino}  ({modelo})")


if __name__ == "__main__":
    main()
