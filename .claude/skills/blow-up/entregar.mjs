#!/usr/bin/env node
// entregar.mjs - convierte el análisis de blow-up en sus dos entregables.
//
//   node .claude/skills/blow-up/entregar.mjs "<carpeta>"
//
// Lee <carpeta>/ficha.json (de recoger.py) y <carpeta>/analisis.json (lo escribe Claude; formato en
// SKILL.md §4). Valida, calcula la nota 0-100, registra el análisis en
// «videos tiktok/blow-up/historial.json», detecta patrones (misma debilidad en 3+ análisis de videos
// propios) y escribe <carpeta>/analisis.txt y <carpeta>/ficha.png (1080 x 1920).
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, "..", "..", "..");
const HISTORIAL = process.env.BLOWUP_HISTORIAL || path.join(RAIZ, "videos tiktok", "blow-up", "historial.json");
const PATRON_MIN = 3;
export const EJES = {
  tema: "🎬 Selección del tema", gancho: "⚡ Gancho 0-3 s", estructura: "🧱 Estructura y retención",
  ritmo: "✂️ Ritmo de edición", voz: "🎙️ Voz y narración", visual: "🖼️ Visual y texto en pantalla",
  cierre: "🔚 Cierre y llamado", empaque: "📦 Empaque",
};

const carpeta = process.argv[2];
if (!carpeta) { console.error("uso: node entregar.mjs <carpeta>"); process.exit(2); }
const leer = (f) => JSON.parse(fs.readFileSync(path.join(carpeta, f), "utf8"));
const ficha = fs.existsSync(path.join(carpeta, "ficha.json")) ? leer("ficha.json") : {};
const A = leer("analisis.json");

// ---------- validación ----------
const errores = [];
const tres = (k) => { if (!Array.isArray(A[k]) || A[k].length !== 3) errores.push(`${k}: deben ser exactamente 3`); };
["mejoras", "debilidades", "fortalezas"].forEach(tres);
if (!A.veredicto) errores.push("falta veredicto");
for (const k of Object.keys(EJES)) {
  const e = A.ejes?.[k];
  if (!e || !(e.nota >= 1 && e.nota <= 5)) errores.push(`eje ${k}: nota 1-5 obligatoria`);
  else if (!e.evidencia) errores.push(`eje ${k}: falta evidencia`);
}
for (const k of ["debilidades", "fortalezas"])
  for (const x of A[k] || []) if (!EJES[x.eje]) errores.push(`${k}: eje desconocido «${x.eje}» (usa ${Object.keys(EJES).join(", ")})`);
const hayDatos = (A.estudio || []).length > 0 || Object.keys(ficha.normalizadas_x_mediana || {}).length > 0;
const textos = [...(A.mejoras || []), ...(A.debilidades || []).map((d) => d.texto), ...(A.fortalezas || []).map((f) => f.texto), A.veredicto || ""];
if (!hayDatos && textos.some((t) => /\d\s?%/.test(t))) errores.push("hay porcentajes sin estadísticas que los respalden (regla: todo dato sale de las estadísticas)");
for (const d of A.estudio || []) if (!d.fuente) errores.push(`dato de Studio sin fuente: «${d.dato}»`);
if (errores.length) { console.error("❌ análisis incompleto:\n- " + errores.join("\n- ")); process.exit(1); }

// ---------- nota y tendencia ----------
const notas = Object.keys(EJES).map((k) => A.ejes[k].nota);
const nota = Math.round(((notas.reduce((a, b) => a + b, 0) / notas.length - 1) / 4) * 100);
const propio = A.propio ?? ficha.propio ?? true;
const tendencia = ficha.baja_tendencia === undefined ? "sin datos de vistas"
  : ficha.baja_tendencia ? "📉 Baja tendencia (bajo el 70 % de la mediana)" : "📈 Rindió sobre el corte (≥ 70 % de la mediana)";

// ---------- historial y patrones ----------
fs.mkdirSync(path.dirname(HISTORIAL), { recursive: true });
const hist = fs.existsSync(HISTORIAL) ? JSON.parse(fs.readFileSync(HISTORIAL, "utf8")) : [];
const id = path.basename(path.resolve(carpeta));
const fila = { id, fecha: A.fecha || new Date().toISOString().slice(0, 10), video: A.video, propio, nota,
  vistas_x_mediana: ficha.normalizadas_x_mediana?.vistas ?? null, debilidades: A.debilidades.map((d) => d.eje) };
const i = hist.findIndex((h) => h.id === id);
if (i >= 0) hist[i] = fila; else hist.push(fila);
fs.writeFileSync(HISTORIAL, JSON.stringify(hist, null, 2));
const conteo = {};
for (const h of hist.filter((h) => h.propio)) for (const e of new Set(h.debilidades)) conteo[e] = (conteo[e] || 0) + 1;
const patrones = propio ? A.debilidades.map((d) => d.eje).filter((e) => conteo[e] >= PATRON_MIN)
  .map((e) => `${EJES[e]}: débil en ${conteo[e]} de tus análisis`) : [];

// ---------- métricas ----------
const N = ficha.normalizadas_x_mediana || {};
const fmt = (x) => (x == null ? "—" : x.toLocaleString("es-CL"));
const metricas = [];
if (ficha.vistas != null) metricas.push(["👁️ Vistas", fmt(ficha.vistas), N.vistas]);
for (const [k, et] of [["likes", "❤️ Likes"], ["comentarios", "💬 Comentarios"], ["compartidos", "🔁 Compartidos"], ["guardados", "🔖 Guardados"]])
  if (ficha[k] != null) metricas.push([et, `${fmt(ficha[k])} (${fmt(ficha[`${k}_por_vista_pct`])} % por vista)`, N[`${k}_por_vista`]]);
const base = ficha.base || {};
const baseTxt = base.videos ? `Base: ${base.videos} videos de ${ficha.perfil} · mediana ${fmt(base.mediana_vistas)} vistas · promedio ${fmt(base.promedio_vistas)} (referencia)` : "Sin base del perfil";

// ---------- analisis.txt ----------
const L = [];
L.push(`💥 BLOW UP · ${A.video}`, `${fila.fecha} · ${propio ? "video propio" : `video de ${ficha.perfil || "otro creador"}`}`, "");
L.push(`Nota: ${nota}/100 · ${tendencia}`, `Veredicto: ${A.veredicto}`, "");
if (patrones.length) L.push("🔁 PATRÓN", ...patrones.map((p) => `- ${p}`), "");
L.push("🚀 MEJORAS", ...A.mejoras.map((m, n) => `${n + 1}. ${m}`), "");
L.push("❗ DEBILIDADES", ...A.debilidades.map((d) => `- [${EJES[d.eje]}] ${d.texto}`), "");
L.push("✅ FORTALEZAS", ...A.fortalezas.map((f) => `- [${EJES[f.eje]}] ${f.texto}`), "");
L.push("📊 LOS 8 EJES (1-5)", ...Object.keys(EJES).map((k) => `- ${EJES[k]}: ${A.ejes[k].nota}/5 · ${A.ejes[k].evidencia}`), "");
L.push("📈 MÉTRICAS (× = veces la mediana)", ...metricas.map(([e, v, x]) => `- ${e}: ${v} · ${x == null ? "—" : fmt(x) + "×"}`), `- ${baseTxt}`);
for (const d of A.estudio || []) L.push(`- 📱 ${d.dato}${d.aprox ? " (aprox.)" : ""} · fuente: ${d.fuente}`);
if (!(A.estudio || []).length) L.push("- 📱 Sin capturas de TikTok Studio: sin datos de retención");
L.push("");
const P = A.pegar || {};
L.push("📋 PARA PEGAR");
if (P.gancho) L.push("Gancho reescrito:", P.gancho, "");
if (P.descripcion) L.push("Descripción:", P.descripcion, "");
if (P.hashtags?.length) L.push("Hashtags:", P.hashtags.join(" "));
fs.writeFileSync(path.join(carpeta, "analisis.txt"), L.join("\n") + "\n");

// ---------- ficha.png ----------
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const color = nota >= 70 ? "#3ddc97" : nota >= 45 ? "#ffc145" : "#ff5c7a";
const barra = (k) => `<div class="eje"><span>${esc(EJES[k])}</span><div class="bar"><i style="width:${A.ejes[k].nota * 20}%"></i></div><b>${A.ejes[k].nota}/5</b></div>`;
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}html{font-size:var(--f,30px)}
body{width:1080px;height:1920px;overflow:hidden;background:linear-gradient(165deg,#5b3bd6 0%,#2a1d63 22%,#121218 48%);color:#f2f2f7;font-family:"Noto Sans","DejaVu Sans",sans-serif,"Noto Color Emoji"}
#c{padding:2.2rem 2.2rem 1.6rem;display:flex;flex-direction:column;gap:.9rem}
h1{font-size:3rem;letter-spacing:-.04em}.sub{opacity:.75;font-size:.85rem}
.top{display:flex;justify-content:space-between;align-items:center;gap:1rem}
.nota{width:6.4rem;height:6.4rem;border-radius:50%;border:.45rem solid ${color};display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none}
.nota b{font-size:2.3rem;line-height:1}.nota span{font-size:.6rem;opacity:.7}
.card{background:#1f1f27cc;border:1px solid #ffffff1a;border-radius:1.1rem;padding:.9rem 1.1rem}
.card h2{font-size:1rem;margin-bottom:.5rem}.card li{list-style:none;font-size:.78rem;line-height:1.3;padding:.35rem 0;border-top:1px solid #ffffff12}
.card li:first-of-type{border-top:0}.tag{font-size:.6rem;opacity:.6;display:block}
.ver{font-size:.9rem;line-height:1.3}.pill{display:inline-block;font-size:.7rem;padding:.2rem .7rem;border-radius:2rem;background:#ffffff1a;margin-top:.4rem}
.pat{background:#ff5c7a26;border-color:#ff5c7a88}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:.9rem}
.eje{display:grid;grid-template-columns:11.5rem 1fr 2.4rem;align-items:center;gap:.6rem;font-size:.72rem;padding:.18rem 0}
.bar{height:.55rem;background:#ffffff1a;border-radius:1rem;overflow:hidden}.bar i{display:block;height:100%;background:linear-gradient(90deg,#8b5cf6,#d946ef)}
.met{font-size:.72rem;display:flex;justify-content:space-between;padding:.25rem 0;border-top:1px solid #ffffff12}.met:first-of-type{border-top:0}
.x{font-weight:700}.lo{color:#ff7a90}.hi{color:#3ddc97}.foot{font-size:.6rem;opacity:.6;margin-top:.3rem}
</style></head><body><div id="c">
<div class="top"><div><h1>Blow Up</h1><div class="sub">${esc(A.video)} · ${esc(fila.fecha)} · ${propio ? "propio" : esc(ficha.perfil || "otro creador")}</div></div>
<div class="nota"><b>${nota}</b><span>/ 100</span></div></div>
<div class="card"><div class="ver">💥 ${esc(A.veredicto)}</div><span class="pill">${esc(tendencia)}</span></div>
${patrones.length ? `<div class="card pat"><h2>🔁 Patrón</h2><ul>${patrones.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>` : ""}
<div class="card"><h2>🚀 Mejoras</h2><ul>${A.mejoras.map((m, n) => `<li>${n + 1}. ${esc(m)}</li>`).join("")}</ul></div>
<div class="card"><h2>❗ Debilidades</h2><ul>${A.debilidades.map((d) => `<li><span class="tag">${esc(EJES[d.eje])}</span>${esc(d.texto)}</li>`).join("")}</ul></div>
<div class="card"><h2>✅ Fortalezas</h2><ul>${A.fortalezas.map((f) => `<li><span class="tag">${esc(EJES[f.eje])}</span>${esc(f.texto)}</li>`).join("")}</ul></div>
<div class="card"><h2>📊 Los 8 ejes</h2>${Object.keys(EJES).map(barra).join("")}</div>
<div class="card"><h2>📈 Métricas · × mediana</h2>
${metricas.map(([e, v, x]) => `<div class="met"><span>${esc(e)} · ${esc(v)}</span><span class="x ${x == null ? "" : x < 0.7 ? "lo" : x >= 1 ? "hi" : ""}">${x == null ? "—" : fmt(x) + "×"}</span></div>`).join("")}
${(A.estudio || []).map((d) => `<div class="met"><span>📱 ${esc(d.dato)}</span><span class="x">${d.aprox ? "aprox." : ""}</span></div>`).join("") || `<div class="met"><span>📱 Sin capturas de Studio: sin retención</span><span></span></div>`}
<div class="foot">${esc(baseTxt)}</div></div>
</div></body></html>`;
fs.writeFileSync(path.join(carpeta, "ficha.html"), html);

const { chromium } = require("playwright");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: "load" });
// achica la letra hasta que todo quepa en 1920 px
let f = 30;
while (f > 14) {
  const alto = await page.evaluate(() => document.getElementById("c").scrollHeight);
  if (alto <= 1920) break;
  f -= 1;
  await page.evaluate((v) => document.documentElement.style.setProperty("--f", v + "px"), f);
}
await page.screenshot({ path: path.join(carpeta, "ficha.png") });
await browser.close();
if (f <= 14) console.error("aviso: el texto no cabe ni con letra mínima; acorta las frases y vuelve a correr.");
console.log(JSON.stringify({ nota, tendencia, patrones, txt: path.join(carpeta, "analisis.txt"), png: path.join(carpeta, "ficha.png"), letra_px: f }, null, 2));
