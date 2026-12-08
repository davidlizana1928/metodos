// pelicula.js · ZOOTOPIA (2016) · animales antropomorfos originales (orejas, hocico y cola con primitivas de toon.js)
import { W, H, INK, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, noodle, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'ZOOTOPIA';
export const SUB = '2016';
export const GENERO = 'animacion';
export const PALETA = { acento: '#F28C28', oscuro: '#16324F', claro: '#F4EBD9' };
export const PORTAL = ['#2BB673', '#F5D547', '#E0457B'];

const CREMA = '#F4EBD9', NARANJA = '#F28C28', OLIVA = '#4E6B3A', NOCHE = '#16324F';
const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const suelo = (y, c) => fillOnly(rect(-400, y, W + 800, 1200), c, { boil: 0 });

// —— ANIMALES: persona() + orejas, hocico, cola y ropa, dibujados en el gancho `sostiene` (espacio del cuerpo; cabeza en (26,-480))
const enCabeza = fn => { push(); translate(26, -480); fn(); pop(); };
const orejaLarga = (x, ang, col, tip, int = '#e8a5a0') => {
  push(); translate(x, -100); rotate(ang);
  shape(spline([[-26, 0], [-34, -120], [-20, -250], [2, -292], [24, -240], [34, -120], [28, 0]]), { fill: col, shade: () => { fillOnly(ell(0, -130, 12, 100, 18), int, { boil: .3 }); fillOnly(rect(-60, -310, 120, 70), tip, { boil: .3 }); } });
  pop();
};
const orejaPunta = (x, ang, col, tip) => {
  push(); translate(x, -96); rotate(ang);
  shape([[-34, 6], [-10, -140], [44, 6]], { fill: col, shade: () => { fillOnly([[-14, -10], [-2, -90], [22, -10]], '#3a3040', { boil: .3 }); fillOnly(rect(-60, -160, 120, 70), tip, { boil: .3 }); } });
  pop();
};
const orejaRedonda = (x, y, r, col) => { shape(ell(x, y, r, r, 18), { fill: col }); fillOnly(ell(x, y, r * .5, r * .5, 14), '#d8a8a0', { boil: .3 }); };
const gorra = (col, tipo = 'gorra') => {
  if (tipo === 'sombrero') { shape(spline([[-100, -84], [-60, -96], [-40, -170], [60, -170], [84, -96], [130, -84], [60, -62], [-60, -62]]), { fill: col }); stroke([[-70, -98], [84, -98]], 10, { line: '#2a2030' }); }
  else { shape(spline([[-92, -76], [-70, -150], [10, -176], [86, -140], [100, -80], [40, -90], [-40, -90]]), { fill: col }); shape(spline([[40, -92], [150, -86], [140, -66], [50, -70]]), { fill: '#1b1422' }); }
};
const bigote = () => { for (const k of [-1, 1]) { stroke([[110, 16 + k * 6], [170, 8 + k * 26]], 4); } };
function animal(kind, P, extra) {
  return {
    ...P, sostiene: (x, y) => {
      const e = P.ext || {};
      // cola (detrás del cuerpo)
      if (kind === 'coneja') shape(ell(-92, -210, 30, 30, 14), { fill: CREMA });
      if (kind === 'zorro') shape(spline([[-70, -200], [-150, -230], [-200, -330], [-130, -320], [-60, -270]]), { fill: '#9AA3AD', shade: () => fillOnly(rect(-260, -380, 150, 90), '#ffffff', { boil: .3 }) });
      if (kind === 'bufalo') stroke([[-70, -210], [-110, -150], [-100, -90]], 10);
      if (kind === 'perezoso') shape(ell(-84, -200, 22, 18, 12), { fill: '#7a6a58' });
      if (kind === 'felino') stroke([[-70, -200], [-150, -250], [-190, -340], [-150, -370]], 16, { line: INK });
      // pecho / ropa
      if (kind === 'coneja' && e.uniforme) {
        shape(spline([[-58, -352], [-8, -356], [-6, -176], [-62, -170]]), { fill: NARANJA }); shape(spline([[8, -356], [62, -350], [68, -170], [6, -176]]), { fill: NARANJA });
        shape([[30, -290], [58, -290], [58, -250], [44, -232], [30, -250]], { fill: '#E0B13A' });   // placa simple sin letras
      }
      if (kind === 'coneja' && !e.uniforme) { fillOnly(ell(14, -300, 36, 40, 14), CREMA, { boil: .3 }); stroke([[-40, -330], [-30, -250]], 8); stroke([[60, -330], [50, -250]], 8); }
      if (kind === 'zorro') { shape(spline([[-58, -352], [-8, -352], [-6, -176], [-62, -170]]), { fill: '#E0B13A' }); shape(spline([[8, -352], [62, -348], [68, -170], [6, -176]]), { fill: '#E0B13A' }); }
      if (kind === 'felino') { for (const [px, py] of [[-30, -300], [20, -240], [50, -320], [-40, -220]]) dot(px, py, 9, '#8a5a1a'); }
      // cabeza
      enCabeza(() => {
        if (kind === 'coneja') { const c = e.caidas ? 1.25 : 0; orejaLarga(-30, -.22 - c * .9, '#B9875A', '#5A3B22'); orejaLarga(34, .18 + c * 1.0, '#B9875A', '#5A3B22'); shape(ell(118, 12, 36, 28, 16), { fill: CREMA }); dot(146, 2, 8, '#6a3a30'); if (e.gorra) gorra(OLIVA); }
        if (kind === 'zorro') { orejaPunta(-34, -.15, '#9AA3AD', '#3a3040'); orejaPunta(38, .15, '#9AA3AD', '#3a3040'); shape([[84, -14], [96, 50], [196, 22]], { fill: CREMA }); dot(196, 20, 10, '#1b1422'); gorra('#5B3A7A', 'sombrero'); }
        if (kind === 'bufalo') { for (const k of [-1, 1]) { shape(noodle([-20 + (k > 0 ? 60 : 0), -104], [-90 + (k > 0 ? 150 : 0), -190], -50 * k, 34, 12), { fill: '#e8e0c8' }); } orejaRedonda(-86, -40, 28, '#4A3424'); shape(ell(116, 24, 46, 34, 16), { fill: '#6a4a38' }); dot(130, 14, 7, '#1b1422'); stroke([[10, -80], [84, -60]], 14, { line: '#2a1a10' }); }
        if (kind === 'perezoso') { orejaRedonda(-70, -96, 22, '#8a7a68'); orejaRedonda(70, -96, 22, '#8a7a68'); shape(ell(116, 14, 28, 22, 14), { fill: '#d8c8a8' }); dot(134, 8, 7, '#1b1422'); }
        if (kind === 'felino') { orejaRedonda(-40, -110, 30, '#C99A3E'); orejaRedonda(60, -112, 30, '#C99A3E'); shape(ell(118, 18, 38, 28, 16), { fill: '#e8c88a' }); dot(142, 8, 8, '#6a3a30'); bigote(); for (const [px, py] of [[10, -80], [60, -60], [-30, -30]]) dot(px, py, 8, '#8a5a1a'); gorra('#1b1b22'); }
      });
      extra && extra(x, y);
    }
  };
}
// —— FICHA DE CONTINUIDAD
const CONEJA = { piel: '#B9875A', pelo: '#B9875A', peinado: 'corto', top: '#D9A441', pant: '#D9A441', zap: '#5A3B22', lid: .1 };
const POLI = { ...CONEJA, top: OLIVA, pant: OLIVA, zap: '#2a2a22', ext: { uniforme: 1, gorra: 1 } };
const ZORRO = { piel: '#9AA3AD', pelo: '#9AA3AD', peinado: 'corto', top: '#5B3A7A', pant: '#4a4560', zap: '#2a2228', lid: .3 };
const BUFALO = { piel: '#4A3424', pelo: '#4A3424', peinado: 'calvo', top: '#1F4E5F', pant: '#1F4E5F', zap: '#15151a', lid: .35 };
const PEREZ = { piel: '#a8977e', pelo: '#a8977e', peinado: 'calvo', top: '#8FC4E8', pant: '#6a6a74', zap: '#3a2a20', lid: .6 };
const FELINO = { piel: '#C99A3E', pelo: '#C99A3E', peinado: 'corto', top: '#1b1b22', pant: '#1b1b22', zap: '#0a0a10', lid: .1 };
const cx = (P, o = {}) => animal('coneja', { ...P, ...o });
const coneja = (t, o) => persona({ t, ...animal('coneja', o.P ?? CONEJA, o.extra), ...o, P: undefined, extra: undefined });
const bicho = (kind, base, t, o) => persona({ t, ...animal(kind, base), ...o, sostiene: animal(kind, { ...base, ext: o.ext || base.ext }).sostiene });

// —— objetos recurrentes
const lapiz = (x, y, s = 1, rot = -.6) => { push(); translate(x, y); rotate(rot); scale(s); shape([[-12, -90], [12, -90], [18, 60], [0, 100], [-18, 60]], { fill: NARANJA, shade: () => fillOnly(rect(0, -100, 30, 220), '#c26a14', { boil: .3 }) }); shape(spline([[-6, -90], [-40, -150], [-10, -130]]), { fill: '#3E9B4F' }); shape(spline([[6, -90], [40, -150], [12, -130]]), { fill: '#3E9B4F' }); pop(); };
const relojArena = (x, y, s = 1, t = 0) => { push(); translate(x, y); scale(s);
  shape(rr(-110, -420, 220, 36, 10), { fill: '#5a3a22' }); shape(rr(-110, -36, 220, 36, 10), { fill: '#5a3a22' });
  shape([[-90, -384], [90, -384], [10, -220], [90, -36], [-90, -36], [-10, -220]], { fill: '#cfeefa', shade: () => { fillOnly(rect(-100, -150 - 40 * Math.sin(t), 200, 140), NARANJA, { boil: .3 }); fillOnly(rect(-100, -384, 200, 70), NARANJA, { boil: .3 }); } });
  stroke([[0, -220], [0, -90]], 5, { line: NARANJA }); pop(); };
const placa = (x, y, s = 1) => { push(); translate(x, y); scale(s); shape([[-50, -60], [50, -60], [50, 10], [0, 70], [-50, 10]], { fill: '#E0B13A', shade: () => fillOnly(rect(0, -70, 60, 150), '#b88a1a', { boil: .3 }) }); shape(ell(0, -10, 16, 16, 12), { fill: '#f5e08a' }); pop(); };
const edificios = (y, cols, t = 0, n = 9, h0 = 500) => { for (let i = 0; i < n; i++) { const bw = 150 + (i * 53) % 90, bh = h0 + (i * 137) % 360, bx = -120 + i * 150; shape(rect(bx, y - bh, bw, bh), { fill: cols[i % cols.length] }); for (let k = 0; k < 5; k++) for (let j = 0; j < 2; j++) fillOnly(rect(bx + 24 + j * 62, y - bh + 40 + k * 70, 34, 38), 'rgba(255,240,180,.8)', { boil: 0 }); } };
const nube = (x, y, s = 1) => { shape(spline([[x - 120 * s, y], [x - 80 * s, y - 50 * s], [x, y - 70 * s], [x + 80 * s, y - 40 * s], [x + 130 * s, y], [x, y + 20 * s]]), { fill: '#ffffff' }); };
const zanahoria = (x, y, s = 1) => { shape([[x - 22 * s, y - 50 * s], [x + 22 * s, y - 50 * s], [x, y + 20 * s]], { fill: NARANJA }); shape(spline([[x - 10 * s, y - 50 * s], [x - 20 * s, y - 110 * s], [x, y - 70 * s]]), { fill: '#3E9B4F' }); shape(spline([[x + 10 * s, y - 50 * s], [x + 22 * s, y - 110 * s], [x, y - 70 * s]]), { fill: '#3E9B4F' }); };
const siluetaBicho = (x, y, s, col, cuernos) => { push(); translate(x, y); scale(s); shape(spline([[-60, 0], [-70, -200], [-40, -300], [0, -330], [50, -300], [70, -200], [60, 0]]), { fill: col }); if (cuernos) { stroke([[-30, -320], [-70, -380]], 14, { line: col }); stroke([[30, -320], [70, -380]], 14, { line: col }); } pop(); };

// —— ESCENAS
const granja = (t, u, { burbuja = false, caidas = false } = {}) => {
  cielo(['#9fd8ef', '#bfe6f5', '#dff3fa'], -400, 1100); nube(260 + (t * 14) % 80, 300, 1.3); nube(800 - (t * 10) % 60, 480, 1);
  shape(spline([[-300, 1200], [200, 1020], [700, 1100], [1300, 1000], [1300, 1400], [-300, 1400]]), { fill: '#7fb55a' });
  suelo(1380, '#8a5a32'); for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) zanahoria(-60 + i * 140 + (r % 2) * 70, 1470 + r * 90, .55);
  shape(rr(700, 1560, 300, 170, 14), { fill: '#a0703c' }); for (let i = 0; i < 4; i++) zanahoria(740 + i * 70, 1580, .7);
  coneja(t, { x: 380, y: 1760, s: .95, P: caidas ? { ...CONEJA, ext: { caidas: true } } : CONEJA, look: [.8, -.1], brazos: 'abajo', boca: { sm: caidas ? -.4 : .2 }, ceja: caidas ? -.2 : .2 });
  if (burbuja) { dot(520, 760, 14, '#fff'); dot(580, 640, 22, '#fff'); shape(spline([[330, 330], [500, 240], [760, 250], [940, 340], [960, 520], [820, 600], [520, 600], [340, 500]]), { fill: '#fff' });
    siluetaBicho(470, 570, .75, '#4A3424', true); siluetaBicho(640, 570, .85, '#6a6a74', false); siluetaBicho(790, 570, 1, '#8a8a92', false); siluetaBicho(890, 570, .28, '#B9875A', false); }
};
const academia = (t, u) => {
  cielo(['#7fc8ee', '#a5daf3', '#cdebf8'], -400, 1250); suelo(1250, '#c9a063');
  fillOnly(ell(300, 1580, 300, 70, 24), '#6a4428', { boil: 0 }); fillOnly(ell(800, 1650, 220, 50, 24), '#6a4428', { boil: 0 });
  shape(rr(560, 1250, 120, 420, 10), { fill: '#9b6a3a', shade: () => { for (let k = 0; k < 4; k++) fillOnly(rect(560, 1300 + k * 100, 120, 14), '#6a4428', { boil: 0 }); } });
  const salto = u > .45 ? Math.sin(Math.min(1, (u - .45) / .4) * Math.PI) * 340 : 0, caida = u < .45;
  coneja(t, { x: 300 + (u > .45 ? Math.min(1, (u - .45) / .4) * 380 : 0), y: 1740 - salto, s: .95, P: { ...CONEJA, top: '#4a6a8a', pant: '#4a6a8a' }, brazos: u > .45 ? 'arriba' : 'abajo', pose: 'pie', look: [.7, 0], boca: { o: .4 }, ceja: -.5, temblor: caida ? 4 : 0, inclina: caida ? .3 : 0 });
  if (u > .8) { shape(ell(900, 1000, 70, 70, 20), { fill: '#E0B13A' }); stroke([[880, 930], [860, 860]], 18, { line: '#c0392b' }); stroke([[920, 930], [940, 860]], 18, { line: '#c0392b' }); }
};
const tren = (t, u) => {
  fondo('#3a4a5a'); const vx = 80, vy = 360, vw = 920, vh = 760;
  ventana(vx, vy, vw, vh, (x, y, w, h) => { const off = (t * 120) % 300; cielo(['#bfe6f5', '#d8f0f8'], y, y + h * .6);
    fillOnly(rect(x, y + h * .5, w / 3, h), '#dff1fa', { boil: 0 }); fillOnly(rect(x + w / 3, y + h * .5, w / 3, h), '#e8c98a', { boil: 0 }); fillOnly(rect(x + 2 * w / 3, y + h * .5, w / 3, h), '#3E9B4F', { boil: 0 });
    for (let i = 0; i < 6; i++) edificios(y + h * .85, ['#6a7a9a', '#4a5a7a', '#8a9ab0'], 0, 1, 200); for (let i = 0; i < 12; i++) dot(x + ((i * 97 + off * 3) % w), y + h * .7 + (i % 3) * 30, 6, '#fff'); });
  suelo(1250, '#5a3a2a'); shape(rr(0, 1180, 1080, 120, 10), { fill: '#7a4a2a' });
  coneja(t, { x: 540, y: 1800, s: 1.1, look: [.9, -.2], brazos: 'arriba', boca: { o: .5 }, ceja: .8 });
};
const ciudad = (t, u) => {
  cielo(['#9fd8ef', '#bfe6f5', '#dff3fa'], -400, 1000);
  fillOnly(rect(-400, 700, 460, 700), '#cfeaf5', { boil: 0 }); fillOnly(rect(60, 700, 480, 700), '#e8c98a', { boil: 0 }); fillOnly(rect(540, 700, 560, 700), '#3E9B4F', { boil: 0 });
  edificios(1250, ['#4a6a8a', '#6a8aaa', '#3a5a7a'], t, 9, 600); suelo(1250, '#7a8088');
  stroke([[300, 1250], [300, 880], [330, 780]], 22, { line: '#E0B13A' }); shape(ell(350, 760, 46, 30, 14), { fill: '#E0B13A' });   // jirafa
  push(); translate(700, 1270); shape(ell(0, -30, 26, 20, 12), { fill: '#9a9aa8' }); shape(ell(-18, -50, 12, 12, 10), { fill: '#9a9aa8' }); pop();   // ratón diminuto
  shape(rr(480, 1180, 80, 90, 10), { fill: '#fff' }); stroke([[560, 1200], [590, 1210]], 6);   // taza
  coneja(t, { x: 180, y: 1800, s: 1.0, P: POLI, look: [.6, -.3], brazos: 'abajo', boca: { o: .4 }, ceja: .8 });
};
const comisaria = (t, u, { poster = false, reloj = false, placaP = false } = {}) => {
  fondo('#cfd6dc'); suelo(1350, '#6a7580'); fillOnly(rect(-400, 1330, W + 800, 30), '#1F4E5F', { boil: 0 });
  ventana(120, 300, 300, 400);
  if (poster) { shape(rect(640, 330, 320, 460), { fill: '#f1e4c0' }); text('SE BUSCA', 800, 400, { font: '800 52px "Baloo 2"' }); siluetaBicho(800, 740, .9, '#6a7a58', false); }
  shape(rr(520, 1180, 520, 300, 14), { fill: '#7a5a3a' });   // escritorio altísimo
  bicho('bufalo', BUFALO, t, { x: 780, y: 1180, s: 1.15, face: -1, look: [-1, .3], brazos: 'adelante', boca: { o: .15 + .15 * Math.abs(Math.sin(window.q(t) * 5)), sm: -.4 }, ceja: -.9 });
  shape(rr(520, 1180, 520, 60, 14), { fill: '#9a7a52' });
  coneja(t, { x: 220, y: 1800, s: .8, P: POLI, look: [.8, -.4], brazos: reloj || poster ? 'arriba' : 'abajo', boca: { sm: .2 }, ceja: .3 });
  if (reloj) relojArena(850, 1700, .9, t * 2);
  if (placaP) placa(280, 1500, .9);
};
const calle = (t, u, { zorro = false, parqui = false, orejasRojas = false } = {}) => {
  cielo(['#9fd8ef', '#bfe6f5', '#dff3fa'], -400, 1250); edificios(1250, ['#c98a4a', '#b8683a', '#a8b0b8'], t, 9, 600); suelo(1250, '#7a8088'); suelo(1520, '#5a5f66');
  for (let i = 0; i < 6; i++) fillOnly(rect(-100 + i * 220, 1700, 120, 18), '#f4ebd9', { boil: 0 });
  if (parqui) { shape(rr(780, 1100, 90, 360, 10), { fill: '#6a7a88' }); shape(rr(760, 1020, 130, 120, 20), { fill: '#3E9B4F' }); text('P', 825, 1082, { font: '800 60px "Baloo 2"', fill: '#fff' }); }
  if (zorro) bicho('zorro', ZORRO, t, { x: 720, y: 1800, s: .95, face: -1, look: [-.8, 0], brazos: Math.sin(t * 6) > 0 ? 'adelante' : 'abajo', boca: { sm: .9, skew: .5 }, ceja: .3, blink: Math.sin(t * 3) > .9 });
  coneja(t, { x: 260, y: 1800, s: .9, P: POLI, look: [.6, -.1], brazos: 'abajo', boca: { sm: orejasRojas ? -.4 : .2 }, ceja: orejasRojas ? -.4 : .1 });
  if (orejasRojas) { shape(ell(280, 1300, 24, 80, 12), { fill: '#e0453b' }); }
};
const reaccionZorro = (t, u) => { calle(t, u, { zorro: true }); };
const banca = (t, u) => {
  cielo(['#cfeaf5', '#e4f3f8'], -400, 1250); suelo(1250, '#7ab05a'); suelo(1560, '#a89a82');
  shape(rr(300, 1470, 480, 40, 10), { fill: '#8a5a3a' }); shape(rr(300, 1330, 480, 40, 10), { fill: '#8a5a3a' });
  bicho('zorro', ZORRO, t, { x: 620, y: 1800, s: .95, face: -1, look: [-.5, .2], brazos: 'cruzados', boca: { sm: -.6, o: .1 }, ceja: -.5, sudor: 1 + Math.sin(t * 2) * .4 });
  coneja(t, { x: 240, y: 1800, s: .9, P: POLI, look: [.9, 0], brazos: 'adelante', boca: { sm: .9, o: .2 }, ceja: -.2, extra: null });
  lapiz(420, 1250 + Math.sin(window.q(t) * 4) * 12, .9, -.4);
};
const caminan = (t, u) => {
  cielo(['#cfeaf5', '#e4f3f8'], -400, 1250); edificios(1250, ['#8a9ab0', '#6a7a9a', '#a8b0b8'], t, 9, 500); suelo(1250, '#7a8088');
  const d = (t * 60) % 120; coneja(t, { x: 300 + Math.sin(window.q(t) * 6) * 8, y: 1800, s: .9, P: POLI, look: [.8, 0], brazos: 'abajo', boca: { sm: .8 }, ceja: .1 });
  bicho('zorro', ZORRO, t, { x: 640 + Math.sin(window.q(t) * 6 + 1) * 8, y: 1800, s: .95, look: [-.2, .4], brazos: 'abajo', boca: { sm: -.5 }, ceja: -.4, lid: .55 });
};
const selva = (t, u) => {
  fondo('#2f6a3a'); suelo(1300, '#4a7a30'); for (let i = 0; i < 8; i++) { stroke([[60 + i * 140, 1300], [80 + i * 140, 500 + (i % 3) * 120]], 36, { line: '#4a2a14' }); shape(ell(80 + i * 140, 500 + (i % 3) * 120, 120, 70, 16), { fill: i % 2 ? '#3E9B4F' : '#2b8a46' }); }
  for (let i = 0; i < 40; i++) stroke([[(i * 61 + t * 80) % 1200 - 60, ((i * 197 + t * 700) % 1900) - 100], [(i * 61 + t * 80) % 1200 - 80, ((i * 197 + t * 700) % 1900) + 20]], 4, { line: '#bfe6f5' });
  coneja(t, { x: 300, y: 1800, s: .9, P: POLI, look: [.8, 0], brazos: 'abajo', boca: { sm: .2 }, ceja: .2 });
  bicho('zorro', ZORRO, t, { x: 660, y: 1800, s: .95, look: [.2, .3], brazos: 'abajo', boca: { sm: -.3 }, lid: .5 });
};
const hielo = (t, u) => {
  cielo(['#9fcfe8', '#bfe2f2', '#dff1fa'], -400, 1300); for (let i = 0; i < 7; i++) shape([[-100 + i * 200, 1300], [i * 200, 700 + (i % 3) * 120], [100 + i * 200, 1300]], { fill: '#e8f6fc' }); suelo(1300, '#f1fbff');
  for (let i = 0; i < 50; i++) dot((i * 83 + Math.sin(t + i) * 30) % 1080, (i * 151 + t * 260) % 1950, 6, '#fff');
  coneja(t, { x: 300, y: 1800, s: .9, P: { ...POLI, top: '#6a8a3a' }, look: [.8, 0], brazos: 'cruzados', boca: { sm: -.3, o: .15 }, ceja: -.1, temblor: 3 });
  bicho('zorro', ZORRO, t, { x: 660, y: 1800, s: .95, look: [.2, .3], brazos: 'cruzados', boca: { sm: -.5 }, lid: .4, temblor: 3 });
};
const oficina = (t, u) => {
  fondo('#d8c7a0'); suelo(1350, '#b8a07a'); shape(rr(100, 1120, 880, 120, 12), { fill: '#8a6a3a' }); shape(rect(200, 1240, 40, 220), { fill: '#6a4a22' }); shape(rect(840, 1240, 40, 220), { fill: '#6a4a22' });
  const lento = Math.floor(window.q(t) * .5) % 2; bicho('perezoso', PEREZ, t, { x: 560, y: 1230, s: 1.0, face: -1, look: [-.5, .4], brazos: lento ? 'adelante' : 'abajo', boca: { sm: .5 }, lid: .65 });
  shape(rr(640, 1090, 140, 60, 6), { fill: '#fff' });
  relojArena(220, 1120, .6, t * 2);
  coneja(t, { x: 180, y: 1800, s: .9, P: POLI, look: [.9, -.2], brazos: 'arriba', boca: { o: .8 }, ceja: .9, temblor: 3, sudor: 1 });
};
const puertas = (t, u) => {
  fondo('#1b5a6a'); suelo(1400, '#2a4a3a');
  for (let i = 0; i < 4; i++) { const pw = 300 - i * 55, ph = 760 - i * 130, pxc = 540, pyb = 1400 - i * 40; shape(rr(pxc - pw / 2, pyb - ph, pw, ph, 14), { fill: ['#E0457B', '#F5D547', '#2BB673', '#16324F'][i] }); dot(pxc + pw / 2 - 30, pyb - ph / 2, 10, '#fff'); }
  coneja(t, { x: 180, y: 1800, s: .8, P: POLI, look: [.9, 0], brazos: 'abajo', boca: { o: .4 }, ceja: .6 });
  bicho('zorro', ZORRO, t, { x: 900, y: 1800, s: .85, face: -1, look: [-.9, 0], brazos: 'abajo', boca: { o: .3 }, ceja: .4 });
};
const noche = (t, u, { cambia = 0 } = {}) => {
  cielo(['#0d1a2e', '#12263f', '#16324F'], -400, 1250); edificios(1250, ['#0f2238', '#16324F', '#1b3a5a'], t, 9, 600); suelo(1250, '#2a3a4a'); suelo(1520, '#1f2a36');
  for (const lx of [150, 520, 900]) { stroke([[lx, 1250], [lx, 700]], 14); shape(ell(lx, 680, 50, 36, 14), { fill: '#7CFC9A' }); fillOnly(ell(lx, 760, 130, 90, 20), 'rgba(124,252,154,.18)', { boil: .5 }); }
  shape(rr(480, 1330, 560, 220, 40), { fill: '#16161d' }); shape(rr(560, 1250, 300, 120, 30), { fill: '#16161d' }); shape(rr(590, 1270, 110, 80, 10), { fill: '#7a8a9a' }); shape(rr(720, 1270, 110, 80, 10), { fill: '#7a8a9a' }); dot(580, 1560, 52, '#2a2a30'); dot(940, 1560, 52, '#2a2a30');
  bicho('felino', FELINO, t, { x: 400, y: 1800, s: 1.0, face: -1, look: [-.3, 0], brazos: cambia ? 'abajo' : 'adelante', boca: { o: cambia ? 0 : .35 }, lid: cambia ? 0 : .1, ceja: cambia ? -1 : 0, inclina: cambia ? .25 : 0, temblor: cambia ? 3 : 0 });
  coneja(t, { x: 760 + (cambia ? 70 : 0), y: 1800, s: .8, P: POLI, look: [-.9, 0], face: -1, brazos: 'abajo', boca: { o: .3 }, ceja: .8 });
  bicho('zorro', ZORRO, t, { x: 930 + (cambia ? 70 : 0), y: 1800, s: .85, face: -1, look: [-.9, 0], brazos: 'abajo', boca: { o: .3 }, ceja: .8 });
};
const banco = (t, u) => {
  noche(t, u); fondo('#16324F'); shape(rr(240, 1500, 600, 40, 10), { fill: '#6a5a4a' }); shape(rr(240, 1380, 600, 40, 10), { fill: '#6a5a4a' }); lapiz(540, 1300, 1.0, -1.1);
};

export const ESCENAS = {
  granja: (t, u) => granja(t, u), pensando: (t, u) => granja(t, u, { burbuja: true }), reac1: (t, u) => granja(t, u, { caidas: true }),
  academia, tren, ciudad, jefe: (t, u) => comisaria(t, u), parqui: (t, u) => calle(t, u, { parqui: true }),
  zorro: (t, u) => calle(t, u, { zorro: true }), sola: (t, u) => calle(t, u, { orejasRojas: true }), reaczorro: reaccionZorro,
  mano: (t, u) => comisaria(t, u, { poster: false, placaP: true }), afiche: (t, u) => comisaria(t, u, { poster: true }), reloj: (t, u) => comisaria(t, u, { reloj: true }), placa: (t, u) => comisaria(t, u, { reloj: true, placaP: true }),
  pista: (t, u) => calle(t, u, { zorro: true, parqui: true }), banca, caminan, selva, hielo, oficina, puertas, noche: (t, u) => noche(t, u), cambia: (t, u) => noche(t, u, { cambia: 1 }), banco
};

export const PLANOS = [
  { frase: 3, escena: 'granja', cam: [540, 1350, 1.0, 1.15], musica: 'tema', tag: ['PUEBLO DE CAMPO', 'zanahorias'] },
  { frase: 4, escena: 'pensando', cam: [540, 1100, 1.0, 1.1], musica: 'calma' },
  { frase: 4, t: 9.7, escena: 'reac1', cam: [380, 1350, 1.5, 1.8], musica: 'calma' },
  { frase: 5, escena: 'academia', cam: [540, 1450, 1.0, 1.2], wipe: true, musica: 'calma', tag: ['ACADEMIA', 'primera de su clase'] },
  { frase: 6, escena: 'tren', cam: [540, 1100, 1.0, 1.2], wipe: true, musica: 'calma' },
  { frase: 7, escena: 'ciudad', cam: [540, 1250, 1.0, 1.2], wipe: true, musica: 'tema', tag: ['LA GRAN CIUDAD', 'cada uno en su barrio'] },
  { frase: 8, escena: 'jefe', cam: [700, 1350, 1.0, 1.25], wipe: true, musica: 'tension', tag: ['COMISARÍA', 'jefe de policía'] },
  { frase: 10, escena: 'parqui', cam: [540, 1400, 1.0, 1.2], musica: 'tension', temblor: .3 },
  { frase: 11, escena: 'zorro', cam: [540, 1450, 1.0, 1.2], wipe: true, musica: 'tension', tag: ['CALLE · MAÑANA', 'sonrisa de vendedor'] },
  { frase: 12, escena: 'reaczorro', cam: [700, 1250, 1.5, 1.8], musica: 'tension' },
  { frase: 12, t: 32.9, escena: 'sola', cam: [280, 1400, 1.3, 1.5], musica: 'tension', temblor: .3 },
  { frase: 13, escena: 'mano', cam: [400, 1500, 1.0, 1.25], wipe: true, musica: 'tension' },
  { frase: 14, escena: 'afiche', cam: [700, 1100, 1.0, 1.3], musica: 'tension' },
  { frase: 15, escena: 'reloj', cam: [800, 1550, 1.0, 1.3], musica: 'tension', tag: ['PLAZO', '48 horas'] },
  { frase: 16, escena: 'placa', cam: [400, 1450, 1.1, 1.4], musica: 'tension', temblor: .3 },
  { frase: 17, escena: 'pista', cam: [540, 1450, 1.0, 1.2], wipe: true, musica: 'tension' },
  { frase: 18, escena: 'banca', cam: [540, 1450, 1.0, 1.25], musica: 'tension' },
  { frase: 19, escena: 'banca', cam: [420, 1350, 1.4, 1.7], musica: 'tema', temblor: .3 },
  { frase: 20, escena: 'caminan', cam: [540, 1500, 1.0, 1.15], musica: 'tema', tag: ['COMPAÑEROS', 'a la fuerza'] },
  { frase: 21, escena: 'selva', cam: [540, 1450, 1.0, 1.2], wipe: true, musica: 'tema' },
  { frase: 21, t: 60.3, escena: 'hielo', cam: [540, 1450, 1.0, 1.2], wipe: true, musica: 'tema' },
  { frase: 22, escena: 'oficina', cam: [500, 1400, 1.0, 1.25], wipe: true, musica: 'tema', tag: ['OFICINA', 'perezosos lentísimos'] },
  { frase: 22, t: 64.2, escena: 'puertas', cam: [540, 1300, 1.0, 1.3], musica: 'tema' },
  { frase: 23, escena: 'noche', cam: [540, 1400, 1.0, 1.2], wipe: true, musica: 'tension', tag: ['CALLE · NOCHE', 'un chofer vio algo'] },
  { frase: 24, escena: 'cambia', cam: [400, 1250, 1.3, 1.6], musica: 'silencio', temblor: .5 },
  { frase: 25, escena: 'cambia', cam: [800, 1450, 1.0, 1.3], musica: 'silencio', temblor: .3 }
];
