---
name: listados-cine-tiktok
description: "Genera carruseles de fotos para TikTok con listados de películas: datos verificados, nota IMDb, 12 imágenes finales con fondo IA y el texto del canal ya puesto (#, título + año, ⭐ nota IMDb), descripción y hashtags. Usar al pedir «listado de [tema]», «carrusel de [tema]», «top de [tema]» o «/listado tiktok»."
---

# Listados de cine para TikTok (carrusel de fotos)

Genera un carrusel de fotos con un listado de películas para la misma cuenta de TikTok de cine 100% IA que publica las reseñas. Es un formato minimalista: entrega lo que el público busca, una lista para elegir qué ver. Su objetivo es el alcance (guardados, compartidos, visitas al perfil y seguidores nuevos que después llegan a las reseñas), no la monetización.

**Se publica como carrusel de imágenes, no como video.** La entrega principal son las 12 imágenes PNG finales (1080 x 1920), con el texto ya puesto y listas para subir.

## Cuándo usar
- «Listado de [tema]», «Carrusel de [tema]», «Top de [tema]» o «/listado tiktok».
- Cuando el calendario de publicaciones indica que toca un carrusel (1 de cada 10 publicaciones, aproximadamente).

## Estructura fija del carrusel (12 imágenes)
1. **Portada:** el Espectador (hombre adulto de chaqueta mostaza) de espaldas en la sala de cine, con el gancho en texto. La cifra del gancho siempre coincide con las películas mostradas. Ejemplos: «10 películas destacadas de 2026», «Si te gustó [película reseñada]: 10 películas parecidas», «10 joyas escondidas de Netflix».
2. **#10 al #1:** una película por imagen, en cuenta regresiva y ordenadas de menor a mayor nota de IMDb. La mejor queda al final para que quien mira siga deslizando. Si dos notas empatan, va más arriba la de más votos.
3. **Cierre:** el Espectador en la sala con la pantalla encendida y la pregunta «¿Cuál ves primero?», con la línea pequeña «¿O cuál le falta a la lista?». Nunca pedir interacción a cambio de algo.

## Selección de películas
- Un solo tema claro por carrusel: género, sensación («que te dejan pensando»), plataforma («en Netflix»), época, año o «si te gustó [película]». Conviene enlazar el tema con una reseña reciente del canal para llevar tráfico entre formatos.
- Mezcla de títulos conocidos (generan confianza) y menos conocidos (generan guardados).
- Nota de IMDb de 6,5 o más, salvo que el tema pida otra cosa.
- Preferir películas estrenadas en Chile (cines o streaming).
- Descartar biografías, documentales y películas centradas en personas reales famosas, porque no se pueden presentar sin nombrarlas.
- Si la historia depende de que el protagonista sea un menor en peligro, avisar al proponerla.
- Si no se puede confirmar la nota de una película en al menos 1 fuente fechada, cambiarla por otra.

## Verificación de datos (obligatoria)
- Título usado en Chile y Sudamérica (cartelera chilena, prensa chilena como La Tercera o Emol, JustWatch Chile o los «también conocida como» de IMDb), título original y año.
- Nota de IMDb revisada el mismo día de la entrega, con un decimal y con la fecha de consulta, porque cambia con el tiempo.
- Si IMDb bloquea la lectura (en las sesiones en la nube suele estar bloqueado), usar resultados de búsqueda que muestren la nota de IMDb (Simkl, Ratingraph, Yidio, MovieMeter, prensa) y anotar fuente y fecha. Si las fuentes no coinciden, usar la más reciente o la de más votos, y marcar la nota como «a confirmar en IMDb antes de publicar».
- Plataforma donde se ve en Chile confirmada en 2 fuentes (la propia plataforma, JustWatch Chile u otra). No va en la imagen: va en la descripción.
- Género y premisa confirmados en 2 fuentes (IMDb, Letterboxd, Rotten Tomatoes, FilmAffinity o Wikipedia). Se usan para el prompt de la imagen y la descripción, no en el texto de la imagen.

## Texto de cada imagen (igual a la referencia del canal)
- **Imagen de película, 3 líneas:**
  - «#[posición]»
  - «[Título en Chile]  [año]» en la misma línea (si no cabe, se corta en los dos puntos o a la mitad del título, y el año va al final de la segunda línea).
  - «⭐ [nota] IMDb», con coma decimal (8,5).
- **Portada:** el gancho en 1 o 2 líneas cortas, en mayúsculas.
- **Cierre:** «¿Cuál ves primero?» y debajo, en pequeño, «¿O cuál le falta a la lista?».
- **Estilo fijo:** letra Lilita One (en `fuentes/`), blanca, inclinada como cursiva, con contorno negro grueso y sombra suave. Bloque centrado al 43 % del alto, siempre a la misma altura en las 12 imágenes. Estrella dorada dibujada, no emoji.
- Sin nombres de actores, directores ni otras personas reales famosas en ninguna parte. Tampoco nombres de personajes.
- **El texto nunca lo escribe el generador de imágenes,** porque la IA deforma las letras. Lo pone `componer_carrusel.py`.
- **Zona segura:** el texto queda entre el 30 % y el 55 % del alto, bajo la barra superior de TikTok, lejos de los botones del lado derecho y fuera del cuarto inferior, donde aparece la descripción.

## Imágenes de fondo (generadas con IA)
- Formato vertical 9:16. Se generan sin texto y después se recortan a 1080 x 1920.
- Prohibido usar pósters, fotogramas, tráileres o cualquier imagen oficial de la película sacada de la web.
- Cada imagen evoca la premisa con una escena literal que se entiende a primera vista (una nave a la deriva, un barco en la tormenta, un bosque prohibido), sin copiar la composición del póster oficial.
- Sin actores ni parecidos con actores, sin personajes reconocibles, sin trajes, cascos, logos, emblemas ni símbolos característicos de la película o la saga. Las personas, si aparecen, son adultos pequeños, de espaldas o en silueta.
- Sin armas apuntando a personas, sin sangre ni violencia explícita.
- La franja entre el 30 % y el 55 % del alto queda tranquila (cielo, bruma o zona oscura) para el texto. El motivo principal va en el tercio inferior.
- **El estilo lo da cada película, nunca uno genérico ni una paleta fija.** Antes de escribir el prompt, definir su dirección de arte a partir de la propia película (verificada en 2 fuentes, como la premisa):
  - **Técnica:** la de la película. Animación stop motion → textura artesanal de miniatura; animación 3D → render 3D suave; acción real → aspecto fotográfico de cine; anime → ilustración tipo anime.
  - **Paleta:** los colores que dominan la película (por ejemplo, ocres y dorados de un desierto; azules fríos y neón de una ciudad nocturna; verdes húmedos de un bosque; grises lavados de un mundo en ruinas).
  - **Luz y textura:** la atmósfera de su género (grano y contraste duro en terror; luz cálida y limpia en animación familiar; luz épica y dramática en aventura; noche con brillos en thriller).
  - **Época y lugar:** los de la historia (Grecia antigua, ciudad contemporánea, espacio profundo).
- Inspirarse en la identidad visual sin copiarla: nada de pósters, encuadres icónicos, personajes, trajes, logos ni símbolos de la saga.
- **Portada y cierre** son del canal: la sala de cine con el Espectador (chaqueta mostaza, butacas carmesí). Toman la paleta de la portada del canal, no la de una película.
- **Lo que une el carrusel** es el texto (misma letra, tamaño y altura) y el marco de portada y cierre. Cada película conserva su propio look.
- Un prompt por imagen, en inglés: estilo propio de la película + escena + franja libre para el texto + prohibiciones. En `prompts.json` cada imagen lleva su campo `estilo`. Ejemplo para una épica antigua:
  `Epic live-action cinematic look, 35mm film still feel, stormy Aegean palette of deep navy, slate grey and bronze, lightning-lit contrast. Vertical 9:16. Scene: [...]. The band from 30% to 55% of the image height is calm with no important detail, reserved for text added later. No text, no letters, no logos, no watermarks, no recognizable people, no weapons.`

### Generadores (en orden de preferencia)
0. **Cloudflare Workers AI (gratis, un solo paso, recomendado).** Escribir `prompts.json` (formato en la cabecera de `generar_fondos.py`) y ejecutar:
   `python3 .claude/skills/listados-cine-tiktok/generar_fondos.py prompts.json fondos/`
   - Modelo FLUX.2 klein 4B. Cada imagen usa el campo `estilo` de su película; no hay referencia común entre películas. Para rehacer solo algunas: `--solo 03,07`.
   - Cuenta gratis de Cloudflare: 10.000 neuronas al día, se renuevan a las 00:00 UTC. Un carrusel de 12 imágenes usa unas 4.000.
   - Token de API con permiso «Workers AI», guardado como secreto de red del entorno (host `api.cloudflare.com`, Bearer). ID de cuenta en `CF_ACCOUNT_ID` o en el archivo `cloudflare_account_id` junto al script (no se sube a git).
   - Si el cupo del día se acaba (error 429), seguir con el siguiente generador o esperar al día siguiente.
   - `freellmapi` y `OmniRoute` usan estos mismos cupos gratis por detrás; no hacen falta como intermediarios.
0b. **Gemini (pago por imagen, solo si el usuario lo aprueba):** `--motor gemini`. Requiere clave de Google AI Studio con facturación, como secreto de red (host `generativelanguage.googleapis.com`, encabezado `x-goog-api-key`).
1. **ElevenLabs** (`creative_create_flow`, `creative_add_flow_node` con `gpt-image-2.5-sunburst`, `aspect_ratio` «9:16», `resolution` «2K», luego `creative_run_flow_nodes` con `generations_count` 1). Si el plan gratis llega a su límite diario (error `free_tier_image_limit_reached`), seguir con el siguiente.
2. **Canva** (`generate-image` con `aspectRatio` `PORTRAIT_9_16`). Lanzar de a 3 o 4 trabajos; si alguno falla por límite, reintentar ese solo.
3. Si ninguno tiene cupo, entregar los prompts en el guion para generarlos después y avisar al usuario.
- Revisar cada imagen antes de componer: sin letras, sin personajes reconocibles, franja de texto despejada. Si falla, volver a generar solo esa.

## Composición final (script)
1. Guardar los fondos como `fondos/01.png` … `fondos/12.png` (01 portada, 02 = #10 … 11 = #1, 12 cierre).
2. Escribir `carrusel.json` junto a la carpeta `fondos/` (formato en la cabecera de `componer_carrusel.py`).
3. Ejecutar: `python3 .claude/skills/listados-cine-tiktok/componer_carrusel.py carrusel.json salida/`
4. Revisar la hoja de contacto de las 12 imágenes: texto legible, sin cortes, misma altura en todas.
5. Guardar todo en `videos tiktok/listados/AAAA-MM-DD-[tema]/` y enviar las 12 PNG al usuario.

## Audio
- Una sola pista instrumental de intriga para todo el carrusel: tensión suave, misterio, sin voces ni letra.
- En carruseles de fotos se usa una pista de «Sonidos comerciales» de TikTok (o la biblioteca que ofrezca el modo foto). Mejor si es un sonido en tendencia de la semana.
- Nunca usar la banda sonora de las películas ni versiones, remixes o pistas «inspiradas en» sus temas.

## Entrega (paquete completo por defecto)
1. **Las 12 imágenes finales** (PNG 1080 x 1920) con el texto puesto, enviadas como archivos y en orden.
2. **Listado verificado:** las películas en orden, cada una con título en Chile, título original, año, nota de IMDb con fecha y fuente, género, dónde se ve en Chile y las fuentes usadas.
3. **Guion del carrusel (.txt):** notas de producción y, por cada imagen, el texto exacto y el prompt usado. Se envía como archivo, no pegado en la respuesta.
4. **Título del carrusel** (campo de título del modo foto, hasta 90 caracteres): el gancho con palabras de búsqueda, por ejemplo «Las 10 mejores películas de 2026 según IMDb».
5. **Descripción y hashtags:** el gancho, el listado completo (#10 al #1 con título, año y dónde verla), para que aparezca en las búsquedas, y «Contenido hecho con IA». Más 3 a 5 hashtags, por ejemplo #peliculasrecomendadas #quever #listadepeliculas #[género] #[plataforma].
6. **Comentario fijado:** una pregunta abierta y real, como «¿Qué película le agregarías a esta lista?».
7. **Audio:** tipo de pista y palabras clave para buscarla en Sonidos comerciales.
8. **Lista de revisión:**
   - Etiqueta de contenido IA activada.
   - Cifra del gancho igual a la cantidad de películas mostradas.
   - Orden de menor a mayor nota, con la mejor en el #1.
   - Notas de IMDb revisadas el mismo día (o marcadas «a confirmar»).
   - Títulos en su versión para Chile y Sudamérica.
   - Ninguna imagen oficial de la película, ni caras de actores, ni personajes reconocibles, ni logos.
   - Ningún nombre de persona real famosa en ninguna parte.
   - Texto igual en las 12 imágenes: misma letra, tamaño y altura.
   - Audio instrumental de Sonidos comerciales, sin banda sonora de las películas.
   - Listado escrito en la descripción.
   - Comentario fijado publicado.

## Mejoras para el formato carrusel
- **La portada decide todo:** gancho de 4 a 7 palabras con la cifra y una palabra de búsqueda («2026», «IMDb», «Netflix»). Es lo único que se ve antes de deslizar.
- **Imagen 2 fuerte:** el #10 debe ser un título conocido, para que quien desliza una vez siga.
- **Coherencia visual:** mismo bloque de texto en las 12 y cada fondo fiel al look de su película: quien la vio la reconoce sin necesidad de póster.
- **Dato útil fuera de la imagen:** plataforma y género van en la descripción y en el comentario fijado; la imagen queda limpia como la referencia.
- **Cierre que invita a guardar:** la pregunta abierta genera comentarios; en la descripción se puede sugerir «Guárdalo para tu próximo maratón» (sin pedir nada a cambio).
- **Publicar en horario de alta actividad en Chile** (tarde-noche) y responder los primeros comentarios en la primera hora.

## Calendario
- 1 carrusel cada 10 publicaciones, aproximadamente; el resto son reseñas.
- Preferir temas que conecten con la última reseña publicada («Si te gustó…») o con estrenos y lo más visto de la semana en Chile.

## Medición
Cuando el usuario traiga datos de TikTok Studio, comparar los carruseles con las reseñas en guardados, compartidos, visitas al perfil y seguidores nuevos. Revisar qué temas y ganchos de portada traen más seguidores, y si los carruseles aumentan las vistas de las reseñas publicadas después. Proponer qué repetir y qué ajustar.

## Política del canal
- Misma cuenta y mismas reglas que las reseñas: 100% cine, 100% hecho con IA, siempre con la etiqueta de contenido IA.
- Se piden opiniones reales del público, nunca interacción a cambio de algo.
