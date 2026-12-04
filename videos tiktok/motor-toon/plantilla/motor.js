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

// —— LETRAS ARRIBA (ESTILO §0: ref06 + ref07). Cada bloque es una idea corta en dos líneas: arriba, las palabras que
//    la preparan (serif blanca, cada una aparece cuando la voz la dice); abajo, el remate en grande (serif cursiva en
//    color). Bloques de hasta 6 palabras (~30 caracteres), cortados en la puntuación o justo después de una CLAVE.
const BL_MAX = 30, BL_PAL = 6, REM_MAX = 18, Y1 = 300, Y2 = 408, ALERTA = '#ff5a4e';
const norm = p => p.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ]/g, '');
const CLAVES = new Set((PEL.CLAVES || []).map(norm));
// palabras que no cierran un bloque (artículos, preposiciones, conjunciones): pasan al bloque siguiente
const DEBIL = new Set(['y', 'e', 'o', 'u', 'ni', 'de', 'del', 'a', 'al', 'en', 'con', 'por', 'para', 'sin', 'sobre', 'entre', 'hasta',
  'desde', 'que', 'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'lo', 'le', 'les', 'se', 'me', 'te', 'nos', 'mi', 'mis', 'tu',
  'tus', 'su', 'sus', 'es', 'muy', 'mas', 'pero', 'si', 'no', 'cuando', 'como', 'donde', 'porque']);
const CONJ = new Set(['y', 'e', 'o', 'u', 'ni', 'pero', 'que']);
// palabras que acompañan al remate (determinantes y cuantificadores): «otro lado», «cada día», «más bonita»
const DET = new Set(['otro', 'otra', 'otros', 'otras', 'algo', 'ese', 'esa', 'esos', 'esas', 'este', 'esta', 'estos', 'estas', 'cada',
  'mas', 'menos', 'todo', 'toda', 'todos', 'todas', 'mucho', 'mucha', 'muchos', 'muchas', 'poco', 'poca', 'tan', 'tanto', 'tanta']);
const SUBS = [];
for (const F of FR) {
  const P = F.palabras; let cur = [];
  P.forEach((w, i) => {
    cur.push(w);
    const nx = P[i + 1], largo = cur.map(x => x.p).join(' ').length, cabe = nx && largo + 1 + nx.p.length <= BL_MAX;
    const pausa = /[,;:…]$/.test(w.p), clave = CLAVES.has(norm(w.p));
    let corta = !nx || pausa || clave || cur.length >= BL_PAL || (cur.length >= 2 && !cabe);
    if (corta && nx && !clave && P.length - 1 - i === 1 && cur.length < BL_PAL && largo + 1 + nx.p.length <= BL_MAX + 6) corta = false;
    if (!corta) return;
    const lleva = [], firma = () => /^(imagina que|se trata de)$/.test(cur.map(x => norm(x.p)).join(' '));
    if (nx && !pausa && !clave) while (cur.length > 2 && !firma() && DEBIL.has(norm(cur[cur.length - 1].p))) lleva.unshift(cur.pop());
    const sig = lleva[0] || nx;
    SUBS.push({ F, ws: cur.slice(), t0: cur[0].inicio, t1: sig ? sig.inicio : F.fin + .3 });
    cur = lleva;
  });
}
SUBS.forEach((s, i) => {
  const nx = SUBS[i + 1]; if (nx && s.t1 > nx.t0) s.t1 = nx.t0; s.t1 = Math.max(s.t1, s.t0 + .6);
  // remate: la última palabra con sus artículos, preposiciones y determinantes (máx. 3 palabras, ~18 caracteres)
  const n = s.ws.length; let k = n - 1;
  if (DEBIL.has(norm(s.ws[k].p)) && !/[,;:….?!]$/.test(s.ws[k].p)) k = n;   // «Imagina que», «Se trata de»: sin remate
  else while (k > 0 && n - k < 3) {
    const p = s.ws[k - 1].p, m = norm(p);
    if (/[,;:….?!]$/.test(p) || s.ws.slice(k - 1).map(x => x.p).join(' ').length > REM_MAX || !(DEBIL.has(m) || DET.has(m))) break;
    k--;
  }
  while (k < n - 1 && CONJ.has(norm(s.ws[k].p))) k++;
  s.k = k; s.text = s.ws.map(x => x.p).join(' ');
  const p = PL.find(x => s.t0 >= x.t0 && s.t0 < x.t1);
  s.col = p && /tension|panico/.test(p.musica || '') ? ALERTA : ACENTO;
});
if (SUBS.length) SUBS[0].t0 = 0;                                          // firma: texto ya visible en el primer fotograma
function letra(str, x, y, font, fill, ow, a, sc = 1) {
  g.save(); g.setTransform(sc, 0, 0, sc, x, y); g.globalAlpha = a;
  g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 14; g.shadowOffsetY = 4;
  g.lineWidth = ow; g.strokeStyle = INK; g.strokeText(str, 0, 0);
  g.shadowColor = 'transparent'; g.fillStyle = fill; g.fillText(str, 0, 0); g.restore();
}
function subs(t) {
  const s = SUBS.find(x => t >= x.t0 && t < x.t1); if (!s || s.F === fr(nCierre)) return;   // en «Se trata de…» manda la tarjeta del título
  const sal = 1 - seg(t, s.t1 - .12, s.t1), lead = s.ws.slice(0, s.k), rem = s.ws.slice(s.k);
  const F1 = '500 50px "Playfair Display"';
  g.setTransform(1, 0, 0, 1, 0, 0); g.font = F1;
  const esp = g.measureText(' ').width, an = lead.map(w => g.measureText(w.p).width);
  let x = W / 2 - (an.reduce((a, b) => a + b, 0) + esp * Math.max(0, an.length - 1)) / 2;
  lead.forEach((w, i) => {
    const a = (s === SUBS[0] ? 1 : ss(seg(t, w.inicio - .05, w.inicio + .15))) * sal;
    if (a > 0) letra(w.p, x + an[i] / 2, Y1 + 12 * (1 - a), F1, '#ffffff', 7, a);
    x += an[i] + esp;
  });
  if (!rem.length) return;
  const a = ss(seg(t, rem[0].inicio - .05, rem[0].inicio + .18)) * sal; if (a <= 0) return;
  const txt = rem.map(w => w.p).join(' ');
  let sz = 104; g.setTransform(1, 0, 0, 1, 0, 0); g.font = `italic 600 ${sz}px "Playfair Display"`;
  const tw = g.measureText(txt).width; if (tw > 960) sz = Math.floor(sz * 960 / tw);
  letra(txt, W / 2, lead.length ? Y2 : (Y1 + Y2) / 2, `italic 600 ${sz}px "Playfair Display"`, s.col, 10, a, 1 + .08 * (1 - a));
}
// —— IMÁGENES DE LA PELÍCULA (ESTILO §0, ref07): las entrega el usuario; van como foto con borde blanco y contorno de
//    tinta, entran deslizando en la palabra exacta y se acercan despacio. PEL.IMAGENES = [{ archivo, frase | t, dt, dur, y, w, rot }]
const carga = async src => { const im = new Image(); im.src = src; try { await im.decode(); return im; } catch (e) { return null; } };
const FOTOS = (await Promise.all((PEL.IMAGENES || []).map(async (m, i) => {
  const im = await carga(m.archivo); if (!im) return null;
  const t0 = (m.t ?? fr(m.frase).inicio) + (m.dt || 0);
  return { ...m, im, t0, t1: t0 + (m.dur || 3), rot: m.rot ?? (i % 2 ? 2.5 : -2.5) };
}))).filter(Boolean);
const POSTER = PEL.POSTER ? await carga(PEL.POSTER) : null;
function foto(im, cx, cy, w, h, rot, sc, zoomIn, alpha = 1) {
  reset(); push(); translate(cx, cy); rotate(rot * Math.PI / 180); scale(sc);
  const b = 18;
  fillOnly(rect(-w / 2 - b + 16, -h / 2 - b + 16, w + 2 * b, h + 2 * b), 'rgba(27,20,34,.35)', { boil: 0, alpha });
  shape(rect(-w / 2 - b, -h / 2 - b, w + 2 * b, h + 2 * b), { fill: '#fbf7ef', lw: 6, alpha });
  const m = getM(); g.save(); g.setTransform(m[0], m[1], m[2], m[3], m[4], m[5]); g.globalAlpha = alpha;
  g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.clip();
  const k = Math.max(w / im.width, h / im.height) * zoomIn;
  g.drawImage(im, -im.width * k / 2, -im.height * k / 2, im.width * k, im.height * k);
  g.restore(); pop();
}
function fotos(t) {
  for (const f of FOTOS) {
    if (t < f.t0 || t >= f.t1) continue;
    const e = back(seg(t, f.t0, f.t0 + .35), 1.6), o = ss(seg(t, f.t1 - .25, f.t1));
    const r = f.im.width / f.im.height, w0 = f.w || (r >= 1 ? 760 : 420), w = Math.min(w0, 600 * r), h = w / r;
    foto(f.im, 540 + 900 * (1 - e) - 700 * o, f.y || 760, w, h, f.rot + 8 * (1 - e), 1, 1 + .06 * seg(t, f.t0, f.t1), 1 - o);
  }
}
const enPoster = (x0, y0, w, h) => {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#120a10'; g.fillRect(x0, y0, w, h);
  const kf = Math.max(w / POSTER.width, h / POSTER.height) * 1.1;            // fondo: el mismo póster, difuminado
  g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); g.filter = 'blur(18px) brightness(.75)';
  g.drawImage(POSTER, x0 + w / 2 - POSTER.width * kf / 2, y0 + h / 2 - POSTER.height * kf / 2, POSTER.width * kf, POSTER.height * kf); g.restore();
  const k = Math.min(w / POSTER.width, h / POSTER.height) * .64;            // abajo en la pantalla: arriba van las letras
  g.drawImage(POSTER, x0 + w / 2 - POSTER.width * k / 2, y0 + h * .66 - POSTER.height * k / 2, POSTER.width * k, POSTER.height * k); g.restore();
};
// —— etiqueta de terminal (cabecera de lugar/tiempo o dato), escrita letra a letra, arriba a la izquierda
function etiqueta(t, p) {
  if (!p.tag) return; const a = p.t0 + .25, b = p.t1 - .1; if (t < a || t >= b) return;
  const [cod, desc] = p.tag, n = Math.floor((t - a) * 30), full = `${cod}`, d2 = desc || '';
  reset(); g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = PAL.oscuro || '#14202a'; g.fillRect(70, 500, 620, d2 ? 104 : 62);   // bajo las letras de arriba
  g.fillStyle = ACENTO; g.fillRect(70, 500, 10, d2 ? 104 : 62);
  g.font = '400 44px VT323'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillStyle = ACENTO; g.fillText(full.slice(0, n), 96, 508);
  if (d2) { g.font = '400 36px VT323'; g.fillStyle = '#f4ead2'; g.fillText(d2.slice(0, Math.max(0, n - full.length)), 96, 556); }
}
// —— título (estilo: letras gruesas con sombra dura, entran a 12 fps en un golpe musical)
function titulo(t) {
  if (t < tTitulo) return;
  const u = seg(q(t), tTitulo, tTitulo + .25), s = u < 1 ? back(u, 2.4) : 1;
  reset(); translate(W / 2, POSTER ? 1010 : 520); scale(s); rotate(-.04);   // con póster, el título baja bajo la pantalla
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
    sala(t, POSTER && t >= tTitulo ? enPoster : enPantalla(ult.escena, t, ult.encuadre), { polvo: -t * 8 });
    titulo(t);
  }
  fotos(t);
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
window.render = render; window.DUR = DUR; window.EV = events(); window.SUBS = SUBS.map(s => ({ t0: s.t0, t1: s.t1, text: s.text, k: s.k }));
window.FOTOS = FOTOS.map(f => [f.t0, f.t1, f.archivo]);
window.PLANOS = PL.map(p => [p.t0, p.t1, p.escena]);
for (const f of ['800 50px "Baloo 2"', '400 60px Bungee', '400 40px VT323', '500 50px "Playfair Display"', 'italic 600 100px "Playfair Display"']) await document.fonts.load(f);
render(parseFloat(new URLSearchParams(location.search).get('t') ?? '1'));
window.READY = true;
