#!/usr/bin/env python3
"""validar_guion.py - antes de producir el video, busca incongruencias e incoherencias en la trama.

    python3 validar_guion.py <carpeta>/guion.json        # informe; sale con 1 si hay errores
    python3 validar_guion.py <carpeta>/guion.json --json

Su trabajo principal (pedido del usuario, 21-12-2026) es que el video se siga sin esfuerzo: más que
cuidar una plantilla, encuentra lo que corta la fluidez de la historia. Primero revisa:

0. Coherencia de la trama («incoherencia: …»):
   - Saltos en el hilo: cada frase retoma algo de las 2 anteriores (un nexo, una palabra, «él/ella/eso…»,
     el «tú»); si no, el espectador no sabe de dónde sale (aviso; 3 saltos frenan el video).
   - Un solo protagonista: el «tú» se presenta una vez («Eres un…»); una segunda presentación reinicia.
   - Reinicios a mitad del video («todo empieza…», «esta es la historia de…»).
   - La hora que dice la voz es la que se ve (la voz dice «de noche» y la escena es de día).
   - El reloj del plazo muestra lo que se escucha, y la pregunta final vuelve al tema o al comienzo.
   - Además (ver abajo): frases que dicen lo mismo, preguntas sueltas, personajes que la voz nombra y no
     están en el reparto, el «tú» que desaparece, la promesa que el estribillo no paga, insertos que
     muestran algo que la frase no dice, spoilers. `construir.py` completa con la escena: el lugar, la
     acción y el objeto que nombra la voz se ven en pantalla.

Después, la estructura que sostiene esa fluidez:
1. Estructura de la reseña (cambio del usuario, 12-12-2026), en orden:
   apertura → promesa → detonante → escaladas que enganchan → estribillo (clímax) → «Y justo cuando…» →
   título → pregunta final → cierre para compartir (cambio del usuario, 21-12-2026: las 3 últimas frases
   son el nombre de la película, la pregunta que genera conversación y la invitación a compartir; el
   título es solo «Se trata de <título>.», la pregunta tiene 9 palabras o menos y el cierre dura 8 s o
   menos tras el título).
   - Una sola apertura: «Imagina que…» solo puede ir en la frase 1 (nunca una segunda presentación).
   - Momentos (máximo 6): "momentos": [{"desde": 1, "nombre": "..."}, ...] en guion.json; cada momento
     después del primero abre con su consecuencia («Pero…», «El problema…», «Lo peor…», «Entonces…»).
   - Plazo visible desde la mitad: "plazo": {"desde": n, "texto": "...", "tipo": "reloj|foto"} (o
     {"ninguno": "<motivo>"} si la obra no tiene un reloj que corra).
   - Apertura (frase 1), por prioridad: 1) «cifra»: la cifra o la regla en las 3 primeras palabras;
     2) «imagina»: «Imagina que…» (insignia del canal); 3) «pregunta»: una pregunta-gancho «¿…?».
   - Cierre, por prioridad: 1) «bucle»: la pregunta final repite la cifra o una palabra de la frase 1,
     para que el video vuelva a empezar sin que se note; 2) «se trata»: «Se trata de <título>» y
     «Si fueras tú, ¿…?».
   - "promesa": true en una de las frases 1-4 (abre la pregunta grande) y "estribillo": true en el
     último tercio, antes del corte (la paga sin spoiler). "compartir": true en la última frase, después de la pregunta.
2. Largo: 175-425 palabras (61-150 s con la voz fluida; objetivo 185-210, 65-75 s); frases de 16 palabras o menos; cifra en la
   primera frase; sin pedir interacción a cambio de algo.
3. Repeticiones: frases casi iguales, misma palabra de arranque seguida, palabras de contenido
   repetidas, palabras clave o kickers repetidos.
4. Hilo: el «tú» no se pierde más de 3 frases seguidas, hay conectores de causa y tiempo, cada
   personaje nombrado está en el reparto, sin preguntas sueltas a mitad del relato, sin spoilers.
5. Insertos (elementos gráficos de la trama): entre 5 y la mitad de las frases, ligados a lo que dice
   su frase (cifras y palabras de la frase o de la vecina), sin repetir tipo en frases seguidas.
ERROR bloquea la producción; AVISO se corrige si se puede (máximo 2 avisos para seguir).
"""
import json, pathlib, re, sys, unicodedata

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent / "estilo"))
import insertos as INS  # noqa: E402

STOP = set("""a al algo alguien ante antes aquí así aun aunque bien cada como con contra cual cuando de del desde donde dos
el ella ellas ello ellos en entre era es esa ese eso esta este esto estos estas está están fue fueron ha hace hacia han hasta hay
la las le les lo los más me mi mis muy nada ni no nos nunca o otra otro para pero poco por porque que qué quien se sea ser si
sí sin sobre solo son su sus también te ti tiene tienen todo todos tras tu tú tus un una uno unos unas ya y yo él ese esa
va van vez ver puede hacer cree crees está estás eres""".split())
SEGUNDA = re.compile(r"\b(tú|tu|tus|te|ti|contigo|imagina|fueras|eres|estás|tienes|sabes|puedes|decides|dejas|crees|cruzas|recuerdas|cenas|ves|oyes|buscas|llegarías)\b")
CONSECUENCIA = re.compile(r"^(y )?(pero|el problema|lo peor|entonces|por eso|así que|hasta que|sin embargo|ahora|mientras|de pronto|un día|y justo cuando)\b")
CONECTORES = re.compile(r"\b(pero|por eso|entonces|porque|así que|cuando|mientras|hasta que|después|luego|ahora|de pronto|sin embargo|aunque|lo peor|y justo|en cambio|al final del día)\b")
ENGANCHE = re.compile(r"\b(pero|hasta que|el problema|lo peor|nadie|todavía|aún no|sin saber|solo que|excepto|salvo|algo|alguien|un detalle|una regla|el precio|lo que no sabes|por qué|qué pasa si|cuánto)\b")
COMPARTIR = re.compile(r"^(envíasel[ao]|mándasel[ao]|pásasel[ao]|compártel[ao])\b.*\b(a quien|a ese|a esa|a tu|al amigo|a la amiga|con quien|con ese|con esa|con tu)\b")
SPOILER = re.compile(r"\b(al final (descubre|resulta|muere)|resulta que|era el culpable|el asesino es|muere al final|final feliz|todo era)\b")
GRUPOS = [  # palabra en el texto -> debe existir un rol del reparto de ese grupo
    {"padre", "papá", "esposo", "marido"}, {"madre", "mamá", "esposa", "mujer"}, {"hija", "niña", "hijas", "niñas"},
    {"hijo", "niño"}, {"detective", "inspector", "policía", "agente", "oficial"}, {"vecino", "vecina", "vecinos"},
    {"sospechoso", "conductor", "culpable", "secuestrador"}, {"abuelo", "abuela"}, {"hermano", "hermana"},
]


PREVIOS = {"", "le", "les", "te", "me", "se", "que", "no", "y", "ya", "nunca", "también", "entonces", "ahora", "solo",
           "cuando", "si", "tú", "pero", "mientras", "aunque", "porque", "así", "eso"}


def en_segunda(t):
    """True si la frase habla al espectador: pronombre de tú o verbo en 2.ª persona (-as/-es/-ís tras inicio o nexo)."""
    if SEGUNDA.search(t):
        return True
    toks = re.findall(r"[a-záéíóúüñ]+|,", t.lower())
    for i, w in enumerate(toks):
        prev = toks[i - 1] if i else ""
        if len(w) >= 4 and re.search(r"(as|es|ís)$", w) and (prev in PREVIOS or prev == ","):
            return True
    return False


NUM = {"cero": 0, "un": 1, "uno": 1, "una": 1, "dos": 2, "tres": 3, "cuatro": 4, "cinco": 5, "seis": 6, "siete": 7, "ocho": 8,
       "nueve": 9, "diez": 10, "once": 11, "doce": 12, "quince": 15, "veinte": 20, "veinticuatro": 24, "treinta": 30,
       "cuarenta": 40, "cincuenta": 50, "sesenta": 60, "setenta": 70, "ochenta": 80, "noventa": 90, "cien": 100, "mil": 1000}


def numeros(t):
    """Cifras que dice el texto, en dígitos o en palabras («noventa y seis» -> 96)."""
    out = {int(x) for x in re.findall(r"\d+", t)}
    if re.search(r"\b(no|ningun[ao]?|ningún|sin|nada|cero)\b", t.lower()):
        out.add(0)  # «no hay pruebas» -> 0
    w = re.findall(r"[a-záéíóúüñ]+", t.lower())
    for i, x in enumerate(w):
        if x in NUM:
            n = NUM[x]
            out.add(n)
            if i + 2 < len(w) and w[i + 1] == "y" and w[i + 2] in NUM and NUM[w[i + 2]] < 10:
                out.add(n + NUM[w[i + 2]])
    return out


def sin_tildes(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")


def palabras(t):
    return re.findall(r"[a-záéíóúüñ]+", t.lower())


def raiz(w):
    w = sin_tildes(w)
    for suf in ("es", "s"):
        if len(w) > 4 and w.endswith(suf):
            w = w[: -len(suf)]
            break
    return w[:6]


def apertura_de(t):
    """Tipo de apertura de la frase 1: «imagina» (insignia), «pregunta» o «cifra» (prioridad)."""
    t = t.strip().lower()
    if t.startswith("imagina que"):
        return "imagina"
    if t.startswith("¿"):
        return "pregunta"
    return "cifra"


ANAFORA = re.compile(r"^(y |pero |)?(\w+ ){0,2}(él|ella|ellos|ellas|ustedes|ambos|ese|esa|eso|esos|esas|este|esta|esto|ahí|allí|así|su|sus|adentro|afuera|dentro|al otro lado)\b|^y [a-záéíóúñ]+(a|e|an|en)\b|^para [a-záéíóúñ]+(ar|er|ir|arla|arlo|erla|erlo|irla|irlo)\b")
REINICIO = re.compile(r"\b(todo (empieza|comienza)|esta es la historia|déjame contarte|te cuento|empecemos|volvamos al (inicio|principio))\b")
NOCHE = re.compile(r"\b(noche|medianoche|madrugada)\b")
DIA = re.compile(r"\b(al amanecer|de día|mediodía|a pleno sol|esta mañana|a plena luz)\b")
PASADO = re.compile(r"\b([a-záéíóúñ]{3,}(?:aste|iste|abas))\b")
PASADO_OK = {"insiste", "resiste", "existe", "consiste", "asiste", "persiste", "desiste", "triste", "chiste", "conquiste"}


def raices(t, minimo=4):
    return {raiz(w) for w in palabras(t) if w not in STOP and len(w) >= minimo}


def coherencia(g):
    """Incoherencias de la trama: lo que corta la fluidez y hace difícil seguir el video."""
    E, A = [], []
    fr = g.get("frases") or []
    n = len(fr)
    if not n:
        return E, A
    tx = [f.get("texto", "").strip() for f in fr]
    low = [t.lower() for t in tx]
    pq = n - 2 if fr[-1].get("compartir") else n - 1
    cierre = {i for i, f in enumerate(fr) if f.get("titulo") or f.get("compartir")} | {pq}
    R = [raices(t) for t in tx]
    # 1. saltos de hilo: cada frase se engancha con lo anterior (nexo, palabra compartida o referencia)
    for i in range(1, n):
        if i in cierre:
            continue
        if CONECTORES.search(low[i]) or CONSECUENCIA.search(low[i]) or ENGANCHE.search(low[i]) or ANAFORA.search(low[i]) or en_segunda(low[i]):
            continue
        if R[i] & (R[i - 1] | (R[i - 2] if i >= 2 else set())):
            continue
        A.append(f"frase {i + 1}: salto en el hilo: no retoma nada de las 2 frases anteriores (ni nexo, ni palabra, ni «él/ella/eso…»); el espectador no sabe de dónde sale")
    # 2. un solo protagonista: el «tú» se presenta una vez
    pres = [i + 1 for i, t in enumerate(low) if re.search(r"^(y )?(tú )?eres (un|una)\b", t)]
    if len(pres) > 1:
        E.append(f"el protagonista se presenta {len(pres)} veces (frases {pres}): el «tú» es uno solo; una segunda presentación reinicia la historia")
    # 3. reinicios y relleno que rompen el hilo
    for i, t in enumerate(low):
        if i >= 2 and REINICIO.search(t):
            E.append(f"frase {i + 1}: «{REINICIO.search(t)[0]}» reinicia la historia a mitad del video")
    # 6. la hora que dice la voz es la que se ve
    for i, f in enumerate(fr):
        esc = (f.get("escena") or "").split("|")[0].lower().split()
        if NOCHE.search(low[i]) and "dia" in esc:
            E.append(f"frase {i + 1}: la voz dice que es de noche y la escena es de día")
        if DIA.search(low[i]) and "noche" in esc:
            E.append(f"frase {i + 1}: la voz dice que es de día y la escena es de noche")
    # 8. el reloj del plazo muestra lo que se escucha
    pz = g.get("plazo") or {}
    if isinstance(pz.get("desde"), int) and pz.get("texto"):
        d = pz["desde"] - 1
        cerca = " ".join(low[max(0, d - 1): d + 2])
        if not (raices(pz["texto"].lower(), 3) & raices(cerca, 3)):
            A.append(f"plazo: «{pz['texto']}» no aparece en la voz cerca de la frase {pz['desde']}: el reloj muestra algo que nadie dijo")
    # 9. la pregunta final vuelve al tema o a la frase 1
    tema = ((g.get("firma") or {}).get("tema") or "").lower()
    if R[pq] and not (R[pq] & (raices(tema) | R[0] | raices(" ".join(low[: 4])))):
        A.append("la pregunta final no retoma el tema ni el comienzo: el cierre queda suelto de la historia")
    return E, A


def validar(g):
    fr = g.get("frases") or []
    if not fr:
        return ["el guion no tiene frases"], []
    ce, ca = coherencia(g)
    E, A = [f"incoherencia: {x}" for x in ce], [f"incoherencia: {x}" for x in ca]
    tx = [f.get("texto", "").strip() for f in fr]
    low = [t.lower() for t in tx]
    n = len(fr)
    tit = [i for i, f in enumerate(fr) if f.get("titulo")]
    roles = set((g.get("reparto") or {}).keys())
    titulo_pal = set(raiz(w) for w in palabras(g.get("titulo", "")))

    # 1. estructura
    apertura = apertura_de(tx[0])
    if apertura == "cifra" and not numeros(" ".join(palabras(low[0])[:3])) and not re.search(r"\d", " ".join(tx[0].split()[:3])):
        E.append("la frase 1 debe abrir con la cifra o la regla en sus 3 primeras palabras (opción 1), con «Imagina que…» (opción 2) o con una pregunta-gancho «¿…?» (opción 3)")
    if apertura == "pregunta" and not tx[0].rstrip().endswith("?"):
        E.append("la pregunta-gancho de la frase 1 debe cerrar con «?»")
    for i in range(1, n):
        if re.search(r"\bimagina que\b", low[i]):
            E.append(f"frase {i + 1}: segunda apertura («Imagina que…»): el video tiene una sola apertura, en la frase 1; sigue la misma historia sin volver a presentarla")
    comp = [i for i, f in enumerate(fr) if f.get("compartir")]
    pq = n - 2 if fr[-1].get("compartir") else n - 1   # la pregunta final va justo antes de la invitación a compartir
    if len(comp) != 1:
        E.append("debe haber exactamente una frase con \"compartir\": true (la invitación a compartir, la última)")
    else:
        c = comp[0]
        if c != n - 1:
            E.append("la invitación a compartir es la última frase: el video cierra con título → pregunta → compartir")
        if not COMPARTIR.search(low[c]):
            E.append(f"frase {c + 1}: el cierre para compartir va dirigido a alguien concreto («Envíasela a quien…», «Mándasela a ese amigo que…»)")
        if len(palabras(tx[c])) > 12:
            E.append(f"frase {c + 1}: el cierre para compartir tiene más de 12 palabras")
    cierre = None
    if len(tit) != 1:
        E.append("debe haber exactamente una frase con \"titulo\": true")
    else:
        t = tit[0]
        cierre = "se trata" if low[t].startswith("se trata de") else "bucle"
        if t != pq - 1:
            E.append("la frase del título va justo antes de la pregunta final: el video cierra con título → pregunta → compartir")
        if cierre == "se trata" and len(palabras(tx[t])) > len(palabras(g.get("titulo", ""))) + 4:
            E.append(f"frase {t + 1}: el título va solo, «Se trata de <título>.»; el porqué de verla va en la descripción (cierre corto)")
        if titulo_pal and not (titulo_pal & {raiz(w) for w in palabras(tx[t])}):
            E.append(f"la frase del título ({t + 1}) debe decir el título de la obra")
    if not low[pq].endswith("?"):
        E.append("la pregunta final «¿…?» va entre el título y la invitación a compartir")
    elif len(palabras(tx[pq])) > 9:
        E.append(f"la pregunta final tiene {len(palabras(tx[pq]))} palabras; máximo 9 para que el cierre no se alargue")
    # momentos: una sola línea con máximo 6 momentos, cada uno abierto con su consecuencia
    mo = g.get("momentos")
    if not isinstance(mo, list) or not mo:
        E.append("falta \"momentos\": la lista de momentos del video ([{\"desde\": 1, \"nombre\": \"la regla\"}, …], máximo 6)")
    else:
        ds = [m.get("desde") if isinstance(m, dict) else None for m in mo]
        lim = (tit[0] + 1) if tit else n
        if len(mo) > 6:
            E.append(f"{len(mo)} momentos; máximo 6: junta los que cuentan lo mismo o quita los que no empujan la línea principal")
        if ds[0] != 1:
            E.append("el primer momento empieza en la frase 1 (la apertura)")
        if any(not isinstance(x, int) or not 1 <= x < lim for x in ds) or ds != sorted(set(ds)):
            E.append("\"momentos\": cada «desde» es un número de frase creciente y anterior al título")
        else:
            for m, x in zip(mo[1:], ds[1:]):
                if not CONSECUENCIA.search(low[x - 1]):
                    E.append(f"frase {x}: abre el momento «{m.get('nombre', '')}» y no dice su consecuencia: empieza con «Pero…», «El problema…», «Lo peor…» o «Entonces…»")
    # plazo: un reloj visible desde la mitad (o el motivo por el que la obra no lo tiene)
    pz = g.get("plazo")
    if not isinstance(pz, dict) or not (pz.get("ninguno") or pz.get("desde")):
        E.append("falta \"plazo\": el reloj visible desde la mitad ({\"desde\": n, \"texto\": \"10:04 EL RAYO\", \"tipo\": \"reloj\"} o \"foto\"), o {\"ninguno\": \"<motivo>\"}")
    elif pz.get("desde"):
        x = pz["desde"]
        if not isinstance(x, int) or not 2 <= x <= (n + 1) // 2 + 1:
            E.append(f"plazo: «desde» va entre la frase 2 y la {(n + 1) // 2 + 1} (a más tardar la mitad del video)")
        jc = [i for i, t in enumerate(low) if "justo cuando" in t]
        if isinstance(x, int) and jc:
            kk = [i + 1 for i in range(x - 1, jc[-1] + 1) if fr[i].get("kicker")]
            if kk:
                E.append(f"plazo: el reloj ocupa la línea del kicker desde la frase {x}; mueve el kicker de la frase {kk[0]} antes del reloj o empieza el reloj después")
        if pz.get("tipo", "reloj") not in ("reloj", "foto"):
            E.append("plazo: «tipo» es «reloj» o «foto»")
        if not pz.get("texto") or len(pz["texto"]) > 18:
            E.append("plazo: «texto» de 1 a 18 letras (la hora o lo que se acaba: «10:04 EL RAYO», «ANTES DE LAS 6»)")
    if cierre == "se trata" and not low[pq].startswith("si fueras tú"):
        E.append("con el cierre «Se trata de…» (opción 2), la pregunta final es «Si fueras tú, ¿…?»")
    if cierre == "bucle":
        r0 = {raiz(w) for w in palabras(tx[0]) if w not in STOP and len(w) >= 4} - {"imagin"}
        rf = {raiz(w) for w in palabras(tx[pq]) if w not in STOP and len(w) >= 4}
        if not ((numeros(low[0]) - {0, 1}) & numeros(low[pq]) or (r0 & rf)):
            E.append("cierre en bucle (opción 1): la pregunta final debe repetir la cifra o una palabra de la frase 1 para que el video vuelva a empezar sin que se note")
    prom = [i for i, f in enumerate(fr) if f.get("promesa")]
    estr = [i for i, f in enumerate(fr) if f.get("estribillo")]
    if not prom or prom[0] > 3:
        E.append("marca con \"promesa\": true una de las frases 1 a 4: la que abre la pregunta grande que el video paga al final")
    if not estr:
        E.append("marca con \"estribillo\": true la frase del clímax que paga la promesa (último tercio, antes de «Y justo cuando…»)")
    elif estr[0] < n * 0.55:
        E.append(f"el estribillo (frase {estr[0] + 1}) llega muy pronto: va en el último tercio, como el coro de una canción")
    elif prom:
        rp = {raiz(w) for w in palabras(tx[prom[0]]) if w not in STOP and len(w) >= 4} | {str(x) for x in numeros(low[prom[0]]) - {0, 1}}
        re_ = {raiz(w) for w in palabras(tx[estr[0]]) if w not in STOP and len(w) >= 4} | {str(x) for x in numeros(low[estr[0]]) - {0, 1}}
        if not rp & re_:
            A.append(f"el estribillo (frase {estr[0] + 1}) no retoma ninguna palabra de la promesa (frase {prom[0] + 1}): el coro debe sonar a lo prometido")
    corte = [i for i, t in enumerate(low) if "justo cuando" in t]
    if not corte:
        E.append("falta el corte en suspenso «Y justo cuando…»")
    elif estr and estr[0] >= corte[-1]:
        E.append("el estribillo va antes de «Y justo cuando…»")
    elif tit and corte[-1] != tit[0] - 1:
        E.append("«Y justo cuando…» debe ir justo antes del título")
    elif not tx[corte[-1]].endswith("…"):
        A.append("«Y justo cuando…» debe terminar en «…»")
    if not any(re.search(r"\b(pero|un día|de pronto|hasta que|nunca vuelve|desaparec)", t) for t in low[: max(3, n // 3)]):
        A.append("no hay detonante en el primer tercio («Pero un día…», «de pronto…»)")
    if not any("lo peor" in t for t in low):
        A.append("falta la escalada «Lo peor es que…»")

    # 2. largo
    total = sum(len(palabras(t)) for t in tx)
    # Duración (pedido del usuario, 09-12-2026): mínimo 61 s y máximo 150 s; objetivo 65-75 s (~185-210 palabras con la voz fluida de Alex, 22-12-2026).
    # La calidad manda: un guion más largo se acepta si la obra lo necesita, con aviso.
    if total < 175:
        E.append(f"el guion tiene {total} palabras; con menos de 175 la voz no llega a 61 s")
    elif total > 425:
        E.append(f"el guion tiene {total} palabras; con más de 425 la voz pasa de 150 s")
    elif total > 250:
        A.append(f"el guion tiene {total} palabras (~{round(total / 2.85)} s): el objetivo es 65-75 s (185-210 palabras); alarga solo si la obra lo necesita")
    if tx and not numeros(low[0]):
        A.append("la primera frase no trae una cifra concreta: los 2 videos patrón la dicen en los primeros 2 s («125 años», «300 veces»)")
    for i, t in enumerate(low):
        if re.search(r"\b(dale like|like si|comenta (y|si)|s[ií]gueme (y|para)|comparte si|guarda (este|el) video)\b", t):
            E.append(f"frase {i + 1} pide interacción a cambio de algo: solo preguntas abiertas y reales")
    for i, t in enumerate(tx):
        k = len(palabras(t))
        if k > 18:
            E.append(f"frase {i + 1} tiene {k} palabras (máx. 16): parte la idea en dos")
        elif k > 16:
            A.append(f"frase {i + 1} tiene {k} palabras (máx. 16)")

    # 3. repeticiones
    conj = [set(raiz(w) for w in palabras(t) if w not in STOP) for t in tx]
    for i in range(n):
        for j in range(i + 1, n):
            a, b = conj[i], conj[j]
            if a and b and len(a & b) / len(a | b) >= 0.55:
                E.append(f"frases {i + 1} y {j + 1} dicen casi lo mismo")
    arr = [palabras(t)[0] if palabras(t) else "" for t in tx]
    for i in range(1, n):
        if arr[i] and arr[i] == arr[i - 1]:
            E.append(f"frases {i} y {i + 1} empiezan igual («{arr[i]}»)")
    for w in set(arr):
        if w and arr.count(w) > 3:
            A.append(f"{arr.count(w)} frases empiezan con «{w}»: varía el arranque")
    excluir = set(raiz(w) for gr in GRUPOS for w in gr) | {raiz(r) for r in roles} | titulo_pal
    cuenta = {}
    for i, t in enumerate(tx):
        if fr[i].get("titulo"):
            continue
        for w in set(palabras(t)):
            if w in STOP or len(w) < 4:
                continue
            r = raiz(w)
            if r in excluir:
                continue
            cuenta.setdefault(r, []).append(i + 1)
    for r, donde in cuenta.items():
        if len(donde) > 4:
            E.append(f"«{r}…» se repite {len(donde)} veces (frases {donde}): usa otra palabra")
        elif len(donde) > 3:
            A.append(f"«{r}…» se repite {len(donde)} veces (frases {donde})")
    for campo in ("clave", "kicker"):
        vals = [f.get(campo, "").strip().upper() for f in fr if f.get(campo)]
        for v in set(vals):
            if vals.count(v) > 1:
                E.append(f"{campo} «{v}» repetido")

    # 4. hilo
    racha, peor = 0, (0, 0)
    for i, t in enumerate(low):
        if fr[i].get("titulo"):
            racha = 0
            continue
        racha = 0 if en_segunda(t) else racha + 1
        if racha > peor[0]:
            peor = (racha, i + 1)
    if peor[0] > 3:
        E.append(f"{peor[0]} frases seguidas sin «tú» (hasta la {peor[1]}): el espectador pierde su lugar en la historia")
    elif peor[0] == 3:
        A.append(f"3 frases seguidas sin «tú» (hasta la {peor[1]})")
    con = sum(1 for t in low if CONECTORES.search(t))
    if con < n * 0.3:
        A.append(f"solo {con} de {n} frases tienen conectores (pero, por eso, entonces, mientras…): las ideas quedan sueltas")
    # cada frase engancha con la siguiente: abre una pregunta o responde la anterior con un nexo
    racha = 0
    for i, t in enumerate(low):
        if fr[i].get("titulo") or fr[i].get("compartir") or i == pq:
            racha = 0
            continue
        racha = 0 if (CONECTORES.search(t) or ENGANCHE.search(t) or tx[i].rstrip().endswith(("…", ":"))) else racha + 1
        if racha == 3:
            A.append(f"frases {i - 1} a {i + 1} no abren ninguna pregunta (pero, hasta que, nadie, el problema…): cada frase debe dejar algo pendiente")
    for i, t in enumerate(low):
        if i == pq or (i == 0 and apertura == "pregunta"):
            continue
        if "?" in t and not fr[i].get("titulo"):
            E.append(f"frase {i + 1} es una pregunta suelta a mitad del relato: rompe el hilo (solo la pregunta final)")
    for i, t in enumerate(low):
        if SPOILER.search(t):
            E.append(f"frase {i + 1} adelanta el final (spoiler)")
    if roles:
        txt = re.sub(r"(papá|viejito|viejo|san) (noel|pascuero|nicolás)", "", " ".join(low))  # «Papá Noel» no es el papá de nadie
        for gr in GRUPOS:
            usados = [w for w in gr if re.search(rf"\b{w}\b", txt)]
            if usados and not (gr & set(roles)) and not any(raiz(r) in {raiz(w) for w in gr} for r in roles):
                A.append(f"el texto nombra «{usados[0]}» pero el reparto no tiene ese personaje")
    # 5. insertos
    ins = [(i, f["inserto"]) for i, f in enumerate(fr) if f.get("inserto")]
    minimo = 5 if n >= 18 else 4
    # una animación que explica (campo «explica») da el mismo peso que un inserto, y se ve como la obra (22-12-2026)
    ex = {q.get("frase") for q in g.get("explica") or [] if isinstance(q, dict)} - {i + 1 for i, _ in ins}
    if len(ins) + len(ex) < minimo:
        E.append(f"hay {len(ins)} insertos y {len(ex)} animaciones que explican; pon al menos {minimo} entre ambos (el reloj, la ruta, el expediente, el titular… lo que dice la frase)")
    elif len(ins) > n // 2:
        A.append(f"{len(ins)} insertos en {n} frases: demasiados, deja solo los que mueven la trama")
    tipos_prev = None
    for i, txt in ins:
        tipo, dato = INS.parse(txt)
        for x in INS.errores(txt):
            E.append(f"frase {i + 1}: inserto {x}")
        if fr[i].get("titulo") or fr[i].get("compartir") or i == pq:
            E.append(f"frase {i + 1}: sin inserto en el título, en el cierre para compartir ni en la pregunta final")
        if tipos_prev and tipos_prev[0] == i - 1 and tipos_prev[1] == tipo:
            E.append(f"frases {i} y {i + 1}: el mismo tipo de inserto («{tipo}») seguido")
        tipos_prev = (i, tipo)
        vecino = " ".join(low[max(0, i - 1): i + 2])
        cifras = {int(x) for x in re.findall(r"\d+", dato)}
        if tipo == "contador":
            m = re.match(r"(\d+):", dato)
            cifras = {int(m[1])} if m else cifras
        if tipo in ("contador", "pasaportes", "dato", "pulso") and cifras and not (cifras & numeros(vecino)):
            E.append(f"frase {i + 1}: el inserto «{txt}» muestra {sorted(cifras)} y la frase no dice esa cifra")
        if tipo == "numero" and not re.search(r"cuenta|número|codigo|código|clave|patente|teléfono|celular|placa|combinaci", vecino):
            E.append(f"frase {i + 1}: el inserto «{txt}» muestra un número que la frase no menciona")
        if tipo == "mapa":
            o, _, d = dato.partition(">")
            todo = sin_tildes(" ".join(low))
            if sin_tildes(d.strip().lower()) not in sin_tildes(vecino) or sin_tildes(o.strip().lower()) not in todo:
                E.append(f"frase {i + 1}: el mapa «{dato}» debe unir lugares que nombra el guion (el destino, en esta frase o la vecina)")
        if tipo in ("titular", "telefono", "mensaje", "foto", "documento", "lista", "mira", "dato", "numero"):
            pal = [w for w in palabras(dato.replace(";", " ")) if w not in STOP and len(w) >= 4]
            if tipo in ("dato", "numero"):
                pal = [w for w in pal if not w.isdigit()]
            raices_v = {raiz(w) for w in palabras(vecino)}
            if pal and not any(raiz(w) in raices_v for w in pal):
                E.append(f"frase {i + 1}: el inserto «{txt}» no comparte ninguna palabra con su frase: debe mostrar lo que se narra")
    return E, A


def main():
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    g = json.load(open(a[0], encoding="utf-8"))
    E, A = validar(g)
    if "--json" in a:
        print(json.dumps({"errores": E, "avisos": A}, ensure_ascii=False, indent=1))
    else:
        for x in E:
            print("ERROR GUION:", x)
        for x in A:
            print("AVISO GUION:", x)
        print("guion ok" if not E and len(A) <= 2 else f"guion con {len(E)} errores y {len(A)} avisos")
    sys.exit(1 if E or len(A) > 2 else 0)


if __name__ == "__main__":
    main()
