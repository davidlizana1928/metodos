#!/usr/bin/env python3
"""Genera los 12 fondos del carrusel en una sola ejecución (gratis con Cloudflare).

Uso:
  python3 generar_fondos.py prompts.json fondos/ [--motor cloudflare|gemini] [--solo 03,07] [--rehacer]

Motores:
- cloudflare (por defecto, gratis): Workers AI, modelo FLUX.2 klein 4B.
  Cuenta gratis de Cloudflare: 10.000 neuronas al día (~300 por imagen, sobra para 12).
  Token: secreto de red del entorno (host api.cloudflare.com, Authorization: Bearer).
  ID de cuenta: variable CF_ACCOUNT_ID o archivo cloudflare_account_id junto a este script.
- gemini (pago por imagen): ver más abajo.

prompts.json:
{
  "imagenes": [
    {"archivo": "01.png", "estilo": "look del canal (sala de cine)", "escena": "Interior of an old movie theater ..."},
    {"archivo": "02.png", "estilo": "look propio de ESA película: técnica, paleta, luz, época", "escena": "..."},
    ...
  ]
}

- Cada imagen usa su propio "estilo" (el de su película). Si una imagen no
  lo trae, usa el "estilo" general del archivo. Con --referencia, la portada
  se usa como referencia de estilo (solo para series que deban verse iguales,
  como portada y cierre).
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


CF_MODELO = os.environ.get("CF_IMAGE_MODEL", "@cf/black-forest-labs/flux-2-klein-4b")
CF_TAMANOS = [(1088, 1920), (768, 1344)]


def cuenta_cf():
    c = os.environ.get("CF_ACCOUNT_ID")
    f = Path(__file__).resolve().parent / "cloudflare_account_id"
    if not c and f.exists():
        c = f.read_text().strip()
    if not c:
        raise SystemExit("Falta el ID de cuenta de Cloudflare (CF_ACCOUNT_ID o archivo cloudflare_account_id).")
    return c


def multipart(campos):
    limite = "----carrusel" + base64.b16encode(os.urandom(8)).decode()
    cuerpo = b""
    for nombre, valor in campos:
        cuerpo += f"--{limite}\r\n".encode()
        if isinstance(valor, bytes):
            cuerpo += (f'Content-Disposition: form-data; name="{nombre}"; filename="{nombre}.png"\r\n'
                       "Content-Type: image/png\r\n\r\n").encode() + valor + b"\r\n"
        else:
            cuerpo += f'Content-Disposition: form-data; name="{nombre}"\r\n\r\n{valor}\r\n'.encode()
    cuerpo += f"--{limite}--\r\n".encode()
    return cuerpo, f"multipart/form-data; boundary={limite}"


def referencia_512(ruta):
    """La referencia de FLUX.2 en Cloudflare debe medir 512x512 o menos."""
    from io import BytesIO
    from PIL import Image
    im = Image.open(ruta).convert("RGB")
    im.thumbnail((512, 512))
    b = BytesIO()
    im.save(b, "PNG")
    return b.getvalue()


def generar_cf(texto, ref):
    url = f"https://api.cloudflare.com/client/v4/accounts/{cuenta_cf()}/ai/run/{CF_MODELO}"
    ultimo = None
    for w, h in CF_TAMANOS:
        for intento in range(3):
            campos = [("prompt", texto), ("width", str(w)), ("height", str(h))]
            if ref:
                campos.append(("input_image_0", ref))
            cuerpo, tipo = multipart(campos)
            req = urllib.request.Request(url, data=cuerpo, headers={
                "Content-Type": tipo,
                "Authorization": "Bearer " + os.environ.get("CF_API_TOKEN", "proxy-inyecta-el-token")})
            try:
                with urllib.request.urlopen(req, timeout=180) as r:
                    datos = json.load(r)
                return base64.b64decode(datos["result"]["image"]), f"{CF_MODELO} {w}x{h}"
            except urllib.error.HTTPError as e:
                ultimo = f"HTTP {e.code} {e.read().decode()[:300]}"
                if e.code in (401, 403):
                    raise SystemExit("Cloudflare rechazó el token: " + ultimo)
                if e.code == 429:
                    raise SystemExit("Se acabó el cupo gratis de hoy (se renueva a las 00:00 UTC): " + ultimo)
                if e.code >= 500:
                    time.sleep(8 * (intento + 1))
                    continue
                break   # 400: probar el siguiente tamaño
    raise SystemExit("Cloudflare no generó la imagen: " + str(ultimo))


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
    ref_global = "--referencia" in sys.argv

    def usar_ref(i, it):
        return i > 0 and portada.exists() and (ref_global or it.get("referencia_portada", False))

    motor = sys.argv[sys.argv.index("--motor") + 1] if "--motor" in sys.argv else "cloudflare"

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
        texto = it.get("estilo", cfg.get("estilo", "")) + " Scene: " + it["escena"] + REGLAS
        if motor == "cloudflare":
            ref = referencia_512(portada) if usar_ref(i, it) else None
            if ref:
                texto = ("Match the painting style, colors and lighting of the reference image;"
                         " never copy its objects: no movie theater, projector, light beam or cinema screen unless the scene asks for it;"
                         " do not copy its content. " + texto)
            datos, modelo = generar_cf(texto, ref)
            destino.write_bytes(datos)
            print(f"{destino}  ({modelo})")
            continue
        partes = []
        if usar_ref(i, it):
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
