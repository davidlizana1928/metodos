#!/usr/bin/env python3
"""mezcla.py — voz (voz/voz.wav) + música (bajo la voz, −7 dB) + efectos sintetizados de los eventos → mix.wav.
Uso: $LIB/.venv/bin/python mezcla.py <proyecto> <LIB>
"""
import json, os, sys, numpy as np, soundfile as sf
P, LIB = sys.argv[1], sys.argv[2]
sys.path.insert(0, os.path.join(LIB, 'core', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, whoosh, pop, thump, ding, crash, limit
from scipy.signal import resample_poly
from scipy.ndimage import uniform_filter1d
E = json.load(open(os.path.join(P, 'events.json'))); DUR = E['dur']; N = int(DUR * SR)
out = np.zeros(N)
def add(x, at, g=1.):
    s = int(at * SR); e = min(N, s + len(x))
    if s < N and e > s: out[s:e] += x[:e - s] * g
def sweep(f0, f1, d): f = np.linspace(f0, f1, int(d * SR)); return np.sin(2 * np.pi * np.cumsum(f) / SR)
def riser(d): x = noise(d); return norm(bp(x, 400, 6000) * np.linspace(0, 1, len(x)) ** 2)
def portal_open(): d = .6; return norm(np.concatenate([thump(1, 50), sweep(200, 900, d) * env_exp(d, .25) * .6]))
def suck(): d = .35; return norm(bp(noise(d), 300, 3000) * np.linspace(.3, 1, int(d * SR)))
def slam():
    x = thump(1.2, 55); c = crash(.6)[:len(x)]; return norm(x + np.pad(c, (0, len(x) - len(c))))
SFX = {'whoosh': lambda e: whoosh(.4), 'cut': lambda e: pop(.5) * .4, 'portalOpen': lambda e: portal_open(), 'suck': lambda e: suck(),
       'slam': lambda e: slam(), 'riser': lambda e: riser(e.get('d', 1.4)), 'pop': lambda e: pop(1), 'thud': lambda e: thump(1, 70), 'ding': lambda e: ding(1)}
for e in E['ev']:
    if e['type'] in SFX: add(SFX[e['type']](e), e['t'], .5 * e.get('v', 1))
# voz
v, sr = sf.read(os.path.join(P, 'voz', 'voz.wav'))
if v.ndim > 1: v = v.mean(1)
if sr != SR: v = resample_poly(v, SR, sr)
v = v / (np.abs(v).max() + 1e-9) * .9
voz = np.zeros(N); voz[:min(N, len(v))] = v[:N]
# música con ducking bajo la voz
mus = np.zeros(N)
if os.path.exists(os.path.join(P, 'musica.wav')):
    m, _ = sf.read(os.path.join(P, 'musica.wav')); m = m.mean(1) if m.ndim > 1 else m; mus[:min(N, len(m))] = m[:N]
env = uniform_filter1d((np.abs(voz) > .02).astype(float), int(.25 * SR))
duck = 1 - .55 * np.clip(env * 3, 0, 1)
mix = voz * 1.0 + mus * .42 * duck + out * .5
mix = limit(mix / (np.abs(mix).max() + 1e-9) * .95)
sf.write(os.path.join(P, 'mix.wav'), np.stack([mix, mix], 1), SR)
print('mix.wav', round(DUR, 1), 's')
