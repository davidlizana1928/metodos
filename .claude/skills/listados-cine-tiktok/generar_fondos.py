#!/usr/bin/env python3
"""Genera los fondos del carrusel en una sola ejecución (gratis con Cloudflare).

Uso:
  python3 generar_fondos.py prompts.json fondos/ --autorizado [--max N] [--solo 03,07]
      [--rehacer] [--referencia] [--motor cloudflare|gemini]

Reglas:
- --autorizado es obligatorio. Sin él, el script no llama a ningún servicio.
  Úsalo solo cuando la persona usuaria autorice generar en la sesión.
- --max N corta después de N imágenes nuevas, para repartir el cupo gratis del día.
  Cada imagen se guarda al terminar: al volver a ejecutar, salta las que ya existen.
- Cada imagen usa su campo "estilo" (el de su película). Si una imagen no lo trae,
  usa el "estilo" general del archivo.
- Con --referencia, o con "referencia_portada": true en una imagen, la portada se
  pasa como referencia visual. Úsalo solo para series que deban verse iguales.

prompts.json:
{
  "estilo": "respaldo general (opcional)",
  "imagenes": [
    {"archivo": "01.png", "estilo": "look del canal", "escena": "..."},
    {"archivo": "02.png", "estilo": "look propio de la película", "escena": "..."}
  ]
}

Motores:
- cloudflare (por defecto, gratis): Workers AI, FLUX.2 klein 4B.
  Token: secreto de red del entorno (api.cloudflare.com, Bearer).
  ID de cuenta: variable CF_ACCOUNT_ID o archivo cloudflare_account_id junto a este script.
- gemini (pago por imagen): solo si la persona usuaria lo aprueba.
"""
import base64
import json
import os
import sys
import time
import urllib.error
import urllib.request
from io import BytesIO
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
CARPETA_SCRIPT = Path(__file__).resolve().parent


def cuenta_cf():
    c = os.environ.get("CF_ACCOUNT_ID")
    f = CARPETA_SCRIPT / "cloudflare_account_id"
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
                    raise SystemExit("Se acabó el cupo gratis de hoy (se renueva a las 00:00 UTC). "
                                     "Vuelve a ejecutar el mismo comando después: lo que falta se genera.")
                if e.code >= 500:
                    time.sleep(8 * (intento + 1))
                    continue
                break   # 400: probar el siguiente tamaño
    raise SystemExit("Cloudflare no generó la imagen: " + str(ultimo))


def llamar_gemini(modelo, partes):
    cuerpo = {
        "contents": [{"role": "user", "parts": partes}],
        "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": "9:16"}},
    }
    req = urllib.request.Request(
        API.format(m=modelo), data=json.dumps(cuerpo).encode(),
        headers={"Content-Type": "application/json", "x-goog-api-key": CLAVE})
    with urllib.request.urlopen(req, timeout=180) as r:
        datos = json.load(r)
    for cand in datos.get("candidates", []):
        for p in cand.get("content", {}).get("parts", []):
            if "inlineData" in p:
                return base64.b64decode(p["inlineData"]["data"])
    raise RuntimeError("sin imagen en la respuesta: " + json.dumps(datos)[:400])


def generar_gemini(partes):
    ultimo = None
    for m in MODELOS:
        for intento in range(3):
            try:
                return llamar_gemini(m, partes), m
            except urllib.error.HTTPError as e:
                ultimo = f"{m}: HTTP {e.code} {e.read().decode()[:300]}"
                if e.code == 404:
                    break
                if e.code in (429, 500, 503):
                    time.sleep(10 * (intento + 1))
                    continue
                raise SystemExit(ultimo)
            except RuntimeError as e:
                ultimo = f"{m}: {e}"
                time.sleep(3)
    raise SystemExit("No se pudo generar con Gemini: " + str(ultimo))


def main():
    args = sys.argv[1:]
    if len(args) < 2:
        raise SystemExit(__doc__)
    if "--autorizado" not in args:
        raise SystemExit("Falta --autorizado: no se genera nada sin permiso explícito de la persona usuaria.")

    def valor(flag, por_defecto=None):
        return args[args.index(flag) + 1] if flag in args else por_defecto

    prompts, salida = Path(args[0]), Path(args[1])
    motor = valor("--motor", "cloudflare")
    solo = {s.zfill(2) for s in valor("--solo", "").split(",") if s} or None
    maximo = int(valor("--max", "0")) or None
    rehacer = "--rehacer" in args
    ref_global = "--referencia" in args

    cfg = json.loads(prompts.read_text(encoding="utf-8"))
    salida.mkdir(parents=True, exist_ok=True)

    # Revisión de prompts ANTES de gastar cupo: ❌ detiene la generación.
    from revisar_prompts import revisar_escena
    bloqueos = []
    for it in cfg["imagenes"]:
        if solo and Path(it["archivo"]).stem.zfill(2) not in solo:
            continue
        errores, _ = revisar_escena(it.get("escena", ""))
        bloqueos += [f"{it['archivo']}: {e}" for e in errores]
    if bloqueos and "--forzar-prompt" not in args:
        print("❌ Prompts con riesgo. No se genera nada hasta corregirlos:")
        for b in bloqueos:
            print("  -", b)
        raise SystemExit(1)
    portada = salida / cfg["imagenes"][0]["archivo"]
    generadas, pendientes = 0, []

    for i, it in enumerate(cfg["imagenes"]):
        destino = salida / it["archivo"]
        if solo and Path(it["archivo"]).stem.zfill(2) not in solo:
            continue
        if destino.exists() and not rehacer and not solo:
            print("ya existe", destino)
            continue
        if maximo and generadas >= maximo:
            pendientes.append(it["archivo"])
            continue

        # La imagen regenerada vuelve a estar sin revisar.
        registro = salida.parent / "revision_fondos.json"
        if registro.exists():
            datos = json.loads(registro.read_text(encoding="utf-8"))
            if datos.pop(it["archivo"], None) is not None:
                registro.write_text(json.dumps(datos, ensure_ascii=False, indent=2), encoding="utf-8")

        estilo = it.get("estilo", cfg.get("estilo", ""))
        texto = estilo + " Scene: " + it["escena"] + REGLAS
        usa_ref = i > 0 and portada.exists() and (ref_global or it.get("referencia_portada", False))

        if motor == "cloudflare":
            ref = referencia_512(portada) if usa_ref else None
            if ref:
                texto = ("Match the painting style, colors and lighting of the reference image; never copy its"
                         " objects: no movie theater, projector, light beam or cinema screen unless the scene"
                         " asks for it. " + texto)
            datos, modelo = generar_cf(texto, ref)
        else:
            partes = []
            if usa_ref:
                partes.append({"inlineData": {"mimeType": "image/png",
                                              "data": base64.b64encode(portada.read_bytes()).decode()}})
            partes.append({"text": texto})
            datos, modelo = generar_gemini(partes)

        destino.write_bytes(datos)
        generadas += 1
        print(f"{destino}  ({modelo})")

    if pendientes:
        print(f"Cupo de esta corrida agotado. Pendientes ({len(pendientes)}): {', '.join(pendientes)}. "
              "Vuelve a ejecutar el mismo comando cuando haya cupo.")


if __name__ == "__main__":
    main()
