// pelicula.js · DUNKERQUE (2017) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'DUNKERQUE';
export const SUB = '2017';
export const GENERO = 'belica';           // ritmo: un cambio visual cada ~2.3 s
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = { acento: '#c8a24a', oscuro: '#1b2a33', claro: '#e9e4d4' };
export const PORTAL = ['#3ad0c8', '#ff4fa3', '#9b6bff'];

// FICHA DE CONTINUIDAD
const TU = { piel: '#c68f67', pelo: '#2a211c', peinado: 'corto', top: '#7b7158', pant: '#6a634d', zap: '#2a211c' };
const SOL = { piel: '#c68f67', pelo: '#2a211c', peinado: 'corto', top: '#7b7158', pant: '#6a634d', zap: '#2a211c' };
const PIL = { piel: '#d9a97e', pelo: '#2e2a26', peinado: 'corto', top: '#6b4a2e', pant: '#4a3a2a', lentes: true };
const CIV = { piel: '#d9a97e', pelo: '#6b5a3a', peinado: 'corto', top: '#3c6e91', pant: '#2a2a2a' };
const CASCO = '#4b4f52', LATON = '#b08d57';

const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const casco = (x, y, s = 1) => { shape(ell(x, y, 54 * s, 38 * s, 24), { fill: CASCO }); shape(rect(x - 62 * s, y + 18 * s, 124 * s, 12 * s), { fill: CASCO }); };
const reloj = (x, y, r, t) => {
  shape(ell(x, y, r, r, 36), { fill: LATON });
  shape(ell(x, y, r * .78, r * .78, 36), { fill: '#e9e4d4' });
  shape(rect(x - 8, y - r - 40, 16, 40), { fill: LATON });
  const a = t * 1.5;
  stroke([[x, y], [x + Math.cos(a) * r * .6, y + Math.sin(a) * r * .6]], 8);
  stroke([[x, y], [x, y - r * .45]], 10);
};
const olas = (t, y0, c1, c2, n = 5) => {
  fillOnly(rect(-400, y0, W + 800, 1400), c1, { boil: 0 });
  for (let k = 0; k < n; k++) {
    const y = y0 + 80 + k * 110;
    fillOnly(spline([[-200, y], [200, y - 30 + Math.sin(t * 2 + k) * 14], [600, y + 20], [1000, y - 24 + Math.cos(t * 2 + k) * 14], [1300, y], [1300, y + 80], [-200, y + 80]]), c2, { boil: .4 });
  }
};
const barco = (x, y, s, c = '#5a5f66') => {
  shape([[x - 200 * s, y], [x + 200 * s, y], [x + 150 * s, y + 70 * s], [x - 150 * s, y + 70 * s]], { fill: c });
  shape(rect(x - 70 * s, y - 80 * s, 140 * s, 80 * s), { fill: '#7a8088' });
  shape(rect(x + 20 * s, y - 150 * s, 30 * s, 70 * s), { fill: '#3a3f44' });
};
const fila = (t, n, y, s) => { for (let c = 0; c < n; c++) casco(120 + c * (880 / (n - 1)), y + (c % 2) * 14, s); };
const pajaro = (t, x, y) => stroke([[x - 40, y], [x, y - 20 + Math.sin(t * 8) * 12], [x + 40, y]], 6);
const enemigo = (x, y, s = 1) => { fillOnly(spline([[x - 60 * s, y], [x - 50 * s, y - 160 * s], [x, y - 200 * s], [x + 50 * s, y - 160 * s], [x + 60 * s, y]]), '#5a5f66', { boil: .3 }); };

const playa = (t, u) => {
  cielo(['#9fb0b8', '#c3cdd0', '#e9e4d4'], -400, 1000);
  olas(t, 900, '#5d7f8a', '#7c9ea8', 2);
  fillOnly(rect(-400, 1280, W + 800, 900), '#d8c08a', { boil: 0 });
  enemigo(900, 1300, .7);
  persona({ t, x: 540, y: 1750, s: 1.15, ...TU, look: [0, 0], boca: { sm: .1 }, brazos: 'abajo' });
  casco(540, 1180, 1.1);
  pajaro(t, 200 + u * 300, 300);
};
const filaEsc = (t, u) => {
  cielo(['#9fb0b8', '#c3cdd0', '#e9e4d4'], -400, 1000);
  olas(t, 800, '#5d7f8a', '#7c9ea8', 2);
  fillOnly(rect(-400, 1100, W + 800, 1000), '#d8c08a', { boil: 0 });
  fila(t, 6, 1220, .8); fila(t, 7, 1380, 1);
  persona({ t, x: 540, y: 1800, s: 1.1, ...TU, face: -1, look: [0, -.3], boca: {} });
  pajaro(t, 800 - u * 300, 260);
};
const orilla = (t, u) => {
  cielo(['#9fb0b8', '#c3cdd0', '#e9e4d4'], -400, 900);
  olas(t, 700, '#5d7f8a', '#7c9ea8', 4);
  barco(250, 780, .6); barco(780, 740, .5);
  fillOnly(spline([[-200, 1500], [300, 1400 + Math.sin(t * 2) * 8], [800, 1420], [1300, 1380], [1300, 2000], [-200, 2000]]), '#d8c08a', { boil: .3 });
  fillOnly(rect(-400, 1650, W + 800, 500), '#a89a78', { boil: 0 });
  persona({ t, x: 540 + 0 * u, y: 1800, s: 1.1, ...TU, look: [0, -.4], boca: { o: .2 } });
};
const muelle = (t, u) => {
  cielo(['#b9a98a', '#d8c9a6', '#e9e4d4'], -400, 900);
  olas(t, 900, '#5d7f8a', '#7c9ea8', 4);
  for (let k = 0; k < 6; k++) fillOnly(rect(80 + k * 190, 1000, 36, 500), '#6b4a2e', { boil: 0 });
  shape(rect(-100, 1180, 1300, 120), { fill: '#c9a574' });
  for (let k = 0; k < 8; k++) stroke([[40 + k * 150, 1180], [40 + k * 150, 1300]], 4);
  persona({ t, x: 540, y: 1330, s: .8, ...TU, look: [0, .3], boca: {} });
  casco(700, 1290, .7);
  fila(t, 3, 1000, .7);
};
const relojEsc = (t, u) => {
  fondo('#1b2a33');
  fillOnly(rect(-400, 1400, W + 800, 700), '#c9a574', { boil: 0 });
  reloj(540, 900, 260 + u * 30, t);
  text('1', 540, 1500, { font: '800 90px "Baloo 2"', fill: '#c8a24a' });
};
const mar = (t, u) => {
  cielo(['#7fa0b0', '#a9c2cc', '#e9e4d4'], -400, 700);
  olas(t, 650, '#4f7a8a', '#6c98a8', 7);
  const by = 1250 + Math.sin(t * 3) * 14;
  shape([[160, by], [920, by], [820, by + 150], [260, by + 150]], { fill: '#8a6a4a' });
  shape(rect(520, by - 50, 140, 50), { fill: '#6b4a2e' });
  persona({ t, x: 600, y: by + 40, s: .55, ...CIV, look: [-1, 0], boca: {}, brazos: 'adelante' });
  shape(ell(600, by - 190, 78, 18, 20), { fill: '#d8c08a' });
  persona({ t, x: 240, y: 1650 + Math.sin(t * 4) * 8, s: .6, ...TU, look: [1, -.2], boca: { o: .3 }, brazos: 'adelante' });
};
const cielo2 = (t, u) => {
  cielo(['#7fa0b0', '#a9c2cc', '#e9e4d4'], -400, 1800);
  for (let k = 0; k < 3; k++) fillOnly(ell(200 + k * 380 + u * 60, 500 + k * 200, 150, 50, 20), '#f4f1e6', { boil: .3 });
  shape([[120, 1100], [960, 1100], [960, 1900], [120, 1900]], { fill: '#2e2a26' });
  shape(rr(220, 1000, 640, 700, 40), { fill: '#6b5a44' });
  persona({ t, x: 540, y: 1800, s: 1.1, ...PIL, look: [0, -.3], boca: {} });
  shape(ell(540, 1330, 90, 90, 24), { fill: '#2e2a26' });
};
const caza = (t, u) => {
  cielo(['#7fa0b0', '#a9c2cc', '#e9e4d4'], -400, 1800);
  const x = 100 + u * 800;
  shape([[x - 160, 700], [x + 160, 700], [x + 200, 740], [x - 160, 760]], { fill: '#4b4f52' });
  shape([[x - 20, 700], [x + 60, 560], [x + 80, 700]], { fill: '#5a5f66' });
  shape([[x - 60, 740], [x + 70, 840], [x + 20, 740]], { fill: '#5a5f66' });
  fillOnly(ell(300, 1300, 200, 60, 20), '#f4f1e6', { boil: .3 });
  fillOnly(ell(800, 1500, 220, 70, 20), '#f4f1e6', { boil: .3 });
};
const bombardeo = (t, u) => {
  cielo(['#4a4a4a', '#7a7468', '#b9a98a'], -400, 1200);
  fillOnly(rect(-400, 1300, W + 800, 800), '#d8c08a', { boil: 0 });
  for (let k = 0; k < 3; k++) fillOnly(ell(200 + k * 340, 1250 - ((t * 200 + k * 80) % 300), 120 + k * 20, 100, 24), '#3a3a3a', { boil: .5 });
  shape(rect(100 + (t * 40) % 800, 100, 30, 120), { fill: '#2e2a26' });
  casco(300, 1700, 1);
  persona({ t, x: 600, y: 1750, s: 1.0, ...TU, look: [.3, -.5], boca: { o: .5 }, ceja: .6, brazos: 'abajo' });
};
const reaccion = (t, u) => {
  fondo('#2a2f33');
  persona({ t, x: 540, y: 1850, s: 1.9, ...TU, look: [0, -.4], boca: { o: .7 }, ceja: .8, temblor: 1 });
};
const marFinal = (t, u) => {
  cielo(['#9fb0b8', '#c3cdd0', '#e9e4d4'], -400, 800);
  olas(t, 700, '#5d7f8a', '#7c9ea8', 6);
  barco(820, 760, .4);
  persona({ t, x: 540, y: 1600, s: 1.1, ...TU, look: [.5, -.2], boca: { sm: .1 }, brazos: 'abajo' });
};
export const ESCENAS = { playa, filaEsc, orilla, muelle, relojEsc, mar, cielo2, caza, bombardeo, reaccion, marFinal };

export const PLANOS = [
  { frase: 3, escena: 'playa', cam: [540, 1300, 1.0, 1.12], wipe: true, musica: 'tema', tag: ['PLAYA DEL NORTE DE FRANCIA · 1940', 'soldado atrapado'] },
  { frase: 4, escena: 'filaEsc', cam: [540, 1300, 1.0, 1.15], musica: 'tension' },
  { frase: 5, escena: 'orilla', cam: [540, 1100, 1.0, 1.15], musica: 'tension' },
  { frase: 6, escena: 'filaEsc', cam: [540, 1400, 1.1, 1.25], temblor: 0.5, musica: 'tension' },
  { frase: 7, escena: 'relojEsc', cam: [540, 1000, 1.0, 1.2], musica: 'tension', sfx: [['tick', 0]] },
  { frase: 8, escena: 'muelle', cam: [540, 1200, 1.0, 1.15], wipe: true, musica: 'tension', tag: ['EL MUELLE · UNA SEMANA', 'una semana de espera'] },
  { frase: 9, escena: 'mar', cam: [540, 1200, 1.0, 1.15], wipe: true, musica: 'tension', tag: ['EL MAR · UN DÍA', 'bote propio'] },
  { frase: 10, escena: 'cielo2', cam: [540, 1400, 1.0, 1.15], wipe: true, musica: 'tension', tag: ['EL CIELO · UNA HORA', 'cuida el cielo'] },
  { frase: 11, escena: 'caza', cam: [540, 800, 1.0, 1.1], musica: 'tension' },
  { frase: 12, escena: 'playa', cam: [540, 1300, 1.1, 1.0], wipe: true, musica: 'tension' },
  { frase: 13, escena: 'bombardeo', cam: [540, 1400, 1.0, 1.15], temblor: 1, musica: 'panico', sfx: [['boom', 0]] },
  { frase: 14, escena: 'reaccion', cam: [540, 1300, 1.0, 1.1], musica: 'panico' },
  { frase: 15, escena: 'muelle', cam: [540, 1200, 1.1, 1.0], musica: 'tension' },
  { frase: 16, escena: 'orilla', cam: [540, 1300, 1.0, 1.15], musica: 'tension' },
  { frase: 17, escena: 'filaEsc', cam: [540, 1300, 1.0, 1.15], musica: 'tension' },
  { frase: 18, escena: 'marFinal', cam: [540, 1200, 1.0, 1.2], musica: 'silencio' },
  { frase: 19, escena: 'marFinal', cam: [540, 1200, 1.2, 1.3], temblor: 0.5, musica: 'silencio' }
];
