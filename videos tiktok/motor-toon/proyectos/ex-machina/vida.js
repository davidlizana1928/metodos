// vida.js — elementos que se mueven siempre (ESTILO §0, ref07). Solo entran si salen del guion (lo que dice la voz, el
// ambiente o el contexto de la escena); nada decorativo. Se usan dentro de las escenas de pelicula.js:
//   import { monitor, flujo, dudas, contador, barra, reloj, luces } from './vida.js';
// Coordenadas del mundo (las de la escena) y t = segundo del video. Mismo trazo toon: tinta gruesa y colores planos.
import { seg, ss, hash, TAU } from '/core/lib.js';
import { INK, shape, fillOnly, stroke, ell, rr, rect, dot, text } from './toon.js';

const q12 = t => Math.floor(t * 12 + 1e-6) / 12;   // a 12 fps, como los personajes

// Pantalla viva: marco + contenido que no para. tipo: 'onda' (latido que corre), 'barras', 'lineas' (texto que sube)
// o 'signo' (un signo que late, p. ej. '?', '!', '0%').
export function monitor(x, y, w, h, t, { tipo = 'onda', col = '#5dff9a', fondo = '#0f2a22', marco = '#d9d4c7', signo = '?' } = {}) {
  shape(rr(x - 16, y - 16, w + 32, h + 32, 18), { fill: marco });
  shape(rect(x, y, w, h), { fill: fondo, lw: 4, boil: .3 });
  const T = q12(t);
  if (tipo === 'onda') {
    const pts = [];
    for (let i = 0; i <= 48; i++) {
      const u = i / 48, f = ((u - T * .45) % .5 + .5) % .5, pico = f > .2 && f < .26 ? Math.sin((f - .2) / .06 * Math.PI) : 0;
      pts.push([x + 12 + u * (w - 24), y + h * .55 - pico * h * .38 + Math.sin(u * 30 + T * 9) * h * .02]);
    }
    stroke(pts, 4, { line: col, boil: 0 });
  } else if (tipo === 'barras') {
    const n = 6, bw = (w - 24) / n;
    for (let i = 0; i < n; i++) { const v = .25 + .7 * Math.abs(Math.sin(T * 3.1 + i * 1.7) * hash(i + 3)); fillOnly(rect(x + 12 + i * bw + 4, y + h - 10 - v * (h - 20), bw - 8, v * (h - 20)), col, { boil: 0 }); }
  } else if (tipo === 'lineas') {
    const lh = h / 7, off = (T * 18) % lh;
    for (let i = -1; i < 8; i++) { const yy = y + 8 + i * lh - off; if (yy < y + 4 || yy > y + h - 12) continue; fillOnly(rect(x + 14, yy, (w - 28) * (.35 + .6 * hash(i + Math.floor(T * 18 / lh) * 7)), lh * .38), col, { boil: 0, alpha: .85 }); }
  } else {
    const s = 1 + .12 * Math.sin(T * TAU * 1.2);
    text(signo, x + w / 2, y + h / 2, { font: `400 ${Math.round(h * .6 * s)}px VT323`, fill: col });
  }
  fillOnly(rect(x, y + ((T * .5) % 1) * (h - 14), w, 14), 'rgba(255,255,255,.10)', { boil: 0 });   // barrido de la pantalla
}

// Flujo por un tubo o manguera: partículas que avanzan por la línea (puntos de inicio a fin) y nunca se detienen.
export function flujo(puntos, t, { col = '#5dff9a', tubo = '#3b4450', ancho = 16, n = 12, vel = .35, r = 7 } = {}) {
  if (tubo) { stroke(puntos, ancho + 8, { line: INK }); stroke(puntos, ancho, { line: tubo, boil: .4 }); }
  const L = [0]; for (let i = 1; i < puntos.length; i++) L.push(L[i - 1] + Math.hypot(puntos[i][0] - puntos[i - 1][0], puntos[i][1] - puntos[i - 1][1]));
  const tot = L[L.length - 1];
  for (let k = 0; k < n; k++) {
    const d = ((k / n + t * vel) % 1) * tot; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
    const u = (d - L[i - 1]) / (L[i] - L[i - 1] || 1), a = puntos[i - 1], b = puntos[i];
    dot(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, r * (.7 + .3 * hash(k)), col);
  }
}

// Dudas sobre personajes secundarios que conversan: un globito con '?', '!' o '…' que sube, se va y vuelve.
// cabezas = [[x, y], ...] (punto sobre la cabeza de cada uno)
export function dudas(cabezas, t, { sig = '?', col = '#ffd23f', ciclo = 1.6 } = {}) {
  cabezas.forEach(([x, y], k) => {
    const f = ((t / ciclo + hash(k + 11)) % 1), a = ss(seg(f, 0, .15)) * (1 - ss(seg(f, .75, 1)));
    if (a <= 0) return;
    const yy = y - 30 - f * 50;
    shape(ell(x, yy, 30, 30, 16), { fill: '#fffdf6', lw: 5, alpha: a });
    text(sig, x, yy + 2, { font: '800 40px "Baloo 2"', fill: col, outlineW: 6 });
  });
}

// Contador que corre de v0 a v1 entre t0 y t1 (miles con punto), en una pantalla. Al llegar, parpadea una vez.
export function contador(x, y, t, t0, t1, v0, v1, { col = '#ff4d4d', fondo = '#141018', tam = 90, ancho = 420 } = {}) {
  const v = Math.round(v0 + (v1 - v0) * ss(seg(q12(t), t0, t1)));
  shape(rr(x - ancho / 2, y - tam * .7, ancho, tam * 1.4, 18), { fill: fondo });
  const fin = t > t1 && t < t1 + .4 && Math.floor(t * 10) % 2 === 0;
  text(v.toLocaleString('es-CL'), x, y, { font: `400 ${tam}px VT323`, fill: fin ? '#ffffff' : col });
}

// Barra que se llena o se vacía (p0 → p1, de 0 a 1) entre t0 y t1, con etiqueta y porcentaje.
export function barra(x, y, w, h, t, t0, t1, p0, p1, { col = '#ffb020', fondo = '#1d1a24', etiqueta = '' } = {}) {
  const p = p0 + (p1 - p0) * ss(seg(q12(t), t0, t1));
  shape(rr(x, y, w, h, 12), { fill: fondo });
  if (p > .005) fillOnly(rect(x + 8, y + h - 8 - (h - 16) * p, w - 16, (h - 16) * p), col, { boil: 0 });
  if (etiqueta) text(etiqueta, x + w / 2, y - 26, { font: '400 40px VT323', fill: '#ffffff', outlineW: 6 });
  text(`${Math.round(p * 100)}%`, x + w + 60, y + h / 2, { font: '400 52px VT323', fill: '#ffffff', outlineW: 6 });
}

// Reloj de pared: el segundero salta cada segundo.
export function reloj(x, y, r, t, { cara = '#fbf7ef' } = {}) {
  shape(ell(x, y, r, r, 24), { fill: cara, lw: 6 });
  const s = Math.floor(t) / 60 * TAU, m = t / 600 * TAU;
  stroke([[x, y], [x + Math.sin(m) * r * .55, y - Math.cos(m) * r * .55]], 7, { boil: 0 });
  stroke([[x, y], [x + Math.sin(s) * r * .8, y - Math.cos(s) * r * .8]], 3, { line: '#d23a3a', boil: 0 });
  dot(x, y, 6);
}

// Ventanas de edificio que se encienden y apagan de a poco (ciudad de noche).
export function luces(x, y, cols, filas, t, { paso = 70, tam = 38, on = '#ffd37a', off = '#2b2a45' } = {}) {
  for (let i = 0; i < cols; i++) for (let j = 0; j < filas; j++) {
    const k = i * 31 + j * 7, prendida = hash(k + Math.floor(t * .8 + hash(k) * 5)) > .35;
    fillOnly(rect(x + i * paso, y + j * paso, tam, tam * 1.2), prendida ? on : off, { boil: 0 });
  }
}
