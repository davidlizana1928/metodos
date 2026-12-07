// pelicula.js · Avatar: Fuego y cenizas (2025) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'Avatar: Fuego y cenizas';
export const SUB = '2025';
export const GENERO = 'ciencia ficción';           // ritmo: un cambio visual cada ~2.5 s
// Paleta de la película (guion visual) + colores del portal (nada más usa estos tonos)
export const PALETA = { acento: '#F28C28', oscuro: '#0D2B3A', claro: '#E9F6EE' };
export const PORTAL = ['#5FD3C1', '#2A6F97', '#F4A261'];

// —— FICHA DE CONTINUIDAD: personajes definidos una vez y reutilizados idénticos (ninguna piel azul)
const PROTA = { piel: '#c68a5e', pelo: '#1d1a22', peinado: 'moño', top: '#E9F6EE', pant: '#2b3a4a', zap: '#1d1a22' };
const FAMILIA = { piel: '#8d5a3b', pelo: '#2a1d18', peinado: 'largo', top: '#F28C28', pant: '#0D2B3A' };
const NINA = { piel: '#a06a44', pelo: '#1d1a22', peinado: 'largo', top: '#2A6F97', pant: '#0D2B3A' };
const NINO = { piel: '#a06a44', pelo: '#1d1a22', peinado: 'corto', top: '#F4A261', pant: '#0D2B3A' };
const CENIZA = { piel: '#5b5560', pelo: '#2b2630', peinado: 'corto', top: '#6B6B73', pant: '#3a3640' };
const LIDER = { piel: '#4b4550', pelo: '#2b2630', peinado: 'moño', top: '#6B6B73', pant: '#2b2630' };

// —— primitivas locales
const suelo = (y, col) => fillOnly(rect(-400, y, W + 800, H + 800 - y), col, { boil: 0 });
const arbol = (x) => {
  fillOnly(rect(x - 30, 850, 60, 420), '#0D2B3A', { boil: 0 });
  shape(ell(x, 760, 150, 120, 14), { fill: '#2A6F97' });
};
const ceniza = (t, n, x0, x1, y0, col = '#6B6B73') => {
  for (let i = 0; i < n; i++) {
    const x = x0 + ((i * 137) % (x1 - x0));
    const y = y0 + ((t * 180 + i * 97) % 1100);
    stroke([[x, y], [x - 24, y + 70]], 4, { line: col });
  }
};
const coral = (x, h, col = '#E76F51') => shape(ell(x, 1300 - h / 2, 60, h / 2, 14), { fill: col });

// —— ESCENAS: una función por lugar. (t, u) = segundo del video y avance del plano
const camino = (t, u) => {
  cielo(['#ff8c3a', '#E76F51', '#8a2e5a'], -400, 1100);
  suelo(1100, '#7a2e2a');
  arbol(160); arbol(900);
  shape(ell(880, 380 + u * 320, 90, 90, 16), { fill: '#F4A261' });   // el sol baja durante el plano
  stroke([[300, H + 200], [440, 1150], [640, 1150], [780, H + 200]], 9, { line: '#7a4a2e' });
  persona({ t, x: 380, y: 1650, ...FAMILIA, brazos: 'adelante', look: [.3, 0], boca: { sm: .2 } });
  persona({ t, x: 690, y: 1650, ...NINO, s: .7, brazos: 'abajo', look: [-.3, 0] });
  persona({ t, x: 540, y: 1650, ...PROTA, brazos: 'adelante', look: [0, 0], boca: { sm: .25 } });
};

const arrecife = (t, u) => {
  cielo(['#bff5ea', '#7fe0d2', '#3fbfd0'], -400, 900);
  fillOnly(rect(-400, 1000, W + 800, 1000), '#1f8fb0', { boil: 0 });
  coral(120, 460); coral(420, 300, '#C44536'); coral(780, 520); coral(990, 340, '#C44536');
  persona({ t, x: 540, y: 1650, ...PROTA, look: [0, -.2], temblor: 0, boca: { sm: .2 } });
};

const ninos = (t) => {
  cielo(['#bff5ea', '#7fe0d2', '#3fbfd0'], -400, 900);
  fillOnly(rect(-400, 1000, W + 800, 1000), '#1f8fb0', { boil: 0 });
  coral(90, 520); coral(330, 380, '#C44536'); coral(700, 460); coral(960, 560, '#C44536');
  const bob = Math.sin(window.q(t) * 2) * 12;
  persona({ t, x: 230, y: 1600 + bob, s: .7, ...NINO, brazos: 'arriba', look: [.5, 0], boca: { o: .3 } });
  persona({ t, x: 820, y: 1600 - bob, s: .7, ...NINA, brazos: 'arriba', look: [-.5, 0], boca: { o: .3 } });
  persona({ t, x: 540, y: 1650, ...PROTA, look: [0, -.4], boca: { sm: .1 }, ceja: .5 });
};

const refugio = (t, u) => {
  cielo(['#071f2e', '#1c4f66', '#3f8fa0'], -400, 1150);
  suelo(1150, '#1a2e3a');
  fillOnly(ell(820, 1000, 260, 200, 20), 'rgba(242,140,40,.45)', { boil: 0 });
  shape(ell(820, 1000, 40, 34, 14), { fill: '#F4A261' });
  fillOnly(rect(220, 900, 620, 260), '#3b3a45', { boil: 0 });              // pared del refugio
  fillOnly(spline([[200, 920], [530, 740], [860, 920]]), '#2b2a33', { boil: 0 });
  lampara(820, 1000, 640, 1);
  ceniza(t, 26, -200, 1200, 80, '#b9b2c6');
  persona({ t, x: 540, y: 1650, ...PROTA, look: [-.6, 0], boca: { o: .25 } });
};

const refugio_tension = (t, u) => {
  refugio(t, u);
  persona({ t, x: 540, y: 1650, ...PROTA, look: [-.6, 0], temblor: 3, ceja: .4, boca: { o: .3 } });
};

const ladera = (t) => {
  cielo(['#8a2f8a', '#c03f7a', '#F28C28'], -400, 1150);
  suelo(1150, '#5a1f3a');
  ceniza(t, 34, -200, 1200, 60, '#d6cde0');
  persona({ t, x: 220, y: 1650, ...CENIZA, brazos: 'cruzados', look: [.8, 0], ceja: -.4 });
  persona({ t, x: 360, y: 1650, ...LIDER, brazos: 'cruzados', look: [.8, 0], ceja: -.6 });
  persona({ t, x: 500, y: 1650, ...CENIZA, brazos: 'adelante', look: [.6, 0], ceja: -.2 });
  persona({ t, x: 820, y: 1650, face: -1, ...PROTA, brazos: 'adelante', look: [-.8, 0], ceja: .8, boca: { o: .2 } });
};

const doble = (t) => {
  cielo(['#8a2f8a', '#c03f7a', '#F28C28'], -400, 1150);
  suelo(1150, '#5a1f3a');
  ceniza(t, 20, -200, 1200, 60, '#d6cde0');
  persona({ t, x: 380, y: 1650, ...PROTA, brazos: 'abajo', look: [.5, 0], boca: { sm: .1 }, ceja: .3 });
  persona({ t, x: 700, y: 1650, face: -1, ...LIDER, brazos: 'adelante', look: [-.6, 0], ceja: -.5, boca: { sm: .2 } });
};

const foco = (t) => {
  fillOnly(rect(-400, -400, W + 800, H + 800), 'rgba(13,43,58,.25)', { boil: 0 });   // el cuadro se oscurece un poco
  fillOnly(spline([[420, 0], [660, 0], [800, 1900], [280, 1900]]), 'rgba(242,140,40,.38)', { boil: 0 });
  suelo(1150, '#3a5a6a');
  persona({ t, x: 540, y: 1650, ...PROTA, look: [0, 0], temblor: 0, ceja: .2, boca: { sm: .1 } });
};

const dos_grupos = (t) => {
  cielo(['#3b3a45', '#4d4a57', '#2b2a33'], -400, 1150);
  suelo(1200, '#d9913f');
  stroke([[540, 1100], [540, 1900]], 8, { line: '#0D2B3A' });                 // la línea entre los dos
  persona({ t, x: 260, y: 1650, ...FAMILIA, brazos: 'cruzados', look: [.8, 0], ceja: -.6 });
  persona({ t, x: 380, y: 1650, ...FAMILIA, brazos: 'cruzados', look: [.8, 0], ceja: -.6 });
  persona({ t, x: 760, y: 1650, face: -1, ...CENIZA, brazos: 'cruzados', look: [-.8, 0], ceja: -.6 });
  persona({ t, x: 880, y: 1650, face: -1, ...LIDER, brazos: 'cruzados', look: [-.8, 0], ceja: -.6 });
};

const mar = (t) => {
  cielo(['#F28C28', '#E76F51', '#7a3a4a'], -400, 1000);
  fillOnly(rect(-400, 1150, W + 800, 1000), '#154a72', { boil: 0 });
  coral(120, 460); coral(960, 420, '#C44536');
  ceniza(t, 26, -100, 1200, 900, '#d0c8d8');
  for (const x of [300, 780]) shape(ell(x, 1400, 80, 20, 14), { fill: 'rgba(107,107,115,.6)' });   // anillos de ceniza
  persona({ t, x: 540, y: 1650, ...PROTA, look: [0, -.2], boca: { o: .3 } });
};

const escenas = {
  camino, arrecife, ninos, refugio, refugio_tension, ladera, doble, foco, dos_grupos, mar,
};
// sombras laterales (contraste de la escena) en los bordes
const bordes = (f) => (t, u) => {
  f(t, u);
  fillOnly(rect(-400, -400, 300, H + 800), 'rgba(13,43,58,.35)', { boil: 0 });
  fillOnly(rect(W - 300, -400, 700, H + 800), 'rgba(13,43,58,.35)', { boil: 0 });
};
export const ESCENAS = Object.fromEntries(Object.entries(escenas).map(([k, f]) => [k, bordes(f)]));

// —— PLANOS: frase donde empieza, escena, cámara [cx, cy, zoom inicial, zoom final], wipe (cambio de lugar o tiempo),
//    tag ['LUGAR · TIEMPO', 'dato'], musica, temblor, sfx. La sala inicial va hasta la frase 3; la sala final arranca en la frase 15.
export const PLANOS = [
  { frase: 3,  escena: 'camino',        cam: [540, 1300, 1.0, 1.1],  tag: ['BOSQUE · ATARDECER', 'HUIDA'], musica: 'tema' },
  { frase: 4,  escena: 'arrecife',      cam: [540, 1200, 1.0, 1.12], wipe: true, tag: ['ARRECIFE · DÍA', 'TERRITORIO NUEVO'], musica: 'calma' },
  { frase: 5,  escena: 'arrecife',      cam: [540, 1250, 1.05, 1.15], musica: 'calma' },
  { frase: 6,  escena: 'ninos',         cam: [540, 1300, 1.0, 1.1],  musica: 'calma' },
  { frase: 7,  escena: 'refugio',       cam: [540, 1250, 1.0, 1.08], wipe: true, tag: ['REFUGIO · NOCHE', 'SILENCIO'], musica: 'calma' },
  { frase: 8,  escena: 'refugio_tension', cam: [540, 1300, 1.0, 1.2], temblor: 3, musica: 'tension' },
  { frase: 9,  escena: 'ladera',        cam: [540, 1250, 1.0, 1.1],  wipe: true, tag: ['LADERA · NOCHE', 'PUEBLO DE LA CENIZA'], musica: 'tension' },
  { frase: 10, escena: 'ladera',        cam: [540, 1300, 1.05, 1.2], musica: 'tension' },
  { frase: 11, escena: 'doble',         cam: [540, 1250, 1.0, 1.12], musica: 'tension' },
  { frase: 12, escena: 'foco',          cam: [540, 1250, 1.1, 1.25], wipe: true, musica: 'silencio' },
  { frase: 13, escena: 'dos_grupos',    cam: [540, 1300, 1.0, 1.15], wipe: true, temblor: 4, musica: 'tension' },
  { frase: 14, escena: 'mar',           cam: [540, 1250, 1.0, 1.12], wipe: true, tag: ['ARRECIFE · ATARDECER', 'CAE LA CENIZA'], musica: 'panico', sfx: [['golpe', 0]] },
];
