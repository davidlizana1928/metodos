"""Ensamblador reutilizable de videos 9:16 (HyperFrames + GSAP) para la skill video-pelicula.

Uso típico en motor/proyectos/<slug>/build.py:

    from ensamble import Video
    v = Video(proyecto_dir, tiempos_json)          # lee tiempos.json de voz.py
    ini, fin = v.frase(1)[0], v.frase(3)[0]
    v.plano("p01", ini, fin, svg, {"scale": 1}, {"scale": 1.08})
    v.banner_en("p02", "HOLOGRAMA", n_frase=3, palabra="holograma", top=330)
    v.tw('tl.fromTo("#algo",{opacity:0},{opacity:1,duration:.3},2.0);')
    v.escribir()                                    # index.html + audio de la voz

Reglas incorporadas (ESTILO.md): fundido de 0,35 s entre planos, cámara con svgOrigin centrado,
grano sobre todo el cuadro, banners en la palabra exacta, timeline determinista.
"""
import json
import math
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent / "biblioteca"))
from svgkit import Defs  # noqa: E402

FUNDIDO = 0.35
# Segundos por cambio visual según el género (ESTILO §5). Terror: base lenta; acelerar a mano tras el susto.
RITMOS = {"accion": (1.5, 2.0), "suspenso": (1.5, 2.0), "thriller": (1.5, 2.0), "ciencia ficcion": (2.0, 2.5),
          "aventura": (2.0, 2.5), "fantasia": (2.0, 2.5), "animacion": (2.0, 2.5), "drama": (2.5, 3.0),
          "romance": (2.5, 3.0), "comedia": (2.0, 2.5), "terror": (2.5, 3.0)}
CSS = """
:root{--mostaza:#e0a526;--carmesi:#7a1020;--crema:#f4ead2}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#0a0608}
#root{position:relative;width:100%;height:100%;overflow:hidden}
.esc{position:absolute;inset:0;overflow:hidden}
.esc svg.lienzo{position:absolute;inset:0;width:1080px;height:1920px}
.gancho-wrap{position:absolute;left:120px;right:330px;top:930px}
.gancho{font-family:"Archivo Black";color:var(--crema);font-size:68px;line-height:1.04;text-shadow:0 6px 30px rgba(0,0,0,.75)}
.gancho em{font-style:normal;color:var(--mostaza)}
.banner-wrap{position:absolute;left:0;right:0;display:flex;justify-content:center}
.banner{background:var(--carmesi);color:var(--crema);font-family:"Archivo Black";font-size:104px;padding:14px 44px 6px;box-shadow:0 12px 40px rgba(0,0,0,.45)}
.tarjeta-wrap{position:absolute;left:120px;right:192px;top:300px}
.tarjeta{background:rgba(8,16,18,.72);padding:34px 40px 30px;text-align:center;border-top:6px solid var(--mostaza)}
.tarjeta .titulo{font-family:"Archivo Black";color:var(--crema);font-size:84px;line-height:1}
.ficha-wrap{position:absolute;left:120px;right:192px;display:flex}
.ficha{background:var(--oscuro,#14202a);border-left:10px solid var(--acento,#e0a526);border-radius:18px;padding:22px 30px 20px;box-shadow:0 14px 40px rgba(0,0,0,.45);max-width:760px}
.ficha .t{font-family:"Oswald";color:var(--acento,#e0a526);font-size:34px;letter-spacing:.1em;text-transform:uppercase}
.ficha .x{font-family:"Archivo Black";color:var(--crema);font-size:50px;line-height:1.08;margin-top:6px}
.cabecera{position:absolute;left:0;right:0;display:flex;justify-content:center}
.cabecera div{background:var(--acento,#b3172f);color:#fff;font-family:"Oswald";font-size:40px;letter-spacing:.14em;text-transform:uppercase;padding:10px 34px 8px;box-shadow:0 10px 30px rgba(0,0,0,.4)}
.tarjeta .sub{font-family:"Oswald";color:var(--mostaza);font-size:40px;margin-top:14px;letter-spacing:.08em}
"""


class Video:
    def __init__(self, proyecto, tiempos_json, silencio_final=1.0, prefijo="m", paleta=None, genero="drama"):
        """paleta: colores de la película (ESTILO §4 b), ej. {"acento": "#e05a2a", "oscuro": "#14202a"}.
        genero: fija el ritmo (RITMOS); escribir() agrega micro-acentos donde falten cambios visuales."""
        self.paleta = paleta or {}
        self.genero = genero
        self.ritmo = RITMOS.get(genero, (2.0, 2.5))
        self.intervalos = []
        self.dir = pathlib.Path(proyecto)
        self.tiempos = json.load(open(tiempos_json, encoding="utf-8"))
        self.total = round(self.tiempos[-1]["fin"] + silencio_final, 3)
        self.d = Defs(prefijo)
        self.F = self.d.filtros()
        self.planos, self.tws, self.inicios = [], [], []

    # -- tiempos de la voz
    def frase(self, n):
        t = self.tiempos[n - 1]
        return t["inicio"], t["fin"]

    def palabra(self, n_frase, texto):
        for w in self.tiempos[n_frase - 1]["palabras"]:
            if w["p"].lower().startswith(texto.lower()):
                return w["inicio"]
        raise KeyError(f"«{texto}» no está en la frase {n_frase}")

    # -- piezas
    def lienzo(self, contenido, cid, pintura=True):
        filtro = f' filter="{self.F["pintura"]}"' if pintura else ""
        return (f'<svg class="lienzo" viewBox="0 0 1080 1920"><g id="{cid}">'
                f'<g{filtro}>{contenido}</g></g><rect width="1080" height="1920" filter="{self.F["grano"]}"/></svg>')

    def tw(self, s):
        self.tws.append(s)

    def plano(self, pid, ini, fin, contenido, cam_de, cam_a, pintura=True, extra_html="", ease="none", cam_dur=None):
        """Un plano con cámara: entra con fundido sobre el anterior (salvo el primero)."""
        dur = fin - ini + (FUNDIDO if fin < self.total - 0.01 else 0)
        self.inicios.append(round(ini, 3))
        self.intervalos.append((pid, ini, fin))
        self.planos.append(f'<div id="{pid}" class="clip esc" data-start="{ini:.3f}" data-duration="{dur:.3f}" data-track-index="0">'
                           f'{self.lienzo(contenido, "c" + pid, pintura)}{extra_html}</div>')
        de = ",".join(f"{k}:{v}" for k, v in cam_de.items())
        a = ",".join(f"{k}:{v}" for k, v in cam_a.items())
        self.tw(f'tl.fromTo("#c{pid}",{{svgOrigin:"540 960",{de}}},{{{a},duration:{(cam_dur or dur):.3f},ease:"{ease}"}},{ini:.3f});')
        if ini > 0:
            self.tw(f'tl.fromTo("#{pid}",{{opacity:0}},{{opacity:1,duration:{FUNDIDO},ease:"none"}},{ini:.3f});')

    def banner(self, bid, texto, n_frase, palabra_txt, top, hasta):
        """Palabra de énfasis: aparece cuando la voz la dice (ESTILO §4). Devuelve el HTML para extra_html."""
        t = self.palabra(n_frase, palabra_txt)
        self.tw(f'tl.fromTo("#{bid}",{{opacity:0,scale:1.15}},{{opacity:1,scale:1,duration:.15,ease:"power2.out"}},{t:.3f});')
        self.tw(f'tl.to("#{bid}",{{opacity:0,duration:.15}},{hasta:.3f});')
        return f'<div class="banner-wrap" style="top:{top}px"><div class="banner" id="{bid}" style="opacity:0">{texto}</div></div>'

    def ficha(self, fid, titulo, texto, n_frase, palabra_txt, top, hasta):
        """Ficha de interfaz (ESTILO §4 b): explica UN dato de la película en la palabra exacta. Mismo diseño en todo el video."""
        t = self.palabra(n_frase, palabra_txt)
        self.tw(f'tl.fromTo("#{fid}",{{opacity:0,y:24,scale:.92}},{{opacity:1,y:0,scale:1,duration:.35,ease:"back.out(1.7)"}},{t:.3f});')
        self.tw(f'tl.to("#{fid}",{{opacity:0,y:-12,duration:.2}},{hasta:.3f});')
        return (f'<div class="ficha-wrap" style="top:{top}px"><div class="ficha" id="{fid}" style="opacity:0">'
                f'<div class="t">{titulo}</div><div class="x">{texto}</div></div></div>')

    def etiqueta(self, eid, titulo, sub, ax, ay, n_frase, palabra_txt, hasta, lado="der"):
        """Etiqueta anclada (ref05): línea que señala a una persona u objeto en (ax, ay) + rol, nunca nombre propio.
        Devuelve SVG para meter DENTRO de la escena (se mueve con la cámara)."""
        t = self.palabra(n_frase, palabra_txt)
        dx = 70 if lado == "der" else -70
        bx = ax + dx * 2.2
        ancho = max(len(titulo) * 25, len(sub) * 15) + 44
        x0 = bx if lado == "der" else bx - ancho
        self.tw(f'tl.fromTo("#{eid}",{{opacity:0}},{{opacity:1,duration:.25,ease:"power2.out"}},{t:.3f});')
        self.tw(f'tl.fromTo("#{eid} .ln",{{strokeDashoffset:300}},{{strokeDashoffset:0,duration:.35,ease:"power2.out"}},{t:.3f});')
        self.tw(f'tl.to("#{eid}",{{opacity:0,duration:.2}},{hasta:.3f});')
        acento = self.paleta.get("acento", "#e0a526")
        oscuro = self.paleta.get("oscuro", "#14202a")
        return (f'<g id="{eid}" opacity="0"><circle cx="{ax}" cy="{ay}" r="9" fill="{acento}"/>'
                f'<path class="ln" d="M{ax} {ay} L{ax + dx} {ay - 70} L{bx} {ay - 70}" stroke="{acento}" stroke-width="5" fill="none" stroke-dasharray="300"/>'
                f'<rect x="{x0}" y="{ay - 132}" width="{ancho}" height="104" rx="14" fill="{oscuro}" opacity=".92"/>'
                f'<rect x="{x0}" y="{ay - 132}" width="8" height="104" rx="4" fill="{acento}"/>'
                f'<text x="{x0 + 24}" y="{ay - 90}" font-family="Archivo Black" font-size="38" fill="#f4ead2">{titulo}</text>'
                f'<text x="{x0 + 24}" y="{ay - 46}" font-family="Oswald" font-size="28" fill="{acento}">{sub}</text></g>')

    def cabecera(self, cid, texto, desde, hasta, top=300):
        """Cabecera de lugar y tiempo (ref05): banda al cambiar de lugar o saltar en el tiempo. Devuelve HTML."""
        self.tw(f'tl.fromTo("#{cid}",{{opacity:0,y:-20}},{{opacity:1,y:0,duration:.3,ease:"power2.out"}},{desde:.3f});')
        self.tw(f'tl.to("#{cid}",{{opacity:0,duration:.2}},{hasta:.3f});')
        return f'<div class="cabecera" style="top:{top}px"><div id="{cid}" style="opacity:0">{texto}</div></div>'

    def foco(self, fid, x, piso_y, desde, hasta, ancho=520):
        """Foco teatral (ref05): haz de luz desde arriba sobre el protagonista en escaladas y suspenso. SVG de la escena."""
        self.tw(f'tl.fromTo("#{fid}",{{opacity:0}},{{opacity:1,duration:.4,ease:"power1.out"}},{desde:.3f});')
        self.tw(f'tl.to("#{fid}",{{opacity:0,duration:.4}},{hasta:.3f});')
        g = self.d.lineal("foco", [(0, "#fff3d0", .55), (1, "#fff3d0", .05)])
        return (f'<g id="{fid}" opacity="0"><rect width="1080" height="1920" fill="#000" opacity=".45"/>'
                f'<path d="M{x - 40} -20 L{x + 40} -20 L{x + ancho / 2} {piso_y} L{x - ancho / 2} {piso_y} Z" fill="{g}"/>'
                f'<ellipse cx="{x}" cy="{piso_y}" rx="{ancho / 2}" ry="{ancho / 9}" fill="#fff3d0" opacity=".35"/></g>')

    def gancho_html(self, texto_html, hasta):
        self.tw('tl.fromTo("#gancho",{opacity:0,y:30},{opacity:1,y:0,duration:.3,ease:"power3.out"},0);')
        self.tw(f'tl.to("#gancho",{{opacity:0,duration:.25}},{hasta:.3f});')
        return f'<div class="gancho-wrap"><div class="gancho" id="gancho">{texto_html}</div></div>'

    def tarjeta_html(self, titulo, sub, desde):
        self.tw(f'tl.fromTo("#tarjeta",{{opacity:0}},{{opacity:1,duration:.4,ease:"power1.out"}},{desde:.3f});')
        return (f'<div class="tarjeta-wrap"><div class="tarjeta" id="tarjeta" style="opacity:0">'
                f'<div class="titulo">{titulo}</div><div class="sub">{sub}</div></div></div>')

    # -- ritmo automático
    def _acentos_ritmo(self):
        """Donde pasan más de ritmo_max s sin un cambio (inicio de un movimiento o aparición), agrega un
        micro-zoom de 2,5 % sobre el plano (acento de montaje permitido por ESTILO §5). Devuelve cuántos agregó."""
        import re
        eventos = sorted(float(m.group(1)) for t in self.tws for m in [re.search(r",([0-9.]+)\);$", t)] if m)
        lo, hi = self.ritmo
        paso = (lo + hi) / 2
        n = 0
        for pid, ini, fin in self.intervalos:
            evs = sorted({ini} | {e for e in eventos if ini <= e < fin} | {fin})
            for a, b in zip(evs, evs[1:]):
                if b - a <= hi:
                    continue
                k = math.ceil((b - a) / paso) - 1  # acentos repartidos parejos: ningún hueco supera «paso»
                for j in range(1, k + 1):
                    t = a + (b - a) * j / (k + 1)
                    self.tws.append(f'tl.fromTo("#{pid}",{{scale:1}},{{scale:1.025,duration:.22,yoyo:true,repeat:1,'
                                    f'ease:"sine.inOut",immediateRender:false}},{t:.3f});')
                    n += 1
        return n

    # -- salida
    def escribir(self, audio="assets/audio/voz.mp3"):
        acentos = self._acentos_ritmo()
        page = f"""<!doctype html>
<html lang="es" data-resolution="portrait">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=1080, height=1920"/>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>{CSS}:root{{{";".join(f"--{k}:{v}" for k, v in self.paleta.items())}}}</style></head>
<body>
<svg width="0" height="0" style="position:absolute"><defs>{self.d.render()}</defs></svg>
<div id="root" data-composition-id="main" data-start="0" data-duration="{self.total}" data-width="1080" data-height="1920">
{''.join(self.planos)}
<audio id="voz" src="{audio}" data-start="0" data-duration="{self.total}" data-track-index="9"></audio>
</div>
<script>
const tl = gsap.timeline({{ paused: true }});
{chr(10).join(self.tws)}
window.__timelines = window.__timelines || {{}};
window.__timelines["main"] = tl;
tl.seek(0);
</script>
</body></html>
"""
        (self.dir / "index.html").write_text(page, encoding="utf-8")
        (self.dir / "fundidos.txt").write_text(",".join(f"{t:.3f}" for t in self.inicios), encoding="utf-8")
        json.dump({"genero": self.genero, "ritmo": self.ritmo, "acentos": acentos, "paleta": self.paleta,
                   "planos": [[p, round(a, 3), round(b, 3)] for p, a, b in self.intervalos]},
                  open(self.dir / "ritmo.json", "w"), ensure_ascii=False)
        print(f"index.html: {len(page) // 1024} KB · {self.total} s · {len(self.planos)} planos · "
              f"ritmo {self.genero} {self.ritmo[0]}-{self.ritmo[1]} s · {acentos} acentos automáticos")
