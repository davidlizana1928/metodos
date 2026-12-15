---
name: blow-up
description: >-
  Analiza UNA publicación de TikTok (propia de @resenascine o de otro creador) para
  decir qué falla y qué mejorar: la compara con la mediana de los últimos 30 videos del
  perfil, puntúa 8 ejes (nota 0-100) y entrega un .txt para copiar (mejoras, debilidades,
  fortalezas, métricas, gancho reescrito, descripción y hashtags) y una ficha vertical
  1080 x 1920. Después pregunta qué mejoras adoptar y las pasa a creador-tendencias.
  Usar al pedir «blow up», «/blow-up», «analiza esta publicación», «por qué no funcionó
  este video» o al adjuntar un video de TikTok pidiendo opinión.
---

# Blow Up

Diagnóstico de **una** publicación a la vez. Los patrones del canal salen de juntar varios análisis, no de uno solo. Especificación acordada con el usuario el 13-12-2026.

## 0. Reglas

- 🎯 **Un video por análisis.** Si llegan varios, uno tras otro, cada uno con su entrega.
- ▶️ **Si el usuario lo pidió, se analiza.** Aunque el video haya rendido bien: lo que funcionó también se aprende. El veredicto dice si fue de baja tendencia o no.
- 🔢 **Todo dato sale de las estadísticas:** las métricas públicas (`ficha.json`) o las capturas de TikTok Studio.
  - Una cifra leída a ojo de una captura (por ejemplo, de la curva de retención) se permite, marcada **aprox.**
  - Lo que no aparece en ninguna captura no se menciona. Nunca «pierdes 60 %» sin la captura que lo muestre.
- 🆚 **Cada debilidad se compara:** «<lo que hace este video>; los que explotan <lo que hacen>». Las referencias salen de la §2, no de memoria.
- 🧩 **Específico o nada.** «Buen ritmo» no sirve; «cambio de plano cada 1,5 s en el primer acto» sí.
- 🧑‍🏫 **El usuario estudia el análisis antes de que pase a `creador-tendencias`.** Nada se adopta sin su respuesta (§6).

## 1. Qué pide la skill

- ✅ **Obligatorio:** el MP4 del video, descargado de TikTok.
- ✅ **Link del video** (TikTok o YouTube Shorts): da vistas, likes, comentarios, compartidos y guardados, y el perfil con que se compara. En YouTube la base son los Shorts del mismo canal (@reseñascine es propio, igual que @resenascine).
- ➕ **Capturas de TikTok Studio**, si es video propio: retención, tiempo medio, % que vio completo, fuentes de tráfico.
- 🌐 **Videos de otros creadores:** MP4 y link; sin Studio. La ficha dice «sin datos de retención».

Si falta el MP4 o el link, pídelos en **una sola pregunta**. Si ya están, no preguntes: empieza.

## 2. Recoger la evidencia y las referencias

1. Carpeta: `videos tiktok/blow-up/<AAAA-MM-DD>-<slug-del-video>/` (es `<carpeta>`).
2. Corre:
   ```
   python3 -I .claude/skills/blow-up/recoger.py "<video.mp4>" "<carpeta>" --link "<url>"
   ```
   - Compara contra la **mediana** de los últimos 30 videos del autor del link (sin link: @resenascine). El promedio queda solo como referencia, porque un viral lo infla.
   - **Baja tendencia:** vistas bajo el **70 % de la mediana**. El corte se mueve solo a medida que el canal crece.
   - Normaliza cada métrica como **«veces la mediana»**: vistas, y likes, comentarios, compartidos y guardados por vista.
   - Deja `ficha.json`, `gancho.jpg` (0-3 s), `hoja.jpg` (un cuadro cada 2 s), `mitad.jpg` y `audio.wav`.
3. Transcribe: `npx hyperframes transcribe "<carpeta>/audio.wav"` (ver `media-use`). Si falla, trabaja con el texto en pantalla y dilo en la evidencia.
4. **Mira** las tres hojas de cuadros y cada captura de Studio (Read). De cada captura anota los datos con su fuente.
5. **Referencias:** junta 3 a 5 videos del mismo tema o formato que explotaron (≥ 3 veces la mediana de su perfil): `videos tiktok/tendencias/`, `yt-viral` o búsqueda web (máx. 4). De cada uno, una línea: gancho, estructura, duración y cierre.

## 3. Evaluar los 8 ejes (1 a 5, con evidencia)

Claves fijas, en este orden:

1. `tema` 🎬 **Selección del tema.** ¿La obra o el ángulo tiene demanda hoy (estreno, plataforma, fecha, tendencia)?
2. `gancho` ⚡ **Gancho 0-3 s.** ¿Hay un detonante en el primer segundo? `gancho.jpg` y la primera frase; `yt-script/hookscore.py` si sirve.
3. `estructura` 🧱 **Estructura y retención.** Bucle abierto que se cierra; qué pasa en `mitad.jpg`; dónde cae la curva de Studio.
4. `ritmo` ✂️ **Ritmo de edición.** Cada cuántos segundos cambia el plano (`hoja.jpg`); tramos quietos.
5. `voz` 🎙️ **Voz y narración.** Claridad, energía, si cada frase avanza.
6. `visual` 🖼️ **Visual y texto en pantalla.** Legible al tamaño del feed, nada tapado por la interfaz.
7. `cierre` 🔚 **Cierre y llamado.** Pide algo concreto y da una razón.
8. `empaque` 📦 **Empaque.** Descripción, hashtags, portada y audio.

Cruza con las métricas normalizadas: muchas vistas y pocos guardados apunta al contenido; pocas vistas con buenas tasas apunta al gancho o al tema.

**Nota 0-100:** la calcula `entregar.mjs` con el promedio de los 8 ejes (1 = 0, 5 = 100).

## 4. Escribir `analisis.json`

- **Debilidades:** los 3 ejes más bajos que más pesan (tema > gancho > estructura > el resto).
- **Fortalezas:** los 3 ejes más altos, cada una con **por qué funciona**.
- **Mejoras:** una por debilidad, aplicable en el próximo video. Si falla el gancho, reescríbelo; si falla la estructura, da el esqueleto con segundos.

```json
{
  "video": "Reseña de Interestelar",
  "fecha": "AAAA-MM-DD",
  "propio": true,
  "veredicto": "La causa principal, en una frase",
  "mejoras": ["…", "…", "…"],
  "debilidades": [{"eje": "gancho", "texto": "Tu primer segundo …; los que explotan …"}],
  "fortalezas": [{"eje": "voz", "texto": "… : genera proximidad"}],
  "ejes": {"tema": {"nota": 2, "evidencia": "…"}, "gancho": {"nota": 2, "evidencia": "gancho.jpg: …"}},
  "estudio": [{"dato": "≈ 38 % sigue viendo en el segundo 30", "aprox": true, "fuente": "captura retención"}],
  "pegar": {"gancho": "…", "descripcion": "…", "hashtags": ["#fyp", "…"]}
}
```

- Exactamente 3 mejoras, 3 debilidades y 3 fortalezas; los 8 ejes completos.
- `estudio` va vacío si no hay capturas. Cada dato lleva su `fuente`.
- Hashtags: 5, respetando los fijos del canal (`creador-tendencias` §4 c) en videos propios.

## 5. Entregar

```
node .claude/skills/blow-up/entregar.mjs "<carpeta>"
```

- Valida el análisis (se detiene si falta algo o si hay un porcentaje sin estadísticas).
- Calcula la nota y registra el análisis en `videos tiktok/blow-up/historial.json`.
- 🔁 **Patrón:** si una debilidad de este video ya apareció en **3 o más** análisis de videos propios, la ficha y el `.txt` lo marcan. Los videos de otros creadores no cuentan.
- Escribe `analisis.txt` en este orden: veredicto y nota, patrón, 🚀 mejoras, ❗ debilidades, ✅ fortalezas, 📊 los 8 ejes, 📈 métricas y 📋 textos para pegar.
- Escribe `ficha.png` (1080 x 1920) con el mismo orden, los ejes en barras y sin los textos para pegar.

Mira `ficha.png` (Read) antes de enviarla: si algo se corta o se pisa, acorta las frases y vuelve a correr.

Envía al usuario **los dos archivos** (SendUserFile, o la ruta si no hay) y, en el chat, solo el veredicto, la nota y las 3 mejoras.

No subas a git la carpeta del análisis, el historial ni los videos: son registros, no parte de la skill.

## 6. Después de la entrega: qué mejoras adoptar

Justo después de entregar, pregunta con el formato de `grilling` (una pregunta por mejora, con tu recomendación):

1. ¿Se adopta esta mejora? (sí / no / cambiarla)
2. ¿Es **regla** fija o **prueba**? Si es prueba, ¿hasta qué fecha?
3. ¿Desde cuándo rige?

Con las respuestas:

- Escribe las aprobadas en `.claude/skills/creador-tendencias/aprendizajes-blowup.md`, con el formato de ese archivo. `creador-tendencias` lo lee antes de cada idea y guion (§0 b).
- Súbelo a `main` por pull request (regla del repositorio), solo con ese archivo.
- Si el usuario dice «después» o no responde, no se escribe nada.
