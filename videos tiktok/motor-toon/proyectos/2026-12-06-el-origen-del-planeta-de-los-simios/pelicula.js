// pelicula.js · EL ORIGEN DEL PLANETA DE LOS SIMIOS (2011) · chimpancé y orangután originales con persona() + orejas en el gancho `sostiene`
import { W, H, INK, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, noodle, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';

export const TITULO = 'EL ORIGEN DEL\nPLANETA\nDE LOS SIMIOS';
export const SUB = '2011';
export const GENERO = 'ciencia ficción';
export const PALETA = { acento: '#E08A2E', oscuro: '#1E2B2A', claro: '#EDE6D6' };
export const PORTAL = ['#7FD1B9', '#F2C14E', '#9B7FD1'];

const AMBAR = '#E08A2E', BOSQUE = '#1E2B2A', MARFIL = '#EDE6D6', MUSGO = '#5E7A4A', MOSTAZA = '#C9A23A', CAFE = '#3E2A1E', CARA = '#C9A27E';
const fondo = c => fillOnly(rect(-400, -400, W + 800, H + 800), c, { boil: 0 });
const suelo = (y, c) => fillOnly(rect(-400, y, W + 800, 1200), c, { boil: 0 });
const mov = t => Math.sin(window.q(t) * 5);

// —— FICHA DE CONTINUIDAD
const CHIMP = { piel: CARA, pelo: CAFE, peinado: 'corto', top: CAFE, pant: CAFE, zap: CARA, lid: .1 };
const TU_CRIA = { ...CHIMP, s: .55 };
const TU = { ...CHIMP, top: MUSGO, s: .95 };               // joven, suéter verde musgo
const TU_REFUGIO = { ...CHIMP, s: .95 };                   // sin suéter
const MADRE = { ...CHIMP, pelo: '#4a3426', top: '#4a3426', pant: '#4a3426', s: 1 };
const CIENT = { piel: '#E6C3A3', pelo: '#6a4a32', peinado: 'corto', top: '#8FB7D6', chal: '#f6f6f6', pant: '#4a4f5a', zap: '#2a2228', lentes: 1, barba: 'rgba(90,70,60,.35)' };
const ABUELO = { piel: '#ecc9a6', pelo: '#e6e6e6', peinado: 'calvo', top: MOSTAZA, pant: '#8a8d92', zap: '#3a2a20', lid: .5 };
const VECINO = { piel: '#d9a088', pelo: '#d9a088', peinado: 'calvo', top: '#2A3A5C', pant: '#3a3d48', zap: '#1b1422', lid: .3 };
const GUARDIA = { piel: '#ecc9a6', pelo: '#15151a', peinado: 'corto', top: '#6E7470', pant: '#5a605c', zap: '#15151a', lid: .3 };
const ORANGU = { piel: '#B5562A', pelo: '#B5562A', peinado: 'calvo', top: '#B5562A', pant: '#B5562A', zap: '#8a3e1c', lid: .6, s: 1.05 };

const orejaR = (x, y, r, col) => { shape(ell(x, y, r, r, 18), { fill: col }); fillOnly(ell(x + 3, y, r * .55, r * .55, 14), CARA, { boil: .3 }); };
function mono(base, t, o = {}) {
  const orang = base === ORANGU;
  return persona({ t, ...base, ...o, sostiene: () => {
    push(); translate(26, -480);
    if (orang) { shape(ell(-70, 10, 26, 24, 14), { fill: '#8a3e1c' }); shape(ell(30, 70, 70, 50, 18), { fill: '#d98a54' }); shape(spline([[-96, -20], [-110, 90], [-40, 140], [20, 110], [-30, 20]]), { fill: '#8a3e1c' }); shape(ell(112, 20, 22, 30, 12), { fill: '#d98a54' }); }
    else { orejaR(-88, -2, 30, base.pelo); orejaR(64, -118, 22, base.pelo); shape(spline([[-40, -108], [60, -118], [96, -70], [40, -92], [-30, -84]]), { fill: base.pelo }); }
    pop();
    if (base === TU && o.bolsillo !== false) shape(rr(-40, -250, 80, 56, 10), { fill: '#4a6238' });
  } });
}
const humano = (base, t, o = {}) => persona({ t, ...base, ...o });

// —— objetos
const frasco = (x, y, s = 1, glow = 0) => { push(); translate(x, y); scale(s); shape(rr(-50, -130, 100, 130, 24), { fill: 'rgba(237,230,214,.9)', shade: () => fillOnly(rect(-50, -90 + glow * 8, 100, 100), AMBAR, { boil: .3 }) }); shape(rr(-34, -170, 68, 44, 8), { fill: '#fff' }); pop(); };
const jeringa = (x, y, s = 1, rot = -.6, p = 0) => { push(); translate(x, y); rotate(rot); scale(s); shape(rr(-30, -200, 60, 260, 12), { fill: 'rgba(237,230,214,.92)', shade: () => fillOnly(rect(-30, -120 + p * 90, 60, 200), AMBAR, { boil: .3 }) }); stroke([[0, 60], [0, 150]], 8); stroke([[-44, -200], [44, -200]], 12); stroke([[0, -200], [0, -270 + p * 70]], 12); pop(); };
const jaula = (x, y, w, h, col = '#8a9096') => { for (let i = 0; i <= 7; i++) stroke([[x + i * w / 7, y], [x + i * w / 7, y + h]], 12, { line: col }); stroke([[x - 6, y], [x + w + 6, y]], 16, { line: col }); stroke([[x - 6, y + h], [x + w + 6, y + h]], 16, { line: col }); };
const tubos = (t, c = '#dfe9ee') => { for (let i = 0; i < 3; i++) fillOnly(rect(80 + i * 380, 120, 300, 26), i === 1 && mov(t) > 0 ? '#fff' : c, { boil: 0 }); };
const arbol = (x, y, s = 1) => { push(); translate(x, y); scale(s); shape(spline([[-60, 0], [-40, -300], [-90, -520], [90, -520], [40, -300], [60, 0]]), { fill: '#6a4a30' }); shape(ell(0, -700, 300, 230, 22), { fill: '#3f6a3a', shade: () => fillOnly(ell(90, -640, 220, 150, 18), '#2d5130', { boil: .3 }) }); pop(); };
const ventRedonda = (x, y, r, t, vista = true) => { shape(ell(x, y, r + 26, r + 26, 28), { fill: '#f4f1ea' }); shape(ell(x, y, r, r, 28), { fill: '#9fd0e6' }); if (vista) { shape(ell(x + 40, y + 20, r * .7, r * .6, 20), { fill: '#3f6a3a' }); } stroke([[x - r, y], [x + r, y]], 10); stroke([[x, y - r], [x, y + r]], 10); };
const piano = (x, y, s = 1, polvo = 0) => { push(); translate(x, y); scale(s); shape(rr(-260, -400, 520, 400, 20), { fill: '#6a3f22', shade: () => fillOnly(rect(80, -400, 200, 400), '#4f2e18', { boil: .3 }) }); shape(rr(-240, -230, 480, 60, 6), { fill: '#f6f2e6' }); for (let i = 0; i < 9; i++) stroke([[-200 + i * 50, -230], [-200 + i * 50, -170]], 5); if (polvo) for (let i = 0; i < 6; i++) fillOnly(ell(-200 + i * 80, -402, 30, 8, 10), 'rgba(200,200,200,.8)', { boil: 0 }); pop(); };
const auto = (x, y, s = 1) => { push(); translate(x, y); scale(s); shape(spline([[-300, 0], [-310, -100], [-200, -150], [-120, -260], [100, -260], [200, -150], [320, -120], [330, 0]]), { fill: '#C0392B', shade: () => fillOnly(rect(-310, -60, 650, 60), '#962b20', { boil: .3 }) }); shape(spline([[-100, -150], [-80, -230], [90, -230], [150, -150]]), { fill: '#9fd0e6' }); for (const k of [-190, 200]) { shape(ell(k, 6, 62, 62, 20), { fill: '#222' }); dot(k, 6, 22, '#aaa'); } pop(); };
const bloques = (x, y, n) => { const c = ['#E08A2E', '#7FD1B9', '#F2C14E', '#9B7FD1', '#C0392B']; for (let i = 0; i < n; i++) shape(rect(x - 60 + (i % 2) * 6, y - 70 * (i + 1), 120, 70), { fill: c[i % 5] }); };
const barrotesVent = (x, y, w, h) => { shape(rect(x, y, w, h), { fill: '#7a8a96' }); for (let i = 1; i < 5; i++) stroke([[x + i * w / 5, y], [x + i * w / 5, y + h]], 14, { line: '#2a2f33' }); };
const cerebro = (x, y, s, glow) => { push(); translate(x, y); scale(s); shape(spline([[-200, 220], [-260, 0], [-200, -200], [0, -300], [220, -220], [280, -20], [210, 120], [120, 220], [150, 380], [-120, 380]]), { fill: CAFE }); shape(spline([[-130, -120], [0, -200], [140, -150], [160, 0], [60, 80], [-100, 60], [-160, -30]]), { fill: glow ? AMBAR : '#7a5a46', shade: () => { stroke([[-80, -100], [-20, -20], [-90, 30]], 8, { line: glow ? '#fff3d0' : '#5a4030' }); stroke([[40, -120], [30, -30], [100, 20]], 8, { line: glow ? '#fff3d0' : '#5a4030' }); } }); pop(); };

// —— ESCENAS
const lab = (t, u, { frascoI = false } = {}) => {
  fondo(MARFIL); suelo(1450, '#b8c4cc'); tubos(t); jaula(60, 380, 420, 720); jaula(600, 380, 420, 720);
  shape(rr(300, 1250, 480, 300, 20), { fill: '#cfe0ea', shade: () => fillOnly(rect(300, 1250, 480, 80), '#aebfcc', { boil: .3 }) });
  mono(TU_CRIA, t, { x: 540, y: 1470, look: [.5, .1], brazos: 'abajo', boca: { sm: .3 }, ceja: .5, blink: mov(t) > .96 });
  shape(rr(400, 1380, 280, 90, 30), { fill: '#8FB7D6' });
  fillOnly(rect(120, 1560, 840, 70), '#8a9096', { boil: 0 });
  frasco(frascoI ? 540 : 820, 1620, frascoI ? 2.2 : 1.1, mov(t));
};
const madre = (t, u) => {
  fondo('#c9d4d8'); suelo(1500, '#9aa6ac'); tubos(t, '#eef4f6'); jaula(120, 300, 840, 1200, '#6f767c');
  mono(MADRE, t, { x: 540, y: 1700, s: 1.15, look: [.2, .2], brazos: 'abajo', boca: { sm: .9 }, ceja: .7, lid: .5 + .1 * mov(t) });
  for (let i = 0; i <= 7; i++) stroke([[120 + i * 120, 300], [120 + i * 120, 1500]], 14, { line: '#6f767c' });
};
const cerebroEsc = (t, u) => {
  fondo(MARFIL); fillOnly(ell(540, 900, 520, 520, 40), '#f6e7c8', { boil: 0 }); cerebro(540, 1020, 1.5, u > .25);
  if (u > .25) for (let i = 0; i < 6; i++) dot(540 + Math.cos(t * 2 + i) * 400, 900 + Math.sin(t * 2 + i * 1.3) * 340, 9, AMBAR);
  if (u > .25) frasco(880, 1560, .8, 1);
};
const alarma = (t, u, { vacias = false } = {}) => {
  const on = Math.floor(window.q(t) * 3) % 2 === 0; fondo(on ? '#4a1818' : BOSQUE); suelo(1450, '#2a2f33');
  shape(ell(540, 160, 90, 60, 18), { fill: on ? '#ff3b30' : '#7a1a14' }); if (on) fillOnly(ell(540, 160, 300, 220, 22), 'rgba(255,60,50,.25)', { boil: 0 });
  jaula(60, 400, 420, 800, '#3a4044'); jaula(600, 400, 420, 800, '#3a4044');
  if (vacias) { stroke([[480, 420], [560, 500]], 14, { line: '#3a4044' }); stroke([[600, 420], [540, 520]], 14, { line: '#3a4044' }); }
  else { mono(TU_CRIA, t, { x: 270, y: 1170, look: [.2, 0], brazos: 'abajo', boca: { o: .3 }, ceja: -.3, temblor: 3 }); }
};
const cientCaja = (t, u, { reac = false } = {}) => {
  fondo('#1c2424'); suelo(1500, '#2a2f33'); shape(rr(560, 700, 360, 760, 20), { fill: '#4a5258' });
  const xx = 400 + Math.min(1, u * 1.2) * 180;
  humano(CIENT, t, { x: xx, y: 1760, s: 1.1, look: [.8, .1], brazos: 'adelante', boca: { sm: -.3 }, ceja: -.4, lid: .1 });
  push(); translate(xx + 140, 1420); rotate(.05 * mov(t)); shape(rr(-90, -90, 180, 170, 10), { fill: '#b98a56' }); for (const k of [-40, 0, 40]) dot(k, -20, 7, INK); pop();
  if (reac) { fondo('#2a1f18'); shape(rr(200, 600, 700, 700, 24), { fill: '#b98a56' }); for (let i = 0; i < 4; i++) fillOnly(rect(360 + i * 100, 880, 60, 44), INK, { boil: 0 }); dot(450, 900, 14, AMBAR); dot(550, 900, 14, AMBAR); }
};
const casa = (t, u) => {
  cielo(['#9fd0e6', '#bfe0ee', '#dff0f6'], -400, 1100); suelo(1350, '#7aa05a'); arbol(900, 1450, 1.3);
  shape(rect(80, 600, 640, 750), { fill: '#a8794a', shade: () => { for (let i = 0; i < 9; i++) fillOnly(rect(80, 640 + i * 80, 640, 8), '#8a5e36', { boil: 0 }); } });
  shape([[40, 610], [400, 380], [760, 610]], { fill: '#6a3f22' }); ventRedonda(400, 540, 70, t); shape(rr(300, 1100, 200, 250, 10), { fill: '#f4f1ea' });
  humano(ABUELO, t, { x: 620, y: 1800, s: 1.05, look: [-.3, .3], brazos: 'abajo', boca: { sm: .4 }, ceja: .6, lid: .5 });
};
const atico = (t, u) => {
  fondo('#d9b88a'); suelo(1500, '#8a5e36'); ventRedonda(540, 760, 260, t); arbol(540, 1100, .9);
  mono(TU, t, { x: 540, y: 1780, s: 1.15, look: [.2, -.2], brazos: 'abajo', boca: { sm: .6 }, ceja: .4, face: -1 });
};
const cocina = (t, u, { bl = 0, senas = true } = {}) => {
  fondo('#e6d5a8'); suelo(1450, '#8a5e36'); ventana(80, 300, 280, 380);
  mesa(560, 1500, 520, 240, '#8a5a2b');
  mono(TU, t, { x: 330, y: 1780, look: [.8, 0], brazos: senas && mov(t) > 0 ? 'arriba' : 'adelante', boca: { sm: .7, o: .1 }, ceja: .5, face: 1 });
  humano(CIENT, t, { x: 900, y: 1780, s: 1, face: -1, look: [-.8, 0], brazos: 'abajo', boca: { o: bl ? .6 : .2 }, ceja: bl ? 1 : .2 });
  if (bl) bloques(660, 1500, Math.min(7, 1 + Math.floor(bl * 6)));
  else { humano(ABUELO, t, { x: 780, y: 1500, s: .8, face: -1, pose: 'pie', look: [-.5, 0], boca: { sm: .5 }, ceja: .3 }); }
};
const reacCient = (t, u) => { fondo('#e6d5a8'); suelo(1550, '#8a5e36'); humano(CIENT, t, { x: 560, y: 1800, s: 1.5, face: -1, look: [-.6, .1], brazos: 'arriba', boca: { o: .8 }, ceja: 1, lid: 0 }); };
const jerin = (t, u, { insert = false } = {}) => {
  fondo('#d9b88a'); suelo(1500, '#8a5e36');
  if (insert) { fillOnly(ell(540, 960, 460, 460, 36), '#f6e7c8', { boil: 0 }); jeringa(540, 1200, 2.2, -.8 + .15 * mov(t), Math.min(1, u * 1.6)); frasco(210, 1120, 1, 1); return; }
  humano(CIENT, t, { x: 320, y: 1780, look: [.8, .3], brazos: 'adelante', boca: { sm: -.2 }, ceja: -.3 });
  humano(ABUELO, t, { x: 800, y: 1780, face: -1, look: [-.5, 0], brazos: 'abajo', boca: { sm: .2 }, ceja: .4, lid: .6 });
  frasco(560, 1560, 1.2, 1); jeringa(500, 1380, .9, -.9, u);
};
const pianoEsc = (t, u, { abrazo = false, polvo = false } = {}) => {
  fondo(polvo ? '#8a8a7a' : '#d9b88a'); suelo(1500, polvo ? '#5a5a52' : '#8a5e36'); piano(540, 1500, 1.35, polvo);
  if (polvo) { humano(ABUELO, t, { x: 880, y: 1800, s: 1, face: -1, look: [-.8, .3], brazos: 'abajo', boca: { sm: -.5 }, ceja: -.4 }); return; }
  humano(ABUELO, t, { x: abrazo ? 400 : 540, y: 1790, s: 1, pose: abrazo ? 'pie' : 'sentada', look: [.3, -.1], brazos: abrazo ? 'abajo' : 'adelante', boca: { sm: 1 }, ceja: .7, lid: .1 });
  if (!abrazo) for (let i = 0; i < 5; i++) text('♪', 300 + i * 120 + Math.sin(t * 3 + i) * 10, 900 - ((t * 120 + i * 90) % 400), { font: '800 60px "Baloo 2"', fill: AMBAR });
  else mono(TU, t, { x: 700, y: 1790, face: -1, look: [-.5, 0], brazos: 'adelante', boca: { sm: .9 }, ceja: .6 });
};
const calle = (t, u, { auto: a = true, vecino = false } = {}) => {
  cielo(['#b9bdc2', '#cfd3d8', '#e2e5e8'], -400, 1000); suelo(1250, '#7aa05a'); suelo(1520, '#6a6f75');
  shape(rect(40, 560, 520, 700), { fill: '#a8794a' }); shape([[0, 570], [300, 380], [600, 570]], { fill: '#6a3f22' }); ventRedonda(300, 520, 56, t);
  auto(700, 1700, 1.05);
  if (!vecino) humano(ABUELO, t, { x: 280, y: 1800, top: '#8FB7D6', look: [Math.sin(t * 2), 0], brazos: 'abajo', boca: { o: .2 }, ceja: .8, lid: .1 });
  else { humano(VECINO, t, { x: 360, y: 1800, s: 1.15, look: [.8, 0], brazos: mov(t) > 0 ? 'arriba' : 'adelante', boca: { o: .8 }, ceja: -1, temblor: 3 }); humano(ABUELO, t, { x: 720, y: 1800, s: .95, face: -1, top: '#8FB7D6', look: [-.5, 0], boca: { o: .3 }, ceja: .8, inclina: -.1 }); }
};
const ventanaChimp = (t, u) => {
  fondo('#d9b88a'); suelo(1500, '#8a5e36'); ventRedonda(540, 800, 360, t, false);
  fillOnly(ell(540, 800, 340, 340, 28), '#9fd0e6', { boil: 0 }); humano(VECINO, t, { x: 280, y: 1020, s: .35, look: [.5, 0], boca: { o: .8 }, ceja: -1 });
  mono(TU, t, { x: 540, y: 1880, s: 1.6, look: [.3, .1], brazos: 'arriba', boca: { o: .5 }, ceja: 1, lid: 0, temblor: 2 });
};
const salto = (t, u) => {
  cielo(['#b9bdc2', '#cfd3d8', '#e2e5e8'], -400, 1250); suelo(1250, '#7aa05a'); suelo(1520, '#6a6f75');
  shape(rect(40, 360, 520, 600), { fill: '#a8794a' }); shape([[0, 370], [300, 200], [600, 370]], { fill: '#6a3f22' });
  const k = Math.min(1, u * 1.1); const x = 340 + k * 330, y = 420 + Math.sin(k * Math.PI) * -200 + k * 1000;
  push(); translate(x, y); rotate(.5 + k * 1.2); scale(1.4); shape(spline([[-60, -90], [60, -90], [70, 70], [0, 110], [-70, 70]]), { fill: CAFE }); shape(ell(0, -110, 44, 44, 16), { fill: CAFE }); dot(14, -116, 9, AMBAR); stroke([[-60, -50], [-130, -120]], 22, { line: CAFE }); stroke([[60, -50], [130, 20]], 22, { line: CAFE }); pop();
  humano(VECINO, t, { x: 840, y: 1800, face: -1, look: [-.5, 0], boca: { o: .8 }, ceja: -1 });
};
const reacTu = (t, u, { frio = false } = {}) => { fondo(frio ? '#2a3332' : '#d9b88a'); mono(frio ? TU_REFUGIO : TU, t, { x: 540, y: 1900, s: 1.8, look: [.3, .1], brazos: 'abajo', boca: { o: .3 }, ceja: frio ? -.3 : 1, lid: 0, temblor: frio ? 5 : 2 }); };
const camioneta = (t, u) => {
  fondo('#0b0f0f'); const k = u; if (u < .35) { text('¡AAAH!', 540, 900, { font: '800 140px "Baloo 2"', fill: '#fff' }); return; }
  cielo(['#5a6a66', '#7a8a84'], -400, 1150); suelo(1150, '#3a3f3e'); stroke([[540, 1150], [540, 1900]], 12, { line: '#cfd3d8' });
  push(); translate(540 + (u - .35) * -200, 1500 - (u - .35) * 600); scale(1.6 - (u - .35) * 1.2); shape(rr(-240, -240, 480, 240, 24), { fill: '#f4f4f0' }); shape(rr(-170, -340, 280, 120, 20), { fill: '#9fd0e6' }); pop();
  if (u > .7) { shape(rect(140, 700, 800, 740), { fill: '#6e7470' }); shape(rect(180, 740, 340, 700), { fill: '#5a605c' }); shape(rect(560, 740, 340, 700), { fill: '#5a605c' }); }
};
const jaulas = (t, u, { agua = false, otros = false } = {}) => {
  fondo('#5a605c'); suelo(1500, '#3a3f3e'); tubos(t, '#d8e0d0'); jaula(100, 360, 880, 1130, '#2a2f33');
  if (otros) { for (const [x, y] of [[250, 1300], [420, 1240], [820, 1290]]) mono({ ...CHIMP, pelo: '#5a4638', top: '#5a4638', pant: '#5a4638' }, t, { x, y: y + 200, s: .7, brazos: 'cruzados', look: [.6, 0], boca: { sm: -.5 }, ceja: -.6 }); }
  mono(TU_REFUGIO, t, { x: otros ? 620 : 700, y: 1800, s: 1, look: [-.4, .3], brazos: 'cruzados', boca: { sm: -.6 }, ceja: -.2, sudor: 1 });
  if (agua) { humano(GUARDIA, t, { x: 220, y: 1800, s: 1.1, look: [.7, 0], brazos: 'adelante', boca: { sm: .9, skew: .4 }, ceja: -.9 }); stroke([[400, 1500], [560, 1520], [650, 1620]], 22, { line: '#7FD1E0' }); for (let i = 0; i < 6; i++) dot(560 + ((t * 300 + i * 60) % 120), 1600 + (i % 3) * 40, 10, '#bfeaf2'); }
};
const patio = (t, u, { ventanaAlta = false, jerarq = false, orang = false } = {}) => {
  fondo('#6e7470'); suelo(1520, '#4a4f4c');
  if (ventanaAlta) { barrotesVent(300, 200, 480, 560); fillOnly(rect(320, 220, 440, 520), '#cfe3ee', { boil: 0 }); for (let i = 1; i < 5; i++) stroke([[300 + i * 96, 200], [300 + i * 96, 760]], 14, { line: '#2a2f33' }); mono(TU_REFUGIO, t, { x: 540, y: 1800, s: 1.1, look: [.2, -.6], brazos: 'abajo', boca: { sm: -.2 }, ceja: .2, lid: .3 }); return; }
  if (jerarq) { for (const [x, i] of [[250, 0], [540, 1], [830, 2]]) mono({ ...CHIMP, pelo: '#5a4638', top: '#5a4638', pant: '#5a4638' }, t, { x, y: 1800, s: i === 1 ? 1.15 : .8, look: [.6, .3], brazos: i === 1 ? 'adelante' : 'abajo', boca: { sm: i === 1 ? .8 : -.3 }, ceja: i === 1 ? -.5 : .2 }); shape(rr(430, 1560, 220, 40, 10), { fill: '#d98a54' }); return; }
  jaula(100, 300, 380, 1200, '#2a2f33'); jaula(600, 300, 380, 1200, '#2a2f33');
  mono(ORANGU, t, { x: 290, y: 1800, face: 1, look: [.7, .1], brazos: orang && mov(t) > 0 ? 'arriba' : 'adelante', boca: { sm: .5 }, ceja: .2, lid: .6 });
  mono(TU_REFUGIO, t, { x: 800, y: 1800, face: -1, look: [-.8, 0], brazos: 'abajo', boca: { o: orang ? .6 : .1 }, ceja: orang ? 1 : .2, lid: orang ? 0 : .3 });
};
const reacOran = (t, u) => { fondo('#6e7470'); mono(ORANGU, t, { x: 540, y: 1900, s: 1.8, look: [.5, .1], brazos: 'arriba', boca: { sm: .5 }, ceja: .2, lid: .6 }); };

export const ESCENAS = {
  lab: (t, u) => lab(t, u), frascoL: (t, u) => lab(t, u, { frascoI: true }), madre, cerebro: cerebroEsc,
  alarma: (t, u) => alarma(t, u), vacias: (t, u) => alarma(t, u, { vacias: true }), caja: (t, u) => cientCaja(t, u), reacCaja: (t, u) => cientCaja(t, u, { reac: true }),
  casa, atico, senas: (t, u) => cocina(t, u), torre: (t, u) => cocina(t, u, { bl: u, senas: false }), reacCient, jerin: (t, u) => jerin(t, u), jerinI: (t, u) => jerin(t, u, { insert: true }),
  piano: (t, u) => pianoEsc(t, u), abrazo: (t, u) => pianoEsc(t, u, { abrazo: true }), pianoPolvo: (t, u) => pianoEsc(t, u, { polvo: true }),
  calle: (t, u) => calle(t, u), pelea: (t, u) => calle(t, u, { vecino: true }), ventanaChimp, salto, reacTu: (t, u) => reacTu(t, u), reacFrio: (t, u) => reacTu(t, u, { frio: true }),
  camioneta, jaulas: (t, u) => jaulas(t, u), agua: (t, u) => jaulas(t, u, { agua: true }), otros: (t, u) => jaulas(t, u, { otros: true }),
  vent: (t, u) => patio(t, u, { ventanaAlta: true }), jerarq: (t, u) => patio(t, u, { jerarq: true }), patio: (t, u) => patio(t, u), patioSena: (t, u) => patio(t, u, { orang: true }), reacOran
};

export const PLANOS = [
  { frase: 3, escena: 'lab', cam: [540, 1250, 1.0, 1.25], musica: 'tema', tag: ['SAN FRANCISCO · LABORATORIO', 'ensayo clínico'] },
  { frase: 4, escena: 'frascoL', cam: [540, 1350, 1.2, 1.5], musica: 'calma' },
  { frase: 5, escena: 'madre', cam: [540, 1300, 1.0, 1.2], wipe: true, musica: 'calma' },
  { frase: 6, escena: 'cerebro', cam: [540, 1000, 1.0, 1.25], musica: 'calma', tag: ['REMEDIO', 'ya está en ti'] },
  { frase: 7, escena: 'alarma', cam: [540, 900, 1.0, 1.2], wipe: true, musica: 'tension' },
  { frase: 8, escena: 'vacias', cam: [540, 800, 1.0, 1.3], musica: 'tension', temblor: .3 },
  { frase: 9, escena: 'caja', cam: [560, 1250, 1.0, 1.25], wipe: true, musica: 'tension', tag: ['EL QUE TE SALVA', 'científico'] },
  { frase: 9, t: 21.6, escena: 'reacCaja', cam: [540, 900, 1.2, 1.5], musica: 'tension' },
  { frase: 10, escena: 'casa', cam: [540, 1100, 1.0, 1.2], wipe: true, musica: 'calma', tag: ['CASA FAMILIAR · AÑOS DESPUÉS', 'abuelo con Alzheimer'] },
  { frase: 11, escena: 'atico', cam: [540, 1300, 1.0, 1.25], musica: 'calma' },
  { frase: 12, escena: 'senas', cam: [540, 1500, 1.0, 1.2], wipe: true, musica: 'calma' },
  { frase: 12, t: 29.1, escena: 'torre', cam: [660, 1450, 1.2, 1.5], musica: 'calma' },
  { frase: 13, escena: 'reacCient', cam: [540, 1300, 1.0, 1.4], musica: 'calma', temblor: .3 },
  { frase: 13, t: 33.0, escena: 'torre', cam: [540, 1450, 1.0, 1.2], musica: 'calma' },
  { frase: 14, escena: 'jerin', cam: [540, 1550, 1.0, 1.2], wipe: true, musica: 'tema', tag: ['LO PROHIBIDO', 'el mismo remedio'] },
  { frase: 15, escena: 'jerinI', cam: [540, 1100, 1.0, 1.3], musica: 'tema' },
  { frase: 16, escena: 'piano', cam: [540, 1400, 1.0, 1.25], wipe: true, musica: 'tema', tag: ['RESULTADO', 'la memoria vuelve'] },
  { frase: 17, escena: 'abrazo', cam: [540, 1500, 1.0, 1.3], musica: 'tema' },
  { frase: 18, escena: 'pianoPolvo', cam: [540, 1450, 1.0, 1.2], wipe: true, musica: 'tension' },
  { frase: 19, escena: 'calle', cam: [540, 1450, 1.0, 1.2], wipe: true, musica: 'tension', tag: ['CALLE · MAÑANA', 'el auto del vecino'] },
  { frase: 20, escena: 'pelea', cam: [540, 1500, 1.0, 1.25], musica: 'panico', temblor: .3 },
  { frase: 21, escena: 'ventanaChimp', cam: [540, 1000, 1.0, 1.25], wipe: true, musica: 'panico' },
  { frase: 22, escena: 'salto', cam: [540, 1000, 1.0, 1.2], musica: 'panico', temblor: .4 },
  { frase: 23, escena: 'reacTu', cam: [540, 1500, 1.0, 1.4], musica: 'silencio', temblor: .5 },
  { frase: 24, escena: 'camioneta', cam: [540, 1100, 1.0, 1.2], wipe: true, musica: 'silencio', tag: ['REFUGIO DE PRIMATES', 'cerrado'] },
  { frase: 25, escena: 'jaulas', cam: [540, 1300, 1.0, 1.25], wipe: true, musica: 'tension' },
  { frase: 25, t: 62.3, escena: 'agua', cam: [540, 1500, 1.0, 1.2], musica: 'tension', tag: ['CRUEL', 'guardia'] },
  { frase: 26, escena: 'otros', cam: [620, 1450, 1.0, 1.25], musica: 'tension' },
  { frase: 27, escena: 'reacFrio', cam: [540, 1550, 1.0, 1.4], musica: 'tension', temblor: .4 },
  { frase: 29, escena: 'vent', cam: [540, 1100, 1.0, 1.3], musica: 'tension' },
  { frase: 30, escena: 'jerarq', cam: [540, 1550, 1.0, 1.25], musica: 'tension' },
  { frase: 31, escena: 'patio', cam: [540, 1450, 1.0, 1.2], musica: 'tension' },
  { frase: 32, escena: 'patioSena', cam: [540, 1450, 1.0, 1.25], musica: 'silencio', temblor: .3, tag: ['EL ÚNICO QUE TE ENTIENDE', 'orangután'] },
  { frase: 32, t: 77.6, escena: 'reacOran', cam: [540, 1500, 1.1, 1.4], musica: 'silencio' }
];
