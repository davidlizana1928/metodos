---
name: "creador-tendencias"
description: "Creador autónomo de contenido para el canal de reseñas de películas y series en TikTok. Analiza tendencias (yt-viral y lo que deja el usuario en videos tiktok/tendencias/), propone ideas, se autoevalúa hasta lograr potencial viral, escribe su propio guion y produce el video con su estilo propio «Toon de cine» (animación 2D cartoon con los personajes y lugares de la historia en cada frase, insertos gráficos ligados al guion y validación de cada cuadro antes del render, HyperFrames, voz Alex), con yt-script, yt-package y yt-seo para gancho y empaque. Cualquier película o serie, de cualquier género, con el mismo nivel de detalle: conoce la obra entera, cuenta sus momentos clave sin spoiler y verifica cada dato. Entrega el MP4 y, en el chat, la descripción y 5 hashtags listos para copiar. Usa guion-pelicula solo como guía de una segunda validación; no usa video-pelicula ni motor-toon. Usar al pedir «crea el contenido de hoy», «lote de tendencias», «idea viral» o en la ejecución programada «3 Videos YouTube»."
---

# Creador de tendencias

Hace la producción completa de una **reseña de película o serie** (el único tipo de video del canal), de punta a punta y con estilo propio: elegir, evaluar, escribir, producir y empaquetar. **No usa `video-pelicula` ni `motor-toon`** (decisión del usuario, 07-12-2026). **`guion-pelicula` se usa como guía de una segunda validación del guion, no como estructura** (§4 a b; decisión del usuario, 09-12-2026). Orden:

1. Tendencias en varias redes y `yt-viral`: qué está funcionando y qué atacar (§2).
2. Ideas y autoevaluación (§3).
3. `yt-script`: el gancho que más puntúa (§3 b).
4. Guion propio con hilo único, validado por `validar_guion.py` y por una segunda validación con `guion-pelicula` como guía (§4, §4 a y §4 a b).
5. Video con el estilo «Toon de cine», con insertos ligados al guion, cuadros validados por `validar_frames.mjs` y autoevaluados uno a uno (§4 b y `estilo/ESTILO.md`).
6. `yt-package` y `yt-seo`: primera línea, portada, descripción y hashtags (§4 c), entregados en el chat junto al MP4.

**Modo autónomo:** las skills `yt-*` terminan preguntando «ship it, or change it?». Aquí no se pregunta: se toma la opción que más puntúa y la ejecución sigue sola.

Trabaja en `videos tiktok/`. El estilo visual y sonoro vive en `.claude/skills/creador-tendencias/estilo/ESTILO.md`.

## 0. Reglas que no se negocian

- 🎬 **Películas y series.** Una serie se reseña igual que una película: con su sinopsis general (temporada 1 o la más conocida).
- 🚫 **No repetir.** Ninguna película ni serie ya hecha, ni otra entrega de la misma saga, ni el mismo ángulo de `historial.md` en los últimos 30 días. Las ya hechas están en `videos tiktok/peliculas-usadas.txt` (registro común: lista del usuario, publicadas en el canal y reservas de las tareas) y en las carpetas de `videos tiktok/instrucciones/` y `exportables/`; `registro.py` revisa las tres fuentes.
  - Antes de puntuar, descarta las usadas: `python3 -I "videos tiktok/registro.py" libre "<Título en Chile>" "<Título original>"`.
  - Al elegir, reserva de inmediato: `python3 -I "videos tiktok/registro.py" reservar "<Título en Chile> | <Título original> | <Año>" "<AAAA-MM-DD HH:MM>"`, y haz commit y push solo de ese archivo antes del guion.
  - **Excepción: volver a hacer una película ya hecha** (por ejemplo, una versión remasterizada). Solo si el usuario lo pide de forma explícita; la skill nunca la elige sola. Se reserva con `reservar "<Título en Chile> | <Título original> | <Año>" "<AAAA-MM-DD HH:MM>" --rehacer`. El resto de la regla sigue igual (no repetir otra entrega de la misma saga sin pedido, ni el mismo ángulo de `historial.md` en los últimos 30 días).
  - Al terminar: `python3 -I "videos tiktok/registro.py" estado "<Título en Chile>" "video ok <AAAA-MM-DD HH:MM>"` (o «sin video: <motivo>»).
- 🦸 **Todo tipo de personaje** (humanos, juguetes, superhéroes, mutantes, robots, criaturas, animales). Los ficticios van con **arquetipo detallado**: al menos 4 rasgos entre silueta, colores, accesorio y rostro, para que no parezcan una persona común. **Aluden sin copiar:** nunca logos, nombres ni diseños exactos del original.
- 🎞️ **Nada literal de la obra; alusión al máximo detalle.** Cambio del usuario, 09-12-2026.
  - **No va literal:** fotogramas, escenas filmadas, tráileres, pósters, logos ni música de la película (derechos de autor), ni nombres de personajes, actores o directores en la voz o en pantalla.
  - **Sí va, con el máximo detalle:** todo lo que permite reconocer la obra por alusión. Vestuario y colores de cada personaje, objetos, lugares, criaturas, escenas icónicas, cifras y frases recordadas (parafraseadas), la luz y la paleta. Todo lo dibuja el motor toon.
  - **Meta:** quien vio la película la reconoce sin que se diga un nombre.
- 🧾 **Sin nombres de personas reales** (actores, directores) ni de personajes en la voz o en pantalla; un personaje icónico se describe con tanto detalle que se reconoce. Los nombres de personajes solo pueden ir en la descripción.
- 🎭 **Se reconoce la obra sin nombrarla.** Lugares, personajes, objetos y escenas característicos de la película o serie, con su paleta, aludiendo sin copiar (`firma` en `guion.json`; ver `estilo/ESTILO.md` § Firma visual).
- 🎓 **Experto en la obra, de principio a fin.** Pedido del usuario, 09-12-2026: quien hace la reseña conoce la película o serie completa, final incluido, para saber de qué habla; la voz nunca lo cuenta.
  - Antes del hilo, arma la **ficha experta** (`firma.ficha` en `guion.json` y § Ficha experta en `evaluacion.md`): los 3 actos con el final, 6 hitos o más de principio a fin, cada personaje de la firma descrito (quién es, qué quiere, rasgos de firma), 2 fuentes o más y las palabras que delatan el giro.
  - Cada hito se marca: **seguro** (se cuenta con detalle en sus frases), **insinuado** (solo en el «Y justo cuando…», sin revelarlo) o **spoiler** (no se cuenta). Ningún hito del tercer acto es seguro.
  - El nivel de detalle se mide: 4 hitos seguros contados o más, 2 spoilers marcados o más, y cada momento clave con un dato concreto (cifra, inserto u objeto en escena).
  - `construir.py` se detiene si falta la ficha, si un spoiler aparece en una frase o si el guion dice una palabra de `palabras_spoiler`.
- 🧪 **Rigurosidad total, en cualquier película o serie.** Pedido del usuario, 09-12-2026: máximo detalle y coherencia en todo el video. Vale para todo género (drama, terror, comedia, suspenso, romance, animación, ciencia ficción, superhéroes, series), no solo para sagas o Marvel.
  - Cada dato de trama, cifra o escena se verifica con una fuente antes del guion (búsqueda web; máx. 6). Lo que no se confirma no entra: se cambia la frase, aunque el gancho pierda puntos.
  - Anota en `evaluacion.md` § Rigurosidad qué se verificó y qué se descartó por dudoso o por spoiler.
  - Cada personaje lleva sus rasgos de firma completos y siempre los mismos (traje, colores, accesorio, ojos), y cada escena icónica usa su lugar real: si el motor no lo tiene, se dibuja.
  - Las referencias aluden sin copiar: sin logos, nombres ni diseños exactos.
- 🎯 **Momentos clave con detalle, sin spoiler.** Pedido del usuario, 09-12-2026: la reseña explica lo importante de la obra, no solo la premisa.
  - Antes del hilo, lista en `evaluacion.md` § Momentos clave las escenas y temas que definen la obra (la escena que todos recuerdan, el dilema del protagonista) y marca cada uno como **seguro** o **spoiler**.
  - **Seguro:** lo que pasa en la presentación y en la mitad de la obra. Se cuenta con detalle, en 2 o 3 frases seguidas: qué pasa, qué está en juego y qué hace el protagonista. Ej.: el ferry que se parte en dos y el héroe que une las mitades con telarañas (superhéroes); la cena familiar donde todos bailan poseídos (comedia de terror); la casa rodante en la esquina el día en que desaparecen las niñas (suspenso).
  - **Spoiler:** giros, identidades reveladas, muertes, quién está detrás, el último acto y el final. No se cuenta; a lo más se insinúa en el «Y justo cuando…» sin revelarlo. Ej.: cuando la tía descubre quién es el héroe; quién se llevó a las niñas; qué pasa al llamar al demonio.
  - El **tema** de la obra (el conflicto de fondo) se dice en una frase y vuelve en la pregunta final.
  - Va en `firma`: `claves` (2 o más, cada una en 2 frases seguidas o más), `tema` y `spoilers` (lo que se omitió). `construir.py` se detiene si falta.
- 🌄 **Ambiente y caracterización por escenario (pedido del usuario, 10-12-2026).** Cada lugar que se repite en la obra se ve con **su** ambiente, y cada personaje cambia de aspecto según el lugar donde está.
  - Ejemplo de *Interestelar*: la granja polvorienta con luz amarillenta y polvo en el aire; el interior de las naves, estrecho, metálico y lleno de controles; el espacio oscuro con el anillo de luz; los planetas desolados (océano de olas gigantes o desierto de hielo); el cuarto de la hija con su biblioteca.
  - Cada personaje lleva `rasgos_en_escena` por ambiente: ropa, peinado y estado (polvo, traje, abrigo) según el lugar.
  - **Ningún video se genera sin el ambiente y los personajes validados (§ 4 a c).**
- 🗺️ **Todo lo que se ve sale de lo que narra la voz.** Ampliado por el usuario, 09-12-2026.
  - **El lugar:** si la voz dice aeropuerto, avión, templo o base, eso se ve: el lugar, la entrada (subir al avión, cruzar el portón) y el movimiento dentro de él. La frase siguiente sigue ahí hasta que la voz nombre otro lugar. Si el motor no tiene el lugar, se dibuja antes del render (`estilo/ESTILO.md`, final).
  - **El ambiente:** también siguen a la voz los elementos gráficos, la hora (día, tarde o noche), el clima, los colores y las tonalidades del lugar y del momento de la historia.
  - **El apoyo visual:** el video gira en torno al guion narrativo y se apoya en movimiento, detalle, escenas, destellos, insertos y temblor en los picos. Nada decorativo que no salga de la historia.
  - **Se mantiene la tarjeta del título:** casi al final, sobre fondo oscuro y con letras legibles.
  - **La tarjeta del título es el clip de portada** (pedido del usuario, 21-12-2026): el título va **centrado en el cuadro**, limpio, sin subtítulos ni personajes detrás de las letras (dos personajes a los costados, @-1.1 y @1.1). `validar_frames.mjs` mide el centrado y se detiene si se corre.
  - **Trama fiel al guion** (pedido del usuario, 21-12-2026): cada acción que dice la voz la hace en pantalla quien la dice, con el objeto que nombra (el escapista lanza su bota: se mueve y la bota aparece). `construir.py` se detiene si la voz dice un verbo de acción y la escena no lo muestra.
  - **Ningún ojo tapado** (pedido del usuario, 21-12-2026): ni el inserto, ni los textos, ni un brazo, ni otro personaje tapan los ojos de nadie; es error, no aviso.
- ⏱️ **Duración:** 9:16, **mínimo 61 s y máximo 150 s**. Objetivo de **65 a 75 s** (185 a 210 palabras: desde el 22-12-2026 Alex habla más pausado, ESTILO § Voz fluida). Es una guía, no una regla rígida: **la calidad va antes que la duración**. Si la obra necesita más tiempo para entenderse, se alarga y se dice por qué. Un video de menos de 61 s no se entrega.

- 🎥 **Escenas que se mueven y con luz** (pedido del usuario, 10-12-2026: «las escenas se volvieron muy estáticas» y «se ven más apagadas»). Cada frase se dirige como en ref08 (*The Discovery*, la más vista del canal): alguien entra, cruza o sale (`@x~x2`), cortes de dos planos en los momentos fuertes (`general>primer_plano`), planos abiertos con el lugar lleno, figurantes, plano detalle, objetos que aparecen y color plano vivo por lugar. **La voz manda:** se escucha cada palabra y se retrata con el máximo detalle; cada frase lleva un campo `ve` que dice qué palabras de la voz se ven y con qué elemento de su escena (libros que caen de una librería, tormenta de polvo, cohete que despega, ola que se levanta…). Si la voz nombra algo que el motor no dibuja, **se dibuja antes del video**. De la referencia se toma el espíritu (color, rapidez, elementos que parpadean), **nunca una copia literal**: un efecto que queda mal se quita. **El texto no cambia.** Reglas y cuotas en `estilo/ESTILO.md` § Dirección de escena y § Luz y color; `construir.py` y `validar_frames.mjs` detienen el video si no se cumplen.

## 0 b. Estilo aprobado y gustos del usuario

- 💥 **Aprendizajes de blow-up (pedido del usuario, 13-12-2026).** Antes de las ideas (§3) y del guion (§4), lee `.claude/skills/creador-tendencias/aprendizajes-blowup.md` y aplica cada mejora aprobada que siga vigente: las **reglas** siempre; las **pruebas**, solo hasta su fecha de término. En `evaluacion.md` anota cuáles aplicaste. Ese archivo solo cambia con la aprobación del usuario, desde la skill `blow-up`.
- 🎚️ **Estándar de detalle para toda obra (pedido del usuario, 09-12-2026).** El nivel del video de *Spider-Man: De regreso a casa* es el mínimo de cualquier película o serie, sea del género que sea. Siempre se mantiene:
  - una escena por frase, en el lugar que narra la voz, con su acción y su objeto;
  - cambio de cámara en cada frase (general, medio, primer plano, picado, contrapicado, lateral) y acercamientos o temblor en los picos de tensión;
  - personajes con sus rasgos de firma completos e iguales en todo el video;
  - insertos gráficos ligados a la frase (cifra, mapa, titular, documento, mensaje, lista);
  - los hitos seguros contados con detalle, los spoilers fuera y el tema en la pregunta final;
  - la ficha experta, los datos verificados y la revisión visual cuadro por cuadro.
  - y, sobre todo eso, **cada obra a su manera**: el tratamiento por género cambia la cámara, la luz, el temblor, la música, los insertos y qué empuja el hilo (`estilo/ESTILO.md` § Tratamiento por género).

- 🏆 **Videos patrón: *Beetlejuice* (07-12-2026) y *Al filo del mañana* (08-12-2026).** Son los de más vistas del canal y el usuario los fijó como patrón. Sus guiones están en `estilo/patron-aprobado.json` y `estilo/patron-aprobado-2.json`; el MP4 de *Al filo del mañana* es la referencia `ref11`. Las referencias **suman detalles, no cambian el estilo**.
- 📈 **Qué retiene en los 2 patrones** (medido el 09-12-2026; cada guion nuevo lo revisa en `evaluacion.md` § Retención):
  1. **Cifra imposible en los primeros 2 s**, dicha y en pantalla como palabra clave: «125 AÑOS», «300 VECES».
  2. **Premisa de alto concepto con una regla del mundo** («estás muerto y nadie te ve», «cada vez que mueres, el día vuelve»), explicada en las primeras 9 frases, antes de usarla.
  3. **Protagonista ancla**, siempre igual y casi siempre en cuadro, reaccionando (boca abierta, manos a la cabeza).
  4. **Cambio de escena y de palabra clave en cada frase** (una cada 3,5 a 4 s) y un kicker por tramo: IMAGINA QUE…, EL DETONANTE o EL PROBLEMA, LO PEOR, SI FUERAS TÚ.
  5. **Insertos que explican la regla:** la cifra, el documento y la lista de reglas («no salir; asustar; esperar», «esquivar; disparar; correr»). Son 5 a 8.
  6. **Escalada sin relleno:** cada frase nace de la anterior (pero, entonces, por eso, lo peor es que).
  7. **Corte en suspenso en una acción a punto de pasar:** «cuando su nombre sale por tercera vez», «cuando por fin sabes dónde se esconde».
  8. **Pregunta final como dilema personal de sí o no:** «¿llamarías al demonio para recuperar tu hogar?», «¿morirías mil veces para salvar a todos?».
  9. **Medidas:** 19 a 22 frases, 230 a 257 palabras, 73 a 80 s, más escenas de día que de noche en acción. La meta nueva de 65 a 70 s se logra con 18 a 20 frases más cortas, sin perder ninguno de los 8 puntos.
- 🎵 **Gancho y clímax como una canción (pedido del usuario, 12-12-2026).** El foco de cada guion es el gancho de los 2 primeros segundos y el clímax. Sale del análisis de un video de referencia (del que no se toma el estilo, solo cómo se cuenta):
  - **Apertura, por prioridad** (`validar_guion.py` y `ganchos.py` la reconocen):
    1. **Cifra o regla primero** (prioridad): la cifra o la regla en las 3 primeras palabras, sin relleno antes. Ej.: «125 años encerrado con extraños en tu propia casa.» y, en la frase 2, «Imagina que…» para que el canal se reconozca.
    2. **«Imagina que…»**: la insignia del canal, como frase 1.
    3. **Pregunta-gancho**: «¿Por qué alguien elegiría morir mil veces?».
    - Para tener una gama amplia: de cada 3 videos, al menos 2 abren con la opción 1. Anota la forma en `historial.md`.
  - **Cada frase engancha con la siguiente:** responde lo que dejó abierto la anterior y abre algo nuevo (pero, hasta que, nadie sabe, el problema es…). Ninguna frase cierra el tema por completo antes del clímax.
  - **Estribillo:** una frase de las 4 primeras promete algo («sin saber que una sola pista lo cambiará todo», marcada `"promesa": true`) y el clímax lo paga en el último tercio, antes de «Y justo cuando…» (`"estribillo": true`), sin spoiler: como una canción que se acerca al coro. El estribillo retoma una palabra o la cifra de la promesa.
  - **Cierre, por prioridad:**
    1. **Bucle** (prioridad): la pregunta final repite la cifra o una palabra de la frase 1, para que el video vuelva a empezar sin que se note. Ej.: abre «Dos niñas salen a jugar… y nunca vuelven» y cierra «Si fueran tus hijas, ¿hasta dónde llegarías?». La frase del título dice solo el título («Prisioneros.»).
    2. **«Se trata de…»**: la insignia del canal: «Se trata de <título>.» y «Si fueras tú, ¿…?».
  - 🎬 **Las 3 últimas frases (pedido del usuario, 21-12-2026):** después de «Y justo cuando…» van, en este orden, el **nombre de la película** (`"titulo": true`), la **pregunta que genera conversación** y la **invitación a compartir** (`"compartir": true`). Compartir nunca va antes del título: `validar_guion.py` se detiene si no es la última frase.
  - ⏱️ **Cierre corto tras el título (blow-up de *Volver al futuro*, 21-12-2026; ajustado el mismo día):** el título va solo, sin «el viaje más divertido del cine» (el porqué de verla pasa a la descripción); la pregunta tiene 9 palabras o menos y la invitación a compartir, 12 o menos. `construir.py` mide la voz y se detiene si desde el título hasta el final pasan más de 8 s.
  - **Invitación a compartir:** la última frase (`"compartir": true`, 12 palabras o menos) pide enviarla a alguien concreto, sin ofrecer nada a cambio: «Envíasela a ese amigo que siempre adivina al culpable.»
- 📂 **Referencias:** `videos tiktok/referencias/` (videos que sube el usuario), `referencias/GUSTOS.md` (qué le gusta de cada uno) y `referencias/RENDIMIENTO.md` (qué videos rinden en TikTok y quién los ve). Léelos antes de las ideas. Lo que ya se aplica en este estilo:
  - Estructura con apertura de cifra, «Imagina que…» o pregunta, y cierre en bucle o «Se trata de…» (ref01, ref06; cambio del 12-12-2026), sin nombres de personajes, sin spoilers.
  - Explicar con la paradoja o el resultado primero y luego el porqué, un hecho por frase con giros en «pero» (ref02).
  - Una imagen literal por frase y apoyos gráficos que explican: insertos con cifras, reloj, ruta, documento (ref02, ref06, ref08).
  - Colores vivos en la paleta y el acento (ref02); un lugar con su color propio y coherente en todo el video (ref03, ref08).
  - Hilo que retiene después del gancho y un mismo personaje siempre igual: protagonista ancla (ref03, ref05, ref08).
  - Voz continua, sin silencios largos (ref01, ref04, ref05); cambio de escena en cada frase (ref06).
  - Sin imágenes, pósters ni logos de la película (ref07).
- 🔒 **El estilo aprobado no cambia solo.** Cada ejecución usa el estilo aprobado y lo que ya está en `GUSTOS.md`; no revisa ni pregunta por referencias.
- 📥 **Guardar una referencia (solo cuando el usuario lo pide):** el usuario sube el archivo a `videos tiktok/referencias/` con nombre `AAAA-MM-DD-refNN` y te pide guardarlo.
  1. Mide el video (duración, cortes, texto, colores, ritmo) y anota en `GUSTOS.md` una entrada con la plantilla del archivo: qué le gusta, medición y cómo pasa al estilo.
  2. Aplica solo lo que el usuario dijo que le gusta y que calce con el Toon de cine; lo demás va en «No se toma».
  3. Muestra cuadros de prueba antes de cambiar la skill; el cambio va por pull request a `main`.
- 🎞️ **Películas ya reseñadas:** cada video terminado queda en `videos tiktok/peliculas-usadas.txt` (`registro.py reservar` y `estado`) y en su carpeta de `instrucciones/`. Si el usuario avisa de un video hecho fuera de la skill, agrégalo al registro con «reseñada».

## 2. Lectura de tendencias

El canal hace un solo tipo de video: la reseña de una película o serie (se eliminó el formato 80 % fijo y 20 % variable el 09-12-2026). Las tendencias deciden **qué obra y qué ángulo atacar**, y **cómo viralizarlo**.

1. Lee `videos tiktok/tendencias/` (lo más reciente manda; lo de más de 14 días está vencido).
2. **yt-viral (lo que funciona en el nicho):**
   - Arma la lista con `python3 -I .claude/skills/creador-tendencias/viral.py <carpeta>/viral.json` (1 a 2 min). Suma los canales fijos de `tendencias/canales.txt` y los que descubren las búsquedas de `tendencias/busquedas.txt` (con sus filtros: short, 4k, this week, allintitle). Solo listados públicos de YouTube, nunca con sesión iniciada.
   - Si el usuario dejó listas propias en `tendencias/*.json` (formato de `swipe.py`: `channel`, `title`, `views`, `url`, `duration`), súmalas.
   - Corre `python3 .claude/skills/yt-viral/swipe.py <lista>.json --min 2.0 --json`.
   - Descarta del top lo que no es cine ni series de imagen real (deportes, animación infantil, videojuegos).
   - El nombre de fórmula suele salir «Unclassified» con títulos en español: importan el múltiplo y el título. Toma los 5 de mayor múltiplo y la estructura que comparten; eso alimenta las ideas y el criterio «Encaje con una tendencia real».
   - Si no hay lista ni red, sigue sin este paso y dilo en la entrega.
3. **Otras redes (siempre, máx. 6 búsquedas web):** busca qué películas y series se mueven esta semana y cómo se cuentan:
   - **TikTok:** hashtags y sonidos de cine en tendencia, reseñas virales de la semana (Creative Center, notas de prensa sobre tendencias).
   - **Instagram Reels y X:** películas y series de las que se habla esta semana.
   - **Reddit** (r/movies, r/television, r/peliculas): lo más comentado.
   - **Plataformas en Chile:** Top 10 de Netflix Chile y lo más visto en otras plataformas (FlixPatrol), estrenos de cine de la semana.
   - **Google Trends** o notas de búsquedas en alza sobre cine.
   - Usa solo fuentes públicas y anota la fuente y la fecha de cada dato. Si una red no responde (hoy la red del entorno bloquea TikTok, Netflix Top 10, FlixPatrol y Reddit directos), usa la búsqueda web y dilo en la entrega.
4. **Qué atacar y cómo viralizar:** cruza las 3 fuentes (yt-viral, otras redes, historial del canal) y escribe en `evaluacion.md` § Tendencias:
   - 3 obras o temas en alza y por qué;
   - el ángulo que más se repite en lo que funciona (premisa imposible, cifra, dilema, «nadie habla de…»);
   - los hashtags y palabras que están ganando;
   - qué de eso calza con los 8 puntos de retención de los patrones (§0 b).
5. Si no hay nada nuevo, usa tu criterio de creador y dilo en la entrega: «sin tendencias nuevas, lote con criterio propio». **Nunca inventes datos de tendencias.**

## 3. Generar y autoevaluar ideas

1. **Genera 10 ideas**: título (película o serie), gancho de los primeros 2 s, ángulo y por qué ahora. Antes, lee `referencias/RENDIMIENTO.md`: el público es 83 % hombres, 85 % de 18 a 34 años, 92,6 % de Chile y 100 % no seguidores (llega por «Para ti»). Lo que más rinde: premisa con cifra imposible o regla extrema (una hora = siete años, 125 años, 456 personas, enterrado vivo), ciencia ficción, sobrenatural, supervivencia y suspenso.
2. **Puntúa cada idea de 0 a 100** con esta rúbrica:
   - 🪝 Gancho en 2 s (0–25)
   - 📈 Encaje con una tendencia real (0–20)
   - 🆕 Novedad frente al historial (0–20)
   - 🦸 Personajes dibujables (ficticios con arquetipo detallado) y sin spoilers (0–15)
   - 🔁 Encaje con los patrones de retención: cifra imposible, regla del mundo, dilema final (0–10)
   - 💬 Probabilidad de comentario o guardado (0–10)
   - Para puntuar «Gancho» y «tendencia», compara con los 6 videos de más me gusta de `RENDIMIENTO.md`: una idea que no tenga una cifra o una regla tan fuerte como ellos no pasa de 15 en Gancho.
3. **Umbral: 80 puntos.** Si ninguna llega, reescribe las 3 mejores y vuelve a puntuar. Máximo 3 rondas.
4. Si después de 3 rondas nada llega a 80, elige la mejor y escribe en la entrega cuál es su punto débil.
5. Guarda la evaluación en `videos tiktok/instrucciones/AAAA-MM-DD-titulo/evaluacion.md` (todas las ideas, puntajes y la elegida).
6. **Autocrítica de la elegida:** antes del guion, escribe sus 2 riesgos (ej. «la premisa necesita mucho contexto», «el personaje principal es difícil de dibujar») y cómo los vas a resolver.

## 3 b. Gancho con yt-script (se queda el que más puntúa)

Plantillas extra en `ganchos-plantillas.md` (curiosidad, identidad, valor, pregunta y giro, guardadas a pedido del usuario): úsalas cuando ayuden, también en la primera línea y el comentario fijado. En el gancho calzan con cualquiera de las 3 aperturas (§0 b, 🎵).

1. **Voz:** copia `videos tiktok/voz-alex.md` a `~/.claude/youtube/voice.md` (crea la carpeta si falta). Así `yt-script` no pide tres videos: el resultado final siempre va en voz Alex.
2. **Cinco ganchos** para la idea elegida, con las 21 fórmulas de `.claude/skills/yt-script/hooks.json`: **3 de la opción 1** (la cifra o la regla en las 3 primeras palabras), **1 con «Imagina que…»** y **1 pregunta-gancho «¿…?»** (§0 b, 🎵). Todos dicen de qué va y muestran lo más fuerte en las primeras 10 palabras, con una cifra si la obra lo permite.
3. Escribe cada gancho en `ganchos.txt` como `español | traducción fiel al inglés`. La traducción es necesaria porque `hookscore.py` solo lee inglés.
4. Corre `python3 .claude/skills/creador-tendencias/ganchos.py --json ganchos.txt`.
   - 🥊 **Si hay empate en el primer lugar, no se elige a dedo (pedido del usuario, 22-12-2026):** `ganchos.py` imprime `EMPATE` y se detiene. Escribe 2 ganchos nuevos **más adictivos** que los empatados (la consecuencia más extrema, una cifra que cae o una regla que da rabia; menos palabras) y vuelve a correr, hasta que quede uno solo arriba.
5. **Se usa solo el ganador** (el de mayor puntaje; `ganchos.py` suma +10 a la opción 1 y +4 a «Imagina que…» para darles prioridad), palabra por palabra, como primera frase del guion. Si ganó la opción 1, la frase 2 empieza con «Imagina que…». Guarda el ranking en `evaluacion.md`.

## 4. Guion propio

Carpeta del video: `videos tiktok/instrucciones/AAAA-MM-DD-titulo/` (es `<carpeta>`).

1. **Ficha:** título en Chile (o el original si no hay), título original, año, tipo (película o serie), género. Basta una fuente confiable por dato; máx. 6 búsquedas web.
1 b. **Ficha experta (§0, 🎓):** investiga la obra completa (hasta 6 búsquedas web más, aparte de las de la ficha) y escribe en `evaluacion.md` § Ficha experta: sinopsis por actos con el final, la lista de hitos con su tipo (seguro, insinuado o spoiler), la ficha de cada personaje y las fuentes. Si no puedes confirmar el final o un hito, búscalo; si sigue dudoso, ese hito no entra al guion.
2. **Firma visual primero:** anota en `evaluacion.md` lo que hace reconocible la obra: 2 o más lugares, 2 o más personajes con sus rasgos de firma, 1 o más objetos, 3 o más escenas recordadas y la paleta. Si un lugar u objeto no existe en el motor, dibújalo ahora (apóyate en `hyperframes-registry` para efectos). El hilo y las escenas se construyen para mostrar esas piezas.
   - 🚗 **Objeto icónico dibujado y en acción (blow-up de *Volver al futuro*, 21-12-2026):** el objeto que define la obra se dibuja para ella, nunca con un objeto genérico del motor (el auto morado del barrio no es la máquina del tiempo; un cartel de «expediente» no es la torre del reloj). Va en `firma.icono` (`{"objeto": "maquina_88", "frases": [1, 12]}`), sale en acción en el primer cuadro (aparece con «+», alguien cruza, corte de cámara o un objeto que se mueve solo, como `maquina_88`) y vuelve en su momento cumbre. Si el motor no lo tiene, se dibuja en `estilo/toon/toon.js` antes del guion. Se ve en acción 3 veces o más (blow-up de *Nada es lo que parece*). `construir.py` se detiene si el icono es genérico, falta en la frase 1 o aparece en menos de 3 frases.
2 a. **Análisis y tratamiento:** con la ficha lista, define cómo se cuenta **esta** obra (género, tono, familia de gancho y por qué) en `firma.tratamiento` y en `evaluacion.md` § Tratamiento. Sigue `estilo/ESTILO.md` § Tratamiento por género: cámaras, luz, temblor, música, insertos y qué empuja el hilo. Dos películas de géneros distintos no se ven ni se sienten igual.
2 b. **Momentos clave:** con la firma lista, elige los 2 o 3 momentos seguros que se contarán con detalle y anota los spoilers que se omiten (§0, 🎯). El hilo les da espacio: cada uno ocupa 2 o 3 frases.
2 c. **Ambiente y personajes (pedido del usuario, 10-12-2026):** antes del hilo, lista en `evaluacion.md` § Ambiente los escenarios que se repiten en la obra y, para cada uno, su luz, clima, color y textura. Luego define `firma.ambiente` (uno por lugar de la firma) y `firma.caracterizacion` (uno por personaje de la firma, con su `ambiente` y sus `rasgos_en_escena`). Las escenas de la reseña deben mostrar ese ambiente, no solo el lugar.
2 d. **¿Qué pide el guion? (pedido del usuario, 22-12-2026):** **no se empieza mirando qué tiene el motor.** Con el hilo en la mano, anota por frase qué objeto, lugar, ropa o gesto **pide la obra** para sentir que se está viendo la película, y cómo es en ella. Va en `guion.json`: `"pide": [{"frases": [10], "que": "el guardia y el castigo doble", "obra": "le quita un punto completo y duplica los votos malos por 24 horas", "elemento": "voto_doble"}]`, y cubre todas las frases menos el título y compartir.
   - **Recién después** se revisa qué del motor sirve de apoyo. Lo que no exista o se vea genérico **se dibuja para la obra** en `estilo/toon/toon.js`, antes del render. Nunca se cambia la frase ni se usa algo parecido «porque ya estaba».
   - `construir.py` se detiene si falta una frase, si el elemento no está en la escena o si se abusa de los objetos genéricos.
2 e. **Animaciones que explican (pedido del usuario, 22-12-2026):** 3 frases o más llevan una animación por etapas que **explica la idea**, no solo la adorna. Ej.: baja el ascensor y a mitad de camino la mente se parte en dos; una estrella roja se divide en dos golpes y aparece «×2»; el zapato apretado sale volando y el pie respira.
   - Va en `"explica": [{"frase": 10, "idea": "cada mal voto vale doble", "elemento": "voto_doble", "etapas": ["cae una estrella", "se parte en dos golpes", "aparece ×2"]}]` (2 etapas o más: antes, cambio, después). Se dibujan con `paso()` (ESTILO § Movimiento fluido).
   - Prueba: con el video en silencio, ¿alguien entiende la idea? Cada una cuenta como apoyo gráfico junto a los insertos.
3. **Hilo:** antes de redactar, escribe en `evaluacion.md` el hilo en 6 a 8 pasos de causa y efecto (uno por línea: «porque pasa A, el protagonista hace B») y, al final de cada paso, **dónde ocurre** entre corchetes con el lugar del motor (`[aeropuerto]`, `[avion]`, `[pista]`, `[templo]`…). Si un lugar no existe en el motor, anótalo como «falta dibujar» y dibújalo antes del guion. Todas las frases salen de ese hilo, en ese orden. Una sola historia, un solo protagonista (el «tú»); los demás personajes entran solo si mueven ese hilo.
4. **Estructura de la reseña:** gancho ganador (cifra primero, «Imagina que…» o pregunta) → promesa (`"promesa": true`, en las frases 1 a 4) → mundo normal → detonante («Pero un día…») → 2 o 3 escaladas que enganchan («y lo peor es que…») → estribillo, el clímax que paga la promesa sin spoiler (`"estribillo": true`) → «Y justo cuando…» (corte en suspenso) → título («<Título>.» en el cierre en bucle, o «Se trata de <título>.») → pregunta final de 9 palabras o menos (en bucle con la frase 1, o «Si fueras tú, ¿…?» con «Se trata de…») → invitación a compartir (`"compartir": true`: «Envíasela a quien…»), siempre la última.
   - 🚪 **Una sola apertura (blow-up de *Volver al futuro*, 21-12-2026):** «Imagina que…» solo puede ir en la frase 1. Si la frase 1 abre con la cifra o la regla, el video sigue esa misma historia: nunca un segundo «Imagina que eres…» para presentar al protagonista (eso reinicia el video a los 8 s). El protagonista se presenta con «Eres…» en la frase 2.
   - 🧱 **Máximo 6 momentos, cada uno abierto con su consecuencia:** anota en `guion.json` `"momentos": [{"desde": 1, "nombre": "la regla de las 88 millas"}, {"desde": 4, "nombre": "…"}, …]` (6 o menos, antes del título). La primera frase de cada momento, después del primero, dice la consecuencia del anterior: «Pero…», «El problema:…», «Lo peor:…», «Entonces…». `validar_guion.py` se detiene si hay más de 6 o si un momento no abre así.
   - ⏰ **Un reloj visible desde la mitad:** `"plazo": {"desde": <frase>, "texto": "10:04 EL RAYO", "tipo": "reloj"}` (o `"tipo": "foto"` para la foto que se borra). Aparece arriba, en la línea del kicker, a más tardar en la mitad del video, con una barra que se acaba hasta «Y justo cuando…», y titila en rojo al final. Mientras se ve, no hay kickers. Si la obra no tiene nada que corra, se anota `"plazo": {"ninguno": "<motivo>"}`.
5. **Escritura:** segunda persona, presente, un hecho por frase de 12 palabras o menos, una sola línea causal (por eso, pero, entonces, mientras). Cada frase responde lo que dejó abierto la anterior y abre algo nuevo; `validar_guion.py` avisa si 3 frases seguidas no dejan nada pendiente. Cada frase avanza la historia: nada se dice dos veces, ninguna frase arranca igual que la anterior y no hay preguntas sueltas antes de la final. **185 a 210 palabras** (65 a 75 s con Alex); hasta 425 (150 s) solo si la obra lo necesita. Nada del final de la historia.
6. **Palabra clave por frase:** 1 a 3 palabras en mayúsculas, la imagen de la frase. Un **kicker** cada 3 a 5 frases para marcar el tramo (EL DETONANTE, EL PROBLEMA, LO PEOR, SI FUERAS TÚ), nunca mientras se ve el reloj del plazo.
7. **Reparto y escenas (coherencia con la sinopsis):** define una vez el `reparto` con los personajes reales de la historia (edad, sexo, rasgos: barba, lentes, placa de policía…). Cada frase lleva una `escena` de una línea que muestra **su lugar, su acción y su objeto clave** («comparten la cena» → `comedor`; «una casa rodante» → `casa_rodante`; «vives dentro de un avión» → `avion`; «la llevas a tu avión» → `pista` con los personajes caminando hacia la escalerilla). El lugar sale del hilo: si la voz no nombra un lugar nuevo, la escena sigue en el último lugar narrado. Cambia de cámara en cada frase. **Dirige cada escena palabra por palabra** (ESTILO § La voz manda y § Dirección de escena), con su campo `ve`: quién entra o cruza (`@-1.3~0`), dónde corta la cámara (`general>primer_plano`), qué figurantes pasan (`extras3`), qué objeto aparece (`maleta@0.4+`) y qué gesto va en `detalle`. Prefiere `dia` o `tarde` salvo que la escena de la obra sea de noche. Formato y opciones en `estilo/ESTILO.md`; ejemplo completo en `estilo/ejemplo-guion.json`.
   - **Ficha de personajes ficticios:** antes del reparto, anota en `evaluacion.md` cada personaje no humano con sus rasgos de firma (silueta, colores dominantes, accesorio, rostro) y el atributo que lo dibuja (`juguete`, `capa=`, `mascara=`, `armadura=`, `orejas=`, `un_ojo`…). Usa `ficticio` en su descriptor. `construir.py` se detiene si tiene menos de 4 rasgos.
8. **Insertos (peso a la trama):** marca con `"inserto": "<tipo> <dato>"` las 5 a 10 frases que mueven el hilo (detonante, pistas, escaladas): el reloj que corre, la ruta del viaje, el expediente, el titular, la llamada. El dato sale de la frase: si muestra una cifra o palabras, la frase las dice. Tipos y reglas en `estilo/ESTILO.md` § Insertos. En esas escenas, el protagonista va primero y con un solo acompañante a su izquierda.
9. **Paleta y ánimo** según la obra (reglas en `estilo/ESTILO.md`).
10. Escribe todo en `<carpeta>/guion.json` (esquema en `estilo/construir.py`), con su `firma`, y el texto corrido en `<carpeta>/guion.txt`.
11. Pasa el texto por `stop-slop` si está disponible: sin muletillas ni frases de póster.

## 4 a. Validar el guion (obligatorio, antes del video)

1. `python3 -I .claude/skills/creador-tendencias/validar_guion.py <carpeta>/guion.json`
2. **Primero, la coherencia de la trama** (pedido del usuario, 21-12-2026): el validador es ante todo un detector de incongruencias, porque la fluidez es lo que hace fácil de consumir el video. Marca con «incoherencia:»:
   - **Saltos en el hilo:** una frase que no retoma nada de las 2 anteriores (ni nexo, ni palabra, ni «él/ella/eso…», ni el «tú»). Uno es aviso; 3 frenan el video.
   - **Dos presentaciones del protagonista** («Eres un…» dos veces) y **reinicios** a mitad del video («todo empieza…», «esta es la historia de…»).
   - **La hora que dice la voz contra la que se ve** (dice «de noche» y la escena es de día).
   - **El reloj del plazo** que muestra algo que la voz no dijo, y **la pregunta final** que no vuelve al tema ni al comienzo.
   - Lo demás que rompe la historia: frases que dicen lo mismo, preguntas sueltas, personajes que la voz nombra y no están en el reparto, el «tú» que desaparece, la promesa que el estribillo no paga, insertos que muestran algo que la frase no dice y spoilers. `construir.py` completa con la escena: lugar, acción y objeto que nombra la voz.
3. Después, la estructura que sostiene esa fluidez: orden de la reseña, largo (175-425 palabras, objetivo 185-210; frases de 16 palabras o menos), repeticiones (frases parecidas, arranques iguales, palabras repetidas, claves o kickers repetidos), hilo (el «tú» no desaparece más de 3 frases, conectores, personajes del reparto, sin preguntas sueltas ni spoilers) e insertos (cantidad, ligados a su frase, sin tipo repetido seguido).
4. Corrige y vuelve a correr hasta que diga `guion ok` (0 errores y 2 avisos como máximo). Al corregir, reescribe la frase desde el hilo; no la parches con sinónimos.
5. `construir.py` corre el mismo validador y se detiene si el guion no pasa.

## 4 a b. Segunda validación (guía: `guion-pelicula`)

`guion-pelicula` no da la estructura ni el formato: se usa su checklist como **segunda revisión**. Lee `.claude/skills/guion-pelicula/SKILL.md` (§2 y §3) y responde en `evaluacion.md` § Segunda validación, punto por punto, con ✅ o con la corrección hecha:

1. **Prueba de claridad:** ¿se entiende quién soy, qué quiero, qué me lo impide y qué debo decidir?
2. **Reglas del mundo:** ¿se explican antes de usarse? ¿El detalle del inicio (la cifra, el objeto) vuelve cerca del final?
3. **Pregunta abierta y escaladas:** ¿hay siempre una pregunta abierta y una escalada cada 10 a 15 s?
4. **Imagen literal:** ¿cada frase se puede dibujar tal cual («cada día hay más sillas», no «la situación empeora»)?
5. **Ritmo según el género:** frases más cortas en acción y suspenso, más respiradas en drama, lentas hasta el susto en terror.
6. **Personaje icónico:** nunca «Imagina que eres [nombre]»; se describe quién es y qué lo hace único en 10 palabras o menos.
7. **Contenido:**
   - menores de 18 años como personajes solo si la violencia no se ve en cuadro (decisión del usuario, 11-12-2026); nunca en muerte, abuso o violencia sexual;
   - nunca pedir interacción a cambio de algo;
   - español latinoamericano neutro;
   - temas sensibles (suicidio, abuso, violencia sexual, TCA) como tragedia, sin métodos, y en la descripción: «Si estás pasando por un momento difícil, en Chile puedes llamar gratis al *4141, las 24 horas.»
8. **Datos:** ¿cada dato sale de una fuente anotada? Lo que no se puede confirmar no entra.

Lo que no se toma de `guion-pelicula`: su estructura fija, el guion visual en `.txt`, los hashtags fijos, la sala de cine y el motor Sci-Fi Sitcom Toon.

## 4 a c. Validar ambiente y personajes (obligatorio, antes de cualquier video)

Pedido del usuario (10-12-2026): ninguna reseña se renderiza sin que el ambiente y los personajes estén validados. Responde en `evaluacion.md` § Validación de ambiente, punto por punto, con ✅ o con la corrección hecha:

1. **Escenarios de la obra:** ¿cada escenario recurrente tiene su luz, clima, color y textura en `firma.ambiente`? ¿Se ve en al menos una escena?
2. **Lo característico se ve:** en `contactos.jpg`, ¿el ambiente de cada escenario se distingue de un fondo genérico (polvo, cabina, espacio oscuro, olas, biblioteca…)? Si es genérico, corrige la escena o dibuja el ambiente en `toon/toon.js` antes del render.
3. **Personajes por ambiente:** ¿cada personaje tiene `rasgos_en_escena` en el lugar donde aparece, y su aspecto cambia según el ambiente (polvo, traje, abrigo)?
4. **Coherencia del tiempo y del clima:** ¿la hora (día o noche), el clima y la luz de cada frase coinciden con el ambiente que narra la voz?
5. **Paleta:** ¿la paleta del video sigue la paleta de cada escenario y la de la obra?

Si algún punto falla, corrige `guion.json` y vuelve a correr `construir.py <carpeta> --sin-render`. `construir.py` se detiene si falta `firma.ambiente` o `firma.caracterizacion`. Escribe «ambiente y personajes: ok» en `evaluacion.md` antes de seguir con § 4 b.

## 4 b. Video (estilo Toon de cine)

Ningún video se genera sin « ambiente y personajes: ok » (§ 4 a c).

0. **Escucha el ritmo (pedido del usuario, 22-12-2026):** `construir.py` lee por párrafos e imprime «voz fluida: X sílabas/s (de A a B)». Si una frase sale apresurada o lenta, se reescribe más corta o con una coma; no se acelera la voz.
1. `python3 -I .claude/skills/creador-tendencias/estilo/construir.py <carpeta>` hace voz Alex, música, proyecto, chequeo y render. Deja `<carpeta>/video.mp4`.
2. Si avisa que la voz dura menos de 61 s, alarga el guion y corre de nuevo.
3. **Primero sin render:** `construir.py <carpeta> --sin-render`. Arma el proyecto y corre `estilo/validar_frames.mjs`, que se para en cada frase y en la tarjeta del título y deja `<carpeta>/frames/` (una captura por frase, `contactos.jpg` e `informe.json`).
4. Si sale `COHERENCIA:`, `ERROR:` o `ERROR CUADRO:`, corrige `guion.json` (escena, cámara, posición `@x`, largo de la clave o del inserto) y corre de nuevo. Si la `COHERENCIA` dice que el motor no tiene un lugar, dibújalo en `estilo/toon/toon.js` antes de seguir; no cambies la frase para esquivarlo. No uses `--forzar` salvo que el aviso sea falso. Los `AVISO CUADRO:` se corrigen si tocan al protagonista.
5. **Revisión visual obligatoria:** mira `frames/contactos.jpg` (una sola imagen) y responde en `evaluacion.md`, frase por frase, solo lo que falle:
   - ¿Se lee completo el título de la obra y cada palabra clave?
   - ¿El lugar, los personajes y el objeto son los que dice la frase? ¿El mismo personaje se ve igual en todo el video?
   - **Tratamiento:** ¿la hoja se siente del género de la obra (luz, cámara, colores, ritmo)? ¿Se distingue de los últimos videos de otro género?
   - **Momentos clave:** ¿se entiende qué pasa en cada uno, qué está en juego y qué hace el protagonista? ¿Alguna frase o imagen revela un spoiler?
   - **Experto:** ¿cada hito seguro de la ficha se ve y se entiende en su frase? ¿Los personajes llevan los rasgos de su ficha en todas sus escenas? ¿Alguna imagen insinúa un hito marcado como spoiler?
   - **Prueba de reconocimiento:** tapando el título, ¿alguien que vio la obra la reconoce por la hoja? Anota los 3 elementos que la delatan.
   - ¿El fondo es el lugar que nombra la voz (o el último que nombró)? ¿Se ve la entrada o el movimiento que narra (subir al avión, cruzar la muralla, caminar por el aeropuerto)?
   - ¿El inserto muestra lo que se narra y se entiende?
   - ¿Cada personaje ficticio se distingue de un humano a primera vista y recuerda al original sin copiarlo?
   - ¿Alguna cara u **ojo** tapado (por el inserto, un texto, un brazo u otro personaje), cortado o personaje fuera de cuadro?
   - **Trama fiel:** frase por frase, ¿lo que hace cada personaje en el cuadro es lo que dice la voz (quién hace qué, con qué objeto)? Si la voz dice «lanza su bota», ¿se ve la bota?
   - **Portada:** ¿el título está centrado y limpio (nada detrás ni encima de las letras)?
   - **Ambiente:** ¿los colores, la hora, el clima y los elementos gráficos son los del lugar y el momento que narra la voz?
   - **La voz manda:** frase por frase, escucha cada palabra: ¿cada cosa que dice se ve, con detalle (si dice «libros» hay una librería y caen; si dice «polvo» hay tormenta)? Mira también la secuencia de 6 instantes de las frases con animación para confirmar que se mueven. ¿Algún efecto quedó mal o no se entiende? Se quita o se rehace.
   - **Movimiento fluido (22-12-2026):** en 4 instantes por frase, ¿cambia algo que cuenta la historia (cara, pose, objeto por etapas, nota)? Los pies siguen el avance, nadie se congela y las animaciones de «explica» se entienden sin sonido.
   - **Movimiento y luz:** ¿se ve un video vivo, como ref08 (alguien llega, cruza o sale; la cámara corta; el fondo tiene gente u objetos que se mueven)? ¿Algún cuadro se ve oscuro o gris? Mira la línea «luz media · saturación» que imprime `validar_frames.mjs` y los planos abiertos: el personaje de cuerpo entero con el lugar lleno.
   - Si algo falla, corrige y vuelve al paso 3. Escribe «revisión visual: ok» cuando no quede nada.
5 b. **Autoevaluación de cuadros (puntaje):** abre uno a uno, a tamaño completo, los cuadros de `frames/` del gancho, el detonante, cada momento clave, el «Y justo cuando…», el título y la pregunta final (8 o más). Anota también cuántos cuadros repiten fondo: un fondo genérico (calle, ciudad, carretera, horizonte nocturno) no pasa de un tercio, y cada momento tiene su propio lugar (`construir.py` avisa). Puntúa cada uno de 0 a 10, 2 puntos por criterio:
   1. **Coherencia:** muestra exactamente lo que dice su frase (lugar, acción, objeto).
   2. **Detalle y reconocimiento:** rasgos de firma completos; alguien que vio la obra la reconoce.
   3. **Legibilidad:** palabra clave, subtítulos e inserto se leen sin esfuerzo.
   4. **Composición:** caras visibles, nadie cortado, el protagonista al frente.
   5. **Ambiente y género:** luz, colores y cámara del tratamiento.
   - Anota la tabla de puntajes en `evaluacion.md` § Autoevaluación de cuadros (una línea por cuadro). **Un cuadro con menos de 8 se corrige** y se vuelve al paso 3. El promedio final va en la entrega.
6. Recién entonces, el render: `construir.py <carpeta>` (repite la validación y renderiza).
7. Si el render falla dos veces por una causa técnica, detente y di en qué paso falló.
8. **Revisión del MP4 final:** saca un cuadro cada 2 s (`ffmpeg -i video.mp4 -vf "fps=1/2,scale=180:-1,tile=9x5" -frames:v 1 hoja.jpg`) y míralo. Busca lo que la validación por frase no ve: caras u ojos tapados a mitad de plano, textos que se pisan en la transición, voz y subtítulo distintos. Si algo falla, corrige y vuelve a renderizar.
9. Copia el MP4 a `videos tiktok/exportables/AAAA-MM-DD-titulo.mp4`. Las carpetas `proyecto/` y `frames/` no se suben a git (pesan); sí `guion.json`, `guion.txt` y `evaluacion.md`.

## 4 c. Empaque con yt-package y yt-seo

En TikTok, el «título» es la **primera línea de la descripción** y la «miniatura» es el **texto de la portada**.

1. **yt-package:** escribe 10 primeras líneas y córrelas con `python3 .claude/skills/yt-package/title.py <archivo>.txt --thumb "<texto de portada>"`. Se queda la que más puntúa.
   - La portada es el título de la obra y no debe repetir palabras de la primera línea.
   - Ni nombres de personajes ni de personas reales en la primera línea; solo el título de la obra.
   - Las 10 incluyen las formas que más rinden en el canal (`RENDIMIENTO.md`): premisa directa con la cifra («Una hora en otro planeta equivale a siete años para tus hijos.»), «Título (año) | premisa con cifra» y premisa + «¿Qué harías?».
1 b. **Título de YouTube Shorts:** sigue la prueba vigente de `aprendizajes-blowup.md`. Hasta el 22-12-2026 es la pregunta del dilema y el título: «¿Arriesgarías no nacer por volver a casa? | Volver al futuro (1985)», nunca solo «Volver al futuro (1985)». La pregunta deja ver el dilema antes de abrir el Short (12 palabras o menos). Cuando la prueba termina, el usuario decide si sigue.
2. **yt-seo:** escribe las 3 búsquedas que este video debería ganar (ej. «película de suspenso en Netflix», «serie parecida a…»). Las dos primeras líneas de la descripción deben contener sus palabras.
   - **Palabra fija:** «películas recomendadas» va siempre en las dos primeras líneas de la descripción. Es la búsqueda que más trae visitas al perfil.
   - **Temporada:** la fecha de publicación manda una palabra de temporada, sin forzarla. Septiembre: «fiestas patrias» (Chile). Diciembre: «Navidad» o «Papá Noel», solo si la película calza con ese tema. Si no calza, no se usa.
   - **Búsquedas variables:** los títulos o nombres que traen visitas en una semana (Papá Noel, Beetlejuice, Dunkerque) no se fijan en la skill. Se revisan en `referencias/RENDIMIENTO.md` y solo entran si el video los justifica.
3 a. **Tema por mes (pedido del usuario):** el mes de publicación manda el tipo de obra, además de las tendencias y del registro (§0). La obra sigue siendo la que el registro deja libre.
   - **Octubre:** terror, Halloween y suspenso sobrenatural (casas embrujadas, infecciones, rituales, criaturas de noche).
   - **Julio:** vacaciones de invierno y frío en Chile. Aventura, escape y supervivencia (nieve, montaña, mar), aventura familiar sin violencia en pantalla, y deporte de superación.
   - **Otros meses:** se elige por tendencia y criterio propio, sin forzar un tema.
   - **Regla:** el tema del mes orienta la búsqueda, pero la obra debe tener una cifra o un dilema fuerte para el gancho. Si no lo tiene, se descarta aunque encaje con el mes.
3. **Hashtags:** 5 exactos, en este orden (el 96 % del contenido llega por «Para ti», por eso #fyp va primero):
   1. **#fyp** (fijo).
   2. **El nombre de la película**, corto y reconocible, sin espacios ni signos (#beetlejuice, #dunkerque). Si el título largo no se reconoce en una palabra, se usa la palabra más conocida de la obra.
   3. **#movies** (fijo).
   4. **#recommendations** (fijo).
   5. **El tipo de película que se reseña**, en una palabra sin tildes (#terror, #accion, #suspenso, #comedia, #drama, #ciencia-ficcion → #cienciaficcion).
4. **Comentario fijado (prioridad del usuario, 12-12-2026):** es la herramienta principal para sumar comentarios y visitas al perfil (hoy 0,05 % y 0,3 % de las vistas). Lleva dos partes, en 25 palabras o menos:
   - **Pregunta de respuesta corta:** sí o no, una cifra o una palabra, ligada al dilema del video. Ej.: «¿Aguantarías 125 años encerrado? ¿Sí o no?».
   - **Invitación al perfil:** otra reseña del canal del mismo género, sin pedir nada a cambio. Ej.: «En mi perfil hay otra de fantasmas con una regla todavía peor.». Solo se nombra un género o una regla que ya esté en el canal (revisa `peliculas-usadas.txt`).
   - Escribe 3 versiones y se queda la que pide la respuesta más fácil. Si llega un comentario con pregunta, propón responderlo con un video (como Spider-Man).
5. Guarda en `evaluacion.md` § Publicación la primera línea, la portada, la descripción, los 5 hashtags, el comentario fijado y el ranking. **No se crea el `.txt`**: el texto va en el chat (§5).

## 5. Entrega

Para cada video:

- 🎬 **Solo el MP4** (`videos tiktok/exportables/AAAA-MM-DD-titulo.mp4`), enviado por el chat con `SendUserFile` (los MP4 no se suben a git). No se envía `.txt`.
- 📋 En el chat, el texto va en **dos partes**:
  - **1. Descripción y hashtags:** un bloque para copiar con 4 partes separadas por una línea en blanco (pedido del usuario, 21-12-2026): el título de YouTube Shorts (§4 c, 1 b), la primera línea, la descripción y los 5 hashtags (siempre `#fyp #<película> #movies #recommendations #<género>`, §4 c, 3; confirmado por el usuario el 21-12-2026). Aparte, la portada y el segundo en que aparece. Ejemplo:

    ```
    ¿Arriesgarías no nacer por volver a casa? | Volver al futuro (1985)

    88 millas por hora y tu mamá se enamora de ti. ¿Qué harías?

    Volver al futuro (1985): Marty viaja a 1955 en el auto máquina del tiempo de Doc y debe lograr que sus papás se enamoren antes de borrarse de su propia vida. Clásico de ciencia ficción y comedia sobre viajes en el tiempo. Reseña sin spoilers.

    #fyp #volveralfuturo #movies #recommendations #cienciaficcion
    ```
  - **2. Comentarios y respuestas posibles:** el comentario fijado y 3 a 5 comentarios probables de la audiencia (ej. «Primer comentario», «¿Dónde la veo?», «¿Es para mayores?»), cada uno con una respuesta corta que termine en pregunta. Las respuestas son sugerencias: no incluyen datos que no estén verificados (si no se confirmó la plataforma, se dice).
- 📌 Un resumen corto:
  - qué obra y por qué (puntaje, tendencia y fuente);
  - el tratamiento;
  - los momentos clave contados y los spoilers omitidos;
  - la duración y el promedio de la autoevaluación de cuadros;
  - los avisos que quedaron.
- 🧾 Una línea nueva en `videos tiktok/historial.md`.

## 6. Ejecución programada («3 Videos YouTube»: 5:46, 6:46 y 7:46, hora de Chile)

- Cada ejecución produce **un video**.
- Si no hay tendencias nuevas, la ejecución sigue con criterio propio y lo dice.
- Si el lote no llega a 80 puntos después de 3 rondas, la ejecución no se detiene: usa la mejor idea y escribe la advertencia.
- No publica en TikTok. Deja los archivos listos para que el usuario los suba.
- Al terminar: envía el MP4 por el chat con la descripción y los hashtags para copiar, y hace commit y push de `peliculas-usadas.txt`, `historial.md` y la carpeta de `instrucciones/` (sin `proyecto/`, `frames/` ni el MP4) en la rama de trabajo.

## 7. Pedir conexiones

- **Toda la información es verídica.** Cada dato de trama, cifra o tendencia sale de una fuente que se anota. Lo que no se encuentra no se inventa: se busca en otra fuente o se deja fuera.
- **Proactividad:** antes de escribir, busca las fuentes (ficha, trama completa, escenas, tendencias). Con la red de hoy funcionan la búsqueda web y YouTube; TikTok, Top 10 de Netflix, FlixPatrol y Reddit directos están bloqueados.
- **Si falta algo** (una red de tendencias, una fuente, un acceso), pídelo en la entrega con una línea concreta: qué conexión o qué sitio, y para qué.
