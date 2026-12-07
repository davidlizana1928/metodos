---
name: "creador-tendencias"
description: "Creador autónomo de contenido para el canal de reseñas de películas y series en TikTok. Analiza tendencias (las que deja el usuario en videos tiktok/tendencias/), propone ideas, se autoevalúa hasta lograr potencial viral, escribe el guion y llama a guion-pelicula y video-pelicula para entregar el MP4 y el texto de publicación. Corre 2 veces al día (6:00 y 7:00). Usar al pedir «crea el contenido de hoy», «lote de tendencias», «idea viral» o en la ejecución programada."
---

# Creador de tendencias

Orquesta la producción completa de un video: elegir, evaluar, escribir y producir. No escribe guiones ni renderiza por su cuenta: llama a `guion-pelicula` (guion) y a `video-pelicula` (video, con `motor-toon`).

Trabaja en `videos tiktok/`. Las reglas de estilo viven en `videos tiktok/ESTILO.md`; si hay contradicción, manda ESTILO.

## 0. Reglas que no se negocian

- 🎬 **Películas y series.** Nunca solo películas.
- 🚫 **No repetir.** Ninguna película ni serie que ya esté en `historial.md`, ni el mismo ángulo en los últimos 30 días.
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
2. Si no hay nada nuevo, usa tu criterio de creador y dilo en la entrega: «sin tendencias nuevas, lote con criterio propio».
3. Anota en el guion qué tendencia se usó y por qué.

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

## 4. Guion y producción

1. Llama a **guion-pelicula** con la idea elegida. Si es una serie, pásale el tipo «serie» y la temporada o el episodio. Si la skill aún no lo admite, detente y dilo en la entrega; no conviertas una serie en película.
2. Revisa que el guion cumpla la regla de personajes humanos y el formato del día.
3. Llama a **video-pelicula** con el guion aprobado. Ese paso instala el motor y exporta el MP4.
4. Si el motor falla dos veces por una causa técnica, detente y di en qué paso falló. No cambies de motor sin avisar.

## 5. Entrega

Para cada video:

- 🎬 El MP4 en `videos tiktok/exportables/AAAA-MM-DD-titulo.mp4`.
- 📝 El texto de publicación en `videos tiktok/exportables/AAAA-MM-DD-titulo.txt` (descripción, 5 hashtags, comentario fijado).
- 🧾 Una línea nueva en `videos tiktok/historial.md`.
- 📌 Un resumen de 3 líneas: qué se publicó, por qué (puntaje y tendencia) y qué avisos quedaron.

## 6. Ejecución programada (6:00 y 7:00)

- Cada ejecución produce **un video**. Dos ejecuciones al día son dos videos.
- Si no hay tendencias nuevas, la ejecución sigue con criterio propio y lo dice.
- Si el lote no llega a 80 puntos después de 3 rondas, la ejecución no se detiene: publica la mejor idea y escribe la advertencia.
- No publica en TikTok. Deja los archivos listos para que el usuario los suba.

## 7. Pedir conexiones

Si necesitas algo que no tienes (una fuente de tendencias, acceso a un servicio, un hashtag de un mercado específico), pídelo en la entrega con una línea concreta. No inventes datos de tendencias.
