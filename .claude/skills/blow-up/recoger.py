#!/usr/bin/env python3
"""recoger.py - junta la evidencia de UNA publicación para la skill blow-up.

    python3 -I recoger.py <url-o-archivo.mp4> <carpeta-salida> [--canal N]

Deja en la carpeta:
  ficha.json      métricas públicas (vistas, likes, comentarios, compartidos, guardados),
                  tasas por vista, duración, fecha, descripción y hashtags.
  video.mp4       el video (si se pasó una URL y se pudo bajar).
  gancho.jpg      los primeros 3 s, 8 cuadros (uno cada 0,375 s): el detonante.
  hoja.jpg        un cuadro cada 2 s de todo el video: estructura y ritmo.
  mitad.jpg       8 cuadros alrededor de la mitad: donde suele caer la retención.
  audio.wav       audio mono 16 kHz, listo para `npx hyperframes transcribe`.
  canal.json      (con --canal N) vistas de los últimos N videos del mismo perfil,
                  mediana y cuántas veces la superó o no esta publicación.

Nada se inventa: un dato que la plataforma no entrega queda en null.
"""
import json, os, re, statistics, subprocess, sys


def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def duracion(mp4):
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4])
    try:
        return float(r.stdout.strip())
    except ValueError:
        return None


def cuadros(mp4, salida, inicio, fin, n, cols):
    """n cuadros repartidos entre inicio y fin, en una hoja de cols columnas."""
    paso = max((fin - inicio) / n, 0.05)
    filas = -(-n // cols)
    r = run(["ffmpeg", "-v", "error", "-y", "-ss", f"{inicio:.3f}", "-t", f"{fin - inicio:.3f}", "-i", mp4,
             "-vf", f"fps=1/{paso:.4f},scale=240:-1,tile={cols}x{filas}", "-frames:v", "1", salida])
    if r.returncode:
        print(f"aviso: no salió {os.path.basename(salida)}: {r.stderr.strip()[:200]}", file=sys.stderr)


def tasa(x, vistas):
    return round(100 * x / vistas, 2) if x is not None and vistas else None


def main():
    args = sys.argv[1:]
    canal_n = 0
    if "--canal" in args:
        i = args.index("--canal")
        canal_n = int(args[i + 1])
        del args[i:i + 2]
    if len(args) != 2:
        sys.exit(__doc__)
    fuente, out = args
    os.makedirs(out, exist_ok=True)
    ficha = {"fuente": fuente}
    mp4 = None

    if os.path.isfile(fuente):
        mp4 = fuente
    else:
        r = run(["yt-dlp", "-J", "--no-playlist", fuente], timeout=180)
        if r.returncode:
            print(f"aviso: yt-dlp no pudo leer la publicación ({r.stderr.strip()[:200]}). "
                  "Pide al usuario el MP4 y capturas de sus estadísticas.", file=sys.stderr)
        else:
            d = json.loads(r.stdout)
            vistas = d.get("view_count")
            desc = d.get("description") or d.get("title") or ""
            ficha.update({
                "plataforma": d.get("extractor_key"),
                "perfil": d.get("uploader") or d.get("channel"),
                "perfil_url": d.get("uploader_url") or d.get("channel_url"),
                "fecha": d.get("upload_date"),
                "duracion_s": d.get("duration"),
                "descripcion": desc,
                "hashtags": re.findall(r"#[\wáéíóúñü]+", desc, flags=re.I),
                "audio": d.get("track") or d.get("artist"),
                "vistas": vistas,
                "likes": d.get("like_count"),
                "comentarios": d.get("comment_count"),
                "compartidos": d.get("repost_count"),
                "guardados": d.get("save_count"),
            })
            ficha["tasas_pct"] = {k: tasa(ficha[k], vistas) for k in ("likes", "comentarios", "compartidos", "guardados")}
            dest = os.path.join(out, "video.mp4")
            r = run(["yt-dlp", "-q", "--no-playlist", "-f", "mp4/best", "-o", dest, fuente], timeout=600)
            if r.returncode == 0 and os.path.exists(dest):
                mp4 = dest
            else:
                print("aviso: no se pudo bajar el video; pide el MP4 al usuario.", file=sys.stderr)

    if mp4:
        dur = duracion(mp4) or ficha.get("duracion_s")
        ficha["duracion_s"] = dur
        if dur:
            cuadros(mp4, os.path.join(out, "gancho.jpg"), 0, min(3, dur), 8, 4)
            cuadros(mp4, os.path.join(out, "hoja.jpg"), 0, dur, max(int(dur // 2), 1), 6)
            m = dur / 2
            cuadros(mp4, os.path.join(out, "mitad.jpg"), max(m - 4, 0), min(m + 4, dur), 8, 4)
        run(["ffmpeg", "-v", "error", "-y", "-i", mp4, "-ac", "1", "-ar", "16000", os.path.join(out, "audio.wav")])

    if canal_n and ficha.get("perfil_url"):
        r = run(["yt-dlp", "--flat-playlist", "-J", "--playlist-end", str(canal_n), ficha["perfil_url"]], timeout=300)
        if r.returncode == 0:
            ents = json.loads(r.stdout).get("entries") or []
            vs = [e["view_count"] for e in ents if e.get("view_count")]
            if vs:
                med = statistics.median(vs)
                canal = {"videos": len(vs), "mediana_vistas": med, "vistas": vs}
                if ficha.get("vistas"):
                    canal["veces_la_mediana"] = round(ficha["vistas"] / med, 2)
                json.dump(canal, open(os.path.join(out, "canal.json"), "w"), ensure_ascii=False, indent=2)
                ficha["veces_la_mediana"] = canal.get("veces_la_mediana")
        if "veces_la_mediana" not in ficha:
            print("aviso: no se pudieron leer las vistas del perfil; compara a ojo con lo que dé el usuario.", file=sys.stderr)

    json.dump(ficha, open(os.path.join(out, "ficha.json"), "w"), ensure_ascii=False, indent=2)
    print(json.dumps(ficha, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
