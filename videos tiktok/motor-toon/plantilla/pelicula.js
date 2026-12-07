// pelicula.js — LO ÚNICO QUE SE ESCRIBE POR PELÍCULA (guion visual → escenas). Ejemplo: Marjorie Prime.
// Coordenadas del mundo: lienzo 1080x1920, y hacia abajo. t = segundo del video, u = avance del plano (0..1).
import { W, H, INK, push, pop, translate, scale, shape, fillOnly, stroke, ell, rr, rect, spline, dot, text } from './toon.js';
import { persona, sillon, silla, mesa, lampara, ventana, cielo, emisor } from './gente.js';
import { icono } from './iconos.js';   // un ícono por dato de la frase, en la palabra exacta: T(frase, palabra)

export const TITULO = 'MARJORIE\nPRIME';
export const SUB = '2017';
// Paleta de la película (3 colores) + el color del portal (solo el portal brilla con él)
export const PALETA = { acento: '#ff7a4d', oscuro: '#1c2b45', claro: '#fff3d6' };
export const PORTAL = ['#ffc46b', '#e07a3c', '#fff0cf'];   // caramelo (ref08)
// Palabra clave de cada frase: sale en grande, cursiva y en color (ESTILO §0)
export const CLAVES = ['holograma', 'recuerdos', 'mentira'];

// —— FICHA DE CONTINUIDAD: cada personaje se define una vez y se reutiliza idéntico
const ANCIANA = { piel: '#f2c9a0', pelo: '#f4f1ea', peinado: 'moño', top: '#1d6f86', chal: '#cfd2d6', falda: '#1d6f86', pant: '#1d6f86', zap: '#3a2a20', lid: .45 };
// Protagonista ancla: se asoma en la pantalla del cine en el gancho (motor.js) y va al centro en la historia
export const PROTA = ANCIANA;
const ESPOSO = { piel: '#f0bf94', pelo: '#b0844f', peinado: 'ondulado', top: '#253a8a', pant: '#6b6f78', zap: '#2a2228', lid: .15 };

// —— ESCENAS (una función por lugar)
const living = (t, u, { noche = false } = {}) => {
  fillOnly(rect(-400, -400, W + 800, H + 800), noche ? '#28305a' : '#ffcf8a', { boil: 0 });
  ventana(120, 420, 840, 760, (x, y, w, h) => {
    cielo(noche ? ['#0d1640', '#1c2b6a', '#2c3f8a'] : ['#7fd0f2', '#a7e0f6', '#cfeefa'], y, y + h * .55);
    fillOnly(rect(x, y + h * .55, w, h * .45), noche ? '#0f3c66' : '#16a3a8', { boil: 0 });
    for (let i = 0; i < 5; i++) stroke([[x + 40 + i * 170 + (t * 30 % 60), y + h * .65 + i * 22], [x + 100 + i * 170 + (t * 30 % 60), y + h * .65 + i * 22]], 5, { line: noche ? '#6fa8d8' : '#d8fbff' });
  });
  fillOnly(rect(-400, 1300, W + 800, 900), noche ? '#3a2430' : '#b8672e', { boil: 0 });
  shape(ell(540, 1640, 470, 110, 40), { fill: noche ? '#5a2440' : '#c23b3b' });
  lampara(60, 1560, 560, noche ? 0 : 1);
};

export const ESCENAS = {
  holograma: (t, u) => {
    living(t, u);
    sillon(250, 1700, 1, '#d24a2e');
    persona({ t, x: 250, y: 1700, s: 1.05, pose: 'sentada', ...ANCIANA, brazos: 'regazo', look: [.8, 0], boca: { sm: .3 } });
    emisor(560, 1690, t);
    icono('burbuja', 380, 980, t, window.T(7, 'memoria'), { dentro: 'cerebro', cola: -1 });
    sillon(840, 1700, 1, '#d24a2e', -1);
    persona({ t, x: 840, y: 1700, s: 1.1, face: -1, pose: 'sentada', ...ESPOSO, brazos: 'adelante', look: [.6, 0], boca: { sm: .6, o: Math.abs(Math.sin(window.q(t) * 9)) * .4 }, holo: '#7fe8ff' });
  },
  terraza: (t, u) => {
    cielo(['#0d1640', '#18255e', '#24357a'], -400, 1250);
    for (let i = 0; i < 40; i++) dot((i * 137) % W, (i * 251) % 1000 + 60, 3, '#fff');
    fillOnly(rect(-400, 1000, W + 800, 280), '#0f3c66', { boil: 0 });
    fillOnly(rect(-400, 1280, W + 800, 900), '#5a3420', { boil: 0 });
    for (let k = 0; k < 6; k++) stroke([[-400, 1330 + k * 70], [W + 400, 1330 + k * 70]], 5, { line: '#3a2014' });
    mesa(330, 1720, 200, 300, '#6a4026'); silla(220, 1720, 1, '#4a2a16');
    persona({ t, x: 220, y: 1720, pose: 'sentada', piel: '#d9a07c', pelo: '#888', peinado: 'calvo', barba: '#d8d8d0', top: '#8a1f33', pant: '#40444d', brazos: 'adelante', look: [1, 0], ceja: -.3, boca: { o: .25 } });
    persona({ t, x: 760, y: 1720, face: -1, ...ESPOSO, brazos: 'abajo', look: [.8, 0], holo: '#7fe8ff', ceja: .5 });
  },
};

// —— PLANOS: frase de la voz donde empieza, escena, cámara [cx, cy, zoom inicial, zoom final],
//    wipe (remolino del portal al cambiar de lugar o tiempo), tag (cabecera de terminal), musica (tension|calma|panico|tema|silencio), temblor
export const PLANOS = [
  { frase: 3, escena: 'holograma', cam: [560, 1250, 1.0, 1.12], tag: ['FUTURO CERCANO', 'TU ESPOSO ES UN HOLOGRAMA'], musica: 'tema' },
  { frase: 18, escena: 'terraza', cam: [480, 1300, 1.05, 1.2], wipe: true, tag: ['NOCHE · TERRAZA', 'EL YERNO HABLA'], musica: 'tension' },
  { frase: 22, escena: 'holograma', cam: [600, 1200, 1.15, 1.3], wipe: true, musica: 'calma' },
];
