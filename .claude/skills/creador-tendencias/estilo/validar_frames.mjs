#!/usr/bin/env node
// validar_frames.mjs - revisa los cuadros del video antes del render, frase por frase.
//
//   node validar_frames.mjs <carpeta>/proyecto <carpeta>/frames
//
// Abre la composición en Chromium con las mismas fuentes del render, se para en cada frase (y en la
// tarjeta del título) y mide:
//   ERROR  texto cortado (título, palabra clave, subtítulos, insertos), texto fuera de la zona segura
//          de TikTok, textos que se pisan, inserto que tapa una cara, cara del protagonista fuera de cuadro.
//   AVISO  palabra clave o subtítulos sobre una cara, otro personaje casi fuera de cuadro, cabeza enorme.
// Deja una captura por frase (fNN.png, con el número y el texto de la frase), contactos.jpg (hoja de
// contactos para la revisión visual) e informe.json. Sale con 1 si hay errores.
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execSync, execFileSync } from "node:child_process";

// playwright está instalado de forma global (require lo encuentra; import de ESM no)
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch {
  const raiz = execSync("npm root -g").toString().trim();
  ({ chromium } = require(path.join(raiz, "playwright")));
}

const [proy, out] = process.argv.slice(2).map((p) => p && path.resolve(p));
if (!proy || !out) { console.error("uso: node validar_frames.mjs <proyecto> <salida>"); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (/^f\d+\.png$/.test(f)) fs.unlinkSync(path.join(out, f));

// ── fuentes iguales a las del render (fontsource, se instalan una vez en la caché) ──
const FD = path.join(os.homedir(), ".cache", "creador-tendencias", "fuentes");
const FN = path.join(FD, "node_modules", "@fontsource");
if (!fs.existsSync(path.join(FN, "league-gothic"))) {
  fs.mkdirSync(FD, { recursive: true });
  execSync("npm i --silent --no-audit --no-fund @fontsource/league-gothic @fontsource/oswald @fontsource/montserrat", { cwd: FD, stdio: "ignore" });
}
const FUENTES = [["League Gothic", "league-gothic", [400]], ["Oswald", "oswald", [400, 500, 600, 700]], ["Montserrat", "montserrat", [400, 600, 700, 800]]];
const css = FUENTES.flatMap(([fam, dir, pesos]) => pesos.flatMap((w) => ["latin", "latin-ext"].map((sub) =>
  `@font-face{font-family:"${fam}";font-weight:${w};font-style:normal;src:url(/__f/${dir}/files/${dir}-${sub}-${w}-normal.woff2) format("woff2");}`))).join("\n");

// ── GSAP local (el mismo que trae hyperframes) ──
let gsapLocal = null;
try {
  // la caché de npx puede estar fuera del home (npm config get cache), por eso se buscan las dos
  let cache = "";
  try { cache = execSync("npm config get cache 2>/dev/null").toString().trim(); } catch { /* sin npm */ }
  gsapLocal = execSync(`ls -1 ${os.homedir()}/.npm/_npx/*/node_modules/hyperframes/dist/vendor/npm/gsap@3.15.0/dist/gsap.min.js ${cache ? cache + "/_npx/*/node_modules/hyperframes/dist/vendor/npm/gsap@3.15.0/dist/gsap.min.js" : ""} 2>/dev/null | head -1`).toString().trim() || null;
} catch { /* sin copia local: se usa la red */ }

const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split("?")[0]);
  let f = u.startsWith("/__f/") ? path.join(FN, u.slice(5)) : path.join(proy, u === "/" ? "index.html" : u);
  if (u === "/__gsap.js" && gsapLocal) f = gsapLocal;
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  let body = fs.readFileSync(f);
  if (u === "/" || u === "/index.html") {
    let h = body.toString().replace("<head>", `<head><style>${css}</style>`);
    if (gsapLocal) h = h.replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/gsap@[\d.]+\/dist\/gsap\.min\.js/, "/__gsap.js");
    body = h;
  }
  res.writeHead(200, { "content-type": TIPOS[path.extname(f)] || "application/octet-stream" });
  res.end(body);
});
await new Promise((r) => srv.listen(0, "127.0.0.1", r));
const url = `http://127.0.0.1:${srv.address().port}/`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const consola = [];
page.on("pageerror", (e) => consola.push(String(e)));
await page.goto(url, { waitUntil: "load" });
await page.waitForFunction(() => window.__timelines && window.__timelines.main && window.__SPEC, null, { timeout: 60000 });
await page.evaluate(async () => { await document.fonts.ready; await Promise.all(Object.values(window.__hf.buildReady || {})); });

const planos = await page.evaluate(() => window.__SPEC.planos.map((p) => ({ a: p.a, d: p.d, texto: p.texto, titulo: p.titulo, ins: p.ins,
  camara: p.escena.camara2 || p.escena.camara, roles: (p.escena.personajes || []).map((o) => o.rol || o.tipo) })));

const E = [], A = [], frames = [];
const LUZ_MIN = 78, SAT_MIN = 16, LUZ_MIN_CUADRO = 55;
// luz (Y media) y saturación media de la captura, sin el rótulo de abajo
function medirLuz(png) {
  try {
    const o = execFileSync("ffmpeg", ["-v", "info", "-i", png, "-vf", "crop=1080:1780:0:0,scale=216:356,signalstats,metadata=print:file=-", "-f", "null", "-"], { stdio: ["ignore", "pipe", "pipe"] }).toString();
    const v = (k) => Math.round(+(o.match(new RegExp(`signalstats\\.${k}=([\\d.]+)`)) || [0, 0])[1]);
    return { y: v("YAVG"), sat: v("SATAVG") };
  } catch { return null; }
}
for (const [i, p] of planos.entries()) {
  const t = p.titulo ? p.a + Math.min(p.d - 0.1, 1.5) : p.a + Math.min(p.d - 0.25, Math.max(0.95, p.d * 0.55));
  const r = await page.evaluate(async ({ i, t }) => {
    for (const el of document.querySelectorAll("#root [data-start]")) {
      const s = +el.dataset.start, d = +el.dataset.duration;
      el.style.visibility = t >= s && t < s + d ? "" : "hidden";
    }
    window.__timelines.main.seek(t, false);
    const ps = [];
    window.dispatchEvent(new CustomEvent("hf-seek", { detail: { time: t, waitUntil: (pr) => ps.push(pr) } }));
    await Promise.all(ps);
    const vis = (el) => el && getComputedStyle(el).visibility !== "hidden" && el.closest("[data-start]")?.style.visibility !== "hidden" && +getComputedStyle(el).opacity > 0.05;
    const R = (el) => { const b = el.getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; };
    const texto = (el) => { const rg = document.createRange(); rg.selectNodeContents(el); const b = rg.getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; };
    const o = { textos: [], cortes: [], caras: [], ins: null, insTextos: [], letras: [] };
    for (const el of document.querySelectorAll(".clavebox .clave")) if (vis(el)) {
      o.textos.push({ k: "clave", r: texto(el), txt: el.textContent });
      if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1) o.cortes.push(`palabra clave «${el.textContent}» no cabe en su caja`);
    }
    for (const el of document.querySelectorAll(".kicker span")) if (vis(el)) o.textos.push({ k: "kicker", r: R(el), txt: el.textContent });
    for (const el of document.querySelectorAll(".sub")) if (vis(el)) {
      for (const w of el.querySelectorAll(".w b")) o.textos.push({ k: "subtítulo", r: R(w), txt: w.textContent });
      const ws = [...el.querySelectorAll(".w")];  // medidas de layout (sin las transformaciones de la entrada)
      if (new Set(ws.map((w) => w.offsetTop)).size > 3) o.cortes.push("los subtítulos ocupan más de 3 líneas");
    }
    for (const el of document.querySelectorAll(".tbox")) if (vis(el)) {
      for (const ln of el.querySelectorAll(".linea")) {
        if (ln.scrollWidth > ln.clientWidth + 1) o.cortes.push(`el título «${ln.textContent.replace(/ /g, " ")}» sale cortado (${ln.scrollWidth}px en ${ln.clientWidth}px)`);
        o.textos.push({ k: "título", r: texto(ln), txt: ln.textContent });
      }
      for (const l of el.querySelectorAll(".letra")) o.letras.push(R(l));
      const fi = el.querySelector(".ficha"); if (fi) o.textos.push({ k: "ficha", r: R(fi), txt: fi.textContent });
    }
    for (const el of document.querySelectorAll(".ins")) if (vis(el)) {
      o.ins = R(el.querySelector("svg"));
      for (const tx of el.querySelectorAll("svg text")) if (tx.textContent.trim()) o.insTextos.push({ r: R(tx), txt: tx.textContent });
    }
    const pl = document.getElementById("pl" + i);
    o.brazos = []; o.alas = [];
    if (pl) for (const g of [...pl.querySelectorAll(`g[id^="pl${i}pj"]`)].sort((x, y) => +x.id.split("pj")[1] - +y.id.split("pj")[1])) {  // orden de la lista (el DOM pone al protagonista al final)
      const c = g.querySelector(".cab"); if (c) o.caras.push(R(c));
      o.brazos.push([...g.querySelectorAll(".cI, .cD")].map(R));  // antebrazos con la mano
      o.alas.push([...g.querySelectorAll(".ala > path")].map(R));  // hojas de alas (alas, alasMec)
    }
    return o;
  }, { i, t });

  const n = i + 1, area = (b) => Math.max(0, b.w) * Math.max(0, b.h);
  const inter = (a, b) => area({ w: Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), h: Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) });
  const dentro = (b, x0, y0, x1, y1, tol = 6) => b.x >= x0 - tol && b.y >= y0 - tol && b.x + b.w <= x1 + tol && b.y + b.h <= y1 + tol;
  const err = (m) => E.push(`frase ${n}: ${m}`), av = (m) => A.push(`frase ${n}: ${m}`);
  r.cortes.forEach(err);
  for (const x of r.textos) if (x.r.w > 0 && !dentro(x.r, 100, 280, 908, 1262)) err(`${x.k} «${x.txt.trim().slice(0, 30)}» sale de la zona segura (x ${Math.round(x.r.x)}-${Math.round(x.r.x + x.r.w)}, y ${Math.round(x.r.y)}-${Math.round(x.r.y + x.r.h)})`);
  for (const l of r.letras) if (!dentro(l, 100, 280, 908, 1262)) { err("una letra del título queda fuera del cuadro"); break; }
  const tipos = (k) => r.textos.filter((x) => x.k === k).map((x) => x.r);
  for (const [k1, k2] of [["clave", "subtítulo"], ["kicker", "clave"], ["título", "subtítulo"], ["ficha", "subtítulo"]])
    for (const a of tipos(k1)) for (const b of tipos(k2)) if (inter(a, b) > 40) { err(`${k1} y ${k2} se pisan`); break; }
  if (r.ins) {
    if (!dentro(r.ins, 100, 280, 920, 1262, 12)) err("el inserto sale de la zona segura");
    for (const b of [...tipos("clave"), ...tipos("subtítulo")]) if (inter(r.ins, b) > 60) { err("el inserto pisa la palabra clave o los subtítulos"); break; }
    for (const x of r.insTextos) if (!dentro(x.r, r.ins.x, r.ins.y, r.ins.x + r.ins.w, r.ins.y + r.ins.h, 4)) err(`el texto del inserto «${x.txt.slice(0, 24)}» se sale de la tarjeta`);
  }
  if (!p.titulo) r.caras.forEach((c, k) => {
    const visible = area({ w: Math.min(c.x + c.w, 1080) - Math.max(c.x, 0), h: Math.min(c.y + c.h, 1920) - Math.max(c.y, 0) }) / (area(c) || 1);
    const rol = p.roles[k] || `personaje ${k + 1}`;
    if (k === 0 && visible < 0.75 && p.camara !== "detalle") err(`la cara de «${rol}» (protagonista del plano) queda fuera de cuadro (${Math.round(visible * 100)} % visible)`);
    else if (k > 0 && visible < 0.4 && !["primer_plano", "medio"].includes(p.camara)) av(`«${rol}» casi fuera de cuadro`);
    if (r.ins && inter(c, r.ins) / (area(c) || 1) > 0.12) (k === 0 ? err : av)(`el inserto tapa la cara de «${rol}»`);
    for (const [j, bs] of (r.brazos || []).entries()) if (j !== k) for (const b of bs)
      if (inter(c, b) / (area(c) || 1) > 0.1) { (k === 0 ? err : av)(`el brazo de «${p.roles[j] || "otro"}» cruza la cara de «${rol}»: cambia la pose o la posición`); break; }
    // Un ala dibujada después tapa la cara. Orden de dibujo: la lista, salvo el protagonista, que va al frente.
    const z = (q) => (q === 0 ? 1e9 : q);  // orden de dibujo: el protagonista va al frente
    for (const [j, bs] of (r.alas || []).entries()) if (z(j) > z(k)) for (const b of bs)
      if (inter(c, b) / (area(c) || 1) > 0.2) { (k === 0 ? err : av)(`el ala de «${p.roles[j] || "otro"}» tapa la cara de «${rol}»: aléjalos o pon a «${rol}» primero en la lista (el protagonista se dibuja al frente)`); break; }
    if (k === 0) {
      const cl = tipos("clave").reduce((s, b) => s + inter(c, b), 0) / (area(c) || 1);
      const sb = tipos("subtítulo").reduce((s, b) => s + inter(c, b), 0) / (area(c) || 1);
      if (cl > 0.3) av(`la palabra clave tapa la cara de «${rol}» (${Math.round(cl * 100)} %)`);
      if (sb > 0.3) av(`los subtítulos tapan la cara de «${rol}» (${Math.round(sb * 100)} %)`);
      if (c.h > 720) av(`la cabeza de «${rol}» ocupa ${Math.round(c.h)} px: plano demasiado cerrado`);
    }
  });

  // captura con rótulo (solo para la hoja de contactos)
  await page.evaluate(({ n, txt }) => {
    const d = document.createElement("div"); d.id = "__rotulo";
    d.style.cssText = "position:fixed;left:0;right:0;bottom:0;padding:18px 24px;background:rgba(0,0,0,.82);color:#fff;font:600 30px/1.25 Montserrat, sans-serif;z-index:99999";
    d.textContent = `${n}. ${txt}`; document.body.appendChild(d);
  }, { n, txt: p.texto });
  const png = path.join(out, `f${String(n).padStart(2, "0")}.png`);
  await page.screenshot({ path: png });
  await page.evaluate(() => document.getElementById("__rotulo")?.remove());
  // luz y color (ref08: luz 87, saturación 24; los videos apagados daban luz 62 y saturación 7)
  const luz = medirLuz(png);
  if (!p.titulo && luz && luz.y < LUZ_MIN_CUADRO) err(`cuadro apagado (luz ${luz.y} de 255, mínimo ${LUZ_MIN_CUADRO}): usa dia o tarde, un lugar de color vivo o una paleta más clara`);
  frames.push({ frase: n, t: +t.toFixed(2), png, titulo: !!p.titulo, luz });
}
await browser.close();
srv.close();

const conLuz = frames.filter((f) => f.luz && !f.titulo);
const prom = (k) => Math.round(conLuz.reduce((s, f) => s + f.luz[k], 0) / (conLuz.length || 1));
const luzVideo = { y: prom("y"), sat: prom("sat") };
if (conLuz.length && luzVideo.y < LUZ_MIN) E.push(`video apagado: luz media ${luzVideo.y} (mínimo ${LUZ_MIN}; la referencia ref08 tiene 87)`);
if (conLuz.length && luzVideo.sat < SAT_MIN) E.push(`video sin color: saturación media ${luzVideo.sat} (mínimo ${SAT_MIN}; la referencia ref08 tiene 24)`);
let contactos = null;
try {
  const cols = 6, filas = Math.ceil(frames.length / cols);
  contactos = path.join(out, "contactos.jpg");
  execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", "1", "-start_number", "1", "-i", path.join(out, "f%02d.png"),
    "-vf", `scale=270:480,tile=${cols}x${filas}:padding=6:color=0x202020`, "-frames:v", "1", "-q:v", "3", contactos]);
} catch { contactos = null; }
if (consola.length) E.push(...consola.slice(0, 3).map((x) => `error de la página: ${x.slice(0, 160)}`));
fs.writeFileSync(path.join(out, "informe.json"), JSON.stringify({ errores: E, avisos: A, luz: luzVideo, frames, contactos }, null, 1));
for (const x of E) console.log("ERROR CUADRO:", x);
for (const x of A) console.log("AVISO CUADRO:", x);
console.log(`luz media ${luzVideo.y} · saturación ${luzVideo.sat} (mínimos ${LUZ_MIN} y ${SAT_MIN})`);
console.log(E.length ? `cuadros con ${E.length} errores y ${A.length} avisos` : `cuadros ok (${frames.length} frases, ${A.length} avisos) · hoja: ${contactos}`);
process.exit(E.length ? 1 : 0);
