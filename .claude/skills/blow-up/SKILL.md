---
name: blow-up
description: >-
  Analiza UNA publicación concreta (TikTok, Reels o Shorts; link, MP4 o capturas
  de estadísticas) y dice qué está fallando y qué mejorar: hashtags listos para
  copiar, 3 fortalezas, 3 debilidades comparadas con lo que hacen los videos que
  explotan, y las 3 acciones para el próximo video. Usar al pedir «blow up»,
  «/blow-up <link>», «analiza esta publicación», «por qué no funcionó este video»,
  «qué falla en este TikTok» o al pegar un link de un video propio pidiendo opinión.
---

# Blow Up

Diagnóstico de **una** publicación. No audita el canal entero (eso es `yt-audit`): mira un video, lo compara con lo que explota en su nicho y entrega un veredicto corto, como una tarjeta de app.

## 0. Reglas

- 🎯 **Una publicación por análisis.** Si llegan varias, analiza cada una por separado y al final di qué se repite.
- 🔢 **Ningún número inventado.** Un porcentaje de retención, un segundo exacto o una tasa solo se dice si sale de `ficha.json`, de `canal.json` o de una captura del usuario. Sin dato: se describe el problema sin cifra («se cae a mitad del video»), nunca «pierdes 60 %».
- 🆚 **Cada debilidad se compara.** Formato fijo: **lo que hace este video** → **lo que hacen los que explotan**. Las referencias salen de la §2, no de memoria.
- 🧩 **Específico o nada.** «Buen ritmo» no es una fortaleza. «El corte cada 1,5 s en el primer acto mantiene la vista» sí.
- ✂️ **Formato del usuario:** micro-párrafos, negritas, viñetas y emojis de anclaje. Sin tablas.

## 1. Recoger la evidencia

1. Pide lo que falte, en **una sola pregunta**: link o MP4, y si las tiene, capturas de las estadísticas (retención, tiempo medio de reproducción, % que vio completo, fuentes de tráfico). Si ya hay link, no preguntes: empieza.
2. Corre el recolector:
   ```
   python3 -I .claude/skills/blow-up/recoger.py "<link o ruta.mp4>" "videos tiktok/blow-up/<AAAA-MM-DD>-<slug>" --canal 30
   ```
   Deja `ficha.json`, `gancho.jpg`, `hoja.jpg`, `mitad.jpg`, `audio.wav` y, si pudo leer el perfil, `canal.json`.
3. Transcribe: `npx hyperframes transcribe <carpeta>/audio.wav` (ver `media-use`). Si falla, trabaja con lo que se lee en pantalla y dilo.
4. **Mira** las tres hojas de cuadros (Read sobre cada `.jpg`). Son tu única vista del video.
5. Si TikTok bloquea la descarga, sigue con lo que entregue el usuario (MP4, capturas, guion). Si no hay video ni capturas, no hay análisis: pídelos.

## 2. Referencias: qué explota en el nicho

Antes de juzgar, junta **3 a 5 videos que explotaron** con el mismo tema o formato (misma película, mismo género, mismo tipo de reseña):

- Los de `videos tiktok/tendencias/` y `yt-viral` (y `creador-tendencias/viral.py`) si hay datos recientes.
- Si no, búsqueda web (máx. 4): «<tema> tiktok viral», «<película> reseña tiktok».
- De cada uno anota en una línea: gancho de los 3 primeros segundos, estructura, duración y cierre.

Un video «explotó» si supera 3 veces o más la mediana de su propio perfil (criterio de `yt-viral`). Si no hay forma de medirlo, dilo.

## 3. Evaluar en 8 ejes

Puntúa cada eje de 1 a 5 con **una evidencia** (un cuadro, una frase de la transcripción o un número de la ficha):

1. 🎬 **Selección del tema.** ¿La obra o el ángulo tiene demanda ahora (estreno, plataforma, aniversario, tendencia)? ¿O es random?
2. ⚡ **Gancho 0-3 s.** ¿Hay **detonante**: algo que pasa, una promesa o una tensión en el primer segundo? Mira `gancho.jpg` y la primera frase. Puntúa con `yt-script/hookscore.py` si sirve.
3. 🧱 **Estructura y retención.** ¿Hay un **bucle abierto** que se cierra al final? ¿Qué pasa en `mitad.jpg`: hay giro, dato nuevo o pregunta, o se repite?
4. ✂️ **Ritmo de edición.** Cada cuántos segundos cambia el plano (cuenta en `hoja.jpg`). ¿Hay tramos quietos?
5. 🎙️ **Voz y narración.** Claridad, energía, si suena humana o plana, si cada frase avanza.
6. 🖼️ **Visual y texto en pantalla.** Legible al tamaño del feed, contraste, subtítulos, nada tapado por la interfaz de TikTok.
7. 🔚 **Cierre y llamado.** ¿Pide algo concreto (comentar, guardar, seguir) y da una razón?
8. 📦 **Empaque.** Descripción, hashtags, portada y audio. ¿Se encuentra por búsqueda?

Si hay `canal.json` o tasas en `ficha.json`, úsalas para ordenar: muchas vistas y pocos guardados apunta al contenido; pocas vistas con buena tasa apunta al gancho o al tema.

## 4. Elegir qué decir

- **Fortalezas:** los 3 ejes con mejor puntaje. Cada una dice qué hace bien y **por qué funciona** («genera proximidad», «baja la barrera de entrada»).
- **Debilidades:** los 3 ejes con peor puntaje que más pesan. Orden de peso: tema > gancho > estructura > el resto.
- **Mejoras:** una acción por debilidad, aplicable en el próximo video. Si la debilidad es el gancho, **reescribe el gancho** de este video. Si es la estructura, da el esqueleto con segundos.

## 5. Entregar

En el chat, en este orden y con este formato:

```
💥 **Veredicto:** <una frase: la causa principal de por qué no explotó (o por qué sí)>

#️⃣ **Hashtags**
#tag1 #tag2 #tag3 #tag4 #tag5

✅ **Fortalezas**
- **<qué>**: <por qué funciona>
- ...
- ...

❗ **Debilidades**
- **<lo que hace este video>**, los que explotan <lo que hacen y este no>
- ...
- ...

🚀 **Qué mejorar en el próximo**
1. <acción concreta>
2. <acción concreta>
3. <acción concreta>

📊 **Datos usados:** <vistas, tasas, veces la mediana, retención; o «sin estadísticas, análisis visual»>
```

- **Hashtags:** 5, mezclando nicho, tema concreto y uno amplio. Respeta los fijos del canal si existen (ver `creador-tendencias` §4 c).
- Guarda el mismo texto en `<carpeta>/analisis.md`, con los 8 puntajes y las referencias de la §2 debajo.
- Agrega las 3 mejoras, con fecha y video, a `videos tiktok/blow-up/aprendizajes.md`: así `creador-tendencias` y `guion-pelicula` pueden leerlas antes del próximo guion.
- No subas a git las carpetas de análisis ni los videos: son registros, no parte de la skill.
