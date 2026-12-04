// motor.js — motor genérico de video-pelicula en estilo Sci-Fi Sitcom Toon (lemo-opuscar). No editar por película:
// cada película define pelicula.js (escenas, planos, paleta, título) y la voz deja voz/tiempos.json.
import { clamp, lerp, seg, ss, back, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, reset, getM, setM } from './toon.js';
import { sala } from './gente.js';
import * as PEL from './pelicula.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const FR = await J('voz/tiempos.json');
const fr = n => FR[n - 1];
const DUR = +(FR[FR.length - 1].fin + 1.0).toFixed(3);
const PAL = PEL.PALETA, ACENTO = PAL.acento, PORTAL = PEL.PORTAL || ['#7cf0ff', '#2a9df4', '#e9fbff'];
const q = t => Math.floor(t * 12 + 1e-6) / 12;   // personajes en dos (12 fps)
window.q = q;

// —— línea de tiempo: sala inicial → planos de la historia → sala final
const nCierre = FR.findIndex(x => x.texto.toLowerCase().startsWith('se trata de')) + 1;
const tCierre = fr(nCierre).inicio, tTitulo = fr(nCierre).palabras[0].inicio;
const PL = PEL.PLANOS.map((p, i) => ({ ...p, t0: p.t ?? fr(p.frase).inicio }));
PL.forEach((p, i) => { p.t1 = i + 1 < PL.length ? PL[i + 1].t0 : tCierre; });
const tHistoria = PL[0].t0;
const ESC = n => PEL.ESCENAS[n] || (() => fillOnly(rect(0, 0, W, H), '#333', { boil: 0 }));

// —— cámara
function cam(cx, cy, z, shake = 0, t = 0) {
  reset(); translate(W / 2, H / 2);
  if (shake) { const f = Math.floor(t * 24); translate((hash(f) - .5) * shake * 2, (hash(f + 77) - .5) * shake * 2); }
  scale(z); translate(-cx, -cy);
}
// —— remolino del portal (transición entre lugares o tiempos): cubre el cuadro en tc
function remolino(t, tc, half = .2) {
  const u = 1 - Math.abs(t - tc) / half; if (u <= 0) return;
  reset(); translate(W / 2, H / 2); rotate(t * 7);
  const R = 1500 * ss(u);
  fillOnly(ell(0, 0, R, R, 60), PORTAL[1], { boil: .5 });
  for (let k = 0; k < 6; k++) {
    const a = [], b = [];
    for (let j = 0; j <= 24; j++) { const v = j / 24, r = R * (1 - v), ang = k / 6 * TAU + v * 4; a.push([Math.cos(ang) * r, Math.sin(ang) * r]); b.push([Math.cos(ang + .5) * r, Math.sin(ang + .5) * r]); }
    fillOnly([...a, ...b.reverse()], k % 2 ? PORTAL[0] : PORTAL[2], { boil: .4 });
  }
  shape(ell(0, 0, R * .2, R * .2, 24), { fill: '#ffffff' });
}

// —— subtítulos del estilo (narrador), abajo pero sobre la zona de la app. ESTILO §0 (ref06): bloques cortos y
// esenciales de 2 a 4 palabras (máx. ~18 caracteres), cortados en la puntuación y sin palabra huérfana; la palabra
// clave (número, o una de PEL.CLAVES) va en una pastilla del color de acento, como máximo una cada 3 s.
const SUB_MAX = 18, SUB_PAL = 4, CLAVE_CADA = 3;
const norm = p => p.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ]/g, '');
const NUMS = new Set(['dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'quince', 'veinte',
  'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa', 'cien', 'cientos', 'mil', 'miles', 'millon', 'millones']);
const CLAVES = new Set((PEL.CLAVES || []).map(norm));
// palabras que no cierran un bloque (artículos, preposiciones, conjunciones): pasan al bloque siguiente
const DEBIL = new Set(['y', 'e', 'o', 'u', 'ni', 'de', 'del', 'a', 'al', 'en', 'con', 'por', 'para', 'sin', 'sobre', 'entre', 'hasta',
  'desde', 'que', 'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'lo', 'le', 'les', 'se', 'me', 'te', 'nos', 'mi', 'mis', 'tu',
  'tus', 'su', 'sus', 'es', 'muy', 'mas', 'pero', 'si', 'no', 'cuando', 'como', 'donde', 'porque']);
const SUBS = [];
for (const F of FR) {
  const P = F.palabras; let cur = [];
  P.forEach((w, i) => {
    cur.push(w);
    const nx = P[i + 1], largo = cur.map(x => x.p).join(' ').length, cabe = nx && largo + 1 + nx.p.length <= SUB_MAX;
    const pausa = /[,;:…]$/.test(w.p);
    let corta = !nx || pausa || cur.length >= SUB_PAL || (cur.length >= 2 && !cabe);
    if (corta && nx && P.length - 1 - i === 1 && cur.length < SUB_PAL && largo + 1 + nx.p.length <= SUB_MAX + 5) corta = false;
    if (!corta) return;
    const lleva = [], firma = () => /^(imagina que|se trata de)$/.test(cur.map(x => norm(x.p)).join(' '));
    if (nx && !pausa) while (cur.length > 2 && !firma() && DEBIL.has(norm(cur[cur.length - 1].p))) lleva.unshift(cur.pop());
    const ws = cur.map(x => x.p), sig = lleva[0] || nx;
    SUBS.push({ t0: cur[0].inicio, t1: sig ? sig.inicio : F.fin + .25, w: ws, text: ws.join(' ') });
    cur = lleva;
  });
}
SUBS.forEach((s, i) => { const nx = SUBS[i + 1]; if (nx && s.t1 > nx.t0) s.t1 = nx.t0; s.t1 = Math.max(s.t1, s.t0 + .6); });
let tClave = -99;
for (const s of SUBS) {
  s.k = s.w.findIndex(p => { const n = norm(p); return CLAVES.has(n) || NUMS.has(n) || /\d/.test(n); });
  if (s.k >= 0 && s.t0 - tClave < CLAVE_CADA) s.k = -1;
  if (s.k >= 0) tClave = s.t0;
}
function subs(t) {
  const s = SUBS.find(x => t >= x.t0 && t < x.t1); if (!s) return;
  const pop_ = back(seg(t, s.t0, s.t0 + .12), 2), y = 1300, FT = '800 52px "Baloo 2"', pad = 16;
  g.setTransform(1, 0, 0, 1, 0, 0); g.font = FT;
  const esp = g.measureText(' ').width, an = s.w.map((p, i) => g.measureText(p).width + (i === s.k ? pad * 2 : 0));
  const tw = an.reduce((a, b) => a + b, 0) + esp * (an.length - 1);
  reset(); push(); translate(W / 2, y); scale(pop_);
  shape(rr(-tw / 2 - 20, -96, 190, 40, 14), { fill: ACENTO, lw: 5 });
  text('NARRADOR', -tw / 2 + 75, -76, { font: '800 24px "Baloo 2"', fill: '#fff' });
  let x = -tw / 2;
  s.w.forEach((p, i) => {
    if (i === s.k) shape(rr(x, -36, an[i], 72, 18), { fill: ACENTO, lw: 5 });
    text(p, x + an[i] / 2, 0, { font: FT, fill: '#fff', outlineW: 12 });
    x += an[i] + esp;
  });
  pop();
}
// —— etiqueta de terminal (cabecera de lugar/tiempo o dato), escrita letra a letra, arriba a la izquierda
function etiqueta(t, p) {
  if (!p.tag) return; const a = p.t0 + .25, b = p.t1 - .1; if (t < a || t >= b) return;
  const [cod, desc] = p.tag, n = Math.floor((t - a) * 30), full = `${cod}`, d2 = desc || '';
  reset(); g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = PAL.oscuro || '#14202a'; g.fillRect(70, 300, 620, d2 ? 104 : 62);
  g.fillStyle = ACENTO; g.fillRect(70, 300, 10, d2 ? 104 : 62);
  g.font = '400 44px VT323'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillStyle = ACENTO; g.fillText(full.slice(0, n), 96, 308);
  if (d2) { g.font = '400 36px VT323'; g.fillStyle = '#f4ead2'; g.fillText(d2.slice(0, Math.max(0, n - full.length)), 96, 356); }
}
// —— título (estilo: letras gruesas con sombra dura, entran a 12 fps en un golpe musical)
function titulo(t) {
  if (t < tTitulo) return;
  const u = seg(q(t), tTitulo, tTitulo + .25), s = u < 1 ? back(u, 2.4) : 1;
  reset(); translate(W / 2, 520); scale(s); rotate(-.04);
  const L = PEL.TITULO.split('\n'); const sz = L.some(l => l.length > 11) ? 96 : 120;
  L.forEach((l, i) => {
    text(l, 10, 10 + i * sz * 1.05, { font: `400 ${sz}px Bungee`, fill: PAL.oscuro || '#14202a', outlineW: 20, outlineCol: INK });
    text(l, 0, i * sz * 1.05, { font: `400 ${sz}px Bungee`, fill: PAL.claro || '#fff3d6', outlineW: 20, outlineCol: INK });
  });
  text(PEL.SUB, 0, L.length * sz * 1.05 + 10, { font: '400 54px VT323', fill: ACENTO, outlineW: 8, outlineCol: INK });
}
// —— dentro de la pantalla del cine se dibuja una escena, encuadrada
const enPantalla = (nombre, t, enc = [540, 1100, .9]) => (x0, y0, w, h) => {
  const m0 = getM(); setM([1, 0, 0, 1, 0, 0]); translate(x0 + w / 2, y0 + h / 2); scale(w / W * enc[2] * 1.6); translate(-enc[0], -enc[1]); ESC(nombre)(t, .5); setM(m0);
};

function render(t) {
  frame(t);
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < tHistoria) {                       // sala inicial: la pantalla ya muestra la historia; la cámara entra
    const k = ss(seg(t, tHistoria - 1.2, tHistoria));
    reset(); translate(W / 2, 550); scale(1 + .06 * t / tHistoria + k * 2.2); translate(-W / 2, -550);
    sala(t, enPantalla(PL[0].escena, t, PL[0].encuadre), { polvo: -t * 8 });
  } else if (t < tCierre) {                  // historia
    const p = PL.find(x => t >= x.t0 && t < x.t1) || PL[PL.length - 1];
    const u = seg(t, p.t0, p.t1), [cx, cy, z0, z1] = p.cam || [540, 960, 1, 1.08];
    cam(cx, cy, lerp(z0, z1, ss(u)), p.temblor || 0, t);
    ESC(p.escena)(t, u, p);
    etiqueta(t, p);
  } else {                                   // sala final: la cámara sale de la pantalla; título en «Se trata de»
    const k = ss(seg(t, tCierre, tCierre + 1.1)), ult = PL[PL.length - 1];
    reset(); translate(W / 2, 550); scale(3.2 - 2.2 * k + .05 * seg(t, tCierre + 1.1, DUR)); translate(-W / 2, -550);
    sala(t, enPantalla(ult.escena, t, ult.encuadre), { polvo: -t * 8 });
    titulo(t);
  }
  for (const p of PL) if (p.wipe) remolino(t, p.t0);
  subs(t);
}

// —— eventos de sonido y pistas de música (events.mjs → mezcla.py / musica.py)
function events() {
  const ev = [], add = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  add('riser', Math.max(0, tHistoria - 1.4), { d: 1.4 });
  add('whoosh', tHistoria);
  for (const p of PL) { if (p.wipe) { add('portalOpen', p.t0 - .2); add('whoosh', p.t0); } else add('cut', p.t0); }
  add('suck', tCierre); add('slam', tTitulo);
  for (const p of PL) if (p.sfx) for (const [nombre, dt] of p.sfx) add(nombre, p.t0 + dt);
  // música: una pista por tramo (PL.musica), el silencio también es una pista
  const cues = [{ name: 'intro', t0: 0, t1: tHistoria }];
  for (const p of PL) { const m = p.musica || cues[cues.length - 1].name; if (m !== cues[cues.length - 1].name) cues.push({ name: m, t0: p.t0, t1: 0 }); }
  cues.push({ name: 'final', t0: tTitulo, t1: DUR });
  cues.forEach((c, i) => { c.t1 = i + 1 < cues.length ? cues[i + 1].t0 : DUR; ev.push({ type: 'cue', ...c }); });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = events(); window.SUBS = SUBS;
window.PLANOS = PL.map(p => [p.t0, p.t1, p.escena]);
for (const f of ['800 50px "Baloo 2"', '400 60px Bungee', '400 40px VT323']) await document.fonts.load(f);
render(parseFloat(new URLSearchParams(location.search).get('t') ?? '1'));
window.READY = true;
