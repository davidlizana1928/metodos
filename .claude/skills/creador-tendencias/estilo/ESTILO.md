# Estilo «Pantalla Ancha» · v1 (07-12-2026)

Estilo propio de `creador-tendencias`. Inspirado en la gramática de ref10 («The best 10/10 movies ever»): franja de cine al centro sobre negro, el título integrado en la escena, cortes al ritmo de la música, color de cine y simpleza. Sin material de las películas: todo es tipografía, luz y sonido propios.

Lo hace `construir.py` a partir de `guion.json`. Motor: HyperFrames (HTML a video), con piezas del catálogo de HyperFrames adaptadas: grano (`grain-overlay`), destello de luz (`organic-light-leak-overlay`), letras que suben (`bottom-up-letters`), subtítulo resaltado (`caption-highlight`) y palabra que golpea (`caption-kinetic-slam`). Las piezas originales quedan en `plantilla/compositions/` como referencia.

## Cuadro (1080×1920, 30 fps)

- **Fondo:** negro #050505.
- **Franja de cine 2,39:1:** 1080×452 px, de y=734 a y=1186. Filetes de 2 px en el color de acento (50 %) arriba y abajo.
- **Kicker:** Oswald 600, 40 px, espaciado 0,32 em, color de acento, en y=330.
- **Subtítulos:** Montserrat 800, 62 px, mayúsculas, blanco, grupos de hasta 4 palabras entre y=470 y y=700. La palabra que suena se marca con una píldora del color de acento.
- **Palabra clave:** League Gothic, hasta 150 px (se achica según la palabra más larga), blanca, centrada en x=120–780 dentro de la franja. Entra con golpe: escala 1,5 → 1 y desenfoque 14 → 0 px en 0,28 s.
- **Tarjeta del título:** título de la obra en League Gothic 168 px, color de acento, letra por letra desde abajo (0,035 s entre letras); debajo, «AÑO · TIPO · RESEÑA SIN SPOILERS» en Oswald 28 px.
- **Barra de progreso:** 6 px, color de acento, bajo la franja, se llena en toda la duración.
- **Zona segura de TikTok:** todo texto entre x=120 y 888 (780 bajo y=840) y entre y=288 y 1248. Debajo de la franja no va texto: ahí dibuja la app.

## Movimiento

- **Un plano por frase.** Fondo de dos luces radiales con los colores `a` y `b` de la paleta, en posiciones distintas en cada plano; empuje lento de escala 1,14 → 1 durante la frase.
- **Raya anamórfica** que cruza la franja en cada plano.
- **Destello blanco** de 0,22 s en la franja cada 3 frases y en el título, con whoosh.
- **Fuga de luz** cálida en el segundo 0 y justo antes del título.
- **Grano** al 13 %, se mueve cada 2 cuadros.
- **El cuadro 0 ya muestra el gancho** (kicker, subtítulo y palabra clave), sin entrada desde negro.

## Paleta por obra

- `a`: oscuro de fondo (luminancia baja), el color dominante de la obra.
- `b`: segundo tono, más claro, para la luz.
- `acento`: saturado y claro, para subtítulos, título y barra. Debe contrastar sobre negro.
- Ejemplos: suspenso frío `#14232e / #6b7d86 / #e9b44c`; drama cálido `#2a1712 / #9c5a3c / #ffcf8a`; acción `#1a0f0f / #8a2b1f / #ff5a36`; ciencia ficción `#0b1830 / #2f6f9f / #59e1ff`; terror `#0e0a0a / #4a1c1c / #e23b3b`; comedia `#1d1630 / #7a4fbf / #ffd23f`.

## Sonido

- **Voz:** Alex (Kokoro em_alex, velocidad 1,1), normalizada a −16 LUFS, pausas de 0,12 s entre frases y 0,35 s tras «…».
- **Música propia** (generada en código, sin licencias): acordes según el ánimo, pulso grave en cada tiempo, aire en contratiempo, subida de 2,5 s antes del título y fundido final. Volumen 0,45 bajo la voz.
  - Ánimos: suspenso 92 BPM, misterio 84, drama 76, emoción 80, acción 118, terror 70, comedia 108.
- **Efectos** (Pixabay, uso libre): whoosh cinematográfico en los destellos, golpe grave en el título.

## Mejora opcional: imágenes

La franja puede llevar fotos de cine generadas o de banco en vez de luces, sin caras de actores reales. Hoy no se usa porque ElevenLabs está en plan gratis (unos 818 créditos por imagen y 10.000 al mes) y HeyGen pide iniciar sesión. Si el usuario conecta una fuente, se agrega como capa bajo la palabra clave.
