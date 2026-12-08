// pelicula.js · TOY STORY 4 (2019) · juguetes originales (vaquero de trapo, tenedor, muñeca, amiga); la dueña nunca se dibuja
import { W, H, INK, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, noodle, dot, text } from './toon.js';
import { persona, mesa, lampara, cielo } from './gente.js';
import { contador, luces } from './vida.js';
import { icono } from './iconos.js';

export const TITULO = 'TOY STORY 4';
export const SUB = '2019';
export const GENERO = 'animacion';
export const PALETA = { acento: '#F2B134', oscuro: '#2B1B3D', claro: '#FFF4DC' };
export const PORTAL = ['#ffc46b', '#e07a3c', '#fff0cf'];
export const CLAVES = ['vaquero', 'armario', 'menos', 'favorito', 'polvo', 'regla', 'cuidar', 'nuevo', 'pegados', 'caminar', 'quiere', 'basura', 'rescatas',
  'vacaciones', 'ventana', 'saltas', 'pasado', 'lámpara', 'nueve', 'buscarla', 'sonrisa', 'rota', 'tuya', 'ventrílocuo', 'atrapado', 'libre', 'nadie', 'oferta', 'vuelves'];

const f = (c, o = {}) => fillOnly(c.p, c.c, { boil: 0, ...o });
const R = (x, y, w, h, c) => fillOnly(rect(x, y, w, h), c, { boil: 0 });
const hs = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const T = (n, w) => window.T(n, w);
const q = t => window.q(t);

// —— VAQUERO DE TRAPO (original): sombrero ala ancha gris azulado, pañuelo rojo, camisa oliva, chaleco de mezclilla, parche en la rodilla
const ropaV = (pose = 'pie', baja = 0) => {
  if (pose !== 'sentada') { shape(rr(8, -122, 36, 34, 5), { fill: '#C98A4B', lw: 4 }); stroke([[14, -116], [20, -112]], 3); stroke([[34, -98], [40, -94]], 3); }
  shape(spline([[-56, -350], [-8, -354], [-10, -196], [-60, -190]]), { fill: '#3E5C8A', lw: 5 });
  shape(spline([[10, -354], [62, -346], [66, -196], [8, -196]]), { fill: '#3E5C8A', lw: 5 });
  shape(spline([[-30, -370], [52, -374], [58, -348], [12, -316], [-26, -346]]), { fill: '#D64545', lw: 5 });
  stroke([[50, -440 + 0], [70, -440]], 1, { line: null });
  stroke([[62, -462], [74, -466]], 4); stroke([[66, -452], [78, -454]], 4); stroke([[-2, -462], [10, -466]], 4); stroke([[0, -452], [12, -454]], 4);   // costuras de las mejillas
  push(); translate(0, baja);
  shape(spline([[-40, -584], [-30, -694], [86, -704], [106, -584]]), { fill: '#5B7A99', lw: 7 });
  stroke([[-38, -600], [104, -600]], 14, { line: '#3b5370' });
  shape(ell(34, -580, 160, 28, 30), { fill: '#5B7A99', shade: () => fillOnly(rect(-140, -574, 360, 40), '#4a667f', { boil: .3 }) });
  pop();
};
export const PROTA = { piel: '#E8C9A0', pelo: '#6b4a2a', peinado: 'corto', top: '#7A8B3D', pant: '#8a7a5a', zap: '#7A4A2A', lid: .25, sostiene: () => ropaV('pie') };
const V = (t, o = {}) => { const { extra, baja, ...r } = o; return persona({ t, ...PROTA, ...r, sostiene: (x, y) => { ropaV(r.pose, baja || 0); extra && extra(x, y); } }); };

// —— EL TENEDOR: plástico verde menta, un botón negro de ojo, brazos de palito, pie de corcho
const MENTA = '#8FD6B0';
function tenedor(t, x, y, s = 1, { face = 1, brazos = 'abajo', paso = 0, boca = .3, rot = 0 } = {}) {
  push(); translate(x, y); scale(s * face, s); rotate(rot);
  const b = Math.sin(q(t) * 14) * paso;
  shape(rr(-34, -22, 68, 26, 8), { fill: '#C9A06A', shade: () => fillOnly(rect(-40, -8, 120, 20), '#a8804c', { boil: .3 }) });
  stroke([[-12, -22], [-16 + b, -4]], 8); stroke([[14, -22], [18 - b, -4]], 8);
  shape(rr(-20, -230, 40, 212, 16), { fill: MENTA, shade: () => fillOnly(rect(4, -240, 30, 240), '#6fba93', { boil: .3 }) });
  shape(spline([[-52, -240], [-50, -290], [-34, -380], [-20, -382], [-18, -300], [-6, -300], [-4, -388], [6, -388], [8, -300], [20, -300], [22, -382], [36, -380], [52, -290], [52, -240], [20, -200], [-20, -200]]), { fill: MENTA, shade: () => fillOnly(rect(18, -400, 50, 220), '#6fba93', { boil: .3 }) });
  shape(ell(0, -236, 30, 30, 18), { fill: '#fff' }); shape(ell(2, -236, 18, 18, 14), { fill: '#16101c', lw: 5 }); dot(-2, -243, 5, '#fff');
  stroke([[-10, -196], [0, -196 + 8 * boca], [10, -196]], 5);
  const A = { abajo: [[-30, -150], [-70, -90], [30, -150], [70, -90]], arriba: [[-30, -150], [-80, -230], [30, -150], [80, -230]], cruz: [[-24, -150], [20, -128], [24, -150], [-20, -128]] }[brazos];
  stroke([A[0], A[1]], 9, { line: '#e8c88a' }); stroke([A[2], A[3]], 9, { line: '#e8c88a' });
  pop();
}
// —— juguetes del armario (genéricos)
function amigo(tipo, x, y, s, t, ph = 0) {
  push(); translate(x, y - Math.abs(Math.sin(q(t) * 6 + ph)) * 14); scale(s);
  if (tipo === 'dino') { shape(spline([[-70, 0], [-80, -80], [-40, -150], [30, -150], [70, -100], [100, -150], [86, -60], [70, 0]]), { fill: '#F28A3C' }); for (const k of [-40, 0, 40]) shape([[k - 14, -148], [k, -184], [k + 14, -148]], { fill: '#d96d22' }); shape(ell(66, -140, 40, 34, 16), { fill: '#F28A3C' }); dot(78, -148, 7); }
  if (tipo === 'cohete') { shape(rr(-34, -210, 68, 200, 24), { fill: '#c9d1da', shade: () => fillOnly(rect(8, -220, 40, 230), '#a2adb9', { boil: .3 }) }); shape([[-34, -200], [0, -270], [34, -200]], { fill: '#d64545' }); shape([[-34, -40], [-70, 0], [-34, 0]], { fill: '#d64545' }); shape([[34, -40], [70, 0], [34, 0]], { fill: '#d64545' }); shape(ell(0, -150, 18, 18, 12), { fill: '#9fd3ee' }); }
  if (tipo === 'oso') { shape(ell(-34, -190, 22, 22, 12), { fill: '#a0703c' }); shape(ell(34, -190, 22, 22, 12), { fill: '#a0703c' }); shape(ell(0, -160, 46, 42, 18), { fill: '#a0703c' }); shape(ell(0, -80, 56, 64, 20), { fill: '#a0703c' }); shape(ell(0, -148, 20, 14, 12), { fill: '#e9c9a0' }); dot(-16, -170, 6); dot(16, -170, 6); dot(0, -152, 5); }
  pop();
}
// —— cosas
const lata = (x, y, s, t, tapa = 0) => { push(); translate(x, y); scale(s);
  shape(spline([[-90, -230], [90, -230], [76, 0], [-76, 0]]), { fill: '#9aa3ad', shade: () => fillOnly(rect(20, -240, 90, 250), '#7d8691', { boil: .3 }) });
  for (const k of [-40, 0, 40]) stroke([[k, -214], [k * .9, -14]], 5);
  push(); translate(-90, -232); rotate(tapa); shape(ell(90, 0, 100, 20, 20), { fill: '#b9c1ca' }); pop(); pop(); };
const rodante = (x, y, s, noche, t, ventana = false) => { push(); translate(x, y); scale(s);
  shape(ell(0, 4, 360, 18, 24), { fill: 'rgba(0,0,0,.3)', stroke: false });
  shape(rr(-340, -330, 680, 290, 56), { fill: '#F4F8FA', shade: () => { fillOnly(rect(-350, -150, 700, 70), '#7fc4e6', { boil: 0 }); } });
  shape(rr(-300, -290, 130, 100, 14), { fill: noche ? '#ffe28a' : '#bfe6f5' }); shape(rr(-130, -290, 130, 100, 14), { fill: noche ? '#ffe28a' : '#bfe6f5' });
  shape(rr(180, -290, 130, 120, 16), { fill: ventana ? '#14102a' : (noche ? '#ffe28a' : '#bfe6f5') });
  for (const wx of [-190, 200]) { shape(ell(wx, -36, 54, 54, 20), { fill: '#2a2530' }); shape(ell(wx, -36, 22, 22, 14), { fill: '#c9ced6' }); }
  if (noche) { shape([[340, -90], [820, -150], [820, 20], [340, -50]], { fill: 'rgba(255,226,138,.32)', stroke: false, boil: 0 }); }
  pop(); };
const lamparaPorc = (x, y, s, t) => { push(); translate(x, y); scale(s);
  fillOnly(ell(0, -300, 190, 190, 28), 'rgba(255,214,120,.25)', { boil: .5 });
  shape(rr(-70, -40, 140, 40, 12), { fill: '#f3ece0' });
  shape(spline([[-52, -40], [-76, -140], [-44, -250], [44, -250], [76, -140], [52, -40]]), { fill: '#f3ece0', shade: () => fillOnly(rect(18, -260, 80, 240), '#d7cdbb', { boil: .3 }) });
  for (const k of [-1, 0, 1]) shape(ell(k * 30, -140, 9, 14, 8), { fill: '#6fa3d6', lw: 4 });
  shape([[-70, -250], [70, -250], [44, -330], [-44, -330]], { fill: '#ffd36e' });
  pop(); };
const cajaVoz = (x, y, s, rota, t) => { push(); translate(x, y); scale(s);
  shape(ell(0, 0, 70, 70, 24), { fill: '#e8e0d0' }); shape(ell(0, 0, 36, 36, 16), { fill: '#b8aa90' }); dot(0, 0, 8);
  if (rota) { stroke([[-20, -64], [6, -20], [-10, 10], [14, 62]], 7); } else stroke([[0, -36], [0, 36]], 4, { line: '#8a7a60' });
  stroke([[70, 0], [120, 30], [130, 90]], 5, { line: '#7a4a2a' });
  pop(); };
function muneca(t, x, y, s, { rojo = false } = {}) { push(); translate(x, y); scale(s);
  persona({ t: 0, x: 0, y: -10, pose: 'sentada', piel: '#f5e6dc', pelo: '#b5532e', peinado: 'ondulado', top: '#B49BD6', pant: '#B49BD6', falda: '#B49BD6', brazos: 'regazo', look: [.8, 0], lid: .1, boca: { sm: .9 }, ceja: .3 });
  shape(spline([[-170, -120], [210, -120], [200, -20], [120, 20], [-120, 20], [-180, -20]]), { fill: '#c9a46a', shade: () => { for (let k = 0; k < 6; k++) stroke([[-160 + k * 62, -112], [-150 + k * 62, 10]], 4, { line: '#a07c46' }); } });
  for (const wx of [-110, 130]) { shape(ell(wx, 30, 38, 38, 16), { fill: '#2a2530' }); shape(ell(wx, 30, 12, 12, 10), { fill: '#c9ced6' }); }
  pop(); }
const AMIGA = { piel: '#f3e3d6', pelo: '#3a2a22', peinado: 'moño', top: '#23395B', pant: '#D9A52E', zap: '#5a3a22', chal: '#23395B', lid: .15 };
const amiga = (t, o = {}) => persona({ t, ...AMIGA, ...o, sostiene: (x, y) => { stroke([[x + 10, y + 50], [x + 40, y - 330]], 9, { line: '#7a4a2a' }); shape(spline([[x - 60, y - 330], [x + 40, y - 410], [x + 150, y - 330], [x + 90, y - 350], [x + 40, y - 330], [x - 10, y - 350]]), { fill: '#d64545' }); } });
function ventri(t, x, y, s, i) { push(); translate(x, y); scale(s);
  shape(spline([[-50, 0], [-60, -180], [-34, -260], [34, -260], [60, -180], [50, 0]]), { fill: '#6a6a74', shade: () => fillOnly(rect(10, -270, 60, 280), '#52525c', { boil: .3 }) });
  shape([[-12, -260], [12, -260], [0, -200]], { fill: '#fff' });
  shape(ell(0, -330, 44, 52, 18), { fill: '#b8864e' }); const ab = Math.abs(Math.sin(q(t) * 5 + i * 1.7)) * 26;
  shape(rr(-34, -296 + ab, 68, 38, 8), { fill: '#a0703c' }); shape(ell(-16, -346, 12, 12, 10), { fill: '#fff', lw: 4 }); shape(ell(16, -346, 12, 12, 10), { fill: '#fff', lw: 4 }); dot(-16, -346, 4); dot(16, -346, 4);
  pop(); }
const polvo = (t, x0, x1, y0, y1, n = 18) => { for (let i = 0; i < n; i++) dot(x0 + hs(i) * (x1 - x0), y0 + ((hs(i + 40) * (y1 - y0)) + t * (30 + hs(i + 9) * 40)) % (y1 - y0), 4, 'rgba(120,110,120,.7)'); };

// —— DORMITORIO: amarillo mantequilla, naranja suave, celeste pastel
const armario = (t, abierto = true, interior = true) => {
  shape(rect(40, 640, 440, 1030), { fill: interior ? '#3a2850' : '#9FD3EE' });
  stroke([[60, 1300], [460, 1300]], 8, { line: '#2a1a3a' });
  if (abierto) shape([[480, 640], [610, 700], [610, 1620], [480, 1670]], { fill: '#9FD3EE', shade: () => fillOnly(rect(480, 640, 40, 1030), '#7fb5d2', { boil: .3 }) });
  else shape(rect(40, 640, 440, 1030), { fill: '#9FD3EE' });
};
const dorm = (t, u, p = {}) => {
  const v = p.v || 'amigos', luz = v === 'nuevo' || v === 'tenedor' || v === 'aplauden' ? 0 : 0;
  R(-400, -400, W + 800, H + 800, '#FFE08F'); R(-400, 1480, W + 800, 700, '#F7B26A'); R(-400, 1440, W + 800, 40, '#F2A65A');
  for (let k = 0; k < 6; k++) stroke([[-400, 1530 + k * 60], [W + 400, 1530 + k * 60]], 4, { line: '#d98a4e' });
  const dibujoCrayon = (x, y) => { shape(rect(x, y, 170, 130), { fill: '#fffdf6', lw: 5 }); stroke([[x + 20, y + 100], [x + 50, y + 40], [x + 80, y + 100]], 6, { line: '#e8453c' }); shape(ell(x + 120, y + 50, 22, 22, 12), { fill: '#ffd23f', lw: 4 }); };
  if (v === 'amigos') {
    armario(t, true); dibujoCrayon(740, 760);
    const k = Math.min(1, u * 1.4);
    amigo('dino', 330 + k * 700, 1640, .9, t, 0); amigo('cohete', 250 + k * 900, 1640, .8, t, 2); amigo('oso', 400 + k * 600, 1640, .9, t, 4);
    V(t, { x: 270, y: 1640, s: .62, pose: 'sentada', look: [.8, 0], brazos: 'regazo', boca: { sm: -.2 }, ceja: -.2 });
    icono('flecha', 760, 1000, t, T(3, 'menos'), { dir: 'abajo' });
  }
  if (v === 'marco') {
    shape(rr(300, 1000, 480, 560, 20), { fill: '#a0703c', lw: 9 }); shape(rr(340, 1040, 400, 480, 10), { fill: '#fffdf6' });
    V(t, { x: 540, y: 1520, s: .55, look: [0, 0], boca: { sm: .9 }, ceja: .5, brazos: 'abajo' });
    for (const [hx, hy, hz] of [[380, 1080, .5], [700, 1100, .6], [390, 1380, .45], [700, 1420, .5], [540, 1070, .35]]) icono('corazon', hx, hy, t, T(4, 'eras') + hz * .2, { s: .45 });
    icono('corazon', 800, 900, t, T(4, 'favorito'), { s: .8 });
  }
  if (v === 'polvo') {
    armario(t, true); polvo(t, 120, 440, 700, 1600, 22);
    V(t, { x: 300, y: 1640, s: .62, pose: 'sentada', look: [0, .4], brazos: 'regazo', boca: { sm: -.5 }, ceja: -.3, lid: .6 });
    fillOnly(ell(300, 1050, 150, 24, 20), 'rgba(140,130,140,.8)', { boil: .4 });
    icono('flecha', 760, 1000, t, T(5, 'polvo'), { dir: 'abajo' });
  }
  if (v === 'regla') {
    armario(t, true);
    const k = Math.min(1, u * 2.4);
    V(t, { x: 540, y: 1700, s: .98, look: [.6, -.1], brazos: 'arriba', boca: { o: .2, sm: .2 }, ceja: .6, extra: () => {} });
    icono('bombilla', 800, 900, t, T(6, 'regla'), { s: 1.1 });
  }
  if (v === 'mochila' || v === 'nuevo') {
    // mochila rosa de la dueña (la niña nunca se dibuja)
    const dx = v === 'nuevo' ? -420 + Math.min(1, u * 1.6) * 420 : 0;
    push(); translate(640 + dx, 1560); shape(rr(-120, -330, 240, 330, 50), { fill: '#F28DB2', shade: () => fillOnly(rect(30, -340, 100, 350), '#d46f95', { boil: .3 }) }); shape(rr(-90, -190, 180, 120, 24), { fill: '#e870a0' }); stroke([[-60, -330], [-60, -400], [60, -400], [60, -330]], 12, { line: '#d46f95' });
    shape(rr(-60, -120, 120, 70, 12), { fill: '#fff4dc', lw: 5 });
    if (v === 'nuevo') { shape(ell(0, -120, 40, 30, 14), { fill: '#8FD6B0' }); shape([[-30, -140], [30, -100]], { fill: '#e8453c' }); stroke([[-30, -140], [30, -100]], 10, { line: '#e8453c' }); }
    pop();
    if (v === 'mochila') V(t, { x: 380, y: 1660, s: .8, look: [1, 0], brazos: 'adelante', boca: { sm: .8 }, ceja: .3 });
    if (v === 'mochila') icono('corazon', 400, 1000, t, T(7, 'cuidar'), { s: .9 });
    if (v === 'nuevo') { V(t, { x: 300, y: 1660, s: .8, look: [1, 0], brazos: 'abajo', boca: { o: .2 } }); icono('exclamacion', 640, 920, t, T(9, 'nuevo'), { s: 1 }); }
  }
  if (v === 'tenedor') {
    mesa(540, 1700, 760, 330, '#c98a4b'); tenedor(t, 540, 1370, 1.5, { brazos: 'abajo', boca: .6 });
    icono('pregunta', 880, 980, t, T(10, 'ojos'), { s: .9 });
  }
  if (v === 'reac') { R(-400, -400, W + 800, H + 800, '#9FD3EE'); V(t, { x: 540, y: 2100, s: 1.5, look: [0, 0], lid: -.1, ceja: 1, boca: { o: .6 }, brazos: 'arriba', temblor: 4 }); icono('exclamacion', 880, 1000, t, T(12, 'caminar'), { s: 1.1 }); }
  if (v === 'aplauden') {
    armario(t, true); tenedor(t, 560, 1640, 1.15, { brazos: 'arriba', boca: .8, paso: 4 });
    amigo('dino', 330, 1640, 1, t, 1); amigo('cohete', 820, 1640, .9, t, 3); amigo('oso', 940, 1640, .8, t, 5);
    icono('corazon', 560, 1000, t, T(13, 'favorito'), { s: 1.1 });
  }
  if (v === 'noquiere') {
    tenedor(t, 330, 1680, 1.1, { brazos: 'cruz', boca: -1, face: 1, paso: 2, rot: Math.sin(q(t) * 6) * .08 });
    V(t, { x: 760, y: 1700, s: .98, face: -1, look: [.8, 0], brazos: 'abajo', boca: { sm: -.2 }, ceja: .3 });
    icono('burbuja', 380, 950, t, T(14, 'juguete'), { dentro: 'flecha', cola: 1, s: .8 });
  }
  if (v === 'basurero') {
    const k = Math.min(1, u * 1.5), ar = Math.sin(k * Math.PI) * 300;
    lata(780, 1700, 1.3, t, -.7);
    tenedor(t, 200 + k * 560, 1700 - ar - k * 200, 1, { brazos: 'arriba', rot: k * 3.1 });
    V(t, { x: 260, y: 1700, s: .8, look: [1, 0], brazos: 'adelante', ceja: .6, boca: { o: .5 } });
    icono('flecha', 800, 880, t, T(15, 'basurero'), { dir: 'abajo' });
  }
  if (v === 'rescate') {
    const n = Math.floor(u * 3), bob = Math.sin(q(t) * 10) * 20;
    lata(700, 1700, 1.3, t, -.7); tenedor(t, 700, 1500 - bob * 2, .9, { brazos: 'arriba', boca: -.6 });
    V(t, { x: 300, y: 1700, s: .98, look: [1, -.1], brazos: 'adelante', ceja: -.3, boca: { o: .3 }, temblor: 2 });
    contador(540, 940, t, T(16, 'rescatas') + .1, T(16, 'rescatas') + 1.8, 1, 3, { col: '#F2B134', tam: 110, ancho: 220 });
  }
};

// —— CARRETERA / CASA RODANTE: azul noche, violeta, amarillo de faros
const ruta = (t, u, p = {}) => {
  const v = p.v, noche = v !== 'rodante';
  cielo(noche ? ['#141a3d', '#1f2763', '#2e2f7e', '#463a8c'] : ['#6f86d6', '#8fa0e6', '#b0b8f0', '#d6d4f8'], -400, 1250);
  if (noche) for (let i = 0; i < 40; i++) dot((i * 137) % W, (i * 251) % 900 + 520, 3, '#fff4dc');
  R(-400, 1250, W + 800, 800, noche ? '#2a2540' : '#4a4468'); R(-400, 1240, W + 800, 30, noche ? '#1a1630' : '#6a6490');
  for (let i = 0; i < 8; i++) { const x = ((i * 220 - t * 420) % 1760) - 300; R(x, 1650, 130, 16, '#F2B134'); }
  if (v === 'rodante') { rodante(540 + Math.sin(q(t) * 3) * 6, 1600, 1.4, false, t); icono('calendario', 840, 760, t, T(17, 'vacaciones'), { num: 7, mes: 'DÍAS' }); }
  if (v === 'ventana') {
    rodante(340, 1620, 1.1, true, t, true);
    const k = Math.min(1, u * 1.6); tenedor(t, 560 + k * 300, 1260 + Math.sin(k * Math.PI) * -200 + k * 420, .7, { brazos: 'arriba', rot: k * 2.4 });
    icono('exclamacion', 700, 1000, t, T(18, 'ventana'), { s: 1 });
  }
  if (v === 'salto') {
    rodante(200, 1560, .8, true, t, true);
    const k = Math.min(1, u * 1.4);
    V(t, { x: 380 + k * 420, y: 1600 - Math.sin(k * Math.PI) * 360, s: .85, look: [1, 0], brazos: 'arriba', boca: { o: .5 }, ceja: -.5, extra: () => {}, rot: 0 });
    tenedor(t, 940, 1700, .8, { brazos: 'arriba' }); icono('flecha', 700, 780, t, T(19, 'saltas'), { dir: 'abajo' });
  }
  if (v === 'pueblo') {
    for (let i = 0; i < 7; i++) { const bx = 80 + i * 150, bh = 170 + hs(i) * 120; shape(rect(bx, 1250 - bh, 110, bh), { fill: '#1a1638' }); fillOnly(rect(bx + 20, 1250 - bh + 30, 26, 30), Math.floor(t * 3 + i) % 3 === 0 ? '#2a2540' : '#ffe28a', { boil: 0 }); }
    V(t, { x: 360 + u * 90, y: 1700, s: .9, look: [1, 0], brazos: 'abajo', boca: { sm: .1 }, extra: () => {} });
    tenedor(t, 620 + u * 90, 1700, .8, { brazos: 'abajo', paso: 6 });
    icono('pregunta', 820, 1050, t, T(20, 'pasado'), { s: .9 });
  }
};

// —— TIENDA DE ANTIGÜEDADES: verde musgo, ámbar polvoriento, marrón madera
const tienda = (t, u, p = {}) => {
  const v = p.v, rojo = v === 'roja' || v === 'oferta';
  const pared = rojo ? '#6b1f2a' : '#5f7a46', sombra = rojo ? '#4a1420' : '#4a6338', piso = rojo ? '#3a1018' : '#6b4a2e', ambar = rojo ? '#c93a3a' : '#C98A2E';
  R(-400, -400, W + 800, H + 800, pared); R(-400, 1400, W + 800, 800, piso);
  for (let k = 0; k < 5; k++) R(-400, 380 + k * 5, 0, 0, pared);
  shape(rect(-40, 520, 1160, 18), { fill: ambar }); shape(rect(-40, 880, 1160, 18), { fill: ambar }); shape(rect(-40, 1220, 1160, 18), { fill: ambar });
  for (let i = 0; i < 6; i++) { shape(ell(80 + i * 190, 820, 36, 52, 14), { fill: i % 2 ? '#d9c8a0' : '#9a6a3a' }); shape(rr(60 + i * 190 + (i % 3) * 20, 1130, 60, 90, 8), { fill: i % 2 ? '#8a5a2a' : '#7ea0b8' }); }
  if (v === 'vitrina') {
    shape(rr(120, 740, 840, 760, 20), { fill: '#0f2a3a', shade: () => { for (let i = 0; i < 8; i++) fillOnly(rect(120 + i * 110, 740, 40, 760), 'rgba(255,255,255,.08)', { boil: 0 }); } });
    lamparaPorc(540, 1480, 1.5, t); icono('bombilla', 820, 860, t, T(21, 'lámpara'), { s: 1 });
    tenedor(t, 160, 1700, .7, { brazos: 'abajo' }); V(t, { x: 300, y: 1700, s: .8, face: 1, look: [1, 0], brazos: 'abajo', extra: () => {} });
  }
  if (v === 'lampara') {
    lamparaPorc(400, 1620, 2, t); shape(rr(640, 1000, 300, 380, 14), { fill: '#a0703c', lw: 9 }); shape(rr(666, 1026, 248, 328, 8), { fill: '#fffdf6' });
    amiga(t, { x: 790, y: 1360, s: .45, look: [-1, 0], brazos: 'abajo', boca: { sm: .8 } });
    icono('calendario', 840, 820, t, T(22, 'nueve'), { num: 9, mes: 'AÑOS' });
  }
  if (v === 'entras') {
    shape(rr(300, 760, 480, 900, 30), { fill: '#8a5a2b', shade: () => fillOnly(rect(560, 740, 260, 940), '#6a4220', { boil: .3 }) }); shape(rr(340, 810, 400, 400, 20), { fill: '#bfe6f5' }); dot(700, 1280, 14, '#F2B134');
    V(t, { x: 260 + u * 200, y: 1700, s: .9, look: [1, 0], brazos: 'adelante', ceja: .2, boca: { sm: .2 }, extra: () => {} }); tenedor(t, 160 + u * 200, 1700, .65, { brazos: 'arriba' });
  }
  if (v === 'muneca') {
    muneca(t, 780, 1700, 1.05); V(t, { x: 300, y: 1700, s: .98, look: [1, 0], brazos: 'abajo', ceja: .5, boca: { sm: -.2 }, extra: () => {} });
    icono('exclamacion', 780, 840, t, T(24, 'sonrisa'), { s: 1 });
  }
  if (v === 'caja') { cajaVoz(540, 1380, 3.2, true, t); icono('flecha', 800, 880, t, T(25, 'rota'), { dir: 'abajo' }); }
  if (v === 'tuya') {
    V(t, { x: 380, y: 1900, s: 1.7, face: -1, look: [0, 0], brazos: 'abajo', boca: { o: .2 }, ceja: .5, lid: -.2, temblor: 3, extra: () => {} });
    cajaVoz(780, 1300, 1.7, false, t); icono('corazon', 800, 900, t, T(26, 'tuya'), { s: 1 });
  }
  if (v === 'ventri') {
    muneca(t, 280, 1720, .8);
    for (let i = 0; i < 4; i++) { const k = Math.min(1, Math.max(0, u * 3 - i * .35)); ventri(t, 560 + i * 140, 1720 + (1 - k) * 160, 1, i); }
    icono('calendario', 880, 900, t, T(27, 'cuatro'), { num: 4 });
  }
  if (v === 'frasco') {
    shape(rr(560, 1200, 320, 480, 40), { fill: 'rgba(191,230,245,.55)', lw: 8 }); shape(rr(580, 1170, 280, 50, 12), { fill: '#a0703c' });
    tenedor(t, 720, 1660, .75, { brazos: 'arriba', boca: -1 });
    V(t, { x: 150 + u * 280, y: 1700, s: .9, look: [-1, 0], brazos: 'arriba', boca: { o: .4 }, ceja: .6, temblor: 2, extra: () => {} });
    icono('candado', 740, 960, t, T(28, 'atrapado'), { s: .9 });
  }
  if (v === 'roja') {
    shape(rr(560, 760, 400, 900, 30), { fill: '#4a2a1a' }); V(t, { x: 260 + u * 120, y: 1700, s: .9, look: [1, 0], brazos: 'abajo', boca: { sm: -.3 }, ceja: .2, extra: () => {} });
    icono('pregunta', 540, 1000, t, T(31, 'tenedor'), { s: .8 });
  }
  if (v === 'oferta') {
    muneca(t, 680, 1700, 1.05); tenedor(t, 360, 1700, .8, { brazos: 'arriba', boca: -1 });
    icono('pregunta', 780, 880, t, T(32, 'oferta'), { s: 1.1 });
  }
};

// —— PARQUE DE FERIA: rosado neón, morado noche, amarillo de ampolletas
const feria = (t, u, p = {}) => {
  cielo(['#1d0f3d', '#2e1660', '#4a1f78', '#7a2a8a'], -400, 1300); R(-400, 1300, W + 800, 700, '#3a1e5a');
  for (let i = 0; i < 30; i++) dot((i * 173) % W, (i * 331) % 700 + 560, 3, '#fff4dc');
  push(); translate(540, 1450);
  shape(rr(-340, -30, 680, 70, 16), { fill: '#d6409a' });
  for (const k of [-220, 0, 220]) stroke([[k, -30], [k, -420]], 12, { line: '#f4c6e0' });
  shape([[-420, -420], [0, -640], [420, -420]], { fill: '#d6409a', shade: () => { for (let k = -2; k < 3; k++) fillOnly([[k * 90, -420], [k * 90 + 45, -420], [0, -640]], '#ff7ac0', { boil: 0 }); } });
  for (let i = 0; i < 9; i++) dot(-400 + i * 100, -420 + Math.abs(i - 4) * 4, 10, Math.floor(t * 4 + i) % 3 === 0 ? '#fff4dc' : '#ffd23f');
  pop();
  luces(300, 1760, 8, 1, t, { paso: 70, tam: 30 });
  if (p.v === 'amiga') {
    amiga(t, { x: 560, y: 1500, s: .9, look: [-.6, -.1], brazos: 'arriba', boca: { sm: .9 }, ceja: .5 });
    V(t, { x: 190 + u * 60, y: 1720, s: .9, look: [1, 0], brazos: 'abajo', boca: { o: .3 }, ceja: .6, extra: () => {} });
    icono('bombilla', 840, 960, t, T(29, 'libre'), { s: 1 });
  } else {
    amiga(t, { x: 640, y: 1720, s: .98, look: [-.3, -.4], brazos: 'arriba', boca: { sm: .9 }, ceja: .4 });
    V(t, { x: 340, y: 1720, s: .98, look: [.5, -.4], brazos: 'abajo', boca: { sm: .1 }, ceja: .2, extra: () => {} });
    icono('burbuja', 600, 900, t, T(30, 'vivir'), { dentro: 'bombilla', cola: -1, s: .9 });
  }
};

export const ESCENAS = { dorm, ruta, tienda, feria };

// —— PLANOS: una entrada por frase (8 y 11 son menores de 1,2 s y comparten plano)
const D = (frase, v, cam, o = {}) => ({ frase, v, escena: 'dorm', cam, ...o });
export const PLANOS = [
  D(3, 'amigos', [540, 1250, 1.0, 1.1], { musica: 'tema', tag: ['CASA NUEVA · CADA MAÑANA', 'LA DUEÑA ELIGE'] }),
  D(4, 'marco', [540, 1300, 2.0, 2.2], { musica: 'calma', tag: ['EL ARMARIO', 'EX FAVORITO'] }),
  D(5, 'polvo', [300, 1250, 1.3, 1.5], { musica: 'calma' }),
  D(6, 'regla', [540, 1250, 1.0, 1.15], { musica: 'tema' }),
  D(7, 'mochila', [520, 1350, 2.2, 2.5], { musica: 'tema', tag: ['LA MOCHILA', 'LA DUEÑA'] }),
  D(9, 'nuevo', [540, 1350, 1.2, 1.4], { musica: 'tension' }),
  D(10, 'tenedor', [540, 1350, 1.4, 1.8], { musica: 'tension', tag: ['EL TENEDOR', 'BASURA CON OJOS'] }),
  D(12, 'reac', [540, 1500, 1.0, 1.1], { musica: 'silencio', temblor: 5 }),
  D(13, 'aplauden', [540, 1350, 1.0, 1.1], { musica: 'tema' }),
  D(14, 'noquiere', [540, 1350, 1.1, 1.3], { musica: 'tension' }),
  D(15, 'basurero', [540, 1350, 1.0, 1.1], { musica: 'panico' }),
  D(16, 'rescate', [540, 1350, 1.0, 1.15], { musica: 'panico', tag: ['EL BASURERO', 'RESCATES'] }),
  { frase: 17, v: 'rodante', escena: 'ruta', cam: [540, 1300, 1.0, 1.15], wipe: true, musica: 'calma', tag: ['CARRETERA · VACACIONES', 'casa rodante'] },
  { frase: 18, v: 'ventana', escena: 'ruta', cam: [540, 1300, 1.0, 1.2], musica: 'panico', temblor: 4 },
  { frase: 19, v: 'salto', escena: 'ruta', cam: [540, 1350, 1.0, 1.2], musica: 'panico' },
  { frase: 20, v: 'pueblo', escena: 'ruta', cam: [540, 1300, 1.0, 1.15], musica: 'tension' },
  { frase: 21, v: 'vitrina', escena: 'tienda', cam: [540, 1250, 1.0, 1.15], wipe: true, musica: 'silencio', tag: ['PUEBLO · TIENDA DE ANTIGÜEDADES', 'una lámpara'] },
  { frase: 22, v: 'lampara', escena: 'tienda', cam: [540, 1350, 1.6, 1.9], musica: 'calma', tag: ['LA LÁMPARA', 'TU AMIGA · 9 AÑOS'] },
  { frase: 23, v: 'entras', escena: 'tienda', cam: [540, 1300, 1.0, 1.15], musica: 'tension' },
  { frase: 24, v: 'muneca', escena: 'tienda', cam: [540, 1300, 1.0, 1.2], musica: 'tension', tag: ['LA MUÑECA ANTIGUA', 'LA DUEÑA DE LA TIENDA'] },
  { frase: 25, v: 'caja', escena: 'tienda', cam: [540, 1380, 1.2, 1.4], musica: 'silencio' },
  { frase: 26, v: 'tuya', escena: 'tienda', cam: [540, 1500, 1.0, 1.15], musica: 'tension', temblor: 3 },
  { frase: 27, v: 'ventri', escena: 'tienda', cam: [540, 1350, 1.0, 1.15], musica: 'panico' },
  { frase: 28, v: 'frasco', escena: 'tienda', cam: [540, 1350, 1.0, 1.2], musica: 'panico' },
  { frase: 29, v: 'amiga', escena: 'feria', cam: [540, 1350, 1.0, 1.15], wipe: true, musica: 'calma', tag: ['PARQUE DE FERIA · ESA NOCHE', 'tu amiga'] },
  { frase: 30, v: 'cielo', escena: 'feria', cam: [540, 1350, 1.05, 1.2], musica: 'calma' },
  { frase: 31, v: 'roja', escena: 'tienda', cam: [540, 1350, 1.0, 1.15], wipe: true, musica: 'tension' },
  { frase: 32, v: 'oferta', escena: 'tienda', cam: [540, 1350, 1.1, 1.3], musica: 'tension' },
];
