"""insertos.py - elementos gráficos ligados al guion («insertos») para el estilo Toon de cine.

Cada frase puede llevar "inserto": "<tipo> <dato>". Aparece como una tarjeta a la derecha del cuadro
(x 520-892, y 615-1015) mientras la cámara corre al personaje hacia la izquierda. Da peso a la trama:
el reloj que corre, la ruta del viaje, el expediente sellado, el titular que te acusa…

Tipos (dato entre <>; [] opcional):
  contador <HH:MM:SS | MM:SS | N horas | N minutos | N segundos>   reloj digital que descuenta
  mapa <Origen>Destino>           ruta que se dibuja entre dos lugares
  documento <SELLO>               expediente con foto y sello que golpea
  titular <texto>                 portada de diario con el titular
  telefono <quién>                llamada entrante con onda de voz
  mensaje <texto>                 chat en un teléfono
  numero <dígitos> [etiqueta]     cifras que se escriben una a una (cuenta, código, patente)
  pasaportes <n>                  n pasaportes en abanico
  foto <pie>                      polaroid con un círculo rojo
  pulso <bpm>                     electrocardiograma que se dibuja
  dato <cifra> <etiqueta>         cifra grande con su etiqueta
  lista <a;b;c>                   lista con ticks que aparecen
  mira [etiqueta]                 silueta en la mira
"""
import html
import re

TIPOS = ["contador", "mapa", "documento", "titular", "telefono", "mensaje", "numero", "pasaportes", "foto", "pulso",
         "dato", "lista", "mira"]
LARGO = {"titular": 44, "mensaje": 44, "telefono": 16, "foto": 18, "documento": 14, "mira": 16, "dato": 18, "numero": 16,
         "lista": 40, "mapa": 26}
CW, CH = 316, 340                       # sistema de coordenadas del dibujo (viewBox)
DW, DH = 372, 400                       # tamaño en pantalla (x 520-892, y 615-1015)


def e(s):
    return html.escape(str(s), quote=True)


def parse(txt):
    """'mapa Zúrich>París' -> ('mapa', 'Zúrich>París'). Devuelve (tipo, dato)."""
    t = (txt or "").strip().split(None, 1)
    return (t[0].lower() if t else ""), (t[1].strip() if len(t) > 1 else "")


def errores(txt):
    """Errores de forma de un inserto (los de sentido los revisa validar_guion.py)."""
    tipo, dato = parse(txt)
    E = []
    if tipo not in TIPOS:
        return [f"tipo «{tipo}» no existe (usa {', '.join(TIPOS)})"]
    if tipo not in ("mira", "pulso") and not dato:
        E.append(f"«{tipo}» necesita un dato")
    if tipo in LARGO and len(dato) > LARGO[tipo]:
        E.append(f"«{tipo}» admite {LARGO[tipo]} caracteres y tiene {len(dato)}: acórtalo")
    if tipo == "mapa" and dato.count(">") != 1:
        E.append("mapa va como «Origen>Destino»")
    if tipo == "pasaportes" and not re.fullmatch(r"[1-8]", dato.split()[0] if dato else ""):
        E.append("pasaportes va con un número de 1 a 8")
    if tipo == "contador" and not re.search(r"\d", dato):
        E.append("contador necesita cifras (96:00:00 o 96 horas)")
    if tipo == "numero" and not re.search(r"\d", dato.split()[0] if dato else ""):
        E.append("numero empieza con las cifras")
    return E


def _lineas(txt, ancho):
    out, cur = [], ""
    for w in txt.split():
        if cur and len(cur) + 1 + len(w) > ancho:
            out.append(cur)
            cur = w
        else:
            cur = (cur + " " + w).strip()
    if cur:
        out.append(cur)
    return out


def _texto(lines, x, y, size, color, peso=700, fam="Oswald", lh=1.08, anchor="middle", extra=""):
    return "".join(f'<text x="{x}" y="{y + k * size * lh:.0f}" text-anchor="{anchor}" font-family="{fam}" font-weight="{peso}" '
                   f'font-size="{size}" fill="{color}" {extra}>{e(t)}</text>' for k, t in enumerate(lines))


def _silueta(cx, cy, s, color):
    return (f'<circle cx="{cx}" cy="{cy - 38 * s:.0f}" r="{30 * s:.0f}" fill="{color}"/>'
            f'<path d="M{cx - 58 * s:.0f},{cy + 62 * s:.0f} Q{cx - 56 * s:.0f},{cy - 4 * s:.0f} {cx},{cy - 4 * s:.0f} '
            f'Q{cx + 56 * s:.0f},{cy - 4 * s:.0f} {cx + 58 * s:.0f},{cy + 62 * s:.0f}Z" fill="{color}"/>')


def _numeros(dato):
    m = re.match(r"(\d+):(\d+):(\d+)", dato)
    if m:
        return int(m[1]) * 3600 + int(m[2]) * 60 + int(m[3])
    m = re.match(r"(\d+):(\d+)", dato)  # MM:SS («00:30» = 30 segundos)
    if m:
        return int(m[1]) * 60 + int(m[2])
    n = int(re.search(r"\d+", dato)[0])
    if re.search(r"segundo", dato, re.I):
        return n
    if re.search(r"minuto", dato, re.I):
        return n * 60
    return n * 3600 if re.search(r"hora", dato, re.I) or n < 200 else n


def construir(txt, i, a, dd, P):
    """Devuelve (html, [líneas js]) de la tarjeta del inserto para la frase i que dura [a, a+dd]."""
    tipo, dato = parse(txt)
    A, oscuro = P["acento"], "#0d0f14"
    n = f"n{i}"
    js = []
    t0 = a + .18
    if tipo == "contador":
        s = _numeros(dato)
        h = lambda v: f"{v // 3600:02d}:{v % 3600 // 60:02d}:{v % 60:02d}"
        cuerpo = (f'<rect x="8" y="8" width="300" height="324" rx="22" fill="{oscuro}" stroke="{A}" stroke-width="5"/>'
                  + _texto(["TIEMPO RESTANTE"], 158, 74, 24, "#ffffff", 600, extra='letter-spacing="3" opacity=".75"')
                  + f'<text id="{n}d" x="158" y="200" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="70" fill="{A}">{h(s)}</text>'
                  + f'<rect x="40" y="246" width="236" height="14" rx="7" fill="#ffffff" opacity=".15"/>'
                  + f'<rect id="{n}b" x="40" y="246" width="236" height="14" rx="7" fill="{A}"/>')
        baja = min(max(30, int(dd * 900)), max(1, s // 4))   # nunca baja de cero: con 20:00 descuenta un cuarto
        js.append(f'(() => {{ const o = {{v: {s}}}, el = document.getElementById("{n}d"); '
                  f'tl.to(o, {{v: {s - baja}, duration: {dd - .3:.3f}, ease: "none", onUpdate: () => {{ const v = Math.round(o.v); '
                  f'el.textContent = String(Math.floor(v / 3600)).padStart(2, "0") + ":" + String(Math.floor(v % 3600 / 60)).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); }} }}, {t0:.3f}); }})();')
        js.append(f'tl.fromTo("#{n}b", {{scaleX: 1, transformOrigin: "0% 50%"}}, {{scaleX: .82, duration: {dd - .3:.3f}, ease: "none"}}, {t0:.3f});')
    elif tipo == "mapa":
        o, d = [x.strip() for x in dato.split(">")]
        rejilla = "".join(f'<line x1="{x}" y1="20" x2="{x}" y2="320" stroke="#b7a986" stroke-width="2" opacity=".5"/>' for x in range(40, 300, 46)) + \
                  "".join(f'<line x1="20" y1="{y}" x2="296" y2="{y}" stroke="#b7a986" stroke-width="2" opacity=".5"/>' for y in range(40, 320, 46))
        cuerpo = (f'<rect x="8" y="8" width="300" height="324" rx="14" fill="#efe4c8" stroke="#2a2418" stroke-width="5"/>{rejilla}'
                  f'<path d="M30,250 C70,210 50,160 110,150 C170,140 150,90 220,80 L290,60" fill="none" stroke="#8fae8a" stroke-width="26" stroke-linecap="round" opacity=".35"/>'
                  f'<path id="{n}r" d="M74,262 C120,250 120,160 170,150 C220,140 230,110 244,104" fill="none" stroke="{A}" stroke-width="8" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>'
                  f'<circle cx="74" cy="262" r="12" fill="#2a2418"/><circle id="{n}p" cx="244" cy="104" r="15" fill="{A}" stroke="#2a2418" stroke-width="4"/>'
                  + _texto([o.upper()], 74, 304, 26, "#2a2418") + _texto([d.upper()], 244, 66, 26, "#2a2418"))
        js.append(f'tl.to("#{n}r", {{attr: {{"stroke-dashoffset": 0}}, duration: {min(1.6, dd * .6):.3f}, ease: "power1.inOut"}}, {t0 + .15:.3f});')
        js.append(f'tl.from("#{n}p", {{scale: 0, transformOrigin: "50% 50%", duration: .3, ease: "back.out(3)"}}, {t0 + min(1.6, dd * .6):.3f});')
    elif tipo == "documento":
        ss = min(40, int(200 / (.5 * max(len(dato), 1))))      # el sello siempre cabe en el papel
        sw = .5 * ss * len(dato) + 36
        cuerpo = (f'<path d="M14,40 L120,40 L140,18 L302,18 L302,330 L14,330Z" fill="#c9a25a" stroke="#3a2a12" stroke-width="5"/>'
                  f'<rect x="34" y="52" width="250" height="262" fill="#f4efe2" stroke="#3a2a12" stroke-width="3"/>'
                  + _texto(["EXPEDIENTE"], 158, 92, 28, "#3a2a12", 700, extra='letter-spacing="4"')
                  + f'<rect x="52" y="112" width="96" height="118" fill="#9aa0a8" stroke="#3a2a12" stroke-width="3"/>{_silueta(100, 186, .78, "#4a4f58")}'
                  + "".join(f'<rect x="164" y="{y}" width="{w}" height="10" rx="4" fill="#8a8476"/>' for y, w in ((122, 100), (146, 84), (170, 104), (194, 70), (218, 92)))
                  + "".join(f'<rect x="52" y="{y}" width="{w}" height="10" rx="4" fill="#8a8476"/>' for y, w in ((250, 212), (272, 180), (294, 196)))
                  + f'<g id="{n}s" transform="rotate(-12 158 214)"><rect x="{158 - sw / 2:.0f}" y="{214 - ss * .9:.0f}" width="{sw:.0f}" height="{ss * 1.6:.0f}" rx="8" fill="none" stroke="#c42828" stroke-width="6"/>'
                  + _texto([dato.upper()], 158, round(214 + ss * .36), ss, "#c42828", 700) + "</g>")
        js.append(f'tl.from("#{n}s", {{scale: 2.4, opacity: 0, transformOrigin: "50% 50%", duration: .26, ease: "power4.in"}}, {t0 + .45:.3f});')
    elif tipo == "titular":
        ls = _lineas(dato.upper(), 13)[:3]
        cuerpo = (f'<rect x="8" y="8" width="300" height="324" fill="#f2eee4" stroke="#1a1a1a" stroke-width="4"/>'
                  f'<rect x="8" y="8" width="300" height="56" fill="#1a1a1a"/>' + _texto(["ÚLTIMA HORA"], 158, 50, 30, "#ffffff", 700, extra='letter-spacing="3"')
                  + _texto(ls, 158, 110, 40, "#111111", 700)
                  + f'<rect x="26" y="{122 + len(ls) * 43}" width="120" height="{196 - len(ls) * 43}" fill="#9aa0a8"/>'
                  + "".join(f'<rect x="160" y="{y}" width="128" height="8" rx="3" fill="#9a958a"/>' for y in range(128 + len(ls) * 43, 316, 18)))
        js.append(f'tl.from("#{n} svg", {{rotation: -200, scale: .2, duration: .55, ease: "power3.out", transformOrigin: "50% 50%"}}, {a + .05:.3f});')
    elif tipo in ("telefono", "mensaje"):
        pant = (f'<rect x="70" y="10" width="176" height="320" rx="30" fill="#15171c" stroke="#3a3d46" stroke-width="6"/>'
                f'<rect x="82" y="34" width="152" height="272" rx="14" fill="#1f2430"/><rect x="138" y="20" width="40" height="6" rx="3" fill="#3a3d46"/>')
        if tipo == "telefono":
            ls = _lineas(dato.upper(), 9)[:2]
            barras = "".join(f'<rect class="{n}w" x="{103 + k * 18}" y="222" width="10" height="38" rx="5" fill="{A}"/>' for k in range(7))
            cuerpo = (pant + _texto(["LLAMADA"], 158, 76, 20, "#ffffff", 600, extra='letter-spacing="3" opacity=".7"')
                      + f'<circle cx="158" cy="122" r="34" fill="#3a3f4c"/><circle cx="158" cy="112" r="13" fill="#7a8090"/><path d="M134,146 Q136,124 158,124 Q180,124 182,146Z" fill="#7a8090"/>'
                      + _texto(ls, 158, 190 - (len(ls) - 1) * 13, 26, "#ffffff", 700) + barras
                      + f'<circle cx="122" cy="286" r="14" fill="#d23a3a"/><circle cx="194" cy="286" r="14" fill="#3ac25a"/>')
            rep = max(1, int((dd - .4) / .36))
            js.append(f'tl.fromTo(".{n}w", {{scaleY: .25, transformOrigin: "50% 50%"}}, {{scaleY: 1, duration: .18, ease: "sine.inOut", yoyo: true, repeat: {rep * 2 - 1}, stagger: .05}}, {t0:.3f});')
        else:
            ls = _lineas(dato, 13)[:4]
            hb = 26 + len(ls) * 30
            cuerpo = (pant + _texto(["MENSAJE NUEVO"], 158, 70, 18, "#ffffff", 600, extra='letter-spacing="2" opacity=".7"')
                      + f'<g id="{n}m"><rect x="92" y="96" width="132" height="{hb}" rx="14" fill="{A}"/>'
                      + _texto(ls, 102, 126, 22, "#0d0f14", 700, anchor="start") + "</g>")
            js.append(f'tl.from("#{n}m", {{scale: 0, transformOrigin: "0% 0%", duration: .32, ease: "back.out(2)"}}, {t0 + .25:.3f});')
    elif tipo == "numero":
        cif, _, etq = dato.partition(" ")
        size = min(54, int(260 / (.6 * max(len(cif), 1))))
        cuerpo = (f'<rect x="8" y="8" width="300" height="324" rx="18" fill="{oscuro}" stroke="#3a3f4c" stroke-width="4"/>'
                  + _texto([(etq or "CÓDIGO").upper()], 158, 92, 26, "#ffffff", 600, extra='letter-spacing="3" opacity=".75"')
                  + f'<text x="158" y="196" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="{size}" fill="{A}">'
                  + "".join(f'<tspan class="{n}c">{e(c)}</tspan>' for c in cif) + "</text>"
                  + f'<rect x="40" y="230" width="236" height="4" fill="{A}" opacity=".5"/>')
        js.append(f'tl.from(".{n}c", {{opacity: 0, duration: .01, stagger: {min(.12, (dd * .5) / max(len(cif), 1)):.3f}}}, {t0 + .1:.3f});')
    elif tipo == "pasaportes":
        k = int(dato.split()[0])
        paso = min(14, 44 / max(k - 1, 1))
        libros = "".join(f'<g class="{n}l" transform="rotate({(j - (k - 1) / 2) * paso:.1f} 158 250)"><rect x="118" y="70" width="80" height="120" rx="8" fill="{P["b"]}" stroke="#0d0f14" stroke-width="4"/>'
                         f'<circle cx="158" cy="116" r="18" fill="none" stroke="{A}" stroke-width="4"/><rect x="134" y="152" width="48" height="8" rx="3" fill="{A}"/></g>' for j in range(k))
        cuerpo = (f'<rect x="8" y="8" width="300" height="324" rx="18" fill="{oscuro}" opacity=".88"/>{libros}'
                  + _texto([f"{k} PASAPORTES"], 158, 298, 34, "#ffffff", 700))
        js.append(f'tl.from(".{n}l", {{rotation: 0, opacity: 0, svgOrigin: "158 250", duration: .4, stagger: .08, ease: "back.out(2)"}}, {t0:.3f});')
    elif tipo == "foto":
        cuerpo = (f'<rect x="20" y="12" width="276" height="316" fill="#fbfaf6" stroke="#1a1a1a" stroke-width="3"/>'
                  f'<rect x="38" y="30" width="240" height="210" fill="#5a6270"/>{_silueta(158, 160, 1.15, "#2a2f38")}'
                  f'<ellipse id="{n}o" cx="158" cy="118" rx="60" ry="62" fill="none" stroke="#d42a2a" stroke-width="6" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>'
                  + _texto([dato], 158, 292, 30, "#1a1a1a", 600))
        js.append(f'tl.to("#{n}o", {{attr: {{"stroke-dashoffset": 0}}, duration: .5, ease: "power2.out"}}, {t0 + .35:.3f});')
    elif tipo == "pulso":
        bpm = re.search(r"\d+", dato)
        cuerpo = (f'<rect x="8" y="8" width="300" height="324" rx="18" fill="{oscuro}" stroke="#3a3f4c" stroke-width="4"/>'
                  + "".join(f'<line x1="{x}" y1="40" x2="{x}" y2="300" stroke="#1c3a2a" stroke-width="2"/>' for x in range(40, 300, 30))
                  + f'<path id="{n}e" d="M20,180 L80,180 L96,150 L110,210 L126,90 L142,240 L156,180 L200,180 L214,160 L226,196 L238,180 L296,180" fill="none" stroke="{A}" stroke-width="6" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>'
                  + _texto([f"♥ {bpm[0]}" if bpm else "♥"], 158, 290, 44, A, 700))
        js.append(f'tl.to("#{n}e", {{attr: {{"stroke-dashoffset": 0}}, duration: {min(1.4, dd * .6):.3f}, ease: "none"}}, {t0:.3f});')
    elif tipo == "dato":
        cif, _, etq = dato.partition(" ")
        size = min(150, int(270 / (.5 * max(len(cif), 1))))
        cuerpo = (f'<rect x="8" y="8" width="300" height="324" rx="18" fill="{oscuro}" opacity=".9" stroke="{A}" stroke-width="4"/>'
                  + f'<text id="{n}n" x="158" y="{150 + size * .35:.0f}" text-anchor="middle" font-family="League Gothic" font-size="{size}" fill="{A}">{e(cif)}</text>'
                  + _texto(_lineas(etq.upper(), 12)[:2], 158, 268, 32, "#ffffff", 700))
        js.append(f'tl.from("#{n}n", {{scale: 2.2, opacity: 0, transformOrigin: "50% 50%", duration: .3, ease: "expo.out"}}, {t0:.3f});')
    elif tipo == "lista":
        items = [x.strip() for x in dato.split(";") if x.strip()][:4]
        cuerpo = f'<rect x="8" y="8" width="300" height="324" rx="12" fill="#f4efe2" stroke="#1a1a1a" stroke-width="4"/>'
        for j, it in enumerate(items):
            y = 70 + j * 70
            cuerpo += (f'<rect x="30" y="{y - 28}" width="36" height="36" rx="6" fill="none" stroke="#1a1a1a" stroke-width="4"/>'
                       f'<path class="{n}t" d="M36,{y - 10} L46,{y} L64,{y - 26}" fill="none" stroke="{A}" stroke-width="7" stroke-linecap="round"/>'
                       + _texto([it.upper()[:14]], 82, y, 30, "#1a1a1a", 700, anchor="start"))
        js.append(f'tl.from(".{n}t", {{opacity: 0, scale: 0, transformOrigin: "50% 50%", duration: .2, stagger: {min(.5, dd * .6 / max(len(items), 1)):.3f}, ease: "back.out(3)"}}, {t0 + .2:.3f});')
    else:  # mira
        cuerpo = (f'<rect x="8" y="8" width="300" height="324" rx="18" fill="{oscuro}" opacity=".9"/>{_silueta(158, 170, 1.2, "#5a6270")}'
                  f'<g id="{n}x"><circle cx="158" cy="140" r="74" fill="none" stroke="{A}" stroke-width="5"/><circle cx="158" cy="140" r="6" fill="{A}"/>'
                  f'<line x1="158" y1="46" x2="158" y2="104" stroke="{A}" stroke-width="5"/><line x1="158" y1="176" x2="158" y2="234" stroke="{A}" stroke-width="5"/>'
                  f'<line x1="64" y1="140" x2="122" y2="140" stroke="{A}" stroke-width="5"/><line x1="194" y1="140" x2="252" y2="140" stroke="{A}" stroke-width="5"/></g>'
                  + _texto([(dato or "EN LA MIRA").upper()], 158, 300, 34, "#ffffff", 700))
        js.append(f'tl.fromTo("#{n}x", {{scale: 1.8, opacity: 0, svgOrigin: "158 140"}}, {{scale: 1, opacity: 1, duration: .4, ease: "power3.out"}}, {t0:.3f});')
    htm = (f'<div id="{n}" class="clip ins" data-start="{a}" data-duration="{dd}" data-track-index="5">'
           f'<svg viewBox="0 0 {CW} {CH}" width="{DW}" height="{DH}">{cuerpo}</svg></div>')
    js.insert(0, f'tl.fromTo("#{n}", {{x: 90, rotation: 9, opacity: 0}}, {{x: 0, rotation: -3, opacity: 1, duration: .38, ease: "back.out(1.6)", immediateRender: false}}, {a + .05:.3f});')
    js.append(f'tl.to("#{n}", {{opacity: 0, x: 40, duration: .2, ease: "power2.in"}}, {a + dd - .22:.3f});')
    return htm, js
