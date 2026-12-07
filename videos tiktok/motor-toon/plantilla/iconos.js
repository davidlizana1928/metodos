// iconos.js — íconos que explican la frase (ESTILO §0, ref08). Cada frase de la historia lleva una imagen literal y, si
// hay un dato (un día, una idea, una duda, algo que sube o cae), un ícono dentro de la escena. Entra con un pop a 12 fps
// en la palabra exacta y queda con un leve balanceo. Dentro, solo una cifra, un signo o un dibujo; nunca un nombre.
//   import { icono } from './iconos.js';
//   icono('calendario', 820, 700, t, T(5, 'lunes'), { num: 7 });      // T(frase, palabra) = segundo en que la voz la dice
//   icono('burbuja', 700, 900, t, T(9, 'piensas'), { dentro: 'cerebro', cola: -1 });
// Tipos: calendario {num, mes}, burbuja {dentro: tipo | texto, cola: 1|-1}, cerebro, pregunta, exclamacion,
//        flecha {dir: 'arriba'|'abajo'}, corazon, bombilla, candado, billete, tv {signo}.
// Más vida (monitor que late, reloj, contador, barra, «?» que flotan): vida.js. Mismo trazo toon: tinta gruesa, colores planos.
import { seg, back, hash, TAU } from '/core/lib.js';
import { INK, push, pop, translate, scale, rotate, shape, fillOnly, stroke, ell, rr, rect, spline, text } from './toon.js';

const q12 = t => Math.floor(t * 12 + 1e-6) / 12;

const DIBUJO = {
  calendario: (t, { num = 1, mes = '' }) => {
    shape(rr(-80, -80, 160, 170, 18), { fill: '#fffdf6' });
    shape(rr(-80, -80, 160, 50, 14), { fill: '#e8453c' });
    for (const x of [-40, 40]) shape(rr(x - 8, -100, 16, 40, 8), { fill: '#d9d4c7' });
    if (mes) text(mes, 0, -55, { font: '400 34px VT323', fill: '#ffffff' });
    text(String(num), 0, 32, { font: `400 ${String(num).length > 2 ? 60 : 84}px Bungee`, fill: INK });
  },
  cerebro: t => {
    shape(spline([[-80, 10], [-86, -40], [-50, -78], [0, -70], [50, -80], [88, -40], [82, 14], [50, 50], [0, 44], [-50, 52]]), { fill: '#ff9db5' });
    stroke([[0, -66], [-6, -20], [6, 20], [0, 42]], 6);
    stroke([[-58, -30], [-30, -18], [-44, 10]], 5); stroke([[56, -34], [30, -14], [48, 16]], 5);
  },
  pregunta: t => {
    const k = q12(t);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU + .2, r0 = 92 + 6 * Math.sin(k * 9 + i), r1 = r0 + 34;
      stroke([[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a) * r1, Math.sin(a) * r1]], 7, { line: '#ffd23f' });
    }
    shape(ell(0, 0, 72, 72, 24), { fill: '#ffd23f' });
    text('?', 0, 6, { font: '800 100px "Baloo 2"', fill: INK });
  },
  exclamacion: t => {
    shape(ell(0, 0, 72, 72, 24), { fill: '#ff5a4e' });
    text('!', 0, 6, { font: '800 100px "Baloo 2"', fill: '#ffffff', outlineW: 8 });
  },
  flecha: (t, { dir = 'arriba' }) => {
    const s = dir === 'abajo' ? -1 : 1, c = s > 0 ? '#3ccf6e' : '#ff5a4e', d = 8 * Math.sin(q12(t) * 8);
    shape([[0, -90 * s - d * s], [70, -20 * s - d * s], [28, -20 * s - d * s], [28, 80 * s - d * s], [-28, 80 * s - d * s], [-28, -20 * s - d * s], [-70, -20 * s - d * s]], { fill: c });
  },
  corazon: t => {
    const s = 1 + .1 * Math.max(0, Math.sin(q12(t) * TAU * 1.3)) ** 6;
    scale(s);
    shape(spline([[0, 70], [-80, 0], [-78, -50], [-40, -70], [0, -36], [40, -70], [78, -50], [80, 0]]), { fill: '#e8453c' });
  },
  bombilla: t => {
    const on = Math.floor(q12(t) * 3) % 4 !== 0;
    if (on) for (let i = 0; i < 7; i++) { const a = -Math.PI + i / 6 * Math.PI; stroke([[Math.cos(a) * 96, Math.sin(a) * 96 - 20], [Math.cos(a) * 128, Math.sin(a) * 128 - 20]], 7, { line: '#ffd23f' }); }
    shape(spline([[-60, -20], [-56, -76], [0, -100], [56, -76], [60, -20], [30, 30], [-30, 30]]), { fill: on ? '#ffe680' : '#f4efd8' });
    shape(rr(-32, 30, 64, 46, 10), { fill: '#9aa3ad' });
  },
  candado: t => {
    stroke([[-44, -10], [-44, -60], [-20, -90], [20, -90], [44, -60], [44, -10]], 22, { line: INK });
    stroke([[-44, -10], [-44, -60], [-20, -90], [20, -90], [44, -60], [44, -10]], 10, { line: '#c9ced6' });
    shape(rr(-76, -16, 152, 110, 18), { fill: '#ffb020' });
    shape(ell(0, 30, 14, 18, 12), { fill: INK });
  },
  billete: t => {
    push(); rotate(-.08 + .04 * Math.sin(q12(t) * 4));
    shape(rr(-110, -56, 220, 112, 12), { fill: '#7ed38b' });
    shape(ell(0, 0, 34, 34, 18), { fill: '#bdf0c4' });
    text('$', 0, 4, { font: '800 52px "Baloo 2"', fill: '#1f6b34' });
    pop();
  },
  tv: (t, { signo = '' }) => {
    shape(rr(-110, -80, 220, 160, 20), { fill: '#3b3a48' });
    shape(rr(-90, -62, 180, 124, 14), { fill: '#2a3b36' });
    for (let i = 0; i < 28; i++) { const h = hash(i + Math.floor(q12(t) * 12) * 31); fillOnly(rect(-84 + hash(i * 7 + h) * 160, -56 + h * 110, 14, 5), `rgba(230,240,235,${.25 + h * .5})`, { boil: 0 }); }
    if (signo) text(signo, 0, 4, { font: '400 80px VT323', fill: '#e9fbff' });
  },
};

function burbuja(t, o, dibujar) {
  const c = o.cola ?? 1;
  shape(ell(26 * c, 150, 14, 14, 12), { fill: '#fffdf6', lw: 5 });
  shape(ell(52 * c, 112, 22, 20, 14), { fill: '#fffdf6', lw: 5 });
  shape(spline([[-120, 0], [-104, -70], [-30, -100], [50, -96], [118, -56], [120, 20], [60, 76], [-40, 78], [-104, 50]]), { fill: '#fffdf6' });
  const d = o.dentro || 'pregunta';
  if (DIBUJO[d]) { push(); scale(.62); DIBUJO[d](t, o); pop(); }
  else text(String(d), 0, 0, { font: '400 64px VT323', fill: INK });
}

// Dibuja el ícono `tipo` en (x, y) desde el segundo t0 (pop de 0,25 s a 12 fps) hasta t1 (opcional).
export function icono(tipo, x, y, t, t0 = 0, o = {}) {
  if (t < t0 || (o.t1 != null && t >= o.t1)) return;
  const u = seg(q12(t), t0, t0 + .25), s = (o.s ?? 1) * (u < 1 ? back(u, 2.6) : 1);
  push(); translate(x, y + 6 * Math.sin(q12(t) * 3 + x)); scale(s);
  if (tipo === 'burbuja') burbuja(t, o); else (DIBUJO[tipo] || DIBUJO.pregunta)(t, o);
  pop();
}
