// pelicula.js · Intocable (2011) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'Intocable';
export const SUB = '2011';
export const GENERO = 'comedia dramática';           // ritmo: un cambio visual cada ~2.3 s
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = { acento: '#e8a33d', oscuro: '#1b2a3a', claro: '#f6e7c8' };
export const PORTAL = ['#7fd6e8', '#2d6f86', '#0d1f2a'];

// —— FICHA DE CONTINUIDAD
const TU = { piel: '#f0d2b4', pelo: '#9a9ea6', peinado: 'corto', top: '#2d6f86', pant: '#3a3f4a', zap: '#2a2228' };
const CUI = { piel: '#8a5a3a', pelo: '#8a5a3a', peinado: 'rapado', top: '#7a4a2a', pant: '#8a8f99', zap: '#f4f4f4' };
const EMP = { piel: '#e8c4a0', pelo: '#2a2228', peinado: 'corto', top: '#1d1d24', pant: '#1d1d24', zap: '#15151a' };
const ASI = { piel: '#e8c4a0', pelo: '#3a2f2a', peinado: 'corto', top: '#3a3f4a', pant: '#3a3f4a', zap: '#15151a' };

const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const suelo = (y, c) => fillOnly(rect(-400, y, W + 800, 1200), c, { boil: 0 });
const ruedas = (x, y, s = 1) => {
  shape(ell(x, y, 90 * s, 90 * s, 26), { fill: '#d6dbe0' });
  fillOnly(ell(x, y, 22 * s, 22 * s, 12), '#8a929c', { boil: 0 });
  for (let k = 0; k < 6; k++) { const a = k * 1.047; stroke([[x, y], [x + Math.cos(a) * 80 * s, y + Math.sin(a) * 80 * s]], 3, '#8a929c'); }
  shape(rr(x - 150 * s, y - 220 * s, 60 * s, 180 * s, 10), { fill: '#b9c0c8' });
  shape(rr(x - 150 * s, y - 60 * s, 250 * s, 34 * s, 10), { fill: '#b9c0c8' });
};
const tu = (t, x, y, s, extra = {}) => {
  ruedas(x + 20 * s, y - 60 * s, s);
  persona({ t, x, y, s, pose: 'sentada', ...TU, look: [0, 0], boca: {}, ...extra });
  shape(rr(x - 70 * s, y - 230 * s, 190 * s, 60 * s, 8), { fill: '#e8a33d' });
};
const paraca = (x, y, s = 1) => { shape(spline([[x - 220 * s, y], [x - 120 * s, y - 120 * s], [x + 60 * s, y - 140 * s], [x + 230 * s, y - 20 * s], [x + 160 * s, y + 40 * s], [x - 160 * s, y + 50 * s]]), { fill: '#f08a2a' }); stroke([[x - 120 * s, y - 60 * s], [x + 120 * s, y - 70 * s]], 6, '#c06a1a'); };
const carpeta = (x, y, s = 1) => { shape(rr(x - 80 * s, y - 60 * s, 160 * s, 120 * s, 8), { fill: '#d9b46a' }); dot(x + 40 * s, y + 10 * s, 22 * s, '#c0392b'); stroke([[x - 50 * s, y - 30 * s], [x + 20 * s, y - 30 * s]], 5, '#8a6a30'); };
const disco = (x, y, t, r = 120) => { shape(rr(x - r * 1.5, y, r * 3, r * .5, 12), { fill: '#6a4a2a' }); shape(ell(x, y, r, r * .35, 26), { fill: '#15151a' }); fillOnly(ell(x + Math.cos(t * 6) * r * .3, y, 14, 6, 10), '#e8a33d', { boil: 0 }); fillOnly(ell(x, y, 22, 8, 12), '#e8a33d', { boil: 0 }); };

const salon = (t, u) => {
  fondo('#d8d2c4'); suelo(1500, '#9a948a');
  ventana(540, 800, 760, 760);
  for (let k = 0; k < 4; k++) fillOnly(rect(-400 + k * 300, 1500, 8, 800), '#7a746a', { boil: 0 });
  tu(t, 460, 1760, 1.15, { look: [0, 0], boca: { sm: -.1 } });
};
const mano_in = (t, u) => {
  fondo('#2d6f86');
  shape(rr(120, 1100, 840, 420, 20), { fill: '#e8a33d' });
  for (let k = 0; k < 5; k++) stroke([[120 + k * 170, 1100], [120 + k * 170, 1520]], 6, '#c0852a');
  shape(rr(380, 900, 320, 140, 50), { fill: '#f0d2b4' });
  for (let k = 0; k < 4; k++) shape(rr(400 + k * 70, 860, 50, 90, 22), { fill: '#f0d2b4' });
};
const jardin = (t, u) => {
  cielo(['#8fd0e6', '#b6e2ef', '#d9f2f6'], -400, 1100); suelo(1100, '#5aa86a');
  fillOnly(rect(-400, 1100, W + 800, 40), '#3f8a50', { boil: 0 });
  paraca(300, 1700, 1.1);
  tu(t, 760, 1750, .95, { look: [-1, 0], boca: {} });
};
const recuerdo = (t, u) => {
  cielo(['#7fb6d8', '#a8d2e8', '#d9f2f6'], -400, 1500); suelo(1500, '#5aa86a');
  paraca(540, 800 + u * 500, 1.3);
  stroke([[300, 900 + u * 500], [200, 1300], [260, 1450]], 6, '#3a2a1a');
};
const pasillo = (t, u) => {
  fondo('#e9dcc0'); suelo(1450, '#7a5a3a');
  const luz = u < .5 ? '#f5c46a' : '#9fc0d8';
  ventana(540, 700, 380, 520); fillOnly(rect(380, 480, 320, 440), luz, { boil: 0 });
  for (let k = 0; k < 3; k++) persona({ t, x: 160 + k * 380, y: 1620 - k * 20, s: .8, ...(k % 2 ? ASI : EMP), look: [0, 1], boca: {} });
  tu(t, 540, 1850, 1.25, {});
};
const dormi = (t, u) => {
  fondo('#c9b99a'); suelo(1550, '#8a6a4a');
  shape(rr(40, 1100, 620, 420, 24), { fill: '#f6e7c8' });
  shape(rr(40, 1100, 620, 120, 24), { fill: '#2d6f86' });
  persona({ t, x: 800, y: 1750, s: 1.2, ...EMP, look: [-1, 0], boca: {}, brazos: 'adelante' });
  tu(t, 640, 1750 - Math.max(0, .5 - u) * 40, .95, { look: [0, .3] });
};
const camisas = (t, u) => {
  fondo('#d9ccb0'); stroke([[60, 700], [1020, 700]], 10, '#8a8f99');
  for (let k = 0; k < 6; k++) { const cy = k === 3 ? 1000 + Math.min(1, u * 3) * 700 : 900; shape(rr(80 + k * 160, cy - 180, 120, 240, 14), { fill: ['#2d6f86', '#f6e7c8', '#e8a33d'][k % 3] }); }
  suelo(1650, '#8a6a4a');
};
const reac_tu = (t, u) => {
  fondo('#c9b99a');
  persona({ t, x: 540, y: 1900, s: 2.1, ...TU, look: [0, .2], boca: { sm: -.2 }, ceja: -.2, lid: .6 });
};
const puerta = (t, u) => {
  fondo('#e9dcc0'); suelo(1550, '#7a5a3a');
  const ab = Math.min(1, u * 2.5) * 220;
  shape(rr(180, 500, 720, 1050, 12), { fill: '#3a2a1a' });
  shape(rr(180 - ab, 500, 360, 1050, 8), { fill: '#6a4a2a' }); shape(rr(540 + ab, 500, 360, 1050, 8), { fill: '#6a4a2a' });
  persona({ t, x: 540, y: 1750 + (1 - Math.min(1, u * 1.6)) * -80, s: 1.1 * (.7 + Math.min(1, u * 1.6) * .3), ...CUI, look: [0, 0], boca: { sm: .5 }, brazos: 'adelante' });
  carpeta(660, 1560, .6);
};
const dos = (t, u) => {
  fondo('#d8d2c4'); suelo(1550, '#8a6a4a');
  tu(t, 300, 1700, .95, { look: [1, 0] });
  persona({ t, x: 780, y: 1800, s: 1.25, ...CUI, face: -1, look: [-1, 0], boca: { sm: .4 }, brazos: 'adelante' });
};
const biblio = (t, u) => {
  fondo('#6a4a2a'); suelo(1600, '#4a3220');
  for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) fillOnly(rect(20 + k * 115, 250 + r * 300, 90, 240), ['#2d6f86', '#e8a33d', '#f6e7c8', '#8a3a2a'][(k + r) % 4], { boil: .3 });
  mesa(540, 1650, 640, 220, '#3a2418');
  carpeta(540, 1540, 1);
  tu(t, 200, 1850, .8, { look: [1, .3] });
  persona({ t, x: 880, y: 1850, s: 1.05, ...CUI, face: -1, look: [-1, 0], boca: { sm: .3 } });
};
const sello = (t, u) => {
  fondo('#6a4a2a'); shape(rr(100, 800, 880, 900, 16), { fill: '#f6e7c8' });
  for (let k = 0; k < 6; k++) stroke([[170, 920 + k * 50], [700 - (k % 2) * 120, 920 + k * 50]], 5, '#b8a888');
  dot(780, 1450, 90, '#c0392b');
  stroke([[300, 1500], [420, 1420], [520, 1520], [640, 1440]], 8, '#1b2a3a');
};
const contrato = (t, u) => {
  fondo('#6a4a2a'); suelo(1650, '#4a3220'); mesa(540, 1650, 800, 220, '#3a2418');
  tu(t, 300, 1850, .95, { look: [1, .5], brazos: 'adelante' });
  persona({ t, x: 820, y: 1850, s: 1.2, ...CUI, face: -1, look: [-1, 0], boca: { sm: .7 }, ceja: .2 });
  shape(rr(400, 1500, 300, 30, 6), { fill: '#f6e7c8' });
};
const guino = (t, u) => {
  fondo('#6a4a2a');
  persona({ t, x: 540, y: 1920, s: 2.1, ...CUI, look: [0, 0], boca: { sm: .8 }, ceja: .5, lid: u > .4 ? .9 : 0 });
};
const noche = (t, u) => {
  fondo('#1b2a3a'); suelo(1550, '#2a3a4a');
  for (let k = 0; k < 7; k++) dot(100 + k * 150, 200 + (k * 97) % 400, 7, '#f6e7c8');
  fillOnly(ell(880, 360, 90, 90, 24), '#f6e7c8', { boil: .3 });
  mesa(300, 1650, 480, 240, '#3a2f2a'); disco(300, 1450, t, 110);
  persona({ t, x: 760, y: 1850, s: 1.2, ...CUI, face: -1, look: [-1, 0], boca: { sm: .8 }, brazos: 'adelante' });
  tu(t, 560, 1850, .75, { look: [1, 0], ceja: .6 });
};
const vinilo = (t, u) => {
  fondo('#1b2a3a'); disco(540, 1100, t, 380);
};
const cama = (t, u) => {
  fondo('#1b2a3a'); suelo(1600, '#2a3a4a');
  shape(rr(60, 1250, 700, 360, 24), { fill: '#2d6f86' }); shape(rr(60, 1230, 220, 150, 40), { fill: '#f6e7c8' });
  persona({ t, x: 400, y: 1380, s: .75, ...TU, look: [1, 0], boca: {} });
  const ab = Math.min(1, u * 2) * 120;
  shape(rr(820, 600, 200, 1000, 8), { fill: '#3a2a1a' }); shape([[820, 600], [820 + ab * 1.6, 650], [820 + ab * 1.6, 1550], [820, 1600]], { fill: '#f5d890' });
};
const amanecer = (t, u) => {
  cielo(['#f0a06a', '#f6c98a', '#fbe6b8'], -400, 1150); suelo(1150, '#6aa86a');
  paraca(260, 1600 + Math.sin(t * 2) * 10, 1.0);
  tu(t, 700, 1750, 1.0, { look: [-1, 0], boca: { sm: .2 } });
};
const manoi = (t, u) => {
  fondo('#f6e7c8');
  shape(rr(120, 1200, 840, 400, 20), { fill: '#e8a33d' });
  const d = Math.sin(t * 4) * 18 * Math.min(1, u * 2);
  shape(rr(380, 1000, 320, 140, 50), { fill: '#f0d2b4' });
  for (let k = 0; k < 4; k++) shape(rr(400 + k * 70, 950 - (k % 2 ? d : -d) * .0 - Math.abs(d) * (k % 2 + .5), 50, 90, 22), { fill: '#f0d2b4' });
};
const lado = (t, u) => {
  cielo(['#f0a06a', '#f6c98a', '#fbe6b8'], -400, 1150); suelo(1150, '#6aa86a');
  persona({ t, x: 540, y: 1900, s: 1.9, ...CUI, look: [-1, 0], boca: { sm: .5 } });
};
const baile = (t, u) => {
  fondo('#1b2a3a'); suelo(1600, '#2a3a4a'); disco(220, 1500, t, 90);
  const b = Math.sin(t * 9);
  persona({ t, x: 700 + b * 30, y: 1850, s: 1.25, ...CUI, look: [0, 0], boca: { o: .5 }, brazos: 'arriba', temblor: .6 });
  tu(t, 360, 1850, .8, { look: [1, 0], boca: { sm: .9 }, ceja: .4 });
};
const sonrisa = (t, u) => {
  fondo('#2a3a4a');
  persona({ t, x: 540, y: 1900, s: 2.1, ...TU, look: [0, 0], boca: { sm: 1 }, ceja: .5, lid: .5 });
};
const sombra = (t, u) => {
  fondo('#2a3a4a'); suelo(1600, '#1b2a3a');
  persona({ t, x: 300, y: 1850, s: 1.1, ...CUI, look: [1, 0], boca: {}, ceja: -.3 });
  tu(t, 760, 1850, .9, { look: [-1, 0] });
  carpeta(540, 1500, .7);
};
const duda = (t, u) => {
  fondo('#1b2a3a');
  for (let k = 0; k < 3; k++) text('?', 220 + k * 320, 900 + Math.sin(t * 5 + k) * 20, 360, '#e8a33d');
  tu(t, 540, 1900, 1.2, { look: [0, .3], ceja: -.3 });
};
export const ESCENAS = { salon, mano_in, jardin, recuerdo, pasillo, dormi, camisas, reac_tu, puerta, dos, biblio, sello, contrato, guino, noche, vinilo, cama, amanecer, manoi, lado, baile, sonrisa, sombra, duda };

// —— PLANOS
export const PLANOS = [
  { t: 10.2, escena: 'salon', cam: [460,1500,1.0,1.25], musica: 'tension', tag: ['SALÓN DE MÁRMOL · AHORA', 'sin movilidad desde el cuello'] },
  { t: 11.9, escena: 'jardin', cam: [540,1500,1.0,1.15], wipe: true, musica: 'tension', tag: ['JARDÍN · PASADO RECIENTE', 'el accidente'] },
  { t: 13.2, escena: 'recuerdo', cam: [540,1100,1.0,1.2], wipe: true, musica: 'tension' },
  { t: 14.4, escena: 'pasillo', cam: [540,1300,1.0,1.15], wipe: true, musica: 'calma', tag: ['MANSIÓN · CADA DÍA', 'tres empleados por turno'] },
  { t: 18.16, escena: 'dormi', cam: [640,1500,1.0,1.2], wipe: true, musica: 'tension', tag: ['DORMITORIO · MAÑANA', 'rutina sin conversación'] },
  { t: 19.86, escena: 'camisas', cam: [540,1100,1.0,1.15], musica: 'tension' },
  { t: 21.46, escena: 'reac_tu', cam: [540,1500,1.0,1.2], musica: 'tension', temblor: .5 },
  { t: 23.14, escena: 'puerta', cam: [540,1400,1.0,1.2], wipe: true, musica: 'tema', tag: ['PUERTA · UN DÍA', 'candidato sin experiencia'] },
  { t: 25.54, escena: 'dos', cam: [540,1450,1.0,1.15], musica: 'tema' },
  { t: 27.66, escena: 'biblio', cam: [540,1450,1.0,1.15], wipe: true, musica: 'tension', tag: ['BIBLIOTECA · AHORA', 'busca firma, no empleo'] },
  { t: 29.61, escena: 'sello', cam: [540,1200,1.0,1.25], musica: 'tension' },
  { t: 32.35, escena: 'contrato', cam: [540,1500,1.0,1.15], musica: 'panico', tag: ['CONTRATO', 'un sí que cambia dos vidas'] },
  { t: 34.75, escena: 'guino', cam: [540,1500,1.0,1.25], musica: 'panico', temblor: .6 },
  { t: 36.59, escena: 'noche', cam: [540,1500,1.0,1.15], wipe: true, musica: 'calma', tag: ['HABITACIÓN · NOCHE', 'se burla de tu silla'] },
  { t: 39.09, escena: 'vinilo', cam: [540,1100,1.0,1.25], musica: 'calma' },
  { t: 41.15, escena: 'cama', cam: [540,1350,1.0,1.2], musica: 'silencio' },
  { t: 46.16, escena: 'amanecer', cam: [540,1500,1.0,1.15], wipe: true, musica: 'silencio' },
  { t: 49.44, escena: 'manoi', cam: [540,1200,1.0,1.3], musica: 'calma' },
  { t: 51.84, escena: 'baile', cam: [540,1500,1.0,1.1], musica: 'calma' },
  { t: 54.34, escena: 'sonrisa', cam: [540,1500,1.0,1.2], musica: 'calma' },
  { t: 59.26, escena: 'sombra', cam: [540,1500,1.0,1.15], musica: 'tension', tag: ['EL PASADO · AHORA', 'lo persigue'] },
  { t: 64.35, escena: 'duda', cam: [540,1500,1.0,1.2], musica: 'panico', temblor: 1 }
];
