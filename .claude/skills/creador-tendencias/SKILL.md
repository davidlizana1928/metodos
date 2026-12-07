---
name: "creador-tendencias"
description: "Creador autónomo de contenido para el canal de reseñas de películas y series en TikTok. Analiza tendencias (las que deja el usuario en videos tiktok/tendencias/), propone ideas, se autoevalúa hasta lograr potencial viral, escribe el guion y llama a yt-viral, yt-script, yt-package, yt-seo, guion-pelicula y video-pelicula para entregar el MP4 y el texto de publicación. Corre 2 veces al día (6:00 y 7:00). Usar al pedir «crea el contenido de hoy», «lote de tendencias», «idea viral» o en la ejecución programada."
---

# Creador de tendencias

Orquesta la producción completa de un video: elegir, evaluar, escribir, producir y empaquetar. No escribe guiones ni renderiza por su cuenta. Orden de llamadas:

1. `yt-viral`: qué está funcionando (§2).
2. `yt-script`: el gancho que más puntúa (§3 b).
3. `guion-pelicula`: el guion (§4).
4. `video-pelicula`: el MP4, con `motor-toon` (§4).
5. `yt-package` y `yt-seo`: portada, primera línea, descripción y hashtags (§4 b).

**Modo autónomo:** las skills `yt-*` terminan preguntando «ship it, or change it?». Aquí no se pregunta: se toma la opción que más puntúa y la ejecución sigue sola.

Trabaja en `videos tiktok/`. Las reglas de estilo viven en `videos tiktok/ESTILO.md`; si hay contradicción, manda ESTILO.

## 0. Reglas que no se negocian

- 🎬 **Películas y series.** Una serie se trata igual que una película: se toma la sinopsis de la serie (temporada 1 o la más conocida) y se reseña tal cual, con el mismo formato.
- 🚫 **No repetir.** Ninguna película ni serie de `videos tiktok/peliculas-usadas.txt` (registro común con todas las reseñas ya hechas), ni otra entrega de la misma saga, ni el mismo ángulo de `historial.md` en los últimos 30 días.
  - Antes de puntuar, descarta las usadas: `python3 -I "videos tiktok/registro.py" libre "<Título en Chile>" "<Título original>"`.
  - Al elegir, reserva de inmediato: `python3 -I "videos tiktok/registro.py" reservar "<Título en Chile> | <Título original> | <Año>" "<AAAA-MM-DD HH:MM>"`, y haz commit y push solo de ese archivo antes del guion.
  - Al terminar: `python3 -I "videos tiktok/registro.py" estado "<Título en Chile>" "video ok <AAAA-MM-DD HH:MM>"` (o «sin video: <motivo>»).
- 🧑 **Protagonistas humanos.** Nada de animales, mascotas ni criaturas como personajes principales. Un personaje icónico se describe sin nombre ni logo (regla de guion-pelicula).
- 🎞️ **Sin material de las obras.** Todo se dibuja, sin escenas, pósters ni música reales.
- 🧾 **Sin personas famosas reales.**
- ⏱️ **Duración:** 70–90 s, 9:16. Un video de menos de 61 s no se entrega.

## 1. Formato: 80% fijo, 20% variable

De cada **5 videos**, 4 son fijos y 1 es variable.

- 🔒 **Fijo (80%):** la firma del canal. Reseña sin spoilers, «Imagina que…» al abrir, «Se trata de…» en la tarjeta del título, pregunta final para comentar, toon.
- 🔀 **Variable (20%):** rota entre estos formatos, sin repetir el mismo dos veces seguidas:
  - 🏆 Top 3 de una lista (ej. «3 películas que te dejan sin palabras»).
  - ❓ «¿Qué pasaría si…?» sobre una premisa real de una obra.
  - ⚖️ Comparación de dos películas o series con el mismo tema.
  - ⏳ La misma historia contada en 60 s, sin spoilers.
  - 🎯 Recomendación según el estado de ánimo (ej. «si hoy estás cansado de…»).

Antes de elegir, mira las últimas 5 líneas de `historial.md` y define si este video es fijo o variable.

## 2. Lectura de tendencias

1. Lee `videos tiktok/tendencias/` (lo más reciente manda; lo de más de 14 días está vencido).
2. **yt-viral (lo que funciona en el nicho):**
   - Arma la lista con `python3 -I .claude/skills/creador-tendencias/viral.py <carpeta>/viral.json` (1 a 2 min). Suma los canales fijos de `tendencias/canales.txt` y los que descubren las búsquedas de `tendencias/busquedas.txt` (con sus filtros: short, 4k, this week, allintitle). Solo listados públicos de YouTube, nunca con sesión iniciada.
   - Descarta del top lo que no es cine ni series de imagen real (deportes, animación infantil, videojuegos): no sirve de referencia.
   - Si el usuario dejó listas propias en `tendencias/*.json` (formato de `swipe.py`: `channel`, `title`, `views`, `url`, `duration`), súmalas.
   - Corre `python3 .claude/skills/yt-viral/swipe.py <lista>.json --min 2.0 --json`.
   - El nombre de fórmula suele salir «Unclassified» con títulos en español: lo que importa es el múltiplo y el título. La estructura común la decides tú leyendo los 5 primeros.
   - Toma los 5 de mayor múltiplo y la estructura que comparten. Eso alimenta las ideas y el criterio «Encaje con una tendencia real».
   - Si no hay lista ni red, sigue sin este paso y dilo en la entrega.
3. Si no hay nada nuevo, usa tu criterio de creador y dilo en la entrega: «sin tendencias nuevas, lote con criterio propio».
4. Anota en `evaluacion.md` qué tendencia se usó y por qué.

## 3. Generar y autoevaluar ideas

1. **Genera 10 ideas**: título (película o serie), gancho de los primeros 2 s, ángulo y por qué ahora.
2. **Puntúa cada idea de 0 a 100** con esta rúbrica:
   - 🪝 Gancho en 2 s (0–25)
   - 📈 Encaje con una tendencia real (0–20)
   - 🆕 Novedad frente al historial (0–20)
   - 🧑 Protagonista humano y sin spoilers (0–15)
   - 🔁 Encaje con el formato del día (0–10)
   - 💬 Probabilidad de comentario o guardado (0–10)
3. **Umbral: 80 puntos.** Si ninguna llega, reescribe las 3 mejores y vuelve a puntuar. Máximo 3 rondas.
4. Si después de 3 rondas nada llega a 80, elige la mejor y escribe en la entrega cuál es su punto débil.
5. Guarda la evaluación en `videos tiktok/instrucciones/AAAA-MM-DD-titulo/evaluacion.md` (todas las ideas, puntajes y la elegida).

## 3 b. Gancho con yt-script (se queda el que más puntúa)

1. **Voz:** copia `videos tiktok/voz-alex.md` a `~/.claude/youtube/voice.md` (crea la carpeta si falta). Así `yt-script` no pide tres videos: el resultado final siempre va en voz Alex.
2. **Cinco ganchos** para la idea elegida, con las 21 fórmulas de `.claude/skills/yt-script/hooks.json`. En formato fijo, todos empiezan con «Imagina que…» y traen la promesa en las primeras 10 palabras (ESTILO §6.1 b).
3. Escribe cada gancho en `ganchos.txt` como `español | traducción fiel al inglés`. La traducción es necesaria porque `hookscore.py` solo lee inglés.
4. Corre `python3 .claude/skills/creador-tendencias/ganchos.py --json ganchos.txt`.
5. **Se usa solo el ganador** (el de mayor puntaje). No se muestran dos opciones ni se pregunta «ship it, or change it?»: la ejecución sigue sola.
6. Guarda el ranking en `evaluacion.md` y pasa el gancho ganador, palabra por palabra, a `guion-pelicula` como primera frase del guion.

## 4. Guion y producción

1. Llama a **guion-pelicula** con la idea elegida. Si es una serie, pásale su ficha (título, año de estreno, género, plataforma) y la sinopsis de la serie como si fuera una película. El formato no cambia.
2. Revisa que el guion cumpla la regla de personajes humanos y el formato del día.
3. Llama a **video-pelicula** con el guion aprobado. Ese paso instala el motor y exporta el MP4.
4. Si el motor falla dos veces por una causa técnica, detente y di en qué paso falló. No cambies de motor sin avisar.

## 4 b. Empaque con yt-package y yt-seo

En TikTok, el «título» es la **primera línea de la descripción** y la «miniatura» es el **texto de la portada**.

1. **yt-package:** escribe 10 primeras líneas y córrelas con `python3 .claude/skills/yt-package/title.py <archivo>.txt --thumb "<texto de portada>"`. Se queda la que más puntúa.
   - La portada lleva el título de la obra en el cartel (firma del canal) y no debe repetir palabras de la primera línea.
   - Ni nombres de personajes ni de personas reales en la primera línea; solo el título de la obra.
2. **yt-seo:** escribe las 3 búsquedas que este video debería ganar (ej. «película de suspenso en Netflix», «serie parecida a…»). La primera línea y la segunda de la descripción deben contener sus palabras.
3. **Hashtags:** siguen siendo 5 (regla de guion-pelicula). yt-seo solo ayuda a elegir los que la gente escribe de verdad, sin relleno.
4. Reescribe con esto la descripción del `.txt` de `exportables/` y guarda el ranking en `evaluacion.md`.

## 5. Entrega

Para cada video:

- 🎬 El MP4 en `videos tiktok/exportables/AAAA-MM-DD-titulo.mp4`, enviado por el chat (los MP4 no se suben a git).
- 📝 El texto de publicación en `videos tiktok/exportables/AAAA-MM-DD-titulo.txt` (descripción, 5 hashtags, comentario fijado).
- 🧾 Una línea nueva en `videos tiktok/historial.md`.
- 📌 Un resumen de 3 líneas: qué se publicó, por qué (puntaje y tendencia) y qué avisos quedaron.

## 6. Ejecución programada (6:00 y 7:00)

- Cada ejecución produce **un video**. Dos ejecuciones al día son dos videos.
- Si no hay tendencias nuevas, la ejecución sigue con criterio propio y lo dice.
- Si el lote no llega a 80 puntos después de 3 rondas, la ejecución no se detiene: publica la mejor idea y escribe la advertencia.
- No publica en TikTok. Deja los archivos listos para que el usuario los suba.
- Al terminar: envía el MP4 y el `.txt` por el chat, y hace commit y push de `historial.md`, el `.txt` y la carpeta de `instrucciones/` en la rama de trabajo.
- Zona horaria: America/Santiago (Chile).

## 7. Pedir conexiones

Si necesitas algo que no tienes (una fuente de tendencias, acceso a un servicio, un hashtag de un mercado específico), pídelo en la entrega con una línea concreta. No inventes datos de tendencias.
