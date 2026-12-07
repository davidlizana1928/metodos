// pelicula.js · Sinners (2025) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'Sinners';
export const SUB = '2025';
export const GENERO = 'terror';           // ritmo: un cambio visual cada ~2.5 s
// Paleta de la película (guion visual) + colores del portal (nada más usa estos tonos)
export const PALETA = { acento: '#E0A526', oscuro: '#1B1420', claro: '#F2E6CE' };
export const PORTAL = ['#C8473B', '#2F6F73', '#E9C46A'];

// —— FICHA DE CONTINUIDAD: personajes definidos una vez y reutilizados idénticos
const PROTA   = { piel: '#8a5a3a', pelo: '#1B1420', peinado: 'corto', top: '#F2E6CE', pant: '#1B1420', zap: '#1B1420', lid: .2 };
const HERMANO = { piel: '#7a4a2c', pelo: '#1B1420', peinado: 'flequillo', top: '#a8432e', pant: '#3d2844', lid: .1 };
const GENTE_A = { piel: '#5c3a26', pelo: '#2a1d18', peinado: 'largo', top: '#F2E6CE', pant: '#3d2844' };
const GENTE_B = { piel: '#6e4630', pelo: '#1B1420', peinado: 'moño', top: '#7b5a8c', falda: '#7b5a8c' };

// —— primitivas locales
const DIA = ['#f6d9a8', '#f0c98a', '#e8b86a'];
const NOCHE = ['#2b1d44', '#3d2a5e', '#5a3a6e'];
const suelo = (y, col) => fillOnly(rect(-400, y, W + 800, H + 800 - y), col, { boil: 0 });
const interior = (pared, piso) => {
  fillOnly(rect(-400, -400, W + 800, 1750 + 400), pared, { boil: 0 });
  suelo(1750, piso);
};
const llave = (x, y) => {   // manojo de llaves en la mano (coordenadas locales de persona)
  shape(ell(x, y, 14, 18, 12), { fill: '#E0A526' });
  stroke([[x, y + 14], [x, y + 60]], 6, { line: '#E0A526' });
};
const luzCalida = (x, y, r = 110) => {
  fillOnly(ell(x, y, r, r * .7, 20), 'rgba(224,165,38,.28)', { boil: 0 });
  shape(ell(x, y, 26, 20, 14), { fill: '#E0A526' });
};

// —— galpón por fuera (día o noche), con letrero de luces y puerta
const galpon = (t, noche) => {
  cielo(noche ? NOCHE : DIA, -400, 1100);
  suelo(1250, noche ? '#3a2452' : '#b0743a');
  fillOnly(rect(200, 700, 680, 560), '#5A4E46', { boil: 0 });
  fillOnly(spline([[160, 720], [540, 540], [920, 720]]), '#3d2e28', { boil: 0 });
  fillOnly(rect(300, 620, 480, 70), noche ? '#2a1d33' : '#5A4E46', { boil: 0 });
  for (let i = 0; i < 8; i++) luzCalida(320 + i * 56, 655, 40);
  fillOnly(rect(470, 1000, 140, 260), '#1B1420', { boil: 0 });
};

// —— ESCENAS: una función por lugar. (t, u) = segundo del video y avance del plano
const camino = (t, u) => {
  cielo(DIA, -400, 1100);
  suelo(1100, '#b0743a');
  stroke([[300, H + 200], [440, 1150], [640, 1150], [780, H + 200]], 9, { line: '#8a5a3a' });
  fillOnly(ell(880, 420, 80, 80, 16), '#E0A526', { boil: 0 });          // sol bajo
  persona({ t, x: 540, y: 1650, ...PROTA, brazos: 'adelante', look: [.2, 0], boca: { sm: .25 },
    sostiene: (x, y) => llave(x, y) });
};
const galpon_dia = (t) => galpon(t, false);
const galpon_noche = (t) => galpon(t, true);

const limpieza = (t) => {
  interior('#5A4E46', '#3a2c26');
  stroke([[360, 900], [360, 1700]], 12, { line: '#6b4a2e' });            // escalera
  for (let i = 0; i < 4; i++) stroke([[330, 1000 + i * 180], [390, 1000 + i * 180]], 9, { line: '#6b4a2e' });
  fillOnly(rect(640, 900, 260, 420), '#a8432e', { boil: 0 });           // pared pintada de rojo
  persona({ t, x: 540, y: 1700, s: 1.05, ...HERMANO, brazos: 'arriba', look: [.5, -.2],
    boca: { o: Math.abs(Math.sin(window.q(t) * 9)) * .3 } });
};

const luces = (t) => {
  interior('#3d2e28', '#2a1d18');
  for (let i = 0; i < 4; i++) {
    const x = 160 + i * 240;
    stroke([[x, 0], [x, 300]], 6, { line: '#1B1420' });
    luzCalida(x, 380, 120);
  }
  persona({ t, x: 300, y: 1700, ...PROTA, look: [.6, -.2], boca: { sm: .3 } });
  persona({ t, x: 780, y: 1700, face: -1, ...HERMANO, brazos: 'adelante', look: [-.6, -.2],
    boca: { o: Math.abs(Math.sin(window.q(t) * 7)) * .25 } });
};

const calle = (t) => {
  cielo(['#f0c98a', '#d9a060', '#b0743a'], -400, 1150);
  suelo(1150, '#8a5a3a');
  const paso = (t * 60) % 240;
  persona({ t, x: 180 + paso, y: 1650, s: .95, ...GENTE_A, brazos: 'abajo', look: [.3, 0], boca: { sm: .2 } });
  persona({ t, x: 380 + paso * .5, y: 1650, s: .9, ...GENTE_B, brazos: 'abajo', look: [.1, 0] });
  persona({ t, x: 760, y: 1650, ...PROTA, brazos: 'adelante', look: [-.5, 0], ceja: .3, boca: { sm: .2 } });
};

const porche = (t) => {
  cielo(NOCHE, -400, 1150);
  suelo(1150, '#5a2e3a');
  fillOnly(rect(520, 900, 40, 800), '#3a2c26', { boil: 0 });             // poste del porche
  persona({ t, x: 260, y: 1650, s: 1, ...GENTE_A, brazos: 'cruzados', look: [.8, 0], ceja: -.5, boca: { sm: .1 } });
  persona({ t, x: 380, y: 1650, s: 1, ...GENTE_B, brazos: 'cruzados', look: [.8, 0], ceja: -.6 });
  persona({ t, x: 800, y: 1650, face: -1, ...PROTA, brazos: 'adelante', look: [-.8, 0], ceja: 1, boca: { o: .3 } });
};

const salon = (t) => {
  interior('#6a2f5a', '#8a4a2e');
  lampara(60, 900, 320, 1);
  for (let i = 0; i < 6; i++) {
    const x = 120 + i * 170;
    const bob = Math.sin(window.q(t) * 2 + i) * 14;
    persona({ t, x, y: 1700 + bob, s: .9, ...(i % 2 ? GENTE_A : GENTE_B), pose: 'pie',
      brazos: i % 2 ? 'arriba' : 'adelante', look: [.4, 0], boca: { o: .3 } });
  }
};

const calle_noche = (t) => {
  cielo(NOCHE, -400, 1150);
  suelo(1150, '#3a2452');
  lampara(820, 1000, 640, 1);
  persona({ t, x: 540, y: 1650, ...PROTA, look: [-.6, 0], temblor: 4, ceja: .5, boca: { o: .25 } });
};

const cielo_negro = (t) => {
  cielo(NOCHE, -400, 1300);
  suelo(1300, '#1B1420');
  shape(ell(380, 1200, 90, 70, 16), { fill: '#F2E6CE' });               // dos ojos grandes en el horizonte
  shape(ell(700, 1200, 90, 70, 16), { fill: '#F2E6CE' });
  dot(380 + Math.sin(window.q(t) * 3) * 10, 1205, 22, INK);
  dot(700 + Math.sin(window.q(t) * 3) * 10, 1205, 22, INK);
};

const puerta_cerrada = (t) => {
  galpon(t, true);
  persona({ t, x: 540, y: 1650, ...PROTA, look: [0, 0], boca: { sm: 0 }, lid: .4 });
};

const puerta_abre = (t, u) => {
  galpon(t, true);
  const k = Math.min(1, Math.max(0, u * 1.6));                          // la puerta se abre hacia adentro
  fillOnly(rect(470 + k * 70, 1000, 140 - k * 70, 260), '#0d0a10', { boil: 0 });
  fillOnly(spline([[470, 1000], [610, 1000], [780, 1300], [300, 1300]]), 'rgba(224,165,38,.22)', { boil: 0 });
  persona({ t, x: 540, y: 1650, ...PROTA, look: [.2, 0], temblor: 6, boca: { o: .5 } });
};

// sombras laterales (contraste de la escena): se dibujan encima de cada escena, en los bordes
const bordes = (f) => (t, u) => {
  f(t, u);
  fillOnly(rect(-400, -400, 300, H + 800), 'rgba(27,20,32,.62)', { boil: 0 });
  fillOnly(rect(W - 300, -400, 700, H + 800), 'rgba(27,20,32,.62)', { boil: 0 });
};
const escenas = {
  camino, galpon_dia, galpon_noche, limpieza, luces, calle, porche, salon,
  calle_noche, cielo_negro, puerta_cerrada, puerta_abre,
};
export const ESCENAS = Object.fromEntries(Object.entries(escenas).map(([k, f]) => [k, bordes(f)]));

// —— PLANOS: frase de la voz donde empieza, escena, cámara [cx, cy, zoom inicial, zoom final],
//    wipe (remolino del portal al cambiar de lugar o tiempo), tag ['LUGAR · TIEMPO', 'dato'], musica, temblor
export const PLANOS = [
  { frase: 3,  escena: 'camino',        cam: [540, 1300, 1.0, 1.1],  tag: ['MISSISSIPPI · 1932', 'VUELVE AL PUEBLO'], musica: 'tema' },
  { frase: 4,  escena: 'galpon_dia',    cam: [540, 1200, 1.0, 1.12], wipe: true, tag: ['GALPÓN · DÍA', 'LLAVES NUEVAS'], musica: 'tema' },
  { frase: 5,  escena: 'luces',         cam: [540, 1250, 1.0, 1.1],  wipe: true, tag: ['GALPÓN · DÍA', 'LUCES NUEVAS'], musica: 'calma' },
  { frase: 6,  escena: 'calle',         cam: [540, 1300, 1.0, 1.08], wipe: true, tag: ['CALLE · DÍA', 'LLEGA LA GENTE'], musica: 'tension' },
  { frase: 8,  escena: 'porche',        cam: [540, 1300, 1.0, 1.15], temblor: 3, musica: 'tension' },
  { frase: 9,  escena: 'galpon_noche',  cam: [540, 1150, 1.0, 1.1],  wipe: true, tag: ['GALPÓN · NOCHE', 'INAUGURACIÓN'], musica: 'tema' },
  { frase: 10, escena: 'galpon_noche',  cam: [540, 1000, 1.12, 1.3], musica: 'tension' },
  { frase: 11, escena: 'salon',         cam: [540, 1250, 1.0, 1.12], wipe: true, tag: ['SALÓN · NOCHE', 'EL BLUES SUENA'], musica: 'tema' },
  { frase: 12, escena: 'salon',         cam: [300, 1350, 1.2, 1.1], musica: 'tema' },
  { frase: 13, escena: 'calle_noche',   cam: [540, 1300, 1.05, 1.2], wipe: true, musica: 'tension' },
  { frase: 14, escena: 'cielo_negro',   cam: [540, 1250, 1.0, 1.1],  wipe: true, tag: ['EXTERIOR · NOCHE', 'ALGO VIENE'], musica: 'tension' },
  { frase: 15, escena: 'cielo_negro',   cam: [380, 1200, 1.2, 1.45], musica: 'tension' },
  { frase: 16, escena: 'puerta_cerrada', cam: [540, 1300, 1.0, 1.15], musica: 'silencio' },
  { frase: 17, escena: 'puerta_abre',   cam: [540, 1250, 1.0, 1.2],  temblor: 6, musica: 'panico', sfx: [['golpe', 0]] },
];
