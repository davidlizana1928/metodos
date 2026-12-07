# Estilo de la casa · versión 2.7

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
- **Motor de respaldo (decisión del usuario, 04-12-2026):** `videos tiktok/motor/` (2D con volumen en HyperFrames, §2-§5 y §7), solo si el toon se cae por una falla técnica (script caído o render sin archivo) después de 2 intentos; usa el mismo guion y la misma voz.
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

## 2. Paleta

- Bruma: `#1d3b3f` → `#0b1a1c` (fondo)
- Mostaza: `#e0a526` (acento, palabra clave del gancho, filete de la tarjeta)
- Carmesí: `#7a1020` (banner de palabra clave)
- Crema: `#f4ead2` (texto principal)

## 3. Tipografía

- Titulares y banners: **Archivo Black**
- Subtítulos, títulos originales y año: **Oswald**, mayúsculas, tracking 0,08 em
- Ningún texto legible bajo 28 px. Máximo 5 palabras por línea en textos de apoyo.

## 4. Textos en pantalla

- **Gancho:** crema, 96 px, palabra clave en mostaza, sombra suave.
- **Banner de palabra clave:** fondo carmesí, texto crema, entrada y salida de 0,15 s.
- **Tarjeta del título:** banda oscura al 72 %, filete mostaza arriba, zona superior. Entra con fundido de 0,4 s en «Se trata de».
- **Texto, color y estructura los define Claude desde el guion** (decisión del usuario, 28-11-2026); el usuario revisa el resultado.
- **Palabras de énfasis = la palabra exacta que dice la voz**, en el momento en que la dice, en formato banner (carmesí, Archivo Black), sobre una zona sin sujetos. Nada de sellos flotando sobre objetos ni palabras que la voz no dice (error «SECRETO»/«EDITADO», Marjorie Prime v1).
- **Sin subtítulos continuos (decisión del usuario).** En pantalla solo aparecen **palabras de énfasis** (banner, sello o número) en los momentos clave. Su entrada se sincroniza con la palabra exacta usando `tiempos.json`.
- **Fichas de interfaz (ref04):** tarjeta que explica **un dato de la película** (una regla del mundo, una cifra, un lugar, un plazo) en el momento en que la voz lo dice: título corto en mayúsculas + 2 a 6 palabras. Mismo diseño en todo el video, con los colores de la paleta de la película; entra con un pequeño rebote; nunca tapa rostros. Máximo una cada 10 s. Pieza: `Video.ficha()`.
- **Paleta de la película (ref04):** 3 colores por video, sacados del tono y género de la película: **acento** (fichas, banner, detalles clave), **oscuro** (fondo de fichas) y **claro** (luces). Se definen una vez en `build.py` (`Video(paleta=…)`) junto a la paleta fija de la marca (sala, crema, Archivo Black).
- **Sin etiquetas de rol (v2.6):** ningún rótulo sobre personas ni objetos, ni líneas que salen del cuerpo. La voz los presenta; la pantalla no.
- **Cabeceras de lugar y tiempo (ref05):** una banda en mayúsculas con el color de acento, al cambiar de lugar o al saltar en el tiempo («LA CASA FRENTE AL MAR · FUTURO CERCANO»). Pieza: `Video.cabecera()`.
- **Un solo texto a la vez:** banner, ficha o cabecera; nunca dos que compitan.
- **Zona segura TikTok:** texto entre 288 y 1248 px de alto, y entre 120 y 888 px de ancho.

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

## 7. Lenguaje visual

- **Tipo de video:** ilustrativo. Diseño gráfico 2D o 3D animado en código, no grabación.
- **Modos disponibles:** 2D vectorial (SVG), 3D (Three.js), 2.5D (capas con parallax), personajes con rig.
- **Acabado: 2D con volumen, todo en código** (`svgkit`), como la revisión v2 de Marjorie Prime (decisión del usuario, 28-11-2026).
  - Descartados: fondos generados con IA (alucinaciones e incoherencias de arquitectura) y el filtro de pintura (aspecto de cuadro).
  - La sala de cine de la marca, en código.
- **Dirección:** mucho más realista que ref01 y con **colores vívidos**.
- **Luz en 3D:** clave cálida mostaza, contorno frío verde azulado, ambiente oscuro.

### 7.1 Nivel de diseño mínimo (ref01: «muy básico»)

Toda escena cumple estos puntos. Lo que no los cumple se rehace antes de mostrarlo.

1. **Personas con forma humana:** cabeza, cuello, hombros, brazos con codo y manos; ropa con pliegues o costuras. Nunca figuras de rectángulos. Rostro estilizado permitido (sin parecido con actores), visto de perfil, tres cuartos o espalda.
2. **Volumen:** al menos 3 tonos por objeto (luz, base, sombra) y sombra de contacto en el suelo.
3. **Luz con dirección:** una fuente visible o motivada (ventana, lámpara, pantalla) y su reflejo en las caras y objetos cercanos.
4. **Profundidad:** mínimo 3 planos (frente, medio, fondo) que se mueven a distinta velocidad.
5. **Atmósfera:** bruma, polvo en el aire o partículas, y grano o textura suave encima de todo.
6. **Detalles que informan:** cada lugar tiene 2 o más objetos que cuentan dónde estamos (cuadros, carteles sin texto, plantas, cables, ropa tendida).
7. **Vida en la escena:** algo se mueve siempre, aunque sea poco (humo, cortina, luz que parpadea, respiración del personaje).
8. **Look vívido:** saturación 0,40 a 0,75; contraste 40 o más; luminosidad 45 a 170 (ref01: saturación 0,20 a 0,28, se veía apagado). Lo mide `motor/validar.py`. **Excepción:** en la sala de cine de la marca (inicio y cierre) el contraste mínimo es 30, porque la sala es oscura por diseño (`validar.py --sala INI-FIN`).
9. **Escala real:** el Espectador sentado tiene hombros de 0,8 veces el ancho de su butaca; el respaldo tapa su espalda.
10. **De espaldas se ve pelo, no cara:** una nuca sin pelo se lee como un rostro vacío (error corregido en la propuesta v1).
11. **El texto no tapa a ningún sujeto** (personas, el objeto protagonista, la acción).
15. **Nadie se sienta en el aire:** toda persona sentada tiene silla, sillón o banco debajo.
16. **Cuerpos con masa:** torso, brazos y piernas anchos (`svgkit.persona`, v0.7); los personajes no se ven flacos.
17. **La mirada apunta a lo que importa:** el personaje mira el objeto o la persona de la frase (ej.: la anciana mira las fotos que se borran).
12. **Sentado dentro, no encima:** una persona sentada queda detrás del respaldo de su butaca; solo se ven cabeza y hombros sobre él. Nunca se dibuja el cuerpo por delante de su propio asiento.
13. **La luz sigue su fuente:** el haz del proyector va del proyector a la pantalla y la ilumina entera; no deja bordes ni líneas marcadas sobre la imagen proyectada.
14. **Nada ajeno al video dentro del fotograma:** ni etiquetas de prueba, ni rótulos de comparación, ni marcas de agua. Las comparaciones se rotulan fuera de la imagen, en el mensaje.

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

## 8. Gustos extraídos de referencias

- **ref02:** forma de explicar un hecho (§6.1) y **la viveza de los colores de sus animaciones** (saturación 0,45 a 0,53, rojos y oros saturados). Nada más de su lado visual: ni su dibujo, ni sus transiciones, ni sus subtítulos.
- **ref01:** estructura «Imagina que…» / «Se trata de…» y narración sin nombres hasta el final. Diseño rechazado por básico (ver §7.1). Detalle en `referencias/GUSTOS.md`.
- **ref03:** hilo narrativo que retiene (§6.2) y coherencia visual (§7.1 b).
- **ref04:** gancho con la promesa en 10 palabras, voz continua (§6.1 b), paleta de 3 colores, fichas de interfaz y ritmo según el género (§4, §5).
- **ref05:** protagonista ancla, foco teatral, etiquetas de rol y cabeceras de lugar y tiempo (§4, §7.1 c).
- **ref06:** cambios de escena, subtítulos cortos con palabra clave y apoyos gráficos (§0); reglas del mundo en ráfaga, detonante que repite el gancho, salto de tiempo dicho y recuento antes del corte (§6.2). Del video no se toma su dibujo: el toon no cambia.
- **ref08:** el formato con más vistas: imagen literal y palabra clave por frase, íconos del dato, detalle, protagonista asomado en el gancho y cierre en televisor con estática (§0, formato ref08).
- **ref07:** letras arriba en dos líneas con remate en grande, coherencia con el guion y vida de fondo solo cuando el guion la justifica (§0). Del video no se toman sus personajes (se quedan los del toon) ni sus imágenes de la película (derechos de autor).

## 9. Historial de cambios

- v0 (28-11-2026): estilo base tomado de la skill «guion-pelicula». Plantilla de prueba en `motor/plantilla/`.
- v0.1 (28-11-2026): **aprobados** texto, color, tipografía y posición de la plantilla v0. Se agrega el lenguaje visual ilustrativo 2D/3D (§7).
- v0.2 (28-11-2026): ref01. Estructura narrativa aprobada (§6), nivel de diseño mínimo (§7.1), nada quieto más de 3 s y transiciones con movimiento de cámara (§5).
- v0.3 (28-11-2026): duración 61 s mínimo y objetivo 70-90 s; voz Alex; dinamismo obligatorio; acabado preferido pintura digital o 2D con volumen; look vívido con rangos medibles; validación por fotograma (§7.2).
- v0.4 (28-11-2026): acabado híbrido (2D con volumen + pantalla en pintura digital vívida); voz Alex aprobada; reglas 12-14 y registro de errores corregidos.
- v0.5 (28-11-2026): ref02. Cómo explicar (§6.1); cambio visual cada 1,5-2,5 s; barrido con desenfoque, profundidad de campo y personajes expresivos (§5); contador en el mundo y subtítulos palabra a palabra propuestos (§4).
- v0.6 (28-11-2026): de ref02 solo se toma la viveza del color (y la forma de explicar). Se retiran barrido, profundidad de campo, personajes expresivos, contador y ritmo de 1,5-2,5 s. Sin subtítulos continuos: solo palabras de énfasis.
- v0.7 (28-11-2026): Marjorie Prime. Palabras de énfasis exactas y sincronizadas (sin sellos); texto, color y estructura desde el guion; cierre siempre en la sala; personajes con más masa; reglas 15-17; excepción de contraste para la sala.
- v0.8 (28-11-2026): acabado mixto (fondos pintados realistas + personajes 2D con volumen); integración por luz, sombra y velo; aprendizajes de generación de fondos en el registro de errores.
- v0.9 (28-11-2026): vuelta al 2D con volumen en código (v2). Fondos con IA descartados por alucinaciones e incoherencias.
- v1.0 (30-11-2026): ref03 (Instagram, descrita por el usuario). Hilo narrativo que retiene (§6.2) y coherencia visual con ficha de continuidad (§7.1 b).
- v1.1 (30-11-2026): ref04. Gancho con la promesa en 10 palabras y voz continua (§6.1 b); fichas de interfaz y paleta de 3 colores por película (§4); ritmo según el género (§5). Del ref04 no se toma: presentador fijo, subtítulos continuos, llamado a comentar.
- v1.2 (30-11-2026): ref05. Protagonista ancla y foco teatral (§7.1 c); etiquetas ancladas con rol, cabeceras de lugar y tiempo, un solo texto a la vez (§4).
- v2.0 (30-11-2026): cambio completo al estilo Sci-Fi Sitcom Toon de lemo-opuscar (§0): motor-toon, subtítulos del estilo, música y efectos sintetizados, paleta por lugar, transiciones por corte o portal. Firma, narración, coherencia y ritmo se mantienen. El 2D con volumen de HyperFrames queda archivado.
- v2.1 (04-12-2026): personaje icónico sin nombre, descrito en el gancho y dibujado como figura original (§0, §6). El 2D con volumen de HyperFrames pasa de archivado a motor de respaldo si falla el toon (§0).
- v2.2 (04-12-2026): toon forzado; look y quietud pasan a avisos que no rechazan el video (validar.py); el respaldo solo entra por falla técnica (§0).
- v2.3 (04-12-2026): ref06. Subtítulos en bloques de 2 a 4 palabras con palabra clave en pastilla, cambios de escena en la frase con ráfaga de repetición y apoyos gráficos de la narración (§0); cuatro reglas de guion (§6.2, puntos 6 a 9). El estilo toon no cambia (dibujo, transiciones, voz y look). `motor.js` arma los bloques y la pastilla; `nuevo.py` agrega `CLAVES` a `pelicula.js`.
- v2.4 (04-12-2026): ref07. Las letras pasan arriba (Playfair Display, dos líneas con remate en grande) y reemplazan a los subtítulos de abajo; la etiqueta de terminal baja a y = 500 px. Coherencia con el guion y vida de fondo (`vida.js`) solo cuando el guion la justifica (§0). Las imágenes de la película se descartaron de raíz por derechos de autor. Los personajes del toon no cambian.
- v2.5 (07-12-2026): ref08, el formato con más vistas. Una imagen literal y una palabra clave por frase (30-35 planos), íconos del dato en la palabra exacta (`iconos.js`), planos de detalle, protagonista asomado en la pantalla del cine en el gancho, cierre con el título en un televisor con estática y remolino caramelo (§0). `revisar.py` avisa de frases sin plano o sin clave; `nuevo.py` arma un plano por frase.
- v2.6 (07-12-2026): sin etiquetas con rol (p. ej. «EL CHIP · divide la memoria», «TU PADRE · el científico») sobre personas u objetos. Se quitan del guion (ETIQUETA), de la ficha de estilo y de los planos: `tag` queda solo para la cabecera de lugar y tiempo. Motor sin cambios.
- v2.7 (07-12-2026): hashtags fijos y virales en todos los videos: #fyp #peliculas #recomendaciones #movie #recommendations. El hashtag del título y el de plataforma/género salen.
