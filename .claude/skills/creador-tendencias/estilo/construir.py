#!/usr/bin/env python3
"""construir.py - estilo «Toon de cine» de creador-tendencias: guion.json -> MP4 9:16.

    python3 construir.py <carpeta>                 # lee <carpeta>/guion.json, deja <carpeta>/video.mp4
    python3 construir.py <carpeta> --sin-render    # valida, arma el proyecto y corre check, sin render
    --forzar                                       # renderiza aunque haya avisos de coherencia
    --sin-frames                                   # no corre validar_frames.mjs (no recomendado)

Pasos: valida el guion (validar_guion.py: estructura, repeticiones, hilo) y la coherencia de escenas -> voz Alex por frase (Kokoro em_alex) -> música propia (numpy)
-> proyecto HyperFrames: cada frase es un plano toon 2D (motor propio toon/toon.js: personajes
cartoon con pose y emoción, lugares por capas con paralaje, objetos de la historia, cámara de cine)
con palabra clave, subtítulos palabra a palabra, insertos ligados al guion (insertos.py), grano, destellos,
barra y tarjeta del título -> validar_frames.mjs (texto cortado, fuera de zona segura, caras tapadas,
personajes fuera de cuadro, hoja de contactos) -> render.

guion.json (el reparto se define una vez; cada escena es una línea):
{
 "titulo": "Perdida", "anio": 2014, "tipo": "película" | "serie",
 "animo": "suspenso" | "drama" | "accion" | "misterio" | "emocion" | "terror" | "comedia",
 "paleta": {"a": "#0e3a52", "b": "#c8783c", "acento": "#ffb347"},
 "reparto": {"marido": "hombre pelo=corto colorPelo=castano ropa=#3b5a7a",
             "esposa": "mujer colorPelo=rubio ropa=#c8c0b0"},
 "frases": [
   {"texto": "Cinco años de casados, y tu esposa desaparece en el aniversario.", "clave": "DESAPARECE",
    "escena": "sala noche | marido:buscar:miedo | cartel@0.7 | acercar",
    "inserto": "titular Desaparece en su aniversario"},
   {"texto": "Imagina que la policía te mira a ti…", "kicker": "IMAGINA QUE…", "promesa": true, "escena": "..."},
   ...,
   {"texto": "...", "estribillo": true, "escena": "..."},          # clímax que paga la promesa, último tercio
   {"texto": "Y justo cuando…", "escena": "..."},
   {"texto": "Perdida: un thriller que te hace dudar de todos.", "titulo": true, "escena": "sala noche | esposa:parado:neutral | | general"},
   {"texto": "Después de cinco años, ¿le creerías?", "clave": "¿LE CREERÍAS?", "escena": "..."},   # bucle con la frase 1
   {"texto": "Envíasela a quien confía ciegamente en su pareja.", "compartir": true, "escena": "..."}   # invitación a compartir, al final
 ]
}
Escena: "lugar [noche|dia|tarde] [lluvia|nieve] [extrasN] | rol:pose:emoción[@x[~x2]][<|>], ... | objeto[@x][+], ... | cámara[>cámara2] [temblor]"
  @x~x2   recorrido: el personaje entra, cruza o sale del cuadro durante la frase (x de -1.4 a 1.4; fuera de cuadro ±1.3)
  extrasN figurantes que cruzan el fondo (N de 1 a 6; «extras» = 3)
  obj@x+  el objeto aparece a mitad de frase (la maleta, la carta, el arma)
  a>b     dos planos en la frase: corta de la cámara a a la b a la mitad
  detalle cámara de manos u objeto dentro de un foco circular
  nubes, pajaros  fondo vivo que cruza el cielo
(x de -1 a 1; < o > = mira y camina hacia ese lado). Opciones en ESTILO.md.
Inserto (opcional, uno por frase): "<tipo> <dato>", tipos en insertos.py (contador, mapa, documento, titular,
telefono, mensaje, numero, pasaportes, foto, pulso, dato, lista, mira).
"""
import hashlib, html, json, math, os, pathlib, random, re, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

import numpy as np
import soundfile as sf

AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import insertos  # noqa: E402
import voz as voz_alex  # noqa: E402
PLANTILLA = AQUI / "plantilla"
SFX = AQUI.parent.parent / "media-use" / "audio" / "assets" / "sfx"
HF_VOZ = "hyperframes@0.9.104"          # versión con la que la voz Alex salió fluida (04-12-2026)
CLI = AQUI.parent.parent / "hyperframes" / "scripts" / "plugin-cli.mjs"
SR = 48000
W, H = 1080, 1920
PANEL_Y, PANEL_H = 734, 452             # franja 2,39:1 centrada en la zona segura de TikTok
PAUSA, PAUSA_SUSP = 0.12, 0.35
COLA = 0.2                              # segundos de imagen después de la última frase
CIERRE_MAX = 8.0                        # segundos máximos desde el título hasta el final: título, pregunta y compartir

ANIMOS = {  # bpm, acordes (midi de la fundamental, menor=1)
    "suspenso": (92, [(57, 1), (53, 0), (60, 0), (55, 0)]),
    "misterio": (84, [(50, 1), (46, 0), (53, 0), (52, 1)]),
    "drama":    (76, [(52, 1), (48, 0), (55, 0), (50, 1)]),
    "emocion":  (80, [(48, 0), (55, 0), (57, 1), (53, 0)]),
    "accion":   (118, [(45, 1), (41, 0), (48, 0), (43, 0)]),
    "terror":   (70, [(49, 1), (50, 1), (49, 1), (44, 0)]),
    "comedia":  (108, [(48, 0), (53, 0), (55, 0), (48, 0)]),
}


def run(cmd, **kw):
    return subprocess.run(cmd, check=True, capture_output=True, text=True, **kw)


def dur(wav):
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(wav)]).stdout)


# ───────────────────────── voz ─────────────────────────
def voz_por_frase(frases, tmp):
    piezas, t, tiempos = [], 0.0, []
    for i, f in enumerate(frases):
        texto = f["texto"].strip()
        # La caché lleva el texto en el nombre: si la frase cambia, la voz se vuelve a generar (antes quedaba la voz vieja).
        h = hashlib.sha1(f"{texto}|em_alex|1.1".encode()).hexdigest()[:10]
        crudo, norm = tmp / f"{i:02d}-{h}.wav", tmp / f"{i:02d}-{h}n.wav"
        if not norm.exists():
            run(["npx", "--yes", HF_VOZ, "tts", texto.rstrip("…").strip() + ("." if texto.endswith("…") else ""),
                 "--voice", "em_alex", "--lang", "es", "--speed", "1.1", "-o", str(crudo)])
            run(["ffmpeg", "-v", "error", "-y", "-i", str(crudo), "-ar", str(SR), "-ac", "1", str(norm)])
        x, _ = sf.read(norm)
        pausa = PAUSA_SUSP if texto.endswith("…") else PAUSA
        pausa = max(pausa, float(f.get("espera", 0)))  # silencio extra tras la frase (p. ej., tiempo para responder una trivia)
        tiempos.append({"inicio": t, "fin": t + len(x) / SR})
        piezas += [x, np.zeros(int(pausa * SR))]
        t += len(x) / SR + pausa
    return np.concatenate(piezas), tiempos, t


def voz(g, d):
    """Voz Alex fluida por párrafos (voz.py). Si el modelo con tiempos no está, vuelve a la voz por frase y lo avisa."""
    tmp = d / "_voz"
    tmp.mkdir(exist_ok=True)
    try:
        y, tiempos, avisos = voz_alex.sintetizar(g, tmp)
        t = len(y) / SR
        rit = [x["ritmo"] for x in tiempos]
        print(f"voz fluida: {np.mean(rit):.1f} sílabas/s (de {min(rit):.1f} a {max(rit):.1f})")
        for x in avisos:
            print("AVISO VOZ:", x)
    except Exception as ex:  # sin red o sin el paquete: la voz anterior sirve, pero se dice
        print(f"AVISO VOZ: no se pudo usar la voz fluida ({ex}); sale la voz por frase, con menos ritmo")
        y, tiempos, t = voz_por_frase(g["frases"], tmp)
    sf.write(tmp / "voz_cruda.wav", y, SR)
    run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp / "voz_cruda.wav"), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
         "-ar", str(SR), str(d / "assets" / "voz.wav")])
    return tiempos, t


def palabras(texto, a, b):
    ws = texto.split()
    pesos = [len(w.strip("¿?¡!.,;:…«»\"")) + 2 for w in ws]
    tot, t, out = sum(pesos), a, []
    for w, p in zip(ws, pesos):
        dt = (b - a) * p / tot
        out.append((w, t, t + dt))
        t += dt
    return out


# ───────────────────────── música ─────────────────────────
def musica(animo, total, t_titulo, d):
    bpm, acordes = ANIMOS.get(animo, ANIMOS["suspenso"])
    beat, n = 60 / bpm, int(total * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(7)
    y = np.zeros(n)
    compas = 4 * beat
    f = lambda m: 440 * 2 ** ((m - 69) / 12)
    for k in range(int(total / compas) + 1):
        raiz, menor = acordes[k % len(acordes)]
        a, b = int(k * compas * SR), min(n, int((k + 1) * compas * SR) + int(.4 * SR))
        if a >= n:
            break
        tt = t[a:b] - t[a]
        env = np.minimum(1, tt / .6) * np.minimum(1, (tt[-1] - tt + 1e-3) / .5)
        for m in (raiz, raiz + 3 + (0 if menor else 1), raiz + 7, raiz + 12):
            fr = f(m)
            y[a:b] += env * .06 * (np.sin(2 * np.pi * fr * tt) + .35 * np.sin(2 * np.pi * 2 * fr * tt + .3)
                                    + .15 * np.sin(2 * np.pi * 3.01 * fr * tt))
        y[a:b] += env * .05 * np.sin(2 * np.pi * f(raiz - 12) * tt)
    for k in range(int(total / beat)):          # pulso grave + aire en contratiempo
        a = int(k * beat * SR)
        L = min(int(.35 * SR), n - a)
        if L <= 0:
            break
        tt = np.arange(L) / SR
        y[a:a + L] += .22 * np.exp(-tt * 9) * np.sin(2 * np.pi * (55 + 40 * np.exp(-tt * 30)) * tt)
        h = a + int(beat / 2 * SR)
        Lh = min(int(.05 * SR), n - h)
        if Lh > 0:
            y[h:h + Lh] += .02 * rng.standard_normal(Lh) * np.exp(-np.arange(Lh) / SR * 80)
    r0 = max(0, int((t_titulo - 2.5) * SR))      # subida antes del título
    r1 = min(n, int(t_titulo * SR))
    if r1 > r0:
        tt = np.arange(r1 - r0) / SR
        y[r0:r1] += .05 * (tt / tt[-1]) ** 2 * rng.standard_normal(r1 - r0)
    fade = int(1.5 * SR)
    y[-fade:] *= np.linspace(1, 0, fade)
    y[:int(.3 * SR)] *= np.linspace(0, 1, int(.3 * SR))
    y = y / (np.abs(y).max() + 1e-9) * .32
    sf.write(d / "assets" / "musica.wav", np.stack([y, y], 1), SR)


# ───────────────────────── HTML ─────────────────────────
def e(s):
    return html.escape(str(s), quote=True)


CAMS = ["acercar", "medio", "orbitar", "lateral", "primer_plano", "contrapicado", "general", "picado"]
LUGARES = {"calle", "sala", "comedor", "dormitorio", "comisaria", "interrogatorio", "sotano", "bosque", "selva", "carretera",
           "ciudad", "hospital", "nave", "espacio", "playa", "aula", "bar", "aeropuerto", "avion", "templo", "base", "desierto",
           "muralla", "pista", "boveda", "villa", "cueva", "cueva_agua", "ataud", "celda", "bahia", "tienda", "monumento", "ferry", "prado", "aldea", "metro", "anden", "lago", "distrito", "cosecha", "capitolio", "arena", "canon", "cabina", "cafe", "banco", "bano",
           "pasillo", "oficina", "sala_juntas", "sala_castigo",
           "barrio_pastel", "bano_pastel", "cuarto_pastel", "casa_modelo", "boda", "cabina_camion",
           "casa_nevada", "cielo_navidad", "taller_polo", "jugueteria", "juzgado", "bano_casa",
           "autopista", "bus_dentro", "bus_volante", "puente_cortado", "escenario", "casino", "mansion", "oficina_lujo", "cuadrilatero"}
POSES = {"parado", "caminar", "correr", "sentado", "senalar", "sorpresa", "miedo", "llorar", "hablar", "telefono", "pelear",
         "agachado", "acostado", "buscar", "linterna", "abrazar", "pensar", "gritar", "flotar", "bajar"}
EMOS = {"neutral", "feliz", "triste", "miedo", "enojo", "sorpresa", "decidido", "grito"}
PROPS = {"nave_alien", "logograma", "bomba_estelar", "sol_moribundo", "proyector", "carta", "caja_fotos", "rover_lunar", "mesa_ocho", "zona_oscura", "maletero", "tiburon", "tren_polar", "campana", "tablero_juego", "dado_cae", "ficha_avanza", "mono_selva", "mosquitos", "rinoceronte", "enredadera_crece", "dados", "guante", "pulsera_gato","casa_rodante", "patrulla", "auto", "cama", "mesa", "laberinto", "serpientes", "reloj", "cartel", "pizarra",
         "puerta", "sombra", "arbol", "fogata", "pelota", "avion", "incendio", "trineo", "arbol_navidad", "chimenea", "tripode", "cajero", "restos", "nucleo", "bloques", "grieta",
         "nubes", "pajaros", "estante", "libros_caen", "polvo", "maizal", "cohete", "planeta", "tierra", "agujero_negro",
         "agujero_gusano", "ola", "maleta", "bomba_maleta", "pistola", "puerta_roja", "dinero", "pantalla", "luces", "libro", "huellas", "lupa", "mancha", "bicicleta", "cuervos", "aguila", "cartel_ojos", "agujero_lago", "vhs", "cornucopia", "mutos", "caza", "escuadron", "blindado", "bota", "telefono_publico", "laser", "cadena", "sierra", "grabadora", "maquina_tiempo", "maquina_88", "torre_reloj", "cara_arcilla", "jeringa",
         "ascensor", "memoria_partida", "terminal", "mesa_juntas", "parlante", "tele_gemela", "nota", "alarma", "puerta_salida", "dentro_tele",
         "votos", "espejo", "holograma", "muneco", "cafe_derrama", "mostrador", "groseria", "voto_doble", "mogwai", "gremlin", "auto_viejo", "tablero", "zapatos", "invitacion", "discurso",
         "traje_rojo", "santa_cae", "traje_nieve", "trineo_vuela", "duendes", "letra_chica", "identidad", "calendario", "balanza", "afeitada", "mazo", "estrado", "saco_regalos", "boca_chimenea", "contrato",
         "bus_bomba", "velocimetro", "salto_auto", "disparo", "volante", "coche_latas", "tramo_falta", "salto_bus", "vueltas", "bajo_bus", "sin_gasolina", "camara_espia", "bomba_oculta",
         "anillo", "rebobina", "ruleta", "premio", "intentos", "pastillas", "gemela", "botellazo", "recuerda", "caja_secreta", "anillo_cae", "rebobina_corta", "capsula", "celular", "mechero", "cuchara", "bote", "cabeza_papel", "mogwai", "gremlin", "gremlin_blanco"} | {f"salida{n}" for n in range(9)}
TIPOS = {"hombre", "mujer", "nino", "nina", "anciano", "anciana", "oveja", "oso"}
ANIMALES = {"oveja", "oso"}
PJ_RE = re.compile(r"^(\w+(?:>\w+)?)(?::(\w*(?:\+\w+)?))?(?::(\w*(?:\+\w+)?))?(?:@(-?[\d.]+)(?:~(-?[\d.]+))?)?(?:#([\d.]+|\?)(?:_([\d.]+))?)?([<>])?$")


def parse_pj(desc):
    """'hombre barba ropa=#5a4632' -> {'tipo': 'hombre', 'barba': True, 'ropa': '#5a4632'}"""
    t = desc.split()
    o = {"tipo": t[0]}
    for x in t[1:]:
        k, _, v = x.partition("=")
        o[k] = v if v else True
    return o


# Personajes ficticios (juguetes, héroes, mutantes, criaturas, animales): aluden al original sin copiarlo,
# pero con rasgos suficientes para no confundirse con una persona común.
DISTINTIVOS = {"capa", "antifaz", "mascara", "emblema", "forma", "armadura", "reactor", "aura", "brillo", "guantes", "botas",
               "cinturon", "sombrero", "panuelo", "estampado", "juguete", "robot", "alas", "cola", "orejas", "hocico",
               "bigotes", "cuernos", "colmillos", "un_ojo", "antena", "capucha", "cicatriz", "arma", "panel", "pelaje", "casco",
               "careta", "yelmo", "alasMec", "lana", "cara", "campana"}
FANTASIA = DISTINTIVOS - {"guantes", "botas", "cinturon", "sombrero", "panuelo", "estampado", "cicatriz", "casco", "capucha", "careta"}
MIN_RASGOS = 4


def rasgos(o):
    r = {k for k in o if k in DISTINTIVOS}
    if piel_no_humana(o.get("piel")):
        r.add("piel")  # verde, azul, gris...
    return r


def piel_no_humana(c):
    c = str(c or "")
    if not re.fullmatch(r"#[0-9a-fA-F]{6}", c):
        return False
    r, g, b = (int(c[k:k + 2], 16) for k in (1, 3, 5))
    return not (r > g > b and r - b > 25)  # los tonos de piel humanos van de rojo a amarillo


def ficticio(o):
    if o.get("tipo") in ANIMALES and not o.get("ficticio"):
        return False  # un animal real (oso, oveja) lleva pelaje o lana sin ser de fantasía
    return bool(o.get("ficticio") or FANTASIA & set(o))


def revisar_reparto(g):
    """Error si un personaje ficticio tiene menos de 4 rasgos distintivos."""
    err = []
    for rol, d in (g.get("reparto") or {}).items():
        o = parse_pj(d)
        if o["tipo"] not in TIPOS:
            err.append(f"reparto «{rol}»: tipo «{o['tipo']}» no existe")
        if ficticio(o) and len(rasgos(o)) < MIN_RASGOS:
            err.append(f"reparto «{rol}»: personaje ficticio poco detallado ({len(rasgos(o))} rasgos: "
                       f"{', '.join(sorted(rasgos(o))) or 'ninguno'}; mínimo {MIN_RASGOS} de silueta, colores, accesorio y rostro)")
    return err


# Firma visual: lo que hace reconocible la obra sin nombrarla (lugares, personajes, objetos y escenas característicos).
SELLO_HUMANO = {"barba", "lentes", "aviador", "casco_piloto", "estampado", "placa", "gorra", "gorro", "saco", "corbata", "chaleco", "casco", "sombrero", "panuelo",
                "guantes", "botas", "cinturon", "capucha", "cicatriz", "escala", "careta", "cuello", "credencial", "bigote"}


def sello(o):
    """Rasgos que distinguen a un humano de otro (además de la ropa)."""
    r = {k for k in o if k in SELLO_HUMANO}
    if o.get("pelo") in ("calvo", "melena", "coletas", "mono", "rizado", "ninguno", "largo"):
        r.add("pelo")
    if o.get("colorPelo") in ("rojo", "rubio", "blanco", "gris") or str(o.get("colorPelo", "")).startswith("#"):
        r.add("colorPelo")
    return r


# Tratamiento por género: cada obra se cuenta a su manera (cámara, luz, temblor, música y gancho).
# firma.tratamiento = {"genero": ["drama"] (1 o 2, el principal primero), "tono": "...", "gancho": familia, "por_que": "..."}
TRATAMIENTOS = {
    #                 ánimos de música                       cámaras de firma (mín.)                                   temblor   noche (mín., máx.)
    "terror":          ({"terror", "suspenso", "misterio"}, ({"acercar", "primer_plano", "picado"}, 6),               (2, 6), (0.6, 1.0)),
    "suspenso":        ({"suspenso", "misterio"},           ({"acercar", "primer_plano", "lateral"}, 5),              (1, 4), (0.0, 1.0)),
    "accion":          ({"accion", "suspenso"},             ({"contrapicado", "orbitar", "lateral", "aerea"}, 4),     (4, 8), (0.0, 1.0)),
    "comedia":         ({"comedia", "emocion"},             ({"medio", "lateral", "picado"}, 6),                      (0, 3), (0.0, 0.5)),
    "drama":           ({"drama", "emocion"},               ({"primer_plano", "medio", "acercar"}, 7),                (0, 2), (0.0, 1.0)),
    "ciencia_ficcion": ({"suspenso", "misterio", "accion", "emocion"}, ({"general", "aerea", "orbitar", "contrapicado"}, 6), (2, 7), (0.0, 1.0)),
    "animacion":       ({"comedia", "emocion", "accion"},  ({"medio", "orbitar", "contrapicado", "lateral"}, 5),     (0, 4), (0.0, 0.5)),
}
GENERO_ALIAS = {"thriller": "suspenso", "crimen": "suspenso", "policial": "suspenso", "misterio": "suspenso",
                "superheroes": "accion", "aventura": "accion", "belico": "accion", "guerra": "accion",
                "romance": "drama", "biografia": "drama", "musical": "drama", "historica": "drama",
                "fantasia": "ciencia_ficcion", "familiar": "animacion", "infantil": "animacion"}
FAMILIAS_GANCHO = {"curiosidad", "identidad", "valor", "pregunta", "giro", "yt-script"}


def genero_visible(g):
    """Género principal para la tarjeta del título (ciencia ficción, terror, comedia…), tal como lo declara la ficha."""
    gs = ((g.get("firma") or {}).get("tratamiento") or {}).get("genero")
    gs = [gs] if isinstance(gs, str) else (gs or [])
    if not gs:
        return ""
    g0 = str(gs[0]).replace("_", " ")
    return {"ciencia ficcion": "ciencia ficción", "accion": "acción", "animacion": "animación", "fantasia": "fantasía",
            "biografia": "biografía", "belico": "bélico", "historica": "histórica"}.get(_plano(g0), g0)


def revisar_tratamiento(g, esc):
    t = (g.get("firma") or {}).get("tratamiento")
    if not isinstance(t, dict):
        return ["tratamiento: falta «firma.tratamiento» (género, tono, familia de gancho y por qué): cada obra se cuenta a su manera (ver ESTILO.md § Tratamiento por género)"]
    err = []
    gs = t.get("genero")
    gs = [gs] if isinstance(gs, str) else (gs or [])
    gs = [GENERO_ALIAS.get(_plano(x).replace(" ", "_").replace("-", "_"), _plano(x).replace(" ", "_").replace("-", "_")) for x in gs]
    malos = [x for x in gs if x not in TRATAMIENTOS]
    if not gs or len(gs) > 2 or malos:
        return [f"tratamiento: «genero» lleva 1 o 2 géneros de {sorted(TRATAMIENTOS)} (o sus alias: {sorted(GENERO_ALIAS)}); revisa {malos or gs}"]
    if len(str(t.get("tono", "")).split()) < 4:
        err.append("tratamiento: describe el «tono» de la obra en 4 palabras o más (ej. «nostálgico y luminoso, con humor tierno»)")
    if len(str(t.get("por_que", "")).split()) < 10:
        err.append("tratamiento: explica en «por_que» (10 palabras o más) por qué este tratamiento calza con esta obra y no con otra")
    if t.get("gancho") not in FAMILIAS_GANCHO:
        err.append(f"tratamiento: «gancho» es la familia del gancho elegido: {sorted(FAMILIAS_GANCHO)} (ver ganchos-plantillas.md)")
    T = [TRATAMIENTOS[x] for x in gs]
    animos = set().union(*(x[0] for x in T))
    if g.get("animo", "suspenso") not in animos:
        err.append(f"tratamiento: el ánimo de la música «{g.get('animo', 'suspenso')}» no calza con {gs}: usa {sorted(animos)}")
    idx = [i for i, f in enumerate(g["frases"]) if not f.get("titulo")]
    n = len(idx) or 1
    cams = [esc[i]["camara"] for i in idx]
    firma = set().union(*(x[1][0] for x in T))
    minimo = min(x[1][1] for x in T)
    usados = sum(1 for c in cams if c in firma)
    if usados < minimo:
        err.append(f"tratamiento: {gs} pide {minimo} planos o más con {sorted(firma)}; hay {usados}. Cambia cámaras donde la frase lo permita")
    tem = sum(1 for i in idx if esc[i]["temblor"])
    lo, hi = min(x[2][0] for x in T), max(x[2][1] for x in T)
    if not lo <= tem <= hi:
        err.append(f"tratamiento: {gs} lleva entre {lo} y {hi} temblores; hay {tem}")
    noc = sum(1 for i in idx if esc[i].get("noche")) / n
    nlo, nhi = min(x[3][0] for x in T), max(x[3][1] for x in T)
    if not nlo <= noc <= nhi:
        err.append(f"tratamiento: {gs} pide entre {round(nlo * 100)} % y {round(nhi * 100)} % de escenas de noche; hay {round(noc * 100)} %")
    return err


def revisar_firma(g, esc):
    f = g.get("firma")
    if not isinstance(f, dict):
        return ["firma: falta «firma» en guion.json (lugares, personajes, objetos y escenas característicos de la obra; ver ESTILO.md § Firma visual)"]
    err, reparto = [], {k: parse_pj(v) for k, v in (g.get("reparto") or {}).items()}
    usados_l = {e["lugar"] for e in esc}
    usados_p = {o.get("rol") for e in esc for o in e["personajes"]}
    usados_o = {p["nombre"] for e in esc for p in e["props"]}
    ins = " ".join(str(x.get("inserto", "")) for x in g["frases"]).lower()
    lug, pjs, obj, mom = f.get("lugares") or [], f.get("personajes") or [], f.get("objetos") or [], f.get("escenas") or []
    if len(lug) < 2:
        err.append("firma: anota al menos 2 lugares característicos de la obra")
    for x in lug:
        if x not in LUGARES:
            err.append(f"firma: el lugar «{x}» no existe en el motor: dibújalo en toon/toon.js")
        elif x not in usados_l:
            err.append(f"firma: el lugar característico «{x}» no aparece en ninguna escena")
    if len(pjs) < 2:
        err.append("firma: anota al menos 2 personajes característicos")
    for x in pjs:
        o = reparto.get(x)
        if not o:
            err.append(f"firma: «{x}» no está en el reparto")
            continue
        if x not in usados_p:
            err.append(f"firma: el personaje característico «{x}» no aparece en ninguna escena")
        if not ficticio(o) and len(sello(o)) < 2:
            err.append(f"firma: «{x}» se parece a cualquier persona: dale al menos 2 rasgos de su personaje (peinado, barba, lentes, saco, placa, casco, cicatriz…)")
    if not obj:
        err.append("firma: anota al menos 1 objeto característico (objeto del motor o dato de un inserto)")
    for x in obj:
        if x not in usados_o and str(x).lower() not in ins:
            err.append(f"firma: el objeto característico «{x}» no se ve (ni como objeto en una escena ni en un inserto)")
    if len(mom) < 3:
        err.append("firma: anota al menos 3 escenas características de la obra (frase y momento)")
    for m in mom:
        n = m.get("frase") if isinstance(m, dict) else None
        if not isinstance(n, int) or not 1 <= n <= len(g["frases"]) or g["frases"][n - 1].get("titulo"):
            err.append(f"firma: escena característica mal indicada: {m}")
        elif not m.get("momento"):
            err.append(f"firma: la escena de la frase {n} no dice qué momento de la obra recrea")
    # Momentos clave contados con detalle (2 frases seguidas o más cada uno), el tema y lo que se omitió por spoiler.
    claves = f.get("claves") or []
    if len(claves) < 2:
        err.append("firma: anota al menos 2 «claves»: los momentos importantes de la obra contados con detalle, cada uno en 2 frases seguidas o más (ver ESTILO.md § Momentos clave)")
    for c in claves:
        fs = c.get("frases") if isinstance(c, dict) else None
        if not isinstance(fs, list) or len(fs) < 2 or not all(isinstance(x, int) for x in fs):
            err.append(f"firma: el momento clave {c} debe ocupar 2 frases seguidas o más")
        elif fs != list(range(fs[0], fs[0] + len(fs))):
            err.append(f"firma: el momento clave «{c.get('momento')}» debe ir en frases seguidas: {fs}")
        elif not 1 <= fs[0] or fs[-1] > len(g["frases"]) - 1 or any(g["frases"][x - 1].get("titulo") for x in fs):
            err.append(f"firma: el momento clave «{c.get('momento')}» cae fuera de la historia (ni el título ni la pregunta final): {fs}")
        elif not c.get("momento"):
            err.append(f"firma: el momento clave de las frases {fs} no dice qué momento cuenta")
    if not str(f.get("tema") or "").strip():
        err.append("firma: anota el «tema» de la obra (el conflicto de fondo que se explica sin spoiler)")
    if not isinstance(f.get("spoilers"), list) or not f["spoilers"]:
        err.append("firma: anota en «spoilers» lo que se omitió a propósito (giros, revelaciones, final)")
    if not f.get("paleta"):
        err.append("firma: anota la paleta de la obra (colores con que se recuerda)")
    err += revisar_ficha(g, f, reparto)
    err += revisar_ambiente(f, lug, pjs)
    return err


CAMPOS_AMBIENTE = ("luz", "clima", "color")


def revisar_ambiente(f, lug, pjs):
    """Ambiente y caracterización por escenario (pedido del usuario, 10-12-2026): cada lugar de la firma
    tiene su luz, clima y color, y cada personaje dice cómo cambia en el lugar donde aparece.
    Ver SKILL.md § 4 a c y ESTILO.md § Ambiente y caracterización."""
    err = []
    amb = f.get("ambiente")
    if not isinstance(amb, dict) or not amb:
        return ["ambiente: falta «firma.ambiente» (luz, clima y color de cada lugar de la firma; ver ESTILO.md § Ambiente y caracterización)"]
    for x in lug:
        d = amb.get(x)
        if not isinstance(d, dict):
            err.append(f"ambiente: falta el ambiente del lugar «{x}» en «firma.ambiente»")
            continue
        falta = [c for c in CAMPOS_AMBIENTE if not str(d.get(c) or "").strip()]
        if falta:
            err.append(f"ambiente: el lugar «{x}» necesita {', '.join(falta)} propios (no un fondo genérico)")
    car = f.get("caracterizacion")
    if not isinstance(car, dict) or not car:
        return err + ["ambiente: falta «firma.caracterizacion» (cada personaje de la firma con su «ambiente» y sus «rasgos_en_escena»)"]
    for x in pjs:
        c = car.get(x)
        if not isinstance(c, dict):
            err.append(f"ambiente: falta la caracterización de «{x}» en «firma.caracterizacion»")
            continue
        if c.get("ambiente") not in lug:
            err.append(f"ambiente: «{x}» necesita un «ambiente» que sea uno de los lugares de la firma")
        if len(str(c.get("rasgos_en_escena") or "").split()) < 6:
            err.append(f"ambiente: describe en «rasgos_en_escena» cómo cambia «{x}» en su ambiente (6 palabras o más)")
    return err


def _plano(s):
    import unicodedata
    return "".join(c for c in unicodedata.normalize("NFD", str(s).lower()) if unicodedata.category(c) != "Mn")


def revisar_ficha(g, f, reparto):
    """Ficha experta: quien escribe conoce la obra de principio a fin (final incluido, solo para uso interno),
    cuenta con detalle los hitos seguros y deja fuera los spoilers. Ver SKILL.md § 0 (🎓) y ESTILO.md § Ficha experta."""
    fi = f.get("ficha")
    if not isinstance(fi, dict):
        return ["ficha: falta «firma.ficha» (actos, hitos, personajes, fuentes y palabras_spoiler): conoce la obra de principio a fin antes de escribir (ver ESTILO.md § Ficha experta)"]
    err, fr = [], g["frases"]
    n, ult = len(fr), len(fr)
    actos = fi.get("actos") or []
    if len(actos) < 3 or any(len(str(a).split()) < 15 for a in actos):
        err.append("ficha: «actos» necesita los 3 actos de la obra, final incluido, con 15 palabras o más cada uno (uso interno: nunca va a la voz)")
    hitos = fi.get("hitos") or []
    if len(hitos) < 6:
        err.append(f"ficha: anota al menos 6 «hitos» de la obra de principio a fin (hay {len(hitos)})")
    seg = spo = 0
    justo = [i + 1 for i, x in enumerate(fr) if "y justo cuando" in _plano(x.get("texto", ""))]
    for h in hitos:
        if not isinstance(h, dict) or not h.get("hito"):
            err.append(f"ficha: hito mal indicado: {h}")
            continue
        t, a, fs = h.get("tipo"), h.get("acto"), h.get("frases") or []
        nom = h["hito"]
        if t not in ("seguro", "insinuado", "spoiler") or a not in (1, 2, 3):
            err.append(f"ficha: el hito «{nom}» necesita tipo (seguro, insinuado o spoiler) y acto (1, 2 o 3)")
            continue
        if any(not isinstance(x, int) or not 1 <= x <= n or fr[x - 1].get("titulo") for x in fs):
            err.append(f"ficha: el hito «{nom}» apunta a frases que no existen o al título: {fs}")
            continue
        if t == "seguro":
            seg += 1
            if a == 3:
                err.append(f"ficha: el hito «{nom}» es del tercer acto: es spoiler (cuéntalo como «insinuado» en el «Y justo cuando…» o déjalo fuera)")
            if not fs:
                err.append(f"ficha: el hito seguro «{nom}» no se cuenta en ninguna frase: cuéntalo o márcalo como omitido (spoiler)")
        elif t == "insinuado":
            if any(x not in justo for x in fs):
                err.append(f"ficha: el hito insinuado «{nom}» solo puede ir en la frase «Y justo cuando…» (sin revelarlo)")
        else:
            spo += 1
            if fs:
                err.append(f"ficha: el hito «{nom}» es spoiler y aparece en las frases {fs}: sácalo del guion")
    if hitos and seg < 4:
        err.append(f"ficha: solo {seg} hitos seguros contados; la reseña necesita 4 o más con detalle")
    if hitos and spo < 2:
        err.append("ficha: marca al menos 2 hitos «spoiler» (giro, revelación, clímax, final): demuestra que se conoce la obra completa y qué se omite")
    pj = fi.get("personajes") or {}
    for x in f.get("personajes") or []:
        d = pj.get(x) if isinstance(pj, dict) else None
        if not d or len(str(d).split()) < 10:
            err.append(f"ficha: describe a «{x}» en «personajes» con 10 palabras o más: quién es, qué quiere y sus rasgos de firma (traje, colores, accesorio)")
    fu = fi.get("fuentes") or []
    if len(fu) < 2:
        err.append("ficha: anota 2 «fuentes» o más con que se verificaron la trama y las cifras")
    pal = [w for w in (fi.get("palabras_spoiler") or []) if str(w).strip()]
    if len(pal) < 3:
        err.append("ficha: anota 3 «palabras_spoiler» o más (nombres, objetos o hechos que delatan el giro); el guion no puede decirlas")
    texto = _plano(" ".join(str(x.get("texto", "")) + " " + str(x.get("inserto", "")) + " " + str(x.get("clave", "")) for x in fr))
    for w in pal:
        if re.search(rf"\b{re.escape(_plano(w).strip())}\b", texto):
            err.append(f"ficha: el guion dice «{w}», que está en palabras_spoiler: reescribe esa frase")
    # Detalle en los momentos clave: al menos un dato concreto (cifra, inserto u objeto en escena) por momento.
    for c in f.get("claves") or []:
        fs = [x for x in (c.get("frases") or []) if isinstance(x, int) and 1 <= x <= n] if isinstance(c, dict) else []
        if fs and not any(re.search(r"\d", fr[x - 1].get("texto", "")) or fr[x - 1].get("inserto") or len(str(fr[x - 1].get("escena", "")).split("|")) > 2 and str(fr[x - 1].get("escena", "")).split("|")[2].strip() for x in fs):
            err.append(f"ficha: el momento clave «{c.get('momento')}» no tiene ningún detalle concreto (cifra, inserto u objeto en escena)")
    return err


def escenas(g):
    """Convierte 'lugar flags | pj:pose:emoción@x>, ... | prop@x, ... | cámara [temblor]' en dicts.
    Devuelve (escenas, errores). Si una frase no trae escena, repite la anterior con otra cámara."""
    reparto = {k: parse_pj(v) for k, v in (g.get("reparto") or {}).items()}
    out, errores, previa = [], revisar_reparto(g), None
    for i, f in enumerate(g["frases"]):
        txt = f.get("escena")
        if not txt:
            if previa is None:
                errores.append(f"frase {i + 1}: falta la escena")
                previa = {"lugar": "calle", "noche": True, "personajes": [], "props": [], "camara": "general"}
            e = dict(previa, camara=CAMS[i % len(CAMS)], temblor=False)
            e.pop("inserto", None)
            if f.get("inserto") and not f.get("titulo"):
                e["inserto"] = f["inserto"]
                errores += [f"frase {i + 1}: inserto {x}" for x in insertos.errores(f["inserto"])]
            out.append(e)
            continue
        partes = [x.strip() for x in txt.split("|")] + [""] * 4
        lug = partes[0].split()
        e = {"lugar": lug[0] if lug else "calle", "noche": not ({"dia", "tarde"} & set(lug)), "tarde": "tarde" in lug,
             "lluvia": "lluvia" in lug, "nieve": "nieve" in lug, "personajes": [], "props": [], "camara": "", "temblor": False,
             "extras": next((int(x[6:] or 3) for x in lug if re.fullmatch(r"extras\d?", x)), 0)}
        if e["lugar"] not in LUGARES:
            errores.append(f"frase {i + 1}: lugar «{e['lugar']}» no existe")
        for tok in [x.strip() for x in partes[1].split(",") if x.strip()]:
            m = PJ_RE.match(tok)
            if not m:
                errores.append(f"frase {i + 1}: personaje mal escrito «{tok}»")
                continue
            nombre, pose, emo, x, x2, nota, nota2, d = m.groups()
            nombre, _, otro = nombre.partition(">")        # «tu>tu_santa»: a mitad de frase se transforma en el otro personaje
            pose, _, pose2 = (pose or "").partition("+")   # «caminar+telefono»: llega caminando y contesta
            emo, _, emo2 = (emo or "").partition("+")      # «feliz+miedo»: la cara cambia a mitad de frase
            base = reparto.get(nombre) or ({"tipo": nombre} if nombre in TIPOS else None)
            if base is None:
                errores.append(f"frase {i + 1}: «{nombre}» no está en el reparto")
                continue
            o = dict(base, pose=pose or "parado", emocion=emo or "neutral", rol=nombre)
            if otro:
                if otro not in reparto:
                    errores.append(f"frase {i + 1}: «{otro}» no está en el reparto")
                else:
                    o["cambia"] = dict(reparto[otro])
                    o["cambia_rol"] = otro
            if x is not None:
                o["x"] = float(x)
            if x2 is not None:
                o["x2"] = float(x2)  # recorrido: entra, cruza o sale del cuadro durante la frase
            if d:
                o["dir"] = d
            if pose2:
                o["pose2"] = pose2
                if pose2 not in POSES:
                    errores.append(f"frase {i + 1}: pose «{pose2}» no existe")
            if emo2:
                o["emocion2"] = emo2
                if emo2 not in EMOS:
                    errores.append(f"frase {i + 1}: emoción «{emo2}» no existe")
            if nota:
                o["nota"] = nota                          # «#4.2_2.6»: nota que flota sobre la cabeza y baja o sube
            if nota2:
                o["nota2"] = nota2
            if o["pose"] not in POSES:
                errores.append(f"frase {i + 1}: pose «{o['pose']}» no existe")
            if o["emocion"] not in EMOS:
                errores.append(f"frase {i + 1}: emoción «{o['emocion']}» no existe")
            e["personajes"].append(o)
        for tok in [x.strip() for x in partes[2].split(",") if x.strip()]:
            aparece = tok.endswith("+")  # «maleta@0.3+»: el objeto aparece a mitad de frase
            n, _, x = tok.rstrip("+").partition("@")
            if n not in PROPS:
                errores.append(f"frase {i + 1}: objeto «{n}» no existe")
            e["props"].append({"nombre": n, **({"x": float(x)} if x else {}), **({"aparece": True} if aparece else {})})
        cam = partes[3].split()
        c1, _, c2 = (cam[0] if cam else "").partition(">")  # «general>primer_plano»: dos planos en la frase
        e["camara"] = c1 if c1 in CAMS + ["aerea", "detalle"] else CAMS[i % len(CAMS)]
        if c2:
            if c2 in CAMS + ["detalle"]:
                e["camara2"] = c2
            else:
                errores.append(f"frase {i + 1}: cámara «{c2}» no existe")
        e["temblor"] = "temblor" in cam
        if f.get("inserto") and not f.get("titulo"):
            e["inserto"] = f["inserto"]
            errores += [f"frase {i + 1}: inserto {x}" for x in insertos.errores(f["inserto"])]
        out.append(e)
        previa = e
    desde = (g.get("plazo") or {}).get("desde")
    for i, e in enumerate(out):
        out[i] = dict(e, plazo=True) if desde and desde <= i + 1 <= ((g.get("plazo") or {}).get("hasta") or 999) else e  # el reloj del plazo ya se ve arriba
    return out, errores


# Objetos con animación por etapas: enseñan una idea de la obra paso a paso (la nota que baja, el chip que parte la memoria).
EXPLICAN = {"nave_alien", "logograma", "bomba_estelar", "ficha_avanza", "dado_cae", "enredadera_crece", "ascensor", "memoria_partida", "alarma", "maquina_88", "torre_reloj", "cara_arcilla", "tele_gemela", "votos", "espejo",
            "holograma", "muneco", "cafe_derrama", "mostrador", "groseria", "voto_doble", "auto_viejo", "zapatos", "invitacion",
            "traje_rojo", "santa_cae", "traje_nieve", "letra_chica", "identidad", "calendario", "balanza", "afeitada", "mazo", "contrato", "transforma",
            "velocimetro", "salto_auto", "coche_latas", "tramo_falta", "salto_bus", "bajo_bus", "sin_gasolina", "camara_espia",
            "anillo", "rebobina", "ruleta", "premio", "intentos", "pastillas", "gemela", "botellazo", "recuerda", "caja_secreta", "anillo_cae", "rebobina_corta", "capsula", "carta", "celular", "mechero", "cuchara", "bote", "cabeza_papel", "mogwai", "gremlin", "gremlin_blanco"}


# Movimiento (ref08): la escena cambia, alguien entra o cruza, la cámara corta, el fondo vive.
CAMINAN = {"caminar", "correr", "bajar"}
ABIERTAS = {"general", "lateral", "picado", "aerea"}


# Objetos que ya dibujan a alguien o algo que cruza el cuadro (el policía que salta al bus, el bus que vuela)
CRUZAN = {"salto_auto", "coche_latas", "tramo_falta", "salto_bus", "vueltas"}


def movimientos(e):
    """Qué se mueve de verdad en la escena (la deriva lenta de cámara no cuenta)."""
    m = []
    if any(p.get("nombre") in CRUZAN for p in e.get("props", [])):
        m.append("recorrido")
    if any("x2" in o for o in e.get("personajes", [])):
        m.append("recorrido")
    if any((o.get("dir") or o.get("pose") == "bajar") and o.get("pose") in CAMINAN for o in e.get("personajes", [])):
        m.append("camina")
    if any(o.get("cambia") or o.get("pose2") or o.get("emocion2") or o.get("nota2") for o in e.get("personajes", [])):
        m.append("cambia")
    if e.get("camara2"):
        m.append("corte")
    if e.get("extras"):
        m.append("figurantes")
    if any(p.get("aparece") or p.get("nombre") in EXPLICAN or p.get("nombre") in ("nubes", "pajaros", "caza", "escuadron", "maquina_88", "cara_arcilla", "ascensor", "memoria_partida", "alarma") for p in e.get("props", [])):
        m.append("objeto")
    if "detalle" in (e.get("camara"), e.get("camara2")):
        m.append("detalle")
    return m


def revisar_movimiento(g, esc):
    """Cuotas de escenas dinámicas. Devuelve (errores, avisos)."""
    err, av = [], []
    idx = [i for i, f in enumerate(g["frases"]) if not f.get("titulo")]
    if len(idx) < 6:
        return err, av
    mov = {i: movimientos(esc[i]) for i in idx}
    con = [i for i in idx if mov[i]]
    if len(con) < 0.6 * len(idx):
        err.append(f"movimiento: solo {len(con)} de {len(idx)} frases tienen algo que se mueva; pide 60 % o más "
                   "(recorrido @x~x2, caminar con < o >, corte de cámara a>b, extras, objeto que aparece +, nubes, pájaros, detalle)")
    racha, peor = 0, (0, 0)
    for i in idx:
        racha = 0 if mov[i] else racha + 1
        if racha > peor[0]:
            peor = (racha, i + 1)
    if peor[0] > 2:
        err.append(f"movimiento: {peor[0]} frases quietas seguidas (hasta la {peor[1]}); máximo 2")
    cuenta = lambda k: sum(k in mov[i] for i in idx)
    for k, minimo, como in (("recorrido", 4, "personajes que entran, cruzan o salen (pj:pose:emo@-1.3~0)"),
                            ("corte", 3, "frases con dos planos (camara «general>primer_plano»)")):
        if cuenta(k) < minimo:
            err.append(f"movimiento: {cuenta(k)} {como}; pide {minimo} o más")
    for k, minimo, como in (("figurantes", 2, "escenas con figurantes (lugar … extras3)"),
                            ("detalle", 1, "plano detalle de manos u objeto (camara «detalle»)"),
                            ("objeto", 2, "objetos que aparecen o fondos vivos (prop@x+, nubes, pajaros)")):
        if cuenta(k) < minimo:
            av.append(f"movimiento: {cuenta(k)} {como}; conviene {minimo} o más")
    abiertos = sum(bool({esc[i].get("camara"), esc[i].get("camara2")} & ABIERTAS) for i in idx)
    if abiertos < 0.4 * len(idx):
        err.append(f"encuadre: {abiertos} de {len(idx)} frases con plano abierto (general, lateral, picado, aerea); pide 40 % o más: "
                   "cuerpo entero y el lugar lleno, como ref08 (puede ser la primera mitad de un corte «general>medio»)")
    lugares = [esc[i]["lugar"] for i in idx]
    if len(set(lugares)) < 4:
        av.append(f"movimiento: solo {len(set(lugares))} lugares distintos; la referencia cambia de lugar 6 o más veces")
    return err, av


# Coherencia: si la frase nombra algo, la escena debe mostrarlo.
def _tiene(e, lugares=(), props=(), tipos=(), attr=None, pose=None, roles=()):
    return (e["lugar"] in lugares or any(o.get("rol") in roles for o in e["personajes"]) or any(p["nombre"] in props for p in e["props"])
            or any(o["tipo"] in tipos for o in e["personajes"])
            or (attr and any(o.get(attr) for o in e["personajes"])) or (pose and any(o["pose"] == pose for o in e["personajes"])))


# Lugares narrados: si la voz nombra un lugar, el fondo es ese lugar (o su objeto: el avión por fuera).
# El lugar sigue en pantalla mientras la voz no nombre otro (continuidad).
LUGAR_REGLAS = [
    (r"aeropuerto|terminal aérea|\bvuelos?\b|pista de aterrizaje", ("aeropuerto", "pista"), ("avion",), "el aeropuerto (lugar aeropuerto)"),
    (r"avi[oó]n|aviones|cabina del|\bvuelo\b", ("avion", "pista", "aeropuerto", "cabina", "canon"), ("avion", "caza", "escuadron"), "el avión (avion por dentro, pista por fuera, aeropuerto, o el caza: cabina, canon u objeto caza)"),
    (r"\bcazas?\b|\bjets?\b|avi[oó]n de combate|escuadr[oó]n|escuadrilla", ("cabina",), ("caza", "escuadron"), "el caza (objeto caza o escuadron, o lugar cabina)"),
    (r"ca[ñn][oó]n\b|ca[ñn]ones\b|desfiladero|quebrada", ("canon",), ("caza", "escuadron"), "el cañón (lugar canon)"),
    (r"\ben (un|el) caf[eé]\b|cafeter[ií]a", ("cafe",), (), "la cafetería (lugar cafe: mesa con dos tazas)"),
    (r"\bbancos?\b", ("banco",), (), "el banco (lugar banco: fachada con columnas)"),
    (r"\bcabina\b|cockpit", ("cabina", "avion"), (), "la cabina (lugar cabina del caza o avion por dentro)"),
    (r"templo|monasterio|santuario", ("templo",), (), "el templo (lugar templo)"),
    (r"base militar|cuartel|campamento militar|\ben la base\b", ("base",), (), "la base (lugar base)"),
    (r"cami[oó]n\b|camioner[oa]", ("cabina_camion",), (), "la cabina del camión (lugar cabina_camion)"),
    (r"\bfiesta de bodas?|\ben (la|una|su) boda\b", ("boda", "carretera"), ("invitacion",), "la boda (lugar boda) o la invitación"),
    (r"\ben la calle\b|\bvereda\b|por la calle", ("calle", "ciudad", "barrio_pastel"), (), "la calle (lugar calle)"),
    (r"casino|ruleta", ("casino",), ("ruleta", "premio"), "el casino (lugar casino)"),
    (r"\bbus\b|autob[uú]s|\bmicro\b", ("bus_dentro", "bus_volante"), ("bus_bomba", "coche_latas", "salto_bus", "tramo_falta", "vueltas", "bajo_bus"), "el bus (objeto bus_bomba, o por dentro: bus_dentro, bus_volante)"),
    (r"polo norte|taller de", ("taller_polo",), (), "el taller del Polo Norte (lugar taller_polo)"),
    (r"juzgado|tribunal|\bjuez|\bjueza", ("juzgado",), (), "el juzgado (lugar juzgado)"),
    (r"sótano", ("sotano",), (), "sotano"),
    (r"torre del reloj|campanario", (), ("torre_reloj",), "la torre del reloj (objeto torre_reloj)"),
    (r"\bba[ñn]os?\b|ba[ñn]era|inodoro|retrete|azulejos", ("bano", "bano_pastel"), (), "el baño (lugar bano: azulejos sucios, tubos, bañera e inodoro)"),
    (r"bosque", ("bosque",), (), "bosque"),
    (r"selva|jungla", ("selva",), (), "la selva (lugar selva)"),
    (r"hospital|cl[ií]nica|quir[oó]fano|cirug", ("hospital",), (), "hospital"),
    (r"carretera|autopista", ("carretera", "autopista", "puente_cortado", "bus_volante"), (), "carretera"),
    (r"\bautos?\b|al volante|conduc[eií]|manej|barranco|choque", ("carretera", "calle", "ciudad", "autopista", "bus_volante", "bus_dentro"), ("auto", "auto_viejo", "salto_auto", "patrulla", "casa_rodante", "maquina_tiempo", "maquina_88"), "el auto en la calle o la carretera"),
    (r"b[oó]veda|b[uú]nker|instalaci[oó]n secreta", ("boveda",), (), "la bóveda (lugar boveda)"),
    (r"\bpueblo\b|\bvilla\b|aldea|\bplaza\b", ("villa", "calle", "aldea", "cosecha"), (), "el pueblo (aldea, villa o calle)"),
    (r"\bmetro\b|subterr[aá]ne|\band[eé]n|pasillo del metro", ("metro", "anden"), (), "el pasillo del metro (lugar metro)"),
    (r"\bdistritos?\b|\bminas?\b|carb[oó]n", ("distrito", "cosecha"), (), "el distrito minero (lugar distrito) o su plaza (cosecha)"),
    (r"cosecha|\bescenario\b|\burnas?\b", ("cosecha",), (), "la plaza de la cosecha (lugar cosecha)"),
    (r"capitolio", ("capitolio",), (), "el Capitolio (lugar capitolio)"),
    (r"\barena\b", ("arena",), (), "la arena (lugar arena)"),
    (r"\blagos?\b|lagunas?\b|campamento", ("lago",), (), "el lago o el campamento (lugar lago)"),
    (r"\bgranja\b|\bprado\b|pradera|pastizal|\bpasto\b|colinas?\b|campiña", ("prado",), ("maizal",), "el prado (lugar prado) o el cultivo (maizal)"),
    (r"\bparques?\b|\bplaza de juegos", ("prado", "calle"), (), "el parque (prado con pasto y árboles, o calle)"),
    (r"vag[oó]n|dentro del tren", ("bus_dentro",), (), "el vagón del tren (lugar bus_dentro, interior de vehículo)"),
    (r"cueva inundada|cueva.*agua|bajo el agua|cueva submarina", ("cueva_agua",), (), "la cueva inundada (lugar cueva_agua)"),
    (r"ataúd|ataud|enterrad|bajo tierra|tumba", ("ataud",), (), "el ataúd (lugar ataud: tablas de madera, clavos y la luz del mechero)"),
    (r"celda|prisi[oó]n|c[aá]rcel|barrote|ventilaci[oó]n", ("celda",), (), "la celda (lugar celda: muros de concreto, barrotes y la rejilla de ventilación)"),
    (r"bah[ií]a|agua|oleaje|corriente|isla|mar\b|niebla", ("bahia",), (), "la bahía (lugar bahia: agua oscura, oleaje y una isla de roca)"),
    (r"\bcueva\b|monta[ñn]a|\bcima\b", ("cueva",), (), "la cueva de la montaña (lugar cueva)"),
    (r"monumento|obelisco|washington", ("monumento",), (), "el monumento (lugar monumento: el gran obelisco)"),
    (r"\bferry\b|transbordador", ("ferry",), (), "el ferry (lugar ferry)"),
    (r"cuadril[aá]tero|\bring\b|boxeo|pelea de robots", ("cuadrilatero",), (), "el cuadrilátero de boxeo (lugar cuadrilatero)"),
    (r"desierto|dunas", ("desierto",), (), "el desierto (lugar desierto)"),
    (r"muralla|murall[oó]n", ("muralla",), (), "la muralla (lugar muralla)"),
    (r"oficina\b|despacho", ("oficina", "comisaria"), (), "la oficina (lugar oficina: alfombra verde y terminales; o comisaria: escritorio y persianas)"),
    (r"ascensor|elevador", (), ("ascensor",), "el ascensor (objeto ascensor, con sus puertas)"),
    (r"^\W*afuera\b", ("calle", "ciudad", "villa", "aldea", "prado", "playa", "carretera", "bosque", "barrio_pastel", "boda"), (), "el mundo de afuera (calle, ciudad, villa, prado…)"),
    (r"cuarto (de castigo|oscuro)|sala de castigo", ("sala_castigo",), (), "el cuarto de castigo (lugar sala_castigo)"),
    (r"sala de (juntas|reuniones)", ("sala_juntas",), (), "la sala de juntas (lugar sala_juntas)"),
    (r"pasillo blanco|pasillos? de la oficina", ("pasillo",), (), "el pasillo blanco (lugar pasillo)"),
    (r"\bnave\b|espacial", ("nave", "espacio"), (), "nave o espacio"),
    (r"otros mundos|dimensi[oó]n|universo|\bcosmos\b|plano astral", ("espacio",), (), "el espacio (lugar espacio)"),
    (r"playa", ("playa",), (), "playa"),
    (r"escuela|colegio|\bclase\b|universidad", ("aula",), (), "aula"),
    (r"\bbar\b|cantina", ("bar",), (), "bar"),
    (r"\bciudad\b|nueva york|londres|\bpar[ií]s\b|metr[oó]polis|edificios", ("ciudad", "calle"), (), "la ciudad (ciudad o calle)"),
    (r"\bcasa\b|mansi[oó]n|\bhogar\b|departamento|\bsala\b|living|comedor|dormitorio|habitaci[oó]n|\bpieza\b|pasillo", ("sala", "comedor", "dormitorio", "sotano", "calle", "metro", "anden", "pasillo", "casa_modelo", "bano_pastel", "cuarto_pastel", "casa_nevada", "cielo_navidad", "bano_casa"), ("casa_rodante",), "la casa (sala, comedor, dormitorio, sotano o calle)"),
]
# Lugares que el motor todavía no dibuja: si la voz los nombra, se agregan a toon.js (LUG) antes de seguir.
SIN_DIBUJO = r"iglesia|castillo|\bbarco\b|crucero|estaci[oó]n de tren|\bmina\b|submarino|museo|laboratorio|\bhotel\b|estadio|\bcirco\b|cementerio|\bpalacio\b"


# La voz anuncia que la acción salta a otra parte: el fondo puede cambiar sin nombrar el lugar.
CORTE = r"\s*(mientras tanto|al mismo tiempo|en otro lugar|lejos de ah[ií]|a kil[oó]metros|del otro lado)"


def _lugar_ok(e, lugares, props):
    return e["lugar"] in lugares or any(p["nombre"] in props for p in e["props"])


REGLAS = [
    (r"lluvi|llueve", lambda e: e["lluvia"], "lluvia en el lugar (flag lluvia)"),
    (r"\bcena|acción de gracias|almuerzo", lambda e: _tiene(e, ("comedor",), ("mesa",)), "comedor o mesa"),
    (r"casa rodante|caravana|motorhome", lambda e: _tiene(e, props=("casa_rodante",)), "casa_rodante"),
    (r"polic[ií]a|patrulla|comisar", lambda e: _tiene(e, ("comisaria", "interrogatorio"), ("patrulla", "salto_auto"), attr="placa"), "comisaria, patrulla o alguien con placa"),
    (r"detective|inspector", lambda e: _tiene(e, props=("lupa", "huellas", "libro"), attr="placa") or _tiene(e, attr="saco"), "personaje con placa o saco, la investigación (lupa o huellas) o la novela de detectives (libro)"),
    (r"ovejas?\b|reba[ñn]o|cordero|carnero", lambda e: _tiene(e, tipos=("oveja",)), "las ovejas (personaje tipo oveja)"),
    (r"\bpistas\b|rastro|huellas?\b|investiga", lambda e: _tiene(e, props=("lupa", "huellas")) or bool(e.get("inserto")), "la pista (objeto lupa o huellas, o un inserto)"),
    (r"\bcama\b", lambda e: _tiene(e, ("hospital",), ("cama",)), "cama"),
    (r"serpiente", lambda e: _tiene(e, props=("serpientes",)), "serpientes"),
    (r"laberint", lambda e: _tiene(e, props=("laberinto",)), "laberinto"),
    (r"m[aá]quina del tiempo", lambda e: _tiene(e, props=("maquina_tiempo", "maquina_88")), "la máquina del tiempo (objeto maquina_tiempo o maquina_88)"),
    (r"\brayos?\b|rel[aá]mpago", lambda e: _tiene(e, props=("torre_reloj",)) or e["lluvia"], "el rayo (objeto torre_reloj o tormenta con lluvia)"),
    (r"reloj|(menos|sin|poco|contra el) tiempo|tiempo se (acaba|agota)|(?<!por )\bhoras?\b", lambda e: _tiene(e, props=("reloj", "torre_reloj")) or e.get("plazo") or e["camara"] in ("aerea",), "reloj (objeto reloj o torre_reloj)"),
    (r"\bhija\b|\bniña", lambda e: _tiene(e, tipos=("nina",), roles=("hija", "nina", "hijas", "hija_adulta")), "la hija (o hija_adulta) o una niña en escena"),
    (r"\bhijo\b|\bniño", lambda e: _tiene(e, props=("mazo",), tipos=("nino",), roles=("hijo", "nino", "hijo_adulto")), "el hijo (o hijo_adulto) o un niño en escena"),
    (r"esposa|\bmadre\b|\bmujer\b", lambda e: _tiene(e, tipos=("mujer", "anciana")), "una mujer en escena"),
    (r"\bpadre\b|esposo|\bmarido\b", lambda e: _tiene(e, tipos=("hombre", "anciano")), "un hombre en escena"),
    (r"\bfuego\b|incendi|llamas|\barde\b|\barda\b|en llamas", lambda e: _tiene(e, props=("fogata", "incendio")), "el fuego (objeto incendio o fogata)"),
    (r"tr[ií]pode|m[aá]quinas? (gigantes?|de 3 patas|de tres patas)|las m[aá]quinas", lambda e: _tiene(e, props=("tripode",)), "la máquina de 3 patas (objeto tripode)"),
    (r"bicicleta|carrito rojo", lambda e: _tiene(e, props=("bicicleta",)), "la bicicleta con el carrito (objeto bicicleta)"),
    (r"[aá]guila", lambda e: _tiene(e, props=("aguila",)) or any(o.get("alas") for o in e["personajes"]), "el águila (objeto aguila)"),
    (r"cuervos?\b", lambda e: _tiene(e, props=("cuervos",)), "los cuervos (objeto cuervos)"),
    (r"cajero", lambda e: _tiene(e, props=("cajero",)), "el cajero (objeto cajero)"),
    (r"n[uú]cleo|carga alien", lambda e: _tiene(e, props=("nucleo",)), "el núcleo alienígena (objeto nucleo)"),
    (r"escombros|restos de", lambda e: _tiene(e, props=("restos",)), "los escombros (objeto restos)"),
    (r"lo parte en dos|partid[oa] en dos", lambda e: _tiene(e, props=("grieta",)), "la cubierta partida (objeto grieta)"),
    (r"trineo", lambda e: _tiene(e, props=("trineo", "trineo_vuela")), "el trineo (objeto trineo, o trineo_vuela con renos)"),
    (r"chimenea", lambda e: _tiene(e, ("casa_nevada",), props=("chimenea", "boca_chimenea")), "la chimenea (objeto chimenea)"),
    (r"[aá]rbol de navidad|arbolito", lambda e: _tiene(e, ("villa",), ("arbol_navidad",)), "el árbol de Navidad (objeto arbol_navidad o lugar villa)"),
    (r"juguete", lambda e: _tiene(e, ("jugueteria", "taller_polo"), attr="juguete"), "un personaje juguete (atributo juguete) o las repisas (lugar jugueteria o taller_polo)"),
    (r"\brobot|androide|cyborg", lambda e: _tiene(e, attr="robot") or _tiene(e, attr="reactor"), "un robot (atributo robot)"),
    (r"superh[eé]roe|poderes?\b|\bh[eé]roes?\b", lambda e: any(o.get(a) for o in e["personajes"] for a in ("capa", "antifaz", "mascara", "armadura", "aura", "brillo")), "un héroe con capa, antifaz, máscara, armadura, aura o brillo"),
    (r"mutante", lambda e: any(o.get("aura") or o.get("brillo") or o.get("arma") == "garras" or piel_no_humana(o.get("piel")) for o in e["personajes"]), "un mutante con aura, brillo, garras o piel de color"),
    (r"monstruo|criatura|bestia|alien", lambda e: any(o.get(a) for o in e["personajes"] for a in ("cuernos", "colmillos", "un_ojo", "cola", "antena"))
     or _tiene(e, props=("cajero", "restos", "nucleo", "tripode", "grieta")),
     "una criatura con cuernos, colmillos, un ojo, cola o antenas, o la tecnología alienígena (cajero, restos, nucleo, tripode o grieta)"),
    (r"\b(perr|gat|conej|zorr|ratón|oso\b|osa\b|lobo)", lambda e: any(o.get("orejas") or o.get("hocico") for o in e["personajes"]), "el animal (orejas u hocico)"),
    (r"noche", lambda e: e["noche"], "de noche"),
    (r"llor", lambda e: _tiene(e, pose="llorar"), "alguien llorando"),
    (r"tel[eé]fono|llamada", lambda e: _tiene(e, pose="telefono"), "alguien al teléfono"),
    (r"\bpelota|\bbal[oó]n", lambda e: _tiene(e, props=("pelota",)), "la pelota (objeto pelota)"),
    (r"\blibros?\b|librer[ií]a|estanter[ií]a|biblioteca|novelas?\b", lambda e: _tiene(e, props=("estante", "libros_caen", "libro")), "los libros (objeto libro, estante o libros_caen)"),
    (r"(caen?|tira[ns]?|bota[ns]?|derrumba[ns]?)\b[^.,;]{0,25}\blibros?|\blibros?\b[^.,;]{0,15}\b(caen?|vuelan)", lambda e: _tiene(e, props=("libros_caen",)), "los libros cayendo (objeto libros_caen)"),
    (r"fantasma|esp[ií]ritu|presencia invisible", lambda e: _tiene(e, props=("sombra", "libros_caen"), attr="aura"), "el fantasma (objeto sombra, un personaje con aura o lo que provoca: libros_caen)"),
    (r"\bpolvo\b|tormentas? de (polvo|arena)", lambda e: _tiene(e, props=("polvo",)), "el polvo (objeto polvo)"),
    (r"ma[ií]z|cosechas?|cultiv|plantaci[oó]n|siembra", lambda e: _tiene(e, props=("maizal",)) or e["lugar"] == "cosecha", "el cultivo (objeto maizal) o la plaza de la cosecha"),
    (r"despeg|cohete|lanzamiento", lambda e: _tiene(e, props=("cohete",)), "el despegue (objeto cohete)"),
    (r"\bplanetas?\b", lambda e: _tiene(e, props=("planeta", "tierra", "agujero_negro")) or e["lugar"] in ("desierto", "playa"), "el planeta (objeto planeta o tierra; en su superficie, desierto o playa)"),
    (r"\bla tierra\b|nuestro planeta", lambda e: _tiene(e, props=("tierra", "maizal")) or e["lugar"] in ("desierto", "calle", "villa"), "la Tierra (objeto tierra desde el espacio)"),
    (r"agujero negro", lambda e: _tiene(e, props=("agujero_negro",)), "el agujero negro (objeto agujero_negro)"),
    (r"agujero de gusano|\bportal\b", lambda e: _tiene(e, props=("agujero_gusano",)), "el agujero de gusano (objeto agujero_gusano)"),
    (r"\bolas?\b|tsunami|maremoto", lambda e: _tiene(e, props=("ola",)), "la ola (objeto ola)"),
    (r"maleta|equipaje", lambda e: _tiene(e, props=("maleta",)), "la maleta (objeto maleta)"),
    (r"dinero|billetes|fortuna|millones de (pesos|d[oó]lares)", lambda e: _tiene(e, props=("dinero",)) or "dato" in str(e.get("inserto", "")), "el dinero (objeto dinero o inserto dato)"),
    (r"blindado", lambda e: _tiene(e, props=("blindado",)), "el camión blindado (objeto blindado)"),
    (r"\bradar", lambda e: _tiene(e, ("cabina", "canon"), ("pantalla", "caza", "escuadron")), "el radar (cabina, pantalla o el caza que lo esquiva)"),
    (r"\banillo\b", lambda e: _tiene(e, props=("anillo", "rebobina", "recuerda", "anillo_cae")), "el anillo (objeto anillo)"),
    (r"\bbotella", lambda e: _tiene(e, props=("botellazo",)), "la botella (objeto botellazo)"),
    (r"caja fuerte", lambda e: _tiene(e, props=("caja_secreta",)), "la caja fuerte (objeto caja_secreta)"),
    (r"\bbombas?\b", lambda e: _tiene(e, props=("bus_bomba", "bomba_oculta", "bajo_bus", "coche_latas", "bomba_estelar")), "la bomba (objeto bus_bomba, bomba_oculta o bajo_bus)"),
    (r"computador|ordenador|monitor|pantalla|televis", lambda e: _tiene(e, props=("pantalla", "terminal", "tele_gemela", "dentro_tele")), "la pantalla (objeto pantalla, terminal o tele_gemela)"),
]
# Objetos que el motor todavía no dibuja: si la voz los nombra, se dibujan en toon.js (PROPS) antes de seguir,
# salvo que un inserto los muestre (una carta como mensaje o documento, una foto).
SIN_OBJETO = (r"cuchillo|corona|diamante|\bjoyas?\b|guitarra|micr[oó]fono|\bpiano\b|\bmotos?\b|helic[oó]ptero"
              r"|caballo|dinosaurio|\bvelas?\b|\bespada|escopeta|rifle|jeringa|\bp[ií]ldora")


def _norm(t):
    import unicodedata
    return "".join(c for c in unicodedata.normalize("NFD", str(t).lower()) if unicodedata.category(c) != "Mn")


def elementos(e):
    """Todo lo que se ve en la escena, por nombre: lugar, hora, objetos, poses, personajes y sus rasgos, inserto, cámara."""
    v = {e["lugar"], "noche" if e["noche"] else ("tarde" if e.get("tarde") else "dia")}
    v |= {"lluvia"} if e.get("lluvia") else set()
    v |= {"extras"} if e.get("extras") else set()
    v |= {p["nombre"] for p in e["props"]}
    for o in e["personajes"]:
        v |= {o.get("rol", ""), o.get("cambia_rol", ""), "transforma" if o.get("cambia") else "", o["tipo"], o["pose"], o.get("pose2", ""), o.get("emocion", ""), o.get("emocion2", ""), "marcador" if o.get("nota") else ""} | {k for k, x in o.items() if x is True or k in DISTINTIVOS}
        if "x2" in o:
            v.add("recorrido")
    if e.get("inserto"):
        v |= {"inserto", str(e["inserto"]).split()[0]}
    v |= {e.get("camara", ""), e.get("camara2", "")}
    return {x for x in v if x}


def revisar_ve(g, esc):
    """La voz manda: cada frase dice qué palabras de la voz se ven y con qué elemento de su escena («ve»)."""
    err = []
    for i, (f, e) in enumerate(zip(g["frases"], esc)):
        if f.get("titulo"):
            continue
        cab = f"frase {i + 1} («{f['texto'][:40]}…»)"
        ve, pal = f.get("ve"), [_norm(w) for w in re.findall(r"\w+", f["texto"])]
        minimo = 1 if len(pal) <= 6 else 2 if len(pal) <= 12 else 3
        if not isinstance(ve, dict) or len(ve) < minimo:
            err.append(f"{cab}: «ve» debe decir qué {minimo} o más palabras de la voz se ven y con qué elemento "
                       f"(ej. {{\"libros\": \"libros_caen\", \"cuarto\": \"dormitorio\"}})")
            continue
        hay = elementos(e)
        for palabra, elem in ve.items():
            raiz = _norm(palabra)[:5]
            if not any(w.startswith(raiz) for w in pal):
                err.append(f"{cab}: «ve» nombra «{palabra}», que la voz no dice en esta frase")
            if not any(x in hay for x in str(elem).split("+")):
                err.append(f"{cab}: «{palabra}» debe verse con «{elem}», que no está en la escena (hay: {', '.join(sorted(hay))})")
        m = re.search(SIN_OBJETO, f["texto"].lower())
        if m and m.group(0).split()[0][:4] not in _norm(e.get("inserto", "")):
            err.append(f"{cab}: la voz nombra «{m.group(0)}» y el motor no lo dibuja: agrégalo a toon/toon.js (PROPS) o muéstralo en un inserto")
    return err


# Trama fiel al guion (pedido del usuario, 21-12-2026): si la voz dice una acción, la acción se ve.
# Raíz del verbo (sin tildes) -> qué movimiento de la escena la muestra.
ACCIONES = [
    (r"\b(camin(a|an|as|ar|ando|amos)|corre(n|s)?|correr|corriendo|huy(e|en|es|endo)|hui(r|mos)|escap(a|an|as|ar|ando)|"
     r"entr(a|an|as|ar|ando)|sal(e|en|es|ir|iendo)|cruz(a|an|as|ar|ando)|avanz(a|an|as|ar|ando)|persigu(e|en|es|iendo)|"
     r"regres(a|an|as|ar)|vuelv(e|en|es)|sub(e|en|es|ir)|baj(a|an|as|ar)|lleg(a|an|as|ar|ando)|se acerca(n|s)?)\b",
     {"recorrido", "camina"}, "alguien que entra, cruza, sale o camina (pj:caminar@-1.3~0 o caminar con < o >)"),
    (r"\b(lanz(a|an|as|ar|ando)|tir(a|an|as|ar|ando)|atac(a|an|as|ar|ando)|cae(n|s)?|caer|explot(a|an|ar)|"
     r"dispar(a|an|as|ar|ando)|golpe(a|an|as|ar)|estall(a|an|ar)|derrumb(a|an|ar)|rompe(n|s)?|romper)\b",
     {"objeto", "temblor"}, "el objeto de la acción apareciendo en escena (prop@x+) o temblor en el golpe"),
]


# Objetos que el motor usa para cualquier obra: no sirven como objeto icónico (blow-up de Volver al futuro,
# 21-12-2026: la máquina del tiempo era el auto morado del barrio y la torre del reloj, un cartel de expediente).
GENERICOS = {"auto", "patrulla", "cartel", "pizarra", "puerta", "mesa", "luces", "sombra", "nubes", "pajaros", "cama", "arbol",
             "estante", "polvo", "restos", "maleta", "dinero", "pantalla", "reloj", "libro", "lupa", "huellas"}


def revisar_icono(g, esc):
    """El objeto icónico de la obra, dibujado para ella y en acción desde el primer cuadro."""
    ic = (g.get("firma") or {}).get("icono")
    if not isinstance(ic, dict) or not ic.get("objeto"):
        return ["firma: falta «icono»: el objeto que define la obra, dibujado para ella ({\"objeto\": \"maquina_88\", \"frases\": [1, 12]})"]
    o = ic["objeto"]
    if o not in PROPS:
        return [f"firma: el icono «{o}» no existe en el motor: dibújalo en toon/toon.js (PROPS) antes del guion"]
    if o in GENERICOS:
        return [f"firma: el icono «{o}» es un objeto genérico del motor; dibuja el de la obra (el auto plateado de alas de gaviota, no el auto del barrio; la torre con el rayo, no un cartel)"]
    err = []
    con = [i for i, e in enumerate(esc) if any(p["nombre"] == o for p in e["props"])]
    if 0 not in con:
        err.append(f"frase 1: el primer cuadro muestra el icono «{o}» en acción (lo que define a la obra)")
    elif not movimientos(esc[0]):
        err.append(f"frase 1: el icono «{o}» está quieto; muéstralo en acción (que aparezca con «+», que alguien cruce o un corte de cámara)")
    if len(con) < 3:
        err.append(f"firma: el icono «{o}» aparece en {len(con)} frase(s); lo que hace única a la obra se ve en acción 3 veces o más (blow-up de Nada es lo que parece)")
    return err


def revisar_pide(g, esc):
    """El guion manda (pedido del usuario, 22-12-2026): primero se escribe qué pide el guion, como se ve en la obra, y después se
    busca o se dibuja en el motor. «pide» en guion.json: [{"frases": [3], "que": "espejo donde ensaya la risa", "obra": "cada mañana
    practica risas frente al espejo del baño", "elemento": "espejo"}]. Un objeto parecido del motor no vale como reemplazo."""
    err, pide = [], g.get("pide")
    if not isinstance(pide, list) or not pide:
        return ["falta «pide»: antes de mirar el motor, escribe qué objetos y lugares pide cada frase y cómo se ven en la obra (SKILL § 4, 2 d)"]
    cubiertas, elems = set(), []
    for n, q in enumerate(pide, 1):
        if not isinstance(q, dict) or not all(q.get(k) for k in ("frases", "que", "obra", "elemento")):
            err.append(f"pide {n}: necesita frases, que, obra (cómo se ve en la película o serie) y elemento")
            continue
        if len(str(q["obra"]).split()) < 5:
            err.append(f"pide {n} («{q['que']}»): «obra» explica en 5 palabras o más cómo es en la película o serie")
        for i in q["frases"]:
            if not 1 <= i <= len(esc):
                err.append(f"pide {n}: la frase {i} no existe")
                continue
            cubiertas.add(i)
            hay = elementos(esc[i - 1])
            if not set(str(q["elemento"]).split("+")) & hay:
                err.append(f"frase {i}: el guion pide «{q['que']}» y la escena no lo tiene (falta «{q['elemento']}»): dibújalo en toon/toon.js, no lo cambies por otro parecido")
        elems += str(q["elemento"]).split("+")
    for i, f in enumerate(g["frases"], 1):
        if i not in cubiertas and not f.get("titulo") and not f.get("compartir"):
            err.append(f"frase {i} («{f['texto'][:40]}…»): «pide» no dice qué necesita para verse como en la obra")
    gen = [x for x in elems if x in GENERICOS]
    if len(gen) > max(2, len(pide) // 4):
        err.append(f"pide: {len(gen)} elementos son genéricos del motor ({', '.join(sorted(set(gen)))}); el video debe verse como la obra: dibuja los suyos")
    return err


def revisar_explica(g, esc):
    """Animaciones que explican (pedido del usuario, 22-12-2026): la idea difícil se ve ocurrir por etapas, como la mente que se
    divide a mitad del ascensor. «explica»: [{"frase": 10, "idea": "cada mal voto vale doble", "elemento": "voto_doble",
    "etapas": ["cae una estrella roja", "se parte en dos golpes"]}]"""
    err, ex = [], g.get("explica")
    if not isinstance(ex, list) or len(ex) < 3:
        return ["falta «explica»: 3 o más animaciones que enseñen por etapas una idea de la obra (SKILL § 4, 2 e)"]
    for n, q in enumerate(ex, 1):
        if not isinstance(q, dict) or not all(q.get(k) for k in ("frase", "idea", "elemento", "etapas")) or len(q["etapas"]) < 2:
            err.append(f"explica {n}: necesita frase, idea, elemento y 2 etapas o más")
            continue
        i, el = q["frase"], q["elemento"]
        if not 1 <= i <= len(esc):
            err.append(f"explica {n}: la frase {i} no existe")
            continue
        e = esc[i - 1]
        vivo = el in EXPLICAN and any(p["nombre"] == el for p in e["props"])
        vivo = vivo or (el == "marcador" and any(o.get("nota2") for o in e["personajes"]))
        if not vivo:
            err.append(f"explica {n} (frase {i}): «{el}» no está en la escena o no cambia por etapas; dibújalo con «paso(…)» en toon/toon.js y agrégalo a EXPLICAN")
    if len({q.get("frase") for q in ex if isinstance(q, dict)}) < 3:
        err.append("explica: las animaciones van en 3 frases distintas o más")
    return err


FONDOS_GENERICOS = {"calle", "ciudad", "carretera"}


def revisar_fondos(g, esc):
    """Avisos: un fondo genérico que no es lugar de la firma no pasa de un tercio de los cuadros (blow-up de Nada es lo que parece)."""
    firma = set((g.get("firma") or {}).get("lugares") or [])
    idx = [i for i, f in enumerate(g["frases"]) if not f.get("titulo")]
    av = []
    for lu in sorted(FONDOS_GENERICOS - firma):
        k = sum(esc[i]["lugar"] == lu for i in idx)
        if k > len(idx) / 3:
            av.append(f"fondos: «{lu}» ocupa {k} de {len(idx)} cuadros y no es un lugar de la obra; cada momento tiene su propio lugar (máximo un tercio)")
    return av


def revisar_acciones(g, esc):
    """Cada acción que dice la voz tiene su movimiento en la escena; si no, la imagen no cuenta la trama."""
    err = []
    for i, (f, e) in enumerate(zip(g["frases"], esc)):
        if f.get("titulo") or i == len(g["frases"]) - 1:
            continue  # la tarjeta del título y la pregunta final no narran acción
        txt = _norm(f["texto"])
        mov = set(movimientos(e)) | ({"temblor"} if e.get("temblor") else set())
        for patron, sirve, como in ACCIONES:
            m = re.search(patron, txt)
            if m and re.search(r"\bsi\b", txt[:m.start()]):
                continue  # condición o amenaza («si cuelgas, te dispara»): no es una acción que pase en la frase
            if m and not (mov & sirve):
                err.append(f"frase {i + 1}: la voz dice «{m.group(0)}» y la escena no lo muestra; agrega {como}")
                break
    return err


def coherencia(g, esc):
    avisos, narrado = [], None  # narrado = (lugares, props, nombre, frase) del último lugar que dijo la voz
    ultima = len(g["frases"]) - 1
    for i, (f, e) in enumerate(zip(g["frases"], esc)):
        if f.get("titulo"):
            continue
        t = f["texto"].lower()
        cab = f"frase {i + 1} («{f['texto'][:40]}…»)"
        for patron, ok, falta in REGLAS:
            if re.search(patron, t) and not ok(e):
                avisos.append(f"{cab}: la escena no muestra {falta}")
        m = re.search(SIN_DIBUJO, t)
        if m:
            avisos.append(f"{cab}: la voz nombra «{m.group(0)}» y el motor no tiene ese lugar: dibújalo en toon/toon.js (LUG) y súmalo a LUGARES y LUGAR_REGLAS")
        nombrados = [(lu, pr, nom) for patron, lu, pr, nom in LUGAR_REGLAS if re.search(patron, t)]
        if nombrados:
            if not any(_lugar_ok(e, lu, pr) for lu, pr, _ in nombrados):
                avisos.append(f"{cab}: la voz nombra un lugar y el fondo no lo muestra: usa {' o '.join(n for _, _, n in nombrados)}")
            narrado = (sum((lu for lu, _, _ in nombrados), ()), sum((pr for _, pr, _ in nombrados), ()), " o ".join(n for _, _, n in nombrados), i)
        elif narrado and i == narrado[3] + 1 and i != ultima and not _lugar_ok(e, narrado[0], narrado[1]) and not re.match(CORTE, t):
            # la frase que sigue a un lugar nombrado ocurre ahí, salvo que la voz nombre otro
            avisos.append(f"{cab}: la voz sigue en {narrado[2]} y el fondo cambia a «{e['lugar']}»: mantén ese lugar o nombra el nuevo en la frase")
    return avisos


def lineas_titulo(t):
    """Parte el título en 1 o 2 líneas parejas (más de 12 letras -> 2 líneas)."""
    w = t.split()
    if len(t) <= 12 or len(w) < 2:
        return [t]
    mejor = min(range(1, len(w)), key=lambda k: max(len(" ".join(w[:k])), len(" ".join(w[k:]))))
    return [" ".join(w[:mejor]), " ".join(w[mejor:])]


def construir_html(g, tiempos, total):
    P = g["paleta"]
    rnd = random.Random(g["titulo"])
    frases = g["frases"]
    clips, js, audio, planos = [], [], [], []
    idx_titulo = next((i for i, f in enumerate(frases) if f.get("titulo")), len(frases) - 1)
    ini = [x["inicio"] for x in tiempos]
    esc = g["_escenas"]

    def tramo(i):
        a = 0.0 if i == 0 else ini[i] - 0.06
        b = (ini[i + 1] - 0.06) if i + 1 < len(frases) else total
        return round(a, 3), round(b - a, 3)

    for i, f in enumerate(frases):
        a, dd = tramo(i)
        planos.append({"a": a, "d": dd, "escena": esc[i], "ins": bool(esc[i].get("inserto")), "texto": f["texto"], "titulo": bool(f.get("titulo"))})
        if esc[i].get("inserto"):
            h_ins, j_ins = insertos.construir(esc[i]["inserto"], i, a, dd, P)
            clips.append(h_ins)
            js.extend(j_ins)
        if f.get("titulo"):
            lineas = "".join('<div class="linea">' + "".join(f'<span class="letra">{e(c) if c != " " else "&nbsp;"}</span>' for c in ln) + "</div>"
                             for ln in lineas_titulo(g["titulo"].upper()))
            clips.append(f'<div id="p{i}" class="clip tarjeta" data-start="{a}" data-duration="{dd}" data-track-index="1">'
                         f'<div class="velo"></div><div class="tbox"><div class="titulo ajustar" data-max="168">{lineas}</div>'
                         f'<div class="ficha">{e(g.get("anio", ""))} · {e(g.get("tipo", "película")).upper()} · {e(genero_visible(g)).upper()}</div></div></div>')
            js.append(f'tl.from("#p{i} .velo", {{opacity: 0, duration: .35}}, {a});')
            js.append(f'tl.from("#p{i} .letra", {{yPercent: 110, opacity: 0, duration: .5, stagger: .035, ease: "power4.out"}}, {a + .1});')
            js.append(f'tl.from("#p{i} .ficha", {{opacity: 0, y: 14, duration: .4, ease: "power2.out"}}, {a + .6});')
        elif f.get("clave"):
            clave = f["clave"]
            larga = max((len(x) for x in clave.split()), default=1)
            fs = min(140, int(700 / (0.45 * max(larga, 1))))
            clips.append(f'<div id="p{i}" class="clip clavebox" data-start="{a}" data-duration="{dd}" data-track-index="1">'
                         f'<div class="clave ajustar" data-max="{fs}" style="font-size:{fs}px">{e(clave)}</div></div>')
            if i > 0:
                js.append(f'tl.fromTo("#p{i} .clave", {{scale: 1.5, opacity: 0, filter: "blur(14px)"}}, {{scale: 1, opacity: 1, filter: "blur(0px)", duration: .28, ease: "expo.out"}}, {a + .04});')
        if f.get("kicker") and not f.get("titulo"):  # la portada lleva solo el título
            clips.append(f'<div id="k{i}" class="clip kicker" data-start="{a}" data-duration="{dd}" data-track-index="2"><span>{e(f["kicker"])}</span></div>')
            if i > 0:
                js.append(f'tl.from("#k{i} span", {{opacity: 0, y: -16, duration: .45, ease: "power3.out"}}, {a});')
        # Portada (pedido del usuario, 21-12-2026): el cuadro del título es el clip de portada, así que
        # va centrado y limpio, sin subtítulos encima; la voz sigue sonando.
        ws = [] if f.get("titulo") else tiempos[i].get("palabras") or palabras(f["texto"], tiempos[i]["inicio"], tiempos[i]["fin"])
        for gi in range(0, len(ws), 4):
            grupo = ws[gi:gi + 4]
            ga = round(grupo[0][1], 3)
            sig = ini[i + 1] - .02 if i + 1 < len(frases) else total
            gb = round((ws[gi + 4][1] if gi + 4 < len(ws) else min(sig, tiempos[i]["fin"] + .9)) - ga, 3)
            gid = f"s{i}_{gi}"
            spans = "".join(f'<span class="w" id="{gid}_{k}"><i></i><b>{e(w.upper())}</b></span>' for k, (w, _, _) in enumerate(grupo))
            clips.append(f'<div id="{gid}" class="clip sub" data-start="{ga}" data-duration="{gb}" data-track-index="3">{spans}</div>')
            for k, (_, wa, wb) in enumerate(grupo):
                js.append(f'tl.fromTo("#{gid}_{k} i", {{scaleX: 0, opacity: 0}}, {{scaleX: 1, opacity: 1, duration: .1, ease: "power2.out"}}, {wa:.3f});')
                js.append(f'tl.to("#{gid}_{k} i", {{opacity: 0, duration: .08}}, {wb:.3f});')
            js.append(f'tl.from("#{gid} .w", {{y: 18, opacity: 0, duration: .14, stagger: .03, ease: "power2.out"}}, {ga});')
        # corte de escena: destello + whoosh cuando cambia el ambiente, cada 3 frases y en el título
        cambia = i > 0 and esc[i]["lugar"] != esc[i - 1]["lugar"]
        if i > 0 and (cambia or i % 3 == 0 or i == idx_titulo):
            js.append(f'tl.fromTo("#flash", {{opacity: .5}}, {{opacity: 0, duration: .22, ease: "power2.out", immediateRender: false}}, {a});')  # sin immediateRender: el cuadro 0 salía blanco
            audio.append((f"sw{i}", "whoosh-cinematic.mp3", max(0, a - .25), .5))
    t_tit = tramo(idx_titulo)[0]
    audio.append(("impacto", "impact-bass-1.mp3", t_tit, .7))
    # Plazo visible desde la mitad (blow-up de Volver al futuro, 21-12-2026): un reloj o la foto que se borra,
    # en la línea del kicker (zona segura), con una barra que se acaba hasta el «Y justo cuando…»; nunca en la tarjeta del título.
    pz = g.get("plazo") or {}
    if pz.get("desde") and 1 <= pz["desde"] <= idx_titulo:
        pa = tramo(pz["desde"] - 1)[0]
        fin_pz = tramo(pz["hasta"])[0] if pz.get("hasta") and pz["desde"] < pz["hasta"] < idx_titulo else t_tit  # «hasta»: el plazo ya llegó (la boda es hoy)
        pd = round(max(1.0, fin_pz - 0.06 - pa), 3)
        if pz.get("tipo") == "foto":
            ico = ('<svg width="50" height="57" viewBox="0 0 74 84"><rect x="3" y="3" width="68" height="78" rx="4" fill="#f4efe4" stroke="#111" stroke-width="4"/>'
                   '<rect x="10" y="10" width="54" height="48" fill="#7aa8c8"/>'
                   + "".join(f'<g class="fig{k}"><circle cx="{20 + k * 17}" cy="30" r="6" fill="#f0c8a0" stroke="#111" stroke-width="2"/><rect x="{14 + k * 17}" y="37" width="12" height="20" rx="4" fill="{c}" stroke="#111" stroke-width="2"/></g>'
                             for k, c in enumerate(("#c83a3a", "#3a6ac8", "#e8b83a"))) + '</svg>')
            for k in range(3):
                js.append(f'tl.to("#plazo .fig{k}", {{opacity: {0.12 if k < 2 else 0.35}, duration: .6}}, {pa + pd * (0.25 + 0.25 * k):.3f});')
        else:
            ico = ('<svg width="54" height="54" viewBox="0 0 78 78"><circle cx="39" cy="39" r="34" fill="#f4efe4" stroke="#111" stroke-width="5"/>'
                   + "".join(f'<line x1="{39 + 26 * math.cos(k * math.pi / 6):.1f}" y1="{39 + 26 * math.sin(k * math.pi / 6):.1f}" x2="{39 + 31 * math.cos(k * math.pi / 6):.1f}" y2="{39 + 31 * math.sin(k * math.pi / 6):.1f}" stroke="#111" stroke-width="3"/>' for k in range(12))
                   + '<line class="aguja" x1="39" y1="39" x2="39" y2="12" stroke="#c02a2a" stroke-width="5" stroke-linecap="round"/><circle cx="39" cy="39" r="5" fill="#111"/></svg>')
            js.append(f'tl.fromTo("#plazo .aguja", {{rotation: 0}}, {{rotation: 720, svgOrigin: "39 39", duration: {pd}, ease: "none"}}, {pa});')
        clips.append(f'<div id="plazo" class="clip plazo" data-start="{pa}" data-duration="{pd}" data-track-index="6"><div class="pz">{ico}'
                     f'<span class="pzt">{e(str(pz.get("texto", "")).upper())}</span><div class="pzb"><i></i></div></div></div>')
        js.append(f'tl.from("#plazo .pz", {{y: -30, opacity: 0, duration: .4, ease: "power3.out"}}, {pa});')
        js.append(f'tl.fromTo("#plazo .pzb i", {{scaleX: 1}}, {{scaleX: .03, duration: {pd}, ease: "none"}}, {pa});')
        js.append(f'tl.to("#plazo .pz", {{borderColor: "#ff3030", duration: .3, repeat: 7, yoyo: true}}, {pa + pd * 0.72:.3f});')
    for k in range(int(total * 15)):
        js.append(f'tl.set("#grano", {{x: {rnd.randint(-40, 40)}, y: {rnd.randint(-40, 40)}}}, {k / 15:.3f});')
    js.append(f'tl.fromTo("#barra", {{scaleX: 0}}, {{scaleX: 1, duration: {total}, ease: "none"}}, 0);')
    for nombre, at in (("leak1", 0.0), ("leak2", t_tit - .3)):
        js.append(f'tl.fromTo("#{nombre} .lk", {{opacity: 0, xPercent: -25}}, {{opacity: .7, xPercent: 0, duration: .5, ease: "sine.out"}}, {at + .05});')
        js.append(f'tl.to("#{nombre} .lk", {{opacity: 0, xPercent: 25, duration: .9, ease: "sine.in"}}, {at + .6});')
    aud = "".join(f'<audio id="{n}" class="clip" src="assets/{a}" data-start="{s:.3f}" data-duration="1.6" data-volume="{v}"></audio>'
                  for n, a, s, v in audio)
    spec = json.dumps({"W": W, "H": H, "paleta": P, "semilla": sum(map(ord, g["titulo"])), "planos": planos}, ensure_ascii=False)
    return f"""<!doctype html>
<html lang="es" data-composition-variables='[{{"id":"color-acento","type":"color","label":"Acento","default":"{P["acento"]}"}}]'>
<head><meta charset="UTF-8" /><meta name="viewport" content="width={W}, height={H}" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
:root {{ --acento: {P["acento"]}; }}
* {{ margin: 0; padding: 0; box-sizing: border-box; }}
html, body {{ width: {W}px; height: {H}px; overflow: hidden; background: #050505; }}
#root {{ position: relative; width: {W}px; height: {H}px; background: #050505; overflow: hidden; }}
#mundo {{ position: absolute; inset: 0; width: {W}px; height: {H}px; overflow: hidden; }}
.sombra {{ position: absolute; left: 0; width: {W}px; pointer-events: none; }}
.clavebox, .tarjeta {{ position: absolute; inset: 0; }}
.clave {{ position: absolute; left: 120px; width: 768px; top: 370px; height: 230px; display: flex; align-items: center; justify-content: center; text-align: center;
  font-family: "League Gothic"; line-height: .92; color: #fff; text-transform: uppercase; letter-spacing: .01em; text-shadow: 0 6px 0 rgba(0,0,0,.35), 0 10px 40px rgba(0,0,0,.7); }}
.velo {{ position: absolute; inset: 0; background: radial-gradient(ellipse 80% 40% at 50% 50%, rgba(0,0,0,.25), rgba(0,0,0,.78)); }}
.tbox {{ position: absolute; left: 140px; width: 800px; top: 640px; height: 640px; padding-top: 56px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 26px; }}
.titulo {{ width: 800px; text-align: center; font-family: "League Gothic"; font-size: 168px; line-height: .92; color: var(--acento); text-shadow: 0 10px 40px rgba(0,0,0,.6); }}
/* el aire arriba y abajo evita que se corten las tildes de las mayúsculas y la sombra (22-12-2026: «MÁXIMA», «CLÁUSULA») */
.linea {{ display: block; white-space: nowrap; overflow: hidden; padding: .24em 4px .16em; margin: -.24em 0 -.16em; }}
.letra {{ display: inline-block; }}
.ficha {{ text-align: center; white-space: nowrap; font-family: "Oswald"; font-weight: 500; font-size: 24px; letter-spacing: .16em; color: #fff; opacity: .9; }}
.ins {{ position: absolute; left: 520px; top: 615px; width: {insertos.DW}px; height: {insertos.DH}px; filter: drop-shadow(0 16px 26px rgba(0,0,0,.65)); }}
.ins svg {{ display: block; overflow: visible; }}
.kicker span {{ display: inline-block; }}
.plazo {{ position: absolute; inset: 0; }}
.pz {{ position: absolute; left: 290px; top: 286px; width: 500px; height: 78px; display: flex; align-items: center; justify-content: center; gap: 16px; padding: 0 20px 8px;
  background: rgba(10,10,14,.8); border: 4px solid var(--acento); border-radius: 22px; box-shadow: 0 10px 30px rgba(0,0,0,.5); }}
.pzt {{ font-family: "Oswald"; font-weight: 700; font-size: 38px; letter-spacing: .05em; color: #fff; white-space: nowrap; }}
.pzb {{ position: absolute; left: 20px; right: 20px; bottom: 8px; height: 8px; border-radius: 5px; background: rgba(255,255,255,.2); overflow: hidden; }}
.pzb i {{ display: block; height: 100%; background: var(--acento); transform-origin: 0 50%; }}
.kicker {{ position: absolute; left: 120px; width: 768px; top: 300px; text-align: center; font-family: "Oswald"; font-weight: 600; font-size: 40px; letter-spacing: .32em; color: var(--acento); text-shadow: 0 0 10px rgba(0,0,0,.95), 0 2px 4px rgba(0,0,0,.95); -webkit-text-stroke: 7px rgba(8,22,26,.9); paint-order: stroke fill; }}
.sub {{ position: absolute; left: 120px; width: 768px; top: 1010px; height: 230px; display: flex; flex-wrap: wrap; align-content: flex-end; justify-content: center; gap: 6px 12px; }}
.w {{ position: relative; display: inline-block; padding: 4px 12px 6px; }}
.w i {{ position: absolute; inset: 0; background: var(--acento); border-radius: 8px; transform-origin: 0 50%; opacity: 0; }}
.w b {{ position: relative; font-family: "Montserrat"; font-weight: 800; font-size: 62px; line-height: 1.05; color: #fff; text-shadow: 0 4px 0 rgba(0,0,0,.45), 0 4px 18px rgba(0,0,0,.8); }}
#barra {{ position: absolute; left: 0; top: 0; width: {W}px; height: 8px; background: var(--acento); transform-origin: 0 50%; }}
#flash {{ position: absolute; inset: 0; background: #fff; opacity: 0; }}
#grano {{ position: absolute; inset: -60px; opacity: .1; pointer-events: none; background: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }}
#mundo {{ filter: saturate(1.35) brightness(1.1) contrast(1.04); }}
#vineta {{ position: absolute; inset: 0; pointer-events: none; background: radial-gradient(ellipse 75% 60% at 50% 50%, transparent 70%, rgba(0,0,0,.18)); }}
.leak {{ position: absolute; inset: 0; overflow: hidden; mix-blend-mode: screen; }}
.lk {{ position: absolute; inset: -20%; opacity: 0; background: radial-gradient(ellipse 50% 60% at 20% 45%, rgb(255 236 190 / 85%), transparent 50%), radial-gradient(ellipse 60% 50% at 75% 60%, rgb(255 90 60 / 60%), transparent 70%); filter: blur(30px); }}
</style></head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{total:.3f}" data-width="{W}" data-height="{H}" data-fps="30" data-layout-allow-overflow data-layout-allow-overlap>
<svg id="mundo" viewBox="0 0 {W} {H}" width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg"></svg>
<div id="vineta"></div>
<div class="sombra" style="top:0;height:520px;background:linear-gradient(rgba(0,0,0,.30),transparent)"></div>
<div class="sombra" style="top:1180px;height:740px;background:linear-gradient(transparent,rgba(0,0,0,.30) 60%)"></div>
{''.join(clips)}
<div id="flash"></div>
<div id="leak1" class="clip leak" data-start="0" data-duration="1.6" data-track-index="4"><div class="lk"></div></div>
<div id="leak2" class="clip leak" data-start="{max(0, t_tit - .3):.3f}" data-duration="1.6" data-track-index="4"><div class="lk"></div></div>
<div id="barra"></div>
<div id="grano"></div>
<audio id="voz" class="clip" src="assets/voz.wav" data-start="0" data-duration="{total:.3f}" data-volume="1"></audio>
<audio id="musica" class="clip" src="assets/musica.wav" data-start="0" data-duration="{total:.3f}" data-volume="0.45"></audio>
{aud}
</div>
<script>
window.__timelines = window.__timelines || {{}};
const tl = gsap.timeline({{ paused: true }});
{chr(10).join(js)}
tl.set("#flash", {{ opacity: 0 }}, 0);
tl.to({{}}, {{ duration: {total:.3f} }}, 0);
window.__timelines["main"] = tl;
tl.seek(0);
</script>
<script type="module">
import {{ crearToon }} from "./toon/toon.js";
const SPEC = {spec};
window.__SPEC = SPEC;
window.__hf = window.__hf || {{}}; window.__hf.buildReady = window.__hf.buildReady || {{}};
let mundo = null;
// el texto nunca se corta: achica cada .ajustar hasta que quepa en su caja (ancho y alto)
function ajustar() {{
  for (const el of document.querySelectorAll(".ajustar")) {{
    let fs = +el.dataset.max;
    el.style.fontSize = fs + "px";
    const lim = el.classList.contains("clave") ? el.clientHeight : 9999;
    for (let k = 0; k < 40; k++) {{
      const ancho = Math.max(el.scrollWidth, ...[...el.querySelectorAll(".linea")].map((l) => l.scrollWidth));
      if (ancho <= el.clientWidth + 1 && el.scrollHeight <= lim + 1) break;
      fs = Math.floor(fs * 0.95); el.style.fontSize = fs + "px";
    }}
  }}
}}
const listo = document.fonts.ready.then(() => {{ ajustar(); mundo = crearToon(document.getElementById("mundo"), SPEC); }});
window.__hf.buildReady["toon"] = listo;
window.addEventListener("hf-seek", ev => {{
  const t = ev.detail.time;
  if (mundo) mundo.render(t); else ev.detail.waitUntil(listo.then(() => mundo.render(t)));
}});
</script>
</body></html>
"""


def main():
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    d = pathlib.Path(a[0]).resolve()
    g = json.loads((d / "guion.json").read_text(encoding="utf-8"))
    sys.path.insert(0, str(AQUI.parent))
    from validar_guion import validar
    eg, ag = validar(g)
    for x in eg:
        print("ERROR GUION:", x)
    for x in ag:
        print("AVISO GUION:", x)
    if (eg or len(ag) > 2) and "--forzar" not in a:
        sys.exit("Corrige el guion (python3 validar_guion.py guion.json) y vuelve a correr.")
    esc, errores = escenas(g)
    errores += revisar_firma(g, esc)
    errores += revisar_tratamiento(g, esc)
    em, am = revisar_movimiento(g, esc)
    errores += em + revisar_ve(g, esc) + revisar_acciones(g, esc) + revisar_icono(g, esc) + revisar_pide(g, esc) + revisar_explica(g, esc)
    for x in am + revisar_fondos(g, esc):
        print("AVISO:", x)
    avisos = coherencia(g, esc)
    for x in errores + avisos:
        print("COHERENCIA:" if x in avisos else "ERROR:", x)
    if (errores or avisos) and "--forzar" not in a:
        sys.exit("Corrige las escenas de guion.json (o usa --forzar) y vuelve a correr.")
    g["_escenas"] = esc
    # un error de sintaxis en el motor deja la pantalla en blanco y se nota recién minutos después: se revisa antes
    mod = subprocess.run(["node", "--input-type=module", "--check"], input=(AQUI / "toon" / "toon.js").read_text(encoding="utf-8"), capture_output=True, text=True)
    if mod.returncode:
        sys.exit("ERROR: toon/toon.js no compila:\n" + mod.stderr[:600])
    proy = d / "proyecto"
    shutil.copytree(PLANTILLA, proy, dirs_exist_ok=True,
                    ignore=shutil.ignore_patterns("index.html", "renders", "snapshots", ".hyperframes", ".gitignore"))
    (proy / "assets").mkdir(exist_ok=True)
    tiempos, fin_voz = voz(g, proy)
    total = round(fin_voz + COLA, 3)
    idx_t = next((i for i, f in enumerate(g["frases"]) if f.get("titulo")), len(g["frases"]) - 1)
    cierre = total - tiempos[idx_t]["inicio"]
    print(f"cierre tras el título: {cierre:.1f} s (máximo {CIERRE_MAX:.0f})")
    if cierre > CIERRE_MAX and "--forzar" not in a:
        sys.exit(f"ERROR: el cierre dura {cierre:.1f} s después del título; máximo {CIERRE_MAX:.0f}: acorta el título («Se trata de <título>.»), la pregunta final o la invitación a compartir")
    musica(g.get("animo", "suspenso"), total, tiempos[idx_t]["inicio"], proy)
    for s in ("whoosh-cinematic.mp3", "impact-bass-1.mp3"):
        shutil.copy(SFX / s, proy / "assets" / s)
    shutil.copytree(AQUI / "toon", proy / "toon", dirs_exist_ok=True)
    (proy / "index.html").write_text(construir_html(g, tiempos, total), encoding="utf-8")
    print(f"voz {fin_voz:.1f} s · video {total:.1f} s · {sum(len(f['texto'].split()) for f in g['frases'])} palabras")
    if fin_voz > 150:
        print("AVISO: la voz dura más de 150 s; acorta el guion (objetivo 65-70 s).")
    if fin_voz < 61:
        print("AVISO: la voz dura menos de 61 s; alarga el guion (objetivo 65-70 s, máximo 150 s).")
    # el chequeo y los cuadros solo leen el proyecto: corren a la vez para esperar menos
    with ThreadPoolExecutor(2) as ex:
        t_chk = ex.submit(subprocess.run, ["node", str(CLI), "check", "--json"], cwd=proy, capture_output=True, text=True)
        t_fr = None if "--sin-frames" in a else ex.submit(subprocess.run, ["node", str(AQUI / "validar_frames.mjs"), str(proy), str(d / "frames")], capture_output=True, text=True)
        chk, fr = t_chk.result(), t_fr and t_fr.result()
    (d / "check.json").write_text(chk.stdout or chk.stderr, encoding="utf-8")
    print("check:", "ok" if chk.returncode == 0 else f"con avisos/errores (ver {d / 'check.json'})")
    if fr:
        print((fr.stdout or "").strip() or fr.stderr.strip()[-800:])
        if fr.returncode != 0 and "--forzar" not in a:
            sys.exit("Corrige los cuadros (ver frames/informe.json y frames/contactos.jpg) y vuelve a correr.")
    if "--sin-render" in a:
        return
    salida = d / "video.mp4"
    run(["node", str(CLI), "render", "-o", str(salida), "--crf", "20", "--skill=hyperframes"], cwd=proy)
    print(f"listo: {salida} ({dur(salida):.1f} s)")


if __name__ == "__main__":
    main()
