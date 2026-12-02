// pelicula.js · La Odisea (2026) · lo único que se escribe por película (guion visual: instrucciones/2026-12-02-la-odisea/guion-visual.txt)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'LA ODISEA';
export const SUB = '2026';
export const GENERO = 'aventura';           // ritmo: un cambio visual cada 2,5 s
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = { acento: '#d9a441', oscuro: '#1f5a74', claro: '#f2e6c9' };
export const PORTAL = ['#3ef2d0', '#ff5fa2', '#8a6bff'];

// —— FICHA DE CONTINUIDAD: personajes definidos una vez y reutilizados idénticos
const TU = { piel: '#8a5a3c', pelo: '#2a2320', peinado: 'corto', barba: '#2a2320', top: '#2d6a8a', pant: '#2b2f38', chal: '#5a2a33', zap: '#1b1422' };
const ESPOSA = { piel: '#d9a88a', pelo: '#a0592a', peinado: 'moño', top: '#f4ead2', falda: '#2f5d8a', chal: '#d9a441', zap: '#3a2a20' };
const SOLDADO = { piel: '#c98f66', pelo: '#2a2320', peinado: 'corto', top: '#7a1020', pant: '#3a3f4a', zap: '#1b1422' };
const CONSEJERO = { piel: '#a8704a', pelo: '#c9c2b0', peinado: 'calvo', barba: '#c9c2b0', top: '#2f5d8a', pant: '#2b2f38', zap: '#1b1422' };
const MENSAJERO = { piel: '#e0b08a', pelo: '#6a4a2a', peinado: 'ondulado', top: '#5a2a33', pant: '#3a2a22', zap: '#1b1422' };

// —— PIEZAS COMUNES
const mar = (y0, c1, c2) => {
  fillOnly(rect(-400, y0, W + 800, H), c1, { boil: 0 });
  for (let k = 0; k < 7; k++) stroke([[-100 + (k % 2) * 90, y0 + 90 + k * 110], [260 + (k % 2) * 90, y0 + 90 + k * 110]], 6, { line: c2 });
};
const barco = (x, y, s = 1) => {
  push(); translate(x, y); scale(s);
  shape(spline([[-190, 0], [190, 0], [140, 85], [-140, 85]]), { fill: '#1f5a74' });
  stroke([[0, 0], [0, -430]], 14, { line: '#1f5a74' });
  shape(spline([[14, -400], [180, -210], [14, -230]]), { fill: '#f2e6c9' });
  fillOnly(rect(14, -330, 110, 22), '#d9a441', { boil: 0 });
  shape(spline([[-14, -360], [-150, -190], [-14, -200]]), { fill: '#f2e6c9' });
  pop();
};
const ojo = (x, y, r = 22, pupila = 8) => { fillOnly(ell(x, y, r, r * 1.2, 16), '#ffffff', { boil: 0 }); dot(x + 4, y + 4, pupila, INK); };

// —— ESCENAS (una función por lugar). (t, u) = segundo del video y avance del plano
const casa = (t, u, noche = false) => {
  fillOnly(rect(-400, -400, W + 800, H + 800), noche ? '#1a1224' : '#a0592a', { boil: 0 });
  ventana(230, 380, 620, 720, (x, y, w, h) => {
    cielo(noche ? ['#1f4a66', '#2f6f8a', '#3f8aa6'] : ['#f2e6c9', '#d9a441', '#1f5a74'], y, y + h * .6);
    fillOnly(rect(x, y + h * .6, w, h * .4), noche ? '#1f5a74' : '#2f5d8a', { boil: 0 });
    if (noche) fillOnly(ell(x + w * .72, y + h * .22, 110, 110, 24), '#fff3d6', { boil: 0 });
  });
  fillOnly(rect(-400, 1600, W + 800, 700), noche ? '#0c0812' : '#6a4026', { boil: 0 });
  lampara(90, 1560, 520, noche ? 1 : .3);
};
const ESCENAS = {
  // Frase 3: TÚ y TU ESPOSA junto a la ventana de Ítaca
  ventana: (t, u) => {
    casa(t, u, false);
    persona({ t, x: 460, y: 1640, ...TU, look: [.5, 0], boca: { sm: .3 } });
    persona({ t, x: 740, y: 1640, face: -1, ...ESPOSA, look: [-.4, 0], boca: { sm: .2 } });
  },
  // Frase 4: el barco zarpa desde el puerto
  puerto: (t, u) => {
    cielo(['#f2e6c9', '#e8c77a', '#d9a441'], -400, 1000);
    mar(1000, '#1f5a74', '#2f5d8a');
    fillOnly(rect(-400, 1450, W + 800, 600), '#a0592a', { boil: 0 });
    barco(600, 1200, .9);
    persona({ t, x: 260, y: 1560, ...TU, look: [1, 0], boca: { sm: .4 } });
  },
  // Frase 5: el pergamino en blanco
  mapa: (t, u) => {
    fillOnly(rect(-400, -400, W + 800, H + 800), '#a0592a', { boil: 0 });
    fillOnly(rect(150, 520, 780, 1000), '#f2e6c9');
    stroke([[220, 620], [860, 620]], 5, { line: '#8a5a2b' });
    stroke([[220, 1420], [860, 1420]], 5, { line: '#8a5a2b' });
    persona({ t, x: 540, y: 1700, ...TU, brazos: 'adelante', look: [0, 1], boca: { sm: .2 } });
  },
  // Frase 6: cubierta, mar abierto
  mar: (t, u) => {
    cielo(['#7fd0f2', '#a7e0f6', '#cfeefa'], -400, 900);
    mar(900, '#2f5d8a', '#3f7f9a');
    barco(540, 1250, 1.1);
    persona({ t, x: 540, y: 1250, s: .8, ...TU, look: [1, 0], boca: { sm: .2 } });
  },
  // Frase 7: isla con criatura de mar y niebla
  isla: (t, u) => {
    cielo(['#7fd0f2', '#a7e0f6', '#cfeefa'], -400, 900);
    mar(900, '#2f5d8a', '#3f7f9a');
    fillOnly(spline([[-100, 1200], [200, 1080], [420, 1120], [600, 1060], [1000, 1180], [1180, 1200], [1180, 1300], [-100, 1300]]), '#a0592a', { boil: 0 });
    shape(spline([[640, 980], [700, 880], [800, 860], [900, 930], [930, 1020], [840, 1060], [700, 1050]]), { fill: '#8fbf6a' });
    ojo(760, 930, 24, 9); ojo(850, 940, 20, 7);
    barco(330, 1250, .9);
    persona({ t, x: 330, y: 1250, s: .8, ...TU, look: [1, 0], boca: { o: .3 } });
  },
  // Frase 9: el remo roto (inserto)
  remo: (t, u) => {
    fillOnly(rect(-400, 900, W + 800, 1020), '#a0592a', { boil: 0 });
    for (let k = 0; k < 6; k++) stroke([[-100, 1000 + k * 150], [W + 100, 1000 + k * 150]], 5, { line: '#6a4026' });
    stroke([[200, 1300], [480, 1420]], 40, { line: '#8a5a2b' });
    stroke([[540, 1440], [860, 1330]], 40, { line: '#8a5a2b' });
    fillOnly(ell(520, 1420, 22, 22, 12), '#d9a441', { boil: 0 });
  },
  // Frase 10: dioses entre nubes
  dioses: (t, u) => {
    cielo(['#f2e6c9', '#e8c77a', '#d9a441'], -400, 1300);
    for (const [x, y] of [[180, 1000], [860, 1080], [560, 760]]) fillOnly(ell(x, y, 260, 90, 24), '#7fd0f2', { boil: 0 });
    shape(ell(300, 700, 240, 300, 24), { fill: '#1b1422' });
    shape(ell(790, 640, 220, 280, 24), { fill: '#1b1422' });
    ojo(250, 660, 22, 8); ojo(350, 660, 22, 8); ojo(730, 600, 20, 7); ojo(830, 600, 20, 7);
    fillOnly(rect(-400, 1300, W + 800, 700), '#1b1422', { boil: 0 });
    persona({ t, x: 540, y: 1500, s: .8, ...TU, look: [0, -1], boca: { sm: .2 } });
  },
  // Frase 11: primer plano de TÚ con la mirada al horizonte
  rostro: (t, u) => {
    cielo(['#3fa8d8', '#2f8fc0', '#1f6fa8'], -400, H);
    shape(ell(540, 760, 430, 430, 24), { fill: '#fff3d6' });
    persona({ t, x: 540, y: 1900, s: 1.9, ...TU, ceja: -.4, lid: .3, boca: { sm: .1 }, look: [1, 0] });
  },
  // Frase 12: en Ítaca, tres siluetas en la mesa
  salon: (t, u) => {
    fillOnly(rect(-400, -400, W + 800, H + 800), '#e8c77a', { boil: 0 });
    fillOnly(rect(-400, 1500, W + 800, 500), '#1b1422', { boil: 0 });
    lampara(900, 1000, 600, 1);
    for (const [x, P] of [[260, SOLDADO], [540, CONSEJERO], [820, MENSAJERO]]) {
      silla(x, 1560, 1, '#8a5a2b');
      persona({ t, x, y: 1560, pose: 'sentada', ...P, brazos: 'adelante', look: [x < 540 ? 1 : -1, 0], boca: { sm: .3 } });
    }
    mesa(540, 1760, 860, 220, '#8a5a2b');
    persona({ t, x: 540, y: 1200, ...CONSEJERO, look: [0, 1], boca: { o: .3 } });
  },
  // Frase 14: de noche, la esposa sentada junto a la ventana
  noche: (t, u) => {
    casa(t, u, true);
    silla(720, 1700, 1, '#8a5a2b');
    persona({ t, x: 720, y: 1700, pose: 'sentada', ...ESPOSA, look: [-.4, 0], boca: { sm: .2 } });
  },
  // Frase 15: mar de noche, TÚ en cubierta
  barco_noche: (t, u) => {
    cielo(['#1f4a66', '#2f6f8a', '#3f8aa6'], -400, 900);
    mar(900, '#0f3446', '#1f5a74');
    fillOnly(ell(820, 400, 110, 110, 24), '#fff3d6', { boil: 0 });
    barco(540, 1250, 1.1);
    persona({ t, x: 540, y: 1250, s: .8, ...TU, look: [1, 0], boca: { sm: .2 } });
  },
  // Frase 16: la sombra detrás de la esposa, en la ventana de noche
  sombra: (t, u) => {
    casa(t, u, true);
    fillOnly(ell(600, 1100, 150, 340, 24), '#0a0f18', { boil: 0 });
    persona({ t, x: 740, y: 1640, face: -1, ...ESPOSA, temblor: 4, look: [-1, -.4], boca: { o: .2 } });
  },
  // Frase 17: silueta de un dios que se levanta del mar (silencio)
  monstruo: (t, u) => {
    cielo(['#f2e6c9', '#e8c77a', '#d9a441'], -400, 900);
    fillOnly(rect(-400, 900, W + 800, H), '#1f5a74', { boil: 0 });
    shape(spline([[200, 1300], [300, 700], [540, 520], [780, 700], [880, 1300]]), { fill: '#1b1422' });
    ojo(460, 800, 56, 14); ojo(640, 800, 56, 14);
  },
  // Frase 18: primer plano de reacción de TÚ
  reaccion: (t, u) => {
    cielo(['#3fa8d8', '#2f8fc0', '#1f6fa8'], -400, H);
    shape(ell(540, 760, 430, 430, 24), { fill: '#fff3d6' });
    persona({ t, x: 540, y: 1900, s: 1.7, ...TU, ceja: -.6, lid: .2, boca: { o: .3 }, look: [0, 0] });
  },
  // Frase 19: la bruma sobre el mar y el barco lejano
  bruma: (t, u) => {
    cielo(['#cfeefa', '#a7e0f6', '#7fd0f2'], -400, 900);
    mar(900, '#2f5d8a', '#3f7f9a');
    fillOnly(rect(-400, 900, W + 800, 600), 'rgba(207,238,250,.5)', { boil: 0 });
    barco(540, 1250, .6);
    persona({ t, x: 540, y: 1250, s: .5, ...TU, look: [1, 0], boca: { sm: .2 } });
  },
};
export { ESCENAS };

// —— PLANOS: frase de la voz donde empieza, escena, cámara [cx, cy, zoom inicial, zoom final],
//    wipe (remolino del portal al cambiar de lugar o tiempo), tag (cabecera de terminal), musica, temblor
export const PLANOS = [
  { frase: 3, escena: 'ventana', cam: [540, 1300, 1.0, 1.1], wipe: true, tag: ['ÍTACA · ANTIGÜEDAD', 'TU ESPOSA TE ESPERA'], musica: 'tema' },
  { frase: 4, escena: 'puerto', cam: [540, 1300, 1.0, 1.12], wipe: true, tag: ['PUERTO DE ÍTACA · AMANECER', 'EL BARCO ZARPA'], musica: 'tema' },
  { frase: 5, escena: 'mapa', cam: [540, 1200, 1.0, 1.08], musica: 'calma' },
  { frase: 6, escena: 'mar', cam: [540, 1200, 1.0, 1.1], musica: 'tension' },
  { frase: 7, escena: 'isla', cam: [540, 1100, 1.05, 1.18], wipe: true, tag: ['ISLA DESCONOCIDA · MAR ABIERTO', 'UNA PRUEBA DISTINTA'], musica: 'tension', temblor: 3 },
  { frase: 8, escena: 'isla', cam: [560, 1000, 1.2, 1.32], musica: 'tension' },
  { frase: 9, escena: 'remo', cam: [520, 1200, 1.1, 1.25], musica: 'tension' },
  { frase: 10, escena: 'dioses', cam: [540, 900, 1.0, 1.1], musica: 'panico', temblor: 4 },
  { frase: 11, escena: 'rostro', cam: [540, 800, 1.0, 1.08], musica: 'silencio' },
  { frase: 12, escena: 'salon', cam: [540, 1300, 1.0, 1.1], wipe: true, tag: ['ÍTACA · AL MISMO TIEMPO', 'TRES SILUETAS EN LA MESA'], musica: 'tension' },
  { frase: 13, escena: 'salon', cam: [300, 1450, 1.15, 1.25], musica: 'tension' },
  { frase: 14, escena: 'noche', cam: [540, 1300, 1.0, 1.1], musica: 'calma' },
  { frase: 15, escena: 'barco_noche', cam: [540, 1200, 1.0, 1.1], wipe: true, tag: ['MAR · NOCHE', 'AÚN LEJOS DE CASA'], musica: 'tension' },
  { frase: 16, escena: 'sombra', cam: [600, 1250, 1.1, 1.25], wipe: true, tag: ['ÍTACA · NOCHE', 'EL PELIGRO EN CASA'], musica: 'tension', temblor: 3 },
  { frase: 17, escena: 'monstruo', cam: [540, 900, 1.0, 1.12], musica: 'silencio' },
  { frase: 18, escena: 'reaccion', cam: [540, 800, 1.0, 1.08], musica: 'panico' },
  { frase: 19, escena: 'bruma', cam: [540, 1200, 1.0, 1.06], musica: 'calma' },
];
