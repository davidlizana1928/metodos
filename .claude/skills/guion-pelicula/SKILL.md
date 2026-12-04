---
name: "guion-pelicula"
description: "Escribe el guion de un video de TikTok sobre una película: ficha y sinopsis, guion de voz (voz Alex, ritmo según el género), guion visual en .txt y publicación (descripción, 5 hashtags, comentario fijado). Deja todo listo para la skill video-pelicula. Usar al pedir «guion de [título]», «reseña de [título]» o «reseña y video de [título]»."
---

# Guion película

Produce el guion de un video para una cuenta personal de TikTok dedicada al cine. Deja los archivos en `videos tiktok/instrucciones/<AAAA-MM-DD-titulo>/` y entrega el turno a `video-pelicula`. Las cifras y el estilo visual viven en `videos tiktok/ESTILO.md`; aquí solo lo propio del guion.

## 1. Elegir y fichar

- **Recomendar o elegir:** IMDb y Rotten Tomatoes sirven para ver notas y encontrar películas bien calificadas. Máximo 6 búsquedas web.
- **Ficha:** título en Chile (el de la plataforma o del estreno en Chile; si no hay, el original), título original, año, género, duración y plataforma en Chile si aparece.
- **Sinopsis:** 3 o 4 líneas con palabras propias. Basta una fuente confiable por dato; no inventar lo que no aparece.

## 2. Reglas de contenido

1. Nunca nombrar personas reales famosas (actores, directores, figuras públicas). Si la película es una biografía de una de ellas, avisar antes de escribir.
2. Los nombres de personajes de ficción solo van en la descripción y los hashtags, nunca en la voz ni en pantalla. **Incluye a los personajes icónicos** (superhéroes, sagas, personajes que dan nombre a la película): ni su nombre ni su alias en voz o pantalla; se describen (§3).
3. Ni tráileres, ni música, ni logos de la película. **Imágenes fijas** (fotogramas y póster) solo las que entrega el usuario cuando el guion las pide (§4 b).
4. Imágenes dibujadas: solo personas adultas, sin caras reales ni parecidos con actores, sin armas apuntando a personas. **Personaje icónico:** figura original de su arquetipo (justiciero nocturno, héroe enmascarado), con vestuario propio y los colores de la paleta; sin emblema, logotipo, diseño o patrón del traje, forma de máscara ni combinación de colores del personaje. **Prueba:** sin voz ni texto, el dibujo no se reconoce como ese personaje.
5. Sin edades menores de 18 años ni menores ligados a muerte o violencia. Si la historia no se entiende sin decirlo, avisar.
6. Sin spoilers: nada posterior a la mitad de la historia, ni el final, ni el giro principal.
7. Nunca pedir interacción a cambio de algo («like si…», «comenta y te mando…»). Solo preguntas abiertas y reales.
8. Español latinoamericano neutro, sin modismos.
9. Temas sensibles (suicidio, violencia sexual, abuso, TCA): presentarlos como tragedia, sin métodos ni lugares, solo consecuencias en imagen; la pregunta final apunta a otra decisión; la descripción incluye «Si estás pasando por un momento difícil, en Chile puedes llamar gratis al *4141, las 24 horas.»

## 3. Guion de voz

- **Voz Alex** (`em_alex`), ~3,0 palabras por segundo con pausas → **215 a 280 palabras** para 70-90 s.
- **Ritmo según el género** (ESTILO §5): acción y suspenso, un cambio visual cada 1,5-2 s; ciencia ficción, 2-2,5 s; drama, 2,5-3 s; terror, lento hasta el susto. El ritmo marca el largo de las frases: más cortas en acción, más respiradas en drama.
- **Estructura fija** (firma): «Imagina que…» (la promesa completa en las primeras 10 palabras) → mundo normal → «Pero un día…» → «Y lo peor es que…» → «Lo que no sabes es que…» → transformación → «Y justo cuando…» (corte en suspenso) → «Se trata de [Título en Chile]…» → «Si fueras tú, ¿… o …?».
- **Personaje icónico en el gancho:** prohibido «Imagina que eres [nombre]». Se usa «Imagina que eres [descripción breve]»: quién es y qué lo hace único, en 10 palabras o menos. Ej.: «Imagina que eres un millonario que de noche caza criminales…», «Imagina que eres un estudiante al que una araña le dio poderes…». En el resto del guion, esa descripción (o una parte) reemplaza al nombre.
- **Hilo que retiene** (ESTILO §6.1 y §6.2): segunda persona y presente; un hecho por frase (≤12 palabras); cada frase nace de la anterior; siempre una pregunta abierta; una escalada cada 10-15 s; el detalle del inicio vuelve en el clímax; reglas del mundo explicadas antes de usarlas; personajes por su rol («tu hija», «el gobierno»), nunca por su nombre.
- **Voz continua:** pausas «…» solo donde cambia la historia (máx. 8).
- Revisar antes de entregar: conteo de palabras y duración estimada (palabras ÷ 3,0); prueba de claridad (quién soy, qué quiero, qué me lo impide, qué debo decidir); ningún nombre de personaje ni de actor en el guion de voz; stop-slop.

## 4. Guion visual (`guion-visual.txt`)

Texto plano, sin formato:

```
GUION VISUAL
[Título en Chile] ([año]) / Duración aprox. m:ss / Género / N escenas

PALETA: acento #hex, oscuro #hex, claro #hex (según tono y género) · PORTAL: 3 colores que nada más usa
RITMO: un cambio visual cada X s
ESTILO: Sci-Fi Sitcom Toon (videos tiktok/ESTILO.md §0)

PERSONAJES (ficha de continuidad)
- [Rol]: silueta, piel, peinado, ropa (colores hex) y una idea de vestuario propia. Sin parecido con actores ni con personajes de series, películas o cómics.

ELEMENTOS RECURRENTES
- [Personaje, objeto o lugar que se repite]: forma, colores, tamaño y escenas donde aparece. Idéntico cada vez.

VOZ: "[frase exacta]"
ESCENA n | m:ss-m:ss | [nombre]
a) ... b) ... (un cambio por cada intervalo de RITMO)
ESCALA: tamaños relativos (persona 1,75 m, puerta 2 m, mesa 0,75 m…)
FICHA: TÍTULO / 2 a 6 palabras (solo si aporta un dato; máx. una cada 10 s)
ETIQUETA: [persona u objeto] → ROL / detalle (al presentarlo; nunca su nombre)
CABECERA: LUGAR · TIEMPO (solo al cambiar de lugar o saltar en el tiempo)
FOCO: sí (en escaladas y en el corte en suspenso)
LUGAR: paleta de 3-5 colores, distinta del lugar anterior
CORTE: duro o portal (remolino al cambiar de lugar o tiempo)
MÚSICA: tema | tension | calma | panico | silencio (silencio en la revelación)
VIDA: 2 elementos que no paran (pantalla viva, flujo, luces, contador, barra, reloj; «?» sobre los secundarios que conversan)
CLAVE: la palabra que sale como remate grande en las letras de arriba (una cada 6-10 s; nunca un nombre)
IMAGEN: 01.jpg | qué muestra | frase de la voz (solo si el usuario la entregó; si no, «(opcional)»)
REACCIÓN: primer plano de reacción después de cada imagen absurda
TRANSICIÓN: a través de un objeto, una ventana o una pantalla
```

- **Un guion para los dos motores:** el toon es el predeterminado. Si `video-pelicula` pasa al respaldo (2D con volumen), usa este mismo guion e ignora los campos propios del toon (PORTAL, MÚSICA, CORTE, REACCIÓN, VIDA, CLAVE, IMAGEN).
- **Personaje icónico:** su línea en PERSONAJES describe la figura original (arquetipo, vestuario propio, colores) y cumple la prueba de §2, regla 4.
- **Protagonista ancla:** el «tú» va al centro del cuadro en la mayoría de las escenas, siempre igual; el mundo cambia a su alrededor.
- **Un solo texto a la vez** por escena: banner, ficha, etiqueta o cabecera.
- **Identidad del canal:** la escena 1 es la sala de cine con el Espectador de espaldas mirando la pantalla, que ya muestra la historia; la última vuelve a la sala con la tarjeta del título. **El Espectador aparece solo en la sala** (inicio y final).
- **Coherencia (ESTILO §0, ref07):** de 3 a 4 lugares en todo el video, cada uno usado al menos 2 veces; cuando la historia cambia, el mismo lugar cambia de luz o de color.
- Escenas que se puedan dibujar en el estilo Sci-Fi Sitcom Toon (línea gruesa, colores planos): interiores, exteriores, calles, personas en vista 3/4 de pie, sentadas o arrodilladas, objetos simples, criaturas raras. Evitar multitudes, vehículos complejos y texto dentro de la imagen.
- Nada del desenlace en la imagen.

## 4 b. Imágenes de la película (pedirlas cuando hagan falta)

- **Cuándo:** cuando un dato se entiende mejor visto que dibujado: el objeto o lugar que define la premisa, el protagonista en su mundo, la escena del detonante. De 2 a 4 por video; ninguna posterior a la mitad de la historia.
- **Cómo pedirlas** (si el usuario está en la conversación): antes de entregar, una lista numerada con qué escena mostrar, en qué parte de la película aparece y en qué frase de la voz va. Pedirle que las adjunte (el póster es opcional) y esperar su respuesta antes de seguir con `video-pelicula`.
- **Condiciones:** sin menores de edad, sin desnudos ni violencia gráfica. Lo que se ve no puede adelantar el final ni el giro.
- **Dónde quedan:** `instrucciones/<carpeta>/imagenes/01.jpg`, `02.jpg`…, y el póster como `poster.jpg`.
- **Sin respuesta o en una tarea programada:** seguir sin imágenes. El guion visual marca esas líneas como «(opcional)» y el video va solo con toon.

## 5. Publicación (`publicacion.txt`)

- **Descripción breve:** «[Título en Chile] ([año]) | [premisa en una línea] | reseña sin spoilers».
- **5 hashtags virales:** #[TítuloSinEspacios] + 4 de alto alcance en cine y en el género (ej.: #peliculas #recomendaciones #cine #[genero]); la plataforma si está confirmada.
- **Comentario fijado:** una pregunta abierta y real.

## Entrega

Guardar `ficha.txt`, `guion-voz.txt` (una frase por línea, solo lo que se lee), `guion-visual.txt`, `publicacion.txt` y, si llegaron, `imagenes/`. En el chat: ficha breve, guion de voz, conteo y, si hacen falta, la lista de imágenes que se piden (§4 b). Después seguir con `video-pelicula` (paso 3, `nuevo.py`).