# Timeline: the single source of truth -> cues.js (page), subs.json (srt), timeline.json (mix)
# usage: python make_cues.py   (reads lines.json, voices/dur.json, voices/words.json)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
BPM = 84; BEAT = 60 / BPM; DUR = 66.0
VO = {'l01': .8, 'l02': 5.0, 'l03': 9.3, 'l04': 15.8, 'l05': 18.9, 'l06': 23.0, 'l07': 25.3, 'l08': 28.8,
      'l09': 35.75, 'l10': 38.9, 'l11': 43.5, 'l12': 47.3, 'l13': 51.7, 'l14': 56.0}
SPLIT = {'l03': 'autobús,'}   # long line -> two subtitle cues, split after this word
lines = {l['id']: l for l in json.load(open('lines.json'))}
dur = json.load(open('voices/dur.json')); words = json.load(open('voices/words.json'))
ids = sorted(VO)
for a, b in zip(ids, ids[1:]):
    assert VO[a] + dur[a] < VO[b] - .2, f'voice overlap {a}->{b}'
subs = []
for i, k in enumerate(ids):
    t0 = VO[k]; nxt = VO[ids[i + 1]] if i + 1 < len(ids) else DUR
    t1 = min(nxt - .05, max(t0 + dur[k] + .6, t0 + 1.8))
    txt = lines[k]['sub']
    if k in SPLIT:
        w = next(x for x in words[k] if x[0] == SPLIT[k]); cut = t0 + w[2] + .05
        i0 = txt.index(SPLIT[k]) + len(SPLIT[k])
        subs += [{'t0': round(t0, 3), 't1': round(cut, 3), 'text': txt[:i0].strip()},
                 {'t0': round(cut, 3), 't1': round(t1, 3), 'text': txt[i0:].strip()}]
    else:
        subs.append({'t0': round(t0, 3), 't1': round(t1, 3), 'text': txt})
for s in subs:
    assert s['t1'] - s['t0'] >= 1.8 - 1e-6, s
TL = {'dur': DUR, 'bpm': BPM, 'beat': BEAT, 'vo': [{'id': k, 't': VO[k], 'd': dur[k]} for k in ids], 'subs': subs,
      'silence': [33.2, 35.7]}
json.dump(TL, open('timeline.json', 'w'), ensure_ascii=False, indent=1)
json.dump(subs, open('subs.json', 'w'), ensure_ascii=False, indent=1)
open('cues.js', 'w').write('window.TL = ' + json.dumps(TL, ensure_ascii=False) + ';\n')
print('subs', len(subs), 'last voice ends', round(VO['l14'] + dur['l14'], 2), 'dur', DUR)
