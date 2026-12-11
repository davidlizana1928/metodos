---
name: "adivina-pelicula"
description: "Acertijo viral: 3 segundos de escena sin identificar → reseña antigua como respuesta. Extrae clips de tu repositorio TikTok (via HyperFrames), crea Parte 1 (acertijo) sin respuesta en pantalla y Parte 2 (la reseña existente). Reactivación de contenido antiguo con tráfico nuevo. Usar al pedir «crea un acertijo de [película]»."
---

# Adivina la película

**Formato:** acertijo de 3 segundos que redirige al perfil hacia una reseña antigua. Reactivación de contenido con tráfico de «Para ti» nuevo.

## Flujo

1. **Parte 1 — Acertijo** (3 s): clip icónico, sin título ni respuesta en pantalla.
   - Voz: «La respuesta está en mi perfil» (tono misterio).
   - Instrucción visual (opcional): «¿Qué película es?»
   - Duración: 3 s exactos.

2. **Parte 2 — Respuesta**: la reseña existente de esa película.
   - Título: `[Película] — La respuesta`
   - Descripción enlaza con hashtag #AdivinaLaPelicula.
   - Sin cambios en la reseña existente.

## Requisitos

- 🎬 **Película ya reseñada** en tu canal (en `videos tiktok/peliculas-usadas.txt`).
- 📹 **Clip disponible** de la película (en archivos de exportables o referencias).
- ✏️ **Escena icónica**: una que se reconozca sin sonido y sin texto.

## Proceso

### Paso 1: Elegir película y escena

1. Lee `videos tiktok/peliculas-usadas.txt` y elige una reseña.
2. Escena que sea:
   - **Memorable** (todos la reconocen).
   - **Autónoma** (sin dependencia del contexto anterior).
   - **Corta** (3 s caben bien).

Ej: Beetlejuice (el personaje con cara pintada en el espejo); Interestelar (nave entrando al agujero negro).

### Paso 2: Extraer clip con HyperFrames

Usa `video_edits_open_panel` para abrir HyperFrames:

1. Sube el MP4 de la reseña existente.
2. Recorta exactamente 3 segundos de la escena más icónica.
3. Genéra el clip sin título ni texto en pantalla (solo la escena).
4. Descarga el MP4 de 3 s.

### Paso 3: Crear Parte 1 (acertijo)

1. **Voz**: una locutora (distinta a Alex de las reseñas) dice: «La respuesta está en mi perfil. ¿Qué película es?»
   - Duración: máximo 1.5 s (el resto es clip en silencio).
   - Tono: curiosidad, misterio, retadora.

2. **Texto en pantalla** (opcional): «¿Qué película es?» aparece al final de los 3 s.

3. **Música**: sonido corto, gancho (no la música de la reseña).

4. **Render**: 9:16 vertical, 3 s exactos. Descarga.

### Paso 4: Publicar

1. **Parte 1 (acertijo):** publica el clip de 3 s con caption:
   ```
   «La respuesta está en mi perfil 👇🎬 ¿Qué película es?»
   ```
   Hashtags: `#AdivinaLaPelicula #Cine #ReseñaPelícula`

2. **Parte 2 (respuesta):** enlaza a la reseña existente con caption:
   ```
   «Respuesta: [Título]. La reseña completa 👆 (el acertijo está en mi otro video).»
   ```
   Hashtags: `#AdivinaLaPelicula #Cine #[Película]`

3. **Orden en el perfil:** el acertijo queda arriba (más nuevo) y dirige a la reseña abajo (antigua).

## Escenas sugeridas (patrón)

- **Entrada icónica** de un personaje (vestuario, silueta, primer plano).
- **Momento de tensión visual** (luz, posición, objeto).
- **Transformación o efecto** (el instante que todos recuerdan).
- **Lugar característico** (ventana, nave, castillo, mundo).

**Lo que NO funciona:**
- Escenas con otro actor o película de fondo.
- Planos que necesitan contexto previo.
- Clips que revelan el final.
- Efectos que confunden con otra película.

## Validación antes de render

- ✅ El clip es reconocible en 3 s, sin audio.
- ✅ La reseña antigua existe en el canal.
- ✅ La película no se repite en acertijos (máx. 1 por película).
- ✅ Voz clara en Parte 1; duración exacta.
- ✅ Formato 9:16, calidad mínima 1080p.

## Reglas que no se negocian

- 🎬 **Una película, un acertijo.** No repitas escenas ni películas.
- 🤐 **Sin respuesta en Parte 1.** La magia es el misterio.
- 📌 **Reseña existente.** No crees videos nuevos; redirige a viejos.
- 🔗 **Enlace evidente.** El perfil conecta fácilmente ambas partes.
- ⏱️ **3 segundos exactos.** La métrica es la corta duración.

## Resultado esperado

- Parte 1 genera curiosidad → profundiza el perfil.
- Visitantes llegan a Parte 2 → ven la reseña completa.
- Reseña antigua gana vistas (retención de tu archivo).
- Nuevo tráfico a través de un formato contenedor (el acertijo).

---

**Uso:**
- `/adivina-pelicula Beetlejuice 0:15 a 0:18` (película y timecode del clip).
- O simplemente: `crea un acertijo de [película]` (elige la escena tú).
