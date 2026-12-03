// pelicula.js · Project Hail Mary (2026) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'Project Hail Mary';
export const SUB = '2026';
export const GENERO = 'ciencia ficción';           // ritmo: un cambio visual cada 2 a 2,5 s
// Paleta de la película (guion visual): acento, oscuro, claro. Portal: colores que nada más usa.
export const PALETA = { acento: '#ff9f1c', oscuro: '#0b1733', claro: '#d8f3ff' };
export const PORTAL = ['#39ffa6', '#00b4ff', '#b388ff'];

// —— FICHA DE CONTINUIDAD: el protagonista ancla (adulto, traje blanco con franjas naranjas)
const PROTA = { piel: '#f2c9a0', pelo: '#5a3a26', peinado: 'corto', top: '#eef3f8', pant: '#eef3f8', zap: '#2a2228' };
const STRIPE = '#ff9f1c';

// —— ESCENAS: una función por lugar. (t, u) = segundo del video y avance del plano
const noche = () => fillOnly(rect(-400, -400, W + 800, H + 800), '#1f3560', { boil: 0 });
const luzRoja = (t) => {
  // tiras de luz de la nave: parpadean en rojo
  for (let k = 0; k < 5; k++) {
    const on = Math.sin(t * 9 + k * 1.7) > -0.2;
    fillOnly(rect(120 + k * 190, 90, 130, 26), on ? '#ff3d3d' : '#4a1420', { boil: 0 });
  }
};
const consola = () => {
  fillOnly(rect(-400, 1380, W + 800, 900), '#16244a', { boil: 0 });
  fillOnly(rect(-400, 1380, W + 800, 40), '#2a3a5c', { boil: 0 });
  shape(rr(180, 1420, 720, 150, 30), { fill: '#0b1733', shade: () => fillOnly(rect(180, 1420, 720, 30), '#2a3a5c', { boil: .3 }) });
};
const estrellas = (n, y0, y1) => { for (let i = 0; i < n; i++) dot((i * 173) % W, y0 + ((i * 97) % (y1 - y0)), 3, '#d8f3ff'); };

const ESCENAS = {
  cabina: (t, u) => {
    noche();
    ventana(120, 380, 840, 560, (x, y, w, h) => { cielo(['#05070f', '#0b1733', '#16244a'], y, y + h); estrellas(40, y + 10, y + h - 20); }, STRIPE);
    luzRoja(t);
    consola();
    persona({ t, x: 540, y: 1560, s: 1.1, ...PROTA, look: [-0.3, 0], boca: { sm: 0.2 }, temblor: 2 });
  },
  sol: (t, u) => {
    noche();
    ventana(120, 300, 840, 700, (x, y, w, h) => {
      fillOnly(rect(x, y, w, h), '#05070f', { boil: 0 });
      shape(ell(x + w * 0.5, y + h * 0.42, 330, 330, 40), { fill: '#ff9f1c' });
      shape(ell(x + w * 0.5, y + h * 0.42, 250, 250, 40), { fill: '#ffc75c' });
      // mancha oscura: crece con el avance del plano
      shape(ell(x + w * 0.62, y + h * 0.38, 70 + 90 * u, 50 + 60 * u, 30), { fill: '#0b1733' });
      estrellas(20, y + 20, y + h * 0.5);
    }, STRIPE);
    consola();
    persona({ t, x: 540, y: 1560, s: 1.1, ...PROTA, look: [0.2, -0.4], boca: { sm: 0.1 }, brazos: 'abajo' });
  },
  tierra: (t, u) => {
    noche();
    estrellas(60, 60, 1200);
    shape(ell(540, 1000, 440, 440, 40), { fill: '#2a9df4' });
    fillOnly(spline([[300, 860], [420, 800], [520, 860], [440, 960], [330, 980]]), '#3fbf7a', { boil: .4 });
    fillOnly(spline([[600, 1080], [720, 1040], [790, 1120], [680, 1170]]), '#3fbf7a', { boil: .4 });
    shape(ell(540, 1000, 440, 440, 40), { fill: 'rgba(0,0,0,0)', stroke: true, lw: 6 });
    consola();
    persona({ t, x: 300, y: 1560, s: 0.7, ...PROTA, look: [0.6, -0.5], boca: { sm: 0.1 } });
  },
  hielo: (t, u) => {
    noche();
    estrellas(40, 60, 1200);
    shape(ell(540, 1000, 440, 440, 40), { fill: '#2a9df4' });
    fillOnly(spline([[140, 830], [300, 770], [540, 800], [780, 760], [940, 830], [900, 900], [540, 880], [180, 905]]), '#eef8ff', { boil: .5 });
    fillOnly(spline([[300, 860], [420, 800], [520, 860], [440, 960], [330, 980]]), '#3fbf7a', { boil: .4 });
    consola();
    persona({ t, x: 540, y: 1560, s: 1.0, ...PROTA, look: [0, -0.6], boca: { sm: 0.1 } });
  },
  pasillo: (t, u) => {
    fillOnly(rect(-400, -400, W + 800, H + 800), '#101a30', { boil: 0 });
    fillOnly(spline([[-200, -200], [1280, -200], [820, 720], [260, 720]]), '#2c4a7e', { boil: 0 });
    fillOnly(spline([[260, 1560], [820, 1560], [820, 720], [260, 720]]), '#050b18', { boil: 0 });
    for (let k = 0; k < 4; k++) {
      const on = Math.sin(t * 5 + k * 2.3) > 0;
      if (on) fillOnly(rect(460, 200 + k * 130, 160, 26), '#ffffff', { boil: 0 });
    }
    fillOnly([[540, 1640], [250, 700], [830, 700]], 'rgba(216,243,255,.16)', { boil: .4 });
    persona({ t, x: 540, y: 1640, s: 0.95, ...PROTA, look: [0, -0.2], boca: { sm: 0.1 }, temblor: 3 });
  },
  piezas: (t, u) => {
    noche();
    for (let i = 0; i < 6; i++) {
      const x = 180 + i * 130 + Math.sin(t * 2 + i) * 22, y = 700 + (i % 3) * 170 + Math.cos(t * 1.6 + i) * 18;
      shape(rr(x, y, 110, 70, 16), { fill: i % 2 ? '#ff9f1c' : '#d8f3ff' });
    }
    consola();
    persona({ t, x: 540, y: 1560, s: 1.1, ...PROTA, look: [0, 0.5], brazos: 'adelante', boca: { sm: 0.2 } });
  },
  silueta: (t, u) => {
    noche();
    ventana(120, 380, 840, 560, (x, y, w, h) => {
      fillOnly(rect(x, y, w, h), '#05070f', { boil: 0 });
      shape(ell(x + w * 0.62, y + h * 0.55, 150, 330, 40), { fill: '#0d1a36' });
      estrellas(25, y + 20, y + h * 0.4);
    }, STRIPE);
    luzRoja(t);
    consola();
    persona({ t, x: 540, y: 1560, s: 1.2, ...PROTA, look: [1, -0.5], boca: { o: 0.3 }, ceja: 0.6 });
  },
  foco: (t, u) => {
    fillOnly(rect(-400, -400, W + 800, H + 800), '#152545', { boil: 0 });
    fillOnly([[540, -100], [250, 1920], [830, 1920]], 'rgba(216,243,255,.34)', { boil: .4 });
    persona({ t, x: 540, y: 1560, s: 1.2, ...PROTA, look: [0, 0], boca: { sm: 0.3 } });
  },
  apagon: (t, u) => {
    fillOnly(rect(-400, -400, W + 800, H + 800), '#24355a', { boil: 0 });
    fillOnly(rect(860, 500, 200, 1100), '#fff3d6', { boil: 0 });   // puerta de luz al fondo
    fillOnly(rect(-400, 1560, W + 800, 400), '#050b18', { boil: 0 });
    if (Math.sin(t * 9) > 0.6) fillOnly(rect(120, 90, 840, 26), '#ff3d3d', { boil: 0 });
    persona({ t, x: 540, y: 1560, s: 1.1, ...PROTA, look: [0, 0], boca: { o: 0.4 } });
  },
};
export { ESCENAS };

// —— PLANOS: frase donde empieza (la numeración es la de la voz), escena, cámara [cx, cy, zoom inicial, zoom final],
//    wipe (remolino del portal al cambiar de lugar o tiempo), tag (cabecera), musica (tema|tension|calma|panico|silencio)
export const PLANOS = [
  { frase: 3,  escena: 'cabina', cam: [540, 1000, 1.0, 1.08], wipe: true, tag: ['NAVE · TIEMPO INCIERTO', 'SIN MEMORIA'], musica: 'tema' },
  { frase: 5,  escena: 'cabina', cam: [540, 1300, 1.15, 1.25], musica: 'tension' },
  { frase: 7,  escena: 'cabina', cam: [540, 800, 1.0, 1.1], musica: 'tension' },
  { frase: 9,  escena: 'sol',    cam: [540, 700, 1.0, 1.15], wipe: true, tag: ['SOL · AHORA', 'MANCHA OSCURA'], musica: 'tension' },
  { frase: 11, escena: 'sol',    cam: [540, 560, 1.15, 1.3], musica: 'tension' },
  { frase: 12, escena: 'tierra', cam: [540, 1000, 1.0, 1.1], wipe: true, tag: ['TIERRA · HOY', 'LA GENTE SIGUE SU DÍA'], musica: 'calma' },
  { frase: 14, escena: 'tierra', cam: [540, 1100, 1.15, 1.25], musica: 'calma' },
  { frase: 17, escena: 'hielo',  cam: [540, 900, 1.0, 1.12], wipe: true, tag: ['TIERRA · EN DÉCADAS', 'EL HIELO AVANZA'], musica: 'tension' },
  { frase: 18, escena: 'hielo',  cam: [540, 1000, 1.05, 1.15], musica: 'tension' },
  { frase: 20, escena: 'hielo',  cam: [540, 850, 1.1, 1.2], musica: 'tension' },
  { frase: 21, escena: 'pasillo', cam: [540, 1000, 1.0, 1.1], wipe: true, musica: 'silencio', temblor: 2 },
  { frase: 22, escena: 'piezas', cam: [540, 1000, 1.05, 1.15], wipe: false, musica: 'tension' },
  { frase: 24, escena: 'piezas', cam: [540, 1250, 1.15, 1.3], musica: 'tension' },
  { frase: 26, escena: 'piezas', cam: [540, 900, 1.0, 1.1], musica: 'tension' },
  { frase: 27, escena: 'silueta', cam: [540, 900, 1.0, 1.2], wipe: true, musica: 'panico' },
  { frase: 29, escena: 'foco', cam: [540, 1000, 1.1, 1.2], wipe: false, musica: 'silencio' },
  { frase: 31, escena: 'foco', cam: [540, 1100, 1.2, 1.3], musica: 'tension' },
  { frase: 32, escena: 'apagon', cam: [540, 1000, 1.0, 1.05], wipe: true, musica: 'tension', temblor: 3 },
];
