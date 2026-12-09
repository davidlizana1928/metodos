---
name: video-pelicula
description: Crea el video de TikTok de una película (9:16, 70-90 s) en el estilo Sci-Fi Sitcom Toon (lemo-opuscar); voz Alex, firma del canal (sala de cine, «Imagina que…», «Se trata de…»), paleta y ritmo según la película. Parte del guion de la skill guion-pelicula, instala el motor con la skill motor-toon, valida ritmo y look de forma automática y exporta el MP4. Usar al pedir «video de [título]», «reseña y video de [título]», «analiza esta referencia» o «actualiza el estilo».
---

# Video película · modo eficiente

> **Versión para la cuenta** (generada desde el repositorio `davidlizana1928/metodos` con `videos tiktok/skills-cuenta/construir.py`): sin el motor de respaldo 2D. ESTILO va en el anexo al final de este archivo; si el repositorio está presente, manda `videos tiktok/ESTILO.md`. El motor se instala con la skill `motor-toon`.

Meta: **5 videos al día sin saturar el uso**, con calidad profesional. Los scripts hacen el trabajo pesado; Claude escribe las escenas y decide.

## Motor

**Sci-Fi Sitcom Toon:** `videos tiktok/motor-toon/` sobre la librería lemo-opuscar. Mandan ESTILO §0 (anexo al final de este archivo) y `~/lemo-opuscar/styles/scifi-toon/STYLE.md` (invariantes del dibujo). Si falta `videos tiktok/motor-toon/`, la skill `motor-toon` lo escribe en el proyecto.

**El toon se fuerza siempre (decisión del usuario, 04-12-2026):** la validación nunca lo rechaza. Los avisos de look (contraste, saturación, luminosidad) y de imagen quieta se corrigen en máx. 2 rondas si se puede; si siguen, se exporta igual y la entrega lleva una línea con el aviso. Las películas oscuras (terror, noche) quedan fuera de rango por diseño y no son motivo de cambio.

**Si el toon falla** por una falla técnica que sigue después de 2 intentos (un script que se cae o un render que no deja archivo): detenerse y decir en qué paso falló. El respaldo 2D con volumen no va en esta versión; solo existe en el repositorio (`davidlizana1928/metodos`). Un video de menos de 61 s no se entrega: se alargan los planos o el guion y se exporta de nuevo.

## Presupuesto por video (no superarlo)

- **1 lectura** del anexo de ESTILO (al final de este archivo) y de `STYLE.md` por sesión. No leer el resto de la librería (AGENTS, DIRECTOR, demo) ni documentación salvo que algo falle.
- **Máx. 3 hojas de revisión** mirada por video (`revision.jpg`, 270×480). Nunca abrir fotogramas a tamaño completo; si hay una duda puntual, recortar esa zona.
- **Máx. 2 rondas de corrección** por motor antes de exportar. Corregir todo junto, no error por error.
- **Sin borradores en video.** Un solo render, al terminar la revisión automática.
- **Procesos largos** (voz, render) en segundo plano; esperar la notificación, sin bucles de consulta.
- **Respuestas cortas:** resultado, lo que falta y la pregunta (máx. ~12 líneas). No repetir listas ya entregadas.

## Flujo · motor toon (predeterminado)

0. **Sin guion:** usar la skill `guion-pelicula`, que deja `ficha.txt`, `guion-voz.txt`, `guion-visual.txt` y `publicacion.txt` en `videos tiktok/instrucciones/<nombre>/`. Pedido «reseña y video de [título]» = ese paso 0 + este flujo.
1. **Guion:** si el usuario trae guion de voz y guion visual, revisar solo contra `ESTILO.md` §6.1: «Imagina que…» con la paradoja, un hecho por frase (≤12 palabras), «Se trata de…» + «Si fueras tú, ¿…?», 215-280 palabras y ningún nombre de personaje. Aplicar los cambios directamente y seguir; no esperar visto bueno.
2. **Preparar** (contenedor nuevo): si no existe `videos tiktok/motor-toon/`, usar la skill `motor-toon` (escribe el motor en el proyecto). Después: `sh "videos tiktok/motor-toon/instalar.sh"` (librería lemo-opuscar, voz Alex, ffmpeg y fuentes).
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

## Entrega (solo tres cosas)

1. **Video:** el MP4 que deja `exportar.py`.
2. **Texto de descripción:** solo la descripción de `instrucciones/<nombre>/publicacion.txt`, sin hashtags.
3. **Texto de hashtags:** solo los 5 hashtags de `instrucciones/<nombre>/publicacion.txt`, en una línea.

Si quedaron avisos de validación, una línea más por cada uno (qué marcó). No copiar a `exportables/`, no hacer commit ni push y no enviar vista previa ni hoja de revisión, salvo que el usuario lo pida.

## Reglas que no se negocian

- **Entregable:** solo el video MP4, el texto de descripción y el texto de hashtags.
- **Sin aprobación:** la skill corre de principio a fin sin pedir confirmación.
- **Motor:** el toon siempre, forzado: la validación nunca lo rechaza. Sin fondos con IA ni pintura digital (descartados por el usuario).
- **Firma:** sala de cine al inicio y al final; tarjeta del título en «Se trata de». **El Espectador solo aparece en la sala.**
- **Duración:** 61 s mínimo, 70-90 s objetivo. **Voz:** Alex (`em_alex`), generada; la del usuario solo si la entrega.
- **Texto en pantalla:** en el toon, las letras de arriba en todo el video (ESTILO §0: dos líneas, remate grande en cursiva, las arma `motor.js`). Sin rótulos de rol sobre personas ni objetos (ESTILO §4).
- **Contenido:** reglas de la sección 2 de `guion-pelicula` (sin caras reales, sin menores, sin spoilers, sin nombres de personajes ni de actores en voz ni en pantalla). **Sin imágenes de la película** (fotogramas, pósters, escenas, logos), aunque las entregue el usuario: derechos de autor.
- **Personaje icónico** (superhéroes, sagas): nunca su nombre ni su alias en subtítulo, banner, ficha o tarjeta; la voz lo describe. Se dibuja como figura original de su arquetipo, con vestuario propio y la paleta de la película, sin emblema, logotipo, diseño de traje, máscara ni colores del personaje. Al mirar `revision.jpg`: si se reconoce sin la voz, rediseñarlo antes de exportar.
- **Nunca copiar** personajes, colores, frases ni objetos de series o películas existentes.

## Referencias y estilo

- **Referencia nueva**:
  1. Si no dijo qué le gusta, preguntarlo antes de analizar. Copiarla a `referencias/AAAA-MM-DD-refNN.mp4`.
  2. Medir: `npx hyperframes measure cuts|look`, silencios (`ffmpeg silencedetect`), una hoja `ffmpeg fps=1,tile` y el texto en pantalla. Si la transcripción no descarga su modelo, leer las letras con OCR (`tesseract -l spa`).
  3. Anotar en `referencias/GUSTOS.md` lo que le gusta, lo que no y lo que no se toma; nunca copiar personajes, logos, música ni contenido, solo la técnica.
  4. Llevar la regla medible a `ESTILO.md` §0 (lo visual del toon) o §6.2 (el guion) y subir la versión; si la regla necesita código, cambiar `motor-toon/plantilla/` y probarlo con `revisar.py` en un proyecto de prueba.
- Error nuevo que marque el usuario: corregirlo en todo el video y sumarlo al registro de errores de `ESTILO.md`.
- **Skills de la cuenta (claude.ai), en el repositorio:** después de cambiar una skill, `ESTILO.md` o `motor-toon/`, correr `python3 -I "videos tiktok/skills-cuenta/construir.py"` y entregar los .md que salen ACTUALIZADO (`guion-pelicula.md`, `video-pelicula.md`, `motor-toon.md`): un archivo por skill, sin el respaldo 2D.

---

# Anexo: ESTILO (extracto de la versión 2.7)

> Sin historial, sin gustos y sin las secciones propias del respaldo 2D (§2-§4 y §7). Si el repositorio está presente, manda `videos tiktok/ESTILO.md`.

## 0. Estilo vigente: Sci-Fi Sitcom Toon (lemo-opuscar) · desde el 30-11-2026

Manda sobre las secciones visuales de abajo (§2-§5 y §7 son del 2D con volumen de HyperFrames, hoy motor de respaldo: solo entra si el toon falla). Siguen vigentes: la firma (§1), la duración (§1.1), la narración (§6, §6.1, §6.1 b, §6.2), la coherencia (§7.1 b), el protagonista ancla (§7.1 c), el ritmo según el género y el registro de errores.

- **Motor:** `videos tiktok/motor-toon/` sobre la librería lemo-opuscar (`~/lemo-opuscar`, estilo `scifi-toon`). Invariantes del estilo: `~/lemo-opuscar/styles/scifi-toon/STYLE.md` (línea gruesa casi negra que "hierve" a 12 fps, colores planos con sombras duras sin degradados, ojos grandes blancos con pupila chica, bocas elásticas, cielos en bandas planas, personajes a 12 fps y cámara a 24 fps, anticipación y squash & stretch).
- **Firma (igual que antes, redibujada):** sala de cine con el Espectador de espaldas y la historia ya en la pantalla → la cámara entra a la pantalla → historia → la cámara sale a la sala → tarjeta del título en «Se trata de» → pregunta final. El Espectador solo aparece en la sala.
- **Voz:** narrador Alex (`em_alex`), sin diálogos del dúo.
- **Formato ref08 (07-12-2026, el que más vistas dio en TikTok; manda en caso de duda):**
  - **Una imagen literal por frase:** lo que dice la voz se ve tal cual en ese plano («cada día hay más sillas» → sillas que se multiplican). 30 a 35 planos en 85-90 s, un corte cada ~2,5 s, siempre al empezar una frase.
  - **Un ícono por dato:** si la frase trae un día, una idea, una duda, un latido o algo que sube o cae, un ícono (`plantilla/iconos.js`: calendario con número, burbuja con un dibujo, cerebro, «?» con rayos, «!», flecha, corazón, bombilla, candado, billete, televisor) entra con un pop en la palabra exacta (`T(frase, 'palabra')`).
  - **Una palabra clave por frase** (`CLAVES`): sale como remate grande, cursiva y en color.
  - **Planos de detalle:** manos, objetos o una pantalla en primer plano (zoom 2 a 3 de la cámara) cada 4 o 5 planos.
  - **Gancho:** el protagonista (`PROTA` de `pelicula.js`) se asoma desde el borde de abajo de la pantalla del cine y mira a la sala; lo hace `motor.js`.
  - **Un fondo plano de color distinto por lugar;** remolino del portal en caramelo (`#ffc46b`, `#e07a3c`, `#fff0cf`) salvo que el guion pida otro.
  - **Cierre:** en «Se trata de» la pantalla del cine se vuelve un televisor con estática y el título entra dentro; la pregunta final se escribe arriba, sobre el televisor.
- **Letras arriba (ref07, 04-12-2026; reemplazan a los subtítulos de abajo con la pastilla «NARRADOR»):** toda la voz va escrita arriba, en bloques de dos líneas.
  - Línea 1 (y = 300 px): las palabras que preparan la idea, en Playfair Display blanca (50 px). Cada una aparece cuando la voz la dice.
  - Línea 2 (y = 408 px): el **remate** en grande, Playfair Display cursiva (104 px, se achica si no cabe). Color de acento; rojo (#ff5a4e) en los planos de música `tension` o `panico`.
  - Contorno de tinta y sombra suave en las dos líneas, para que se lean sobre cualquier fondo toon.
  - **Bloques (ref06 + ref07):** hasta 6 palabras (~30 caracteres), cortados en la coma o el punto; un artículo, preposición o conjunción al final pasa al bloque siguiente. El remate es la última palabra con su artículo o determinante («un holograma», «otro lado», «cada día»), máx. 3 palabras. En ref07, un bloque cada ~2 s, con una palabra nueva cada ~0,25 s.
  - **Palabra clave:** `CLAVES` en `pelicula.js` corta el bloque justo después de esa palabra, para que salga como remate. **Una por frase (ref08)**: la palabra que carga la idea (la regla, el giro, la cifra o la incógnita), nunca un nombre. `revisar.py` avisa de las frases sin clave.
  - En «Se trata de…» no hay letras: manda la tarjeta del título. Lo arma `motor.js`; por película solo se completa `CLAVES`.
- **Cambios de escena (ref06):** el plano cambia cuando cambia la idea.
  - Cada plano empieza en una frase (`frase` en `PLANOS`), **un plano por frase (ref08)**; una frase de menos de 1,2 s puede compartir plano. `revisar.py` avisa de las frases sin plano propio.
  - Cada corte cambia algo que se lee al instante: el lugar, la escala (persona → multitud → detalle) o una sola variable con el mismo encuadre.
  - **Ráfaga de repetición:** una rutina que se repite se muestra con 3 planos de 0,5 a 0,7 s, mismo encuadre y una variable que cambia (en ref06, la misma puerta con la etiqueta de otro día).
  - Un plano de más de 6 s lleva un apoyo gráfico nuevo dentro cada 3 s. Las transiciones siguen siendo corte duro o portal.
- **Apoyo gráfico de la narración (ref06):** cada dato clave de la voz tiene un elemento gráfico dibujado dentro de la escena, en el estilo toon (línea gruesa, colores planos), que entra con un pop a 12 fps en la palabra exacta.
  - Uno nuevo cada 3 a 6 s (ref08: casi uno por frase); máximo 2 a la vez; dentro, solo una cifra, un signo o un ícono, nunca un nombre. Listos en `plantilla/iconos.js` (`icono(tipo, x, y, t, T(frase, 'palabra'), opciones)`).
  - Repertorio: insignia con la cifra junto al sujeto (número); «?» sobre lo desconocido y silueta negra para quien no se revela (incógnita); globo con un ícono simple (lo que alguien hace o piensa); reloj o calendario (tiempo); flecha arriba o abajo (sube o cae); foto o marco en la pared (alguien ausente o sospechoso); billete (dinero); grieta o rejas sobre una foto (lo que le pasa a alguien, sin pasar la mitad de la historia); etiqueta de rol sobre la cabeza (quién es quién).
- **Coherencia con el guion (ref07, precisión del usuario 04-12-2026):** todo lo que se ve sigue al guion: lo que cuenta la voz, el ambiente de la escena y el contexto de la historia (época, lugar, tono). Nada decorativo que el guion no justifique.
  - De 3 a 4 lugares en todo el video, cada uno usado al menos 2 veces (ref07: laboratorio, sala médica, ciudad y mansión; el laboratorio vuelve 4 veces). Cuando la historia cambia, el mismo lugar cambia de luz o de color (ref07: el laboratorio gris pasa a verde tras el descubrimiento) en vez de inventar un lugar nuevo.
  - Los mismos personajes, objetos y letras de principio a fin.
- **Vida de fondo (ref07), solo si es coherente con el guion:** un elemento que se mueve sin parar entra únicamente cuando sale de lo que dice la voz o del ambiente de esa escena; si no tiene relación con el guion, no va. Cuando entra, nunca se congela (en ref07 ningún cuadro queda quieto más de 0,4 s).
  - Ejemplos coherentes: monitor de signos vitales en un hospital; flujo por las mangueras de una máquina que la voz describe; luces de ventanas en una ciudad de noche; contador cuando la voz da una cifra que crece; barra cuando algo se pierde («pierden el miedo»); reloj cuando el tiempo apremia; «?» sobre secundarios que conversan cuando la voz plantea una duda.
  - No coherente: una pantalla en un castillo medieval, un contador sin cifra en la voz, «?» sobre personas que no conversan.
  - Están listos en `plantilla/vida.js`: `monitor` (tipos `onda`, `barras`, `lineas`, `signo`), `flujo`, `dudas`, `contador`, `barra`, `reloj`, `luces`. Mismo trazo toon; nada brilla con el color del portal.
- **Sin imágenes de la película (decisión del usuario, 04-12-2026):** ni fotogramas, ni póster, ni escenas, ni tráileres, ni logos, aunque los entregue el usuario. Son obras con derechos de autor del estudio, así que se eliminó su uso de raíz (motor, plantilla y skills). Todo se dibuja en toon.
- **Música y efectos:** música sintetizada por tramo (`musica.py`: intro, tema, tensión, calma, pánico, silencio, final; theremín, bajo analógico, arpegio, batería retro) bajo la voz (−7 dB) y efectos sintetizados (portal, whoosh, golpe del título). Master a −14 LUFS. El silencio también es una pista: se usa en la revelación.
- **Paleta:** una paleta de 3 a 5 colores por lugar, muy distinta del lugar anterior en tono y valor; la línea y el blanco de los ojos nunca cambian. El color del portal es solo del portal (nada más brilla con él). La paleta de la película (acento, oscuro, claro) va en `PALETA` de `pelicula.js`.
- **Transiciones:** corte duro o remolino del portal (al cambiar de lugar o saltar en el tiempo). Sin fundidos.
- **Gramática de cámara:** plano medio de dos, corte duro a primer plano en una interrupción, inserto de objeto para el detalle absurdo, primer plano de reacción después de cada imagen absurda, temblor corto en la palabra clave, empuje muy lento en el silencio.
- **Textos:** etiqueta de terminal VT323 escrita letra a letra a la izquierda, bajo las letras de arriba (y = 500 px; cabecera de lugar y tiempo, o un dato); título en letras gruesas Bungee con sombra dura en el color oscuro, que entra a 12 fps en el golpe musical.
- **Personajes:** siluetas que se leen en negro; cada protagonista con una idea de vestuario propia; nunca copiar personajes, colores ni objetos de series existentes (ni el portal de ninguna).
- **Personaje icónico** (superhéroes, sagas): nunca su nombre ni su alias en voz ni en pantalla; el gancho lo describe («Imagina que eres un millonario que de noche caza criminales…»). En imagen, figura original de su arquetipo, sin emblema, logotipo, diseño de traje, máscara ni colores del personaje: sin voz ni texto, no se reconoce.
- **Toon forzado (decisión del usuario, 04-12-2026):** la validación nunca rechaza el toon. Look (contraste, saturación, luminosidad) e imagen quieta son avisos: se corrigen en máx. 2 rondas si se puede y el video se exporta igual. Solo un video de menos de 61 s es falla.
- **Rendimiento:** revisión en ~5 s (`revisar.py`) y render final en ~1,5 min (`exportar.py`).


Archivo vivo. Cada referencia nueva y cada corrección aprobada lo actualiza. Manda sobre cualquier valor por defecto de HyperFrames o Remotion.

## 1. Firma (aprobada · no cambia sin tu aprobación)

- **Apertura:** «Imagina que…» desde el segundo 0, texto en pantalla ya visible en el primer fotograma.
- **Cierre:** «Se trata de [Título en Chile]…» + tarjeta del título + pregunta espejo «Si fueras tú, ¿…?».
- **Última imagen:** siempre la sala de cine con el Espectador mirando la pantalla, como al inicio. En la pantalla queda la última escena de la historia (sin el Espectador dentro).
- **Personaje:** el Espectador (hombre adulto, chaqueta mostaza con capucha, siempre de espaldas o de perfil).
- **Escenario ancla:** sala de cine vacía, butacas carmesí, proyector arriba a la izquierda.

## 1.1 Duración

- **Mínimo absoluto: 61 s.** Objetivo: **70 a 90 s**.
- Con la voz Alex (≈3,1 palabras por segundo, pausas incluidas): guion de **215 a 280 palabras**.

## 5. Ritmo y movimiento

- Cambio visual cada 2 a 3 s, en el tiempo fuerte de la música.
- Fondo con avance lento continuo (zoom 1,00 → 1,06 por escena).
- Acentos en contratiempos: micro-zoom de 2 a 3 % o sacudida leve.
- **Ritmo según el género (ref04):** cambio visual cada **1,5 a 2 s** en acción y suspenso, **2 a 2,5 s** en ciencia ficción y aventura, **2,5 a 3 s** en drama y romance; en terror, lento hasta el susto y rápido después. Se fija una vez por video según la ficha.
- **Nada queda quieto más de 3 s**, tampoco el cierre: la sala final sigue con un avance lento, polvo en el haz del proyector o luz de la pantalla que cambia.
- **Dinamismo obligatorio:** el video nunca se siente detenido. En cada escena se mueven al menos 2 cosas a la vez (cámara y algo del lugar).
- Entre lugares se prefiere el **movimiento de cámara continuo** (paneo, entrada por una ventana o pantalla) al corte duro. Referencia: ref01 tuvo 8 cortes duros en 74 s.

## 6. Narración, voz y personalidad del texto

- **Estructura aprobada (ref01):** «Imagina que…» → mundo normal → detonante → escaladas → corte en suspenso → «Se trata de…» → pregunta espejo.
- **Tono explicativo y narrativo:** la voz cuenta la historia como si el espectador la viviera, y explica las reglas del mundo antes de usarlas.
- **Sin nombres hasta el final:** ni personajes, ni actores, ni el título. El primer nombre que aparece en voz o pantalla es el título, en «Se trata de…». Incluye a los personajes icónicos: se describen por quiénes son y lo que los hace únicos (§0).
- Segunda persona, presente, frases cortas. Español latinoamericano neutro.
- **Voz: Alex (aprobada)** (Kokoro `em_alex`, español), generada por Claude con `motor/voz.py`, velocidad 1,1. Solo voz generada; la voz del usuario entra únicamente si él lo indica.
- Todo texto pasa por **stop-slop**: sin muletillas, sin «no es X, es Y», sin rayas, sin frases de póster.

### 6.1 Cómo explicar (ref02)

La estructura de §1 y §6 no cambia. Dentro de ella, la historia se explica así:

1. **El gancho trae la paradoja o el resultado**, dentro de «Imagina que…». Ejemplo: «Imagina que pasas diez años intentando entrar a una ciudad… y al final te abren la puerta desde adentro.»
2. **Después se retrocede y se explica el porqué**, en cadena: hecho → causa → consecuencia.
3. **Un hecho por frase**, de 12 palabras o menos.
4. **Los giros llegan con «pero»**; las escaladas, con «y lo peor es que…» (§6).
5. **Números concretos** cuando la historia los tiene (años, días, personas), siempre con 2 fuentes.
6. **Cada frase tiene su imagen literal:** lo que la voz nombra, la pantalla lo muestra en ese momento. Si una frase no se puede dibujar, se reescribe.
7. **Cambiar de escala para explicar:** personaje → mapa o vista desde arriba → plano general → detalle. El mapa explica dónde y cómo; el detalle, por qué importa.

### 6.1 b Gancho y voz (ref04)

- **Gancho:** en las primeras 10 palabras de «Imagina que…» va la promesa completa del video: la situación más extrema de la película, dicha en concreto. El primer fotograma ya la muestra (texto del gancho + imagen literal).
- **Voz continua:** sin silencios de más de 0,4 s salvo el segundo final; las pausas «…» se usan solo donde cambia la historia.

### 6.2 Hilo narrativo que retiene (ref03)

El gancho atrapa en 3 s; el hilo retiene hasta el final.
1. **Una sola línea causal:** cada frase nace de la anterior («por eso», «pero», «entonces», «y lo peor es que…»). Nada de hechos sueltos en lista.
2. **Siempre una pregunta abierta:** cada bloque deja algo sin resolver que el siguiente responde, y abre otra. La última queda abierta en «Si fueras tú, ¿…?».
3. **Escalada cada 10 a 15 s:** algo empeora o se revela.
4. **Lo que se presenta, vuelve:** el objeto o detalle mostrado al inicio reaparece en el clímax (ej.: el marco boca abajo en Marjorie Prime).
5. **Prueba de la frase:** si se quita una frase y la historia no pierde nada, sobra.
6. **Reglas del mundo en ráfaga (ref06):** el mundo normal se arma con 4 a 8 reglas concretas (qué está prohibido, qué pasa si se rompe, cómo se esconde el protagonista), una por frase y cada una con su imagen. Ocupa hasta un tercio del guion (ref06: 8 reglas entre el segundo 9 y el 40, de 104).
7. **El detonante repite el gancho (ref06):** «Pero un día…» usa las mismas palabras de la promesa de «Imagina que…». En ref06, «una de ellas no vuelve a casa» suena en el segundo 5 y otra vez en el 44: el espectador reconoce que llegó lo prometido.
8. **Salto de tiempo dicho (ref06):** si la historia salta años, la voz lo dice al empezar la frase («Treinta años después, …») y la etiqueta de lugar y tiempo lo muestra.
9. **Recuento antes del corte (ref06):** justo antes de «Y justo cuando…», 3 o 4 frases de 2 a 4 palabras con el estado de cada personaje por su rol («Tu hermana huye. Tu socio, detenido.»), sin pasar la mitad de la historia. El corte en suspenso puede cerrar con una pregunta de 2 o 3 palabras («¿Pero quién?») antes de «Se trata de…».

### 7.1 b Coherencia visual (ref03)

1. **Ficha de continuidad por video:** cada personaje, objeto y lugar que se repite se define **una sola vez** en `build.py` (dict o función) y se reutiliza idéntico: misma ropa, colores, proporciones, peinado y accesorios.
2. **Mismo lugar, misma composición:** los muebles y ventanas de un lugar quedan en la misma posición en todas sus escenas; solo cambian la luz (día o noche) y la cámara.
3. **Objeto clave recurrente:** se presenta claro la primera vez y reaparece igual (forma, color y tamaño) cada vez que la historia lo necesita.
4. **Paleta corta por video:** 5 o 6 colores principales, más la paleta de la marca; cada personaje conserva su color en todo el video.
5. **Revisión:** en la hoja, comparar cada recurrente entre escenas antes de aprobar.

### 7.1 c Protagonista ancla y foco (ref05)

1. **Protagonista ancla:** el «tú» del guion va al centro del cuadro (x 400-680) en la mayoría de las escenas de la historia, con la misma ficha de continuidad; el mundo cambia a su alrededor.
2. **Foco teatral:** en las escaladas y en el corte en suspenso, el cuadro se oscurece y cae un haz de luz sobre el protagonista. Pieza: `Video.foco()`.

### 7.2 Validación por fotograma

Ningún fotograma llega al usuario sin pasar dos filtros:

1. **Medición** con `motor/validar.py`: look de cada segundo, tramos quietos de más de 3 s y duración.
2. **Registro de errores** (no se repiten): cada error que el usuario marca o que Claude encuentra se agrega a §7.1 como regla. Errores ya corregidos: texto sobre el Espectador; Espectador más grande que su butaca; nuca sin pelo que parecía una cara; Espectador encima de la butaca; etiqueta de prueba dentro del fotograma; haz del proyector con borde sobre la pantalla; banner tapando la cabeza de un personaje (Marjorie Prime, 8 s); franja negra fuera del dibujo al hacer zoom (usar `svgOrigin:"540 960"` en las cámaras); personajes diminutos en la pantalla del cine (encuadrar la pantalla en la zona de los personajes); sello que no queda sobre su objeto (el sello va dentro del SVG de la escena); piernas finas y rígidas como zancos (piernas con rodilla en `svgkit.persona`); personas sentadas sin silla; fondos generados en formato alto con arquitectura duplicada (generar en cuadrado); letras inventadas por la IA en carteles (taparlas con elementos en código); prompts de más de 77 tokens pierden «sin personas» (va al principio); un movimiento GSAP sobre un elemento con `transform` en su atributo borra su posición (animar siempre un `<g>` interior); `mix-blend-mode` dentro del filtro de pintura hace desaparecer el elemento; el Espectador dentro de la película en la pantalla final.
3. **Revisión visual** de Claude: hoja de contacto completa + acercamiento a cada sujeto, punto por punto de §7.1. Lo que falla se rehace antes de mostrarlo.
