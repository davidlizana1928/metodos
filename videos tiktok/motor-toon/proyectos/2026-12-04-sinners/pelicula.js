// pelicula.js · Pecadores (2025) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'Pecadores';
export const SUB = '2025';
export const GENERO = 'terror';           // ritmo: un cambio visual cada ~2.8 s
// Paleta de la película (guion visual) + colores del portal (lo único que brilla)
export const PALETA = { acento: '#d9a22e', oscuro: '#3a0f1a', claro: '#f1e3c4' };
export const PORTAL = ['#00e5c7', '#ff3cac', '#5b2bff'];

// —— FICHA DE CONTINUIDAD
const SOMBRERO_TU = '#3b2a1e', CHALECO = '#1f4e5a', LUNA = '#b3262e', GUITA = '#8b5a2b', MARCO = '#5a3a22';
const TU      = { piel: '#8a5a3c', pelo: '#1d1412', peinado: 'corto', top: '#f4f1ea', pant: '#2b2a33', zap: '#1b0d0a', lid: .2 };
const GEMELO  = { piel: '#c9a27e', pelo: '#2a1d18', peinado: 'flequillo', top: '#6b3e26', pant: '#2b2a33', zap: '#1b0d0a', lid: .15 };
const AMOR    = { piel: '#7a4a2e', pelo: '#1b0d0a', peinado: 'moño', top: '#3a6ea5', falda: '#3a6ea5', pant: '#3a6ea5', chal: '#e0b13a', lid: .15 };
const MUSICO  = { piel: '#6e4630', pelo: '#8a8478', peinado: 'calvo', top: '#7a4b2a', pant: '#3b2f28', zap: '#1b0d0a', lid: .3, barba: '#8a8478' };

// —— primitivas locales (coordenadas locales de persona: cabeza centrada en (26, -480))
const q = (t) => window.q(t);
const suelo = (y, col) => fillOnly(rect(-400, y, W + 800, H + 800 - y), col, { boil: 0 });
const interior = (pared, piso, y = 1750) => { fillOnly(rect(-400, -400, W + 800, y + 400), pared, { boil: 0 }); suelo(y, piso); };
const sombrero = (col, ala = 130) => {
  shape(ell(26, -586, ala, 22, 16), { fill: col });
  shape(rr(-34, -664, 120, 84, 26), { fill: col });
  stroke([[-30, -602], [82, -602]], 8, { line: INK });
};
const chaleco = () => {
  fillOnly(spline([[-62, -170], [-70, -260], [-56, -346], [-18, -346], [-14, -170]]), CHALECO, { boil: .3 });
  fillOnly(spline([[22, -170], [20, -346], [58, -346], [70, -260], [62, -170]]), CHALECO, { boil: .3 });
};
const vestTU = () => { chaleco(); sombrero(SOMBRERO_TU); };
const pañuelo = () => { shape(spline([[-26, -352], [30, -352], [10, -300], [-8, -300]]), { fill: '#9c1f2e' }); };
const vestGEMELO = () => { pañuelo(); };
const vestMUSICO = (guitarra) => {
  for (let i = -3; i <= 3; i++) stroke([[i * 18, -340], [i * 18, -190]], 4, { line: '#4a2c18' });
  for (let j = 0; j < 4; j++) stroke([[-62, -320 + j * 36], [62, -320 + j * 36]], 4, { line: '#4a2c18' });
  sombrero('#d9c58a', 120);
  if (guitarra) guitarra();
};
const guitarra = (x, y, rot = 0, s = 1) => {
  push(); translate(x, y); rotate(rot); scale(s);
  shape(ell(0, 0, 70, 56, 16), { fill: GUITA });
  shape(ell(60, -4, 46, 40, 14), { fill: GUITA });
  fillOnly(ell(40, -2, 22, 22, 12), '#1b0d0a', { boil: 0 });
  stroke([[95, -6], [330, -22]], 14, { line: '#5a3a22' });
  shape(rr(320, -42, 50, 36, 8), { fill: '#3b2a1e' });
  stroke([[30, 18], [360, -8]], 2, { line: '#f1e3c4' });
  pop();
};
const marcoPuerta = (x, y, w, h, luz = 1) => {
  shape(rr(x - w / 2 - 22, y - 22, w + 44, h + 22, 8), { fill: MARCO });
  fillOnly(rect(x - w / 2, y, w, h), '#0d0605', { boil: 0 });
  if (luz) fillOnly(rect(x - w / 2 + w * .34, y, w * .32, h), '#f1e3c4', { boil: 0 });
};
const luna = (x, y, r = 96) => {
  fillOnly(ell(x, y, r * 1.5, r * 1.5, 18), 'rgba(179,38,46,.22)', { boil: 0 });
  shape(ell(x, y, r, r, 18), { fill: LUNA });
  fillOnly(ell(x + r * .3, y - r * .1, r * .45, r * .5, 12), '#8f1d25', { boil: 0 });
};
const polvo = (t, n = 14, x0 = 80, x1 = 1000, y0 = 700, y1 = 1500) => {
  for (let i = 0; i < n; i++) {
    const x = x0 + ((i * 197) % (x1 - x0)) + Math.sin(q(t) * .6 + i) * 30;
    const y = y0 + (((i * 311) % (y1 - y0)) + q(t) * 24) % (y1 - y0);
    dot(x, y, 4 + (i % 3), 'rgba(241,227,196,.65)');
  }
};
const siluetas = (t, y, col = '#12070a') => {            // multitud plana, sin detalles
  for (let i = 0; i < 9; i++) {
    const x = 60 + i * 120, b = Math.sin(q(t) * 2 + i) * 8;
    fillOnly(rr(x - 34, y - 100 + b, 68, 110, 24), col, { boil: .3 });
    fillOnly(ell(x, y - 130 + b, 28, 32, 12), col, { boil: .3 });
  }
};
const criatura = (t, x, y, s = 1, { espalda = false, face = 1, boca = .5 } = {}) => {
  push(); translate(x, y); scale(s * face, s);
  const sway = Math.sin(q(t) * .8) * 6;
  fillOnly(ell(0, 0, 130, 18, 18), 'rgba(10,6,12,.4)', { boil: 0 });
  shape(spline([[-34 + sway, -520], [34 + sway, -520], [96, -330], [150, 0], [-150, 0], [-96, -330]]), { fill: '#14141c' });
  fillOnly(spline([[20, -500], [60, -380], [110, 0], [40, 0]]), '#0d0d14', { boil: .3 });
  shape(spline([[-24, -520], [24, -520], [20, -470], [-20, -470]]), { fill: '#14141c' });
  push(); translate(sway, -590);
  shape(ell(0, 0, 52, 66, 18), { fill: '#d8d2c8' });
  if (espalda) {
    shape(spline([[-52, -10], [-40, -60], [0, -72], [40, -60], [52, -10], [30, 20], [-30, 20]]), { fill: '#14141c' });
  } else {
    shape(ell(-20, -8, 20, 26, 12), { fill: '#fff' });         // ojos grandes blancos, sin pupila
    shape(ell(22, -8, 20, 26, 12), { fill: '#fff' });
    fillOnly(spline([[-30, 30], [30, 30], [26, 34 + boca * 30], [0, 40 + boca * 36], [-26, 34 + boca * 30]]), '#3a0f14', { boil: .3 });
    fillOnly([[-18, 31], [-8, 31], [-13, 54 + boca * 18]], '#fff', { boil: 0 });  // colmillos
    fillOnly([[8, 31], [18, 31], [13, 54 + boca * 18]], '#fff', { boil: 0 });
    stroke([[-18, 31], [-13, 54 + boca * 18], [-8, 31]], 4);
    stroke([[8, 31], [13, 54 + boca * 18], [18, 31]], 4);
  }
  pop(); pop();
};

// —— ESCENAS
const calle = (t, u) => {
  cielo(['#27335c', '#3d4f86', '#6c6a98', '#c98f4a'], -400, 1050);
  luna(820, 420);
  fillOnly(rect(0, 940, W, 120), '#1d2444', { boil: 0 });                         // tejados lejanos
  for (let i = 0; i < 6; i++) fillOnly([[i * 190, 940], [i * 190 + 95, 880], [i * 190 + 190, 940]], '#1d2444', { boil: 0 });
  const tx = -700 + ((q(t) * 90) % 2200);                                          // tren al fondo y su humo
  fillOnly(rect(tx, 990, 640, 70), '#14100e', { boil: 0 });
  for (let i = 0; i < 4; i++) dot(tx + 600 - i * 50 + Math.sin(q(t) + i) * 8, 960 - i * 28, 18 + i * 6, 'rgba(201,143,74,.5)');
  suelo(1060, '#b8864a');
  fillOnly(rect(-400, 1060, W + 800, 60), '#a0723c', { boil: 0 });
  for (let i = 0; i < 12; i++) fillOnly(rect(i * 110 - 20, 1110, 14, 110), '#5a3a22', { boil: 0 });   // cerca baja
  stroke([[-40, 1135], [W + 40, 1135]], 10, { line: '#5a3a22' });
  marcoPuerta(210, 780, 200, 360, 0);                                              // dos entradas
  marcoPuerta(870, 780, 200, 360, 0);
  shape(rr(120, 700, 180, 90, 8), { fill: '#d9c58a' });                            // cartel sin texto
  const k = u * 90;
  persona({ t, x: 380 + k, y: 1700, ...TU, brazos: 'abajo', look: [.5, 0], boca: { sm: .1 }, sostiene: vestTU });
  persona({ t, x: 640 + k, y: 1700, ...GEMELO, brazos: 'abajo', look: [.6, -.3], boca: { sm: .2 }, sostiene: vestGEMELO });
};

const aserradero = (t, u) => {
  interior('#8a6850', '#6a3e22', 1500);
  fillOnly(spline([[300, -100], [520, -100], [900, 1500], [-100, 1500]]), 'rgba(241,227,196,.34)', { boil: 0 });   // haz de luz
  for (let i = 0; i < 6; i++) fillOnly(rect(60 + i * 28, 480 + i * 70, 24 + i * 6, 12), '#14100e', { boil: 0 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++)                                                    // maderas apiladas
    shape(rect(40 + c * 130, 1160 + r * 80, 124, 74), { fill: (r + c) % 2 ? '#8a5a2b' : '#6b4423' });
  for (const bx of [520, 700]) {                                                                              // dos barriles
    shape(rr(bx - 80, 1240, 160, 240, 40), { fill: '#7a4b2a' });
    stroke([[bx - 78, 1300], [bx + 78, 1300]], 8, { line: '#14100e' });
    stroke([[bx - 78, 1420], [bx + 78, 1420]], 8, { line: '#14100e' });
  }
  shape(ell(520, 1360, 30, 30, 12), { fill: '#d9a22e' });                                                     // sello sin texto
  fillOnly(ell(520, 1360, 12, 12, 10), '#1b0d0a', { boil: 0 });
  polvo(t, 22, 300, 1000, 300, 1500);
  const emp = Math.min(1, u * 1.6);
  marcoPuerta(930, 900, 180, 560, 1);
  persona({ t, x: 820 - emp * 40, y: 1700, face: -1, ...TU, brazos: 'adelante', look: [-.4, 0], boca: { sm: .1 }, sostiene: vestTU });
};

const club_obra = (t, u) => {
  interior('#6f9a3a', '#8a5a2a', 1600)
  fillOnly(ell(300, 1180, 420, 420, 20), 'rgba(241,227,196,.3)', { boil: 0 });
  stroke([[130, 0], [130, 700 + Math.sin(q(t) * .7) * 14]], 5, { line: INK });                                // farol que se mueve
  push(); translate(130 + Math.sin(q(t) * .7) * 20, 740);
  shape(rr(-30, -40, 60, 80, 12), { fill: '#e0a526' });
  pop();
  shape(rr(660, 760, 330, 240, 10), { fill: '#d9c58a' });                                                     // cartel vacío
  const mz = Math.abs(Math.sin(q(t) * 3)) * 40;
  shape(rect(120, 1560, 440, 24), { fill: '#6b4423' });                                                       // banco
  fillOnly(rect(150, 1584, 30, 100), '#4a2c18', { boil: 0 }); fillOnly(rect(500, 1584, 30, 100), '#4a2c18', { boil: 0 });
  persona({ t, x: 280, y: 1600, pose: 'sentada', ...MUSICO, brazos: 'regazo', look: [.4, .3], boca: { sm: .3 },
    sostiene: () => vestMUSICO(() => guitarra(40, -200, -.2, .95)) });
  persona({ t, x: 760, y: 1700, face: -1, ...TU, brazos: 'arriba', inclina: -mz / 400, look: [-.6, -.3], boca: { sm: .1 }, sostiene: vestTU });
  persona({ t, x: 930, y: 1700, face: -1, ...GEMELO, brazos: 'arriba', inclina: mz / 500, look: [-.6, -.3], boca: { sm: .2 }, sostiene: vestGEMELO });
};

const musico_cerca = (t, u) => {
  club_obra(t, u);
};

const puerta_club = (t, u) => {
  interior('#8a2e3c', '#4a2028', 1500);
  marcoPuerta(540, 560, 300, 940, 1);
  fillOnly(spline([[390, 1500], [690, 1500], [900, 1760], [180, 1760]]), 'rgba(241,227,196,.45)', { boil: 0 });   // franja de luz en el piso
  siluetas(t, 1520);
  const e = Math.min(1, u * 1.4);
  persona({ t, x: 400, y: 1750, ...TU, brazos: 'abajo', look: [.7, 0], ceja: .4, boca: { sm: .5 }, sostiene: vestTU });
  persona({ t, x: 640 + (1 - e) * 60, y: 1750, face: -1, ...AMOR, brazos: 'abajo', look: [-.6, 0], boca: { sm: .6 } });
};

const barra = (t, u, op = {}) => {
  interior('#7a3a22', '#2a1810', 1500);
  const fl = (Math.floor(q(t) * 1.5) % 5 === 3) ? .35 : 1;
  fillOnly(ell(540, 420, 520, 380, 20), `rgba(217,162,46,${.5 * fl})`, { boil: 0 });
  stroke([[540, -50], [540, 300]], 6, { line: '#5a3a22' });
  shape(ell(540, 340, 60, 46, 14), { fill: fl < 1 ? '#7a6a3a' : '#d9a22e' });
  for (let i = 0; i < 5; i++) fillOnly(rect(80 + i * 200, 1000, 90, 300), '#2a1710', { boil: 0 });            // estante
  const tr = Math.sin(q(t) * 9) * (op.tiembla ? 8 : 0);
  const sonrisa = op.sonrisa ? Math.max(-.5, 1 - u * 1.8) : .8;
  const vaso = (x, y) => { shape(rr(x, y, 44, 70, 6), { fill: '#d9a22e' }); fillOnly(rect(x + 4, y + 28, 36, 38), '#8a5a2b', { boil: 0 }); };
  persona({ t, x: 330, y: 1700, ...TU, brazos: 'adelante', look: [.5, 0], boca: { sm: .8 }, sostiene: (hx, hy) => { vestTU(); vaso(hx + 10 + tr, hy - 60); } });
  persona({ t, x: 760, y: 1700, face: -1, ...GEMELO, brazos: 'adelante', look: [-.4, 0], ceja: sonrisa < 0 ? 1 : 0, boca: { sm: sonrisa, o: sonrisa < 0 ? .2 : 0 },
    sostiene: (hx, hy) => { vestGEMELO(); vaso(hx + 10 - tr, hy - 60); } });
  if (op.criatura) criatura(t, 540, 1560 - (1 - Math.min(1, u * 1.2)) * -140, .8 + Math.min(1, u) * .15);
  shape(rect(-40, 1380, W + 80, 340), { fill: '#4a2514' });                                                    // barra
  shape(rect(-40, 1360, W + 80, 40), { fill: '#f6c64a' });
  guitarra(430, 1340, -.05, .55);
};
const barra_brindis = (t, u) => barra(t, u, { tiembla: true });
const barra_gemelo = (t, u) => barra(t, u, { sonrisa: true });
const barra_criatura = (t, u) => barra(t, u, { criatura: true, tiembla: true });

const sombra = (t, u) => {
  interior('#8a2a38', '#1a0a0e', 1250);
  fillOnly(rect(-400, 1250, W + 800, 700), 'rgba(179,38,46,.3)', { boil: 0 });
  luna(180, 360, 110);
  marcoPuerta(540, 380, 400, 870, 1);
  fillOnly(spline([[430, 1250], [650, 1250], [1000, 1900], [80, 1900]]), 'rgba(241,227,196,.3)', { boil: 0 });  // haz en el suelo
  const len = 320 + Math.min(1, u * 1.2) * 520;
  const sh2 = [[500, 1260], [580, 1260], [610, 1260 + len * .5], [700, 1260 + len], [330, 1260 + len], [440, 1260 + len * .5]];
  fillOnly(spline(sh2), 'rgba(10,4,6,.9)', { boil: .4 });                                                      // sombra con capa
  fillOnly([[515, 1260 + len - 6], [530, 1260 + len - 6], [522, 1260 + len + 20]], '#f1e3c4', { boil: 0 });   // colmillos largos
  fillOnly([[610, 1260 + len - 6], [625, 1260 + len - 6], [617, 1260 + len + 20]], '#f1e3c4', { boil: 0 });
  fillOnly(ell(300, 1650, 40, 130, 14), 'rgba(10,4,6,.8)', { boil: .3 });                                      // la otra sombra
  criatura(t, 540, 1260, .9, { espalda: true });
};

const reaccion_tu = (t, u) => {
  interior('#a02438', '#3a1018', 1500);
  fillOnly(ell(566, 1220, 420, 420, 20), 'rgba(241,227,196,.4)', { boil: 0 });
  luna(800, 400, 120);
  persona({ t, x: 540, y: 1700, ...TU, brazos: 'abajo', look: [0, 0], lid: 0, ceja: 1, temblor: 5, boca: { o: .6 }, sudor: u, sostiene: vestTU });
};

const club_noche = (t, u) => {
  interior('#7a3a8a', '#1a0f22', 1500);
  for (let i = 0; i < 5; i++) {
    const x = 120 + i * 210;
    stroke([[x, -50], [x, 260]], 5, { line: '#5a3a22' });
    fillOnly(ell(x, 310, 110, 80, 14), `rgba(246,198,74,${.3 + (Math.floor(q(t) * 2 + i) % 3 === 0 ? .15 : 0)})`, { boil: 0 });
    shape(ell(x, 300, 26, 20, 12), { fill: '#d9a22e' });
  }
  siluetas(t, 1560, '#0d0610');
  persona({ t, x: 290, y: 1700, pose: 'sentada', ...MUSICO, brazos: 'regazo', look: [.4, .3], boca: { o: .3 },
    sostiene: () => vestMUSICO(() => guitarra(40, -200, -.2 + Math.sin(q(t) * 6) * .05, .95)) });
  persona({ t, x: 790, y: 1750, face: -1, ...TU, brazos: 'abajo', look: [-.5, 0], ceja: -.3, boca: { sm: -.2 }, temblor: u * 3, sostiene: vestTU });
};

const tu_duda = (t, u) => {
  interior('#7a3a9a', '#1a0f22', 1500);
  fillOnly(ell(566, 1240, 420, 420, 20), 'rgba(241,227,196,.38)', { boil: 0 });
  siluetas(t, 1500, '#0d0610');
  luna(180, 420, 90);
  const m = Math.sin(q(t) * 1.4);
  persona({ t, x: 540, y: 1700, ...TU, brazos: 'abajo', look: [m, -.2], ceja: -.2, temblor: 2, sudor: .4, boca: { sm: -.3 }, sostiene: vestTU });
};

const linea = (t, u) => {
  interior('#8a2e3c', '#4a2028', 1250);
  marcoPuerta(540, 330, 300, 920, 1);
  fillOnly(rect(-40, 1470, W + 80, 14), '#f1e3c4', { boil: 0 });                                                // la línea
  for (let i = 0; i < 10; i++) fillOnly(rect(i * 110, 1470, 70, 14), '#d9a22e', { boil: 0 });
  const paso = Math.min(1, u * 1.2) * 50;
  persona({ t, x: 480, y: 1520 + paso, ...TU, brazos: 'abajo', look: [0, .4], ceja: -.2, temblor: 1.5, boca: { sm: 0 }, sostiene: vestTU });
  persona({ t, x: 830, y: 1700, face: -1, ...GEMELO, brazos: 'cruzados', look: [-.4, 0], boca: { sm: -.2 }, sostiene: vestGEMELO });
};

const pasado = (t, u) => {
  interior('#6a1e28', '#34161a', 1250);
  marcoPuerta(540, 330, 340, 920, 1);
  fillOnly(spline([[400, 1250], [680, 1250], [1050, 1900], [30, 1900]]), 'rgba(241,227,196,.3)', { boil: 0 });
  for (let i = 0; i < 3; i++) {                                                                                  // figuras negras en la puerta
    const x = 450 + i * 90, h = 460 - i % 2 * 70;
    fillOnly(spline([[x - 36, 1250], [x - 30, 1250 - h * .7], [x, 1250 - h], [x + 30, 1250 - h * .7], [x + 36, 1250]]), '#06020a', { boil: .4 });
  }
  persona({ t, x: 540, y: 1750, face: -1, ...TU, brazos: 'abajo', look: [-.4, -.6], lid: 0, ceja: .8, temblor: 4, boca: { o: .3 }, sostiene: vestTU });
};

const cliffhanger = (t, u) => {
  interior('#7a2634', '#3a1a1e', 1500);
  fillOnly(ell(540, 1200, 500, 500, 20), 'rgba(241,227,196,.3)', { boil: 0 });
  luna(820, 380, 130);
  const rel = Math.max(0, 1 - u * 2.2);
  persona({ t, x: 300, y: 1750, ...TU, brazos: 'abajo', look: [.2, 0], ceja: rel > 0 ? .4 : 1, lid: rel > 0 ? .3 : 0, temblor: rel > 0 ? 0 : 6,
    boca: rel > 0 ? { sm: .5 } : { o: .6 }, sostiene: vestTU });
  criatura(t, 780, 1850, 1.35, { face: -1, boca: Math.min(1, u * 1.5) });
};

export const ESCENAS = {
  calle, aserradero, club_obra, musico_cerca, puerta_club, barra_brindis, barra_gemelo, barra_criatura,
  sombra, reaccion_tu, club_noche, tu_duda, linea, pasado, cliffhanger,
};

// —— PLANOS: frase donde empieza, escena, cámara [cx, cy, zoom inicial, zoom final], wipe, tag, musica, temblor, sfx
export const PLANOS = [
  { frase: 3,  escena: 'calle',          cam: [540, 1250, 1.0, 1.12], tag: ['MISSISSIPPI · AÑOS 30', 'vuelve a casa'], musica: 'tema' },
  { frase: 4,  escena: 'aserradero',     cam: [540, 1200, 1.0, 1.1],  wipe: true, musica: 'calma' },
  { frase: 5,  escena: 'aserradero',     cam: [610, 1380, 1.7, 2.1],  musica: 'calma' },
  { frase: 6,  escena: 'club_obra',      cam: [540, 1300, 1.0, 1.1],  wipe: true, tag: ['EL CLUB · EN OBRAS', 'ensaya en el banco'], musica: 'tema' },
  { frase: 7,  escena: 'musico_cerca',   cam: [300, 1180, 1.8, 2.0],  musica: 'tema' },
  { frase: 8,  escena: 'puerta_club',    cam: [540, 1250, 1.0, 1.12], wipe: true, musica: 'calma' },
  { frase: 9,  escena: 'barra_brindis',  cam: [540, 1350, 1.0, 1.15], wipe: true, tag: ['BARRA DEL CLUB', 'noche de apertura'], musica: 'tension' },
  { frase: 10, escena: 'barra_gemelo',   cam: [734, 1220, 2.2, 2.6],  musica: 'tension' },
  { frase: 11, escena: 'sombra',         cam: [540, 1300, 1.0, 1.2],  wipe: true, musica: 'panico', temblor: 2 },
  { frase: 12, escena: 'reaccion_tu',    cam: [566, 1220, 2.3, 2.7],  temblor: 6, musica: 'panico' },
  { frase: 13, escena: 'barra_criatura', cam: [540, 1300, 1.0, 1.25], musica: 'silencio' },
  { frase: 14, escena: 'club_noche',     cam: [540, 1300, 1.0, 1.15], wipe: true, tag: ['EL CLUB · MÁS FUERTE', 'suena el blues'], musica: 'tension' },
  { frase: 15, escena: 'tu_duda',        cam: [566, 1240, 1.9, 2.3],  musica: 'tension' },
  { frase: 16, escena: 'linea',          cam: [540, 1350, 1.0, 1.15], wipe: true, musica: 'tension' },
  { frase: 17, escena: 'pasado',         cam: [540, 1350, 1.0, 1.2],  wipe: true, temblor: 3, musica: 'tension' },
  { frase: 18, escena: 'cliffhanger',    cam: [540, 1350, 1.0, 1.3],  temblor: 5, musica: 'panico', sfx: [['golpe', 1.2]] }
];
