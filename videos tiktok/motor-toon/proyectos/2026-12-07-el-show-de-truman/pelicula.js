// pelicula.js · EL SHOW DE TRUMAN (1998) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, scale, rotate, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';
import { monitor, flujo, dudas, contador, barra, reloj, luces } from './vida.js';
import { icono } from './iconos.js';

export const TITULO = 'EL SHOW\nDE TRUMAN';
export const SUB = '1998';
export const GENERO = 'ciencia ficcion';           // ritmo: un cambio visual cada ~2.3 s
export const PALETA = { acento: '#ff6f5e', oscuro: '#13204a', claro: '#fff4dc' };
export const PORTAL = ['#ffc46b', '#e07a3c', '#fff0cf'];
// Una palabra clave por frase (remate grande en color). Nunca un nombre.
export const CLAVES = ['cámaras', 'perfecta', 'misma', 'sonríen', 'comercial', 'lata', 'reglas', 'agua', 'rayo', 'falla',
  'desapareció', 'cielo', 'estrella', 'narra', 'primero', 'visto', 'dormir', 'sala', 'falsa', 'probar', 'golpe', 'audífonos',
  'cacao', 'cámara', 'padre', 'abrazo', 'nerviosa', 'ensayado', 'control', 'vas', 'dejar'];

// —— FICHA DE CONTINUIDAD (idéntica en todo el video)
export const PROTA = { piel: '#f2c9a0', pelo: '#3a2a22', peinado: 'flequillo', top: '#2f9e8f', pant: '#4a4f5a', zap: '#2a2228' };
const ESPOSA = { piel: '#f6d2b0', pelo: '#f4c95a', peinado: 'ondulado', top: '#ff8fb1', falda: '#ff8fb1', pant: '#f6d2b0', zap: '#c2185b' };
const AMIGO = { piel: '#c98f63', pelo: '#2a1a14', peinado: 'corto', top: '#e24b3b', pant: '#3a4a6a', zap: '#2a2228' };
const PADRE = { piel: '#e0b08a', pelo: '#9a9a9a', peinado: 'corto', barba: '#c8c8c8', top: '#7a5a3a', pant: '#4a3a2a', zap: '#3a2a20' };
const CREADOR = { piel: '#efc6a0', pelo: '#d8d8d8', peinado: 'calvo', barba: '#e2e2e2', lentes: true, top: '#1b1422', pant: '#1b1422', zap: '#111' };
const GRIS = { piel: '#d9a57c', pelo: '#222', peinado: 'corto', top: '#8a8f99', pant: '#5a5f69', zap: '#222' };
const OPERA = { piel: '#b97d55', pelo: '#2a1a14', peinado: 'corto', top: '#3a6fd6', pant: '#2b3a66', zap: '#222' };
const VECINA = { piel: '#f0bf94', pelo: '#b0844f', peinado: 'moño', top: '#ffd23f', falda: '#ffd23f', pant: '#f0bf94', zap: '#7a3a1a' };

const F = n => window.T(n, 0);              // inicio de la frase n
const habla = (t, k = 9) => ({ sm: .5, o: Math.abs(Math.sin(window.q(t) * k)) * .45 });

// —— objeto recurrente: la cámara oculta (lente negra, luz roja que parpadea)
function camOculta(x, y, s, t) {
  push(); translate(x, y); scale(s);
  shape(rr(-46, -32, 92, 64, 14), { fill: '#2a2630' });
  shape(ell(0, 0, 24, 24, 20), { fill: '#0d0b12' });
  fillOnly(ell(-7, -7, 8, 8, 10), '#7fa8ff', { boil: 0 });
  if (Math.floor(t * 2) % 2 === 0) dot(34, -22, 7, '#ff3b30');
  pop();
}
// —— luz teatral sobre el protagonista (escaladas y corte en suspenso)
function foco(x, t) {
  fillOnly(rect(-600, -600, W + 1200, H + 1200), 'rgba(10,8,30,.62)', { boil: 0 });
  fillOnly([[x - 70, -300], [x + 70, -300], [x + 260, 1760], [x - 260, 1760]], `rgba(255,244,210,${.22 + .04 * Math.sin(t * 5)})`, { boil: .4 });
  fillOnly(ell(x, 1760, 270, 50, 30), 'rgba(255,244,210,.28)', { boil: .3 });
}
function auto(x, y, s, col, t) {
  push(); translate(x, y); scale(s);
  shape(rr(-230, -150, 460, 120, 40), { fill: col });
  shape(rr(-140, -230, 280, 100, 34), { fill: col });
  shape(rr(-120, -215, 110, 70, 14), { fill: '#bfe9ff' }); shape(rr(10, -215, 110, 70, 14), { fill: '#bfe9ff' });
  for (const dx of [-140, 140]) { shape(ell(dx, -30, 44, 44, 20), { fill: '#222' }); shape(ell(dx, -30, 16, 16, 12), { fill: '#ccc' }); }
  pop();
}
function casa(x, y, w, techo) {
  shape(rect(x, y - 300, w, 300), { fill: '#fbf7ef' });
  shape([[x - 30, y - 300], [x + w / 2, y - 470], [x + w + 30, y - 300]], { fill: techo });
  shape(rr(x + w * .4, y - 170, w * .2, 170, 10), { fill: '#6fb7ff' });
  shape(rr(x + 30, y - 250, 70, 70, 8), { fill: '#bfe9ff' }); shape(rr(x + w - 100, y - 250, 70, 70, 8), { fill: '#bfe9ff' });
}

// —— LUGAR 1: la calle de la isla (casas blancas, césped). Variantes: noche y orilla del mar.
function calle(t, u, { noche = false, mar = false } = {}) {
  cielo(noche ? ['#0d1238', '#16205a', '#22306e'] : ['#4fbfff', '#7fd2ff', '#aee3ff'], -600, 1180);
  if (noche) for (let i = 0; i < 30; i++) dot((i * 137) % W, (i * 251) % 700 + 520, 3, '#fff');
  else shape(ell(860, 720, 70, 70, 24), { fill: '#ffe066' });
  if (mar) {
    fillOnly(rect(-600, 1080, W + 1200, 700), noche ? '#123a66' : '#2f8fd8', { boil: 0 });
    for (let k = 0; k < 7; k++) { const x0 = ((k * 230 + t * 60) % 1500) - 300; stroke([[x0, 1150 + k * 60], [x0 + 110, 1140 + k * 60], [x0 + 220, 1150 + k * 60]], 6, { line: noche ? '#5f8fc0' : '#d8f3ff' }); }
    fillOnly(rect(-600, 1560, W + 1200, 1400), noche ? '#6b5a3a' : '#f7b267', { boil: 0 });
    for (let k = 0; k < 5; k++) stroke([[-600, 1600 + k * 60], [W + 600, 1600 + k * 60]], 5, { line: noche ? '#544328' : '#d8b98a' });
    return;
  }
  casa(-180, 1180, 380, '#ff6f5e'); casa(330, 1180, 420, '#ff9f43'); casa(880, 1180, 380, '#ff6f5e');
  fillOnly(rect(-600, 1180, W + 1200, 260), noche ? '#1f5a4a' : '#3fbf5a', { boil: 0 });
  for (let x = -560; x < W + 600; x += 70) shape(rr(x, 1120, 22, 90, 8), { fill: '#ffffff' });
  stroke([[-600, 1150], [W + 600, 1150]], 6, { line: '#ffffff' });
  fillOnly(rect(-600, 1440, W + 1200, 1400), noche ? '#3a3550' : '#f7b267', { boil: 0 });
  if (noche) luces(70, 960, 3, 1, t, { paso: 520, tam: 50 });
}
// —— LUGAR 2: la casa (cocina menta)
function casaIn(t, u, { nerviosa = false } = {}) {
  fillOnly(rect(-600, -600, W + 1200, 2000), nerviosa ? '#4fbf96' : '#7fe0b8', { boil: 0 });
  ventana(620, 700, 360, 360, (x, y, w, h) => { cielo(['#8fd8ff', '#dff4ff'], y, y + h); shape(ell(x + w * .5, y + h * .9, w * .7, 60, 20), { fill: '#5cc96b' }); });
  shape(rect(-600, 1250, W + 1200, 260), { fill: '#ffffff' });
  for (let x = -560; x < W + 600; x += 240) shape(rr(x, 1290, 200, 180, 10), { fill: '#e7fff5' });
  fillOnly(rect(-600, 1510, W + 1200, 1400), '#e8763f', { boil: 0 });
  camOculta(140, 880, .8, t);
}
// —— LUGAR 3: la oficina y la agencia (amarillo)
function oficina(t, u) {
  fillOnly(rect(-600, -600, W + 1200, 2000), '#ffd166', { boil: 0 });
  for (let x = -600; x < W + 600; x += 160) stroke([[x, 600], [x, 1300]], 5, { line: '#f2bf4a' });
  fillOnly(rect(-600, 1300, W + 1200, 1400), '#c07a3a', { boil: 0 });
}
// —— LUGAR 4: la sala de control (azul noche, monitores)
function control(t, u, { roja = false } = {}) {
  fillOnly(rect(-600, -600, W + 1200, 2200), roja ? '#2a0f2e' : '#0f1a3a', { boil: 0 });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const x = 40 + i * 260, y = 640 + j * 200;
    shape(rr(x, y, 230, 170, 12), { fill: '#13204a' });
    fillOnly(rr(x + 12, y + 12, 206, 146, 8), '#5ee0ff', { boil: 0 });
    push(); translate(x + 115, y + 150); scale(.32); persona({ t: t + i + j, x: 0, y: 0, ...PROTA, brazos: (i + j) % 2 ? 'abajo' : 'adelante', look: [.3, 0] }); pop();
  }
  shape(rr(-100, 1300, W + 200, 160, 20), { fill: '#2b3a66' });
  for (let i = 0; i < 9; i++) dot(80 + i * 110, 1360, 12, ['#ff6f5e', '#5dff9a', '#ffd23f'][(i + Math.floor(t * 3)) % 3]);
  fillOnly(rect(-600, 1460, W + 1200, 1400), '#1a2550', { boil: 0 });
}

const ESC = {
  calle: (t, u, p = {}) => {
    const n = p.frase;
    if (n === 7) {            // reglas que nadie te explicó
      calle(t, u);
      persona({ t, x: 540, y: 1760, ...PROTA, brazos: 'abajo', look: [.2, -.3], ceja: .3 });
      icono('candado', 790, 1060, t, window.T(7, 'reglas'));
      icono('pregunta', 300, 1060, t, window.T(7, 'nadie'));
    } else if (n === 8) {     // pánico al agua
      calle(t, u, { mar: true });
      persona({ t, x: 380, y: 1800, ...PROTA, brazos: 'cruzados', look: [1, .2], ceja: 1, temblor: 3, boca: { o: .4 } });
      icono('exclamacion', 560, 1120, t, window.T(8, 'pánico'));
      icono('burbuja', 700, 1000, t, window.T(8, 'padre'), { dentro: 'corazon', cola: -1 });
    } else if (n === 10) {    // ráfaga: el bus, el auto, el pasaje
      calle(t, u);
      const k = Math.min(2, Math.floor(u * 3));
      if (k === 0) { shape(rr(160, 1300, 760, 300, 40), { fill: '#ffd23f' }); for (let i = 0; i < 4; i++) shape(rr(200 + i * 180, 1340, 140, 100, 12), { fill: '#bfe9ff' }); for (const dx of [300, 780]) shape(ell(dx, 1610, 50, 50, 20), { fill: '#222' }); }
      if (k === 1) { auto(540, 1660, 1.2, '#6fb7ff', t); for (let i = 0; i < 4; i++) shape(ell(380 - i * 40, 1500 - i * 60 - (t * 80 % 60), 40 + i * 10, 34 + i * 8, 16), { fill: '#9a9a9a' }); }
      if (k === 2) { push(); translate(540, 1420); rotate(-.1); shape(rr(-220, -110, 440, 220, 18), { fill: '#fff4dc' }); stroke([[-220, -40], [220, -40]], 6, { line: '#ff6f5e' }); pop(); stroke([[540, 1280], [520, 1400], [560, 1460], [540, 1560]], 12, { line: INK }); }
      icono('exclamacion', 860, 1060, t, F(10) + k * (window.T(11, 0) - F(10)) / 3);
    } else if (n === 11) {    // la mujer que quiso advertirte
      calle(t, u, { noche: true });
      persona({ t, x: 380, y: 1780, ...PROTA, brazos: 'adelante', look: [1, 0], ceja: .6 });
      const a = 1 - Math.min(1, Math.max(0, (t - window.T(11, 'desapareció')) * 1.5));
      if (a > 0) { push(); translate(760, 1780); scale(1, 1); persona({ t, x: 0, y: 0, face: -1, piel: '#111', pelo: '#111', peinado: 'largo', top: '#111', falda: '#111', pant: '#111', zap: '#111', look: [0, 0] }); pop(); }
      icono('pregunta', 760, 1060, t, window.T(11, 'desapareció'));
    } else if (n === 12) {    // un foco cae del cielo
      calle(t, u);
      const tc = window.T(12, 'cae'), y = Math.min(1560, 500 + Math.max(0, t - tc + .4) ** 2 * 3200);
      push(); translate(700, y); rotate(t * 3); shape(rr(-60, -50, 120, 100, 16), { fill: '#3a3a44' }); shape(ell(0, 50, 50, 18, 16), { fill: '#fff6c8' }); pop();
      persona({ t, x: 380, y: 1780, ...PROTA, brazos: 'arriba', look: [.6, -1], ceja: 1, boca: { o: .6 } });
      icono('exclamacion', 860, 1000, t, window.T(12, 'cielo'));
    } else if (n === 13) {    // DETALLE: el foco con una estrella
      calle(t, u);
      push(); translate(620, 1560); rotate(.3); shape(rr(-90, -70, 180, 140, 20), { fill: '#3a3a44' }); shape(ell(0, 70, 74, 24, 16), { fill: '#fff6c8' });
      const st = []; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 18 : 42; st.push([Math.cos(a) * r, Math.sin(a) * r - 10]); }
      shape(st, { fill: '#ffd23f' }); pop();
      for (let i = 0; i < 6; i++) stroke([[480 + i * 50, 1640], [500 + i * 50, 1680]], 6, { line: '#9fb8d0' });
    } else if (n === 15) {    // doblas a la izquierda
      calle(t, u);
      const x = 760 - Math.max(0, t - F(15)) * 160;
      auto(x, 1680, 1.1, '#6fb7ff', t);
      shape([[250, 1400], [400, 1300], [400, 1360], [560, 1360], [560, 1440], [400, 1440], [400, 1500]], { fill: '#ff6f5e' });
      icono('exclamacion', 820, 1080, t, window.T(15, 'primero'));
    } else if (n === 20) {    // empiezas a probar
      calle(t, u);
      persona({ t, x: 540, y: 1760, ...PROTA, brazos: 'cruzados', look: [.5, -.3], ceja: -.4, boca: { sm: .4 } });
      icono('bombilla', 760, 1040, t, window.T(20, 'probar'));
    } else if (n === 21) {    // el tráfico aparece de golpe
      calle(t, u);
      const tg = window.T(21, 'golpe');
      persona({ t, x: 540, y: 1700, ...PROTA, brazos: 'arriba', look: [-.6, 0], ceja: 1, boca: { o: .5 } });
      const cols = ['#ff6f5e', '#ffd23f', '#6fb7ff', '#9b5de5'];
      cols.forEach((c, i) => { if (t > tg - .3 + i * .12) auto([160, 920, 220, 860][i], [1560, 1580, 1840, 1860][i], .8, c, t); });
      icono('exclamacion', 540, 1000, t, tg);
    } else if (n === 25) {    // el vagabundo con la cara de tu padre
      calle(t, u);
      persona({ t, x: 330, y: 1780, ...PROTA, brazos: 'adelante', look: [1, 0], ceja: 1, boca: { o: .4 } });
      persona({ t, x: 760, y: 1780, face: -1, ...PADRE, brazos: 'adelante', look: [1, 0], ceja: .4, boca: { sm: .1 } });
      icono('corazon', 560, 1080, t, window.T(25, 'padre'));
    } else if (n === 26) {    // dos hombres se lo llevan
      calle(t, u);
      const dx = Math.max(0, t - F(26)) * 140;
      persona({ t, x: 280, y: 1780, ...PROTA, brazos: 'adelante', look: [1, 0], ceja: -.6, boca: { o: .7 }, temblor: 4 });
      persona({ t, x: 660 + dx, y: 1780, ...GRIS, brazos: 'adelante', look: [1, 0] });
      persona({ t, x: 760 + dx, y: 1790, face: -1, ...PADRE, brazos: 'arriba', look: [-1, 0], ceja: 1, boca: { o: .5 } });
      persona({ t, x: 880 + dx, y: 1780, face: -1, ...GRIS, brazos: 'adelante', look: [-1, 0] });
      icono('flecha', 540, 1060, t, window.T(26, 'llevan'), { dir: 'abajo' });
    } else if (n === 28) {    // DETALLE: el amigo con un audífono en la oreja
      calle(t, u, { noche: true, mar: true });
      persona({ t, x: 540, y: 1780, ...AMIGO, brazos: 'adelante', look: [-.4, 0], boca: habla(t), sostiene: (x, y) => shape(rr(x - 18, y - 50, 36, 60, 10), { fill: '#c0c6cf' }) });
      shape(ell(482, 1325, 12, 14, 12), { fill: '#e8e8e8' });   // audífono
      stroke([[482, 1338], [470, 1400], [440, 1430]], 4, { line: '#e8e8e8' });
      icono('burbuja', 760, 1040, t, window.T(28, 'ensayado'), { dentro: 'exclamacion', cola: -1 });
    } else if (n === 30) {    // y justo cuando juras que te vas… (foco teatral)
      calle(t, u, { noche: true, mar: true });
      foco(540, t);
      persona({ t, x: 540, y: 1780, ...PROTA, brazos: 'abajo', look: [0, -.4], ceja: -.5, boca: { sm: 0 } });
    } else {                  // frase 3: saludas a los vecinos con la misma frase
      calle(t, u);
      persona({ t, x: 540, y: 1760, ...PROTA, brazos: 'arriba', look: [1, 0], boca: { sm: .9, o: .3 } });
      persona({ t, x: 880, y: 1720, face: -1, s: .9, ...VECINA, brazos: 'arriba', look: [1, 0], boca: { sm: .9 } });
      camOculta(170, 1320, .7, t);
      icono('burbuja', 300, 1000, t, window.T(3, 'misma'), { dentro: 'corazon', cola: 1 });
    }
  },
  oficina: (t, u, p = {}) => {
    oficina(t, u);
    const n = p.frase;
    if (n === 9) {            // DETALLE: póster del avión partido por un rayo
      shape(rr(300, 700, 480, 620, 16), { fill: '#fff4dc' });
      fillOnly(rr(320, 720, 440, 580, 10), '#8fd8ff', { boil: 0 });
      push(); translate(540, 980); rotate(-.2);
      shape(rr(-170, -30, 150, 60, 30), { fill: '#ffffff' }); shape(rr(20, -30, 150, 60, 30), { fill: '#ffffff' });
      shape([[-60, -30], [-100, -110], [-60, -110], [-20, -30]], { fill: '#ffffff' }); pop();
      shape([[560, 760], [500, 960], [570, 960], [500, 1180], [640, 900], [570, 900], [620, 760]], { fill: '#ffd23f' });
      icono('flecha', 860, 1100, t, window.T(9, 'rayo'), { dir: 'abajo' });
    } else if (n === 22) {    // detrás de un ascensor: gente con audífonos comiendo
      shape(rect(260, 760, 560, 760), { fill: '#3a2a22' });
      fillOnly(rect(280, 780, 520, 740), '#4a4f5a', { boil: 0 });
      for (const [x, c] of [[420, OPERA], [660, GRIS]]) {
        persona({ t, x, y: 1520, s: .8, ...c, brazos: 'adelante', look: [1, 0], boca: habla(t, 6), sostiene: (a, b) => shape(rr(a - 30, b - 16, 60, 32, 10), { fill: '#f4c95a' }) });
        shape(spline([[x - 30, 1050], [x + 20, 1000], [x + 70, 1050]], false), { closed: false, lw: 10 });
      }
      const ab = Math.min(1, Math.max(0, (t - F(22)) * 2));
      shape(rect(260 - 280 * ab, 760, 280, 760), { fill: '#cfd2d6' }); shape(rect(540 + 280 * ab, 760, 280, 760), { fill: '#cfd2d6' });
      persona({ t, x: 160, y: 1800, ...PROTA, brazos: 'abajo', look: [1, 0], ceja: 1, boca: { o: .6 } });
      icono('exclamacion', 900, 1000, t, window.T(22, 'audífonos'));
    } else {                  // frase 4: vendes seguros, todos sonríen
      mesa(540, 1700, 520, 260, '#8a5a2b');
      persona({ t, x: 540, y: 1700, pose: 'sentada', ...PROTA, brazos: 'adelante', look: [.4, 0], boca: { sm: .8 } });
      persona({ t, x: 180, y: 1560, s: .8, ...GRIS, brazos: 'abajo', look: [1, 0], boca: { sm: 1 } });
      persona({ t, x: 900, y: 1560, s: .8, face: -1, ...OPERA, brazos: 'abajo', look: [1, 0], boca: { sm: 1 } });
      icono('billete', 820, 1080, t, window.T(4, 'seguros'));
    }
  },
  casa: (t, u, p = {}) => {
    const n = p.frase;
    casaIn(t, u, { nerviosa: n === 27 });
    if (n === 6) {            // DETALLE: el amigo con una lata en la mano
      persona({ t, x: 540, y: 1800, ...AMIGO, brazos: 'adelante', look: [.4, 0], boca: { sm: .8 }, sostiene: (x, y) => { shape(rr(x - 24, y - 70, 48, 84, 12), { fill: '#c0c6cf' }); stroke([[x - 24, y - 40], [x + 24, y - 40]], 5, { line: '#ff6f5e' }); } });
      icono('exclamacion', 840, 1040, t, window.T(6, 'lata'));
    } else if (n === 23 || n === 24) {   // cacao… mirando a una cámara
      persona({ t, x: 280, y: 1780, ...PROTA, brazos: 'abajo', look: [1, 0], ceja: -.3 });
      persona({ t, x: 720, y: 1780, face: n === 24 ? 1 : -1, ...ESPOSA, brazos: 'adelante', look: n === 24 ? [-1, -.6] : [-1, 0], boca: { sm: 1 }, sostiene: (x, y) => { shape(rr(x - 34, y - 60, 68, 70, 12), { fill: '#7a4a2a' }); stroke([[x - 10, y - 90], [x - 4, y - 120]], 5, { line: '#ffffff' }); } });
      if (n === 24) icono('exclamacion', 360, 1060, t, window.T(24, 'cámara'));
      else icono('burbuja', 520, 1000, t, window.T(23, 'cacao'), { dentro: 'corazon', cola: 1 });
    } else if (n === 27) {    // tu esposa, nerviosa
      persona({ t, x: 540, y: 1780, ...ESPOSA, brazos: 'cruzados', look: [.6, .2], ceja: 1, boca: { o: .3, sm: -.2 }, sudor: t * 1.5, temblor: 3 });
      icono('exclamacion', 800, 1040, t, window.T(27, 'nerviosa'));
    } else {                  // frase 5: la esposa muestra productos como en un comercial
      persona({ t, x: 300, y: 1780, ...PROTA, brazos: 'abajo', look: [1, 0], boca: { sm: .5 } });
      persona({ t, x: 720, y: 1780, face: -1, ...ESPOSA, brazos: 'arriba', look: [-1, -.4], boca: { sm: 1, o: .3 }, sostiene: (x, y) => shape(rr(x - 40, y - 90, 80, 110, 14), { fill: '#ffd23f' }) });
      icono('tv', 500, 1000, t, window.T(5, 'comercial'));
    }
  },
  auto: (t, u, p = {}) => {   // frase 14: la radio del auto narra cada paso
    calle(t, u);
    fillOnly(rect(-600, 1100, W + 1200, 1600), '#3f9fff', { boil: 0 });
    shape(rr(60, 1150, 960, 300, 30), { fill: '#bfe9ff' });
    persona({ t, x: 420, y: 1900, ...PROTA, brazos: 'adelante', look: [1, .4], ceja: 1, boca: { o: .4 } });
    shape(rr(560, 1500, 420, 260, 24), { fill: '#2b3a66' });
    monitor(600, 1530, 340, 120, t, { tipo: 'onda', col: '#ffd23f', fondo: '#13204a' });
    for (let k = 0; k < 3; k++) { const r = 40 + ((t * 120 + k * 40) % 120); stroke([[1000, 1600 - r], [1000 + r * .6, 1600], [1000, 1600 + r]], 6, { line: '#ffd23f' }); }
    icono('burbuja', 760, 1080, t, window.T(14, 'narra'), { dentro: 'exclamacion', cola: 1 });
  },
  control: (t, u, p = {}) => {
    const n = p.frase;
    control(t, u, { roja: n === 31 });
    if (n === 16) {           // eres el programa más visto
      icono('tv', 540, 1150, t, window.T(16, 'programa'));
      icono('flecha', 840, 1150, t, window.T(16, 'visto'), { dir: 'arriba' });
    } else if (n === 17) {    // millones te miran
      contador(330, 1560, t, F(17), F(18), 1000000, 1700000000, { col: '#5dff9a', tam: 70 });
      icono('cerebro', 860, 1000, t, window.T(17, 'dormir'));
    } else if (n === 18) {    // la lluvia y el sol se manejan desde una sala
      persona({ t, x: 540, y: 1840, s: 1.1, ...OPERA, brazos: 'adelante', look: [.2, -.6], boca: { sm: .3 } });
      shape(ell(260, 1000, 70, 70, 24), { fill: '#ffe066' });
      for (let i = 0; i < 10; i++) { const y = 900 + ((t * 600 + i * 70) % 300); stroke([[760 + (i % 5) * 40, y], [750 + (i % 5) * 40, y + 30]], 6, { line: '#7fa8ff' }); }
      icono('flecha', 540, 1100, t, window.T(18, 'sala'), { dir: 'abajo' });
    } else if (n === 19) {    // el creador te observa desde una luna falsa
      fillOnly(rect(-600, -600, W + 1200, 2200), '#0d1238', { boil: 0 });
      shape(ell(540, 1100, 420, 420, 60), { fill: '#e9eef7' });
      for (let i = 0; i < 6; i++) stroke([[200 + i * 120, 760], [200 + i * 120, 1440]], 6, { line: '#b8c2d6' });
      persona({ t, x: 540, y: 1840, s: 1.15, ...CREADOR, brazos: 'cruzados', look: [.2, -.4], ceja: -.3, boca: { sm: .3 } });
      icono('pregunta', 860, 900, t, window.T(19, 'falsa'));
    } else if (n === 29) {    // la sala de control, sin dormir
      persona({ t, x: 320, y: 1840, ...OPERA, brazos: 'adelante', look: [.2, -.4], lid: .7 });
      persona({ t, x: 760, y: 1840, face: -1, ...GRIS, brazos: 'adelante', look: [.2, -.4], lid: .75 });
      reloj(540, 1000, 90, t);
    } else if (n === 31) {    // ¿quién te va a dejar? (silueta del creador)
      persona({ t, x: 540, y: 1840, s: 1.15, piel: '#111', pelo: '#111', peinado: 'calvo', top: '#111', pant: '#111', zap: '#111', brazos: 'cruzados', look: [0, 0] });
      icono('pregunta', 820, 1000, t, window.T(31, 'dejar'));
    }
  },
};
export const ESCENAS = ESC;

// —— PLANOS: un plano por frase (ref08). Frases 1-2 = sala (gancho); 32+ = cierre.
const CL = [540, 1300, 1.0, 1.08];
export const PLANOS = [
  { frase: 3, escena: 'calle', cam: CL, tag: ['LA ISLA · CADA MAÑANA', 'TÚ · el vecino feliz'], musica: 'tema' },
  { frase: 4, escena: 'oficina', cam: [540, 1300, 1.05, 1.12], wipe: true, tag: ['LA OFICINA', 'TÚ · vendedor de seguros'] },
  { frase: 5, escena: 'casa', cam: [540, 1300, 1.0, 1.1], wipe: true, tag: ['LA CASA', 'TU ESPOSA · la sonrisa'] },
  { frase: 6, escena: 'casa', cam: [560, 1440, 1.6, 1.9], tag: ['LA CASA', 'TU MEJOR AMIGO'] },
  { frase: 7, escena: 'calle', cam: CL, wipe: true, musica: 'tension' },
  { frase: 8, escena: 'calle', cam: [460, 1350, 1.0, 1.12], tag: ['LA ORILLA', 'EL AGUA'] },
  { frase: 9, escena: 'oficina', cam: [560, 1000, 1.4, 1.7], wipe: true, tag: ['LA AGENCIA DE VIAJES', 'EL PÓSTER'] },
  { frase: 10, escena: 'calle', cam: CL, wipe: true },
  { frase: 11, escena: 'calle', cam: [560, 1300, 1.0, 1.1], tag: ['UNA NOCHE', 'ELLA · quiso advertirte'], musica: 'calma' },
  { frase: 12, escena: 'calle', cam: CL, temblor: 6, musica: 'tension', sfx: [['golpe', 1.0]] },
  { frase: 13, escena: 'calle', cam: [620, 1560, 2.2, 2.6] },
  { frase: 14, escena: 'auto', cam: [600, 1500, 1.05, 1.15], tag: ['EL AUTO', 'LA RADIO'] },
  { frase: 15, escena: 'calle', cam: CL },
  { frase: 16, escena: 'control', cam: [540, 1100, 1.0, 1.15], wipe: true, tag: ['LA SALA DE CONTROL', 'EL PROGRAMA'], musica: 'silencio' },
  { frase: 17, escena: 'control', cam: [540, 1300, 1.1, 1.0], musica: 'tension' },
  { frase: 18, escena: 'control', cam: [540, 1300, 1.0, 1.1] },
  { frase: 19, escena: 'control', cam: [540, 1350, 1.0, 1.12], tag: ['LA LUNA FALSA', 'EL CREADOR'] },
  { frase: 20, escena: 'calle', cam: CL, wipe: true, musica: 'tema' },
  { frase: 21, escena: 'calle', cam: [540, 1450, 1.0, 1.08], temblor: 5, sfx: [['golpe', .6]] },
  { frase: 22, escena: 'oficina', cam: [540, 1250, 1.0, 1.1], wipe: true, tag: ['EL EDIFICIO', 'DETRÁS DEL ASCENSOR'] },
  { frase: 23, escena: 'casa', cam: [540, 1350, 1.0, 1.1], wipe: true },
  { frase: 24, escena: 'casa', cam: [400, 1150, 1.5, 1.9], temblor: 3 },
  { frase: 25, escena: 'calle', cam: CL, wipe: true, musica: 'calma', tag: ['LA CALLE', 'UN VAGABUNDO'] },
  { frase: 26, escena: 'calle', cam: [580, 1350, 1.0, 1.08], temblor: 4, musica: 'panico' },
  { frase: 27, escena: 'casa', cam: [540, 1300, 1.2, 1.35], wipe: true },
  { frase: 28, escena: 'calle', cam: [500, 1350, 1.6, 1.9], wipe: true, tag: ['LA ORILLA · NOCHE', 'TU AMIGO · el discurso'] },
  { frase: 29, escena: 'control', cam: [540, 1300, 1.0, 1.1], wipe: true },
  { frase: 30, escena: 'calle', cam: [540, 1400, 1.0, 1.15], wipe: true, musica: 'tension' },
  { frase: 31, escena: 'control', cam: [540, 1450, 1.1, 1.25], musica: 'silencio' },
];
