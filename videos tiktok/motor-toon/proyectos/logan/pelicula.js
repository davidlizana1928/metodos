// pelicula.js · ESTA PELÍCULA (2017)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'ESTA PELÍCULA';
export const SUB = '2017';
export const GENERO = 'accion';
export const PALETA = { acento: '#D98E2B', oscuro: '#2A1E17', claro: '#EADBC4' };
export const PORTAL = ['#7A2E1F', '#C9B27A', '#4F6A73'];

// —— FICHA DE CONTINUIDAD
const TU = { piel: '#B07A55', pelo: '#9A9590', peinado: 'corto', barba: '#9A9590', top: '#3B3B3F', pant: '#15151a', zap: '#4a3322' };
const MAE = { piel: '#E3C6AE', peinado: 'calvo', top: '#5C6B48', pant: '#6b5a40', zap: '#3a2a22', lentes: true };
const ENF = { piel: '#8C5A3C', pelo: '#2a1c16', peinado: 'largo', top: '#8FB3C2', pant: '#8FB3C2', zap: '#4a3322', chal: '#6b4a32' };
const CAZ = { piel: '#ecc9a6', pelo: '#d9b45a', peinado: 'corto', top: '#B9A57E', pant: '#6a5a40', zap: '#2a2228' };
const MORADO = '#5E3F7A', NAR = '#E07A2E', ACE = '#C8CCD0', OX = '#8A4B2A';

const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const suelo = (y, c) => fillOnly(rect(-400, y, W + 800, 1200), c, { boil: 0 });
const bloque = (x, y, w, h, c) => fillOnly(rect(x, y, w, h), c, { boil: .2 });

// Limusina negra gastada, faro roto (x,y = suelo, centro)
const limu = (x, y, s = 1, face = 1, t = 0) => {
  push(); translate(x, y + Math.sin(t * 30) * 2 * (s > 0)); scale(s * face, s);
  fillOnly(ell(0, 0, 420, 20, 24), 'rgba(0,0,0,.3)', { boil: 0 });
  shape(rr(-420, -150, 840, 110, 30), { fill: '#151515' });
  shape(spline([[-260, -150], [-200, -250], [140, -250], [230, -150]]), { fill: '#151515' });
  shape(spline([[-230, -158], [-185, -232], [-120, -232], [-120, -158]]), { fill: '#4F6A73' });
  shape(spline([[-90, -158], [-90, -232], [120, -232], [200, -158]]), { fill: '#4F6A73' });
  dot(390, -105, 20, '#EADBC4'); stroke([[380, -120], [400, -92]], 5, { line: '#151515' });
  for (const wx of [-260, 250]) { dot(wx, -30, 56, '#0c0c0c'); dot(wx, -30, 24, '#8a8f99'); }
  pop();
};
// Garras: 3 hojas desde un puño en (x,y); u 0..1 cuánto salen
const garras = (x, y, u, s = 1, dir = 1) => {
  for (let k = -1; k <= 1; k++) {
    const L = 360 * u * s;
    shape([[x, y + k * 36 * s - 8 * s], [x + dir * L, y + k * 36 * s - 3 * s], [x, y + k * 36 * s + 8 * s]], { fill: ACE });
  }
};
const puno = (x, y, s = 1) => { shape(rr(x - 110 * s, y - 80 * s, 200 * s, 170 * s, 50 * s), { fill: TU.piel }); for (let k = 0; k < 3; k++) stroke([[x + 20 * s, y - 50 * s + k * 50 * s], [x + 90 * s, y - 50 * s + k * 50 * s]], 5, { line: '#7a4a30' }); };
const mochila = (x, y, s = 1) => {
  shape(rr(x - 110 * s, y - 220 * s, 220 * s, 260 * s, 50 * s), { fill: MORADO });
  shape(rr(x - 70 * s, y - 120 * s, 140 * s, 90 * s, 20 * s), { fill: '#4a3066' });
  shape(spline([[x, y - 190 * s], [x + 18 * s, y - 150 * s], [x + 60 * s, y - 148 * s], [x + 28 * s, y - 122 * s], [x + 38 * s, y - 78 * s], [x, y - 104 * s], [x - 38 * s, y - 78 * s], [x - 28 * s, y - 122 * s], [x - 60 * s, y - 148 * s], [x - 18 * s, y - 150 * s]]), { fill: '#EADBC4' });
};
const frasco = (x, y, s = 1) => { shape(rr(x - 40 * s, y - 110 * s, 80 * s, 110 * s, 12), { fill: NAR }); shape(rr(x - 46 * s, y - 140 * s, 92 * s, 36 * s, 10), { fill: '#fff' }); };
const tanque = (x, y, s = 1, volcado = false) => {
  push(); translate(x, y); scale(s); if (volcado) { ell(0, 0, 1, 1, 0); }
  shape(rr(-170, -520, 340, 420, 40), { fill: OX });
  for (let k = 0; k < 4; k++) stroke([[-170, -480 + k * 100], [170, -480 + k * 100]], 5, { line: '#5a2f1a' });
  for (const lx of [-130, 130]) stroke([[lx, -100], [lx + (lx < 0 ? -30 : 30), 0]], 14, { line: '#5a2f1a' });
  pop();
};
const sol = (x, y, r, c) => dot(x, y, r, c);
const luces = (y, n, c) => { for (let k = 0; k < n; k++) { const x = 140 + k * 260; fillOnly(ell(x, y, 40, 40, 16), c, { boil: .1 }); } };

// 1. baño de motel
const bano = (t, u) => {
  fondo('#6f9a86'); suelo(1550, '#9c9a7a');
  for (let k = 0; k < 8; k++) for (let j = 0; j < 8; j++) stroke([[k * 140, j * 140], [k * 140 + 140, j * 140]], 2, { line: '#5a8470' });
  shape(rr(180, 380, 720, 820, 40), { fill: '#d8d2b0' }); shape(rr(210, 410, 660, 760, 30), { fill: '#a9c3bd' });
  stroke([[260, 520], [420, 440]], 10, { line: '#e9f2ef' });
  fillOnly(ell(540, 160, 90, 40, 14), '#E2C23A', { boil: 0 }); fillOnly([[470, 200], [610, 200], [760, 900], [320, 900]], 'rgba(226,194,58,.16)', { boil: .5 });
  persona({ t, x: 540, y: 1900, ...TU, look: [0, -.2], boca: { sm: -.2 }, brazos: 'adelante', ceja: -.2 });
};
const corte = (t, u) => {
  fondo('#6f9a86');
  shape(rr(120, 780, 840, 360, 160), { fill: TU.piel }); stroke([[240, 960], [520, 940], [840, 970]], 12, { line: '#8a1f1f' });
  shape(rr(120, 700, 840, 110, 50), { fill: '#d8d2b0' }); stroke([[200, 690], [460, 700], [700, 690]], 14, { line: '#b9b3a0' });
  shape(rr(300 - u * 40, 900, 200, 70, 30), { fill: '#d8d2b0' });
};
const reacTu = (t, u) => { fondo('#6f9a86'); persona({ t, x: 540, y: 1900, s: 2.1, ...TU, look: [0, .1], boca: { sm: -.3 }, ceja: -.4, lid: .5 }); };
// 2. carretera noche
const rutaNoche = (t, u) => {
  fondo('#16223d'); cielo(['#16223d', '#1e2f55', '#2c3f69'], -400, 1300); suelo(1250, '#0e0e14');
  for (let k = 0; k < 5; k++) { const x = 140 + k * 250; stroke([[x, 1250], [x, 700]], 10, { line: '#0a0a10' }); fillOnly(ell(x, 690, 46, 22, 14), '#D98E2B', { boil: .1 }); fillOnly([[x - 30, 700], [x + 30, 700], [x + 120, 1250], [x - 120, 1250]], 'rgba(217,142,43,.16)', { boil: .4 }); }
  for (let k = 0; k < 6; k++) bloque(((k * 300 - t * 160) % 1500) - 200, 1520, 150, 18, '#E8DDB0');
  limu(540 + Math.sin(t * 2) * 8, 1480, 1.1, 1, t);
};
const volante = (t, u) => {
  fondo('#10192e'); suelo(1450, '#0b0b10');
  shape(rr(40, 1100, 1000, 700, 30), { fill: '#151515' }); shape(spline([[60, 1180], [540, 1010], [1020, 1180], [540, 1320]]), { fill: '#222' });
  fillOnly([[300, 380], [780, 380], [900, 900], [180, 900]], 'rgba(217,142,43,.14)', { boil: .5 });
  persona({ t, x: 540, y: 1750, s: 1.55, ...TU, look: [0, 0], boca: {}, brazos: 'adelante', ceja: .1, lid: .3 });
  stroke([[240, 1290], [840, 1290]], 14, { line: '#333' });
};
const fiesta = (t, u) => {
  fondo('#16223d'); suelo(1500, '#0e0e14'); shape(rr(40, 560, 1000, 600, 40), { fill: '#151515' });
  for (let k = 0; k < 3; k++) { const x = 200 + k * 320; fillOnly(rr(x - 70, 800, 140, 340, 56), '#0b0b12', { boil: .3 }); dot(x, 720, 66, '#0b0b12'); }
  persona({ t, x: 880, y: 1820, ...TU, face: -1, look: [-1, .1], boca: {}, brazos: 'adelante' });
  for (let k = 0; k < 5; k++) dot(150 + k * 200, 380 + (k % 2) * 60, 14, ['#D98E2B', '#7A2E1F', '#4F6A73'][k % 3]);
};
// 3. farmacia
const billetes = (t, u) => {
  fondo('#EADBC4'); suelo(1300, '#8A4B2A'); bloque(0, 1250, W, 70, '#6a3a20');
  for (let k = 0; k < 6; k++) { push(); translate(200 + k * 140, 1180 - (k % 3) * 18); shape(rr(-100, -50, 200, 110, 10), { fill: '#a3b88a' }); dot(0, 5, 24, '#7e946a'); pop(); }
  shape(rr(120, 780, 840, 260, 20), { fill: '#d8c9a8' });
  persona({ t, x: 540, y: 1960, s: 1.8, ...TU, look: [0, .8], boca: {}, brazos: 'adelante' });
};
const pastillas = (t, u) => {
  fondo('#EADBC4'); suelo(1500, '#8A4B2A');
  puno(540, 1000 - u * 40, 1.1); frasco(640, 1040 - u * 40, 1.6);
  fillOnly(ell(520, 1500, 300, 30, 18), 'rgba(0,0,0,.18)', { boil: 0 });
};
const tanqueInt = (t, u) => {
  fondo('#3a2316'); suelo(1520, '#5a3a24');
  for (let k = 0; k < 5; k++) stroke([[0, 300 + k * 260], [W, 300 + k * 260]], 6, { line: '#2a180e' });
  fillOnly([[380, 0], [700, 0], [900, 1500], [180, 1500]], 'rgba(234,219,196,.1)', { boil: .5 });
  sillon(540, 1560, 1.5, '#7a4a3a');
  persona({ t, x: 540, y: 1700, s: 1.3, pose: 'sentada', ...MAE, look: [0, .2], boca: {}, brazos: 'regazo', lid: .5 });
  shape(rr(380, 1380, 330, 120, 20), { fill: '#6b5a40' });
};
const reacMae = (t, u) => { fondo('#3a2316'); persona({ t, x: 540, y: 1900, s: 2.1, ...MAE, look: [.8, -.2], boca: {}, lid: .6, temblor: u > .6 ? .4 : 0 }); };
// 4. desierto
const desierto = (t, u) => {
  cielo(['#7a3a52', '#a85a5a', '#D98E2B', '#ecb86a'], -400, 1250); suelo(1250, '#c9a86c');
  sol(800, 1000, 160, '#ffe3a0');
  tanque(300, 1350, 1.1);
  bloque(640, 800, 60, 450, '#6a3a2a'); bloque(760, 900, 40, 350, '#6a3a2a'); bloque(620, 1150, 280, 100, '#7a4a38');
  limu(780, 1560, .55, -1, t);
};
const ondas = (t, u) => {
  desierto(t, u);
  for (let k = 0; k < 4; k++) { const r = 120 + ((t * 220 + k * 120) % 480); stroke([[300 - r, 1000], [300, 1000 - r * .8], [300 + r, 1000]], 8, { line: 'rgba(130,70,200,.7)' }); }
};
const tiembla = (t, u) => {
  fondo('#46285e'); suelo(1500, '#c9a86c');
  for (let k = 0; k < 5; k++) { const r = 200 + k * 160 + (t * 160 % 160); stroke([[540 - r, 1000], [540, 1000 - r], [540 + r, 1000]], 8, { line: '#8a5ac8' }); }
  persona({ t, x: 540, y: 1900, s: 1.3, ...TU, pose: 'arrodillada', look: [0, .5], boca: { o: .5 }, brazos: 'arriba', ceja: -.6, lid: .6, temblor: 3 });
};
// 5. estacionamiento
const estac = (t, u) => {
  fondo('#d8d4c8'); cielo(['#fff6d8', '#f6ecd0'], -400, 700); suelo(900, '#8d8d8a');
  for (let k = 0; k < 5; k++) stroke([[100 + k * 230, 1000], [40 + k * 230, 1500]], 8, { line: '#fff' });
  limu(700, 1500, 1, -1, t);
  persona({ t, x: 190 + Math.min(1, u * 2) * 20, y: 1870, ...ENF, look: [1, 0], boca: {}, brazos: 'adelante' });
};
const sobre = (t, u) => {
  fondo('#8d8d8a'); shape(rr(120, 900, 840, 600, 20), { fill: '#EADBC4' });
  for (let k = 0; k < 5; k++) { push(); translate(200 + k * 150, 860 - u * 40 + (k % 2) * 20); shape(rr(-90, -40, 180, 100, 10), { fill: '#a3b88a' }); dot(0, 10, 22, '#7e946a'); pop(); }
  shape(rr(300, 1000, 480, 360, 30), { fill: '#d6b97a' });
};
const mochilaEs = (t, u) => {
  fondo('#d8d4c8'); suelo(1300, '#8d8d8a'); shape(rr(60, 760, 960, 540, 60), { fill: '#7a2e1f' }); shape(rr(100, 800, 880, 100, 30), { fill: '#4F6A73' });
  mochila(540 + (1 - Math.min(1, u * 2)) * 60, 1250, 1.5);
  persona({ t, x: 150, y: 1950, s: 1.0, ...ENF, look: [1, .2], boca: {}, brazos: 'adelante' });
};
const reacTu2 = (t, u) => { fondo('#d8d4c8'); persona({ t, x: 540, y: 1900, s: 2.1, ...TU, look: [-.5, 0], boca: { sm: -.2 }, ceja: -.5, lid: .5 }); };
// 6. cazador
const cazador = (t, u) => {
  cielo(['#c98a62', '#e0b078', '#ecd09a'], -400, 1250); suelo(1250, '#c9a86c');
  limu(760, 1520, 1.0, -1, t);
  persona({ t, x: 330, y: 1880, ...CAZ, face: 1, look: [1, 0], boca: { sm: .6 }, brazos: 'cruzados', ceja: .3 });
};
const brazoMetal = (t, u) => {
  fondo('#c98a62'); suelo(1350, '#a98858');
  shape(rr(180, 800, 720, 220, 100), { fill: '#d8dde0' }); shape(rr(200, 830, 680, 80, 40), { fill: '#f4f6f6' });
  for (let k = 0; k < 4; k++) stroke([[300 + k * 150, 800], [300 + k * 150, 1020]], 6, { line: '#8a9096' });
  shape(rr(120, 760 - u * 20, 120, 300, 40), { fill: '#b9a57e' });
};
const camionetas = (t, u) => {
  cielo(['#c98a62', '#e0b078', '#ecd09a'], -400, 1000); suelo(1000, '#c9a86c');
  for (let k = 0; k < 3; k++) { const x = 220 + k * 320 + Math.sin(t * 8 + k) * 4, y = 1150 + k * 20; fillOnly(ell(x - 40, y - 20, 160, 60, 20), 'rgba(236,208,154,.7)', { boil: .4 }); shape(rr(x - 100, y - 70, 200, 70, 14), { fill: '#3a3a40' }); dot(x - 60, y + 5, 20, '#111'); dot(x + 60, y + 5, 20, '#111'); }
  persona({ t, x: 540, y: 1900, s: 1.3, ...CAZ, look: [0, -.2], boca: { sm: .5 }, brazos: 'cruzados' });
};
// 7. interior tanque: marcas
const marcas = (t, u) => {
  fondo('#2a180e'); shape(rr(80, 200, 920, 1500, 20), { fill: '#6a3a22' });
  for (let k = 0; k < 4; k++) stroke([[260 + k * 150, 380], [200 + k * 150, 1500]], 12, { line: '#2a180e' });
  for (let k = 0; k < 4; k++) stroke([[262 + k * 150, 380], [210 + k * 150, 1500]], 4, { line: ACE });
  fillOnly([[500, 0], [1000, 0], [1000, 1500]], 'rgba(255,255,255,.12)', { boil: .5 });
  stroke([[300, 150], [780, 150]], 8, { line: '#8a4b2a' });
};
const miraGarras = (t, u) => {
  fondo('#2a180e'); fillOnly([[0, 0], [700, 0], [300, 1900]], 'rgba(255,255,255,.1)', { boil: .5 });
  persona({ t, x: 380, y: 1900, s: 1.6, ...TU, look: [.6, .8], boca: { o: .3 }, brazos: 'adelante', ceja: -.4, lid: .5 });
  garras(560, 1380, Math.min(1, u * 3), 1);
};
const mapa = (t, u) => {
  fondo('#2a180e'); fillOnly([[300, 0], [800, 0], [1000, 1900], [100, 1900]], 'rgba(255,255,255,.1)', { boil: .5 });
  shape(rr(140, 560, 800, 780, 12), { fill: '#EADBC4' });
  stroke([[140, 950], [940, 950]], 4, { line: '#b9a47e' }); stroke([[540, 560], [540, 1340]], 4, { line: '#b9a47e' });
  const p = Math.min(1, u * 2); stroke([[330, 1200], [440, 1000], [520, 780]], 8, { line: '#9a8a66' });
  stroke([[470, 700], [570, 800]], 18 * p, { line: '#c0291f' }); stroke([[570, 700], [470, 800]], 18 * p, { line: '#c0291f' });
  shape(rr(220, 1400, 420, 280, 14), { fill: '#d6b97a' }); shape(rr(250, 1430, 360, 80, 10), { fill: '#a4423a' });
};
const reacTu3 = (t, u) => { fondo('#2a180e'); persona({ t, x: 540, y: 1900, s: 2.1, ...TU, look: [0, 0], boca: { o: .5 }, ceja: -.7, lid: .9 }); };
// 8. carretera día
const rutaDia = (t, u) => {
  cielo(['#8fc4e8', '#aed6f0', '#d0e8f4'], -400, 1050); suelo(1050, '#c9b24a');
  fillOnly([[-100, 1050], [300, 1050], [260, 800], [-100, 900]], '#8a6a3a', { boil: 0 }); fillOnly([[500, 1050], [1200, 1050], [1200, 780], [800, 880]], '#8a6a3a', { boil: 0 });
  shape([[420, 1050], [660, 1050], [1000, 1900], [80, 1900]], { fill: '#4a4a4f' });
  for (let k = 0; k < 5; k++) { const y = 1100 + ((k * 170 + t * 260) % 800); stroke([[540, y], [540, y + 70]], 8 + (y - 1050) / 60, { line: '#E8DDB0' }); }
  limu(540, 1560, .75, 1, t);
};
const interiorDia = (t, u) => {
  fondo('#8fc4e8'); suelo(1500, '#5a4a3a'); shape(rr(40, 1000, 1000, 800, 30), { fill: '#151515' });
  persona({ t, x: 760, y: 1800, s: 1.3, ...TU, face: -1, look: [-1, .1], boca: {}, brazos: 'adelante' });
  persona({ t, x: 280, y: 1850, s: 1.1, pose: 'sentada', ...MAE, face: 1, look: [0, .6], boca: {}, lid: .9 });
  mochila(520, 1800, .8);
};
const letrero = (t, u) => {
  cielo(['#8fc4e8', '#aed6f0'], -400, 1100); suelo(1100, '#c9b24a');
  stroke([[540, 1100], [540, 600]], 22, { line: '#6a4a2a' }); shape(rr(240, 380, 600, 260, 20), { fill: '#2f6a46' });
  stroke([[320, 510], [740, 510]], 30, { line: '#fff' }); stroke([[640, 450], [750, 510], [640, 570]], 26, { line: '#fff' });
};
// 9. casa de campo
const motel = (t, u) => {
  fondo('#16223d'); suelo(1500, '#2a2f45'); bloque(100, 700, 880, 800, '#7a4a3a'); bloque(100, 640, 880, 80, '#4a2a22');
  const on = Math.floor(t * 4) % 2; shape(rr(280, 300, 520, 200, 20), { fill: '#2A1E17' });
  fillOnly(rr(310, 330, 460, 140, 10), on ? '#E8506a' : '#7a2e3a', { boil: 0 });
  for (let k = 0; k < 3; k++) fillOnly(rect(200 + k * 280, 860, 160, 220), (u > .3 + k * .22) ? '#E2C23A' : '#3a3f58', { boil: 0 });
  limu(1300 - u * 1000, 1640, .6, -1, t);
  if (u > .5) { text('ABIERTO', 540, 400, { font: '800 56px "Baloo 2"', fill: '#fff' }); }
};
const cocinaC = (t, u) => {
  fondo('#c98a4a'); suelo(1500, '#8a5a2b'); ventana(820, 600, 240, 320);
  mesa(540, 1500, 760, 260, '#a4423a'); 
  for (let k = 0; k < 3; k++) { const x = 300 + k * 220; shape(ell(x, 1470, 90, 22, 14), { fill: '#fff' }); fillOnly(ell(x, 1420, 40, 30, 12), '#E8C27a', { boil: .3 }); stroke([[x, 1380], [x + 10, 1300 - (t * 40 + k * 20) % 60]], 5, { line: 'rgba(255,255,255,.6)' }); }
  frasco(780, 1480, .5);
  persona({ t, x: 300, y: 1620, s: .95, pose: 'sentada', ...TU, look: [1, .5], boca: { sm: .2 }, face: 1 });
};
const reacTu4 = (t, u) => { fondo('#c98a4a'); persona({ t, x: 540, y: 1900, s: 2.1, ...TU, look: [0, .1], boca: { sm: .5 }, ceja: .4, lid: .3 }); };
// 10. ventana noche
const vent = (t, u) => {
  fondo('#0a0d16'); shape(rr(100, 400, 880, 1100, 20), { fill: '#16223d' }); stroke([[540, 400], [540, 1500]], 18, { line: '#4a2a22' }); stroke([[100, 950], [980, 950]], 18, { line: '#4a2a22' });
  for (let k = 0; k < 8; k++) stroke([[100 + k * 120, 1500], [100 + k * 120, 1250]], 14, { line: '#2f5a32' });
  persona({ t, x: 540, y: 1960, s: 1.7, ...TU, face: 1, look: [.6, -.1], boca: { o: .3 }, brazos: 'arriba', ceja: -.4, lid: .7 });
};
const faros = (t, u) => {
  fondo('#0a0d16'); suelo(1200, '#1d3a22');
  for (let k = 0; k < 7; k++) stroke([[40 + k * 160, 1200], [60 + k * 160, 900]], 22, { line: '#2f5a32' });
  for (let k = 0; k < 3; k++) { const x = 220 + k * 320 + (1 - u) * 10, y = 1150 + k * 40; fillOnly([[x, y], [x - 160, y - 260], [x + 160, y - 260]], 'rgba(255,255,255,.2)', { boil: .4 }); dot(x - 40, y, 22, '#fff'); dot(x + 40, y, 22, '#fff'); }
};
const punoGarras = (t, u) => {
  fondo('#0a0d16'); puno(400, 1000, 1.6); garras(540, 1000, Math.min(1, u * 1.4), 1.6);
};
// sala final: lo arma el motor; sin escena propia
export const ESCENAS = { bano, corte, reacTu, rutaNoche, volante, fiesta, billetes, pastillas, tanqueInt, reacMae, desierto, ondas, tiembla, estac, sobre, mochilaEs, reacTu2, cazador, brazoMetal, camionetas, marcas, miraGarras, mapa, reacTu3, rutaDia, interiorDia, letrero, motel, cocinaC, reacTu4, vent, faros, punoGarras };

// frases (n): 3 Hace siglos / 4 heridas / 5 2029 / 6 limusina / 7 cada peso / 8 remedios / 9 tanque / 10 mente falla / 11 tiembla
// 12 un día / 13 enfermera / 14 dinero / 15 pasajera / 16 brazo metal / 17 ejército / 18 no sabes / 19 garras / 20 rabia / 21 mapa
// 22 subes / 23 viaje / 24 hoteles / 25 primera vez / 26 mesa / 27 justo / 28 luces
export const PLANOS = [
  { frase: 3, escena: 'bano', cam: [540, 1150, 1.0, 1.15], musica: 'tema', tag: ['MOTEL · DE MADRUGADA', 'ya no sana'] },
  { frase: 4, escena: 'corte', cam: [540, 950, 1.0, 1.3], musica: 'calma' },
  { frase: 5, escena: 'rutaNoche', cam: [540, 1200, 1.0, 1.25], wipe: true, musica: 'calma', tag: ['FRONTERA · 2029', 'casi no quedan mutantes'] },
  { frase: 6, escena: 'volante', cam: [540, 1300, 1.0, 1.2], musica: 'calma' },
  { frase: 7, escena: 'billetes', cam: [540, 1300, 1.0, 1.2], wipe: true, musica: 'calma' },
  { frase: 8, escena: 'pastillas', cam: [540, 1100, 1.0, 1.3], musica: 'calma' },
  { frase: 9, escena: 'tanqueInt', cam: [540, 1300, 1.0, 1.2], wipe: true, musica: 'tension', tag: ['TANQUE · DESIERTO', 'tu maestro, lee mentes'] },
  { frase: 10, escena: 'reacMae', cam: [540, 1500, 1.0, 1.25], musica: 'tension', temblor: .5 },
  { frase: 11, escena: 'ondas', cam: [540, 1100, 1.0, 1.2], wipe: true, musica: 'tension', temblor: .6 },
  { frase: 12, escena: 'tiembla', cam: [540, 1300, 1.0, 1.2], musica: 'tension', temblor: .8 },
  { frase: 13, escena: 'estac', cam: [540, 1400, 1.0, 1.15], wipe: true, musica: 'calma', tag: ['CIUDAD · MEDIODÍA', 'una enfermera pide ayuda'] },
  { frase: 14, escena: 'sobre', cam: [540, 1100, 1.0, 1.3], musica: 'calma' },
  { frase: 15, escena: 'mochilaEs', cam: [540, 1300, 1.0, 1.25], musica: 'calma' },
  { frase: 16, escena: 'cazador', cam: [540, 1400, 1.0, 1.2], wipe: true, musica: 'tension', tag: ['DESIERTO · CAZADOR', 'brazo de metal'] },
  { frase: 17, escena: 'camionetas', cam: [540, 1300, 1.0, 1.2], musica: 'tension', temblor: .4 },
  { frase: 18, escena: 'reacTu2', cam: [540, 1500, 1.0, 1.2], musica: 'tension' },
  { frase: 19, escena: 'marcas', cam: [540, 1000, 1.0, 1.2], wipe: true, musica: 'silencio' },
  { frase: 20, escena: 'miraGarras', cam: [540, 1300, 1.0, 1.25], musica: 'silencio', temblor: .5 },
  { frase: 21, escena: 'mapa', cam: [540, 1100, 1.0, 1.25], musica: 'silencio' },
  { frase: 22, escena: 'rutaDia', cam: [540, 1300, 1.0, 1.25], wipe: true, musica: 'tema', tag: ['RUMBO AL NORTE', 'un viaje que juraste no hacer'] },
  { frase: 23, escena: 'interiorDia', cam: [540, 1450, 1.0, 1.2], musica: 'tema' },
  { frase: 24, escena: 'motel', cam: [540, 1000, 1.0, 1.2], wipe: true, musica: 'calma', tag: ['CASA DE CAMPO · NOCHE', 'una familia les abre la puerta'] },
  { frase: 25, escena: 'cocinaC', cam: [540, 1400, 1.0, 1.2], musica: 'calma' },
  { frase: 26, escena: 'reacTu4', cam: [540, 1500, 1.0, 1.2], musica: 'calma' },
  { frase: 27, escena: 'vent', cam: [540, 1300, 1.0, 1.2], wipe: true, musica: 'panico', temblor: .3 },
  { frase: 28, escena: 'faros', cam: [540, 1100, 1.0, 1.3], musica: 'panico', temblor: .5 }
];
