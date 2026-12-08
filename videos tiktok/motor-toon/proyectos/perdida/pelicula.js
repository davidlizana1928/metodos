// pelicula.js · PERDIDA (2014) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'PERDIDA';
export const SUB = '2014';
export const GENERO = 'suspenso';           // ritmo: un cambio visual cada ~1.8 s
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = { acento: '#c0392b', oscuro: '#1a1822', claro: '#efe6d8' };
export const PORTAL = ['#2a9d8f', '#e9c46a', '#5b3a6e'];

// —— FICHA DE CONTINUIDAD
const TU = { piel: '#f2d2b0', pelo: '#6a4a32', peinado: 'corto', top: '#8ecae6', pant: '#55595c', zap: '#2a2228' };
const POL = { piel: '#e8c4a0', pelo: '#2a2228', peinado: 'corto', top: '#1d3557', pant: '#1d3557', zap: '#15151a' };
const PER = { piel: '#f0d0b0', pelo: '#3a2a22', peinado: 'corto', top: '#c0392b', pant: '#c0392b', zap: '#15151a' };
const V1 = { piel: '#d8a880', pelo: '#2a2228', peinado: 'corto', top: '#e76f51', pant: '#4a4f5a', zap: '#2a2228' };
const V2 = { piel: '#f2c9a0', pelo: '#8a5a3a', peinado: 'corto', top: '#2a9d8f', pant: '#4a4f5a', zap: '#2a2228' };
const V3 = { piel: '#8a5a3a', pelo: '#15151a', peinado: 'corto', top: '#e9c46a', pant: '#4a4f5a', zap: '#2a2228' };

const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const suelo = (y, c) => fillOnly(rect(-400, y, W + 800, 1200), c, { boil: 0 });
const vidrio = (x, y, s = 1) => {
  shape(rr(x - 230 * s, y - 280 * s, 460 * s, 560 * s, 10), { fill: '#6a5a4a' });
  shape(rr(x - 190 * s, y - 240 * s, 380 * s, 480 * s, 6), { fill: '#a9c9d6' });
  shape([[x - 190 * s, y - 240 * s], [x + 20 * s, y - 240 * s], [x - 60 * s, y - 20 * s]], { fill: '#1a1822' });
  shape([[x + 190 * s, y + 240 * s], [x + 40 * s, y + 240 * s], [x + 120 * s, y + 40 * s]], { fill: '#1a1822' });
  stroke([[x - 60 * s, y - 20 * s], [x + 60 * s, y + 90 * s], [x + 20 * s, y + 240 * s]], 6, '#efe6d8');
};
const reloj = (x, y, r, t) => {
  shape(ell(x, y, r, r, 30), { fill: '#efe6d8' });
  stroke([[x, y], [x, y - r * .5]], 8, '#1a1822'); stroke([[x, y], [x + r * .55, y]], 8, '#1a1822');
  const a = t * 4; stroke([[x, y], [x + Math.cos(a) * r * .85, y + Math.sin(a) * r * .85]], 5, '#c0392b');
  dot(x, y, 12, '#1a1822');
};
const diario = (x, y, s = 1) => {
  shape(rr(x - 200 * s, y - 140 * s, 400 * s, 280 * s, 14), { fill: '#c0392b' });
  stroke([[x + 120 * s, y - 140 * s], [x + 120 * s, y + 200 * s]], 10 * s, '#efe6d8');
  stroke([[x - 140 * s, y - 60 * s], [x + 60 * s, y - 60 * s]], 5, '#7a1a10');
};

const living = (t, u) => {
  fondo('#d9cfbf'); suelo(1500, '#8a7a68');
  ventana(800, 800, 420, 520);
  shape(rr(180, 1560, 420, 120, 14), { fill: '#6a4a32' }); // mesa volcada
  stroke([[200, 1700], [160, 1780]], 10, '#3a2a22');
  persona({ t, x: 560, y: 1850, ...TU, look: [-1, .2], boca: {}, ceja: -.3 });
};
const ventrota = (t, u) => { fondo('#d9cfbf'); vidrio(540, 1000 + u * -20, 1.5); };
const mancha = (t, u) => {
  fondo('#8a7a68');
  shape(spline([[200, 1000], [420, 800], [700, 860], [880, 1100], [700, 1320], [380, 1300]]), { fill: '#3a1a1a' });
  dot(560, 1100, 70, '#2a1010'); dot(820, 1400, 30, '#3a1a1a');
};
const jardin = (t, u) => {
  cielo(['#9fb8c8', '#bcd0da', '#d9e4ea'], -400, 1100); suelo(1100, '#5a7a58');
  persona({ t, x: 380, y: 1800, ...TU, look: [-.5, 0], boca: { o: .3 }, brazos: 'arriba' });
  persona({ t, x: 800, y: 1820, ...POL, face: -1, look: [-1, 0], boca: {} });
};
const tele = (t, u) => {
  fondo('#2a2630'); shape(rr(100, 600, 880, 640, 30), { fill: '#15151a' });
  fillOnly(rect(150, 650, 780, 470, ), '#3a4a5a', { boil: 0 });
  fillOnly(rect(150, 1070, 780, 70), '#c0392b', { boil: 0 });
  shape(rr(170, 670, 200, 240, 12), { fill: '#efe6d8' });
  persona({ t, x: 270, y: 905, s: .35, ...TU, look: [0, 0], boca: {} });
  stroke([[430, 740], [880, 740]], 10, '#efe6d8'); stroke([[430, 810], [800, 810]], 10, '#efe6d8');
};
const perio = (t, u) => {
  fondo('#c9c0b0'); suelo(1550, '#6a6458');
  persona({ t, x: 480, y: 1850, s: 1.2, ...PER, look: [0, 0], boca: { o: .5 }, brazos: 'adelante' });
  shape(rr(660, 1120 + Math.sin(t * 6) * 10, 80, 300, 30), { fill: '#15151a' });
  dot(700, 1100, 70, '#15151a');
};
const vecinos = (t, u) => {
  fondo('#b8aa98'); suelo(1550, '#6a5a48');
  persona({ t, x: 200, y: 1800, s: 1.05, ...V1, look: [1, 0], boca: {} });
  persona({ t, x: 540, y: 1820, s: 1.05, ...V2, look: [-1, 0], boca: {} });
  persona({ t, x: 880, y: 1800, s: 1.05, ...V3, face: -1, look: [-1, 0], boca: {} });
};
const entrev = (t, u) => {
  fondo('#3a3644'); suelo(1600, '#26222e');
  silla(300, 1700, 1.2, '#55595c');
  persona({ t, x: 320, y: 1800, s: 1.0, pose: 'sentada', ...TU, look: [1, 0], boca: {}, ceja: -.3 });
  persona({ t, x: 820, y: 1850, s: 1.1, ...PER, face: -1, look: [-1, 0], boca: { o: .4 }, brazos: 'adelante' });
};
const reac = (t, u) => {
  fondo('#2a2630');
  persona({ t, x: 540, y: 1900, s: 2.1, ...TU, look: [0, .2], boca: { sm: -.3 }, ceja: -.4, lid: .1 });
};
const interrog = (t, u) => {
  fondo('#3a4a44'); suelo(1600, '#26322e');
  lampara(540, 300, 400, 1);
  mesa(540, 1650, 700, 220, '#6a4a32');
  persona({ t, x: 260, y: 1850, s: .95, ...TU, look: [1, 0], boca: {}, ceja: -.2 });
  persona({ t, x: 840, y: 1850, s: 1.1, ...POL, face: -1, look: [-1, 0], boca: {} });
};
const vaso = (t, u) => {
  fondo('#3a4a44'); shape(rr(100, 1300, 880, 300, 16), { fill: '#6a4a32' });
  shape(rr(400, 800, 240, 400, 20), { fill: '#a9c9d6' });
  shape(rr(340, 1000, 360, 140, 60), { fill: '#f2d2b0' });
};
const policia = (t, u) => {
  fondo('#3a4a44');
  persona({ t, x: 540, y: 1900, s: 2.0, ...POL, look: [0, 0], boca: {}, ceja: .1 });
};
const techo = (t, u) => {
  fondo('#3a4a44'); lampara(540, 200, 500, 1);
  persona({ t, x: 540, y: 1900, s: 2.0, ...TU, look: [0, -1], boca: { o: .2 } });
};
const libreta = (t, u) => { fondo('#5a4a3a'); shape(rr(60, 1000, 960, 500, 20), { fill: '#8a6a4a' }); diario(540, 1150, 1.5); };
const abrir = (t, u) => {
  fondo('#2a2630'); persona({ t, x: 540, y: 1900, s: 1.6, ...TU, look: [0, .8], boca: {}, brazos: 'adelante' });
  diario(540, 1500, .9 + u * .2);
};
const pagina = (t, u) => {
  fondo('#2a2630'); shape(rr(120, 600, 840, 1000, 12), { fill: '#efe6d8' });
  for (let k = 0; k < 7; k++) stroke([[200, 760 + k * 100], [880 - (k % 3) * 120, 760 + k * 100]], 9, '#1a1822');
};
const lectura = (t, u) => {
  fondo('#14121a'); persona({ t, x: 540, y: 1900, s: 1.8, ...TU, look: [0, .9], boca: {}, ceja: -.2 });
  fillOnly(rect(0, 0, W, H), 'rgba(20,18,26,.35)', { boil: 0 });
};
const pared = (t, u) => {
  fondo('#6a5a48'); suelo(1650, '#3a3028');
  const f = [[200, 700], [520, 640], [860, 720], [320, 1050], [700, 1020]];
  f.forEach(([x, y], k) => { shape(rr(x - 90, y - 110, 180, 220, 6), { fill: '#efe6d8' }); dot(x, y - 20, 40, '#4a4f5a'); });
  for (let k = 0; k < f.length - 1; k++) stroke([[f[k][0], f[k][1]], [f[k + 1][0], f[k + 1][1]]], 5, '#c0392b');
  persona({ t, x: 540, y: 1900, s: 1.2, ...TU, face: 1, look: [0, -.5], boca: {} });
};
const hilo = (t, u) => {
  fondo('#6a5a48'); shape(rr(300, 700, 480, 560, 6), { fill: '#efe6d8' }); dot(540, 900, 110, '#4a4f5a');
  stroke([[540, 1000], [540 + (u * 300), 1700]], 10 - u * 4, '#c0392b');
};
const detras = (t, u) => {
  fondo('#6a5a48'); suelo(1650, '#3a3028');
  persona({ t, x: 300, y: 1850, s: 1.25, ...TU, look: [1, 0], boca: {}, ceja: -.3 });
  persona({ t, x: 700, y: 1700, s: .8, ...V1, face: -1, look: [-1, 0], boca: {} });
  persona({ t, x: 880, y: 1700, s: .8, ...V3, face: -1, look: [-1, 0], boca: {} });
};
const relojg = (t, u) => { fondo('#3a3644'); reloj(540, 1000, 330, t); };
const vidrio2 = (t, u) => { fondo('#3a3644'); vidrio(540, 1000, 1.6); stroke([[300, 800], [520, 1000], [380, 1300]], 7, '#efe6d8'); };
const puerta = (t, u) => {
  fondo('#3a3644'); suelo(1600, '#26222e');
  shape(rr(260, 500, 560, 1100, 10), { fill: '#6a4a32' });
  if (u > .5) shape([[260, 500], [330, 540], [330, 1560], [260, 1600]], { fill: '#e9c46a' });
  dot(740, 1050, 20, '#e9c46a');
  persona({ t, x: 540, y: 1900, s: 1.2, ...TU, look: [0, -1], boca: {} });
};
export const ESCENAS = { living, ventrota, mancha, jardin, tele, perio, vecinos, entrev, reac, interrog, vaso, policia, techo, libreta, abrir, pagina, lectura, pared, hilo, detras, relojg, vidrio2, puerta };

export const PLANOS = [
  { t: 5.19, escena: 'living', cam: [540,1300,1.0,1.2], musica: 'tema', tag: ['SALA · ANIVERSARIO', 'quinto año de casados'] },
  { t: 7.2, escena: 'ventrota', cam: [540,1000,1.0,1.25], musica: 'tension' },
  { t: 8.68, escena: 'mancha', cam: [540,1100,1.0,1.2], musica: 'tension' },
  { t: 10.0, escena: 'reac', cam: [540,1500,1.0,1.2], musica: 'tension', temblor: .4 },
  { t: 11.49, escena: 'jardin', cam: [540,1400,1.0,1.2], wipe: true, musica: 'panico', tag: ['CALLE · DÍA 1', 'llamada a la policía'] },
  { t: 13.2, escena: 'tele', cam: [540,950,1.0,1.25], musica: 'panico' },
  { t: 14.9, escena: 'perio', cam: [540,1400,1.0,1.2], musica: 'panico' },
  { t: 16.4, escena: 'reac', cam: [540,1500,1.0,1.25], musica: 'panico', temblor: .6 },
  { t: 17.53, escena: 'entrev', cam: [540,1450,1.0,1.2], wipe: true, musica: 'tension', tag: ['ENTREVISTAS · DÍA 3', 'cada palabra cuenta'] },
  { t: 19.2, escena: 'perio', cam: [700,1300,1.1,1.3], musica: 'tension' },
  { t: 21.0, escena: 'reac', cam: [540,1500,1.1,1.3], musica: 'tension', temblor: .5 },
  { t: 21.45, escena: 'vecinos', cam: [540,1450,1.0,1.2], musica: 'tension' },
  { t: 23.2, escena: 'detras', cam: [540,1450,1.0,1.15], musica: 'tension' },
  { t: 24.88, escena: 'techo', cam: [540,1500,1.0,1.2], musica: 'tension' },
  { t: 26.4, escena: 'reac', cam: [540,1500,1.0,1.3], musica: 'tension' },
  { t: 27.79, escena: 'interrog', cam: [540,1400,1.0,1.2], wipe: true, musica: 'tension', tag: ['COMISARÍA · NOCHE', 'investigador con una sospecha'] },
  { t: 29.4, escena: 'vaso', cam: [540,1100,1.0,1.25], musica: 'tension' },
  { t: 31.0, escena: 'policia', cam: [540,1500,1.0,1.25], musica: 'tension' },
  { t: 33.2, escena: 'interrog', cam: [300,1450,1.2,1.35], musica: 'tension' },
  { t: 35.0, escena: 'techo', cam: [540,1500,1.0,1.2], musica: 'tension', temblor: .4 },
  { t: 35.92, escena: 'libreta', cam: [540,1150,1.0,1.2], wipe: true, musica: 'tema', tag: ['DIARIO · SU LETRA', 'un matrimonio perfecto'] },
  { t: 37.6, escena: 'abrir', cam: [540,1500,1.0,1.2], musica: 'silencio' },
  { t: 39.58, escena: 'pagina', cam: [540,1100,1.0,1.2], musica: 'silencio' },
  { t: 41.5, escena: 'lectura', cam: [540,1500,1.0,1.25], musica: 'silencio' },
  { t: 42.44, escena: 'pagina', cam: [540,1100,1.2,1.35], musica: 'calma' },
  { t: 44.2, escena: 'lectura', cam: [540,1500,1.0,1.3], musica: 'calma' },
  { t: 45.99, escena: 'pared', cam: [540,1300,1.0,1.2], wipe: true, musica: 'tension', tag: ['PARED DE PISTAS', 'una pista nueva'] },
  { t: 47.8, escena: 'hilo', cam: [540,1100,1.0,1.3], musica: 'tension' },
  { t: 49.5, escena: 'detras', cam: [540,1450,1.0,1.2], musica: 'panico' },
  { t: 51.0, escena: 'reac', cam: [540,1500,1.0,1.3], musica: 'panico', temblor: .6 },
  { t: 51.37, escena: 'relojg', cam: [540,1000,1.0,1.25], wipe: true, musica: 'tension', tag: ['CASA · 20:00', 'cada hora cuenta'] },
  { t: 53.2, escena: 'vidrio2', cam: [540,1000,1.0,1.25], musica: 'tension' },
  { t: 55.05, escena: 'puerta', cam: [540,1400,1.0,1.2], musica: 'tension' },
  { t: 56.4, escena: 'puerta', cam: [540,1000,1.2,1.4], musica: 'silencio' },
  { t: 57.24, escena: 'relojg', cam: [540,1000,1.0,1.3], musica: 'panico', temblor: .5 },
  { t: 59.0, escena: 'vidrio2', cam: [540,1000,1.1,1.3], musica: 'panico' }
];
