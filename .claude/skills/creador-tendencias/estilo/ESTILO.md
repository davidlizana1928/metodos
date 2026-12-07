# Estilo «Toon de cine» · v3 (07-12-2026)

Estilo propio de `creador-tendencias`. Cada frase del guion es un **plano de animación 2D cartoon** que muestra lo que narra Alex: los personajes de la historia, en el lugar de la historia, con los objetos clave de la trama. Encima va la palabra clave, los subtítulos palabra a palabra y la tarjeta del título (sin cambios desde v1: funcionan). Sin material de las películas ni caras de actores: todo se dibuja en código.

- **Motor:** `toon/toon.js` (SVG). Personajes de trazo grueso, ojos grandes, sombreado suave y un borde de luz del color de acento. Lugares en 4 capas con paralaje (fondo, medio, principal, primer plano) para que la cámara tenga profundidad.
- **Video:** HyperFrames (`construir.py`), dibujado con `hf-seek`, determinista.
- **Descartado:** el 3D de v2 (Three.js) no gustó; no volver a él.

## Coherencia con el relato (obligatoria)

1. **Reparto fiel a la sinopsis.** Cada personaje de la historia se define una vez en `reparto`, con edad, sexo y rasgos reales de la obra (barba, lentes, gorra, traje con placa si es policía…). Sin nombres en pantalla.
2. **Cada frase muestra su acción y su lugar.** «Comparten la cena» → comedor con mesa servida. «Una casa rodante» → la casa rodante en la calle. «Tu esposa no sale de la cama» → la esposa acostada en su cama.
3. **Mismo personaje = mismo aspecto** en todo el video (lo garantiza el reparto). Define siempre `piel=` en el reparto: una familia comparte tono y cada personaje respeta el de la obra.
4. **Lugares de la obra:** si la obra pasa en una ciudad lluviosa de noche, las escenas exteriores llevan `noche lluvia`.
5. `construir.py` revisa la coherencia antes de gastar tiempo: si la frase nombra lluvia, cena, casa rodante, policía, detective, sótano, bosque, cama, serpientes, laberintos, hospital, carretera, playa, aula, bar, reloj o tiempo, hija, hijo, esposa, padre, noche, llanto o teléfono y la escena no lo muestra, **se detiene** y dice qué falta.

## Formato compacto (ahorra tokens)

```json
"reparto": {"padre": "hombre barba colorPelo=castano ropa=#7a3a2e gorra=#3a3e46",
            "hija": "nina pelo=coletas ropa=#c43b3b"},
"escena": "calle tarde lluvia | hija:caminar:feliz@-0.3> | casa_rodante@0.8 | lateral"
```

Escena = `lugar [noche|dia|tarde] [lluvia] | rol:pose:emoción[@x][<|>], … | objeto[@x], … | cámara [temblor]`.

- Por defecto es de noche. `x` va de −1 (izquierda) a 1 (derecha). `>` o `<` = mira y camina hacia ese lado.
- Máximo 3 personajes por plano. Si una frase no trae escena, repite la anterior con otra cámara.

### Opciones

- **Lugares:** calle (barrio con casas, faroles), sala, comedor (mesa servida con pavo y velas), dormitorio, comisaria (persianas, pizarra de pistas, escritorio), interrogatorio, sotano, bosque, carretera, ciudad, hospital, nave (sci-fi), espacio, playa, aula, bar.
- **Personajes:**
  - Tipo: hombre, mujer, nino, nina, anciano, anciana.
  - Rasgos: `ropa=`, `pantalon=`, `saco=`, `corbata=`, `chaleco=`, `zapatos=`, `piel=`, `colorPelo=` (negro, castano, rubio, rojo, gris, blanco o #color), `pelo=` (corto, largo, coletas, mono, rizado, calvo), `gorra=`, `gorro=`, `barba`, `lentes`, `placa`, `casco` (sci-fi).
- **Poses:** parado, caminar, correr, sentado, senalar, sorpresa, miedo, llorar, hablar, telefono, pelear, agachado, acostado (va con el objeto cama), buscar, linterna, abrazar, pensar, gritar, flotar.
- **Emociones:** neutral, feliz, triste, miedo, enojo, sorpresa, decidido, grito.
- **Objetos:** casa_rodante, patrulla (sirena), auto, cama, mesa, laberinto (dibujos en la pared), serpientes, reloj (agujas que corren), cartel («SE BUSCA»), pizarra (fotos e hilo rojo), puerta (luz que se cuela), sombra (silueta que acecha), arbol, fogata.
- **Cámaras:** general, medio, primer_plano, acercar, orbitar, lateral, picado, contrapicado, aerea. Más `temblor` en los picos de tensión.
  - Cambiar de cámara en cada frase; `primer_plano` en el giro emocional.
  - La cámara sigue al primer personaje de la lista.

## Cuadro (1080×1920, 30 fps)

- **Animación a pantalla completa**, con viñeta y degradados negros arriba y abajo para leer el texto.
- **Kicker:** Oswald 600, 40 px, espaciado 0,32 em, acento, en y=300.
- **Palabra clave:** League Gothic hasta 140 px, blanca con sombra, en y=370–600. Entra con golpe: escala 1,5 → 1 y desenfoque 14 → 0 px en 0,28 s.
- **Subtítulos:** Montserrat 800, 62 px, mayúsculas, grupos de 4 palabras en y=1010–1240, con píldora de acento en la palabra que suena.
- **Tarjeta del título:** velo oscuro, título en League Gothic 168 px en acento, letra por letra; debajo «AÑO · TIPO · RESEÑA SIN SPOILERS».
- **Barra de progreso:** 8 px arriba. **Zona segura de TikTok:** texto entre x=120 y 888, y entre y=288 y 1248.

## Movimiento

- Un plano por frase, con la cámara en movimiento todo el plano y paralaje entre capas.
- Vida constante: respiración, parpadeo, mirada, ciclos de caminar o correr, bocas que hablan, lágrimas, lluvia, sirenas, foco que titila, agujas del reloj.
- **Destello blanco** de 0,22 s con whoosh al cambiar de lugar, cada 3 frases y en el título.
- **Fuga de luz** en el segundo 0 y antes del título. **Grano** al 10 %.

## Paleta por obra

- `a`: oscuro dominante (cielo de noche, tinte). `b`: segundo tono (casas, muebles). `acento`: saturado y claro (texto, barra, borde de luz).
- Ejemplos: suspenso frío `#14232e / #6b7d86 / #e9b44c`; drama cálido `#2a1712 / #9c5a3c / #ffcf8a`; acción `#1a0f0f / #8a2b1f / #ff5a36`; ciencia ficción `#0b1830 / #2f6f9f / #59e1ff`; terror `#0e0a0a / #4a1c1c / #e23b3b`; comedia `#1d1630 / #7a4fbf / #ffd23f`.

## Sonido

- **Voz:** Alex (Kokoro em_alex, velocidad 1,1), −16 LUFS, pausas de 0,12 s entre frases y 0,35 s tras «…».
- **Música propia** (código) según el ánimo, volumen 0,45. Ánimos: suspenso 92 BPM, misterio 84, drama 76, emoción 80, acción 118, terror 70, comedia 108.
- **Efectos** (Pixabay, uso libre): whoosh en los destellos, golpe grave en el título.

## Ampliar el motor

Si una obra necesita un lugar u objeto que no existe, se agrega en `toon/toon.js` (`LUG`, `PROPS`), se suma a las listas de `construir.py` (y a `REGLAS` si tiene palabra clave) y se anota aquí.
