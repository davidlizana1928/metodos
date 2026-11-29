"""Escenarios reutilizables (vacíos, sin personajes) en 2D con volumen, sacados de videos anteriores.

Uso en build.py:
    import escenarios as E
    E.usar(v.d, v.F)                 # Defs y filtros del Video (ensamble.py)
    svg = E.living(noche=False) + persona(...)

Cada escenario nuevo que se dibuje para un video y sirva para otros se agrega aquí (sin personajes),
con ids parametrizables para poder usarlo dos veces en el mismo video.
Catálogo: living (día/noche, ventanal al mar, lámpara, planta), exterior_playa (casa de madera y vidrio),
calle_cine_noche (cine antiguo con marquesina de bombillas). Más en motor/proyectos/*/build.py.
"""
from svgkit import lampara_pie, planta, mulberry32, tono

d = None
F = None


def usar(defs, filtros):
    global d, F
    d, F = defs, filtros


def living(noche=False, mar_id="olas", lampara_id="lampLuz"):
    r = mulberry32(5)
    if noche:
        muro = d.lineal("muroN", [(0, "#6f92ea", 1), (1, "#0c143a", 1)])
        cielo = d.lineal("cieloN", [(0, "#050a26", 1), (1, "#3a6cc8", 1)])
        mar = d.lineal("marN", [(0, "#1a5a9a", 1), (1, "#061a33", 1)])
        piso = d.lineal("pisoN", [(0, "#8a4a26", 1), (1, "#1a0d08", 1)])
    else:
        muro = d.lineal("muroD", [(0, "#ffd79a", 1), (1, "#e9935a", 1)])
        cielo = d.lineal("cieloD", [(0, "#8fd0ee", 1), (1, "#d8f0f6", 1)])
        mar = d.lineal("marD", [(0, "#14a3a8", 1), (1, "#0b6f86", 1)])
        piso = d.lineal("pisoD", [(0, "#b8672e", 1), (1, "#6a3416", 1)])
    olas = "".join(
        f'<path d="M{-60 + k * 140 + (i % 2) * 70} {840 + i * 34} q35 -10 70 0" stroke="{"#bfefff" if not noche else "#6fa8d8"}" stroke-width="5" fill="none" opacity=".55"/>'
        for i in range(10) for k in range(9))
    nubes = "" if noche else "".join(
        f'<ellipse cx="{150 + i * 210 + r() * 60:.0f}" cy="{470 + r() * 120:.0f}" rx="{90 + r() * 60:.0f}" ry="{22 + r() * 12:.0f}" fill="#fff" opacity=".75"/>' for i in range(5))
    luna = '<circle cx="760" cy="520" r="46" fill="#fdf3c8"/><ellipse cx="760" cy="900" rx="30" ry="120" fill="#fdf3c8" opacity=".25"/>' if noche else ""
    tablas = "".join(f'<path d="M0 {1400 + i * 70} H1080" stroke="#000" stroke-opacity=".18" stroke-width="3"/>' for i in range(8))
    return (f'<rect width="1080" height="1920" fill="{muro}"/>'
            f'<rect x="0" y="1180" width="1080" height="220" fill="{tono("#7a3a1a" if not noche else "#1a1f3a", 0)}" opacity=".35"/>'
            # ventanal
            f'<rect x="120" y="360" width="860" height="840" fill="{cielo}"/>{nubes}{luna}'
            f'<rect x="120" y="820" width="860" height="380" fill="{mar}"/>'
            f'<svg x="120" y="360" width="860" height="840" viewBox="120 360 860 840"><g id="{mar_id}">{olas}</g></svg>'
            '<path d="M120 360 H980 V1200 H120 Z M550 360 V1200" stroke="#3a2012" stroke-width="22" fill="none"/>'
            '<rect x="100" y="1196" width="900" height="26" fill="#4a2814"/>'
            f'<rect x="0" y="1380" width="1080" height="540" fill="{piso}"/>{tablas}'
            f'<ellipse cx="540" cy="1640" rx="470" ry="120" fill="{"#a8323c" if not noche else "#8a2a4a"}" opacity=".85"/>'
            f'<ellipse cx="540" cy="1640" rx="400" ry="92" fill="none" stroke="#f0c86a" stroke-width="6" opacity=".6"/>'
            + lampara_pie(d, 70, 1450, 520, encendida=True, gid=lampara_id)
            + planta(d, 1010, 1470, 300, seed=3))


def exterior_playa():
    r = mulberry32(9)
    cielo = d.lineal("cieloE", [(0, "#5aa6d8", 1), (.6, "#bfe3f0", 1), (1, "#f4e2c4", 1)])
    mar = d.lineal("marE", [(0, "#0f9aa2", 1), (1, "#0a6f84", 1)])
    arena = d.lineal("arena", [(0, "#f3d08e", 1), (1, "#d99a52", 1)])
    nubes = "".join(f'<ellipse cx="{r() * 1080:.0f}" cy="{180 + r() * 380:.0f}" rx="{120 + r() * 120:.0f}" ry="{30 + r() * 20:.0f}" fill="#fff" opacity="{.55 + r() * .35:.2f}"/>' for _ in range(9))
    olas = "".join(f'<path d="M{-80 + k * 160 + (i % 2) * 80} {900 + i * 26} q40 -10 80 0" stroke="#d6fbff" stroke-width="4" fill="none" opacity=".6"/>' for i in range(8) for k in range(9))
    vidrio = d.lineal("vidrio", [(0, "#cfeefc", 1), (.5, "#7fc3e6", 1), (1, "#3a7fa8", 1)])
    madera = d.vol("#b8662c", "h", .12)
    tablas = "".join(f'<path d="M430 {560 + i * 46} H1080" stroke="#7a3a14" stroke-width="4" opacity=".6"/>' for i in range(16))
    pasto = "".join(f'<path d="M{x} 1500 q{-10 + (x % 7) * 3} -60 {-4 + (x % 5) * 4} -110" stroke="#7a9a3a" stroke-width="5" fill="none"/>' for x in range(20, 400, 23))
    return (f'<rect width="1080" height="1920" fill="{cielo}"/><g id="nubes">{nubes}</g>'
            f'<rect y="880" width="1080" height="320" fill="{mar}"/><g id="olasE">{olas}</g>'
            f'<path d="M0 1150 Q300 1110 600 1150 T1080 1140 V1920 H0Z" fill="{arena}"/>'
            # casa
            f'<rect x="430" y="520" width="650" height="780" fill="{madera}"/>{tablas}'
            '<path d="M400 520 L1080 470 L1080 520 L430 540 Z" fill="#3a2012"/>'
            f'<rect x="470" y="600" width="250" height="380" fill="{vidrio}"/><rect x="760" y="600" width="280" height="380" fill="{vidrio}"/>'
            f'<rect x="470" y="1010" width="570" height="260" fill="{vidrio}"/>'
            '<path d="M470 600 h250 v380 h-250z M760 600 h280 v380 h-280z M470 1010 h570 v260 h-570z M755 1010 v260" stroke="#2a160a" stroke-width="10" fill="none"/>'
            '<path d="M500 640 L600 940 M800 640 L900 940" stroke="#fff" stroke-width="18" opacity=".25"/>'
            # terraza
            '<rect x="300" y="1300" width="780" height="40" fill="#8a4a20"/><rect x="300" y="1340" width="780" height="22" fill="#5a2a10"/>'
            '<path d="M300 1220 H1080 M300 1220 V1300 M480 1220 V1300 M660 1220 V1300 M840 1220 V1300 M1020 1220 V1300" stroke="#e8d8c0" stroke-width="7"/>'
            f'{pasto}')


def calle_cine_noche():
    r = mulberry32(21)
    cielo = d.lineal("cieloC", [(0, "#120a3a", 1), (1, "#3a1a6a", 1)])
    edif = "".join(
        f'<rect x="{x}" y="{y}" width="{w}" height="{1300 - y}" fill="{c}"/>' + "".join(
            f'<rect x="{x + 18 + i * 44}" y="{y + 24 + j * 58}" width="22" height="30" fill="#ffcf6a" opacity="{.35 + r() * .6:.2f}"/>'
            for i in range(int((w - 30) / 44)) for j in range(int((1250 - y) / 58)) if r() > .35)
        for x, y, w, c in [(0, 380, 230, "#2a1a4a"), (850, 340, 230, "#2a1a4a")])
    bombillas = "".join(f'<circle class="bomb" cx="{240 + i * 30}" cy="{c}" r="8" fill="#ffe9a8"/>' for i in range(21) for c in (700, 860))
    carteles = "".join(f'<rect class="cartel" id="cartel{i}" x="{262 + i * 190}" y="900" width="160" height="230" rx="6" fill="{c}"/>'
                       for i, c in enumerate(["#e0384f", "#2ab0c8", "#f0a526"]))
    acera = d.lineal("acera", [(0, "#3a2a4a", 1), (1, "#1a1028", 1)])
    reflejo = d.lineal("refl", [(0, "#ffcf6a", .45), (1, "#ffcf6a", 0)])
    farol = lambda x: (f'<path d="M{x} 1500 V880" stroke="#1a1a24" stroke-width="12"/><circle cx="{x}" cy="870" r="22" fill="#ffd98a"/>'
                       f'<circle cx="{x}" cy="870" r="70" fill="#ffd98a" opacity=".35" filter="{F["brillo"]}"/>')
    return (f'<rect width="1080" height="1920" fill="{cielo}"/>{edif}'
            # cine
            '<rect x="230" y="560" width="620" height="740" fill="#5a1a2a"/>'
            '<rect x="210" y="680" width="660" height="200" rx="10" fill="#1a0a14"/>'
            f'<g id="bombillas">{bombillas}</g>'
            '<rect x="250" y="720" width="580" height="120" fill="#f7e6b8"/>'
            f'<g id="carteles">{carteles}</g>'
            '<rect x="420" y="1150" width="240" height="150" fill="#2a0a14"/><rect x="430" y="1160" width="105" height="140" fill="#ffcf6a" opacity=".7"/><rect x="545" y="1160" width="105" height="140" fill="#ffcf6a" opacity=".7"/>'
            f'<rect y="1300" width="1080" height="620" fill="{acera}"/>'
            f'<rect x="230" y="1300" width="620" height="400" fill="{reflejo}"/>'
            + farol(110) + farol(970))