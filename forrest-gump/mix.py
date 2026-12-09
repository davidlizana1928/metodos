# Partitura original + efectos + voz → mix.wav (48 kHz estéreo)
# uso: LIB=<lemo-opuscar> $LIB/.venv/bin/python mix.py [out.wav]
import json, os, sys, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB', os.path.join(HERE, '..', 'lemo-opuscar'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio'))
import pluck as P
from scipy.signal import butter, sosfilt, resample_poly, fftconvolve
from scipy.ndimage import maximum_filter1d
os.chdir(HERE)
OUT = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else 'mix.wav'

TL = json.load(open('timeline.json')); EV = json.load(open('events.json'))['ev']
SR = 48000; DUR = TL['dur']; N = int(DUR * SR); B = TL['beat']; BAR = 4 * B
SIL0, SIL1 = TL['silence']
rng = np.random.default_rng(1994)

def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def noise(n): return rng.standard_normal(n)
def pink(n):
    w = np.fft.rfft(noise(n)); f = np.arange(len(w)).astype(float); f[0] = 1
    return np.fft.irfft(w / np.sqrt(f), n)
def norm(x, p=1.0): return x / (np.abs(x).max() + 1e-9) * p
def st(x, pan=0.0):
    l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    return np.stack([x * l * 1.414, x * r * 1.414], 1)
def fade(x, fi, fo):
    n = len(x); e = np.ones(n); a = int(fi * SR); b = int(fo * SR)
    if a: e[:a] = np.linspace(0, 1, a) ** 1.5
    if b: e[-b:] = np.minimum(e[-b:], np.linspace(1, 0, b) ** 1.5)
    return x * (e[:, None] if x.ndim == 2 else e)
def dbfs(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
def put(buf, t, x):
    i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    j = min(N, i + len(x))
    if j > i: buf[i:j] += x[:j - i]
IRn = int(2.0 * SR); IR = np.stack([noise(IRn), noise(IRn)], 1) * np.exp(-np.arange(IRn) / SR * 2.8)[:, None]
IR = np.stack([lp(IR[:, 0], 4500), lp(IR[:, 1], 4500)], 1); IR /= np.sqrt((IR ** 2).sum(0))
def verb(x2, wet=.3):
    y = np.stack([fftconvolve(x2[:, 0], IR[:, 0])[:len(x2)], fftconvolve(x2[:, 1], IR[:, 1])[:len(x2)]], 1)
    return x2 * (1 - wet) + y * wet

# ================= PARTITURA (original, 84 bpm, Re mayor) =================
gtr = np.zeros((N, 2)); bass = np.zeros((N, 2)); kal = np.zeros((N, 2))
# progresión propia: D – F#m – G – A | Bm – G – D/F# – A
CH = [('D3', ['D3', 'A3', 'D4', 'F#4']), ('F#2', ['F#3', 'A3', 'C#4', 'F#4']), ('G2', ['G3', 'B3', 'D4', 'G4']), ('A2', ['A3', 'C#4', 'E4', 'A4']),
      ('B2', ['B2', 'F#3', 'B3', 'D4']), ('G2', ['G3', 'B3', 'D4', 'G4']), ('F#2', ['F#3', 'A3', 'D4', 'F#4']), ('A2', ['A3', 'C#4', 'E4', 'G4'])]
def in_sil(t): return SIL0 - .05 <= t < SIL1
nbars = int(np.ceil(DUR / BAR))
for b in range(nbars):
    t0 = b * BAR; root, notes = CH[b % 8]
    if t0 >= 59.5: break
    for k in range(8):                       # corcheas
        t = t0 + k * B / 2
        if in_sil(t) or t >= 59.6: continue
        if t < 9.5 and k % 2: continue       # inicio: negras, escaso
        dense = 16.5 <= t < SIL0 or 51 <= t
        if not dense and 35.7 <= t < 51 and k % 2: continue
        pat = [0, 2, 1, 3, 2, 1, 3, 2][k]
        vel = .42 + (.12 if k == 0 else 0) + (.1 if dense else 0) + .12 * np.clip((t - 51) / 8, 0, 1)
        put(gtr, t + rng.uniform(-.008, .008), st(P.pluck('nylon_guitar', notes[pat], 1.6, vel), -.25 + .12 * pat))
    if t0 >= 9.5 - .01 and not in_sil(t0) and not in_sil(t0 + 2 * B):  # bajo pizz desde 9.5
        put(bass, t0, st(P.pluck('upright_bass_pizz', root.replace('3', '2'), 1.3, .62), .1))
        if not in_sil(t0 + 2 * B): put(bass, t0 + 2 * B, st(P.pluck('upright_bass_pizz', P.midi(root.replace('3', '2')) + 7, 1.0, .5), .1))
# reentrada tras el silencio: una nota grave sola
put(gtr, SIL1 + .01, st(P.pluck('nylon_guitar', 'D2', 3.5, .7), -.1))
# tema de kalimba (melodía propia) 35.7–51, frases de 2 compases
MEL = [(0, 'A5'), (1, 'F#5'), (1.5, 'E5'), (2, 'D5'), (3.5, 'E5'), (4, 'F#5'), (5, 'A5'), (6, 'B5'), (7, 'A5'),
       (8, 'G5'), (9, 'F#5'), (9.5, 'E5'), (10, 'D5'), (11, 'B4'), (12, 'C#5'), (13, 'E5'), (14, 'D5')]
ph0 = np.ceil(SIL1 / BAR) * BAR
for rep in range(3):
    for bt, n in MEL:
        t = ph0 + rep * 4 * BAR + bt * B
        if t < 51: put(kal, t, st(P.pluck('kalimba', n, None, .55), .3))
# subida 51–59: rasgueos en cada compás
for b in range(int(np.ceil(51 / BAR)), nbars):
    t = b * BAR
    if t > 58.8: break
    root, notes = CH[b % 8]
    put(gtr, t, st(P.strum('nylon_guitar', notes, 2.4, .55 + .05 * (t - 51) / 2), 0))
# acorde final en 60.0: Re con novena, deja sonar
put(gtr, 60.0, st(P.strum('nylon_guitar', ['D2', 'A2', 'D3', 'F#3', 'A3', 'E4', 'F#4'], 6.0, .7, spread=.06), 0))
put(kal, 60.05, st(P.pluck('kalimba', 'F#5', None, .5), .3)); put(kal, 60.75, st(P.pluck('kalimba', 'A5', None, .4), .35))
put(bass, 60.0, st(P.pluck('upright_bass_pizz', 'D2', 3.0, .6), .1))
# colchón suave (pad) por secciones
pad = np.zeros((N, 2))
def padnote(f, d, g):
    n = int(d * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * h * t + rng.uniform(0, 6)) / h ** 1.6 for h in (1, 2, 3)) * (1 + .1 * np.sin(2 * np.pi * .3 * t))
    return fade(st(lp(x, 1800), 0) * g, 1.8, 2.2)
for t, d, fs_ in [(16.5, 16.5, (146.8, 220, 293.7)), (51, 9, (146.8, 185, 220, 293.7)), (59.8, 6.2, (146.8, 220, 329.6))]:
    for f in fs_: put(pad, t, padnote(f, d, .05))
mus = verb(gtr * 1.0 + bass * .85 + kal * .7 + pad, .22)
gate = np.ones(N); a, b = int(SIL0 * SR), int(SIL1 * SR); gate[a:b] = 0
r = int(.35 * SR); gate[a - r:a] = np.linspace(1, 0, r)        # cola corta antes del silencio
mus *= gate[:, None]; mus = fade(mus, .3, 1.5)

# ================= EFECTOS (desde events.json) =================
sfx = np.zeros((N, 2))
def brush(d, g, pan=0):
    n = max(int(d * SR), 480); p = np.arange(n) / n
    x = bp(noise(n), 1500, 7000) * (.6 + .4 * np.abs(np.sin(np.arange(n) / SR * 2 * np.pi * 8))) + bp(pink(n), 300, 1500) * .3
    return st(norm(x * np.sin(np.pi * p) ** .8, .35) * g, pan)
def pen(d):
    n = max(int(d * SR), 480); t = np.arange(n) / SR
    x = bp(noise(n), 2500, 8000) * (.5 + .5 * (np.sin(2 * np.pi * 6 * t) > 0)) * np.sin(np.pi * t / t[-1])
    return st(norm(x, .14), .1)
def thump(g):
    n = int(.6 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * np.cumsum(80 * (1 + .6 * np.exp(-t * 25))) / SR) * np.exp(-t * 10) + lp(noise(n), 700) * np.exp(-t * 40) * .4
    return verb(st(norm(x, .7) * g), .15)
def gust(d):
    n = int(d * SR); t = np.arange(n) / SR
    x = bp(pink(n), 250, 2500) * np.sin(np.pi * t / t[-1]) ** 1.5
    pan = np.sin(np.pi * t / t[-1] - np.pi / 2) * .8
    y = norm(x, .4)
    return np.stack([y * np.cos((pan + 1) * np.pi / 4), y * np.sin((pan + 1) * np.pi / 4)], 1) * 1.414
def step(g):
    n = int(.15 * SR); t = np.arange(n) / SR
    return st(norm(lp(noise(n), 900) * np.exp(-t * 45), .4) * g, rng.uniform(-.2, .2))
def whistle():
    n = int(.5 * SR); t = np.arange(n) / SR
    f = 2900 * (1 + .03 * np.sin(2 * np.pi * 30 * t)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .02) * np.exp(-np.maximum(0, t - .3) * 20)
    return verb(st(x * .1, .3), .3)
def kick():
    n = int(.3 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * np.cumsum(140 * (1 + np.exp(-t * 40))) / SR) * np.exp(-t * 22) + bp(noise(n), 500, 3000) * np.exp(-t * 60) * .5
    return st(norm(x, .5), .2)
def ping(pan):
    n = int(.25 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 40) + bp(noise(n), 2000, 6000) * np.exp(-t * 200) * .6
    return st(norm(x, .22), pan)
def bounce(pan):
    n = int(.15 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 1200 * t) * np.exp(-t * 60) + bp(noise(n), 1500, 5000) * np.exp(-t * 250)
    return st(norm(x, .15), pan)
def firework(pan):
    n = int(2.2 * SR); t = np.arange(n) / SR
    boom = lp(noise(n), 300) * np.exp(-t * 4) * 1.5
    imp = (rng.random(n) < 300 / SR) * rng.uniform(-1, 1, n) * np.exp(-t * 1.8)
    crack = hp(np.convolve(imp, np.exp(-np.arange(200) / 30), 'same'), 2000)
    return verb(st(norm(boom, .5) + norm(crack, .3), pan) * .5, .35)
def creak():
    n = int(.9 * SR); t = np.arange(n) / SR
    f = 320 + 80 * np.sin(2 * np.pi * .9 * t); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (np.sin(2 * np.pi * 14 * t) > .2)
    return verb(st(bp(x, 400, 2500) * np.sin(np.pi * t / t[-1]) * .05, .25), .2)
def drop(pan):
    n = int(.3 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * np.cumsum(500 * (1 + 1.5 * np.exp(-t * 50))) / SR) * np.exp(-t * 25)
    return verb(st(norm(x, .25), pan), .25)
def stamp():
    n = int(1.0 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * np.cumsum(95 * (1 + .5 * np.exp(-t * 30))) / SR) * np.exp(-t * 9) + lp(noise(n), 900) * np.exp(-t * 30) * .6
    return verb(st(norm(x, .75)), .25)
def mist(d):
    n = int(d * SR); p = np.arange(n) / n
    return st(norm(bp(pink(n), 300, 3000) * np.sin(np.pi * p) ** 2, .32))
for e in EV:
    ty, t = e['type'], e['t']
    if ty == 'brush': put(sfx, t, brush(e.get('d', 1), e.get('g', .5) * .7, e.get('pan', 0)))
    elif ty == 'pen': put(sfx, t, pen(e.get('d', .8)))
    elif ty == 'thump': put(sfx, t, thump(e.get('g', .5)))
    elif ty == 'gust': put(sfx, t, gust(e.get('d', 2.5)))
    elif ty == 'step': put(sfx, t, step(e.get('g', .35)))
    elif ty == 'whistle': put(sfx, t, whistle())
    elif ty == 'kick': put(sfx, t, kick())
    elif ty == 'ping': put(sfx, t, ping(e.get('pan', 0)))
    elif ty == 'bounce': put(sfx, t, bounce(e.get('pan', 0)))
    elif ty == 'firework': put(sfx, t, firework(e.get('pan', 0)))
    elif ty == 'creak': put(sfx, t, creak())
    elif ty == 'drop': put(sfx, t, drop(e.get('pan', 0)))
    elif ty == 'stamp': put(sfx, t, stamp())
    elif ty == 'mist': put(sfx, t, mist(e.get('d', 1.4)))
# ambientes: brisa (J-cut 16.5), lluvia 22.5–25.6 (L-cut), multitud 29–33, pájaros en el árbol, viento del horizonte
def bed(n, lo, hi, g, fi, fo):
    a = bp(pink(n), lo, hi); b = bp(pink(n), lo, hi)
    return fade(np.stack([norm(a, .4), norm(b, .4)], 1) * g, fi, fo)
put(sfx, 15.9, bed(int(7 * SR), 200, 1200, .10, 1.2, 2.0))
def rain(d, g):
    n = int(d * SR)
    base = hp(pink(n), 1200) * .5 + bp(noise(n), 3000, 9000) * .3
    imp = (rng.random(n) < 220 / SR) * rng.uniform(.2, 1, n)
    x = norm(base, .5) + norm(bp(np.convolve(imp, np.exp(-np.arange(200) / 25), 'same'), 1500, 6000), .35)
    return fade(np.stack([x, np.roll(x, 900)], 1) * g, .6, 1.6)
put(sfx, 22.3, rain(4.6, .12))
put(sfx, 28.9, bed(int(4.2 * SR), 300, 2500, .06, .6, 1.2))
def chirp(g, f0):
    n = int(.08 * SR); t = np.arange(n) / SR
    f = f0 * (1 + .3 * np.sin(2 * np.pi * 35 * t)) * (1 + t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / t[-1]) ** 2 * g
for k in range(10): put(sfx, 37.5 + rng.uniform(0, 5), verb(st(chirp(rng.uniform(.03, .06), rng.uniform(3400, 4600)), rng.uniform(-.6, .6)), .2))
put(sfx, 43.2, bed(int(7.5 * SR), 150, 900, .09, 1.5, 2.0))
# respiración del silencio: solo un aire muy bajo
put(sfx, SIL0, bed(int((SIL1 - SIL0 + .4) * SR), 200, 800, .03, .4, .4))

# ================= VOZ =================
vo = np.zeros(N); duck = np.zeros(N)
def compress(x, thr=-24, ratio=3.0):
    e = np.sqrt(np.maximum(lp(x ** 2, 30), 0) + 1e-10); lv = 20 * np.log10(e)
    gdb = np.where(lv > thr, (thr - lv) * (1 - 1 / ratio), 0); return x * 10 ** (gdb / 20)
for v in TL['vo']:
    x, vsr = sf.read(f"voices/{v['id']}.wav")
    if x.ndim > 1: x = x.mean(1)
    if vsr != SR: x = resample_poly(x, SR, vsr)
    x = compress(hp(x, 90)); i = int(v['t'] * SR); j = min(N, i + len(x)); vo[i:j] += x[:j - i]
    duck[max(0, i - int(.25 * SR)):min(N, j + int(.4 * SR))] = 1
duck = lp(np.convolve(duck, np.ones(int(.3 * SR)) / int(.3 * SR), 'same'), 5)
act = duck > .5
def limit(x, ceil):
    pk = maximum_filter1d(np.abs(x), int(.005 * SR)); g = np.minimum(1, ceil / (pk + 1e-9)); return x * np.clip(lp(g, 200), 0, 1)
speech = np.convolve(np.abs(vo) > 10 ** (-40 / 20) * np.abs(vo).max(), np.ones(2400), 'same') > 0
vr = np.sqrt(np.mean(vo[speech] ** 2)); vo = limit(vo, vr * 10 ** (11 / 20))
mus_db = dbfs(mus[act]); vo *= 10 ** ((mus_db + 9 - dbfs(vo[act])) / 20)   # voz ~9 dB sobre la música
mus *= (1 - .37 * duck)[:, None]                                           # música baja ~4 dB bajo la voz
sfx *= (1 - .3 * duck)[:, None]
vo2 = verb(st(vo), .05)
mix = mus + vo2 + sfx
print('music', round(dbfs(mus), 1), 'vo(active)', round(dbfs(vo2[act]), 1), 'mus(active)', round(dbfs(mus[act]), 1), 'sfx', round(dbfs(sfx), 1))
mix = mix / np.abs(mix).max() * .89
sf.write(OUT, mix.astype(np.float32), SR, subtype='FLOAT')
print('→', OUT, round(len(mix) / SR, 2), 's')
