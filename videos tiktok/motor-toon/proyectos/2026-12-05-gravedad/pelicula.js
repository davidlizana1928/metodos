// pelicula.js · GRAVEDAD (2013) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'GRAVEDAD';
export const SUB = '2013';
export const GENERO = 'ciencia ficción';           // ritmo: un cambio visual cada ~2.3 s
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = { acento: '#3ad1ff', oscuro: '#08121c', claro: '#dfe9f2' };
export const PORTAL = ['#b44cff', '#ff7a2f', '#ffe66b'];

// FICHA DE CONTINUIDAD
const PROTA = { piel: '#d9a57c', pelo: '#3a2a22', peinado: 'mono', top: '#ff7a2f', pant: '#8a949e', zap: '#8a949e' };
const COMP = { piel: '#e0b090', pelo: '#c9ced4', peinado: 'corto', top: '#c9d1d9', pant: '#c9d1d9', zap: '#2a5db0', barba: '#c9ced4' };
const AZUL = '#2a5db0', GRIS = '#8a949e', CREMA = '#dfe9f2', NOCHE = '#0b1d3a', VERDE = '#3fbf7a', ORO = '#e0a526';

const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const estrellas = (t, n = 30, v = 1, col = CREMA) => {
  for (let k = 0; k < n; k++) {
    const x = ((k * 389 + 90) % 1200) - 60 - ((t * 14 * v * (1 + (k % 3))) % 1200);
    const xx = ((x % 1200) + 1200) % 1200 - 60;
    dot(xx, (k * 613) % 2200 - 100, 4 + (k % 3) * 2, col);
  }
};
const tierra = (x, y, r, t) => {
  shape(ell(x, y, r, r, 40), { fill: AZUL });
  fillOnly(spline([[x - r * .6, y - r * .2], [x - r * .2, y - r * .5], [x + r * .3, y - r * .3], [x + r * .1, y + r * .1], [x - r * .5, y + r * .2]]), '#3fbf7a', { boil: .3 });
  for (let k = 0; k < 3; k++) {
    const cx = x - r * .5 + ((t * 30 + k * r * .5) % (r * 1.2));
    fillOnly(ell(cx, y - r * .5 + k * r * .4, r * .22, r * .07, 16), '#ffffff', { boil: .3 });
  }
};
const nave = (x, y, s, t) => {
  shape(rr(x - 130 * s, y - 50 * s, 260 * s, 100 * s, 30 * s), { fill: GRIS });
  shape(rect(x - 20 * s, y - 220 * s, 40 * s, 440 * s), { fill: '#6c7680' });
  shape(rect(x - 230 * s, y - 20 * s, 100 * s, 40 * s), { fill: AZUL });
  shape(rect(x + 130 * s, y - 20 * s, 100 * s, 40 * s), { fill: AZUL });
  shape(rect(x - 20 * s, y - 220 * s, 40 * s, 70 * s), { fill: AZUL });
  shape(rect(x - 20 * s, y + 150 * s, 40 * s, 70 * s), { fill: AZUL });
};
const pieza = (x, y, s, a) => {
  shape([[x - 40 * s, y - 10 * s + a], [x + 10 * s, y - 40 * s], [x + 44 * s, y + 6 * s], [x - 6 * s, y + 38 * s]], { fill: GRIS });
  stroke([[x - 40 * s, y - 10 * s + a], [x - 6 * s, y + 38 * s]], 5, ORO);
};
const trio = (x, y, s, a = 0) => { pieza(x, y, s, a); pieza(x + 90 * s, y + 60 * s, s * .8, a); pieza(x - 70 * s, y + 90 * s, s * .9, a); };
const casco = (x, y, r) => { stroke(Array.from({ length: 25 }, (_, i) => [x + Math.cos(i / 24 * 6.283) * r, y + Math.sin(i / 24 * 6.283) * r]), 10, '#b9c4cf'); };
const flota = (t, a = 14) => Math.sin(t * 1.6) * a;

const sujeta = (t, u) => {
  fondo(NOCHE); estrellas(t, 26);
  nave(820, 520, 1.0, t);
  stroke([[620, 1500], [700, 1100], [790, 800]], 7, VERDE);
  persona({ t, x: 300, y: 1750 + flota(t), s: 1.0, ...COMP, look: [-.2, 0], boca: { sm: .5, o: .2 }, brazos: 'arriba' });
  persona({ t, x: 700, y: 1550 + flota(t + 1), s: .75, ...PROTA, look: [-.5, 0], boca: { sm: .1 } });
  casco(700, 1190 + flota(t + 1), 70);
};
const orbita = (t, u) => {
  fondo(NOCHE); estrellas(t, 20, .5); estrellas(t, 14, 2, '#ffffff');
  tierra(780, 1600, 520, t);
  persona({ t, x: 400, y: 1600 + flota(t), s: 1.2, ...PROTA, look: [.4, .3], boca: { sm: .2 }, brazos: 'abajo' });
  stroke([[400, 1400], [250, 1200], [150, 900]], 7, VERDE);
};
const reac = (t, u) => {
  fondo(NOCHE); estrellas(t, 18);
  persona({ t, x: 540, y: 1900, s: 2.1, ...PROTA, look: [0, 0], boca: { sm: .15 }, ceja: .2, blink: 1 });
  casco(540, 1150, 330);
  fillOnly(ell(430, 1060, 70, 28, 20), AZUL, { boil: .3 });
};
const alerta = (t, u) => {
  fondo(((Math.floor(t * 4) % 2) ? '#7a1020' : NOCHE)); estrellas(t, 22, 3);
  for (let k = 0; k < 3; k++) trio(-100 + ((t * 500 + k * 400) % 1500), 500 + k * 450, 1.2);
  persona({ t, x: 540, y: 1750, s: 1.0, ...PROTA, look: [-.7, -.2], boca: { o: .5 }, ceja: .6, temblor: 1 });
  casco(540, 1330, 110);
};
const lluvia = (t, u) => {
  fondo('#08121c'); fillOnly(rect(-400, 0, W + 800, 700), '#7a1020', { boil: 0 });
  for (let k = 0; k < 9; k++) pieza(((t * 700 + k * 260) % 1500) - 200, ((t * 900 + k * 330) % 2300) - 100, 1.2 + (k % 3) * .6, k);
  nave(520, 900, .8, t);
  for (let k = 0; k < 6; k++) { const a = k * 1.05 + t * 3; dot(520 + Math.cos(a) * (t % 2) * 200, 900 + Math.sin(a) * (t % 2) * 200, 14, '#ff7a2f'); }
  persona({ t, x: 540, y: 1750 + flota(t), s: .9, ...PROTA, look: [0, -.3], boca: { o: .5 }, brazos: 'arriba', temblor: .6 });
};
const cable = (t, u) => {
  fondo(NOCHE); estrellas(t, 22, 2);
  const cx = 300 + u * 150;
  persona({ t, x: 560, y: 1650 + flota(t), s: 1.0, ...PROTA, look: [-.6, 0], boca: { o: .3 } });
  stroke([[560, 1300], [480, 1100], [cx, 900]], 7, VERDE);
  if (u > .5) dot(cx + 30, 880, 40 * (1 - u) + 12, '#ffe66b');
  trio(250, 520, .9, t * 5);
};
const giro = (t, u) => {
  fondo(NOCHE); estrellas(t, 30, 6);
  tierra(540 + Math.cos(t * 3) * 380, 900 + Math.sin(t * 3) * 500, 280, t);
  stroke([[100, 1800], [460, 1500]], 6, VERDE);
  persona({ t, x: 540, y: 1700, s: 1.0 * (Math.cos(t * 2.5) > 0 ? 1 : -1), ...PROTA, look: [Math.cos(t * 3), 0], boca: { o: .4 }, ceja: .5 });
};
const aleja = (t, u) => {
  fondo(NOCHE); estrellas(t, 24, .4);
  persona({ t, x: 840 - u * 380, y: 760 + flota(t), s: .55 - u * .25, ...COMP, look: [1, 0], boca: {}, brazos: 'arriba' });
  persona({ t, x: 300, y: 1750 + flota(t + 2), s: 1.1, ...PROTA, look: [.7, -.3], boca: { o: .4 }, brazos: 'adelante' });
  casco(300, 1370, 90);
};
const aire = (t, u) => {
  fondo('#08121c'); estrellas(t, 14, .6);
  persona({ t, x: 540, y: 1900, s: 1.9, ...PROTA, look: [0, .2], boca: { o: .3 }, ceja: .5, blink: 1 });
  casco(540, 1180, 330);
  shape(rr(300, 1600, 480, 70, 30), { fill: '#08121c' });
  fillOnly(rr(310, 1610, 460 * (1 - u * .6), 50, 22), u > .6 ? '#ff7a2f' : '#3ad1ff', { boil: 0 });
};
const sola = (t, u) => {
  fondo('#08121c'); estrellas(t, 18, .3);
  fillOnly(ell(540, 1300, 520 - u * 120, 520 - u * 120, 40), '#1c3a5a', { boil: 0 });
  persona({ t, x: 540, y: 1650 + flota(t, 20), s: 1.0, ...PROTA, look: [0, .4], boca: { sm: -.1 }, ceja: -.4, brazos: 'abajo' });
  casco(540, 1250, 80);
};
const combustible = (t, u) => {
  fondo(NOCHE); estrellas(t, 20, 1);
  persona({ t, x: 540, y: 1750 + flota(t), s: 1.2, ...PROTA, look: [.3, .3], boca: { o: .3 } });
  casco(540, 1330, 120);
  shape(rr(760, 1320, 120, 280, 24), { fill: GRIS });
  fillOnly(rect(776, 1580 - 240 * (1 - u * .7), 88, 240 * (1 - u * .7)), '#3ad1ff', { boil: 0 });
};
const destello = (t, u) => {
  fondo('#08121c'); estrellas(t, 16, .5);
  const r = 40 + u * 140 + Math.sin(t * 14) * 10;
  fillOnly(ell(190, 560, r * 1.6, r * 1.6, 28), '#dfe9f2', { boil: .4 });
  fillOnly(ell(190, 560, r, r, 28), '#b44cff', { boil: .4 });
  persona({ t, x: 640, y: 1750 + flota(t), s: 1.1, ...PROTA, look: [-.8, -.3], boca: { o: .3 }, ceja: .4 });
  casco(640, 1330, 120);
};
export const ESCENAS = { sujeta, orbita, reac, alerta, lluvia, cable, giro, aleja, aire, sola, combustible, destello };

export const PLANOS = [
  { frase: 3, escena: 'sujeta', cam: [540, 1200, 1.0, 1.15], wipe: true, musica: 'calma', tag: ['ÓRBITA BAJA · AHORA', 'ingeniera médica'] },
  { frase: 4, escena: 'orbita', cam: [540, 1200, 1.0, 1.15], musica: 'calma' },
  { frase: 5, escena: 'alerta', cam: [540, 1200, 1.0, 1.15], wipe: true, musica: 'tension', tag: ['ALERTA · BASURA ESPACIAL', 'a toda velocidad'], sfx: [['boom', 0]] },
  { frase: 6, escena: 'reac', cam: [540, 1300, 1.0, 1.12], musica: 'panico', temblor: .5 },
  { frase: 7, escena: 'lluvia', cam: [540, 1200, 1.0, 1.18], musica: 'panico', temblor: 1, sfx: [['boom', 0]] },
  { frase: 8, escena: 'cable', cam: [540, 1100, 1.0, 1.2], musica: 'panico' },
  { frase: 9, escena: 'giro', cam: [540, 1200, 1.0, 1.1], wipe: true, musica: 'tension', tag: ['ÓRBITA BAJA · SIN CONTROL', 'sin conexión'] },
  { frase: 10, escena: 'aleja', cam: [540, 1200, 1.0, 1.15], musica: 'tension' },
  { frase: 11, escena: 'aire', cam: [540, 1300, 1.0, 1.12], musica: 'tension' },
  { frase: 12, escena: 'combustible', cam: [540, 1300, 1.0, 1.15], musica: 'tension' },
  { frase: 13, escena: 'sola', cam: [540, 1300, 1.0, 1.25], musica: 'silencio' },
  { frase: 14, escena: 'aire', cam: [540, 1300, 1.1, 1.0], musica: 'tension', tag: ['AIRE · SE AGOTA', 'cada respiración gasta'] },
  { frase: 15, escena: 'reac', cam: [540, 1300, 1.0, 1.15], musica: 'tension', temblor: .4 },
  { frase: 16, escena: 'destello', cam: [540, 1200, 1.0, 1.2], wipe: true, musica: 'tension' }
];
