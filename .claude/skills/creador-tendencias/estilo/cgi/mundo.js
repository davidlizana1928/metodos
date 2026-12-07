// mundo.js · motor 3D «Pantalla Ancha CGI» de creador-tendencias.
// Personajes humanos caricaturescos (estilo animación CGI), 11 ambientes y cámaras de cine.
// Todo es función del tiempo t: render(t) es puro y determinista (semilla fija, sin reloj).
import * as THREE from "./three.module.js";

// ───────────── utilidades ─────────────
function rng(seed) { // mulberry32
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const C = (c) => new THREE.Color(c);
const ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const lerp = (a, b, k) => a + (b - a) * k;
const MAT = new Map();
function mat(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (!MAT.has(key)) MAT.set(key, new THREE.MeshStandardMaterial({ color: C(color), roughness: 0.62, metalness: 0, ...o }));
  return MAT.get(key);
}
function caja(w, h, d, color, o) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, o)); m.castShadow = m.receiveShadow = true; return m; }
function esfera(r, color, o, seg = 24) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.75)), mat(color, o)); m.castShadow = true; return m; }
function capsula(r, l, color, o) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 6, 14), mat(color, o)); m.castShadow = true; return m; }
function cil(r1, r2, h, color, o, seg = 16) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat(color, o)); m.castShadow = m.receiveShadow = true; return m; }
function en(obj, x, y, z) { obj.position.set(x, y, z); return obj; }

// ───────────── personajes ─────────────
const PIELES = ["#f1c7a5", "#e0a982", "#c68a62", "#9c6644", "#6e4630"];
const PELOS = { negro: "#1d1612", castano: "#4a2e1d", rubio: "#d8b35c", rojo: "#9b3b1e", gris: "#b9b9b9", blanco: "#ececec" };

export function persona(o = {}) {
  const tipo = o.tipo || "hombre";
  const esc = tipo === "nino" || tipo === "nina" ? 0.68 : 1;
  const mujer = ["mujer", "anciana", "nina"].includes(tipo);
  const viejo = tipo === "anciano" || tipo === "anciana";
  const piel = o.piel || PIELES[(o.semilla || 0) % PIELES.length];
  const ropa = o.ropa || "#3b5a7a", pant = o.pantalon || "#2b2b33";
  const pelo = PELOS[o.colorPelo] || o.colorPelo || (viejo ? PELOS.gris : PELOS.castano);
  const raiz = new THREE.Group(), cadera = new THREE.Group();
  raiz.add(cadera); cadera.position.y = 0.92;
  const J = { raiz, cadera };
  // torso
  const torso = new THREE.Group(); cadera.add(torso); J.torso = torso;
  const pecho = capsula(mujer ? 0.25 : 0.29, 0.42, ropa); pecho.scale.z = 0.72; pecho.position.y = 0.36; torso.add(pecho);
  if (o.saco) { const s = capsula(mujer ? 0.27 : 0.31, 0.38, o.saco); s.scale.z = 0.76; s.position.y = 0.34; torso.add(s); }
  if (o.corbata) torso.add(en(caja(0.06, 0.3, 0.03, o.corbata), 0, 0.42, 0.22));
  const pelvis = capsula(0.24, 0.12, pant); pelvis.scale.z = 0.75; pelvis.position.y = 0.02; cadera.add(pelvis);
  // cabeza
  const cuello = new THREE.Group(); cuello.position.y = 0.76; torso.add(cuello); J.cuello = cuello;
  cuello.add(en(cil(0.08, 0.09, 0.14, piel), 0, 0.02, 0));
  const cabeza = new THREE.Group(); cabeza.position.y = 0.3; cuello.add(cabeza); J.cabeza = cabeza;
  const craneo = esfera(0.3, piel); craneo.scale.set(1, 1.06, 0.98); cabeza.add(craneo);
  cabeza.add(en(esfera(0.06, piel), 0, -0.02, 0.29));                       // nariz
  for (const s of [-1, 1]) cabeza.add(en(esfera(0.06, piel), 0.29 * s, 0, 0)); // orejas
  const ojos = [], pupilas = [], cejas = [];
  for (const s of [-1, 1]) {
    const ojo = en(esfera(0.078, "#fbfbf6", { roughness: 0.25 }), 0.11 * s, 0.07, 0.25); ojo.scale.z = 0.6; cabeza.add(ojo); ojos.push(ojo);
    const pu = en(esfera(0.04, "#15120f", { roughness: 0.2 }), 0.11 * s, 0.07, 0.3); cabeza.add(pu); pupilas.push(pu);
    const brillo = en(esfera(0.012, "#ffffff", { emissive: C("#ffffff") }), 0.11 * s + 0.015, 0.09, 0.335); cabeza.add(brillo);
    const ce = en(caja(0.12, 0.028, 0.03, viejo ? PELOS.gris : pelo), 0.11 * s, 0.18, 0.27); cabeza.add(ce); cejas.push(ce);
  }
  const boca = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.016, 8, 20, Math.PI), mat("#6b2a25"));
  boca.position.set(0, -0.12, 0.27); cabeza.add(boca);
  const bocaO = en(esfera(0.045, "#3a1512"), 0, -0.13, 0.27); bocaO.scale.set(1, 1.2, 0.5); cabeza.add(bocaO);
  J.cara = { ojos, pupilas, cejas, boca, bocaO };
  // pelo
  const estilo = o.pelo || (mujer ? "largo" : viejo ? "calvo" : "corto");
  if (estilo !== "calvo") { const cap = esfera(0.315, pelo); cap.scale.set(1.03, 0.72, 1.03); cap.position.set(0, 0.13, -0.06); cabeza.add(cap); }
  else { const cap = esfera(0.31, pelo); cap.scale.set(1.04, 0.45, 1.04); cap.position.set(0, -0.02, -0.06); cabeza.add(cap); }
  if (estilo === "largo") { const l = capsula(0.27, 0.35, pelo); l.scale.z = 0.6; l.position.set(0, -0.15, -0.12); cabeza.add(l); }
  if (estilo === "mono") cabeza.add(en(esfera(0.12, pelo), 0, 0.22, -0.2));
  if (estilo === "rizado") for (let i = 0; i < 9; i++) cabeza.add(en(esfera(0.1, pelo), Math.cos(i * 0.7) * 0.26, 0.12 + Math.sin(i * 1.3) * 0.08, -0.05 + Math.sin(i) * 0.12));
  if (o.lentes) for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.01, 6, 18), mat("#222")); l.position.set(0.11 * s, 0.07, 0.31); cabeza.add(l); }
  if (o.gorra) { const g = esfera(0.325, o.gorra); g.scale.set(1.04, 0.66, 1.04); g.position.y = 0.16; cabeza.add(g); const v = caja(0.36, 0.03, 0.22, o.gorra); v.position.set(0, 0.2, 0.33); v.rotation.x = -0.15; cabeza.add(v); }
  if (o.barba) { const b = esfera(0.22, pelo); b.scale.set(1.1, 0.7, 0.6); b.position.set(0, -0.16, 0.14); cabeza.add(b); }
  // brazos
  const brazo = (s) => {
    const hombro = new THREE.Group(); hombro.position.set((mujer ? 0.3 : 0.36) * s, 0.62, 0); torso.add(hombro);
    hombro.add(en(capsula(0.075, 0.26, o.saco || ropa), 0, -0.17, 0));
    const codo = new THREE.Group(); codo.position.y = -0.36; hombro.add(codo);
    codo.add(en(capsula(0.065, 0.24, o.saco || ropa), 0, -0.15, 0));
    codo.add(en(esfera(0.075, piel), 0, -0.34, 0.01));
    return [hombro, codo];
  };
  [J.hombroI, J.codoI] = brazo(-1); [J.hombroD, J.codoD] = brazo(1);
  // piernas
  const pierna = (s) => {
    const cad = new THREE.Group(); cad.position.set(0.13 * s, 0, 0); cadera.add(cad);
    cad.add(en(capsula(0.09, 0.3, pant), 0, -0.2, 0));
    const rod = new THREE.Group(); rod.position.y = -0.42; cad.add(rod);
    rod.add(en(capsula(0.08, 0.28, pant), 0, -0.2, 0));
    const zap = caja(0.15, 0.09, 0.26, o.zapatos || "#1f1b18"); zap.position.set(0, -0.43, 0.05); rod.add(zap);
    return [cad, rod];
  };
  [J.piernaI, J.rodillaI] = pierna(-1); [J.piernaD, J.rodillaD] = pierna(1);
  raiz.scale.setScalar(esc * (viejo ? 0.96 : 1));
  J.viejo = viejo; J.altura = 1.95 * esc;
  J.fase = ((o.semilla || 0) * 0.37) % 1;
  return J;
}

const EMOCIONES = { // ceja: rotación z interior, alto; boca: arco (1 sonrisa, -1 triste), o: boca abierta
  neutral: { ceja: 0, alto: 0, boca: 0.2, o: 0 }, feliz: { ceja: 0.1, alto: 0.02, boca: 1, o: 0 },
  miedo: { ceja: -0.35, alto: 0.05, boca: 0, o: 1 }, enojo: { ceja: 0.45, alto: -0.03, boca: -0.6, o: 0 },
  triste: { ceja: -0.45, alto: 0.02, boca: -1, o: 0 }, sorpresa: { ceja: 0, alto: 0.07, boca: 0, o: 1.2 },
  decidido: { ceja: 0.3, alto: -0.01, boca: -0.1, o: 0 },
};

export function animar(J, pose, t, emocion = "neutral", dir = 0) {
  const f = t + J.fase * 3, s = Math.sin, R = J;
  for (const k of ["cadera", "torso", "cuello", "cabeza", "hombroI", "hombroD", "codoI", "codoD", "piernaI", "piernaD", "rodillaI", "rodillaD"]) R[k].rotation.set(0, 0, 0);
  R.cadera.position.y = 0.92; R.raiz.rotation.set(0, dir, 0);
  const resp = s(f * 1.6) * 0.015;
  R.torso.rotation.x = R.viejo ? 0.18 : 0; R.hombroI.rotation.z = 0.12; R.hombroD.rotation.z = -0.12;
  let avance = 0;
  switch (pose) {
    case "caminar": case "correr": {
      const run = pose === "correr", w = run ? 9 : 5.6, a = run ? 0.95 : 0.5;
      R.piernaI.rotation.x = s(f * w) * a; R.piernaD.rotation.x = -s(f * w) * a;
      R.rodillaI.rotation.x = Math.max(0, -s(f * w)) * a * 1.4; R.rodillaD.rotation.x = Math.max(0, s(f * w)) * a * 1.4;
      R.hombroI.rotation.x = -s(f * w) * a * 0.9; R.hombroD.rotation.x = s(f * w) * a * 0.9;
      R.codoI.rotation.x = R.codoD.rotation.x = run ? -1.2 : -0.3;
      R.cadera.position.y = 0.92 + Math.abs(s(f * w)) * (run ? 0.07 : 0.03);
      R.torso.rotation.x += run ? 0.3 : 0.05; avance = run ? 3.2 : 1.15; break; }
    case "sentado":
      R.cadera.position.y = 0.52; R.piernaI.rotation.x = R.piernaD.rotation.x = -1.5; R.rodillaI.rotation.x = R.rodillaD.rotation.x = 1.5;
      R.hombroI.rotation.x = R.hombroD.rotation.x = -0.5; R.codoI.rotation.x = R.codoD.rotation.x = -0.6; break;
    case "senalar":
      R.hombroD.rotation.x = -1.45; R.hombroD.rotation.z = -0.1; R.codoD.rotation.x = -0.05 + s(f * 2) * 0.03; R.torso.rotation.y = -0.15; break;
    case "sorpresa": case "miedo":
      R.hombroI.rotation.x = R.hombroD.rotation.x = -2.5; R.hombroI.rotation.z = 0.5; R.hombroD.rotation.z = -0.5;
      R.codoI.rotation.x = R.codoD.rotation.x = -1.9; R.torso.rotation.x = -0.12 + s(f * 18) * 0.01; break;
    case "llorar":
      R.cabeza.rotation.x = 0.45; R.torso.rotation.x = 0.25 + s(f * 6) * 0.03;
      R.hombroI.rotation.x = R.hombroD.rotation.x = -1.6; R.hombroI.rotation.z = -0.35; R.hombroD.rotation.z = 0.35;
      R.codoI.rotation.x = R.codoD.rotation.x = -1.9; break;
    case "hablar":
      R.hombroD.rotation.x = -0.6 + s(f * 3) * 0.25; R.codoD.rotation.x = -1 + s(f * 4) * 0.3;
      R.hombroI.rotation.x = -0.3 + s(f * 2.3) * 0.15; R.codoI.rotation.x = -0.8; R.cabeza.rotation.y = s(f * 1.3) * 0.15; break;
    case "telefono":
      R.hombroD.rotation.x = -0.4; R.hombroD.rotation.z = -1.25; R.codoD.rotation.z = 2.3; R.cabeza.rotation.z = -0.12; break;
    case "pelear":
      R.hombroI.rotation.x = -1.3 + Math.max(0, s(f * 7)) * 0.4; R.hombroD.rotation.x = -1.3 + Math.max(0, -s(f * 7)) * 0.4;
      R.codoI.rotation.x = R.codoD.rotation.x = -1.3; R.piernaI.rotation.x = 0.35; R.piernaD.rotation.x = -0.25; R.torso.rotation.x = 0.2; break;
    case "agachado":
      R.cadera.position.y = 0.55; R.piernaI.rotation.x = R.piernaD.rotation.x = -1.2; R.rodillaI.rotation.x = R.rodillaD.rotation.x = 2.2;
      R.torso.rotation.x = 0.5; R.hombroD.rotation.x = -1.2; R.cabeza.rotation.x = -0.4; break;
    case "tirado":
      R.raiz.rotation.x = -Math.PI / 2; R.cadera.position.y = 0.18; R.hombroI.rotation.z = 1.2; R.hombroD.rotation.z = -0.4; R.piernaD.rotation.x = 0.3; break;
    case "buscar":
      R.hombroD.rotation.x = -1.2; R.codoD.rotation.x = -0.2; R.cabeza.rotation.y = s(f * 0.9) * 0.6; R.torso.rotation.y = s(f * 0.9) * 0.2; break;
    case "abrazar":
      R.hombroI.rotation.x = R.hombroD.rotation.x = -1.3; R.hombroI.rotation.y = -0.6; R.hombroD.rotation.y = 0.6;
      R.codoI.rotation.y = -1; R.codoD.rotation.y = 1; break;
    case "pensar":
      R.hombroD.rotation.x = -1.1; R.codoD.rotation.x = -2.3; R.hombroD.rotation.z = -0.2; R.cabeza.rotation.z = 0.1; R.cabeza.rotation.x = -0.1; break;
    default: // parado
      R.hombroI.rotation.x = s(f * 0.9) * 0.04; R.hombroD.rotation.x = -s(f * 0.9) * 0.04; R.cabeza.rotation.y = s(f * 0.5) * 0.12;
  }
  R.torso.position.y = resp;
  // cara
  const E = EMOCIONES[emocion] || EMOCIONES.neutral, F = R.cara;
  F.cejas[0].rotation.z = -E.ceja; F.cejas[1].rotation.z = E.ceja; F.cejas[0].position.y = F.cejas[1].position.y = 0.18 + E.alto;
  F.boca.visible = E.o === 0; F.bocaO.visible = E.o > 0; F.bocaO.scale.set(E.o * 0.9, E.o * 1.1, 0.5);
  F.boca.rotation.z = E.boca >= 0 ? Math.PI : 0; F.boca.scale.y = Math.max(0.15, Math.abs(E.boca)); F.boca.position.y = E.boca >= 0 ? -0.1 : -0.15;
  const parp = ((f * 0.27) % 1) < 0.035 ? 0.1 : 1; for (const o of F.ojos) o.scale.y = parp; for (const p of F.pupilas) p.scale.y = parp;
  const mira = s(f * 0.7) * 0.012; for (const p of F.pupilas) p.position.x += 0; F.pupilas[0].position.x = -0.11 + mira; F.pupilas[1].position.x = 0.11 + mira;
  return avance;
}

// ───────────── ambientes ─────────────
function texturaVentanas(seed, encendidas = 0.45, color = "#ffd28a") {
  const c = document.createElement("canvas"); c.width = 64; c.height = 128; const g = c.getContext("2d"), r = rng(seed);
  g.fillStyle = "#11141b"; g.fillRect(0, 0, 64, 128);
  for (let y = 4; y < 124; y += 12) for (let x = 4; x < 60; x += 10) { g.fillStyle = r() < encendidas ? color : "#1b2230"; g.fillRect(x, y, 6, 8); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; return t;
}
function edificio(w, h, d, seed, luz) {
  const tex = texturaVentanas(seed, 0.4, luz); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(Math.max(1, w / 3), Math.max(1, h / 6));
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: C("#3a3f4c"), map: tex, emissiveMap: tex, emissive: C("#ffffff"), emissiveIntensity: 0.9, roughness: 0.8 }));
  m.position.y = h / 2; m.castShadow = m.receiveShadow = true; return m;
}
function suelo(color, w = 80, o = {}) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w), mat(color, o)); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; return m; }
function farol(x, z, luz) {
  const g = new THREE.Group(); g.add(en(cil(0.06, 0.08, 4.2, "#2a2d33", { metalness: 0.6 }), 0, 2.1, 0));
  g.add(en(caja(0.7, 0.08, 0.08, "#2a2d33"), 0.3, 4.15, 0)); g.add(en(esfera(0.17, luz, { emissive: C(luz), emissiveIntensity: 3 }), 0.6, 4.0, 0));
  g.position.set(x, 0, z); return g;
}
function arbol(r, x, z, verde) {
  const g = new THREE.Group(), h = 1.4 + r() * 1.4; g.add(en(cil(0.12, 0.18, h, "#3b2a1c"), 0, h / 2, 0));
  for (let i = 0; i < 3; i++) { const cono = new THREE.Mesh(new THREE.ConeGeometry(1.25 - i * 0.3, 1.7, 9), mat(verde)); cono.position.y = h + i * 0.75; cono.castShadow = true; g.add(cono); }
  g.position.set(x, 0, z); g.scale.setScalar(0.8 + r() * 0.7); return g;
}
function sofa(color) { const g = new THREE.Group(); g.add(en(caja(2.2, 0.45, 0.9, color), 0, 0.3, 0)); g.add(en(caja(2.2, 0.7, 0.22, color), 0, 0.75, -0.36)); for (const s of [-1, 1]) g.add(en(caja(0.22, 0.55, 0.9, color), 1.0 * s, 0.55, 0)); return g; }
function silla(color) { const g = new THREE.Group(); g.add(en(caja(0.5, 0.06, 0.5, color), 0, 0.5, 0)); g.add(en(caja(0.5, 0.6, 0.06, color), 0, 0.8, -0.22)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(en(caja(0.05, 0.5, 0.05, color), 0.21 * a, 0.25, 0.21 * b)); return g; }
function cielo(scene, arriba, abajo) {
  const c = document.createElement("canvas"); c.width = 2; c.height = 256; const g = c.getContext("2d"), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, arriba); gr.addColorStop(1, abajo); g.fillStyle = gr; g.fillRect(0, 0, 2, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t;
}

export const AMBIENTES = {
  calle(S, P, op, r) {
    const noche = op.hora !== "dia"; cielo(S, noche ? "#05070d" : "#7fa8d6", noche ? P.a : "#d9e4ee");
    S.fog = new THREE.Fog(noche ? P.a : "#c9d6e2", 10, 45);
    S.add(suelo("#22252b", 80, { roughness: op.lluvia ? 0.18 : 0.85, metalness: op.lluvia ? 0.3 : 0 }));
    for (const s of [-1, 1]) S.add(en(caja(4, 0.18, 80, "#4a4c52"), 5.5 * s, 0.09, 0));
    for (let i = 0; i < 9; i++) S.add(en(caja(0.18, 0.02, 1.6, "#d8cf9a"), 0, 0.011, -30 + i * 7));
    for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1, w = 5 + r() * 4, h = 8 + r() * 18; const e = edificio(w, h, 6, i * 7 + 3, P.acento); e.position.set((10 + w / 2) * s, h / 2, -34 + Math.floor(i / 2) * 9); S.add(e); }
    for (let i = 0; i < 4; i++) S.add(farol(i % 2 ? 4.2 : -4.2, -10 + i * 6, P.acento));
    const l1 = new THREE.PointLight(C(P.acento), noche ? 14 : 0, 14, 1.6); l1.position.set(-3.6, 3.9, 2); S.add(l1);
    const l2 = new THREE.PointLight(C(P.acento), noche ? 10 : 0, 14, 1.6); l2.position.set(4.8, 3.9, -4); S.add(l2);
    return { luz: noche ? 0.55 : 1.8, key: noche ? P.b : "#fff3dd", lluvia: op.lluvia };
  },
  casa(S, P, op) {
    S.background = C("#0b0b0e"); S.fog = new THREE.Fog("#0b0b0e", 12, 30);
    S.add(suelo("#6b4a33", 30, { roughness: 0.55 }));
    const pared = (w, x, z, ry) => { const m = caja(w, 4, 0.2, op.pared || "#c9bfa8"); m.position.set(x, 2, z); m.rotation.y = ry; S.add(m); };
    pared(12, 0, -4, 0); pared(12, -5, 1, Math.PI / 2); pared(12, 6, 1, Math.PI / 2);
    const vent = caja(2.2, 1.6, 0.05, op.hora === "dia" ? "#eaf4ff" : "#2b3d63", { emissive: C(op.hora === "dia" ? "#eaf4ff" : "#2b3d63"), emissiveIntensity: 1.2 }); vent.position.set(2.5, 2.2, -3.88); S.add(vent);
    S.add(en(caja(1.2, 2.2, 0.08, "#5a3a26"), -2.8, 1.1, -3.88));
    const so = sofa(op.sofa || P.b); so.position.set(-0.8, 0, -2.6); S.add(so);
    S.add(en(caja(1.2, 0.08, 0.7, "#3b2a1e"), -0.8, 0.45, -1.2)); S.add(en(cil(0.6, 0.6, 0.02, "#7a3b2e"), -0.8, 0.01, -1.4));
    S.add(en(cil(0.03, 0.03, 1.6, "#222"), 1.6, 0.8, -3)); const pan = en(cil(0.2, 0.3, 0.3, "#f3e2c0", { emissive: C("#ffcf8a"), emissiveIntensity: 1.5 }), 1.6, 1.7, -3); S.add(pan);
    for (let i = 0; i < 3; i++) S.add(en(caja(0.5, 0.4, 0.04, ["#7d5a3c", "#3c5a7d", "#7d3c3c"][i]), -2 + i * 0.7, 2.6, -3.88));
    const lamp = new THREE.PointLight(C("#ffcf8a"), 9, 10, 1.4); lamp.position.set(1.6, 1.9, -2.6); S.add(lamp);
    return { luz: 0.6, key: op.hora === "dia" ? "#ffffff" : "#9fb6ff" };
  },
  bosque(S, P, op, r) {
    cielo(S, "#04060a", P.a); S.fog = new THREE.FogExp2(C(P.a), 0.07);
    S.add(suelo("#1f2a1c", 80, { roughness: 1 }));
    for (let i = 0; i < 90; i++) { const a = r() * Math.PI * 2, d = 6 + r() * 22, x = Math.cos(a) * d, z = Math.sin(a) * d - 4; if (z > -3 && Math.abs(x) < 7) continue; S.add(arbol(r, x, z, r() < 0.5 ? "#2c5a3a" : "#356b44")); }
    for (let i = 0; i < 20; i++) S.add(en(esfera(0.3 + r() * 0.4, "#2b3327"), (r() - 0.5) * 16, 0.1, (r() - 0.5) * 16));
    return { luz: 0.8, key: "#a9c4ff" };
  },
  oficina(S, P, op, r) {
    S.background = C("#101318"); S.fog = new THREE.Fog("#101318", 10, 28);
    S.add(suelo("#3a3d44", 40, { roughness: 0.8 }));
    const p = caja(16, 4, 0.2, "#6d7380"); p.position.set(0, 2, -5); S.add(p);
    for (let i = 0; i < 7; i++) S.add(en(caja(1.3, 0.05, 0.08, "#e8e2c8", { emissive: C("#e8e2c8"), emissiveIntensity: 1.1 }), -3 + i * 1, 1.4 + (i % 2) * 0.12, -4.88));
    for (let i = 0; i < 4; i++) {
      const x = -4.5 + (i % 2) * 5.5, z = -3 + Math.floor(i / 2) * 3.4;
      S.add(en(caja(1.8, 0.08, 0.9, "#6b5b4a"), x, 0.78, z)); for (const s of [-1, 1]) S.add(en(caja(0.06, 0.78, 0.8, "#4a4038"), x + 0.85 * s, 0.39, z));
      S.add(en(caja(0.6, 0.4, 0.04, "#0f1a24", { emissive: C(P.acento), emissiveIntensity: 0.6 }), x, 1.08, z - 0.25)); S.add(en(caja(0.5, 0.15, 0.35, "#e9e4d5"), x + 0.5, 0.87, z + 0.1));
    }
    for (let i = 0; i < 3; i++) S.add(en(caja(2, 0.05, 0.5, "#f4f4ef", { emissive: C("#f4f4ef"), emissiveIntensity: 1.4 }), -4 + i * 4, 3.4, -1));
    return { luz: 1.0, key: "#e9eef5" };
  },
  sotano(S, P, op, r) {
    S.background = C("#050505"); S.fog = new THREE.Fog("#050505", 4, 16);
    S.add(suelo("#3a3833", 30, { roughness: 1 }));
    for (const [x, z, ry] of [[0, -5, 0], [-7, 0, Math.PI / 2], [7, 0, Math.PI / 2]]) { const m = caja(14, 3.2, 0.3, "#47443d"); m.position.set(x, 1.6, z); m.rotation.y = ry; S.add(m); }
    for (let i = 0; i < 3; i++) { const t = cil(0.08, 0.08, 9, "#6a5a4a", { metalness: 0.5 }); t.rotation.z = Math.PI / 2; t.position.set(0, 2.7 - i * 0.25, -4.7); S.add(t); }
    for (let i = 0; i < 3; i++) S.add(en(caja(1.6, 0.05, 0.5, "#4a3a2c"), -2.8, 0.6 + i * 0.6, -4.5));
    S.add(en(cil(0.01, 0.01, 0.8, "#111"), 0.3, 2.8, -0.5)); S.add(en(esfera(0.1, "#fff1c4", { emissive: C("#ffe2a0"), emissiveIntensity: 4 }), 0.3, 2.35, -0.5));
    const b = new THREE.PointLight(C("#ffd890"), 12, 9, 1.5); b.position.set(0.3, 2.3, -0.5); b.userData.parpadeo = true; S.add(b);
    return { luz: 0.4, key: "#8890a0" };
  },
  carretera(S, P, op, r) {
    cielo(S, op.hora === "noche" ? "#04050b" : "#f2a65a", op.hora === "noche" ? P.a : "#ffe3b0");
    S.fog = new THREE.Fog(op.hora === "noche" ? P.a : "#f0c79a", 20, 90);
    S.add(suelo("#b98a5a", 200, { roughness: 1 })); S.add(en(caja(6, 0.04, 200, "#2a2a2e"), 0, 0.02, 0));
    for (let i = 0; i < 25; i++) { const m = caja(0.2, 0.02, 2, "#efe3a0"); m.position.set(0, 0.05, -90 + i * 8); m.userData.carril = true; S.add(m); }
    for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1, h = 4 + r() * 10; const mesa = caja(8 + r() * 8, h, 8 + r() * 6, "#9c5a36"); mesa.position.set(s * (25 + r() * 30), h / 2, -20 - r() * 70); S.add(mesa); }
    if (op.sol !== false) S.add(en(esfera(6, "#ffd59a", { emissive: C("#ffc070"), emissiveIntensity: 2 }, 32), -20, 18, -120));
    if (op.auto) { const a = new THREE.Group(); a.add(en(caja(1.9, 0.7, 4.2, P.acento), 0, 0.65, 0)); a.add(en(caja(1.6, 0.6, 2.2, "#1b2230", { roughness: 0.1, metalness: 0.4 }), 0, 1.25, -0.2));
      for (const [x, z] of [[-1, 1.4], [1, 1.4], [-1, -1.4], [1, -1.4]]) { const w = cil(0.35, 0.35, 0.3, "#111"); w.rotation.z = Math.PI / 2; w.position.set(x, 0.35, z); a.add(w); }
      a.position.set(1.4, 0, 0); a.userData.auto = true; S.add(a); }
    return { luz: op.hora === "noche" ? 0.4 : 1.6, key: op.hora === "noche" ? "#9fb6ff" : "#ffd2a0" };
  },
  nave(S, P, op, r) {
    S.background = C("#02040a"); S.fog = new THREE.Fog("#02040a", 6, 30);
    S.add(suelo("#2a3038", 40, { roughness: 0.3, metalness: 0.6 }));
    for (let i = 0; i < 10; i++) {
      const z = 4 - i * 3.2, g = new THREE.Group();
      g.add(en(caja(0.4, 4, 0.4, "#3a424e", { metalness: 0.7, roughness: 0.4 }), -3, 2, 0)); g.add(en(caja(0.4, 4, 0.4, "#3a424e", { metalness: 0.7, roughness: 0.4 }), 3, 2, 0));
      g.add(en(caja(6.4, 0.4, 0.4, "#3a424e", { metalness: 0.7, roughness: 0.4 }), 0, 4, 0));
      g.add(en(caja(0.08, 3, 0.1, P.acento, { emissive: C(P.acento), emissiveIntensity: 2.5 }), -2.75, 2, 0.1)); g.add(en(caja(0.08, 3, 0.1, P.acento, { emissive: C(P.acento), emissiveIntensity: 2.5 }), 2.75, 2, 0.1));
      g.position.z = z; S.add(g);
      S.add(en(caja(0.1, 3.6, 2.6, "#1a2028", { metalness: 0.5 }), i % 2 ? 3.1 : -3.1, 2, z - 1.6)); }
    const l = new THREE.PointLight(C(P.acento), 10, 14, 1.5); l.position.set(0, 3.5, 0); S.add(l);
    return { luz: 0.5, key: "#bfe6ff" };
  },
  espacio(S, P, op, r) {
    S.background = C("#010207");
    const n = 1500, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, b = Math.acos(2 * r() - 1), d = 60 + r() * 40; pos.set([Math.sin(b) * Math.cos(a) * d, Math.cos(b) * d, Math.sin(b) * Math.sin(a) * d], i * 3); }
    const gm = new THREE.BufferGeometry(); gm.setAttribute("position", new THREE.BufferAttribute(pos, 3)); S.add(new THREE.Points(gm, new THREE.PointsMaterial({ color: 0xffffff, size: 0.25 })));
    const pl = esfera(14, P.b, { roughness: 0.9 }, 48); pl.position.set(-18, -6, -40); S.add(pl);
    const anillo = new THREE.Mesh(new THREE.RingGeometry(18, 25, 64), new THREE.MeshStandardMaterial({ color: C(P.acento), side: THREE.DoubleSide, transparent: true, opacity: 0.5 })); anillo.position.copy(pl.position); anillo.rotation.x = 1.2; S.add(anillo);
    S.add(en(caja(3, 0.6, 1.5, "#cfd5dd", { metalness: 0.6, roughness: 0.3 }), 0, -0.6, 0));
    return { luz: 0.3, key: "#ffffff", sinSuelo: true };
  },
  playa(S, P, op, r) {
    cielo(S, op.hora === "noche" ? "#040612" : "#5aa0d8", op.hora === "noche" ? P.a : "#ffd9a8"); S.fog = new THREE.Fog("#e6cfa8", 30, 120);
    S.add(suelo("#e2c793", 200, { roughness: 1 }));
    const mar = new THREE.Mesh(new THREE.PlaneGeometry(300, 120), mat("#1f6f8f", { roughness: 0.15, metalness: 0.2 })); mar.rotation.x = -Math.PI / 2; mar.position.set(0, 0.05, -70); S.add(mar);
    for (let i = 0; i < 4; i++) { const t = cil(0.12, 0.18, 4, "#7a5a3a"); t.position.set(-6 + i * 4.5, 2, -6 - r() * 4); t.rotation.z = (r() - 0.5) * 0.4; S.add(t);
      for (let k = 0; k < 5; k++) { const h = caja(2.2, 0.05, 0.5, "#2f6a3a"); h.position.set(t.position.x + Math.cos(k * 1.25) * 0.9, 4, t.position.z + Math.sin(k * 1.25) * 0.9); h.rotation.y = k * 1.25; h.rotation.z = -0.4; S.add(h); } }
    S.add(en(esfera(5, "#fff2c9", { emissive: C("#ffd47a"), emissiveIntensity: 2 }, 32), 10, 9, -110));
    return { luz: 1.7, key: "#fff0d0" };
  },
  hospital(S, P, op) {
    S.background = C("#0e1214"); S.fog = new THREE.Fog("#0e1214", 10, 26);
    S.add(suelo("#b9c2c4", 30, { roughness: 0.35 }));
    const p = caja(12, 3.6, 0.2, "#d7dfdc"); p.position.set(0, 1.8, -3.5); S.add(p);
    S.add(en(caja(2.1, 0.55, 1.1, "#e9eef0"), -0.5, 0.55, -2)); S.add(en(caja(2.1, 0.12, 1.1, "#8fb3c2"), -0.5, 0.88, -2)); S.add(en(caja(0.5, 0.15, 0.8, "#ffffff"), -1.3, 0.98, -2));
    S.add(en(cil(0.03, 0.03, 1.8, "#888"), 1.1, 0.9, -2.7)); S.add(en(caja(0.6, 0.45, 0.1, "#0b1418", { emissive: C("#2bdc8a"), emissiveIntensity: 0.8 }), 1.1, 1.9, -2.7));
    S.add(en(caja(0.05, 3, 3, "#9fc7c4"), 2.6, 1.6, -1.5));
    return { luz: 1.1, key: "#e6fbff" };
  },
  ciudad(S, P, op, r) {
    cielo(S, "#03040a", P.a); S.fog = new THREE.Fog(P.a, 30, 140);
    S.add(suelo("#15171c", 300));
    for (let i = 0; i < 160; i++) { const w = 4 + r() * 6, h = 6 + r() * r() * 60, x = (r() - 0.5) * 160, z = -10 - r() * 120; if (Math.abs(x) < 4) continue;
      const e = edificio(w, h, w, i * 13 + 5, r() < 0.2 ? P.acento : "#ffd28a"); e.position.set(x, h / 2, z); S.add(e); }
    return { luz: 0.5, key: P.b, ciudad: true };
  },
};

// ───────────── cámaras ─────────────
// devuelve [posición, objetivo] para k ∈ [0,1] relativo al foco f (cabeza del personaje)
const CAMARAS = {
  general: (k, f) => [[f.x + lerp(0.5, -0.3, k), lerp(3.2, 2.8, k), f.z + lerp(9, 7.4, k)], [f.x, 1.3, f.z]],
  medio: (k, f) => [[f.x + lerp(1.3, 0.8, k), f.y - 0.05, f.z + lerp(3.6, 3.0, k)], [f.x, f.y - 0.25, f.z]],
  primer_plano: (k, f) => [[f.x + lerp(0.5, 0.3, k), f.y + 0.05, f.z + lerp(2.3, 1.9, k)], [f.x, f.y - 0.12, f.z]],
  acercar: (k, f) => [[f.x, lerp(2.2, f.y + 0.05, k), f.z + lerp(6.5, 2.7, k)], [f.x, f.y - 0.25, f.z]],
  orbitar: (k, f) => { const a = lerp(0.8, -0.8, k); return [[f.x + Math.sin(a) * 4.2, 2.1, f.z + Math.cos(a) * 4.2], [f.x, f.y - 0.4, f.z]]; },
  lateral: (k, f) => [[f.x + lerp(-2.8, 2.8, k), 1.7, f.z + 4.2], [f.x + lerp(-0.6, 0.6, k), f.y - 0.3, f.z]],
  picado: (k, f) => [[f.x + 0.5, lerp(8, 6.5, k), f.z + lerp(4.5, 3.6, k)], [f.x, 0.6, f.z]],
  contrapicado: (k, f) => [[f.x + 0.6, lerp(0.35, 0.5, k), f.z + lerp(3.1, 2.5, k)], [f.x, f.y + 0.1, f.z]],
  aerea: (k, f) => [[lerp(-12, 12, k), 28, 30 - k * 10], [0, 4, -30]],
};

// ───────────── mundo ─────────────
export async function crearMundo(canvas, spec) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(spec.W, spec.H, false);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.35; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const cam = new THREE.PerspectiveCamera(spec.fov || 38, spec.W / spec.H, 0.1, 400);
  const P = spec.paleta;
  const planos = spec.planos.map((pl, i) => {
    const e = pl.escena || {}, S = new THREE.Scene(), r = rng(1000 + i * 77 + (spec.semilla || 0));
    const amb = (AMBIENTES[e.ambiente] || AMBIENTES.calle)(S, P, e, r);
    S.add(new THREE.HemisphereLight(C(amb.key), C(P.a), amb.luz));
    const sol = new THREE.DirectionalLight(C(amb.key), 0.6 + amb.luz * 2.2); sol.position.set(5, 9, 6); sol.castShadow = true;
    sol.shadow.mapSize.set(1024, 1024); Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 }); sol.shadow.bias = -0.0008; S.add(sol); S.add(sol.target);
    const rim = new THREE.DirectionalLight(C(P.acento), 2.2); rim.position.set(-4, 3, -6); S.add(rim);
    const relleno = new THREE.PointLight(C("#fff2e0"), 9, 12, 1.2); S.add(relleno); // luz de cámara: las caras nunca quedan negras
    const gente = (e.personajes || []).map((o, k) => { const J = persona({ semilla: i * 5 + k, ...o }); J.op = o; S.add(J.raiz); return J; });
    let lluvia = null;
    if (amb.lluvia || e.lluvia) {
      const n = 900, pos = new Float32Array(n * 6), rr = rng(9 + i), base = [];
      for (let k = 0; k < n; k++) base.push([(rr() - 0.5) * 18, rr() * 12, (rr() - 0.5) * 18, rr()]);
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      lluvia = { mesh: new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x9fb4d0, transparent: true, opacity: 0.45 })), base, pos };
      S.add(lluvia.mesh);
    }
    return { pl, e, S, gente, lluvia, sol, relleno };
  });
  // compila todo antes del primer cuadro
  for (const p of planos) await renderer.compileAsync(p.S, cam);
  function render(t) {
    let idx = planos.findIndex((p) => t >= p.pl.a && t < p.pl.a + p.pl.d);
    if (idx < 0) idx = t < planos[0].pl.a ? 0 : planos.length - 1;
    const p = planos[idx], k = Math.min(1, Math.max(0, (t - p.pl.a) / p.pl.d)), lt = t - p.pl.a;
    let foco = { x: 0, y: 1.6, z: 0 }; const grupo = p.gente.length > 1 && p.e.foco === undefined;
    p.gente.forEach((J, n) => {
      const o = J.op, dir = o.mira ?? 0, x0 = o.x ?? (n - (p.gente.length - 1) / 2) * 1.3, z0 = o.z ?? 0;
      const av = animar(J, o.pose || "parado", lt, o.emocion || "neutral", dir);
      const dist = (o.pose === "caminar" || o.pose === "correr") && o.desplazar !== false ? av * (lt - p.pl.d / 2) * 0.6 : 0;
      J.raiz.position.set(x0 + Math.sin(dir) * dist, 0, z0 + Math.cos(dir) * dist);
      if (n === (p.e.foco || 0)) foco = { x: J.raiz.position.x, y: (o.pose === "sentado" ? 1.2 : o.pose === "tirado" ? 0.3 : J.altura * 0.86), z: J.raiz.position.z };
    });
    p.S.traverse((o) => {
      if (o.userData.carril) o.position.z = ((o.position.z + 90 + lt * 0.0) % 200) - 90 + ((lt * 18) % 8) - ((lt * 18) % 8) + 0;
      if (o.userData.parpadeo) o.intensity = 12 * (0.75 + 0.25 * Math.sin(lt * 23) * Math.sin(lt * 7.1));
      if (o.userData.auto) o.position.z = -lt * 0.4;
    });
    if (p.lluvia) { const L = p.lluvia; L.base.forEach((b, k2) => { const y = 12 - ((b[1] + lt * 14 + b[3] * 12) % 12); L.pos.set([b[0] + foco.x, y, b[2] + foco.z, b[0] + foco.x - 0.05, y - 0.45, b[2] + foco.z], k2 * 6); }); L.mesh.geometry.attributes.position.needsUpdate = true; }
    if (grupo) { foco.x = p.gente.reduce((a, J) => a + J.raiz.position.x, 0) / p.gente.length; foco.y = 1.35; }
    const [pos0, obj] = (CAMARAS[p.e.camara] || CAMARAS.medio)(ease(k), foco);
    const ab = grupo ? 1 + (p.gente.length - 1) * 0.45 : 1; // aleja la cámara para que entren todos
    const pos = [foco.x + (pos0[0] - foco.x) * ab, pos0[1], foco.z + (pos0[2] - foco.z) * ab];
    const tiembla = p.e.temblor ? Math.sin(lt * 31) * 0.02 : 0;
    cam.position.set(pos[0] + tiembla, pos[1] + tiembla, pos[2]); cam.lookAt(obj[0], obj[1], obj[2]);
    p.relleno.position.set(pos[0] + 0.6, pos[1] + 0.8, pos[2]);
    p.sol.target.position.set(foco.x, 0, foco.z); p.sol.position.set(foco.x + 5, 9, foco.z + 6);
    renderer.render(p.S, cam);
  }
  render(0);
  const px = new Uint8Array(4); const gl = renderer.getContext(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  return { render };
}
