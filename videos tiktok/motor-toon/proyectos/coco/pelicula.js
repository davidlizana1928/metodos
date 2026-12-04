// pelicula.js · COCO (2017)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'COCO';
export const SUB = '2017';
export const GENERO = 'animacion';
export const PALETA = { acento: '#F2A81D', oscuro: '#2A0E3B', claro: '#FFF3D6' };
export const PORTAL = ['#00C2A8', '#FF4FA3', '#7C5CFF'];

// FICHA DE CONTINUIDAD
const TU = { piel: '#a8754f', pelo: '#1a1410', peinado: 'corto', top: '#1f2a52', pant: '#6b6f78' };
const ABU = { piel: '#b98a62', pelo: '#d9d4cc', peinado: 'corto', top: '#2E8B57', pant: '#2E8B57', chal: '#F2A81D', falda: '#2E8B57' };
const GUIT = '#C77B30';

const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const guitarra = (x, y, s = 1, ang = 0) => {
  push(); translate(x, y); scale(s, s);
  shape(ell(0, 60, 70, 60, 24), { fill: GUIT });
  shape(ell(0, -30, 50, 45, 24), { fill: GUIT });
  shape(ell(0, 20, 14, 14, 16), { fill: '#2A0E3B' });
  shape(rect(-9, -230, 18, 200), { fill: '#6b3f1a' });
  shape(rect(-16, -260, 32, 36), { fill: '#6b3f1a' });
  pop();
};
const vela = (t, x, y, k = 0) => {
  shape(rect(x - 12, y - 70, 24, 70), { fill: '#FFF3D6' });
  fillOnly(ell(x, y - 92 + Math.sin(t * 9 + k) * 3, 10, 20, 12), '#F2A81D', { boil: .4 });
};
const flor = (x, y, r = 22, c = '#f08a24') => { for (let k = 0; k < 5; k++) { const a = k * 1.257; shape(ell(x + Math.cos(a) * r, y + Math.sin(a) * r, r * .8, r * .8, 12), { fill: c }); } shape(ell(x, y, r * .6, r * .6, 12), { fill: '#F2A81D' }); };
const altar = (t, x, y) => {
  shape(rect(x - 330, y, 660, 36), { fill: '#6b3f1a' });
  shape(rect(x - 300, y + 36, 40, 240), { fill: '#6b3f1a' });
  shape(rect(x + 260, y + 36, 40, 240), { fill: '#6b3f1a' });
  for (let k = 0; k < 4; k++) { shape(rr(x - 290 + k * 150, y - 190, 120, 150, 10), { fill: '#FFF3D6' }); shape(ell(x - 230 + k * 150, y - 130, 34, 34, 16), { fill: '#b98a62' }); }
  for (let k = 0; k < 3; k++) vela(t, x - 220 + k * 220, y, k);
  flor(x - 300, y - 14, 20); flor(x + 300, y - 14, 20);
};
const altarVolt = (t, x, y) => {
  shape(rect(x - 330, y, 660, 36), { fill: '#6b3f1a' });
  shape(rect(x - 300, y + 36, 40, 240), { fill: '#6b3f1a' });
  shape(rect(x + 260, y + 36, 40, 240), { fill: '#6b3f1a' });
  for (let k = 0; k < 4; k++) shape(rr(x - 290 + k * 150, y - 190, 120, 150, 10), { fill: '#8a6a40' });
  for (let k = 0; k < 3; k++) vela(t, x - 220 + k * 220, y, k);
};
const papel = (t, y0, n = 7) => { for (let k = 0; k < n; k++) { const x = 40 + k * 150; shape([[x, y0], [x + 120, y0], [x + 120, y0 + 90 + (k % 2) * 30], [x + 60, y0 + 70 + (k % 2) * 30], [x, y0 + 90 + (k % 2) * 30]], { fill: ['#FF4FA3', '#F2A81D', '#00C2A8', '#7C5CFF'][k % 4] }); } stroke([[0, y0], [W, y0]], 6); };
const multitud = (t, y, n = 9) => { for (let k = 0; k < n; k++) { const x = 60 + k * 120; fillOnly(spline([[x - 45, y + 220], [x - 40, y + 60 + Math.sin(t * 4 + k) * 6], [x, y + 20], [x + 40, y + 60], [x + 45, y + 220]]), k % 2 ? '#3d1a52' : '#4a2a63', { boil: .3 }); shape(ell(x, y, 34, 34, 16), { fill: '#3d1a52' }); } };
const petalos = (t, u) => { for (let k = 0; k < 14; k++) { const x = (k * 97 + 40) % 1000; const y = ((t * 160 + k * 170) % 1900) - 100; shape(ell(x + Math.sin(t * 2 + k) * 30, y, 16, 9, 10), { fill: '#f08a24' }); } };
const puente = (t, y) => {
  shape([[-100, y], [W + 100, y], [W + 100, y + 80], [-100, y + 80]], { fill: '#8a8f9a' });
  shape(spline([[-100, y + 80], [300, y + 330], [780, y + 330], [W + 100, y + 80]]), { fill: '#6b7080' });
  for (let k = 0; k < 8; k++) stroke([[k * 150, y], [k * 150, y + 80]], 4);
};
const siluetas = (t) => {
  const cs = ['#bfe9e1', '#f7c6dd', '#cfc3f5', '#fbe3b0'];
  for (let k = 0; k < 6; k++) { const x = 100 + k * 175, y = 1500 + Math.sin(t * 2 + k) * 14; fillOnly(spline([[x - 55, y + 300], [x - 50, y + 90], [x, y + 40], [x + 50, y + 90], [x + 55, y + 300]]), cs[k % 4], { boil: .4 }); shape(ell(x, y, 38, 38, 16), { fill: cs[k % 4] }); }
};
const perro = (x, y, s = 1, t = 0) => {
  push(); translate(x, y); scale(s, s);
  shape(ell(0, -110, 130, 70, 24), { fill: '#B5651D' });
  for (const dx of [-90, -40, 50, 100]) shape(rect(dx - 14, -70, 28, 70), { fill: '#B5651D' });
  shape(ell(120, -170, 55, 50, 20), { fill: '#B5651D' });
  shape(ell(150, -160, 22, 16, 12), { fill: '#7a4210' });
  shape(ell(105, -190, 12, 12, 10), { fill: '#fff' }); dot(105, -190, 5);
  shape([[90, -210], [70, -260], [115, -220]], { fill: '#7a4210' });
  stroke([[-130, -130], [-180, -170 + Math.sin(t * 8) * 18]], 12);
  pop();
};
const puerta = (x, y, cierre) => {
  shape(rect(x - 170, y - 560, 340, 560), { fill: '#6b7080' });
  shape(spline([[x - 170, y - 560], [x, y - 700], [x + 170, y - 560]]), { fill: '#6b7080' });
  shape(rect(x - 150 + cierre * 150, y - 540, 300 - cierre * 150, 540), { fill: '#3d3f4d' });
  shape(ell(x + 100, y - 260, 14, 14, 10), { fill: '#F2A81D' });
};

const sala1 = (t, u) => { // casa + altar
  fondo('#d98a4a'); fillOnly(rect(-400, 1500, W + 800, 800), '#7a3f1f', { boil: 0 });
  papel(t, 160);
  altar(t, 700, 1180);
  persona({ t, x: 330, y: 1750, s: 1.1, ...TU, look: [.6, .2], boca: { sm: .1 } });
  guitarra(110, 1700, .7);
  persona({ t, x: 880, y: 1750, s: 1.05, ...ABU, face: -1, look: [-.5, .3], boca: {} });
};
const casaAltar = (t, u) => {
  fondo('#d98a4a'); fillOnly(rect(-400, 1500, W + 800, 800), '#7a3f1f', { boil: 0 });
  papel(t, 160);
  altar(t, 540, 1100);
  persona({ t, x: 540, y: 1850, s: 1.2, ...TU, look: [-.3, .2], boca: { sm: .1 } });
};
const reaccionTu = (t, u) => {
  fondo('#d98a4a');
  persona({ t, x: 540, y: 1850, s: 1.9, ...TU, look: [.4, .4], boca: { sm: -.3 }, ceja: .5 });
};
const guitarraSec = (t, u) => {
  fondo('#7a3f1f'); fillOnly(rect(-400, 1300, W + 800, 900), '#4a2410', { boil: 0 });
  guitarra(540, 1200 + Math.sin(t * 2) * 6, 1.6);
  for (let k = 0; k < 5; k++) stroke([[500 + k * 16, 1060], [500 + k * 16, 1400]], 3);
};
const plaza = (t, u) => {
  fondo('#cfeefa');
  cielo(['#7fd0f2', '#a7e0f6', '#cfeefa'], -400, 900);
  fillOnly(rect(-400, 1000, W + 800, 1200), '#d9b27a', { boil: 0 });
  papel(t, 200); multitud(t, 1230, 9);
  persona({ t, x: 540, y: 1850, s: 1.2, ...TU, look: [0, 0], boca: { o: .5, sm: .4 } });
  guitarra(560, 1560, .55);
};
const cuerda = (t, u) => {
  fondo('#cfeefa'); guitarra(540, 1250, 1.7);
  stroke([[540, 1000], [540 + u * 220, 1000 - u * 200]], 5);
  text('¡CLANG!', 540, 700 + u * 20, { font: '800 120px "Baloo 2"', fill: '#2A0E3B' });
};
const sorpresa = (t, u) => {
  fondo('#cfeefa');
  persona({ t, x: 540, y: 1850, s: 1.9, ...TU, look: [0, -.2], boca: { o: .8 }, ceja: .9, temblor: 1 });
};
const discusion = (t, u) => {
  fondo('#c06a3a'); fillOnly(rect(-400, 1500, W + 800, 800), '#4a2410', { boil: 0 });
  shape(rect(40, 360, 240, 1160), { fill: '#6b3f1a' });
  persona({ t, x: 760, y: 1800, s: 1.15, ...ABU, face: -1, look: [-.8, 0], boca: { o: .5 }, ceja: .6, brazos: 'adelante' });
  persona({ t, x: 330 - u * 60, y: 1800, s: 1.1, ...TU, look: [.8, 0], boca: { sm: -.3 }, ceja: .4 });
  guitarra(330 - u * 60, 1500, .5);
};
const altarVolteado = (t, u) => {
  fondo('#6a3a22'); fillOnly(rect(-400, 1500, W + 800, 800), '#2a1408', { boil: 0 });
  altarVolt(t, 540, 1150);
};
const manos = (t, u) => {
  fondo('#4a2410'); guitarra(540, 1150, 1.9);
  shape(ell(430, 1250 + Math.sin(t * 6) * 8, 70, 40, 16), { fill: TU.piel });
  shape(ell(660, 1050, 70, 40, 16), { fill: TU.piel });
};
const puenteEsc = (t, u) => {
  fondo('#2A0E3B');
  cielo(['#2A0E3B', '#4b2a75', '#7C5CFF'], -400, 1000);
  puente(t, 1250); petalos(t, u);
  persona({ t, x: 200 + u * 600, y: 1260, s: .9, ...TU, look: [1, 0], boca: {} });
};
const luz = (t, u) => {
  fondo('#2A0E3B');
  cielo(['#00C2A8', '#FF4FA3', '#7C5CFF', '#2A0E3B'], -400, 1500);
  puente(t, 1300); petalos(t, u);
  fillOnly(ell(540, 900, 260 + u * 200, 260 + u * 200, 32), '#FFF3D6', { boil: .5 });
  persona({ t, x: 540, y: 1310, s: .8, ...TU, look: [0, -.5], boca: { o: .3 } });
};
const guia = (t, u) => {
  fondo('#2A0E3B');
  cielo(['#2A0E3B', '#4b2a75', '#7C5CFF'], -400, 1000);
  puente(t, 1300); petalos(t, u);
  perro(820, 1330, 1.4, t);
  persona({ t, x: 240, y: 1320, s: .9, ...TU, look: [1, 0], boca: { o: .3 } });
};
const muertos = (t, u) => {
  fondo('#2A0E3B');
  cielo(['#2A0E3B', '#4a1f6e', '#00C2A8', '#FF4FA3'], -400, 1100);
  fillOnly(rect(-400, 1300, W + 800, 900), '#2A0E3B', { boil: 0 });
  siluetas(t);
  persona({ t, x: 540, y: 1850, s: 1.1, ...TU, look: [0, -.3], boca: { o: .2 } });
};
const reloj = (t, u) => {
  fondo('#2A0E3B');
  cielo(['#FF4FA3', '#7C5CFF', '#2A0E3B'], -400, 1300);
  const cx = 540, cy = 700;
  shape(ell(cx, cy, 260, 260, 40), { fill: '#FFF3D6' });
  const a = -1.2 + u * 1.6;
  stroke([[cx, cy], [cx + Math.cos(a) * 190, cy + Math.sin(a) * 190]], 14);
  stroke([[cx, cy], [cx, cy - 130]], 18);
  fillOnly(ell(160, 1150 + u * 300, 90, 90, 24), '#F2A81D', { boil: .3 });
  fillOnly(rect(-400, 1400, W + 800, 800), '#2A0E3B', { boil: 0 });
  persona({ t, x: 540, y: 1850, s: 1.1, ...TU, look: [0, -.6], boca: {} });
};
const plazaMuertos = (t, u) => {
  fondo('#2A0E3B');
  cielo(['#2A0E3B', '#4a1f6e', '#7C5CFF'], -400, 1000);
  fillOnly(rect(-400, 1400, W + 800, 800), '#2A0E3B', { boil: 0 });
  puerta(540, 1450, 0);
  persona({ t, x: 300, y: 1850, s: 1.0, ...TU, look: [.8, -.2], boca: {} });
  perro(820, 1850, 1.2, t);
};
const puertaCierra = (t, u) => {
  fondo('#2A0E3B'); puerta(540, 1600, Math.min(1, u * 1.5));
  shape(ell(700, 1380, 60, 40, 16), { fill: TU.piel });
};
const salaFin = (t, u) => { casaAltar(t, u); };

export const ESCENAS = { sala1, casaAltar, reaccionTu, guitarraSec, plaza, cuerda, sorpresa, discusion, altarVolteado, manos, puenteEsc, luz, guia, muertos, reloj, plazaMuertos, puertaCierra, salaFin };

export const PLANOS = [
  { frase: 3, escena: 'sala1', cam: [540, 1200, 1.0, 1.12], musica: 'calma', tag: ['CASA · DÍA DE MUERTOS', 'músico escondido'] },
  { frase: 4, escena: 'guitarraSec', cam: [540, 1200, 1.0, 1.15], musica: 'calma' },
  { frase: 5, escena: 'reaccionTu', cam: [540, 1300, 1.0, 1.1], musica: 'calma' },
  { frase: 6, escena: 'plaza', cam: [540, 1300, 1.0, 1.15], wipe: true, musica: 'panico', tag: ['PLAZA · DE DÍA', 'frente a todos'] },
  { frase: 7, escena: 'cuerda', cam: [540, 1200, 1.0, 1.2], temblor: 1, musica: 'panico', sfx: [['boom', 0]] },
  { frase: 8, escena: 'discusion', cam: [540, 1300, 1.0, 1.15], wipe: true, musica: 'tension', tag: ['CASA · DISCUSIÓN', 'familia exige'] },
  { frase: 9, escena: 'manos', cam: [540, 1200, 1.0, 1.15], musica: 'tension' },
  { frase: 10, escena: 'puenteEsc', cam: [540, 1300, 1.0, 1.15], wipe: true, musica: 'tension', tag: ['PUENTE · NOCHE', 'cruce'] },
  { frase: 11, escena: 'muertos', cam: [540, 1300, 1.0, 1.15], wipe: true, musica: 'silencio', tag: ['MUNDO DE LOS MUERTOS · NOCHE', 'una sola noche'] },
  { frase: 12, escena: 'guia', cam: [540, 1300, 1.0, 1.15], wipe: true, musica: 'tension', tag: ['PUENTE · GUÍA', 'perro ocre'] },
  { frase: 13, escena: 'reloj', cam: [540, 1000, 1.0, 1.2], musica: 'tension', sfx: [['tick', 0]] },
  { frase: 14, escena: 'puertaCierra', cam: [540, 1300, 1.0, 1.15], musica: 'panico', temblor: 0.5 }
];
