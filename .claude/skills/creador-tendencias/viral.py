#!/usr/bin/env python3
"""viral.py - arma la lista para yt-viral (swipe.py) con listados públicos de YouTube.

    python3 viral.py salida.json             # lista para swipe.py
    python3 viral.py --descubrir             # solo muestra los canales que encuentran las búsquedas

1. Canales = los fijos de `videos tiktok/tendencias/canales.txt` + los que descubren las
   búsquedas de `tendencias/busquedas.txt` (los que más aparecen).
2. De cada canal lee sus últimos videos y Shorts (solo listados públicos, sin sesión).
3. Escribe la lista con el formato de swipe.py: channel, title, views, url, duration.

Formato de busquedas.txt (una por línea; # = comentario):
    movie recap, this week                 filtros tras comas: short, long, 4k, hd,
    allintitle:"movie recap", this week    today, this week, this month, this year
`allintitle:"frase"` busca la frase y deja solo resultados con todas sus palabras en el título.
"""
import base64, json, os, re, subprocess, sys, urllib.parse

RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
TEND = os.path.join(RAIZ, "videos tiktok", "tendencias")
POR_BUSQUEDA, MAX_DESCUBIERTOS, POR_CANAL = 20, 10, 12
# filtros de búsqueda de YouTube (parámetro sp): campo protobuf -> valor
FILTROS = {"today": (1, 2), "this week": (1, 3), "this month": (1, 4), "this year": (1, 5),
           "short": (3, 1), "long": (3, 2), "hd": (4, 1), "4k": (14, 1)}


def ytdlp(url, n):
    try:
        r = subprocess.run(["yt-dlp", "--flat-playlist", "-J", "--playlist-end", str(n), url],
                           capture_output=True, text=True, timeout=180)
    except subprocess.TimeoutExpired:
        r = None
    if not r or r.returncode:
        print(f"aviso: yt-dlp no pudo leer {url}", file=sys.stderr)
        return []
    return json.loads(r.stdout).get("entries") or []


def lineas(nombre):
    p = os.path.join(TEND, nombre)
    if not os.path.exists(p):
        return []
    out = []
    for l in open(p, encoding="utf-8"):
        l = l.split("  #")[0].strip()
        if l and not l.startswith("#"):
            out.append(l)
    return out


def busqueda(linea):
    """'texto, filtro, filtro' -> (url de resultados, palabras obligatorias en el título)."""
    partes = [p.strip() for p in linea.split(",")]
    texto, filtros = partes[0], [p.lower() for p in partes[1:] if p]
    obligatorias = []
    m = re.match(r'allintitle:\s*"?([^"]+)"?', texto, re.I)
    if m:
        texto = m.group(1).strip()
        obligatorias = texto.lower().split()
    campos = sorted(FILTROS[f] for f in filtros if f in FILTROS)
    url = "https://www.youtube.com/results?search_query=" + urllib.parse.quote(texto)
    if campos:
        interno = b"".join(bytes([c << 3, v]) for c, v in campos)
        sp = base64.b64encode(bytes([0x12, len(interno)]) + interno).decode()
        url += "&sp=" + urllib.parse.quote(sp)
    return url, obligatorias


def descubrir():
    vistos, nombres = {}, {}
    for linea in lineas("busquedas.txt"):
        url, obligatorias = busqueda(linea)
        for e in ytdlp(url, POR_BUSQUEDA):
            titulo = (e.get("title") or "").lower()
            if obligatorias and not all(p in titulo for p in obligatorias):
                continue
            c = e.get("channel_url") or (f"https://www.youtube.com/channel/{e['channel_id']}" if e.get("channel_id") else None)
            if c:
                vistos[c] = vistos.get(c, 0) + 1
                nombres[c] = e.get("channel") or e.get("uploader") or c
    orden = sorted(vistos, key=lambda c: -vistos[c])[:MAX_DESCUBIERTOS]
    return [(c, nombres[c], vistos[c]) for c in orden]


def main():
    args = sys.argv[1:]
    if args == ["--descubrir"]:
        for c, n, k in descubrir():
            print(f"{c}  # {n} ({k} apariciones)")
        return
    if len(args) != 1:
        print(__doc__)
        sys.exit(1)
    canales = list(dict.fromkeys(lineas("canales.txt") + [c for c, _, _ in descubrir()]))
    lista = []
    for c in canales:
        for pestaña in ("videos", "shorts"):
            for e in ytdlp(c.rstrip("/") + "/" + pestaña, POR_CANAL):
                if e.get("view_count") is None or not e.get("title"):
                    continue
                lista.append({"channel": e.get("channel") or e.get("uploader") or c,
                              "title": e["title"], "views": e["view_count"],
                              "url": e.get("url") or "", "duration": e.get("duration") or 0})
    json.dump(lista, open(args[0], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(lista)} videos de {len({v['channel'] for v in lista})} canales -> {args[0]}")


if __name__ == "__main__":
    main()
