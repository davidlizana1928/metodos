#!/usr/bin/env python3
"""viral.py - arma la lista para yt-viral (swipe.py) con listados públicos de YouTube.

    python3 viral.py salida.json

1. Canales: los de `videos tiktok/tendencias/canales.txt` (una URL por línea). Si no hay,
   los descubre con búsquedas de YouTube: las de `tendencias/busquedas.txt` o, si falta,
   las de BUSQUEDAS de abajo.
2. De cada canal lee sus últimos videos y Shorts (solo listados públicos, sin sesión).
3. Escribe la lista con el formato de swipe.py: channel, title, views, url, duration.
"""
import json, os, subprocess, sys

RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
TEND = os.path.join(RAIZ, "videos tiktok", "tendencias")
BUSQUEDAS = ["reseña película sin spoilers", "película recomendada shorts",
             "serie recomendada sin spoilers", "qué película ver hoy"]
POR_BUSQUEDA, MAX_CANALES, POR_CANAL = 15, 8, 12


def ytdlp(url, n):
    r = subprocess.run(["yt-dlp", "--flat-playlist", "-J", "--playlist-end", str(n), url],
                       capture_output=True, text=True, timeout=180)
    if r.returncode:
        print(f"aviso: yt-dlp no pudo leer {url}", file=sys.stderr)
        return []
    return json.loads(r.stdout).get("entries") or []


def lineas(nombre):
    p = os.path.join(TEND, nombre)
    if not os.path.exists(p):
        return []
    return [l.strip() for l in open(p, encoding="utf-8") if l.strip() and not l.startswith("#")]


def canales():
    fijos = lineas("canales.txt")
    if fijos:
        return fijos
    vistos = {}
    for q in lineas("busquedas.txt") or BUSQUEDAS:
        for e in ytdlp(f"ytsearch{POR_BUSQUEDA}:{q}", POR_BUSQUEDA):
            url = e.get("channel_url") or (f"https://www.youtube.com/channel/{e['channel_id']}" if e.get("channel_id") else None)
            if url:
                vistos[url] = vistos.get(url, 0) + 1
    return [u for u, _ in sorted(vistos.items(), key=lambda x: -x[1])[:MAX_CANALES]]


def main():
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(1)
    lista = []
    for c in canales():
        for pestaña in ("videos", "shorts"):
            for e in ytdlp(c.rstrip("/") + "/" + pestaña, POR_CANAL):
                if e.get("view_count") is None or not e.get("title"):
                    continue
                lista.append({"channel": e.get("channel") or e.get("uploader") or c,
                              "title": e["title"], "views": e["view_count"],
                              "url": e.get("url") or "", "duration": e.get("duration") or 0})
    json.dump(lista, open(sys.argv[1], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(lista)} videos de {len({v['channel'] for v in lista})} canales -> {sys.argv[1]}")


if __name__ == "__main__":
    main()
