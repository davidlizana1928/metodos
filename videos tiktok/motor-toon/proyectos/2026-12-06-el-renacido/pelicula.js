// pelicula.js · EL RENACIDO (2015) · lo único que se escribe por película (ver la skill video-pelicula)
import { W, H, INK, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, noodle, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'EL RENACIDO';
export const SUB = '2015';
export const GENERO = 'drama';
// Paleta de la película (3 colores, del guion visual) + colores del portal (lo único que brilla)
export const PALETA = { acento: '#C8562E', oscuro: '#1B2430', claro: '#E9EEF2' };
export const PORTAL = ['#7FB8D9', '#F2B84B', '#5E8C61'];


const NIEVE = '#E9EEF2', AZUL = '#1B2430', BRASA = '#C8562E', PINO = '#2F5A3E';
const PROTA = { piel: '#C99B78', pelo: '#3B2A1E', peinado: 'largo', barba: '#3B2A1E', top: '#6B4A2F', chal: BRASA, pant: '#4a3a30', zap: '#2a1d14' };
const HERIDO = { ...PROTA, top: '#5a3e28', barba: '#8a8f96', lid: .45 };
const TRAIDOR = { piel: '#E2C4A8', pelo: '#9a8a5a', peinado: 'corto', top: '#2F4A63', pant: '#3a3a40', zap: '#2a2228', lid: .35 };
const CAPITAN = { piel: '#d9b290', pelo: '#6a4a2a', peinado: 'corto', top: '#33452F', pant: '#2a2a28', zap: '#1b1b18', lid: .1 };
const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const suelo = (y, c) => fillOnly(rect(-400, y, W + 800, 1200), c, { boil: 0 });
const nevada = (t, n = 40, vy = 180) => { for (let i = 0; i < n; i++) dot(((i * 83 + Math.sin(t * 1.3 + i) * 30) % 1180) - 50, (i * 151 + t * vy) % 2000, 5, '#ffffff'); };
const pino = (x, y, s = 1) => { push(); translate(x, y); scale(s); shape(rect(-18, -60, 36, 70), { fill: '#4a2f1c' }); for (let k = 0; k < 3; k++) shape([[-110 + k * 18, -50 - k * 130], [0, -230 - k * 130], [110 - k * 18, -50 - k * 130]], { fill: PINO, shade: () => fillOnly(rect(0, -400, 130, 420), '#244a32', { boil: .3 }) }); fillOnly([[-60, -230 - 2 * 130 + 120], [0, -490], [30, -360]], NIEVE, { boil: .3 }); pop(); };
const bosqueFondo = (t, cols = ['#6FA0CC', '#7FAED6', '#8FBCE0']) => { cielo(cols, -400, 1150); for (let i = 0; i < 6; i++) pino(40 + i * 190, 1180 + (i % 2) * 20, 1.3 + (i % 3) * .2); suelo(1180, '#A9C4DC'); fillOnly(ell(300, 1260, 460, 40, 22), '#98B6D2', { boil: 0 }); };
const tienda = (x, y, s = 1, col = '#b89a6a') => { push(); translate(x, y); scale(s); shape([[-150, 0], [0, -230], [150, 0]], { fill: col, shade: () => fillOnly([[0, -230], [150, 0], [30, 0]], '#8a7048', { boil: .3 }) }); fillOnly([[-30, 0], [0, -110], [30, 0]], '#3a2a1c', { boil: .3 }); pop(); };
const fardo = (x, y, s = 1, col = '#6B4A2F') => { push(); translate(x, y); scale(s); shape(rr(-70, -80, 140, 80, 20), { fill: col, shade: () => fillOnly(rect(10, -90, 80, 100), '#4a3320', { boil: .3 }) }); stroke([[-70, -40], [70, -40]], 6); pop(); };
const flecha = (x, y, s = 1, ang = -.2) => { push(); translate(x, y); rotate(ang); scale(s); stroke([[-230, 0], [0, 0]], 9, { line: '#8a6a3a' }); shape([[0, -16], [40, 0], [0, 16]], { fill: '#8a8f96' }); shape([[-240, 0], [-210, -22], [-190, 0], [-210, 22]], { fill: BRASA }); pop(); };
const tronco = (x, y, h = 700) => { shape(rr(x - 46, y - h, 92, h, 14), { fill: '#4a2f1c', shade: () => fillOnly(rect(x + 8, y - h, 50, h), '#33200f', { boil: .3 }) }); };
const fogata = (x, y, t, s = 1) => { push(); translate(x, y); scale(s); fillOnly(ell(0, 10, 150, 26, 18), 'rgba(242,184,75,.25)', { boil: .5 }); shape(rr(-90, -30, 180, 30, 10), { fill: '#4a2f1c' }); shape(rr(-70, -60, 140, 30, 10), { fill: '#5a3b22' }); const f = 1 + .12 * Math.sin(window.q(t) * 5); shape(spline([[-60, -50], [-40, -130 * f], [-10, -190 * f], [20, -130 * f], [50, -170 * f], [66, -50]]), { fill: '#F2792E', shade: () => fillOnly(ell(0, -80, 28, 50 * f, 14), '#F2B84B', { boil: .3 }) }); pop(); };
const montana = (cols) => { shape([[-300, 1100], [100, 560], [380, 900], [640, 500], [1000, 940], [1400, 1100]], { fill: cols[0], shade: () => fillOnly([[640, 500], [1000, 940], [740, 940]], cols[1], { boil: .3 }) }); fillOnly([[540, 640], [640, 500], [740, 640], [650, 600]], NIEVE, { boil: .3 }); };
const osa = (x, y, s = 1, t = 0, de_pie = true) => { push(); translate(x, y); scale(s); const b = Math.sin(window.q(t) * 4) * 6; const C = '#5A3A22';
  shape(ell(0, -300 + b, 190, 300, 24), { fill: C, shade: () => fillOnly(rect(40, -620, 200, 700), '#3f2815', { boil: .3 }) });
  shape(noodle([-120, -480], [-250, -330 - 160 * (de_pie ? 1 : 0)], -20, 90, 70), { fill: C }); shape(noodle([120, -480], [250, -330 - 160 * (de_pie ? 1 : 0)], 20, 90, 70), { fill: C });
  for (const k of [-1, 1]) for (let j = -1; j <= 1; j++) stroke([[k * 250 + j * 16, -170 - 160 * (de_pie ? 1 : 0)], [k * 262 + j * 22, -130 - 160 * (de_pie ? 1 : 0)]], 8, { line: '#f0e6d0' });
  shape(ell(0, -650 + b, 120, 100, 20), { fill: C }); shape(ell(-90, -740 + b, 36, 36, 12), { fill: C }); shape(ell(90, -740 + b, 36, 36, 12), { fill: C });
  shape(ell(0, -620 + b, 62, 48, 16), { fill: '#C9A27A' }); dot(0, -632 + b, 14, INK);
  for (const k of [-1, 1]) { fillOnly(ell(k * 46, -690 + b, 22, 26, 14), '#fff', { boil: 0 }); dot(k * 46, -686 + b, 7, INK); }
  stroke([[-40, -588 + b], [0, -572 + b], [40, -588 + b]], 7); shape(ell(-40, -230, 60, 120, 14), { fill: C }); shape(ell(60, -80, 60, 80, 14), { fill: C }); pop(); };
const osezno = (x, y, s = 1) => { push(); translate(x, y); scale(s); shape(ell(0, -60, 70, 55, 16), { fill: '#6a4a2e' }); shape(ell(70, -100, 44, 38, 14), { fill: '#6a4a2e' }); shape(ell(60, -142, 14, 14, 10), { fill: '#6a4a2e' }); shape(ell(98, -140, 14, 14, 10), { fill: '#6a4a2e' }); fillOnly(ell(98, -88, 18, 14, 10), '#C9A27A', { boil: 0 }); dot(86, -108, 5, INK); pop(); };
const tendido = (t, x, y, P, s = 1, o = {}) => { push(); translate(x, y); rotate(-Math.PI / 2 + .04); persona({ t, x: 0, y: 0, s, ...P, look: [.2, -.4], brazos: 'abajo', ...o }); pop(); };
const camilla = (x, y, s = 1) => { push(); translate(x, y); scale(s); stroke([[-200, 0], [260, 0]], 14, { line: '#6a4a2a' }); stroke([[-200, -50], [260, -50]], 14, { line: '#6a4a2a' }); shape(rr(-190, -60, 440, 60, 16), { fill: '#8a6a3a' }); pop(); };
const jinete = (x, y, s = 1, col = '#0d1219') => { push(); translate(x, y); scale(s); shape(ell(0, -110, 130, 60, 18), { fill: col }); for (const dx of [-90, -40, 50, 100]) stroke([[dx, -80], [dx + (dx < 0 ? -8 : 8), 0]], 14, { line: col }); shape(noodle([100, -130], [160, -230], 0, 50, 36), { fill: col }); shape(ell(170, -240, 40, 26, 12), { fill: col }); shape(rr(-30, -250, 50, 130, 14), { fill: col }); shape(ell(-6, -278, 28, 30, 14), { fill: col }); pop(); };
const bolsita = (x, y, s = 1) => { push(); translate(x, y); scale(s); shape(ell(0, -30, 40, 36, 14), { fill: '#7a5a30' }); stroke([[-18, -62], [18, -62]], 8); dot(0, -24, 7, '#F2B84B'); pop(); };
const pala = (x, y, s = 1) => { push(); translate(x, y); scale(s); stroke([[0, -300], [0, 0]], 14, { line: '#6a4a2a' }); shape(rr(-34, -20, 68, 90, 12), { fill: '#8a8f96' }); pop(); };

// —— ESCENAS
const campamento = (t, u) => { cielo(['#6FA0CC', '#7FAED6', '#8FBCE0'], -400, 1150); montana(['#6a7c8e', '#4a5a6a']); for (let i = 0; i < 4; i++) pino(60 + i * 330, 1150, 1.2); suelo(1150, '#A9C4DC'); fillOnly(rect(-400, 1300, W + 800, 120), '#7FB8D9', { boil: 0 });
  tienda(190, 1560, 1.5); tienda(900, 1560, 1.3, '#a98a5a'); fardo(780, 1720, 1.3); fardo(880, 1740, 1.1, '#7a5a38'); fardo(700, 1745, 1);
  persona({ t, x: 540, y: 1800, s: 1, ...PROTA, look: [.5, .3], brazos: 'adelante', boca: { sm: .4 }, ceja: .2 }); nevada(t, 25, 120); };
const rastro = (t, u, modo) => { bosqueFondo(t); fillOnly(rect(-400, 1480, W + 800, 140), '#7FB8D9', { boil: 0 }); for (let i = 0; i < 6; i++) fillOnly(ell(120 + i * 150, 1700, 24, 12, 10), '#aebfcc', { boil: 0 });
  if (modo === 'agua') { fillOnly(ell(540, 1790, 380, 70, 20), '#7FB8D9', { boil: 0 }); stroke([[300, 1800], [780, 1790]], 5, { line: '#ffffff' }); }
  if (modo === 'huellas') persona({ t, x: 420, y: 1740, s: 1, ...PROTA, pose: 'arrodillada', look: [.9, .6], brazos: 'adelante', boca: { sm: .1 }, ceja: .3 });
  else if (modo === 'agua') persona({ t, x: 380, y: 1760, s: 1, ...PROTA, pose: 'arrodillada', look: [.9, .7], brazos: 'adelante', boca: { sm: .2 } });
  else persona({ t, x: 540, y: 1780, s: 1.15, ...PROTA, lid: 1, look: [.2, 0], brazos: 'abajo', boca: { sm: .1 }, ceja: -.1 });
  nevada(t, 22, 100); };
const ataque = (t, u, modo) => { bosqueFondo(t, ['#7E9EBA', '#92B0CA', '#A6C2DA']); tronco(760, 1500, 800); for (let i = 0; i < 7; i++) fillOnly(ell((i * 190 + t * 30) % 1300 - 100, 1100 + (i % 3) * 40, 220, 50, 20), 'rgba(255,255,255,.35)', { boil: .5 });
  if (modo === 'flecha') { flecha(790, 1180, 1, -.05); persona({ t, x: 380, y: 1800, s: 1, ...PROTA, look: [.9, -.2], brazos: 'arriba', boca: { o: .5 }, ceja: 1, temblor: 3 }); }
  if (modo === 'fardos') { fardo(300, 1700, 1.6); fardo(520, 1740, 1.3, '#7a5a38'); fardo(740, 1710, 1.5); flecha(840, 1560, .8, .4); }
  if (modo === 'huida') { for (let i = 0; i < 5; i++) persona({ t, x: 180 + i * 190 + Math.sin(window.q(t) * 6 + i) * 6, y: 1500 - i * 40, s: .55, ...PROTA, top: ['#6B4A2F', '#2F4A63', '#33452F', '#7a5a38', '#5a3a2a'][i], chal: null, face: 1, brazos: 'adelante', boca: { o: .3 }, ceja: .6 }); }
  nevada(t, 50, 300); };
const claro = (t, u, modo) => { cielo(['#76A6D0', '#86B4DA', '#9CC4E4'], -400, 1150); for (let i = 0; i < 8; i++) pino(-20 + i * 160, 1160 + (i % 2) * 30, 1.7); suelo(1160, '#A9C4DC');
  if (modo === 'camina') persona({ t, x: 300 + u * 60 + Math.sin(window.q(t) * 6) * 6, y: 1790, s: 1, ...PROTA, look: [.7, -.1], brazos: 'abajo', boca: { sm: .1 }, ceja: .1 });
  if (modo === 'osa') { persona({ t, x: 200, y: 1800, s: .85, ...PROTA, look: [.9, -.4], brazos: 'arriba', boca: { o: .8 }, ceja: 1, temblor: 3 }); osezno(560, 1790, 1.1); osezno(700, 1800, .9); osa(840 - Math.min(1, u * 1.5) * 40, 1820, .85, t); }
  if (modo === 'reac') { persona({ t, x: 540, y: 1900, s: 1.9, ...PROTA, look: [.9, -.3], brazos: 'abajo', boca: { o: .9 }, ceja: 1, lid: 0, temblor: 2 }); }
  nevada(t, 18, 90); };
const despues = (t, u) => { fondo('#0d1219'); if (u > .25) { cielo(['#6FA0CC', '#7FAED6', '#8FBCE0'], -400, 1150); suelo(1150, '#A9C4DC'); pino(120, 1160, 1.4); pino(960, 1160, 1.4); tendido(t, 760, 1790, HERIDO, 1, { boca: { sm: -.5 }, ceja: -.5 }); stroke([[400, 1700], [700, 1770]], 14, { line: '#aebfcc' }); nevada(t, 25, 100); } };
const ladera = (t, u, modo) => { cielo(modo === 'nubes' ? ['#4a5666', '#5c6878', '#7a8694'] : ['#7896B8', '#8AA8C6', '#9CBAD4'], -400, 1150); montana(['#7c8896', '#5a6674']); suelo(1150, '#A9C4DC'); shape([[-300, 1700], [1300, 1000], [1300, 2200], [-300, 2200]], { fill: '#B2CCE2' });
  if (modo === 'camilla') { for (const [dx, dy] of [[0, 0], [70, -26], [430, -150], [500, -176]]) persona({ t, x: 230 + dx + u * 90, y: 1730 + dy - u * 40, s: .5, ...PROTA, top: ['#2F4A63', '#33452F', '#7a5a38', '#5a3a2a'][(dx / 70) | 0 ? 1 : 0], chal: null, brazos: 'abajo', boca: { o: .2 }, ceja: -.3 }); camilla(560 + u * 90, 1590 - u * 40, 1.2); }
  if (modo === 'nubes') { for (let i = 0; i < 4; i++) shape(ell(180 + i * 250, 520 + (i % 2) * 90, 200, 80, 20), { fill: '#3a4452' }); tendido(t, 650, 1700, HERIDO, .9, { boca: { sm: -.4 } }); camilla(660, 1640, 1.3); }
  nevada(t, 50, 280); };
const provisorio = (t, u, modo) => { cielo(['#6682A4', '#7894B4', '#8CA8C6'], -400, 1150); for (let i = 0; i < 5; i++) pino(60 + i * 250, 1170, 1.2); suelo(1170, '#A9C4DC'); fillOnly(ell(540, 1500, 600, 60, 22), '#98B6D2', { boil: 0 });
  if (modo === 'paga') { persona({ t, x: 280, y: 1800, s: 1.1, ...CAPITAN, look: [.9, .2], brazos: 'adelante', boca: { sm: -.2 }, ceja: -.3 }); persona({ t, x: 800, y: 1800, s: 1.05, ...TRAIDOR, face: -1, look: [-.9, .4], brazos: 'adelante', boca: { sm: .5, skew: .5 } }); bolsita(540 + Math.sin(window.q(t) * 3) * 6, 1550, 1.4); }
  if (modo === 'pala') { for (let i = 0; i < 4; i++) persona({ t, x: 120 + i * 90 - u * 40, y: 1260 + i * 8, s: .38, ...PROTA, top: ['#2F4A63', '#33452F', '#7a5a38', '#5a3a2a'][i], chal: null, brazos: 'abajo' }); tendido(t, 560, 1800, HERIDO, 1, { boca: { sm: -.4 }, ceja: -.4 }); persona({ t, x: 860, y: 1820, s: 1, ...TRAIDOR, face: -1, look: [-.9, .1], brazos: 'abajo', boca: { sm: -.2 } }); pala(980, 1830, 1.1); }
  if (modo === 'monedas') { persona({ t, x: 540, y: 1900, s: 1.7, ...TRAIDOR, look: [.4, .4], brazos: 'abajo', boca: { sm: .6, skew: .5 }, ceja: -.3 }); }
  nevada(t, 40, 220); };
const tumba = (t, u, modo) => { cielo(['#2a3a55', '#34465f', '#3f5470'], -400, 1150); suelo(1150, '#A9C4DC'); fillOnly(rect(-400, 1480, W + 800, 600), '#6a4a32', { boil: 0 });
  if (modo === 'mira') { persona({ t, x: 700, y: 1450, s: .9, ...TRAIDOR, look: [-.9, -.3], brazos: 'abajo', boca: { sm: -.2 }, lid: .6 }); tendido(t, 440, 1640, HERIDO, 1.0, { boca: { sm: -.3 }, ceja: -.4 }); fillOnly(ell(560, 1650, 300, 40, 18), '#7a553a', { boil: .5 }); }
  if (modo === 'ojos') { fondo('#2a3a55'); shape(ell(540, 1100, 340, 190, 26), { fill: '#C99B78' }); for (const k of [-1, 1]) { fillOnly(ell(540 + k * 130, 1060, 100, 90, 20), '#fff', { boil: 0 }); dot(540 + k * 130, 1070, 32, INK); } fillOnly(ell(640 + 0, 1220 + Math.min(1, u) * 60, 14, 22, 10), '#bfe4f5', { boil: .3 }); stroke([[400, 960], [500, 940]], 14); stroke([[580, 940], [680, 960]], 14); }
  if (modo === 'tierra') { fillOnly(rect(-400, 1480, W + 800, 600), '#6a4a32', { boil: 0 }); shape(rr(240, 1560, 620, 200, 60), { fill: '#8a5e3c' }); shape(rr(300, 1480, 120, 120, 40), { fill: BRASA }); shape(rr(380, 1490, 340, 100, 40), { fill: BRASA }); for (let i = 0; i < 14; i++) dot(250 + (i * 71) % 600, ((t * 420 + i * 137) % 1500) + 100, 12, i % 3 ? '#8a5e3c' : NIEVE); }
  nevada(t, 14, 80); };
const arrastre = (t, u, modo) => { if (modo === 'mano') { cielo(['#2a3a55', '#3a4f6d', '#4c6685'], -400, 1150); suelo(1150, '#A9C4DC'); fillOnly(rect(-400, 1500, W + 800, 600), '#d6dfe7', { boil: 0 }); shape(ell(540, 1640, 420, 60, 22), { fill: '#6a4a32' }); const m = Math.min(1, u * 1.6); shape(noodle([540, 1650], [600 + m * 40, 1650 - m * 260], 20, 60, 44), { fill: '#C99B78' }); for (let k = 0; k < 4; k++) stroke([[600 + m * 40 + k * 14 - 20, 1650 - m * 260], [610 + m * 40 + k * 18 - 20, 1650 - m * 260 - 50]], 12, { line: INK }); }
  if (modo === 'surco') { cielo(['#6FA0CC', '#7FAED6', '#8FBCE0'], -400, 1150); for (let i = 0; i < 5; i++) pino(60 + i * 250, 1150, 1.1); suelo(1150, '#A9C4DC'); stroke([[-100, 1900], [300, 1850], [520, 1780]], 22, { line: '#aebfcc' }); push(); translate(560 + u * 60, 1800); rotate(-Math.PI / 2 + .06); persona({ t: Math.floor(t * 2.5) / 2.5, x: 0, y: 0, s: .95, ...HERIDO, look: [.8, .1], brazos: 'adelante', boca: { o: .3 }, ceja: -.6 }); pop(); }
  if (modo === 'aerea') { fondo('#B5CFE4'); for (let i = 0; i < 7; i++) fillOnly(ell(120 + i * 150, 300 + (i * 247) % 1400, 260, 70, 22), '#d4dee7', { boil: .5 }); for (let i = 0; i < 9; i++) pino(40 + (i * 311) % 1000, 400 + (i * 191) % 1300, .4); fillOnly(rect(-400, 960, W + 800, 90), '#7FB8D9', { boil: 0 }); const m = u * 500; stroke([[-100, 1500], [300, 1380], [540 + m * .2, 1100 + 1 * (500 - m) * .1]], 10, { line: '#aebfcc' }); dot(540 + m * .2, 1100 + (500 - m) * .1, 22, INK); }
  nevada(t, 30, 160); };
const sobrevivir = (t, u, modo) => { cielo(['#243448', '#2c4058', '#35506c'], -400, 1250); suelo(1250, '#A9C4DC'); for (let i = 0; i < 4; i++) pino(60 + i * 320, 1250, 1.2);
  if (modo === 'raices') { fondo('#2c4058'); suelo(1300, '#A9C4DC'); persona({ t, x: 420, y: 1790, s: 1.1, ...HERIDO, look: [.9, .6], brazos: 'adelante', boca: { o: .2, sm: -.2 }, ceja: -.4, sostiene: (x, y) => { for (let k = 0; k < 3; k++) stroke([[x + 6, y - 6], [x + 50 + k * 14, y - 40 + k * 20]], 10, { line: '#a98a5a' }); } }); }
  if (modo === 'pez') { fillOnly(rect(-400, 1400, W + 800, 700), '#7FB8D9', { boil: 0 }); persona({ t, x: 420, y: 1560, s: 1.0, ...HERIDO, pose: 'arrodillada', look: [.9, .6], brazos: 'adelante', boca: { o: .2 }, sostiene: (x, y) => { push(); translate(x + 60, y - 30 + Math.sin(window.q(t) * 8) * 10); rotate(.3); shape(ell(0, 0, 70, 26, 16), { fill: '#c4cdd6', shade: () => fillOnly(rect(-70, 0, 140, 30), '#8a96a4', { boil: .3 }) }); shape([[-70, 0], [-110, -26], [-110, 26]], { fill: '#a8b4c0' }); pop(); } }); }
  if (modo === 'fuego') { fillOnly(rect(-400, 1250, W + 800, 800), '#A9C4DC', { boil: 0 }); fogata(720, 1800, t, 1.3); persona({ t, x: 380, y: 1800, s: 1.05, ...HERIDO, pose: 'arrodillada', look: [.9, .3], brazos: 'cruzados', boca: { sm: -.3 }, ceja: -.4, temblor: 3, lid: .5 }); }
  if (modo === 'llama') { fondo('#1B2430'); fogata(540, 1700, t, 2.6); persona({ t, x: 160, y: 1900, s: 1.9, ...HERIDO, look: [.95, .2], brazos: 'abajo', boca: { sm: -.2 }, ceja: -.3, lid: .4, temblor: 2 }); }
  nevada(t, 20, 90); };
const cresta = (t, u, modo) => { cielo(modo === 'siluetas' ? ['#F2B84B', '#E08A3A', '#C8562E'] : ['#6a7c8e', '#8a9aa8', '#aab8c4'], -400, 1250); suelo(1250, modo === 'siluetas' ? '#2a2f3a' : '#A9C4DC'); montana(['#4a5a6a', '#33414f']);
  if (modo === 'pie') { suelo(1250, '#A9C4DC'); push(); translate(0, 0); persona({ t, x: 480 - (1 - Math.min(1, u * 2)) * 0, y: 1800, s: 1.1, ...HERIDO, brazos: 'abajo', look: [.5, -.2], boca: { o: .3 }, ceja: .2, inclina: 0, baston: 1 }); pop(); }
  if (modo === 'giro') { persona({ t, x: 400, y: 1800, s: 1.1, ...HERIDO, face: -1, look: [.9, -.1], brazos: 'abajo', boca: { o: .6 }, ceja: 1, lid: 0, temblor: 2 }); }
  if (modo === 'siluetas') { for (let i = 0; i < 4; i++) jinete(140 + i * 260, 1200 + (i % 2) * 24, .6 + (i % 2) * .12); persona({ t, x: 540, y: 1900, s: .8, ...HERIDO, face: -1, look: [.9, -.4], brazos: 'abajo' }); }
  if (modo === 'flecha') { tronco(740, 1700, 900); flecha(780, 1260, 1, -.05); persona({ t, x: 300, y: 1800, s: 1.05, ...HERIDO, look: [.9, -.1], brazos: 'abajo', boca: { o: .4 }, ceja: .8, temblor: 3 }); for (let i = 0; i < 3; i++) jinete(940 + i * 20, 1150 - i * 30, .35, '#1B2430'); }
  nevada(t, 25, 160); };

export const ESCENAS = {
  campamento, huellas: (t, u) => rastro(t, u, 'huellas'), agua: (t, u) => rastro(t, u, 'agua'), escucha: (t, u) => rastro(t, u, 'escucha'),
  flecha: (t, u) => ataque(t, u, 'flecha'), fardos: (t, u) => ataque(t, u, 'fardos'), huida: (t, u) => ataque(t, u, 'huida'),
  camina: (t, u) => claro(t, u, 'camina'), osa: (t, u) => claro(t, u, 'osa'), reac: (t, u) => claro(t, u, 'reac'), despues,
  camilla: (t, u) => ladera(t, u, 'camilla'), nubes: (t, u) => ladera(t, u, 'nubes'),
  paga: (t, u) => provisorio(t, u, 'paga'), pala: (t, u) => provisorio(t, u, 'pala'), monedas: (t, u) => provisorio(t, u, 'monedas'),
  mira: (t, u) => tumba(t, u, 'mira'), ojos: (t, u) => tumba(t, u, 'ojos'), tierra: (t, u) => tumba(t, u, 'tierra'),
  mano: (t, u) => arrastre(t, u, 'mano'), surco: (t, u) => arrastre(t, u, 'surco'), aerea: (t, u) => arrastre(t, u, 'aerea'),
  raices: (t, u) => sobrevivir(t, u, 'raices'), pez: (t, u) => sobrevivir(t, u, 'pez'), fuego: (t, u) => sobrevivir(t, u, 'fuego'), llama: (t, u) => sobrevivir(t, u, 'llama'),
  pie: (t, u) => cresta(t, u, 'pie'), giro: (t, u) => cresta(t, u, 'giro'), siluetas: (t, u) => cresta(t, u, 'siluetas'), flechaFin: (t, u) => cresta(t, u, 'flecha')
};

export const PLANOS = [
  { frase: 3, escena: 'campamento', cam: [540, 1300, 1.0, 1.15], musica: 'calma', tag: ['FRONTERA SALVAJE · 1823', 'cazadores de pieles'] },
  { frase: 5, escena: 'huellas', cam: [440, 1500, 1.0, 1.2], wipe: true, musica: 'calma', tag: ['BOSQUE', 'el que lee el bosque'] },
  { frase: 6, escena: 'agua', cam: [400, 1550, 1.0, 1.2], musica: 'calma' },
  { frase: 6, t: 13.7, escena: 'escucha', cam: [540, 1550, 1.3, 1.6], musica: 'calma' },
  { frase: 7, escena: 'flecha', cam: [560, 1450, 1.0, 1.2], wipe: true, musica: 'tension', temblor: .3 },
  { frase: 8, escena: 'fardos', cam: [540, 1550, 1.0, 1.2], musica: 'tension' },
  { frase: 8, t: 19.0, escena: 'huida', cam: [540, 1400, 1.0, 1.2], musica: 'tension' },
  { frase: 9, escena: 'camina', cam: [540, 1500, 1.0, 1.2], wipe: true, musica: 'tension' },
  { frase: 11, escena: 'osa', cam: [560, 1400, 1.0, 1.3], musica: 'panico', temblor: .4 },
  { frase: 11, t: 25.6, escena: 'reac', cam: [540, 1500, 1.2, 1.5], musica: 'panico' },
  { frase: 12, escena: 'despues', cam: [700, 1650, 1.0, 1.25], wipe: true, musica: 'silencio', tag: ['HERIDO', 'no puede caminar'] },
  { frase: 13, escena: 'camilla', cam: [540, 1500, 1.0, 1.2], wipe: true, musica: 'tension' },
  { frase: 14, escena: 'nubes', cam: [600, 1300, 1.0, 1.25], musica: 'tension' },
  { frase: 15, escena: 'paga', cam: [540, 1550, 1.0, 1.25], wipe: true, musica: 'tension', tag: ['CAMPAMENTO PROVISORIO', 'el que se queda por dinero'] },
  { frase: 16, escena: 'pala', cam: [600, 1500, 1.0, 1.25], musica: 'tension' },
  { frase: 17, escena: 'monedas', cam: [540, 1500, 1.2, 1.5], musica: 'tension' },
  { frase: 18, escena: 'mira', cam: [620, 1500, 1.0, 1.25], wipe: true, musica: 'tension' },
  { frase: 19, escena: 'ojos', cam: [540, 1100, 1.0, 1.3], musica: 'silencio', temblor: .3 },
  { frase: 20, escena: 'tierra', cam: [540, 1500, 1.0, 1.3], musica: 'silencio', temblor: .4 },
  { frase: 21, escena: 'mano', cam: [580, 1500, 1.0, 1.3], wipe: true, musica: 'tema' },
  { frase: 22, escena: 'surco', cam: [540, 1650, 1.0, 1.2], musica: 'tema' },
  { frase: 24, escena: 'aerea', cam: [540, 1200, 1.0, 1.3], wipe: true, musica: 'tema', tag: ['DISTANCIA', 'cientos de kilómetros'] },
  { frase: 25, escena: 'surco', cam: [560, 1700, 1.2, 1.5], musica: 'tema' },
  { frase: 26, escena: 'raices', cam: [440, 1600, 1.0, 1.25], wipe: true, musica: 'calma' },
  { frase: 26, t: 62.5, escena: 'pez', cam: [440, 1550, 1.0, 1.25], musica: 'calma' },
  { frase: 27, escena: 'fuego', cam: [560, 1600, 1.0, 1.25], musica: 'calma' },
  { frase: 28, escena: 'llama', cam: [540, 1550, 1.0, 1.3], musica: 'calma', temblor: .2 },
  { frase: 29, escena: 'pie', cam: [500, 1550, 1.0, 1.25], wipe: true, musica: 'tension' },
  { frase: 30, escena: 'giro', cam: [420, 1550, 1.3, 1.6], musica: 'panico', temblor: .4 },
  { frase: 31, escena: 'siluetas', cam: [540, 1450, 1.0, 1.25], musica: 'panico' },
  { frase: 31, t: 76.8, escena: 'flechaFin', cam: [620, 1500, 1.0, 1.25], musica: 'panico', temblor: .3 }
];
