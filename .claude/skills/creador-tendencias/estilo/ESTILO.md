# Estilo «Pantalla Ancha CGI» · v2 (07-12-2026)

Estilo propio de `creador-tendencias`. Cada frase del guion es un **plano 3D animado**: personajes humanos caricaturescos (estilo animación CGI) actúan lo que narra Alex, en su ambiente, con cámara de cine. Encima va la palabra clave, los subtítulos palabra a palabra y la tarjeta del título. Sin material de las películas ni caras de actores: todo es propio y hecho en código.

Lo hace `construir.py` a partir de `guion.json`. Motores:

- **3D:** `cgi/mundo.js`, motor propio sobre Three.js (local, `cgi/three.*.js`). Se dibuja con el protocolo de HyperFrames: `hf-seek` + `buildReady`, sin reloj ni azar libre.
- **Video:** HyperFrames (HTML a video), con piezas adaptadas del catálogo: grano, fuga de luz, letras que suben, subtítulo resaltado y palabra que golpea. Los originales quedan en `plantilla/compositions/`.
- **Velocidad:** ~20 s de proceso por segundo de video (GL por software): 25-30 min para 80 s.

## Escena por frase (`escena` en cada frase de guion.json)

```json
{"ambiente": "calle", "hora": "noche", "lluvia": true, "camara": "acercar", "temblor": false,
 "personajes": [{"tipo": "hombre", "ropa": "#5a4632", "barba": true, "pose": "caminar", "emocion": "decidido", "x": 0, "mira": 0}]}
```

- Si una frase no trae `escena`, repite la anterior con otra cámara.
- **Ambientes:** `calle` (hora noche/dia, lluvia), `casa` (hora, sofa, pared), `bosque`, `oficina`, `sotano`, `carretera` (hora, auto, sol), `nave` (sci-fi), `espacio`, `playa`, `hospital`, `ciudad` (vista aérea; usar con cámara `aerea` y sin personajes).
- **Personajes** (solo humanos):
  - `tipo`: hombre, mujer, nino, nina, anciano, anciana.
  - Aspecto: `ropa`, `pantalon`, `saco`, `corbata`, `zapatos` (colores); `piel` (color); `colorPelo` (negro, castano, rubio, rojo, gris, blanco o color); `pelo` (corto, largo, mono, rizado, calvo); `barba`, `lentes` (true); `gorra` (color).
  - `pose`: parado, caminar, correr, sentado, senalar, sorpresa, miedo, llorar, hablar, telefono, pelear, agachado, tirado, buscar, abrazar, pensar.
  - `emocion`: neutral, feliz, miedo, enojo, triste, sorpresa, decidido.
  - Lugar: `x`, `z` (metros; si faltan, se ordenan en fila), `mira` (giro en radianes: 0 a cámara, 1.57 a la derecha, 3.14 de espaldas), `desplazar: false` para caminar en el lugar.
- **Cámaras:** general, medio, primer_plano, acercar, orbitar, lateral, picado, contrapicado, aerea. `foco`: índice del personaje que sigue la cámara; si hay varios y no se da, encuadra al grupo.
- **Reglas de dirección:**
  - Cada frase muestra su acción. Emoción de la cara = emoción de la frase.
  - Misma ropa y pelo para cada personaje en todo el video.
  - Cambiar de cámara en cada frase; `primer_plano` para el giro emocional; `temblor` en los picos de tensión.
  - Máximo 3 personajes por plano.

## Cuadro (1080×1920, 30 fps)

- **3D a pantalla completa**, con viñeta y degradados negros arriba y abajo para leer el texto.
- **Kicker:** Oswald 600, 40 px, espaciado 0,32 em, color de acento, en y=300.
- **Palabra clave:** League Gothic hasta 140 px (se achica según la palabra más larga), blanca con sombra, en y=370–600. Entra con golpe: escala 1,5 → 1 y desenfoque 14 → 0 px en 0,28 s.
- **Subtítulos:** Montserrat 800, 62 px, mayúsculas, grupos de hasta 4 palabras en y=1010–1240. La palabra que suena lleva píldora de acento.
- **Tarjeta del título:** velo oscuro sobre la escena, título en League Gothic 168 px color de acento, letra por letra desde abajo; debajo «AÑO · TIPO · RESEÑA SIN SPOILERS».
- **Barra de progreso:** 8 px arriba, color de acento.
- **Zona segura de TikTok:** texto entre x=120 y 888, y entre y=288 y 1248.

## Movimiento

- Un plano 3D por frase; la cámara se mueve todo el plano (empuje, órbita, travelling).
- **Destello blanco** de 0,22 s con whoosh al cambiar de ambiente, cada 3 frases y en el título.
- **Fuga de luz** cálida en el segundo 0 y antes del título. **Grano** al 10 %.
- El cuadro 0 ya muestra el gancho y la escena.

## Paleta por obra

- `a`: oscuro dominante (niebla y cielo). `b`: segundo tono (luz). `acento`: saturado y claro (texto, barra, luces de neón, borde de luz en los personajes).
- Ejemplos: suspenso frío `#14232e / #6b7d86 / #e9b44c`; drama cálido `#2a1712 / #9c5a3c / #ffcf8a`; acción `#1a0f0f / #8a2b1f / #ff5a36`; ciencia ficción `#0b1830 / #2f6f9f / #59e1ff`; terror `#0e0a0a / #4a1c1c / #e23b3b`; comedia `#1d1630 / #7a4fbf / #ffd23f`.

## Sonido

- **Voz:** Alex (Kokoro em_alex, velocidad 1,1), −16 LUFS, pausas de 0,12 s entre frases y 0,35 s tras «…».
- **Música propia** (código, sin licencias) según el ánimo, volumen 0,45. Ánimos: suspenso 92 BPM, misterio 84, drama 76, emoción 80, acción 118, terror 70, comedia 108.
- **Efectos** (Pixabay, uso libre): whoosh en los destellos, golpe grave en el título.

## Ampliar el motor

Nuevos ambientes, poses o accesorios se agregan en `cgi/mundo.js` (`AMBIENTES`, `animar`, `persona`) y se anotan aquí.
