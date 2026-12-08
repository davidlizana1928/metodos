// pelicula.js · ESTA PELÍCULA (2019)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'ESTA PELÍCULA';
export const SUB = '2019';
export const GENERO = 'drama';
export const PALETA = { acento: '#E0A526', oscuro: '#1E2230', claro: '#E9E3D3' };
export const PORTAL = ['#3C5A73', '#A9C4D6', '#C7553B'];

// —— FICHA DE CONTINUIDAD
const TU = { piel: '#f0cfae', pelo: '#5a4030', peinado: 'corto', top: '#E0A526', pant: '#2b3042', zap: '#15151a' };
const MAD = { piel: '#ead2bc', pelo: '#b9bcc4', peinado: 'corto', top: '#1E2230', pant: '#1E2230', zap: '#15151a' };
const JEF = { piel: '#d9b99a', pelo: '#15151a', peinado: 'corto', top: '#15151a', pant: '#15151a', zap: '#0c0c10', lentes: true };

const O = '#1E2230', C = '#E9E3D3', M = '#E0A526';
const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const suelo = (y, c) => fillOnly(rect(-400, y, W + 800, 1200), c, { boil: 0 });
const edificios = (col, col2, y) => { for (let k = 0; k < 7; k++) { const h = 500 + (k * 173) % 500; fillOnly(rect(-60 + k * 170, y - h, 160, h), k % 2 ? col : col2, { boil: .2 }); for (let j = 0; j < 4; j++) fillOnly(rect(-30 + k * 170, y - h + 60 + j * 110, 40, 50), M, { boil: 0 }); } };
const sombrilla = (x, y, s = 1, rota = true) => {
  shape(spline([[x - 200 * s, y], [x - 100 * s, y - 140 * s], [x + 100 * s, y - 140 * s], [x + 200 * s, y], [x + 100 * s, y - 40 * s], [x, y + (rota ? 30 : -40) * s], [x - 100 * s, y - 40 * s]]), { fill: M });
  stroke([[x, y - 20 * s], [x, y + 260 * s]], 8, '#6a5a3a');
};
const lluvia = (t) => { for (let k = 0; k < 40; k++) { const x = (k * 97 + t * 200) % 1200 - 60, y = (k * 211 + t * 900) % 2100; stroke([[x, y], [x - 20, y + 60]], 3, '#A9C4D6'); } };
const grietas = () => { stroke([[200, 300], [240, 420], [200, 520], [260, 640]], 5, '#6b6558'); stroke([[820, 250], [780, 380], [840, 480]], 5, '#6b6558'); };

const calle = (t, u) => {
  fondo('#c9c3b2'); edificios('#1E2230', '#2f3650', 1450); suelo(1450, '#4a4f60');
  for (let k = 0; k < 6; k++) shape(rr(60 + k * 170, 1480 + (k % 2) * 30, 70, 50, 8), { fill: '#7a7566' });
  sombrilla(300, 1560, .8);
  persona({ t, x: 640, y: 1850, ...TU, look: [-1, 0], boca: { sm: .5 }, brazos: 'adelante' });
};
const depa = (t, u) => {
  fondo('#d6c9a8'); suelo(1500, '#8a7a5c'); grietas();
  ventana(800, 650, 260, 320);
  sillon(300, 1650, 1.2, '#7a4a3a');
  persona({ t, x: 300, y: 1760, s: .95, pose: 'sentada', ...MAD, look: [1, 0], boca: {} });
  persona({ t, x: 760, y: 1850, ...TU, look: [-1, 0], boca: { sm: .2 } });
};
const reac_tu = (t, u) => { fondo('#d6c9a8'); grietas(); persona({ t, x: 540, y: 1900, s: 2.1, ...TU, look: [0, .2], boca: { sm: -.2 }, ceja: -.2, lid: .6 }); };
const risa = (t, u) => { fondo(O); for (let k = 0; k < 3; k++) text('JA', 200 + k * 320, 520 + (k % 2) * 120, 200, M); persona({ t, x: 540, y: 1900, s: 2.1, ...TU, look: [0, 0], boca: { sm: 1 }, ceja: -.3, lid: .4, temblor: .5 }); };
const burla = (t, u) => {
  fondo(O); suelo(1550, '#2f3650');
  for (let k = 0; k < 3; k++) { const x = 160 + k * 380; fillOnly(rr(x - 60, 1050, 120, 420, 40), '#0c0c10', { boil: .3 }); dot(x, 960, 70, '#0c0c10'); }
  persona({ t, x: 560, y: 1900, s: 1.1, ...TU, look: [-1, .3], boca: { sm: -.3 }, ceja: -.3, temblor: .3 });
};
const escenario = (t, u) => {
  fondo('#0c0c10'); fillOnly(rect(-400, 1550, W + 800, 800), '#3a2a22', { boil: 0 });
  shape([[300, 0], [780, 0], [1000, 1560], [80, 1560]], { fill: 'rgba(233,227,211,0.22)' });
  stroke([[540, 1560], [540, 1180]], 10, '#8a8f99'); shape(rr(500, 1100, 80, 110, 30), { fill: '#15151a' });
  persona({ t, x: 540 + (1 - Math.min(1, u * 2)) * 300, y: 1900, s: .9, ...TU, look: [0, 0], boca: {} });
};
const jefe = (t, u) => {
  fondo('#c9c3b2'); suelo(1550, '#4a4f60');
  shape(rr(620, 700, 340, 850, 10), { fill: O });
  persona({ t, x: 800, y: 1760, s: 1.15, ...JEF, face: -1, look: [1, 0], boca: {} });
  persona({ t, x: 300, y: 1850, ...TU, look: [1, .5], boca: { sm: -.2 }, ceja: -.3 });
  shape(rr(180, 1250, 240, 140, 8), { fill: C });
};
const noche = (t, u) => {
  fondo('#2a2f45'); suelo(1550, '#3a3f58'); grietas();
  shape(rr(60, 1330, 700, 220, 20), { fill: '#7a4a3a' });
  lampara(900, 1550, 620);
  fillOnly(ell(880, 1000, 380, 400, 30), 'rgba(224,165,38,0.18)', { boil: 0 });
  persona({ t, x: 420, y: 1500, s: 1, pose: 'sentada', ...TU, look: [0, .6], boca: {}, ceja: -.2 });
  sombrilla(900, 1560, .45);
};
const calleN = (t, u) => {
  fondo(O); edificios('#2f3650', '#15192a', 1450); suelo(1450, '#2b3042'); lluvia(t);
  const ab = Math.abs(Math.sin(t * 3));
  sombrilla(780, 1450 - ab * 120, .7 + ab * .2);
  persona({ t: t, x: 300 + u * 120, y: 1850, ...TU, look: [1, .2], boca: {}, ceja: -.2 });
  lluvia(t + .5);
};
const mano = (t, u) => {
  fondo(O);
  shape(rr(380, 1100 - u * 60, 320, 140, 50), { fill: '#f0cfae' });
  for (let k = 0; k < 4; k++) shape(rr(400 + k * 70, 1040 - u * 60, 50, 90, 22), { fill: '#f0cfae' });
  shape(rr(440, 1000 - u * 60, 200, 150, 14), { fill: M }); stroke([[440, 1075 - u * 60], [640, 1075 - u * 60]], 8, C);
};
const reac_obj = (t, u) => { fondo(O); persona({ t, x: 540, y: 1900, s: 2.1, ...TU, look: [0, .8], boca: {}, ceja: -.2, lid: .5 }); shape(rr(430, 1500, 220, 150, 14), { fill: M }); };
const cocina = (t, u) => {
  fondo('#d6c9a8'); suelo(1500, '#8a7a5c'); shape(rr(60, 900, 420, 600, 12), { fill: '#b9b09a' });
  mesa(640, 1500, 500, 230, '#6a4a3a');
  sombrilla(260, 1620, .6);
  persona({ t, x: 720, y: 1560, s: .95, pose: 'sentada', ...MAD, face: -1, look: [-1, 0], boca: { sm: .4 } });
  persona({ t, x: 400, y: 1850, ...TU, look: [1, 0], boca: { sm: .2 } });
};
const reac_mad = (t, u) => { fondo('#d6c9a8'); persona({ t, x: 540, y: 1900, s: 2.1, ...MAD, look: [0, 0], boca: { sm: .3 }, lid: .3 }); };
const puerta = (t, u) => {
  fondo(O); suelo(1550, '#2b3042'); shape(rr(300, 520, 480, 1030, 12), { fill: '#6a4a3a' }); dot(720, 1050, 18, M);
  persona({ t, x: 540, y: 1900, s: .9 + u * .1, ...TU, face: 1, look: [0, 0], boca: {}, brazos: 'arriba' });
};
const puerta2 = (t, u) => { fondo(O); shape(rr(120, 300, 840, 1500, 12), { fill: '#6a4a3a' }); dot(860, 1100, 30, M); shape(rr(400, 1050 - u * 40, 150, 100, 40), { fill: '#f0cfae' }); };
export const ESCENAS = { calle, depa, reac_tu, risa, burla, escenario, jefe, noche, calleN, mano, reac_obj, cocina, reac_mad, puerta, puerta2 };

export const PLANOS = [
  { frase: 3, escena: 'calle', cam: [540, 1400, 1.0, 1.2], musica: 'tema', tag: ['CIUDAD · DE DÍA', 'comediante, trabajo disfrazado'] },
  { frase: 4, escena: 'depa', cam: [540, 1400, 1.0, 1.2], wipe: true, musica: 'tema', tag: ['DEPARTAMENTO · DÍA', 'cuida a su madre'] },
  { frase: 5, escena: 'reac_tu', cam: [540, 1500, 1.0, 1.15], musica: 'tension' },
  { frase: 6, escena: 'risa', cam: [540, 1500, 1.0, 1.25], musica: 'tension', temblor: .6 },
  { frase: 7, escena: 'burla', cam: [540, 1400, 1.0, 1.2], musica: 'tension' },
  { frase: 8, escena: 'escenario', cam: [540, 1300, 1.0, 1.2], musica: 'calma', tag: ['ESCENARIO · SUEÑO', 'un micrófono solitario'] },
  { frase: 9, escena: 'jefe', cam: [540, 1400, 1.0, 1.2], wipe: true, musica: 'tension', tag: ['CALLE · DESPIDO', 'quien decide'] },
  { frase: 10, escena: 'reac_tu', cam: [540, 1500, 1.0, 1.25], musica: 'tension', temblor: .5 },
  { frase: 11, escena: 'noche', cam: [540, 1400, 1.0, 1.2], wipe: true, musica: 'tension', tag: ['DEPARTAMENTO · NOCHE', 'nadie pregunta'] },
  { frase: 12, escena: 'mano', cam: [540, 1200, 1.0, 1.25], musica: 'silencio' },
  { frase: 13, escena: 'reac_obj', cam: [540, 1500, 1.0, 1.2], musica: 'silencio', temblor: .4 },
  { frase: 14, escena: 'cocina', cam: [540, 1450, 1.0, 1.2], wipe: true, musica: 'calma' },
  { frase: 15, escena: 'reac_mad', cam: [540, 1500, 1.0, 1.2], musica: 'calma' },
  { frase: 16, escena: 'calleN', cam: [540, 1400, 1.0, 1.2], wipe: true, musica: 'tension', tag: ['CALLE · NOCHE', 'la misma rutina'] },
  { frase: 17, escena: 'puerta', cam: [540, 1400, 1.0, 1.25], musica: 'panico' },
  { frase: 18, escena: 'puerta2', cam: [540, 1200, 1.0, 1.3], musica: 'panico', temblor: .8 }
];
