// toon.js · motor 2D «Toon de cine» de creador-tendencias.
// Personajes humanos cartoon (trazo grueso, sombreado suave, borde de luz de acento) en lugares
// dibujados por capas con paralaje, y cámaras de cine. render(t) es puro y determinista.
const OL = "#15101a";
export const PISO = 1500;
const ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const lerp = (a, b, k) => a + (b - a) * k;
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hx(c) { c = c.replace("#", ""); if (c.length === 3) c = [...c].map((x) => x + x).join(""); return [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16)); }
function mix(a, b, k) { const A = hx(a), B = hx(b); return "#" + A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, "0")).join(""); }
const osc = (c, k) => mix(c, "#000000", k), cla = (c, k) => mix(c, "#ffffff", k);

// ───────────── piezas SVG ─────────────
let DEF = [], NID = 0, GLOW = {};
function grad(stops, horiz = false) {
  const id = "g" + NID++;
  DEF.push(`<linearGradient id="${id}" x1="0" y1="0" x2="${horiz ? 1 : 0}" y2="${horiz ? 0 : 1}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("")}</linearGradient>`);
  return `url(#${id})`;
}
function glow(c) {
  if (!GLOW[c]) { const id = "r" + NID++; DEF.push(`<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".8"/><stop offset=".35" stop-color="${c}" stop-opacity=".3"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`); GLOW[c] = `url(#${id})`; }
  return GLOW[c];
}
const ol = (w = 6) => `stroke="${OL}" stroke-width="${w}" stroke-linejoin="round"`;
const R = (x, y, w, h, f, e = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const Ci = (x, y, r, f, e = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const El = (x, y, rx, ry, f, e = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
const Pa = (d, f, e = "") => `<path d="${d}" fill="${f}" ${e}/>`;
const Li = (x1, y1, x2, y2, c, w, e = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const luz = (x, y, r, c, op = 1, e = "") => El(x, y, r, r, glow(c), `opacity="${op}" ${e}`);
const G = (t, s, e = "") => `<g transform="${t}" ${e}>${s}</g>`;
const anim = (tipo, base, extra = "") => `data-a="${tipo}" data-b="${base}" ${extra}`;

// Animación por etapas (pedido del usuario, 22-12-2026: animaciones que explican). Cada pieza va de un estado a otro entre
// dos momentos de la frase (0 a 1): de y a = [x, y, giro, escala, opacidad]; (ox, oy) es el eje; «rebote» la hace llegar con golpe.
const paso = (t0, t1, de, a, svg, ox = 0, oy = 0, rebote = 0) => `<g data-a="paso" data-p="[${t0},${t1},[${de}],[${a}],${ox},${oy},${rebote}]">${svg}</g>`;
const estrella = (x, y, k, c, e = "") => Pa(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = (i % 2 ? 0.45 : 1) * k; return `${i ? "L" : "M"}${(x + Math.cos(a) * q).toFixed(1)},${(y + Math.sin(a) * q).toFixed(1)}`; }).join(" ") + "Z", c, `stroke-linejoin="round" ${e}`);
const tx = (x, y, t, k, c, e = "") => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${k}" font-weight="900" font-family="Arial Black, Arial, sans-serif" fill="${c}" ${e}>${t}</text>`;
const colorNota = (v) => (v >= 4.4 ? "#2fc4b2" : v >= 3.6 ? "#ff8fb1" : v >= 2.9 ? "#ff9a4a" : "#f0384a");
const marca = (id, n) => `<g id="${id}" class="marca">${Pa("M-14,46 L14,46 L0,70Z", "#ffffff", ol(5))}${R(-92, -48, 184, 98, "#ffffff", `rx="49" ${ol(7)}`)}<g class="mc">${Ci(-50, 1, 34, "#fff")}</g>${tx(28, 22, n, 60, "#23202c", 'class="mt"')}</g>`;

// ───────────── personajes ─────────────
const PIELES = ["#f3cfb1", "#e5b08a", "#c98d63", "#9a6443", "#6b432e"];
const PELOS = { negro: "#221815", castano: "#5a3520", rubio: "#e2b862", rojo: "#b4482a", gris: "#b5b5b8", blanco: "#efefef" };
const limb = (len, w, c) => Li(0, 0, 0, len, OL, w + 12) + Li(0, 0, 0, len, c, w);
const BOCAS = {
  feliz: Pa("M-38,-66 Q0,-12 38,-66 Q0,-50 -38,-66Z", "#7a2228", ol(5)) + Pa("M-16,-40 Q0,-30 16,-40 Q0,-48 -16,-40Z", "#e0646a"),
  neutral: Pa("M-24,-58 Q0,-52 24,-58", "none", `stroke="${OL}" stroke-width="7" stroke-linecap="round"`),
  triste: Pa("M-28,-44 Q0,-72 28,-44", "none", `stroke="${OL}" stroke-width="7" stroke-linecap="round"`),
  enojo: Pa("M-30,-50 Q0,-64 30,-50 Q0,-54 -30,-50Z", "#5a1a1e", ol(6)),
  miedo: Pa("M-24,-40 Q-12,-80 0,-74 Q12,-80 24,-40 Q0,-30 -24,-40Z", "#4a1418", ol(5)),
  sorpresa: El(0, -52, 22, 30, "#4a1418", ol(5)),
  decidido: Pa("M-26,-54 Q4,-58 28,-62", "none", `stroke="${OL}" stroke-width="7" stroke-linecap="round"`),
  grito: El(0, -50, 34, 40, "#3a1014", ol(6)),
};
const CEJAS = { neutral: [0, 0], feliz: [-6, -5], triste: [-18, -6], miedo: [-16, -12], enojo: [20, 6], sorpresa: [-4, -18], decidido: [14, 2], grito: [18, 4] };

// ───────────── rasgos de personajes ficticios (arquetipos detallados, sin copiar diseños) ─────────────
function patron(tipo, c, fondo) {
  const id = "pt" + NID++, f = fondo ? R(0, 0, 200, 200, fondo) : "";
  const t = {
    manchas: [120, `${f}${Pa("M14,20 C40,4 70,18 62,42 C56,64 22,60 12,44Z", c)}${Pa("M74,78 C98,66 118,84 108,104 C96,120 70,112 70,96Z", c)}`],
    cuadros: [44, `${f}${R(0, 0, 44, 14, c, 'opacity=".55"')}${R(0, 0, 14, 44, c, 'opacity=".55"')}${Li(0, 30, 44, 30, c, 3, 'opacity=".7"')}${Li(30, 0, 30, 44, c, 3, 'opacity=".7"')}`],
    rayas: [36, `${f}${R(0, 0, 36, 14, c)}`],
    telarana: [70, `${f}${Li(0, 0, 70, 70, c, 3)}${Li(70, 0, 0, 70, c, 3)}${Li(35, 0, 35, 70, c, 3)}${Li(0, 35, 70, 35, c, 3)}${Pa("M10,35 Q35,20 60,35 M35,10 Q50,35 35,60", "none", `stroke="${c}" stroke-width="3"`)}`],
    escamas: [40, `${f}${Pa("M0,20 Q10,4 20,20 Q30,4 40,20 M-10,40 Q0,24 10,40 Q20,24 30,40 Q40,24 50,40", "none", `stroke="${c}" stroke-width="4"`)}`],
    estrellas: [80, `${f}${Pa("M20,8 L24,18 L35,18 L26,25 L30,36 L20,29 L10,36 L14,25 L5,18 L16,18Z", c)}${Pa("M60,48 L64,58 L75,58 L66,65 L70,76 L60,69 L50,76 L54,65 L45,58 L56,58Z", c)}`],
  }[tipo] || [36, `${f}${R(0, 0, 36, 14, c)}`];
  DEF.push(`<pattern id="${id}" width="${t[0]}" height="${t[0]}" patternUnits="userSpaceOnUse">${t[1]}</pattern>`);
  return `url(#${id})`;
}
const FORMAS = {
  estrella: "M0,-34 L9,-10 L34,-10 L14,5 L21,30 L0,15 L-21,30 L-14,5 L-34,-10 L-9,-10Z",
  rayo: "M8,-36 L-16,4 L-2,4 L-10,36 L18,-6 L3,-6Z",
  circulo: "M-26,0 A26,26 0 1,0 26,0 A26,26 0 1,0 -26,0Z",
  triangulo: "M0,-30 L28,22 L-28,22Z",
  diamante: "M0,-34 L26,0 L0,34 L-26,0Z",
  arana: "M-6,-22 L6,-22 L8,14 L-8,14Z M-6,-14 L-30,-28 M6,-14 L30,-28 M-7,-4 L-34,-6 M7,-4 L34,-6 M-7,6 L-30,22 M7,6 L30,22",
  murcielago: "M-36,-4 Q-24,-16 -16,-6 Q-8,-18 0,-8 Q8,-18 16,-6 Q24,-16 36,-4 Q20,6 12,18 Q0,8 -12,18 Q-20,6 -36,-4Z",
};
function emblema(forma, c, x, y, s = 1) {
  const d = FORMAS[forma] || FORMAS.estrella, linea = forma === "arana";
  return G(`translate(${x},${y}) scale(${s})`, linea ? Pa(d, c, `stroke="${c}" stroke-width="5" stroke-linecap="round"`) : Pa(d, c, ol(3)));
}
function arma(tipo, c) {
  const m = c || "#c9d2dc";
  return {
    martillo: Li(0, 90, 0, 200, "#6a4a32", 14) + R(-46, 188, 92, 54, m, `rx="8" ${ol(5)}`) + R(-46, 206, 92, 10, osc(m, 0.3)),
    espada: R(-28, 118, 56, 12, "#8a6a2a", ol(4)) + Pa("M-9,130 L9,130 L7,300 L0,322 L-7,300Z", m, ol(4)) + Li(0, 136, 0, 300, "#fff", 3, 'opacity=".6"'),
    escudo: Ci(0, 100, 78, m, ol(6)) + Ci(0, 100, 58, "#f2efe6", ol(3)) + Ci(0, 100, 40, m) + emblema("estrella", "#f2efe6", 0, 100, 0.75),
    baston: Li(0, -60, 0, 270, "#6a4a32", 12) + Ci(0, -64, 16, m, ol(4)),
    varita: Li(0, 90, 0, 190, "#3a2418", 8) + Ci(0, 196, 22, glow(m)) + Ci(0, 194, 7, "#fff"),
    garras: [-14, 0, 14].map((x) => Pa(`M${x - 4},112 L${x + 4},112 L${x * 1.3 + 1},220 Z`, m, ol(3))).join(""),
    lanza: Li(0, -40, 0, 300, "#4a3a2e", 12) + Pa("M-14,-40 L0,-110 L14,-40Z", m, ol(4)) + Pa("M-14,300 L0,370 L14,300Z", m, ol(4)),
    pistola: R(-12, 96, 24, 50, "#2a2a30", ol(4)) + R(-12, 130, 24, 90, "#3a3a42", ol(4)),
  }[tipo] || "";
}
function orejas(tipo, c, dentro) {
  const par = (f) => f(-1) + f(1);
  return {
    gato: par((k) => Pa(`M${k * 50},-200 L${k * 96},-280 L${k * 104},-176Z`, c, ol(6)) + Pa(`M${k * 64},-198 L${k * 92},-252 L${k * 96},-188Z`, dentro)),
    conejo: par((k) => El(k * 46, -300, 26, 92, c, `transform="rotate(${k * 10} ${k * 46} -300)" ${ol(6)}`) + El(k * 46, -296, 12, 70, dentro, `transform="rotate(${k * 10} ${k * 46} -300)"`)),
    perro: par((k) => El(k * 112, -112, 34, 74, c, `transform="rotate(${k * -14} ${k * 112} -150)" ${ol(6)}`)),
    oso: par((k) => Ci(k * 82, -212, 36, c, ol(6)) + Ci(k * 82, -212, 18, dentro)),
    raton: par((k) => Ci(k * 98, -206, 58, c, ol(6)) + Ci(k * 98, -206, 36, dentro)),
    zorro: par((k) => Pa(`M${k * 40},-206 L${k * 100},-300 L${k * 110},-170Z`, c, ol(6)) + Pa(`M${k * 58},-204 L${k * 96},-270 L${k * 100},-182Z`, dentro)),
    punta: par((k) => Pa(`M${k * 100},-140 L${k * 176},-196 L${k * 104},-84Z`, c, ol(5))),
  }[tipo] || "";
}

// ───────────── oveja (personaje de cuatro patas: mismas clases que un humano para animarse igual) ─────────────
function oveja(o, P) {
  const lana = o.lana || "#f6f1e6", cara = o.cara || "#2e2622", pata = o.patas || (o.cara ? osc(cara, 0.1) : "#3a302a"), emo = o.emocion || "neutral";
  const claro = (parseInt(cara.slice(1, 3), 16) + parseInt(cara.slice(3, 5), 16) + parseInt(cara.slice(5, 7), 16)) / 3 > 140;
  const leg = (x, c) => G(`translate(${x},0)`, limb(150, 24, c) + El(0, 150, 17, 10, "#1a1410", ol(4)));
  const pI = `<g class="pI" data-b="translate(0,-150)" transform="translate(0,-150)">${leg(-100, pata)}${leg(60, pata)}</g>`;
  const pD = `<g class="pD" data-b="translate(0,-150)" transform="translate(0,-150)">${leg(-60, osc(pata, 0.25))}${leg(100, osc(pata, 0.25))}</g>`;
  let bultos = ""; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; bultos += Ci(Math.cos(a) * 158, -250 + Math.sin(a) * 100, 44, lana, ol(6)); }
  const rizos = [[-90, -300], [-20, -320], [60, -290], [-60, -220], [20, -240], [100, -230]].map(([x, y]) => Pa(`M${x - 16},${y} q16,-18 32,0`, "none", `stroke="${osc(lana, 0.18)}" stroke-width="5" stroke-linecap="round"`)).join("");
  const cuerpo = bultos + El(0, -250, 160, 100, lana) + rizos + El(-40, -300, 60, 26, "#fff", 'opacity=".35"') + Ci(-185, -270, 30, lana, ol(5));
  const [cr, cy] = CEJAS[emo] || [0, 0];
  const ojo = (k, x) => {
    const lid = emo === "triste" ? Pa(`M-22,-28 L22,-28 L22,${-15 + (x < 0 ? -4 : 4)} L-22,${-15 - (x < 0 ? -4 : 4)}Z`, cara) : (emo === "enojo" || emo === "decidido") ? Pa(`M-22,-28 L22,-28 L22,${-15 + (x < 0 ? 4 : -4)} L-22,${-15 - (x < 0 ? 4 : -4)}Z`, cara) : "";
    return `<g class="o${k}" data-b="translate(${x},-14)" transform="translate(${x},-14)">${El(0, 0, 21, 25, "#fff", ol(4))}<g class="pu">${Ci(2, 3, emo === "miedo" ? 7 : 11, "#1a1210")}${Ci(5, -2, 4, "#fff")}</g>${lid}</g>`;
  };
  const cuernos = o.cuernos ? [-1, 1].map((k) => Ci(k * 62, -46, 34, "none", `stroke="${OL}" stroke-width="26"`) + Ci(k * 62, -46, 34, "none", `stroke="${o.cuernos}" stroke-width="16"`) + Ci(k * 62, -46, 14, "none", `stroke="${osc(o.cuernos, 0.3)}" stroke-width="6"`)).join("") : "";
  const oreja = (k) => G(`translate(${k * 66},-30) rotate(${k * 24})`, El(k * 34, 0, 42, 17, cara, ol(5)) + El(k * 36, 0, 26, 8, "#e0909a", 'opacity=".7"'));
  const cabeza = `<g class="cab" data-b="translate(150,-300)" transform="translate(150,-300)">
    ${oreja(-1)}${oreja(1)}${cuernos}
    ${El(0, 8, 66, 86, cara, ol(6))}${El(0, 56, 44, 32, claro ? osc(cara, 0.08) : cla(cara, 0.12))}${El(-14, 52, 6, 4, "#120c0a")}${El(14, 52, 6, 4, "#120c0a")}
    ${[-34, -8, 18, 40].map((x, i) => Ci(x, -70 - (i % 2) * 10, 24, lana, ol(4))).join("")}${El(0, -66, 48, 16, lana)}
    ${ojo("I", -26)}${ojo("D", 26)}
    ${[-1, 1].map((k) => G(`translate(${k * 26},${-46 + cy}) rotate(${cr * -k})`, Li(-14, 0, 14, 0, claro ? "#5a4a40" : "#e8e0d0", 7))).join("")}
    <g class="boca">${Pa("M-14,72 Q0,82 14,72", "none", `stroke="${claro ? OL : "#e8e0d0"}" stroke-width="5" stroke-linecap="round"`)}</g><g class="bocaA" style="display:none">${El(0, 76, 12, 14, "#4a1418", ol(4))}</g>
    ${o.lentes ? Ci(-26, -14, 28, "none", ol(5)) + Ci(26, -14, 28, "none", ol(5)) + Li(-2, -16, 2, -16, OL, 5) : ""}
    <g class="lagr" style="display:none">${El(-30, 18, 7, 11, "#8fd0ff", ol(3))}${El(30, 18, 7, 11, "#8fd0ff", ol(3))}</g>
  </g>`;
  const panuelo = o.panuelo ? Pa("M100,-250 Q150,-200 196,-250 L170,-196 Q150,-180 128,-196Z", o.panuelo, ol(4)) : "";
  const campana = o.campana ? Li(150, -230, 150, -200, OL, 4) + Pa("M134,-200 L166,-200 L172,-166 L128,-166Z", o.campana, ol(4)) : "";
  return `${El(0, 0, 175, 24, "#000", 'opacity=".3"')}<g class="cad" data-b="" transform="">${pD}<g class="tor" data-b="" transform="">${cuerpo}${panuelo}${campana}${cabeza}</g>${pI}</g>`;
}

// ───────────── oso (cuatro patas como la oveja; «erguido» = de pie sobre las patas traseras, al ataque) ─────────────
function oso(o, P) {
  const pel = o.pelaje || "#6b4a2e", hoc = o.hocico || cla(pel, 0.32), emo = o.emocion || "neutral", fiero = ["enojo", "grito", "decidido"].includes(emo);
  const garras = (x) => [-12, 0, 12].map((d) => Pa(`M${x + d - 4},172 L${x + d},188 L${x + d + 4},172Z`, "#f2ead8", ol(2))).join("");
  const leg = (x, c) => G(`translate(${x},0)`, limb(160, 46, c) + El(0, 166, 30, 14, osc(c, 0.2), ol(4))) + garras(x);
  const pI = `<g class="pI" data-b="translate(0,-170)" transform="translate(0,-170)">${leg(-130, pel)}${leg(70, pel)}</g>`;
  const pD = `<g class="pD" data-b="translate(0,-170)" transform="translate(0,-170)">${leg(-80, osc(pel, 0.25))}${leg(120, osc(pel, 0.25))}</g>`;
  let mechones = ""; for (let i = 0; i < 9; i++) mechones += Pa(`M${-170 + i * 40},-330 l12,-22 l10,20`, "none", `stroke="${osc(pel, 0.3)}" stroke-width="5" stroke-linecap="round"`);
  const cuerpo = El(0, -260, 210, 120, pel, ol(7)) + El(-40, -345, 110, 60, pel, ol(6)) + El(-40, -300, 190, 90, pel) + mechones + El(-60, -320, 80, 22, cla(pel, 0.2), 'opacity=".4"');
  const ojo = (k, x) => `<g class="o${k}" data-b="translate(${x},-20)" transform="translate(${x},-20)">${El(0, 0, 11, 12, fiero ? "#ffcf40" : "#fff", ol(3))}<g class="pu">${Ci(1, 2, 6, "#120c08")}</g>${fiero ? Pa(`M-14,-16 L14,-10 L14,-16Z`, pel) : ""}</g>`;
  const oreja = (k) => Ci(k * 58, -78, 26, pel, ol(5)) + Ci(k * 58, -78, 13, osc(pel, 0.35));
  const dientes = [-18, -6, 6, 18].map((x) => Pa(`M${x - 5},52 L${x},66 L${x + 5},52Z`, "#fff", ol(2))).join("");
  const cabeza = `<g class="cab" data-b="translate(190,-300)" transform="translate(190,-300)">
    ${oreja(-1)}${oreja(1)}${El(0, -10, 86, 80, pel, ol(6))}${El(18, 34, 56, 40, hoc, ol(5))}${El(30, 14, 22, 15, "#1a1210", ol(3))}${El(24, 10, 7, 4, "#fff", 'opacity=".5"')}
    ${ojo("I", -30)}${ojo("D", 22)}
    <g class="boca">${fiero ? `${El(18, 58, 34, 18, "#4a1418", ol(4))}${dientes}` : Pa("M0,56 Q18,66 36,56", "none", `stroke="${OL}" stroke-width="5" stroke-linecap="round"`)}</g>
    <g class="bocaA" style="display:none">${El(18, 62, 36, 26, "#4a1418", ol(4))}${dientes}</g>
  </g>`;
  const base = o.erguido ? "rotate(-48 -150 -60)" : "";
  return `${El(0, 0, 230, 28, "#000", 'opacity=".3"')}<g class="cad" data-b="${base}" transform="${base}">${pD}<g class="tor" data-b="" transform="">${cuerpo}${cabeza}</g>${pI}</g>`;
}

export function personaje(o, P, sem) {
  if (o.tipo === "oveja") return oveja(o, P);
  if (o.tipo === "oso") return oso(o, P);
  const tipo = o.tipo || "hombre", nino = /^nin/.test(tipo), mujer = /mujer|nina|anciana/.test(tipo), viejo = /ancian/.test(tipo);
  const robot = !!o.robot, juguete = !!o.juguete;
  const piel = o.piel || o.pelaje || (robot ? "#b9c2cc" : PIELES[sem % PIELES.length]), ropa = o.ropa || "#3b5a7a", pant = o.pantalon || "#2b2b36";
  const pelo = PELOS[o.colorPelo] || o.colorPelo || (viejo ? PELOS.gris : PELOS.castano), manga = o.saco || ropa;
  const emo = o.emocion || "neutral", acento = P.acento;
  const an = mujer ? 60 : 72;
  const sombraH = grad([[0, "#000", 0], [0.5, "#000", 0], [1, "#000", 0.4]], true);
  const pierna = (k, x) => `<g class="p${k}" data-b="translate(${x},-235)" transform="translate(${x},-235)">${limb(118, 50, pant)}<g transform="translate(0,118)">${limb(112, 46, o.botas || pant)}${o.botas ? R(-26, 50, 52, 12, osc(o.botas, 0.3)) : ""}${El(x < 0 ? -8 : 8, 118, 40, 20, o.zapatos || "#221a16", ol(5))}</g></g>`;
  const lint = `<g class="lint" style="display:none">${Pa("M-16,96 L-190,640 L190,640 L16,96Z", grad([[0, "#fff6c8", 0.55], [1, "#fff6c8", 0]]))}${R(-14, 80, 28, 50, "#2a2a30", ol(4))}</g>`;
  const tel = `<g class="tel" style="display:none">${R(-14, 70, 28, 56, "#1e1e24", `rx="6" ${ol(4)}`)}${R(-9, 78, 18, 34, cla(acento, 0.4))}</g>`;
  const brazo = (k, x) => `<g class="h${k}" data-b="translate(${x},-205)" transform="translate(${x},-205)">${limb(100, 38, manga)}<g class="c${k}" data-b="translate(0,100)" transform="translate(0,100)">${limb(92, 34, manga)}${o.aura ? Ci(0, 100, 62, glow(o.aura)) : ""}${Ci(0, 100, 23, o.guantes || piel, ol(5))}${o.arma && ((k === "D") !== (o.arma === "escudo") || o.arma === "garras") ? arma(o.arma, o.armaColor) : ""}${k === "D" ? lint + tel : ""}</g></g>`;
  const torsoD = `M${-an + 4},14 C${-an - 6},-80 ${-an - 14},-200 ${-an + 12},-232 Q0,-252 ${an - 12},-232 C${an + 14},-200 ${an + 6},-80 ${an - 4},14 Z`;
  let ropaExtra = "";
  if (o.saco) ropaExtra += Pa(`M${-an + 6},12 C${-an - 4},-80 ${-an - 12},-200 ${-an + 14},-232 L-14,-232 L-30,-120 L-20,12Z`, o.saco, ol(5)) + Pa(`M${an - 6},12 C${an + 4},-80 ${an + 12},-200 ${an - 14},-232 L14,-232 L30,-120 L20,12Z`, o.saco, ol(5));
  if (o.corbata) ropaExtra += Pa("M-12,-228 L12,-228 L16,-90 L0,-70 L-16,-90Z", o.corbata, ol(4));
  if (o.placa) ropaExtra += Ci(-36, -160, 17, "#e8c35a", ol(4)) + Ci(-36, -160, 7, "#b8902a");
  if (o.estampado && !o.chaleco) ropaExtra += Pa(torsoD, patron(o.estampado, o.estampadoColor || osc(ropa, 0.45)));
  if (o.armadura) ropaExtra += Pa(`M${-an + 10},-60 C${-an},-140 ${-an + 4},-200 ${-an + 24},-226 L${an - 24},-226 C${an - 4},-200 ${an},-140 ${an - 10},-60 Q0,-30 ${-an + 10},-60Z`, o.armadura, ol(5)) + El(-an + 2, -214, 30, 22, osc(o.armadura, 0.15), ol(5)) + El(an - 2, -214, 30, 22, osc(o.armadura, 0.15), ol(5)) + Li(-30, -96, 30, -96, osc(o.armadura, 0.35), 4) + Li(-26, -74, 26, -74, osc(o.armadura, 0.35), 4) + El(-an * 0.4, -180, 12, 34, "#fff", 'opacity=".3"');
  if (o.reactor) ropaExtra += Ci(0, -168, 46, glow(o.reactor)) + Ci(0, -168, 20, "#ffffff", ol(4)) + Ci(0, -168, 26, "none", `stroke="${o.reactor}" stroke-width="6"`);
  if (o.panel) ropaExtra += R(-34, -196, 68, 56, osc(o.panel, 0.2), `rx="8" ${ol(4)}`) + Ci(-16, -178, 8, "#e23b3b") + Ci(0, -178, 8, "#3ac25a") + Ci(16, -178, 8, "#3a8ae2") + R(-22, -158, 44, 8, o.panel);
  if (o.emblema) ropaExtra += o.forma === "arana" ? emblema("arana", o.emblema, 0, -158, 1.35) : Ci(0, -150, 40, osc(o.emblema, 0.55), ol(5)) + emblema(o.forma || "estrella", o.emblema, 0, -150, 0.95);
  if (o.credencial) ropaExtra += Li(-30, -232, -4, -136, o.credencial, 7) + Li(30, -232, 4, -136, o.credencial, 7) + R(-24, -138, 48, 60, "#ffffff", `rx="6" ${ol(4)}`) + R(-24, -138, 48, 16, o.credencial, 'rx="5"') + Ci(-9, -104, 8, "#c9a184") + Li(4, -108, 17, -108, "#7a8a90", 4) + Li(4, -96, 14, -96, "#7a8a90", 4);
  if (o.cuello) ropaExtra += Pa("M-78,-238 Q0,-196 78,-238 Q90,-200 58,-176 Q0,-160 -58,-176 Q-90,-200 -78,-238Z", o.cuello, ol(5)) + [-56, -28, 0, 28, 56].map((x) => Ci(x, -188 + Math.abs(x) * 0.25, 16, cla(o.cuello, 0.25))).join("");
  if (o.cinturon) ropaExtra += R(-an + 2, -44, 2 * an - 4, 24, o.cinturon, `rx="6" ${ol(4)}`) + R(-16, -46, 32, 28, "#e8c35a", `rx="4" ${ol(3)}`);
  if (o.panuelo) ropaExtra += Pa("M-34,-234 L34,-234 L0,-190Z", o.panuelo, ol(4));
  if (juguete) ropaExtra += Ci(-an + 6, -214, 12, osc(ropa, 0.3), ol(4)) + Ci(an - 6, -214, 12, osc(ropa, 0.3), ol(4)) + Li(-an + 10, -26, an - 10, -26, osc(pant, 0.35), 5) + El(-an * 0.45, -170, 14, 40, "#fff", 'opacity=".28"');
  if (robot) ropaExtra += R(-34, -190, 68, 70, osc(ropa, 0.25), `rx="8" ${ol(4)}`) + Ci(-14, -166, 7, acento) + Ci(14, -166, 7, "#ffd23f") + Li(-24, -138, 24, -138, acento, 5);
  if (o.chaleco) { const ch = (k) => Pa(`M${k * (an - 4)},10 L${k * (an - 4)},-214 L${k * 20},-214 L${k * 34},10Z`, o.chaleco, ol(5)); ropaExtra += ch(-1) + ch(1); if (o.estampado) { const pt = patron(o.estampado, o.estampadoColor || "#1a1a1a"); ropaExtra += Pa(`M${-an + 4},10 L${-an + 4},-214 L-20,-214 L-34,10Z`, pt) + Pa(`M${an - 4},10 L${an - 4},-214 L20,-214 L34,10Z`, pt); } }
  // cabeza
  const est = (o.mascara || o.careta) && !o.pelo ? "ninguno" : o.pelo || (nino && mujer ? "coletas" : mujer ? "largo" : viejo ? "calvo" : "corto");
  const capa = "M-112,-112 C-122,-215 -40,-252 10,-246 C80,-244 124,-200 112,-112 C104,-150 90,-176 60,-186 C30,-168 -30,-166 -62,-186 C-92,-172 -106,-146 -112,-112Z";
  let atras = "", frente = "";
  if (est === "largo") { atras = Pa("M-120,-140 C-132,-262 132,-262 120,-140 L132,30 C80,56 -80,56 -132,30Z", pelo, ol(6)); frente = Pa(capa, pelo, ol(6)); }
  else if (est === "melena") {
    const h = osc(pelo, 0.28), b = cla(pelo, 0.22);
    atras = Pa("M-122,-128 C-136,-268 136,-268 122,-128 C130,-70 146,-20 128,34 C112,58 84,48 70,26 C78,-10 74,-40 62,-62 L-62,-62 C-74,-40 -78,-10 -70,26 C-84,48 -112,58 -128,34 C-146,-20 -130,-70 -122,-128Z", pelo, ol(6)) + [-1, 1].map((k) => Pa(`M${k * 112},-60 C${k * 122},-20 ${k * 114},6 ${k * 100},30`, "none", `stroke="${h}" stroke-width="5" stroke-linecap="round"`)).join("");
    frente = Pa("M-114,-104 C-128,-214 -50,-256 14,-248 C88,-244 128,-196 114,-104 C108,-140 98,-164 78,-182 C40,-172 -8,-184 -34,-212 C-46,-176 -84,-160 -96,-138 C-104,-128 -110,-118 -114,-104Z", pelo, ol(6)) + Pa("M-34,-212 C-20,-226 0,-236 20,-238 M-20,-206 C16,-190 50,-194 82,-200 M-52,-196 C-72,-180 -88,-164 -98,-146", "none", `stroke="${h}" stroke-width="5" stroke-linecap="round"`) + Pa("M36,-228 C62,-222 84,-206 94,-186", "none", `stroke="${b}" stroke-width="8" stroke-linecap="round" opacity=".7"`);
  }
  else if (est === "coletas") { atras = Ci(-128, -150, 36, pelo, ol(6)) + Ci(128, -150, 36, pelo, ol(6)); frente = Pa(capa, pelo, ol(6)) + Ci(-108, -150, 10, acento) + Ci(108, -150, 10, acento); }
  else if (est === "mono") frente = Ci(0, -252, 42, pelo, ol(6)) + Pa(capa, pelo, ol(6));
  else if (est === "rizado") { frente = Pa(capa, pelo, ol(6)); for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * 0.11); frente += Ci(Math.cos(a) * 104, -130 + Math.sin(a) * 112, 30, pelo, ol(5)); } }
  else if (est === "ninguno") frente = "";
  else if (est === "calvo") frente = Pa("M-112,-110 C-116,-150 -100,-170 -86,-176 L-80,-130Z", pelo, ol(5)) + Pa("M112,-110 C116,-150 100,-170 86,-176 L80,-130Z", pelo, ol(5));
  else frente = Pa(capa, pelo, ol(6));
  if (o.santa) frente += Pa("M-114,-158 C-104,-284 20,-346 122,-296 C168,-270 184,-222 178,-176 L142,-184 C134,-216 120,-226 112,-158Z", o.ropa || "#d8283a", ol(6)) + Pa("M60,-250 C100,-256 130,-240 144,-206", "none", `stroke="${osc(o.ropa || "#d8283a", 0.3)}" stroke-width="6" stroke-linecap="round"`) + Ci(162, -166, 28, "#ffffff", ol(5)) + R(-126, -188, 252, 48, "#ffffff", `rx="24" ${ol(5)}`);
  if (o.gorro) frente += Pa("M-116,-160 C-122,-276 122,-276 116,-160Z", o.gorro, ol(6)) + R(-118, -190, 236, 34, osc(o.gorro, 0.2), `rx="14" ${ol(5)}`);
  if (o.gorra) frente += Pa("M-114,-150 C-112,-262 112,-262 114,-150Z", o.gorra, ol(6)) + Pa("M-10,-160 Q80,-176 150,-150 Q80,-140 -10,-146Z", osc(o.gorra, 0.15), ol(5));
  // casco de piloto de caza (no de astronauta): casco ajustado, visera polarizada subida, orejeras y franja del color de acento
  if (o.casco_piloto) { const c = o.casco_piloto; frente += Pa("M-124,-100 C-136,-276 136,-276 124,-100 L104,-100 C102,-158 76,-184 0,-188 C-76,-184 -102,-158 -104,-100Z", c, ol(6)) + El(-118, -110, 28, 42, osc(c, 0.18), ol(5)) + El(118, -110, 28, 42, osc(c, 0.18), ol(5)) + Pa("M-104,-196 Q0,-226 104,-196 L98,-168 Q0,-192 -98,-168Z", "#1c2634", ol(5)) + Pa("M-70,-206 Q-20,-218 30,-214", "none", `stroke="#9fd0ff" stroke-width="6" opacity=".7" stroke-linecap="round"`) + Pa("M-14,-268 Q0,-272 14,-268 L12,-226 L-12,-226Z", acento, ol(3)); }
  if (o.capucha) { atras = Pa("M-140,-90 C-150,-290 150,-290 140,-90 L120,10 L-120,10Z", o.capucha, ol(6)) + atras; frente += Pa("M-128,-110 C-130,-262 130,-262 128,-110 C112,-220 -112,-220 -128,-110Z", o.capucha, ol(5)); }
  if (o.orejas) atras = orejas(o.orejas, o.orejasColor || piel, cla(o.orejasColor || piel, 0.45)) + atras;
  if (o.cuernos) atras += [-1, 1].map((k) => Pa(`M${k * 50},-214 Q${k * 92},-268 ${k * 132},-300 Q${k * 106},-246 ${k * 84},-196Z`, o.cuernos, ol(5))).join("");
  if (o.antena) frente += [-1, 1].map((k) => Li(k * 30, -228, k * 64, -318, OL, 6) + Ci(k * 64, -322, 16, o.antena, ol(4))).join("");
  if (o.sombrero) frente += El(0, -196, 168, 30, o.sombrero, ol(6)) + Pa("M-86,-200 C-90,-290 -40,-300 0,-282 C40,-300 90,-290 86,-200Z", o.sombrero, ol(6)) + R(-84, -214, 168, 16, osc(o.sombrero, 0.3));
  if (robot) frente += Li(0, -236, 0, -300, OL, 7) + Ci(0, -306, 14, acento, ol(4)) + Ci(-92, -150, 6, osc(piel, 0.3)) + Ci(92, -150, 6, osc(piel, 0.3)) + Ci(-92, -86, 6, osc(piel, 0.3)) + Ci(92, -86, 6, osc(piel, 0.3));
  if (juguete) frente += El(-50, -196, 30, 14, "#fff", 'opacity=".35"') + Li(-104, -118, -112, -118, osc(piel, 0.25), 4) + Li(104, -118, 112, -118, osc(piel, 0.25), 4);
  let rostro = "";
  if (o.hocico) rostro += El(0, -70, 56, 42, cla(piel, 0.3), ol(5)) + El(0, -96, 18, 12, "#2a1a1a");
  if (o.bigotes) rostro += [-1, 1].map((k) => Li(k * 36, -78, k * 104, -92, OL, 3) + Li(k * 36, -70, k * 106, -68, OL, 3)).join("");
  if (o.bigote) rostro += Pa("M-38,-64 Q-20,-88 0,-74 Q20,-88 38,-64 Q18,-68 0,-66 Q-18,-68 -38,-64Z", pelo, ol(3));
  if (o.colmillos) rostro += Pa("M-20,-60 L-10,-60 L-15,-38Z", "#fff", ol(3)) + Pa("M10,-60 L20,-60 L15,-38Z", "#fff", ol(3));
  if (o.cicatriz) rostro += Li(30, -170, 58, -70, "#a04040", 6) + [0, 1, 2].map((j) => Li(34 + j * 9, -150 + j * 28, 52 + j * 9, -156 + j * 28, "#a04040", 4)).join("");
  const barba = o.barba ? Pa("M-104,-118 C-104,-20 -52,14 0,14 C52,14 104,-20 104,-118 C86,-66 54,-46 0,-46 C-54,-46 -86,-66 -104,-118Z", pelo, ol(5)) : "";
  const [cr, cy] = CEJAS[emo] || [0, 0];
  const ojo = (k, x) => {
    const medio = emo === "enojo" || emo === "decidido", caido = emo === "triste";
    const s = x < 0 ? 1 : -1;
    // Párpado de enojo, decidido o triste: baja solo hasta el borde de la pupila, nunca la tapa
  // párpado con la forma del ojo (antes era un rectángulo y se veía como un parche claro sobre la sombra de la cara)
  const parpado = (yi, yd) => { const X = (y) => (29.5 * Math.sqrt(1 - (y / 35.5) ** 2)).toFixed(1); return Pa(`M-${X(yi)},${yi} A29.5,35.5 0 0 1 ${X(yd)},${yd}Z`, piel); };
    // (pedido del usuario, 21-12-2026: «muchos personajes tienen los ojos tapados»). El gesto lo da la ceja.
    const lid = medio ? parpado(-22 - s * 4.6, -22 + s * 4.6) + Li(-28, -22 - s * 4, 28, -22 + s * 4, OL, 5)
      : caido ? parpado(-20 + s * 5.5, -20 - s * 5.5) + Li(-28, -20 + s * 5, 28, -20 - s * 5, OL, 5) : "";
    const pr = emo === "miedo" ? 9 : 14;
    if (o.brillo || robot) { const c = o.brillo || acento; return `<g class="o${k}" data-b="translate(${x},-122)" transform="translate(${x},-122)">${Ci(0, 0, 46, glow(c))}${El(0, 0, 27, robot ? 22 : 33, c, ol(5))}<g class="pu">${Ci(0, 0, 8, "#fff")}</g>${lid}</g>`; }
    return `<g class="o${k}" data-b="translate(${x},-122)" transform="translate(${x},-122)">${El(0, 0, 27, 33, "#fff", ol(5))}<g class="pu">${Ci(0, 4, pr, "#1a1210")}${Ci(4, -2, 5, "#fff")}</g>${lid}</g>`;
  };
  const cejaC = o.barba || viejo ? pelo : osc(pelo, 0.2);
  const ceja = (x, s) => G(`translate(${x},${-172 + cy}) rotate(${cr * s})`, Li(-24, 0, 24, 0, cejaC, 13));
  const aviador = o.aviador ? [-40, 40].map((x) => Pa(`M${x - 38},-146 L${x + 38},-146 Q${x + 42},-100 ${x + 8},-90 Q${x - 34},-90 ${x - 38},-146Z`, "#24323f", ol(5)) + Pa(`M${x - 24},-136 L${x - 4},-136`, "none", `stroke="#cfe6ff" stroke-width="5" opacity=".6" stroke-linecap="round"`)).join("") + Li(-4, -144, 4, -144, "#c8a24a", 6) + Li(-78, -142, -104, -132, "#c8a24a", 5) + Li(78, -142, 104, -132, "#c8a24a", 5) : "";
  const lentes = o.lentes ? Ci(-40, -122, 38, "none", ol(6)) + Ci(40, -122, 38, "none", ol(6)) + Li(-4, -124, 4, -124, OL, 6) : "";
  const casco = o.casco ? El(0, -118, 150, 158, cla(acento, 0.6), `opacity=".22" ${ol(5)}`) + Pa("M-90,-220 Q-40,-262 30,-258", "none", `stroke="#fff" stroke-width="10" opacity=".7" stroke-linecap="round"`) : "";
  const lagr = `<g class="lagr" style="display:none">${El(-46, -78, 9, 14, "#8fd0ff", ol(3))}${El(46, -78, 9, 14, "#8fd0ff", ol(3))}</g>`;
  const cabeza = `<g class="cab" data-b="translate(0,-236)" transform="translate(0,-236)">
    ${R(-24, -40, 48, 52, osc(piel, 0.12), ol(5))}${atras}
    ${El(-104, -112, 22, 28, o.mascara || o.careta || piel, ol(5))}${El(104, -112, 22, 28, o.mascara || o.careta || piel, ol(5))}
    ${El(0, -118, 108, 118, piel, ol(6))}${El(0, -118, 108, 118, sombraH)}${Pa("M-100,-170 Q-116,-118 -98,-66", "none", `stroke="${acento}" stroke-width="5" opacity=".7" stroke-linecap="round"`)}
    ${El(-62, -66, 18, 11, "#ff7a7a", 'opacity=".3"')}${El(62, -66, 18, 11, "#ff7a7a", 'opacity=".3"')}
    ${o.mascara ? El(0, -118, 108, 118, o.mascara) + (o.estampado ? El(0, -118, 108, 118, patron(o.estampado, o.estampadoColor || "#1a1a1a")) : "") + [-1, 1].map((k) => Pa(`M${k * 10},-140 Q${k * 70},-196 ${k * 86},-118 Q${k * 60},-96 ${k * 14},-112Z`, "#f4f6f8", ol(6))).join("") : ""}
    ${o.careta ? El(0, -118, 108, 118, o.careta, ol(6)) + El(-30, -170, 40, 22, "#fff", 'opacity=".18"') + (o.careta2 ? Pa("M-72,-188 Q0,-204 72,-188 L78,-112 Q62,-40 0,-22 Q-62,-40 -78,-112Z", o.careta2, ol(5)) + Li(-40, -60, 40, -60, osc(o.careta2, 0.4), 6) : Li(-34, -62, 34, -62, osc(o.careta, 0.5), 7)) : ""}
    ${barba}${o.antifaz ? Pa("M-100,-150 Q0,-176 100,-150 L104,-98 Q50,-86 0,-104 Q-50,-86 -104,-98Z", o.antifaz, ol(5)) : ""}${o.mascara ? "" : o.un_ojo ? G("translate(0,0) scale(1.6) translate(0,46)", ojo("I", 0)) + ceja(0, 1) : ojo("I", -40) + ojo("D", 40) + (o.careta2 ? "" : ceja(-40, 1) + ceja(40, -1))}
    ${Pa("M-4,-104 Q12,-90 -2,-80", "none", `stroke="${OL}" stroke-width="5" stroke-linecap="round"`)}
    ${rostro}<g class="boca"${o.mascara || o.careta ? ' style="opacity:0"' : ""}>${robot ? R(-30, -66, 60, 22, "#2a2f38", `rx="6" ${ol(4)}`) + [-15, 0, 15].map((x) => Li(x, -64, x, -46, "#6a7380", 3)).join("") : BOCAS[emo] || BOCAS.neutral}</g><g class="bocaA" style="display:none">${El(0, -54, 18, 22, "#4a1418", ol(5))}</g>
    ${frente}${lentes}${aviador}${lagr}
    ${o.yelmo ? Pa("M-118,-104 C-128,-250 128,-250 118,-104 L106,-70 L90,-150 Q0,-178 -90,-150 L-106,-70Z", o.yelmo, ol(6)) + Pa("M-16,-182 L16,-182 L10,-120 L0,-102 L-10,-120Z", osc(o.yelmo, 0.35), ol(4)) + Ci(-40, -122, 40, "none", `stroke="${osc(o.yelmo, 0.45)}" stroke-width="12"`) + Ci(40, -122, 40, "none", `stroke="${osc(o.yelmo, 0.45)}" stroke-width="12"`) + Pa("M-90,-200 Q-40,-236 20,-232", "none", `stroke="#fff" stroke-width="7" opacity=".35" stroke-linecap="round"`) : ""}
    ${casco}
  </g>`;
  const cuerpo = `<g class="tor" data-b="" transform="">
    ${brazo("I", -an - 4).replace('class="hI"', 'class="hI"')}
    ${Pa(torsoD, ropa, ol(6))}${ropaExtra}${Pa(torsoD, sombraH)}
    ${R(-an + 2, -24, 2 * an - 4, 40, pant, `rx="14" ${ol(5)}`)}
    ${o.panza ? El(0, -82, an + 46, 100, ropa, ol(6)) + El(-an * 0.5, -120, 26, 40, "#fff", 'opacity=".16"') : ""}
    ${o.santa ? (() => { const w = o.panza ? an + 38 : an + 2, by = o.panza ? -84 : -58; return R(-17, -228, 34, 236, "#ffffff", `rx="12" ${ol(4)}`) + R(-w - 4, by, 2 * w + 8, 34, "#22222a", `rx="8" ${ol(4)}`) + R(-26, by - 6, 52, 46, "#e8c35a", `rx="6" ${ol(4)}`) + R(-13, by + 7, 26, 20, "#22222a") + R(-w + 8, 2, 2 * w - 16, 30, "#ffffff", `rx="15" ${ol(4)}`); })() : ""}
    ${o.vestido ? `<g data-a="mece" data-v="${(sem % 7) / 7}" data-o="0,-20">${Pa(o.vestido === "largo" ? `M${-an + 2},-34 Q0,-20 ${an - 2},-34 L${an + 58},216 Q0,246 ${-an - 58},216Z` : `M${-an + 2},-34 Q0,-20 ${an - 2},-34 L${an + 40},104 Q0,126 ${-an - 40},104Z`, ropa, ol(6)) + Pa(`M${-an * 0.35},-14 L${-an * 0.7},${o.vestido === "largo" ? 214 : 104} M${an * 0.3},-14 L${an * 0.65},${o.vestido === "largo" ? 214 : 104}`, "none", `stroke="${osc(ropa, 0.18)}" stroke-width="6" stroke-linecap="round"`)}</g>` : ""}
    ${Pa(`M${-an - 4},-30 C${-an - 12},-120 ${-an - 14},-190 ${-an + 10},-228`, "none", `stroke="${acento}" stroke-width="7" opacity=".8" stroke-linecap="round"`)}
    ${cabeza}${brazo("D", an + 4)}
  </g>`;
  const capaSVG = o.capa ? Pa(`M${-an - 4},-462 Q0,-476 ${an + 4},-462 L${an + 70},-30 Q${an * 0.4},-6 0,-24 Q${-an * 0.4},-6 ${-an - 70},-30Z`, o.capa, ol(6)) + Pa(`M${-an + 10},-440 L${-an - 40},-40`, "none", `stroke="${osc(o.capa, 0.3)}" stroke-width="6"`) : "";
  const alasSVG = o.alas ? [-1, 1].map((k) => '<g class="ala">' + Pa(`M${k * 30},-420 L${k * (an + 190)},-470 L${k * (an + 200)},-400 L${k * (an + 120)},-330 L${k * 30},-340Z`, o.alas, ol(6)) + Li(k * (an + 40), -430, k * (an + 160), -450, osc(o.alas, 0.3), 5) + Ci(k * (an + 175), -440, 10, o.alasLuz || "#e23b3b", ol(3)) + "</g>").join("") : "";
  const alasMecSVG = o.alasMec ? [-1, 1].map((k) => {
    const m = o.alasMec, f = osc(m, 0.5);
    let w = Pa(`M${k * 40},-470 L${k * 250},-640 L${k * 470},-700 L${k * 520},-660 L${k * 300},-600 L${k * 60},-430Z`, f, ol(6));
    for (let i = 0; i < 6; i++) { const t = i / 5, x = k * (90 + t * 400), y = -500 - t * 180; w += Pa(`M${x},${y} L${x + k * 70},${y - 10} L${x + k * (40 + t * 60)},${y + 260 - t * 60} L${x + k * 4},${y + 240 - t * 50}Z`, i % 2 ? m : cla(m, 0.12), ol(5)) + Li(x + k * 20, y + 20, x + k * (30 + t * 40), y + 200 - t * 40, osc(m, 0.35), 4); }
    return `<g class="ala">${w + Ci(k * 120, -470, 52, "#22262c", ol(6)) + Ci(k * 120, -470, 34, glow(o.alasLuz || "#cfe8ff")) + Ci(k * 120, -470, 16, o.alasLuz || "#cfe8ff", ol(3))}</g>`;  // .ala: validar_frames revisa que no tape caras
  }).join("") : "";
  const colaSVG = o.cola ? Pa("M30,-250 C150,-250 200,-160 170,-60", "none", `stroke="${OL}" stroke-width="40" stroke-linecap="round"`) + Pa("M30,-250 C150,-250 200,-160 170,-60", "none", `stroke="${o.cola}" stroke-width="28" stroke-linecap="round"`) : "";
  const auraSVG = o.aura ? El(0, -300, 230, 360, glow(o.aura)) : "";
  return `${auraSVG}${El(0, 0, 120, 24, "#000", 'opacity=".35"')}<g class="cad" data-b="" transform="">${capaSVG}${alasSVG}${alasMecSVG}${colaSVG}${pierna("I", -34)}${pierna("D", 34)}<g transform="translate(0,-235)">${cuerpo}</g></g>`;
}

// ángulos en grados: brazo I (izq. de pantalla) positivo = hacia afuera; brazo D negativo = hacia afuera
function pose(n, t) {
  const s = Math.sin;
  const p = { bob: 0, tor: 0, cab: s(t * 1.1) * 3, hI: 9 + s(t * 1.3) * 4, cI: -8 + s(t * 1.7) * 5, hD: -9 - s(t * 1.3 + 0.6) * 4, cD: 8 - s(t * 1.9) * 5, lI: 0, lD: 0, vel: 0, habla: false, lint: false, tel: false, lagr: false, mira: 0, temb: 0 };
  switch (n) {
    case "caminar": { const w = s(t * 6.5); Object.assign(p, { bob: -Math.abs(w) * 10, lI: Math.max(0, w), lD: Math.max(0, -w), hI: 10 + w * 14, hD: -10 + w * 14, tor: w * 2, vel: 150 }); break; }
    case "correr": { const w = s(t * 11); Object.assign(p, { bob: -Math.abs(w) * 22, lI: Math.max(0, w) * 1.3, lD: Math.max(0, -w) * 1.3, hI: 25 + w * 30, cI: -95, hD: -25 + w * 30, cD: 95, tor: w * 3, vel: 420 }); break; }
    case "sentado": Object.assign(p, { bob: 150, lI: 1.25, lD: 1.25, hI: 14, cI: -40, hD: -14, cD: 40 }); break;
    case "senalar": Object.assign(p, { hD: -96 + s(t * 2) * 3 + Math.max(0, s(t * 5)) * 8, cD: 0, cab: 6 + s(t * 2.4) * 3 }); break;
    case "sorpresa": Object.assign(p, { hI: 165, cI: -45, hD: -165, cD: 45, temb: 2 }); break;  // manos sobre la cabeza, sin cruzar los ojos
    case "miedo": Object.assign(p, { hI: 160, cI: 25, hD: -160, cD: -25, temb: 4, bob: 10 }); break;
    case "llorar": Object.assign(p, { hI: 150, cI: 75, hD: -150, cD: -75, cab: 8, bob: 16 + s(t * 9) * 4, lagr: true }); break;
    case "hablar": Object.assign(p, { hD: -30 + s(t * 3) * 14, cD: 70 + s(t * 4) * 22, hI: 12 + s(t * 2.3) * 6, habla: true }); break;
    case "telefono": Object.assign(p, { hD: -150, cD: -40, cab: -6, tel: true, habla: true }); break;
    case "pelear": { const j = Math.max(0, s(t * 7)); Object.assign(p, { hI: 30, cI: -150 + j * 40, hD: -30, cD: 150 - Math.max(0, -s(t * 7)) * 40, bob: 12 + Math.abs(s(t * 7)) * 6, lI: 0.15 }); break; }
    case "agachado": Object.assign(p, { bob: 140, lI: 1.1, lD: 1.1, hD: -24, cD: -10, hI: 20, cab: 10 }); break;
    case "buscar": Object.assign(p, { hD: -150, cD: -60, cab: s(t * 0.9) * 9, mira: s(t * 0.9) }); break;
    case "linterna": Object.assign(p, { hD: -88 + s(t * 0.8) * 14, cD: 0, lint: true, mira: 1, cab: s(t * 0.8) * 4 }); break;
    case "abrazar": Object.assign(p, { hI: -60, cI: -40, hD: 60, cD: 40 }); break;
    case "pensar": Object.assign(p, { hD: -25, cD: 179, cab: -5, mira: -0.6 }); break;
    case "gritar": Object.assign(p, { hI: 28, cI: 10, hD: -28, cD: -10, temb: 3, habla: false }); break;
    case "bajar": Object.assign(p, { hI: 150, cI: 20, hD: -150, cD: -20, cab: s(t * 5) * 4 }); break;  // se mete en un hueco (chimenea): baja mientras dura la frase
    case "flotar": Object.assign(p, { bob: -30 + s(t * 1.2) * 18, hI: 60 + s(t) * 10, hD: -60 - s(t) * 10, lI: 0.3, lD: 0.1, tor: s(t * 0.7) * 6 }); break;
  }
  return p;
}

// ───────────── lugares ─────────────
const cielo = (n, P, tarde) => R(-800, -500, 2700, 2200, grad(n ? [[0, mix(P.a, "#1e3266", 0.55)], [1, cla(mix(P.a, "#3a4a8a", 0.4), 0.12)]] : tarde ? [[0, "#3a2a5a"], [0.6, "#e0785a"], [1, "#ffd08a"]] : [[0, "#5d97d0"], [1, "#f3dcb8"]]));
const luna = (x, y) => luz(x, y, 260, "#cfe0ff", 0.6) + Ci(x, y, 64, "#f4ecd2", ol(5)) + Ci(x - 18, y - 10, 12, "#e0d6b8") + Ci(x + 16, y + 18, 8, "#e0d6b8");
const sol = (x, y, c = "#ffe2a0") => luz(x, y, 420, c, 0.8) + Ci(x, y, 90, cla(c, 0.4));
function estrellas(r, n, y1 = 900) { let s = ""; for (let i = 0; i < n; i++) s += Ci(-800 + r() * 2700, -400 + r() * (y1 + 400), 1.5 + r() * 2.5, "#fff", `opacity="${0.4 + r() * 0.6}"` + (i % 3 === 0 ? ` data-a="titila" data-v="${(1.5 + r() * 4).toFixed(2)}"` : "")); return s; }
function ventanas(x, y, cols, filas, w, h, gx, gy, r, prob, col) {
  let s = ""; for (let i = 0; i < cols; i++) for (let j = 0; j < filas; j++) { const on = r() < prob; s += R(x + i * gx, y + j * gy, w, h, on ? col : "#1a1f2c", ol(4)); if (on) s += luz(x + i * gx + w / 2, y + j * gy + h / 2, w * 1.4, col, 0.5, (i + j) % 5 === 0 ? `data-a="titila" data-v="${(0.8 + r() * 2).toFixed(2)}"` : ""); } return s;
}
function casa(x, base, w, h, col, n, r, acento) {
  const techo = osc(col, 0.45), y = base - h;
  return Pa(`M${x - 30},${y + 4} L${x + w / 2},${y - h * 0.55} L${x + w + 30},${y + 4}Z`, techo, ol(6)) + R(x, y, w, h, col, ol(6))
    + ventanas(x + 40, y + 50, 2, 1, 90, 90, w - 170, 0, r, n ? 0.75 : 0, "#ffcf7a") + R(x + w / 2 - 45, base - 160, 90, 160, osc(col, 0.35), ol(5))
    + (n ? luz(x + w / 2, base - 180, 120, "#ffcf7a", 0.7) + Ci(x + w / 2, base - 186, 9, "#fff1c4") : "");
}
function pino(x, base, h, col) { let s = R(x - 10, base - h * 0.25, 20, h * 0.25, osc(col, 0.5)); for (let i = 0; i < 3; i++) { const w = h * (0.42 - i * 0.1), y = base - h * 0.2 - i * h * 0.24; s += Pa(`M${x - w},${y} L${x},${y - h * 0.42} L${x + w},${y}Z`, col); } return s; }
function farol(x, base, c) {
  return Pa(`M${x + 40},${base - 860} L${x - 250},${base} L${x + 330},${base}Z`, grad([[0, c, 0.35], [1, c, 0]])) + R(x - 10, base - 900, 20, 900, "#23262e", ol(5))
    + R(x - 10, base - 900, 70, 16, "#23262e", ol(4)) + luz(x + 50, base - 868, 160, c, 0.9) + El(x + 50, base - 872, 26, 16, cla(c, 0.5), ol(4));
}
const pared = (col, alto = PISO - 140) => R(-800, -500, 2700, alto + 500, grad([[0, osc(col, 0.35)], [1, col]])) + R(-800, alto - 18, 2700, 22, osc(col, 0.5));
const pisoMadera = (col) => R(-800, PISO - 140, 2700, 1400, grad([[0, osc(col, 0.2)], [1, osc(col, 0.55)]])) + Array.from({ length: 12 }, (_, i) => Li(-800, PISO - 120 + i * 60, 1900, PISO - 120 + i * 60, osc(col, 0.45), 3)).join("");
function ventana(x, y, w, h, n, P) {
  return R(x, y, w, h, n ? grad([[0, "#0b1530"], [1, P.a]]) : grad([[0, "#8fc0ea"], [1, "#e8f2ff"]]), ol(8)) + Li(x + w / 2, y, x + w / 2, y + h, OL, 8) + Li(x, y + h / 2, x + w, y + h / 2, OL, 8)
    + (n ? Ci(x + w * 0.72, y + h * 0.28, 22, "#f4ecd2") : "") + R(x - 20, y + h, w + 40, 18, "#6b5a48", ol(5));
}
function lampara(x, y, c) { return Li(x, -500, x, y - 40, "#222", 5) + Pa(`M${x - 60},${y} L${x - 30},${y - 50} L${x + 30},${y - 50} L${x + 60},${y}Z`, "#2a2a30", ol(5)) + luz(x, y + 20, 420, c, 0.75, `data-a="parp" data-b=""`); }

function caza(s, col, P) {
  // avión de combate de costado, morro a la derecha: derivas dobles, ala en flecha, cúpula, toma de aire, postquemador encendido y estelas
  const c = col || "#8a96a4", d = osc(c, 0.25), cl = cla(c, 0.22), ac = P ? P.acento : "#ffd23f";
  return G(`scale(${s})`,
    Li(-330, 130, -1100, 150, "#ffffff", 5, 'opacity=".55"') + Li(-420, -190, -1150, -200, "#ffffff", 4, 'opacity=".45"')
    + `<g data-a="llama" data-b="">${Pa("M-380,-16 Q-540,-34 -640,0 Q-540,34 -380,16Z", "#ff7a1a")}${Pa("M-380,-8 Q-480,-16 -540,0 Q-480,16 -380,8Z", "#fff0a0")}</g>` + luz(-440, 0, 150, "#ff9a3a", 0.85, 'data-a="parp" data-b=""')
    + Pa("M-120,-12 L-310,-150 L-226,-150 L20,-16Z", d, ol(5))
    + Pa("M-380,-36 L170,-42 Q330,-38 410,0 Q330,22 170,26 L-380,28Z", c, ol(7))
    + Pa("M300,-24 Q372,-14 410,0 Q372,12 300,18Z", d, ol(4))
    + Pa("M30,-4 L160,-6 L160,28 L50,28Z", osc(c, 0.45), ol(4))
    + Pa("M80,-42 Q150,-104 262,-44Z", "#22364e", ol(5)) + Pa("M118,-54 Q160,-88 214,-56", "none", `stroke="#cfe6ff" stroke-width="7" opacity=".75" stroke-linecap="round"`)
    + Pa("M-372,-36 L-440,-200 L-366,-200 L-262,-40Z", c, ol(6)) + Pa("M-300,-38 L-350,-168 L-300,-168 L-226,-40Z", d, ol(4))
    + Pa("M-170,12 L-340,136 L-236,136 L40,16Z", cl, ol(6))
    + Pa("M-370,16 L-452,74 L-388,74 L-306,20Z", d, ol(5))
    + R(-240, -16, 360, 10, ac) + R(-210, 104, 190, 18, "#ececec", `rx="8" ${ol(3)}`) + Pa("M-20,104 L18,113 L-20,122Z", "#d23a2a", ol(3)));
}
function avionLado(x, y, s, col, P) {
  // avión de costado: fuselaje, cola, ala, ventanillas y puerta abierta con luz
  const c = col || "#e8ecf0";
  return G(`translate(${x},${y}) scale(${s})`,
    Pa("M-520,-40 Q-560,-110 -470,-130 L380,-130 Q520,-120 560,-60 Q520,0 380,10 L-470,10 Q-560,0 -520,-40Z", c, ol(7))
    + Pa("M-440,-130 L-520,-330 L-430,-330 L-340,-130Z", osc(c, 0.12), ol(6)) + Pa("M-60,-20 L-220,150 L-120,150 L80,-20Z", osc(c, 0.18), ol(6))
    + R(-470, -62, 930, 14, P ? P.acento : "#c0392b") + Array.from({ length: 11 }, (_, i) => El(-380 + i * 62, -92, 14, 18, "#2a3a4a", ol(3))).join("")
    + Pa("M460,-110 Q520,-100 540,-70 L470,-70Z", "#2a3a4a", ol(4))
    + R(-250, -118, 60, 110, "#ffe6a8", ol(5)) + luz(-220, -60, 140, "#ffe6a8", 0.7));
}
function escalerilla(x, y, h) {
  // de la puerta (x, y) baja hacia la izquierda hasta el piso
  let s = Pa(`M${x},${y} L${x - h * 0.9},${y + h} L${x - h * 0.9 + 60},${y + h} L${x + 60},${y}Z`, "#cfd4da", ol(5));
  for (let i = 1; i < 7; i++) { const k = i / 7; s += Li(x - h * 0.9 * k, y + h * k, x - h * 0.9 * k + 60, y + h * k, OL, 4); }
  return s;
}

const avionPuerta = (x, P) => avionLado(x + 242, PISO - 420, 1.1, "#eef1f4", P) + escalerilla(x - 33, PISO - 429, 429); // puerta en x
function nieve(r, n, y1 = 2000) { let s = ""; for (let i = 0; i < n; i++) s += Ci(-800 + r() * 2700, -400 + r() * (y1 + 400), 3 + r() * 6, "#ffffff", `opacity="${0.5 + r() * 0.5}"`); return s; }
function guirnalda(x1, y1, x2, y2, r) { let s = Pa(`M${x1},${y1} Q${(x1 + x2) / 2},${Math.max(y1, y2) + 60} ${x2},${y2}`, "none", `stroke="#1a2a1a" stroke-width="4"`); const cols = ["#ff3a3a", "#ffd84a", "#3aff7a", "#3aa8ff", "#ff7ae0"]; for (let i = 1; i < 10; i++) { const k = i / 10, x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k + Math.sin(k * Math.PI) * 55, c = cols[i % 5]; s += Ci(x, y, 9, c) + luz(x, y, 34, c, 0.6); } return s; }
function arbolNavidad(x, base, h) {
  let s = R(x - 30, base - 90, 60, 90, "#5a3a22", ol(5));
  for (let i = 0; i < 4; i++) { const w = h * (0.42 - i * 0.08), y = base - 80 - i * h * 0.22; s += Pa(`M${x - w},${y} L${x},${y - h * 0.34} L${x + w},${y}Z`, i % 2 ? "#2a7a3a" : "#246a32", ol(6)); }
  const cols = ["#ff3a3a", "#ffd84a", "#3aa8ff", "#ff7ae0"];
  for (let i = 0; i < 14; i++) { const k = (i * 0.618) % 1, y = base - 120 - k * h * 0.85, w = h * 0.4 * (1 - k) * 0.9; const xx = x + (i % 2 ? 1 : -1) * w * ((i * 0.37) % 1); s += Ci(xx, y, 12, cols[i % 4], ol(3)) + luz(xx, y, 40, cols[i % 4], 0.5); }
  return s + Pa(`M${x},${base - 90 - h * 0.97} l14,30 l32,2 l-25,20 l9,32 l-30,-18 l-30,18 l9,-32 l-25,-20 l32,-2Z`, "#ffd84a", ol(4)) + luz(x, base - 70 - h * 0.97, 120, "#ffd84a", 0.8);
}
function casaQuien(x, base, w, h, col, r) {
  // casa curva de pueblo de cuento: techo torcido con nieve, ventanas cálidas y guirnalda
  const t = h * 0.5, y = base - h;
  return Pa(`M${x},${base} L${x + 10},${y} Q${x + w * 0.2},${y - t} ${x + w * 0.55},${y - t * 1.1} Q${x + w * 0.9},${y - t * 0.7} ${x + w},${y} L${x + w - 8},${base}Z`, col, ol(6))
    + Pa(`M${x - 10},${y + 10} Q${x + w * 0.2},${y - t - 20} ${x + w * 0.55},${y - t * 1.1 - 22} Q${x + w * 0.9},${y - t * 0.7 - 20} ${x + w + 12},${y + 8} Q${x + w * 0.5},${y - t * 0.5} ${x - 10},${y + 10}Z`, "#f4f8ff", ol(5))
    + R(x + w * 0.2, y + h * 0.2, w * 0.22, h * 0.28, "#ffcf6a", `rx="20" ${ol(4)}`) + R(x + w * 0.58, y + h * 0.2, w * 0.22, h * 0.28, "#ffcf6a", `rx="20" ${ol(4)}`) + luz(x + w * 0.5, y + h * 0.35, w * 0.5, "#ffcf6a", 0.5)
    + R(x + w * 0.4, base - h * 0.4, w * 0.22, h * 0.4, osc(col, 0.4), `rx="30" ${ol(4)}`) + guirnalda(x, y + 6, x + w, y + 6, r);
}

// pasillo en perspectiva: paredes, cielo con tubos de luz y piso brillante que fugan a (540, 905)
const FUGA = (x, y, k) => [540 + (x - 540) * k, 905 + (y - 905) * k];
const quad = (pts, f, e = "") => Pa("M" + pts.map((q) => q.map((v) => v.toFixed(1)).join(",")).join(" L") + "Z", f, e);
const LUG = {
  // barrio pastel de la nota social: casas idénticas rosa, menta y durazno, césped perfecto y todos sonriendo
  barrio_pastel(op, P, r) {
    const C = ["#ffd3dc", "#c9efe3", "#ffe0c2", "#d5e4ff", "#fff0b8"], n = op.noche;
    let far = R(-800, -500, 2700, 2200, grad(n ? [[0, "#34406e"], [1, "#a988b4"]] : op.tarde ? [[0, "#9ac4e6"], [0.55, "#ffd0c4"], [1, "#ffe9c4"]] : [[0, "#8fd6ee"], [1, "#eefbf4"]])) + (n ? "" : sol(860, 330, "#fff3c4"));
    for (let i = 0; i < 7; i++) far += El(-700 + i * 420, 1220, 300, 170, i % 2 ? "#a9dfc4" : "#bfe9cf");
    let mid = "";
    for (let i = 0; i < 6; i++) { const x = -760 + i * 440, c = C[i % 5], y = 1330;
      mid += R(x, y - 470, 370, 480, c, ol(6)) + Pa(`M${x - 34},${y - 466} L${x + 185},${y - 660} L${x + 404},${y - 466}Z`, osc(c, 0.2), ol(6)) + R(x + 145, y - 210, 84, 220, "#ffffff", `rx="10" ${ol(5)}`) + Ci(x + 214, y - 100, 7, "#e8b83a")
        + [40, 262].map((d) => R(x + d, y - 390, 70, 90, n ? "#ffe9a0" : "#dff6ff", `rx="8" ${ol(5)}`) + Li(x + d + 35, y - 390, x + d + 35, y - 300, OL, 3)).join("") + R(x + 40, y - 180, 74, 70, n ? "#ffe9a0" : "#dff6ff", `rx="8" ${ol(5)}`) + El(x + 60, y - 20, 62, 40, "#7fc7a0", ol(5)) + El(x + 320, y - 20, 62, 40, "#7fc7a0", ol(5)) + [40, 72, 300, 334].map((d, j) => Ci(x + d, y - 34 + (j % 2) * 12, 8, "#ff8fb1")).join(""); }
    let main = R(-800, 1318, 2700, 120, "#a4e0b8", ol(5)) + R(-800, 1430, 2700, 40, "#fff6ec", ol(4)) + R(-800, 1470, 2700, 1200, grad([[0, "#f6cfd2"], [1, "#d8a6b4"]]));
    for (let i = 0; i < 12; i++) main += Li(-800 + i * 240, 1470, -1150 + i * 300, 2300, "#e6b2bc", 4);
    const fore = [-250, 1330].map((x) => El(x, 1790, 330, 150, "#7fc7a0", ol(7)) + Array.from({ length: 9 }, (_, i) => Ci(x - 230 + i * 58, 1700 + (i % 3) * 34, 17, i % 2 ? "#ff8fb1" : "#fff0b8", ol(4))).join("")).join("");
    return { far, mid, main, fore };
  },
  // escenario de una presentación: pantalla gigante, focos que barren y público en sombra
  escenario(op, P, r) {
    const far = R(-800, -500, 2700, 2300, grad([[0, "#1a1f4a"], [1, "#3a3f86"]]));
    const mid = [-260, 60, 380, 700, 1020, 1340].map((x, i) => `<g data-a="serp" data-b="translate(${x},-60)" data-v="${i}" transform="translate(${x},-60)">${Pa("M-20,0 L20,0 L150,1700 L-150,1700Z", ["#8ab8ff", "#ff9ad8", "#a8fff0"][i % 3], 'opacity=".16"') + R(-34, -40, 68, 60, "#14183a", `rx="12" ${ol(5)}`)}</g>`).join("") + R(-120, 300, 1320, 760, "#0e1230", `rx="26" ${ol(9)}`) + R(-90, 330, 1260, 700, grad([[0, "#2f7ae0"], [1, "#7ad8f0"]]), 'rx="14"') + [0, 1, 2, 3, 4].map((i) => `<g data-a="titila" data-v="${1.2 + i * 0.5}">${Ci(540, 720, 90 + i * 62, "none", 'stroke="#fff" stroke-width="7" opacity=".5"')}</g>`).join("");
    const main = R(-800, 1330, 2700, 1300, grad([[0, "#4a4f9a"], [1, "#24285c"]])) + R(-800, 1330, 2700, 26, "#8ab8ff", ol(4)) + Array.from({ length: 13 }, (_, i) => `<g data-a="titila" data-v="${1 + (i % 4) * 0.6}">${Ci(-560 + i * 180, 1343, 9, "#fff4b0")}</g>`).join("");
    const fore = Array.from({ length: 9 }, (_, i) => Ci(-180 + i * 180, 1880 + (i % 2) * 26, 84, "#141838", ol(6)) + R(-260 + i * 180, 1950 + (i % 2) * 26, 160, 300, "#141838", 'rx="60"')).join("");
    return { far, mid, main, fore };
  },
  // casino: arcos dorados, tragamonedas que titilan y alfombra
  casino(op, P, r) {
    const far = R(-800, -500, 2700, 2300, grad([[0, "#7a1a3a"], [1, "#b8324a"]])) + Array.from({ length: 6 }, (_, i) => Pa(`M${-420 + i * 380},1330 L${-420 + i * 380},640 Q${-250 + i * 380},420 ${-80 + i * 380},640 L${-80 + i * 380},1330Z`, "#8f2342", `stroke="#ffc83d" stroke-width="12"`)).join("");
    const lamp = [160, 920].map((x) => Li(x, -200, x, 170, OL, 8) + luz(x, 240, 260, "#ffe0a0", 0.7) + Pa(`M${x - 130},190 L${x + 130},190 L${x + 80},270 L${x - 80},270Z`, "#ffc83d", ol(6)) + [-90, -30, 30, 90].map((d, i) => `<g data-a="titila" data-v="${2 + i}">${Ci(x + d, 290, 15, "#fff8d0", ol(3))}</g>`).join("")).join("");
    const maq = (x, i) => G(`translate(${x},0)`, R(-105, 930, 210, 420, ["#3a5ac8", "#2a9a7a", "#c8783a"][i % 3], `rx="34" ${ol(8)}`) + R(-82, 1000, 164, 116, "#fffbe8", `rx="10" ${ol(5)}`) + [-54, 0, 54].map((d, j) => R(d - 24, 1010, 48, 96, "#fff", ol(3)) + `<g data-a="titila" data-v="${3 + j + i}">${j === 1 ? estrella(d, 1058, 20, "#ffc83d", ol(3)) : Ci(d, 1058, 17, "#e23b4a", ol(3))}</g>`).join("") + R(-82, 1140, 164, 40, "#1c222c", `rx="8" ${ol(4)}`) + `<g data-a="titila" data-v="${4 + i}">${Pa("M-70,930 Q0,850 70,930Z", "#ffd23f", ol(6))}</g>` + Li(118, 1010, 118, 1120, OL, 14) + Ci(118, 1004, 20, "#e23b4a", ol(4)));
    const main = [-330, -60, 210, 870, 1140, 1410].map(maq).join("") + R(-800, 1340, 2700, 1300, grad([[0, "#5a1a5a"], [1, "#34103a"]])) + Array.from({ length: 24 }, (_, i) => Pa(`M${-700 + (i % 8) * 340 + (i > 7 && i < 16 ? 170 : 0)},${1470 + Math.floor(i / 8) * 180} l70,-44 l70,44 l-70,44Z`, "#8a3a7a", `stroke="#ffc83d" stroke-width="5"`)).join("");
    return { far, mid: lamp, main, fore: "" };
  },
  // terraza de una mansión de noche: ventanales encendidos, guirnaldas, palmeras y piscina que brilla
  mansion(op, P, r) {
    const far = R(-800, -500, 2700, 2300, grad([[0, "#14205a"], [0.7, "#4a4a9a"], [1, "#c86a8a"]])) + Array.from({ length: 34 }, (_, i) => Ci(-600 + (i * 173) % 2400, -200 + (i * 97) % 700, 4 + (i % 3), "#fff", 'opacity=".8"')).join("") + Ci(880, 250, 80, "#fff4d8", ol(5));
    let mid = R(-500, 700, 2100, 640, "#e8dcc8", ol(9)) + R(-560, 650, 2220, 64, "#b89a78", ol(7)) + [-420, -90, 240, 570, 900, 1230].map((x, i) => R(x, 780, 270, 560, "#ffdc8a", ol(7)) + luz(x + 135, 1040, 240, "#fff0b8", 0.6) + Li(x + 135, 780, x + 135, 1340, "#8a6a4a", 9)).join("");
    mid += Pa("M-800,560 Q-300,700 200,570 Q700,700 1200,570 Q1500,640 1900,560", "none", `stroke="${OL}" stroke-width="6"`) + Array.from({ length: 15 }, (_, i) => `<g data-a="titila" data-v="${1.4 + (i % 5) * 0.5}">${Ci(-640 + i * 165, 610 + (i % 3) * 14, 18, ["#ffd23f", "#ff8ac8", "#8af0ff"][i % 3], ol(3))}</g>`).join("");
    const main = R(-800, 1330, 2700, 330, "#c8a88a", ol(6)) + [-600, -300, 0, 300, 600, 900, 1200, 1500].map((x) => Li(x, 1334, x - 40, 1656, "#a88a6c", 5)).join("") + R(-800, 1650, 2700, 34, "#f4ecdc", ol(6)) + R(-800, 1684, 2700, 1000, grad([[0, "#3ae0e8"], [1, "#1a7ab8"]])) + [0, 1, 2, 3].map((i) => `<g data-a="serp" data-b="translate(${i * 330 - 200},${1760 + i * 40})" data-v="${i}" transform="translate(${i * 330 - 200},${1760 + i * 40})">${Pa("M0,0 q50,-24 100,0 t100,0 t100,0", "none", 'stroke="#c8fbff" stroke-width="9" opacity=".8"')}</g>`).join("");
    return { far, mid, main, fore: "" };
  },
  // oficina del dueño: ventanal a la ciudad, cápsula gigante de trofeo y escritorio
  oficina_lujo(op, P, r) {
    const n = op.noche, far = R(-800, -500, 2700, 2300, "#2f5a5a") + R(-200, 300, 1480, 800, grad(n ? [[0, "#141c48"], [1, "#4a3f86"]] : [[0, "#6ac0e8"], [1, "#ffe0b8"]]), ol(10)) + Array.from({ length: 10 }, (_, i) => R(-190 + i * 148, 700 + (i * 83) % 230, 120, 400, n ? "#1c2450" : "#8ab0c0", ol(4)) + [0, 1, 2].map((j) => R(-168 + i * 148, 730 + (i * 83) % 230 + j * 70, 26, 34, n ? "#ffe08a" : "#d8ecf0") + R(-120 + i * 148, 730 + (i * 83) % 230 + j * 70, 26, 34, n ? "#ffe08a" : "#d8ecf0")).join("")).join("") + [170, 540, 910].map((x) => Li(x, 300, x, 1100, "#1c3a3a", 16)).join("");
    const main = R(-800, 1100, 2700, 240, "#274a4a", ol(6)) + R(-800, 1330, 2700, 1300, grad([[0, "#8a5a3a"], [1, "#5a3624"]])) + [1440, 1580, 1740].map((y) => Li(-800, y, 1900, y, "#6a432a", 6)).join("") + El(540, 1640, 620, 120, "#b8433a", ol(6)) + El(540, 1640, 540, 96, "none", 'stroke="#ffd98a" stroke-width="7"');
    return { far, mid: "", main, fore: "" };
  },
  // autopista de día en una ciudad de palmeras: todo pasa corriendo hacia atrás
  autopista(op, P, r) {
    const palma = (x, k) => G(`translate(${x},1230) scale(${k})`, Pa("M-9,0 Q-18,-240 6,-470 L22,-470 Q6,-240 14,0Z", "#8a5a38", ol(5)) + [-150, -100, -45, 10, 60].map((a) => G(`translate(12,-470) rotate(${a})`, Pa("M0,0 Q70,-50 170,14 Q80,-4 0,16Z", "#3f9a4a", ol(5)))).join(""));
    const far = R(-800, -500, 2700, 1900, grad([[0, "#3f9fe0"], [0.7, "#bfe6f4"], [1, "#ffe9c0"]])) + sol(230, 300) + [[-600, 260], [-420, 420], [-260, 330], [180, 380], [330, 560], [470, 460], [600, 340], [980, 420], [1160, 300], [1400, 380]].filter(([x]) => !op.titulo || x < 100 || x > 900).map(([x, h]) => R(x, 1230 - h, 130, h, "#8fb8cc", ol(4)) + Array.from({ length: Math.floor(h / 60) }, (_, j) => R(x + 18, 1250 - h + j * 60, 94, 22, "#b8d8e6")).join("")).join("");
    const mid = Array.from({ length: op.titulo ? 0 : 5 }, (_, i) => `<g data-a="corre" data-b="" data-v="${i * 580}" data-c="-760">${palma(0, 0.9 + (i % 3) * 0.12)}</g>`).join("") + R(-800, 1220, 2700, 90, "#d8d2c4", ol(5)) + R(-800, 1236, 2700, 18, "#b8b0a0");
    const main = R(-800, 1300, 2700, 1400, grad([[0, "#6a6e78"], [1, "#44464f"]])) + Array.from({ length: 8 }, (_, i) => `<g data-a="corre" data-b="" data-v="${i * 362}" data-c="-1500">${R(0, PISO + 130, 190, 20, "#ffe27a")}</g>`).join("") + Array.from({ length: 5 }, (_, i) => `<g data-a="corre" data-b="" data-v="${i * 580}" data-c="-2100">${Li(0, PISO + 60 + i * 70, 300, PISO + 60 + i * 70, "#ffffff", 5, 'opacity=".35"')}</g>`).join("");
    return { far, mid, main, fore: "" };
  },
  // bus por dentro: ventanas con la ciudad que pasa, asientos, pasamanos y luces
  bus_dentro(op, P, r) {
    const far = R(-800, -500, 2700, 2200, grad([[0, "#5fb4e8"], [1, "#e8f4e0"]])) + Array.from({ length: 6 }, (_, i) => `<g data-a="corre" data-b="" data-v="${i * 483}" data-c="-900">${R(0, 560 + (i % 3) * 70, 210, 700, ["#d8a878", "#8fb8cc", "#c8b08a"][i % 3], ol(5)) + [0, 1, 2].map((j) => R(26, 610 + (i % 3) * 70 + j * 90, 60, 50, "#fff4c8", ol(3)) + R(120, 610 + (i % 3) * 70 + j * 90, 60, 50, "#fff4c8", ol(3))).join("")}</g>`).join("");
    const h = [-420, -40, 340, 720, 1100].map((x) => `M${x},640 L${x + 340},640 L${x + 340},1010 L${x},1010Z`).join(" ");
    let main = Pa("M-800,-500 L1900,-500 L1900,2600 L-800,2600Z " + h, "#7c90a4", `fill-rule="evenodd" ${ol(6)}`) + R(-800, 330, 2700, 70, "#5f7284", ol(5)) + [-300, 130, 560, 990].map((x) => R(x, 346, 300, 34, "#fffbe0", ol(3)) + luz(x + 150, 370, 220, "#fff8d0", 0.5)).join("") + R(-800, 1080, 2700, 46, "#2f6ac0", ol(4));
    main += [-430, -170, 90, 350, 610, 870, 1130].map((x) => R(x, 1090, 210, 250, "#2f5aa8", `rx="34" ${ol(6)}`) + R(x + 20, 1110, 170, 90, "#4a7ad0", 'rx="24"') + R(x - 6, 1310, 222, 80, "#24468a", `rx="24" ${ol(6)}`)).join("") + R(-800, PISO - 110, 2700, 1400, grad([[0, "#8a8f98"], [1, "#565a64"]])) + Li(-800, 470, 1900, 470, OL, 18) + Li(-800, 470, 1900, 470, "#ffd23f", 9) + [-10, 1090].map((x) => Li(x, 400, x, PISO - 100, OL, 24) + Li(x, 400, x, PISO - 100, "#ffd23f", 13)).join("");
    return { far, mid: "", main, fore: "" };
  },
  // puesto del chofer: parabrisas enorme con la autopista que se viene encima
  bus_volante(op, P, r) {
    let far = R(-800, -500, 2700, 1700, grad([[0, "#3f9fe0"], [1, "#d8f0f4"]])) + [[60, 300], [190, 420], [320, 330], [640, 400], [780, 520], [900, 350]].map(([x, h]) => R(x, 1010 - h, 120, h, "#8fb8cc", ol(4))).join("") + quad([[500, 1000], [580, 1000], [1700, 1600], [-620, 1600]], "#5a5e68") + R(-800, 990, 2700, 22, "#d8d2c4") + [0, 1, 2, 3, 4].map((i) => `<g data-a="cruza_ruta" data-v="${i / 5}">${R(-9, -10, 18, 66, "#ffe27a")}</g>`).join("");
    far += [0, 1, 2].map((i) => `<g data-a="corre" data-b="" data-v="${i * 960}" data-c="-700">${Li(0, 640, 0, 1000, "#8a5a38", 16) + [-60, -20, 20, 60].map((d) => El(d, 636 - Math.abs(d) * 0.2, 52, 20, "#3f9a4a", ol(3))).join("")}</g>`).join("");
    const main = Pa("M-800,-500 L1900,-500 L1900,2600 L-800,2600Z M10,400 L1070,400 Q1120,400 1130,470 L1170,1150 L-90,1150 L-50,470 Q-40,400 10,400Z", "#c4ccd0", `fill-rule="evenodd" ${ol(9)}`) + R(526, 396, 28, 756, "#9aa4aa", ol(5)) + R(-800, 210, 2700, 120, "#2f6ac0", ol(6)) + R(350, 228, 380, 84, "#141820", `rx="10" ${ol(5)}`) + tx(540, 288, "CENTRO", 56, "#ffb43a");
    return { far, mid: "", main, fore: "" };
  },
  // autopista en obras: a la vía elevada le falta un tramo y abajo está la ciudad
  puente_cortado(op, P, r) {
    const far = R(-800, -500, 2700, 2400, grad([[0, "#3f9fe0"], [0.7, "#cfeaf0"], [1, "#ffdca8"]])) + sol(840, 330) + Array.from({ length: 14 }, (_, i) => R(-760 + i * 190, 1330 - (i * 97) % 260, 150, 900, ["#9ab8c4", "#b8a890", "#8aa8b8"][i % 3], ol(4))).join("") + R(-800, 1830, 2700, 800, "#8a8f78");
    const losa = (x0, x1, k) => R(x0, 1290, x1 - x0, 90, "#b8b4a8", ol(8)) + R(x0, 1262, x1 - x0, 34, "#5a5e68", ol(6)) + [0, 1, 2, 3].map((j) => Li(k < 0 ? x1 : x0, 1306 + j * 20, (k < 0 ? x1 : x0) - k * (40 + (j % 2) * 26), 1306 + j * 20, "#8a4a2a", 9)).join("") + [0.25, 0.75].map((q) => R(x0 + (x1 - x0) * q - 50, 1380, 100, 900, "#a8a498", ol(7))).join("");
    return { far, mid: "", main: G("translate(0,250)", losa(-800, 330, -1) + losa(770, 1900, 1) + [[230, -1], [850, 1]].map(([x]) => R(x - 60, 1190, 120, 44, "#ff8a2a", `rx="8" ${ol(5)}`) + [-36, 0, 36].map((d) => Pa(`M${x + d - 12},1234 L${x + d + 4},1190 L${x + d + 18},1190 L${x + d + 2},1234Z`, "#fff")).join("") + Li(x - 40, 1234, x - 40, 1262, OL, 8) + Li(x + 40, 1234, x + 40, 1262, OL, 8)).join("")), fore: "" };
  },
  // casa nevada de noche: fachada con luces, techo con nieve y chimenea; el jardín blanco adelante
  casa_nevada(op, P, r) {
    const far = cielo(true, P) + estrellas(r, 80, 800) + luna(210, 300) + [[-500, 420], [-120, 380], [1050, 400], [1420, 440]].map(([x, h]) => casa(x, PISO - 150, 320, h, "#26345c", true, r, P.acento)).join("");
    let mid = Pa("M150,860 L330,620 L1160,620 L1260,860Z", "#4a5a8a", ol(7)) + Pa("M140,866 Q160,800 196,790 L318,612 Q340,586 372,598 L1150,598 Q1186,600 1196,640 L1272,846 Q1280,890 1240,884 Q1200,850 1150,886 Q1080,846 1010,890 Q930,850 860,888 Q780,850 700,890 Q620,850 540,888 Q460,850 380,890 Q300,850 230,888 Q170,900 140,866Z", grad([[0, "#7f9bd4"], [1, "#c4d4f4"]]), ol(7));
    mid += R(960, 440, 130, 190, "#9a4a3a", ol(6)) + [0, 1, 2].map((i) => R(960 + (i % 2) * 30, 470 + i * 46, 60, 34, "#b86a52", ol(3))).join("") + R(944, 420, 162, 40, "#f4f8ff", `rx="18" ${ol(6)}`);
    mid += R(210, 880, 1000, 490, "#c8b49a", ol(7)) + [0, 1, 2, 3, 4, 5].map((i) => Li(214, 950 + i * 70, 1206, 950 + i * 70, "#ae9a80", 5)).join("") + [[280, 970], [900, 970]].map(([x, y]) => R(x, y, 210, 220, "#ffd98a", ol(7)) + Li(x + 105, y, x + 105, y + 220, OL, 7) + Li(x, y + 110, x + 210, y + 110, OL, 7) + luz(x + 105, y + 110, 240, "#ffcf7a", 0.6) + R(x - 14, y + 214, 238, 26, "#f4f8ff", `rx="12" ${ol(5)}`)).join("") + R(600, 1030, 180, 340, "#8a2a34", ol(7)) + Ci(690, 1120, 54, "none", 'stroke="#2f8a4a" stroke-width="26"') + Ci(690, 1174, 14, "#d8283a", ol(3)) + Ci(752, 1220, 9, "#e8c35a", ol(3));
    mid += Array.from({ length: 13 }, (_, i) => Ci(216 + i * 82, 900 + Math.sin(i * 1.3) * 14, 13, ["#ff5a4a", "#ffd23f", "#4ad88a", "#5ab8ff"][i % 4], `${ol(3)} data-a="titila" data-v="${2 + (i % 4)}"`)).join("");
    const main = Pa(`M-800,${PISO - 150} Q-300,${PISO - 200} 200,${PISO - 150} T1100,${PISO - 150} T1900,${PISO - 160} L1900,2600 L-800,2600Z`, grad([[0, "#eef4ff"], [1, "#9ab0dc"]]), ol(5)) + Pa(`M-800,${PISO + 60} Q100,${PISO + 10} 700,${PISO + 70} T1900,${PISO + 60}`, "none", 'stroke="#c4d2f0" stroke-width="10"');
    return { far, mid, main, fore: "" };
  },
  // sobre el pueblo: cielo de Nochebuena, luna enorme y techos nevados que pasan por debajo
  cielo_navidad(op, P, r) {
    const far = cielo(true, P) + estrellas(r, 120, 1300) + G(`translate(0,${op.titulo ? -270 : 0})`, luz(760, 640, 520, "#cfe0ff", 0.7) + Ci(760, 640, 210, "#f6efd8", ol(6)) + Ci(700, 600, 34, "#e4dabc") + Ci(820, 720, 24, "#e4dabc") + Ci(840, 580, 16, "#e4dabc"));
    const fila = (n, y, w, col, vel, paso2) => Array.from({ length: n }, (_, i) => `<g data-a="corre" data-b="" data-v="${i * paso2}" data-c="${-vel}">${Pa(`M0,${y} L${w / 2},${y - w * 0.5} L${w},${y}Z`, "#f4f8ff", ol(6)) + R(20, y - 6, w - 40, 700, col, ol(6)) + [0, 1].map((k) => R(60 + k * (w - 190), y + 60, 70, 80, "#ffd98a", ol(5))).join("") + luz(w / 2, y + 100, w * 0.5, "#ffcf7a", 0.45) + R(w * 0.7, y - w * 0.44, 44, 90, "#9a4a3a", ol(5)) + R(w * 0.7 - 6, y - w * 0.44 - 12, 56, 22, "#f4f8ff", ol(4))}</g>`).join("");
    return { far, mid: fila(6, 1500, 300, "#2c3c6c", 260, 483), main: "", fore: fila(4, 1760, 440, "#3c2f5c", 620, 725) };
  },
  // taller del Polo Norte: madera cálida, pilares de bastón de caramelo, repisas de juguetes y cinta con regalos
  taller_polo(op, P, r) {
    let mid = pared("#a8583a") + Array.from({ length: 18 }, (_, i) => Li(-800 + i * 150, -500, -800 + i * 150, PISO - 160, "#8a4028", 6)).join("");
    mid += R(300, 470, 480, 400, "#6a2e22", `rx="240" ${ol(8)}`) + R(324, 494, 432, 376, grad([[0, "#1c2f6a"], [1, "#7a9adf"]]), `rx="216" ${ol(5)}`) + Pa("M326,800 Q440,730 540,790 T754,780 L754,868 L326,868Z", "#f4f8ff") + Li(540, 494, 540, 868, "#6a2e22", 14) + estante3(-250, 700, r) + estante3(870, 700, r);
    mid += [-60, 1140].map((x) => R(x - 34, -500, 68, PISO + 380, "#ffffff", ol(7)) + Array.from({ length: 16 }, (_, i) => Pa(`M${x - 34},${-440 + i * 120} L${x + 34},${-500 + i * 120} L${x + 34},${-450 + i * 120} L${x - 34},${-390 + i * 120}Z`, "#d8283a")).join("")).join("");
    mid += Array.from({ length: 16 }, (_, i) => Ci(-300 + i * 110, 380 + Math.sin(i * 1.1) * 26, 15, ["#ff5a4a", "#ffd23f", "#4ad88a", "#5ab8ff"][i % 4], `${ol(3)} data-a="titila" data-v="${2 + (i % 5)}"`)).join("");
    let main = pisoMadera("#c07a48");
    main += R(-800, PISO - 250, 2700, 46, "#3a3a48", ol(6)) + Array.from({ length: 22 }, (_, i) => Ci(-760 + i * 125, PISO - 190, 22, "#6a6a7a", ol(5))).join("") + [0, 1, 2, 3, 4, 5].map((i) => { const c = ["#d8283a", "#2f8a4a", "#3a7ac8", "#e8b83a", "#a04ac8", "#e8763a"][i]; return `<g data-a="corre" data-b="" data-v="${i * 483}" data-c="170">${R(0, PISO - 370, 130, 120, c, ol(6)) + R(52, PISO - 370, 26, 120, "#ffffff") + Pa(`M65,${PISO - 370} q-50,-50 -40,-6 q20,16 40,6 q50,-50 40,-6 q-20,16 -40,6Z`, "#ffffff", ol(4))}</g>`; }).join("");
    return { far: "", mid, main, fore: "" };
  },
  // sala de juguetes de una empresa: repisas llenas, mostrador y letras de colores
  jugueteria(op, P, r) {
    let mid = R(-800, -500, 2700, 2000, "#ffd98f") + R(-800, 380, 2700, 60, "#e8584a", ol(5)) + Array.from({ length: 27 }, (_, i) => Pa(`M${-800 + i * 100},440 q50,70 100,0Z`, i % 2 ? "#ffffff" : "#e8584a", ol(4))).join("") + estante3(-330, 640, r) + estante3(60, 640, r) + estante3(700, 640, r) + estante3(1080, 640, r);
    return { far: "", mid, main: R(-800, PISO - 160, 2700, 1400, grad([[0, "#6fb4c8"], [1, "#4a8aa4"]])) + Array.from({ length: 10 }, (_, i) => Li(-800 + i * 300, PISO - 160, -1300 + i * 420, 2600, "#5a9ab4", 5)).join(""), fore: "" };
  },
  // juzgado: paneles de madera oscura, columnas y la balanza de la justicia en la pared
  juzgado(op, P, r) {
    let mid = pared("#7a4a30") + Array.from({ length: 9 }, (_, i) => R(-760 + i * 300, 560, 250, 700, "#6a3e28", ol(5)) + R(-730 + i * 300, 590, 190, 640, "#845238", ol(3))).join("") + [-30, 1110].map((x) => R(x - 50, -500, 100, 1860, "#e8dcc4", ol(7)) + [-24, 0, 24].map((d) => Li(x + d, -500, x + d, 1340, "#cabb9e", 6)).join("")).join("");
    mid += Ci(700, 660, 104, "#e8c35a", ol(7)) + Ci(700, 660, 82, "#fff4d0", ol(4)) + Li(700, 604, 700, 712, "#8a6a2a", 9) + Li(652, 622, 748, 622, "#8a6a2a", 9) + [652, 748].map((x) => Pa(`M${x - 24},668 L${x},624 L${x + 24},668 Q${x},692 ${x - 24},668Z`, "#e8c35a", ol(4))).join("");
    return { far: "", mid, main: pisoMadera("#5a3a2c"), fore: "" };
  },
  // baño de casa: azulejo celeste, cortina de ducha y ventana con nieve
  bano_casa(op, P, r) {
    let mid = R(-800, -500, 2700, 2000, "#dcecf4") + Array.from({ length: 22 }, (_, j) => Li(-800, -500 + j * 90, 1900, -500 + j * 90, "#bcd4e2", 4)).join("") + Array.from({ length: 30 }, (_, i) => Li(-800 + i * 90, -500, -800 + i * 90, 1360, "#bcd4e2", 4)).join("") + R(-800, 1080, 2700, 40, "#2f6a9a", ol(4)) + ventana(60, 470, 230, 300, op.noche, P) + R(40, 764, 270, 30, "#ffffff", `rx="12" ${ol(4)}`);
    const main = R(-800, PISO - 160, 2700, 1400, "#8fb0c4") + Array.from({ length: 12 }, (_, i) => Li(-800 + i * 260, PISO - 160, -1500 + i * 400, 2600, "#7a9ab0", 5)).join("") + El(540, PISO + 60, 480, 80, "#c8404a", ol(5));
    return { far: "", mid, main, fore: "" };
  },
  // cuarto pastel: papel mural durazno, repisa ordenada, ventana al barrio y cama tendida
  cuarto_pastel(op, P, r) {
    let mid = R(-800, -500, 2700, 2000, "#ffe3cf") + Array.from({ length: 20 }, (_, i) => R(-800 + i * 140, -500, 62, 1900, "#ffd6bf")).join("") + R(-800, 1290, 2700, 34, "#ffffff", ol(4));
    mid += R(90, 560, 330, 380, "#ffffff", `rx="16" ${ol(6)}`) + R(114, 584, 282, 332, op.noche ? "#3a4480" : "#a8e0f4") + El(200, 916, 130, 60, "#a9dfc4") + El(340, 916, 110, 80, "#bfe9cf") + Li(255, 584, 255, 916, "#ffffff", 14) + Pa("M70,540 L190,540 Q170,760 80,960Z M440,540 L320,540 Q340,760 430,960Z", "#ffb8c8", ol(5));
    mid += R(620, 640, 420, 26, "#ffffff", ol(5)) + [0, 1, 2, 3, 4, 5].map((i) => R(640 + i * 40, 540 + (i % 3) * 14, 34, 100 - (i % 3) * 14, ["#c9efe3", "#ffb8c8", "#ffe0a8", "#a8d8ff", "#d8c4ff", "#c9efe3"][i], ol(4))).join("") + Ci(950, 596, 40, "#fff0b8", ol(5)) + luz(950, 596, 150, "#fff0b8", 0.8);
    const main = R(-800, PISO - 180, 2700, 1400, grad([[0, "#e8c8b0"], [1, "#c89a84"]])) + El(540, PISO + 40, 620, 120, "#fff2ea", ol(5)) + El(540, PISO + 40, 500, 88, "#ffd3dc");
    return { far: "", mid, main, fore: "" };
  },
  // baño pastel ordenado al milímetro (el espejo es el objeto «espejo»)
  bano_pastel(op, P, r) {
    let mid = R(-800, -500, 2700, 2000, "#c9efe3");
    for (let j = 0; j < 14; j++) for (let i = 0; i < 20; i++) mid += R(-800 + i * 136, 380 + j * 74, 130, 68, (i + j) % 5 ? "#dcf7ee" : "#c3ebde", 'rx="5"');
    mid += R(-800, 340, 2700, 34, "#ffb8c8", ol(4)) + R(-520, 560, 400, 300, "#fff6ec", `rx="20" ${ol(6)}`) + Array.from({ length: 4 }, (_, i) => R(-490 + i * 92, 640, 62, 120, ["#ffb8c8", "#ffe0a8", "#a8d8ff", "#d8c4ff"][i], `rx="14" ${ol(4)}`)).join("") + Li(-520, 762, -120, 762, OL, 6);
    const main = R(-800, PISO - 120, 2700, 1400, grad([[0, "#fff2ea"], [1, "#e6c4c8"]])) + Array.from({ length: 10 }, (_, i) => Li(-800 + i * 300, PISO - 120, -1000 + i * 380, 2400, "#efc9cc", 4)).join("");
    const fore = R(-160, 1560, 1400, 90, "#ffffff", `rx="40" ${ol(7)}`) + R(-120, 1646, 1320, 700, "#ffd3dc", ol(6)) + El(540, 1590, 300, 26, "#d5eef2", ol(5)) + R(520, 1440, 40, 130, "#e8d49a", `rx="16" ${ol(5)}`) + [150, 900].map((x, i) => R(x, 1450, 60, 116, i ? "#a8d8ff" : "#ffe0a8", `rx="14" ${ol(5)}`)).join("");
    return { far: "", mid, main, fore };
  },
  // departamento modelo frente al mar: cocina blanca, ventanal y flores; la casa que se compra con la nota
  casa_modelo(op, P, r) {
    let far = R(-800, -500, 2700, 1700, grad([[0, "#8fd6f2"], [1, "#eafaff"]])) + sol(800, 420, "#fff3c4") + R(-800, 960, 2700, 400, "#4fb8cc") + Array.from({ length: 6 }, (_, i) => `<g data-a="ola" data-b="" data-v="${i}">${Pa(`M${-800 + i * 130},${990 + i * 34} q60,-16 120,0 t120,0 t120,0`, "none", 'stroke="#ffffff" stroke-width="7" opacity=".7"')}</g>`).join("");
    let mid = R(-800, -500, 2700, 840, "#fff8f0") + R(-800, 1130, 2700, 400, "#fff8f0", ol(5)) + [-420, 60, 560, 1060, 1560].map((x) => R(x, 330, 26, 820, "#ffffff", ol(5))).join("") + R(-800, 326, 2700, 26, "#ffd3dc", ol(4));
    mid += [260, 560, 860].map((x) => Li(x, -500, x, 420, OL, 5) + Pa(`M${x - 60},470 Q${x},380 ${x + 60},470Z`, "#ffb8a8", ol(5)) + luz(x, 480, 150, "#fff0c0", 0.7)).join("");
    let main = R(-800, PISO - 120, 2700, 1400, grad([[0, "#f4dcc4"], [1, "#d8b898"]])) + Array.from({ length: 10 }, (_, i) => Li(-800 + i * 300, PISO - 120, -1000 + i * 380, 2400, "#e2c2a2", 4)).join("");
    main += R(150, PISO - 400, 1100, 330, "#c9efe3", ol(7)) + R(110, PISO - 440, 1180, 60, "#ffffff", `rx="14" ${ol(7)}`) + [0, 1, 2, 3].map((i) => R(190 + i * 262, PISO - 350, 226, 240, "#b8e6d6", `rx="12" ${ol(5)}`) + Ci(390 + i * 262, PISO - 230, 9, "#fff")).join("");
    return { far, mid, main, fore: "" };
  },
  // boda en el jardín de una isla: arco de flores, guirnaldas de luces, mesas blancas y el mar detrás
  boda(op, P, r) {
    const t = op.tarde || op.noche;
    let far = R(-800, -500, 2700, 1750, grad(op.noche ? [[0, "#2b2f63"], [0.7, "#8d5f94"], [1, "#e79a9a"]] : t ? [[0, "#7f8fd0"], [0.55, "#ffb3a8"], [1, "#ffe0a8"]] : [[0, "#8fd6f2"], [1, "#fdf3e6"]])) + sol(540, op.noche ? 520 : t ? 900 : 380, t ? "#ffd59a" : "#fff3c4") + R(-800, 1040, 2700, 260, t ? "#8a78b4" : "#58bfd0") + Array.from({ length: 5 }, (_, i) => `<g data-a="ola" data-b="" data-v="${i}">${Pa(`M${-700 + i * 420},${1080 + i * 28} q70,-14 140,0 t140,0`, "none", 'stroke="#fff" stroke-width="7" opacity=".6"')}</g>`).join("");
    let mid = R(-800, 1240, 2700, 400, "#8fd0a0", ol(5));
    for (let k = 0; k < 2; k++) for (let i = 0; i < 18; i++) { const u = i / 17, x = -500 + u * 2080, y = 330 + k * 130 + Math.sin(u * Math.PI * 3) * 60; mid += Ci(x, y, 13, "#fff0b0", ol(3)) + (i % 2 ? luz(x, y, 60, "#fff0b0", 0.8, `data-a="titila" data-v="${(1.2 + r() * 2).toFixed(2)}"`) : ""); }
    mid += Pa(`M190,1330 L190,820 Q190,560 540,560 Q890,560 890,820 L890,1330`, "none", `stroke="${OL}" stroke-width="44"`) + Pa(`M190,1330 L190,820 Q190,560 540,560 Q890,560 890,820 L890,1330`, "none", 'stroke="#ffffff" stroke-width="30"');
    for (let i = 0; i < 30; i++) { const u = i / 29, a = Math.PI * (1 - u), x = u < 0.22 ? 190 : u > 0.78 ? 890 : 540 + Math.cos(Math.PI * (1 - (u - 0.22) / 0.56)) * 350, y = u < 0.22 ? 1300 - u / 0.22 * 480 : u > 0.78 ? 820 + (u - 0.78) / 0.22 * 480 : 820 - Math.sin(Math.PI * (u - 0.22) / 0.56) * 260; mid += Ci(x + (r() - 0.5) * 34, y + (r() - 0.5) * 34, 24 + r() * 16, ["#ff9ab4", "#d9b8ff", "#fff3e6", "#ffc2a8"][i % 4], ol(4)); }
    let main = R(-800, PISO - 100, 2700, 1400, grad([[0, "#7cc48e"], [1, "#4f9a70"]])) + quad([[400, PISO - 100], [680, PISO - 100], [1120, 2400], [-40, 2400]], "#fff6f0", ol(5));
    for (let i = 0; i < 22; i++) main += El(420 + r() * 260 + (i % 2 ? 60 : -60), PISO - 60 + r() * 420, 12, 7, "#ff9ab4", 'opacity=".8"');
    const mesa = (x) => El(x, 1660, 270, 40, "#000", 'opacity=".2"') + Pa(`M${x - 230},1500 L${x + 230},1500 L${x + 270},1800 L${x - 270},1800Z`, "#fff8f4", ol(6)) + El(x, 1500, 232, 34, "#ffffff", ol(6)) + [-90, 0, 90].map((d, i) => Li(x + d, 1494, x + d, 1430, "#dfeff4", 7) + Pa(`M${x + d - 20},1390 L${x + d + 20},1390 L${x + d + 10},1434 L${x + d - 10},1434Z`, i === 1 ? "#ffd3dc" : "#fff0b8", ol(4))).join("");
    return { far, mid, main, fore: mesa(-250) + mesa(1330) };
  },
  // cabina de un camión de noche: parabrisas grande, líneas de la ruta que pasan, tablero y volante
  cabina_camion(op, P, r) {
    let far = R(-800, -500, 2700, 1700, grad([[0, "#141a3a"], [0.65, "#3a3a78"], [1, "#a8607a"]])) + estrellas(r, 60, 800) + luna(820, 360) + Pa("M-800,1060 L-400,860 L-100,980 L260,820 L560,960 L900,840 L1300,990 L1900,880 L1900,1200 L-800,1200Z", "#1b1e40") + quad([[500, 1040], [580, 1040], [1500, 1500], [-420, 1500]], "#2c2c3a") + [0, 1, 2, 3].map((i) => `<g data-a="cruza_ruta" data-v="${i / 4}">${R(-8, -10, 16, 60, "#ffe39a")}</g>`).join("");
    far += [0, 1, 2].map((i) => `<g data-a="corre" data-b="" data-v="${i * 960}" data-c="${-620}">${Li(0, 860, 0, 1100, "#0f1128", 16) + El(0, 840, 70, 90, "#171a3c")}</g>`).join("");
    let main = Pa("M-800,-500 L1900,-500 L1900,2600 L-800,2600Z M20,420 L1060,420 Q1130,420 1150,500 L1210,1130 L-130,1130 L-70,500 Q-50,420 20,420Z", "#4a2f38", `fill-rule="evenodd" ${ol(9)}`) + R(516, 420, 40, 712, "#3a232c", ol(6)) + R(400, 440, 270, 74, "#251820", `rx="24" ${ol(6)}`);
    main += `<g data-a="mece" data-b="translate(300,470)" data-v="2" transform="translate(300,470)">${Li(0, 0, 0, 90, "#e8d49a", 5) + estrella(0, 120, 34, "#ff9ab4", ol(4))}</g>`;
    const fore = "";
    return { far, mid: "", main, fore };
  },
  // pasillo blanco e infinito de una oficina subterránea: puertas iguales a los lados y un tubo de luz sin fin
  pasillo(op, P, r) {
    const n = op.noche, izq = n ? "#8fc3c8" : "#e4f6f3", der = n ? "#6fa9b2" : "#bfe6e3", tec = n ? "#5f97a0" : "#d2efec", fin = 0.13;
    const xi = -560, xd = 1640, yt = -260, yb = 1905, p = (x, y, k) => FUGA(x, y, k);
    let s = quad([p(xi, yt, 1.6), p(xi, yt, fin), p(xi, yb, fin), p(xi, yb, 1.6)], grad([[0, izq], [1, osc(izq, 0.22)]], true)) + quad([p(xd, yt, 1.6), p(xd, yt, fin), p(xd, yb, fin), p(xd, yb, 1.6)], grad([[0, osc(der, 0.22)], [1, der]], true))
      + quad([p(xi, yt, 1.6), p(xd, yt, 1.6), p(xd, yt, fin), p(xi, yt, fin)], grad([[0, tec], [1, osc(tec, 0.25)]])) + quad([p(xi, yb, 1.6), p(xd, yb, 1.6), p(xd, yb, fin), p(xi, yb, fin)], grad([[0, "#4fa79f"], [1, "#8fd6cd"]]))
      + quad([p(xi, yt, fin), p(xd, yt, fin), p(xd, yb, fin), p(xi, yb, fin)], osc(izq, 0.12), ol(4));
    for (const k of [1.35, 0.92, 0.62, 0.42, 0.29, 0.2]) s += quad([p(390, yt, k), p(690, yt, k), p(690, yt, k * 0.8), p(390, yt, k * 0.8)], "#ffffff", ol(3)) + quad([p(420, yb, k), p(660, yb, k), p(660, yb, k * 0.8), p(420, yb, k * 0.8)], "#ffffff", 'opacity=".38"');
    for (const [x, c] of [[xi, "#1f7f80"], [xd, "#176a6c"]]) {
      s += quad([p(x, yb - 90, 1.6), p(x, yb - 90, fin), p(x, yb, fin), p(x, yb, 1.6)], osc(c, 0.25));
      for (const [a, b] of [[0.86, 0.68], [0.54, 0.44], [0.35, 0.29], [0.235, 0.2]]) s += quad([p(x, 300, a), p(x, 300, b), p(x, yb - 6, b), p(x, yb - 6, a)], c, ol(4)) + Ci(...p(x, 1180, b + (a - b) * 0.18), 9 * a + 2, "#e9f6f4");
    }
    for (const k of [1.15, 0.78, 0.5, 0.33]) s += Li(...p(xi, yb, k), ...p(xd, yb, k), "#3b8f88", 3, 'opacity=".5"');
    return { far: "", mid: "", main: s + luz(540, 905, 420, "#ffffff", 0.55), fore: "" };
  },
  // oficina enorme y casi vacía: alfombra verde, cielo bajo con paneles de luz y una isla de 4 escritorios con terminales antiguos
  oficina(op, P, r) {
    const w = op.noche ? "#7fb0b4" : "#e3f1ec", alf = op.noche ? "#1f6a48" : "#2f9a5c";
    let s = R(-800, 420, 2700, 960, grad([[0, mix(w, "#3f938c", 0.72)], [0.55, mix(w, "#5fb0a6", 0.45)], [1, w]])) + R(-800, -500, 2700, 940, mix(w, "#4fa39b", 0.55));
    for (let j = 0; j < 4; j++) for (let i = -3; i < 4; i++) { const y0 = 400 - j * j * 46 - j * 60, y1 = y0 - 34 - j * 26, k0 = 1 + j * 0.42, k1 = k0 + 0.26, cx = (v, k) => 540 + v * 300 * k; s += quad([[cx(i - 0.36, k0), y0], [cx(i + 0.36, k0), y0], [cx(i + 0.36, k1), y1], [cx(i - 0.36, k1), y1]], "#ffffff", ol(3)); }
    s += R(-800, 414, 2700, 14, "#8fbdb4") + R(-800, 1340, 2700, 40, "#1d6b66") + R(-330, 700, 230, 640, "#1f7f80", ol(6)) + Ci(-130, 1040, 12, "#e9f6f4") + R(1180, 700, 230, 640, "#1f7f80", ol(6)) + Ci(1210, 1040, 12, "#e9f6f4");
    s += R(-800, 1376, 2700, 1400, grad([[0, alf], [1, osc(alf, 0.35)]])) + Array.from({ length: 9 }, (_, i) => Li(-800, 1400 + i * i * 14, 1900, 1400 + i * i * 14, osc(alf, 0.2), 3, 'opacity=".7"')).join("") + Array.from({ length: 13 }, (_, i) => Li(540 + (i - 6) * 150, 1378, 540 + (i - 6) * 430, 2300, osc(alf, 0.2), 3, 'opacity=".7"')).join("");
    // isla: tablero blanco, panel divisor verde y dos terminales
    s += El(540, 1420, 640, 40, "#000", 'opacity=".22"') + R(-20, 1210, 1120, 200, "#7dbbb0", ol(6)) + R(-70, 1160, 1220, 58, "#f7fbf9", `rx="16" ${ol(6)}`) + R(-70, 960, 1220, 96, "#2c8f78", `rx="12" ${ol(6)}`) + R(520, 900, 40, 262, "#23786a", ol(5)) + R(-70, 1052, 1220, 110, "#1f6f64");
    for (const x of [90, 990]) s += terminal(x, 1160, 0.62, r);
    return { far: "", mid: "", main: s, fore: "" };
  },
  // sala de juntas cerrada: paneles de madera, alfombra verde y un foco sobre la mesa (el objeto mesa_juntas)
  sala_juntas(op, P, r) {
    const m = "#b8783f", alf = "#2f8f5a";
    let s = R(-800, -500, 2700, 1880, grad([[0, osc(m, 0.42)], [0.55, m], [1, osc(m, 0.12)]]));
    for (let i = 0; i < 16; i++) s += Li(-800 + i * 176, -500, -800 + i * 176, 1360, osc(m, 0.38), 7) + R(-790 + i * 176, -500, 30, 1860, cla(m, 0.18), 'opacity=".4"');
    s += R(-800, 1330, 2700, 46, osc(m, 0.5)) + R(-800, 1372, 2700, 1400, grad([[0, alf], [1, osc(alf, 0.4)]])) + R(890, 640, 300, 700, "#1f7f80", ol(7)) + Ci(926, 1010, 14, "#e9f6f4") + R(950, 700, 180, 120, "#bfe9e6", ol(5));
    s += quad([[180, 170], [900, 170], [1020, 60], [60, 60]], "#fffbe6", ol(5)) + quad([[180, 172], [900, 172], [1240, 1400], [-160, 1400]], "#fff3c4", 'opacity=".2"') + luz(540, 260, 620, "#fff3c4", 0.5);
    return { far: "", mid: "", main: s, fore: "" };
  },
  // sala del castigo: angosta y oscura, un foco ámbar y la disculpa proyectada en un vidrio, línea por línea
  sala_castigo(op, P, r) {
    let s = R(-800, -500, 2700, 1880, grad([[0, "#0c2426"], [1, "#1f5254"]])) + quad([[-800, -500], [60, 300], [60, 1290], [-800, 1900]], "#123638", ol(6)) + quad([[1900, -500], [1020, 300], [1020, 1290], [1900, 1900]], "#0f3032", ol(6)) + quad([[60, 1290], [1020, 1290], [1900, 1900], [1900, 2600], [-800, 2600], [-800, 1900]], grad([[0, "#1c4a48"], [1, "#0c2220"]]), ol(6));
    s += quad([[400, -300], [680, -300], [1060, 1420], [20, 1420]], "#ffc45a", 'opacity=".2"') + luz(540, 330, 520, "#ffc45a", 0.6);
    s += R(110, 640, 860, 500, "#123c42", `rx="10" opacity=".85" ${ol(7)}`) + R(110, 640, 860, 500, "none", 'stroke="#ffcf6a" stroke-width="4" opacity=".7" rx="10"');
    s += '<g opacity=".42">'; for (let i = 0; i < 5; i++) s += `<text x="540" y="${745 + i * 84}" text-anchor="middle" font-size="66" font-weight="900" letter-spacing="3" font-family="Arial Black, Arial, sans-serif" fill="#ffcf6a" data-a="titila" data-v="${(0.9 + i * 0.27).toFixed(2)}">PERDÓN  PERDÓN</text>`; s += "</g>";
    const fore = R(-140, 1400, 1360, 54, "#5a4030", ol(6)) + R(-110, 1454, 1300, 700, "#3e2c22", ol(6));
    return { far: "", mid: "", main: s, fore };
  },
  calle(op, P, r) {
    const n = op.noche, verde = n ? "#1c2a22" : "#4f7a3e";
    const far = cielo(n, P, op.tarde) + (n ? estrellas(r, 60, 500) + luna(900, 300) : sol(880, 340)) + Array.from({ length: 9 }, (_, i) => R(-700 + i * 300, 1080 - r() * 120, 260, 400, n ? "#0c1220" : "#8aa0b8")).join("");
    let mid = ""; for (let i = 0; i < 4; i++) mid += casa(-560 + i * 640, PISO - 140, 470, 330, mix(P.b, ["#6a5a4a", "#4a5a6a", "#6a4a4a", "#55604a"][i], 0.5), n, r, P.acento);
    mid += Array.from({ length: 40 }, (_, i) => R(-760 + i * 66, PISO - 210, 14, 80, n ? "#3a3a40" : "#e8e2d4", ol(3))).join("") + R(-800, PISO - 190, 2700, 12, n ? "#3a3a40" : "#e8e2d4");
    const main = R(-800, PISO - 140, 2700, 140, verde) + R(-800, PISO - 10, 2700, 90, n ? "#4a4c54" : "#9a9a9a", ol(4)) + R(-800, PISO + 80, 2700, 1000, n ? "#1c1e26" : "#4a4a50")
      + Array.from({ length: 12 }, (_, i) => R(-760 + i * 230, PISO + 260, 120, 14, "#d8cf8a")).join("")
      + (op.lluvia ? Array.from({ length: 10 }, (_, i) => R(-700 + i * 260 + r() * 60, PISO + 100, 30, 300 + r() * 200, grad([[0, "#ffcf7a", 0.35], [1, "#ffcf7a", 0]]))).join("") : "");
    const fore = farol(-260, PISO + 120, n ? "#ffd98a" : "#ffffff") + farol(1340, PISO + 120, n ? "#ffd98a" : "#ffffff") + El(-520, PISO + 180, 260, 140, n ? "#14231a" : "#3e6a34", ol(6)) + El(1620, PISO + 180, 260, 150, n ? "#14231a" : "#3e6a34", ol(6));
    return { far, mid, main, fore };
  },
  sala(op, P, r) {
    const n = op.noche, w = mix(P.b, "#8a7a68", 0.5);
    const mid = pared(w) + Array.from({ length: 30 }, (_, i) => R(-780 + i * 90, -500, 30, PISO + 360, osc(w, 0.08), 'opacity=".5"')).join("") + ventana(700, 620, 300, 380, n, P)
      + R(80, 640, 120, 150, "#7d5a3c", ol(5)) + R(240, 700, 100, 120, "#3c5a7d", ol(5)) + lampara(-120, 820, "#ffcf8a");
    const main = pisoMadera("#7a5236") + El(540, PISO + 40, 620, 70, osc(P.acento, 0.5), 'opacity=".5"')
      + R(130, PISO - 380, 820, 220, mix(P.b, "#6a3a2e", 0.5), `rx="40" ${ol(6)}`) + R(110, PISO - 230, 860, 120, osc(mix(P.b, "#6a3a2e", 0.5), 0.15), `rx="30" ${ol(6)}`);
    return { far: "", mid, main, fore: luz(1200, 900, 600, "#ffcf8a", 0.35) };
  },
  comedor(op, P, r) {
    const n = op.noche, w = mix(P.b, "#7a5a48", 0.55);
    const mid = pared(w) + ventana(-250, 600, 280, 360, n, P) + ventana(1060, 600, 280, 360, n, P) + R(380, 560, 320, 230, "#6a4a30", ol(6)) + R(400, 580, 280, 190, mix(P.a, "#c8a060", 0.5));
    const main = pisoMadera("#6a4a30") + lampara(540, 760, "#ffcf8a");
    let mesa = R(-120, 1300, 1320, 46, "#efe6d6", ol(6)) + R(-100, 1340, 1280, 520, "#e8dcc6", ol(6)) + Array.from({ length: 9 }, (_, i) => Li(-60 + i * 150, 1360, -40 + i * 150, 1850, "#cbbda4", 6)).join("");
    mesa += El(540, 1290, 150, 80, "#a8612e", ol(6)) + El(500, 1262, 60, 26, "#d08a4a", 'opacity=".7"') + Li(410, 1300, 360, 1280, "#efe6d6", 14) + Li(670, 1300, 720, 1280, "#efe6d6", 14);
    for (const x of [130, 300, 780, 950]) mesa += El(x, 1302, 70, 20, "#ffffff", ol(5)) + El(x, 1300, 40, 10, "#d06a3a", 'opacity=".7"');
    for (const x of [-20, 1100]) mesa += R(x - 10, 1180, 20, 110, "#f4ecd8", ol(4)) + El(x, 1172, 9, 16, "#ffd06a", anim("llama", "")) + luz(x, 1170, 120, "#ffb84a", 0.8);
    return { far: "", mid, main, fore: mesa };
  },
  dormitorio(op, P, r) {
    const w = mix(P.b, "#4a5068", 0.5);
    const mid = pared(w) + ventana(760, 560, 280, 360, op.noche, P) + R(40, 900, 160, 200, "#5a4030", ol(5)) + lampara(120, 880, "#ffc070");
    return { far: "", mid, main: pisoMadera("#5a4434"), fore: "" };
  },
  comisaria(op, P, r) {
    const w = mix(P.b, "#4a5560", 0.6);
    let mid = pared(w);
    for (const x of [-420, 1180]) { mid += R(x, 500, 320, 420, "#c9d6e2", ol(7)); for (let i = 0; i < 12; i++) mid += R(x, 510 + i * 34, 320, 18, osc(w, 0.2)); mid += Pa(`M${x},${920} L${x - 300},${PISO + 200} L${x + 500},${PISO + 200} L${x + 320},920Z`, grad([[0, "#fff4d8", 0.18], [1, "#fff4d8", 0]])); }
    mid += pizarra(540, P) + R(-760, 1000, 200, 360, "#5a6470", ol(6)) + R(1640, 1000, 200, 360, "#5a6470", ol(6));
    const fore = R(-60, 1320, 1200, 60, "#5a4636", ol(6)) + R(-40, 1370, 1160, 500, "#4a3a2c", ol(6)) + R(60, 1270, 160, 50, "#efeadc", ol(4)) + R(820, 1240, 70, 80, "#e8e2d4", ol(4)) + luz(860, 1220, 200, "#ffd890", 0.6);
    return { far: "", mid, main: R(-800, PISO - 140, 2700, 1400, grad([[0, "#3a3e46"], [1, "#22252c"]])) + Array.from({ length: 4 }, (_, i) => R(-500 + i * 700, -400, 300, 30, "#f4f4ee", 'opacity=".9"') + luz(-350 + i * 700, -380, 300, "#f4f4ee", 0.4)).join(""), fore };
  },
  interrogatorio(op, P, r) {
    const mid = pared("#3a3a3e") + R(-300, 600, 1680, 420, grad([[0, "#1a2028"], [1, "#2a323c"]]), ol(8)) + Pa("M-200,640 L100,1000", "none", `stroke="#fff" stroke-width="16" opacity=".08"`) + lampara(540, 820, "#fff0c8");
    const fore = R(-40, 1330, 1160, 50, "#4a4a50", ol(6)) + R(0, 1380, 60, 400, "#3a3a40", ol(5)) + R(1020, 1380, 60, 400, "#3a3a40", ol(5)) + R(440, 1290, 200, 40, "#d8d2c4", ol(4));
    return { far: "", mid, main: R(-800, PISO - 140, 2700, 1400, "#24242a"), fore };
  },
  sotano(op, P, r) {
    let mid = pared("#4a3c34");
    for (let j = 0; j < 22; j++) for (let i = 0; i < 26; i++) mid += R(-800 + i * 110 + (j % 2) * 55, -480 + j * 82, 104, 76, mix("#5a463a", "#3a2c26", r()), 'opacity=".9"');
    for (let k = 0; k < 3; k++) mid += Li(-800, 420 + k * 46, 1900, 420 + k * 46, "#6a5a4a", 22) + Li(-800, 420 + k * 46, 1900, 420 + k * 46, "#8a7a6a", 6, 'opacity=".5"');
    for (let k = 0; k < 3; k++) mid += R(1180, 820 + k * 170, 420, 18, "#5a4030", ol(4)) + Array.from({ length: 4 }, (_, i) => R(1210 + i * 100, 740 + k * 170, 60, 80, ["#6a7a5a", "#8a6a4a", "#5a6a7a", "#7a5a5a"][i], `rx="8" ${ol(4)} opacity=".9"`)).join("");
    for (let k = 0; k < 7; k++) mid += R(-760 + k * 70, PISO - 160 - k * 110, 300 - k * 10, 30, "#5a4030", ol(4));
    const main = R(-800, PISO - 140, 2700, 1400, grad([[0, "#3a3028"], [1, "#1a1612"]])) + Li(540, -500, 540, 520, "#111", 4) + Ci(540, 545, 22, "#fff1c4", ol(4)) + luz(540, 560, 700, "#ffd890", 0.8, `data-a="parp" data-b=""`);
    return { far: "", mid, main, fore: "" };
  },
  bosque(op, P, r) {
    const n = op.noche;
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 80, 600) + luna(780, 320) : op.tarde ? sol(780, 420, "#ffb070") : sol(780, 300));
    const capas = [[1100, 0.85, "#0e1a22"], [1250, 0.65, "#112018"], [1380, 0.45, "#14281c"]];
    let mid = "";
    capas.forEach(([y, k, c], j) => { let s = ""; for (let i = 0; i < 16; i++) s += pino(-760 + i * 175 + r() * 80, y + 60, 420 + r() * 300 + j * 60, mix(n ? mix(c, P.a, 0.3) : mix(c, "#2f6a3a", 0.6), "#e4ecf4", op.nieve ? 0.38 : 0)); (j === 0 ? (far += s) : (mid += s)); mid += R(-800, y - 120, 2700, 160, grad([[0, "#c8d8e8", 0], [0.5, "#c8d8e8", 0.12 * k], [1, "#c8d8e8", 0]]), `data-a="niebla" data-b="" data-v="${12 + j * 10}"`); });
    const main = R(-800, PISO - 140, 2700, 1400, grad(op.nieve ? [[0, n ? "#9aa8bc" : "#eef3fa"], [1, n ? "#4a5668" : "#a8b8cc"]] : [[0, n ? "#16221a" : "#3a5a30"], [1, "#0a100c"]])) + Pa("M300,-200 L100,1500 L520,1500 L460,-200Z", grad([[0, "#dfe8ff", 0.12], [1, "#dfe8ff", 0]]));
    const fore = R(-620, -500, 150, 2400, "#0a0f0b", ol(6)) + R(1560, -500, 170, 2400, "#0a0f0b", ol(6)) + El(-200, PISO + 220, 300, 120, "#0d1a10") + El(1300, PISO + 230, 320, 130, "#0d1a10");
    return { far, mid, main, fore };
  },
  selva(op, P, r) {
    const n = op.noche;
    const far = cielo(n, P, op.tarde) + (n ? estrellas(r, 40, 500) + luna(800, 300) : sol(800, 300, "#ffd08a"));
    let mid = "";
    for (let i = 0; i < 16; i++) {
      const x = -800 + i * 120 + r() * 50, y = PISO - 460 - r() * 260, col = mix(n ? "#0c2a1c" : "#2a7a3a", "#06140c", r() * 0.5);
      mid += Pa(`M${x},${y} Q${x + 110},${y - 150} ${x + 240},${y} Q${x + 110},${y + 70} ${x},${y}Z`, col, ol(4));
    }
    for (let i = 0; i < 7; i++) { const x = -720 + i * 240 + r() * 60; mid += R(x, PISO - 900, 46, 1100, mix("#4a3424", "#140c08", 0.25 + r() * 0.4), ol(5)); }
    const main = R(-800, PISO - 140, 2700, 1400, grad(n ? [[0, "#123620"], [1, "#050c08"]] : [[0, "#2f7a3e"], [1, "#0f3018"]])) + Li(300, -500, 380, PISO - 300, "#1a4a22", 10) + Li(900, -500, 820, PISO - 300, "#1a4a22", 10);
    const fore = El(-600, PISO + 80, 260, 110, n ? "#0a1e12" : "#153a22", ol(6)) + El(1600, PISO + 90, 300, 120, n ? "#0a1e12" : "#153a22", ol(6));
    return { far, mid, main, fore };
  },
  carretera(op, P, r) {
    const n = op.noche, hz = 1150;
    const far = cielo(n, P, !n) + (n ? estrellas(r, 70, 900) + luna(300, 360) : sol(540, hz - 60, "#ffb070"))
      + Pa(`M-800,${hz} L-500,${hz - 180} L-300,${hz - 140} L-100,${hz - 260} L200,${hz - 150} L500,${hz - 220} L800,${hz - 120} L1100,${hz - 280} L1400,${hz - 160} L1900,${hz - 200} L1900,${hz}Z`, n ? "#0f1422" : "#8a4a3a");
    const main = R(-800, hz, 2700, 1400, n ? "#1a1a20" : "#c89a6a") + Pa(`M520,${hz} L560,${hz} L1500,2400 L-420,2400Z`, n ? "#24242c" : "#4a4a50", ol(5))
      + Array.from({ length: 8 }, (_, i) => R(536, hz + 20 + i * 140, 8 + i * 4, 60 + i * 10, "#e8d890", anim("carril", "", `data-v="${i}"`))).join("");
    return { far, mid: "", main, fore: "" };
  },
  ciudad(op, P, r) {
    let far = cielo(true, P) + estrellas(r, 50, 400), mid = "";
    for (let i = 0; i < 18; i++) { const w = 120 + r() * 140, h = 400 + r() * 700, x = -800 + i * 150; far += R(x, 1300 - h, w, h + 200, "#0c111c"); }
    for (let i = 0; i < 10; i++) { const w = 200 + r() * 160, h = 500 + r() * 600, x = -760 + i * 270; mid += R(x, 1400 - h, w, h + 300, "#141a28", ol(5)) + ventanas(x + 20, 1440 - h, Math.floor(w / 50), Math.floor(h / 70), 26, 34, 50, 70, r, 0.45, r() < 0.3 ? P.acento : "#ffd28a"); }
    const main = R(-800, PISO - 120, 2700, 1400, "#1e2230") + R(-800, PISO - 170, 2700, 22, "#3a4050") + Array.from({ length: 30 }, (_, i) => R(-780 + i * 90, PISO - 280, 10, 120, "#3a4050")).join("") + R(-800, PISO - 290, 2700, 14, "#3a4050");
    return { far, mid, main, fore: "" };
  },
  hospital(op, P, r) {
    // de noche, el laboratorio toma la luz celeste de sus equipos (paredes y piso turquesa)
    const lab = op.noche ? ["#62b4c6", "#3e94a8", "#3a8698", "#8ad0da", "#3e7c8c"] : ["#b8ccc8", "#8fb8b4", "#7aa49f", "#c8d4d2", "#8a9a98"];
    const mid = pared(lab[0]) + ventana(760, 560, 320, 380, op.noche, P) + R(-300, 700, 300, 260, "#10181c", ol(6)) + Pa("M-280,840 L-220,840 L-200,780 L-170,900 L-140,840 L-20,840", "none", `stroke="#3dff9a" stroke-width="6" ${anim("monitor", "")}`)
      + R(-760, 400, 300, 1100, lab[1], ol(6)) + Array.from({ length: 6 }, (_, i) => Li(-720 + i * 48, 420, -720 + i * 48, 1480, lab[2], 6)).join("");
    return { far: "", mid, main: R(-800, PISO - 140, 2700, 1400, grad([[0, lab[3]], [1, lab[4]]])) + lampara(540, 600, "#eafaff"), fore: "" };
  },
  nave(op, P, r) {
    const ac = P.acento;
    let mid = R(-800, -500, 2700, PISO + 400, grad([[0, "#22324e"], [1, "#3a4a66"]]));
    for (let i = 0; i < 8; i++) { const x = -760 + i * 340; mid += R(x, 300, 300, 1060, "#34445e", ol(6)) + R(x + 20, 320, 260, 8, ac) + luz(x + 150, 324, 200, ac, 0.5) + R(x + 40, 900, 220, 120, "#0e1420", ol(4)) + Ci(x + 80, 960, 10, i % 2 ? ac : "#ff5a5a", anim("blink", "", `data-v="${i}"`)); }
    mid += Ci(540, 640, 220, "#04060c", ol(14)) + estrellas(r, 0) + Ci(600, 600, 70, mix(P.b, ac, 0.4)) + Ci(540, 640, 220, "none", `stroke="${ac}" stroke-width="6" opacity=".7"`);
    let main = R(-800, PISO - 140, 2700, 1400, "#283650"); for (let i = 0; i < 14; i++) main += Li(540 + (i - 7) * 40, PISO - 140, 540 + (i - 7) * 260, 2400, ac, 3, 'opacity=".35"'); for (let j = 0; j < 6; j++) main += Li(-800, PISO - 100 + j * j * 40, 1900, PISO - 100 + j * j * 40, ac, 3, 'opacity=".3"');
    return { far: "", mid, main, fore: "" };
  },
  espacio(op, P, r) {
    const far = R(-800, -500, 2700, 2600, grad([[0, mix(P.a, "#14205a", 0.5)], [0.6, mix(P.b, "#3a1e6a", 0.55)], [1, "#5a2a6a"]])) + estrellas(r, 220, 2000) + luz(200, 600, 700, P.acento, 0.35) + luz(900, 1300, 600, P.b, 0.4)
      + Ci(-100, 1500, 520, mix(P.b, "#4a6a9a", 0.4), ol(8)) + El(-100, 1500, 820, 140, "none", `stroke="${P.acento}" stroke-width="18" opacity=".6"`);
    return { far, mid: "", main: "", fore: "" };
  },
  playa(op, P, r) {
    const n = op.noche, hz = 1100;
    const far = cielo(n, P, op.tarde) + (n ? luna(800, 320) : sol(760, hz - 120, "#fff0b0"));
    const mid = R(-800, hz, 2700, 300, grad([[0, n ? "#0c1a30" : "#2a8ab0"], [1, n ? "#1a2a40" : "#5ab8c8"]])) + Array.from({ length: 6 }, (_, i) => Li(-800, hz + 40 + i * 45, 1900, hz + 40 + i * 45, "#ffffff", 5, `opacity=".35" ${anim("ola", "", `data-v="${i}"`)}`)).join("");
    const main = R(-800, hz + 280, 2700, 1400, grad([[0, "#e8cf9a"], [1, "#c8a870"]]));
    const palma = (x, s) => R(x - 16, PISO - 700 * s, 32, 760 * s, "#7a5a3a", ol(5)) + Array.from({ length: 6 }, (_, i) => Pa(`M${x},${PISO - 700 * s} q${Math.cos(i) * 200},-80 ${Math.cos(i * 1.05) * 300},60 q${-Math.cos(i) * 100},-30 ${-Math.cos(i * 1.05) * 300},-60Z`, "#2f7a3a", ol(5))).join("");
    return { far, mid, main, fore: palma(-380, 1.2) + palma(1450, 1.1) };
  },
  aula(op, P, r) {
    const mid = pared(mix(P.b, "#c8b890", 0.5)) + R(140, 520, 800, 400, "#22402e", ol(10)) + Pa("M220,620 q80,-40 160,0 t160,0", "none", `stroke="#e8e8e0" stroke-width="5"`) + ventana(-500, 560, 300, 380, op.noche, P) + reloj(1240, 600);
    const fore = [-200, 540, 1280].map((x) => R(x - 160, 1360, 320, 40, "#a07a4a", ol(5)) + R(x - 140, 1400, 280, 300, "#8a6a40", ol(5))).join("");
    return { far: "", mid, main: pisoMadera("#8a6a48"), fore };
  },
  bar(op, P, r) {
    const mid = pared("#3a2420") + Array.from({ length: 3 }, (_, k) => R(-300, 600 + k * 180, 1700, 16, "#5a3a28") + Array.from({ length: 14 }, (_, i) => R(-260 + i * 120, 520 + k * 180, 34, 80, ["#3a7a4a", "#8a5a2a", "#6a2a3a", "#c8a050"][i % 4], `rx="8" ${ol(3)}`)).join("")).join("") + luz(540, 500, 700, P.acento, 0.35);
    const fore = R(-200, 1320, 1500, 60, "#5a3420", ol(6)) + R(-180, 1380, 1460, 500, "#3a2216", ol(6)) + R(300, 1250, 50, 70, "#d8b060", `opacity=".8" ${ol(4)}`);
    return { far: "", mid, main: pisoMadera("#3a2a20"), fore };
  },
  cuadrilatero(op, P, r) {
    // ring de boxeo: focos sobre la lona, cuerdas rojas, blancas y azules, y público en sombra alrededor
    const n = op.noche;
    let far = R(-800, -500, 2700, 2300, grad(n ? [[0, "#120c22"], [1, "#2a1a3a"]] : [[0, "#2a3656"], [1, "#56647e"]]));
    far += Pa("M540,-420 L170,1050 L330,1050Z", "#fff6d0", 'opacity=".16"') + Pa("M540,-420 L700,1050 L910,1050Z", "#fff6d0", 'opacity=".16"');
    let mid = "";
    for (let i = 0; i < 34; i++) mid += Ci(-780 + i * 80 + r() * 18, 1020 + (i % 3) * 14 + r() * 10, 40 + r() * 8, n ? "#0c0a14" : "#2a2c3e", "");
    mid += R(-800, 1085, 2700, 56, "#1a1a26") + R(-220, 680, 36, 430, "#3a3a46", ol(5)) + R(1244, 680, 36, 430, "#3a3a46", ol(5));
    [[740, "#e6302a"], [810, "#ffffff"], [880, "#2a6ae6"]].forEach(([y, c]) => { mid += Li(-220, y, 1280, y, c, 12); });
    const main = R(-800, PISO - 120, 2700, 620, grad([[0, n ? "#e6dcc6" : "#f2ead8"], [1, n ? "#b8a890" : "#d8ccb0"]])) + R(-800, PISO - 120, 2700, 16, "#c8102e");
    const fore = R(-800, 1380, 2700, 200, "#2a2a34", ol(6)) + Li(-220, 1210, 1280, 1210, "#e6302a", 16);
    return { far, mid, main, fore };
  },
  aeropuerto(op, P, r) {
    // terminal: ventanal con aviones en la pista, pantalla de vuelos, filas de asientos y maletas
    const n = op.noche, w = mix(P.b, "#5a6470", 0.55);
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 40, 500) + luna(880, 300) : sol(860, 320));
    far += R(-800, 1080, 2700, 400, n ? "#14161c" : "#7a7f88") + avionLado(250, 1060, 0.75, n ? "#9aa2ac" : "#eef1f4", P) + avionLado(1400, 1000, 0.45, n ? "#8a929c" : "#dfe4ea", P)
      + Array.from({ length: 10 }, (_, i) => R(-700 + i * 260, 1180, 120, 10, "#e8d890", 'opacity=".7"')).join("");
    let mid = R(-800, -500, 2700, 820, osc(w, 0.3)) + R(-800, 1230, 2700, 400, osc(w, 0.2));
    for (let i = 0; i < 9; i++) mid += R(-800 + i * 300, 300, 24, 960, osc(w, 0.45), ol(4));
    mid += R(-800, 290, 2700, 26, osc(w, 0.5)) + R(-800, 1220, 2700, 24, osc(w, 0.5));
    mid += R(160, 330, 760, 190, "#0e1218", ol(7)) + Array.from({ length: 4 }, (_, i) => R(190, 352 + i * 40, 200, 24, "#ffb43a", 'opacity=".9"') + R(420, 352 + i * 40, 300, 24, "#8ad0ff", 'opacity=".55"') + R(750, 352 + i * 40, 140, 24, i === 1 ? "#ff5a4a" : "#6aff9a", 'opacity=".8"')).join("");
    let main = R(-800, PISO - 140, 2700, 1400, grad([[0, mix(w, "#c8ccd2", 0.5)], [1, osc(w, 0.4)]]));
    for (let i = 0; i < 10; i++) main += Li(-800 + i * 300, PISO - 140, -1400 + i * 420, 2400, osc(w, 0.2), 4, 'opacity=".5"');
    const fila = (x0) => Array.from({ length: 4 }, (_, i) => R(x0 + i * 110, PISO - 250, 96, 90, mix(P.b, "#3a5a8a", 0.4), `rx="14" ${ol(5)}`) + R(x0 + i * 110, PISO - 170, 96, 34, osc(mix(P.b, "#3a5a8a", 0.4), 0.2), ol(4))).join("") + Li(x0 + 10, PISO - 136, x0 + 10, PISO - 60, OL, 8) + Li(x0 + 420, PISO - 136, x0 + 420, PISO - 60, OL, 8);
    const fore = fila(-780) + fila(1390) + R(-330, PISO - 40, 120, 150, "#8a3a2a", `rx="16" ${ol(5)}`) + Li(-270, PISO - 40, -270, PISO - 110, OL, 6) + R(1240, PISO - 20, 140, 120, "#2a4a6a", `rx="16" ${ol(5)}`);
    return { far, mid, main, fore };
  },
  avion(op, P, r) {
    // cabina por dentro: ventanillas ovaladas, compartimentos arriba, filas de asientos y pasillo
    const n = op.noche, w = "#d8d4cc";
    let mid = R(-800, -500, 2700, PISO + 400, grad([[0, osc(w, 0.25)], [1, osc(w, 0.05)]]));
    mid += R(-800, 300, 2700, 170, cla(w, 0.2), ol(6)) + Array.from({ length: 12 }, (_, i) => Li(-800 + i * 240, 300, -800 + i * 240, 470, OL, 4, 'opacity=".5"')).join("");
    for (let i = 0; i < 10; i++) { const x = -720 + i * 270; mid += El(x, 760, 62, 90, n ? "#0a1222" : "#9ac8ee", ol(7)) + (n ? Ci(x + 20, 730, 6, "#fff", 'opacity=".8"') : El(x - 14, 730, 18, 26, "#ffffff", 'opacity=".55"')) + El(x, 760, 76, 104, "none", `stroke="${osc(w, 0.25)}" stroke-width="10"`); }
    for (let i = 0; i < 6; i++) mid += luz(-600 + i * 420, 500, 160, "#fff4d8", 0.5);
    let main = R(-800, PISO - 140, 2700, 1400, osc(w, 0.55)) + Pa(`M440,${PISO - 140} L640,${PISO - 140} L900,2400 L180,2400Z`, mix(P.b, "#5a2a3a", 0.5), ol(4));
    for (let i = 0; i < 8; i++) main += Ci(540 + (i % 2 ? 90 : -90), PISO - 100 + i * 120, 6, P.acento, 'opacity=".8"');
    const asiento = (x, s) => G(`translate(${x},${PISO - 60}) scale(${s})`, R(-80, -330, 160, 260, mix(P.b, "#2a4a7a", 0.5), `rx="30" ${ol(6)}`) + R(-70, -330, 140, 50, "#e8e4dc", `rx="12" ${ol(4)}`) + R(-90, -90, 180, 70, osc(mix(P.b, "#2a4a7a", 0.5), 0.2), `rx="16" ${ol(5)}`));
    const fore = [-560, -380, 1460, 1640].map((x) => asiento(x, 1.25)).join("");
    return { far: "", mid: mid + [-200, 0, 1080, 1280].map((x) => asiento(x, 0.8)).join(""), main, fore };
  },
  templo(op, P, r) {
    // templo de montaña: muros de piedra, columnas rojas, techo curvo, faroles y montañas al fondo
    const n = op.noche;
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 70, 600) + luna(820, 300) : sol(820, 320, "#fff0c0"));
    far += Pa("M-800,1100 L-500,620 L-280,900 L0,520 L300,880 L560,600 L860,950 L1200,560 L1900,1100Z", n ? "#1a2030" : "#8a9ab8") + Pa("M-500,620 L-440,720 L-560,720Z M0,520 L70,640 L-70,640Z M1200,560 L1270,680 L1130,680Z", "#f4f6fa", 'opacity=".85"');
    let mid = R(-800, 820, 2700, 600, mix(P.b, "#8a7a64", 0.5), ol(6));
    for (let j = 0; j < 6; j++) for (let i = 0; i < 18; i++) mid += R(-800 + i * 160 + (j % 2) * 80, 830 + j * 100, 150, 90, mix("#9a8a72", "#7a6a56", r()), 'opacity=".55"');
    mid += Pa("M-200,760 Q540,600 1280,760 L1180,820 L-100,820Z", "#8a2a22", ol(7)) + Pa("M-60,640 Q540,500 1140,640 L1060,700 L20,700Z", "#a8322a", ol(6));
    for (const x of [-100, 260, 820, 1180]) mid += R(x - 30, 820, 60, 560, "#b0302a", ol(6)) + R(x - 46, 812, 92, 30, "#e8c040", ol(4));
    mid += R(400, 1000, 280, 380, "#2a1a14", ol(6)) + luz(540, 1180, 260, "#ffcf7a", 0.6) + Pa("M400,1000 Q540,930 680,1000Z", "#e8c040", ol(4));
    const main = R(-800, PISO - 140, 2700, 1400, grad([[0, "#8a7a64"], [1, "#4a3e32"]])) + Array.from({ length: 9 }, (_, i) => Li(-800, PISO - 100 + i * i * 22, 1900, PISO - 100 + i * i * 22, "#5a4a3a", 4, 'opacity=".5"')).join("");
    const farolT = (x) => Li(x, PISO - 420, x, PISO - 80, OL, 10) + R(x - 40, PISO - 520, 80, 100, "#c8402a", `rx="30" ${ol(5)}`) + luz(x, PISO - 470, 180, "#ffb86a", 0.8, `data-a="parp" data-b=""`);
    return { far, mid, main, fore: farolT(-420) + farolT(1500) };
  },
  base(op, P, r) {
    // base militar: hangar, cerca con alambre, torre de vigilancia, cajas y bolsas de arena
    const n = op.noche;
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 60, 600) + luna(860, 300) : sol(860, 320));
    far += Pa("M-800,1180 L-300,1020 L200,1120 L700,980 L1200,1100 L1900,1000 L1900,1300 L-800,1300Z", n ? "#141a16" : "#6a7a5a");
    let mid = Pa("M-560,1360 L-560,900 Q-160,700 240,900 L240,1360Z", "#4a5446", ol(7)) + Array.from({ length: 8 }, (_, i) => Li(-520 + i * 100, 860 - Math.sin(i / 7 * Math.PI) * 140, -520 + i * 100, 1360, OL, 4, 'opacity=".4"')).join("")
      + R(-380, 1080, 440, 280, "#1a1e1a", ol(5)) + luz(-160, 1220, 200, "#ffe6a8", 0.4);
    mid += R(1180, 640, 30, 740, "#3a3e36", ol(4)) + R(1420, 640, 30, 740, "#3a3e36", ol(4)) + R(1140, 560, 350, 120, "#4a5446", ol(6)) + Pa("M1120,560 L1315,470 L1510,560Z", "#3a4236", ol(6)) + luz(1315, 600, 260, "#fff4c0", n ? 0.8 : 0.3);
    for (let i = 0; i < 4; i++) mid += Li(1195, 760 + i * 160, 1435, 840 + i * 160, "#3a3e36", 6);
    let main = R(-800, PISO - 140, 2700, 1400, grad([[0, n ? "#3a3a30" : "#9a8a64"], [1, "#2a2a22"]]));
    for (let i = 0; i < 30; i++) main += R(-800 + i * 90, PISO - 360, 8, 230, "#5a5a54");
    for (let k = 0; k < 3; k++) main += Pa(Array.from({ length: 60 }, (_, i) => `${i ? "L" : "M"}${-800 + i * 46},${PISO - 340 + k * 60 + (i % 2 ? 10 : -10)}`).join(" "), "none", `stroke="#6a6a64" stroke-width="4"`);
    const saco = (x, y) => El(x, y, 70, 34, "#b8a478", ol(5));
    const fore = [[-560, PISO + 120], [-430, PISO + 120], [-500, PISO + 70], [1440, PISO + 130], [1570, PISO + 130], [1500, PISO + 80]].map(([x, y]) => saco(x, y)).join("")
      + R(-300, PISO - 20, 180, 140, "#5a6a40", ol(5)) + Li(-300, PISO + 50, -120, PISO + 50, OL, 4);
    return { far, mid, main, fore };
  },
  desierto(op, P, r) {
    // dunas por capas, sol o luna grande, cactus y rocas
    const n = op.noche, hz = 1150;
    const far = cielo(n, P, op.tarde || !n) + (n ? estrellas(r, 120, 900) + luna(760, 380) : sol(760, hz - 160, "#ffd080"));
    const duna = (y, a, c) => Pa(`M-800,${y} Q-400,${y - a} 0,${y} T800,${y} T1600,${y} T2400,${y} L2400,2400 L-800,2400Z`, c, ol(5));
    const mid = duna(hz, 120, n ? "#7a6a90" : "#d8a868") + duna(hz + 140, 90, n ? "#9a86a8" : "#e8b878");
    const cactus = (x, y, s) => G(`translate(${x},${y}) scale(${s})`, R(-30, -320, 60, 320, "#3a7a4a", `rx="28" ${ol(6)}`) + R(-110, -230, 40, 120, "#3a7a4a", `rx="20" ${ol(5)}`) + R(-110, -130, 100, 36, "#3a7a4a", `rx="18" ${ol(5)}`) + R(70, -270, 40, 110, "#3a7a4a", `rx="20" ${ol(5)}`) + R(10, -180, 100, 36, "#3a7a4a", `rx="18" ${ol(5)}`));
    const main = R(-800, PISO - 140, 2700, 1400, grad([[0, n ? "#b49cb8" : "#f0c888"], [1, n ? "#6a5470" : "#c89058"]])) + Array.from({ length: 8 }, (_, i) => Pa(`M${-700 + i * 330},${PISO + 60 + (i % 3) * 90} q80,-20 160,0`, "none", `stroke="${OL}" stroke-width="4" opacity=".3"`)).join("");
    const fore = cactus(-420, PISO + 160, 1.3) + cactus(1500, PISO + 120, 1.1) + El(1240, PISO + 200, 140, 60, "#8a6a4a", ol(5)) + El(-140, PISO + 230, 110, 50, "#7a5a3a", ol(5));
    return { far, mid, main, fore };
  },
  muralla(op, P, r) {
    // muro gigante de bloques con portón, torres con focos y alambre arriba
    const n = op.noche, piedra = n ? "#4a4a50" : "#9a968c";
    const far = cielo(n, P, op.tarde) + (n ? estrellas(r, 50, 400) + luna(900, 280) : sol(900, 300));
    let mid = R(-800, 420, 2700, 1100, piedra, ol(8));
    for (let j = 0; j < 11; j++) for (let i = 0; i < 15; i++) mid += R(-800 + i * 190 + (j % 2) * 95, 430 + j * 98, 184, 92, osc(piedra, 0.08 + r() * 0.12), 'opacity=".9"');
    mid += Array.from({ length: 28 }, (_, i) => R(-800 + i * 100, 360, 60, 70, piedra, ol(5))).join("") + Pa(Array.from({ length: 70 }, (_, i) => `${i ? "L" : "M"}${-800 + i * 40},${350 + (i % 2 ? 14 : -14)}`).join(" "), "none", `stroke="#6a6a64" stroke-width="4"`);
    mid += R(300, 860, 480, 660, "#2a2622", ol(8)) + Array.from({ length: 6 }, (_, i) => Li(340 + i * 80, 880, 340 + i * 80, 1520, "#5a564e", 12)).join("") + R(300, 1100, 480, 24, "#5a564e");
    for (const x of [-420, 1500]) mid += R(x - 110, 160, 220, 1360, osc(piedra, 0.15), ol(7)) + R(x - 130, 120, 260, 70, osc(piedra, 0.3), ol(6)) + luz(x, 200, 300, "#fff4c0", n ? 0.9 : 0.4) + Pa(`M${x},210 L${x + 420},1400 L${x + 120},1400Z`, grad([[0, "#fff4c0", n ? 0.3 : 0.1], [1, "#fff4c0", 0]]));
    const main = R(-800, PISO - 140, 2700, 1400, grad([[0, n ? "#2a2a2e" : "#7a7462"], [1, "#1a1a1c"]]));
    return { far, mid, main, fore: "" };
  },
  cafe(op, P, r) {
    // cafetería de carretera: ventanal grande con la calle de día, bancas rojas, mostrador con taburetes y, al frente, la mesa con dos tazas humeantes
    const n = op.noche, w = n ? "#5a4038" : "#d8b48a";
    let mid = R(-800, -500, 2700, PISO + 400, grad([[0, osc(w, 0.25)], [1, w]]));
    mid += R(-700, 330, 2400, 640, n ? grad([[0, "#0b1530"], [1, P.a]]) : grad([[0, "#8fc4ee"], [1, "#eaf4ff"]]), ol(8));
    mid += Array.from({ length: 7 }, (_, i) => R(-660 + i * 350, 620 - (i % 3) * 90, 300, 380, n ? "#14182a" : "#a8b4c4", ol(4)) + ventanas(-630 + i * 350, 660 - (i % 3) * 90, 3, 3, 50, 50, 90, 90, r, n ? 0.7 : 0.25, "#ffe6a8")).join("");
    mid += R(-800, 940, 2700, 40, "#c0302a", ol(5)) + Array.from({ length: 7 }, (_, i) => Li(-700 + i * 400, 330, -700 + i * 400, 970, OL, 10)).join("");
    for (let i = 0; i < 5; i++) mid += lampara(-500 + i * 520, 230, "#ffe0a0");
    mid += R(-800, 1120, 2700, 240, "#9a3a2a", `rx="30" ${ol(6)}`) + R(-800, 1120, 2700, 40, cla("#9a3a2a", 0.2));
    const main = R(-800, PISO - 140, 2700, 1400, "#e8e2d4") + Array.from({ length: 30 }, (_, i) => Array.from({ length: 8 }, (_, j) => (i + j) % 2 ? R(-800 + i * 100, PISO - 140 + j * 100, 100, 100, "#2a2a30") : "").join("")).join("");
    const taza = (x) => R(x - 40, PISO - 250, 80, 70, "#f4f0e8", `rx="12" ${ol(5)}`) + Pa(`M${x + 40},${PISO - 236} q34,6 0,40`, "none", `stroke="${OL}" stroke-width="7"`) + El(x, PISO - 182, 66, 14, "#f4f0e8", ol(4)) + El(x, PISO - 248, 32, 8, "#4a2a18")
      + [0, 1].map((k) => Pa(`M${x - 12 + k * 22},${PISO - 270} q-14,-34 0,-60 q14,-26 0,-56`, "none", `stroke="#ffffff" stroke-width="6" opacity=".55" stroke-linecap="round" data-a="mece" data-b="" data-v="${k}"`)).join("");
    const fore = R(240, PISO - 180, 600, 50, "#7a4a2a", `rx="14" ${ol(7)}`) + R(250, PISO - 180, 580, 14, cla("#7a4a2a", 0.25)) + R(510, PISO - 130, 60, 500, "#3a2a20", ol(5)) + taza(410) + taza(670);
    return { far: "", mid, main, fore };
  },
  bano(op, P, r) {
    // baño industrial en ruinas: azulejos blancos sucios con manchas verdosas, tubos oxidados en las paredes, bañera a la izquierda, inodoro a la derecha, espejo y un tubo fluorescente que parpadea
    let mid = pared("#a8c46a");
    for (let j = 0; j < 24; j++) for (let i = 0; i < 30; i++) mid += R(-800 + i * 92, -480 + j * 86, 88, 82, mix("#e4f0a4", "#8ab45a", r() * 0.6), 'opacity=".95"');
    for (let k = 0; k < 9; k++) mid += El(-700 + k * 300 + r() * 120, 300 + r() * 900, 60 + r() * 90, 120 + r() * 160, "#4a6a1a", 'opacity=".25"');
    for (const y of [380, 470]) mid += Li(-800, y, 1900, y, "#9a5a2a", 26) + Li(-800, y - 6, 1900, y - 6, "#a88a5a", 6, 'opacity=".6"');
    for (const x of [-120, 1200]) mid += Li(x, 380, x, PISO - 60, "#6a5440", 30) + Li(x - 6, 380, x - 6, PISO - 60, "#a88a5a", 6, 'opacity=".55"') + R(x - 34, PISO - 140, 68, 40, "#5a4434", ol(4));
    mid += R(380, 620, 320, 380, "#8a9aa0", ol(7)) + R(400, 640, 280, 340, "#c8d8dc", 'opacity=".55"') + Li(420, 700, 520, 660, "#fff", 8, 'opacity=".5"') + Li(470, 960, 660, 700, "#6a7a80", 4);
    mid += R(380, 120, 320, 30, "#e8f4ff", `${ol(4)} data-a="parp" data-b=""`) + luz(540, 160, 900, "#e8fff0", 0.55, 'data-a="parp" data-b=""');
    const main = R(-800, PISO - 140, 2700, 1400, grad([[0, "#8aa050"], [1, "#3a4a1c"]])) + Array.from({ length: 10 }, (_, i) => Li(-800 + i * 300, PISO - 140, -1000 + i * 380, PISO + 900, "#5a5c4a", 4, 'opacity=".5"')).join("")
      + El(540, PISO + 160, 90, 30, "#2a2a24", ol(4)) + Ci(540, PISO + 160, 10, "#111")
      + R(-700, PISO - 330, 560, 230, "#e8e4d8", `rx="40" ${ol(8)}`) + R(-680, PISO - 320, 520, 40, "#9aa088", 'rx="16"') + R(-660, PISO - 110, 40, 70, "#c8c2b0", ol(4)) + R(-220, PISO - 110, 40, 70, "#c8c2b0", ol(4))
      + R(1300, PISO - 420, 170, 220, "#ece8dc", `rx="14" ${ol(6)}`) + R(1290, PISO - 440, 190, 30, "#d8d2c4", ol(5)) + El(1340, PISO - 170, 150, 60, "#ece8dc", ol(6)) + R(1300, PISO - 150, 90, 120, "#ece8dc", ol(5));
    return { far: "", mid, main, fore: "" };
  },
  banco(op, P, r) {
    // banco del centro de día: fachada de piedra con columnas, frontón, escalinata y puertas de vidrio; torres de oficinas detrás
    const n = op.noche, piedra = n ? "#8a8478" : "#e4dccc";
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 40, 400) : sol(900, 280));
    far += Array.from({ length: 8 }, (_, i) => R(-760 + i * 340, 260 + (i % 3) * 120, 280, 1200, n ? "#141a28" : "#8aa0b8", ol(5)) + ventanas(-730 + i * 340, 300 + (i % 3) * 120, 4, 9, 40, 60, 62, 110, r, n ? 0.6 : 0.15, "#ffe6a8")).join("");
    let mid = R(-520, 600, 2120, 820, piedra, ol(8)) + Pa("M-580,610 L540,330 L1660,610Z", cla(piedra, 0.1), ol(8)) + Pa("M-360,580 L540,380 L1440,580Z", osc(piedra, 0.08), ol(4));
    mid += `<text data-layout-ignore x="540" y="572" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="64" letter-spacing="10" fill="${osc(piedra, 0.55)}">BANCO</text>`;
    for (const x of [-380, -120, 140, 940, 1200, 1460]) mid += R(x - 50, 640, 100, 700, cla(piedra, 0.15), ol(6)) + R(x - 66, 620, 132, 34, osc(piedra, 0.1), ol(5)) + R(x - 66, 1320, 132, 34, osc(piedra, 0.1), ol(5)) + Li(x - 20, 660, x - 20, 1320, osc(piedra, 0.15), 6) + Li(x + 20, 660, x + 20, 1320, osc(piedra, 0.15), 6);
    mid += R(330, 880, 420, 470, "#24384a", ol(7)) + Li(540, 880, 540, 1350, OL, 7) + R(350, 900, 170, 430, "#6a9ac8", 'opacity=".55"') + R(560, 900, 170, 430, "#6a9ac8", 'opacity=".55"');
    let main = R(-800, PISO - 160, 2700, 60, osc(piedra, 0.1), ol(4)) + R(-800, PISO - 100, 2700, 50, osc(piedra, 0.2), ol(4)) + R(-800, PISO - 50, 2700, 90, n ? "#4a4c54" : "#a8a8a8", ol(4)) + R(-800, PISO + 40, 2700, 1000, n ? "#1c1e26" : "#4a4a50")
      + Array.from({ length: 12 }, (_, i) => R(-760 + i * 230, PISO + 240, 120, 14, "#d8cf8a")).join("");
    return { far, mid, main, fore: farol(-300, PISO + 120, "#ffffff") + farol(1380, PISO + 120, "#ffffff") };
  },
  canon(op, P, r) {
    // cañón a baja altura: paredes de roca con estratos a los lados, mesetas lejanas, río al fondo y rocas que pasan veloces
    const n = op.noche, roca = n ? "#5a3442" : "#c8683a", roca2 = n ? "#3e2432" : "#a04e2c";
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 60, 500) + luna(800, 280) : sol(780, 300, "#fff0c0"));
    far += Pa("M-800,1000 L-600,820 L-300,820 L-200,900 L200,900 L320,760 L700,760 L820,880 L1300,880 L1400,780 L1900,780 L1900,1400 L-800,1400Z", n ? "#2e2440" : "#e0a27a", ol(5));
    const muro = (k) => { const X = (x) => (k < 0 ? x : 1080 - x); let d = `M${X(-800)},-500 L${X(40)},-500 L${X(150)},260 L${X(70)},640 L${X(210)},1060 L${X(110)},1520 L${X(-800)},1520Z`, s = Pa(d, roca, ol(8));
      for (let j = 0; j < 9; j++) { const y = -380 + j * 210; s += Pa(`M${X(-800)},${y} Q${X(-300)},${y + 40} ${X(60 + (j % 3) * 50)},${y + 10}`, "none", `stroke="${roca2}" stroke-width="${10 + (j % 3) * 6}" opacity=".8"`); }
      return s + Pa(`M${X(150)},260 L${X(70)},640 L${X(210)},1060 L${X(110)},1520 L${X(40)},1520 L${X(-20)},1060 L${X(-60)},640 L${X(20)},260Z`, cla(roca, 0.18), 'opacity=".6"'); };
    const mid = muro(-1) + muro(1);
    let main = R(-800, PISO - 120, 2700, 1400, grad([[0, n ? "#3a2a2e" : "#d8a070"], [1, n ? "#1e1418" : "#9a5a34"]])) + Pa(`M-800,${PISO + 120} Q100,${PISO + 20} 540,${PISO + 140} T1900,${PISO + 100} L1900,${PISO + 230} Q1000,${PISO + 270} 540,${PISO + 260} T-800,${PISO + 250}Z`, n ? "#2a3a6a" : "#5ab0e0", ol(5));
    main += `<g data-a="rafaga" data-b="" data-v="0">${Array.from({ length: 12 }, (_, i) => El(-700 + i * 240, PISO - 40 + (i % 3) * 70, 60 + (i % 4) * 20, 26, osc(roca, 0.25), ol(4))).join("")}</g>`;
    const fore = Array.from({ length: 8 }, (_, i) => `<g data-a="rafaga" data-b="" data-v="${i}">${Li(-200, 380 + i * 140, 120, 380 + i * 140, "#ffffff", 6, 'opacity=".55"')}</g>`).join("");
    return { far, mid, main, fore };
  },
  cabina(op, P, r) {
    // cabina de un caza por dentro: el terreno corre inclinado tras la cúpula, marco curvo con espejos, HUD verde, asiento eyectable y panel de pantallas
    const n = op.noche;
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 80, 600) : sol(880, 300, "#fff4d0"));
    far += G("rotate(-9 540 1100)", Pa("M-1000,1040 L-700,930 L-460,1000 L-160,890 L160,990 L460,910 L760,1000 L1080,890 L1400,980 L2100,930 L2100,2600 L-1000,2600Z", n ? "#1e1a2a" : "#c0703e", ol(5)) + R(-1000, 1130, 3100, 1500, n ? "#141220" : "#8a4a2a") + `<g data-a="rafaga" data-b="" data-v="1">${Array.from({ length: 14 }, (_, i) => El(-900 + i * 220, 1200 + (i % 3) * 90, 50, 20, n ? "#2a2236" : "#6a3a20")).join("")}</g>`);
    let mid = Pa("M-800,-500 L-800,1700 L-260,1700 Q-300,330 540,150 Q1380,330 1340,1700 L1900,1700 L1900,-500Z", "#2a2e36", ol(8)) + Pa("M-260,1700 Q-300,330 540,150 Q1380,330 1340,1700", "none", `stroke="#4a505a" stroke-width="22"`);
    mid += R(330, 150, 160, 54, "#3a4048", `rx="12" ${ol(5)}`) + R(590, 150, 160, 54, "#3a4048", `rx="12" ${ol(5)}`) + R(344, 160, 132, 34, "#9ab8d8", 'opacity=".7"') + R(604, 160, 132, 34, "#9ab8d8", 'opacity=".7"');
    const hg = "#6aff8a";
    mid += R(380, 470, 320, 330, hg, `opacity=".07" ${ol(4)}`) + Ci(540, 620, 34, "none", `stroke="${hg}" stroke-width="5"`) + Li(500, 620, 580, 620, hg, 4)
      + [0, 1, 2].map((j) => Li(430, 540 + j * 80, 500, 540 + j * 80, hg, 4) + Li(580, 540 + j * 80, 650, 540 + j * 80, hg, 4)).join("")
      + `<text x="410" y="510" font-family="Oswald" font-size="30" fill="${hg}">500</text><text x="610" y="510" font-family="Oswald" font-size="30" fill="${hg}">G 7</text>`;
    const main = R(430, 820, 220, 700, "#3a3e30", `rx="40" ${ol(7)}`) + R(456, 846, 168, 90, "#4a4e3a", `rx="20" ${ol(4)}`) + Pa("M470,980 L610,980 L600,1010 L480,1010Z", "#e8c040", ol(3));
    let fore = Pa("M-800,1330 Q540,1230 1900,1330 L1900,2600 L-800,2600Z", "#22262c", ol(8)) + Pa("M-800,1330 Q540,1230 1900,1330", "none", `stroke="#3a4048" stroke-width="18"`);
    for (const [x, c] of [[140, "#6aff8a"], [540, "#ffb43a"], [940, "#6aff8a"]]) fore += R(x - 130, 1380, 260, 200, "#0c1014", `rx="14" ${ol(6)}`) + Li(x - 100, 1440, x + 100, 1440, c, 4, 'opacity=".8"') + Li(x - 100, 1490, x + 60, 1490, c, 4, 'opacity=".6"') + Ci(x + 70, 1530, 24, "none", `stroke="${c}" stroke-width="4" opacity=".8"`);
    fore += Ci(1260, 1420, 22, "#ff3a2a", ol(4) + ' data-a="blink" data-b="" data-v="4"') + luz(1260, 1420, 90, "#ff3a2a", 0.7, 'data-a="blink" data-b="" data-v="4"');
    return { far, mid, main, fore };
  },
  pista(op, P, r) {
    // pista de aterrizaje: terminal al fondo, asfalto con líneas y el avión con la puerta abierta y su escalerilla
    const n = op.noche;
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 60, 600) + luna(260, 320) : sol(260, 340));
    far += R(-800, 900, 2700, 280, n ? "#1a1e26" : "#9aa4b0", ol(6)) + ventanas(-760, 940, 26, 2, 70, 60, 100, 90, r, n ? 0.7 : 0.3, "#ffe6a8") + R(-300, 760, 120, 160, n ? "#1a1e26" : "#9aa4b0", ol(5)) + R(-340, 720, 200, 60, n ? "#2a2e36" : "#b4bcc6", ol(5));
    let main = R(-800, PISO - 340, 2700, 1600, grad([[0, n ? "#2a2c32" : "#6a6e76"], [1, n ? "#16181c" : "#3a3c42"]]));
    for (let i = 0; i < 9; i++) main += R(-760 + i * 300, PISO + 200, 160, 18, "#e8d890", 'opacity=".8"');
    for (let i = 0; i < 12; i++) main += Ci(-760 + i * 230, PISO - 320, 8, i % 2 ? "#3a8aff" : "#ffd84a") + luz(-760 + i * 230, PISO - 320, 50, i % 2 ? "#3a8aff" : "#ffd84a", 0.7);
    main += avionPuerta(760, P);
    return { far, mid: "", main, fore: "" };
  },
  boveda(op, P, r) {
    // búnker secreto bajo tierra: muros de hormigón, contenedores de metal, luces rojas de alarma y una compuerta redonda
    const w = "#4a4e54";
    let mid = R(-800, -500, 2700, PISO + 400, grad([[0, "#1a1c20"], [1, w]]));
    for (let j = 0; j < 7; j++) for (let i = 0; i < 9; i++) mid += R(-800 + i * 300, -400 + j * 260, 292, 252, mix(w, "#2a2c30", r() * 0.6), ol(4));
    mid += Ci(540, 760, 250, "#5a5e64", ol(10)) + Ci(540, 760, 200, "#3a3e44", ol(6)) + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return Li(540, 760, 540 + Math.cos(a) * 190, 760 + Math.sin(a) * 190, "#6a6e74", 14); }).join("") + Ci(540, 760, 50, "#8a8e94", ol(6));
    for (const x of [-560, 1640]) mid += R(x - 60, 380, 120, 50, "#2a0a0a", ol(4)) + R(x - 50, 388, 100, 34, "#ff2a2a", anim("blink", "", 'data-v="3"')) + luz(x, 410, 520, "#ff2a2a", 0.7, anim("blink", "", 'data-v="3"'));
    const cont = (x, y, c) => R(x, y, 380, 240, c, ol(6)) + Array.from({ length: 7 }, (_, i) => Li(x + 30 + i * 50, y + 20, x + 30 + i * 50, y + 220, osc(c, 0.35), 6)).join("");
    mid += cont(-780, PISO - 380, "#3a5a4a") + cont(-760, PISO - 620, "#5a4a3a") + cont(1400, PISO - 380, "#2a3a5a");
    const main = R(-800, PISO - 140, 2700, 1400, grad([[0, "#3a3c40"], [1, "#16181a"]])) + Array.from({ length: 8 }, (_, i) => R(-800 + i * 360, PISO - 120, 200, 22, "#c8a028", 'opacity=".6"')).join("")
      + Pa("M-200,-500 L100,1500 L700,1500 L400,-500Z", grad([[0, "#ff3a3a", 0.12], [1, "#ff3a3a", 0]]));
    return { far: "", mid, main, fore: R(-800, -500, 2700, 140, "#121316") + Li(-800, -360, 1900, -360, "#2a2c30", 30) };
  },
  villa(op, P, r) {
    // pueblo navideño de cuento: casas curvas nevadas, luces de colores, gran árbol en la plaza y nieve que cae
    const n = op.noche;
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 60, 500) + luna(860, 280) : sol(860, 300, "#fff4d8"));
    far += Pa("M-800,1000 Q-300,700 200,950 Q700,640 1200,930 Q1600,760 1900,900 L1900,1300 L-800,1300Z", n ? "#c8d4e8" : "#f4f8ff", ol(6));
    let mid = "";
    const cols = ["#c84a6a", "#4a8ac8", "#e8a83a", "#7a5ac8", "#3a9a7a"];
    for (let i = 0; i < 6; i++) mid += casaQuien(-780 + i * 440, PISO - 160 - (i % 2) * 60, 320, 360 + (i % 3) * 70, cols[i % 5], r);
    mid += arbolNavidad(540, PISO - 150, 620);
    const main = R(-800, PISO - 140, 2700, 1400, grad([[0, "#f4f8ff"], [1, "#b8c8dc"]])) + Array.from({ length: 10 }, (_, i) => El(-700 + i * 280, PISO + 40 + (i % 3) * 60, 120, 18, "#dce6f4")).join("");
    return { far, mid, main, fore: nieve(r, 90) };
  },
  cueva(op, P, r) {
    // cueva en la cima de una montaña: roca, montones de basura, boca abierta a un cielo nevado con el pueblo abajo
    const n = op.noche;
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 80, 700) : sol(700, 420, "#fff4d8")) + Pa("M-800,1200 L-400,900 L0,1100 L400,860 L800,1080 L1200,880 L1900,1150 L1900,1400 L-800,1400Z", "#e8eef8", ol(5))
      + Array.from({ length: 18 }, (_, i) => Ci(-700 + i * 150, 1180 + (i % 3) * 20, 6, ["#ff3a3a", "#ffd84a", "#3aa8ff"][i % 3]) + luz(-700 + i * 150, 1180, 30, "#ffd84a", 0.5)).join("");
    let mid = Pa("M-800,-500 L1900,-500 L1900,2400 L1500,2400 Q1560,900 1280,560 Q900,220 540,260 Q140,240 -120,560 Q-360,900 -360,2400 L-800,2400Z", "#3a3430", ol(10));
    for (let i = 0; i < 26; i++) mid += El(-800 + r() * 2700, -500 + r() * 2400, 30 + r() * 60, 20 + r() * 40, "#2a2622", 'opacity=".7"');
    const monton = (x, c) => Array.from({ length: 7 }, (_, i) => R(x - 160 + i * 46, PISO - 90 - (i % 3) * 60 - i * 14, 70, 70, [c, "#8a7a5a", "#5a6a7a", "#7a4a3a"][i % 4], `transform="rotate(${(i * 23) % 40 - 20} ${x - 125 + i * 46} ${PISO - 60})" ${ol(4)}`)).join("");
    const main = R(-800, PISO - 140, 2700, 1400, grad([[0, "#4a423a"], [1, "#221e1a"]])) + monton(-420, "#6a8a4a") + monton(1500, "#8a5a7a");
    return { far, mid, main, fore: nieve(r, 30, 900) + luz(540, 700, 500, "#cfe0ff", 0.25) };
  },
  // cueva inundada: roca oscura con rayos de linterna que bajan del techo y agua verde azulada en el suelo; sin cielo
  cueva_agua(op, P, r) {
    const far = R(-800, -500, 2700, 3100, grad([[0, "#123e4c"], [1, "#1f5e6c"]]))
      + Array.from({ length: 8 }, (_, i) => luz(-500 + i * 330, 260 + (i % 3) * 90, 150 + (i % 2) * 40, "#9fe6ff", 0.22)).join("");
    let mid = Pa("M-800,-500 L1900,-500 L1900,1500 L1500,1100 Q1300,700 900,640 Q540,600 300,760 Q-100,640 -360,900 L-800,1200Z", "#34434b", ol(10));
    for (let i = 0; i < 24; i++) mid += El(-800 + r() * 2700, -500 + r() * 1400, 30 + r() * 60, 40 + r() * 90, "#10171b", 'opacity=".75"');
    mid += Array.from({ length: 9 }, (_, i) => Pa(`M${-600 + i * 300},-500 L${-500 + i * 300},-500 L${-540 + i * 300},${-80 - (i % 3) * 110}Z`, "#2b363d", ol(5))).join("");
    const agua = R(-800, PISO - 300, 2700, 1700, grad([[0, "#3d9aa6"], [1, "#0f4550"]]))
      + Li(-800, PISO - 300, 1900, PISO - 300, "#9fe6ff", 6, 'opacity=".5"');
    const olas = Array.from({ length: 5 }, (_, i) => Pa(`M${-200 + i * 380},${PISO - 300} q 60,-30 120,0 t 120,0`, "none", 'stroke="#c8f4ff" stroke-width="6" opacity=".35"')).join("");
    return { far, mid, main: agua + olas, fore: luz(420, 200, 460, "#ffe9b0", 0.22) + luz(1100, 260, 380, "#9fe6ff", 0.18) };
  },
  // ataúd de madera por dentro: tablas oscuras y clavos; el fuego del mechero y la luz del celular son lo único que se ve
  celda(op, P, r) {
    const barrotes = Array.from({ length: 6 }, (_, i) => Li(-600 + i * 240, -600, -600 + i * 240, PISO - 240, "#2b2b2b", 18)).join("");
    return { far: R(-800, -600, 2700, 2700, "#9c6b3f"), mid: R(-800, -600, 2700, 2700, "#c08a52") + R(-800, 200, 2700, 30, "#7a4a2a") + R(-800, 700, 2700, 30, "#7a4a2a"), main: R(-800, PISO - 240, 2700, 300, "#7a4e2c", ol(6)) + R(-120, PISO - 700, 240, 60, "#3a3a3a", ol(4)) + R(-520, PISO - 620, 160, 30, "#5d5f63", ol(4)) + luz(540, -200, 620, "#ffe9a0", 0.28), fore: "" };
  },
  bahia(op, P, r) {
    const olas = Array.from({ length: 9 }, (_, i) => Pa(`M${-800 + i * 300},${PISO - 240} q60,-40 120,0 t120,0 t120,0`, "none", 'stroke="#4fb3e0" stroke-width="10"')).join("");
    return { far: R(-800, -600, 2700, 2700, "#0a2a4a") + Ci(820, -260, 120, "#e9edf2", ""), mid: R(-800, PISO - 700, 2700, 500, "#1a6a96") + olas + Pa(`M-800,${PISO - 200} L-320,${PISO - 520} L-120,${PISO - 380} L220,${PISO - 600} L800,${PISO - 200} Z`, "#1c1c22", ol(4)), main: R(-800, PISO - 240, 2700, 300, "#1b4f73", ol(6)) + luz(820, -260, 520, "#cfe3ff", 0.25), fore: luz(420, 200, 640, "#9fc3e0", 0.16) };
  },
  tienda(op, P, r) {
    // tienda de antigüedades de noche: estantes de madera llenos de cajas y una lámpara cálida
    const estantes = Array.from({ length: 4 }, (_, i) => R(-800, -420 + i * 260, 2700, 36, "#6b3e22", ol(4))).join("");
    const cajas = Array.from({ length: 10 }, (_, i) => R(-760 + i * 260, -470, 160, 50, "#b08a5a", ol(3))).join("");
    return { far: R(-800, -600, 2700, 2700, "#2a1a14"), mid: R(-800, -600, 2700, 2700, "#4a2a1c") + estantes + cajas, main: R(-800, PISO - 240, 2700, 300, "#3e2416", ol(6)) + luz(600, 300, 600, "#ffd27a", 0.4), fore: luz(700, -200, 420, "#ffe9b0", 0.25) };
  },
  ataud(op, P, r) {
    const tablas = Array.from({ length: 7 }, (_, i) => R(-800, -600 + i * 280, 2700, 60, "#8a5a34", ol(4))).join("");
    const clavos = Array.from({ length: 12 }, (_, i) => Ci(-700 + i * 220, -380 + (i % 2) * 900, 10, "#8a8f96")).join("");
    return { far: R(-800, -600, 2700, 2700, "#4a3424"), mid: R(-800, -600, 2700, 2700, "#5e4130") + tablas + clavos, main: R(-800, PISO - 240, 2700, 300, "#5a3a24", ol(6)) + luz(540, 420, 700, "#ffb347", 0.5) + luz(700, 900, 420, "#ffe9b0", 0.32), fore: luz(420, 200, 640, "#ffe9b0", 0.28) };
  },
  monumento(op, P, r) {
    // explanada con el gran obelisco blanco: ventanitas del mirador arriba, anillo de banderas a rayas y una cúpula a lo lejos
    const n = op.noche, piedra = n ? "#b8b4ac" : "#ece6da";
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 40, 500) + luna(240, 300) : sol(180, 360, "#fff0c8"));
    far += Pa("M-800,1180 L1900,1180 L1900,1400 L-800,1400Z", n ? "#16201a" : "#7aa060") + Array.from({ length: 16 }, (_, i) => El(-760 + i * 180, 1170, 110, 70, n ? "#10180f" : "#4f7a3e")).join("")
      + R(1320, 1060, 260, 110, n ? "#9a968e" : "#e6e0d4", ol(5)) + El(1450, 1060, 90, 70, n ? "#9a968e" : "#e6e0d4", ol(5)) + R(1440, 960, 20, 40, n ? "#9a968e" : "#e6e0d4", ol(3));
    const ox = 700, base = PISO - 150, top = -180;
    let mid = Pa(`M${ox - 125},${base} L${ox - 86},${top} L${ox + 86},${top} L${ox + 125},${base}Z`, piedra, ol(8))
      + Pa(`M${ox + 10},${base} L${ox + 6},${top} L${ox + 86},${top} L${ox + 125},${base}Z`, osc(piedra, 0.12))
      + Pa(`M${ox - 86},${top} L${ox},${top - 190} L${ox + 86},${top}Z`, cla(piedra, 0.2), ol(7))
      + Li(ox - 125 + 20, base - 520, ox + 125 - 20, base - 520, osc(piedra, 0.18), 4)
      + [-30, 30].map((d) => R(ox + d - 12, top + 40, 24, 40, "#1a1c22", ol(3)) + luz(ox + d, top + 60, 40, "#ffe8a0", 0.5)).join("");
    for (let i = 0; i < 14; i++) { const x = ox - 640 + i * 98, y = base + 10; if (Math.abs(x - ox) < 150) continue;
      mid += Li(x, y, x, y - 300, "#d8d8dc", 6) + G(`translate(${x + 3},${y - 296})`, Array.from({ length: 7 }, (_, j) => R(0, j * 10, 78, 10, j % 2 ? "#f4f4f4" : "#c8283a")).join("") + R(0, 0, 32, 40, "#2a3a7a") + R(0, 0, 78, 70, "none", ol(3))); }
    const main = R(-800, PISO - 140, 2700, 1400, grad([[0, n ? "#2a3a26" : "#8ab866"], [1, n ? "#141c12" : "#4a7a3a"]])) + Pa(`M${ox - 200},${PISO - 140} L${ox + 200},${PISO - 140} L${ox + 900},2400 L${ox - 900},2400Z`, n ? "#4a4842" : "#d8ccb0", 'opacity=".9"');
    return { far, mid, main, fore: El(-520, PISO + 160, 280, 150, n ? "#10180f" : "#3e6a34", ol(6)) + El(1640, PISO + 180, 300, 160, n ? "#10180f" : "#3e6a34", ol(6)) };
  },
  // prado de la campiña inglesa: colinas verdes, muro de piedra seca, cerco de madera y una casita a lo lejos
  // aldea inglesa: casitas de piedra con techo de paja, flores en las ventanas, campanario y calle empedrada
  aldea(op, P, r) {
    const n = op.noche;
    const far = cielo(n, P, op.tarde) + (n ? estrellas(r, 60, 500) + luna(860, 300) : sol(880, 330, op.tarde ? "#ffd08a" : "#fff2b0"))
      + Pa("M-800,1060 Q-300,860 250,1000 Q700,880 1200,990 Q1600,900 1900,1010 L1900,1400 L-800,1400Z", n ? "#2e5a4a" : "#9ad07a", ol(5))
      + G("translate(240,1000)", R(-40, -260, 80, 260, n ? "#6a6a74" : "#c8c0b0", ol(5)) + Pa("M-52,-258 L0,-400 L52,-258Z", n ? "#4a4a54" : "#7a6a5a", ol(5)) + R(-14, -200, 28, 40, n ? "#ffd86a" : "#4a4a54"));
    let mid = "";
    const piedras = ["#d8c8a8", "#c8b898", "#e0d0b0", "#cdbd9a"], puertas = ["#2a5a8a", "#8a2a2a", "#2a6a4a", "#6a4a8a"];
    for (let i = 0; i < 5; i++) {
      const x = -760 + i * 520, base = PISO - 140, w = 420, h = 300, c = piedras[i % 4];
      let k = R(x, base - h, w, h, c, ol(6));
      for (let j = 0; j < 14; j++) k += El(x + 30 + ((j * 67) % (w - 60)), base - h + 30 + ((j * 41) % (h - 60)), 26, 14, osc(c, 0.12), 'opacity=".6"');
      k += Pa(`M${x - 40},${base - h + 10} Q${x + w / 2},${base - h - 230} ${x + w + 40},${base - h + 10} Q${x + w / 2},${base - h - 20} ${x - 40},${base - h + 10}Z`, n ? "#8a7a4a" : "#d8b45a", ol(6));
      for (let j = 0; j < 8; j++) k += Li(x + j * 55, base - h - 10, x + 20 + j * 55, base - h - 80 - (j % 3) * 20, n ? "#6a5a3a" : "#b8943a", 4);
      k += R(x + 50, base - h + 70, 100, 90, n ? "#ffd86a" : "#bfe0f0", ol(4)) + R(x + w - 150, base - h + 70, 100, 90, n ? "#ffd86a" : "#bfe0f0", ol(4))
        + Li(x + 100, base - h + 70, x + 100, base - h + 160, OL, 4) + Li(x + w - 100, base - h + 70, x + w - 100, base - h + 160, OL, 4)
        + R(x + 40, base - h + 160, 120, 34, "#5a3a22", ol(4)) + R(x + w - 160, base - h + 160, 120, 34, "#5a3a22", ol(4))
        + [0, 1, 2, 3, 4, 5].map((q) => Ci(x + 52 + q * 20, base - h + 156, 12, ["#ff5a8a", "#ffd84a", "#ff8a3a", "#c85aff"][q % 4], ol(2)) + Ci(x + w - 148 + q * 20, base - h + 156, 12, ["#ffd84a", "#ff5a8a", "#c85aff", "#ff8a3a"][q % 4], ol(2))).join("")
        + R(x + w / 2 - 50, base - 170, 100, 170, puertas[i % 4], `rx="12" ${ol(5)}`) + Ci(x + w / 2 + 30, base - 85, 7, "#e8c84a");
      mid += k;
    }
    let main = R(-800, PISO - 140, 2700, 1400, n ? "#5a5650" : "#b8ac98");
    for (let f = 0; f < 9; f++) for (let c = 0; c < 22; c++) main += El(-800 + c * 125 + (f % 2) * 60, PISO - 100 + f * 70, 54, 26, f % 2 ? (n ? "#6a665e" : "#c8bca6") : (n ? "#625e56" : "#d0c4ae"), ol(3));
    const fore = R(-800, PISO + 260, 2700, 30, n ? "#3a5a3a" : "#5a9a4a") + Array.from({ length: 10 }, (_, i) => El(-700 + i * 280, PISO + 270, 70, 34, n ? "#2a4a2a" : "#4a8a3a", ol(4)) + Ci(-700 + i * 280 + 20, PISO + 250, 9, ["#ff5a8a", "#ffd84a", "#ffffff"][i % 3])).join("");
    return { far, mid, main, fore };
  },
  // pasillo de metro subterráneo: azulejos blancos, tubos fluorescentes, carteles en la pared, puerta de servicio y franja amarilla
  metro(op, P, r) {
    const az = "#d2f0e0";
    let mid = R(-800, -500, 2700, PISO + 400, grad([[0, "#b4e2cc"], [1, az]]));
    for (let j = 0; j < 22; j++) mid += Li(-800, -480 + j * 90, 1900, -480 + j * 90, "#86bfa6", 3);
    for (let i = 0; i < 31; i++) mid += Li(-800 + i * 90, -500, -800 + i * 90, PISO - 140, "#86bfa6", 3);
    mid += R(-800, PISO - 440, 2700, 70, "#14a05a", ol(4));  // cenefa verde
    for (let i = 0; i < 6; i++) { const x = -700 + i * 480; mid += R(x, 230, 360, 34, "#ffffff", ol(4) + " " + anim("titila", "", `data-v="${i === 3 ? 7 : 0.4}"`)) + luz(x + 180, 250, 380, "#f4fff4", 0.45); }  // tubos fluorescentes
    const cartel = (x, c1, c2) => R(x, 640, 300, 420, "#f8f6ee", ol(6)) + R(x + 20, 660, 260, 250, c1) + Ci(x + 150, 785, 80, c2, ol(4)) + R(x + 40, 930, 220, 22, "#5a5a5a") + R(x + 40, 970, 160, 18, "#9a9a9a") + R(x + 40, 1004, 190, 18, "#9a9a9a");
    mid += cartel(-640, "#3a9ae8", "#ffd84a") + cartel(-140, "#f05a7a", "#ffffff") + cartel(1320, "#5ac05a", "#ff7a2a");
    mid += R(560, 560, 300, PISO - 700, "#8a9098", ol(6)) + R(580, 580, 260, 140, "#a0a6ae", ol(4)) + Ci(800, 1060, 14, "#e8c84a", ol(3)) + R(620, 600, 180, 40, "#e8e4dc", ol(3));  // puerta de servicio
    let fore = "";
    let main = R(-800, PISO - 140, 2700, 1400, grad([[0, "#c8bca2"], [1, "#a89a7e"]]));
    for (let f = 0; f < 10; f++) main += Li(-800, PISO - 140 + f * 120, 1900, PISO - 140 + f * 120, "#b2a68c", 3);
    for (let c = 0; c < 22; c++) main += Li(-800 + c * 130, PISO - 140, -800 + c * 130, PISO + 1300, "#b2a68c", 3);
    main += R(-800, PISO + 120, 2700, 90, "#ffcc00", ol(3));
    for (let c = 0; c < 60; c++) main += Ci(-780 + c * 46, PISO + 155, 7, "#d8a810");
    return { far: "", mid, main, fore };
  },
  // andén del metro: misma pared de azulejos con letrero de estación, bancas, línea amarilla y la fosa de las vías al frente
  anden(op, P, r) {
    const m = LUG.metro(op, P, r);
    let mid = m.mid + R(-300, 420, 900, 150, "#2a5a8a", `rx="12" ${ol(6)}`) + R(-260, 455, 520, 30, "#ffffff") + R(-260, 505, 360, 22, "#cfe0f0") + R(340, 450, 200, 90, "#3a8a5a", 'rx="8"');
    for (const x of [-560, 1140]) mid += R(x, PISO - 300, 360, 30, "#8a6a4a", ol(5)) + R(x + 20, PISO - 270, 20, 130, "#5a5a5a") + R(x + 320, PISO - 270, 20, 130, "#5a5a5a");
    let main = R(-800, PISO - 140, 2700, 1400, grad([[0, "#d0c4a8"], [1, "#b0a286"]]));
    for (let c = 0; c < 22; c++) main += Li(-800 + c * 130, PISO - 140, -800 + c * 130, PISO + 260, "#b0b4ae", 3);
    main += R(-800, PISO + 180, 2700, 80, "#ffcc00", ol(3));
    for (let c = 0; c < 60; c++) main += Ci(-780 + c * 46, PISO + 210, 7, "#d8a810");
    main += R(-800, PISO + 260, 2700, 1100, "#2a2a30") + Li(-800, PISO + 420, 1900, PISO + 420, "#8a8a92", 16) + Li(-800, PISO + 560, 1900, PISO + 560, "#8a8a92", 16);
    for (let c = 0; c < 16; c++) main += R(-780 + c * 180, PISO + 400, 70, 190, "#4a3a2e");
    return { far: "", mid, main, fore: m.fore };
  },
  // campamento de verano junto al lago: pinos al otro lado, agua oscura, muelle de madera, cabaña con letrero y canoa
  lago(op, P, r) {
    const n = op.noche, hz = 1080;
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 70, 700) + luna(760, 300) : op.tarde ? sol(760, 520, "#ffb070") : sol(760, 320));
    for (let i = 0; i < 22; i++) far += pino(-780 + i * 125 + r() * 40, hz + 30, 300 + r() * 220, n ? "#0e1c18" : "#1f4a30");
    let mid = R(-800, hz, 2700, 520, grad([[0, n ? "#1a2a3a" : "#2a6a8a"], [1, n ? "#0c141e" : "#1a4a66"]]));
    for (let i = 0; i < 9; i++) mid += Li(-700 + i * 300 + r() * 60, hz + 60 + (i % 4) * 90, -560 + i * 300, hz + 60 + (i % 4) * 90, n ? "#3a5a7a" : "#8ac8e8", 4, anim("titila", "", `data-v="${0.6 + i * 0.15}"`));
    mid += R(820, hz + 180, 520, 34, "#8a6a4a", ol(5)) + [880, 1000, 1120, 1240].map((x) => R(x, hz + 214, 18, 90, "#5a4030")).join("");  // muelle
    mid += Pa(`M-40,${hz + 300} Q140,${hz + 360} 320,${hz + 300} Q140,${hz + 330} -40,${hz + 300}Z`, "#c8582a", ol(5));  // canoa
    const cab = -700;
    mid += R(cab, hz - 260, 440, 330, "#7a4a2e", ol(6)) + Pa(`M${cab - 40},${hz - 250} L${cab + 220},${hz - 430} L${cab + 480},${hz - 250}Z`, "#4a2e1e", ol(6))
      + R(cab + 170, hz - 130, 100, 200, "#3a2418", ol(5)) + R(cab + 40, hz - 200, 90, 70, n ? "#ffd27a" : "#9ac8e8", ol(4)) + R(cab + 310, hz - 200, 90, 70, n ? "#ffd27a" : "#9ac8e8", ol(4))
      + R(cab + 60, hz - 330, 320, 60, "#e8d8b0", `rx="6" ${ol(4)}`) + R(cab + 90, hz - 312, 260, 22, "#7a2a1e");  // letrero del campamento
    const main = R(-800, PISO - 140, 2700, 1400, grad([[0, n ? "#1e2a1c" : "#6a8a3e"], [1, n ? "#0e140c" : "#4a6a2a"]])) + R(-800, PISO - 160, 2700, 40, n ? "#2a3a2a" : "#c8b88a");
    return { far, mid, main, fore: "" };
  },
  // distrito minero pobre: casuchas grises, polvo de carbón, torre de la mina y cerca alta con alambre
  distrito(op, P, r) {
    const n = op.noche;
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 50, 500) + luna(840, 320) : sol(860, 360, "#f4e2b0"))
      + Pa("M-800,1040 Q-300,900 200,1000 Q700,880 1200,980 Q1600,900 1900,1000 L1900,1400 L-800,1400Z", n ? "#1e2a22" : "#4a6a3a", ol(5));
    for (let i = 0; i < 14; i++) far += pino(-760 + i * 190 + r() * 40, 1060, 220 + r() * 120, n ? "#14201a" : "#2e4a2a");
    far += G("translate(1180,1080)", Li(-90, 0, 0, -380, "#3a3430", 16) + Li(90, 0, 0, -380, "#3a3430", 16) + Li(-60, -120, 60, -120, "#3a3430", 10) + Li(-40, -240, 40, -240, "#3a3430", 10) + Ci(0, -390, 44, "#4a4440", ol(5)) + Ci(0, -390, 18, "#2a2420"));  // torre de la mina
    far += R(-800, 1080, 2700, 24, "#5a5a5a") + Array.from({ length: 28 }, (_, i) => Li(-780 + i * 100, 860, -780 + i * 100, 1090, "#4a4a4a", 8)).join("") + [880, 940, 1000].map((y) => Li(-800, y, 1900, y, "#6a6a6a", 3)).join("");  // cerca con alambre
    let mid = "";
    const gris = ["#7a746c", "#6a645c", "#8a8278", "#726a62"];
    for (let i = 0; i < 6; i++) {
      const x = -780 + i * 440, base = PISO - 140, w = 340, h = 240, c = gris[i % 4];
      mid += R(x, base - h, w, h, c, ol(6)) + Pa(`M${x - 30},${base - h + 6} L${x + w / 2},${base - h - 110} L${x + w + 30},${base - h + 6}Z`, "#4a4440", ol(6))
        + R(x + 40, base - h + 60, 80, 70, n ? "#ffc86a" : "#a8b8c0", ol(4)) + R(x + w - 130, base - 150, 90, 150, "#4a3a2e", ol(5))
        + Array.from({ length: 5 }, (_, j) => Li(x + 10, base - h + 40 + j * 40, x + w - 10, base - h + 40 + j * 40, osc(c, 0.15), 3)).join("");
    }
    mid += R(-800, 520, 2700, 600, grad([[0, "#3a3430", 0], [1, "#3a3430", 0.25]]), anim("titila", "", 'data-v="0.3"'));  // polvo de carbón
    let main = R(-800, PISO - 140, 2700, 1400, grad([[0, n ? "#2a2622" : "#5a524a"], [1, "#2a2622"]]));
    for (let i = 0; i < 40; i++) main += Ci(-780 + r() * 2660, PISO - 100 + r() * 300, 6 + r() * 10, "#1e1a18");
    return { far, mid, main, fore: "" };
  },
  // plaza de la cosecha: edificio de justicia, escenario con micrófono, dos urnas de cristal y estandartes rojos lisos
  cosecha(op, P, r) {
    const n = op.noche;
    let far = cielo(n, P, op.tarde) + sol(900, 300, "#f4e8c0");
    far += R(-500, 420, 1900, 700, "#b8aca0", ol(6)) + Pa("M-560,430 L450,260 L1460,430Z", "#8a7e72", ol(6));
    for (let i = 0; i < 6; i++) far += R(-420 + i * 320, 560, 90, 560, "#d0c6ba", ol(5));
    for (const x of [-300, 1080]) far += R(x, 460, 160, 520, "#b02a2a", ol(5)) + Ci(x + 80, 620, 46, "#e8c84a", ol(4));  // estandartes
    let mid = R(-260, PISO - 520, 1320, 380, "#8a6a4a", ol(6)) + R(-280, PISO - 540, 1360, 40, "#6a4a32", ol(5));
    for (let i = 0; i < 8; i++) mid += Li(-240 + i * 180, PISO - 500, -240 + i * 180, PISO - 140, "#6a4a32", 6);
    mid += Li(400, PISO - 540, 400, PISO - 800, "#3a3a3a", 8) + El(400, PISO - 820, 22, 30, "#2a2a2a", ol(4));  // micrófono
    for (const x of [100, 700]) mid += El(x, PISO - 640, 120, 110, "#e8f4ff", `opacity=".75" ${ol(6)}`) + Array.from({ length: 12 }, (_, j) => R(x - 80 + (j % 6) * 28, PISO - 650 + Math.floor(j / 6) * 30, 22, 14, "#fffaf0", ol(2))).join("");
    let main = R(-800, PISO - 140, 2700, 1400, grad([[0, "#9a948a"], [1, "#6a645c"]]));
    for (let c = 0; c < 28; c++) main += Li(-800 + c * 100, PISO - 140, -800 + c * 100, PISO + 1300, "#847e74", 3);
    for (let f = 0; f < 4; f++) main += Li(-800, PISO - 30 + f * 140, 1900, PISO - 30 + f * 140, "#d8d0c0", 5);  // filas marcadas por edad
    return { far, mid, main, fore: "" };
  },
  // la gran ciudad del poder: torres en tonos pastel, balcones con flores, pantallas gigantes y luces de fiesta
  capitolio(op, P, r) {
    const n = op.noche;
    let far = R(-800, -500, 2700, 2200, grad(n ? [[0, "#2a1a5a"], [1, "#c85aa8"]] : [[0, "#7ac8f0"], [1, "#f8d8f0"]]));
    const pas = ["#f4a8c8", "#a8d8f4", "#f4e08a", "#b8f0c8", "#d8b8f4", "#f8c8a0"];
    for (let i = 0; i < 12; i++) { const w = 150 + r() * 90, h = 500 + r() * 600, x = -800 + i * 230; far += R(x, 1250 - h, w, h + 200, pas[i % 6], ol(5)) + Pa(`M${x},${1250 - h} L${x + w / 2},${1130 - h} L${x + w},${1250 - h}Z`, "#e8c84a", ol(4)) + ventanas(x + 18, 1290 - h, Math.floor(w / 46), Math.floor(h / 80), 24, 36, 46, 80, r, 0.6, n ? "#fff2a0" : "#ffffff"); }
    let mid = R(-300, 620, 1400, 380, "#1a1a2a", `rx="18" ${ol(6)}`) + R(-270, 650, 1340, 320, grad([[0, "#ff5ab8"], [1, "#5ac8ff"]]), anim("titila", "", 'data-v="0.8"'));  // pantalla gigante
    for (let i = 0; i < 26; i++) mid += Ci(-760 + i * 105, 560 + Math.sin(i) * 30, 14, pas[i % 6], anim("titila", "", `data-v="${1 + (i % 4)}"`) + ` ${ol(2)}`);
    let main = R(-800, PISO - 140, 2700, 1400, grad([[0, "#f2ece4"], [1, "#c8bcae"]]));
    for (let c = 0; c < 14; c++) main += R(-800 + c * 200, PISO - 140, 100, 1400, "#e4dacc");
    main += R(-800, PISO - 170, 2700, 40, "#e8c84a", ol(3));
    return { far, mid, main, fore: "" };
  },
  // la arena del Vasallaje: un paraíso de flores de colores, montaña nevada, bosque y el cuerno dorado al centro
  arena(op, P, r) {
    const n = op.noche;
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 70, 600) + luna(820, 300) : sol(820, 320, "#fff4c0"))
      + Pa("M100,1080 L520,520 L620,600 L940,1080Z", n ? "#3a4a6a" : "#8a9ab8", ol(6)) + Pa("M420,650 L520,520 L600,590 L560,640 L500,610Z", "#ffffff", ol(4));
    for (let i = 0; i < 18; i++) far += pino(-780 + i * 150 + r() * 30, 1100, 260 + r() * 160, n ? "#1a3a2a" : "#2e7a4a");
    let mid = R(-800, 1090, 2700, 600, grad([[0, n ? "#2a4a3a" : "#8ad86a"], [1, n ? "#1e3a2a" : "#5ab84a"]]));
    const fl = ["#ff5a8a", "#ffd84a", "#c85aff", "#ff8a3a", "#5ad8ff", "#ffffff"];
    for (let i = 0; i < 70; i++) { const x = -780 + r() * 2660, y = 1110 + r() * 360; mid += Li(x, y, x, y + 26, "#2e7a3a", 4) + Ci(x, y, 10 + r() * 8, fl[i % 6], ol(2) + " " + anim("titila", "", `data-v="${0.3 + (i % 5) * 0.2}"`)); }
    let main = R(-800, PISO - 140, 2700, 1400, grad([[0, n ? "#2a4a2a" : "#6ac04a"], [1, n ? "#14281a" : "#3a8a3a"]]));
    for (let i = 0; i < 40; i++) { const x = -780 + r() * 2660, y = PISO - 120 + r() * 360; main += Ci(x, y, 16, fl[i % 6], ol(3)) + Ci(x, y, 6, "#ffe84a"); }
    return { far, mid, main, fore: "" };
  },
  prado(op, P, r) {
    const n = op.noche, v1 = n ? "#2e6a4a" : "#7acc5a", v2 = n ? "#235a3c" : "#5ab048", v3 = n ? "#1c4a32" : "#48a03c";
    const far = cielo(n, P, op.tarde) + (n ? estrellas(r, 70, 600) + luna(860, 300) : sol(860, 330, op.tarde ? "#ffd08a" : "#fff2b0"))
      + Pa("M-800,1000 Q-350,780 150,960 Q600,820 1080,950 Q1500,840 1900,980 L1900,1500 L-800,1500Z", n ? "#3a6a6a" : "#a8dc8a", ol(5))
      + Array.from({ length: 5 }, (_, i) => Pa(`M${-700 + i * 560},${930 + (i % 2) * 30} q140,-60 300,10`, "none", `stroke="${n ? "#2a5050" : "#8ac870"}" stroke-width="6"`)).join("");
    let mid = Pa("M-800,1180 Q-200,1020 400,1150 Q900,1040 1900,1160 L1900,1600 L-800,1600Z", v2, ol(6));
    for (let i = 0; i < 7; i++) mid += Pa(`M${-760 + i * 380},${1150 - (i % 3) * 20} Q${-560 + i * 380},${1230} ${-380 + i * 380},${1160}`, "none", `stroke="${osc(v2, 0.35)}" stroke-width="10" stroke-linecap="round"`);
    mid += G("translate(980,1040)", R(-70, -90, 140, 90, "#f0e6d2", ol(5)) + Pa("M-84,-88 L0,-150 L84,-88Z", "#8a4a3a", ol(5)) + R(30, -150, 22, 50, "#6a4a3a", ol(4)) + R(-20, -60, 30, 30, n ? "#ffd86a" : "#8ab8d8", ol(3)));
    for (let i = 0; i < 26; i++) { const x = -800 + i * 105; mid += El(x, PISO - 200, 58, 30, ["#a8a49a", "#8e8a80", "#b8b2a6"][i % 3], ol(4)) + El(x + 50, PISO - 236, 54, 26, ["#9a968c", "#b0aa9e", "#868278"][i % 3], ol(4)); }
    let main = R(-800, PISO - 170, 2700, 1400, grad([[0, v1], [1, v3]]));
    for (let i = 0; i < 40; i++) { const x = -780 + r() * 2660, y = PISO - 120 + r() * 420; main += Pa(`M${x - 14},${y} l6,-24 l8,20 l6,-28 l8,32`, "none", `stroke="${osc(v1, 0.3)}" stroke-width="5" stroke-linecap="round"`); }
    for (let i = 0; i < 18; i++) { const x = -700 + r() * 2500, y = PISO - 90 + r() * 360, c = ["#ffffff", "#ffe04a", "#ff9ad0"][i % 3]; main += [0, 1, 2, 3, 4].map((k) => Ci(x + Math.cos(k * 1.26) * 10, y + Math.sin(k * 1.26) * 10, 7, c)).join("") + Ci(x, y, 6, "#f0b020") ; }
    const fore = Array.from({ length: 7 }, (_, i) => R(1180 + i * 150, PISO - 40, 22, 260, "#8a6440", ol(4))).join("") + R(1160, PISO + 10, 1200, 20, "#9a7450", ol(4)) + R(1160, PISO + 90, 1200, 20, "#9a7450", ol(4))
      + Array.from({ length: 6 }, (_, i) => Pa(`M${-700 + i * 60},${PISO + 420} q10,-120 30,-150 q-4,80 20,150Z`, v3, ol(3))).join("");
    return { far, mid, main, fore };
  },
  ferry(op, P, r) {
    // cubierta del ferry naranja de noche: cabina con ventanas a la derecha, baranda, agua y la ciudad con la estatua de la antorcha
    const n = op.noche !== false, nar = "#e8742a";
    let far = cielo(n, P, op.tarde) + (n ? estrellas(r, 60, 500) + luna(940, 260) : sol(900, 340));
    for (let i = 0; i < 16; i++) { const w = 70 + r() * 90, h = 160 + r() * 420, x = -760 + i * 120; far += R(x, 1080 - h, w, h + 40, n ? "#0c111c" : "#6a7a8a") + ventanas(x + 10, 1100 - h, Math.max(1, Math.floor(w / 30)), Math.floor(h / 60), 14, 22, 26, 54, r, n ? 0.5 : 0, "#ffd98a"); }
    far += G("translate(-430,0)", R(-40, 900, 80, 180, "#3a5a52", ol(4)) + Pa("M-26,900 L-20,760 Q0,730 20,760 L26,900Z", "#5a8a7a", ol(4)) + Ci(0, 744, 18, "#5a8a7a", ol(3)) + [-1, 0, 1].map((k) => Li(k * 8, 730, k * 16, 712, "#5a8a7a", 5)).join("") + Li(18, 770, 40, 680, "#5a8a7a", 9) + Pa("M34,680 L46,680 L50,650 L30,650Z", "#5a8a7a") + luz(40, 648, 40, "#ffd06a", 0.9));
    const mid = R(-800, 1080, 2700, 600, grad([[0, n ? "#0a1628" : "#2a6a8a"], [1, n ? "#06101c" : "#1a4a6a"]])) + Array.from({ length: 14 }, (_, i) => Li(-800, 1110 + i * 26, 1900, 1110 + i * 26, n ? "#ffd98a" : "#ffffff", 3, `opacity="${0.08 + (i % 3) * 0.05}"`)).join("")
      + R(560, 380, 1340, 980, nar, ol(8)) + R(560, 380, 1340, 60, osc(nar, 0.3)) + R(560, 1000, 1340, 40, "#1a1a1a") + ventanas(610, 500, 12, 2, 70, 110, 104, 200, r, n ? 0.85 : 0.2, "#ffe8a0") + R(560, 320, 1340, 70, "#f0ece2", ol(6)) + Array.from({ length: 14 }, (_, i) => Li(580 + i * 96, 320, 580 + i * 96, 250, "#f0ece2", 6)).join("") + Li(560, 250, 1900, 250, "#f0ece2", 8);
    const main = R(-800, PISO - 140, 2700, 1400, grad([[0, "#5a6a62"], [1, "#2a3430"]])) + Array.from({ length: 12 }, (_, i) => Li(-800 + i * 250, PISO - 140, -1200 + i * 330, 2400, "#3a4440", 4)).join("") + R(-800, PISO - 60, 2700, 16, "#e8c83a") + R(-800, PISO + 260, 2700, 16, "#e8c83a");
    const fore = Li(-800, PISO - 330, 560, PISO - 330, "#f0ece2", 14) + Li(-800, PISO - 250, 560, PISO - 250, "#f0ece2", 8) + Array.from({ length: 9 }, (_, i) => Li(-780 + i * 160, PISO - 330, -780 + i * 160, PISO - 140, "#f0ece2", 10)).join("") + Ci(-200, PISO - 420, 60, "#e8742a", ol(6)) + Ci(-200, PISO - 420, 30, "none", `stroke="#f4f4f4" stroke-width="16"`);
    return { far, mid, main, fore };
  },
};

// ───────────── objetos de la historia ─────────────
function pizarra(x, P) {
  let s = R(x - 260, 560, 520, 340, "#a8784a", ol(7)); const pts = [[-180, 640], [-40, 610], [120, 650], [-120, 790], [60, 800], [190, 770]];
  pts.forEach(([a, b]) => { s += R(x + a - 40, b - 50, 80, 100, "#f2ede0", ol(4)) + Ci(x + a, b - 10, 18, "#8a8a90") + R(x + a - 22, b + 8, 44, 30, "#8a8a90"); });
  for (let i = 0; i < pts.length - 1; i++) s += Li(x + pts[i][0], pts[i][1] - 44, x + pts[i + 1][0], pts[i + 1][1] - 44, "#d02a2a", 4);
  return s;
}
function reloj(x, y) {
  let s = Ci(x, y, 76, "#f4efe4", ol(7)); for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; s += Li(x + Math.cos(a) * 58, y + Math.sin(a) * 58, x + Math.cos(a) * 66, y + Math.sin(a) * 66, OL, 5); }
  return s + `<g ${anim("aguja", `translate(${x},${y})`, 'data-v="40"')} transform="translate(${x},${y})">${Li(0, 0, 0, -56, "#c02a2a", 5)}</g><g ${anim("aguja", `translate(${x},${y})`, 'data-v="4"')} transform="translate(${x},${y})">${Li(0, 0, 0, -38, OL, 8)}</g>` + Ci(x, y, 7, OL);
}
function laberinto(x, y, r, tam = 300) {
  const N = 7, c = tam / N, vis = Array.from({ length: N }, () => Array(N).fill(false)), muros = new Set();
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { muros.add(`h${i},${j}`); muros.add(`v${i},${j}`); }
  const pila = [[0, 0]]; vis[0][0] = true;
  while (pila.length) { const [i, j] = pila[pila.length - 1]; const op = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => vis[i + a]?.[j + b] === false); if (!op.length) { pila.pop(); continue; } const [a, b] = op[Math.floor(r() * op.length)]; if (a === 1) muros.delete(`v${i + 1},${j}`); if (a === -1) muros.delete(`v${i},${j}`); if (b === 1) muros.delete(`h${i},${j + 1}`); if (b === -1) muros.delete(`h${i},${j}`); vis[i + a][j + b] = true; pila.push([i + a, j + b]); }
  let s = R(x - tam / 2 - 20, y - tam / 2 - 20, tam + 40, tam + 40, "#ece4d0", `${ol(5)} transform="rotate(${(r() - 0.5) * 8} ${x} ${y})"`);
  const x0 = x - tam / 2, y0 = y - tam / 2;
  for (const m of muros) { const [i, j] = m.slice(1).split(",").map(Number); if (m[0] === "h" && j > 0) s += Li(x0 + i * c, y0 + j * c, x0 + (i + 1) * c, y0 + j * c, "#2a2020", 5); if (m[0] === "v" && i > 0) s += Li(x0 + i * c, y0 + j * c, x0 + i * c, y0 + (j + 1) * c, "#2a2020", 5); }
  return s + R(x0, y0, tam, tam, "none", `stroke="#2a2020" stroke-width="6"`);
}
const autoTiempo = () => El(0, 12, 420, 34, "#000", 'opacity=".4"')
  + Pa("M-400,-40 L-400,-150 Q-380,-176 -260,-184 L-170,-262 L120,-262 L230,-184 Q370,-176 400,-130 L404,-40Z", grad([[0, "#eef2f6"], [0.5, "#b8c0ca"], [1, "#8a929c"]]), ol(7))
  + Pa("M-160,-250 L-250,-188 L-30,-188 L-30,-250Z", "#3a4a5a", ol(4)) + Pa("M-10,-250 L-10,-188 L210,-188 L118,-250Z", "#3a4a5a", ol(4))
  + Pa("M-160,-262 L-250,-400 L-60,-430 L-30,-262Z", "#c8d0d8", ol(5)) + Pa("M-10,-262 L40,-440 L230,-400 L118,-262Z", "#c8d0d8", ol(5))
  + Array.from({ length: 6 }, (_, i) => Li(-390, -140 + i * 14, -300, -140 + i * 14, "#5a626c", 5)).join("")
  + R(-330, -110, 660, 10, "#6a727c") + [-250, 250].map((cx) => Ci(cx, -36, 62, "#2a2a2e", ol(6)) + Ci(cx, -36, 28, "#9aa2ac", ol(4))).join("")
  + `<g data-a="titila" data-b="" data-v="7">${Li(-60, -200, 80, -200, "#9af0ff", 8)}${luz(10, -200, 160, "#7ae8ff", 0.7)}</g>` + R(330, -170, 60, 24, "#ff4a2a", `rx="6" ${ol(3)}`);
// terminal antiguo de tubo con una sábana de números que tiemblan (algunos se agrandan)
function terminal(x, base, s, r) {
  let n = "";
  for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) { const g = r() < 0.2; n += `<g data-a="mece" data-b="translate(${-142 + i * 35.5},${-318 + j * 40})" data-v="${((i * 3 + j * 5) % 9).toFixed(1)}"><text text-anchor="middle" font-size="${g ? 46 : 28}" font-weight="700" font-family="Courier New, monospace" fill="${g ? "#ffffff" : "#8ff3ff"}">${Math.floor(r() * 10)}</text></g>`; }
  return G(`translate(${x},${base}) scale(${s})`, Pa("M-220,-380 Q-220,-410 -190,-410 L190,-410 Q220,-410 220,-380 L200,-70 L-200,-70Z", "#e8e2d0", ol(8)) + R(-186, -372, 372, 266, "#0b3f78", `rx="26" ${ol(7)}`) + luz(0, -240, 260, "#3ab4ff", 0.5) + n
    + Pa("M-170,-350 Q-60,-366 30,-360", "none", 'stroke="#fff" stroke-width="8" opacity=".35" stroke-linecap="round"') + R(-90, -72, 180, 30, "#cfc7b2", ol(6)) + Pa("M-230,-6 L-200,-46 L200,-46 L230,-6Z", "#f2ecdc", ol(7)) + Array.from({ length: 9 }, (_, i) => R(-184 + i * 36, -36, 26, 18, i % 4 ? "#3a6f8f" : "#d8584a", 'rx="4"')).join("") + Ci(196, -26, 13, "#2a7fc0", ol(4)));
}
const letrero = (x, y, w, txt, c, tam = 38, hora = "") => R(x - w / 2, y - 44 - (hora ? 62 : 0), w, 88 + (hora ? 62 : 0), "#10272c", `rx="12" ${ol(6)}`) + `<text x="${x}" y="${y + 14}" text-anchor="middle" font-size="${tam}" font-weight="900" font-family="Arial Black, Arial, sans-serif" fill="${c}">${txt}</text>` + (hora ? `<text x="${x}" y="${y - 42}" text-anchor="middle" font-size="58" font-weight="700" font-family="Courier New, monospace" fill="#ffffff">${hora}</text>` : "");
// repisa con juguetes (osos, pelotas, trenes, cubos y robots)
function estante3(x, y, r) {
  let q = R(x, y, 330, 600, "#8a5638", ol(7)) + R(x + 18, y + 18, 294, 564, "#5a3422");
  for (let j = 0; j < 3; j++) { const b = y + 200 + j * 190; q += R(x + 8, b, 314, 22, "#a86c48", ol(5));
    for (let i = 0; i < 3; i++) { const cx = x + 68 + i * 97, k = Math.floor(r() * 5), c = ["#d8283a", "#3a8ad8", "#e8b83a", "#3aa86a", "#a85ac8"][Math.floor(r() * 5)];
      q += k === 0 ? Ci(cx, b - 34, 32, "#b8804a", ol(5)) + Ci(cx, b - 86, 28, "#b8804a", ol(5)) + Ci(cx - 22, b - 110, 11, "#b8804a", ol(4)) + Ci(cx + 22, b - 110, 11, "#b8804a", ol(4)) + Ci(cx - 9, b - 90, 4, OL) + Ci(cx + 9, b - 90, 4, OL) : k === 1 ? Ci(cx, b - 40, 38, c, ol(5)) + Pa(`M${cx - 36},${b - 46} Q${cx},${b - 20} ${cx + 36},${b - 46}`, "none", 'stroke="#fff" stroke-width="10"') : k === 2 ? R(cx - 38, b - 58, 58, 40, c, ol(5)) + R(cx + 12, b - 88, 28, 70, osc(c, 0.2), ol(5)) + R(cx - 28, b - 84, 14, 28, OL) + [-22, 6, 30].map((d) => Ci(cx + d, b - 13, 12, "#2a2a30", ol(3))).join("") : k === 3 ? R(cx - 30, b - 62, 60, 60, c, `rx="8" ${ol(5)}`) + R(cx - 20, b - 114, 40, 46, "#ffd98a", `rx="6" ${ol(5)}`) : R(cx - 28, b - 80, 56, 58, "#a8b4c0", ol(5)) + R(cx - 20, b - 118, 40, 34, c, ol(5)) + Ci(cx - 8, b - 101, 4, "#fff") + Ci(cx + 8, b - 101, 4, "#fff"); } }
  return q;
}
const tarjeta = (x, y, k) => G(`translate(${x},${y}) scale(${k})`, R(-250, -150, 500, 300, "#fffaf0", `rx="22" ${ol(9)}`) + R(-250, -150, 500, 54, "#d8283a", 'rx="20"') + tx(0, -34, "SI ALGO ME PASA,", 46, "#2a2a3a") + tx(0, 26, "PONTE EL TRAJE", 46, "#d8283a") + [70, 90, 110].map((d) => Li(-200, d, 200, d, "#b8b0a4", 5, 'stroke-dasharray="9 5"')).join(""));
// el traje sin nadie adentro: chaqueta, gorro y cinturón
const trajeVacio = (percha) => (percha ? Pa("M0,-430 q0,-44 30,-44 q26,4 20,30", "none", `stroke="${OL}" stroke-width="10" stroke-linecap="round"`) + Li(-90, -372, 90, -372, "#8a5638", 14) : "")
  + [-1, 1].map((k) => Pa(`M${k * 60},-392 L${k * 176},-196 L${k * 120},-166 L${k * 62},-262Z`, "#d8283a", ol(7)) + Pa(`M${k * 184},-206 L${k * 164},-168 L${k * 108},-142 L${k * 112},-176Z`, "#ffffff", ol(5))).join("") + Pa("M-86,-398 Q0,-430 86,-398 L124,-120 Q0,-90 -124,-120Z", "#d8283a", ol(7)) + R(-20, -404, 40, 292, "#ffffff", `rx="14" ${ol(4)}`) + Pa("M-88,-402 Q0,-352 88,-402 L70,-366 Q0,-326 -70,-366Z", "#ffffff", ol(5)) + R(-118, -222, 236, 38, "#22222a", ol(5)) + R(-30, -230, 60, 54, "#e8c35a", `rx="6" ${ol(5)}`) + R(-13, -214, 26, 22, "#22222a") + Pa("M-130,-130 Q0,-96 130,-130 L126,-96 Q0,-62 -126,-96Z", "#ffffff", ol(5));
const brillos = (x, y, d) => [0, 1, 2, 3, 4, 5].map((i) => `<g data-a="titila" data-v="${2 + i * 0.7}">${estrella(x + Math.cos(i * 1.05) * d, y + Math.sin(i * 1.05) * d * 0.8, 20 + (i % 3) * 8, "#ffe27a", ol(3))}</g>`).join("");
const SANTA = { tipo: "hombre", pelo: "calvo", colorPelo: "#f6f6f6", barba: true, piel: "#f2c4a4", ropa: "#d8283a", pantalon: "#d8283a", botas: "#22222a", zapatos: "#22222a", guantes: "#ffffff", cuello: "#ffffff", santa: true, panza: true };
const reno = (x, y, i) => `<g data-a="mece" data-b="translate(${x},${y})" data-v="${i * 2.4}" transform="translate(${x},${y})">${[[-46, 1], [-26, -1], [40, 1], [58, -1]].map(([d, k]) => Li(d, 20, d + k * 26, 86, OL, 20) + Li(d, 20, d + k * 26, 86, "#8a5a38", 11)).join("") + El(0, 0, 82, 42, "#a86e44", ol(6)) + Pa("M52,-14 L92,-86 L124,-74 L84,14Z", "#a86e44", ol(6)) + El(124, -88, 40, 25, "#b87e52", ol(6)) + Ci(162, -86, 12, i ? "#2a1a16" : "#ff3a3a", ol(4)) + (i ? "" : luz(162, -86, 80, "#ff5a4a", 0.9)) + Ci(122, -96, 6, OL) + Pa("M100,-108 L84,-168 M92,-140 L62,-158 M112,-110 L120,-172 M117,-144 L146,-162", "none", `stroke="#6a4226" stroke-width="10" stroke-linecap="round"`) + R(-20, -44, 26, 88, "#d8283a", ol(4)) + Ci(-86, -12, 14, "#fff", ol(4))}</g>`;
// ── bus con una bomba: piezas ──
const rueda = (x, y, k) => Ci(x, y, k, "#22242a", ol(7)) + Ci(x, y, k * 0.55, "#c4ccd0", ol(4)) + `<g data-a="aguja" data-b="translate(${x},${y})" data-v="70" transform="translate(${x},${y})">${[0, 60, 120].map((a) => G(`rotate(${a})`, Li(-k * 0.45, 0, k * 0.45, 0, "#6a727c", 8))).join("")}</g>`;
const bomba = (x, y, k) => G(`translate(${x},${y}) scale(${k})`, luz(0, 0, 170, "#ff3a2a", 0.9, 'data-a="blink" data-v="0"') + [-46, 0, 46].map((d) => R(d - 22, -34, 44, 112, "#d8402a", `rx="12" ${ol(5)}`) + R(d - 22, -6, 44, 12, "#8a2018")).join("") + R(-86, 10, 172, 28, "#3a3e48", `rx="8" ${ol(5)}`) + R(-54, -62, 108, 56, "#14181e", `rx="8" ${ol(5)}`) + tx(0, -20, "80", 44, "#ff4a3a") + Pa("M-54,-40 q-40,-10 -36,40 M54,-40 q40,-10 36,40", "none", 'stroke="#ffd23f" stroke-width="7"') + `<g data-a="titila" data-v="6">${Ci(70, -48, 12, "#ff3a2a", ol(3))}</g>`);
// bus chico de costado (morro a la derecha), con la conductora adelante; origen: el centro del piso
const busMini = (k, giro = 0) => G(`scale(${k}) rotate(${giro})`, R(-430, -350, 860, 300, "#e8ecee", `rx="40" ${ol(9)}`) + R(-426, -150, 852, 44, "#2f6ac0") + R(-426, -98, 852, 16, "#ff8a2a") + [-390, -240, -90, 60].map((x, i) => R(x, -310, 130, 124, "#9fd4ee", `rx="14" ${ol(6)}`) + Ci(x + 65, -226, 34, ["#c88a62", "#f0c8a4", "#8a5a3a", "#e8b890"][i], ol(5)) + Pa(`M${x + 30},-232 Q${x + 65},-292 ${x + 100},-232 Q${x + 65},-250 ${x + 30},-232Z`, ["#2a1a16", "#c8b89a", "#1a1210", "#a85a2e"][i], ol(4)) + Ci(x + 65, -212, 8, "#4a1418")).join("") + Pa("M220,-310 L392,-310 Q424,-300 426,-190 L220,-190Z", "#9fd4ee", ol(6)) + Ci(320, -232, 40, "#f2c8a6", ol(5)) + Pa("M276,-226 Q278,-300 322,-294 Q366,-292 362,-228 Q344,-262 314,-262 Q290,-258 290,-200 L278,-190Z", "#4a2c1e", ol(4)) + Ci(332, -232, 5, OL) + Ci(348, -232, 5, OL) + El(338, -212, 8, 10, "#4a1418") + R(404, -110, 26, 30, "#fff4b0", ol(4)) + rueda(-270, -40, 62) + rueda(270, -40, 62) + bomba(0, -22, 0.6));
const POLI = { tipo: "hombre", pelo: "corto", colorPelo: "#1a1412", piel: "#efc6a2", ropa: "#ffffff", chaleco: "#2c3a5a", placa: true, pantalon: "#4a4438", zapatos: "#1a1a1e" };
const PROPS = {
  // bomba_estelar: cápsula con núcleo que brilla; el porta-bomba de la misión (explica al armarla)
  bomba_estelar: { capa: "main", f: (x) => G(`translate(${x},${PISO - 480}) scale(1.8)`, El(0, 0, 200, 96, "#3a3f4a", ol(8)) + El(0, 0, 120, 70, "#2a2e38", ol(4)) + Ci(0, 0, 44, "#ffb347") + Ci(0, 0, 22, "#fff3c4") + El(0, 0, 200, 96, "none", 'stroke="#ffb347" stroke-width="5" opacity=".6"')), sobre: (x) => paso(0.3, 0.6, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], El(x, PISO - 480, 240, 130, "none", 'stroke="#ffb347" stroke-width="10"')) },
  // sol_moribundo: disco solar apagado, con manchas y un borde rojo que se enciende (fondo de la misión)
  sol_moribundo: { capa: "far", f: (x) => G(`translate(${x},${PISO - 980})`, Ci(0, 0, 300, "#b5471f", ol(6)) + Ci(0, 0, 250, "#e0782c") + Ci(-60, -40, 42, "#7a2f14") + Ci(70, 60, 30, "#7a2f14") + Ci(0, 0, 330, "none", 'stroke="#ffb347" stroke-width="10" opacity=".45"')), sobre: (x) => paso(0.5, 0.9, [0, 0, 1, 1], [0, 0, 0, 1], Ci(x, PISO - 980, 360, "none", 'stroke="#ffd07a" stroke-width="12" opacity=".6"')) },
  // nave de la obra: disco oscuro y ovalado con anillo celeste, sin forma de cohete; se enciende por etapas (explica)
  nave_alien: { capa: "main", f: (x) => G(`translate(${x},${PISO - 520})`, El(0, 0, 300, 110, "#2a3446", ol(8)) + El(0, -6, 210, 60, "#17202e", ol(4)) + El(0, 0, 300, 110, "none", 'stroke="#7fd4ff" stroke-width="6" opacity=".55"') + Ci(0, -6, 26, "#7fd4ff")), sobre: (x) => paso(0.3, 0.6, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], El(x, PISO - 520, 330, 140, "none", 'stroke="#7fd4ff" stroke-width="10"')) },
  // logograma: símbolo circular con trazos, el de la escritura de la obra; el anillo se cierra por etapas (explica)
  logograma: { capa: "main", f: (x) => G(`translate(${x},${PISO - 420})`, Ci(0, 0, 130, "#0e2a3a", ol(6)) + Ci(0, 0, 130, "none", 'stroke="#7fd4ff" stroke-width="8"') + Li(-80, 0, 80, 0, "#7fd4ff", 8) + Li(0, -80, 0, 80, "#7fd4ff", 8)), sobre: (x) => paso(0.2, 0.5, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], Ci(x, PISO - 420, 150, "none", 'stroke="#ffb020" stroke-width="10"')) },
  // campana dorada con badajo: suena solo para quien cree; queda quieta en el suelo del taller
  campana: { capa: "main", f: (x) => G(`translate(${x},${PISO - 200})`, Pa("M-70,-30 Q-70,-130 0,-140 Q70,-130 70,-30 L92,12 L-92,12Z", "#d4a017", ol(7)) + Ci(0,26,14,"#7a5a10") + Ci(-22,-78,12,"#fff3b0", 'opacity=".8"')) },
  // tren de vapor en la nieve: locomotora negra y roja con chimenea, humo, faro encendido y ruedas sobre el riel
  tren_polar: { capa: "main", f: (x) => G(`translate(${x},${PISO - 130})`, R(-420, -180, 760, 220, "#1f2a3a", ol(8)) + R(-300, -300, 180, 130, "#b8302a", ol(7)) + R(-260, -380, 100, 90, "#2a2a2a", ol(6)) + Ci(-240, -320, 48, "#2a2a2a") + R(-420, -40, 900, 60, "#c8302a", ol(6)) + El(260, -60, 150, 150, "#1f2a3a", ol(8)) + luz(360, -40, 120, "#fff2b0", 0.9) + [-300, -80, 160, 360].map((d) => Ci(d, 60, 70, "#2a2a2a", ol(6))).join("") + [0, 1, 2].map((i) => Ci(-240 + i * 50, -420 - i * 40, 40 + i * 14, "#eaf2f8", 'opacity=".6"')).join("")) },
  // tiburón toro bajo el agua: aleta dorsal, cola y ojo; queda quieto en el agua
  tiburon: { capa: "main", f: (x) => G(`translate(${x},${PISO - 150})`, Pa("M-300,0 Q-150,-110 40,-60 L210,-200 L190,-40 L300,70 L200,20 Q40,90 -120,50 Q-240,40 -300,0Z", "#7a8a94", ol(8)) + Pa("M-80,-60 L-20,-170 L40,-60Z", "#7a8a94", ol(7)) + Ci(-190, -10, 14, "#15191c") + Ci(-188, -14, 4, "#ffffff")) },
  // ── el anillo que rebobina 57 segundos ──
  // anillo gigante: un dedo toca la piedra, sale la onda y el reloj retrocede
  anillo: { capa: "main", f: () => "", sobre: (x, P, r, e) => { const y = 850, onda = [0, 1, 2].map((i) => paso(0.34 + i * 0.07, 0.62 + i * 0.07, [0, 0, 0, 0.3, 1], [0, 0, 0, 3 + i * 0.8, 0], Ci(x, y - 118, 100, "none", 'stroke="#5ae0ff" stroke-width="16"'), x, y - 118)).join("");
    return luz(x, y - 60, 320, "#5ad0ff", 0.75, 'data-a="titila" data-v="1.4"') + onda + El(x, y + 40, 128, 138, "none", `stroke="${OL}" stroke-width="56"`) + El(x, y + 40, 128, 138, "none", 'stroke="#c8d0dc" stroke-width="40"') + El(x, y + 40, 138, 148, "none", 'stroke="#f4f8ff" stroke-width="8" stroke-dasharray="150 700" stroke-dashoffset="-420"') + R(x - 78, y - 150, 156, 74, "#8a96aa", `rx="20" ${ol(8)}`) + Pa(`M${x - 58},${y - 130} L${x - 34},${y - 186} L${x + 34},${y - 186} L${x + 58},${y - 130} L${x},${y - 92}Z`, "#2aa8ff", ol(8)) + Pa(`M${x - 34},${y - 186} L${x},${y - 130} L${x + 34},${y - 186}Z`, "#a8ecff", ol(4)) + tx(x, y + 66, "57", 96, "#ffffff", `stroke="${OL}" stroke-width="16" paint-order="stroke"`) + paso(0.12, 0.32, [190, -190, 0, 1, 1], [0, 0, 0, 1, 1], paso(0.4, 0.6, [0, 0, 0, 1, 1], [150, -150, 0, 1, 0], G(`rotate(66 ${x} ${y - 190})`, R(x - 27, y - 350, 54, 166, "#f0c8a4", `rx="27" ${ol(7)}`) + R(x - 15, y - 222, 30, 32, "#ffe8d8", `rx="12" ${ol(3)}`)))) + brillos(x, y - 20, 236); } },
  // el anillo chico que salta y queda brillando en el piso
  anillo_cae: { capa: "main", f: () => "", sobre: (x) => paso(0.46, 0.62, [-260, -640, -300, 1, 0], [0, 0, 0, 1, 1], luz(x, PISO + 90, 170, "#5ad0ff", 0.9) + El(x, PISO + 100, 58, 50, "none", `stroke="${OL}" stroke-width="30"`) + El(x, PISO + 100, 58, 50, "none", 'stroke="#c8d0dc" stroke-width="19"') + Pa(`M${x - 30},${PISO + 52} L${x - 18},${PISO + 22} L${x + 18},${PISO + 22} L${x + 30},${PISO + 52} L${x},${PISO + 72}Z`, "#2aa8ff", ol(6)) + brillos(x, PISO + 70, 130), x, PISO + 80, 1) },
  // versión corta del rebobinado, al comienzo de la frase
  rebobina_corta: { capa: "main", f: () => "", sobre: (x) => paso(0.16, 0.22, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], R(-800, -500, 2700, 3100, "#2a9aff", 'opacity=".3"') + [0, 1, 2].map((i) => `<g data-a="titila" data-v="${5 + i}">${Ci(x + 540 - 540, 860, 240 + i * 150, "none", 'stroke="#8af0ff" stroke-width="14"')}</g>`).join("") + [-150, 0, 150].map((d) => Pa(`M${x + d - 60},860 l100,-84 v168Z`, "#fff", ol(9))).join("")) },
  // cápsula gigante de trofeo sobre un pedestal
  capsula: { capa: "main", f: (x) => luz(x, 860, 260, "#ffe8c0", 0.5) + R(x - 70, 1040, 140, 460, "#dfe6ea", ol(8)) + R(x - 96, 1010, 192, 44, "#ffffff", ol(7)) + `<g data-a="serp" data-b="translate(${x},860)" data-v="0" transform="translate(${x},860)">${G("rotate(-28)", R(-64, -140, 128, 280, "#fff", `rx="64" ${ol(9)}`) + Pa("M-64,0 L64,0 L64,76 Q64,140 0,140 Q-64,140 -64,76Z", "#ff7a3a", ol(7)) + R(-40, -112, 20, 86, "#ffffff", 'rx="10" opacity=".9"'))}</g>`, sobre: () => "" },
  // rebobinar: la pantalla se tiñe de azul y las flechas y el reloj van hacia atrás
  rebobina: { capa: "main", f: () => "", sobre: (x) => paso(0.42, 0.48, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], paso(0.66, 0.74, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], R(-800, -500, 2700, 3100, "#2a9aff", 'opacity=".24"') + [0, 1, 2, 3].map((i) => `<g data-a="titila" data-v="${5 + i}">${Ci(x, 800, 210 + i * 130, "none", 'stroke="#8af0ff" stroke-width="12"')}</g>`).join("") + Ci(x, 800, 150, "#f4fbff", ol(10)) + Ci(x, 800, 128, "none", 'stroke="#2a9aff" stroke-width="8" stroke-dasharray="6 28"') + `<g data-a="aguja" data-b="translate(${x},800)" data-v="-110" transform="translate(${x},800)">${Li(0, 14, 0, -100, OL, 13)}</g>` + `<g data-a="aguja" data-b="translate(${x},800)" data-v="-36" transform="translate(${x},800)">${Li(0, 10, 0, -66, "#ff5a5a", 13)}</g>` + Ci(x, 800, 15, OL) + [-1, 0].map((k) => Pa(`M${x - 190 + k * 90},800 l70,-60 v120Z`, "#fff", ol(8))).join(""))) },
  // ruleta: apuestas al 7, sale el 15, rebobinas y apuestas al 15
  ruleta: { capa: "main", f: (x) => R(x - 520, PISO - 330, 1040, 90, "#2a9a5a", `rx="44" ${ol(9)}`) + R(x - 480, PISO - 250, 960, 60, "#7a4424", `rx="24" ${ol(7)}`) + [-380, 380].map((d) => R(x + d - 34, PISO - 200, 68, 260, "#6a3a1e", ol(7))).join(""), sobre: (x) => { const y = 800, N = ["7", "", "15", "", "21", "", "3", "", "10", "", "29", ""];
    const plato = Ci(x, y, 206, "#7a4424", ol(10)) + N.map((n, i) => { const a = (i * 30 - 105) * Math.PI / 180, b = a + Math.PI / 6, m = a + Math.PI / 12; return Pa(`M${x},${y} L${x + Math.cos(a) * 180},${y + Math.sin(a) * 180} A180,180 0 0 1 ${x + Math.cos(b) * 180},${y + Math.sin(b) * 180}Z`, i % 2 ? "#1c222c" : "#d8323f", ol(4)) + (n ? tx(x + Math.cos(m) * 138, y + Math.sin(m) * 138 + 15, n, 44, "#fff") : ""); }).join("") + Ci(x, y, 66, "#ffc83d", ol(7)) + `<g data-a="aguja" data-b="translate(${x},${y})" data-v="26" transform="translate(${x},${y})">${Li(-54, 0, 54, 0, OL, 12) + Li(0, -54, 0, 54, OL, 12)}</g>`;
    const m = (-105 + 75) * Math.PI / 180, bx = x + Math.cos(m) * 96, by = y + Math.sin(m) * 96, gira = `<g data-a="aguja" data-b="translate(${x},${y})" data-v="95" transform="translate(${x},${y})">${Ci(0, -194, 18, "#fff", ol(5))}</g>`, quieta = Ci(bx, by, 20, "#fff", ol(5));
    const ficha = (n, c) => Ci(x - 226, 650, 62, c, ol(8)) + Ci(x - 226, 650, 48, "none", 'stroke="#fff" stroke-width="10" stroke-dasharray="17 15"') + tx(x - 226, 668, n, 52, "#fff");
    const marca = (ok) => Ci(x + 158, 640, 58, ok ? "#3ac86a" : "#e23b4a", ol(8)) + (ok ? Pa(`M${x + 130},642 L${x + 152},666 L${x + 188},616`, "none", 'stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"') : Li(x + 136, 618, x + 180, 662, "#fff", 18) + Li(x + 180, 618, x + 136, 662, "#fff", 18));
    return plato + paso(0.28, 0.32, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], gira) + paso(0.3, 0.34, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], paso(0.52, 0.56, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], quieta + marca(false))) + paso(0.54, 0.58, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], paso(0.76, 0.8, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], gira)) + paso(0.78, 0.82, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], quieta + marca(true)) + paso(0.6, 0.64, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], ficha("7", "#3a5ac8")) + paso(0.62, 0.7, [0, -120, 0, 0.6, 0], [0, 0, 0, 1, 1], ficha("15", "#e8932a"), x - 226, 650, 1) + paso(0.5, 0.54, [0, 0, 0, 0.5, 0], [0, 0, 0, 1, 1], paso(0.62, 0.68, [0, 0, 0, 1, 1], [0, 0, 0, 1.6, 0], Ci(x, y, 230, "none", 'stroke="#5ae0ff" stroke-width="26"') + Pa(`M${x - 40},${y} l90,-76 v152Z M${x - 130},${y} l90,-76 v152Z`, "#5ae0ff", ol(9)), x, y), x, y); } },
  // el premio: la torre de fichas sube y aparece la cifra
  premio: { capa: "main", f: (x) => [-150, -50, 50, 150].map((d, c) => Array.from({ length: 4 + c * 2 }, (_, i) => paso(0.05 + i * 0.045 + c * 0.03, 0.13 + i * 0.045 + c * 0.03, [0, -260, 0, 1, 0], [0, 0, 0, 1, 1], El(x + d, PISO - 16 - i * 27, 54, 21, "#141820") + El(x + d, PISO - 26 - i * 27, 54, 21, ["#e23b4a", "#3a5ac8", "#2a9a5a", "#e8932a"][(c + i) % 4], ol(5)) + El(x + d, PISO - 28 - i * 27, 28, 9, "#fff")).toString()).join("")).join(""), sobre: (x) => paso(0.3, 0.42, [0, 60, 0, 0.3, 0], [0, 0, 0, 1, 1], R(x - 205, 800, 410, 130, "#1f7a4a", `rx="28" ${ol(8)}`) + tx(x, 892, "$3.500", 92, "#ffe27a"), x, 865, 1) },
  // la misma cita tres veces: dos fallas y la tercera sale perfecta
  intentos: { capa: "main", f: () => "", sobre: (x) => [0, 1, 2].map((i) => { const cx = x, y = 640, ok = i === 2, sale = i < 2 ? (g) => paso(0.3 + i * 0.27, 0.35 + i * 0.27, [0, 0, 0, 1, 1], [-160, 0, -12, 0.7, 0], g, cx, y + 130) : (g) => g; return sale(paso(0.08 + i * 0.27, 0.15 + i * 0.27, [160, 0, 10, 0.6, 0], [0, 0, 0, 1, 1], R(cx - 118, y, 236, 260, ok ? "#ffe4ee" : "#f4f1ea", `rx="24" ${ol(8)}`) + R(cx - 118, y, 236, 56, ok ? "#e8487a" : "#8a96aa", `rx="22" ${ol(6)}`) + tx(cx, y + 43, `CITA ${i + 1}`, 40, "#fff") + (i === 0 ? Pa(`M${cx - 58},${y + 110} L${cx + 40},${y + 96} L${cx + 26},${y + 176} L${cx - 40},${y + 184}Z`, "#8ad0f0", ol(6)) + Pa(`M${cx + 30},${y + 172} q50,20 60,54 q-70,10 -100,-22Z`, "#8a4a2a", ol(4)) : i === 1 ? Pa(`M${cx},${y + 214} L${cx - 68},${y + 146} Q${cx - 74},${y + 92} ${cx - 34},${y + 96} L${cx},${y + 126} L${cx - 18},${y + 156} L${cx + 14},${y + 178}Z`, "#e8487a", ol(6)) + Pa(`M${cx + 8},${y + 214} L${cx + 70},${y + 146} Q${cx + 78},${y + 92} ${cx + 36},${y + 96} L${cx + 12},${y + 122} L${cx - 4},${y + 154} L${cx + 26},${y + 176}Z`, "#e8487a", ol(6)) : `<g data-a="bota" data-b="" data-v="0">${Pa(`M${cx},${y + 222} L${cx - 76},${y + 146} Q${cx - 84},${y + 88} ${cx - 38},${y + 90} Q${cx - 10},${y + 92} ${cx},${y + 118} Q${cx + 10},${y + 92} ${cx + 38},${y + 90} Q${cx + 84},${y + 88} ${cx + 76},${y + 146}Z`, "#ff3a6a", ol(7)) + El(cx - 36, y + 126, 14, 20, "#ffc0d0")}</g>`) + Ci(cx + 96, y + 246, 42, ok ? "#3ac86a" : "#e23b4a", ol(6)) + (ok ? Pa(`M${cx + 76},${y + 248} l14,16 l28,-34`, "none", 'stroke="#fff" stroke-width="12" stroke-linecap="round"') : Li(cx + 81, y + 231, cx + 111, y + 261, "#fff", 12) + Li(cx + 111, y + 231, cx + 81, y + 261, "#fff", 12)), cx, y + 130, 1)); }).join("") },
  // frasco de pastillas para el dolor que se vuelca
  pastillas: { capa: "main", f: () => "", sobre: (x) => paso(0.3, 0.55, [0, 0, 0, 1, 1], [0, 0, -112, 1, 1], R(x - 84, 700, 168, 240, "#ff9a3a", `rx="24" ${ol(9)}`) + R(x - 84, 762, 168, 116, "#fff8ec", ol(5)) + tx(x, 812, "PARA EL", 32, "#c8402a") + tx(x, 854, "DOLOR", 42, "#c8402a") + paso(0.3, 0.4, [0, 0, 0, 1, 1], [40, -160, 80, 1, 0], R(x - 96, 652, 192, 62, "#fff", `rx="14" ${ol(8)}`)), x, 860) + Array.from({ length: 12 }, (_, i) => paso(0.46 + i * 0.025, 0.72 + i * 0.022, [0, 0, 0, 0.6, 0], [-90 - (i * 47) % 230, 420 + (i % 4) * 34, 160 + i * 50, 1, 1], G(`translate(${x - 170},830) rotate(${i * 40})`, R(-30, -14, 60, 28, "#fff", `rx="14" ${ol(5)}`) + R(0, -14, 30, 28, i % 2 ? "#e23b4a" : "#3a8ae0", `rx="14" ${ol(4)}`)), x - 170, 830)).join("") },
  // foto de los dos gemelos: ella se va apagando y queda su silueta
  gemela: { capa: "main", f: () => "", sobre: (x) => { const cara = (cx, largo) => R(cx - 78, 836, 156, 110, largo ? "#e8a83a" : "#5a8a7a", `rx="44" ${ol(6)}`) + (largo ? Pa(`M${cx - 84},880 Q${cx - 96},690 ${cx},686 Q${cx + 96},690 ${cx + 84},880Z`, "#6a4028", ol(6)) : "") + Ci(cx, 780, 72, "#f2c8a6", ol(6)) + Pa(`M${cx - 74},770 Q${cx - 60},694 ${cx},696 Q${cx + 64},694 ${cx + 74},770 Q${cx + 20},728 ${cx - 74},770Z`, "#6a4028", ol(5)) + [-1, 1].map((k) => El(cx + k * 27, 784, 15, 18, "#fff", ol(3)) + Ci(cx + k * 27, 786, 8, OL)).join("") + Pa(`M${cx - 22},820 Q${cx},842 ${cx + 22},820`, "none", `stroke="${OL}" stroke-width="7" stroke-linecap="round"`);
    return R(x - 230, 640, 460, 340, "#8a5a34", `rx="16" ${ol(9)}`) + R(x - 202, 668, 404, 284, "#d8ecf4", ol(5)) + cara(x - 98, false) + Pa(`M${x + 20},950 Q${x + 26},850 ${x + 98},850 Q${x + 176},850 ${x + 180},950Z`, "#9ab4c4") + Ci(x + 98, 780, 74, "#9ab4c4") + paso(0.42, 0.72, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], cara(x + 98, true)); } },
  // la botella se rompe en la cabeza del que dispara
  botellazo: { capa: "main", f: () => "", sobre: (x) => paso(0.46, 0.6, [-240, -90, 60, 1, 0], [0, 0, -40, 1, 1], paso(0.62, 0.64, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], Pa(`M${x + 20},560 h44 v70 q34,20 34,64 v110 h-112 v-110 q0,-44 34,-64Z`, "#3aa86a", ol(8)) + R(x - 14, 700, 112, 60, "#fff4d0", ol(4))), x + 40, 740) + paso(0.62, 0.65, [0, 0, 0, 0.2, 0], [0, 0, 0, 1, 1], paso(0.7, 0.8, [0, 0, 0, 1, 1], [0, 0, 0, 1.6, 0], estrella(x, 740, 120, "#ffd23f", ol(8)), x, 740), x, 740) + Array.from({ length: 11 }, (_, i) => { const a = -Math.PI * i / 10; return paso(0.62, 0.64, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], paso(0.63, 0.92, [0, 0, 0, 1, 1], [Math.cos(a) * 260, Math.sin(a) * 180 + 260, 300, 1, 1], Pa(`M${x},740 l34,-16 l10,40Z`, i % 2 ? "#3aa86a" : "#8ae0b0", ol(4)), x, 740)); }).join("") },
  // lo recuerda todo: burbuja con las veces que él rebobinó
  recuerda: { capa: "main", f: () => "", sobre: (x) => paso(0.45, 0.6, [-60, 60, 0, 0.2, 0], [0, 0, 0, 1, 1], Ci(x - 112, 926, 13, "#fff", ol(5)) + Ci(x - 88, 892, 20, "#fff", ol(6)) + R(x - 150, 640, 300, 236, "#fff", `rx="92" ${ol(9)}`) + [0, 1].map((i) => paso(0.58 + i * 0.12, 0.66 + i * 0.12, [0, 0, 0, 0.3, 0], [0, 0, 0, 1, 1], Ci(x - 66 + i * 132, 744, 56, "#bfeaff", ol(5)) + Ci(x - 66 + i * 132, 740, 30, "#f2c8a6", ol(4)) + Pa(`M${x - 98 + i * 132},738 q32,-54 64,0 q-32,-18 -64,0Z`, "#6a4028", ol(3)) + Pa(`M${x - 102 + i * 132},834 l30,-22 v14 h54 v16 h-54 v14Z`, "#2a9aff", ol(4)), x - 66 + i * 132, 744, 1)).join(""), x - 150, 880, 1) },
  // caja fuerte en la pared: los números se marcan solos y la manilla empieza a girar
  caja_secreta: { capa: "main", f: (x) => R(x - 270, -500, 1700, 1836, "#7a4a2c", ol(9)) + [-150, 30, 210, 390, 570].map((d) => Li(x + d, -500, x + d, 1330, "#5e3720", 7)).join("") + R(x - 226, 594, 452, 422, "#4a2c1a", `rx="14" ${ol(7)}`), sobre: (x) => luz(x, 800, 330, "#ffe08a", 0.4) + R(x - 190, 630, 380, 350, "#5a6678", `rx="26" ${ol(11)}`) + R(x - 160, 660, 320, 290, "#7a889c", `rx="18" ${ol(6)}`) + R(x - 130, 684, 260, 82, "#0e1a14", `rx="10" ${ol(6)}`) + ["5", "3", "5", "7", "8"].map((n, i) => paso(0.18 + i * 0.13, 0.2 + i * 0.13, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], tx(x - 96 + i * 48, 746, n, 60, "#4af08a"))).join("") + paso(0.82, 1, [0, 0, 0, 1, 1], [0, 0, 70, 1, 1], Ci(x, 860, 66, "#c8d0dc", ol(8)) + [0, 60, 120].map((a) => G(`rotate(${a} ${x} 860)`, Li(x - 62, 860, x + 62, 860, "#3a4454", 15))).join("") + Ci(x, 860, 20, "#ffc83d", ol(5)), x, 860) + [700, 900].map((y) => R(x + 176, y, 34, 60, "#3a4454", `rx="8" ${ol(5)}`)).join("") },
  // ── el bus que no puede bajar de 80 ──
  // bus a tamaño real: el personaje va adentro y se ve por su ventana; la bomba parpadea debajo
  bus_bomba: { capa: "main", f: (x) => R(x - 640, PISO - 790, 1240, 720, "#7a8894", 'rx="60"') + [-560, -290, -20].map((d, i) => G(`translate(${x + d + 120},${PISO - 90}) scale(.82)`, `<g data-a="bota" data-b="" data-v="${i}">${Ci(0, -560, 100, ["#c88a62", "#8a5a3a", "#f0c8a4"][i], ol(6)) + Pa("M-104,-570 Q-90,-690 0,-684 Q92,-690 104,-570 Q60,-630 0,-622 Q-60,-630 -104,-570Z", ["#1a1210", "#2a1a16", "#c8c0b8"][i], ol(5)) + [-1, 1].map((k) => El(k * 38, -566, 24, 29, "#fff", ol(4)) + Ci(k * 38, -562, 12, OL)).join("") + El(0, -500, 18, 22, "#4a1418", ol(4)) + R(-90, -455, 180, 300, ["#e8a83a", "#c84a6a", "#5a8a5a"][i], `rx="50" ${ol(6)}`)}</g>`)).join(""),
    sobre: (x) => { const v = [[-590, 240], [-320, 240], [-50, 240], [220, 330]].map(([d, w]) => `M${x + d},${PISO - 745} h${w} v300 h${-w}Z`).join(" ");
      return `<g data-a="bota" data-b="" data-v="0">${bomba(x - 20, PISO - 6, 1.05) + Pa(`M${x - 600},${PISO - 810} L${x + 540},${PISO - 810} Q${x + 610},${PISO - 800} ${x + 620},${PISO - 420} L${x + 620},${PISO - 90} L${x - 640},${PISO - 90} L${x - 640},${PISO - 770} Q${x - 640},${PISO - 810} ${x - 600},${PISO - 810}Z ${v}`, "#eef1f2", `fill-rule="evenodd" ${ol(9)}`) + R(x - 636, PISO - 400, 1252, 80, "#2f6ac0") + R(x - 636, PISO - 304, 1252, 26, "#ff8a2a") + [[-590, 240], [-320, 240], [-50, 240], [220, 330]].map(([d, w]) => Pa(`M${x + d + 20},${PISO - 480} L${x + d + 110},${PISO - 725}`, "none", 'stroke="#fff" stroke-width="16" opacity=".35" stroke-linecap="round"')).join("") + R(x + 580, PISO - 240, 44, 60, "#fff4b0", ol(5))}</g>` + rueda(x - 400, PISO - 60, 100) + rueda(x + 380, PISO - 60, 100); } },
  // corte en el piso: se ve la bomba escondida debajo de los pasajeros
  bomba_oculta: { capa: "main", f: () => "", sobre: (x) => paso(0.2, 0.34, [0, 0, 0, 0.1, 0], [0, 0, 0, 1, 1], Ci(x, PISO + 130, 176, "#1c222c", ol(10)) + Ci(x, PISO + 130, 158, "none", 'stroke="#ffd23f" stroke-width="12" stroke-dasharray="34 22"') + bomba(x, PISO + 126, 1.1), x, PISO + 130, 1) },
  // velocímetro: la aguja cae hacia 80, tiembla en el borde y vuelve a subir
  velocimetro: { capa: "main", f: () => "", sobre: (x) => { const y = 850, a = (v) => -120 + v * 240 / 140, p = (v, q) => { const t = (a(v) - 90) * Math.PI / 180; return [x + Math.cos(t) * q, y + Math.sin(t) * q]; };
    const arco = (v0, v1, c) => { const [x0, y0] = p(v0, 142), [x1, y1] = p(v1, 142); return Pa(`M${x0},${y0} A142,142 0 ${a(v1) - a(v0) > 180 ? 1 : 0} 1 ${x1},${y1}`, "none", `stroke="${c}" stroke-width="30"`); };
    return Ci(x, y, 186, "#14181e", ol(10)) + arco(0, 80, "#f0384a") + arco(80, 140, "#3ac86a") + [0, 20, 40, 60, 80, 100, 120, 140].map((v) => Li(...p(v, 126), ...p(v, 158), "#fff", v === 80 ? 14 : 6)).join("") + tx(...p(80, 92), "80", 52, "#ffffff") + paso(0.3, 0.55, [0, 0, 0, 1, 1], [0, 0, a(81) - a(118), 1, 1], paso(0.66, 0.8, [0, 0, 0, 1, 1], [0, 0, a(100) - a(81), 1, 1], G(`rotate(${a(118)} ${x} ${y})`, Li(x, y + 26, x, y - 128, "#ff8a2a", 15)), x, y), x, y) + Ci(x, y, 24, "#ff8a2a", ol(5)) + tx(x, y + 100, "KM/H", 40, "#cfd6de") + paso(0.5, 0.55, [0, 0, 0, 0.7, 0], [0, 0, 0, 1, 1], paso(0.68, 0.74, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], `<g data-a="titila" data-v="14">${Ci(x, y, 200, "none", 'stroke="#ff3a2a" stroke-width="20"')}</g>`, x, y), x, y); } },
  // el policía salta de un auto descapotable a la puerta del bus
  salto_auto: { capa: "main", f: () => "", sobre: (x, P) => { const y = PISO + 250; const auto = G(`translate(${x - 250},${y})`, Pa("M-330,-60 Q-330,-150 -190,-160 L-120,-160 L-96,-150 L60,-150 L120,-236 L140,-230 L110,-150 Q320,-140 340,-60Z", "#2f7a4a", ol(9)) + R(-90, -196, 130, 60, "#8a5638", `rx="16" ${ol(5)}`) + R(300, -110, 40, 26, "#fff4b0", ol(4)) + rueda(-200, -44, 58) + rueda(210, -44, 58));
    const poli = G(`translate(${x - 270},${y - 60}) scale(.86)`, personaje({ ...POLI, emocion: "decidido" }, P, 3));
    return paso(0, 0.3, [-900, 0, 0, 1, 1], [0, 0, 0, 1, 1], auto) + paso(0.3, 0.34, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], paso(0.68, 0.74, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], paso(0.32, 0.66, [0, 0, 0, 1, 1], [330, 0, 0, 1, 1], paso(0.32, 0.5, [0, 0, 0, 1, 1], [0, -230, -16, 1, 1], paso(0.5, 0.66, [0, 0, 0, 1, 1], [0, 90, 30, 1, 1], poli, x, y - 300), x, y - 300)))); } },
  // el disparo: fogonazo y susto
  disparo: { capa: "main", f: () => "", sobre: (x) => paso(0.44, 0.48, [0, 0, 0, 0.1, 0], [0, 0, 0, 1, 1], paso(0.5, 0.62, [0, 0, 0, 1, 1], [0, 0, 20, 1.5, 0], estrella(x, 1150, 130, "#ff8a2a", ol(8)) + estrella(x, 1150, 74, "#fff4b0"), x, 1150), x, 1150) },
  // volante gigante delante de la conductora y tablero que vibra
  volante: { capa: "main", f: () => "", sobre: (x) => R(-800, PISO - 210, 2700, 1300, "#39414e", ol(9)) + R(-800, PISO - 236, 2700, 40, "#566070", ol(6)) + [0, 1, 2, 3].map((i) => Ci(760 + i * 70, PISO - 130, 22, ["#ff4a3a", "#ffd23f", "#4ad88a", "#5ab8ff"][i], `${ol(4)} data-a="titila" data-v="${3 + i}"`)).join("") + `<g data-a="mece" data-b="translate(${x},${PISO - 60})" data-v="0" transform="translate(${x},${PISO - 60})">${El(0, 0, 250, 190, "none", `stroke="${OL}" stroke-width="50"`) + El(0, 0, 250, 190, "none", 'stroke="#20242c" stroke-width="32"') + Li(-230, 0, 230, 0, "#20242c", 30) + Li(0, 0, 0, 180, "#20242c", 30) + Ci(0, 0, 58, "#4a5262", ol(6))}</g>` },
  // el coche de bebé en medio de la calle: el bus lo golpea y vuelan latas
  coche_latas: { capa: "main", f: () => "", sobre: (x) => { const cy = PISO + 60, coche = G(`translate(${x + 180},${cy})`, Pa("M-110,-110 L110,-110 Q104,-20 40,-10 L-50,-10 Q-104,-20 -110,-110Z", "#e85a8a", ol(7)) + Pa("M-10,-110 L-10,-240 Q110,-230 110,-110Z", "#c83a6a", ol(7)) + Li(-110, -110, -170, -180, OL, 12) + Ci(-60, 14, 34, "#22242a", ol(5)) + Ci(60, 14, 34, "#22242a", ol(5)));
    return paso(0, 0.44, [500, 0, 0, 1, 1], [0, 0, 0, 1, 1], paso(0.44, 0.5, [0, 0, 0, 1, 1], [120, -120, 60, 0.8, 0], coche, x + 180, cy - 80)) + Array.from({ length: 14 }, (_, i) => { const a = -Math.PI * (0.06 + i * 0.066), d = 260 + (i * 71) % 240; return paso(0.44, 0.47, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], paso(0.45, 0.72, [0, 0, 0, 0.6, 1], [Math.cos(a) * d - 60, Math.sin(a) * d, 200 + i * 60, 1.25, 1], paso(0.72, 1, [0, 0, 0, 1, 1], [0, 420, 160, 1, 1], R(x + 156, cy - 130, 44, 70, ["#e23b3b", "#3ab46a", "#ffd23f", "#5ab8ff"][i % 4], `rx="8" ${ol(5)}`) + R(x + 156, cy - 130, 44, 12, "#dfe4ea", ol(3)) + R(x + 156, cy - 72, 44, 12, "#dfe4ea", ol(3)), x + 178, cy - 95), x + 178, cy - 95)); }).join("") + paso(0, 0.46, [-1200, 0, 0, 1, 1], [-330, 0, 0, 1, 1], paso(0.46, 0.9, [0, 0, 0, 1, 1], [170, 0, 0, 1, 1], G(`translate(${x},${cy + 40})`, `<g data-a="bota" data-b="" data-v="0">${busMini(0.95)}</g>`))) + paso(0.44, 0.48, [0, 0, 0, 0.3, 0], [0, 0, 0, 1, 1], paso(0.5, 0.6, [0, 0, 0, 1, 1], [0, 0, 0, 1.6, 0], estrella(x + 180, cy - 110, 130, "#ffd23f", ol(8)), x + 180, cy - 110), x + 180, cy - 110); } },
  // el tramo que falta: la medida aparece sobre el vacío mientras el bus se acerca
  tramo_falta: { capa: "main", f: () => paso(0, 0.95, [-700, 0, 0, 1, 1], [0, 0, 0, 1, 1], G("translate(20,1512)", busMini(0.78))), sobre: () => G("translate(0,250)", paso(0.3, 0.48, [0, 0, 0, 0.1, 0], [0, 0, 0, 1, 1], Li(350, 1130, 750, 1130, "#f0384a", 14) + Pa("M350,1130 l44,-32 v64Z M750,1130 l-44,-32 v64Z", "#f0384a", ol(4)) + R(420, 960, 260, 116, "#f0384a", `rx="24" ${ol(7)}`) + tx(550, 1042, "15 m", 80, "#fff"), 550, 1130, 1) + `<g data-a="titila" data-v="7">${Pa("M550,1400 L640,1560 L460,1560Z", "#ffd23f", ol(9)) + tx(550, 1542, "!", 110, OL)}</g>`) },
  // el bus acelera, vuela sobre el vacío y cae al otro lado
  salto_bus: { capa: "main", f: () => "", sobre: () => G("translate(0,250)", paso(0, 0.3, [-760, 0, 0, 1, 1], [0, 0, 0, 1, 1], paso(0.3, 0.86, [0, 0, 0, 1, 1], [860, 0, 0, 1, 1], paso(0.3, 0.56, [0, 0, 0, 1, 1], [0, -250, -13, 1, 1], paso(0.58, 0.84, [0, 0, 0, 1, 1], [0, 250, 17, 1, 1], G("translate(120,1262)", `<g data-a="bota" data-b="" data-v="0">${busMini(0.82)}</g>`), 120, 1150), 120, 1150))) + paso(0.82, 0.86, [0, 0, 0, 0.3, 0], [0, 0, 0, 1, 1], paso(0.88, 1, [0, 0, 0, 1, 1], [0, 0, 0, 1.5, 0], [-150, -50, 60, 160].map((d) => Ci(980 + d, 1250, 60, "#e8e0d0")).join(""), 980, 1250), 980, 1250) + [0, 1, 2, 3, 4].map((i) => paso(0.34 + i * 0.03, 0.6 + i * 0.04, [0, 0, 0, 1, 1], [40 - i * 30, 620, 300, 1, 0], R(320 + i * 26, 1290, 34, 26, "#a8a498", ol(4)), 340, 1300)).join("")) },
  // vueltas en la pista: el bus da la vuelta y la huella dibuja el círculo
  vueltas: { capa: "main", f: (x) => El(x, PISO + 90, 470, 130, "none", 'stroke="#2a2c32" stroke-width="22" stroke-dasharray="60 26"') + `<g data-a="gira" data-v="4" stroke="#ffd23f" stroke-width="13" stroke-dasharray="70 60" fill="none"><ellipse cx="${x}" cy="${PISO + 90}" rx="470" ry="130"/></g>`, sobre: (x) => paso(0, 1, [-720, 0, 0, 1, 1], [260, 0, 0, 1, 1], G(`translate(${x},${PISO + 60})`, `<g data-a="bota" data-b="" data-v="0">${busMini(0.95)}</g>`)) },
  // debajo del bus: la barriga de metal, las ruedas, la bomba y el tanque que se rompe
  bajo_bus: { capa: "main", f: (x) => R(x - 430, PISO + 4, 640, 34, "#ffd23f", `rx="12" ${ol(6)}`) + [-360, -120, 120].map((d) => Ci(x + d, PISO + 50, 24, "#22242a", ol(5))).join("") + Li(x + 210, PISO + 20, 1700, PISO - 60, OL, 10), sobre: (x) => R(-800, -500, 2700, PISO - 500 + 500, "#3a4658", ol(9)) + R(-800, PISO - 560, 2700, 60, "#2a3442", ol(6)) + [-400, -150, 120, 400, 700].map((d) => Ci(540 + d, PISO - 530, 11, "#7a8a9c", ol(3))).join("") + rueda(-20, PISO - 170, 170) + rueda(1110, PISO - 170, 170) + bomba(330, PISO - 420, 1.15) + R(600, PISO - 510, 330, 150, "#8a96a4", `rx="40" ${ol(8)}`) + tx(765, PISO - 414, "GASOLINA", 48, "#2a3442") + paso(0.46, 0.52, [0, 0, 0, 0.2, 0], [0, 0, 0, 1, 1], estrella(872, PISO - 366, 54, "#ffd23f", ol(6)) + Li(848, PISO - 380, 888, PISO - 350, OL, 9), 872, PISO - 366, 1) + paso(0.52, 0.7, [0, -120, 0, 1, 0], [0, 0, 0, 1, 1], Pa(`M856,${PISO - 350} Q848,${PISO - 160} 832,${PISO + 40} L916,${PISO + 40} Q894,${PISO - 160} 888,${PISO - 350}Z`, "#ffb43a", ol(5)) + El(874, PISO + 44, 150, 26, "#ffb43a", ol(5)), 872, PISO - 350) },
  // la aguja de la gasolina baja hasta vacío
  sin_gasolina: { capa: "main", f: () => "", sobre: (x) => { const y = 830; return R(x - 170, y - 130, 340, 250, "#14181e", `rx="30" ${ol(9)}`) + Pa(`M${x - 120},${y + 40} A130,130 0 0 1 ${x + 120},${y + 40}`, "none", 'stroke="#4a5262" stroke-width="18"') + tx(x - 118, y + 96, "0", 50, "#ff4a3a") + tx(x + 118, y + 96, "MÁX", 36, "#cfd6de") + paso(0.05, 0.6, [0, 0, 0, 1, 1], [0, 0, -84, 1, 1], G(`rotate(20 ${x} ${y + 60})`, Li(x, y + 60, x, y - 60, "#ff8a2a", 13)), x, y + 60) + Ci(x, y + 60, 18, "#ff8a2a", ol(4)) + paso(0.58, 0.62, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], `<g data-a="titila" data-v="12">${R(x - 182, y - 142, 364, 274, "none", 'rx="36" stroke="#ff3a2a" stroke-width="18"')}</g>`); } },
  // cámara escondida en el techo del bus: se enciende el ojo rojo y su mirada cae sobre ellos
  camara_espia: { capa: "main", f: () => "", sobre: (x) => paso(0.5, 0.6, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], Pa(`M${x - 20},700 L${x - 760},1500 L${x - 130},1560Z`, "#ff3a2a", 'opacity=".22"')) + R(x - 14, 480, 28, 90, "#3a3e48", ol(5)) + G(`rotate(-34 ${x} 640)`, R(x - 110, 580, 200, 116, "#2a2e38", `rx="22" ${ol(8)}`) + Ci(x - 118, 638, 50, "#14181e", ol(7)) + Ci(x - 118, 638, 24, "#5a6472")) + paso(0.46, 0.54, [0, 0, 0, 0.3, 0], [0, 0, 0, 1, 1], luz(x - 98, 704, 170, "#ff3a2a", 1) + Ci(x - 98, 704, 26, "#ff3a2a", ol(4)) + `<g data-a="titila" data-v="8">${Ci(x + 60, 560, 14, "#ff3a2a", ol(3))}</g>`, x - 98, 704, 1) },
  // ── ponerse el traje te cambia la vida (una comedia navideña) ──
  // el traje icónico: si alguien se transforma, vuela hasta él y se le pega; si no, cuelga de una percha y brilla
  traje_rojo: { capa: "main", f: () => "", sobre: (x, P, r, e) => { const o = (e.personajes || [])[0] || {};
    if (!o.cambia) return `<g data-a="mece" data-b="translate(${x},${PISO - 60})" data-v="1" transform="translate(${x},${PISO - 60})">${trajeVacio(true)}</g>` + brillos(x, PISO - 330, 240);
    return paso(0.5, 0.52, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], paso(0.02, 0.46, [330, -250, 34, 0.8, 1], [0, 0, 0, 1, 1], G(`translate(${x},${PISO - 60})`, trajeVacio(false)), x, PISO - 300)) + paso(0.46, 0.5, [0, 0, 0, 0.4, 0], [0, 0, 0, 1, 1], paso(0.5, 0.62, [0, 0, 0, 1, 1], [0, 0, 0, 1.8, 0], luz(x, PISO - 360, 420, "#fff4c0", 1), x, PISO - 360), x, PISO - 360) + paso(0.5, 0.56, [0, 0, 0, 0.6, 0], [0, 0, 0, 1, 1], brillos(x, PISO - 400, 330), x, PISO - 400); } },
  // el hombre de rojo resbala del techo, cae a la nieve y se desvanece
  santa_cae: { capa: "mid", f: (x, P) => paso(0.55, 0.82, [0, 0, 0, 1, 1], [-60, 640, -150, 1, 1], paso(0.8, 0.86, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], `<g data-a="mece" data-b="translate(${x},640)" data-v="3" transform="translate(${x},640)">${G("scale(.56)", personaje({ ...SANTA, emocion: "sorpresa" }, P, 3))}</g>`), x, 480), sobre: (x) => paso(0.8, 0.88, [0, 0, 0, 0.2, 0], [0, 0, 0, 1, 1], paso(0.88, 0.99, [0, 0, 0, 1, 1], [0, 0, 0, 1.4, 0], [-1, 0, 1].map((k) => Ci(x - 60 + k * 90, PISO - 60 - (k ? 0 : 40), 80, "#ffffff", 'opacity=".9"')).join(""), x - 60, PISO - 60), x - 60, PISO - 60) },
  // queda el traje en la nieve y su tarjeta sale volando hacia el que mira
  traje_nieve: { capa: "main", f: (x) => El(x, PISO - 10, 210, 34, "#b8c8ea") + G(`translate(${x},${PISO + 40}) rotate(-6) scale(.8,.62)`, trajeVacio(false)) + brillos(x, PISO - 150, 200), sobre: (x) => paso(0.24, 0.42, [0, 300, -30, 0.1, 0], [0, 0, -4, 1, 1], tarjeta(x, 880, 0.9), x, 880, 1) },
  // trineo con renos que cruza el cielo (el personaje va sentado adentro)
  trineo_vuela: { capa: "main", f: (x) => [0, 1, 2].map((i) => reno(x + 330 + i * 200, PISO - 250 - i * 70, 2 - i)).join("") + Li(x + 150, PISO - 150, x + 700, PISO - 360, "#e8c35a", 7) + `<g data-a="mece" data-b="translate(${x - 190},${PISO - 190})" data-v="0" transform="translate(${x - 190},${PISO - 190})">${Pa("M-110,110 Q-170,-150 0,-190 Q150,-150 100,110Z", "#8a5a38", ol(7)) + R(-60, -250, 80, 80, "#3aa86a", ol(5)) + R(-26, -250, 14, 80, "#fff") + R(20, -236, 70, 66, "#5ab8ff", ol(5))}</g>`,
    sobre: (x) => Pa(`M${x - 300},${PISO - 200} Q${x - 330},${PISO - 40} ${x - 210},${PISO - 20} L${x + 150},${PISO - 20} Q${x + 230},${PISO - 30} ${x + 216},${PISO - 150} Q${x + 190},${PISO - 210} ${x + 160},${PISO - 150} Q${x + 60},${PISO - 110} ${x - 160},${PISO - 130}Z`, "#c8202e", ol(8)) + Pa(`M${x - 270},${PISO - 150} Q${x - 100},${PISO - 80} ${x + 180},${PISO - 110}`, "none", 'stroke="#ffd86a" stroke-width="12" stroke-linecap="round"') + Pa(`M${x - 300},${PISO + 30} L${x + 170},${PISO + 30} Q${x + 290},${PISO + 20} ${x + 270},${PISO - 80}`, "none", `stroke="${OL}" stroke-width="26" stroke-linecap="round"`) + Pa(`M${x - 300},${PISO + 30} L${x + 170},${PISO + 30} Q${x + 290},${PISO + 20} ${x + 270},${PISO - 80}`, "none", 'stroke="#ffd86a" stroke-width="13" stroke-linecap="round"') + [-190, 90].map((d) => Li(x + d, PISO - 20, x + d, PISO + 30, OL, 14)).join("") + brillos(x - 420, PISO - 60, 170) },
  // cientos de duendes que se asoman por filas
  duendes: { capa: "main", f: (x, P, r) => [0, 1].map((j) => Array.from({ length: 7 }, (_, i) => { const cx = -60 + i * 200 + j * 90, y = PISO - 330 + j * 130, c = ["#2f8a4a", "#d8283a", "#3a7ac8", "#e8a83a"][(i + j) % 4], pl = ["#f2c4a4", "#b87a52", "#e0a884", "#8a5a3a"][(i * 3 + j) % 4]; return paso(0.12 + ((i * 5 + j * 3) % 7) * 0.05, 0.22 + ((i * 5 + j * 3) % 7) * 0.05, [0, 220, 0, 1, 0], [0, 0, 0, 1, 1], `<g data-a="bota" data-b="translate(${cx},${y})" data-v="${i + j * 2}" transform="translate(${cx},${y})">${R(-46, 50, 92, 170, c, `rx="30" ${ol(6)}`) + [-1, 1].map((k) => Pa(`M${k * 50},-6 L${k * 98},-34 L${k * 52},30Z`, pl, ol(5))).join("") + Ci(0, 6, 60, pl, ol(6)) + [-1, 1].map((k) => El(k * 21, 0, 13, 16, "#fff", ol(3)) + Ci(k * 21, 2, 7, OL)).join("") + Pa("M-18,32 Q0,48 18,32", "none", `stroke="${OL}" stroke-width="5" stroke-linecap="round"`) + Pa("M-58,-24 Q-30,-130 44,-122 Q30,-70 58,-24Z", c, ol(6)) + Ci(46, -122, 13, "#ffd86a", ol(4)) + R(-62, -36, 124, 22, "#ffffff", `rx="11" ${ol(4)}`)}</g>`, cx, y, 1); }).join("")).join("") },
  // la lupa recorre la tarjeta y hace legible lo que nadie leyó
  letra_chica: { capa: "main", f: () => "", sobre: (x) => { const y = 860; return tarjeta(x, y, 1) + paso(0.12, 0.42, [330, 330, 20, 1, 1], [0, 0, 0, 1, 1], Li(x + 96, y + 190, x + 214, y + 330, OL, 46) + Li(x + 96, y + 190, x + 214, y + 330, "#8a5638", 30) + Ci(x, y + 90, 152, "#eaf6ff", ol(12)) + Ci(x, y + 90, 138, "none", 'stroke="#e8c35a" stroke-width="14"') + paso(0.42, 0.54, [0, 0, 0, 0.2, 0], [0, 0, 0, 1, 1], tx(x, y + 76, "PARA", 58, "#d8283a") + tx(x, y + 134, "SIEMPRE", 50, "#d8283a"), x, y + 90, 1) + Pa(`M${x - 96},${y + 20} Q${x - 70},${y - 22} ${x - 20},${y - 34}`, "none", 'stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".9"')); } },
  // credencial: tu foto se tacha y aparece la de Papá Noel
  identidad: { capa: "main", f: () => "", sobre: (x, P, r, e) => { const id = "idn" + NID++, y = 850, o = { ...e.personajes[0], x: 0, santa: false, cuello: undefined, guantes: undefined, ropa: "#4a6a9a", emocion: "feliz" }; delete o.cambia; delete o.emocion2; DEF.push(`<clipPath id="${id}"><rect x="-84" y="-100" width="168" height="200" rx="16"/></clipPath>`);
    const foto = (q) => `<g transform="translate(-150,14)">${R(-90, -106, 180, 212, "#cfe4f4", `rx="18" ${ol(6)}`)}<g clip-path="url(#${id})">${G("translate(0,344) scale(.62)", personaje({ ...q, pose: "parado" }, P, 3))}</g></g>`, on = [0, 0, 0, 1, 1], off = [0, 0, 0, 1, 0];
    return G(`translate(${x},${y})`, R(-290, -180, 580, 340, "#ffffff", `rx="28" ${ol(9)}`) + R(-290, -180, 580, 56, "#3a6aa8", 'rx="26"') + tx(0, -138, "IDENTIDAD", 40, "#fff") + paso(0.56, 0.58, on, off, foto(o) + tx(120, -28, "TÚ", 74, "#2a2a3a")) + paso(0.24, 0.4, [0, 0, 0, 0, 0], [0, 0, 0, 1, 1], paso(0.56, 0.58, on, off, Li(-240, 96, 230, -90, "#f0384a", 22)), 0, 0, 1) + paso(0.56, 0.66, [0, 0, 0, 0.8, 0], on, foto({ ...SANTA, emocion: "feliz" }) + tx(120, -44, "PAPÁ", 62, "#d8283a") + tx(120, 24, "NOEL", 62, "#d8283a"), 0, 0, 1) + paso(0.72, 0.8, [0, 0, -30, 2.2, 0], [0, 0, -8, 1, 1], R(-16, 58, 280, 70, "none", 'stroke="#2f8a4a" stroke-width="9" rx="12"') + tx(124, 110, "PARA SIEMPRE", 34, "#2f8a4a"), 124, 94)); } },
  // calendario de pared: los meses se arrancan uno tras otro
  calendario: { capa: "mid", f: (x) => { const y = 800; return R(x - 170, y - 190, 340, 420, "#ffffff", `rx="18" ${ol(8)}`) + R(x - 170, y - 190, 340, 84, "#d8283a", `rx="16" ${ol(6)}`) + [-90, 90].map((d) => R(x + d - 9, y - 220, 18, 60, "#8a8f9a", `rx="8" ${ol(4)}`)).join("") + tx(x, y - 130, "MESES", 48, "#fff") + tx(x, y + 120, "11", 210, "#2a2a3a"); }, sobre: (x) => [0, 1, 2, 3].map((i) => paso(0.45 + i * 0.1, 0.72 + i * 0.1, [0, 0, 0, 1, 0.98], [-260 + i * 170, 760, 70 - i * 50, 0.8, 0], paso(0.44 + i * 0.1, 0.45 + i * 0.1, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], R(x - 150, 710, 300, 300, "#fff8ec", ol(6)) + tx(x, 920, String(10 - i), 190, "#8a8f9a")), x, 860)).join("") },
  // balanza de la consulta: la aguja sube sola
  balanza: { capa: "mid", f: (x) => { const y = 800; return R(x - 24, y + 100, 48, 560, "#b8c4d0", ol(6)) + Ci(x, y, 170, "#ffffff", ol(9)) + Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (0.85 + i * 0.108); return Li(x + Math.cos(a) * 140, y + Math.sin(a) * 140, x + Math.cos(a) * (i % 3 ? 122 : 108), y + Math.sin(a) * (i % 3 ? 122 : 108), i > 8 ? "#f0384a" : OL, 8); }).join("") + paso(0.18, 0.5, [0, 0, -78, 1, 1], [0, 0, 78, 1, 1], Li(x, y, x, y - 112, "#f0384a", 14), x, y) + Ci(x, y, 18, OL) + paso(0.44, 0.54, [0, 0, 0, 0, 0], [0, 0, 0, 1, 1], R(x - 132, y + 36, 264, 84, "#f0384a", `rx="22" ${ol(6)}`) + tx(x, y + 98, "+20 KILOS", 46, "#fff"), x, y + 78, 1); } },
  // espejo donde se afeita: la hoja baja, queda limpio y la barba vuelve de golpe
  afeitada: { capa: "mid", f: (x, P, r, e) => { const id = "afe" + NID++, o = { ...e.personajes[0], x: 0 }, c = { ...(o.cambia || o) }; delete o.cambia; delete o.emocion2; DEF.push(`<clipPath id="${id}"><rect x="-240" y="-320" width="480" height="600" rx="40"/></clipPath>`); const cara = (q, em) => G("translate(0,840) scale(1.42)", personaje({ ...q, emocion: em, pose: "parado" }, P, 7)), on = [0, 0, 0, 1, 1], off = [0, 0, 0, 1, 0];
    return G(`translate(${x},810)`, R(-264, -344, 528, 648, "#8a5638", `rx="54" ${ol(8)}`) + `<g clip-path="url(#${id})">${R(-240, -320, 480, 600, grad([[0, "#f2fbff"], [1, "#b4d4e6"]]))}${paso(0.5, 0.51, on, off, cara(o, "feliz")) + paso(0.5, 0.51, off, on, cara(c, "sorpresa"))}</g>` + paso(0.44, 0.48, on, off, paso(0.06, 0.4, [-120, -90, -20, 1, 1], [110, 70, 24, 1, 1], R(-62, 80, 124, 34, "#cfd8e2", `rx="8" ${ol(5)}`) + R(-12, 110, 24, 130, "#3a6aa8", `rx="10" ${ol(5)}`), 0, 120)) + paso(0.5, 0.56, [0, 0, 0, 0.3, 0], on, brillos(0, 20, 280), 0, 20, 1)); } },
  // el mazo golpea y la foto del papá y su hijo se parte en dos
  mazo: { capa: "main", f: () => "", sobre: (x) => { const y = 860, f = (k) => Pa(k < 0 ? `M${x - 190},${y - 150} L${x + 12},${y - 150} L${x - 16},${y - 70} L${x + 18},${y} L${x - 14},${y + 74} L${x + 8},${y + 150} L${x - 190},${y + 150}Z` : `M${x + 190},${y - 150} L${x + 12},${y - 150} L${x - 16},${y - 70} L${x + 18},${y} L${x - 14},${y + 74} L${x + 8},${y + 150} L${x + 190},${y + 150}Z`, "#bfe0f4", ol(8)) + (k < 0 ? Ci(x - 100, y - 44, 44, "#f2c4a4", ol(5)) + Pa(`M${x - 146},${y - 50} Q${x - 100},${y - 116} ${x - 54},${y - 50} Q${x - 100},${y - 76} ${x - 146},${y - 50}Z`, "#6a4226", ol(4)) + R(x - 150, y + 6, 100, 140, "#3a6aa8", `rx="26" ${ol(5)}`) + Li(x - 54, y + 40, x - 22, y + 92, OL, 26) + Li(x - 54, y + 40, x - 22, y + 92, "#3a6aa8", 16) : Ci(x + 96, y + 22, 34, "#f2c4a4", ol(5)) + Pa(`M${x + 60},${y + 18} Q${x + 96},${y - 34} ${x + 132},${y + 18} Q${x + 96},${y} ${x + 60},${y + 18}Z`, "#8a5a38", ol(4)) + R(x + 60, y + 62, 72, 84, "#d8584a", `rx="22" ${ol(5)}`) + Li(x + 62, y + 84, x + 34, y + 104, OL, 22) + Li(x + 62, y + 84, x + 34, y + 104, "#d8584a", 13));
    return paso(0.66, 0.84, [0, 0, 0, 1, 1], [-56, 26, -9, 1, 1], f(-1), x, y) + paso(0.66, 0.84, [0, 0, 0, 1, 1], [56, 26, 9, 1, 1], f(1), x, y); } },
  // estrado de la jueza con su mazo
  estrado: { capa: "main", f: () => "", sobre: (x) => R(x - 230, PISO - 290, 760, 420, "#8a5638", ol(8)) + R(x - 200, PISO - 230, 700, 330, "#74452c", ol(5)) + R(x - 260, PISO - 330, 820, 56, "#a86c48", `rx="14" ${ol(7)}`) + paso(0.56, 0.6, [0, 0, 0, 1, 1], [0, 0, 62, 1, 1], paso(0.61, 0.65, [0, 0, 0, 1, 1], [0, 0, -50, 1, 1], paso(0.66, 0.69, [0, 0, 0, 1, 1], [0, 0, 50, 1, 1], G("rotate(-34 " + (x - 60) + " " + (PISO - 350) + ")", R(x - 72, PISO - 500, 24, 160, "#c88a58", `rx="10" ${ol(5)}`) + R(x - 130, PISO - 560, 140, 76, "#6a3a24", `rx="16" ${ol(6)}`)), x - 60, PISO - 350), x - 60, PISO - 350), x - 60, PISO - 350) },
  // el saco lleno al hombro
  saco_regalos: { capa: "main", f: (x) => `<g data-a="mece" data-b="translate(${x},${PISO - 330})" data-v="2" transform="translate(${x},${PISO - 330})">${Pa("M-40,-150 Q-210,-60 -170,120 Q-90,200 60,170 Q190,120 150,-20 Q120,-120 20,-150 Q40,-190 -10,-200 Q-60,-190 -40,-150Z", "#a86c3a", ol(8)) + R(-70, -190, 60, 60, "#3aa86a", ol(5)) + R(0, -200, 56, 66, "#5ab8ff", ol(5)) + Li(-60, -140, 40, -140, "#ffd86a", 12) + R(-60, 0, 80, 66, "#8a5628", ol(4)) + Pa("M-110,60 Q-60,120 20,120", "none", 'stroke="#8a5628" stroke-width="8" stroke-linecap="round"')}</g>` },
  // chimenea nevada del techo por donde baja (tapa las piernas de quien está adentro)
  boca_chimenea: { capa: "main", f: () => "", sobre: (x) => R(x - 210, PISO - 250, 420, 1300, "#9a4a3a", ol(8)) + [0, 1, 2, 3, 4, 5, 6].map((j) => [0, 1, 2].map((i) => R(x - 200 + i * 136 + (j % 2) * 40, PISO - 170 + j * 80, 108, 60, "#b4624c", ol(4))).join("")).join("") + Pa(`M${x - 250},${PISO - 210} Q${x - 260},${PISO - 290} ${x - 190},${PISO - 284} Q${x - 60},${PISO - 312} ${x + 60},${PISO - 286} Q${x + 200},${PISO - 306} ${x + 246},${PISO - 262} Q${x + 260},${PISO - 200} ${x + 200},${PISO - 214} Q${x + 130},${PISO - 170} ${x + 60},${PISO - 212} Q${x - 40},${PISO - 180} ${x - 110},${PISO - 214} Q${x - 200},${PISO - 176} ${x - 250},${PISO - 210}Z`, "#f4f8ff", ol(7)) },
  // el contrato que nadie lee se desenrolla hasta el piso
  contrato: { capa: "main", f: () => "", sobre: (x) => { const y = 1040; return paso(0.1, 0.5, [0, -200, 0, 0.55, 1], [0, 0, 0, 1, 1], R(x - 110, y, 220, 500, "#fffaf0", ol(7)) + Array.from({ length: 13 }, (_, i) => Li(x - 84, y + 40 + i * 32, x + (i % 3 ? 84 : 40), y + 40 + i * 32, "#b8b0a4", 7)).join("") + R(x - 130, y + 486, 260, 44, "#efe4cc", `rx="22" ${ol(6)}`), x, y) + R(x - 130, y - 30, 260, 44, "#efe4cc", `rx="22" ${ol(6)}`) + paso(0.6, 0.72, [0, 0, -40, 0, 0], [0, 0, -10, 1, 1], tx(x, y + 440, "FIRMA ✓", 50, "#d8283a"), x, y + 430, 1); } },
  // ── nota social (una serie sobre calificarse unos a otros) ──
  // teléfonos que apuntan desde los dos lados y le lanzan estrellas al protagonista: verdes si le va bien, rojas si lo castigan
  votos: { capa: "main", parte: (x, P, r, e, cual) => { const o = (e.personajes || [])[0] || {}, mal = ["miedo", "triste", "enojo", "grito", "sorpresa"].includes(o.emocion2 || o.emocion), c = mal ? "#f0384a" : "#2fc4b2", dx = o.x2 !== undefined ? o.x2 : o.x || 0, cx = 540 + dx * 430;
    const mano = (k, y, v, piel) => { const x0 = 540 + k * 440; return `<g data-a="bota" data-b="translate(${x0},${y}) rotate(${k * -16})" data-v="${v}" transform="translate(${x0},${y})">${Li(k * 40, 60, k * 230, 190, OL, 62) + Li(k * 40, 60, k * 230, 190, piel, 48) + R(-56, -112, 112, 196, "#ffffff", `rx="26" ${ol(7)}`) + R(-42, -92, 84, 150, mal ? "#ffd8dc" : "#d8f7f0", 'rx="14"') + [0, 1, 2, 3, 4].map((i) => estrella(-28 + i * 14, 30, 9, mal && i ? "#d8c8cc" : c)).join("") + estrella(0, -30, 32, c, ol(4)) + Ci(k * 26, 66, 26, piel, ol(5))}</g>`; };
    const tiro = (k, y, v) => `<g data-a="vota" data-c="${cx + k * 360},${y - 60},${cx + k * 165},${PISO - 800}" data-v="${v}" opacity="0">${estrella(0, 0, 38, c, ol(5))}</g>`;
    return cual === "manos" ? mano(-1, 1240, 0, "#e5b08a") + mano(1, 1210, 1.4, "#9a6443") : [0, 0.33, 0.66].map((v) => tiro(-1, 1240, v) + tiro(1, 1210, v + 0.16)).join(""); },
    f: (x, P, r, e) => PROPS.votos.parte(x, P, r, e, "tiros"),  // las estrellas vuelan por detrás de todos: nunca tapan una cara
    sobre: (x, P, r, e) => PROPS.votos.parte(x, P, r, e, "manos") },
  // espejo donde ensaya la risa: el reflejo prueba tres caras y cada una recibe su medida
  espejo: { capa: "mid", f: (x, P, r, e) => { const id = "esp" + NID++, o = { ...e.personajes[0], x: 0 }; delete o.emocion2; delete o.nota;
    DEF.push(`<clipPath id="${id}"><rect x="-250" y="-330" width="500" height="620" rx="150"/></clipPath>`);
    const sem = [...(o.rol || "tu")].reduce((h, c) => h * 31 + c.charCodeAt(0), 7) % 997, cara = (em) => G("translate(0,840) scale(1.42)", personaje({ ...o, emocion: em, pose: "parado" }, P, sem)), ap = [0, 0, 0, 1, 0], pr = [0, 0, 0, 1, 1];
    const tres = paso(0.3, 0.32, pr, ap, cara("neutral")) + paso(0.3, 0.32, ap, pr, paso(0.62, 0.64, pr, ap, cara("sorpresa"))) + paso(0.62, 0.64, ap, pr, cara("feliz"));
    return G(`translate(${x},800)`, R(-272, -352, 544, 664, "#ffb8c8", `rx="170" ${ol(8)}`) + `<g clip-path="url(#${id})">${R(-250, -330, 500, 620, grad([[0, "#e8fbff"], [1, "#b8e4ee"]]))}${tres}${Li(-190, -120, -60, -290, "#fff", 22, 'opacity=".55"')}</g>`)
      + [0, 1, 2].map((i) => paso(0.1 + i * 0.32, 0.18 + i * 0.32, [0, 0, -40, 0, 0], [0, 0, 0, 1, 1], estrella(x - 90 + i * 90, 1150, 36, i === 2 ? "#2fc4b2" : "#ffc23d", ol(5)), x - 90 + i * 90, 1150, 1)).join(""); } },
  // holograma de la casa soñada: ella misma cocinando feliz con un galán que se enciende de a poco
  holograma: { capa: "main", f: (x, P, r, e) => { const o = { ...e.personajes[0], emocion: "feliz", ropa: "#bff4ff", pantalon: "#8fdcf0", piel: "#d8fbff", colorPelo: "#7fd0e8" }, h = { tipo: "hombre", ropa: "#bff4ff", pantalon: "#8fdcf0", piel: "#d8fbff", colorPelo: "#7fd0e8", emocion: "feliz" }; delete o.nota; delete o.emocion2; delete o.saco;
    return El(x, PISO, 330, 46, glow("#5fe4ff"), 'opacity=".9"') + paso(0.12, 0.4, [0, 60, 0, 0.6, 0], [0, 0, 0, 1, 0.82], `<g data-a="parp" data-b="">${G(`translate(${x - 120},${PISO}) scale(.92)`, personaje(o, P, 3))}${G(`translate(${x + 130},${PISO}) scale(-.98,.98)`, personaje(h, P, 5))}${Array.from({ length: 13 }, (_, i) => R(x - 290, PISO - 760 + i * 58, 590, 6, "#ffffff", 'opacity=".35"')).join("")}</g>`, x, PISO, 1); } },
  // muñeco de trapo con costuras y ojos de botón, y la foto que le toma
  muneco: { capa: "main", f: () => "", sobre: (x) => { const y = 1190; const m = G(`translate(${x},${y})`, R(-300, 118, 600, 40, "#d8a878", `rx="10" ${ol(6)}`) + R(-270, 158, 30, 260, "#b88858", ol(5)) + R(240, 158, 30, 260, "#b88858", ol(5)) + `<g data-a="mece" data-b="" data-v="1">${[-1, 1].map((k) => Li(k * 34, 50, k * 64, 116, OL, 42) + Li(k * 34, 50, k * 64, 116, "#8fb4e0", 30) + El(k * 72, 118, 30, 18, "#c0503c", ol(4)) + Li(k * 46, -40, k * 124, 26, OL, 38) + Li(k * 46, -40, k * 124, 26, "#f2d9b0", 26)).join("") + Pa("M-62,-64 L62,-64 L52,64 L-52,64Z", "#c0503c", ol(6)) + R(-24, -20, 44, 42, "#ffd37a", ol(4)) + Li(-16, -12, 12, 14, OL, 3, 'stroke-dasharray="5 5"') + Ci(0, -138, 80, "#f2d9b0", ol(7)) + [-1, 1].map((k) => Ci(k * 30, -146, 15, k < 0 ? "#2a2a3a" : "#3a6ac8", ol(4)) + Ci(k * 30 - 4, -150, 3, "#fff") + Ci(k * 30 + 4, -142, 3, "#fff")).join("") + Pa("M-34,-106 Q0,-82 34,-106", "none", `stroke="${OL}" stroke-width="6" stroke-dasharray="11 6"`) + [-60, -36, -12, 12, 36, 60].map((d, i) => Li(d * 0.8, -204, d * 1.25, -240 + (i % 2) * 14, "#d8763a", 13)).join("") + Li(46, -186, 62, -166, OL, 4) + Li(58, -188, 50, -164, OL, 4)}</g>`);
    return m + paso(0.24, 0.28, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], paso(0.28, 0.4, [0, 0, 0, 1, 1], [0, 0, 0, 1.2, 0], luz(x, y - 70, 520, "#ffffff", 1) + R(x - 190, y - 290, 380, 460, "none", 'stroke="#ffffff" stroke-width="18"'), x, y))
      + [0, 1, 2, 3, 4].map((i) => paso(0.42 + i * 0.05, 0.52 + i * 0.05, [0, 90, -60, 0, 0], [0, 0, 0, 1, 1], estrella(x - 130 + i * 65, y - 330 - Math.sin(i / 4 * Math.PI) * 40, 34, "#2fc4b2", ol(5)), x - 130 + i * 65, y - 330, 1)).join(""); } },
  // café que salta por el aire en el choque
  cafe_derrama: { capa: "main", f: () => "", sobre: (x) => G("translate(0,190)", paso(0.34, 0.62, [0, 60, 0, 0.7, 0], [0, -60, 150, 1, 1], Pa(`M${x - 44},860 L${x + 44},860 L${x + 32},980 L${x - 32},980Z`, "#ffffff", ol(6)) + R(x - 50, 846, 100, 24, "#ff9ab4", `rx="10" ${ol(5)}`) + R(x - 38, 890, 76, 40, "#c9efe3"), x, 920) + Array.from({ length: 9 }, (_, i) => paso(0.36, 0.7, [0, 0, 0, 0.3, 0], [Math.round(Math.cos(i * 0.72 + 3) * 150), Math.round(-30 + Math.abs(Math.sin(i * 1.9)) * 200), 60, 1, 1], El(x, 920, 17 + (i % 3) * 8, 24 + (i % 3) * 9, "#7a4424", ol(4)), x, 920)).join("") + paso(0.34, 0.44, [0, 0, 0, 0.2, 0], [0, 0, 20, 1, 1], paso(0.5, 0.62, [0, 0, 0, 1, 1], [0, 0, 0, 1.2, 0], estrella(x - 40, 960, 90, "#ffe27a", ol(6)), x - 40, 960), x - 40, 960, 1)) },
  // mostrador de la aerolínea: el tablero cambia a CANCELADO y el único asiento queda bajo candado de 4,2
  mostrador: { capa: "mid", f: (x) => { const cx = x + 98; return R(x - 262, 620, 524, 350, "#22303c", `rx="24" ${ol(8)}`) + tx(x, 688, "VUELO 14:20", 46, "#ffffff") + paso(0.2, 0.24, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], R(x - 222, 716, 444, 82, "#2fc4b2", 'rx="16"') + tx(x, 774, "A TIEMPO", 48, "#ffffff")) + paso(0.2, 0.28, [0, 0, 0, 1.4, 0], [0, 0, -3, 1, 1], R(x - 232, 712, 464, 90, "#f0384a", `rx="16" ${ol(5)}`) + tx(x, 776, "CANCELADO", 54, "#ffffff"), x, 757, 1)
      + [0, 1, 2, 3, 4].map((i) => R(x - 232 + i * 95, 850, 80, 80, i === 3 ? "#2fc4b2" : "#5a6470", `rx="14" ${ol(4)}`) + R(x - 232 + i * 95, 906, 80, 24, i === 3 ? "#1f9a8c" : "#48505c", `rx="8" ${ol(3)}`)).join("") + paso(0.5, 0.64, [0, -90, 0, 0, 0], [0, 0, 0, 1, 1], Pa(`M${cx - 30},860 L${cx - 30},838 Q${cx - 30},800 ${cx},800 Q${cx + 30},800 ${cx + 30},838 L${cx + 30},860`, "none", `stroke="${OL}" stroke-width="18"`) + R(cx - 66, 852, 132, 100, "#ffc23d", `rx="20" ${ol(7)}`) + tx(cx, 922, "4,2", 54, "#23202c"), cx, 900, 1); },
    sobre: (x) => R(x + 60, PISO - 210, 760, 330, "#ffd3dc", ol(7)) + R(x + 20, PISO - 250, 840, 56, "#ffffff", `rx="16" ${ol(7)}`) },
  // la grosería dicha a gritos: globo con símbolos que tiembla
  groseria: { capa: "main", f: () => "", sobre: (x) => paso(0.06, 0.2, [0, 60, -20, 0, 0], [0, -60, -4, 0.72, 1], `<g data-a="bota" data-b="" data-v="0">${Pa(`M${x - 190},700 L${x - 150},640 L${x - 80},670 L${x - 20},610 L${x + 50},664 L${x + 130},620 L${x + 150},694 L${x + 220},730 L${x + 160},790 L${x + 170},860 L${x + 80},836 L${x + 10},880 L${x - 50},836 L${x - 150},930 L${x - 130},820 L${x - 210},780Z`, "#ffffff", ol(8)) + tx(x + 6, 786, "#$%&!", 100, "#f0384a")}</g>`, x, 760, 1) },
  // castigo: una estrella roja se convierte en dos golpes; explica qué es «doble»
  voto_doble: { capa: "main", f: () => "", sobre: (x) => { const y = 830; return paso(0.36, 0.48, [0, -240, -90, 0.4, 0], [0, 0, 0, 1, 1], paso(0.6, 0.7, [0, 0, 0, 1, 1], [-84, 0, -14, 0.94, 1], estrella(x, y, 86, "#f0384a", ol(7)) + tx(x, y + 26, "1", 72, "#fff"), x, y), x, y, 1) + paso(0.6, 0.7, [0, 0, 0, 0.6, 0], [84, 0, 14, 0.94, 1], estrella(x, y, 86, "#f0384a", ol(7)) + tx(x, y + 26, "1", 72, "#fff"), x, y, 1) + paso(0.7, 0.8, [0, 40, 0, 0, 0], [0, 0, 0, 1, 1], R(x - 92, y + 92, 184, 98, "#23202c", `rx="30" ${ol(6)}`) + tx(x, y + 164, "×2", 72, "#ffc23d"), x, y + 140, 1); } },
  // el auto más viejo del arriendo: llega tosiendo, las luces se apagan, sale humo y la batería cae a cero
  auto_viejo: { capa: "main", f: (x) => { const y = PISO - 30, humo = (i) => paso(0.5 + i * 0.09, 0.95, [0, 0, 0, 0.3, 0], [-40 - i * 26, -250 - i * 40, 40, 1.5, 0.85], Ci(x - 250, y - 230, 52, "#b8b4c4", ol(4)), x - 250, y - 230);
    return paso(0, 0.42, [900, 0, 0, 1, 1], [0, 0, 0, 1, 1], `<g data-a="bota" data-b="" data-v="0">${El(x, y + 14, 370, 30, "#000", 'opacity=".28"') + Pa(`M${x - 340},${y - 40} L${x - 340},${y - 190} L${x - 200},${y - 216} L${x - 130},${y - 370} L${x + 170},${y - 370} L${x + 250},${y - 210} L${x + 340},${y - 190} L${x + 340},${y - 40}Z`, "#d9a441", ol(8)) + Pa(`M${x - 170},${y - 220} L${x - 108},${y - 338} L${x + 8},${y - 338} L${x + 8},${y - 220}Z`, "#cfeaf2", ol(6)) + Pa(`M${x + 34},${y - 220} L${x + 34},${y - 338} L${x + 150},${y - 338} L${x + 206},${y - 220}Z`, "#cfeaf2", ol(6)) + R(x - 340, y - 110, 680, 20, "#8a5a28") + Pa(`M${x + 120},${y - 180} L${x + 210},${y - 176} L${x + 190},${y - 120} L${x + 130},${y - 126}Z`, "#a8662c", 'opacity=".8"') + R(x - 60, y - 190, 50, 12, "#6a4420") + Ci(x - 316, y - 150, 26, "#fff6d0", ol(5))}${[-210, 210].map((d) => `<g data-a="aguja" data-b="translate(${x + d},${y - 34})" data-v="0" transform="translate(${x + d},${y - 34})">${Ci(0, 0, 64, "#2a2a30", ol(6)) + Ci(0, 0, 30, "#a8a8b0", ol(4))}</g>`).join("")}</g>${paso(0.42, 0.5, [0, 0, 0, 1, 1], [0, 0, 0, 1, 0], luz(x - 420, y - 150, 240, "#fff2b0", 1))}`) + [0, 1, 2, 3].map(humo).join("")
      + paso(0.44, 0.54, [0, 60, 0, 0, 0], [0, 0, 0, 1, 1], R(x - 120, y - 600, 240, 120, "#ffffff", `rx="22" ${ol(8)}`) + R(x + 120, y - 566, 22, 52, "#ffffff", ol(6)) + paso(0.54, 0.8, [0, 0, 0, 1, 1], [0, 0, 0, 0.001, 1], R(x - 102, y - 582, 204, 84, "#2fc4b2", 'rx="12"'), x - 102, y - 540) + paso(0.8, 0.86, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], tx(x, y - 512, "0%", 76, "#f0384a")), x, y - 540, 1); } },
  // asientos, tablero y volante del camión, delante de quienes viajan
  tablero: { capa: "main", f: (x) => [235, 845].map((c) => R(c - 190, 800, 380, 900, "#7a4450", `rx="70" ${ol(8)}`) + R(c - 110, 700, 220, 130, "#7a4450", `rx="40" ${ol(7)}`)).join(""), sobre: () => Pa("M-800,1360 Q540,1270 1900,1360 L1900,2600 L-800,2600Z", "#3a232c", ol(9)) + Pa("M-800,1372 Q540,1284 1900,1372 L1900,1420 Q540,1334 -800,1420Z", "#5a3844") + [470, 600, 730].map((c, i) => Ci(c, 1440, 44, "#141018", ol(6)) + `<g data-a="serp" data-b="translate(${c},1440)" data-v="${i}" transform="translate(${c},1440)">${Li(0, 0, 18, -26, "#ff9a4a", 7)}</g>`).join("") + `<g data-a="serp" data-b="translate(180,1470)" data-v="1" transform="translate(180,1470)">${Ci(0, 0, 170, "none", `stroke="${OL}" stroke-width="48"`) + Ci(0, 0, 170, "none", 'stroke="#8a5a4a" stroke-width="32"') + Li(-160, 0, 160, 0, OL, 30) + Ci(0, 0, 44, "#5a3844", ol(6))}</g>` },
  // fingir es un zapato apretado: el pie late rojo, el zapato salta lejos y los dedos se abren
  zapatos: { capa: "main", f: () => "", sobre: (x) => { const y = 1020, chico = (q) => G(`translate(${x},910) scale(.8) translate(${-x},-910)`, q), dedos = [0, 1, 2, 3, 4].map((i) => Ci(x - 176 + i * 20 - (i > 2 ? 6 : 0), y - 16 - i * 17, 25 - i * 2.4, "#f0b58c", ol(5)));
    const pie = Pa(`M${x + 70},${y - 330} L${x + 170},${y - 330} C${x + 176},${y - 170} ${x + 190},${y - 90} ${x + 178},${y - 20} Q${x + 170},${y + 26} ${x + 100},${y + 22} L${x - 150},${y + 22} Q${x - 206},${y + 10} ${x - 178},${y - 40} C${x - 90},${y - 110} ${x + 40},${y - 130} ${x + 70},${y - 330}Z`, "#f0b58c", ol(8));
    const zap = Pa(`M${x + 186},${y - 170} C${x + 214},${y - 90} ${x + 214},${y - 40} ${x + 206},${y + 30} L${x + 196},${y + 104} L${x + 158},${y + 104} L${x + 148},${y + 40} L${x - 120},${y + 52} L${x - 232},${y + 50} Q${x - 262},${y + 26} ${x - 226},${y - 16} C${x - 130},${y - 90} ${x - 20},${y - 60} ${x + 40},${y - 66} C${x + 100},${y - 80} ${x + 150},${y - 120} ${x + 186},${y - 170}Z`, "#ff6f91", ol(8)) + Li(x - 190, y + 4, x - 110, y - 34, "#ffd3dc", 12);
    return chico(R(x - 330, 640, 660, 540, "#fff3e6", `rx="60" ${ol(8)}`) + `<g data-a="bota" data-b="" data-v="0">${paso(0.62, 0.72, [0, 0, 0, 0.7, 1], [-14, 4, -6, 1.08, 1], dedos.join(""), x - 140, y - 40, 1)}${pie}</g>` + paso(0.56, 0.66, [0, 0, 0, 1, 1], [0, 0, 0, 1.1, 0], [0, 1, 2].map((i) => Li(x - 250 - i * 6, y - 60 - i * 44, x - 290 - i * 8, y - 84 - i * 52, "#f0384a", 12, `data-a="titila" data-v="${5 + i}"`)).join("") + Ci(x - 160, y - 10, 90, glow("#f0384a"))) + paso(0.58, 0.8, [0, 0, 0, 1, 1], [420, -420, 260, 0.8, 0], zap, x, y)
      + [0, 1, 2, 3].map((i) => paso(0.68 + i * 0.03, 0.8 + i * 0.03, [0, 30, 0, 0, 0], [0, 0, 0, 1, 1], estrella(x - 250 + i * 60, y - 250 - (i % 2) * 50, 26, "#2fc4b2", ol(4)), x - 250 + i * 60, y - 250, 1)).join("")); } },
  // invitación de boda que se parte en dos mientras habla por teléfono
  invitacion: { capa: "main", f: () => "", sobre: (x) => { const y = 860, mit = (k) => Pa(k < 0 ? `M${x},${y - 200} L${x - 190},${y - 200} L${x - 190},${y + 200} L${x - 14},${y + 200} L${x + 16},${y + 120} L${x - 18},${y + 40} L${x + 18},${y - 40} L${x - 14},${y - 120}Z` : `M${x},${y - 200} L${x + 190},${y - 200} L${x + 190},${y + 200} L${x - 14},${y + 200} L${x + 16},${y + 120} L${x - 18},${y + 40} L${x + 18},${y - 40} L${x - 14},${y - 120}Z`, "#fff6f0", ol(7)) + [-1, 1].map((j) => Ci(x + k * 150, y + j * 158, 24, j > 0 ? "#ff9ab4" : "#d9b8ff", ol(4))).join("") + (k < 0 ? Ci(x - 74, y - 40, 50, "none", 'stroke="#e8b83a" stroke-width="16"') : Ci(x + 74, y - 40, 50, "none", 'stroke="#e8b83a" stroke-width="16"'));
    const caja = (k) => { const id = "inv" + NID++; DEF.push(`<clipPath id="${id}"><path d="${k < 0 ? `M${x - 260},${y - 260} L${x - 14},${y - 260} L${x - 14},${y - 120} L${x + 18},${y - 40} L${x - 18},${y + 40} L${x + 16},${y + 120} L${x - 14},${y + 260} L${x - 260},${y + 260}Z` : `M${x + 260},${y - 260} L${x - 14},${y - 260} L${x - 14},${y - 120} L${x + 18},${y - 40} L${x - 18},${y + 40} L${x + 16},${y + 120} L${x - 14},${y + 260} L${x + 260},${y + 260}Z`}"/></clipPath>`); return `<g clip-path="url(#${id})">${tx(x, y + 90, "BODA", 84, "#b0567a")}</g>`; };
    return paso(0.5, 0.72, [0, 0, 0, 1, 1], [-6, 40, -8, 1, 1], mit(-1) + caja(-1), x - 90, y + 200) + paso(0.5, 0.72, [0, 0, 0, 1, 1], [70, 70, 20, 1, 1], mit(1) + caja(1), x + 90, y + 200); } },
  // hoja del discurso escrita a mano, en la mano levantada
  discurso: { capa: "main", f: () => "", sobre: (x) => `<g data-a="mece" data-b="translate(${x},900)" data-v="1" transform="translate(${x},900)">${R(-90, -130, 180, 240, "#ffffff", `rx="8" ${ol(6)}`) + [0, 1, 2, 3, 4, 5].map((i) => Pa(`M-64,${-92 + i * 32} q16,-10 32,0 t32,0 t32,0 ${i === 5 ? "" : "t24,0"}`, "none", 'stroke="#6a7ac8" stroke-width="6" stroke-linecap="round"')).join("") + Pa("M44,84 c-14,-20 -34,2 0,24 c34,-22 14,-44 0,-24Z", "#ff6f91", ol(3)) + Ci(-70, 112, 26, "#f3cfb1", ol(5))}</g>` },

  // Ascensor: las hojas pasan por delante de los personajes. Si el mismo rol va dos veces en la escena («antes y después»),
  // las puertas se cierran a mitad de frase y se abren con el segundo aspecto: sale del trabajo y ya está entrando otra vez.
  ascensor: { capa: "main",
    f: (x, P, r, e) => { const al = e.props.some((q) => q.nombre === "alarma"), c = al ? "#ff4a3a" : "#4affc8", y0 = PISO - 850;
      return R(x - 262, y0 - 46, 524, 916, "#176a6c", ol(8)) + R(x - 214, y0, 428, 866, grad([[0, al ? "#c8483c" : "#ffe9b0"], [0.5, al ? "#7a2a28" : "#d9a866"], [1, al ? "#4a1a1c" : "#a8733c"]]), ol(6)) + [-1, 1].map((k) => Li(x + k * 90, y0, x + k * 90, PISO - 30, "#8a5a30", 5, 'opacity=".5"')).join("") + R(x - 214, PISO - 34, 428, 50, "#7a5232", ol(5)) + R(x - 120, y0 + 8, 240, 22, "#fffbe6") + luz(x, y0 + 60, 280, al ? "#ff5a4a" : "#fff0c0", 0.7); },
    sobre: (x, P, r, e) => { const dob = doble(e) ? 1 : 0, al = e.props.some((q) => q.nombre === "alarma"), y0 = PISO - 850, h = 866;
      const hoja = (k) => `<g data-a="hoja" data-b="translate(${x + k * 214},${y0})" data-v="${dob}" data-c="${al ? 1 : 0}" transform="translate(${x + k * 214},${y0}) scale(0.05,1)">${R(k < 0 ? 0 : -214, 0, 214, h, grad([[0, "#9fd0cf"], [0.5, "#e6f7f5"], [1, "#86bdbd"]], true), ol(6))}${R(k < 0 ? 30 : -184, 70, 154, h - 150, "none", 'stroke="#5f9ea0" stroke-width="6"')}</g>`;
      const sx = x + 372, sy = PISO - 620;
      return hoja(-1) + hoja(1) + (dob ? `<g data-a="antes" data-b="">${letrero(sx, sy, 216, "SALIDA", "#4affa0", 38, "17:00")}</g><g data-a="despues" data-b="" opacity="0">${letrero(sx, sy, 216, "ENTRADA", "#ff5a4a", 34, "09:00")}</g>` : letrero(sx, sy, 216, al ? "ALERTA" : "SALIDA", al ? "#ff5a4a" : "#4affa0")) + R(sx - 34, sy + 70, 68, 110, "#cfe6e4", `rx="10" ${ol(5)}`) + Ci(sx, sy + 104, 14, al ? "#ff4a3a" : "#4affa0", ol(3)) + Ci(sx, sy + 146, 14, "#ffd27a", ol(3)); } },
  // Cabeza de frente partida en dos: a la izquierda, la vida de afuera (sol y casa); a la derecha, la oficina (números). Al centro, el chip
  memoria_partida: { capa: "main", f: (x, P, r) => { const y = PISO - 590, L = "M0,-250 C-150,-250 -196,-150 -186,-30 C-182,60 -130,120 -92,150 L-84,226 L0,226Z", D = "M0,-250 C150,-250 196,-150 186,-30 C182,60 130,120 92,150 L84,226 L0,226Z";
    const izq = Pa(L, grad([[0, "#ff9a4a"], [0.6, "#ffd27a"], [1, "#e8873a"]]), ol(8)) + luz(-90, -110, 130, "#fff2b0", 0.9) + Ci(-90, -110, 38, "#fff2b0", ol(5)) + Pa("M-150,60 L-150,-6 L-96,-52 L-42,-6 L-42,60Z", "#c8503a", ol(5)) + R(-110, 10, 30, 50, "#5a2a1e", ol(4)) + Pa("M-172,64 Q-90,40 -4,64 L-4,96 L-140,96Z", "#5aa85a", ol(4));
    let num = ""; for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) if (!(j === 0 && i > 1) && !(j > 5 && i > 1)) num += `<text x="${26 + i * 38}" y="${-168 + j * 46}" font-size="${(i + j) % 4 ? 30 : 42}" font-weight="700" font-family="Courier New, monospace" fill="${(i + j) % 4 ? "#7fe6ff" : "#ffffff"}" data-a="titila" data-v="${(1.2 + ((i * 5 + j * 3) % 7) * 0.4).toFixed(2)}">${Math.floor(r() * 10)}</text>`;
    const der = Pa(D, grad([[0, "#0f5a9a"], [1, "#0a2f5a"]]), ol(8)) + num;
    return luz(x, y, 420, "#6ae8ff", 0.5) + `<g data-a="parte" data-b="translate(${x},${y}) scale(1.12)" data-v="-1">${izq}</g><g data-a="parte" data-b="translate(${x},${y}) scale(1.12)" data-v="1">${der}</g>`
      + G(`translate(${x},${y - 60})`, `<g data-a="parp" data-b="">${luz(0, 0, 150, "#ff4a5a", 0.9)}</g>` + [-24, 0, 24].map((k) => Li(-56, k, 56, k, "#c8d4d8", 7) + Li(k, -56, k, 56, "#c8d4d8", 7)).join("") + R(-38, -38, 76, 76, "#1c2a30", `rx="8" ${ol(5)}`) + Ci(0, 0, 14, "#ff4a5a", ol(3))); } },
  terminal: { capa: "main", f: (x, P, r) => El(x, PISO + 6, 230, 26, "#000", 'opacity=".3"') + R(x - 210, PISO - 330, 420, 330, "#cfe2dc", ol(6)) + R(x - 240, PISO - 372, 480, 50, "#f7fbf9", `rx="14" ${ol(6)}`) + terminal(x, PISO - 372, 1, r) },
  mesa_juntas: { capa: "main", f: (x) => El(x, PISO + 10, 560, 40, "#000", 'opacity=".32"') + R(x - 330, PISO - 250, 90, 250, "#5a3218", ol(6)) + R(x + 240, PISO - 250, 90, 250, "#5a3218", ol(6)) + Pa(`M${x - 560},${PISO - 316} Q${x - 590},${PISO - 262} ${x - 540},${PISO - 236} L${x + 540},${PISO - 236} Q${x + 590},${PISO - 262} ${x + 560},${PISO - 316}Z`, "#8a4e26", ol(7)) + Pa(`M${x - 520},${PISO - 300} L${x + 500},${PISO - 300}`, "none", 'stroke="#d99a5a" stroke-width="9" opacity=".7" stroke-linecap="round"') },
  // parlante de mesa que hace las preguntas: ondas de voz que pulsan
  parlante: { capa: "main", f: (x) => G(`translate(${x},${PISO - 316})`, [150, 210, 270].map((q, i) => `<path d="M${-q * 0.75},${-90 - q * 0.62} A${q},${q} 0 0,1 ${q * 0.75},${-90 - q * 0.62}" fill="none" stroke="#4affc8" stroke-width="12" stroke-linecap="round" data-a="titila" data-v="${(2.2 + i * 0.8).toFixed(1)}"/>`).join("") + R(-92, -150, 184, 150, "#2a3a40", `rx="22" ${ol(7)}`) + Ci(0, -80, 52, "#10181c", ol(5)) + Array.from({ length: 4 }, (_, i) => Ci(0, -80, 12 + i * 11, "none", 'stroke="#7a949a" stroke-width="5"')).join("") + Ci(66, -128, 9, "#ff4a3a", ol(3))) },
  // televisor antiguo con «tu otra mitad»: la misma cara del protagonista, con abrigo y hablando
  tele_gemela: { capa: "main", f: (x, P, r, e) => { const y = PISO - 640, id = "clt" + NID++, o = Object.assign({}, e.personajes[0], { saco: "#5a1f3c", ropa: "#f0e6da", credencial: undefined, corbata: undefined, emocion: "enojo", pose: "hablar" });
    DEF.push(`<clipPath id="${id}"><rect x="-190" y="-170" width="380" height="330" rx="34"/></clipPath>`);
    const yo = personaje(o, P, [...(e.personajes[0].rol || "tu")].reduce((h, c) => h * 31 + c.charCodeAt(0), 7) % 997).replace('class="boca"', 'class="boca" data-a="cierra"').replace('class="bocaA" style="display:none"', 'class="bocaA" data-a="abre" style="display:none"');
    return El(x, PISO + 8, 240, 28, "#000", 'opacity=".3"') + R(x - 170, PISO - 440, 340, 440, "#8a5a34", ol(7)) + Li(x - 170, PISO - 220, x + 170, PISO - 220, "#5a3820", 8) + G(`translate(${x},${y})`, Li(-20, -220, -110, -330, OL, 9) + Li(20, -220, 120, -320, OL, 9) + R(-236, -216, 472, 420, "#d8cba8", `rx="44" ${ol(8)}`) + `<g clip-path="url(#${id})">` + R(-190, -170, 380, 330, grad([[0, "#2f8fb8"], [1, "#125070"]])) + G("translate(0,560) scale(0.98)", yo) + Array.from({ length: 11 }, (_, i) => R(-190, -170 + i * 30, 380, 5, "#ffffff", 'opacity=".12"')).join("") + `<g data-a="barre" data-b="">${R(-400, 120, 800, 14, "#ffffff", 'opacity=".25"')}</g></g>` + R(-190, -170, 380, 330, "none", `rx="34" ${ol(8)}`) + Ci(204, 184, 9, "#ff4a3a")) ; } },
  // nota escondida contra el pecho; la recorre el rayo rojo del sensor (se dibuja delante del personaje, bajo la cara)
  nota: { capa: "main", f: () => "", sobre: (x) => `<g data-a="mece" data-b="translate(${x},${PISO - 118})" data-v="1">${R(-118, -70, 236, 140, "#fff6c8", ol(7))}${Pa("M74,70 L118,70 L118,28Z", "#e0cf8a", ol(4))}<text y="6" text-anchor="middle" font-size="40" font-weight="900" font-family="Arial Black, Arial, sans-serif" fill="#c8202a">RENUNCIO</text>${Li(-80, 38, 44, 38, "#8a8a7a", 6)}</g><g data-a="escaner" data-b="translate(${x},${PISO - 118})">${R(-206, -6, 412, 12, "#ff2a2a")}${R(-206, -30, 412, 60, "#ff2a2a", 'opacity=".28"')}</g>` },
  alarma: { capa: "fore", f: () => `<g data-a="sirena" data-b="" data-v="0">${R(-1200, -900, 3600, 3600, "#ff1f1f", 'opacity=".34"')}</g>` + [-60, 1140].map((x, i) => `<g data-a="sirena" data-b="" data-v="${i}">${luz(x, 500, 420, "#ff3a2a", 0.9)}</g>`).join("") },
  puerta_salida: { capa: "main", f: (x) => R(x - 190, PISO - 810, 380, 822, "#0f5658", ol(8)) + R(x - 156, PISO - 774, 312, 782, "#2a9a94", ol(7)) + letrero(x, PISO - 668, 250, "SALIDA", "#4affa0", 44) + R(x + 30, PISO - 590, 80, 250, "#ffe9a8", `rx="10" ${ol(6)}`) + luz(x + 70, PISO - 465, 240, "#ffe08a", 0.7) + R(x - 130, PISO - 300, 210, 36, "#e8f4f2", `rx="14" ${ol(5)}`) },
  // pantalla completa del televisor: fondo azul con líneas y marco del tubo por delante del personaje (cámara medio)
  dentro_tele: { capa: "main", f: () => R(-1200, -900, 3600, 3600, grad([[0, "#3fa9cf"], [0.55, "#1c7098"], [1, "#0b3a56"]])) + luz(540, 860, 620, "#9be8ff", 0.55),
    sobre: () => Array.from({ length: 46 }, (_, i) => R(-100, 300 + i * 30, 1280, 6, "#eafcff", 'opacity=".1"')).join("") + `<g data-a="barre" data-b="">${R(-300, 1240, 1700, 26, "#ffffff", 'opacity=".2"')}</g>`
      + `<path fill-rule="evenodd" d="M-900,-700 H2000 V2700 H-900Z M330,392 H750 Q858,392 858,500 V1420 Q858,1530 750,1530 H330 Q222,1530 222,1420 V500 Q222,392 330,392Z" fill="#d8cba8" ${ol(9)}/>` + `<g data-a="blink" data-b="" data-v="1">${Ci(830, 1552, 15, "#ff3a2a", ol(4))}</g>` },
  casa_rodante: { capa: "main", f: (x) => El(x, PISO + 10, 440, 40, "#000", 'opacity=".35"') + G(`translate(${x},${PISO})`, R(-380, -360, 640, 310, "#d9ccb0", `rx="40" ${ol(7)}`) + R(-380, -230, 640, 44, "#8a5a3a") + R(220, -280, 160, 230, "#cfc0a2", `rx="34" ${ol(7)}`) + R(250, -258, 100, 90, "#2a3542", `rx="12" ${ol(5)}`)
    + R(-330, -330, 130, 80, "#6a5a30", ol(5)) + R(-170, -330, 130, 80, "#6a5a30", ol(5)) + R(0, -320, 90, 260, "#c4b490", ol(5)) + El(-250, -120, 50, 26, "#8a5a3a", 'opacity=".5"') + El(120, -300, 40, 20, "#8a5a3a", 'opacity=".45"')
    + Ci(-240, -46, 52, "#1a1a1a", ol(6)) + Ci(-240, -46, 20, "#8a8a8a") + Ci(230, -46, 52, "#1a1a1a", ol(6)) + Ci(230, -46, 20, "#8a8a8a") + luz(380, -110, 160, "#fff0b0", 0.7)) },
  patrulla: { capa: "main", f: (x) => El(x, PISO + 10, 380, 36, "#000", 'opacity=".35"') + G(`translate(${x},${PISO})`, Pa("M-360,-60 L-360,-170 Q-340,-200 -220,-210 L-140,-300 L160,-300 L250,-210 Q350,-200 370,-170 L370,-60Z", "#f2f2f2", ol(7)) + R(-360, -150, 730, 60, "#1a1e2a")
    + Pa("M-120,-286 L-20,-286 L-20,-214 L-190,-214Z", "#2a3a4a", ol(4)) + Pa("M10,-286 L140,-286 L210,-214 L10,-214Z", "#2a3a4a", ol(4)) + R(-70, -330, 140, 30, "#222", ol(4))
    + R(-64, -326, 60, 22, "#ff3040", anim("sirena", "", 'data-v="0"')) + R(4, -326, 60, 22, "#3060ff", anim("sirena", "", 'data-v="1"')) + luz(-34, -315, 340, "#ff3040", 0.8, anim("sirena", "", 'data-v="0"')) + luz(34, -315, 340, "#3060ff", 0.8, anim("sirena", "", 'data-v="1"'))
    + Ci(-220, -50, 56, "#151515", ol(6)) + Ci(-220, -50, 22, "#9a9a9a") + Ci(230, -50, 56, "#151515", ol(6)) + Ci(230, -50, 22, "#9a9a9a")) },
  auto: { capa: "main", f: (x, P) => El(x, PISO + 10, 380, 36, "#000", 'opacity=".35"') + G(`translate(${x},${PISO})`, Pa("M-360,-60 L-360,-170 Q-340,-200 -220,-210 L-140,-300 L160,-300 L250,-210 Q350,-200 370,-170 L370,-60Z", mix(P.b, "#8a2a2a", 0.4), ol(7))
    + Pa("M-120,-286 L-20,-286 L-20,-214 L-190,-214Z", "#2a3a4a", ol(4)) + Pa("M10,-286 L140,-286 L210,-214 L10,-214Z", "#2a3a4a", ol(4)) + luz(370, -140, 220, "#fff4c0", 0.7) + Ci(-220, -50, 56, "#151515", ol(6)) + Ci(230, -50, 56, "#151515", ol(6))) },
  cama: { capa: "main", f: (x, P) => R(x - 470, PISO - 480, 50, 420, "#6a4a32", ol(6)) + R(x - 440, PISO - 320, 900, 110, "#f2ede4", `rx="20" ${ol(6)}`) + R(x - 440, PISO - 210, 900, 30, "#6a4a32", ol(5)) + El(x - 360, PISO - 330, 90, 40, "#ffffff", ol(5)),
    sobre: (x, P) => Pa(`M${x - 225},${PISO - 470} Q${x + 100},${PISO - 520} ${x + 460},${PISO - 440} L${x + 470},${PISO - 300} L${x - 235},${PISO - 300}Z`, mix(P.b, "#5a6a9a", 0.4), ol(6)) + Pa(`M${x - 100},${PISO - 420} q140,-20 300,10 M${x + 60},${PISO - 360} q140,-10 300,20`, "none", `stroke="${OL}" stroke-width="4" opacity=".4"`) },
  mesa: { capa: "fore", f: (x) => R(x - 420, 1320, 840, 46, "#6a4a32", ol(6)) + R(x - 400, 1366, 40, 500, "#5a3a26", ol(5)) + R(x + 360, 1366, 40, 500, "#5a3a26", ol(5)) },
  laberinto: { capa: "mid", f: (x, P, r) => laberinto(x - 150, 700, r, 240) + laberinto(x + 170, 760, r, 200) + laberinto(x, 980, r, 160) },
  serpientes: { capa: "main", f: (x) => { let s = R(x - 150, PISO - 160, 300, 160, "#8a6a40", ol(6)) + Li(x - 150, PISO - 100, x + 150, PISO - 100, "#6a4a2a", 6); [-80, 0, 80].forEach((d, i) => { s += `<g ${anim("serp", `translate(${x + d},${PISO - 150})`, `data-v="${i}"`)} transform="translate(${x + d},${PISO - 150})">${Pa("M0,0 C-30,-60 30,-100 0,-160 C-20,-190 10,-220 0,-230", "none", `stroke="${OL}" stroke-width="34" stroke-linecap="round"`)}${Pa("M0,0 C-30,-60 30,-100 0,-160 C-20,-190 10,-220 0,-230", "none", `stroke="#4a8a3a" stroke-width="22" stroke-linecap="round"`)}${El(0, -236, 20, 16, "#4a8a3a", ol(5))}${Ci(-7, -240, 4, "#ffd83a")}${Ci(7, -240, 4, "#ffd83a")}</g>`; }); return s; } },
  reloj: { capa: "mid", f: (x) => reloj(x, 560) },
  cartel: { capa: "mid", f: (x) => G(`rotate(-3 ${x} 820)`, R(x - 100, 680, 200, 270, "#f1ead8", ol(5)) + `<text x="${x}" y="726" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="34" fill="#b02020">SE BUSCA</text>` + R(x - 60, 744, 120, 130, "#b8b0a0", ol(3)) + Ci(x, 790, 28, "#6a6258") + R(x - 40, 820, 80, 54, "#6a6258") + R(x - 70, 890, 140, 10, "#6a6258") + R(x - 70, 910, 100, 10, "#6a6258")) },
  pizarra: { capa: "mid", f: (x, P) => pizarra(x, P) },
  puerta: { capa: "mid", f: (x) => R(x - 130, PISO - 520, 260, 400, "#2a1e18", ol(7)) + Pa(`M${x - 120},${PISO - 510} L${x + 40},${PISO - 470} L${x + 40},${PISO - 150} L${x - 120},${PISO - 130}Z`, "#fff0c8", 'opacity=".85"') + luz(x - 40, PISO - 300, 380, "#ffe0a0", 0.6) },
  sombra: { capa: "main", f: (x, P) => G(`translate(${x},${PISO}) scale(1.05)`, El(0, -590, 108, 118, "#050408") + Pa("M-76,-470 C-90,-300 -80,-120 -60,0 L60,0 C80,-120 90,-300 76,-470Z", "#050408") + Ci(-36, -600, 10, P.acento, anim("blink", "", 'data-v="9"')) + Ci(36, -600, 10, P.acento, anim("blink", "", 'data-v="9"')), 'opacity=".95"') },
  // avión por fuera con la puerta abierta y la escalerilla que baja al piso, junto a x (para subir o entrar)
  avion: { capa: "main", f: (x, P) => avionPuerta(x, P) },
  // camión blindado de costado con la puerta trasera abierta y bolsas de dinero: el asalto
  blindado: { capa: "main", f: (x) => G(`translate(${x},${PISO + 40})`, El(0, 10, 470, 34, "#000", 'opacity=".3"')
    + R(-420, -560, 640, 470, "#4e5a50", `rx="22" ${ol(8)}`) + R(-400, -540, 600, 30, cla("#4e5a50", 0.2)) + Array.from({ length: 5 }, (_, i) => Li(-380 + i * 140, -520, -380 + i * 140, -110, osc("#4e5a50", 0.25), 6)).join("")
    + Array.from({ length: 10 }, (_, i) => Ci(-400 + i * 64, -540, 6, "#8a968c")).join("") + R(-300, -420, 120, 30, "#1a1e24", ol(4)) + R(-120, -420, 120, 30, "#1a1e24", ol(4))
    + R(220, -430, 220, 340, "#5a665c", `rx="30" ${ol(8)}`) + Pa("M300,-410 L420,-410 L436,-280 L300,-280Z", "#8ab4d8", ol(5)) + R(420, -170, 40, 40, "#ffd84a", ol(4))
    + Pa("M-420,-540 L-560,-500 L-560,-150 L-420,-110Z", "#3e4a40", ol(6)) + R(-420, -520, 30, 390, "#141618")
    + El(-470, -150, 54, 40, "#c8a860", ol(5)) + Pa("M-500,-180 L-470,-210 L-440,-180", "none", `stroke="${OL}" stroke-width="5"`) + El(-370, -140, 50, 36, "#c8a860", ol(5))
    + [-280, 30, 330].map((wx) => Ci(wx, -80, 76, "#1a1a1e", ol(6)) + Ci(wx, -80, 30, "#8a8e94", ol(4))).join("")
    + Ci(-200, -600, 22, "#ff3a2a", `${ol(4)} data-a="blink" data-b="" data-v="5"`) + luz(-200, -600, 120, "#ff3a2a", 0.7, 'data-a="blink" data-b="" data-v="5"')) },
  // caza en vuelo bajo que cruza el cuadro de izquierda a derecha durante la frase, con postquemador y estelas
  caza: { capa: "main", f: (x, P) => `<g data-a="vuela" data-b="translate(${x},${PISO - 660})" transform="translate(${x},${PISO - 660})">${caza(1.05, "#8a96a4", P)}</g>` },
  // escuadrilla de 3 cazas en formación que cruza el cuadro
  escuadron: { capa: "main", f: (x, P) => `<g data-a="vuela" data-b="translate(${x},${PISO - 680})" transform="translate(${x},${PISO - 680})">${G("translate(-430,-180)", caza(0.62, "#7a8694", P))}${G("translate(-470,130)", caza(0.7, "#808c9a", P))}${caza(0.95, "#8a96a4", P)}</g>` },
  // muro de llamas a lo ancho del piso, centrado en x (algo arde: incendio, explosión, fuego que avanza)
  incendio: { capa: "fore", f: (x) => luz(x, PISO - 100, 900, "#ff6a1a", 0.75, 'data-a="parp" data-b=""') + Array.from({ length: 9 }, (_, i) => { const fx = x - 640 + i * 160, h = 260 + ((i * 37) % 5) * 60; return Pa(`M${fx - 90},${PISO + 160} Q${fx - 60},${PISO + 160 - h * 0.6} ${fx},${PISO + 160 - h} Q${fx + 60},${PISO + 160 - h * 0.6} ${fx + 90},${PISO + 160}Z`, "#ff7a1a", anim("llama", "", `data-v="${i}"`)) + Pa(`M${fx - 50},${PISO + 160} Q${fx - 30},${PISO + 160 - h * 0.35} ${fx},${PISO + 160 - h * 0.6} Q${fx + 30},${PISO + 160 - h * 0.35} ${fx + 50},${PISO + 160}Z`, "#ffd84a", anim("llama", "", `data-v="${i + 3}"`)); }).join("") + R(x - 800, PISO + 150, 1600, 400, "#2a0e06") },
  // trineo con un saco enorme de regalos robados
  // máquina invasora de 3 patas: cabeza en cúpula, ojo rojo, tentáculos y rayo de luz
  // cajero del banco atacado: pared de piedra, pantalla, teclado y el golpe morado de un arma alienígena
  cajero: { capa: "main", f: (x) => G(`translate(${x},${PISO})`, R(-260, -760, 520, 620, "#7a7066", ol(7)) + Array.from({ length: 6 }, (_, j) => Li(-260, -660 + j * 100, 260, -660 + j * 100, "#665c54", 4)).join("") + R(-280, -800, 560, 60, "#2a3a5a", ol(6))
    + R(-120, -600, 240, 380, "#3a3e46", `rx="10" ${ol(6)}`) + R(-90, -570, 180, 110, "#3a8ad8", ol(4)) + luz(0, -515, 120, "#6ab8ff", 0.6) + Array.from({ length: 9 }, (_, i) => R(-60 + (i % 3) * 44, -430 + Math.floor(i / 3) * 36, 32, 26, "#c8ccd2", ol(2))).join("") + R(-70, -300, 140, 14, "#111")
    + luz(150, -420, 220, "#b04aff", 0.85) + Pa("M120,-480 l40,30 l-20,10 l50,40 l-60,-20 l10,30 l-50,-50Z", "#e8c8ff", ol(3))) },
  // escombros de la invasión: bloques, vigas torcidas y piezas de metal alienígena con vetas moradas
  restos: { capa: "main", f: (x) => G(`translate(${x},${PISO})`, Array.from({ length: 7 }, (_, i) => R(-300 + i * 85, -150 - (i % 3) * 50, 120, 110, i % 2 ? "#8a8478" : "#7a4a2a", `transform="rotate(${(i * 29) % 50 - 25} ${-240 + i * 85} -100)" ${ol(5)}`)).join("")
    + Li(-280, -60, -40, -330, "#9a4a2a", 22) + Li(-40, -330, 120, -260, "#9a4a2a", 22) + Pa("M40,-120 L210,-260 L300,-190 L240,-40 L80,-20Z", "#34363e", ol(6)) + Pa("M90,-80 L200,-200 M150,-40 L260,-170", "none", `stroke="#c060ff" stroke-width="7"`) + luz(190, -140, 200, "#b04aff", 0.7)) },
  // núcleo de energía alienígena: cilindro con luz morada
  nucleo: { capa: "main", f: (x) => G(`translate(${x},${PISO - 90})`, luz(0, -60, 260, "#b04aff", 0.95, 'data-a="parp" data-b=""') + R(-46, -140, 92, 150, "#2a2a34", `rx="14" ${ol(6)}`) + R(-30, -124, 60, 118, "#d8a0ff", `rx="10" ${ol(3)}`) + R(-50, -150, 100, 24, "#4a4a58", `rx="8" ${ol(4)}`) + R(-50, 0, 100, 24, "#4a4a58", `rx="8" ${ol(4)}`)) },
  // esfera gris de bloques de juguete a medio armar
  bloques: { capa: "main", f: (x) => G(`translate(${x},${PISO - 150})`, Ci(0, -120, 120, "#9aa0a8", ol(6)) + Array.from({ length: 5 }, (_, j) => Li(-110, -200 + j * 40, 110, -200 + j * 40, "#7a8088", 4)).join("") + Ci(-44, -170, 28, "#7a8088", ol(4)) + Pa("M40,-238 L120,-238 L120,-160 Q60,-180 40,-238Z", "#2a2c34", ol(4)) + R(-140, -10, 280, 20, "#6a6e76", ol(4))) },
  // grieta luminosa que parte la cubierta en dos
  grieta: { capa: "main", f: (x) => Pa(`M${x - 30},${PISO - 140} L${x + 20},${PISO + 60} L${x - 40},${PISO + 260} L${x + 30},${PISO + 520} L${x - 20},${PISO + 900} L${x + 120},${PISO + 900} L${x + 70},${PISO + 520} L${x + 120},${PISO + 260} L${x + 60},${PISO + 60} L${x + 90},${PISO - 140}Z`, "#06101c", ol(6)) + luz(x + 30, PISO + 200, 320, "#c070ff", 0.9) + Pa(`M${x - 10},${PISO - 140} L${x + 30},${PISO + 60} L${x - 20},${PISO + 260}`, "none", `stroke="#f0d8ff" stroke-width="8"`) },
  tripode: { capa: "mid", f: (x) => {
    const hy = PISO - 860, met = "#8a9098", osc2 = "#4a5058";
    let s = [[-420, 0], [60, 140], [380, 0]].map(([dx, dz]) => Pa(`M${x - 40 + dx * 0.15},${hy + 120} Q${x + dx * 0.7},${hy + 520} ${x + dx},${PISO - 120 - dz * 0.2}`, "none", `stroke="${OL}" stroke-width="44" stroke-linecap="round"`) + Pa(`M${x - 40 + dx * 0.15},${hy + 120} Q${x + dx * 0.7},${hy + 520} ${x + dx},${PISO - 120 - dz * 0.2}`, "none", `stroke="${osc2}" stroke-width="28" stroke-linecap="round"`)).join("");
    s += Pa(`M${x - 300},${hy} Q${x - 260},${hy - 220} ${x},${hy - 240} Q${x + 300},${hy - 220} ${x + 340},${hy - 20} Q${x + 200},${hy + 150} ${x},${hy + 150} Q${x - 220},${hy + 140} ${x - 300},${hy}Z`, met, ol(8));
    s += Pa(`M${x - 240},${hy - 40} Q${x},${hy - 120} ${x + 280},${hy - 40}`, "none", `stroke="#b8c0c8" stroke-width="10"`);
    s += El(x + 170, hy + 30, 70, 36, "#ff2a2a", ol(5)) + luz(x + 170, hy + 30, 160, "#ff3a2a", 0.9, 'data-a="parp" data-b=""');
    s += [-120, -40, 40].map((dx) => Pa(`M${x + dx},${hy + 140} q-30,120 20,220 q40,80 -10,160`, "none", `stroke="${OL}" stroke-width="16" stroke-linecap="round"`)).join("");
    return s + Pa(`M${x + 170},${hy + 60} L${x + 520},${PISO} L${x - 60},${PISO}Z`, "#ff5a3a", 'opacity=".18"');
  } },
  trineo: { capa: "main", f: (x) => G(`translate(${x},${PISO})`, Pa("M-300,-40 L260,-40 Q340,-40 340,-120 L340,-160 L300,-160 L300,-110 Q300,-80 260,-80 L-300,-80Z", "#8a2a2a", ol(6)) + Pa("M-320,0 L300,0 Q380,0 380,-60", "none", `stroke="${OL}" stroke-width="12" stroke-linecap="round"`) + Li(-220, -40, -220, 0, OL, 10) + Li(180, -40, 180, 0, OL, 10)
    + Pa("M-260,-80 Q-300,-420 -40,-460 Q220,-420 180,-80Z", "#a8a090", ol(6)) + Pa("M-60,-450 q20,-60 60,-40", "none", `stroke="${OL}" stroke-width="8"`) + R(-200, -260, 90, 80, "#ff3a3a", ol(4)) + R(-60, -300, 80, 90, "#3aa8ff", ol(4)) + R(60, -230, 80, 70, "#ffd84a", ol(4))) },
  arbol_navidad: { capa: "mid", f: (x) => arbolNavidad(x, PISO - 120, 560) },
  chimenea: { capa: "mid", f: (x) => R(x - 220, PISO - 520, 440, 420, "#8a4a3a", ol(7)) + Array.from({ length: 6 }, (_, j) => Array.from({ length: 5 }, (_, i) => R(x - 220 + i * 88 + (j % 2) * 44, PISO - 520 + j * 70, 84, 66, "#9a5a46", ol(3))).join("")).join("") + R(x - 260, PISO - 560, 520, 50, "#5a3a2a", ol(6)) + R(x - 130, PISO - 340, 260, 240, "#1a0e08", ol(6)) + luz(x, PISO - 160, 200, "#ff9a3a", 0.8, 'data-a="parp" data-b=""') + R(x - 160, PISO - 600, 50, 70, "#c8282a", ol(4)) + R(x + 110, PISO - 600, 50, 70, "#2a7a3a", ol(4)) },
  // nubes que cruzan el cielo (exteriores de día o tarde, ferry, playa)
  nubes: { capa: "far", f: (x) => `<g data-a="deriva" data-b="" data-v="60">${nube(x - 300, 180, 1.0) + nube(x + 380, 330, 0.75) + nube(x - 900, 260, 0.85)}</g>` },
  // bandada que cruza el cielo
  // bicicleta con el carrito rojo enganchado atrás y el bebé envuelto en su manta (la salida prohibida al parque)
  bicicleta: { capa: "main", f: (x) => El(x, PISO + 10, 460, 34, "#000", 'opacity=".3"') + G(`translate(${x},${PISO})`,
    [-330, -70].map((cx) => Ci(cx, -100, 96, "none", `stroke="${OL}" stroke-width="16"`) + Ci(cx, -100, 96, "none", `stroke="#3a3e46" stroke-width="8"`) + Ci(cx, -100, 14, "#c8ccd2", ol(3)) + [0, 45, 90, 135].map((a) => Li(cx + 90 * Math.cos(a * Math.PI / 180), -100 + 90 * Math.sin(a * Math.PI / 180), cx - 90 * Math.cos(a * Math.PI / 180), -100 - 90 * Math.sin(a * Math.PI / 180), "#8a8e96", 3)).join("")).join("")
    + Pa("M-330,-100 L-250,-250 L-110,-250 L-70,-100 L-200,-100 L-250,-250 M-200,-100 L-110,-250", "none", `stroke="${OL}" stroke-width="18" stroke-linejoin="round" stroke-linecap="round"`)
    + Pa("M-330,-100 L-250,-250 L-110,-250 L-70,-100 L-200,-100 L-250,-250 M-200,-100 L-110,-250", "none", `stroke="#2a8a8a" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"`)
    + Li(-250, -250, -270, -310, OL, 12) + Pa("M-300,-318 L-236,-306", "none", `stroke="${OL}" stroke-width="12" stroke-linecap="round"`) + El(-110, -268, 46, 14, "#5a3a22", ol(4)) + Li(-110, -250, -110, -262, OL, 8)
    + Li(-70, -110, 30, -130, OL, 7)
    + R(20, -230, 330, 120, "#d23a2a", `rx="12" ${ol(7)}`) + R(36, -214, 298, 18, "#ff6a52", 'opacity=".6"') + Ci(90, -86, 34, "#2a2a30", ol(5)) + Ci(290, -86, 34, "#2a2a30", ol(5)) + Ci(90, -86, 10, "#c8ccd2") + Ci(290, -86, 10, "#c8ccd2")
    + El(185, -240, 92, 48, "#7ab8e8", ol(5)) + Ci(185, -286, 40, "#f2c8a4", ol(5)) + Pa("M172,-322 q10,-18 22,0", "none", `stroke="${OL}" stroke-width="5" stroke-linecap="round"`) + Ci(172, -290, 5, OL) + Ci(198, -290, 5, OL) + Pa("M176,-272 q9,7 18,0", "none", `stroke="${OL}" stroke-width="4" stroke-linecap="round"`) + El(160, -278, 8, 5, "#f08a8a", 'opacity=".7"') + El(210, -278, 8, 5, "#f08a8a", 'opacity=".7"')) },
  // águila gigante y dorada con las alas abiertas: planea bajo el protagonista (que va encima, pose flotar)
  aguila: { capa: "main", f: (x) => `<g data-a="planea" data-b="translate(${x},${PISO - 170})" transform="translate(${x},${PISO - 170})">`
    + [-1, 1].map((k) => `<g data-a="batir" data-b="" data-v="${k > 0 ? 1 : 0}"><g transform="scale(${k},1)">${Pa("M60,-20 Q260,-190 520,-150 L470,-110 L540,-90 L480,-60 L540,-30 L460,-10 Q300,10 60,30Z", "#6a4422", ol(7))}${Pa("M90,-10 Q260,-130 440,-110 Q300,-40 90,20Z", "#8a5a2a")}${[0, 1, 2, 3].map((i) => Li(200 + i * 70, -110 + i * 8, 260 + i * 70, -40 + i * 6, "#4a2e16", 5)).join("")}</g></g>`).join("")
    + El(0, 0, 150, 80, "#6a4422", ol(7)) + El(-20, -20, 110, 40, "#8a5a2a", 'opacity=".8"') + Pa("M150,10 L260,-20 L260,60Z", "#5a3a1c", ol(6))
    + Ci(-150, -60, 66, "#c8923a", ol(7)) + Pa("M-176,-104 Q-150,-130 -112,-110 Q-140,-90 -176,-104Z", "#e8b85a") + Ci(-172, -72, 12, "#ffd84a", ol(4)) + Ci(-174, -72, 5, OL)
    + Pa("M-206,-66 Q-262,-60 -250,-20 Q-236,-38 -212,-38Z", "#f2c23a", ol(5)) + Pa("M-60,70 l-14,50 m30,-50 l-10,52", "none", `stroke="#f2c23a" stroke-width="10" stroke-linecap="round"`)
    + luz(0, 0, 320, "#ffd84a", 0.35) + `</g>` },
  // bandada enorme de cuervos negros que baja del cielo y se lleva al bebé envuelto en su manta azul
  cuervos: { capa: "mid", f: (x) => { const rr = rng(Math.round(x) + 7); let s = "";
    for (let i = 0; i < 26; i++) { const cx = x - 520 + rr() * 1040, cy = 260 + rr() * 640, sc = 0.7 + rr() * 0.8, k = rr() > 0.5 ? 1 : -1;
      s += `<g transform="translate(${cx.toFixed(0)},${cy.toFixed(0)}) scale(${(sc * k).toFixed(2)},${sc.toFixed(2)})">${Pa("M-40,4 L-70,-8 L-66,14Z", "#14121a", ol(3))}${El(0, 0, 40, 20, "#1c1a24", ol(4))}${Ci(34, -12, 16, "#1c1a24", ol(4))}${Pa("M46,-16 L70,-8 L46,-4Z", "#4a4650", ol(3))}${Ci(38, -16, 3.5, "#ffd84a")}<g data-a="batir" data-b="" data-v="${i}">${Pa("M-14,-6 Q-30,-70 -80,-64 Q-44,-30 -6,6Z", "#26232e", ol(4))}${Pa("M8,-6 Q20,-66 64,-74 Q36,-30 14,6Z", "#2e2a38", ol(4))}</g></g>`; }
    const bx = x, by = 640;
    s += [-60, 0, 60].map((d) => Li(bx + d, by - 120, bx + d * 0.5, by - 30, OL, 5)).join("") + El(bx, by, 74, 56, "#7ab8e8", ol(6)) + Pa(`M${bx - 74},${by} Q${bx},${by + 40} ${bx + 74},${by}`, "none", `stroke="#5a9ad0" stroke-width="8"`) + Ci(bx, by - 34, 34, "#f2c8a4", ol(5)) + Ci(bx - 11, by - 38, 4, OL) + Ci(bx + 11, by - 38, 4, OL) + El(bx, by - 22, 9, 7, OL)
      + [[-90, -150], [0, -170], [90, -150]].map(([dx, dy], i) => `<g transform="translate(${bx + dx},${by + dy}) scale(1.25)">${El(0, 0, 40, 20, "#1c1a24", ol(4))}${Ci(30, -10, 16, "#1c1a24", ol(4))}${Pa("M42,-14 L66,-6 L42,-2Z", "#4a4650", ol(3))}${Ci(34, -14, 3.5, "#ffd84a")}<g data-a="batir" data-b="" data-v="${i + 3}">${Pa("M-14,-6 Q-30,-70 -80,-64 Q-44,-30 -6,6Z", "#26232e", ol(4))}${Pa("M8,-6 Q20,-66 64,-74 Q36,-30 14,6Z", "#2e2a38", ol(4))}</g></g>`).join("");
    return `<g data-a="remolino" data-b="" data-v="0">${s}</g>`; } },
  pajaros: { capa: "mid", f: (x) => `<g data-a="aleteo" data-b="" data-v="1">${[[0, 0], [70, -30], [140, 10], [-60, 40], [210, -10]].map(([dx, dy]) => pajaro(x - 700 + dx, 520 + dy)).join("")}</g>` },
  // estantería llena de libros de colores (cuarto, biblioteca, librería)
  estante: { capa: "mid", f: (x) => { const y0 = PISO - 960, w = 460, rr = rng(Math.round(x)); let s = R(x - w / 2 - 22, y0 - 24, w + 44, 870, "#7a4e2c", ol(7));
    for (let j = 0; j < 4; j++) { const yb = y0 + 30 + j * 205; s += R(x - w / 2, yb, w, 170, "#3a2414"); let bx = x - w / 2 + 8;
      while (bx < x + w / 2 - 40) { const bw = 26 + rr() * 26, bh = 110 + rr() * 52; s += R(bx, yb + 170 - bh, bw, bh, ["#d8503a", "#3a8ad8", "#f0b83a", "#3ab87a", "#8a5ad8", "#f4ecd8"][Math.floor(rr() * 6)], ol(3)) + R(bx + 5, yb + 186 - bh, bw - 10, 6, "#fff", 'opacity=".55"'); bx += bw + 4; }
      s += R(x - w / 2 - 22, yb + 170, w + 44, 24, "#8a5a34", ol(4)); }
    return s; } },
  // libros que tiemblan y caen del estante al piso, uno tras otro (algo invisible los tira)
  libros_caen: { capa: "main", f: (x) => Array.from({ length: 7 }, (_, i) => { const bx = x - 270 + i * 90, by = PISO - 880 + (i % 3) * 130, d = PISO - 175 - (i % 2) * 18 - by;
    return `<g data-a="cae" data-b="translate(${bx},${by})" data-v="${i}" data-c="${d}" transform="translate(${bx},${by})">${R(-32, -46, 64, 92, ["#d8503a", "#3a8ad8", "#f0b83a", "#3ab87a", "#8a5ad8", "#f4ecd8"][i % 6], `rx="6" ${ol(4)}`)}${R(-24, -38, 9, 76, "#fff", 'opacity=".5"')}${R(-16, -8, 34, 7, "#fff", 'opacity=".65"')}</g>`; }).join("") },
  // tormenta de polvo: velo ocre y ráfagas que cruzan rápido
  polvo: { capa: "fore", f: () => R(-800, -500, 2700, 2600, "#c8965a", 'opacity=".32"') + Array.from({ length: 8 }, (_, i) => `<g data-a="viento" data-b="" data-v="${i}">${El(0, 260 + i * 200, 520 + (i % 3) * 170, 64 + (i % 2) * 40, "#e0b47a", 'opacity=".62"')}${Array.from({ length: 14 }, (_, k) => Ci((k * 97) % 760 - 380, 260 + i * 200 + ((k * 53) % 130) - 65, 4 + (k % 3) * 3, "#f6deb0", 'opacity=".8"')).join("")}</g>`).join("") },
  // maizal: hileras de maíz que se mecen
  maizal: { capa: "mid", f: (x) => { let s = ""; for (let j = 0; j < 2; j++) for (let i = 0; i < 24; i++) { const sx = x - 1200 + i * 100 + j * 50, b = PISO - 130 + j * 60, h = 380 + ((i * 37) % 5) * 32 - j * 50;
    s += `<g data-a="mece" data-b="translate(${sx},${b})" data-v="${i + j}" transform="translate(${sx},${b})">${Pa(`M0,0 Q-8,${-h / 2} 0,${-h}`, "none", `stroke="${OL}" stroke-width="15" stroke-linecap="round"`)}${Pa(`M0,0 Q-8,${-h / 2} 0,${-h}`, "none", `stroke="#5aa83a" stroke-width="9" stroke-linecap="round"`)}${Pa(`M0,${-h * 0.42} q-64,-24 -88,30 q40,-4 88,-14Z`, "#74c04a", ol(3))}${Pa(`M0,${-h * 0.62} q64,-24 88,30 q-40,-4 -88,-14Z`, "#74c04a", ol(3))}${El(10, -h * 0.55, 15, 36, "#f6cc4a", ol(3))}${Pa(`M-6,${-h} l6,-34 l6,34`, "#e8d07a", ol(2))}</g>`; } return s; } },
  // cohete que despega con fuego y humo
  cohete: { capa: "main", f: (x, P, r, e) => `<g data-a="despega" data-b="translate(${x},${PISO - 140})" transform="translate(${x},${PISO - 140})">${luz(0, -10, 300, "#ffb04a", 0.9)}<g data-a="llama" data-b="">${Pa("M-50,-90 Q0,150 50,-90Z", "#ff7a2a", ol(4))}${Pa("M-26,-90 Q0,60 26,-90Z", "#ffe04a")}</g>${R(-74, -540, 148, 440, "#f4f4f4", `rx="34" ${ol(7)}`)}${Pa("M-74,-520 Q0,-730 74,-520Z", "#e03a3a", ol(7))}${Ci(0, -410, 40, "#3a8ad8", ol(6))}${Ci(-12, -422, 12, "#cfeaff")}${R(-74, -300, 148, 26, "#e03a3a")}${Pa("M-74,-210 L-160,-90 L-74,-120Z", "#e03a3a", ol(6))}${Pa("M74,-210 L160,-90 L74,-120Z", "#e03a3a", ol(6))}${R(-54, -118, 108, 30, "#6a6a74", ol(5))}</g>${e && e.lugar === "espacio" ? "" : Array.from({ length: 7 }, (_, i) => El(x - 330 + i * 110, PISO - 120 - (i % 2) * 30, 96, 56, "#f0ece4", `opacity=".9" ${ol(4)}`)).join("")}` },  // humo solo en tierra firme
  // planeta con anillos y brillo
  planeta: { capa: "far", f: (x) => luz(x, 720, 560, "#ffcf8a", 0.45) + G(`translate(${x},720) rotate(-12)`, Pa("M-430,0 A430,96 0 0,1 430,0", "none", `stroke="${OL}" stroke-width="32"`) + Pa("M-430,0 A430,96 0 0,1 430,0", "none", `stroke="#f2d8a0" stroke-width="20"`)
    + Ci(0, 0, 240, "#e0a460", ol(7)) + El(0, -96, 226, 26, "#c8843e") + El(0, 22, 238, 22, "#f0c07a") + El(0, 118, 196, 20, "#b8743a") + Ci(-80, -90, 50, "#fff", 'opacity=".18"')
    + Pa("M-430,0 A430,96 0 0,0 430,0", "none", `stroke="${OL}" stroke-width="32"`) + Pa("M-430,0 A430,96 0 0,0 430,0", "none", `stroke="#f2d8a0" stroke-width="20"`)) },
  // la Tierra, que se hace cada vez más pequeña
  tierra: { capa: "far", f: (x) => `<g data-a="aleja" data-b="translate(${x},760)" transform="translate(${x},760)">${luz(0, 0, 380, "#6ac8ff", 0.6)}${Ci(0, 0, 210, "#2a7ad8", ol(7))}${Pa("M-120,-120 q60,-40 110,0 q30,60 -30,90 q-40,40 -90,0 q-30,-50 10,-90Z", "#4ab04a", ol(4))}${Pa("M40,30 q70,-20 110,30 q10,70 -50,90 q-60,0 -70,-50Z", "#4ab04a", ol(4))}${Pa("M-170,40 q60,10 70,50", "none", 'stroke="#fff" stroke-width="12" opacity=".8" stroke-linecap="round"')}${Pa("M20,-170 q80,10 120,60", "none", 'stroke="#fff" stroke-width="12" opacity=".8" stroke-linecap="round"')}${Ci(-70, -80, 60, "#fff", 'opacity=".18"')}</g>` },
  // agujero negro: disco de luz que gira alrededor de una esfera negra
  agujero_negro: { capa: "far", f: (x) => luz(x, 700, 700, "#ff9a3a", 0.7) + G(`translate(${x},700)`, Ci(0, 0, 230, "none", 'stroke="#ffd27a" stroke-width="30" opacity=".9"') + Ci(0, 0, 230, "none", 'stroke="#fff4d0" stroke-width="10" stroke-dasharray="40 30" data-a="flujo" data-v="60"')
    + El(0, 0, 470, 120, "none", 'stroke="#ff9a3a" stroke-width="46" opacity=".95"') + El(0, 0, 470, 120, "none", 'stroke="#ffe8a0" stroke-width="12" stroke-dasharray="70 40" data-a="flujo" data-v="140"')
    + Ci(0, 0, 160, "#05030a") + Ci(0, 0, 166, "none", 'stroke="#fff0c0" stroke-width="5"')
    + Pa("M-470,0 A470,120 0 0,0 470,0", "none", 'stroke="#ffb04a" stroke-width="46"') + Pa("M-470,0 A470,120 0 0,0 470,0", "none", 'stroke="#fff4c8" stroke-width="12" stroke-dasharray="70 40" data-a="flujo" data-v="140"')) },
  // agujero de gusano: esfera de cristal que refleja otro cielo
  agujero_gusano: { capa: "far", f: (x) => luz(x, 720, 560, "#8ac8ff", 0.65) + G(`translate(${x},720)`, Ci(0, 0, 240, grad([[0, "#dff2ff"], [0.5, "#7a9aff"], [1, "#4a3aa8"]]), ol(6))
    + Array.from({ length: 4 }, (_, k) => El(0, 0, 220 - k * 46, 70 - k * 12, "none", `stroke="#fff" stroke-width="6" stroke-dasharray="24 18" opacity="${0.75 - k * 0.12}" data-a="flujo" data-v="${80 + k * 30}"`)).join("")
    + Ci(-80, -90, 46, "#fff", 'opacity=".45"') + Ci(0, 0, 254, "none", 'stroke="#cfe8ff" stroke-width="8" opacity=".8"')) },
  // ola gigante que se levanta detrás
  ola: { capa: "mid", f: (x) => `<g data-a="sube" data-b="" transform="translate(0,1100)">${Pa(`M${x - 1300},${PISO + 600} L${x - 1300},${PISO - 300} Q${x - 700},${PISO - 520} ${x - 200},${PISO - 1050} Q${x + 160},${PISO - 1420} ${x + 520},${PISO - 1180} Q${x + 300},${PISO - 1160} ${x + 250},${PISO - 980} Q${x + 620},${PISO - 520} ${x + 1300},${PISO - 340} L${x + 1300},${PISO + 600}Z`, grad([[0, "#4ab0e8"], [1, "#1a5a9a"]]), ol(8))}${Pa(`M${x - 200},${PISO - 1050} Q${x + 160},${PISO - 1420} ${x + 520},${PISO - 1180} Q${x + 300},${PISO - 1160} ${x + 250},${PISO - 980}`, "#f4fbff", ol(6))}${Array.from({ length: 6 }, (_, i) => Pa(`M${x - 900 + i * 300},${PISO - 300 - i * 90} q80,-40 160,0`, "none", 'stroke="#d8f0ff" stroke-width="10" stroke-linecap="round" opacity=".8"')).join("")}</g>` },
  // teléfono público de esquina: marco metálico, vidrios celestes, letrero azul arriba y el aparato en el panel derecho
  // cadena gruesa que baja de la tubería de la pared hasta el tobillo del personaje que está en x
  cadena: { capa: "main", f: (x) => { const ox = x < 540 ? x - 330 : x + 330; let s = ""; for (let i = 0; i < 9; i++) { const k = i / 8, cx = ox + (x - ox) * k, cy = PISO - 120 + Math.sin(k * Math.PI) * 50; s += El(cx, cy, 26, 15, "none", `stroke="${OL}" stroke-width="12"`) + El(cx, cy, 26, 15, "none", 'stroke="#9aa0a8" stroke-width="6"'); } return s + R(ox - 30, PISO - 150, 60, 60, "#5a5e66", `rx="8" ${ol(5)}`) + R(x - 40, PISO - 50, 80, 34, "#7a8088", `rx="10" ${ol(5)}`); } },
  // dos sierras de arco que aparecen en el piso (la herramienta que no corta el metal)
  sierra: { capa: "main", f: (x) => G(`translate(${x},${PISO + 40})`, `<g data-a="titila" data-b="" data-v="1.5">${luz(0, 0, 180, "#fff6c8", 0.4)}</g>` + [0, 1].map((k) => G(`translate(${k * 60 - 30},${k * 50}) rotate(${-10 + k * 16})`, Pa("M-150,-50 L130,-50 L130,-90 L-150,-90", "none", `stroke="${OL}" stroke-width="14"`) + Pa("M-150,-50 L130,-50 L130,-90 L-150,-90", "none", 'stroke="#c0c4cc" stroke-width="7"') + R(-150, -58, 280, 16, "#e0e4ea", ol(3)) + Array.from({ length: 14 }, (_, i) => Pa(`M${-146 + i * 20},-42 l10,-8 l10,8`, "#8a9098")).join("") + R(130, -100, 50, 110, "#c83a2a", `rx="12" ${ol(5)}`))).join("")) },
  // grabadora de microcasete en el piso, con la cinta que gira y su luz roja encendida
  grabadora: { capa: "main", f: (x) => G(`translate(${x},${PISO + 10})`, R(-90, -70, 180, 110, "#2a2a30", `rx="12" ${ol(6)}`) + R(-70, -52, 140, 50, "#4a4a52", ol(3)) + `<g data-a="gira" data-b="" data-v="2">${Ci(-34, -27, 16, "#c8c8d0", ol(3))}${Li(-34, -40, -34, -14, OL, 3)}</g><g data-a="gira" data-b="" data-v="2">${Ci(34, -27, 16, "#c8c8d0", ol(3))}${Li(34, -40, 34, -14, OL, 3)}</g>` + Ci(64, 20, 9, "#ff3030", 'data-a="titila" data-v="3"') + Array.from({ length: 4 }, (_, i) => R(-70 + i * 30, 10, 22, 14, "#8a8a92", ol(2))).join("")) },
  // cara de arcilla: un rostro de barro flotando en el aire, la mitad sana y la otra que se derrite en gotas que caen; los nanitos chispean celestes alrededor
  cara_arcilla: { capa: "main", f: (x) => G(`translate(${x},${PISO - 430}) scale(0.82)`, `<g data-a="titila" data-b="" data-v="2.2">${luz(0, -20, 300, "#7ad4ff", 0.38)}</g>`
    + [[20, 140, 0], [62, 128, 1], [98, 96, 2], [122, 30, 3]].map(([dx, dy, i]) => `<g data-a="gotea" data-b="translate(${dx},${dy})" data-v="${i}" transform="translate(${dx},${dy})">${R(-15, -10, 30, 150 + i * 20, "#94683f", `rx="15" ${ol(4)}`)}</g>`).join("")
    + Pa("M-130,-40 Q-140,-205 0,-212 Q140,-205 130,-40 Q126,92 60,150 Q0,182 -60,150 Q-126,92 -130,-40Z", "#c09a70", ol(7))
    + Pa("M0,-212 Q140,-205 130,-40 Q126,92 60,150 Q30,166 0,172Z", "#9c7046")
    + Pa("M-90,-120 Q-60,-150 -20,-128", "none", `stroke="${OL}" stroke-width="6" stroke-linecap="round"`)
    + El(-52, -62, 26, 17, "#fff", ol(4)) + Ci(-50, -62, 10, OL) + El(56, -40, 22, 30, "#3a2416", ol(4))
    + Pa("M-20,-30 Q-6,10 -24,24", "none", `stroke="${OL}" stroke-width="5" stroke-linecap="round"`)
    + Pa("M-54,74 Q0,98 52,86", "none", `stroke="${OL}" stroke-width="7" stroke-linecap="round"`)
    + [[-170, -150], [160, -190], [190, 40], [-180, 60], [-110, 200], [150, 210]].map(([a, b], i) => `<g data-a="titila" data-b="" data-v="${3 + i}">${Ci(a, b, 9, "#bff0ff", ol(2))}</g>`).join("")) },
  // jeringa de nanitos: un tubo con líquido celeste que brilla, la aguja hacia abajo y el émbolo apretado
  jeringa: { capa: "main", f: (x) => G(`translate(${x},${PISO - 330}) rotate(-28)`, `<g data-a="titila" data-b="" data-v="3">${luz(0, -20, 170, "#5ad8ff", 0.5)}</g>`
    + R(-26, -140, 52, 210, "#eef8fb", `rx="10" ${ol(5)}`) + `<g data-a="titila" data-b="" data-v="4">${R(-18, -50, 36, 112, "#4ad0ff", 'rx="6"')}</g>`
    + [-110, -80, -50, -20, 10, 40].map((y) => Li(-26, y, -10, y, OL, 3)).join("") + R(-9, -220, 18, 84, "#8a8a92", ol(4)) + R(-40, -230, 80, 16, "#8a8a92", `rx="6" ${ol(4)}`)
    + R(-34, 66, 68, 14, "#8a8a92", ol(4)) + Li(0, 80, 0, 170, "#c8ccd4", 6)) },
  // máquina del tiempo: auto plateado bajo, de puertas de ala de gaviota abiertas, rejillas atrás y una bobina azul que chisporrotea (quieto)
  maquina_tiempo: { capa: "main", f: (x) => G(`translate(${x},${PISO})`, autoTiempo()) },
  // la máquina a toda velocidad: cruza el cuadro de izquierda a derecha y deja dos estelas de fuego en el piso que siguen ardiendo (llega a la velocidad del salto)
  maquina_88: { capa: "main", f: (x) => `<g data-a="m88" data-b="" data-v="${x}"><g class="fuego">${[0, 1].map((k) => R(x - 700, PISO - 8 + k * 40, 10, 30, "#ff6a10", `class="ft" rx="12" ${ol(3)}`) + R(x - 700, PISO + k * 40, 10, 12, "#ffe07a", 'class="ft" rx="6"')).join("")}<g data-a="titila" data-b="" data-v="8">${luz(x, PISO + 20, 520, "#ff8a2a", 0.55)}</g></g><g class="carro" transform="translate(${x - 700},${PISO})">${autoTiempo()}${[0, 1, 2].map((k) => Pa(`M${-420 - k * 30},${-120 + k * 30} l-${120 + k * 40},0`, "none", 'stroke="#bfe8ff" stroke-width="8" stroke-linecap="round" opacity=".7"')).join("")}</g></g>` },
  // torre del reloj del pueblo: fachada con columnas, el gran reloj detenido y el rayo que cae en zigzag sobre la punta (siempre visible) y enciende el cielo
  torre_reloj: { capa: "mid", f: (x) => G(`translate(${x},220)`, R(-360, 760, 720, 640, "#c8b89a", ol(7)) + Array.from({ length: 5 }, (_, i) => R(-300 + i * 140, 820, 60, 560, "#e4d8c0", ol(4))).join("") + Pa("M-400,770 L0,600 L400,770Z", "#b8a888", ol(6))
      + R(-150, 260, 300, 360, "#d8ccb4", ol(7)) + Pa("M-170,270 L0,120 L170,270Z", "#8a5a3a", ol(6)) + Li(0, 120, 0, 40, OL, 6)
      + Ci(0, 420, 118, "#f8f2e0", ol(7)) + Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return Li(Math.cos(a) * 92, 420 + Math.sin(a) * 92, Math.cos(a) * 106, 420 + Math.sin(a) * 106, OL, 6); }).join("")
      + Li(0, 420, -52, 380, OL, 10) + Li(0, 420, 18, 330, OL, 7) + Ci(0, 420, 10, OL)
      + `<g data-a="titila" data-b="" data-v="9">${luz(0, 80, 900, "#e8f0ff", 0.8)}</g>`
      + ["M-330,-150 L-170,-40 L-230,-20 L-60,70 L-110,80 L0,120", "M-170,-40 L-120,-110"].map((d) => Pa(d, "none", 'stroke="#fff" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"') + Pa(d, "none", 'stroke="#8ac0ff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"')).join("")) },
  telefono_publico: { capa: "main", f: (x) => G(`translate(${x},${PISO})`,
    R(-150, -640, 300, 640, "#bfe4f4", `opacity=".35"`) + R(-160, -660, 320, 24, "#5a6470", ol(5)) + R(-160, -660, 18, 660, "#5a6470", ol(4)) + R(142, -660, 18, 660, "#5a6470", ol(4))
    + R(-160, -720, 320, 64, "#1e5ab4", `rx="8" ${ol(5)}`) + `<text x="0" y="-676" text-anchor="middle" font-family="Oswald" font-weight="600" font-size="40" fill="#fff" letter-spacing="4">TELÉFONO</text>`
    + R(96, -470, 52, 120, "#3a3e44", `rx="6" ${ol(4)}`) + R(104, -456, 36, 40, "#9aa4ae") + Pa("M100,-350 Q70,-300 110,-260", "none", `stroke="${OL}" stroke-width="5"`)
    + R(-160, -260, 320, 10, "#5a6470") + Li(-120, -620, -60, -380, "#fff", 6, 'opacity=".5"')) },
  // mira láser del francotirador: línea roja que baja desde lo alto y un punto rojo que tiembla sobre el blanco (la amenaza invisible)
  laser: { capa: "fore", f: (x) => `<g data-a="laser" data-b="" data-v="${x}">${Li(x + 900, PISO - 1500, x, PISO - 340, "#ff2a2a", 4, 'opacity=".55"')}${Ci(x, PISO - 340, 26, "#ff2a2a", 'opacity=".35"')}${Ci(x, PISO - 340, 11, "#ff3030")}</g>` },
  // bota lanzada: sale de x (la mano de quien lanza) y sale a la altura de la mano, sube por encima de los subtítulos y cae 500 px más adelante desde el 38 % de la frase (con «+» aparece justo antes); y rebota en el piso (alguien lanza un objeto para probar algo)
  // pulsera rosa con dije de gato: la prenda que se pierde y motiva la búsqueda
  pulsera_gato: { capa: "main", f: (x) => G(`translate(${x},${PISO - 300}) scale(1.3)`, Pa("M-70,0 A70,44 0 1,0 70,0 A70,44 0 1,0 -70,0", "none", 'stroke="#ff8ab0" stroke-width="12" stroke-linecap="round"') + Ci(0, 52, 26, "#ffd23f", ol(4)) + Pa("M-22,40 L-18,16 L-4,30Z M22,40 L18,16 L4,30Z", "#ffd23f", ol(3)) + Ci(-8, 50, 3, "#222") + Ci(8, 50, 3, "#222")) },
  // guante de boxeo: rojo, con la muñeca blanca y el pulgar marcado
  guante: { capa: "main", f: (x) => G(`translate(${x},${PISO - 330}) rotate(-12) scale(1.5)`, Pa("M-70,-70 C-70,-170 70,-170 70,-70 L70,20 C70,84 40,104 -8,104 C-60,104 -70,64 -70,20Z", "#e0322a", ol(7)) + Pa("M-40,-40 C-20,-70 20,-70 40,-40", "none", 'stroke="#ff8a80" stroke-width="10" stroke-linecap="round"') + R(-62, 60, 124, 56, "#ffffff", `rx="10" ${ol(5)}`) + Ci(0, -120, 14, "#ff8a80", ol(3))) },
  // bomba en la maleta: maleta negra con cables y un visor rojo (la obra gira en torno a ella)
  bomba_maleta: { capa: "main", f: (x) => G(`translate(${x},${PISO - 200}) scale(1.2)`, R(-90, -70, 180, 120, "#2a2a30", `rx="16" ${ol(6)}`) + R(-30, -98, 60, 34, "#1a1a20", `rx="8" ${ol(4)}`) + R(-64, -36, 128, 46, "#101014", `rx="8"`) + R(-56, -30, 112, 34, "#ff3a2a", `rx="5" opacity=".9"`) + Pa("M-70,20 L-30,50 L10,20 L50,50 L86,20", "none", 'stroke="#ffd23f" stroke-width="7" stroke-linecap="round"')) },
  bota: { capa: "main", f: (x) => `<g data-a="arco" data-b="translate(${x},${PISO - 380}) scale(1.5)" data-v="0" transform="translate(${x},${PISO - 380}) scale(1.5)">${Pa("M-30,-70 L14,-70 L14,-10 L52,4 Q62,14 56,26 L-34,26 Q-42,0 -30,-70Z", "#6a4428", ol(6))}${R(-36, 16, 96, 12, "#2a1a10", 'rx="5"')}${R(-28, -58, 40, 10, "#8a5e3a")}</g>` },
  // pistola de mercado negro: cañón metálico y un halo verde que guarda a quien dispara
  pistola: { capa: "main", f: (x) => G(`translate(${x},${PISO - 300}) scale(2.2)`, Ci(0, -20, 170, "#5affb0", 'opacity=".35"') + R(-120, -40, 230, 70, "#ffd23f", `rx="12" ${ol(7)}`) + R(-30, 20, 60, 140, "#ff3b5c", `rx="10" ${ol(6)}`) + R(110, -30, 60, 36, "#ffd23f", `rx="8" ${ol(5)}`) + Ci(0, -4, 22, "#5affb0", ol(4))) },
  // puerta roja de la casa: marco oscuro, hoja roja con paneles y un halo que se filtra por la rendija
  puerta_roja: { capa: "main", f: (x) => G(`translate(${x},${PISO - 210}) scale(1.25)`, Ci(0, 0, 230, "#ff3b5c", 'opacity=".22"') + R(-100, -170, 200, 340, "#2a0a14", `rx="8" ${ol(6)}`) + R(-80, -150, 160, 300, "#c81e3c", `rx="6" ${ol(6)}`) + R(-52, -120, 104, 110, "#a1162f", `rx="4" ${ol(4)}`) + R(-52, 10, 104, 110, "#a1162f", `rx="4" ${ol(4)}`) + R(-80, -152, 160, 6, "#ff9ab0", 'opacity=".7"') + Ci(56, 10, 9, "#ffd23f", ol(3))) },
  // maleta junto al personaje
  maleta: { capa: "main", f: (x) => G(`translate(${x},${PISO})`, R(-110, -230, 220, 200, "#8a4a2a", `rx="18" ${ol(6)}`) + R(-45, -270, 90, 44, "none", `rx="14" stroke="${OL}" stroke-width="12"`) + R(-110, -150, 220, 18, "#5a2e1a") + R(-80, -238, 20, 216, "#c89a4a") + R(60, -238, 20, 216, "#c89a4a") + Ci(-70, -14, 14, OL) + Ci(70, -14, 14, OL)) },
  // fajos de billetes y billetes que caen
  dinero: { capa: "main", f: (x) => G(`translate(${x},${PISO})`, Array.from({ length: 4 }, (_, i) => R(-120 + (i % 2) * 30, -60 - i * 50, 220, 48, "#6ac46a", `rx="6" ${ol(4)}`) + R(-30 + (i % 2) * 30, -60 - i * 50, 30, 48, "#e8e0b0")).join(""))
    + Array.from({ length: 5 }, (_, i) => { const bx = x - 260 + i * 130, by = 380 + (i % 2) * 120; return `<g data-a="cae" data-b="translate(${bx},${by})" data-v="${i}" data-c="${PISO - 60 - by}" transform="translate(${bx},${by})">${R(-50, -24, 100, 48, "#7ad47a", `rx="5" ${ol(3)}`)}${Ci(0, 0, 13, "#4a9a4a")}</g>`; }).join("") },
  // pantalla con señales que se mueven y luces que titilan (computador, monitor, televisor)
  pantalla: { capa: "mid", f: (x) => R(x - 220, 620, 440, 300, "#20242c", `rx="18" ${ol(7)}`) + R(x - 196, 644, 392, 252, "#0e3a3a") + `<g clip-path="none">${Pa(`M${x - 190},780 l60,0 l20,-60 l24,110 l20,-50 l60,0 l20,-40 l20,80 l60,0 l20,-30 l60,0`, "none", 'stroke="#5affb0" stroke-width="7" stroke-linejoin="round" data-a="monitor"')}</g>`
    + Array.from({ length: 5 }, (_, i) => R(x - 180, 660 + i * 22, 80 + ((i * 47) % 90), 10, "#5affb0", `opacity=".6" data-a="titila" data-v="${2 + i}"`)).join("") + R(x - 20, 920, 40, 120, "#3a3e46", ol(5)) + R(x - 110, 1036, 220, 24, "#3a3e46", ol(5)) },
  // luces que parpadean (guirnalda de focos de colores)
  luces: { capa: "mid", f: (x) => { let s = Pa(`M${x - 900},420 Q${x},520 ${x + 900},420`, "none", `stroke="${OL}" stroke-width="5"`); for (let i = 0; i < 18; i++) { const k = i / 17, lx = x - 900 + 1800 * k, ly = 420 + Math.sin(k * Math.PI) * 74, c = ["#ff4a4a", "#ffd84a", "#4affa0", "#4ab0ff", "#ff7ae0"][i % 5]; s += Ci(lx, ly + 18, 16, c, `${ol(3)} data-a="titila" data-v="${3 + (i % 4)}"`) + luz(lx, ly + 18, 60, c, 0.7, `data-a="titila" data-v="${3 + (i % 4)}"`); } return s; } },
  // mancha verde brillante en el pasto (la pista extraña): charco con salpicaduras que late
  mancha: { capa: "main", f: (x) => G(`translate(${x},${PISO + 120})`, `<g data-a="titila" data-b="" data-v="2.5">${El(0, 0, 130, 46, "#4ae04a", ol(5))}${El(-30, -8, 70, 20, "#9aff6a", 'opacity=".8"')}${[[-170, 10, 22], [160, -6, 18], [120, 40, 12], [-110, 44, 14], [200, 30, 10]].map(([a, b, c]) => Ci(a, b, c, "#4ae04a", ol(3))).join("")}${luz(0, 0, 220, "#7aff5a", 0.6)}</g>`) },
  // cartel de la pared cuyos ojos siguen al que pasa (una anomalía)
  cartel_ojos: { capa: "mid", f: (x) => G(`translate(${x},${PISO - 760})`, R(-160, -200, 320, 420, "#f8f6ee", ol(6)) + El(0, -40, 120, 140, "#f0c8a0", ol(5)) + Pa("M-120,-80 Q0,-230 120,-80", "#3a2a22", ol(4))
      + [-44, 44].map((k) => El(k, -40, 30, 22, "#fff", ol(4)) + `<g data-a="mira" data-b="" data-v="${k}">${Ci(k, -40, 13, "#1a1010")}${Ci(k + 4, -44, 4, "#fff")}</g>`).join("") + Pa("M-30,40 Q0,56 30,40", "none", `stroke="${OL}" stroke-width="5"`) + R(-130, 140, 260, 22, "#5a5a5a")) },
  // agujero en el fondo del lago: remolino oscuro que gira
  agujero_lago: { capa: "mid", f: (x) => G(`translate(${x},${1340})`, El(0, 0, 300, 70, "#05080c", ol(5)) + `<g data-a="gira" data-b="" data-v="0.6">${[0, 1, 2].map((k) => El(0, 0, 240 - k * 70, 52 - k * 14, "none", `stroke="#4a7a9a" stroke-width="6" stroke-dasharray="40 30"`)).join("")}</g>`) },
  // cinta de video antigua con etiqueta en blanco
  vhs: { capa: "main", f: (x) => G(`translate(${x},${PISO - 360}) rotate(-8)`, R(-170, -100, 340, 200, "#1a1a1e", `rx="10" ${ol(6)}`) + R(-140, -80, 280, 70, "#f2ead8", ol(3)) + R(-120, -66, 200, 14, "#c83a2a") + Ci(-70, 50, 34, "#2a2a30", ol(4)) + Ci(70, 50, 34, "#2a2a30", ol(4)) + Ci(-70, 50, 12, "#8a8a92") + Ci(70, 50, 12, "#8a8a92") + R(-40, 30, 80, 40, "#3a3a42")) },
  // cuerno dorado gigante con provisiones derramadas (centro de la arena)
  cornucopia: { capa: "mid", f: (x) => G(`translate(${x},${PISO - 300})`, Pa("M-420,120 Q-380,-200 40,-230 Q300,-240 420,-120 Q300,-80 160,-60 Q-120,-40 -220,140Z", grad([[0, "#ffe07a"], [1, "#c8901a"]]), ol(7)) + El(330, -150, 90, 80, "#3a2a10", ol(5)) + Array.from({ length: 6 }, (_, i) => Pa(`M${-380 + i * 70},${130 - i * 30} Q${-340 + i * 70},${60 - i * 30} ${-300 + i * 70},${130 - i * 30}`, "none", `stroke="#a87010" stroke-width="5"`)).join("") + R(380, -40, 90, 70, "#8a6a4a", ol(4)) + R(470, 0, 70, 60, "#6a8a4a", ol(4)) + Ci(560, 30, 30, "#c83a2a", ol(4))) },
  // pájaros de colores mutados que vuelan en bandada sobre la arena
  mutos: { capa: "mid", f: (x) => G(`translate(${x},620)`, `<g data-a="barre" data-b="">${Array.from({ length: 7 }, (_, i) => { const px = (i % 4) * 110 - 160, py = Math.floor(i / 4) * 90 + (i % 2) * 30, c = ["#ff5ab8", "#ffd84a", "#5ad8ff"][i % 3]; return Pa(`M${px - 40},${py} Q${px - 20},${py - 30} ${px},${py} Q${px + 20},${py - 30} ${px + 40},${py}`, c, ol(4)) + Ci(px, py + 4, 10, c, ol(3)); }).join("")}</g>`) },
  // libro abierto (la novela que se lee en voz alta)
  carta: { capa: "main", f: (x) => G(`translate(${x},${PISO - 260}) rotate(-6)`, Pa("M-120,-70 L120,-70 L120,70 L-120,70Z", "#fbf6ea", ol(6)) + Pa("M-120,-70 L0,18 L120,-70", "none", `stroke="#8a2a2a" stroke-width="8"`) + R(-120, 40, 240, 4, "#c9bfa6")) , sobre: (x) => paso(0.25, 0.5, [0, 0, -25, 2.2, 0], [0, 0, 0, 1, 1], Ci(x + 30, PISO - 300, 38, "none", 'stroke="#b8322a" stroke-width="7"') + Li(x - 8, PISO - 300, x + 68, PISO - 300, "#b8322a", 7) + Li(x + 30, PISO - 338, x + 30, PISO - 262, "#b8322a", 7), x + 30, PISO - 300) },
  // celular con la pantalla encendida y la barra de batería: la barra se vacía con el tiempo
  celular: { capa: "main", f: (x) => G(`translate(${x},${PISO - 300})`, R(-90, -170, 180, 340, "#1b1d22", ol(6)) + R(-74, -150, 148, 270, "#1c3d5a", ol(4)) + R(-30, -162, 60, 10, "#0a0a0a") + R(-60, -120, 120, 16, "#0a0a0a") + R(-62, -110, 112, 0, "none")), sobre: (x) => paso(0.2, 0.9, [0, 0, 0, 1, 1], [0, 0, 0, 0.08, 1], R(x - 58, PISO - 418, 116, 14, "#7fd4ff"), x - 58, PISO - 411) },
  // mechero de metal con la llama encendida: la llama baja hasta casi apagarse
  mechero: { capa: "main", f: (x) => G(`translate(${x},${PISO - 260})`, R(-40, -10, 80, 120, "#c8ccd4", ol(5)) + R(-40, -10, 80, 18, "#9aa0aa", ol(4))), sobre: (x) => paso(0.2, 0.9, [0, 0, 0, 1, 1], [0, 0, 0, 0.3, 1], Pa(`M${x - 26},${PISO - 270} Q${x - 18},${PISO - 380} ${x},${PISO - 330} Q${x + 18},${PISO - 400} ${x + 10},${PISO - 270}Z`, "#ffb347", 'stroke="#e0782c" stroke-width="4"'), x, PISO - 270) },
  // cuchara de metal: entra en la pared y raspa; el hueco se agranda por etapas
  cuchara: { capa: "main", f: (x) => G(`translate(${x},${PISO - 300}) rotate(-20)`, El(0, 0, 12, 30, "#c8ccd4", ol(3)) + R(-5, 26, 10, 120, "#aab0b8", ol(3))), sobre: (x) => paso(0.2, 0.8, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], Li(x + 190, PISO - 420, x + 270, PISO - 380, "#ffd27a", 8) + Li(x + 210, PISO - 350, x + 290, PISO - 310, "#ffd27a", 8), x, PISO - 300) },
  // bote improvisado de impermeables cosidos: sube al agua por etapas
  bote: { capa: "main", f: (x) => G(`translate(${x},${PISO - 110})`, R(-170, -30, 340, 70, "#1b1b1b", ol(5)) + R(-150, -14, 300, 10, "#4a4a4a", "") + Li(-200, 0, -170, -10, "#8a6a3a", 10) + Li(200, 0, 170, -10, "#8a6a3a", 10)), sobre: (x) => paso(0.2, 0.9, [0, 60, 0, 1, 0], [0, 0, 0, 1, 1], Li(x - 140, PISO - 90, x + 140, PISO - 90, "#4fb3e0", 8) + Li(x - 120, PISO - 70, x + 120, PISO - 70, "#4fb3e0", 6), x, PISO - 110) },
  // cabeza de papel maché con pelo real: el pelo aparece al final
  cabeza_papel: { capa: "main", f: (x) => G(`translate(${x},${PISO - 330})`, Ci(0, 0, 60, "#e8d9b8", ol(5)) + Pa("M-62,-6 Q0,-100 62,-6 Q40,-44 0,-54 Q-40,-44 -62,-6Z", "#3b2a1a", ol(3))), sobre: (x) => paso(0.2, 0.8, [0, 0, -20, 0.9, 0], [0, 0, 0, 1, 1], Pa(`M${x - 50},${PISO - 340} q-20,-40 -10,-80 M${x + 50},${PISO - 340} q20,-40 10,-80`, "none", 'stroke="#3b2a1a" stroke-width="6"'), x, PISO - 330) },
  // mogwai: criatura peluda, ojos grandes y orejas largas
  mogwai: { capa: "main", f: (x) => G(`translate(${x},${PISO - 120})`, El(0, 0, 70, 60, "#c9a27a", ol(5)) + El(-44, -74, 14, 30, "#c9a27a", ol(4)) + El(44, -74, 14, 30, "#c9a27a", ol(4)) + Ci(-26, -30, 20, "#ffffff", ol(4)) + Ci(26, -30, 20, "#ffffff", ol(4)) + Ci(-26, -30, 8, "#111111") + Ci(26, -30, 8, "#111111")), sobre: (x) => paso(0.2, 0.9, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], Ci(x + 110, PISO - 70, 24, "#c9a27a", ol(3)) + Ci(x + 150, PISO - 40, 20, "#c9a27a", ol(3)) + Ci(x - 120, PISO - 60, 22, "#c9a27a", ol(3)), x, PISO) },
  // gremlin: verde, con dientes afilados y brazos largos
  gremlin: { capa: "main", f: (x) => G(`translate(${x},${PISO})`, El(0, -120, 70, 110, "#3f8f3a", ol(5)) + Ci(0, -250, 60, "#4fa84a", ol(5)) + Ci(-20, -256, 12, "#ff3b2e") + Ci(20, -256, 12, "#ff3b2e") + Pa("M-30,-222 L-22,-206 L-14,-222 L-6,-206 L2,-222 L10,-206 L18,-222 L26,-206 L30,-222 Z", "#ffffff", ol(2)) + Li(-60, -100, -120, -30, "#3f8f3a", 16) + Li(60, -100, 120, -30, "#3f8f3a", 16) + Li(-30, 0, -40, 40, "#3f8f3a", 18) + Li(30, 0, 40, 40, "#3f8f3a", 18)), sobre: (x) => paso(0.2, 0.9, [0, 0, 0, 1, 0], [0, 0, 0, 1, 1], El(x, PISO - 200, 120, 190, "#e9e2c8", ol(5)) + Li(x - 60, PISO - 120, x + 60, PISO - 120, "#b8a878", 6), x, PISO) },
  // gremlin de cresta blanca: el líder de la manada
  gremlin_blanco: { capa: "main", f: (x) => G(`translate(${x},${PISO})`, El(0, -120, 70, 110, "#3a7a36", ol(5)) + Ci(0, -250, 60, "#4fa84a", ol(5)) + El(0, -300, 16, 34, "#f4f4f4", ol(3)) + Ci(-20, -256, 12, "#ff3b2e") + Ci(20, -256, 12, "#ff3b2e") + Pa("M-30,-222 L-22,-206 L-14,-222 L-6,-206 L2,-222 L10,-206 L18,-222 L26,-206 L30,-222 Z", "#ffffff", ol(2)) + Li(-60, -100, -120, -30, "#3a7a36", 16) + Li(60, -100, 120, -30, "#3a7a36", 16) + Li(-30, 0, -40, 40, "#3a7a36", 18) + Li(30, 0, 40, 40, "#3a7a36", 18)) },
  // rover lunar de seis ruedas con antena parabólica, la máquina de la superficie
  rover_lunar: { capa: "main", f: (x) => El(x, PISO + 10, 260, 24, "#000", 'opacity=".35"') + R(x - 170, PISO - 120, 340, 50, "#c8ccd4", ol(6)) + R(x - 120, PISO - 175, 200, 56, "#9aa0aa", ol(5)) + Pa(`M${x + 60},${PISO - 175} L${x + 120},${PISO - 270}`, "none", 'stroke="#c8ccd4" stroke-width="8"') + El(x + 120, PISO - 280, 42, 24, "#e0e4ea", ol(4)) + El(x - 120, PISO - 52, 44, 44, "#3a3f48", ol(6)) + El(x, PISO - 52, 44, 44, "#3a3f48", ol(6)) + El(x + 120, PISO - 52, 44, 44, "#3a3f48", ol(6)) },
  // caja de cartón con cinta, donde están las fotos numeradas
  caja_fotos: { capa: "main", f: (x) => R(x - 150, PISO - 200, 300, 200, "#b88a50", ol(6)) + R(x - 162, PISO - 236, 324, 42, "#c9a06a", ol(5)) + R(x - 22, PISO - 236, 44, 236, "#e6d3a6", ol(3)) },
  // mesa larga para ocho: ocho platos en fila, la cena que se repite
  mesa_ocho: { capa: "fore", f: (x) => R(x - 460, 1320, 920, 46, "#6a4a32", ol(6)) + R(x - 440, 1366, 40, 500, "#5a3a26", ol(5)) + R(x + 400, 1366, 40, 500, "#5a3a26", ol(5)) + Array.from({ length: 8 }, (_, i) => El(x - 385 + i * 110, 1300, 40, 14, "#fbf6ea", ol(3))).join("") },
  // zona oscura que cambia de realidad: un hueco negro con anillo azul
  zona_oscura: { capa: "mid", f: (x) => El(x, PISO - 150, 300, 220, "#05060a", 'opacity=".95"') + El(x, PISO - 150, 320, 240, "none", 'stroke="#58c4ff" stroke-width="6" opacity=".7"') },
  // maletero abierto de un auto, con la tapa levantada
  maletero: { capa: "main", f: (x) => R(x - 160, PISO - 170, 320, 130, "#1a1a20", ol(5)) + Pa(`M${x - 160},${PISO - 170} L${x - 200},${PISO - 260} L${x + 160},${PISO - 270} L${x + 160},${PISO - 170}Z`, "#3a3a44", ol(6)) },
  libro: { capa: "main", f: (x) => G(`translate(${x},${PISO - 330}) rotate(-8)`, Pa("M0,0 Q-70,-24 -130,-6 L-130,90 Q-70,72 0,96Z", "#fbf6ea", ol(5)) + Pa("M0,0 Q70,-24 130,-6 L130,90 Q70,72 0,96Z", "#f4eedc", ol(5)) + R(-6, -2, 12, 100, "#8a2a2a") + Array.from({ length: 5 }, (_, i) => Li(-110, 14 + i * 14, -20, 18 + i * 14, "#9a9080", 4) + Li(20, 18 + i * 14, 110, 14 + i * 14, "#9a9080", 4)).join("") + Pa("M-140,94 Q-70,80 0,104 Q70,80 140,94", "none", `stroke="#8a2a2a" stroke-width="10"`)) },
  // huellas que aparecen una tras otra en el suelo (un rastro que se sigue)
  huellas: { capa: "main", f: (x) => Array.from({ length: 8 }, (_, i) => { const hx = x - 420 + i * 120, hy = PISO + 60 + (i % 2) * 50; return `<g data-a="huella" data-b="" data-v="${i}" opacity="0">${El(hx - 12, hy, 12, 20, "#5a3a22", 'opacity=".75"')}${El(hx + 12, hy, 12, 20, "#5a3a22", 'opacity=".75"')}</g>`; }).join("") },
  // lupa que barre el suelo buscando pistas
  lupa: { capa: "fore", f: (x) => `<g data-a="barre" data-b="translate(${x},${PISO - 40})" transform="translate(${x},${PISO - 40})">${Li(60, 60, 170, 170, "#6a4426", 30)}${Li(60, 60, 170, 170, OL, 6, 'opacity=".5"')}${Ci(0, 0, 92, "#cfeaff", `opacity=".35"`)}${Ci(0, 0, 92, "none", `stroke="${OL}" stroke-width="20"`)}${Ci(0, 0, 92, "none", 'stroke="#c8a040" stroke-width="12"')}${Pa("M-50,-40 q20,-30 54,-34", "none", 'stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"')}</g>` },
  arbol: { capa: "fore", f: (x) => pino(x, PISO + 200, 1300, "#0e1a12") },
  // pelota de vóleibol con una cara pintada con la mano en rojo: el único compañero del náufrago
  pelota: { capa: "main", f: (x) => El(x, PISO + 6, 130, 22, "#000", 'opacity=".3"') + G(`translate(${x},${PISO - 120})`, Ci(0, 0, 120, "#f4f0e6", ol(7))
    + Pa("M-118,-20 Q0,-70 118,-20", "none", `stroke="#c8c0b0" stroke-width="6"`) + Pa("M-60,-104 Q-10,0 -60,104", "none", `stroke="#c8c0b0" stroke-width="6"`) + Pa("M60,-104 Q110,0 60,104", "none", `stroke="#c8c0b0" stroke-width="6"`)
    + Pa("M-70,-60 q20,-30 40,-6 q14,-34 34,-4 q20,-30 36,6 q22,-10 24,24 q-10,40 -30,70 q-40,30 -84,8 q-30,-30 -20,-98Z", "#c8282a", 'opacity=".88"')
    + Ci(-30, -10, 12, "#f4f0e6") + Ci(26, -10, 12, "#f4f0e6") + Pa("M-34,40 q30,22 62,0", "none", `stroke="#f4f0e6" stroke-width="9" stroke-linecap="round"`)) },
  fogata: { capa: "main", f: (x) => luz(x, PISO - 80, 500, "#ff9a3a", 0.8, 'data-a="parp" data-b=""') + Pa(`M${x - 60},${PISO} Q${x},${PISO - 220} ${x + 60},${PISO}Z`, "#ffb03a", anim("llama", "")) + Li(x - 80, PISO, x + 80, PISO - 20, "#5a3a20", 22) },
};
PROPS.tablero_juego = { capa: "main", f: (x) => G(`translate(${x},${PISO})`, R(-190, -300, 380, 300, "#d8a050", ol(7)) + Ci(0, -150, 110, "#f0d090", ol(6)) + Ci(-40, -170, 30, "#c0392b") + Ci(50, -120, 26, "#2a7ac8") + Ci(-10, -80, 18, "#3aa86a")) };
PROPS.dados = { capa: "main", f: (x) => G(`translate(${x},${PISO})`, R(-60, -130, 120, 120, "#fff8e8", ol(6)) + Ci(-30, -100, 10, "#222") + Ci(30, -40, 10, "#222") + Ci(0, -70, 10, "#222")) };
PROPS.mono_selva = { capa: "mid", f: (x) => G(`translate(${x},${PISO - 420})`, Pa("M-10,40 Q0,120 14,-20 L-10,-20Z", "#6a4a2a", ol(4)) + El(0, -40, 58, 52, "#9a7448", ol(5)) + Ci(-20, -54, 12, "#fff") + Ci(20, -54, 12, "#fff") + Ci(-20, -54, 5, "#111") + Ci(20, -54, 5, "#111")) };
PROPS.rinoceronte = { capa: "main", f: (x) => G(`translate(${x},${PISO})`, El(0, -160, 240, 120, "#7a7f88", ol(7)) + El(230, -190, 70, 50, "#7a7f88", ol(6)) + Pa("M270,-200 L320,-290 L290,-200Z", "#eee8d8", ol(4)) + R(-170, -60, 56, 60, "#5a5f68", ol(5)) + R(110, -60, 56, 60, "#5a5f68", ol(5))) };
PROPS.mosquitos = { capa: "mid", f: (x) => [0, 1, 2].map((i) => G(`translate(${x + i * 70 - 70},${PISO - 600 - i * 40})`, El(0, 0, 26, 12, "#1a1a1a", ol(3)) + Li(-26, -2, -48, -22, "#1a1a1a", 3) + Li(26, -2, 48, -22, "#1a1a1a", 3))).join("") };
PROPS.ficha_avanza = { capa: "main", f: (x) => G(`translate(${x},${PISO - 150})`, paso(0.05, 0.9, [0, 0, 0, 1, 1], [260, 0, 0, 1, 1], Ci(0, 0, 26, "#c0392b", ol(4)))) };
PROPS.dado_cae = { capa: "main", f: (x) => G(`translate(${x},${PISO - 80})`, paso(0.1, 0.5, [0, -420, 0, 1, 1], [0, 0, 0, 1, 1], R(-50, -50, 100, 100, "#fff8e8", ol(6)) + Ci(-28, -28, 8, "#222") + Ci(28, 28, 8, "#222") + Ci(0, 0, 8, "#222"), 0, 0, 1)) };
PROPS.enredadera_crece = { capa: "main", f: (x) => G(`translate(${x},${PISO})`, paso(0.05, 0.9, [0, 0, 0, 0.05, 1], [0, 0, 0, 1, 1], Pa("M-30,0 Q-70,-120 -10,-220 Q40,-320 -20,-420 Q-60,-500 10,-560", "none", 'stroke="#2f7a3e" stroke-width="14" stroke-linecap="round"') + El(20, -560, 40, 26, "#3aa86a", ol(4)) + El(-40, -420, 30, 20, "#3aa86a", ol(4)))) };
PROPS.proyector = { capa: "main", f: (x) => G(`translate(${x},${PISO})`, R(-120, -170, 240, 120, "#3a3a46", ol(6)) + R(-40, -230, 40, 60, "#2a2a33", ol(4)) + Ci(120, -110, 42, "#222", ol(5)) + Ci(120, -110, 22, "#8ad0ff") + Pa("M150,-110 L700,-420 L700,200 Z", "#ffe9a0", 'opacity=".18"')) };
for (let n = 0; n <= 8; n++) PROPS["salida" + n] = { capa: "main", f: (x) => G(`translate(${x},${PISO - 830})`, Li(-120, -260, -120, -60, "#5a5a5a", 10) + Li(120, -260, 120, -60, "#5a5a5a", 10) + R(-260, -70, 520, 190, "#ffd21a", `rx="14" ${ol(7)}`)
  + R(-240, -50, 150, 150, "#1a1a1a", 'rx="10"') + `<text x="-165" y="72" font-size="130" font-weight="900" text-anchor="middle" fill="#ffd21a" font-family="Arial Black, Arial, sans-serif">${n}</text>`
  + Pa("M-40,25 L150,25 L150,-10 L230,45 L150,100 L150,65 L-40,65Z", "#1a1a1a") + luz(0, 20, 420, "#fff2a0", 0.45)) };

const nube = (x, y, s, c = "#ffffff") => G(`translate(${x},${y}) scale(${s})`, El(0, 0, 120, 60, c, ol(5)) + El(-90, 20, 80, 46, c, ol(5)) + El(90, 18, 90, 50, c, ol(5)) + R(-150, 20, 300, 50, c));
const pajaro = (x, y) => Pa(`M${x - 26},${y} q13,-16 26,0 q13,-16 26,0`, "none", `stroke="${OL}" stroke-width="5" stroke-linecap="round"`);

// ───────────── cámaras ─────────────
// k ∈ [0,1]; F = {x, y (cara), gx (centro del grupo)}; devuelve punto mirado y zoom
// La cara queda en la franja libre entre la palabra clave (y 370-600) y los subtítulos (y 1010-1240): y ≈ 800.
const CARA = 850, ojo = (F, z, ys = CARA) => F.y + (960 - ys) / z;
const CAMARAS = {
  general: (k, F) => ({ x: lerp(540, F.gx, 0.5), y: 1010 + (F.oy || 0) - k * 20, z: lerp(1, 1.08, k) }),
  medio: (k, F) => { const z = lerp(1.55, 1.7, k); return { x: F.x, y: ojo(F, z), z }; },
  primer_plano: (k, F) => { const z = lerp(2.05, 2.25, k); return { x: F.x, y: ojo(F, z, 860), z }; },
  acercar: (k, F) => { const z = lerp(1.02, 2.1, k); return { x: lerp(F.gx, F.x, k), y: lerp(1010 + (F.oy || 0), ojo(F, z), k), z }; },
  orbitar: (k, F) => ({ x: F.gx + lerp(-170, 170, k), y: ojo(F, 1.45), z: 1.45 }),
  lateral: (k, F) => ({ x: F.gx + lerp(-280, 280, k), y: ojo(F, 1.3), z: 1.3 }),
  picado: (k, F) => { const z = lerp(1.25, 1.42, k); return { x: F.gx, y: lerp(ojo(F, z, 980), ojo(F, z, 840), k), z }; },
  contrapicado: (k, F) => ({ x: F.x, y: lerp(ojo(F, 1.62, 700), ojo(F, 1.62), k), z: 1.62 }),
  detalle: (k, F) => { const z = lerp(2.5, 2.7, k); return { x: F.x, y: F.y + 260, z }; },
  aerea: (k, F) => ({ x: lerp(380, 700, k), y: 900, z: lerp(0.98, 1.08, k) }),
};
const CAPAS = [["far", 0.26], ["mid", 0.68], ["main", 1], ["fore", 1.3]];

// El mismo rol dos veces en una escena = antes y después: el primero de la lista es el «después» y el segundo, el «antes».
const doble = (e) => (e.personajes || []).length > 1 && !!e.personajes[0].rol && e.personajes[0].rol === e.personajes[1].rol;

// ───────────── mundo ─────────────
export function crearToon(svg, spec) {
  DEF = []; GLOW = {}; NID = 0;
  const P = spec.paleta, W = spec.W, H = spec.H, x0 = (v) => 540 + (v ?? 0) * 430;
  const planos = spec.planos.map((pl, i) => {
    const e = pl.escena, r = rng(1000 + i * 97 + (spec.semilla || 0));
    const L = (LUG[e.lugar] || LUG.calle)({ ...e, titulo: !!pl.titulo }, P, r);  // «titulo»: el lugar despeja el centro para la portada
    const extra = { far: "", mid: "", main: "", fore: "", sobre: "" };
    (e.props || []).forEach((p) => { const D = PROPS[p.nombre]; if (!D) return; const x = x0(p.x), sv = D.f(x, P, r, e); extra[D.capa] += p.aparece ? `<g data-a="pop" data-b="" data-v="${x}" opacity="0">${sv}</g>` : sv; if (D.sobre) extra.sobre += D.sobre(x, P, r, e); });
    const pjs = (e.personajes || []).map((o, k) => {
      const n = e.personajes.length, x = o.x !== undefined ? x0(o.x) : x0(n === 1 ? 0 : (k - (n - 1) / 2) * (n > 2 ? 0.75 : 0.95));
      const sc = (/^nin/.test(o.tipo) ? 0.7 : /ancian/.test(o.tipo) ? 0.94 : 1) * (o.escala || 1);
      return { o, x, x2: o.x2 !== undefined ? x0(o.x2) : undefined, suelo: o.pose === "acostado" && !(e.props || []).some((p) => ["cama", "mesa_juntas"].includes(p.nombre)), sc, id: `pl${i}pj${k}`, svg: ((sem) => o.cambia ? `<g class="va">${personaje(o, P, sem)}</g><g class="vb" style="display:none">${personaje({ ...o.cambia, rol: o.rol, emocion: o.emocion2 || o.emocion, pose: o.pose2 || o.pose }, P, sem)}</g>` : o.emocion2 ? `<g class="va">${personaje(o, P, sem)}</g><g class="vb" style="display:none">${personaje({ ...o, emocion: o.emocion2 }, P, sem)}</g>` : personaje(o, P, sem))(o.rol ? [...o.rol].reduce((h, c) => h * 31 + c.charCodeAt(0), 7) % 997 : i * 7 + k + (o.semilla || 0)) };  // mismo rol = mismo tono de piel en todo el video
    });
    const TEX = ["hombre", "mujer", "anciano", "mujer", "hombre", "nina"], ROPA = ["#c8503a", "#3a7ac8", "#e0a83a", "#7a4ac8", "#3aa87a", "#c83a8a"];
    const ext = Array.from({ length: e.extras || 0 }, (_, k) => {
      const o = { tipo: TEX[(k + i) % 6], ropa: ROPA[(k * 2 + i) % 6], pose: "caminar", emocion: "neutral", dir: k % 2 ? "<" : ">" };
      return { o, ex: true, sc: 0.6 * (/^nin/.test(o.tipo) ? 0.7 : 1), id: `pl${i}ex${k}`, fase: r() * 2100, vel: 170 + r() * 130, svg: personaje(o, P, 500 + i * 13 + k) };
    });
    // si alguien lleva nota, los figurantes también (en ese mundo todos la tienen)
    const conNota = pjs.some((q) => q.o.nota !== undefined);
    if (conNota) ext.forEach((q, k) => { q.o.nota = [3.4, 4.6, 3.9, 4.3, 2.8, 4.7][(k + i) % 6]; });
    const marcas = pjs.filter((q) => q.o.nota !== undefined).map((q) => marca(q.id + "m", q.o.nota)).join("");
    // motas de luz que flotan delante: dan aire y profundidad a todos los planos
    const motas = pl.titulo ? "" : `<g opacity="${e.noche ? 0.5 : 0.7}">${Array.from({ length: 14 }, (_, k) => `<circle cx="${-200 + r() * 1500}" cy="${500 + r() * 1200}" r="${3 + r() * 6}" fill="${e.noche ? "#ffe9b0" : "#ffffff"}" opacity="${(0.25 + r() * 0.4).toFixed(2)}" data-a="mota" data-v="${(r() * 20).toFixed(2)}"/>`).join("")}</g>`;
    extra.mid += ext.map((q) => `<g id="${q.id}">${q.svg}</g>`).join("") + ext.filter((q) => q.o.nota !== undefined).map((q) => marca(q.id + "m", q.o.nota)).join("");
    extra.fore += motas;
    const capa = (nombre) => `<g class="capa" data-c="${nombre}">${L[nombre] || ""}${extra[nombre]}${nombre === "main" ? [...pjs.slice(1), ...pjs.slice(0, 1)].map((p) => `<g id="${p.id}">${p.svg}</g>`).join("")  /* el protagonista (el primero de la lista) se dibuja al final: queda al frente */ + extra.sobre + marcas : ""}</g>`;
    const nevada = e.nieve ? `<g data-a="nevada" data-b="">${(() => { let s = ""; const rr = rng(91 + i); for (let k = 0; k < 140; k++) { const x = rr() * 1300 - 100, y = rr() * 1920, rad = 4 + rr() * 7; s += Ci(x, y, rad, "#ffffff", `opacity="${(0.55 + rr() * 0.45).toFixed(2)}"`) + Ci(x, y - 1920, rad, "#ffffff", `opacity="${(0.55 + rr() * 0.45).toFixed(2)}"`); } return s; })()}</g>` : "";
    const lluvia = e.lluvia ? `<g class="lluvia" data-a="lluvia" data-b="">${(() => { let s = ""; const rr = rng(77 + i); for (let k = 0; k < 170; k++) { const x = rr() * 1300 - 100, y = rr() * 1920; s += Li(x, y, x - 14, y + 60, "#b8c8e8", 3, 'opacity=".5"') + Li(x, y - 1920, x - 14, y - 1860, "#b8c8e8", 3, 'opacity=".5"'); } return s; })()}</g>` : "";
    const tinte = e.noche && !["sotano", "interrogatorio", "nave", "espacio", "bano"].includes(e.lugar) ? R(0, 0, W, H, P.a, 'opacity=".06"') : "";
    return { pl, e, pjs, ext, html: `<g class="plano" id="pl${i}" style="display:none">${CAPAS.map(([c]) => capa(c)).join("")}<g class="pant">${nevada}${lluvia}${tinte}${[e.camara, e.camara2].includes("detalle") ? `<g class="foco" style="display:none">${R(0, 0, W, H, "#000", 'mask="url(#focoM)" opacity=".78"')}${Ci(540, 960, 380, "none", 'stroke="#fff6d0" stroke-width="10" opacity=".5"')}</g>` : ""}</g></g>` };
  });
  svg.innerHTML = `<defs>${DEF.join("")}<mask id="focoM"><rect width="${W}" height="${H}" fill="#fff"/><circle cx="540" cy="960" r="380" fill="#000"/></mask></defs>${planos.map((p) => p.html).join("")}`;
  for (const [i, p] of planos.entries()) {
    p.el = document.getElementById("pl" + i);
    p.capas = [...p.el.querySelectorAll(".capa")];
    p.anims = [...p.el.querySelectorAll("[data-a]")];
    p.foco = p.el.querySelector(".foco");
    for (const q of [...p.pjs, ...p.ext]) { const g = document.getElementById(q.id); q.g = g; q.mk = document.getElementById(q.id + "m");
      q.caras = (q.o.emocion2 || q.o.cambia ? [g.querySelector(".va"), g.querySelector(".vb")] : [g]).map((v) => { const Q = { v }; for (const c of ["cad", "tor", "cab", "hI", "cI", "hD", "cD", "pI", "pD", "oI", "oD", "boca", "bocaA", "lint", "tel", "lagr"]) Q[c] = v.querySelector("." + c); Q.pu = [...v.querySelectorAll(".pu")]; return Q; });
      q.q = q.caras[0]; }
  }
  let activo = null;
  const set = (el, base, extra) => { if (el) el.setAttribute("transform", (el.dataset.b || base || "") + " " + extra); };
  function render(t) {
    let idx = planos.findIndex((p) => t >= p.pl.a && t < p.pl.a + p.pl.d);
    if (idx < 0) idx = t < planos[0].pl.a ? 0 : planos.length - 1;
    const p = planos[idx], lt = t - p.pl.a, k = ease(Math.min(1, Math.max(0, lt / p.pl.d)));
    if (activo !== p) { if (activo) activo.el.style.display = "none"; p.el.style.display = ""; activo = p; }
    let F = { x: 540, y: 900, gx: 540 };
    // posición en x: recorrido (x→x2), figurante que cruza o avance de la pose
    const dob = doble(p.e), medio = p.pl.d * ((p.e.props || []).some((q) => q.nombre === "ascensor") ? 0.5 : 0.4);
    if (dob) p.pjs.slice(0, 2).forEach((q, n) => { q.g.style.display = (lt >= medio) === (n === 0) ? "" : "none"; });
    const D = p.pl.d, une = (A, B, m) => { const C = { ...B }; for (const c in A) if (typeof A[c] === "number") C[c] = lerp(A[c], B[c], m); return C; };
    const mover = (q, n) => {
      const o = q.o, tp = lt + n * 0.7, fin = o.pose2 || "parado";
      let ps = pose(o.pose === "acostado" ? "parado" : o.pose, tp), dir = o.dir === "<" ? -1 : 1, x;
      if (q.ex) { const av = (q.fase + lt * q.vel) % 2200; x = dir > 0 ? -560 + av : 1640 - av; ps = pose("caminar", av / 42); }
      else if (q.x2 !== undefined) {
        const tr = dob && n === 0 ? Math.max(0, lt - medio) : lt, dur = Math.max(0.7, D * (dob ? 0.42 : 0.5)), kk = ease(Math.min(1, tr / dur));
        x = lerp(q.x, q.x2, kk); dir = q.x2 < q.x ? -1 : 1;
        // cada paso avanza lo mismo que el cuerpo: los pies no patinan aunque frene o acelere
        if (ps.vel) ps = pose(o.pose, Math.abs(x - q.x) / (o.pose === "correr" ? 62 : 42) + n);
        const m = ease(Math.min(1, Math.max(0, (tr - dur * 0.82) / 0.4)));
        if (m > 0) ps = une(ps, pose(fin, tp), m);  // llega, se acomoda y sigue actuando
        if (m > 0 && m < 1) ps.bob += Math.sin(m * Math.PI) * 14;
      } else {
        x = q.x + (o.dir && ps.vel ? (lt - D / 2) * ps.vel * 0.5 * dir : 0);
        if (o.pose === "bajar") ps.bob = lerp(-170, 150, ease(Math.min(1, lt / D)));
        if (o.pose2) ps = une(ps, pose(o.pose2, tp), ease(Math.min(1, Math.max(0, (lt - D * 0.42) / 0.35))));
      }
      // acento: a mitad de frase el cuerpo reacciona (la cabeza asiente y el peso cambia de pie)
      const ac = Math.max(0, 1 - Math.abs(lt - D * 0.58) / 0.28);
      if (!q.ex && !p.pl.titulo) { ps.cab += ease(ac) * 5; ps.bob += ease(ac) * 7; ps.tor += Math.sin(lt * 1.15 + n * 2) * 1.4; }
      return { o, ps, dir, x: x + (ps.temb ? Math.sin(lt * 40) * ps.temb : 0) };
    };
    const postura = (q, o, ps, dir, x, n) => {
      if (q.caras.length > 1) { const seg = lt >= D * 0.5 ? 1 : 0; q.caras.forEach((c, j) => { c.v.style.display = j === seg ? "" : "none"; }); q.q = q.caras[seg]; }
      if (q.mk) {
        const v1 = +o.nota, v2 = o.nota2 === undefined ? v1 : +o.nota2, kn = ease(Math.min(1, Math.max(0, (lt - D * 0.3) / Math.max(0.5, D * 0.35)))), v = lerp(v1, v2, kn), cae = v2 !== v1 && kn > 0 && kn < 1;
        const dec = (String(o.nota2 ?? o.nota).split(".")[1] || "").length > 1 && kn > 0 ? 2 : 1, col = isNaN(v) ? "#ffc23d" : colorNota(v);
        const my = PISO + ps.bob * q.sc - (o.pose === "acostado" ? 520 : 790) * q.sc + Math.sin(lt * 2.1 + n) * 7, zoom = p.e.camara2 && lt >= D * 0.5 ? p.e.camara2 : p.e.camara, cerca = !q.ex && ["medio", "acercar", "contrapicado", "orbitar"].includes(zoom), lado = cerca ? (p.pl.ins || x > 700 ? -205 : 205) * q.sc : 0;
        q.mk.style.display = !q.ex && ["primer_plano", "detalle"].includes(zoom) ? "none" : "";
        q.mk.setAttribute("transform", `translate(${(x + lado + (cae ? Math.sin(lt * 46) * 7 : 0)).toFixed(1)},${(my + (cerca ? 150 * q.sc : 0)).toFixed(1)}) scale(${(q.sc * (cae ? 1.18 : 1)).toFixed(3)})`);
        const T = q.mk.querySelector(".mt"), M = q.mk.querySelector(".mc"), txt = isNaN(v) ? "?" : v.toFixed(dec).replace(".", ",");
        if (T.textContent !== txt) T.textContent = txt;
        T.setAttribute("font-size", txt.length > 3 ? 48 : 60); T.setAttribute("fill", cae ? "#f0384a" : "#23202c");
        if (M.dataset.c !== col) { M.dataset.c = col; M.innerHTML = estrella(-48, 2, 36, col, ol(4)); }
      }
      if (o.pose === "acostado") q.g.setAttribute("transform", q.suelo ? `translate(${x - 300 * q.sc},${PISO - 90}) rotate(90) scale(${q.sc})` : `translate(${x + 300},${PISO - 385}) rotate(-90) scale(${q.sc})`);
      else q.g.setAttribute("transform", `translate(${x},${PISO}) scale(${q.sc * dir},${q.sc})`);
      const Q = q.q;
      set(Q.cad, "", `translate(0,${ps.bob}) scale(1,${(1 + Math.sin(lt * 2.3 + n) * 0.006).toFixed(4)})`); set(Q.tor, "", `rotate(${ps.tor})`); set(Q.cab, "", `rotate(${ps.cab})`);
      set(Q.hI, "", `rotate(${ps.hI})`); set(Q.cI, "", `rotate(${ps.cI})`); set(Q.hD, "", `rotate(${ps.hD})`); set(Q.cD, "", `rotate(${ps.cD})`);
      set(Q.pI, "", `scale(1,${1 - 0.42 * Math.min(1.3, ps.lI)})`); set(Q.pD, "", `scale(1,${1 - 0.42 * Math.min(1.3, ps.lD)})`);
      const parp = !p.pl.titulo && ((lt + 1.7 + n * 1.3) % 3.4) < 0.12 ? 0.12 : 1;  /* en la portada nadie parpadea */ set(Q.oI, "", `scale(1,${parp})`); set(Q.oD, "", `scale(1,${parp})`);
      const mx = (ps.mira || Math.sin(lt * 0.6 + n) * 0.25) * 9; for (const u of Q.pu) u.setAttribute("transform", `translate(${mx},0)`);
      const abre = ps.habla && Math.sin(lt * 17) > 0; if (Q.boca) Q.boca.style.display = abre ? "none" : ""; if (Q.bocaA) Q.bocaA.style.display = abre ? "" : "none";
      if (Q.lint) Q.lint.style.display = ps.lint ? "" : "none"; if (Q.tel) Q.tel.style.display = ps.tel ? "" : "none";
      if (Q.lagr) { Q.lagr.style.display = ps.lagr ? "" : "none"; Q.lagr.setAttribute("transform", `translate(0,${(lt * 90) % 70})`); }
    };
    p.ext.forEach((q, n) => { const m = mover(q, n + 3); postura(q, m.o, m.ps, m.dir, m.x, n + 3); });
    p.pjs.forEach((q, n) => {
      const { o, ps, x, dir } = mover(q, n);
      postura(q, o, ps, dir, x, n);
      q.xa = x;
      const ov = o.tipo === "oveja" || (o.tipo === "oso" && !o.erguido), suelo = q.suelo;
      const cara = o.pose === "acostado" ? (suelo ? PISO - 90 : PISO - 385) : PISO + ps.bob * q.sc - (ov ? 300 : 590) * q.sc;
      if (n === 0) F = { x: o.pose === "acostado" ? (suelo ? x + 290 * q.sc : x - 290) : x + (ov ? 150 * dir * q.sc : 0), y: cara, gx: x, oy: ov ? 200 : 0 };  // oveja: la cara va más abajo, el plano general baja con ella
    });
    if (dob && lt < medio) { const q = p.pjs[1]; F = { x: q.xa, y: F.y, gx: 540, oy: 0 }; }
    else if (dob) F.gx = 540;
    else if (p.pjs.length > 1) F.gx = p.pjs.reduce((s, q) => s + q.xa, 0) / p.pjs.length;
    // dos planos en una frase («general>primer_plano»): corta a la mitad
    const segunda = p.e.camara2 && lt >= p.pl.d * 0.5, cam = segunda ? p.e.camara2 : p.e.camara;
    const kc = p.e.camara2 ? ease(Math.min(1, Math.max(0, (segunda ? lt - p.pl.d * 0.5 : lt) / (p.pl.d * 0.5)))) : k;
    if (p.foco) p.foco.style.display = cam === "detalle" ? "" : "none";
    const c = (CAMARAS[cam] || CAMARAS.medio)(kc, F);
    if (p.pl.ins) c.x += 260 / c.z;  // con inserto, el personaje va al tercio izquierdo y la tarjeta a la derecha
    // cámara en mano: deriva suave y, al cambiar de frase, un asentamiento corto que lleva la vista de una escena a la otra
    if (!p.pl.titulo) {
      c.x += Math.sin(lt * 0.83 + idx) * 11 / c.z; c.y += Math.sin(lt * 1.07 + idx * 2) * 8 / c.z;
      const kw = idx === 0 ? 0 : 1 - ease(Math.min(1, lt / 0.42)); c.x += (idx % 2 ? 70 : -70) * kw / c.z; c.z *= 1 + 0.05 * kw;
    }
    if (p.e.temblor) { c.x += Math.sin(lt * 31) * 6; c.y += Math.sin(lt * 23) * 6; }
    p.capas.forEach((g, j) => { const f = CAPAS[j][1], z = 1 + (c.z - 1) * f, cx = 540 + (c.x - 540) * f, cy = 960 + (c.y - 960) * f; g.setAttribute("transform", `translate(540,960) scale(${z}) translate(${-cx},${-cy})`); });
    for (const el of p.anims) {
      const a = el.dataset.a, v = +(el.dataset.v || 0);
      if (a === "hoja") { const D = p.pl.d, kb = (t0, t1) => ease(Math.min(1, Math.max(0, (lt - t0) / (t1 - t0)))); let c = 0; if (v) c = kb(D * 0.28, D * 0.43) - kb(D * 0.54, D * 0.68); else if (+el.dataset.c) c = 0.5 * kb(D * 0.45, D * 0.6) * (0.75 + 0.25 * Math.sin(lt * 14)); else c = 1 - kb(0.1, 0.75); el.setAttribute("transform", `${el.dataset.b} scale(${Math.max(0.001, c).toFixed(3)},1)`); el.style.display = c < 0.02 ? "none" : ""; }
      else if (a === "paso") {
        const q = el._p || (el._p = JSON.parse(el.dataset.p)), [t0, t1, A, B, ox, oy, rb] = q, u = Math.min(1, Math.max(0, (lt / p.pl.d - t0) / Math.max(0.001, t1 - t0)));
        const ku = rb ? (u >= 1 ? 1 : 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2) : ease(u), v = A.map((w, j) => lerp(w, B[j], j === 4 ? ease(u) : ku));
        el.setAttribute("transform", `translate(${(ox + v[0]).toFixed(1)},${(oy + v[1]).toFixed(1)}) rotate(${v[2].toFixed(2)}) scale(${Math.max(0.001, v[3]).toFixed(3)}) translate(${-ox},${-oy})`);
        el.setAttribute("opacity", Math.min(1, Math.max(0, v[4])).toFixed(3)); el.style.display = v[4] <= 0.01 ? "none" : "";
      }
      else if (a === "mota") el.setAttribute("transform", `translate(${(Math.sin(lt * 0.5 + v) * 60).toFixed(1)},${(-((lt * 26 + v * 9) % 120)).toFixed(1)})`);
      else if (a === "vota") { const u = ((lt * 0.95 + v) % 1), [x0, y0, x1, y1] = el.dataset.c.split(",").map(Number); el.setAttribute("transform", `translate(${lerp(x0, x1, u ** 3).toFixed(1)},${lerp(y0, y1, ease(u)).toFixed(1)}) rotate(${(u * 300).toFixed(0)}) scale(${(0.6 + 0.6 * Math.sin(u * Math.PI)).toFixed(3)})`); el.setAttribute("opacity", Math.min(1, u * 6, (1 - u) * 5).toFixed(2)); }
      else if (a === "corre") el.setAttribute("transform", `translate(${(((lt * +el.dataset.c + v) % 2900) - 900).toFixed(1)},0)`);
      else if (a === "cruza_ruta") { const u = (lt * 0.9 + v) % 1, q = u * u; el.setAttribute("transform", `translate(540,${(1040 + q * 460).toFixed(1)}) scale(${(0.3 + q * 3.2).toFixed(3)})`); }
      else if (a === "bota") el.setAttribute("transform", `${el.dataset.b} translate(0,${(-Math.abs(Math.sin(lt * 7 + v)) * 9).toFixed(1)})`);
      else if (a === "antes") el.setAttribute("opacity", lt < p.pl.d * 0.5 ? 1 : 0);
      else if (a === "despues") el.setAttribute("opacity", lt < p.pl.d * 0.5 ? 0 : 1);
      else if (a === "parte") { const kp = ease(Math.min(1, Math.max(0, (lt - p.pl.d * 0.25) / 0.5))); el.setAttribute("transform", `${el.dataset.b} translate(${(v * (4 + kp * 34 + Math.sin(lt * 2.2) * 5 * kp)).toFixed(1)},0) rotate(${(v * kp * 4).toFixed(2)})`); }
      else if (a === "abre") el.style.display = Math.sin(lt * 16) > 0 ? "" : "none";
      else if (a === "cierra") el.style.display = Math.sin(lt * 16) > 0 ? "none" : "";
      else if (a === "escaner") el.setAttribute("transform", `${el.dataset.b} translate(0,${(Math.sin(lt * 4) * 84).toFixed(1)})`);
      else if (a === "nevada") el.setAttribute("transform", `translate(${Math.sin(lt * 0.9) * 40},${(lt * 210) % 1920})`);
      else if (a === "lluvia") el.setAttribute("transform", `translate(${(lt * 220) % 14},${(lt * 1700) % 1920})`);
      else if (a === "parp") el.setAttribute("opacity", (0.72 + 0.2 * Math.sin(lt * 23) * Math.sin(lt * 7.3)).toFixed(3));
      else if (a === "sirena") el.setAttribute("opacity", Math.sin(lt * 9 + v * Math.PI) > 0 ? 0.95 : 0.1);
      else if (a === "blink") el.setAttribute("opacity", Math.sin(lt * 3 + v) > -0.3 ? 1 : 0.2);
      else if (a === "aguja") el.setAttribute("transform", `${el.dataset.b} rotate(${lt * v * 6})`);
      else if (a === "serp") el.setAttribute("transform", `${el.dataset.b} rotate(${Math.sin(lt * 2 + v) * 10})`);
      else if (a === "niebla") el.setAttribute("transform", `translate(${Math.sin(lt * 0.3) * v * 4},0)`);
      else if (a === "ola") el.setAttribute("transform", `translate(${Math.sin(lt + v) * 30},0)`);
      else if (a === "llama") el.setAttribute("transform", `translate(0,${Math.sin(lt * 15) * 2})`);
      else if (a === "carril") el.setAttribute("opacity", "1");
      else if (a === "titila") el.setAttribute("opacity", (0.25 + 0.75 * Math.abs(Math.sin(lt * v))).toFixed(3));
      else if (a === "cae") { const t0 = 0.15 + v * 0.26, kf = Math.min(1, Math.max(0, (lt - t0) / 0.7)), dy = kf * kf * +el.dataset.c, rot = kf > 0 ? kf * (v % 2 ? 450 : -450) : Math.sin(lt * 34 + v) * 5; el.setAttribute("transform", `${el.dataset.b} translate(0,${dy}) rotate(${rot})`); }
      else if (a === "viento") el.setAttribute("transform", `translate(${((lt * 640 + v * 340) % 2900) - 900},${Math.sin(lt * 3 + v) * 12})`);
      else if (a === "mece") el.setAttribute("transform", `${el.dataset.b} rotate(${Math.sin(lt * 2.4 + v * 0.6) * 4})`);
      else if (a === "despega") { const kd = Math.min(1, Math.max(0, (lt - 0.4) / Math.max(1, p.pl.d * 0.75))); el.setAttribute("transform", `${el.dataset.b} translate(${Math.sin(lt * 50) * (kd > 0 ? 4 : 1)},${-kd * kd * 1900})`); }
      else if (a === "aleja") el.setAttribute("transform", `${el.dataset.b} scale(${lerp(1, 0.32, ease(Math.min(1, lt / p.pl.d)))})`);
      else if (a === "flujo") el.setAttribute("stroke-dashoffset", (-lt * v).toFixed(1));
      else if (a === "sube") el.setAttribute("transform", `translate(0,${lerp(1100, 0, ease(Math.min(1, lt / Math.max(0.8, p.pl.d * 0.5))))})`);
      else if (a === "gira") el.setAttribute("stroke-dashoffset", (-lt * 120 * v).toFixed(1));
      else if (a === "mira") { const k = +v, dx = Math.sin(lt * 1.3) * 9; el.setAttribute("transform", `translate(${dx},${Math.cos(lt * 0.9) * 4})`); }
      else if (a === "arco") { const t0 = p.pl.d * 0.38, ka = Math.min(1, Math.max(0, (lt - t0) / Math.max(0.8, p.pl.d * 0.5))), ax = lerp(-30, 330, ka), ay = lerp(0, 220, ka) - Math.sin(Math.PI * ka) * 300 + (ka >= 1 ? -Math.abs(Math.sin((lt - t0) * 9)) * 18 * Math.max(0, 1.6 - lt / p.pl.d) : 0);
        el.setAttribute("transform", `${el.dataset.b} translate(${ax.toFixed(1)},${ay.toFixed(1)}) rotate(${(ka * 540).toFixed(1)})`); }
      else if (a === "m88") { const k88 = Math.min(1, Math.max(0, (lt - p.pl.d * 0.12) / Math.max(0.9, p.pl.d * 0.55))), x0 = +v, cx = lerp(-700, 520, ease(k88));
        el.querySelector(".carro").setAttribute("transform", `translate(${(x0 + cx).toFixed(1)},${PISO})`);
        el.querySelectorAll(".ft").forEach((r) => r.setAttribute("width", Math.max(10, cx + 300).toFixed(1))); }
      else if (a === "gotea") { const kg = Math.min(1, Math.max(0, (lt - 0.1 - v * 0.18) / Math.max(0.8, p.pl.d * 0.7))); el.setAttribute("transform", `${el.dataset.b} scale(1,${(0.12 + 0.88 * ease(kg)).toFixed(3)})`); }
      else if (a === "laser") el.setAttribute("transform", `translate(${(Math.sin(lt * 1.7) * 26 + Math.sin(lt * 5.3) * 6).toFixed(1)},${(Math.cos(lt * 1.3) * 30 + Math.sin(lt * 4.1) * 5).toFixed(1)})`);
      else if (a === "huella") el.setAttribute("opacity", lt > 0.2 + v * 0.28 ? 1 : 0);
      else if (a === "barre") el.setAttribute("transform", `${el.dataset.b} translate(${Math.sin(lt * 1.6) * 180},${Math.cos(lt * 3.2) * 20})`);
      else if (a === "pop") { const kp = Math.min(1, Math.max(0, (lt - p.pl.d * 0.35) / 0.3)), sc = kp < 1 ? 0.2 + ease(kp) * 0.92 : 1; el.setAttribute("transform", `translate(${v},${PISO}) scale(${sc}) translate(${-v},${-PISO})`); el.setAttribute("opacity", kp > 0 ? 1 : 0); }
      else if (a === "vuela") { const kv = Math.min(1, lt / p.pl.d); el.setAttribute("transform", `${el.dataset.b} translate(${lerp(-180, 620, kv).toFixed(1)},${(Math.sin(lt * 3.1) * 16).toFixed(1)}) rotate(${(Math.sin(lt * 2.3) * 2.5).toFixed(2)})`); }
      else if (a === "rafaga") el.setAttribute("transform", `translate(${900 - ((lt * 1500 + v * 420) % 2900)},0)`);
      else if (a === "deriva") el.setAttribute("transform", `translate(${((lt * v + 1200) % 2600) - 1300},0)`);
      else if (a === "batir") el.setAttribute("transform", `scale(1,${(0.35 + 0.65 * Math.abs(Math.sin(lt * 9 + v))).toFixed(3)})`);
      else if (a === "planea") el.setAttribute("transform", `${el.dataset.b} translate(${(Math.sin(lt * 0.9) * 30).toFixed(1)},${(Math.sin(lt * 1.7) * 22).toFixed(1)}) rotate(${(Math.sin(lt * 1.1) * 3).toFixed(2)})`);
      else if (a === "remolino") el.setAttribute("transform", `translate(${(lt * 70 + Math.sin(lt * 1.3) * 40).toFixed(1)},${(-lt * 45 + Math.sin(lt * 2.1) * 26).toFixed(1)})`);
      else if (a === "aleteo") el.setAttribute("transform", `translate(${lt * 80},${Math.sin(lt * 2 + v) * 14})`);
      else if (a === "monitor") el.setAttribute("transform", `translate(${(lt * 120) % 60 - 30},0)`);
    }
  }
  render(0);
  return { render };
}
