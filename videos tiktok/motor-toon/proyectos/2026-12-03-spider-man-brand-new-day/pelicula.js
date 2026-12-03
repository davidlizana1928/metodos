// pelicula.js · Spider-Man: Un nuevo día (2026) · lo único que se escribe por película (guion visual: instrucciones/2026-12-03-spider-man-brand-new-day/guion-visual.txt)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'SPIDER-MAN\nUN NUEVO DÍA';
export const SUB = '2026';
export const GENERO = 'accion';           // ritmo: un cambio visual cada 1,5-2 s
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = { acento: '#c8102e', oscuro: '#14213d', claro: '#f4f1de' };
export const PORTAL = ['#4fb8d8', '#e0609e', '#d9b84a'];

// —— FICHA DE CONTINUIDAD: personajes originales (sin emblema de araña ni rostro de actor)
const HEROE = { piel: '#c98f66', pelo: '#2a1f1a', peinado: 'corto', top: '#2f6fd6', pant: '#1a2b5a', chal: '#2f6fd6', zap: '#0b1530' };
const TIA = { piel: '#a8704a', pelo: '#c9c2b0', peinado: 'moño', top: '#3d6b4f', falda: '#3d6b4f', zap: '#2a2228' };
const GENTE_A = { piel: '#e0b08a', pelo: '#3a2a22', peinado: 'corto', top: '#6b7280', pant: '#3a3f4a', zap: '#1b1422' };
const GENTE_B = { piel: '#8a5a3c', pelo: '#1b1422', peinado: 'ondulado', top: '#d9822b', pant: '#2b2f38', zap: '#1b1422' };

// —— PIEZAS COMUNES
const cielo_noche = (y0 = -400, y1 = 1400) => cielo(['#2a2a6a', '#4a3a9a', '#6a4aaa'], y0, y1);
const luna = (x = 800, y = 360) => fillOnly(ell(x, y, 120, 120, 24), '#fff3d6', { boil: 0 });
const skyline = (ys) => {
  for (const [x, y, w] of ys) fillOnly(rect(x, y, w, 1600 - y), '#14213d', { boil: 0 });
};
const ojo_amarillo = (x, y, r = 26) => { fillOnly(ell(x, y, r, r * 1.2, 16), '#ffd60a', { boil: 0 }); dot(x + 4, y + 4, r * .35, INK); };
const rayo = () => fillOnly(spline([[400, 1290], [440, 1390], [400, 1400], [450, 1520], [380, 1420], [420, 1410]]), '#c8102e', { boil: 0 });

// —— ESCENAS (una función por lugar). (t, u) = segundo del video y avance del plano
const ESCENAS = {
  // Frases 3-5: azotea de noche, el héroe mira la ciudad
  azotea: (t, u) => {
    cielo_noche();
    luna();
    skyline([[-40, 1080, 220], [200, 980, 180], [400, 1120, 260], [700, 960, 200], [920, 1100, 240]]);
    for (const [x, y] of [[80, 1180], [260, 1100], [460, 1200], [760, 1080], [960, 1200]]) fillOnly(rect(x, y, 50, 70), '#ffd60a', { boil: 0 });
    fillOnly(rect(-400, 1500, W + 800, 800), '#0a0320', { boil: 0 });
    rayo();
    persona({ t, x: 540, y: 1500, ...HEROE, look: [.3, 0], boca: { sm: .2 } });
  },
  // Frase 6-8: casa de la tía, ventana cálida
  tia: (t, u) => {
    fillOnly(rect(-400, -400, W + 800, H + 800), '#3b2212', { boil: 0 });
    ventana(230, 380, 620, 720, (x, y, w, h) => {
      cielo(['#ffe08a', '#ffb347', '#ff6b35'], y, y + h * .6);
      fillOnly(rect(x, y + h * .6, w, h * .4), '#14213d', { boil: 0 });
    });
    fillOnly(rect(-400, 1600, W + 800, 700), '#4a2e1a', { boil: 0 });
    lampara(90, 1560, 520, .4);
    persona({ t, x: 740, y: 1640, face: -1, ...TIA, look: [-1, 0], boca: { sm: .3 } });
  },
  // Frases 9-11: la calle, la gente aplaude al héroe
  calle: (t, u) => {
    cielo(['#8e1b4a', '#c8102e', '#ff7a4d'], -400, 1000);
    fillOnly(rect(-400, 1000, W + 800, H), '#3a1a2e', { boil: 0 });
    for (const [x, c] of [[120, GENTE_A], [300, GENTE_B], [760, GENTE_B], [940, GENTE_A]])
      persona({ t, x, y: 1720, s: .8, ...c, brazos: 'adelante', look: [x < 540 ? 1 : -1, 0], boca: { o: .3 } });
    persona({ t, x: 540, y: 1640, s: 1.1, ...HEROE, look: [0, 1], boca: { sm: .1 } });
  },
  // Frases 12-13: el edificio de la agencia y EL EXTRAÑO
  organizacion: (t, u) => {
    fillOnly(rect(-400, -400, W + 800, H + 800), '#4b1d6b', { boil: 0 });
    fillOnly(rect(180, 300, 720, 1300), '#2e86c1', { boil: 0 });
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) fillOnly(rect(250 + j * 220, 420 + i * 280, 120, 170), '#ffd60a', { boil: 0 });
    shape(spline([[540, 1000], [360, 1500], [290, 1900], [790, 1900], [720, 1500]]), { fill: '#5b2a86' });
    shape(ell(540, 900, 110, 130, 24), { fill: '#14213d' });
    ojo_amarillo(496, 880); ojo_amarillo(584, 880);
    persona({ t, x: 880, y: 1750, s: .9, face: -1, ...HEROE, look: [-1, 0], boca: { sm: .2 } });
  },
  // Frases 14-19: el cuerpo que cambia, primer plano del héroe
  cuerpo: (t, u) => {
    cielo(['#101a2e', '#1e2e4e', '#8ab8e0'], -400, H);
    for (let k = 0; k < 5; k++) stroke([[260, 700 + k * 120], [820, 700 + k * 120]], 12, { line: '#ff8ac8' });
    persona({ t, x: 540, y: 1900, s: 1.9, ...HEROE, ceja: -.4, lid: .3, boca: { sm: .1 }, look: [0, 0] });
  },
  // Frases 20-22: la pelea en la azotea
  pelea: (t, u) => {
    cielo_noche();
    luna(160, 380);
    skyline([[-40, 1080, 220], [400, 1120, 260], [920, 1100, 240]]);
    for (const [x, y] of [[80, 1180], [520, 1140], [960, 1120]]) fillOnly(rect(x, y, 50, 70), '#ffd60a', { boil: 0 });
    fillOnly(rect(-400, 1500, W + 800, 800), '#2a0b3d', { boil: 0 });
    shape(spline([[700, 1000], [560, 1400], [520, 1720], [880, 1720], [840, 1400]]), { fill: '#5b2a86' });
    ojo_amarillo(700, 1000, 22);
    persona({ t, x: 380, y: 1500, ...HEROE, look: [1, 0], boca: { o: .3 } });
    rayo();
  },
  // Frase 23: primer plano de EL EXTRAÑO (silencio)
  extrano: (t, u) => {
    cielo(['#b06ad0', '#7a4ab0', '#4a2a80'], -400, H);
    shape(ell(540, 800, 340, 420, 24), { fill: '#0a0320' });
    ojo_amarillo(470, 780, 40); ojo_amarillo(610, 780, 40);
  },
  // Frases 24-26: amanecer en la azotea, la decisión
  amanecer: (t, u) => {
    cielo(['#ff7a4d', '#ffd166', '#ffe9a8'], -400, 1000);
    fillOnly(rect(-400, 1500, W + 800, 800), '#2a0b3d', { boil: 0 });
    persona({ t, x: 540, y: 1500, ...HEROE, look: [.5, 0], boca: { sm: .2 } });
  },
  // Frase 27: el remolino del portal al cerrar el tramo
  portal: (t, u) => {
    fillOnly(rect(-400, -400, W + 800, H + 800), '#0b0f1f', { boil: 0 });
    for (const k of [2, 1, 0]) shape(ell(540, 1000, 300 + k * 120, 300 + k * 120, 32), { fill: PORTAL[k] });
  },
};
export { ESCENAS };

// —— PLANOS: frase de la voz donde empieza, escena, cámara [cx, cy, zoom inicial, zoom final],
//    wipe (remolino del portal al cambiar de lugar o tiempo), tag (cabecera de terminal), musica, temblor
export const PLANOS = [
  { frase: 3, escena: 'azotea', cam: [540, 1300, 1.0, 1.1], wipe: true, tag: ['NUEVA YORK · PRESENTE', 'NADIE SABE QUE ERES TÚ'], musica: 'tema' },
  { frase: 4, escena: 'azotea', cam: [540, 1300, 1.0, 1.08], musica: 'tema' },
  { frase: 6, escena: 'tia', cam: [540, 1300, 1.0, 1.1], wipe: true, tag: ['CASA DE TU TÍA · NOCHE', 'NO TE RECONOCE'], musica: 'calma' },
  { frase: 8, escena: 'tia', cam: [520, 1000, 1.15, 1.3], musica: 'calma' },
  { frase: 9, escena: 'calle', cam: [540, 1300, 1.0, 1.1], wipe: true, tag: ['CALLE · NOCHE', 'LA CIUDAD TE APLAUDE'], musica: 'tension' },
  { frase: 10, escena: 'calle', cam: [540, 1200, 1.05, 1.18], musica: 'tension', temblor: 2 },
  { frase: 12, escena: 'organizacion', cam: [540, 1300, 1.0, 1.1], wipe: true, tag: ['AGENCIA DE CONTROL DE DESASTRES', 'UN ENEMIGO NUEVO'], musica: 'panico', temblor: 3 },
  { frase: 13, escena: 'organizacion', cam: [540, 1000, 1.1, 1.22], musica: 'panico' },
  { frase: 14, escena: 'cuerpo', cam: [540, 900, 1.0, 1.1], wipe: true, tag: ['AZOTEA · MADRUGADA', 'TU CUERPO CAMBIA'], musica: 'tension' },
  { frase: 15, escena: 'cuerpo', cam: [540, 800, 1.0, 1.08], musica: 'silencio' },
  { frase: 17, escena: 'cuerpo', cam: [540, 800, 1.0, 1.06], musica: 'calma' },
  { frase: 19, escena: 'azotea', cam: [540, 1300, 1.0, 1.06], musica: 'calma' },
  { frase: 20, escena: 'pelea', cam: [540, 1200, 1.0, 1.15], wipe: true, tag: ['AZOTEA · NOCHE', 'CADA PELEA CUESTA MÁS'], musica: 'panico', temblor: 4 },
  { frase: 22, escena: 'pelea', cam: [520, 1200, 1.1, 1.25], musica: 'tension' },
  { frase: 23, escena: 'extrano', cam: [540, 800, 1.0, 1.3], musica: 'silencio', temblor: 3 },
  { frase: 24, escena: 'amanecer', cam: [540, 1300, 1.0, 1.1], wipe: true, tag: ['AZOTEA · AL AMANECER', 'TU DECISIÓN'], musica: 'tension' },
  { frase: 25, escena: 'amanecer', cam: [540, 1100, 1.1, 1.25], musica: 'tension' },
  { frase: 26, escena: 'pelea', cam: [540, 1200, 1.0, 1.12], musica: 'panico', temblor: 3 },
  { frase: 27, escena: 'portal', cam: [540, 1000, 1.0, 1.1], wipe: true, musica: 'silencio' },
];
