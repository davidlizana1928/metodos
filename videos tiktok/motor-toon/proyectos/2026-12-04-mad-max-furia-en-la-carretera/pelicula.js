// pelicula.js · FURIA EN LA\nCARRETERA (2015) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'FURIA EN LA\nCARRETERA';
export const SUB = '2015';
export const GENERO = 'accion';           // ritmo: un cambio visual cada ~1.8 s
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = { acento: '#F2A541', oscuro: '#3B2A1E', claro: '#F5E3C4' };
export const PORTAL = ['#1F6F8B', '#C2452D', '#8FB8A8'];


// FICHA DE CONTINUIDAD
const TU = { piel: '#b98255', pelo: '#4a3320', peinado: 'largo', top: '#7A5232', pant: '#C9B08A', zap: '#3B2A1E' };
const COM = { piel: '#d9a97e', pelo: '#B5651D', peinado: 'corto', top: '#222222', pant: '#3B2A1E', zap: '#222222' };
const TIR = { piel: '#cfa98a', pelo: '#4A4A4A', peinado: 'corto', top: '#4A4A4A', pant: '#3a3a3a', zap: '#222222' };
const GUE = { piel: '#F5F5F5', pelo: '#F5F5F5', peinado: 'corto', top: '#F5F5F5', pant: '#7A5232', zap: '#3B2A1E' };
const ESP = { piel: '#d9a97e', pelo: '#2a211c', peinado: 'largo', top: '#8FB8A8', pant: '#8FB8A8', zap: '#C2452D' };
const OSC = '#3B2A1E', ACE = '#F2A541', CLA = '#F5E3C4', ROJ = '#C2452D';

const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const desierto = (t, y0 = 1150, cols = ['#F2A541', '#F5C77A', '#F5E3C4'], suelo = '#C9915A') => {
  cielo(cols, -400, y0);
  fillOnly(spline([[-300, y0], [200, y0 - 90], [600, y0 - 20], [1000, y0 - 110], [1400, y0], [1400, 2200], [-300, 2200]]), suelo, { boil: .3 });
  fillOnly(rect(-400, y0 + 250, W + 800, 1200), '#A9733F', { boil: 0 });
};
const rueda = (x, y, r, t) => { shape(ell(x, y, r, r, 24), { fill: '#222' }); shape(ell(x, y, r * .45, r * .45, 20), { fill: '#9AA3A8' }); stroke([[x, y], [x + Math.cos(t * 9) * r * .4, y + Math.sin(t * 9) * r * .4]], 5); };
const auto = (t, x, y, s = 1) => {
  shape(rr(x - 300 * s, y - 120 * s, 600 * s, 140 * s, 24), { fill: OSC });
  shape(rr(x - 140 * s, y - 220 * s, 280 * s, 110 * s, 20), { fill: '#6b4a2e' });
  shape(rect(x - 290 * s, y - 60 * s, 90 * s, 70 * s), { fill: '#7A5232' });
  shape(rect(x + 200 * s, y - 60 * s, 90 * s, 70 * s), { fill: '#7A5232' });
  rueda(x - 200 * s, y + 20 * s, 70 * s, t); rueda(x + 200 * s, y + 20 * s, 70 * s, t);
};
const camion = (t, x, y, s = 1) => {
  shape(rr(x - 380 * s, y - 280 * s, 560 * s, 280 * s, 20), { fill: '#7a7468' });
  shape(rr(x + 180 * s, y - 220 * s, 200 * s, 220 * s, 20), { fill: '#9AA3A8' });
  shape(rect(x + 230 * s, y - 190 * s, 110 * s, 80 * s), { fill: '#8FB8A8' });
  rueda(x - 250 * s, y, 80 * s, t); rueda(x + 40 * s, y, 80 * s, t); rueda(x + 290 * s, y, 80 * s, t);
};
const polvo = (t, n = 6, y = 1500) => { for (let k = 0; k < n; k++) fillOnly(ell(((k * 260 - t * 400) % 1500 + 1500) % 1500 - 200, y + (k % 3) * 80, 140, 60, 20), '#F5E3C4', { boil: .5 }); };
const muro = (t, u) => {
  fillOnly(spline([[-300, 1700], [-100, 700 - u * 200], [300, 300], [700, 200 + Math.sin(t * 2) * 30], [1100, 400], [1400, 800], [1400, 1700]]), ACE, { boil: .6 });
  for (let k = 0; k < 4; k++) stroke([[100 + k * 250, 500 + k * 80], [250 + k * 250, 560 + k * 80 + Math.sin(t * 3 + k) * 30], [400 + k * 250, 500 + k * 80]], 10, ROJ);
};
const tubo = (x, y) => { shape(rr(x - 22, y - 70, 44, 140, 14), { fill: '#8FB8A8' }); };
const espo = (x, y, s) => persona({ t: 0, x, y, s, ...ESP, look: [0, 0], boca: {}, brazos: 'abajo' });

const sala0 = (t, u) => {
  fondo('#2a1a1a');
  fillOnly(rr(120, 300, 840, 900, 30), '#1b1210', { boil: 0 });
  fillOnly(rect(160, 340, 760, 800), ACE, { boil: .2 });
  fillOnly(spline([[160, 900], [400, 800], [700, 880], [920, 780], [920, 1140], [160, 1140]]), '#C9915A', { boil: .3 });
};
const encadenado = (t, u) => {
  desierto(t);
  auto(t, 540, 1500, .95);
  persona({ t, x: 760, y: 1560, s: .8, ...TU, look: [-.5, 0], boca: { o: .3 }, brazos: 'abajo', temblor: .3 });
  tubo(800, 1380);
  stroke([[680, 1450], [560, 1520]], 6);
  polvo(t, 5, 1700);
};
const tirano = (t, u) => {
  desierto(t);
  auto(t, 540, 1650, 1);
  persona({ t, x: 620, y: 1330, s: .7, ...TIR, look: [0, .6], boca: {}, brazos: 'abajo' });
  fillOnly(spline([[520, 1090], [380 + Math.sin(t * 3) * 20, 1250], [470, 1340], [700, 1340], [720, 1100]]), '#4A4A4A', { boil: .5 });
  persona({ t, x: 300, y: 1760, s: .75, ...TU, look: [.7, -.4], boca: { o: .2 }, brazos: 'abajo' });
};
const cara = (t, u) => {
  fondo('#6b4a2e');
  persona({ t, x: 540, y: 1900, s: 1.9, ...TU, look: [0, .3], boca: { sm: -.3 }, lid: .9, ceja: .4 });
};
const cuartel = (t, u) => {
  fondo('#3B2A1E');
  fillOnly(rect(-400, 1500, W + 800, 800), '#C9B08A', { boil: 0 });
  mesa(540, 1500, 700, 260, '#8a5a2b');
  shape(rr(480, 1280, 120, 170, 14), { fill: CLA });
  fillOnly(rect(490, 1340, 100, 20), '#6b4a2e', { boil: .2 });
  lampara(160, 900, 560, 1);
};
const llega = (t, u) => {
  desierto(t, 1100, ['#C2452D', '#F2A541', '#F5E3C4'], '#C9B08A');
  camion(t, 200 + u * 500, 1650, .85);
  persona({ t, x: 420 + u * 500, y: 1560, s: .55, ...COM, look: [1, 0], boca: { o: .2 }, brazos: 'arriba' });
  polvo(t, 5, 1750);
};
const esposas = (t, u) => {
  fondo('#9AA3A8');
  shape(rr(120, 400, 840, 1000, 40), { fill: '#6b4a2e' });
  fillOnly(rr(170, 450, 740, 900, 30), '#8FB8A8', { boil: 0 });
  for (let k = 0; k < 5; k++) persona({ t, x: 240 + k * 150, y: 1400, s: .4, ...ESP, top: k % 2 ? '#8FB8A8' : ROJ, pant: k % 2 ? '#8FB8A8' : ROJ, look: [0, 0], boca: { o: .2 }, brazos: 'arriba' });
  persona({ t, x: 540, y: 1900, s: 1, ...COM, look: [0, 0], boca: { o: .3 }, brazos: 'arriba' });
};
const guerreros = (t, u) => {
  desierto(t, 1050, ['#F5C77A', '#F5E3C4', '#FFFFFF'], '#C9915A');
  for (let k = 0; k < 4; k++) persona({ t: t + k * .2, x: 150 + k * 250 + u * 80, y: 1500 + (k % 2) * 160, s: .6, ...GUE, look: [1, 0], boca: { o: .8 }, brazos: 'arriba', temblor: .3 });
  camion(t, 900, 1900, .5);
  polvo(t, 6, 1750);
};
const sacudido = (t, u) => {
  desierto(t);
  const j = Math.sin(t * 40) * 6;
  auto(t, 540, 1550 + j, 1);
  persona({ t, x: 760, y: 1610 + j, s: .85, ...TU, look: [0, .3], boca: { o: .8 }, ceja: .7, brazos: 'abajo', temblor: 1 });
  polvo(t, 8, 1650);
};
const bache = (t, u) => {
  fondo('#C9915A');
  persona({ t, x: 540, y: 1900, s: 1.9, ...TU, look: [0, .5], boca: { o: .9 }, ceja: .9, temblor: 1 });
  polvo(t, 5, 900);
};
const color = (t, u) => {
  cielo(['#F2A541', '#E08A3A', '#C2452D'], -400, 1200);
  fillOnly(rect(-400, 1200, W + 800, 1000), '#A9733F', { boil: 0 });
  muro(t, u * .5);
  camion(t, 300 + u * 300, 1750, .7);
};
const murosEsc = (t, u) => {
  cielo(['#F2A541', '#E08A3A', '#C2452D'], -400, 1000);
  muro(t, u);
  fillOnly(rect(-400, 1500, W + 800, 800), '#A9733F', { boil: 0 });
  camion(t, 500, 1800, .75);
};
const comandante = (t, u) => {
  fondo('#E08A3A');
  muro(t, .3);
  persona({ t, x: 540, y: 1900, s: 1.5, ...COM, look: [0, 0], boca: { o: .9 }, ceja: .6, brazos: 'arriba', temblor: .5 });
};
const techo = (t, u) => {
  cielo(['#C9915A', '#F2A541', '#A9733F'], -400, 1400);
  muro(t, 1);
  shape(rect(-100, 1450, 1300, 180), { fill: OSC });
  stroke([[300, 1450], [420, 1150 + Math.sin(t * 6) * 20], [600, 1450]], 8);
  persona({ t, x: 540, y: 1500, s: .9, ...TU, look: [.5, -.2], boca: { o: .9 }, ceja: .7, brazos: 'arriba', temblor: 1 });
  for (let k = 0; k < 10; k++) stroke([[(k * 130 + t * 900) % 1300 - 100, 200 + k * 90], [(k * 130 + t * 900) % 1300 + 90, 215 + k * 90]], 5, CLA);
};
const siluetaTirano = (t, u) => {
  cielo(['#C9915A', '#F2A541', '#A9733F'], -400, 1400);
  muro(t, 1);
  persona({ t, x: 540, y: 1700, s: 1.3, ...TIR, look: [0, 0], boca: {}, brazos: 'abajo' });
  fillOnly(spline([[400, 1200], [200 + Math.sin(t * 5) * 60, 1500], [380, 1700], [700, 1700], [700, 1250]]), '#4A4A4A', { boil: .6 });
};
const salaFin = sala0;
export const ESCENAS = { sala0, encadenado, tirano, cara, cuartel, llega, esposas, guerreros, sacudido, bache, color, murosEsc, comandante, techo, siluetaTirano };

export const PLANOS = [
  { frase: 3, escena: 'encadenado', cam: [540, 1450, 1.0, 1.15], musica: 'tema', tag: ['AUTO DE GUERRA · DESIERTO', 'encadenado al frente'] },
  { frase: 4, escena: 'tirano', cam: [540, 1400, 1.0, 1.15], musica: 'panico', tag: ['TIRANO', 'dueño del agua'] },
  { frase: 5, escena: 'cuartel', cam: [540, 1300, 1.0, 1.4], temblor: .3, wipe: true, musica: 'calma', tag: ['CUARTEL · DÍA', 'un trago de agua'] },
  { frase: 6, escena: 'cara', cam: [540, 1300, 1.0, 1.2], musica: 'calma' },
  { frase: 7, escena: 'llega', cam: [540, 1300, 1.0, 1.1], wipe: true, musica: 'tension', tag: ['LLANURA · AMANECER', 'comandante del convoy'] },
  { frase: 8, escena: 'esposas', cam: [300, 1200, 1.0, 1.5], musica: 'tension', temblor: .4 },
  { frase: 9, escena: 'guerreros', cam: [540, 1400, 1.0, 1.4], musica: 'tension' },
  { frase: 10, escena: 'guerreros', cam: [540, 1400, 1.0, 1.15], wipe: true, musica: 'panico', tag: ['PERSECUCIÓN · MEDIODÍA', 'guerreros pintados'] },
  { frase: 11, escena: 'sacudido', cam: [540, 1450, 1.0, 1.15], musica: 'panico', temblor: .8 },
  { frase: 12, escena: 'bache', cam: [540, 1300, 1.0, 1.15], musica: 'panico', temblor: 1 },
  { frase: 13, escena: 'color', cam: [540, 1100, 1.0, 1.15], wipe: true, musica: 'tension', tag: ['MURO DE ARENA · TARDE', 'tormenta'] },
  { frase: 14, escena: 'comandante', cam: [540, 1300, 1.0, 1.15], musica: 'tension' },
  { frase: 15, escena: 'murosEsc', cam: [540, 1200, 1.0, 1.2], musica: 'tension', temblor: .5 },
  { frase: 16, escena: 'techo', cam: [540, 1400, 1.0, 1.2], wipe: true, musica: 'silencio', tag: ['DENTRO DE LA TORMENTA', 'a la intemperie'] },
  { frase: 17, escena: 'siluetaTirano', cam: [540, 1400, 1.0, 1.15], musica: 'silencio' }
];
