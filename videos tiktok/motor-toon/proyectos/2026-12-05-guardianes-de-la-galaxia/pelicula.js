// pelicula.js · GUARDIANES DE LA GALAXIA (2014) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'GUARDIANES\nDE LA GALAXIA';
export const SUB = '2014';
export const GENERO = 'ciencia ficción';           // ritmo: un cambio visual cada ~2.3 s
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = { acento: '#F5A623', oscuro: '#1B1433', claro: '#F4EFE6' };
export const PORTAL = ['#7B3FE4', '#2EC4B6', '#F5A623'];

// FICHA DE CONTINUIDAD
const TU = { piel: '#e8b88c', pelo: '#6B4A2B', peinado: 'corto', top: '#8A5A2B', pant: '#1B1433', zap: '#2a2228' };
const CAZA = { piel: '#2A2A3A', pelo: '#2A2A3A', peinado: 'corto', top: '#2A2A3A', pant: '#2A2A3A', zap: '#1a1a24' };
const VIL = { piel: '#4A4A5A', pelo: '#2B6CB0', peinado: 'corto', top: '#22222c', pant: '#22222c', zap: '#4A4A5A' };
const GUE = { piel: '#3FA34D', pelo: '#15151a', peinado: 'corto', top: '#3A1F4D', pant: '#3A1F4D', zap: '#1a1a24' };
const GIG = { piel: '#6B4A2B', pelo: '#3E8E41', peinado: 'corto', top: '#6B4A2B', pant: '#5a3d22', zap: '#4a3018' };
const MAP = { piel: '#8A8F99', pelo: '#4a4d55', peinado: 'corto', top: '#4E6B3A', pant: '#4a4d55', zap: '#2a2a30', lentes: true };

const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const esfera = (x, y, r, t, anillo = '#F4EFE6') => {
  const p = 1 + Math.sin(t * 6) * .06;
  shape(ell(x, y, r * p, r * p, 28), { fill: '#7B3FE4' });
  fillOnly(ell(x - r * .3, y - r * .3, r * .28, r * .22, 14), '#b48cf5', { boil: .3 });
  stroke([[x - r * 1.3, y + r * .1], [x, y + r * .5], [x + r * 1.3, y + r * .1]], 8, anillo);
};
const cinta = (x, y, s = 1) => { shape(rr(x - 60 * s, y - 40 * s, 120 * s, 80 * s, 10), { fill: '#F5A623' }); shape(ell(x - 24 * s, y, 14 * s, 14 * s, 14), { fill: '#F4EFE6' }); shape(ell(x + 24 * s, y, 14 * s, 14 * s, 14), { fill: '#F4EFE6' }); };
const estrellas = (t, n = 14) => { for (let k = 0; k < n; k++) dot((k * 211) % 1000 + 40, (k * 137) % 900 + 60 + Math.sin(t * 3 + k) * 6, 6 + (k % 3) * 2, '#F4EFE6'); };
const rejas = (x0 = 40, n = 7, y0 = 300, y1 = 1500) => { for (let k = 0; k < n; k++) fillOnly(rect(x0 + k * 150, y0, 30, y1 - y0), '#5A6B7B', { boil: .3 }); fillOnly(rect(0, y0, W, 30), '#5A6B7B', { boil: 0 }); };

const mercado = (t, u) => {
  cielo(['#e9a15a', '#f0b878', '#f6cf98'], -400, 1000);
  fillOnly(ell(800, 600, 130, 130, 24), '#f7e2b0', { boil: .3 });
  fillOnly(rect(-400, 1000, W + 800, 1200), '#c0703a', { boil: 0 });
  fillOnly(rect(-400, 1000, W + 800, 40), '#8f4f26', { boil: 0 });
  mesa(540, 1500, 560, 260, '#8A5A2B');
  shape(ell(430, 1480, 50, 36, 16), { fill: '#3FA34D' }); shape(rect(560, 1450, 90, 40), { fill: '#5A6B7B' });
  persona({ t, x: 540, y: 1470 - 0, s: 1.0, ...TU, look: [.4, 0], boca: { sm: .3 }, brazos: 'adelante' });
  const cx = 130 + Math.sin(t * 2) * 10;
  persona({ t, x: cx, y: 1800, s: .9, piel: '#7ac0a0', pelo: '#2EC4B6', peinado: 'corto', top: '#7B3FE4', pant: '#3a2a5a', look: [1, 0], boca: { o: .3 }, ceja: .5 });
  stroke([[cx - 20, 1330], [cx - 50, 1250 + Math.sin(t * 8) * 8]], 6); dot(cx - 50, 1250 + Math.sin(t * 8) * 8, 10, '#F5A623');
  stroke([[cx + 20, 1330], [cx + 50, 1250 + Math.cos(t * 8) * 8]], 6); dot(cx + 50, 1250 + Math.cos(t * 8) * 8, 10, '#F5A623');
};
const taller = (t, u) => {
  fondo('#3a2a4d');
  fillOnly(rect(-400, 1500, W + 800, 800), '#241a33', { boil: 0 });
  lampara(180, 1500, 560, 1);
  for (let k = 0; k < 4; k++) fillOnly(rect(620 + k * 90, 700 + (k % 2) * 60, 70, 200), ['#F5A623', '#2EC4B6', '#7B3FE4', '#F4EFE6'][k], { boil: .3 });
  silla(540, 1600, 1.2, '#8A5A2B');
  persona({ t, x: 540, y: 1600, s: 1.1, pose: 'sentada', ...TU, look: [0, .6], boca: { sm: .1 }, brazos: 'adelante' });
  const dy = Math.max(0, (u - .5)) * 600;
  cinta(660, 1300 + dy, 1);
};
const cueva = (t, u) => {
  fondo('#1B1433');
  for (let k = 0; k < 7; k++) shape([[k * 170 - 40, 1700], [k * 170 + 40, 700 + (k % 3) * 160], [k * 170 + 120, 1700]], { fill: ['#2EC4B6', '#7B3FE4', '#5aa8d8'][k % 3] });
  fillOnly(rect(-400, 1650, W + 800, 600), '#2a2050', { boil: 0 });
  persona({ t, x: 400, y: 1750, s: 1.1, ...TU, look: [.6, -.3], boca: { o: .4 }, ceja: .5, brazos: 'adelante' });
  esfera(640, 1250 - u * 40, 70 + u * 20, t);
  for (let k = 0; k < 8; k++) { const a = k * .8 + t * 4; stroke([[640 + Math.cos(a) * 110, 1250 + Math.sin(a) * 110], [640 + Math.cos(a) * 170, 1250 + Math.sin(a) * 170]], 6, '#F4EFE6'); }
};
const flash = (t, u) => { fondo('#F4EFE6'); esfera(540, 1100, 140, t); };
const mano = (t, u) => {
  fondo('#2EC4B6');
  persona({ t, x: 540, y: 1850, s: 1.6, ...TU, look: [0, -.4], boca: { sm: .6 }, ceja: .3 });
  esfera(540, 1380, 100, t);
};
const pasillo = (t, u) => {
  fondo('#1B1433');
  shape([[0, 400], [540, 800], [1080, 400], [1080, 1900], [540, 1300], [0, 1900]], { fill: '#2b2250' });
  for (let k = 0; k < 6; k++) fillOnly(rect(80 + k * 170, 500 + Math.sin(k) * 40, 90, 300), ['#5A6B7B', '#F5A623'][k % 2], { boil: .3 });
  fillOnly(rect(-400, 1500, W + 800, 700), '#3a2f66', { boil: 0 });
  persona({ t, x: 540, y: 1000, s: .55, ...CAZA, look: [0, 1], boca: {} });
  shape(rr(500, 850, 80, 22, 8), { fill: '#5A6B7B' });
  persona({ t, x: 540, y: 1850 + Math.sin(t * 16) * 6, s: 1.05, ...TU, look: [0, -.3], boca: { o: .5 }, ceja: .6, brazos: 'adelante' });
};
const villano = (t, u) => {
  fondo('#22224a');
  shape([[0, 1900], [300, 600], [780, 600], [1080, 1900]], { fill: '#2b2b5a' });
  persona({ t, x: 540, y: 1850, s: 1.7, ...VIL, look: [0, 1], boca: { sm: .2 }, ceja: .7, brazos: 'adelante' });
  shape(ell(540, 790, 110, 100, 26), { fill: 'rgba(43,108,176,.55)' });
  stroke([[430, 790], [650, 790]], 8, '#F4EFE6');
  estrellas(t, 8);
};
const perseguido = (t, u) => {
  cielo(['#1B1433', '#2d2260', '#4a3a8a'], -400, 1400);
  estrellas(t);
  fillOnly(rect(-400, 1400, W + 800, 800), '#3a2f66', { boil: 0 });
  const x = 200 + u * 500;
  persona({ t, x, y: 1700 + Math.sin(t * 16) * 8, s: 1.0, ...TU, look: [1, 0], boca: { o: .6 }, ceja: .6, brazos: 'adelante' });
  persona({ t, x: x - 330 + Math.sin(t * 2) * 12, y: 1700, s: 1.15, ...CAZA, look: [1, 0], boca: {} });
};
const rastro = (t, u) => {
  fondo('#5A6B7B');
  persona({ t, x: 540, y: 1900, s: 2.0, ...CAZA, look: [0, 0], boca: {}, temblor: 1 });
  shape(rr(400, 780, 280, 70, 30), { fill: '#0b0b12' });
};
const lab = (t, u) => {
  fondo('#17304a');
  fillOnly(rect(-400, 1500, W + 800, 700), '#0f2236', { boil: 0 });
  mesa(540, 1560, 640, 260, '#5A6B7B');
  esfera(540, 1330, 90, t, '#2EC4B6');
  shape(rr(120, 400, 840, 560, 24), { fill: '#0b1522' });
  const r = 120 * Math.max(.05, 1 - u);
  shape(ell(540, 680, r, r, 28), { fill: '#3FA34D' });
  stroke([[160, 920], [920, 920]], 6, '#2EC4B6');
};
const planeta = (t, u) => {
  fondo('#0b1522');
  const r = 260 * Math.max(.1, 1 - u * .85);
  shape(ell(540, 900, r, r, 30), { fill: '#3FA34D' });
  fillOnly(ell(480, 840, r * .4, r * .25, 16), '#6bd079', { boil: .3 });
  esfera(540, 1500, 70, t, '#2EC4B6');
  estrellas(t, 10);
};
const prision = (t, u) => {
  fondo('#1B1433');
  fillOnly(rect(-400, 1500, W + 800, 700), '#2b2250', { boil: 0 });
  persona({ t, x: 540, y: 1750, s: 1.1, ...TU, look: [.3, -.2], boca: { sm: .1 }, brazos: 'abajo' });
  rejas();
};
const guerrera = (t, u) => {
  fondo('#2a1a40'); fillOnly(rect(-400, 1500, W + 800, 700), '#1B1433', { boil: 0 });
  persona({ t, x: 540, y: 1820, s: 1.3, ...GUE, look: [0, 0], boca: {}, ceja: .5, brazos: 'cruzados' });
  stroke([[760, 1500], [830, 1000 + Math.sin(t * 3) * 10]], 10, '#C0C8D0');
  rejas(40, 7, 200, 1500);
};
const gigante = (t, u) => {
  fondo('#2a1a40'); fillOnly(rect(-400, 1500, W + 800, 700), '#1B1433', { boil: 0 });
  persona({ t, x: 540, y: 1780, s: 1.5, pose: 'sentada', ...GIG, look: [0, .2], boca: { o: .3 + Math.abs(Math.sin(t * 3)) * .3 }, ceja: .2 });
  for (let k = 0; k < 4; k++) shape(spline([[430 + k * 60, 780], [440 + k * 60, 690 + (k % 2) * 30], [470 + k * 60, 780]]), { fill: '#3E8E41' });
  rejas(40, 7, 200, 1500);
};
const mapache = (t, u) => {
  fondo('#2a1a40'); fillOnly(rect(-400, 1500, W + 800, 700), '#1B1433', { boil: 0 });
  const g = Math.sin(t * 14) * 14;
  persona({ t, x: 540, y: 1800, s: 1.0, ...MAP, look: [0, 0], boca: { o: .6 }, ceja: .9, brazos: 'adelante' });
  shape(spline([[700, 1700], [820, 1650], [880, 1550], [800, 1480]]), { fill: '#4a4d55' });
  fillOnly(rect(850 + g, 300, 30, 1200), '#5A6B7B', { boil: .3 });
  rejas(40, 5, 200, 1500);
};
const patio = (t, u) => {
  cielo(['#2d2260', '#4a3a8a', '#6a52b0'], -400, 1100);
  fillOnly(rect(-400, 1100, W + 800, 1100), '#5A6B7B', { boil: 0 });
  fillOnly(ell(540, 1600, 440, 130, 30), '#4a5a68', { boil: 0 });
  persona({ t, x: 540, y: 1650, s: .75, ...TU, look: [.5, 0], boca: {} });
  persona({ t, x: 180, y: 1620, s: .8, ...GUE, look: [1, 0], boca: {}, brazos: 'cruzados' });
  persona({ t, x: 900, y: 1620, s: .85, ...GIG, face: -1, look: [1, 0], boca: {} });
  persona({ t, x: 330, y: 1840, s: .6, ...MAP, look: [1, -.2], boca: { o: .3 } });
  persona({ t, x: 760, y: 1840, s: .7, ...VIL, face: -1, look: [1, 0], boca: {} });
};
const mirada = (t, u) => {
  fondo('#2d2260');
  persona({ t, x: 400, y: 1900, s: 2.0, ...GUE, look: [1, 0], boca: { sm: .1 }, ceja: .5 + Math.sin(t * 3) * .1 });
  fillOnly(ell(820, 1500, 120, 40, 20), '#F5A623', { boil: .3 });
};
const mano2 = (t, u) => {
  fondo('#2d2260');
  persona({ t, x: 280, y: 1850, s: 1.4, ...GUE, look: [1, 0], boca: { sm: .2 }, brazos: 'adelante' });
  persona({ t, x: 800, y: 1850, s: 1.4, ...TU, face: -1, look: [1, 0], boca: { o: .3 }, ceja: .5, brazos: 'adelante' });
};
const muro = (t, u) => {
  fondo('#F5A623');
  for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28; stroke([[540 + Math.cos(a) * 160 * (1 + u), 900 + Math.sin(a) * 160 * (1 + u)], [540 + Math.cos(a) * 520 * (1 + u), 900 + Math.sin(a) * 520 * (1 + u)]], 24, '#1B1433'); }
  shape(ell(540, 900, 180 * (1 + u * 2), 180 * (1 + u * 2), 28), { fill: '#F4EFE6' });
};
const salida = (t, u) => {
  cielo(['#F5A623', '#f7bd5a', '#f9d58f'], -400, 1500);
  for (let k = 0; k < 6; k++) fillOnly(rect(80 + k * 170 + Math.sin(t * 3 + k) * 30, 300 + ((t * 300 + k * 200) % 900), 30, 400), '#5A6B7B', { boil: .3 });
  persona({ t, x: 540, y: 1750, s: 1.2, ...TU, look: [0, -.5], boca: { o: .5 }, brazos: 'arriba' });
  esfera(540, 1050 + Math.sin(t * 5) * 10, 80, t);
};
const reaccion = (t, u) => {
  fondo('#3a2a4d');
  persona({ t, x: 540, y: 1850, s: 1.9, ...TU, look: [0, -.4], boca: { o: .7 }, ceja: .8, temblor: 1 });
};
export const ESCENAS = { mercado, taller, cueva, flash, mano, pasillo, villano, perseguido, rastro, lab, planeta, prision, guerrera, gigante, mapache, patio, mirada, mano2, muro, salida, reaccion };

export const PLANOS = [
  { frase: 3, escena: 'mercado', cam: [540, 1300, 1.0, 1.15], wipe: true, musica: 'tema', tag: ['PLANETA ÁRIDO · AHORA', 'vendedor de botines'] },
  { frase: 4, escena: 'taller', cam: [540, 1300, 1.0, 1.15], wipe: true, musica: 'calma' },
  { frase: 5, escena: 'taller', cam: [660, 1300, 1.2, 1.4], musica: 'calma', tag: ['EL TALLER · SIEMPRE', 'una cinta vieja'] },
  { frase: 6, escena: 'cueva', cam: [540, 1300, 1.0, 1.2], wipe: true, musica: 'silencio', tag: ['CUEVA DE CRISTAL · UN DÍA', 'robo'] },
  { frase: 7, escena: 'flash', cam: [540, 1100, 1.0, 1.1], musica: 'silencio', temblor: .5 },
  { frase: 8, escena: 'pasillo', cam: [540, 1300, 1.0, 1.15], wipe: true, musica: 'tension', tag: ['PASILLO DE NAVES · AHORA', 'te persiguen'] },
  { frase: 9, escena: 'villano', cam: [540, 1000, 1.0, 1.2], musica: 'tension' },
  { frase: 10, escena: 'perseguido', cam: [540, 1500, 1.0, 1.15], musica: 'tension', temblor: .5 },
  { frase: 11, escena: 'rastro', cam: [540, 1100, 1.0, 1.25], temblor: 1, musica: 'tension', sfx: [['boom', 0]] },
  { frase: 12, escena: 'lab', cam: [540, 1100, 1.0, 1.15], wipe: true, musica: 'panico', tag: ['LABORATORIO · AHORA', 'poder para borrar'] },
  { frase: 13, escena: 'planeta', cam: [540, 1000, 1.0, 1.2], musica: 'panico', temblor: 1 },
  { frase: 14, escena: 'prision', cam: [540, 1300, 1.0, 1.12], wipe: true, musica: 'tension', tag: ['PRISIÓN · AHORA', 'criminales'] },
  { frase: 15, escena: 'guerrera', cam: [540, 1300, 1.0, 1.15], musica: 'tension', tag: ['GUERRERA · COMPAÑERA DE CELDA', 'espada corta'] },
  { frase: 16, escena: 'gigante', cam: [540, 1300, 1.0, 1.15], musica: 'tension', tag: ['GIGANTE · COMPAÑERO', 'ojos ámbar'] },
  { frase: 17, escena: 'mapache', cam: [540, 1300, 1.0, 1.15], musica: 'tension', tag: ['MAPACHE · COMPAÑERO', 'gafas de ingeniero'], temblor: .5 },
  { frase: 18, escena: 'patio', cam: [540, 1500, 1.0, 1.15], wipe: true, musica: 'tension' },
  { frase: 19, escena: 'mano2', cam: [540, 1400, 1.0, 1.15], musica: 'tension' },
  { frase: 20, escena: 'muro', cam: [540, 900, 1.0, 1.2], musica: 'panico', temblor: 1, sfx: [['boom', 0]], tag: ['PRISIÓN ABIERTA · AHORA', 'la prisión explota'] }
];
