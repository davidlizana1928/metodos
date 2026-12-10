---
name: listados-cine-tiktok
description: "Genera carruseles de fotos para TikTok con listados de películas: datos verificados, nota IMDb, 11 imágenes finales (portada + top 10) con fondo IA y el texto del canal ya puesto (#, título + año, ⭐ nota IMDb), descripción y hashtags. Usar al pedir «listado de [tema]», «carrusel de [tema]», «top de [tema]» o «/listado tiktok»."
---

# Listados de cine para TikTok (carrusel de fotos)

Genera un carrusel de fotos con un listado de películas para la misma cuenta de TikTok de cine 100% IA que publica las reseñas. Es un formato minimalista: entrega lo que el público busca, una lista para elegir qué ver. Su objetivo es el alcance (guardados, compartidos, visitas al perfil y seguidores nuevos que después llegan a las reseñas), no la monetización.

**Se publica como carrusel de imágenes, no como video.** La entrega principal son las 11 PNG finales (portada + top 10) (1080 x 1920), con el texto ya puesto y listas para subir.

## Cuándo usar
- «Listado de [tema]», «Carrusel de [tema]», «Top de [tema]» o «/listado tiktok».
- Cuando el calendario de publicaciones indica que toca un carrusel (1 de cada 10 publicaciones, aproximadamente).

## Reglas de autorización y cupo
- **No se generan imágenes sin autorización explícita de la persona usuaria en la sesión.** `generar_fondos.py` exige la bandera `--autorizado` y sin ella no llama a ningún servicio.
- El cupo gratis de Cloudflare se renueva a las 00:00 UTC. Usar `--max N` para repartir la generación en lotes y volver a ejecutar el mismo comando después: lo que ya existe se salta.

## Estructura fija del carrusel (11 imágenes)
1. **Portada** (`tipo: portada`): una imagen interesante sobre el tema que pide la persona usuaria, con el gancho en texto. No es obligatorio que aparezca la sala de cine ni el Espectador. La cifra del gancho coincide con las películas mostradas.
2. **#10 al #1:** una película por imagen, en cuenta regresiva y de menor a mayor nota de IMDb. La mejor queda al final. Si dos notas empatan, va arriba la de más votos.
El cierre ya no va: no se genera imagen de cierre. Nunca pedir interacción a cambio de algo.

## Selección de películas
- Un solo tema claro: género, sensación, plataforma, época, año o «si te gustó [película]». Conviene enlazar con una reseña reciente del canal.
- Mezcla de títulos conocidos (confianza) y menos conocidos (guardados).
- Nota de IMDb de 6,5 o más, salvo que el tema pida otra cosa.
- Preferir películas estrenadas en Chile (cines o streaming).
- Descartar biografías, documentales y películas centradas en personas reales famosas.
- Si la historia depende de un menor en peligro, poner `aviso` en su ficha de `carrusel.json` y avisar al proponerla.

## Verificación de datos (obligatoria)
- Título en Chile y Sudamérica, título original y año (cartelera o prensa chilena, JustWatch Chile o «también conocida como» de IMDb).
- **Búsqueda de notas, en este orden:**
  1. Una búsqueda por película con `WebSearch` en modo estándar: «[título original] [año] IMDb rating».
  2. Si el resultado es flojo, desactualizado o contradictorio, repetir en modo extendido.
  3. Cruzar al menos **2 fuentes** distintas (RatingGraph, Simkl, Yidio, MovieMeter, CinemaHook, DKNetwork, ComicBasics, Koimoi, Criterion Forum u otras que citen IMDb). Anotar cada cifra con su fuente en `fuentes_nota`, por ejemplo «Yidio 6,8».
  4. Usar la nota con **más votos** como principal. Si las fuentes difieren, dejar `aviso` en la ficha con las cifras encontradas y marcar «confirmar en IMDb».
  5. Sitios que no son IMDb (MUBI, FilmAffinity, Letterboxd, Metacritic) **no** cuentan como nota de IMDb. Se citan aparte o se omiten.
  6. Fuentes sin cifra o sin atribución (p. ej. Simkl sin indicar de dónde sale) no cuentan.
- IMDb suele bloquear lecturas automáticas: nunca se verifica IMDb directo desde el script. La confirmación final la hace la persona usuaria en la app.
- `fecha_nota` es la fecha de consulta (AAAA-MM-DD) de la búsqueda, no la de la película. Las notas cambian: confirmar el mismo día de la entrega.
- Plataforma en Chile confirmada en 2 fuentes; si no, el campo `plataforma` queda vacío. No va en la imagen, sí en la descripción.
- Género y premisa confirmados en 2 fuentes (IMDb, Letterboxd, Rotten Tomatoes, FilmAffinity o Wikipedia).

## Texto de cada imagen (igual a la referencia del canal)
- **Película, 3 líneas:** «#[posición]» / «[Título en Chile]  [año]» (si no cabe, se corta en los dos puntos o a la mitad) / «⭐ [nota] IMDb» con coma decimal (8,5).
- **Portada:** el gancho en 1 o 2 líneas cortas, en mayúsculas.
- **Estilo fijo del texto:** Lilita One (en `fuentes/`), blanca, inclinada, contorno negro y sombra. Bloque centrado al 43 % del alto, misma altura en las 11.
- Sin nombres de actores, directores ni personajes en ninguna parte.
- El texto **nunca** lo escribe el generador de imágenes: lo pone `componer_carrusel.py`.
- **Zona segura:** el texto va entre el 30 % y el 55 % del alto, lejos de los botones de TikTok y fuera del cuarto inferior.

## Estilo de cada fondo: lo da la película
- **Nunca una paleta fija ni un estilo genérico del canal** (la portada sale del tema que pide la persona usuaria). Cada película define su dirección de arte: técnica, paleta, luz, época y género.
- Las fichas viven en `fichas_estilo.json`, una por película, verificadas en 2 fuentes (crítica, making-of, tráiler oficial).
- `aplicar_fichas.py` copia cada ficha a `prompts.json`. `validar_carrusel.py` rechaza un carrusel con la paleta genérica del canal en una película, o con el mismo estilo en dos películas.
- Inspirarse sin copiar: nada de pósters, encuadres icónicos, logos ni símbolos de la saga.
- **Caracterizar el mundo de la película, no el diseño exacto de sus personajes.** Ejemplo, Toy Story 5: juguetes gastados de vaquero, astronauta de lata y muñeca de tela, en un cuarto de niño. Así se logra un look reconocible sin copiar a Woody o Buzz, que son propiedad de Disney/Pixar y generan riesgo de reclamo o de retiro de la cuenta.
- Si la persona usuaria pide acercarse más a un personaje protegido, advertir del riesgo antes de generar y pedir su decisión.
- **Portada:** su estilo sale del tema que pide la persona usuaria, no de la ficha del canal (el validador avisa si detecta la paleta genérica del canal). Escribe en `prompts.json` un estilo propio (técnica, paleta, luz, época) y una escena llamativa sobre el tema. Dejar franja libre en el 30–55 % para el gancho.
- Un prompt por imagen, en inglés. Cada escena es literal, con franja libre para el texto y prohibiciones (sin texto, sin logos, sin personas reconocibles, sin armas, sin sangre).

## Parámetros vigentes (desde 2026-12-10)
- **11 imágenes:** portada + top 10. **No hay cierre** ni imagen de cierre.
- **Portada:** estilo y escena según el tema que pide la persona usuaria.
- **Notas:** búsqueda reforzada (ver Verificación) y aviso cuando las fuentes difieren.
- **Personajes:** caracterizar el mundo de la película sin copiar diseños protegidos.
- **Entrega:** 11 PNG, descripción copiable y 5 hashtags en el chat.

## Flujo de producción (en orden)
1. **Listado verificado:** llenar `carrusel.json` (con `titulo_carrusel`, `gancho_descripcion`, `comentario_fijado`, `hashtags`, y por película `nota`, `fecha_nota`, `fuentes_nota`, `plataforma` si está verificada, `aviso` si aplica).
2. **Fichas de estilo:** completar `fichas_estilo.json` para las películas nuevas y ejecutar `python3 .claude/skills/listados-cine-tiktok/aplicar_fichas.py CARPETA`.
2b. **Revisión de prompts (antes de gastar cupo):** `python3 .claude/skills/listados-cine-tiktok/revisar_prompts.py CARPETA/prompts.json`. Un ❌ (persona sin cuerpo completo ni cabeza visible) detiene la generación. Los ⚠️ (persona pequeña, de espaldas, manos, caras, multitudes) se revisan a mano. Con `--solo NN` se revisa solo una imagen.
3. **Fondos** (solo con autorización): `python3 .claude/skills/listados-cine-tiktok/generar_fondos.py CARPETA/prompts.json CARPETA/fondos/ --autorizado --max 4` y repetir hasta completar las 11. Motor por defecto: Cloudflare Workers AI (gratis). Gemini (`--motor gemini`) solo si la persona usuaria lo aprueba, porque cobra por imagen.
3b. **Revisión visual (obligatoria):** abrir cada fondo y revisar que las personas tengan cabeza, manos y cuerpo completos; que los objetos tengan forma coherente; que no haya letras, logos ni personajes reconocibles; que la zona 30–55 % esté calma y que el estilo corresponda a la película. Registrar con `python3 .claude/skills/listados-cine-tiktok/revisar_fondos.py CARPETA --aprobar NN,NN` o `--rechazar NN --nota "motivo"`. Consultar el estado con `revisar_fondos.py CARPETA`.
   - Un fondo rechazado se regenera con su prompt corregido: `generar_fondos.py ... --autorizado --rehacer --solo NN`. Al regenerarlo vuelve a quedar sin revisar.
   - La persona usuaria también puede hacer su revisión propia antes de componer, como hasta ahora.
4. **Texto:** `python3 .claude/skills/listados-cine-tiktok/componer_carrusel.py CARPETA/carrusel.json CARPETA/salida/`
5. **Validación:** `python3 .claude/skills/listados-cine-tiktok/validar_carrusel.py CARPETA`. Corregir cada ❌ y revisar cada ⚠️.
6. **Descripción:** `python3 .claude/skills/listados-cine-tiktok/generar_descripcion.py CARPETA` genera `titulo.txt`, `descripcion.txt` y `comentario.txt`, con el listado en el mismo orden que las imágenes.
7. **Revisión final:** recorrer `lista-revision.md`.
8. **Entrega** y guardado en `videos tiktok/instrucciones/AAAA-MM-DD-listado-[tema]/`.

La carpeta del carrusel se llama `AAAA-MM-DD-listado-[tema]` dentro de `videos tiktok/instrucciones/`, según la convención del repo.

Dependencias opcionales: `tesseract-ocr` y `tesseract-ocr-spa` (para revisar letras en los fondos; sin ellas el validador lo avisa), y `pillow` para componer.

## Herramientas de la skill
- `generar_fondos.py`: genera los fondos (`--autorizado`, `--max`, `--solo`, `--rehacer`, `--referencia`, `--motor`).
- `componer_carrusel.py`: pone el texto sobre los fondos y entrega las 11 PNG.
- `validar_carrusel.py`: revisa cantidad, orden, notas, fuentes, estilos, archivos, tamaños y letras en los fondos.
- `generar_descripcion.py`: título, descripción y comentario desde `carrusel.json`.
- `aplicar_fichas.py`: pasa el estilo de `fichas_estilo.json` a `prompts.json`.
- `revisar_prompts.py`: revisa las escenas antes de generar (personas sin cabeza o cuerpo completo, riesgos de deformación).
- `revisar_fondos.py`: registra la revisión visual de cada fondo (`revision_fondos.json`). `componer_carrusel.py` no compone sin ella (salvo `--sin-revision`).
- `lista-revision.md`: la lista final antes de publicar.
- `cloudflare_account_id`: ID de la cuenta de Cloudflare (no se sube a git; ver `.gitignore`).

## Entrega (paquete completo por defecto)
1. **Las 11 PNG finales** en orden (portada + top 10), enviadas como archivos.
2. **Listado verificado:** películas en orden, título en Chile, título original, año, nota con fecha y fuentes, género y plataforma si está verificada.
3. **Guion (.txt):** notas de producción y, por imagen, el texto y el prompt usados.
4. **Descripción para TikTok y 5 hashtags, en el chat y copiables:** se muestran dentro de un bloque de código, generados con `generar_descripcion.py`. Incluyen el gancho, el listado #10 a #1 con título y año, «Guárdalo para tu próximo maratón.», «Contenido hecho con IA.» y exactamente 5 hashtags.
5. **Comentario fijado** (`comentario.txt`).
6. **Audio:** tipo de pista y palabras clave en Sonidos comerciales.
7. **Lista de revisión** marcada.

## Calendario y medición
- 1 carrusel cada 10 publicaciones, aproximadamente. Preferir temas conectados con la última reseña o con estrenos de la semana en Chile.
- Cuando el usuario traiga datos de TikTok Studio, comparar carruseles y reseñas en guardados, compartidos, visitas al perfil y seguidores nuevos. Proponer qué repetir y qué ajustar.

## Política del canal
- 100% cine, 100% hecho con IA, siempre con la etiqueta de contenido IA.
- Opiniones reales del público, nunca interacción a cambio de algo.
