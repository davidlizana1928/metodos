---
name: "adivina-pelicula"
description: "Formato «Adivina la película» para la cuenta de cine en TikTok: produce 2 MP4 verticales con el motor Toon de cine de creador-tendencias (voz Alex, sin imágenes de la obra). Video 1: 5 pistas dibujadas con cronómetro y tictac hasta 0, cierre «¿La adivinaste? Te leo en comentarios». Video 2: «¡Sí! Se trata de…» y llamado al perfil, donde la reseña está en el video anclado. Solo para obras ya reseñadas en el canal. Incluye el formato trivia «¿Conocías [obra] de verdad?» (3-5 preguntas con reloj, respuesta y «¿Cuántas acertaste?»), sobre una película viral de la última semana. Usar al pedir «adivina la película», «acertijo de [obra]», «trivia», «¿conocías de verdad?» o /adivina-pelicula <obra>."
---

# Adivina la película

Dos videos cortos que mandan tráfico nuevo a una **reseña que ya existe** en el canal.

- 🧩 **Video 1 · Acertijo (16–30 s):** 5 detalles clave dibujados, del más difícil al más fácil, **sin numerarlos** (ni «Pista uno:» en la voz ni «PISTA 1 DE 5» en pantalla), con un **cronómetro** que baja hasta 0 y suena (tictac, más rápido en los últimos 3 s, alarma al final). Cierra con «¿La adivinaste? Te leo en comentarios». **Nunca dice el título.**
- ✅ **Video 2 · Respuesta (9–20 s):** asume que el espectador acertó: «¡Sííí! Se trata de…», un recuerdo de la premisa y «La reseña completa ya está en mi perfil, en el video anclado», con la tarjeta 📌 ANCLADO y una flecha hacia el perfil.

- 🎮 **Trivia «¿Conocías [obra] de verdad?» (25–50 s, un solo video):** reto de fan, 3 a 5 preguntas con 3 opciones, un reloj de 3 s con tictac tras cada una, la respuesta con sonido de acierto y el cierre «¿Cuántas acertaste? Te leo en comentarios». Detalle en §6.

Comando: `python3 -I .claude/skills/adivina-pelicula/construir_acertijo.py <carpeta>` lee `<carpeta>/acertijo.json` y deja `<carpeta>/acertijo.mp4` y `<carpeta>/respuesta.mp4` (o `<carpeta>/trivia.mp4` si el JSON trae `trivia`).

## 0. Reglas

- 📌 **Solo obras ya reseñadas.** La respuesta manda al video anclado: la obra debe figurar con «video ok» o «reseñada» en `videos tiktok/peliculas-usadas.txt`. El constructor se detiene si no está. Si no hay reseña, se hace primero con `creador-tendencias`.
- 🔁 **Un acertijo por obra:** `python3 -I .claude/skills/adivina-pelicula/registro_acertijos.py buscar "<obra>"` antes de empezar.
- 🎞️ **Nada literal de la obra** (las mismas reglas de `creador-tendencias` §0): ni fotogramas, ni grabaciones de pantalla, ni pósters, logos, música original, ni nombres de actores o personajes. Todo lo dibuja el motor toon. Si el usuario sube un clip de la película, no se usa en el video: sirve solo para mirar la escena y describirla.
- 🧑‍🎨 **Mismo reparto que la reseña.** Copia rasgos y paleta de `videos tiktok/instrucciones/<fecha>-<obra>/` (`guion.json` o `guion-visual.txt`): quien vio la reseña reconoce al protagonista.
- 🚫 **Sin spoilers:** las pistas salen de la presentación y la mitad de la obra, igual que en la reseña.
- 🎙️ **Voz Alex** (la del canal) en los dos videos.

## 1. Ficha y pistas

1. Lee la reseña de la obra (`ficha.txt`, `guion-voz.txt` o `guion.json`) y elige **5 pistas** visuales, cada una dibujable en una escena:
   - Detalles 1–2, **difíciles:** época, lugar, oficio, una cifra («1823», «cazadores de pieles»).
   - Detalles 3–4, **medios:** el conflicto o la regla del mundo («enterrado vivo», «se arrastra por la nieve»).
   - Detalle 5, **el que la delata:** la escena icónica («una osa gigante sale del bosque»).
2. Cada pista es solo el detalle, en una frase corta (4–9 palabras): «El invierno de mil ochocientos veintitrés.», «Una osa gigante sale del bosque.». **Sin numerar:** ni «Pista uno:» en la voz ni `kicker` «PISTA 1 DE 5»; el constructor se detiene si los encuentra. Las 5 juntas suman 10–14 s de voz.
3. Escribe `acertijo.json` en una carpeta de trabajo (`videos tiktok/acertijos/AAAA-MM-DD-obra/`, que no se sube a git salvo `acertijo.json`). Ejemplo completo: `ejemplos/el-renacido.json`.

## 2. acertijo.json

```json
{
  "titulo": "El renacido", "anio": 2015, "tipo": "película", "genero": "drama", "animo": "drama",
  "paleta": {"a": "#1B2430", "b": "#E9EEF2", "acento": "#C8562E"},
  "reparto": {"guia": "hombre barba pelo=largo ...", "osa": "oso pelaje=#5A3A22 erguido"},
  "acertijo": [
    {"texto": "Adivina la película antes de que se acabe el tiempo.", "kicker": "ADIVINA LA PELÍCULA", "clave": "¿CUÁL ES?", "escena": "..."},
    {"texto": "El invierno de mil ochocientos veintitrés.", "clave": "1823", "escena": "..."},
    "... pistas 2 a 5 ...",
    {"texto": "¿La adivinaste? Te leo en comentarios.", "kicker": "TE LEO EN COMENTARIOS", "clave": "¿LA ADIVINASTE?", "escena": "..."}
  ],
  "respuesta": [
    {"texto": "¡Sííí! Se trata de <obra>.", "titulo": true, "escena": "..."},
    {"texto": "<la premisa en una frase>", "clave": "<palabra>", "escena": "..."},
    {"texto": "La reseña completa ya está en mi perfil, en el video anclado.", "perfil": true, "clave": "VIDEO ANCLADO", "escena": "..."}
  ]
}
```

- **Escenas, reparto, poses y cámaras:** la misma sintaxis de `creador-tendencias/estilo/ESTILO.md` (lugares, `nieve`, `lluvia`, `@x~x2`, `general>primer_plano`, `temblor`…). Si una pista necesita un lugar, animal u objeto que el motor no tiene, se dibuja primero en `estilo/toon/toon.js` y se documenta en `ESTILO.md`.
- **Acertijo:** la primera frase es el gancho; el cronómetro arranca con la pista 1 y llega a 0 justo cuando empieza la última frase.
- **Respuesta:** la frase con `"titulo": true` muestra la tarjeta del título; la frase con `"perfil": true` muestra la tarjeta 📌 ANCLADO a la derecha (pon al protagonista a la izquierda, `@-0.6`, con cámara `general`, para que la tarjeta no le tape la cara).

## 3. Producción

1. **Sin render primero:** `construir_acertijo.py <carpeta> --sin-render`. Genera voz, música, tictac y proyecto, y corre `validar_frames.mjs`. Deja `frames-acertijo/contactos.jpg` y `frames-respuesta/contactos.jpg`.
2. **Revisión visual** de las dos hojas, cuadro por cuadro:
   - ¿El número del cronómetro baja y se lee sobre el cielo?
   - ¿Cada pista muestra lo que dice su frase? ¿El título **no** aparece en ningún cuadro del acertijo?
   - ¿Caras visibles, nadie cortado, la tarjeta ANCLADO sin tapar al protagonista?
   - ¿Hay `ERROR CUADRO` (texto cortado, video sin color)? Corrige `acertijo.json` y repite.
3. **Render:** `construir_acertijo.py <carpeta>` (o `--solo acertijo|respuesta`).
4. Revisa cada MP4 con una hoja de cuadros: `ffmpeg -i acertijo.mp4 -vf "fps=1,scale=180:-1,tile=8x3" -frames:v 1 hoja.jpg`.
5. Entrega los dos MP4 en el chat (SendUserFile) y copia ambos a `videos tiktok/exportables/AAAA-MM-DD-obra-acertijo.mp4` y `-respuesta.mp4`.

## 4. Publicación: descripción y hashtags de cada video (en el chat, listos para copiar)

Entrega en el chat, para **cada** video, en bloques de código separados: la **descripción** (primera línea + 1 o 2 líneas), los **5 hashtags** y el **comentario fijado**. No se crea `.txt`.

1. **Video 1 · Acertijo** (se publica primero).
   - Descripción: reto + cronómetro + llamado a comentar, sin el título ni nada que lo delate (ni actores, ni personajes, ni año exacto si es pista). Ej.: «¿Adivinas la película antes de que llegue a cero? ⏱️🎬 Escribe tu respuesta en los comentarios 👇 Mañana subo la solución.»
   - Hashtags (5): `#adivinalapelicula #retodecine #peliculas #cine #<género>`. **Nunca** el título: delataría la respuesta.
   - Comentario fijado: «¿Cuál es? Respuesta mañana 👀».
2. **Video 2 · Respuesta** (al día siguiente, o cuando el Video 1 tenga comentarios).
   - Descripción: «¡Respuesta: <Título> (<año>)! 🎬 ¿La adivinaste? La reseña completa está anclada en mi perfil 📌» + una línea con la premisa sin spoilers.
   - Hashtags (5): `#<titulosinespacios> #adivinalapelicula #reseñadepeliculas #peliculasrecomendadas #<género>`.
   - Comentario fijado: «¿Qué película quieres adivinar ahora?».
3. **Ancla la reseña** de esa obra en el perfil mientras dure el reto.
4. Registra: `python3 -I .claude/skills/adivina-pelicula/registro_acertijos.py crear "<obra>" "<URL del video 1>"`.

## 5. Respuestas a comentarios

Cuando el usuario pida responder comentarios de un acertijo, usa `respuestas-comentarios.md`: respuestas por caso («primero», acierta, se equivoca, pide pista, después de la respuesta, críticas). Regla clave: **mientras no salga el Video 2, no se confirma ni se niega la película** en público. Entrega 2 o 3 opciones por comentario, variando las palabras, listas para copiar.

## 6. Trivia «¿Conocías [obra] de verdad?»

Formato tomado de reels que despegaron (12-2026). Lo que los movió:
- 🎮 **El espectador juega como fan.** «¿La conocías de verdad?» lo reta, y responder es presumir.
- 💬 **El comentario cuesta nada:** «4/4», «3 de 4», «Todas».
- 🔁 **Hay que mirar hasta el final** para contar los aciertos.
- 📅 **La obra está en la conversación de esa semana**, por un estreno, una secuela o un top.

### 6.1 Repaso viral (obligatorio, rápido: máximo 3 fuentes)

Antes de elegir la obra, revisa qué películas están virales **en los últimos 7 días**:
1. 🎬 **Estrenos:** búsqueda web «estrenos cine Chile esta semana» y «taquilla fin de semana». Incluye los grandes estrenos de los próximos 14 días.
2. 📺 **Streaming:** el top semanal de `top10.netflix.com` o `flixpatrol.com`.
3. 📱 **Redes:** búsqueda de YouTube o TikTok con `yt-dlp` («trivia <película>», «trailer <película>»). Ordena por vistas de la última semana.

Elige la obra con más ruido en esas fuentes. Si el ruido viene de un estreno que aún no se ve (por ejemplo, *Avengers: Doomsday* antes del 18-12-2026), la trivia es de la **película anterior de la saga** o de la obra del mismo universo que la gente repasa antes del estreno.

Anota en `<carpeta>/tendencia.md`, en 3 a 6 líneas:
- la fecha;
- las fuentes con su enlace;
- la obra elegida y por qué está viral ahora.

### 6.2 Reglas de la trivia

- 📌 **No exige reseña previa:** manda la conversación del momento, no el perfil. Si la obra ya está reseñada, agrega una última frase con `"perfil": true` («La reseña completa está en mi perfil, en el video anclado.»). Esa frase sí exige la reseña, y el constructor lo revisa.
- 🔁 **Una trivia por obra:** `registro_acertijos.py buscar "trivia <obra>"` antes de empezar y `crear "trivia <obra>" "<URL>"` al publicar.
- ✅ **Cada respuesta verificada** en 2 fuentes (IMDb, Wikipedia, la distribuidora). Si un dato es discutible, no se usa: un error se corrige en los comentarios y quita credibilidad.
- 🎚️ **Dificultad en escalera:** la pregunta 1 la acierta casi todo el que vio la película. La última es para fans (cifra, detalle, premio). Así el puntaje varía y la gente lo comenta.
- 🚫 **Las mismas reglas de §0:** dibujo toon, sin fotogramas ni nombres de actores o personajes («el guía», «el villano», «su compañero»). Nada de spoilers del final.
- 🗣️ **La voz lee la pregunta y las 3 opciones**, y la pantalla las muestra en `clave` («¿LOBO, OSA O PUMA?»). Las cifras en la voz van en palabras.

### 6.3 Estructura del JSON

`acertijo.json` lleva `trivia` en lugar de `acertijo` y `respuesta`. Ejemplo completo: `ejemplos/trivia-el-renacido.json`.

1. **Gancho:** «¿Conocías <obra> de verdad? Cuenta tus aciertos.», con `kicker` «¿LA CONOCÍAS DE VERDAD?» y `clave` «4 PREGUNTAS». Aquí **sí** se dice el título.
2. **De 3 a 5 pares pregunta → respuesta:**
   - Pregunta: `"pregunta": true`, frase con «¿…?» y las 3 opciones, `clave` con las opciones. `espera` es opcional: va de 2,5 a 4 s y por defecto son 3 s de reloj en silencio.
   - Respuesta: la frase siguiente, con `"respuesta": true`, corta y con exclamación («¡Una osa gigante!»), `clave` con ✅.
   - Sin numerar en la voz ni en el `kicker` («Pregunta uno»): el constructor lo rechaza.
3. **Cierre:** «¿Cuántas acertaste? Te leo en comentarios.», con `clave` «¿CUÁNTAS DE 4?».
4. **Perfil (opcional):** solo si la obra está reseñada (§6.2).

La escena de cada respuesta muestra la respuesta dibujada (la osa, el abandono, el premio), no un fondo genérico.

### 6.4 Producción y publicación

1. Igual que §3: primero `--sin-render` y la revisión de `contactos.jpg`. Luego el render. Después, la hoja de cuadros del MP4: el reloj tiene que verse 3-2-1-0 en cada pregunta.
2. Entrega `trivia.mp4` en el chat y cópialo a `videos tiktok/exportables/AAAA-MM-DD-obra-trivia.mp4`.
3. Publicación, en bloques de código para copiar:
   - **Descripción:** «¿Conocías <obra> de verdad? 🎬 4 preguntas, ¿cuántas acertaste? Comenta tu puntaje 👇». Agrega una línea que ligue la obra con lo viral («Antes del estreno de…»).
   - **Hashtags (5), en el orden del canal:** `#fyp #<titulosinespacios> #movies #recommendations #trivia`.
   - **Comentario fijado:** «¿Cuántas sacaste? Apuesto a que pocos sacan 4/4 👀». Se responde con una cifra.

