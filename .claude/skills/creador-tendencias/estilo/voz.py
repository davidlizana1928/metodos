"""voz.py - voz Alex fluida (pedido del usuario, 22-12-2026: «en ciertas partes suena robótico porque se apresura o pierde el ritmo»).

Antes cada frase se leía por separado: la entonación empezaba de cero 20 veces, las comas duraban 0,1 s y el ritmo
llegaba a 7,7 sílabas por segundo. Ahora:
  1. Se lee por párrafo (cada «momento» del guion), con una sola entonación de principio a fin.
  2. El ritmo se mide y se ajusta: OBJETIVO sílabas por segundo en cada párrafo, sin contar las pausas.
  3. Las pausas salen de la puntuación (PAUSAS); entre momentos hay un respiro más largo.
  3 b. Una frase que el modelo lee más rápido o más lento que el resto se empareja (PAREJO) sin cambiar el tono.
  4. Los subtítulos usan el tiempo real de cada palabra, no un reparto por letras.
Usa el modelo Kokoro con tiempos (el mismo de la voz Alex). Si no se puede descargar, vuelve a la voz por frase y lo avisa.
"""
import hashlib, pathlib, re, subprocess, urllib.request

import numpy as np
import soundfile as sf

SR = 48000
VOZ, IDIOMA = "em_alex", "es"
OBJETIVO = 6.5                       # sílabas por segundo (narración natural: 5,5 a 6,5)
BANDA = (5.0, 7.3)                   # una frase fuera de esta banda suena arrastrada o apresurada: se avisa
PAREJO = (5.9, 7.0)                  # dentro de un párrafo, cada frase se empareja a este rango (hasta 12 %, sin cambiar el tono)
PAUSAS = {",": 0.13, ";": 0.20, ":": 0.24, ".": 0.27, "?": 0.32, "!": 0.27, "…": 0.50}
RESPIRO = 0.40                       # al empezar un momento nuevo, el título, la pregunta o la invitación
MAX_FON = 420                        # el modelo lee hasta 510 fonemas por vez
MODELO = pathlib.Path.home() / ".cache/creador-tendencias/voz/kokoro-timestamped.onnx"
VOCES = pathlib.Path.home() / ".cache/hyperframes/tts/voices/voices-v1.0.bin"
URL = "https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX-timestamped/resolve/main/onnx/model.onnx"
SHA = "651ea8291843a92276a4a003581a215cb07d15e47dde6fcfb1b768f9a1682054"
VOCAL = re.compile(r"[aeiouɛɔɪʊæɑə]")


def cargar():
    from kokoro_onnx import Kokoro
    if not MODELO.exists():
        MODELO.parent.mkdir(parents=True, exist_ok=True)
        tmp = MODELO.with_suffix(".parte")
        urllib.request.urlretrieve(URL, tmp)
        if hashlib.sha256(tmp.read_bytes()).hexdigest() != SHA:
            tmp.unlink()
            raise RuntimeError("el modelo de voz descargado no coincide con el esperado")
        tmp.rename(MODELO)
    if not VOCES.exists():           # las voces las descarga hyperframes la primera vez que habla
        subprocess.run(["npx", "--yes", "hyperframes@0.9.104", "tts", "Hola.", "--voice", VOZ, "--lang", IDIOMA,
                        "-o", str(MODELO.parent / "hola.wav")], check=True, capture_output=True)
    k = Kokoro(str(MODELO), str(VOCES))
    k.has_timings = True             # el paquete no reconoce el nombre de la salida «durations»
    return k


def marca(palabra):
    """La pausa que pide la puntuación al final de una palabra."""
    m = re.search(r"[.,;:?!…]+[»\"')]*$", palabra)
    return max((PAUSAS.get(c, 0) for c in m.group(0)), default=0) if m else 0


def parrafos(g):
    """Agrupa las frases por momento; el título, la pregunta y la invitación van aparte."""
    fr = g["frases"]
    cortes = {int(m["desde"]) - 1 for m in g.get("momentos", []) if isinstance(m, dict) and m.get("desde")}
    cortes |= {i for i, f in enumerate(fr) if f.get("titulo")}
    cortes |= {i + 1 for i, f in enumerate(fr) if f.get("titulo") or f.get("espera")}
    out = []
    for i in range(len(fr)):
        if not out or i in cortes:
            out.append([])
        out[-1].append(i)
    return out


def leer(k, palabras, cache):
    """Lee un párrafo al ritmo OBJETIVO. Devuelve (audio, [(inicio, fin, sílabas)] por palabra)."""
    texto = " ".join(palabras)
    fon = [k.tokenizer.phonemize(re.sub(r"^\W+|\W+$", "", w) or w, IDIOMA).split() for w in palabras]
    h = hashlib.sha1(f"{texto}|{VOZ}|{IDIOMA}|{OBJETIVO}|p2".encode()).hexdigest()[:12]
    npz = cache / f"parr-{h}.npz"
    if npz.exists():
        z = np.load(npz)
        return z["a"], [tuple(x) for x in z["t"]]
    vel = 1.0
    for _ in range(3):
        a, sr, tm = k.create_timed(texto, VOZ, vel, IDIOMA, trim=False, sentence_pause=0, clause_pause=0)
        a = np.asarray(a, dtype=np.float64).reshape(-1)
        grupos, act = [], []
        for x in tm:
            if x.phoneme.isspace():
                if act:
                    grupos.append(act)
                act = []
            else:
                act.append(x)
        if act:
            grupos.append(act)
        grupos = [gr for gr in grupos if any(re.match(r"\w", x.phoneme) for x in gr)]
        if len(grupos) != sum(len(f) for f in fon):
            # «4,2» o una unión rara de fonemas: se reparte por cantidad de sonidos, sin perder el total
            total = sum(max(1, len("".join(f))) for f in fon)
            plano, acum, ts = [x for gr in grupos for x in gr], 0, []
            for f in fon:
                n = max(1, len("".join(f)))
                i0, i1 = int(acum / total * len(plano)), max(int((acum + n) / total * len(plano)) - 1, 0)
                ts.append([plano[min(i0, len(plano) - 1)].start, plano[max(i0, i1)].end])
                acum += n
        else:
            ts, j = [], 0
            for f in fon:
                gr = [x for q in grupos[j:j + len(f)] for x in q if re.match(r"\w", x.phoneme) or x.phoneme in "ˈˌː"]
                ts.append([gr[0].start, gr[-1].end])
                j += len(f)
        sil = [len(VOCAL.findall("".join(f))) or 1 for f in fon]
        ritmo = sum(sil) / sum(b - x for x, b in ts)
        if abs(ritmo / OBJETIVO - 1) < 0.02:
            break
        vel = min(1.35, max(0.7, vel * OBJETIVO / ritmo))
    n2 = int(len(a) * SR / sr)
    a = np.interp(np.arange(n2) / SR, np.arange(len(a)) / sr, a) if SR % sr else _doble(a, SR // sr)
    t = np.array([[x, b, s] for (x, b), s in zip(ts, sil)])
    np.savez(npz, a=a, t=t)
    return a, [tuple(x) for x in t]


def _doble(a, n):
    """Sube la frecuencia de muestreo sin perder brillo (relleno de ceros en Fourier)."""
    F = np.fft.rfft(a)
    G = np.zeros(len(a) * n // 2 + 1, dtype=complex)
    G[:len(F)] = F
    return np.fft.irfft(G, len(a) * n) * n


def _borde(a, i, j):
    """El punto más silencioso entre dos palabras: ahí se corta para poner la pausa."""
    i, j = max(0, i), min(len(a), j)
    v = SR // 100
    if j - i < 2 * v:
        return (i + j) // 2
    e = np.convolve(a[i:j] ** 2, np.ones(v) / v, "valid")
    return i + int(e.argmin()) + v // 2


def _callado(a, c, lim=1.5):
    """Dónde empieza y dónde termina el silencio que ya hay alrededor del punto c."""
    um, v = max(1e-4, np.abs(a).max() * 0.02), SR // 200
    i = c
    while i > v and np.abs(a[i - v:i]).max() < um and c - i < lim * SR:
        i -= v
    j = c
    while j < len(a) - v and np.abs(a[j:j + v]).max() < um and j - c < lim * SR:
        j += v
    return i, j


def _emparejar(a, tp, ids, tmp):
    """Estira o apura apenas las frases que se salen del ritmo; corre los tiempos de las palabras que siguen."""
    tp, i = [list(x) for x in tp], 0
    while i < len(ids):
        j = i
        while j + 1 < len(ids) and ids[j + 1] == ids[i]:
            j += 1
        r = sum(x[2] for x in tp[i:j + 1]) / sum(x[1] - x[0] for x in tp[i:j + 1])
        q = min(1.12, max(0.89, min(max(r, PAREJO[0]), PAREJO[1]) / r))   # < 1: más lento
        if abs(q - 1) > 0.015:
            c0 = _borde(a, int(tp[i][0] * SR) - SR // 25, int(tp[i][0] * SR) + SR // 100) if i else 0
            c1 = _borde(a, int(tp[j][1] * SR) - SR // 50, int(tp[j + 1][0] * SR) + SR // 50) if j + 1 < len(tp) else len(a)
            sf.write(tmp / "t0.wav", a[c0:c1], SR)
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp / "t0.wav"), "-af", f"atempo={q:.4f}", "-ar", str(SR), str(tmp / "t1.wav")], check=True)
            y, _ = sf.read(tmp / "t1.wav")
            s0, k, d = c0 / SR, len(y) / (c1 - c0), (len(y) - (c1 - c0)) / SR
            for n in range(i, j + 1):
                tp[n][0], tp[n][1] = s0 + (tp[n][0] - s0) * k, s0 + (tp[n][1] - s0) * k
            for n in range(j + 1, len(tp)):
                tp[n][0] += d
                tp[n][1] += d
            a = np.concatenate([a[:c0], y, a[c1:]])
        i = j + 1
    return a, tp


def _une(partes, x):
    n = min(SR // 250, len(x) // 2)  # 4 ms de entrada y salida: sin chasquidos
    x = x.copy()
    if n:
        x[:n] *= np.linspace(0, 1, n)
        x[-n:] *= np.linspace(1, 0, n)
    partes.append(x)


def sintetizar(g, carpeta):
    """Devuelve (audio, tiempos por frase con sus palabras, avisos de ritmo)."""
    k, fr = cargar(), g["frases"]
    partes, tiempos, t, avisos = [], [None] * len(fr), 0.0, []
    for gi, grupo in enumerate(parrafos(g)):
        # un momento muy largo se parte en dos entre frases
        trozos, fon = [[]], 0
        for i in grupo:
            n = len(k.tokenizer.phonemize(fr[i]["texto"], IDIOMA))
            if trozos[-1] and fon + n > MAX_FON:
                trozos.append([])
                fon = 0
            trozos[-1].append(i)
            fon += n + 1
        for ti, trozo in enumerate(trozos):
            ws = [(i, w) for i in trozo for w in fr[i]["texto"].split()]
            a, tp = leer(k, [w for _, w in ws], carpeta)
            a, tp = _emparejar(a, tp, [i for i, _ in ws], carpeta)
            ini, fin = max(0, int((tp[0][0] - 0.03) * SR)), min(len(a), int((tp[-1][1] + 0.12) * SR))
            cur, base = ini, t        # base: segundo del video donde cae la muestra «ini»
            desfase = base - ini / SR
            habla, inicio_real = {}, None
            for n, ((i, w), (x, b, s)) in enumerate(zip(ws, tp)):
                T = tiempos[i] = tiempos[i] or {"inicio": float(x + desfase), "palabras": []}
                T["palabras"].append((w, float(x + desfase), float(b + desfase)))
                T["fin"] = float(b + desfase)
                if inicio_real is not None:  # tras una pausa, la palabra empieza cuando de verdad suena
                    T["palabras"][-1] = (w, inicio_real, max(b + desfase, inicio_real + 0.05))
                    if len(T["palabras"]) == 1:
                        T["inicio"] = inicio_real
                    inicio_real = None
                habla.setdefault(i, [0, 0])
                habla[i][0] += s
                habla[i][1] += b - x
                if n + 1 == len(ws):
                    break
                pausa = max(marca(w), float(fr[i].get("espera", 0)) if ws[n + 1][0] != i else 0)
                if pausa:
                    c = _borde(a, int(b * SR) - SR // 50, int(tp[n + 1][0] * SR) + SR // 50)
                    s0, s1 = _callado(a, c)
                    falta = pausa - (s1 - s0) / SR
                    if s1 > s0:
                        T["fin"] = max(x + desfase + 0.05, s0 / SR + desfase)
                        T["palabras"][-1] = (*T["palabras"][-1][:2], T["fin"])
                    if falta > 0.01:
                        _une(partes, a[cur:c])
                        partes.append(np.zeros(int(falta * SR)))
                        desfase += int(falta * SR) / SR
                        cur = c
                    inicio_real = float(s1 / SR + desfase)
            _une(partes, a[cur:fin])
            t = fin / SR + desfase
            ult = trozo[-1]
            if ti + 1 < len(trozos) or gi + 1 < len(parrafos(g)):
                p = max(RESPIRO if ti + 1 == len(trozos) else marca(fr[ult]["texto"]), marca(fr[ult]["texto"]), float(fr[ult].get("espera", 0)))
                p = max(0.05, p - 0.12)
                partes.append(np.zeros(int(p * SR)))
                t += int(p * SR) / SR
            for i, (s, d) in habla.items():
                tiempos[i]["ritmo"] = s / d
                if s >= 8 and not BANDA[0] <= s / d <= BANDA[1]:
                    avisos.append(f"frase {i + 1}: {s / d:.1f} sílabas/s ({'apresurada' if s / d > BANDA[1] else 'arrastrada'}); reescríbela más {'corta o con una coma' if s / d > BANDA[1] else 'directa'}")
    return np.concatenate(partes), tiempos, avisos
