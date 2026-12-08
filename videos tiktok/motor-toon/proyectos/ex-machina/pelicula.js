// pelicula.js · EX MACHINA (2014) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';
import { monitor, flujo, dudas, contador, barra, reloj, luces } from './vida.js';
import { icono } from './iconos.js';
import { hand } from './cara.js';


export const TITULO = 'EX MACHINA';
export const SUB = '2014';
export const GENERO = 'ciencia ficcion';
export const PALETA = { acento: '#3FD0E0', oscuro: '#10202A', claro: '#E8F4F2' };
export const PORTAL = ['#ffc46b', '#e07a3c', '#fff0cf'];
export const CLAVES = ['siente', 'siete', 'grande', 'concurso', 'semana', 'inmenso', 'señal', 'montaña', 'tarjeta', 'ninguna', 'noche', 'secreto', 'puerta', 'verdad', 'transparente', 'luces', 'día', 'finge', 'dibujos', 'conversación', 'aviso', 'apagan', 'voz', 'apagones', 'escuche', 'él', 'carcelero', 'puerta', 'borracho', 'encerrada', 'nada', 'algo', 'prueba', 'jefe'];

const R = (x, y, w, h, c) => fillOnly(rect(x, y, w, h), c, { boil: 0 });
const T = (n, w) => window.T(n, w);
const q = t => window.q(t);
const hs = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const CIAN = '#3FD0E0';

// —— FICHA DE CONTINUIDAD
export const PROTA = { piel: '#F1C7A8', pelo: '#6B4A2E', peinado: 'corto', top: '#245466', chal: '#245466', pant: '#B08A5E', lentes: true, zap: '#2a2228' };
const JEFE = { piel: '#C99A73', pelo: '#1E1A18', peinado: 'rapado', barba: '#1E1A18', top: '#556B3A', pant: '#1c1a1e', zap: '#C99A73' };
const P = (t, o = {}) => persona({ t, ...PROTA, ...o });
const J = (t, o = {}) => persona({ t, ...JEFE, ...o });

// tarjeta blanca con cinta cian (siempre igual)
const tarjeta = (x, y, s = 1) => { push(); translate(x, y); scale(s); stroke([[-30, -90], [0, 0]], 6, { line: CIAN }); stroke([[30, -90], [0, 0]], 6, { line: CIAN }); shape(rr(-34, 0, 68, 96, 8), { fill: '#fff' }); shape(rect(-18, 14, 36, 22), { fill: CIAN, lw: 3 }); pop(); };
// vaso del jefe
const vaso = (x, y, s = 1, t = 0) => { push(); translate(x, y); scale(s); shape([[-30, -80], [30, -80], [24, 0], [-24, 0]], { fill: 'rgba(255,200,120,.9)' }); fillOnly(rect(-27 + Math.sin(q(t) * 5) * 3, -64, 54, 10), '#fff3d0', { boil: 0 }); pop(); };
// cámara domo con luz roja
const domo = (x, y, s, t, on = true) => { push(); translate(x, y); scale(s); shape(spline([[-70, 0], [-60, -60], [0, -90], [60, -60], [70, 0]]), { fill: '#1a1a22' }); dot(0, -30, on && Math.floor(t * 3) % 2 === 0 ? 16 : 10, on ? '#ff3a2e' : '#3a1a1a'); pop(); };
// lector de tarjetas
const lector = (x, y, luz) => { shape(rr(x, y, 90, 150, 14), { fill: '#2a3640' }); dot(x + 45, y + 36, 16, luz); shape(rect(x + 20, y + 80, 50, 12), { fill: '#10202a', lw: 3 }); };

// —— LA MÁQUINA (diseño original): cara de porcelana, torso de malla con cables cian
const maquina = (t, x, y, s = 1, { gira = 0, luz = 1, vest = true, lat = 1, boca = 0 } = {}) => {
  push(); translate(x, y); scale(s);
  const lt = q(t) * 5 * lat;
  shape(spline([[-60, 0], [-70, -300], [-50, -520], [50, -520], [70, -300], [60, 0]]), { fill: vest ? '#C9CED3' : 'rgba(184,196,204,.6)' });
  shape(spline([[-48, -500], [-52, -330], [-30, -250], [30, -250], [52, -330], [48, -500]]), { fill: 'rgba(184,196,204,.55)', lw: 5 });
  for (let k = 0; k < 4; k++) { const a = hs(k) * 8; stroke([[-30 + k * 20, -490], [-24 + k * 16 + a, -400], [-34 + k * 22, -270]], 4, { line: CIAN }); }
  for (let k = 0; k < 5; k++) dot(-30 + k * 15, -330 - (k % 2) * 40, luz * (4 + 3 * Math.max(0, Math.sin(lt + k))), luz ? CIAN : '#556');
  shape(rr(-18, -560, 36, 50, 8), { fill: '#B8C4CC' });
  shape(ell(0, -640, 74 - gira * 30, 96, 28), { fill: '#F2EEE8', shade: () => fillOnly(rect(20, -750, 80, 220), '#d9d3ca', { boil: .3 }) });
  shape(spline([[-72, -660], [-60, -730], [0, -744], [60, -730], [72, -660], [50, -700], [-50, -700]]), { fill: '#8d969e' });
  for (const ex of [-26, 26]) { shape(ell(ex * (1 - gira * .6), -640, 22, 26, 14), { fill: '#fff', lw: 5 }); dot(ex * (1 - gira * .6) + 3, -636, 7); }
  stroke([[-14, -586], [0, -582 + boca * 8], [14, -586]], 4);
  pop();
};
// vidrio con la grieta en la esquina
const vidrio = (x, y, w, h, rojo = false) => {
  fillOnly(rect(x, y, w, h), rojo ? 'rgba(120,20,20,.18)' : 'rgba(210,240,245,.18)', { boil: 0 });
  stroke([[x + w - 10, y + 10], [x + w - 80, y + 70], [x + w - 60, y + 120], [x + w - 130, y + 190]], 4, { line: 'rgba(255,255,255,.85)' });
  stroke([[x + w - 80, y + 70], [x + w - 150, y + 60]], 3, { line: 'rgba(255,255,255,.85)' });
  fillOnly(rect(x + 30, y + 40, 18, h - 80), 'rgba(255,255,255,.25)', { boil: 0 });
};
// hoja con dibujo de líneas y puntos
const dibujo = (x, y, s = 1) => { push(); translate(x, y); scale(s); shape(rect(-90, -120, 180, 240), { fill: '#fffdf6', lw: 5 }); stroke([[-60, -70], [-10, 20], [30, -40], [60, 60]], 5, { line: '#223' }); for (let k = 0; k < 5; k++) dot(-60 + k * 30, 70 - (k % 2) * 90, 6, '#223'); pop(); };

// —— OFICINA: blanco hueso, gris frío, verde agua
const oficina = (t, u, p = {}) => {
  R(-400, -400, W + 800, H + 800, '#E9ECE6'); R(-400, 1450, W + 800, 700, '#9FB8B4'); R(-400, 1430, W + 800, 30, '#7e9a96');
  for (let k = 0; k < 3; k++) { const bx = 60 + k * 340; shape(rect(bx, 1130, 240, 160), { fill: '#2c3a40' }); fillOnly(rect(bx + 14, 1144, 212, 110), Math.floor(t * 2 + k) % 2 ? '#8fe0d0' : '#5fb8aa', { boil: 0 }); shape(rect(bx - 20, 1290, 280, 140), { fill: '#C7CDC4' }); }
  const f = p.frase;
  if (f === 3) {
    shape(rect(150, 1090, 780, 70), { fill: '#C7CDC4' }); shape(rect(250, 830, 580, 260), { fill: '#2c3a40' }); fillOnly(rect(270, 850, 540, 220), '#dff6f2', { boil: 0 }); shape(rr(310, 920, 460, 70, 35), { fill: '#fff', lw: 6 }); dot(360, 955, 16, '#2c3a40'); stroke([[400, 955], [680, 955]], 6, { line: '#9aa' });
    P(t, { x: 540, y: 1720, s: .85, pose: 'sentada', look: [0, -.2], brazos: 'adelante', boca: { sm: .3 } });
  }
  if (f === 4) { push(); translate(540, 1000); scale(1.6); shape(rect(-300, -220, 600, 440), { fill: '#2c3a40' }); fillOnly(rect(-280, -200, 560, 400), '#dff6f2', { boil: 0 }); const o = Math.min(1, u * 2); shape([[-120, 40], [120, 40], [120, -90 - o * 40], [0, -140 - o * 80], [-120, -90 - o * 40]], { fill: '#fff' }); for (let i = 0; i < 14; i++) { const a = hs(i) * 6.28, r = (u * 260) * (0.4 + hs(i + 7)); dot(Math.cos(a) * r, -60 + Math.sin(a) * r * .8 + u * 60, 9, ['#e8453c', '#ffd23f', CIAN, '#7a5af8'][i % 4]); } pop(); icono('exclamacion', 800, 560, t, T(4, 'ganaste'), { s: 1.1 }); }
  if (f === 5) { for (let i = 0; i < 3; i++) P(t, { x: 200 + i * 220, y: 1700, s: .72, look: [1, -.2], brazos: Math.floor(q(t) * 4 + i) % 2 ? 'arriba' : 'abajo', boca: { sm: .9 }, pelo: ['#222', '#a0522d', '#d9b84c'][i], top: ['#c0462e', '#7a5af8', '#e8a23c'][i] });
    shape(rect(690, 760, 260, 330), { fill: '#fffdf6', lw: 8 }); J(0, { x: 820, y: 1040, s: .3, face: -1, pose: 'pie' }); icono('pregunta', 820, 700, t, T(5, 'semana'), { s: .9 }); icono('calendario', 540, 680, t, T(5, 'semana'), { num: 7 }); }
};

// —— BOSQUE: verde pino oscuro, verde lima, cielo celeste/blanco
const bosque = (t, u, p = {}) => {
  const f = p.frase;
  cielo(['#d7f1ff', '#bfe6f8', '#a5dcf5', '#8ed2f0'], -400, 1000);
  const pino = (x, y, s) => { shape([[x - 70 * s, y], [x, y - 340 * s], [x + 70 * s, y]], { fill: '#1E4A32' }); shape([[x - 52 * s, y - 150 * s], [x, y - 420 * s], [x + 52 * s, y - 150 * s]], { fill: '#2f6e45' }); stroke([[x, y], [x, y + 50 * s]], 10, { line: '#4a3322' }); };
  R(-400, 1000, W + 800, 1000, '#8DC63F');
  for (let i = 0; i < 9; i++) pino(((i * 170 + 40) % 1160) - 40 + Math.sin(q(t) * 2 + i) * 3, 1000 + (i % 3) * 120, 1.1 + (i % 3) * .25);
  if (f === 6) { R(-400, 1000, W + 800, 1000, '#2f6e45'); for (let i = 0; i < 14; i++) pino((i * 83) % 1100, 1100 + (i % 4) * 110, .7 + (i % 3) * .2); fillOnly(ell(540, 1600, 230, 90, 24), '#8DC63F', { boil: 0 });
    push(); translate(300 + u * 600, 700 - u * 150); scale(1.2); shape(rr(-90, -30, 180, 70, 30), { fill: '#e8453c' }); stroke([[-60, -50], [60, -50]], 6); stroke([[0, -50], [0, -30]], 6); stroke([[90, 0], [180, -20]], 8); pop();
    P(t, { x: 540, y: 1640, s: .22, look: [0, -1], brazos: 'arriba' }); }
  if (f === 7) { const k = Math.floor(u * 3); P(t, { x: 540, y: 1750, s: .95, face: k === 1 ? -1 : 1, look: [k === 2 ? 0 : 1, k === 2 ? 1 : 0], brazos: k === 2 ? 'adelante' : 'abajo', boca: { sm: -.3 }, ceja: .5 });
    if (k === 2) { shape(rr(660, 1250, 150, 250, 20), { fill: '#222' }); fillOnly(rect(676, 1270, 118, 190), '#16323a', { boil: 0 }); stroke([[700, 1300], [770, 1300]], 5, { line: '#f55' }); }
    icono('flecha', 800, 760, t, T(7, 'señal'), { dir: 'abajo' }); }
  if (f === 8) { R(-400, 1050, W + 800, 1000, '#6b6a66'); for (let i = 0; i < 4; i++) stroke([[-40, 1250 + i * 150], [1120, 1200 + i * 150]], 5, { line: '#4a4a46' });
    shape([[-100, 1050], [540, 600], [1180, 1050]], { fill: '#8f9399' }); shape([[300, 1050], [760, 700], [1180, 1050]], { fill: '#6e747a' });
    shape(rect(440, 930, 200, 120), { fill: '#d4f2f2' }); stroke([[440, 930], [540, 880], [640, 930]], 6);
    for (let i = 0; i < 3; i++) R(380, 1180 + i * 190, 320, 120, i % 2 ? '#a8abae' : '#c4c6c8'); icono('flecha', 540, 1000, t, T(8, 'bajo'), { dir: 'abajo' }); }
};

// —— PASILLOS: concreto gris, madera oscura, cian frío (rojo con sombras de rejas al final)
const pasillos = (t, u, p = {}) => {
  const f = p.frase, rojo = f >= 27 && f <= 30;
  const pared = rojo ? '#4a1a1e' : '#8a9096', sue = rojo ? '#2a0e12' : '#4a4036';
  R(-400, -400, W + 800, H + 800, pared); R(-400, 1450, W + 800, 700, sue);
  for (let k = 0; k < 6; k++) fillOnly(rect(60 + k * 170, 560, 120, 18), (Math.floor(t * 4 + k) % 7 === 0) ? '#223' : (rojo ? '#ff5a4e' : CIAN), { boil: 0 });
  stroke([[-40, 1450], [1120, 1450]], 6, { line: '#222' });
  if (f === 9) { push(); translate(540, 1000); scale(1.9); lector(120, -120, '#3ddc84'); shape(rect(-300, -300, 300, 520), { fill: '#6b7077' }); hand(40, 40, 0, 26, PROTA.piel); push(); translate(60, 30); scale(.8); tarjeta(0, 0, 1); pop(); pop(); icono('candado', 800, 560, t, T(9, 'tarjeta'), { s: 1 }); }
  if (f === 10) { const k = Math.floor(u * 3); lector(380, 900, '#ff3a2e'); tarjeta(300 + k * 30, 1000, 1.4); icono('candado', 740, 760, t, T(10, 'ninguna'), { s: 1 }); P(t, { x: 180, y: 1750, s: .9, look: [1, 0], ceja: .6, boca: { sm: -.4 } }); }
  if (f === 11) { shape(rect(700, 700, 280, 340), { fill: '#10202a' }); dot(850, 800, 40, '#fff6c8'); shape(rr(330, 980, 120, 520, 40), { fill: '#7a4a2a' }); stroke([[390, 980], [390, 880]], 6);
    J(t, { x: 560, y: 1750, s: .95, brazos: Math.floor(q(t) * 3) % 2 ? 'arriba' : 'adelante', look: [-1, 0] }); vaso(300, 1560, 1.3, t); icono('calendario', 800, 560, t, T(11, 'noche'), { num: 1, mes: 'NOCHE' }); }
  if (f === 12) { push(); translate(540, 1100); scale(1.6); shape(rect(-120, -260, 240, 380), { fill: '#fffdf6' }); for (let k = 0; k < 7; k++) stroke([[-90, -220 + k * 50], [90, -220 + k * 50]], 4, { line: '#889' }); shape(rect(-120, 120, 240, 70 + u * 160), { fill: '#fffdf6' }); hand(-130, 160, 0, 26, PROTA.piel); stroke([[-130, 160], [-70, 120]], 8, { line: '#e8a23c' }); pop(); vaso(860, 1600, 1.3, t); icono('candado', 800, 560, t, T(12, 'secreto'), { s: 1 }); }
  if (f === 13) { shape(rect(420, 760, 240, 700), { fill: '#6b7077' }); stroke([[540, 760], [540, 1460]], 8, { line: CIAN }); const k = u * 90;
    J(t, { x: 380 + k, y: 1740, s: .55, face: 1, look: [1, 0] }); P(t, { x: 150 + k, y: 1750, s: .6, look: [1, 0] }); icono('pregunta', 800, 760, t, T(13, 'última'), { s: 1 }); }
  if (f === 27) { J(t, { x: 540, y: 1750, s: 1.1, look: [0, 0], ceja: .6, boca: { sm: -.3 } }); push(); translate(630, 1380); shape(rr(-20, 0, 40, 40, 8), { fill: '#d9b84c' }); for (let k = 0; k < 4; k++) { shape(ell(Math.sin(k) * 10, 60 + k * 36, 22, 22, 12), { fill: '#c9a437' }); } pop();
    for (let k = 0; k < 6; k++) fillOnly(rect(60 + k * 180, 600, 40, 800), 'rgba(10,0,0,.4)', { boil: 0 }); icono('candado', 800, 760, t, T(27, 'carcelero'), { s: 1 }); }
  if (f === 28) { const k = Math.floor(u * 3); if (k !== 1) { domo(540, 640, 1.6, t); P(t, { x: 540, y: 1750, s: .8, look: [0, -1], ceja: .5 }); } else { lector(600, 960, '#ff3a2e'); tarjeta(480, 1060, 1.3); P(t, { x: 260, y: 1750, s: .9, look: [1, 0], brazos: 'adelante' }); } icono('pregunta', 820, 760, t, T(28, 'revisar'), { s: 1 }); }
  if (f === 29) { R(540, 0, 540, H, '#10202a'); stroke([[540, 0], [540, H]], 10); J(t, { x: 270, y: 1700, s: .7, pose: 'sentada', look: [0, 1], lid: .8, boca: { sm: -.2 } }); vaso(120, 1700, 1.2, t); vidrio(560, 700, 480, 960, true); maquina(t, 800, 1640, .8, { vest: true, luz: 1 }); icono('candado', 800, 560, t, T(29, 'borracho'), { s: .9 }); }
  if (f === 30) { R(0, 0, 540, H, 'rgba(0,0,0,.3)'); vidrio(60, 700, 960, 960, true); maquina(t, 540, 1640, 1.0, { luz: 1 }); icono('candado', 800, 560, t, T(30, 'encerrada'), { s: 1 }); }
  if (f === 31) { push(); translate(540, 1050); scale(2.2); lector(120, -100, '#ff3a2e'); tarjeta(60, -10, 1.1); pop(); icono('candado', 800, 640, t, T(31, 'nada'), { s: 1.1 }); }
};

// —— SALA DEL VIDRIO: blanco vidrio, gris perla, cian (rojo oscuro en el apagón, gris azulado al final)
const sala = (t, u, p = {}) => {
  const f = p.frase, rojo = f >= 21 && f <= 26, frio = f >= 32;
  const pared = rojo ? '#2a0c10' : frio ? '#B9C6CF' : '#E8F4F2', sue = rojo ? '#160608' : frio ? '#8393a0' : '#C9CED3';
  R(-400, -400, W + 800, H + 800, pared); R(-400, 1450, W + 800, 700, sue); stroke([[-40, 1450], [1120, 1450]], 6, { line: '#223' });
  if (!rojo) for (let k = 0; k < 4; k++) fillOnly(rect(80 + k * 250, 540, 160, 16), CIAN, { boil: 0 });
  if (rojo) fillOnly(ell(540, 560, 170, 90, 20), 'rgba(255,60,50,.25)', { boil: 0 });
  const vid = () => vidrio(60, 640, 960, 960, rojo);
  if (f === 2) { push(); translate(540, 1000); scale(1.5); shape(rect(-200, -300, 400, 520), { fill: '#fff', lw: 8 }); R(-200, -300, 400, 90, '#e8453c'); text('DÍA', 0, -250, { font: '800 56px "Baloo 2"', fill: '#fff' }); pop(); P(t, { x: 200, y: 1750, s: .75, look: [1, -.2], boca: { sm: -.2 } }); icono('calendario', 800, 640, t, T(2, 'siete'), { num: 7 }); }
  if (f === 14) { vid(); maquina(t, 700 + Math.max(0, 1 - u * 3) * 80, 1600, .95); P(t, { x: 220, y: 1760, s: .95, look: [1, 0], brazos: 'adelante', boca: { o: .3 }, ceja: .6 }); icono('corazon', 760, 720, t, T(14, 'siente'), { s: 1.1 }); }
  if (f === 15) { vid(); maquina(t, 540, 1600, 1.15, { gira: Math.abs(Math.sin(u * 3)) }); }
  if (f === 16) { push(); translate(540, 1500); scale(2.4); maquina(t, 0, 140, 1, { vest: false, lat: 1.5 }); pop(); icono('bombilla', 840, 800, t, T(16, 'luces'), { s: 1 }); }
  if (f === 17) { const k = Math.floor(u * 3); vid(); silla(250, 1640, 1, '#8a5a2b'); P(t, { x: 230, y: 1700, s: .8, pose: 'sentada', look: [1, 0], boca: { sm: .3 } }); maquina(t, 800, 1640, .8, { luz: 1 }); text('DÍA ' + (k + 1), 540, 600, { font: '800 90px "VT323"', fill: '#10202A' }); icono('calendario', 880, 700, t, T(17, 'día'), { num: k + 1 }); }
  if (f === 18) { vid(); maquina(t, 780, 1640, .85); P(t, { x: 260, y: 1750, s: .85, look: [1, 0], brazos: 'cruzados' }); icono('burbuja', 740, 580, t, T(18, 'piensa'), { dentro: 'cerebro', cola: 1, s: 1 }); icono('burbuja', 260, 580, t, T(18, 'finge'), { dentro: 'pregunta', cola: -1, s: 1 }); }
  if (f === 19) { vid(); maquina(t, 700, 1640, .95, { boca: 1 }); dibujo(640, 1050, 1.7); P(t, { x: 200, y: 1760, s: .95, look: [1, 0], brazos: 'abajo', boca: { sm: .9 }, ceja: .3 }); icono('corazon', 360, 760, t, T(19, 'regala'), { s: 1 }); }
  if (f === 20) { domo(540, 500, 3, t); P(t, { x: 300, y: 1750, s: .55, look: [0, -1] }); maquina(t, 780, 1750, .5); icono('tv', 840, 840, t, T(20, 'vigilan'), { s: 1 }); J(t, { x: 540, y: 1800, s: .001 }); }
  if (f === 21) { const k = Math.min(5, Math.floor(u * 6)); for (let i = 0; i < 6; i++) fillOnly(rect(60 + i * 170, 540, 120, 16), i < k ? '#201016' : CIAN, { boil: 0 }); vid(); maquina(t, 780, 1640, .85); P(t, { x: 260, y: 1750, s: .85, look: [1, 0], brazos: 'abajo', ceja: .5 }); icono('bombilla', 540, 760, t, T(21, 'corta'), { s: 1.1 }); fillOnly(rect(-400, -400, W + 800, H + 800), `rgba(200,20,20,${u * .25})`, { boil: 0 }); }
  if (f === 22) { push(); translate(540, 1050); scale(3); domo(0, 0, 1, Math.max(0, 1 - u * 4) > 0 ? t : 0, u < .35); pop(); icono('tv', 820, 700, t, T(22, 'apagan'), { s: 1 }); }
  if (f === 23) { vid(); maquina(t, 640 + (1 - Math.min(1, u * 2)) * 80, 1640, 1.1, { lat: 2.4, boca: 1 }); P(t, { x: 170, y: 1750, s: .75, look: [1, 0], temblor: 1 }); }
  if (f === 24) { shape(rect(780, 1120, 80, 100), { fill: '#d9d3ca' }); const ch = u * 800; stroke([[820, 1160], [820 - ch * .2, 1160 - ch * .6], [820 - ch * .1, 600]], 7, { line: CIAN }); maquina(t, 640, 1750, 1.0, { lat: 2.4 }); hand(790, 1170, 0, 28, '#F2EEE8'); icono('exclamacion', 360, 760, t, T(24, 'provoca'), { s: 1.2 }); }
  if (f === 25) { vid(); maquina(t, 720, 1640, 1.0, { boca: 0 }); P(t, { x: 360, y: 1750, s: 1.0, look: [1, 0], boca: { sm: .1 } }); domo(300, 500, 1.4, t, false); icono('pregunta', 300, 380, t, T(25, 'nadie'), { s: .8 }); icono('candado', 800, 640, t, T(25, 'nadie'), { s: 1 }); }
  if (f === 26) { vid(); push(); translate(640, 0); dibujo(0, 1000, 2); for (let k = 0; k < 3; k++) stroke([[-50 + k * 50, 920], [-50 + k * 50, 1090]], 14, { line: '#10202A' }); pop(); push(); translate(180, 1200); scale(.5); J(t, { x: 0, y: 0, s: 1, boca: { sm: -.2 } }); pop(); icono('exclamacion', 880, 640, t, T(26, 'confíes'), { s: 1.1 }); maquina(t, 720, 1750, .55); }
  if (f === 32) { vid(); maquina(t, 700, 1640, 1.0, { lat: .5, boca: 0 }); icono('burbuja', 740, 560, t, T(32, 'pregunta'), { dentro: 'pregunta', cola: 1, s: 1 }); P(t, { x: 220, y: 1760, s: .95, look: [1, 0], boca: { sm: -.3 }, ceja: .6 }); }
  if (f === 33) { vid(); const n = Math.max(0, 5 - Math.floor(u * 6)); push(); translate(540, 1500); scale(1.2); maquina(t, 0, 200, 1.3, { luz: n > 0 ? 1 : 0, lat: .5 }); pop(); icono('pregunta', 880, 700, t, T(33, 'pasará'), { s: 1.1 }); P(t, { x: 150, y: 1900, s: 1.2, look: [1, 0], boca: { sm: -.2 }, ceja: .6 }); }
};

export const ESCENAS = { oficina, bosque, pasillos, sala };

const O = (frase, cam, o = {}) => ({ frase, escena: 'oficina', cam, ...o });
const B = (frase, cam, o = {}) => ({ frase, escena: 'bosque', cam, ...o });
const A = (frase, cam, o = {}) => ({ frase, escena: 'pasillos', cam, ...o });
const S = (frase, cam, o = {}) => ({ frase, escena: 'sala', cam, ...o });
export const PLANOS = [
  O(3, [540, 1250, 1.0, 1.12], { musica: 'calma', wipe: true, tag: ['LA EMPRESA · LUNES', 'TÚ · el programador'] }),
  O(4, [540, 1000, 1.0, 1.25], { musica: 'tema' }),
  O(5, [540, 1300, 1.0, 1.12], { musica: 'tema' }),
  B(6, [540, 1100, 1.0, 1.15], { musica: 'calma', wipe: true, tag: ['EL BOSQUE · DÍA 1', 'sin caminos'] }),
  B(7, [540, 1300, 1.0, 1.15], { musica: 'tension', temblor: 3 }),
  B(8, [540, 1000, 1.0, 1.2], { musica: 'tension' }),
  A(9, [540, 1050, 1.0, 1.15], { musica: 'tema', wipe: true, tag: ['LA CASA · BAJO TIERRA', 'solo con tarjeta'] }),
  A(10, [540, 1250, 1.0, 1.2], { musica: 'tension', temblor: 3 }),
  A(11, [540, 1300, 1.0, 1.12], { musica: 'tension', tag: ['TU JEFE · el genio', 'siempre un vaso'] }),
  A(12, [540, 1100, 1.0, 1.15], { musica: 'tension' }),
  A(13, [540, 1250, 1.0, 1.25], { musica: 'silencio' }),
  S(14, [540, 1250, 1.0, 1.12], { musica: 'silencio', wipe: true, tag: ['LA SALA DEL VIDRIO · DÍA 1', 'LA MÁQUINA'] }),
  S(15, [540, 1200, 1.0, 1.2], { musica: 'tema' }),
  S(16, [540, 1200, 1.0, 1.25], { musica: 'tema' }),
  S(17, [540, 1300, 1.0, 1.1], { musica: 'calma' }),
  S(18, [540, 1200, 1.0, 1.15], { musica: 'tension' }),
  S(19, [540, 1250, 1.0, 1.2], { musica: 'calma' }),
  S(20, [540, 900, 1.0, 1.2], { musica: 'tension' }),
  S(21, [540, 1250, 1.0, 1.12], { musica: 'panico', temblor: 3 }),
  S(22, [540, 1050, 1.0, 1.2], { musica: 'silencio' }),
  S(23, [540, 1300, 1.0, 1.2], { musica: 'silencio' }),
  S(24, [540, 1250, 1.0, 1.15], { musica: 'tension', temblor: 4 }),
  S(25, [540, 1250, 1.0, 1.15], { musica: 'tension' }),
  S(26, [540, 1250, 1.0, 1.2], { musica: 'panico', temblor: 5 }),
  A(27, [540, 1250, 1.0, 1.2], { musica: 'tension', wipe: true, tag: ['LA CASA · BAJO TIERRA', 'luz roja'] }),
  A(28, [540, 1250, 1.0, 1.15], { musica: 'tension' }),
  A(29, [540, 1250, 1.0, 1.1], { musica: 'tension' }),
  A(30, [540, 1250, 1.0, 1.12], { musica: 'tension' }),
  A(31, [540, 1050, 1.0, 1.25], { musica: 'panico', temblor: 3 }),
  S(32, [540, 1250, 1.0, 1.12], { musica: 'silencio', wipe: true, tag: ['LA SALA DEL VIDRIO · DÍA 7', 'la luz volvió'] }),
  S(33, [540, 1300, 1.0, 1.25], { musica: 'silencio', temblor: 2 }),
];
