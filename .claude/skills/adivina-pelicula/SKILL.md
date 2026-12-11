---
name: "adivina-pelicula"
description: "Genera 2 videos MP4: Parte 1 (acertijo 3s con detalles característicos) y Parte 2 (respuesta + explicación visual). Estilo Toon de cine. Reactivación de contenido antiguo con tráfico nuevo. Usar: «crea acertijo de [película]»."
---

# Adivina la película — 2 videos

**Formato ejecutable:** genera 2 videos MP4 verticales (9:16) con estilo Toon de cine.

- **Parte 1 (Acertijo):** 3 s — Escena icónica + voz plantea detalles + pregunta «¿Qué película es?»
- **Parte 2 (Respuesta):** 10–15 s — Revela película + muestra por qué se reconoce + invita a seguir

## Flujo de generación

### 🎬 VIDEO 1: ACERTIJO (3 segundos exactos)

**Contenido:**
- **Visual:** escena más icónica de la película (1 clip o 2 frames máximo).
- **Voz:** plantea 2–3 detalles característicos en 1.5 s máximo.
  - Ej: «Personaje con cara verde. Misterio en el espejo. ¿Qué película es?»
- **Texto en pantalla:** «¿Qué película es?» (últimas 0.5 s).
- **Música:** sonido corto, gancho (1–2 notas, no la música de la reseña).

**Estilo:**
- Fondo oscuro al inicio (sorpresa).
- Escena brilla o tiembla (atención).
- Letra blanca y legible (contraste).

**Resultado:** MP4 vertical, 1080p, 3 s exactos.

---

### 🎬 VIDEO 2: RESPUESTA (10–15 segundos)

**Contenido:**
- **Título grande:** nombre de la película (primeros 1.5 s).
- **Voz:** explica por qué se reconoce (3–5 detalles visuales).
  - Ej: «Personaje verde + rayas negras + espejo = [Película]. Su firma es el contraste en la cara…»
- **Visual:** 3–4 frames clave de esa película (vestuario, lugar, personaje, efecto).
- **Cierre:** «¿La adivinaste? Mira mi perfil para más.»

**Estilo:**
- Mismo estilo Toon de cine que creador-tendencias.
- Cambio de escena cada 2–3 s (mantiene ritmo).
- Insertos gráficos: nombre del personaje, cifra o dato curioso.
- Color vivo (igual a la reseña existente de la película).

**Resultado:** MP4 vertical, 1080p, 10–15 s.

## Requisitos antes de generar

- 🎬 **Película elegida:** de cualquier género, conocida en TikTok.
- 📌 **Sin duplicados:** verificar con `python3 -I registro_acertijos.py buscar "[película]"`.
- 🖼️ **Escena icónica clara:** reconocible en 3 s sin audio ni contexto.
- 🎨 **Estilo visual:** usar paleta y personajes del Toon de cine (creador-tendencias).

## Proceso de generación

### 📋 Paso 1: Ficha de la película

Antes de crear los videos, prepara:
- **Título:** nombre exacto de la película.
- **Escena acertijo:** descripción breve (ej: «personaje verde en espejo»).
- **3 detalles visuales únicos:** los que todos reconocen de esa película.
- **Dato curioso o cifra:** para el Video 2 (ej: «125 años», «3 muertes por ciclo»).

Guarda esto en `/tmp/acertijo-ficha.json`:
```json
{
  "titulo": "[Película]",
  "escena_acertijo": "descripción corta",
  "detalles": ["detalle 1", "detalle 2", "detalle 3"],
  "dato_interesante": "cifra o hecho"
}
```

### 🎥 Paso 2: VIDEO 1 — Acertijo (HyperFrames)

**Entrada:** MP4 de la película o referencia visual.

1. Abre HyperFrames con `video_edits_open_panel` (si existe clip o referencia).
2. Recorta **exactamente 3 segundos** de la escena más icónica.
3. **Voz:** locutora (tono misterio, no Alex) lee los 2–3 detalles característicos.
   - Duración: máximo 1.5 s.
   - Frase: «[Detalle 1]. [Detalle 2]. ¿Qué película es?»
4. **Texto en pantalla:** 
   - Fondo oscuro + letra blanca.
   - «¿Qué película es?» (últimas 0.5 s).
5. **Música:** sonido corto (1–2 s, gancho viral).
6. **Render:** 9:16 vertical, 1080p, 3 s exactos.

**Salida:** `acertijo-[película]-video1.mp4`

### 🎬 Paso 3: VIDEO 2 — Respuesta (Toon de cine)

**Entrada:** ficha + paleta de creador-tendencias.

1. **Título (1.5 s):** nombre grande de la película + fondo de su color característico.
2. **Explicación visual (8 s):** voz explica por qué se reconoce + 3–4 frames.
   - Voz: «Personaje [nombre] con [vestido] + [lugar] = [película]. Su firma es [dato]…»
   - Frames: personaje principal, lugar icónico, efecto visual, inserto de dato.
3. **Cierre (2 s):** «¿La adivinaste? Mira mi perfil para más acertijos.»
4. **Estilo:**
   - Cambio de escena cada 2–3 s.
   - Insertos gráficos (nombre, cifra, lista de rasgos).
   - Color vivo, mismo que la película.

**Salida:** `acertijo-[película]-video2.mp4` (10–15 s total)

### 📤 Paso 4: Publicación

1. **Video 1 (Acertijo):** publica el MP4 de 3 s.
   ```
   Caption: «La respuesta está en mi perfil 👇🎬 ¿Qué película es?»
   Hashtags: #AdivinaLaPelicula #Cine #[Película]
   ```

2. **Video 2 (Respuesta):** publica el MP4 de 10–15 s.
   ```
   Caption: «Respuesta: [Película]. La adivinaste? 🎞️ 
   El acertijo está 👆 (video anterior).»
   Hashtags: #AdivinaLaPelicula #Cine #[Película]
   ```

3. **Registro:** ejecuta tras publicar.
   ```bash
   python3 -I registro_acertijos.py crear "[película]" "<URL_video1>"
   ```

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
