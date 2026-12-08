// pelicula.js · BOHEMIAN RHAPSODY (2018) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'BOHEMIAN\nRHAPSODY';
export const SUB = '2018';
export const GENERO = 'drama';           // ritmo: un cambio visual cada ~2.8 s
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = { acento: '#E8B53A', oscuro: '#1B1530', claro: '#F2E9DC' };
export const PORTAL = ['#C0392B', '#F5D06F', '#2E86AB'];

// —— FICHA DE CONTINUIDAD
const TU1 = { piel: '#d9a878', pelo: '#15121a', peinado: 'ondulado', top: '#2E5C8A', pant: '#2E5C8A', zap: '#2a2228' };
const TU2 = { piel: '#d9a878', pelo: '#15121a', peinado: 'corto', top: '#F2E9DC', pant: '#F2E9DC', zap: '#2a2228', chal: '#F2E9DC' };
const PADRE = { piel: '#e8c4a0', pelo: '#8a8a8a', peinado: 'calvo', barba: '#8a8a8a', top: '#6B4A2B', pant: '#4a3a2a', zap: '#2a2228' };
const GUI = { piel: '#f0d0b0', pelo: '#5a3a22', peinado: 'largo', top: '#5E6B2F', pant: '#3a3a44', zap: '#2a2228' };
const BAT = { piel: '#f2d2b0', pelo: '#d8b860', peinado: 'largo', top: '#C0392B', pant: '#3a3a44', zap: '#2a2228' };
const BAJ = { piel: '#e8c4a0', pelo: '#5a3a22', peinado: 'corto', top: '#8FB8D8', pant: '#3a3a44', zap: '#2a2228' };
const JEFE = { piel: '#e8c4a0', pelo: '#3a3a3a', peinado: 'corto', top: '#5A5A66', pant: '#5A5A66', zap: '#15151a' };
const MORADO = '#1B1530', MARFIL = '#F2E9DC', ORO = '#E8B53A';

const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const suelo = (y, c) => fillOnly(rect(-400, y, W + 800, 1200), c, { boil: 0 });
const L = (c = '#15151a') => ({ line: c });
const cuaderno = (x, y, s = 1, t = 0) => {
  shape(rr(x - 170 * s, y - 120 * s, 340 * s, 240 * s, 14), { fill: MORADO, line: '#0a0814' });
  shape(rr(x - 150 * s, y - 100 * s, 290 * s, 200 * s, 8), { fill: MARFIL });
  for (let k = 0; k < 4; k++) stroke([[x - 110 * s, y - 50 * s + k * 34 * s], [x + 100 * s - (k % 2) * 50 * s, y - 50 * s + k * 34 * s]], 4);
};
const nota = (x, y, s = 1) => { dot(x, y, 22 * s, MORADO); stroke([[x + 20 * s, y], [x + 20 * s, y - 90 * s], [x + 60 * s, y - 70 * s]], 8); };
const micro = (x, y, s = 1) => {
  stroke([[x, y], [x, y - 260 * s]], 14 * s, L('#15151a'));
  shape(ell(x, y - 290 * s, 40 * s, 52 * s, 20), { fill: '#c8ccd4' });
  stroke([[x - 40 * s, y - 20 * s], [x + 40 * s, y - 20 * s]], 12 * s);
};
const camioneta = (x, y, s = 1, t = 0) => {
  push(); translate(x, y); scale(s);
  shape(rr(-300, -330, 600, 300, 28), { fill: '#8FC4DA' });
  shape([[80, -330], [260, -330], [330, -200], [330, -40], [80, -40]].map(p => p), { fill: '#8FC4DA' });
  shape(rr(120, -300, 150, 100, 12), { fill: '#d8eef6' });
  shape(spline([[-220, -120], [-170, -150], [-120, -110], [-190, -80]]), { fill: '#b8683a' });
  shape(ell(-170, -30, 62, 62, 24), { fill: '#2a2228' }); dot(-170, -30, 24, '#c8ccd4');
  shape(ell(190, -30, 62, 62, 24), { fill: '#2a2228' }); dot(190, -30, 24, '#c8ccd4');
  pop();
};
const gallina = (x, y, s, t) => {
  push(); translate(x, y); scale(s);
  shape(ell(0, -110, 110, 90, 24), { fill: '#f6f0e6' });
  shape(ell(100, -200, 50, 50, 20), { fill: '#f6f0e6' });
  shape([[140, -200], [190, -185], [140, -170]], { fill: '#e8a020' });
  shape([[90, -250], [110, -290], [130, -250]], { fill: '#c0392b' });
  const open = Math.sin(t * 5) > .8 ? 2 : 9;
  shape(ell(112, -208, 12, open, 12), { fill: '#fff' }); dot(114, -208, 4);
  stroke([[-20, -30], [-20, 0]], 8); stroke([[30, -30], [30, 0]], 8);
  pop();
};
const radio = (x, y, s = 1) => {
  shape(rr(x - 130 * s, y - 90 * s, 260 * s, 180 * s, 20), { fill: '#8a5a2b' });
  shape(ell(x - 50 * s, y, 55 * s, 55 * s, 18), { fill: '#d9c9a0' });
  for (let k = 0; k < 3; k++) stroke([[x + 30 * s, y - 40 * s + k * 30 * s], [x + 100 * s, y - 40 * s + k * 30 * s]], 5);
  stroke([[x + 90 * s, y - 90 * s], [x + 160 * s, y - 200 * s]], 6);
};
const piano = (x, y, s = 1) => {
  shape(rr(x - 300 * s, y - 330 * s, 600 * s, 240 * s, 18), { fill: '#2a2228' });
  shape(rr(x - 300 * s, y - 130 * s, 600 * s, 80 * s, 8), { fill: MARFIL });
  for (let k = 1; k < 9; k++) stroke([[x - 300 * s + k * 66 * s, y - 130 * s], [x - 300 * s + k * 66 * s, y - 50 * s]], 4);
  shape(rr(x - 280 * s, y - 50 * s, 560 * s, 50 * s, 8), { fill: '#3a2a22' });
};
const ondas = (x, y, t, n = 3) => {
  for (let k = 0; k < n; k++) {
    const r = 80 + ((t * 160 + k * 90) % 270);
    stroke([[x + r * .3, y - r * .8], [x + r * .8, y - r * .3], [x + r, y], [x + r * .8, y + r * .3], [x + r * .3, y + r * .8]], 10, { line: ORO });
  }
};
const luces = (t, y0 = 300, y1 = 1050) => {
  for (let k = 0; k < 36; k++) { const x = 40 + (k % 12) * 90 + (k % 2) * 30, y = y0 + Math.floor(k / 12) * ((y1 - y0) / 3) + Math.sin(t * 4 + k) * 10; dot(x, y, 12 + (k % 3) * 3, k % 4 === 0 ? MARFIL : ORO); }
};

// —— ESCENAS
const casa = (t, u) => {
  fondo('#d9c9a8'); suelo(1550, '#8a5a3a');
  shape(rr(660, 560, 300, 1000, 10), { fill: '#6B4A2B' }); shape(rr(690, 600, 240, 960, 6), { fill: '#a8d0b8' });
  ventana(220, 800, 300, 380);
  persona({ t, x: 800, y: 1800, ...PADRE, face: -1, look: [-1, 0], boca: {}, ceja: -.3, brazos: 'cruzados' });
  persona({ t, x: 300 + Math.min(u * 3, 1) * 80, y: 1850, ...TU1, look: [1, 0], boca: { sm: -.2 }, brazos: 'adelante' });
};
const reacpadre = (t, u) => {
  fondo('#8a6a4a');
  persona({ t, x: 540, y: 1900, s: 2.1, ...PADRE, look: [0, .1], boca: { sm: -.4 }, ceja: -.5, lid: .15 });
};
const apreta = (t, u) => {
  fondo('#d9c9a8'); suelo(1600, '#8a5a3a');
  persona({ t, x: 540, y: 1900, s: 1.7, ...TU1, look: [0, .3], boca: { sm: .1 }, brazos: 'cruzados' });
  cuaderno(540, 1380 + Math.sin(t * 6) * 6, .9);
};
const dormi = (t, u) => {
  fondo(MORADO); suelo(1500, '#2a2048');
  shape(rr(120, 1350, 820, 220, 20), { fill: '#5a4a8a' });
  lampara(860, 1000, 520, 1);
  fillOnly(ell(760, 1100, 330, 300, 24), 'rgba(232,181,58,.25)', { boil: 0 });
  persona({ t, x: 480, y: 1560, s: .95, pose: 'sentada', ...TU1, look: [.3, .6], boca: {}, brazos: 'adelante' });
  cuaderno(640, 1330, .45);
  for (let k = 0; k < 3; k++) nota(600 + k * 90, 1160 - ((t * 60 + k * 60) % 260), .8);
};
const cuadins = (t, u) => {
  fondo(MORADO); fillOnly(ell(540, 1000, 480, 400, 30), 'rgba(232,181,58,.3)', { boil: 0 });
  cuaderno(540, 1000, 1.8);
  for (let k = 0; k < 4; k++) nota(220 + k * 200, 560 - ((t * 70 + k * 80) % 240), 1.1);
};
const bar = (t, u) => {
  fondo('#3a2a48'); suelo(1550, '#2a1e38');
  shape(rr(80, 1380, 920, 170, 10), { fill: '#6B4A2B' });
  fillOnly(ell(540, 900, 520, 520, 30), 'rgba(232,181,58,.16)', { boil: 0 });
  persona({ t, x: 240, y: 1500, s: .85, ...GUI, look: [1, 0], boca: {}, brazos: 'adelante' });
  persona({ t, x: 540, y: 1500, s: .85, ...BAT, look: [0, 0], boca: { o: .2 }, brazos: 'arriba' });
  persona({ t, x: 840, y: 1500, s: .85, ...BAJ, face: -1, look: [-1, 0], boca: {}, brazos: 'adelante' });
  for (let k = 0; k < 3; k++) nota(300 + k * 240, 700 - ((t * 50 + k * 90) % 200), .8);
};
const estac = (t, u) => {
  cielo(['#1B1530', '#241c40', '#2e2650'], -400, 1250); suelo(1250, '#3a3a48');
  camioneta(260, 1650, .95);
  persona({ t, x: 600, y: 1800, ...GUI, face: -1, look: [-.3, .8], boca: { sm: -.2 }, ceja: -.3 });
  persona({ t, x: 800, y: 1800, ...BAT, face: -1, look: [-.3, .8], boca: { sm: -.2 } });
  persona({ t, x: 960, y: 1800, ...BAJ, face: -1, look: [-.3, .8], boca: { sm: -.2 } });
  dot(120, 300, 14, '#F2E9DC'); dot(900, 220, 10, '#F2E9DC');
};
const canta = (t, u) => {
  cielo(['#1B1530', '#241c40', '#2e2650'], -400, 1250); suelo(1250, '#3a3a48');
  persona({ t, x: 320, y: 1800, ...TU1, look: [1, -.2], boca: { o: .8 }, brazos: 'arriba' });
  ondas(430, 1250, t);
  persona({ t, x: 820, y: 1800, ...GUI, face: -1, look: [-1, 0], boca: { o: .5 }, ceja: .5 });
  persona({ t, x: 960, y: 1800, s: .9, ...BAT, face: -1, look: [-1, 0], boca: { o: .5 }, ceja: .5 });
};
const reacbanda = (t, u) => {
  fondo('#2e2650');
  persona({ t, x: 240, y: 1900, s: 1.35, ...GUI, look: [0, 0], boca: { o: .8 }, ceja: .6, lid: -.2 });
  persona({ t, x: 560, y: 1900, s: 1.35, ...BAT, look: [0, 0], boca: { o: .8 }, ceja: .6, lid: -.2 });
  persona({ t, x: 880, y: 1900, s: 1.35, ...BAJ, look: [0, 0], boca: { o: .8 }, ceja: .6, lid: -.2 });
};
const sonrisa = (t, u) => {
  fondo('#3a3a48'); suelo(1600, '#2a2a38');
  persona({ t, x: 340, y: 1850, s: 1.1, ...TU1, look: [1, 0], boca: { sm: 1, w: 1.4 }, ceja: .3 });
  persona({ t, x: 780, y: 1850, s: 1.1, ...BAT, face: -1, look: [-1, 0], boca: { o: .7 }, ceja: .2, temblor: 3 });
};
const mano = (t, u) => {
  fondo('#3a3a48'); suelo(1600, '#2a2a38');
  persona({ t, x: 330, y: 1850, s: 1.1, ...TU1, look: [1, 0], boca: { sm: .8 }, brazos: 'adelante' });
  persona({ t, x: 790, y: 1850, s: 1.1, ...GUI, face: -1, look: [-1, 0], boca: { sm: .6 }, brazos: 'adelante' });
};
const calle = (t, u) => {
  cielo(['#f2b88a', '#f6cfa0', '#f8e0b8'], -400, 1150); suelo(1150, '#6a6a74');
  fillOnly(rect(-400, 1160, W + 800, 40), '#F2E9DC', { boil: 0 });
  const dx = u * 500;
  camioneta(300 + dx, 1500, .9);
  shape(rr(300 + dx - 100, 1000, 200, 100, 8), { fill: MARFIL });
  text('VENDIDA', 300 + dx, 1050, { font: '800 44px "Baloo 2"', fill: '#C0392B' });
  persona({ t, x: 760, y: 1850, ...BAT, face: -1, look: [-1, 0], boca: { sm: -.3 } });
};
const bolsillo = (t, u) => {
  fondo('#3a3a48'); 
  shape(spline([[300, 500], [780, 500], [820, 1100], [540, 1300], [260, 1100]]), { fill: '#3a4a6a' });
  stroke([[300, 560], [780, 560]], 8, { line: '#F2E9DC' });
  for (let k = 0; k < 3; k++) { const y = 1000 + ((t * 500 + k * 220) % 800); dot(520 + k * 40, y, 24, ORO); }
};
const estudio = (t, u) => {
  fondo('#5a6a80'); suelo(1650, '#3a4658');
  shape(rr(280, 560, 520, 1090, 10), { fill: '#6B4A2B' });
  shape(rr(320, 600, 440, 1050, 6), { fill: '#2a3448' });
  shape(rr(400, 380, 280, 100, 16), { fill: '#C0392B' });
  text('GRABANDO', 540, 430, { font: '800 44px "Baloo 2"', fill: MARFIL });
  if (u > .4) { shape([[320, 600], [440, 600], [320, 1650]], { fill: '#2E86AB', alpha: .5 }); }
  persona({ t, x: 540, y: 1900, ...BAJ, look: [0, -.2], boca: { sm: -.4 }, ceja: -.3, s: .5 });
};
const cabina = (t, u) => {
  fondo('#5a6a80'); suelo(1650, '#3a4658');
  shape(rr(120, 700, 840, 700, 12), { fill: '#a9c9d6' });
  shape(rr(120, 380, 300, 90, 14), { fill: '#C0392B' }); text('GRABANDO', 270, 425, { font: '800 40px "Baloo 2"', fill: MARFIL });
  persona({ t, x: 520, y: 1380, s: .75, ...JEFE, look: [-1, 0], boca: { sm: .3 }, brazos: u > .5 ? 'arriba' : 'abajo' });
  persona({ t, x: 220, y: 1850, s: 1.05, ...GUI, look: [1, 0], boca: { o: .5 }, brazos: 'adelante' });
  persona({ t, x: 880, y: 1850, s: 1.05, ...BAT, face: -1, look: [-1, 0], boca: { o: .3 } });
  shape(rr(120, 1400, 840, 60, 8), { fill: '#6a5a48' });
};
const contrato = (t, u) => {
  fondo(MORADO); suelo(1550, '#2a2048');
  mesa(540, 1500, 800, 240, '#6B4A2B');
  shape(rr(300, 1180, 480, 300, 8), { fill: MARFIL });
  for (let k = 0; k < 4; k++) stroke([[350, 1240 + k * 50], [730 - (k % 2) * 80, 1240 + k * 50]], 5);
  stroke([[360, 1440], [420, 1400], [470, 1450], [560, 1400]], 7 , { line: '#2E5C8A' });
  luces(t, 200, 900);
};
const escenario = (t, u) => {
  fondo(MORADO); luces(t, 160, 900);
  fillOnly(rect(-400, 1500, W + 800, 600), '#3a2a58', { boil: 0 });
  for (const x of [200, 540, 880]) fillOnly([[x - 40, 0], [x + 40, 0], [x + 300, 1500], [x - 300, 1500]], 'rgba(242,233,220,.15)', { boil: 0 });
  micro(560, 1700, 1.5);
  persona({ t, x: 380, y: 1800, s: 1.1, ...TU2, look: [1, -.2], boca: { sm: .8 }, brazos: 'adelante' });
};
const perchero = (t, u) => {
  fondo(MORADO); suelo(1650, '#2a2048');
  stroke([[540, 1700], [540, 560]], 14); stroke([[400, 560], [680, 560]], 14);
  push(); translate(540, 640 + Math.sin(t * 3) * 6);
  shape(rr(-110, 0, 220, 330, 24), { fill: '#2E5C8A' }); shape(rr(-110, 330, 90, 320, 12), { fill: '#2E5C8A' }); shape(rr(20, 330, 90, 320, 12), { fill: '#2E5C8A' });
  pop();
  luces(t, 200, 520);
};
const gran = (t, u) => {
  cielo(['#9fd0e8', '#bfe0ee', '#dff0f4'], -400, 700); suelo(1100, '#d9b858');
  shape([[100, 1100], [540, 600], [980, 1100]], { fill: '#a8532e' });
  shape(rr(180, 1100, 720, 600, 6), { fill: '#a8532e' });
  persona({ t, x: 300, y: 1850, ...GUI, look: [1, 0], boca: {}, brazos: 'adelante' });
  persona({ t, x: 780, y: 1850, ...BAJ, face: -1, look: [-1, 0], boca: {}, brazos: 'adelante' });
};
const tambor = (t, u) => {
  fondo('#c9a050'); suelo(1500, '#8a6a30');
  shape(rr(260, 1000, 560, 420, 20), { fill: '#C0392B' });
  shape(ell(540, 1000, 280, 70, 24), { fill: MARFIL });
  for (let k = 0; k < 3; k++) { const y = 300 + ((t * 700 + k * 260) % 700); dot(440 + k * 100, y, 26, ORO); }
  persona({ t, x: 540, y: 1900, s: .55, ...BAT, look: [0, .5], boca: { sm: .3 } });
};
const reacgallina = (t, u) => {
  fondo('#c9a050'); suelo(1550, '#8a6a30');
  gallina(500, 1650, 2.2, t);
};
const pianoesc = (t, u) => {
  fondo('#b88a4a'); suelo(1550, '#6a4a22');
  piano(540, 1550, 1.3);
  persona({ t, x: 540, y: 1700, s: .8, pose: 'sentada', ...TU2, look: [0, .4], boca: {}, brazos: 'adelante', face: 1 });
  cuaderno(540, 880, .6);
  const bur = (x, y, f) => { shape(ell(x, y, 100, 100, 24), { fill: MARFIL }); f(x, y); };
  const ph = Math.sin(t * 3) * 14;
  bur(240, 600 + ph, (x, y) => shape(spline([[x, y + 40], [x - 50, y - 10], [x - 20, y - 50], [x, y - 20], [x + 20, y - 50], [x + 50, y - 10]]), { fill: '#C0392B' }));
  bur(540, 540 - ph, (x, y) => { shape(ell(x, y, 55, 40, 18), { fill: ORO }); dot(x - 20, y - 5, 10); dot(x + 20, y - 5, 10); });
  bur(840, 600 + ph, (x, y) => { stroke([[x - 50, y + 40], [x + 40, y - 40]], 16, { line: '#2E86AB' }); });
};
const oficina = (t, u) => {
  fondo('#8a8a96'); suelo(1550, '#4a4a56');
  mesa(540, 1560, 760, 260, '#5a3a22');
  persona({ t, x: 540, y: 1560, s: .9, pose: 'sentada', ...JEFE, face: -1, look: [-.5, .2], boca: {}, brazos: 'adelante' });
  radio(180, 1100, 1);
};
const jefe = (t, u) => {
  fondo('#8a8a96'); suelo(1600, '#4a4a56');
  radio(240, 1000, 1.1);
  persona({ t, x: 700, y: 1900, s: 1.5, ...JEFE, face: -1, look: [-.6, 0], boca: { o: .3 }, ceja: -.2 });
  const x = 300 + u * 160; cuaderno(x, 1530, .6);
};
const reactu = (t, u) => {
  fondo('#2a2630');
  persona({ t, x: 540, y: 1900, s: 2.1, ...TU2, look: [0, .2], boca: { sm: -.4 }, ceja: -.4, lid: .1 });
};
const grupo = (t, u) => {
  fondo('#8a8a96'); suelo(1600, '#4a4a56');
  persona({ t, x: 200, y: 1850, s: 1.0, ...TU2, look: [1, 0], boca: { sm: -.3 }, ceja: -.3 });
  persona({ t, x: 480, y: 1850, s: 1.0, ...GUI, look: [1, 0], boca: {} });
  persona({ t, x: 750, y: 1850, s: 1.0, ...BAT, look: [1, 0], boca: {} });
  persona({ t, x: 980, y: 1850, s: 1.0, ...BAJ, face: -1, look: [-1, 0], boca: {} });
};
export const ESCENAS = { casa, reacpadre, apreta, dormi, cuadins, bar, estac, canta, reacbanda, sonrisa, mano, calle, bolsillo, estudio, cabina, contrato, escenario, perchero, gran, tambor, reacgallina, pianoesc, oficina, jefe, reactu, grupo };

// —— PLANOS
export const PLANOS = [
  { frase: 3, escena: 'casa', cam: [540, 1300, 1.0, 1.2], musica: 'calma', tag: ['LONDRES · AÑOS 70', 'un chico con sueños'] },
  { frase: 4, escena: 'reacpadre', cam: [540, 1500, 1.0, 1.2], musica: 'calma', temblor: .3 },
  { frase: 5, escena: 'apreta', cam: [540, 1400, 1.0, 1.2], musica: 'calma' },
  { frase: 6, escena: 'dormi', cam: [540, 1300, 1.0, 1.2], musica: 'calma' },
  { frase: 7, escena: 'bar', cam: [540, 1200, 1.0, 1.2], wipe: true, musica: 'tema', tag: ['BAR · NOCHE', 'banda sin cantante'] },
  { frase: 8, escena: 'estac', cam: [540, 1450, 1.0, 1.2], musica: 'tension', tag: ['ESTACIONAMIENTO · NOCHE', 'tres músicos cabizbajos'] },
  { frase: 9, escena: 'canta', cam: [540, 1450, 1.0, 1.25], musica: 'tema', temblor: .4 },
  { frase: 10, escena: 'reacbanda', cam: [540, 1500, 1.0, 1.15], musica: 'tema' },
  { frase: 11, escena: 'sonrisa', cam: [540, 1450, 1.0, 1.25], musica: 'tema', temblor: .3 },
  { frase: 12, escena: 'mano', cam: [540, 1450, 1.0, 1.2], musica: 'tema' },
  { frase: 13, escena: 'calle', cam: [540, 1300, 1.0, 1.15], wipe: true, musica: 'tension', tag: ['CALLE · DÍA', 'sin dinero'] },
  { frase: 14, escena: 'bolsillo', cam: [540, 1000, 1.0, 1.2], musica: 'tension' },
  { frase: 15, escena: 'estudio', cam: [540, 1300, 1.0, 1.2], musica: 'tension' },
  { frase: 16, escena: 'cabina', cam: [540, 1300, 1.0, 1.2], wipe: true, musica: 'tension', tag: ['ESTUDIO · GRABANDO', 'alguien escucha'] },
  { frase: 17, escena: 'contrato', cam: [540, 1100, 1.0, 1.2], wipe: true, musica: 'tema', tag: ['CONTRATO', 'giras y estadios'] },
  { frase: 18, escena: 'escenario', cam: [540, 1200, 1.0, 1.2], musica: 'tema' },
  { frase: 19, escena: 'perchero', cam: [540, 1100, 1.0, 1.25], musica: 'tema' },
  { frase: 20, escena: 'escenario', cam: [560, 1400, 1.1, 1.3], musica: 'tema' },
  { frase: 21, escena: 'gran', cam: [540, 1300, 1.0, 1.2], wipe: true, musica: 'calma', tag: ['GRANJA · SEMANAS DE ENCIERRO', 'baldes y monedas'] },
  { frase: 22, escena: 'tambor', cam: [540, 1100, 1.0, 1.25], musica: 'calma' },
  { frase: 23, escena: 'reacgallina', cam: [540, 1400, 1.0, 1.25], musica: 'calma', sfx: [] },
  { frase: 24, escena: 'pianoesc', cam: [540, 1100, 1.0, 1.2], wipe: true, musica: 'tema', tag: ['CANCIÓN', '6 minutos'] },
  { frase: 25, escena: 'oficina', cam: [540, 1300, 1.0, 1.2], wipe: true, musica: 'tension', tag: ['DISQUERA · OFICINA', 'demasiado larga'] },
  { frase: 26, escena: 'jefe', cam: [540, 1450, 1.0, 1.25], musica: 'silencio', temblor: .3 },
  { frase: 26, t: 75.4, escena: 'reactu', cam: [540, 1500, 1.0, 1.3], musica: 'silencio' }
];
