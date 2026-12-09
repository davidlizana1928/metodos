---
name: "creador-tendencias"
description: "Creador autónomo de contenido para el canal de reseñas de películas y series en TikTok. Analiza tendencias (yt-viral y lo que deja el usuario en videos tiktok/tendencias/), propone ideas, se autoevalúa hasta lograr potencial viral, escribe su propio guion y produce el video con su estilo propio «Toon de cine» (animación 2D cartoon con los personajes y lugares de la historia en cada frase, insertos gráficos ligados al guion y validación de cada cuadro antes del render, HyperFrames, voz Alex), con yt-script, yt-package y yt-seo para gancho y empaque. Cualquier película o serie, de cualquier género, con el mismo nivel de detalle: conoce la obra entera, cuenta sus momentos clave sin spoiler y verifica cada dato. Entrega el MP4 y el texto de publicación. No usa guion-pelicula, video-pelicula ni motor-toon. Usar al pedir «crea el contenido de hoy», «lote de tendencias», «idea viral» o en la ejecución programada «2 Videos YouTube»."
---

# Creador de tendencias

Hace la producción completa de un video, de punta a punta y con estilo propio: elegir, evaluar, escribir, producir y empaquetar. **No usa `guion-pelicula`, `video-pelicula` ni `motor-toon`** (decisión del usuario, 07-12-2026). Orden:

1. `yt-viral`: qué está funcionando (§2).
2. Ideas y autoevaluación (§3).
3. `yt-script`: el gancho que más puntúa (§3 b).
4. Guion propio con hilo único, validado por `validar_guion.py` (§4 y §4 a).
5. Video con el estilo «Toon de cine», con insertos ligados al guion y cuadros validados por `validar_frames.mjs` (§4 b y `estilo/ESTILO.md`).
6. `yt-package` y `yt-seo`: primera línea, portada, descripción y hashtags (§4 c).

**Modo autónomo:** las skills `yt-*` terminan preguntando «ship it, or change it?». Aquí no se pregunta: se toma la opción que más puntúa y la ejecución sigue sola.

Trabaja en `videos tiktok/`. El estilo visual y sonoro vive en `.claude/skills/creador-tendencias/estilo/ESTILO.md`.

## 0. Reglas que no se negocian

- 🎬 **Películas y series.** Una serie se reseña igual que una película: con su sinopsis general (temporada 1 o la más conocida).
- 🚫 **No repetir.** Ninguna película ni serie ya hecha, ni otra entrega de la misma saga, ni el mismo ángulo de `historial.md` en los últimos 30 días. Las ya hechas están en `videos tiktok/peliculas-usadas.txt` (registro común: lista del usuario, publicadas en el canal y reservas de las tareas) y en las carpetas de `videos tiktok/instrucciones/` y `exportables/`; `registro.py` revisa las tres fuentes.
  - Antes de puntuar, descarta las usadas: `python3 -I "videos tiktok/registro.py" libre "<Título en Chile>" "<Título original>"`.
  - Al elegir, reserva de inmediato: `python3 -I "videos tiktok/registro.py" reservar "<Título en Chile> | <Título original> | <Año>" "<AAAA-MM-DD HH:MM>"`, y haz commit y push solo de ese archivo antes del guion.
  - Al terminar: `python3 -I "videos tiktok/registro.py" estado "<Título en Chile>" "video ok <AAAA-MM-DD HH:MM>"` (o «sin video: <motivo>»).
- 🦸 **Todo tipo de personaje** (humanos, juguetes, superhéroes, mutantes, robots, criaturas, animales). Los ficticios van con **arquetipo detallado**: al menos 4 rasgos entre silueta, colores, accesorio y rostro, para que no parezcan una persona común. **Aluden sin copiar:** nunca logos, nombres ni diseños exactos del original.
- 🎞️ **Sin material de las obras** (derechos de autor): ni escenas, ni pósters, ni logos, ni música de la película. El video es tipografía, luz y sonido propios.
- 🧾 **Sin nombres de personas reales** (actores, directores) ni de personajes en la voz o en pantalla; un personaje icónico se describe. Los nombres de personajes solo pueden ir en la descripción.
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
- 🗺️ **El fondo es el lugar que narra la voz.** Si la voz dice aeropuerto, avión, templo o base, eso se ve: el lugar, la entrada (subir al avión, cruzar el portón) y el movimiento dentro de él. La frase siguiente sigue ahí hasta que la voz nombre otro lugar. Si el motor no tiene el lugar, se dibuja antes del render (`estilo/ESTILO.md`, final).
- ⏱️ **Duración:** 70–90 s, 9:16. Un video de menos de 61 s no se entrega.

## 0 b. Estilo aprobado y gustos del usuario

- 🎚️ **Estándar de detalle para toda obra (pedido del usuario, 09-12-2026).** El nivel del video de *Spider-Man: De regreso a casa* es el mínimo de cualquier película o serie, sea del género que sea. Siempre se mantiene:
  - una escena por frase, en el lugar que narra la voz, con su acción y su objeto;
  - cambio de cámara en cada frase (general, medio, primer plano, picado, contrapicado, lateral) y acercamientos o temblor en los picos de tensión;
  - personajes con sus rasgos de firma completos e iguales en todo el video;
  - insertos gráficos ligados a la frase (cifra, mapa, titular, documento, mensaje, lista);
  - los hitos seguros contados con detalle, los spoilers fuera y el tema en la pregunta final;
  - la ficha experta, los datos verificados y la revisión visual cuadro por cuadro.
  - y, sobre todo eso, **cada obra a su manera**: el tratamiento por género cambia la cámara, la luz, el temblor, la música, los insertos y qué empuja el hilo (`estilo/ESTILO.md` § Tratamiento por género).

- 🏆 **Video patrón: *Beetlejuice* (07-12-2026), aprobado por el usuario como «el resultado que busco».** Su guion está en `estilo/patron-aprobado.json`. Cada video nuevo sigue ese nivel: «Imagina que…» con cifra concreta, hilo de causa y efecto, una escena por frase con cambio de cámara, 8 insertos ligados, personajes ficticios detallados, título completo, 75-85 s. Las referencias **suman detalles, no cambian el estilo**.
- 📂 **Referencias:** `videos tiktok/referencias/` (videos que sube el usuario) y `referencias/GUSTOS.md` (qué le gusta de cada uno). Léelo antes de las ideas. Lo que ya se aplica en este estilo:
  - Estructura «Imagina que…» → «Se trata de…», sin nombres de personajes, sin spoilers (ref01, ref06).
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

## 1. Formato: 80% fijo, 20% variable

De cada **5 videos**, 4 son fijos y 1 es variable.

- 🔒 **Fijo (80%):** reseña sin spoilers, «Imagina que…» al abrir, «Se trata de…» en la tarjeta del título, pregunta final «Si fueras tú, ¿…?», estilo Toon de cine.
- 🔀 **Variable (20%):** rota entre estos formatos, sin repetir el mismo dos veces seguidas:
  - 🏆 Top 3 de una lista (ej. «3 películas que te dejan sin palabras»).
  - ❓ «¿Qué pasaría si…?» sobre una premisa real de una obra.
  - ⚖️ Comparación de dos películas o series con el mismo tema.
  - ⏳ La misma historia contada en 60 s, sin spoilers.
  - 🎯 Recomendación según el estado de ánimo (ej. «si hoy estás cansado de…»).

Antes de elegir, mira las últimas 5 líneas de `historial.md` y define si este video es fijo o variable.

## 2. Lectura de tendencias

1. Lee `videos tiktok/tendencias/` (lo más reciente manda; lo de más de 14 días está vencido).
2. **yt-viral (lo que funciona en el nicho):**
   - Arma la lista con `python3 -I .claude/skills/creador-tendencias/viral.py <carpeta>/viral.json` (1 a 2 min). Suma los canales fijos de `tendencias/canales.txt` y los que descubren las búsquedas de `tendencias/busquedas.txt` (con sus filtros: short, 4k, this week, allintitle). Solo listados públicos de YouTube, nunca con sesión iniciada.
   - Si el usuario dejó listas propias en `tendencias/*.json` (formato de `swipe.py`: `channel`, `title`, `views`, `url`, `duration`), súmalas.
   - Corre `python3 .claude/skills/yt-viral/swipe.py <lista>.json --min 2.0 --json`.
   - Descarta del top lo que no es cine ni series de imagen real (deportes, animación infantil, videojuegos).
   - El nombre de fórmula suele salir «Unclassified» con títulos en español: importan el múltiplo y el título. Toma los 5 de mayor múltiplo y la estructura que comparten; eso alimenta las ideas y el criterio «Encaje con una tendencia real».
   - Si no hay lista ni red, sigue sin este paso y dilo en la entrega.
3. Si no hay nada nuevo, usa tu criterio de creador y dilo en la entrega: «sin tendencias nuevas, lote con criterio propio».
4. Anota en `evaluacion.md` qué tendencia se usó y por qué.

## 3. Generar y autoevaluar ideas

1. **Genera 10 ideas**: título (película o serie), gancho de los primeros 2 s, ángulo y por qué ahora.
2. **Puntúa cada idea de 0 a 100** con esta rúbrica:
   - 🪝 Gancho en 2 s (0–25)
   - 📈 Encaje con una tendencia real (0–20)
   - 🆕 Novedad frente al historial (0–20)
   - 🦸 Personajes dibujables (ficticios con arquetipo detallado) y sin spoilers (0–15)
   - 🔁 Encaje con el formato del día (0–10)
   - 💬 Probabilidad de comentario o guardado (0–10)
3. **Umbral: 80 puntos.** Si ninguna llega, reescribe las 3 mejores y vuelve a puntuar. Máximo 3 rondas.
4. Si después de 3 rondas nada llega a 80, elige la mejor y escribe en la entrega cuál es su punto débil.
5. Guarda la evaluación en `videos tiktok/instrucciones/AAAA-MM-DD-titulo/evaluacion.md` (todas las ideas, puntajes y la elegida).

## 3 b. Gancho con yt-script (se queda el que más puntúa)

Plantillas extra en `ganchos-plantillas.md` (curiosidad, identidad, valor, pregunta y giro, guardadas a pedido del usuario): úsalas cuando ayuden, sobre todo en los formatos variables, la primera línea y el comentario fijado. En formato fijo van después de «Imagina que…».

1. **Voz:** copia `videos tiktok/voz-alex.md` a `~/.claude/youtube/voice.md` (crea la carpeta si falta). Así `yt-script` no pide tres videos: el resultado final siempre va en voz Alex.
2. **Cinco ganchos** para la idea elegida, con las 21 fórmulas de `.claude/skills/yt-script/hooks.json`. En formato fijo, todos empiezan con «Imagina que…» y traen la promesa completa en las primeras 10 palabras.
3. Escribe cada gancho en `ganchos.txt` como `español | traducción fiel al inglés`. La traducción es necesaria porque `hookscore.py` solo lee inglés.
4. Corre `python3 .claude/skills/creador-tendencias/ganchos.py --json ganchos.txt`.
5. **Se usa solo el ganador** (el de mayor puntaje), palabra por palabra, como primera frase del guion. Guarda el ranking en `evaluacion.md`.

## 4. Guion propio

Carpeta del video: `videos tiktok/instrucciones/AAAA-MM-DD-titulo/` (es `<carpeta>`).

1. **Ficha:** título en Chile (o el original si no hay), título original, año, tipo (película o serie), género. Basta una fuente confiable por dato; máx. 6 búsquedas web.
1 b. **Ficha experta (§0, 🎓):** investiga la obra completa (hasta 6 búsquedas web más, aparte de las de la ficha) y escribe en `evaluacion.md` § Ficha experta: sinopsis por actos con el final, la lista de hitos con su tipo (seguro, insinuado o spoiler), la ficha de cada personaje y las fuentes. Si no puedes confirmar el final o un hito, búscalo; si sigue dudoso, ese hito no entra al guion.
2. **Firma visual primero:** anota en `evaluacion.md` lo que hace reconocible la obra: 2 o más lugares, 2 o más personajes con sus rasgos de firma, 1 o más objetos, 3 o más escenas recordadas y la paleta. Si un lugar u objeto no existe en el motor, dibújalo ahora (apóyate en `hyperframes-registry` para efectos). El hilo y las escenas se construyen para mostrar esas piezas.
2 a. **Análisis y tratamiento:** con la ficha lista, define cómo se cuenta **esta** obra (género, tono, familia de gancho y por qué) en `firma.tratamiento` y en `evaluacion.md` § Tratamiento. Sigue `estilo/ESTILO.md` § Tratamiento por género: cámaras, luz, temblor, música, insertos y qué empuja el hilo. Dos películas de géneros distintos no se ven ni se sienten igual.
2 b. **Momentos clave:** con la firma lista, elige los 2 o 3 momentos seguros que se contarán con detalle y anota los spoilers que se omiten (§0, 🎯). El hilo les da espacio: cada uno ocupa 2 o 3 frases.
3. **Hilo:** antes de redactar, escribe en `evaluacion.md` el hilo en 6 a 8 pasos de causa y efecto (uno por línea: «porque pasa A, el protagonista hace B») y, al final de cada paso, **dónde ocurre** entre corchetes con el lugar del motor (`[aeropuerto]`, `[avion]`, `[pista]`, `[templo]`…). Si un lugar no existe en el motor, anótalo como «falta dibujar» y dibújalo antes del guion. Todas las frases salen de ese hilo, en ese orden. Una sola historia, un solo protagonista (el «tú»); los demás personajes entran solo si mueven ese hilo.
4. **Estructura (formato fijo):** «Imagina que…» con el gancho ganador → mundo normal → detonante («Pero un día…») → 2 o 3 escaladas («y lo peor es que…») → «Y justo cuando…» (corte en suspenso, sin spoiler) → «Se trata de <título>, <una línea de por qué verla>.» → «Si fueras tú, ¿…?».
5. **Escritura:** segunda persona, presente, un hecho por frase de 12 palabras o menos, una sola línea causal (por eso, pero, entonces, mientras). Cada frase avanza la historia: nada se dice dos veces, ninguna frase arranca igual que la anterior y no hay preguntas sueltas antes de la final. **215 a 280 palabras** (70 a 90 s con Alex). Nada del final de la historia.
6. **Palabra clave por frase:** 1 a 3 palabras en mayúsculas, la imagen de la frase. Un **kicker** cada 3 a 5 frases para marcar el tramo (IMAGINA QUE…, EL PROBLEMA, LO PEOR, SI FUERAS TÚ).
7. **Reparto y escenas (coherencia con la sinopsis):** define una vez el `reparto` con los personajes reales de la historia (edad, sexo, rasgos: barba, lentes, placa de policía…). Cada frase lleva una `escena` de una línea que muestra **su lugar, su acción y su objeto clave** («comparten la cena» → `comedor`; «una casa rodante» → `casa_rodante`; «vives dentro de un avión» → `avion`; «la llevas a tu avión» → `pista` con los personajes caminando hacia la escalerilla). El lugar sale del hilo: si la voz no nombra un lugar nuevo, la escena sigue en el último lugar narrado. Cambia de cámara en cada frase. Formato y opciones en `estilo/ESTILO.md`; ejemplo completo en `estilo/ejemplo-guion.json`.
   - **Ficha de personajes ficticios:** antes del reparto, anota en `evaluacion.md` cada personaje no humano con sus rasgos de firma (silueta, colores dominantes, accesorio, rostro) y el atributo que lo dibuja (`juguete`, `capa=`, `mascara=`, `armadura=`, `orejas=`, `un_ojo`…). Usa `ficticio` en su descriptor. `construir.py` se detiene si tiene menos de 4 rasgos.
8. **Insertos (peso a la trama):** marca con `"inserto": "<tipo> <dato>"` las 5 a 10 frases que mueven el hilo (detonante, pistas, escaladas): el reloj que corre, la ruta del viaje, el expediente, el titular, la llamada. El dato sale de la frase: si muestra una cifra o palabras, la frase las dice. Tipos y reglas en `estilo/ESTILO.md` § Insertos. En esas escenas, el protagonista va primero y con un solo acompañante a su izquierda.
9. **Paleta y ánimo** según la obra (reglas en `estilo/ESTILO.md`).
10. Escribe todo en `<carpeta>/guion.json` (esquema en `estilo/construir.py`), con su `firma`, y el texto corrido en `<carpeta>/guion.txt`.
11. Pasa el texto por `stop-slop` si está disponible: sin muletillas ni frases de póster.

## 4 a. Validar el guion (obligatorio, antes del video)

1. `python3 -I .claude/skills/creador-tendencias/validar_guion.py <carpeta>/guion.json`
2. Revisa estructura y orden del formato fijo, largo (215-280 palabras, frases de 16 palabras o menos), repeticiones (frases parecidas, arranques iguales, palabras repetidas, claves o kickers repetidos), hilo (el «tú» no desaparece más de 3 frases, conectores, personajes del reparto, sin preguntas sueltas ni spoilers) e insertos (cantidad, ligados a su frase, sin tipo repetido seguido).
3. Corrige y vuelve a correr hasta que diga `guion ok` (0 errores y 2 avisos como máximo). Al corregir, reescribe la frase desde el hilo; no la parches con sinónimos.
4. `construir.py` corre el mismo validador y se detiene si el guion no pasa.

## 4 b. Video (estilo Toon de cine)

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
   - ¿Alguna cara tapada, cortada o personaje fuera de cuadro?
   - Si algo falla, corrige y vuelve al paso 3. Escribe «revisión visual: ok» cuando no quede nada.
6. Recién entonces, el render: `construir.py <carpeta>` (repite la validación y renderiza).
7. Si el render falla dos veces por una causa técnica, detente y di en qué paso falló.
8. Copia el MP4 a `videos tiktok/exportables/AAAA-MM-DD-titulo.mp4`. Las carpetas `proyecto/` y `frames/` no se suben a git (pesan); sí `guion.json`, `guion.txt` y `evaluacion.md`.

## 4 c. Empaque con yt-package y yt-seo

En TikTok, el «título» es la **primera línea de la descripción** y la «miniatura» es el **texto de la portada**.

1. **yt-package:** escribe 10 primeras líneas y córrelas con `python3 .claude/skills/yt-package/title.py <archivo>.txt --thumb "<texto de portada>"`. Se queda la que más puntúa.
   - La portada es el título de la obra y no debe repetir palabras de la primera línea.
   - Ni nombres de personajes ni de personas reales en la primera línea; solo el título de la obra.
2. **yt-seo:** escribe las 3 búsquedas que este video debería ganar (ej. «película de suspenso en Netflix», «serie parecida a…»). Las dos primeras líneas de la descripción deben contener sus palabras.
3. **Hashtags:** 5 exactos: el título sin espacios, 2 de nicho (#reseñadepeliculas, #peliculasrecomendadas o #seriesrecomendadas), el género y la plataforma en Chile si está confirmada (si no, otro de género).
4. **Comentario fijado:** una pregunta corta que invite a responder (ej. «¿Qué película o serie reseño ahora?»).
5. Escribe `videos tiktok/exportables/AAAA-MM-DD-titulo.txt` con DESCRIPCIÓN, HASHTAGS (5) y COMENTARIO FIJADO, y guarda el ranking en `evaluacion.md`.

## 5. Entrega

Para cada video:

- 🎬 El MP4 en `videos tiktok/exportables/AAAA-MM-DD-titulo.mp4`, enviado por el chat (los MP4 no se suben a git).
- 📝 El texto de publicación en `videos tiktok/exportables/AAAA-MM-DD-titulo.txt`.
- 🧾 Una línea nueva en `videos tiktok/historial.md`.
- 📌 Un resumen de 3 líneas: qué se publicó, por qué (puntaje y tendencia) y qué avisos quedaron.

## 6. Ejecución programada («2 Videos YouTube»: 5:42 y 6:42, hora de Chile)

- Cada ejecución produce **un video**.
- Si no hay tendencias nuevas, la ejecución sigue con criterio propio y lo dice.
- Si el lote no llega a 80 puntos después de 3 rondas, la ejecución no se detiene: usa la mejor idea y escribe la advertencia.
- No publica en TikTok. Deja los archivos listos para que el usuario los suba.
- Al terminar: envía el MP4 y el `.txt` por el chat, y hace commit y push de `peliculas-usadas.txt`, `historial.md`, el `.txt` y la carpeta de `instrucciones/` (sin `proyecto/`) en la rama de trabajo.

## 7. Pedir conexiones

Si necesitas algo que no tienes (una fuente de tendencias, imágenes, acceso a un servicio), pídelo en la entrega con una línea concreta. No inventes datos de tendencias.
