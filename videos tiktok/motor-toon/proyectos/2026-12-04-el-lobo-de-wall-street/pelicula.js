// pelicula.js · EL LOBO DE WALL STREET (2013) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'EL LOBO DE WALL STREET';
export const SUB = '2013';
export const GENERO = 'drama';           // ritmo: un cambio visual cada ~2.8 s
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = { acento: '#F5B700', oscuro: '#1B1B2A', claro: '#F4EBD9' };
export const PORTAL = ['#00E5FF', '#FF2E88', '#7CFF00'];

// —— FICHA DE CONTINUIDAD
const TU     = { piel: '#f2c9a0', pelo: '#5A3E2B', peinado: 'corto', top: '#1F3A5F', pant: '#1F3A5F', zap: '#14141c' };
const JEFE   = { piel: '#e8bf98', pelo: '#9aa0a8', peinado: 'corto', top: '#6B7280', pant: '#6B7280', zap: '#14141c' };
const SOCIO  = { piel: '#e0b58c', pelo: '#3a2418', peinado: 'ondulado', top: '#7A4A2A', pant: '#2b2a33', zap: '#14141c' };
const ESPOSA = { piel: '#f2c9a0', pelo: '#b07a3a', peinado: 'largo', top: '#7FD8A8', falda: '#7FD8A8', pant: '#7FD8A8', chal: '#fff', zap: '#14141c' };
const AGENTE = { piel: '#d9ae88', pelo: '#2a2018', peinado: 'corto', top: '#C8B08A', pant: '#C8B08A', zap: '#14141c', lentes: '#111' };
const ORO = '#F5B700', CLARO = '#F4EBD9', ROJO = '#C0392B';
const q = (t) => window.q(t);
const suelo = (y, col) => fillOnly(rect(-400, y, W + 800, H + 800 - y), col, { boil: 0 });
const corbata = () => {
  shape([[18, -352], [40, -352], [34, -250], [24, -226], [14, -250]], { fill: ROJO });
  stroke([[24, -352], [30, -330]], 4);
};
const vTU = () => corbata();
const reloj = () => shape(ell(70, -190, 14, 14, 10), { fill: ORO });

// objetos recurrentes (idénticos cada vez)
const telefono = (x, y, s = 1) => {
  push(); translate(x, y); scale(s);
  shape(rr(-50, -34, 100, 34, 8), { fill: '#111' });
  shape(rr(-34, -52, 68, 24, 8), { fill: '#222' });
  stroke([[50, -16], [110, -4], [150, -20]], 5, { line: '#888' });
  for (let i = 0; i < 3; i++) dot(-20 + i * 20, -16, 5, '#888');
  pop();
};
const pila = (x, y, n, t) => {                                   // torre dorada
  for (let i = 0; i < n; i++) {
    const w = 190 - (i % 3) * 8, o = ((i * 37) % 24) - 12;
    shape(rr(x - w / 2 + o, y - (i + 1) * 36, w, 36, 8), { fill: i % 2 ? ORO : '#d9a000' });
    stroke([[x - 20 + o, y - (i + 1) * 36 + 18], [x + 20 + o, y - (i + 1) * 36 + 18]], 4, { line: '#7a5a00' });
  }
};
const caja = (x, y, s = 1) => { shape(rect(x - 70 * s, y - 90 * s, 140 * s, 90 * s), { fill: '#A0785A' }); stroke([[x - 70 * s, y - 60 * s], [x + 70 * s, y - 60 * s]], 5); };
const escritorio = (x, y, w = 520) => { shape(rect(x - w / 2, y, w, 40), { fill: '#6b4a2e' }); fillOnly(rect(x - w / 2 + 30, y + 40, 36, 190), '#4a321e', { boil: 0 }); fillOnly(rect(x + w / 2 - 66, y + 40, 36, 190), '#4a321e', { boil: 0 }); };
const monitor = (x, y, w, h, col, fn) => { shape(rr(x, y, w, h, 12), { fill: '#111' }); fillOnly(rect(x + 14, y + 14, w - 28, h - 28), col, { boil: 0 }); if (fn) fn(x + 14, y + 14, w - 28, h - 28); };
const flecha = (x, y, w, h, col, abajo = true) => {
  const pts = abajo ? [[x, y], [x + w * .4, y + h * .4], [x + w * .6, y + h * .25], [x + w, y + h]] : [[x, y + h], [x + w * .4, y + h * .6], [x + w * .6, y + h * .75], [x + w, y]];
  stroke(pts, 14, { line: col });
};

// —— ESCENAS
const oficina = (t, u) => {
  fillOnly(rect(-400, -400, W + 800, 2150), '#1F3A5F', { boil: 0 });
  suelo(1750, '#2F4B7A');
  ventana(120, 520, 360, 460, (x, y, w, h) => { cielo(['#7aa5d6', '#a9c6e6'], y, y + h); for (let i = 0; i < 5; i++) fillOnly(rect(x + i * 70, y + h - 120 - (i * 53 % 90), 56, 200), '#2F4B7A', { boil: 0 }); });
  monitor(640, 520, 300, 200, '#0d1f36', (x, y, w, h) => stroke([[x + 10, y + h - 20], [x + 80, y + h - 70], [x + 150, y + h - 50], [x + 270, y + 30]], 8, { line: '#3ddc84' }));
  escritorio(620, 1280, 640);
  fillOnly(ell(640 + Math.sin(q(t) * .8) * 20, 1190 - (q(t) % 12) * 4, 14, 14, 10), '#9aa0a8', { boil: .2 });   // acción diminuta
  shape(rect(760, 1250, 150, 30), { fill: CLARO }); stroke([[770, 1265], [900, 1265]], 4);                // lista como guía de teléfono
  persona({ t, x: 760, y: 1500, face: -1, ...JEFE, brazos: 'adelante', look: [-.6, .1], boca: { sm: .6 }, sostiene: reloj });
  persona({ t, x: 300, y: 1750, ...TU, brazos: 'abajo', look: [.5, -.1], boca: { sm: .3 }, sudor: u > .5 ? 1 : 0, sostiene: vTU });
};
const crisis = (t, u) => {
  fillOnly(rect(-400, -400, W + 800, 2150), '#2B2B3A', { boil: 0 });
  suelo(1750, '#1c1c28');
  monitor(120, 380, 840, 480, '#101018', (x, y, w, h) => { flecha(x + 80, y + 60, w - 160, h - 160, ROJO); for (let i = 0; i < 4; i++) stroke([[x + 40 + i * 190, y + h - 30], [x + 40 + i * 190, y + h - 70 - (i % 2) * 40]], 6, { line: '#7a2a22' }); });
  rect(0, 0, 0, 0);
  for (let i = 0; i < 3; i++) { escritorio(180 + i * 360, 1330, 300); }
  caja(300, 1330, 1); caja(860, 1330, .8);
  telefono(560, 1330);
  persona({ t, x: 640, y: 1750, ...TU, brazos: 'adelante', look: [-.3, .3], boca: { o: .3 }, ceja: -1, temblor: u > .6 ? 2 : 0, sostiene: () => { vTU(); caja(40, -200, 1.1); } });
};
const reaccion_tu = (t, u) => { crisis(t, u); };
const sotano = (t, u) => {
  fillOnly(rect(-400, -400, W + 800, 2150), '#3B2F2F', { boil: 0 });
  suelo(1750, '#2a2020');
  ventana(380, 300, 320, 200, (x, y, w, h) => cielo(['#7aa5d6', '#d9c58a'], y, y + h), '#6a4a30');
  for (let i = 0; i < 5; i++) { telefono(130 + i * 200, 1330 + (i % 2) * 6, .9); }
  shape(rect(40, 1330, 1000, 36), { fill: '#6b4a2e' });
  pila(900, 1330, 3 + Math.floor(u * 8), t);
  persona({ t, x: 380, y: 1750, ...SOCIO, brazos: 'arriba', look: [.4, -.2], boca: { sm: .9 }, ceja: .8, sostiene: () => shape(ell(60, -190, 10, 18, 8), { fill: CLARO }) });
  persona({ t, x: 640, y: 1750, ...TU, brazos: 'adelante', look: [.2, -.3], boca: { sm: .4 }, sostiene: vTU });
};
const socio_cerca = (t, u) => { sotano(t, u); };
const lujo = (t, u) => {
  fillOnly(rect(-400, -400, W + 800, 2150), '#1B1B2A', { boil: 0 });
  suelo(1750, '#7A4A2A');
  for (let i = 0; i < 7; i++) { const c = i % 2 ? ORO : '#FF2E88'; dot(100 + i * 150 + Math.sin(q(t) + i) * 14, 300 + ((i * 97) % 300) + (q(t) * 10 % 40), 16 + i % 3 * 6, c); }
  fillOnly(spline([[0, 1750], [100, 1100], [260, 1100], [340, 1750]]), '#2a2a40', { boil: 0 });
  pila(180, 1750, 9 + Math.floor(u * 4), t);
  ventana(700, 420, 300, 380, (x, y, w, h) => { fillOnly(rect(x, y, w, h), '#101020', { boil: 0 }); }, '#F5B700');
  persona({ t, x: 800, y: 1750, ...AGENTE, brazos: 'cruzados', look: [-.8, 0], boca: { sm: 0 }, sostiene: () => shape(rr(60, -120, 70, 50, 6), { fill: '#111' }) });
  persona({ t, x: 540, y: 1750, ...TU, brazos: 'arriba', look: [.1, -.1], boca: { sm: .8 }, sostiene: vTU });
};
const esposa = (t, u) => {
  lujo(t, u);
  persona({ t, x: 330, y: 1750, ...ESPOSA, brazos: 'cruzados', look: [.6, 0], boca: { sm: -.3 }, ceja: .9 });
};
const agente = (t, u) => {
  fillOnly(rect(-400, -400, W + 800, 2150), '#1B1B2A', { boil: 0 });
  ventana(260, 380, 560, 700, (x, y, w, h) => { fillOnly(rect(x, y, w, h), '#101020', { boil: 0 }); }, '#F5B700');
  persona({ t, x: 540, y: 1750, ...AGENTE, brazos: 'abajo', look: [Math.sin(q(t) * .5) * .6, .2], boca: { sm: 0 }, ceja: -.4 });
};

export const ESCENAS = { oficina, crisis, reaccion_tu, sotano, socio_cerca, lujo, esposa, agente };

// —— PLANOS
export const PLANOS = [
  { frase: 3,  escena: 'oficina',     cam: [540, 1200, 1.0, 1.12], tag: ['WALL STREET · 1987', 'vender, vender, vender'], musica: 'tema' },
  { frase: 4,  escena: 'oficina',     cam: [700, 1300, 1.9, 2.2],  musica: 'tension' },
  { frase: 5,  escena: 'crisis',      cam: [540, 1100, 1.0, 1.12], wipe: true, tag: ['LUNES NEGRO', 'todo se derrumba'], musica: 'panico', temblor: 2 },
  { frase: 6,  escena: 'reaccion_tu', cam: [666, 1280, 2.2, 2.6],  musica: 'panico' },
  { frase: 7,  escena: 'sotano',      cam: [540, 1300, 1.0, 1.12], wipe: true, tag: ['LONG ISLAND · 1989', 'tu propia corredora'], musica: 'tension' },
  { frase: 8,  escena: 'socio_cerca', cam: [406, 1280, 2.1, 2.4],  musica: 'tension' },
  { frase: 9,  escena: 'sotano',      cam: [640, 1300, 1.4, 1.2],  musica: 'tension' },
  { frase: 10, escena: 'sotano',      cam: [400, 1330, 2.2, 2.6],  musica: 'tension', temblor: 3 },
  { frase: 11, escena: 'sotano',      cam: [800, 1100, 1.5, 1.8],  musica: 'tension' },
  { frase: 12, escena: 'lujo',        cam: [540, 1300, 1.0, 1.12], wipe: true, tag: ['NUEVA YORK · 1993', 'diez, luego cien'], musica: 'tension' },
  { frase: 13, escena: 'lujo',        cam: [220, 1300, 1.8, 2.0],  musica: 'tension' },
  { frase: 14, escena: 'lujo',        cam: [566, 1250, 2.2, 2.5],  musica: 'tension' },
  { frase: 15, escena: 'esposa',      cam: [540, 1300, 1.0, 1.15], musica: 'tension' },
  { frase: 16, escena: 'lujo',        cam: [566, 1280, 1.8, 2.1],  musica: 'tension', temblor: 2 },
  { frase: 17, escena: 'lujo',        cam: [826, 1250, 1.9, 2.2],  musica: 'tension' },
  { frase: 18, escena: 'agente',      cam: [566, 1250, 1.3, 2.4],  tag: ['AGENTE', 'investigador de números'], musica: 'silencio', temblor: 4, sfx: [['golpe', 1.4]] }
];
