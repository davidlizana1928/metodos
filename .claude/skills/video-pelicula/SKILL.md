---
name: video-pelicula
description: Crea el video de TikTok de una película (9:16, 70-90 s) en el estilo Sci-Fi Sitcom Toon (lemo-opuscar) y, solo si ese motor falla, en 2D con volumen con HyperFrames; voz Alex, firma del canal (sala de cine, «Imagina que…», «Se trata de…»), paleta y ritmo según la película. Parte del guion de la skill guion-pelicula, valida ritmo y look de forma automática y exporta a «videos tiktok/exportables». Usar al pedir «video de [título]», «reseña y video de [título]», «analiza esta referencia» o «actualiza el estilo».
---

# Video película · modo eficiente

Meta: **5 videos al día sin saturar el uso**, con calidad profesional. Los scripts hacen el trabajo pesado; Claude escribe las escenas y decide.

## Motores

1. **Sci-Fi Sitcom Toon (predeterminado):** `videos tiktok/motor-toon/` sobre la librería lemo-opuscar. Mandan `ESTILO.md` §0 y `~/lemo-opuscar/styles/scifi-toon/STYLE.md` (invariantes del dibujo).
2. **2D con volumen en HyperFrames (respaldo):** `videos tiktok/motor/`. Mandan `ESTILO.md` §1-§7. Solo entra si el toon no logra producir el MP4.

**El toon se fuerza siempre (decisión del usuario, 04-12-2026):** la validación nunca lo rechaza. Los avisos de look (contraste, saturación, luminosidad) y de imagen quieta se corrigen en máx. 2 rondas si se puede; si siguen, se exporta igual y la entrega lleva una línea con el aviso. Las películas oscuras (terror, noche) quedan fuera de rango por diseño y no son motivo de cambio.

**Cuándo pasar al respaldo:** solo por una falla técnica del toon que siga después de 2 intentos: un script que se cae (preparar, crear, revisar o exportar) o un render que no deja archivo. Nunca por validación. Se rehace el video en el respaldo con el mismo guion (la voz ya generada se reutiliza) y el mensaje final dice que se usó el respaldo y por qué. Si el respaldo también falla, la ejecución se detiene y el mensaje final explica el motivo. Un video de menos de 61 s no se entrega: se alargan los planos o el guion y se exporta de nuevo.

## Presupuesto por video (no superarlo)

- **1 lectura** de `ESTILO.md` §0 y de `STYLE.md` por sesión. El resto de `ESTILO.md` y `references/notas-tecnicas.md`, solo al pasar al respaldo. No leer el resto de la librería (AGENTS, DIRECTOR, demo) ni documentación salvo que algo falle.
- **Máx. 3 hojas de revisión** mirada por video (`revision.jpg`, 270×480). Nunca abrir fotogramas a tamaño completo; si hay una duda puntual, recortar esa zona.
- **Máx. 2 rondas de corrección** por motor antes de exportar. Corregir todo junto, no error por error.
- **Sin borradores en video.** Un solo render, al terminar la revisión automática.
- **Procesos largos** (voz, render) en segundo plano; esperar la notificación, sin bucles de consulta.
- **Respuestas cortas:** resultado, lo que falta y la pregunta (máx. ~12 líneas). No repetir listas ya entregadas.

## Flujo · motor toon (predeterminado)

0. **Sin guion:** usar la skill `guion-pelicula`, que deja `ficha.txt`, `guion-voz.txt`, `guion-visual.txt` y `publicacion.txt` en `videos tiktok/instrucciones/<nombre>/`. Pedido «reseña y video de [título]» = ese paso 0 + este flujo.
1. **Guion:** si el usuario trae guion de voz y guion visual, revisar solo contra `ESTILO.md` §6.1: «Imagina que…» con la paradoja, un hecho por frase (≤12 palabras), «Se trata de…» + «Si fueras tú, ¿…?», 215-280 palabras y ningún nombre de personaje. Aplicar los cambios directamente y seguir; no esperar visto bueno.
2. **Preparar** (contenedor nuevo): `bash "videos tiktok/motor/instalar.sh"` (instala los dos motores y la librería).
3. **Crear el proyecto** (voz Alex + plantilla + `pelicula.js` con la firma armada):
   `python3 -I "videos tiktok/motor-toon/nuevo.py" <nombre> "videos tiktok/instrucciones/<nombre>/guion-voz.txt" "<TÍTULO EN CHILE>" <año> --genero <género>`
4. **Escribir `motor-toon/proyectos/<nombre>/pelicula.js`** (lo único que se edita por película):
   - `TITULO` (usar `\n` para partirlo), `SUB` (año), `GENERO`, `PALETA` (3 colores del guion visual) y `PORTAL` (caramelo por defecto; solo el portal lo usa).
   - **Formato ref08 (manda; ESTILO §0):** una imagen literal por frase, una palabra clave por frase, un ícono por dato y un plano de detalle cada 4-5 planos. `nuevo.py` ya deja un plano por frase: se reemplaza cada `relleno` por la imagen de esa frase.
   - **Ficha de continuidad:** cada personaje como un objeto (`export const PROTA = {piel, pelo, peinado, top, pant, chal, falda, barba, lentes…}`) usado siempre con `persona({...PROTA, x, y, pose, brazos, look, boca, ceja, lid, blink, temblor, holo})`. `PROTA` se exporta: `motor.js` lo asoma en la pantalla del cine durante el gancho.
   - **`ESCENAS`:** una función por lugar `(t, u) => { … }` con `cielo`, `ventana`, `sillon`, `silla`, `mesa`, `lampara`, `emisor`, `persona` y las primitivas de `toon.js` (`shape`, `fillOnly`, `stroke`, `ell`, `rr`, `rect`, `spline`, `dot`, `text`). Colores planos con sombra dura; paleta de 3-5 colores por lugar. Acción de los personajes con `window.q(t)` (12 fps).
   - **Íconos (campo ÍCONO):** `icono(tipo, x, y, t, window.T(frase, 'palabra'), {num, dentro, cola, dir, s})` de `iconos.js` dentro de la escena; entra con un pop en la palabra exacta. Tipos: `calendario`, `burbuja`, `cerebro`, `pregunta`, `exclamacion`, `flecha`, `corazon`, `bombilla`, `candado`, `billete`, `tv`. Junto al sujeto, sin tapar caras ni las letras de arriba (y < 520).
   - **Detalle (campo IMAGEN «DETALLE»):** mismo lugar con la cámara a zoom 2-3 sobre manos, un objeto o una pantalla (`cam: [x, y, 2.2, 2.5]`); `hand` de `cara.js` para las manos.
   - **`PLANOS`:** `{frase, escena, cam: [cx, cy, zoomA, zoomB], wipe, tag: ['LUGAR · TIEMPO', 'dato'], musica, temblor, sfx: [[nombre, dt]]}`. `tag` solo para la cabecera de lugar y tiempo, nunca un rol de persona u objeto. Una entrada por frase (las de menos de 1,2 s pueden compartir). Las escenas reciben `(t, u, p)`: una misma función de lugar puede mostrar imágenes distintas según `p.frase`. El primer plano empieza en la frase 3 (antes va la sala); la sala final empieza sola en «Se trata de». `wipe: true` = remolino del portal al cambiar de lugar o tiempo; si no, corte duro. Un cambio visual cada ~ritmo del género (ESTILO §5): si un plano dura más, agregar dentro un gesto, un objeto o un movimiento.
   - Gramática del estilo: primer plano de reacción después de cada imagen absurda, `temblor` en la palabra clave, `musica: 'silencio'` en la revelación.
   - **Coherencia con el guion (ESTILO §0, ref07):** todo lo que se dibuja sigue lo que cuenta la voz, el ambiente de la escena y el contexto de la historia; nada decorativo. De 3 a 4 lugares, cada uno usado al menos 2 veces; cuando la historia cambia, el mismo lugar cambia de luz o color (una opción de la función de la escena, p. ej. `{ verde: true }`).
   - **Vida de fondo, solo si el guion la justifica** (campo VIDA del guion visual): elementos que no paran con `vida.js` (`monitor`, `flujo`, `dudas`, `contador`, `barra`, `reloj`, `luces`) o propios, únicamente cuando salen de lo que dice la voz o del ambiente de esa escena. Si VIDA dice «ninguno», no se agrega nada.
   - **`CLAVES`:** las palabras del guion visual (campo CLAVE) que salen como remate grande, cursiva y en color; **una por frase**, nunca un nombre.
   - Referencia completa: la `pelicula.js` de ejemplo en `motor-toon/plantilla/` y las de `motor-toon/proyectos/*/`. El gancho (protagonista asomado) y el cierre (título en un televisor con estática) los arma `motor.js`: no se escriben.
5. **Revisar** (≈5 s: eventos + fotogramas + ritmo + look + hoja):
   `python3 -I "videos tiktok/motor-toon/revisar.py" "videos tiktok/motor-toon/proyectos/<nombre>"`
   También avisa de las frases sin plano propio o sin palabra clave (formato ref08): corregirlas en la misma ronda.
   Los avisos de look y quietud no bloquean: corregir en máx. 2 rondas lo que se pueda (sin cambiar la paleta de la película) y exportar igual. Mirar `revision.jpg` una vez contra ESTILO §0, §7.1 b/c y el registro de errores. Exportar sin esperar aprobación; la hoja queda en el proyecto como respaldo.
6. **Exportar** (≈1,5 min, en segundo plano; render + mezcla + validación + vista previa):
   `python3 -I "videos tiktok/motor-toon/exportar.py" "videos tiktok/motor-toon/proyectos/<nombre>" <nombre>`
7. **Entregar** (ver «Entrega»).

## Flujo · respaldo 2D con volumen (solo si falla el toon)

Mismos pasos 0, 1, 2 y 7; cambian del 3 al 6:

3. **Crear:** `python3 -I "videos tiktok/motor/nuevo.py" <nombre> "videos tiktok/instrucciones/<nombre>/guion-voz.txt" "<TÍTULO EN CHILE>" <año> --genero <género>` y copiar la PALETA del guion visual a `build.py`.
4. **Escribir las escenas** en `motor/proyectos/<nombre>/build.py`: completar `HISTORIA` (una entrada por escena del guion visual: frase inicial, función, cámara) y los personajes. Reutilizar antes de dibujar:
   - `motor/biblioteca/escenarios.py`: living día/noche, exterior de playa, calle con cine.
   - `motor/biblioteca/svgkit.py`: `persona` (de pie, sentada, arrodillada; holograma), `sillon`, `silla`, `mesa`, `lampara_pie`, `planta`, `lluvia`, `espectador_pie`, `sala_cine`.
   - Escenas de videos anteriores en `motor/proyectos/*/build.py` (ej.: comedor, cocina, terraza, pared de fotos en Marjorie Prime).
   - `ensamble.Video`: `plano`, `banner` (palabra exacta que dice la voz), `gancho_html`, `tarjeta_html`, `tw`, `ficha()` (máx. una cada 10 s).
   Paleta en `Video(paleta=…)`, ritmo con `Video(genero=…)` (ESTILO §5) y ficha de continuidad al principio de `build.py` (ESTILO §7.1 b). Los campos del guion visual propios del toon (PORTAL, MÚSICA, CORTE, REACCIÓN, VIDA, CLAVE) se ignoran.
5. **Revisar:** `python3 -I "videos tiktok/motor/revisar.py" "videos tiktok/motor/proyectos/<nombre>" --sala 0-<fin sala inicial>,<inicio sala final>-<total>`. Marca ritmo (huecos mayores al del género, con el plano y el arreglo) y coherencia (personajes sin ficha de continuidad, Espectador fuera de la sala, fichas a menos de 10 s, falta de paleta). Mismo criterio que en el toon: corregir lo marcado en máx. 2 rondas, mirar la hoja una vez y exportar aunque queden avisos.
6. **Exportar:** `python3 -I "videos tiktok/motor/exportar.py" "videos tiktok/motor/proyectos/<nombre>" <nombre> --sala ...` (en segundo plano). Si queda un aviso de quietud en un tramo y aún hay ronda de corrección, subir el movimiento de ese plano y exportar de nuevo.

Problemas técnicos conocidos del respaldo (red y HeyGen, GSAP y transform, svgOrigin, contraste de la sala): `references/notas-tecnicas.md`. Los comandos de HyperFrames van con `NODE_USE_ENV_PROXY=1` (los scripts ya lo ponen).

## Entrega (solo tres cosas)

1. **Video:** el MP4 que deja `exportar.py`.
2. **Texto de descripción:** solo la descripción de `instrucciones/<nombre>/publicacion.txt`, sin hashtags.
3. **Texto de hashtags:** solo los 5 hashtags de `instrucciones/<nombre>/publicacion.txt`, en una línea.

Si se usó el respaldo o quedaron avisos de validación, una línea más por cada uno (motivo o qué marcó). No copiar a `exportables/`, no hacer commit ni push y no enviar vista previa ni hoja de revisión, salvo que el usuario lo pida.

## Reglas que no se negocian

- **Entregable:** solo el video MP4, el texto de descripción y el texto de hashtags (más el aviso de respaldo si aplica).
- **Sin aprobación:** la skill corre de principio a fin sin pedir confirmación.
- **Motor:** el toon siempre, forzado: la validación nunca lo rechaza; el respaldo solo por falla técnica («Cuándo pasar al respaldo»). Sin fondos con IA ni pintura digital (descartados por el usuario).
- **Firma:** sala de cine al inicio y al final; tarjeta del título en «Se trata de». **El Espectador solo aparece en la sala.**
- **Duración:** 61 s mínimo, 70-90 s objetivo. **Voz:** Alex (`em_alex`), generada; la del usuario solo si la entrega.
- **Texto en pantalla:** en el toon, las letras de arriba en todo el video (ESTILO §0: dos líneas, remate grande en cursiva, las arma `motor.js`); en el respaldo, solo palabras de énfasis (banner) en la palabra exacta, sin subtítulos continuos. Sin rótulos de rol sobre personas ni objetos (ESTILO §4).
- **Contenido:** reglas de la sección 2 de `guion-pelicula` (sin caras reales, sin menores, sin spoilers, sin nombres de personajes ni de actores en voz ni en pantalla). **Sin imágenes de la película** (fotogramas, pósters, escenas, logos), aunque las entregue el usuario: derechos de autor.
- **Personaje icónico** (superhéroes, sagas): nunca su nombre ni su alias en subtítulo, banner, ficha o tarjeta; la voz lo describe. Se dibuja como figura original de su arquetipo, con vestuario propio y la paleta de la película, sin emblema, logotipo, diseño de traje, máscara ni colores del personaje. Al mirar `revision.jpg`: si se reconoce sin la voz, rediseñarlo antes de exportar.
- **Nunca copiar** personajes, colores, frases ni objetos de series o películas existentes.

## Referencias y estilo

- **Referencia nueva** (pasos completos en `references/notas-tecnicas.md` §5):
  1. Si no dijo qué le gusta, preguntarlo antes de analizar. Copiarla a `referencias/AAAA-MM-DD-refNN.mp4`.
  2. Medir: `npx hyperframes measure cuts|look`, silencios (`ffmpeg silencedetect`), una hoja `ffmpeg fps=1,tile` y el texto en pantalla. Si la transcripción no descarga su modelo, leer las letras con OCR (`tesseract -l spa`).
  3. Anotar en `referencias/GUSTOS.md` lo que le gusta, lo que no y lo que no se toma; nunca copiar personajes, logos, música ni contenido, solo la técnica.
  4. Llevar la regla medible a `ESTILO.md` §0 (lo visual del toon) o §6.2 (el guion) y subir la versión; si la regla necesita código, cambiar `motor-toon/plantilla/` y probarlo con `revisar.py` en un proyecto de prueba.
- Error nuevo que marque el usuario: corregirlo en todo el video y sumarlo al registro de errores de `ESTILO.md`.
- **Skills de la cuenta (claude.ai), en el repositorio:** después de cambiar una skill, `ESTILO.md` o `motor-toon/`, correr `python3 -I "videos tiktok/skills-cuenta/construir.py"` y entregar los .md que salen ACTUALIZADO (`guion-pelicula.md`, `video-pelicula.md`, `motor-toon.md`): un archivo por skill, sin el respaldo 2D.
