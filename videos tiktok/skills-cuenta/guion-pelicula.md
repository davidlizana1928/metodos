---
name: "guion-pelicula"
description: "Escribe el guion de un video de TikTok sobre una película: ficha y sinopsis, guion de voz (voz Alex, ritmo según el género), guion visual en .txt y publicación (descripción, 5 hashtags, comentario fijado). Deja todo listo para la skill video-pelicula. Usar al pedir «guion de [título]», «reseña de [título]» o «reseña y video de [título]»."
---

# Guion película

> **Versión para la cuenta** (generada desde el repositorio `davidlizana1928/metodos` con `videos tiktok/skills-cuenta/construir.py`). Las reglas de ESTILO que usa el guion van en el anexo al final de este archivo; si el repositorio está presente, manda `videos tiktok/ESTILO.md`.

Produce el guion de un video para una cuenta personal de TikTok dedicada al cine. Deja los archivos en `videos tiktok/instrucciones/<AAAA-MM-DD-titulo>/` y entrega el turno a `video-pelicula`. Las cifras y el estilo visual viven en `videos tiktok/ESTILO.md`; aquí solo lo propio del guion.

## 1. Elegir y fichar

- **Recomendar o elegir:** IMDb y Rotten Tomatoes sirven para ver notas y encontrar películas bien calificadas. Máximo 6 búsquedas web.
- **Ficha:** título en Chile (el de la plataforma o del estreno en Chile; si no hay, el original), título original, año, género, duración y plataforma en Chile si aparece.
- **Sinopsis:** 3 o 4 líneas con palabras propias. Basta una fuente confiable por dato; no inventar lo que no aparece.

## 2. Reglas de contenido

1. Nunca nombrar personas reales famosas (actores, directores, figuras públicas). Si la película es una biografía de una de ellas, avisar antes de escribir.
2. Los nombres de personajes de ficción solo van en la descripción y los hashtags, nunca en la voz ni en pantalla. **Incluye a los personajes icónicos** (superhéroes, sagas, personajes que dan nombre a la película): ni su nombre ni su alias en voz o pantalla; se describen (§3).
3. Ningún material de la película: escenas, fotogramas, tráileres, pósters, música ni logos, aunque los entregue el usuario (derechos de autor; decisión del usuario, 04-12-2026). Todo se dibuja.
4. Imágenes: solo personas adultas, sin caras reales ni parecidos con actores, sin armas apuntando a personas. **Personaje icónico:** figura original de su arquetipo (justiciero nocturno, héroe enmascarado), con vestuario propio y los colores de la paleta; sin emblema, logotipo, diseño o patrón del traje, forma de máscara ni combinación de colores del personaje. **Prueba:** sin voz ni texto, el dibujo no se reconoce como ese personaje.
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
- **Formato ref08 (el de más vistas):** cada frase se puede dibujar tal cual (una imagen literal: «cada día hay más sillas», no «la situación empeora»). **30 a 35 frases** para 85-90 s (una cada ~2,5 s) y cada una con una palabra que carga la idea (cifra, regla, giro o incógnita), que va a CLAVE.
- Revisar antes de entregar: conteo de palabras y duración estimada (palabras ÷ 3,0); prueba de claridad (quién soy, qué quiero, qué me lo impide, qué debo decidir); ningún nombre de personaje ni de actor en el guion de voz; stop-slop.

## 4. Guion visual (`guion-visual.txt`)

Texto plano, sin formato:

```
GUION VISUAL
[Título en Chile] ([año]) / Duración aprox. m:ss / Género / N escenas

PALETA: acento #hex, oscuro #hex, claro #hex (según tono y género) · PORTAL: caramelo (#ffc46b, #e07a3c, #fff0cf) salvo que la película pida otro
RITMO: un cambio visual cada X s
ESTILO: Sci-Fi Sitcom Toon (videos tiktok/ESTILO.md §0)

PERSONAJES (ficha de continuidad)
- [Rol]: silueta, piel, peinado, ropa (colores hex) y una idea de vestuario propia. Sin parecido con actores ni con personajes de series, películas o cómics.

ELEMENTOS RECURRENTES
- [Personaje, objeto o lugar que se repite]: forma, colores, tamaño y escenas donde aparece. Idéntico cada vez.

VOZ: "[frase exacta]"   ← un bloque por frase (ref08): cada frase tiene su imagen
ESCENA n | m:ss-m:ss | [nombre]
IMAGEN: lo que dice la frase, dibujado literal (o DETALLE: manos, objeto o pantalla en primer plano, cada 4-5 frases)
ÍCONO: calendario N | burbuja con [cerebro, ?, …] | cerebro | ? | ! | flecha arriba/abajo | corazón | bombilla | candado | billete | tv → en la palabra «…» (solo si la frase trae un dato; si no, «ninguno»)
ESCALA: tamaños relativos (persona 1,75 m, puerta 2 m, mesa 0,75 m…)
FICHA: TÍTULO / 2 a 6 palabras (solo si aporta un dato; máx. una cada 10 s)
ETIQUETA: [persona u objeto] → ROL / detalle (al presentarlo; nunca su nombre)
CABECERA: LUGAR · TIEMPO (solo al cambiar de lugar o saltar en el tiempo)
FOCO: sí (en escaladas y en el corte en suspenso)
LUGAR: paleta de 3-5 colores, distinta del lugar anterior
CORTE: duro o portal (remolino al cambiar de lugar o tiempo)
MÚSICA: tema | tension | calma | panico | silencio (silencio en la revelación)
VIDA: elementos que se mueven sin parar, solo si salen de lo que dice la voz o del ambiente de la escena (p. ej., monitor en un hospital, luces en una ciudad de noche, contador si la voz da una cifra que crece, «?» si los secundarios conversan sobre una duda); si nada lo justifica, «ninguno»
CLAVE: la palabra que sale como remate grande, cursiva y en color, en las letras de arriba (una por frase; nunca un nombre)
REACCIÓN: primer plano de reacción después de cada imagen absurda
TRANSICIÓN: a través de un objeto, una ventana o una pantalla
```

- **Un guion para los dos motores:** el toon es el predeterminado. Si `video-pelicula` pasa al respaldo (2D con volumen), usa este mismo guion e ignora los campos propios del toon (PORTAL, MÚSICA, CORTE, REACCIÓN, VIDA, CLAVE).
- **Personaje icónico:** su línea en PERSONAJES describe la figura original (arquetipo, vestuario propio, colores) y cumple la prueba de §2, regla 4.
- **Protagonista ancla:** el «tú» va al centro del cuadro en la mayoría de las escenas, siempre igual; el mundo cambia a su alrededor. En el gancho se asoma desde abajo en la pantalla del cine y mira a la sala (ref08); su ficha en PERSONAJES va primero, marcada «PROTA».
- **Etiquetas con rol (ref08):** «TU PADRE · el científico», «FERRY · 2 AÑOS DESPUÉS», «LA MÁQUINA». Cada lugar con un fondo plano de color distinto.
- **Un solo texto a la vez** por escena: banner, ficha, etiqueta o cabecera.
- **Identidad del canal:** la escena 1 es la sala de cine con el Espectador de espaldas mirando la pantalla, que ya muestra la historia; la última vuelve a la sala con la tarjeta del título. **El Espectador aparece solo en la sala** (inicio y final).
- **Coherencia con el guion (ESTILO §0, ref07):** cada lugar, objeto y movimiento sigue al guion: lo que cuenta la voz, el ambiente de la escena y el contexto de la historia (época, lugar, tono); nada decorativo. De 3 a 4 lugares en todo el video, cada uno usado al menos 2 veces; cuando la historia cambia, el mismo lugar cambia de luz o de color.
- Escenas que se puedan dibujar en el estilo Sci-Fi Sitcom Toon (línea gruesa, colores planos): interiores, exteriores, calles, personas en vista 3/4 de pie, sentadas o arrodilladas, objetos simples, criaturas raras. Evitar multitudes, vehículos complejos y texto dentro de la imagen.
- Nada del desenlace en la imagen.

## 5. Publicación (`publicacion.txt`)

- **Descripción breve:** «[Título en Chile] ([año]) | [premisa en una línea] | reseña sin spoilers».
- **5 hashtags virales:** #[TítuloSinEspacios] + 4 de alto alcance en cine y en el género (ej.: #peliculas #recomendaciones #cine #[genero]); la plataforma si está confirmada.
- **Comentario fijado:** una pregunta abierta y real.

## Entrega

Guardar `ficha.txt`, `guion-voz.txt` (una frase por línea, solo lo que se lee), `guion-visual.txt` y `publicacion.txt`. En el chat: ficha breve, guion de voz y conteo. Después seguir con `video-pelicula` (paso 3, `nuevo.py`).

---

# Anexo: ESTILO (extracto de la versión 2.5)

> Solo lo que usa el guion: §0 sin los detalles técnicos del motor, firma, duración, ritmo y narración. Si el repositorio está presente, manda `videos tiktok/ESTILO.md`.

## 0. Estilo vigente: Sci-Fi Sitcom Toon (lemo-opuscar) · desde el 30-11-2026

Manda sobre las secciones visuales de abajo (§2-§5 y §7 son del 2D con volumen de HyperFrames, hoy motor de respaldo: solo entra si el toon falla). Siguen vigentes: la firma (§1), la duración (§1.1), la narración (§6, §6.1, §6.1 b, §6.2), la coherencia (§7.1 b), el protagonista ancla (§7.1 c), el ritmo según el género y el registro de errores.

- **Firma (igual que antes, redibujada):** sala de cine con el Espectador de espaldas y la historia ya en la pantalla → la cámara entra a la pantalla → historia → la cámara sale a la sala → tarjeta del título en «Se trata de» → pregunta final. El Espectador solo aparece en la sala.
- **Formato ref08 (07-12-2026, el que más vistas dio en TikTok; manda en caso de duda):**
  - **Una imagen literal por frase:** lo que dice la voz se ve tal cual en ese plano («cada día hay más sillas» → sillas que se multiplican). 30 a 35 planos en 85-90 s, un corte cada ~2,5 s, siempre al empezar una frase.
  - **Un ícono por dato:** si la frase trae un día, una idea, una duda, un latido o algo que sube o cae, un ícono (`plantilla/iconos.js`: calendario con número, burbuja con un dibujo, cerebro, «?» con rayos, «!», flecha, corazón, bombilla, candado, billete, televisor) entra con un pop en la palabra exacta (`T(frase, 'palabra')`).
  - **Una palabra clave por frase** (`CLAVES`): sale como remate grande, cursiva y en color.
  - **Planos de detalle:** manos, objetos o una pantalla en primer plano (zoom 2 a 3 de la cámara) cada 4 o 5 planos.
  - **Gancho:** el protagonista (`PROTA` de `pelicula.js`) se asoma desde el borde de abajo de la pantalla del cine y mira a la sala; lo hace `motor.js`.
  - **Etiquetas de terminal con rol:** «TU PADRE · el científico», «FERRY · 2 AÑOS DESPUÉS», «LA MÁQUINA».
  - **Un fondo plano de color distinto por lugar;** remolino del portal en caramelo (`#ffc46b`, `#e07a3c`, `#fff0cf`) salvo que el guion pida otro.
  - **Cierre:** en «Se trata de» la pantalla del cine se vuelve un televisor con estática y el título entra dentro; la pregunta final se escribe arriba, sobre el televisor.
- **Cambios de escena (ref06):** el plano cambia cuando cambia la idea.
  - Cada plano empieza en una frase (`frase` en `PLANOS`), **un plano por frase (ref08)**; una frase de menos de 1,2 s puede compartir plano. `revisar.py` avisa de las frases sin plano propio.
  - Cada corte cambia algo que se lee al instante: el lugar, la escala (persona → multitud → detalle) o una sola variable con el mismo encuadre.
  - **Ráfaga de repetición:** una rutina que se repite se muestra con 3 planos de 0,5 a 0,7 s, mismo encuadre y una variable que cambia (en ref06, la misma puerta con la etiqueta de otro día).
  - Un plano de más de 6 s lleva un apoyo gráfico nuevo dentro cada 3 s. Las transiciones siguen siendo corte duro o portal.
- **Apoyo gráfico de la narración (ref06):** cada dato clave de la voz tiene un elemento gráfico dibujado dentro de la escena, en el estilo toon (línea gruesa, colores planos), que entra con un pop a 12 fps en la palabra exacta.
  - Uno nuevo cada 3 a 6 s (ref08: casi uno por frase); máximo 2 a la vez; dentro, solo una cifra, un signo o un ícono, nunca un nombre. Listos en `plantilla/iconos.js` (`icono(tipo, x, y, t, T(frase, 'palabra'), opciones)`).
  - Repertorio: insignia con la cifra junto al sujeto (número); «?» sobre lo desconocido y silueta negra para quien no se revela (incógnita); globo con un ícono simple (lo que alguien hace o piensa); reloj o calendario (tiempo); flecha arriba o abajo (sube o cae); foto o marco en la pared (alguien ausente o sospechoso); billete (dinero); grieta o rejas sobre una foto (lo que le pasa a alguien, sin pasar la mitad de la historia); etiqueta de rol sobre la cabeza (quién es quién).
- **Coherencia con el guion (ref07, precisión del usuario 04-12-2026):** todo lo que se ve sigue al guion: lo que cuenta la voz, el ambiente de la escena y el contexto de la historia (época, lugar, tono). Nada decorativo que el guion no justifique.
  - De 3 a 4 lugares en todo el video, cada uno usado al menos 2 veces (ref07: laboratorio, sala médica, ciudad y mansión; el laboratorio vuelve 4 veces). Cuando la historia cambia, el mismo lugar cambia de luz o de color (ref07: el laboratorio gris pasa a verde tras el descubrimiento) en vez de inventar un lugar nuevo.
  - Los mismos personajes, objetos y letras de principio a fin.
- **Vida de fondo (ref07), solo si es coherente con el guion:** un elemento que se mueve sin parar entra únicamente cuando sale de lo que dice la voz o del ambiente de esa escena; si no tiene relación con el guion, no va. Cuando entra, nunca se congela (en ref07 ningún cuadro queda quieto más de 0,4 s).
  - Ejemplos coherentes: monitor de signos vitales en un hospital; flujo por las mangueras de una máquina que la voz describe; luces de ventanas en una ciudad de noche; contador cuando la voz da una cifra que crece; barra cuando algo se pierde («pierden el miedo»); reloj cuando el tiempo apremia; «?» sobre secundarios que conversan cuando la voz plantea una duda.
  - No coherente: una pantalla en un castillo medieval, un contador sin cifra en la voz, «?» sobre personas que no conversan.
  - Están listos en `plantilla/vida.js`: `monitor` (tipos `onda`, `barras`, `lineas`, `signo`), `flujo`, `dudas`, `contador`, `barra`, `reloj`, `luces`. Mismo trazo toon; nada brilla con el color del portal.
- **Sin imágenes de la película (decisión del usuario, 04-12-2026):** ni fotogramas, ni póster, ni escenas, ni tráileres, ni logos, aunque los entregue el usuario. Son obras con derechos de autor del estudio, así que se eliminó su uso de raíz (motor, plantilla y skills). Todo se dibuja en toon.
- **Música y efectos:** música sintetizada por tramo (`musica.py`: intro, tema, tensión, calma, pánico, silencio, final; theremín, bajo analógico, arpegio, batería retro) bajo la voz (−7 dB) y efectos sintetizados (portal, whoosh, golpe del título). Master a −14 LUFS. El silencio también es una pista: se usa en la revelación.
- **Paleta:** una paleta de 3 a 5 colores por lugar, muy distinta del lugar anterior en tono y valor; la línea y el blanco de los ojos nunca cambian. El color del portal es solo del portal (nada más brilla con él). La paleta de la película (acento, oscuro, claro) va en `PALETA` de `pelicula.js`.
- **Transiciones:** corte duro o remolino del portal (al cambiar de lugar o saltar en el tiempo). Sin fundidos.
- **Gramática de cámara:** plano medio de dos, corte duro a primer plano en una interrupción, inserto de objeto para el detalle absurdo, primer plano de reacción después de cada imagen absurda, temblor corto en la palabra clave, empuje muy lento en el silencio.
- **Personajes:** siluetas que se leen en negro; cada protagonista con una idea de vestuario propia; nunca copiar personajes, colores ni objetos de series existentes (ni el portal de ninguna).
- **Personaje icónico** (superhéroes, sagas): nunca su nombre ni su alias en voz ni en pantalla; el gancho lo describe («Imagina que eres un millonario que de noche caza criminales…»). En imagen, figura original de su arquetipo, sin emblema, logotipo, diseño de traje, máscara ni colores del personaje: sin voz ni texto, no se reconoce.


Archivo vivo. Cada referencia nueva y cada corrección aprobada lo actualiza. Manda sobre cualquier valor por defecto de HyperFrames o Remotion.

## 1. Firma (aprobada · no cambia sin tu aprobación)

- **Apertura:** «Imagina que…» desde el segundo 0, texto en pantalla ya visible en el primer fotograma.
- **Cierre:** «Se trata de [Título en Chile]…» + tarjeta del título + pregunta espejo «Si fueras tú, ¿…?».
- **Última imagen:** siempre la sala de cine con el Espectador mirando la pantalla, como al inicio. En la pantalla queda la última escena de la historia (sin el Espectador dentro).
- **Personaje:** el Espectador (hombre adulto, chaqueta mostaza con capucha, siempre de espaldas o de perfil).
- **Escenario ancla:** sala de cine vacía, butacas carmesí, proyector arriba a la izquierda.

## 1.1 Duración

- **Mínimo absoluto: 61 s.** Objetivo: **70 a 90 s**.
- Con la voz Alex (≈3,1 palabras por segundo, pausas incluidas): guion de **215 a 280 palabras**.

## 5. Ritmo y movimiento

- Cambio visual cada 2 a 3 s, en el tiempo fuerte de la música.
- Fondo con avance lento continuo (zoom 1,00 → 1,06 por escena).
- Acentos en contratiempos: micro-zoom de 2 a 3 % o sacudida leve.
- **Ritmo según el género (ref04):** cambio visual cada **1,5 a 2 s** en acción y suspenso, **2 a 2,5 s** en ciencia ficción y aventura, **2,5 a 3 s** en drama y romance; en terror, lento hasta el susto y rápido después. Se fija una vez por video según la ficha.
- **Nada queda quieto más de 3 s**, tampoco el cierre: la sala final sigue con un avance lento, polvo en el haz del proyector o luz de la pantalla que cambia.
- **Dinamismo obligatorio:** el video nunca se siente detenido. En cada escena se mueven al menos 2 cosas a la vez (cámara y algo del lugar).
- Entre lugares se prefiere el **movimiento de cámara continuo** (paneo, entrada por una ventana o pantalla) al corte duro. Referencia: ref01 tuvo 8 cortes duros en 74 s.

## 6. Narración, voz y personalidad del texto

- **Estructura aprobada (ref01):** «Imagina que…» → mundo normal → detonante → escaladas → corte en suspenso → «Se trata de…» → pregunta espejo.
- **Tono explicativo y narrativo:** la voz cuenta la historia como si el espectador la viviera, y explica las reglas del mundo antes de usarlas.
- **Sin nombres hasta el final:** ni personajes, ni actores, ni el título. El primer nombre que aparece en voz o pantalla es el título, en «Se trata de…». Incluye a los personajes icónicos: se describen por quiénes son y lo que los hace únicos (§0).
- Segunda persona, presente, frases cortas. Español latinoamericano neutro.
- **Voz: Alex (aprobada)** (Kokoro `em_alex`, español), generada por Claude con `motor/voz.py`, velocidad 1,1. Solo voz generada; la voz del usuario entra únicamente si él lo indica.
- Todo texto pasa por **stop-slop**: sin muletillas, sin «no es X, es Y», sin rayas, sin frases de póster.

### 6.1 Cómo explicar (ref02)

La estructura de §1 y §6 no cambia. Dentro de ella, la historia se explica así:

1. **El gancho trae la paradoja o el resultado**, dentro de «Imagina que…». Ejemplo: «Imagina que pasas diez años intentando entrar a una ciudad… y al final te abren la puerta desde adentro.»
2. **Después se retrocede y se explica el porqué**, en cadena: hecho → causa → consecuencia.
3. **Un hecho por frase**, de 12 palabras o menos.
4. **Los giros llegan con «pero»**; las escaladas, con «y lo peor es que…» (§6).
5. **Números concretos** cuando la historia los tiene (años, días, personas), siempre con 2 fuentes.
6. **Cada frase tiene su imagen literal:** lo que la voz nombra, la pantalla lo muestra en ese momento. Si una frase no se puede dibujar, se reescribe.
7. **Cambiar de escala para explicar:** personaje → mapa o vista desde arriba → plano general → detalle. El mapa explica dónde y cómo; el detalle, por qué importa.

### 6.1 b Gancho y voz (ref04)

- **Gancho:** en las primeras 10 palabras de «Imagina que…» va la promesa completa del video: la situación más extrema de la película, dicha en concreto. El primer fotograma ya la muestra (texto del gancho + imagen literal).
- **Voz continua:** sin silencios de más de 0,4 s salvo el segundo final; las pausas «…» se usan solo donde cambia la historia.

### 6.2 Hilo narrativo que retiene (ref03)

El gancho atrapa en 3 s; el hilo retiene hasta el final.
1. **Una sola línea causal:** cada frase nace de la anterior («por eso», «pero», «entonces», «y lo peor es que…»). Nada de hechos sueltos en lista.
2. **Siempre una pregunta abierta:** cada bloque deja algo sin resolver que el siguiente responde, y abre otra. La última queda abierta en «Si fueras tú, ¿…?».
3. **Escalada cada 10 a 15 s:** algo empeora o se revela.
4. **Lo que se presenta, vuelve:** el objeto o detalle mostrado al inicio reaparece en el clímax (ej.: el marco boca abajo en Marjorie Prime).
5. **Prueba de la frase:** si se quita una frase y la historia no pierde nada, sobra.
6. **Reglas del mundo en ráfaga (ref06):** el mundo normal se arma con 4 a 8 reglas concretas (qué está prohibido, qué pasa si se rompe, cómo se esconde el protagonista), una por frase y cada una con su imagen. Ocupa hasta un tercio del guion (ref06: 8 reglas entre el segundo 9 y el 40, de 104).
7. **El detonante repite el gancho (ref06):** «Pero un día…» usa las mismas palabras de la promesa de «Imagina que…». En ref06, «una de ellas no vuelve a casa» suena en el segundo 5 y otra vez en el 44: el espectador reconoce que llegó lo prometido.
8. **Salto de tiempo dicho (ref06):** si la historia salta años, la voz lo dice al empezar la frase («Treinta años después, …») y la etiqueta de lugar y tiempo lo muestra.
9. **Recuento antes del corte (ref06):** justo antes de «Y justo cuando…», 3 o 4 frases de 2 a 4 palabras con el estado de cada personaje por su rol («Tu hermana huye. Tu socio, detenido.»), sin pasar la mitad de la historia. El corte en suspenso puede cerrar con una pregunta de 2 o 3 palabras («¿Pero quién?») antes de «Se trata de…».
