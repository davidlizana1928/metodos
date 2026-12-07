// gente.js — personajes, muebles y la sala de cine de la marca en estilo Sci-Fi Sitcom Toon (original; usa toon.js de lemo-opuscar, MIT)
// Origen en los pies, y hacia abajo. face=1 mira a la derecha (vista 3/4), -1 a la izquierda.
import { clamp, lerp, hash, TAU } from '/core/lib.js';
import { INK, W, H, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, spline, rr, rect, noodle, quad, dot, text } from './toon.js';
import { eye, mouth, hand, sweat } from './cara.js';

const osc = (c, k = .14) => {   // misma tinta, un tono más oscuro para la sombra plana
  const n = parseInt(c.slice(1), 16), f = v => Math.max(0, Math.round(v * (1 - k)));
  return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, '0')).join('');
};
let HOLO = null;   // {line, alpha} mientras se dibuja un holograma
const sh = (pts, fill, o = {}) => shape(pts, { fill, ...o, ...(HOLO ? { line: HOLO.line, alpha: HOLO.alpha } : {}) });

// —————————————————— persona ——————————————————
// P = {x,y,s,face, pose:'pie'|'sentada'|'arrodillada', piel,pelo,peinado:'corto'|'largo'|'moño'|'calvo'|'flequillo'|'ondulado',
//      top, pant, zap, lentes, barba, chal, baston, lid, look:[x,y], boca:{o,sm,w}, ceja:-1..1, brazos:'abajo'|'adelante'|'arriba'|'regazo'|'cruzados',
//      blink, sudor, temblor, holo:false|'#7fe8ff'}
export function persona(P) {
  const f = P.face ?? 1, s = P.s ?? 1, pose = P.pose || 'pie';
  const piel = P.piel || '#f2c9a0', top = P.top || '#3a6fd6', pant = P.pant || '#4a4f5a', zap = P.zap || '#2a2228';
  const jit = P.temblor ? (hash(Math.floor((P.t || 0) * 12)) - .5) * P.temblor * 2 : 0;
  if (P.holo) HOLO = { line: P.holo, alpha: .78 };
  push(); translate(P.x + jit, P.y); scale(s * f, s);
  if (!HOLO) fillOnly(ell(10, 0, pose === 'sentada' ? 150 : 90, 16, 24), 'rgba(20,10,30,.28)', { boil: 0 });
  // —— piernas
  let hipY;
  if (pose === 'sentada') {
    hipY = -170;
    for (const [dx, k] of [[-18, .92], [18, 1]]) {
      sh(noodle([dx, hipY], [dx + 120, hipY + 4], 4, 50 * k, 46 * k), pant, { shade: () => fillOnly(rect(-100, hipY + 6, 300, 30), osc(pant), { boil: .3 }) });
      sh(noodle([dx + 120, hipY + 4], [dx + 118, -24], 0, 44 * k, 38 * k), pant);
      sh(spline([[dx + 96, -2], [dx + 100, -30], [dx + 150, -28], [dx + 160, -4]]), zap);
    }
  } else if (pose === 'arrodillada') {
    hipY = -250;
    sh(noodle([-10, hipY], [10, -34], -6, 50, 44), pant); sh(noodle([10, -34], [-120, -24], 0, 42, 36), pant);
    sh(noodle([20, hipY], [120, -170], 6, 50, 46), pant); sh(noodle([120, -170], [118, -24], 0, 44, 38), pant);
    sh(spline([[96, -2], [100, -30], [150, -28], [160, -4]]), zap);
  } else {
    hipY = -170;
    for (const [dx, k] of [[-22, .94], [22, 1]]) {
      sh(noodle([dx, hipY], [dx * 1.1, -26], 0, 50 * k, 42 * k), pant, { shade: () => fillOnly(rect(dx + 6, hipY, 40, 160), osc(pant), { boil: .3 }) });
      sh(spline([[dx * 1.1 - 26, -2], [dx * 1.1 - 22, -32], [dx * 1.1 + 30, -30], [dx * 1.1 + 44, -4]]), zap);
    }
  }
  // —— torso
  const tY = hipY + 10, sY = hipY - 190;
  const torso = spline([[-62, tY], [-74, (tY + sY) / 2], [-58, sY + 10], [0, sY - 6], [60, sY + 10], [76, (tY + sY) / 2], [64, tY], [0, tY + 14]]);
  const brazo = (lado, pos) => {
    const sh0 = [lado * 54, sY + 24];
    const fin = { abajo: [lado * 70, tY - 10], adelante: [lado * 40 + 130, sY + 120], arriba: [lado * 60 + 50, sY - 150],
      regazo: [lado * 10 + 80, tY - 6], cruzados: [-lado * 30, sY + 100] }[pos] || [lado * 70, tY - 10];
    sh(noodle(sh0, fin, lado * 14, 36, 30), P.chal || top);
    if (!HOLO || true) hand(fin[0], fin[1], Math.atan2(fin[1] - sh0[1], fin[0] - sh0[0]), 17, piel, { fist: pos === 'cruzados' });
    return fin;
  };
  brazo(-1, P.brazosAtras || (P.brazos === 'cruzados' ? 'cruzados' : 'abajo'));
  sh(torso, top, { shade: () => { fillOnly(spline([[20, sY], [90, sY], [90, tY + 30], [30, tY + 30]]), osc(top), { boil: .4 }); if (P.chal) fillOnly(spline([[-80, sY - 10], [80, sY - 10], [70, sY + 90], [0, sY + 120], [-70, sY + 90]]), P.chal, { boil: .4 }); } });
  if (P.falda) sh(spline([[-64, tY - 10], [64, tY - 10], [96, tY + 120], [0, tY + 136], [-96, tY + 120]]), P.falda, { shade: () => fillOnly(rect(20, tY - 20, 100, 170), osc(P.falda), { boil: .3 }) });
  // —— cuello y cabeza
  sh(noodle([8, sY + 4], [16, sY - 26], 0, 34, 34), piel);
  push(); translate(26, sY - 120); rotate(P.inclina || 0); cabeza(P, piel); pop();
  const mano = brazo(1, P.brazos || 'abajo');
  if (P.baston) stroke([[mano[0] + 4, mano[1]], [mano[0] + 30, P.pose === 'sentada' ? 0 : 0]], 12, { line: HOLO ? HOLO.line : '#8a5a2b' });
  if (P.sostiene) P.sostiene(mano[0], mano[1]);
  if (P.sudor) sweat(110, sY - 160 + (P.sudor % 1) * 20, 1.1);
  pop(); HOLO = null;
}
function cabeza(P, piel) {
  const pelo = P.pelo || '#3a2a22', est = P.peinado || 'corto';
  if (est === 'largo' || est === 'ondulado') sh(spline([[-96, -40], [-70, -112], [40, -120], [70, -60], [30, 90], [-60, 110], [-110, 60]]), pelo);
  if (est === 'moño') sh(ell(-92, -40, 34, 30, 22), pelo);
  sh(ell(-82, 6, 16, 24, 16), piel);                                 // oreja
  const HD = spline([[-10, -110], [56, -100], [92, -50], [100, 20], [86, 80], [40, 106], [-20, 104], [-74, 70], [-90, 0], [-72, -78]]);
  sh(HD, piel, { shade: () => { fillOnly(spline([[-100, -20], [-40, 40], [-60, 120], [-120, 120]]), osc(piel), { boil: .3 }); if (P.barba) fillOnly(spline([[-40, 50], [40, 60], [100, 40], [96, 130], [-60, 130]]), P.barba, { boil: .4 }); } });
  // pelo encima
  if (est === 'corto' || est === 'flequillo' || est === 'ondulado' || est === 'largo')
    sh(spline([[-96, -10], [-84, -100], [10, -132], [84, -104], [104, -52], est === 'flequillo' ? [96, -34] : [70, -70], [10, -84], [-50, -60], [-70, -10]]), pelo);
  if (est === 'moño') sh(spline([[-96, 0], [-80, -96], [10, -126], [90, -96], [100, -60], [30, -82], [-40, -70], [-74, -10]]), pelo);
  if (est === 'calvo') fillOnly(ell(10, -80, 50, 18, 16), 'rgba(255,255,255,.35)', { boil: .3 });
  // ojos grandes que se tocan (3/4)
  const lid = P.blink ? 1 : clamp(P.lid ?? .2, 0, 1), look = P.look || [.3, 0];
  eye(34, -26, 30, 36, { lid, look, skin: piel, pupil: 5 });
  eye(86, -28, 26, 33, { lid, look, skin: piel, pupil: 5 });
  // cejas: -1 enojo, 0 neutra, 1 sorpresa
  const c = P.ceja || 0;
  stroke([[12, -78 - c * 10], [54, -72 + c * 4 - (c < 0 ? 10 : 0)]], 9, { line: HOLO ? HOLO.line : INK });
  stroke([[70, -72 + c * 4 - (c < 0 ? 10 : 0)], [104, -76 - c * 10]], 9, { line: HOLO ? HOLO.line : INK });
  if (P.lentes) { stroke(rr(2, -64, 64, 72, 18), 7); stroke(rr(64, -66, 52, 70, 18), 7); }
  sh(spline([[104, -6], [126, 10], [104, 22]], false).concat([[100, 14]]), piel);   // nariz
  const b = P.boca || {};
  mouth(64, 52, 52, { o: b.o || 0, w: b.w || 1, sm: b.sm ?? .2, skew: b.skew || 0 });
}

// —————————————————— el Espectador (solo en la sala) ——————————————————
export function espectador(x, y, s = 1) {   // de espaldas, sentado; (x,y) = altura del respaldo de su butaca
  push(); translate(x, y); scale(s);
  shape(spline([[-130, 60], [-120, -40], [-60, -80], [60, -80], [120, -40], [130, 60]]), { fill: '#e0a526', shade: () => fillOnly(rect(30, -100, 120, 200), '#b07e12', { boil: .3 }) });
  shape(spline([[-70, -76], [-60, -120], [0, -132], [60, -120], [70, -76], [0, -60]]), { fill: '#c98e1c' });      // capucha caída
  shape(noodle([0, -110], [0, -150], 0, 40, 40), { fill: '#7a4c36' });
  shape(ell(-62, -205, 14, 22, 14), { fill: '#8a5a44' }); shape(ell(62, -205, 14, 22, 14), { fill: '#6a4030' });
  shape(ell(0, -210, 62, 74, 30), { fill: '#2a1a14', shade: () => fillOnly(rect(-70, -170, 140, 40), '#6a4232', { boil: .3 }) });
  pop();
}

// —————————————————— muebles ——————————————————
export function sillon(x, y, s = 1, col = '#c0462e', face = 1) {
  push(); translate(x, y); scale(s * face, s);
  shape(rr(-90, -330, 70, 250, 26), { fill: col, shade: () => fillOnly(rect(-60, -340, 60, 270), osc(col), { boil: .3 }) });
  shape(rr(-90, -190, 250, 90, 30), { fill: col, shade: () => fillOnly(rect(-100, -140, 280, 60), osc(col), { boil: .3 }) });
  shape(rr(120, -230, 56, 130, 24), { fill: osc(col, .06) });
  stroke([[-70, -100], [-80, 0]], 10); stroke([[150, -100], [160, 0]], 10);
  pop();
}
export function silla(x, y, s = 1, col = '#8a5a2b', face = 1) {
  push(); translate(x, y); scale(s * face, s);
  shape(rr(-70, -360, 26, 360, 8), { fill: col }); shape(rr(-70, -190, 200, 26, 8), { fill: col });
  shape(rr(110, -168, 22, 168, 6), { fill: osc(col) });
  pop();
}
export function mesa(x, y, w = 420, h = 230, col = '#8a5a2b') {
  push(); translate(x, y);
  shape(rr(-w / 2 + 20, -h, 30, h, 8), { fill: osc(col) }); shape(rr(w / 2 - 50, -h, 30, h, 8), { fill: osc(col) });
  shape(rr(-w / 2, -h - 30, w, 34, 10), { fill: col, shade: () => fillOnly(rect(-w / 2, -h - 10, w, 20), osc(col), { boil: .3 }) });
  pop();
}
export function lampara(x, y, h = 520, on = 1) {
  push(); translate(x, y);
  if (on) fillOnly(ell(0, -h + 40, 260, 220, 32), 'rgba(255,214,120,.22)', { boil: .5 });
  stroke([[0, 0], [0, -h + 60]], 9); shape(ell(0, 0, 60, 14, 18), { fill: '#3a3340' });
  shape([[-70, -h + 70], [70, -h + 70], [44, -h], [-44, -h]], { fill: on ? '#ffd36e' : '#a89a7a' });
  pop();
}
export function ventana(x, y, w, h, vista = null, marco = '#6a3e22') {   // vista(x,y,w,h) dibuja el exterior
  shape(rect(x, y, w, h), { fill: '#9fd8ef', shade: () => { if (vista) vista(x, y, w, h); } });
  stroke([[x + w / 2, y], [x + w / 2, y + h]], 12, { line: marco }); stroke(rect(x, y, w, h).concat([[x, y]]), 14, { line: marco });
}
export function cielo(cols, y0, y1) { for (let i = 0; i < cols.length; i++) fillOnly(rect(-2000, lerp(y0, y1, i / cols.length), 6000, (y1 - y0) / cols.length + 2), cols[i], { boil: 0 }); }

// —————————————————— sala de cine (firma) ——————————————————
// pantalla(x0,y0,w,h) dibuja dentro de la pantalla (la escena de la historia, ya escalada)
export function sala(t, pantalla, { polvo = 0 } = {}) {
  fillOnly(rect(-200, -200, W + 400, H + 400), '#3a1020', { boil: 0 });
  for (let x = -40; x < W + 80; x += 90) stroke([[x, -100], [x + 10, 1200]], 6, { line: '#2a0a16' });   // cortina
  const sx = 70, sy = 230, sw = W - 140, sh_ = 640;
  shape(rect(sx - 14, sy - 14, sw + 28, sh_ + 28), { fill: '#120a10' });
  push(); g.save(); const P = new Path2D(); P.rect(sx, sy, sw, sh_); g.setTransform(1, 0, 0, 1, 0, 0); g.clip(P);
  if (pantalla) pantalla(sx, sy, sw, sh_); g.restore(); pop();
  fillOnly([[90, 70], [sx + sw, sy], [sx + sw, sy + sh_], [sx, sy + sh_]], 'rgba(255,240,200,.10)', { boil: .4 });   // haz del proyector
  shape(ell(90, 70, 26, 26, 18), { fill: '#fff6dc' });
  for (let i = 0; i < 40; i++) { const u = hash(i), v = hash(i + 50); dot(90 + u * (sw - 40) + Math.sin(t * .7 + i) * 12 + polvo, 80 + v * 600 * u, 2.5, 'rgba(255,240,210,.7)'); }
  fillOnly(rect(-200, 1180, W + 400, 900), '#1c0810', { boil: 0 });
  const fila = (y, w, h, n, dx = 0, conEsp = -1) => {
    const tot = n * w * 1.12, x0 = W / 2 - tot / 2 + dx;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * w * 1.12;
      if (i === conEsp) espectador(x + w / 2, y + 30, w / 230);
      shape(rr(x, y, w, h, w * .22), { fill: '#c21d3a', shade: () => { fillOnly(rect(x + w * .7, y, w * .4, h), '#8a0f26', { boil: .3 }); fillOnly(rect(x, y, w, h * .14), '#e8475f', { boil: .3 }); } });
    }
  };
  fila(1200, 140, 160, 7); fila(1370, 200, 230, 5, 40, 3); fila(1620, 290, 330, 4);
}

// —————————————————— holograma y portal de la película ——————————————————
export function emisor(x, y, t, col = '#7fe8ff') {
  shape(ell(x, y, 60, 16, 20), { fill: '#cfefff' });
  fillOnly([[x - 30, y - 6], [x + 30, y - 6], [x + 180, y - 520], [x - 140, y - 520]], `rgba(127,232,255,${.18 + .08 * Math.sin(t * 6)})`, { boil: .5 });
}
