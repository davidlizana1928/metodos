// pelicula.js · MISIÓN IMPOSIBLE: NACIÓN SECRETA (2015) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';
import { hand } from './cara.js';
import { monitor, flujo, dudas, contador, barra, reloj, luces } from './vida.js';
import { icono } from './iconos.js';   // ícono del dato de la frase en la palabra exacta: icono('calendario', x, y, t, T(frase, 'palabra'), { num: 7 })   // vida de fondo: solo lo que el guion justifica (ESTILO §0)

export const TITULO = 'MISIÓN IMPOSIBLE: NACIÓN SECRETA';
export const SUB = '2015';
export const GENERO = 'accion';           // ritmo: un cambio visual cada ~1.8 s
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = { acento: '#E63946', oscuro: '#121826', claro: '#F2E8D5' };
export const PORTAL = ['#ffc46b', '#e07a3c', '#fff0cf'];   // caramelo por defecto (ref08)
// Letras arriba (ESTILO §0): cada bloque termina en un remate grande. CLAVES fuerza el corte justo después de esa palabra
// para que salga en grande: una cada 6-10 s, la que carga la idea (regla, giro, incógnita). Nunca un nombre.
export const CLAVES = ['imposibles','guerras','rumor','muertos','apagones','quién','Londres','vinilo','agencia','gas','anteojos','desaparece','comité','invento','buscado','sótano','agente','cadenas','pantallas','anteojos','juego','Viena','palco','tiradores','nota','salvó','nota','uno'];

// —— FICHA DE CONTINUIDAD
export const PROTA = { piel: '#D9A884', pelo: '#4A3426', peinado: 'corto', top: '#3A3D45', pant: '#15151a', zap: '#1a1a20', chal: '#1F4E5F', lid: .15 };
const AGENTE = { piel: '#C99A72', pelo: '#15121a', peinado: 'largo', top: '#15151a', pant: '#15151a', zap: '#0a0a10', lid: .25 };
const AGENTE_OPERA = { ...AGENTE, top: '#E0A526', falda: '#E0A526' };
const ANTEOJOS = { piel: '#E8D3C0', pelo: '#C9C1A8', peinado: 'corto', top: '#6B6E75', pant: '#55585f', zap: '#222', lentes: true, chal: '#6B6E75', lid: .45 };
const JEFE = { piel: '#E8C9AE', pelo: '#cfcfd4', peinado: 'corto', top: '#22304A', pant: '#22304A', zap: '#111', lid: .35 };
const AMIGOS = [{ top: '#3F8F5B' }, { top: '#E0A526' }, { top: '#8A1C3A' }, { top: '#6FB7E0' }].map((o, i) => ({ piel: ['#E3B48C', '#8A5A3C', '#F0CBA8', '#B98259'][i], pelo: ['#222', '#111', '#8a5a2b', '#333'][i], peinado: ['corto', 'calvo', 'moño', 'flequillo'][i], pant: '#2d3340', zap: '#1a1a20', ...o }));
const ROJO = '#E63946', CREMA = '#F2E8D5', NOCHE = '#121826';
const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const suelo = (y, c) => fillOnly(rect(-400, y, W + 800, 1000), c, { boil: 0 });
const T0 = (p, w) => window.T(p.frase, w);
const pose = (t, o = {}) => ({ t, ...o });
const vinilo = (x, y, s = 1, t = 0) => { push(); translate(x, y); scale(s); shape(ell(0, 0, 120, 120, 28), { fill: '#15151a' }); for (const r of [90, 70]) stroke([[-r, 0], [0, -r], [r, 0], [0, r], [-r, 0]], 2, { line: '#33333c' }); shape(ell(0, 0, 40, 40, 16), { fill: ROJO }); dot(0, 0, 6, CREMA); pop(); };
const anteojos = (x, y, s = 1) => { push(); translate(x, y); scale(s); shape(ell(-50, 0, 36, 36, 16), { fill: 'rgba(255,255,255,.25)', lw: 9 }); shape(ell(50, 0, 36, 36, 16), { fill: 'rgba(255,255,255,.25)', lw: 9 }); stroke([[-14, 0], [14, 0]], 8); pop(); };
const sello = (x, y, s = 1) => { push(); translate(x, y); scale(s); shape(rr(-110, -40, 220, 80, 8), { fill: 'rgba(230,57,70,.9)', lw: 6 }); stroke([[-70, 0], [70, 0]], 8, { line: CREMA }); pop(); };
const silueta = (x, y, s, col) => { push(); translate(x, y); scale(s); shape(ell(0, -300, 44, 50, 14), { fill: col }); shape(spline([[-70, 0], [-76, -170], [-50, -250], [0, -258], [50, -250], [76, -170], [70, 0]]), { fill: col }); pop(); };
const partitura = (x, y, s = 1, nota = true) => { push(); translate(x, y); scale(s); shape(rr(-170, -120, 340, 240, 10), { fill: CREMA }); for (let i = 0; i < 4; i++) stroke([[-140, -70 + i * 34], [140, -70 + i * 34]], 3); for (const nx of [-100, -40, 40, 100]) dot(nx, -36 + (nx > 0 ? 34 : 0), 11, INK); if (nota) shape(ell(40, -2, 34, 34, 16), { fill: 'rgba(230,57,70,.15)', lw: 7, line: ROJO }); pop(); };
const proyector = (x, y, s = 1) => { push(); translate(x, y); scale(s); shape(rr(-50, -40, 100, 80, 10), { fill: '#6B6E75' }); shape(ell(60, 0, 18, 22, 10), { fill: '#333' }); pop(); };

// —— ESCENAS
const cuartel = (t, u, p = {}) => {
  const f = p.frase; fondo('#23415a'); fillOnly(rect(-400, 600, W + 800, 90), '#2d5878', { boil: 0 }); suelo(1500, '#4a5662');
  for (let i = 0; i < 5; i++) fillOnly(rect(-100 + i * 260, 640, 8, 860), '#1a2f42', { boil: 0 });
  const mapaOn = Math.floor(t * 4) % 2 === 0;
  if (f === 5) {   // DETALLE: carpetas con siluetas tachadas
    fillOnly(rect(-400, 900, W + 800, 1200), '#8a5a2b', { boil: 0 });
    for (let i = 0; i < 3; i++) { push(); translate(170 + i * 300, 1250); rotate(-.08 + i * .08); shape(rr(-120, -170, 240, 340, 10), { fill: '#e8d9a8' }); silueta(0, 120, .55, '#333'); stroke([[-90, -130], [90, 130]], 14, { line: ROJO }); stroke([[90, -130], [-90, 130]], 14, { line: ROJO }); pop(); }
    icono('pregunta', 540, 700, t, T0(p, 'muertos'), { s: 1.2 }); return;
  }
  if (f === 6) {   // tres pantallas
    const k = Math.floor(t * 3);
    for (let i = 0; i < 3; i++) { const x = 190 + i * 350; shape(rr(x - 140, 760, 280, 300, 14), { fill: '#0f1a24' });
      const m = (k + i) % 3; if (m === 0) { for (let j = 0; j < 6; j++) fillOnly(rect(x - 110 + j * 38, 800, 30, 220), (j + k) % 2 ? '#ffd23f' : '#1d2a38', { boil: 0 }); }
      else if (m === 1) { shape(rect(x - 60, 820, 120, 200), { fill: '#8A8F98' }); stroke([[x - 20, 820], [x + 10, 920], [x - 10, 1020]], 8, { line: ROJO }); }
      else { shape(spline([[x - 60, 880 + (t * 40) % 80], [x, 860 + (t * 40) % 80], [x + 60, 900 + (t * 40) % 80], [x, 940 + (t * 40) % 80]]), { fill: '#bfc5cc' }); } }
    persona(pose(t, { x: 540, y: 1650, ...PROTA, look: [0, -.2], ceja: -.6, boca: { o: .3 } }));
    icono('flecha', 880, 1150, t, T0(p, 'caen'), { dir: 'abajo' }); return;
  }
  // mesa con mapa
  shape(rr(120, 1280, 840, 130, 16), { fill: '#6B6E75' }); fillOnly(rect(150, 1250, 780, 40), mapaOn ? '#6fe0ff' : '#3fa8c4', { boil: 0 });
  for (let i = 0; i < 6; i++) dot(220 + i * 120, 1270, 8, mapaOn ? ROJO : '#ffd23f');
  if (f === 3) {
    AMIGOS.forEach((a, i) => persona(pose(t, { x: [150, 360, 720, 930][i], y: 1560, s: .85, ...a, face: i < 2 ? 1 : -1, brazos: 'adelante', boca: { sm: .4 } })));
    persona(pose(t, { x: 540, y: 1620, ...PROTA, brazos: 'adelante', look: [0, .3], boca: { sm: .2 } }));
    if (t > T0(p, 'detienen') && t < T0(p, 'detienen') + 1.2) shape(ell(540, 1230, 30, 30, 10), { fill: ROJO });
  } else if (f === 4) {   // pared de fotos con hilo, amigos se alejan
    fillOnly(rect(80, 700, 920, 420), '#5a4636', { boil: 0 });
    const pts = [[200, 800], [420, 900], [640, 780], [860, 960]]; stroke(pts, 5, { line: ROJO });
    pts.forEach(([x, y]) => { shape(rect(x - 55, y - 55, 110, 110), { fill: CREMA }); silueta(x, y + 50, .26, '#333'); });
    persona(pose(t, { x: 440, y: 1650, ...PROTA, look: [-.4, -.3], brazos: 'adelante' }));
    AMIGOS.slice(0, 2).forEach((a, i) => persona(pose(t, { x: 820 + i * 160 + Math.min(u, 1) * 120, y: 1620, s: .7, ...a, face: -1, brazos: 'cruzados' })));
    icono('calendario', 880, 640, t, T0(p, 'meses'), { num: 6 });
  } else {   // 7: recuadro vacío con ?
    fillOnly(rect(380, 700, 320, 400), '#101820', { boil: 0 }); stroke([[380, 700], [700, 700], [700, 1100], [380, 1100], [380, 700]], 8);
    silueta(540, 1080, .8, '#05080c'); icono('pregunta', 540, 880, t, T0(p, 'quién'), { s: 1.3 });
    persona(pose(t, { x: 540, y: 1700, s: 1.1, ...PROTA, look: [0, -.4], ceja: -.8, boca: { o: .2 } }));
  }
};
const tienda = (t, u, p = {}) => {
  const f = p.frase; fondo('#4a2f5e'); suelo(1500, '#2c1d38');
  for (let i = 0; i < 3; i++) { fillOnly(rect(60 + i * 340, 700, 300, 800), '#6a4a2a', { boil: 0 }); for (let j = 0; j < 5; j++) for (let k = 0; k < 6; k++) fillOnly(rect(74 + i * 340 + k * 48, 730 + j * 150, 34, 130), ['#E63946', '#F2E8D5', '#E0A526', '#6FB7E0', '#3F8F5B'][(j + k + i) % 5], { boil: 0 }); }
  if (f === 10) {   // DETALLE: vinilo girando
    fillOnly(rect(-400, 1000, W + 800, 1000), '#2a1a20', { boil: 0 }); vinilo(540, 1280, 2.4, t);
    const a = window.q(t) * 6; stroke([[820, 1000], [560 + Math.cos(a) * 4, 1260]], 14, { line: '#cfd3d8' });
    icono('burbuja', 800, 800, t, T0(p, 'misión'), { dentro: 'exclamacion', s: .9 }); return;
  }
  if (f === 9) { persona(pose(t, { x: 540, y: 1700, s: 1.1, ...PROTA, look: [.5, 0], boca: { sm: .2 } })); icono('bombilla', 850, 760, t, T0(p, 'discos'), { s: .9 }); return; }
  if (f === 11) { vinilo(840, 1300, .8, t); persona(pose(t, { x: 380, y: 1700, s: 1.1, ...PROTA, look: [.4, -.2], ceja: -.8, boca: { o: .3 } })); icono('exclamacion', 540, 800, t, T0(p, 'no'), { s: 1.1 }); return; }
  // 12: gas blanco
  persona(pose(t, { x: 540, y: 1700, s: 1.1, ...PROTA, look: [0, 0], ceja: -.9, boca: { o: .5 }, temblor: 4 }));
  const g = Math.min(1, u * 1.4); for (let i = 0; i < 9; i++) shape(ell(100 + i * 110 + 30 * Math.sin(t * 2 + i), 1850 - g * (350 + (i % 3) * 260), 150 + 30 * g, 120 + 30 * g, 14), { fill: 'rgba(250,250,255,.82)', lw: 2 });
};
const sotano = (t, u, p = {}) => {
  const f = p.frase; fondo('#2a3038'); fillOnly(rect(-400, 620, W + 800, 14), '#171b20', { boil: 0 }); suelo(1500, '#3a3f46');
  for (let i = 0; i < 4; i++) fillOnly(rect(80 + i * 300, 640, 120, 860), '#343a42', { boil: 0 });
  fillOnly(ell(540, 640, 90, 30, 12), '#ffe9a8', { boil: 0 });   // foco colgante
  const cadenas = (x, y, n = 5) => { for (let i = 0; i < n; i++) shape(rr(x - 22, y + i * 36, 44, 52, 18), { fill: '#9aa0a8', lw: 6 }); };
  if (f === 20) {   // DETALLE: manos y cadenas que caen
    fillOnly(rect(-400, 1100, W + 800, 900), '#3a3f46', { boil: 0 });
    for (const x of [380, 700]) { hand(x, 1280, 0, 70, '#D9A884', {}); cadenas(x, 1360, 4); }
    const sk = u * 300; hand(540, 1180 - sk * .2, 3.14, 60, '#C99A72', {}); icono('candado', 540, 800, t, T0(p, 'suelta'), { s: 1.1 }); return;
  }
  if (f === 13) {
    persona(pose(t, { x: 300, y: 1700, s: 1.1, ...PROTA, brazos: 'arriba', look: [.5, 0], ceja: -.5, boca: { o: .2 } })); cadenas(250, 1000); cadenas(420, 1000);
    persona(pose(t, { x: 820, y: 1700, s: 1.1, ...ANTEOJOS, face: -1, brazos: 'abajo', look: [-.5, 0] })); anteojos(790, 1210, .6);
  } else if (f === 18) {
    persona(pose(t, { x: 300, y: 1700, s: 1.1, ...PROTA, brazos: 'arriba', look: [.4, 0] })); cadenas(250, 1000); cadenas(420, 1000);
    silueta(860, 1650, 1.1, '#07090c'); icono('pregunta', 860, 820, t, T0(p, 'alguien'), { s: 1.2 });
  } else {   // 19
    persona(pose(t, { x: 300, y: 1700, s: 1.1, ...PROTA, brazos: 'arriba', look: [.5, 0] }));
    persona(pose(t, { x: 780, y: 1700, s: 1.1, ...AGENTE, face: -1, brazos: 'abajo', look: [-.4, 0], boca: { sm: .1 } }));
    icono('burbuja', 880, 850, t, T0(p, 'ellos'), { dentro: 'pregunta', cola: -1, s: .9 });
  }
};
const comite = (t, u, p = {}) => {
  const f = p.frase; fondo('#d8cbb0'); fillOnly(rect(-400, 620, W + 800, 22), '#8a6b3a', { boil: 0 }); suelo(1450, '#6a4a2a');
  shape(rr(60, 1200, 960, 160, 20), { fill: '#4a3220' });
  [140, 300, 460, 620, 780, 920].forEach((x, i) => persona(pose(t, { x, y: 1260, s: .6, piel: '#E0B896', pelo: '#555', peinado: 'corto', top: ['#555', '#6B6E75', '#3a3d45', '#7a7a80', '#444', '#5a5a60'][i], pant: '#333', brazos: 'cruzados', look: [.1, 0] })));
  if (f === 16) {   // DETALLE: carpeta con "invento" tachado y mano
    fillOnly(rect(-400, 1000, W + 800, 1000), '#4a3220', { boil: 0 }); push(); translate(540, 1350); rotate(-.06); shape(rr(-300, -260, 600, 520, 14), { fill: '#e8d9a8' }); silueta(0, 190, 1.0, '#333'); stroke([[-220, -180], [220, 180]], 20, { line: ROJO }); pop();
    icono('burbuja', 860, 800, t, T0(p, 'invento'), { dentro: 'bombilla', s: .8 }); hand(250, 1500, -.5, 90, '#E8C9AE', {}); return;
  }
  persona(pose(t, { x: f === 14 ? 540 : 380, y: 1760, s: 1.1, ...JEFE, brazos: 'adelante', look: [.2, 0], boca: { sm: .3 } }));
  if (f === 14) { fillOnly(rect(300, 800, 480, 320), '#3a3d45', { boil: 0 }); stroke([[340, 840], [740, 1080]], 18, { line: ROJO }); stroke([[740, 840], [340, 1080]], 18, { line: ROJO }); icono('candado', 540, 700, t, T0(p, 'desaparece'), { s: 1.2 }); }
  else { persona(pose(t, { x: 800, y: 1760, s: 1.1, ...PROTA, face: -1, look: [-.4, 0], ceja: -.5 })); icono('burbuja', 380, 800, t, T0(p, 'fantasma'), { dentro: 'pregunta', s: .9 }); }
};
const ciudad = (t, u, p = {}) => {
  const f = p.frase; cielo(['#0b1020', '#121826', '#1b2540', '#2a3558'], -400, 1500);
  for (let i = 0; i < 9; i++) { const bh = 500 + (i * 137) % 360; shape(rect(-120 + i * 150, 1500 - bh, 150 + (i * 53) % 60, bh), { fill: i % 2 ? '#1a2036' : '#232b45' }); }
  luces(-60, 1150, 9, 5, t, { paso: 130, tam: 30 }); suelo(1500, '#10131f');
  const pantalla = (x, y, w, h) => { shape(rr(x, y, w, h, 14), { fill: '#0d1118' }); silueta(x + w / 2, y + h - 30, w / 420, '#D9A884'); sello(x + w / 2, y + h * .35, w / 330); };
  if (f === 17) { pantalla(180, 700, 720, 520); persona(pose(t, { x: 540, y: 1750, s: 1.1, ...PROTA, look: [0, -.3], ceja: -.6 })); icono('exclamacion', 880, 800, t, T0(p, 'buscado'), { s: 1.0 }); return; }
  if (f === 21) { [[60, 680], [400, 740], [740, 680]].forEach(([x, y], i) => pantalla(x, y + 40 * Math.sin(t * 2 + i), 280, 400)); icono('calendario', 860, 1250, t, T0(p, 'meses'), { num: 6 }); persona(pose(t, { x: 540, y: 1750, ...PROTA, look: [0, -.3], s: 1.0, ceja: -.4 })); return; }
  if (f === 22) { persona(pose(t, { x: 340, y: 1750, s: 1.1, ...PROTA, look: [.5, 0] })); persona(pose(t, { x: 760, y: 1750, s: 1.1, ...ANTEOJOS, face: -1, look: [-.5, 0] })); anteojos(540, 900, 1.3); icono('pregunta', 540, 740, t, T0(p, 'buscando'), { s: 1.0 }); return; }
  // 23: avión pequeño y reloj, "ahora parece un juego"
  const ax = -200 + u * 1500; push(); translate(ax, 800); shape(ell(0, 0, 160, 44, 18), { fill: '#8A8F98' }); shape([[-40, 0], [-120, -90], [-60, -90], [40, 0]], { fill: '#6d727a' }); pop();
  persona(pose(t, { x: 540, y: 1750, s: 1.1, ...PROTA, look: [.2, -.4], boca: { sm: .5 } })); icono('burbuja', 840, 1050, t, T0(p, 'juego'), { dentro: 'corazon', s: .8 });
};
const opera = (t, u, p = {}) => {
  const f = p.frase; fondo('#3a0f1c'); fillOnly(rect(-400, 700, W + 800, 800), '#5a1426', { boil: 0 });
  shape(rect(0, 640, W, 60), { fill: '#E0A526' }); suelo(1450, '#2a0a12');
  const cort = (x, s) => { shape(spline([[x, 640], [x + 90 * s, 900], [x + 40 * s, 1200], [x + 120 * s, 1450], [x, 1450]]), { fill: '#7a1020' }); };
  cort(-40, 1); cort(1120, -1);
  const focos = [200, 540, 880].map(x => { shape([[x - 20, 640], [x - 170, 1450], [x + 170, 1450], [x + 20, 640]], { fill: 'rgba(255,240,180,.18)', lw: 0 }); return x; });
  if (f === 27) { partitura(540, 1250, 2.3, true); icono('exclamacion', 880, 780, t, T0(p, 'misma'), { s: 1.1 }); return; }
  if (f === 24) { shape(rr(120, 1100, 840, 260, 12), { fill: '#E0A526' }); persona(pose(t, { x: 540, y: 1750, s: 1.1, ...PROTA, look: [.3, -.3], chal: '#1F4E5F' })); icono('burbuja', 840, 820, t, T0(p, 'Viena'), { dentro: 'bombilla', s: .8 }); return; }
  if (f === 25) { shape(rr(300, 760, 480, 320, 14), { fill: '#E0A526' }); persona(pose(t, { x: 540, y: 1060, s: .5, piel: '#E0B896', pelo: '#ccc', peinado: 'corto', top: '#111', pant: '#111', brazos: 'abajo' })); icono('flecha', 540, 700, t, T0(p, 'palco'), { dir: 'abajo', s: .8 }); persona(pose(t, { x: 540, y: 1760, s: 1.0, ...PROTA, look: [0, -.5] })); return; }
  if (f === 26) { [220, 540, 860].forEach((x, i) => { silueta(x, 1000 + (i % 2) * 40, .9, '#05080c'); shape(ell(x, 640, 54, 20, 12), { fill: '#fff6c8' }); }); icono('exclamacion', 540, 1300, t, T0(p, 'tiradores'), { s: 1.0 }); persona(pose(t, { x: 540, y: 1760, s: .9, ...PROTA, look: [0, -.5], ceja: -.5 })); return; }
  if (f === 28) { persona(pose(t, { x: 300, y: 1750, s: 1.1, ...AGENTE_OPERA, brazos: 'adelante', look: [.2, -.3] })); persona(pose(t, { x: 800, y: 1750, s: 1.0, ...PROTA, face: -1, look: [-.4, 0], ceja: -.5, boca: { o: .2 } })); icono('corazon', 300, 760, t, T0(p, 'salvó'), { s: 1.0 }); return; }
  if (f === 29) { partitura(540, 1100, 1.6, true); persona(pose(t, { x: 540, y: 1780, s: 1.0, ...PROTA, look: [0, -.5], ceja: -.8, temblor: 3 })); return; }
  // 30: solo puedes detener a uno
  persona(pose(t, { x: 260, y: 1700, s: 1.0, ...AGENTE_OPERA, look: [.3, -.3] })); silueta(540, 1650, 1.0, '#05080c'); silueta(820, 1650, 1.0, '#05080c');
  persona(pose(t, { x: 540, y: 1780, s: .5, ...PROTA, look: [0, -.3] })); icono('pregunta', 540, 800, t, T0(p, 'uno'), { s: 1.3 });
};
export const ESCENAS = { cuartel, tienda, sotano, comite, ciudad, opera };

// —— PLANOS
export const PLANOS = [
  { frase: 3, escena: 'cuartel', cam: [540, 1250, 1.0, 1.15], musica: 'tema', tag: ['CUARTEL SECRETO','tú + 4 amigos'] },
  { frase: 4, escena: 'cuartel', cam: [540, 1250, 1.1, 1.25], musica: 'tema' },
  { frase: 5, escena: 'cuartel', cam: [540, 1350, 2.0, 2.4], musica: 'tension', temblor: 6 },
  { frase: 6, escena: 'cuartel', cam: [540, 1250, 1.0, 1.1], musica: 'tension', temblor: 6 },
  { frase: 7, escena: 'cuartel', cam: [540, 1250, 1.2, 1.35], musica: 'tension' },
  { frase: 9, escena: 'tienda', cam: [540, 1300, 1.0, 1.15], musica: 'tema', wipe: true, tag: ['LONDRES · TIENDA DE DISCOS','un día'] },
  { frase: 10, escena: 'tienda', cam: [540, 1450, 2.0, 2.4], musica: 'tema' },
  { frase: 11, escena: 'tienda', cam: [540, 1250, 1.2, 1.4], musica: 'tension' },
  { frase: 12, escena: 'tienda', cam: [540, 1300, 1.0, 1.2], musica: 'panico', temblor: 6 },
  { frase: 13, escena: 'sotano', cam: [540, 1300, 1.0, 1.15], musica: 'tension', wipe: true, tag: ['SÓTANO · EL HOMBRE DE ANTEOJOS','encadenado'] },
  { frase: 14, escena: 'comite', cam: [540, 1300, 1.0, 1.1], musica: 'tension', wipe: true, tag: ['COMITÉ · EL MISMO DÍA','agencia cerrada'] },
  { frase: 15, escena: 'comite', cam: [540, 1300, 1.2, 1.35], musica: 'tension' },
  { frase: 16, escena: 'comite', cam: [540, 1450, 2.0, 2.4], musica: 'tension' },
  { frase: 17, escena: 'ciudad', cam: [540, 1300, 1.0, 1.15], musica: 'panico', wipe: true, tag: ['PAÍS · PRÓFUGO','buscado'] },
  { frase: 18, escena: 'sotano', cam: [540, 1300, 1.0, 1.15], musica: 'calma', wipe: true, tag: ['SÓTANO · EL MISMO DÍA','alguien más'] },
  { frase: 19, escena: 'sotano', cam: [540, 1300, 1.2, 1.4], musica: 'calma' },
  { frase: 20, escena: 'sotano', cam: [540, 1550, 2.0, 2.4], musica: 'calma' },
  { frase: 21, escena: 'ciudad', cam: [540, 1300, 1.0, 1.1], musica: 'tension', wipe: true, tag: ['SEIS MESES DESPUÉS','tu cara en todas partes'] },
  { frase: 22, escena: 'ciudad', cam: [540, 1300, 1.2, 1.35], musica: 'tension' },
  { frase: 23, escena: 'ciudad', cam: [540, 1250, 1.0, 1.2], musica: 'tension' },
  { frase: 24, escena: 'opera', cam: [540, 1300, 1.0, 1.1], musica: 'tema', wipe: true, tag: ['VIENA · LA ÓPERA','esa noche'] },
  { frase: 25, escena: 'opera', cam: [540, 1000, 1.2, 1.5], musica: 'tension' },
  { frase: 26, escena: 'opera', cam: [540, 1000, 1.4, 1.7], musica: 'panico' },
  { frase: 27, escena: 'opera', cam: [540, 1500, 2.0, 2.4], musica: 'panico' },
  { frase: 28, escena: 'opera', cam: [540, 1350, 1.3, 1.5], musica: 'panico' },
  { frase: 29, escena: 'opera', cam: [540, 1300, 1.0, 1.3], musica: 'silencio', temblor: 6 },
  { frase: 30, escena: 'opera', cam: [540, 1300, 1.2, 1.5], musica: 'silencio' }
];
