// Forrest Gump — reseña sin spoilers. Una hoja vertical de acuarela; la pluma cae y cada capítulo se pinta a su paso.
// Contrato: window.DUR, window.render(t), window.READY, window.EV, window.TEXTS(t). Todo es función pura de t.
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const TL = window.TL; window.DUR = TL.dur;
const BEAT = TL.beat, bt = n => n * BEAT;                         // beat n -> seconds
const COL = {
  sky: '#c9d8e2', sky2: '#eadbbf', cloud: '#a9b8c6', ochre: '#c99a5b', ochre2: '#dcb77f', brown: '#7a5236', brown2: '#9b6b45',
  green: '#8ea860', green2: '#6f8f4c', dgreen: '#4e6e3c', sage: '#9fae8a', grey: '#8b97a3', blue: '#6f8aa3', blue2: '#9fb4c4',
  ver: '#c8442a', suit: '#b9bdb5', suit2: '#9da29a', hair: '#5a3d2b', skin: '#c99c7c', red: '#9c4a32', dust: '#d2b48a',
};
const CY = [960, 2880, 4800, 6720, 8640, 10560, 12480, 14400, 16320, 18240];   // centro de cada capítulo en el mundo
const Y0 = CY.map(c => c - 960);
let PAPER_IMG;

// ---------- cámara: centro (cx, cy) y zoom z; mundo -> pantalla ----------
const camY = monotone([[0, 900], [7.4, 1010], [8.7, 2880], [15.9, 2900], [16.6, 2800], [18.4, 4500], [21.0, 4700], [22.2, 5050],
  [22.9, 6720], [24.5, 6760], [25.1, 8640], [28.2, 8660], [28.8, 10560], [32.8, 10600], [33.6, 12480], [35.0, 12500],
  [35.8, 14400], [42.6, 14450], [43.3, 16320], [46.6, 16300], [47.3, 18240], [51.6, 18250], [57.6, 9600], [66, 9600]]);
const zoom = t => {
  if (t < 28.6) return 1;
  if (t < 33.2) return lerp(1, .88, eio(seg(t, 28.8, 33.0)));
  if (t < 33.8) return lerp(.88, 1, eio(seg(t, 33.0, 33.8)));
  if (t < 43) return 1;
  if (t < 47) return lerp(1, 1.1, eio(seg(t, 43.2, 46.6))) - .1 * eio(seg(t, 46.6, 47.2));
  if (t < 51.6) return 1;
  return lerp(1, .1, eio(seg(t, 51.6, 57.6)));
};
let CAM = { cx: 540, cy: 960, z: 1 };
const toS = (x, y) => [540 + (x - CAM.cx) * CAM.z, 960 + (y - CAM.cy) * CAM.z];
function worldXf(c) { c.setTransform(CAM.z, 0, 0, CAM.z, 540 - CAM.cx * CAM.z, 960 - CAM.cy * CAM.z); }

// ---------- lavados (wash) pre-pintados ----------
function washPoly(c, pts, fill, alpha, passes = 3, jit = 6) {
  for (let k = 0; k < passes; k++) {
    c.beginPath();
    pts.forEach(([x, y], i) => { const X = x + rnd(-jit, jit), Y = y + rnd(-jit, jit); i ? c.lineTo(X, Y) : c.moveTo(X, Y); });
    c.closePath(); c.fillStyle = rgba(fill, alpha / passes * 1.25); c.fill();
  }
}
const ellipse = (cx, cy, rx, ry, n = 28) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [cx + Math.cos(a) * rx * (1 + .05 * Math.sin(a * 3)), cy + Math.sin(a) * ry * (1 + .05 * Math.cos(a * 2))]; });
const rect = (x0, y0, x1, y1, n = 6) => { const o = []; for (let i = 0; i <= n; i++) o.push([lerp(x0, x1, i / n), y0]); for (let i = 0; i <= n; i++) o.push([x1, lerp(y0, y1, i / n)]); for (let i = 0; i <= n; i++) o.push([lerp(x1, x0, i / n), y1]); for (let i = 0; i <= n; i++) o.push([x0, lerp(y1, y0, i / n)]); return o; };
// una capa de lavados en un canvas propio (coordenadas de mundo, recortado a una caja)
function washLayer(x0, y0, x1, y1, fn) {
  const c2 = document.createElement('canvas'); c2.width = x1 - x0; c2.height = y1 - y0;
  const g = c2.getContext('2d'); g.translate(-x0, -y0); fn(g);
  return { cv: c2, x0, y0, x1, y1 };
}

// ---------- objetos: listas de pinceladas o lavados con su ventana de pintado ----------
const OBJ = [];
function strokes(L, p0, p1, o = {}) { const ob = { kind: 's', L, p0, p1, ...o }; ob.spr = sprite(L); OBJ.push(ob); return ob; }
function wash(layer, p0, p1, dir = 'down', o = {}) { const ob = { kind: 'w', ...layer, p0, p1, dir, ...o }; OBJ.push(ob); return ob; }

function drawObj(ob, t) {
  const p = seg(t, ob.p0, ob.p1); if (p <= 0) return;
  if (ob.hide && t > ob.hide) return;
  const c = ctx;
  if (ob.kind === 's') {
    const swayK = ob.sway ? ob.sway * (Math.sin(1.15 * t + ob.ph) + .4 * Math.sin(2.7 * t + 2 * ob.ph)) * ss(seg(t, ob.p1, ob.p1 + 1)) : 0;
    const rot = ob.rot ? ob.rot(t) : 0;
    if (swayK || rot) {
      c.save(); c.translate(ob.ax, ob.ay); if (rot) c.rotate(rot); if (swayK) c.transform(1, 0, swayK, 1, 0, 0); c.translate(-ob.ax, -ob.ay);
    }
    if (p < 1) drawList(c, ob.L, p); else c.drawImage(ob.spr.cv, ob.spr.x0, ob.spr.y0);
    if (swayK || rot) c.restore();
  } else {
    // pincel ancho: borde ondulado que avanza (wipe) y revela el lavado
    if (p >= 1) { c.drawImage(ob.cv, ob.x0, ob.y0); return; }
    const w = ob.x1 - ob.x0, h = ob.y1 - ob.y0;
    c.save(); c.beginPath();
    if (ob.dir === 'down') {
      const yy = ob.y0 + (h + 80) * eo(p);
      c.moveTo(ob.x0, ob.y0);
      for (let i = 0; i <= 24; i++) { const x = ob.x0 + w * i / 24; c.lineTo(x, yy - 40 + 40 * fbm(i * .7 + ob.x0 * .01)); }
      c.lineTo(ob.x1, ob.y0);
    } else {
      const xx = ob.x0 + (w + 80) * eo(p);
      c.moveTo(ob.x0, ob.y0);
      for (let i = 0; i <= 24; i++) { const y = ob.y0 + h * i / 24; c.lineTo(xx - 40 + 40 * fbm(i * .7 + ob.y0 * .01), y); }
      c.lineTo(ob.x0, ob.y1);
    }
    c.closePath(); c.clip(); c.drawImage(ob.cv, ob.x0, ob.y0); c.restore();
  }
}

// ---------- texto: notas a mano, títulos, etiquetas (en mundo) ----------
const TXT = [];
function text(o) { TXT.push(o); return o; }       // {txt, x, y, font, col, a, t0, t1 (revelado), hide, align, pass, halo}
function measure(o) { ctx.font = o.font; const m = ctx.measureText(o.txt); return m.width; }
function drawText(o, t, xf = true) {
  const p = seg(t, o.t0, o.t1); if (p <= 0 || (o.hide && t > o.hide)) return;
  const c = ctx; c.save(); c.font = o.font; c.textBaseline = 'alphabetic';
  const w = o.w || (o.w = measure(o)), al = o.align || 'center';
  const x0 = al === 'center' ? o.x - w / 2 : al === 'right' ? o.x - w : o.x;
  c.beginPath(); c.rect(x0 - 20, o.y - o.size * 1.4, (w + 40) * eo(p), o.size * 2.2); c.clip();
  c.textAlign = 'left';
  c.shadowColor = rgba(PAPER, .9); c.shadowBlur = o.size * .35;
  c.fillStyle = rgba(o.col || INK, (o.a ?? .9) * .5); c.fillText(o.txt, x0, o.y);
  c.shadowBlur = 0; c.fillStyle = rgba(o.col || INK, o.a ?? .9); c.fillText(o.txt, x0 + .6, o.y + .4);
  c.restore();
}
function textBox(o) { const w = o.w || (o.w = measure(o)), al = o.align || 'center'; const x0 = al === 'center' ? o.x - w / 2 : al === 'right' ? o.x - w : o.x; return [x0, o.y - o.size, x0 + w, o.y + o.size * .3]; }

// ---------- figuras pequeñas (siluetas pintadas, sin rostro) ----------
function personBack(x, y, s, cols) {          // sentado de espaldas: torso, hombros, cabeza; (x,y) = asiento
  const L = [];
  L.push(mk(qcurve(x - 34 * s, y, x - 30 * s, y - 120 * s, 6 * s, 8), 46 * s, cols.body, { prof: 'even', nb: 4, a: .85 }));
  L.push(mk(qcurve(x + 34 * s, y, x + 30 * s, y - 120 * s, -6 * s, 8), 46 * s, cols.body, { prof: 'even', nb: 4, a: .85 }));
  L.push(mk(qcurve(x - 62 * s, y - 112 * s, x + 62 * s, y - 112 * s, -16 * s, 10), 30 * s, cols.body2, { prof: 'even', nb: 4, a: .8 }));
  L.push(mk(qcurve(x, y - 128 * s, x, y - 150 * s, 0, 4), 22 * s, cols.skin, { prof: 'even', nb: 0, a: .85 }));
  L.push(mk(qcurve(x - 4 * s, y - 150 * s, x + 2 * s, y - 196 * s, 3 * s, 6), 56 * s, cols.hair, { prof: 'leaf', nb: 5, a: .9 }));
  L.push(mk(qcurve(x - 28 * s, y - 166 * s, x - 31 * s, y - 154 * s, 0, 3), 9 * s, cols.skin, { prof: 'leaf', nb: 0, a: .8 }));
  L.push(mk(qcurve(x + 28 * s, y - 166 * s, x + 31 * s, y - 154 * s, 0, 3), 9 * s, cols.skin, { prof: 'leaf', nb: 0, a: .8 }));
  L.push(mk(qcurve(x - 64 * s, y - 110 * s, x - 60 * s, y - 10 * s, 6 * s, 8), 5 * s, INK2, { prof: 'even', nb: 0, a: .55, rough: .35 }));
  L.push(mk(qcurve(x + 64 * s, y - 110 * s, x + 60 * s, y - 10 * s, -6 * s, 8), 5 * s, INK2, { prof: 'even', nb: 0, a: .55, rough: .35 }));
  return L;
}
function personWash(g, x, y, s, cols) {        // lavado: torso con hombros redondeados, cuello, cabeza (pelo), orejas
  const T = [[x - 72 * s, y], [x - 74 * s, y - 70 * s], [x - 68 * s, y - 104 * s], [x - 46 * s, y - 120 * s], [x - 16 * s, y - 126 * s],
    [x + 16 * s, y - 126 * s], [x + 46 * s, y - 120 * s], [x + 68 * s, y - 104 * s], [x + 74 * s, y - 70 * s], [x + 72 * s, y]];
  washPoly(g, T, cols.body, .8, 3, 2.5 * s);
  washPoly(g, [[x + 8 * s, y], [x + 10 * s, y - 118 * s], [x + 46 * s, y - 116 * s], [x + 68 * s, y - 100 * s], [x + 72 * s, y]], cols.body2, .45, 3, 2 * s);
  washPoly(g, rect(x - 13 * s, y - 152 * s, x + 13 * s, y - 120 * s, 2), cols.skin, .85, 3, 1.5 * s);
  washPoly(g, ellipse(x - 33 * s, y - 168 * s, 7 * s, 11 * s, 14), cols.skin, .85, 2, 1 * s);
  washPoly(g, ellipse(x + 33 * s, y - 168 * s, 7 * s, 11 * s, 14), cols.skin, .85, 2, 1 * s);
  washPoly(g, ellipse(x, y - 182 * s, 35 * s, 40 * s, 30), cols.hair, .9, 3, 2 * s);
  drawS(g, mk(qcurve(x - 70 * s, y - 4 * s, x - 46 * s, y - 119 * s, 18 * s, 12), 3.2 * s, INK2, { prof: 'even', nb: 0, a: .45, rough: .4 }));
  drawS(g, mk(qcurve(x + 70 * s, y - 4 * s, x + 46 * s, y - 119 * s, -18 * s, 12), 3.2 * s, INK2, { prof: 'even', nb: 0, a: .45, rough: .4 }));
  drawS(g, mk(qcurve(x, y - 118 * s, x + 2 * s, y - 2 * s, 2 * s, 10), 2 * s, INK2, { prof: 'even', nb: 0, a: .25, rough: .4 }));
}
function runner(x, y, s, ph) {                 // figura corriendo, piernas y brazos en fase ph (se construye por cuadro con semilla fija)
  const L = [], a = Math.sin(ph), b = Math.cos(ph);
  const hip = [x, y - 52 * s], sh = [x + 6 * s, y - 92 * s];
  L.push(mk(qcurve(hip[0], hip[1], sh[0], sh[1], 2 * s, 5), 15 * s, COL.blue, { prof: 'even', nb: 0, a: .85 }));
  L.push(mk(qcurve(hip[0], hip[1], x + 26 * a * s, y - 4 * s + 6 * Math.max(0, b) * s, 4 * s, 5), 8 * s, COL.brown2, { prof: 'tip', nb: 0, a: .85 }));
  L.push(mk(qcurve(hip[0], hip[1], x - 26 * a * s, y - 4 * s + 6 * Math.max(0, -b) * s, 4 * s, 5), 8 * s, COL.brown2, { prof: 'tip', nb: 0, a: .75 }));
  L.push(mk(qcurve(sh[0], sh[1] + 4 * s, sh[0] - 22 * a * s, sh[1] + 30 * s, -4 * s, 4), 6 * s, COL.blue, { prof: 'tip', nb: 0, a: .7 }));
  L.push(mk(qcurve(sh[0], sh[1] + 4 * s, sh[0] + 22 * a * s, sh[1] + 30 * s, 4 * s, 4), 6 * s, COL.blue, { prof: 'tip', nb: 0, a: .7 }));
  L.push(mk(qcurve(sh[0] + 1 * s, sh[1] - 8 * s, sh[0] + 2 * s, sh[1] - 26 * s, 2 * s, 4), 20 * s, COL.hair, { prof: 'leaf', nb: 0, a: .9 }));
  return L;
}
function kid(x, y, s, body) {                  // niño sentado, de espaldas, muy pequeño
  return [mk(qcurve(x, y, x + 1 * s, y - 40 * s, 2 * s, 5), 26 * s, body, { prof: 'even', nb: 3, a: .85 }),
    mk(qcurve(x, y - 42 * s, x + 1 * s, y - 64 * s, 1 * s, 4), 26 * s, COL.hair, { prof: 'leaf', nb: 0, a: .9 })];
}

// ---------- la pluma ----------
let FEATHER;
function buildFeather() {                     // local: raíz (0,0), punta hacia arriba (y negativa)
  const L = [], len = 190;
  for (let i = 0; i < 26; i++) {
    const s = i / 25, y = -14 - s * (len - 24), half = 46 * Math.sin(Math.PI * (s * .86 + .1)) * (1 - s * .25);
    const side = i % 2 ? 1 : -1, ang = side > 0 ? -.55 : Math.PI + .55;
    const ln = half * rnd(.85, 1.1);
    L.push(mk(polar(0, y, ang + rnd(-.08, .08), ln, side * rnd(2, 5), 5), rnd(6, 9), pick([COL.cloud, COL.blue2, COL.grey]), { prof: 'leaf', nb: 2, a: rnd(.55, .8), rough: .35 }));
  }
  L.push(mk(qcurve(0, 18, 0, -len, -6, 16), 5, INK2, { prof: 'tip', nb: 0, a: .8 }));
  return L;
}
// trayectoria de la pluma en el mundo
function featherPos(t) {
  const y = camY(Math.min(t, 51.6));
  let fx = 540 + 170 * Math.sin(t * 1.05) + 60 * Math.sin(t * 2.3 + 1);
  let fy = y - 120 + 90 * Math.sin(t * .8);
  let rot = .55 * Math.cos(t * 1.05) + .15 * Math.sin(t * 2.3);
  if (t < 3.5) fy = lerp(y - 1150, fy, eo(seg(t, 0, 3.5)));                       // entra desde arriba
  if (t > 4.0 && t < 8.6) fy -= 380 * ss(seg(t, 4.2, 5.0)) * (1 - ss(seg(t, 7.6, 8.6)));   // sube sobre el título
  if (t > 16.4 && t < 18.8) { const g = seg(t, 16.5, 18.6); fy -= 520 * Math.sin(Math.PI * g); fx += 260 * Math.sin(Math.PI * g); rot += 2.6 * eio(g); }  // ráfaga
  if (t > 51.4) {                                                                    // sube por toda la hoja
    const u = eio(seg(t, 51.6, 58.2)); fy = lerp(18100, 700, u); fx = 540 + 220 * Math.sin(t * 1.3); rot = .35 * Math.sin(t * 1.3);
  }
  return [fx, fy, rot];
}
let PATH = [];

// ---------- capítulos ----------
function build() {
  // C0 · cielo y título
  withSeed(11, () => {
    wash(washLayer(-200, -200, 1280, 2000, g => {
      const gr = g.createLinearGradient(0, 0, 0, 1900); gr.addColorStop(0, rgba(COL.sky, .55)); gr.addColorStop(.6, rgba(COL.sky2, .45)); gr.addColorStop(1, rgba(PAPER, 0));
      g.fillStyle = gr; g.fillRect(-200, -200, 1480, 2200);
      washPoly(g, ellipse(260, 420, 240, 60), COL.cloud, .28); washPoly(g, ellipse(800, 700, 300, 70), COL.cloud, .24); washPoly(g, ellipse(420, 1500, 360, 70), COL.cloud, .18);
    }), 0, 1.4, 'down');
    strokes([mk(qcurve(250, 1182, 830, 1176, -6, 30), 9, COL.ochre, { prof: 'even', nb: 4, a: .85, rough: .3 })], 5.0, 5.7);
  });
  text({ txt: 'Forrest Gump', x: 540, y: 1140, size: 150, font: '600 150px "Cormorant Garamond"', t0: 3.9, t1: 4.8, id: 'title' });
  text({ txt: '1994 · dir. Robert Zemeckis', x: 540, y: 1262, size: 62, font: '600 62px Caveat', col: INK2, t0: 4.9, t1: 5.6, id: 'sub1' });
  text({ txt: 'RESEÑA SIN SPOILERS', x: 540, y: 980, size: 26, font: '400 26px "IBM Plex Mono"', col: INK2, a: .75, t0: 5.2, t1: 5.8, id: 'tag' });

  // C1 · el banco y la parada
  withSeed(21, () => {
    const y0 = Y0[1];
    wash(washLayer(-100, y0 + 600, 1180, y0 + 1800, g => {
      washPoly(g, [[-100, y0 + 1240], [1180, y0 + 1220], [1180, y0 + 1520], [-100, y0 + 1540]], COL.ochre2, .5);
      washPoly(g, [[-100, y0 + 1520], [1180, y0 + 1500], [1180, y0 + 1800], [-100, y0 + 1800]], COL.grey, .35);
      washPoly(g, [[-100, y0 + 1180], [1180, y0 + 1160], [1180, y0 + 1250], [-100, y0 + 1260]], COL.sage, .35);
    }), 8.4, 9.6, 'right');
    const T = []; clump(T, 150, y0 + 950, 170, 70, [COL.green, COL.green2, COL.sage], { sx: 1.2, sy: .9, l0: 16, l1: 34, w0: 10, w1: 18 });
    clump(T, 960, y0 + 900, 190, 80, [COL.green, COL.dgreen, COL.sage], { sx: 1.1, sy: .95, l0: 16, l1: 34, w0: 10, w1: 18 });
    T.push(mk(qcurve(150, y0 + 1230, 160, y0 + 1000, 8, 8), 26, COL.brown, { prof: 'trunk', nb: 5 }));
    T.push(mk(qcurve(960, y0 + 1220, 950, y0 + 960, -8, 8), 30, COL.brown, { prof: 'trunk', nb: 5 }));
    strokes(T, 8.9, 10.4, { sway: .006, ph: 1, ax: 540, ay: y0 + 1230 });
    const S = [];
    S.push(mk(qcurve(250, y0 + 1300, 252, y0 + 720, 0, 12), 10, INK2, { prof: 'even', nb: 3 }));
    S.push(mk(qcurve(182, y0 + 740, 322, y0 + 740, 0, 6), 70, COL.blue, { prof: 'even', nb: 6, a: .8 }));
    strokes(S, 9.6, 10.6);
    const B = [];
    for (const yy of [1085, 1125]) B.push(mk(qcurve(400, y0 + yy, 900, y0 + yy - 4, -3, 14), 22, COL.brown2, { prof: 'even', nb: 5 }));
    B.push(mk(qcurve(390, y0 + 1190, 910, y0 + 1186, -2, 14), 26, COL.brown, { prof: 'even', nb: 6 }));
    for (const xx of [430, 870]) B.push(mk(qcurve(xx, y0 + 1196, xx + 4, y0 + 1290, 0, 6), 9, INK2, { prof: 'even', nb: 0 }));
    B.push(mk(qcurve(800, y0 + 1290, 800, y0 + 1290 - 1, 0, 2), 1, INK2, { prof: 'even', nb: 0 }));
    strokes(B, 10.2, 11.4);
    wash(washLayer(520, y0 + 900, 740, y0 + 1200, g => personWash(g, 630, y0 + 1186, 1.2, { body: COL.suit, body2: COL.suit2, skin: COL.skin, hair: COL.hair })), 11.0, 12.4, 'down');
    const C = [mk(qcurve(760, y0 + 1255, 860, y0 + 1255, -2, 8), 64, COL.brown2, { prof: 'even', nb: 6, a: .85 }),
      mk(qcurve(790, y0 + 1212, 830, y0 + 1212, -14, 8), 6, INK2, { prof: 'even', nb: 0 })];
    strokes(C, 12.4, 13.0);
  });
  text({ txt: 'una parada de autobús, Savannah', x: 150, y: Y0[1] + 640, size: 50, font: '600 50px Caveat', col: INK2, align: 'left', t0: 12.6, t1: 13.6, id: 'n_bench' });

  // C2 · el camino y el campo
  withSeed(31, () => {
    const y0 = Y0[2];
    const road = qctrl(260, y0 + 120, 980, y0 + 520, 420, y0 + 980, 40);
    strokes([mk(road, 120, COL.dust, { prof: 'even', nb: 9, a: .75, rough: .18 }), mk(road.map(([x, y]) => [x + 46, y]), 6, COL.brown, { prof: 'even', nb: 0, a: .35 })], 18.0, 19.6);
    const G = []; clump(G, 900, y0 + 300, 140, 50, [COL.green, COL.sage], { sx: 1, sy: .8 }); clump(G, 160, y0 + 760, 130, 45, [COL.green2, COL.sage], { sx: 1, sy: .8 });
    strokes(G, 18.3, 19.6, { sway: .008, ph: 2, ax: 540, ay: y0 + 900 });
    window.ROAD = road;
    wash(washLayer(0, y0 + 1060, 1080, y0 + 1720, g => {
      washPoly(g, [[200, y0 + 1100], [880, y0 + 1100], [1060, y0 + 1700], [20, y0 + 1700]], COL.green, .55, 3, 8);
      for (let i = 0; i < 6; i++) { const yy = y0 + 1140 + i * 100, k = (yy - (y0 + 1100)) / 600; g.strokeStyle = rgba(PAPER, .85); g.lineWidth = 6 + k * 5; g.beginPath(); g.moveTo(lerp(200, 20, k) + 10, yy); g.lineTo(lerp(880, 1060, k) - 10, yy + rnd(-4, 4)); g.stroke(); }
    }), 19.8, 20.8, 'down');
    const P = [mk(qcurve(470, y0 + 1110, 470, y0 + 1000, 0, 6), 9, COL.ochre, { prof: 'even', nb: 0 }), mk(qcurve(610, y0 + 1110, 610, y0 + 1000, 0, 6), 9, COL.ochre, { prof: 'even', nb: 0 }),
      mk(qcurve(470, y0 + 1060, 610, y0 + 1060, 0, 6), 9, COL.ochre, { prof: 'even', nb: 0 }), mk(qcurve(540, y0 + 1060, 540, y0 + 1112, 0, 4), 8, COL.ochre, { prof: 'even', nb: 0 })];
    strokes(P, 20.6, 21.1);
  });

  // C3 · selva y lluvia
  withSeed(41, () => {
    const y0 = Y0[3];
    wash(washLayer(-100, y0 + 500, 1180, y0 + 1800, g => {
      washPoly(g, [[-100, y0 + 1100], [200, y0 + 980], [520, y0 + 1060], [800, y0 + 940], [1180, y0 + 1040], [1180, y0 + 1800], [-100, y0 + 1800]], COL.sage, .45, 3, 10);
      washPoly(g, [[-100, y0 + 1350], [1180, y0 + 1320], [1180, y0 + 1800], [-100, y0 + 1800]], COL.dgreen, .35, 3, 10);
      const gr = g.createLinearGradient(0, y0 + 500, 0, y0 + 1000); gr.addColorStop(0, rgba(COL.grey, 0)); gr.addColorStop(1, rgba(COL.grey, .22)); g.fillStyle = gr; g.fillRect(-100, y0 + 500, 1280, 500);
    }), 22.3, 23.1, 'down');
    const L = [];
    for (const [x, h, lean] of [[170, 720, 60], [420, 560, -40], [760, 660, 50], [980, 520, -30]]) {
      const base = [x, y0 + 1420], top = [x + lean, y0 + 1420 - h];
      const tr = mk(qcurve(base[0], base[1], top[0], top[1], lean * .4, 12), 30, COL.brown, { prof: 'trunk', nb: 5, a: .8 }); L.push(tr);
      for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * .38 + rnd(-.1, .1); L.push(mk(polar(top[0], top[1], a, rnd(150, 230), (k < 4 ? -1 : 1) * rnd(30, 60), 10), rnd(20, 30), pick([COL.dgreen, COL.green2]), { prof: 'leaf', nb: 4, a: .8 })); }
    }
    strokes(L, 22.6, 23.7, { sway: .01, ph: 3, ax: 540, ay: y0 + 1420 });
  });

  // C4 · ping-pong
  withSeed(51, () => {
    const y0 = Y0[4] - 150;
    wash(washLayer(60, y0 + 820, 1020, y0 + 1560, g => {
      washPoly(g, [[260, y0 + 880], [820, y0 + 880], [990, y0 + 1380], [90, y0 + 1380]], COL.dgreen, .6, 3, 5);
      g.strokeStyle = rgba(PAPER, .9); g.lineWidth = 7; g.beginPath(); g.moveTo(540, y0 + 882); g.lineTo(540, y0 + 1378); g.stroke();
    }), 24.9, 25.4, 'down');
    const L = [mk(qcurve(170, y0 + 1120, 910, y0 + 1120, 0, 14), 8, INK2, { prof: 'even', nb: 0 }),
      mk(qcurve(175, y0 + 1122, 175, y0 + 1080, 0, 4), 7, INK2, { prof: 'even', nb: 0 }), mk(qcurve(905, y0 + 1122, 905, y0 + 1080, 0, 4), 7, INK2, { prof: 'even', nb: 0 })];
    for (let i = 0; i < 16; i++) L.push(mk(qcurve(180 + i * 45, y0 + 1084, 180 + i * 45, y0 + 1120, 0, 3), 1.6, INK2, { prof: 'even', nb: 0, a: .5 }));
    L.push(mk(qcurve(140, y0 + 1382, 150, y0 + 1520, 0, 5), 10, INK2, { prof: 'even', nb: 0 }), mk(qcurve(940, y0 + 1382, 930, y0 + 1520, 0, 5), 10, INK2, { prof: 'even', nb: 0 }));
    strokes(L, 25.1, 25.7);
    wash(washLayer(200, y0 + 660, 400, y0 + 900, g => { washPoly(g, ellipse(300, y0 + 750, 56, 62, 28), COL.red, .85); drawS(g, mk(qcurve(300, y0 + 808, 288, y0 + 880, 0, 5), 18, COL.brown, { prof: 'even', nb: 0 })); }), 25.2, 25.6, 'down');
    wash(washLayer(690, y0 + 1350, 900, y0 + 1600, g => { washPoly(g, ellipse(800, y0 + 1430, 60, 66, 28), COL.red, .85); drawS(g, mk(qcurve(800, y0 + 1492, 816, y0 + 1570, 0, 5), 18, COL.brown, { prof: 'even', nb: 0 })); }), 25.3, 25.7, 'down');
  });

  // C5 · estallido de historia (≤ 1 s)
  withSeed(61, () => {
    const y0 = Y0[5], b0 = 29.0, b1 = 30.0;
    wash(washLayer(60, y0 + 420, 480, y0 + 860, g => { washPoly(g, ellipse(260, y0 + 640, 140, 140, 40), COL.ochre2, .6); washPoly(g, ellipse(312, y0 + 618, 112, 126, 40), PAPER, .75); }), b0, b0 + .6, 'right');
    wash(washLayer(470, y0 + 640, 1010, y0 + 1110, g => {
      washPoly(g, rect(530, y0 + 760, 950, y0 + 1060, 4), COL.brown2, .8, 3, 4);
      washPoly(g, rect(570, y0 + 795, 840, y0 + 1025, 4), COL.blue2, .8, 3, 3);
      for (let i = 0; i < 7; i++) drawS(g, mk(qcurve(585, y0 + 820 + i * 30, 825, y0 + 820 + i * 30, 0, 6), 3, COL.grey, { prof: 'even', nb: 0, a: .4 }));
      washPoly(g, ellipse(895, y0 + 840, 18, 18, 14), INK2, .6, 2, 1); washPoly(g, ellipse(895, y0 + 900, 18, 18, 14), INK2, .6, 2, 1);
      drawS(g, mk(qcurve(690, y0 + 760, 640, y0 + 660, 0, 5), 5, INK2, { prof: 'even', nb: 0 })); drawS(g, mk(qcurve(790, y0 + 760, 850, y0 + 660, 0, 5), 5, INK2, { prof: 'even', nb: 0 }));
    }), b0 + .1, b0 + .7, 'down');
    const PN = [mk(qctrl(40, y0 + 1150, 540, y0 + 1240, 1040, y0 + 1140, 24), 3, INK2, { prof: 'even', nb: 0, a: .7 })];
    for (let i = 0; i < 11; i++) { const u = (i + .5) / 11, x = lerp(40, 1040, u), y = y0 + 1150 + 90 * 4 * u * (1 - u) * .95; PN.push(mk(qcurve(x, y + 4, x + 6, y + 70, 0, 5), 44, [COL.red, COL.blue, COL.ochre, COL.green][i % 4], { prof: 'tip', nb: 3, a: .8 })); }
    strokes(PN, b0 + .2, b1);
    const FW = [];
    for (const [cx, cy, col] of [[760, y0 + 470, COL.blue], [560, y0 + 360, COL.red], [920, y0 + 330, COL.ochre]]) for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; FW.push(mk(polar(cx + Math.cos(a) * 22, cy + Math.sin(a) * 22, a, rnd(60, 95), rnd(-8, 8), 5), rnd(6, 9), col, { prof: 'tip', nb: 2, a: .8 })); }
    strokes(FW, b0 + .3, b1);
    const CR = []; for (let i = 0; i < 26; i++) CR.push(mk(qcurve(40 + i * 40, y0 + 1350, 40 + i * 40 + 2, y0 + 1320 - rnd(0, 20), 0, 3), rnd(26, 34), pick([COL.hair, COL.brown, INK2, COL.grey]), { prof: 'leaf', nb: 0, a: .75 }));
    strokes(CR, b0 + .4, b1);
  });
  text({ txt: '1950  →  1980', x: 540, y: Y0[5] + 200, size: 40, font: '400 40px "IBM Plex Mono"', col: INK2, a: .8, t0: 29.1, t1: 29.8, id: 'years' });

  // C7 · el árbol y el columpio
  withSeed(71, () => {
    const y0 = Y0[7] - 170;
    wash(washLayer(-100, y0 + 1380, 1180, y0 + 1800, g => { washPoly(g, [[-100, y0 + 1460], [400, y0 + 1420], [1180, y0 + 1450], [1180, y0 + 1800], [-100, y0 + 1800]], COL.green, .45, 3, 10); }), 35.7, 36.4, 'right');
    const T = [mk(qcurve(470, y0 + 1480, 500, y0 + 760, 30, 16), 90, COL.brown, { prof: 'trunk', nb: 9 })];
    T.push(mk(qcurve(500, y0 + 960, 860, y0 + 900, -40, 12), 34, COL.brown, { prof: 'tip', nb: 5 }));
    T.push(mk(qcurve(495, y0 + 860, 230, y0 + 720, 30, 12), 30, COL.brown, { prof: 'tip', nb: 5 }));
    T.push(edgeOf(T[0], 1, 6, INK2, .6));
    clump(T, 520, y0 + 560, 330, 240, [COL.green, COL.green2, COL.dgreen, COL.sage], { sx: 1.25, sy: .85, l0: 20, l1: 44, w0: 12, w1: 24 });
    strokes(T, 35.9, 38.2, { sway: .005, ph: 4, ax: 480, ay: y0 + 1480 });
    const SW = [mk(qcurve(700, y0 + 925, 700, y0 + 1320, 0, 10), 3.5, INK2, { prof: 'even', nb: 0 }), mk(qcurve(830, y0 + 912, 830, y0 + 1320, 0, 10), 3.5, INK2, { prof: 'even', nb: 0 }),
      mk(qcurve(684, y0 + 1324, 846, y0 + 1324, 0, 8), 16, COL.brown2, { prof: 'even', nb: 3 }), ...kid(735, y0 + 1316, 1.35, COL.blue2), ...kid(800, y0 + 1316, 1.4, COL.ochre)];
    strokes(SW, 38.6, 39.8, { rot: t => .05 * Math.sin((t - 39.8) * 1.9) * ss(seg(t, 39.8, 40.6)), ax: 765, ay: y0 + 918 });
  });
  text({ txt: 'un amor · una lealtad', x: 395, y: Y0[7] + 1010, align: 'right', size: 48, font: '600 48px Caveat', col: INK2, t0: 39.6, t1: 40.5, id: 'n_tree' });

  // C8 · de espaldas, frente al horizonte
  withSeed(81, () => {
    const y0 = Y0[8];
    wash(washLayer(-100, y0 + 500, 1180, y0 + 1800, g => {
      const gr = g.createLinearGradient(0, y0 + 500, 0, y0 + 1150); gr.addColorStop(0, rgba(COL.sky, .0)); gr.addColorStop(.5, rgba(COL.ochre2, .45)); gr.addColorStop(1, rgba(COL.sky2, .5)); g.fillStyle = gr; g.fillRect(-100, y0 + 500, 1280, 650);
      washPoly(g, [[-100, y0 + 1130], [1180, y0 + 1120], [1180, y0 + 1800], [-100, y0 + 1800]], COL.sage, .38, 3, 8);
    }), 42.9, 43.7, 'down');
    strokes([mk(qcurve(-40, y0 + 1128, 1120, y0 + 1122, -3, 30), 4, INK2, { prof: 'even', nb: 3, a: .7 })], 43.2, 43.9);
    wash(washLayer(280, y0 + 760, 800, y0 + 1420, g => personWash(g, 540, y0 + 1400, 3.0, { body: COL.suit, body2: COL.suit2, skin: COL.skin, hair: COL.hair })), 43.4, 44.6, 'down');
  });
  text({ txt: 'Tom Hanks · Forrest', x: 540, y: Y0[8] + 700, size: 64, font: '600 64px Caveat', col: INK2, t0: 44.0, t1: 44.9, id: 'n_hanks' });

  // C9 · la caja de bombones
  withSeed(91, () => {
    const y0 = Y0[9];
    wash(washLayer(150, y0 + 380, 930, y0 + 1260, g => {
      washPoly(g, rect(220, y0 + 700, 860, y0 + 1200), COL.brown2, .7, 3, 5); washPoly(g, rect(262, y0 + 740, 818, y0 + 1160), COL.sky2, .75, 3, 4);
      washPoly(g, [[250, y0 + 660], [830, y0 + 630], [800, y0 + 420], [210, y0 + 450]], COL.red, .65, 3, 5);
    }), 46.9, 47.6, 'down');
    strokes([mk(qcurve(520, y0 + 440, 540, y0 + 650, 6, 8), 26, COL.ochre, { prof: 'even', nb: 4 }), mk(qcurve(220, y0 + 545, 820, y0 + 525, -6, 12), 22, COL.ochre, { prof: 'even', nb: 4 })], 47.3, 47.8);
    for (let k = 0; k < 6; k++) {
      const cx = 360 + (k % 3) * 180, cy = y0 + 860 + Math.floor(k / 3) * 190, tb = bt(67) + k * BEAT;   // tiempos 67..72 (47.86 s …)
      wash(washLayer(cx - 80, cy - 80, cx + 80, cy + 80, g => { washPoly(g, ellipse(cx, cy, 58, 54, 30), k % 2 ? COL.hair : COL.brown, .9, 3, 2.5);
        washPoly(g, ellipse(cx - 14, cy - 16, 22, 14, 16), COL.brown2, .5, 2, 1.5);
        drawS(g, mk(qcurve(cx - 36, cy - 6, cx + 36, cy + 6, 16, 8), 6, COL.ochre2, { prof: 'even', nb: 0, a: .85 })); }), tb, tb + .3, 'down');
    }
  });
  text({ txt: '6 PREMIOS ÓSCAR · INCL. MEJOR PELÍCULA', x: 540, y: Y0[9] + 340, size: 30, font: '400 30px "IBM Plex Mono"', col: INK2, a: .85, t0: 48.0, t1: 48.9, id: 'oscars' });

  // la pluma y su trayectoria
  FEATHER = withSeed(5, buildFeather); FEATHER.spr = sprite(FEATHER);
  for (let t = 0; t <= 51.4; t += .1) PATH.push(featherPos(t));
}

// ---------- eventos de sonido (exportados a events.json) ----------
const EV = [];
function events() {
  const B = (t, d, g = 1, pan = 0) => EV.push({ t, type: 'brush', d, g, pan });
  for (const ob of OBJ) B(ob.p0, Math.min(2.4, Math.max(.35, ob.p1 - ob.p0)), ob.kind === 'w' ? .7 : .5, hash(ob.p0) * 1.2 - .6);
  for (const o of TXT) EV.push({ t: o.t0, type: 'pen', d: o.t1 - o.t0 });
  EV.push({ t: 12.45, type: 'thump', g: .5 });                       // la maleta
  EV.push({ t: 16.45, type: 'gust', d: 2.6 });                       // ráfaga (entra antes del corte: J-cut)
  for (let k = 0; k < 9; k++) EV.push({ t: 19.1 + k * .32, type: 'step', g: .35 });
  EV.push({ t: 21.0, type: 'whistle' }, { t: 21.15, type: 'kick' });
  for (let k = 0; k < 4; k++) EV.push({ t: bt(36) + k * BEAT, type: 'ping', pan: k % 2 ? .4 : -.4 });       // 25.71 s …
  for (let k = 0; k < 4; k++) EV.push({ t: bt(36) + k * BEAT + BEAT / 2, type: 'bounce', pan: 0 });
  EV.push({ t: 29.35, type: 'firework', pan: -.5 }, { t: 29.6, type: 'firework', pan: .5 }, { t: 29.85, type: 'firework', pan: 0 });
  EV.push({ t: 39.9, type: 'creak' }, { t: 41.8, type: 'creak' });
  for (let k = 0; k < 6; k++) EV.push({ t: bt(67) + k * BEAT, type: 'drop', pan: (k % 3 - 1) * .4 });
  EV.push({ t: bt(72), type: 'stamp' });                             // 51.43 s, el sello «6»
  EV.push({ t: 58.4, type: 'mist', d: 1.4 }, { t: 61.6, type: 'brush', d: .9, g: .6, pan: .2 });
  EV.sort((a, b) => a.t - b.t);
}

// ---------- subtítulos (pantalla) ----------
function wrap(txt, maxW) { const ws = txt.split(' '), out = []; let cur = ''; for (const w of ws) { const tr = cur ? cur + ' ' + w : w; if (ctx.measureText(tr).width > maxW && cur) { out.push(cur); cur = w; } else cur = tr; } if (cur) out.push(cur); return out; }
function balance(txt, maxW) { let L = wrap(txt, maxW); if (L.length === 2) { for (let w = maxW; w > 300; w -= 10) { const M = wrap(txt, w); if (M.length > 2) break; L = M; } } return L; }
function subtitles(t) {
  const s = TL.subs.find(s => t >= s.t0 && t < s.t1); if (!s) return;
  const a = ss(seg(t, s.t0, s.t0 + .18)) * (1 - ss(seg(t, s.t1 - .18, s.t1)));
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = 'italic 500 50px "Cormorant Garamond"'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  const L = balance(s.text, 860), y0 = 1470 - (L.length - 1) * 30;
  L.forEach((ln, i) => {
    const y = y0 + i * 62;
    ctx.shadowColor = rgba(PAPER, 1); ctx.shadowBlur = 22; ctx.fillStyle = rgba(PAPER, .75 * a);
    for (let k = 0; k < 3; k++) ctx.fillText(ln, 520, y);
    ctx.shadowBlur = 0; ctx.fillStyle = rgba(INK, .82 * a); ctx.fillText(ln, 520, y);
  });
  ctx.textAlign = 'left';
}

// ---------- pelota de ping-pong (en el mundo, ligada a los tiempos) ----------
function pingBall(t) {
  const y0 = Y0[4] - 150; if (t < bt(35) || t > 28.7) return;
  const A = [330, y0 + 760], Bp = [770, y0 + 1410];
  const k = Math.floor((t - bt(36)) / BEAT), u = ((t - bt(36)) / BEAT) - k;
  let from = k % 2 ? Bp : A, to = k % 2 ? A : Bp;
  if (t < bt(36)) { from = [540, y0 + 700]; to = A; }
  const uu = t < bt(36) ? seg(t, bt(35), bt(36)) : u;
  const x = lerp(from[0], to[0], uu), bounceY = lerp(from[1], to[1], .5) + 40, yl = lerp(from[1], to[1], uu);
  const y = uu < .5 ? lerp(from[1], bounceY, uu * 2) - 90 * Math.sin(Math.PI * uu * 2) * .5 : lerp(bounceY, to[1], (uu - .5) * 2) - 120 * Math.sin(Math.PI * (uu - .5) * 2);
  ctx.fillStyle = rgba(COL.grey, .25); ctx.beginPath(); ctx.ellipse(x + 8, yl + 26, 18, 7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba('#f6efe2', 1); ctx.beginPath(); ctx.arc(x, y, 17, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(INK2, .7); ctx.lineWidth = 3; ctx.stroke();
}

// ---------- lluvia (pantalla) ----------
function rain(t) {
  const a = ss(seg(t, 22.5, 23.2)) * (1 - ss(seg(t, 24.6, 25.2))); if (a <= 0) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = rgba(COL.blue, .45 * a); ctx.lineCap = 'round';
  for (let i = 0; i < 150; i++) { const x0 = hash(i) * 1300 - 100, sp = 1500 + hash(i + 9) * 700, y = ((hash(i + 3) * 2200 + t * sp) % 2200) - 140; ctx.lineWidth = 1.5 + hash(i + 5) * 2; ctx.beginPath(); ctx.moveTo(x0 + y * .12, y); ctx.lineTo(x0 + (y + 46) * .12, y + 46); ctx.stroke(); }
}

// ---------- corredor y balón ----------
function runnerAt(t) {
  if (t < 18.6 || t > 22.8) return;
  const R = window.ROAD, u = clamp((t - 18.6) / 3.0), i = Math.min(R.length - 2, Math.floor(u * (R.length - 1))), f = u * (R.length - 1) - i;
  const x = lerp(R[i][0], R[i + 1][0], f), y = lerp(R[i][1], R[i + 1][1], f);
  for (let k = 1; k < 8; k++) { const uk = clamp(u - k * .03), ik = Math.min(R.length - 2, Math.floor(uk * (R.length - 1))); ctx.fillStyle = rgba(COL.dust, .35 * (1 - k / 8)); ctx.beginPath(); ctx.ellipse(R[ik][0] + 10 * hash(k), R[ik][1] + 8, 26 - k * 2, 10, 0, 0, 7); ctx.fill(); }
  const L = withSeed(7, () => runner(x, y, 1.7, t * 13));
  ctx.globalAlpha = ss(seg(t, 18.6, 18.9)); for (const s of L) drawS(ctx, s); ctx.globalAlpha = 1;
  if (t > 21.1) {                                                     // el balón vuela hacia los postes
    const y0 = Y0[2], v = eo(seg(t, 21.15, 22.4)), bx = lerp(560, 540, v), by = lerp(y0 + 1650, y0 + 1020, v) - 260 * Math.sin(Math.PI * v);
    ctx.save(); ctx.translate(bx, by); ctx.rotate(t * 9); ctx.fillStyle = rgba(COL.brown, .9); ctx.beginPath(); ctx.ellipse(0, 0, 30 - 10 * v, 18 - 6 * v, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(PAPER, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.stroke(); ctx.restore();
  }
}

// ---------- el sello «6» ----------
function stamp(t) {
  const ts = bt(72); if (t < ts) return;
  const y0 = Y0[9], p = seg(t, ts, ts + .25), sc = 1 + .5 * (1 - eo(p));
  ctx.save(); ctx.translate(820, y0 + 1130); ctx.rotate(-.14); ctx.scale(sc, sc); ctx.globalAlpha = ss(p);
  ctx.strokeStyle = rgba(COL.ver, .85); ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 92, 0, 7); ctx.stroke();
  ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, 78, 0, 7); ctx.stroke();
  ctx.fillStyle = rgba(COL.ver, .85); ctx.textAlign = 'center'; ctx.font = '600 96px "Cormorant Garamond"'; ctx.fillText('6', 0, 22);
  ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillText('ÓSCAR', 0, 58); ctx.restore(); ctx.textAlign = 'left';
}

// ---------- tarjeta final (pantalla, sobre la niebla) ----------
const END = [
  { txt: 'Forrest Gump', x: 540, y: 820, size: 140, font: '600 140px "Cormorant Garamond"', t0: 59.7, t1: 60.6, id: 'e_title' },
  { txt: '1994', x: 540, y: 900, size: 34, font: '400 34px "IBM Plex Mono"', col: INK2, a: .8, t0: 60.4, t1: 60.9, id: 'e_year' },
  { txt: 'Veredicto: imprescindible', x: 540, y: 1030, size: 72, font: '600 72px Caveat', col: COL.ver, a: .92, t0: 60.8, t1: 61.8, id: 'e_verdict' },
];
let UNDER;
function endCard(t) {
  const m = seg(t, 58.4, 59.7); if (m <= 0) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save(); ctx.beginPath(); const yy = 1920 + 120 - 2200 * eio(m);
  ctx.moveTo(0, 1920); for (let i = 0; i <= 24; i++) ctx.lineTo(1080 * i / 24, yy + 80 * fbm(i * .6 + 3)); ctx.lineTo(1080, 1920); ctx.closePath(); ctx.clip();
  ctx.drawImage(PAPER_IMG, 0, 0); ctx.restore();
  if (t < 59.7) return;
  for (const o of END) drawText(o, t);
  drawS(ctx, UNDER, .72 * eo(seg(t, 61.6, 62.4)));                     // el pincel se levanta a media pincelada
  // la pluma baja y se posa al final del trazo
  const v = eio(seg(t, 60.2, 64.2)), fx = lerp(990, 720, ss(seg(v, .8, 1))) + 40 * Math.sin(t * 1.4) * (1 - v), fy = lerp(260, 1130, v), r = lerp(.6, 1.35, v) + .3 * Math.sin(t * 1.4) * (1 - v);
  ctx.save(); ctx.translate(fx, fy); ctx.rotate(r); ctx.scale(.8, .8); ctx.drawImage(FEATHER.spr.cv, FEATHER.spr.x0, FEATHER.spr.y0); ctx.restore();
}

// ---------- TEXTS para readcheck ----------
window.TEXTS = t => {
  const out = [], fz = (o, b) => b[0] >= 0 && b[1] >= 0 && b[2] <= 1080 && b[3] <= 1920;
  setCam(t);
  if (t < 59.6) for (const o of TXT) {
    if (t < o.t0) continue;
    const b = textBox(o), [x0, y0] = toS(b[0], b[1]), [x1, y1] = toS(b[2], b[3]), sb = [x0, y0, x1, y1];
    if (CAM.z < .5) continue;                                          // en el alejamiento final las notas ya no se leen
    if (fz(o, sb)) out.push({ id: o.id, text: o.txt, x0, y0, x1, y1 });
  }
  if (t >= 59.7) for (const o of END) if (t >= o.t0) { const b = textBox(o); out.push({ id: o.id, text: o.txt, x0: b[0], y0: b[1], x1: b[2], y1: b[3] }); }
  return out;
};
function setCam(t) { CAM = { cx: 540, cy: camY(t), z: zoom(t) }; }

// ---------- render ----------
function render(t) {
  setCam(t);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(PAPER_IMG, 0, 0);
  worldXf(ctx);
  const vy0 = CAM.cy - 960 / CAM.z - 200, vy1 = CAM.cy + 960 / CAM.z + 200;
  for (const ob of OBJ) { const yA = ob.kind === 'w' ? ob.y0 : ob.spr.y0, yB = ob.kind === 'w' ? ob.y1 : ob.spr.y1; if (yB < vy0 || yA > vy1) continue; drawObj(ob, t); }
  for (const o of TXT) drawText(o, t);
  pingBall(t); runnerAt(t); stamp(t);
  // trayectoria de la pluma: se revela en el alejamiento final (plano firma)
  const pa = ss(seg(t, 52.2, 55.5)) * (1 - ss(seg(t, 58.2, 58.8)));
  if (pa > 0) { ctx.save(); ctx.setLineDash([22, 26]); ctx.lineCap = 'round'; ctx.strokeStyle = rgba(INK2, .55 * pa); ctx.lineWidth = 3 / CAM.z; ctx.beginPath(); PATH.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore(); }
  // la pluma
  if (t < 58.9) {
    const [fx, fy, r] = featherPos(t), k = Math.max(1, .45 / CAM.z);
    ctx.save(); ctx.translate(fx, fy); ctx.rotate(r); ctx.scale(k, k); ctx.globalAlpha = ss(seg(t, 0, .6));
    ctx.drawImage(FEATHER.spr.cv, FEATHER.spr.x0, FEATHER.spr.y0); ctx.restore(); ctx.globalAlpha = 1;
  }
  rain(t);
  endCard(t);
  if (t < 59.2) subtitles(t);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
window.render = render;

(async () => {
  PAPER_IMG = new Image(); PAPER_IMG.src = 'paper.jpg'; await PAPER_IMG.decode();
  await Promise.all(['600 150px "Cormorant Garamond"', '500 40px "Cormorant Garamond"', 'italic 500 50px "Cormorant Garamond"', '600 60px Caveat', '400 30px "IBM Plex Mono"'].map(f => document.fonts.load(f, 'ÁÉÍÓÚáéíóúñÑ¿?·→')));
  build(); events(); window.EV = EV;
  UNDER = withSeed(3, () => mk(qcurve(250, 1072, 830, 1064, -8, 30), 10, COL.ochre, { prof: 'even', nb: 4, a: .85, rough: .3 }));
  window.READY = true;
})();
