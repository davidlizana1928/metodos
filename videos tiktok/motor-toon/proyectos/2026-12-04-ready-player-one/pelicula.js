// pelicula.js · READY PLAYER ONE (2018)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'READY\nPLAYER ONE';
export const SUB = '2018';
export const GENERO = 'ciencia ficción';
export const PALETA = { acento: '#ff2e88', oscuro: '#0b0b2b', claro: '#7ef0ff' };
export const PORTAL = ['#b8ff3c', '#ffffff', '#5a2dff'];

// —— FICHA DE CONTINUIDAD
const TU = { piel: '#c68a5b', pelo: '#1c1c1c', peinado: 'corto', top: '#3a2a1e', pant: '#2f3f6b', zap: '#1b1422' };
const CAZ = { piel: '#e0b08a', pelo: '#5a3a26', peinado: 'largo', top: '#f2c200', chal: '#2c7a4b', pant: '#3b3b4a', zap: '#1b1422' };
const EJE = { piel: '#f0c9a8', pelo: '#9a9a9a', peinado: 'corto', top: '#55575e', pant: '#55575e', lentes: true, zap: '#1b1422' };
const AVA = { piel: '#c9d6df', pelo: '#c9d6df', peinado: 'calvo', top: '#7ef0ff', pant: '#7ef0ff', zap: '#e9fbff' };
const OX = '#6b5b4a';

const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const torre = (x, base, n, s = 1) => {
  for (let i = 0; i < n; i++) {
    const w = (i % 2 ? 300 : 340) * s, h = 150 * s, y = base - (i + 1) * h;
    shape(rect(x - w / 2 + (i % 2) * 20, y, w, h), { fill: i % 3 ? OX : '#8a6a4a', shade: () => fillOnly(rect(x - w / 2 + (i % 2) * 20, y + h - 30 * s, w, 30 * s), '#4a3d30', { boil: .3 }) });
    shape(rect(x - w / 4 + (i % 2) * 20, y + 40 * s, 80 * s, 60 * s), { fill: (i % 2) ? '#f2c200' : '#2a3a4a' });
  }
  stroke([[x + 100 * s, base - n * 150 * s], [x + 100 * s, base - n * 150 * s - 120 * s]], 6);
};
const estrellas = (n, y0, y1, c = '#7ef0ff') => { for (let i = 0; i < n; i++) dot((i * 173) % W, y0 + ((i * 97) % (y1 - y0)), 3, c); };
const visor = (x, y, w = 200, h = 70) => shape(rr(x, y, w, h, 14), { fill: '#7ef0ff', lw: 6 });
const pasillo = () => {
  fondo('#2b2430');
  fillOnly(rect(-400, 1560, W + 800, 500), '#4a3d30', { boil: 0 });
  for (let k = 0; k < 4; k++) fillOnly(rect(80 + k * 280, 300, 90, 1260), '#3d3340', { boil: 0 });
};

const ESCENAS = {
  calle: (t, u) => {
    cielo(['#ff9a4d', '#ffb066', '#ffc98a', '#d9a27a'], -400, 1300);
    shape(ell(780, 520, 150, 150, 30), { fill: '#ff6a2e' });
    torre(300, 1500, 6); torre(800, 1500, 5, 1.1);
    fillOnly(rect(-400, 1500, W + 800, 600), '#6b5b4a', { boil: 0 });
    for (let k = 0; k < 3; k++) stroke([[0, 300 + k * 90], [540, 380 + k * 90 + Math.sin(t * 2 + k) * 8], [1080, 300 + k * 90]], 5);
    persona({ t, x: 540, y: 1700, s: 1.0, ...TU, look: [0.5, -0.3], boca: { sm: .1 }, brazos: 'abajo' });
  },
  pasillo: (t, u) => {
    pasillo();
    for (let k = 0; k < 3; k++) stroke([[100 + k * 380, -100], [160 + k * 380, 300 + Math.sin(t * 3 + k) * 20], [60 + k * 380, 520]], 6);
    persona({ t, x: 540, y: 1700, s: 1.15, ...TU, look: [0.3, 0], boca: { sm: .1 } });
  },
  torreBaja: (t, u) => {
    cielo(['#8a8fa0', '#a7acba', '#c4c8d2'], -400, 1500);
    torre(540, 1650, 7, 1.15);
    fillOnly(rect(-400, 1650, W + 800, 400), '#4a3d30', { boil: 0 });
    for (let k = 0; k < 4; k++) stroke([[200 + k * 220, 100], [240 + k * 220, 400 + Math.sin(t * 2 + k) * 14]], 5);
  },
  oasis: (t, u) => {
    cielo(['#0b0b2b', '#2a1a5a', '#ff2e88', '#7ef0ff'], -400, 1600);
    estrellas(40, 0, 900, '#ffffff');
    for (let i = 0; i < 4; i++) shape(ell(160 + i * 260, 420 + (i % 2) * 140 + Math.sin(t + i) * 12, 110, 110, 30), { fill: ['#ff2e88', '#7ef0ff', '#f2c200', '#b8ff3c'][i] });
    [[180, 1650, 0.8], [900, 1650, 0.8]].forEach(([x, y, s], i) => persona({ t, x, y, s, ...AVA, top: ['#ff2e88', '#f2c200'][i], pant: ['#ff2e88', '#f2c200'][i], look: [0, 0], boca: { sm: .2 } }));
    persona({ t, x: 540, y: 1700, s: 1.1, ...TU, look: [0, 0], boca: { o: .2 } });
    visor(440, 820, 200, 60);
  },
  mundos: (t, u) => {
    cielo(['#5a2dff', '#ff2e88', '#7ef0ff', '#0b0b2b'], -400, 1600);
    for (let i = 0; i < 5; i++) {
      const y = 1500 - i * 220 - u * 40 * i;
      fillOnly(spline([[-200, y], [300, y - 120 - i * 10], [700, y - 60], [1300, y - 160], [1300, 1900], [-200, 1900]]), ['#0b0b2b', '#2a1a5a', '#5a2dff', '#ff2e88', '#7ef0ff'][i], { boil: .4 });
    }
    estrellas(30, 100, 700, '#ffffff');
  },
  pantalla: (t, u) => {
    fondo('#0b0b2b');
    shape(rr(100, 360, 880, 760, 30), { fill: '#16164a' });
    const sx = Math.abs(Math.cos(t * 3));
    shape(ell(540, 740, 230 * Math.max(.15, sx), 230, 30), { fill: '#f2c200' });
    shape(ell(540, 740, 150 * Math.max(.1, sx), 150, 30), { fill: '#ffe27a' });
    estrellas(25, 100, 340, '#ff2e88');
    fillOnly(rect(-400, 1500, W + 800, 500), '#16164a', { boil: 0 });
  },
  reflejo: (t, u) => {
    fondo('#16164a');
    persona({ t, x: 540, y: 1700, s: 1.25, ...TU, face: -1, look: [-.6, -.2], boca: { o: .2 }, ceja: .5 });
    visor(460, 700, 170, 54);
    shape(ell(560, 727, 40, 40, 20), { fill: '#f2c200' });
  },
  trono: (t, u) => {
    cielo(['#0b0b2b', '#2a1a5a', '#5a2dff', '#7ef0ff'], -400, 1500);
    estrellas(30, 0, 800, '#ffffff');
    fillOnly(spline([[-100, 1500], [200, 1380], [880, 1380], [1180, 1500], [1180, 1900], [-100, 1900]]), '#e9fbff', { boil: .3 });
    shape([[400, 1380], [460, 800], [620, 800], [680, 1380]], { fill: '#7ef0ff' });
    shape([[440, 1000], [540, 640], [640, 1000]], { fill: '#e9fbff' });
    persona({ t, x: 240 + 100 * u, y: 1700, s: 1.0, ...TU, look: [1, -.2], brazos: 'adelante', boca: { o: .2 } });
  },
  cofres: (t, u) => {
    fondo('#0b0b2b');
    for (let r = 0; r < 12; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2) fillOnly(rect(c * 140 - 20, 900 + r * 90, 140, 90), '#16164a', { boil: 0 });
    [180, 540, 900].forEach((x, i) => {
      shape(rr(x - 130, 1100, 260, 170, 20), { fill: '#6b3a1e', shade: () => fillOnly(rect(x - 130, 1230, 260, 40), '#4a2a14', { boil: .3 }) });
      shape(rr(x - 130, 1040, 260, 80, 24), { fill: '#8a4a28' });
      shape(rect(x - 16, 1100, 32, 50), { fill: '#f2c200' });
    });
    text('?', 540, 800, { font: '800 160px "Baloo 2"', fill: '#ff2e88' });
  },
  llave: (t, u) => {
    fondo('#16164a');
    push(); translate(540, 900); scale(1.8 + Math.sin(t * 4) * .05);
    shape(ell(-120, 0, 90, 90, 30), { fill: '#f2c200' });
    shape(ell(-120, 0, 38, 38, 20), { fill: '#16164a' });
    shape(rect(-40, -22, 380, 44), { fill: '#f2c200' });
    shape(rect(240, 20, 40, 90), { fill: '#f2c200' });
    shape(rect(310, 20, 40, 70), { fill: '#f2c200' });
    pop();
    estrellas(25, 100, 500, '#f2c200');
  },
  casete: (t, u) => {
    fondo('#ff2e88');
    shape(rr(140, 760, 800, 520, 40), { fill: '#0b0b2b' });
    shape(rr(220, 820, 640, 220, 24), { fill: '#e9fbff' });
    [380, 700].forEach(x => { shape(ell(x, 930, 70, 70, 24), { fill: '#0b0b2b' }); for (let a = 0; a < 3; a++) { const an = t * 4 + a * 2.09; stroke([[x, 930], [x + Math.cos(an) * 60, 930 + Math.sin(an) * 60]], 6); } });
    text('1984', 540, 1160, { font: '800 80px "Baloo 2"', fill: '#7ef0ff' });
  },
  arcade: (t, u) => {
    fondo('#2a1a5a');
    fillOnly(rect(-400, 1560, W + 800, 500), '#0b0b2b', { boil: 0 });
    shape(rr(620, 420, 360, 1140, 30), { fill: '#ff2e88' });
    shape(rr(660, 480, 280, 340, 16), { fill: Math.sin(t * 8) > 0 ? '#7ef0ff' : '#e9fbff' });
    shape(ell(800, 940, 36, 36, 20), { fill: '#f2c200' });
    persona({ t, x: 300, y: 1700, s: 1.1, ...TU, look: [1, -.2], boca: { sm: .2 } });
  },
  oficina: (t, u) => {
    fondo('#cfd8e0');
    fillOnly(rect(-400, 1500, W + 800, 500), '#55575e', { boil: 0 });
    ventana(100, 200, 880, 700, (x, y, w, h) => cielo(['#9fb4c8', '#c4d4e2'], y, y + h), '#55575e');
    shape(rr(300, 1000, 480, 300, 24), { fill: '#16164a' });
    shape(rect(340, 1030, 400, 220), { fill: '#7ef0ff' });
    shape(rr(440, 1070, 200, 130, 12), { fill: '#16164a' });
    persona({ t, x: 540, y: 1700, s: 1.2, ...EJE, look: [0, -.1], boca: { sm: .5 }, ceja: -.4 });
  },
  ejercito: (t, u) => {
    cielo(['#0b0b2b', '#2a1a5a', '#5a2dff'], -400, 1700);
    for (let f = 0; f < 3; f++) for (let c = 0; c < 4 + f; c++) persona({ t, x: 540 + (c - (3 + f) / 2) * (200 - f * 20) , y: 1100 + f * 260, s: .55 + f * .17, ...AVA, look: [0, 0], boca: {} });
  },
  cazadora: (t, u) => {
    cielo(['#ffb066', '#ffc98a', '#ffe0b0'], -400, 1500);
    fillOnly(rect(-400, 1560, W + 800, 500), '#6b5b4a', { boil: 0 });
    persona({ t, x: 760 - 100 * u, y: 1700, s: 1.1, ...CAZ, face: -1, look: [-1, 0], boca: { sm: .4 }, brazos: 'adelante' });
    persona({ t, x: 290, y: 1700, s: 1.1, ...TU, look: [1, 0], boca: { o: .3 }, ceja: .4 });
  },
  sorpresa: (t, u) => {
    fondo('#f2c200');
    persona({ t, x: 540, y: 1750, s: 1.5, ...TU, look: [0, 0], boca: { o: .8 }, ceja: 1, lid: 1 });
  },
  mismaLlave: (t, u) => {
    fondo('#2a1a5a');
    persona({ t, x: 300, y: 1700, s: 1.1, ...TU, look: [1, -.4], brazos: 'adelante', boca: { sm: .3 } });
    persona({ t, x: 800, y: 1700, s: 1.1, ...CAZ, face: -1, look: [-1, -.4], boca: { sm: .3 } });
    shape(rr(480, 900, 140, 40, 10), { fill: '#f2c200' });
    shape(ell(470, 920, 36, 36, 20), { fill: '#f2c200' });
  },
  torreNoche: (t, u) => {
    cielo(['#0b0b2b', '#16164a', '#2a1a5a'], -400, 1500);
    estrellas(20, 0, 600, '#ffffff');
    torre(540, 1650, 7, 1.15);
    shape(rect(380, 1000, 320, 400), { fill: '#7ef0ff' });
    stroke([[380, 1000], [560, 1250], [450, 1400]], 6);
    persona({ t, x: 240, y: 1750, s: 1.2, ...TU, look: [1, -.3], boca: { o: .3 }, ceja: .6, temblor: 1 });
  },
  ventanaSombra: (t, u) => {
    fondo('#16164a');
    ventana(190, 400, 700, 900, (x, y, w, h) => { fillOnly(rect(x, y, w, h), '#7ef0ff', { boil: 0 }); shape(ell(x + w / 2, y + h * .38, 90, 100, 30), { fill: '#55575e' }); shape(rect(x + w / 2 - 150, y + h * .5, 300, h * .5), { fill: '#55575e' }); shape(rect(x + w / 2 - 14, y + h * .5, 28, 160), { fill: '#8b0000' }); }, '#0b0b2b');
  },
};
export { ESCENAS };

export const PLANOS = [
  { frase: 3,  escena: 'calle',   cam: [540, 1100, 1.0, 1.12], wipe: true, tag: ['COLUMBUS, OHIO · 2045', 'EL MUNDO REAL EN RUINAS'], musica: 'tension' },
  { frase: 3,  escena: 'pasillo', cam: [540, 1250, 1.1, 1.25], musica: 'tension', t: 10.08 },
  { frase: 4,  escena: 'torreBaja', cam: [540, 800, 1.0, 1.2], tag: ['TÚ', 'VIVE EN LA TORRE'], musica: 'tension' },
  { frase: 4,  escena: 'oasis',   cam: [540, 1200, 1.0, 1.1], wipe: true, tag: ['OASIS', 'UNIVERSO VIRTUAL DE JUEGOS'], musica: 'calma', t: 14.67 },
  { frase: 4,  escena: 'mundos',  cam: [540, 1000, 1.0, 1.25], musica: 'calma', t: 16.27 },
  { frase: 5,  escena: 'pantalla', cam: [540, 800, 1.0, 1.15], wipe: true, musica: 'tema' },
  { frase: 5,  escena: 'reflejo', cam: [540, 1100, 1.0, 1.1], musica: 'tema', t: 19.77 },
  { frase: 6,  escena: 'trono',   cam: [540, 1000, 1.0, 1.25], wipe: true, musica: 'silencio' },
  { frase: 7,  escena: 'cofres',  cam: [540, 1100, 1.0, 1.15], wipe: true, tag: ['LAS TRES LLAVES', 'UNA POR JUEGO'], musica: 'tension' },
  { frase: 7,  escena: 'llave',   cam: [540, 900, 1.0, 1.2], musica: 'tension', t: 27.14 },
  { frase: 8,  escena: 'casete',  cam: [540, 1000, 1.0, 1.15], wipe: true, tag: ['AÑOS OCHENTA', 'LA PISTA VIVE EN LA CULTURA POP'], musica: 'calma' },
  { frase: 8,  escena: 'arcade',  cam: [540, 1000, 1.0, 1.15], musica: 'calma', t: 31.53 },
  { frase: 9,  escena: 'oficina', cam: [540, 1100, 1.0, 1.15], tag: ['EJECUTIVO', 'RIVAL · QUIERE EL PREMIO'], musica: 'panico' },
  { frase: 10, escena: 'ejercito', cam: [540, 1100, 1.0, 1.15], musica: 'panico' },
  { frase: 11, escena: 'arcade',  cam: [540, 1000, 1.1, 1.25], wipe: true, musica: 'tension' },
  { frase: 12, escena: 'casete',  cam: [540, 1000, 1.1, 1.3], musica: 'tension' },
  { frase: 13, escena: 'cazadora', cam: [540, 1200, 1.0, 1.15], wipe: true, musica: 'tema' },
  { frase: 13, escena: 'sorpresa', cam: [540, 1100, 1.0, 1.15], musica: 'tema', t: 52.08 },
  { frase: 14, escena: 'mismaLlave', cam: [540, 1100, 1.0, 1.2], musica: 'tema' },
  { frase: 15, escena: 'llave',   cam: [540, 900, 1.1, 1.25], wipe: true, musica: 'tension' },
  { frase: 16, escena: 'torreNoche', cam: [540, 1100, 1.0, 1.15], wipe: true, musica: 'silencio' },
  { frase: 17, escena: 'ventanaSombra', cam: [540, 800, 1.0, 1.3], musica: 'silencio', temblor: 2 },
];
