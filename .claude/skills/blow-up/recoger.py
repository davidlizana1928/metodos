#!/usr/bin/env python3
"""recoger.py - junta la evidencia de UNA publicación para blow-up.

    python3 -I recoger.py <video.mp4> <carpeta> --link <url-del-video> [--perfil @usuario] [--n 30]

- <video.mp4>: el video descargado de TikTok (obligatorio).
- --link: la URL de la publicación (TikTok o YouTube Shorts); da vistas, likes, comentarios,
  compartidos y guardados. En YouTube la base son los Shorts del mismo canal.
- --perfil: perfil con el que se compara. Por defecto, el autor del link; sin link, @resenascine.
- --n: cuántos videos recientes del perfil forman la base (por defecto 30).

Escribe en <carpeta>:
  ficha.json   métricas del video, base del perfil (mediana y promedio) y métricas normalizadas
               como «veces la mediana»; baja_tendencia = vistas < 70 % de la mediana.
  gancho.jpg   0-3 s en 8 cuadros.   hoja.jpg  un cuadro cada 2 s.   mitad.jpg  8 cuadros en la mitad.
  audio.wav    mono 16 kHz para `npx hyperframes transcribe`.

Nada se inventa: lo que la plataforma no entrega queda en null.
"""
import argparse, json, os, re, statistics, subprocess, sys

PERFIL_PROPIO = "@resenascine"
PROPIOS = {"@resenascine", "@reseñascine"}  # TikTok y YouTube
CORTE = 0.70  # baja tendencia: vistas bajo el 70 % de la mediana
METRICAS = {"likes": "like_count", "comentarios": "comment_count",
            "compartidos": "repost_count", "guardados": "save_count"}


def run(cmd, timeout=300):
    return subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)


def aviso(msg):
    print(f"aviso: {msg}", file=sys.stderr)


def duracion(mp4):
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4])
    try:
        return float(r.stdout.strip())
    except ValueError:
        return None


def cuadros(mp4, salida, inicio, fin, n, cols):
    paso = max((fin - inicio) / n, 0.05)
    filas = -(-n // cols)
    r = run(["ffmpeg", "-v", "error", "-y", "-ss", f"{inicio:.3f}", "-t", f"{fin - inicio:.3f}", "-i", mp4,
             "-vf", f"fps=1/{paso:.4f},scale=240:-1,tile={cols}x{filas}", "-frames:v", "1", salida])
    if r.returncode:
        aviso(f"no salió {os.path.basename(salida)}: {r.stderr.strip()[:200]}")


def por_vista(x, vistas):
    return x / vistas if x is not None and vistas else None


def r2(x):
    return round(x, 2) if x is not None else None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("carpeta")
    ap.add_argument("--link")
    ap.add_argument("--perfil")
    ap.add_argument("--n", type=int, default=30)
    a = ap.parse_args()
    if not os.path.isfile(a.video):
        sys.exit(f"no existe el video: {a.video}")
    os.makedirs(a.carpeta, exist_ok=True)
    ficha = {"video": os.path.abspath(a.video), "link": a.link}

    # 1. Métricas públicas del video
    vid_id, autor, base_url = None, None, None
    if a.link:
        r = run(["yt-dlp", "-J", "--no-playlist", a.link], 180)
        if r.returncode:
            aviso(f"yt-dlp no pudo leer el link ({r.stderr.strip()[:200]}).")
        else:
            d = json.loads(r.stdout)
            vid_id = d.get("id")
            autor = d.get("uploader") or d.get("channel")
            ficha["plataforma"] = d.get("extractor_key")
            if d.get("extractor_key") == "Youtube":
                # YouTube: perfil = @handle; base = sus Shorts
                autor = (d.get("uploader_id") or "").lstrip("@") or autor
                if d.get("uploader_url") or d.get("channel_url"):
                    base_url = (d.get("uploader_url") or d.get("channel_url")).rstrip("/") + "/shorts"
            desc = d.get("description") or d.get("title") or ""
            ficha.update({
                "perfil_autor": autor,
                "fecha": d.get("upload_date"),
                "descripcion": desc,
                "hashtags": re.findall(r"#[\wáéíóúñü]+", desc, flags=re.I),
                "audio": d.get("track") or d.get("artist"),
                "vistas": d.get("view_count"),
                **{k: d.get(v) for k, v in METRICAS.items()},
            })
    else:
        aviso("sin --link no hay vistas ni likes: la comparación con la mediana queda vacía.")

    perfil = a.perfil or (f"@{autor}" if autor else PERFIL_PROPIO)
    perfil = perfil if perfil.startswith("@") else f"@{perfil}"
    ficha["perfil"] = perfil
    ficha["propio"] = perfil.lower() in PROPIOS

    # 2. Base del perfil: últimos N videos, sin el analizado
    r = run(["yt-dlp", "--flat-playlist", "-J", "--playlist-end", str(a.n + 1),
             base_url or f"https://www.tiktok.com/{perfil}"], 300)
    base = []
    if r.returncode == 0:
        ents = [e for e in (json.loads(r.stdout).get("entries") or []) if e.get("id") != vid_id][:a.n]
        if base_url and not any(e.get("view_count") for e in ents):
            # El listado de Shorts de YouTube no trae vistas: se pide cada video
            completos = []
            for e in ents:
                rr = run(["yt-dlp", "-J", "--no-playlist", e.get("url") or f"https://www.youtube.com/shorts/{e['id']}"], 120)
                if rr.returncode == 0:
                    completos.append(json.loads(rr.stdout))
            ents = completos
        base = [e for e in ents if e.get("view_count")]
    if not base:
        aviso(f"no se pudieron leer los videos de {perfil}; sin base de comparación.")

    vistas = ficha.get("vistas")
    norm, base_out = {}, {"videos": len(base)}
    if base:
        vs = [e["view_count"] for e in base]
        med = statistics.median(vs)
        base_out.update({"mediana_vistas": med, "promedio_vistas": round(statistics.mean(vs))})
        if vistas is not None:
            norm["vistas"] = r2(vistas / med)
            ficha["baja_tendencia"] = vistas < CORTE * med
        for k, campo in METRICAS.items():
            tasas = [por_vista(e.get(campo), e["view_count"]) for e in base]
            tasas = [t for t in tasas if t is not None]
            if not tasas:
                continue
            med_t = statistics.median(tasas)
            base_out[f"mediana_{k}_por_vista_pct"] = r2(100 * med_t)
            t = por_vista(ficha.get(k), vistas)
            if t is not None:
                ficha[f"{k}_por_vista_pct"] = r2(100 * t)
                norm[f"{k}_por_vista"] = r2(t / med_t) if med_t else None
    ficha["base"] = base_out
    ficha["normalizadas_x_mediana"] = norm
    ficha["corte_baja_tendencia"] = f"vistas < {int(CORTE * 100)} % de la mediana"

    # 3. Cuadros y audio
    dur = duracion(a.video)
    ficha["duracion_s"] = r2(dur)
    if dur:
        out = a.carpeta
        cuadros(a.video, os.path.join(out, "gancho.jpg"), 0, min(3, dur), 8, 4)
        cuadros(a.video, os.path.join(out, "hoja.jpg"), 0, dur, max(int(dur // 2), 1), 6)
        m = dur / 2
        cuadros(a.video, os.path.join(out, "mitad.jpg"), max(m - 4, 0), min(m + 4, dur), 8, 4)
        run(["ffmpeg", "-v", "error", "-y", "-i", a.video, "-ac", "1", "-ar", "16000",
             os.path.join(out, "audio.wav")])

    with open(os.path.join(a.carpeta, "ficha.json"), "w") as f:
        json.dump(ficha, f, ensure_ascii=False, indent=2)
    print(json.dumps(ficha, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
