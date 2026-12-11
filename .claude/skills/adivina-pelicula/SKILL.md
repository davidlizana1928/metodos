---
name: "adivina-pelicula"
description: "Formato «Adivina la película» para la cuenta de cine en TikTok: produce 2 MP4 verticales con el motor Toon de cine de creador-tendencias (voz Alex, sin imágenes de la obra). Video 1: 5 pistas dibujadas con cronómetro y tictac hasta 0, cierre «¿La adivinaste? Te leo en comentarios». Video 2: «¡Sí! Se trata de…» y llamado al perfil, donde la reseña está en el video anclado. Solo para obras ya reseñadas en el canal. Usar al pedir «adivina la película», «acertijo de [obra]» o /adivina-pelicula <obra>."
---

# Adivina la película

Dos videos cortos que mandan tráfico nuevo a una **reseña que ya existe** en el canal.

- 🧩 **Video 1 · Acertijo (16–30 s):** 5 detalles clave dibujados, del más difícil al más fácil, **sin numerarlos** (ni «Pista uno:» en la voz ni «PISTA 1 DE 5» en pantalla), con un **cronómetro** que baja hasta 0 y suena (tictac, más rápido en los últimos 3 s, alarma al final). Cierra con «¿La adivinaste? Te leo en comentarios». **Nunca dice el título.**
- ✅ **Video 2 · Respuesta (9–20 s):** asume que el espectador acertó: «¡Sííí! Se trata de…», un recuerdo de la premisa y «La reseña completa ya está en mi perfil, en el video anclado», con la tarjeta 📌 ANCLADO y una flecha hacia el perfil.

Comando: `python3 -I .claude/skills/adivina-pelicula/construir_acertijo.py <carpeta>` lee `<carpeta>/acertijo.json` y deja `<carpeta>/acertijo.mp4` y `<carpeta>/respuesta.mp4`.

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
