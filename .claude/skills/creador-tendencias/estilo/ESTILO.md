# Estilo «Toon de cine» · v4 (07-12-2026)

Estilo propio de `creador-tendencias`. Cada frase del guion es un **plano de animación 2D cartoon** que muestra lo que narra Alex: los personajes de la historia, en el lugar de la historia, con los objetos clave de la trama. Encima va la palabra clave, los subtítulos palabra a palabra y la tarjeta del título (sin cambios desde v1: funcionan). Nada literal de las películas (fotogramas, pósters, logos, música, nombres) ni caras de actores: todo se dibuja en código y alude a la obra con el máximo detalle (vestuario, colores, objetos, lugares, escenas icónicas) hasta que se reconozca. La luz, la hora, el clima, los colores y los elementos gráficos de cada plano siguen al lugar y al momento que narra la voz.

- **Motor:** `toon/toon.js` (SVG). Personajes de trazo grueso, ojos grandes, sombreado suave y un borde de luz del color de acento. Lugares en 4 capas con paralaje (fondo, medio, principal, primer plano) para que la cámara tenga profundidad.
- **Video:** HyperFrames (`construir.py`), dibujado con `hf-seek`, determinista.
- **Insertos:** tarjetas gráficas ligadas a lo que narra la frase (el reloj que corre, la ruta del viaje, el expediente sellado, el titular). Dan peso a la trama sin quitar los cambios de escena ni los movimientos de cámara.
- **Validación de cuadros:** `validar_frames.mjs` revisa cada frase antes del render: nada cortado, nada fuera de la zona segura, ninguna cara tapada.
- **Descartado:** el 3D de v2 (Three.js) no gustó; no volver a él.

## Coherencia con el relato (obligatoria)

1. **Reparto fiel a la sinopsis.** Cada personaje de la historia se define una vez en `reparto`, con edad, sexo y rasgos reales de la obra (barba, lentes, gorra, traje con placa si es policía…). Sin nombres en pantalla.
2. **Cada frase muestra su acción y su lugar.** «Comparten la cena» → comedor con mesa servida. «Una casa rodante» → la casa rodante en la calle. «Tu esposa no sale de la cama» → la esposa acostada en su cama.
3. **El fondo es el lugar que narra la voz.** Si la voz dice aeropuerto, se ve el aeropuerto; si dice «vives dentro de un avión», se ve la cabina; si dice «la llevas a tu avión», se ve la entrada al avión (pista con la puerta abierta y la escalerilla). La frase que sigue ocurre en ese mismo lugar, salvo que la voz nombre otro. Si el motor no tiene el lugar, se dibuja antes de seguir (ver el final de este archivo). `construir.py` lo revisa y se detiene (`COHERENCIA`).
3. **Mismo personaje = mismo aspecto** en todo el video (lo garantiza el reparto). Define siempre `piel=` en el reparto: una familia comparte tono y cada personaje respeta el de la obra.
4. **Lugares de la obra:** si la obra pasa en una ciudad lluviosa de noche, las escenas exteriores llevan `noche lluvia`.
5. `construir.py` revisa la coherencia antes de gastar tiempo: si la frase nombra lluvia, cena, casa rodante, policía, detective, sótano, bosque, cama, serpientes, laberintos, hospital, carretera, playa, aula, bar, reloj o tiempo, hija, hijo, esposa, padre, noche, llanto o teléfono y la escena no lo muestra, **se detiene** y dice qué falta.

## Firma visual (reconocer la obra sin nombrarla)

Cada video se parece a su película: quien la vio la reconoce por la hoja de contactos, sin leer el título. Se logra con lo característico de la obra, dibujado en el estilo Toon de cine y **aludiendo sin copiar** (nunca logos, nombres, fotogramas ni diseños exactos).

- **Lugares característicos (2 o más):** los escenarios que la gente asocia con la obra (el templo de montaña, la pista del aeropuerto, la base militar, la casa embrujada). Si el motor no los tiene, se dibujan en `toon/toon.js`.
- **Personajes característicos (2 o más):** con su silueta, peinado, colores y accesorio de firma. Los ficticios con 4 rasgos o más; los humanos con al menos 2 rasgos propios además de la ropa (peinado, barba, lentes, saco, placa, casco, cicatriz, sombrero…).
- **Objetos característicos (1 o más):** el objeto que identifica la trama (la reliquia, el manual, la casa rodante), como objeto del motor o como inserto.
- **Escenas características (3 o más):** momentos que recuerda quien vio la obra, recreados en la frase que los narra (el baile poseído en la cena, subir al avión, la playa de la invasión).
- **Paleta de la obra:** los colores con que se recuerda; va en `paleta` y se anota en palabras.
- **Ambiente de cada lugar característico (obligatorio, pedido del usuario, 10-12-2026):** no basta con nombrar el lugar; cada escenario recurrente de la obra se ve con **su** luz, clima, color y textura (ver § Ambiente y caracterización).
- **Personajes caracterizados según el ambiente:** el vestuario, el peinado y el estado del personaje cambian con el lugar donde está (polvo en la ropa, cabinas, mojado, abrigo, etc.).

Va en `guion.json` como `firma` (lo revisa `construir.py` y se detiene si falta algo):

```json
"firma": {
  "paleta": "verde ácido, morado y blanco y negro a rayas",
  "lugares": ["sala", "sotano", "desierto"],
  "personajes": ["exorcista", "chica"],
  "objetos": ["puerta", "fallecidos"],
  "escenas": [{"frase": 7, "momento": "el desierto de otro mundo al salir por la puerta"},
              {"frase": 15, "momento": "la cena donde todos bailan poseídos"},
              {"frase": 18, "momento": "decir el nombre tres veces"}],
  "claves": [{"frases": [12, 13, 14], "momento": "asustar con una sábana y que solo la chica de negro te vea"},
             {"frases": [15, 16], "momento": "la cena del baile poseído y la familia que quiere venderte"}],
  "tema": "un fantasma que defiende su hogar de los vivos",
  "spoilers": ["qué pasa al llamar al demonio", "la boda forzada", "el final"]
}
```

- Cada lugar de la firma aparece en alguna escena; cada personaje está en el reparto y entra en escena; cada objeto se ve como objeto o en un inserto (basta una palabra del inserto).

## Momentos clave (detalle sin spoiler)

La reseña explica lo importante de la obra, no solo la premisa:

- **`claves`:** 2 o más momentos seguros (presentación y mitad de la obra), cada uno contado en 2 o 3 frases seguidas: qué pasa, qué está en juego y qué hace el protagonista, con su lugar y su objeto en pantalla.
- **`tema`:** el conflicto de fondo en pocas palabras; se dice en una frase y vuelve en la pregunta final.
- **`spoilers`:** lo que se omite a propósito (giros, identidades reveladas, muertes, el último acto, el final). A lo más se insinúa en «Y justo cuando…» sin revelarlo.

## Tratamiento por género (cada obra a su manera)

Mismo estilo Toon de cine, distinta forma de contar. Antes del hilo se analiza la obra y se elige su tratamiento. Va en `firma.tratamiento`:

```json
"tratamiento": {
  "genero": ["accion", "comedia"],
  "tono": "juvenil, enérgico y con humor de colegio",
  "gancho": "giro",
  "por_que": "acción de superhéroe contada desde un chico de 15 años: rescates con contrapicado y temblor, colegio con planos medios"
}
```

- **`genero`:** 1 o 2 (el principal primero). Si la obra mezcla géneros, se suman sus cámaras y rangos.
  - Válidos: terror, suspenso, accion, comedia, drama, ciencia_ficcion, animacion.
  - Alias: thriller, crimen, policial y misterio → suspenso; superheroes, aventura, belico y guerra → accion; romance, biografia, musical e historica → drama; fantasia → ciencia_ficcion; familiar e infantil → animacion.
- **`tono`:** 4 palabras o más. **`por_que`:** 10 palabras o más: por qué este tratamiento y no otro.
- **`gancho`:** la familia del gancho ganador (curiosidad, identidad, valor, pregunta, giro o yt-script; ver `ganchos-plantillas.md`).
- `construir.py` revisa que el ánimo de la música, las cámaras, los temblores y la luz calcen con el género.
- ⚠️ **Una escena es de noche si no dice `dia` o `tarde`.** En comedia, animación o drama luminoso, escribe `dia` en el lugar.

### Cómo se cuenta cada género

1. 👻 **Terror** (ánimo terror, suspenso o misterio)
   - Cámara: acercar, primer plano, picado (6 o más). Temblor 2 a 6. Noche 60 % o más.
   - Hilo: lo que no se ve asusta más. Pistas de la amenaza, reglas del monstruo, una casa o lugar que se cierra.
   - Insertos: reloj, mensaje, foto, titular. Kickers cortos y secos.
2. 🕵️ **Suspenso** (thriller, crimen, misterio; ánimo suspenso o misterio)
   - Cámara: acercar, primer plano, lateral (5 o más). Temblor 1 a 4.
   - Hilo: pistas y sospechas, cada frase una duda nueva; el reloj corre.
   - Insertos: expediente, mapa, contador, foto.
3. 💥 **Acción** (superhéroes, aventura, bélico; ánimo acción o suspenso)
   - Cámara: contrapicado, orbitar, lateral, aérea (4 o más). Temblor 4 a 8.
   - Hilo: escaladas con cifras (metros, minutos, enemigos), cada frase sube la apuesta.
   - Insertos: dato, contador, mapa, titular.
4. 😂 **Comedia** (ánimo comedia o emoción)
   - Cámara: medio, lateral, picado (6 o más). Temblor 0 a 3. Noche 50 % o menos.
   - Hilo: situación absurda y remate; la frase termina en la sorpresa. Escenas de día, colores vivos.
   - Insertos: lista, mensaje, documento con humor.
5. 💔 **Drama** (romance, biografía, histórica, musical; ánimo drama o emoción)
   - Cámara: primer plano, medio, acercar (7 o más). Temblor 0 a 2.
   - Hilo: la emoción y la decisión del protagonista; lo que pierde y lo que arriesga.
   - Insertos: carta o documento, foto, fecha, mensaje.
6. 🚀 **Ciencia ficción y fantasía** (ánimo suspenso, misterio, acción o emoción)
   - Cámara: general, aérea, orbitar, contrapicado (6 o más), para mostrar la escala del mundo. Temblor 2 a 7.
   - Hilo: la regla del mundo en las primeras frases (qué es distinto) y qué cuesta romperla.
   - Insertos: mapa, dato, contador.
7. 🧸 **Animación y familiar** (ánimo comedia, emoción o acción)
   - Cámara: medio, orbitar, contrapicado, lateral (5 o más). Temblor 0 a 4. Noche 50 % o menos.
   - Hilo: el mundo y su amistad o su familia; humor tierno y una emoción clara.
   - Insertos: lista, mapa, dato.

## Ficha experta (conocer la obra entera, contar sin spoiler)

Va en `firma.ficha`. Es de uso interno: demuestra que se conoce la obra completa y decide qué se cuenta.

```json
"ficha": {
  "actos": ["Acto 1: …", "Acto 2: …", "Acto 3 y final (uso interno, nunca en la voz): …"],
  "hitos": [
    {"hito": "el ferry partido en dos", "acto": 2, "tipo": "seguro", "frases": [14, 15, 16]},
    {"hito": "llega a casa de su cita para el baile", "acto": 3, "tipo": "insinuado", "frases": [19]},
    {"hito": "quién abre la puerta", "acto": 3, "tipo": "spoiler", "frases": []}
  ],
  "personajes": {"buitre": "quién es, qué quiere y sus rasgos de firma (10 palabras o más)"},
  "fuentes": ["Wikipedia: …", "prensa: …"],
  "palabras_spoiler": ["padre", "tía", "Vengadores"]
}
```

- **`actos`:** 3, de 15 palabras o más cada uno, el final incluido.
- **`hitos`:** 6 o más, de principio a fin. **Seguro:** primer y segundo acto, con sus frases (4 o más). **Insinuado:** solo en la frase «Y justo cuando…». **Spoiler:** sin frases (2 o más). Ningún hito del acto 3 es seguro.
- **`personajes`:** cada personaje de `firma.personajes`, con los mismos rasgos que lleva en el `reparto`.
- **`palabras_spoiler`:** 3 o más; `construir.py` las busca en voz, claves e insertos y se detiene si aparece una.
- Cada momento de `claves` necesita un detalle concreto: una cifra, un inserto o un objeto en la escena.
- Ejemplos completos: `patron-aprobado.json` (Beetlejuice) y `ejemplo-guion.json` (Prisioneros).

## Motores de apoyo (mismo diseño, más detalle)

El estilo sigue siendo el Toon de cine. Estas skills ayudan a dibujar mejor lo característico de cada obra:

- **`hyperframes` y `hyperframes-registry`:** antes de dibujar un efecto a mano, busca un bloque (`catalog --query "<efecto en inglés>"`), por ejemplo lluvia, niebla, partículas, fuego, glitch o destellos. Adáptalo a la paleta y al trazo del Toon antes de sumarlo a `toon/toon.js` o a la plantilla.
- **`sound-effects`:** pasada de sonido medida (golpes, whoosh, riser) en los cortes y los picos de tensión, sin tapar la voz.
- **`media-use`:** música y efectos libres de derechos, nunca la banda sonora de la obra.
- **`lemo-opuscar`, `motion-broll` y `style-sampling`:** consulta de dirección (composición, ritmo de cámara, transiciones). No cambian el estilo ni reemplazan el motor.
- Todo lo nuevo se prueba con `--sin-render` y se mira el cuadro antes del render. Si una skill pide algo que no hay (red, una cuenta), sigue sin ella y dilo en la entrega.

## Insertos (elementos de la trama)

Una tarjeta animada a la derecha del cuadro (x 520-892, y 615-1015) que muestra **el dato que la frase narra**. Mientras dura, la cámara corre al protagonista al tercio izquierdo.

```json
{"texto": "Por eso viajas a Suiza, buscando respuestas en esa cuenta.", "inserto": "mapa Mar>Suiza", ...}
```

- **Tipos** (`"inserto": "<tipo> <dato>"`):
  - `contador 96:00:00` (o `96 horas`): reloj digital que descuenta.
  - `mapa Origen>Destino`: ruta que se dibuja entre dos lugares.
  - `documento SELLO`: expediente con foto y un sello que golpea (máx. 14 letras).
  - `titular <texto>`: portada de diario «ÚLTIMA HORA» (máx. 44 letras).
  - `telefono <quién>`: llamada entrante con onda de voz.
  - `mensaje <texto>`: chat en un teléfono.
  - `numero <cifras> [etiqueta]`: cifras que se escriben una a una (cuenta, código, patente).
  - `pasaportes <n>`: n pasaportes en abanico (1 a 8).
  - `foto <pie>`: polaroid con un círculo rojo.
  - `pulso [bpm]`: electrocardiograma que se dibuja.
  - `dato <cifra> <etiqueta>`: cifra grande (ej. `dato 2 balas`).
  - `lista a;b;c`: lista con ticks (hasta 4).
  - `mira [etiqueta]`: silueta en la mira.
- **Reglas** (las revisa `validar_guion.py`):
  1. Entre 5 y la mitad de las frases (4 si el guion es corto). Nunca en el título ni en la pregunta final.
  2. **Ligado al guion:** la cifra del inserto la dice la frase (o la vecina), en dígitos o palabras («noventa y seis» = 96, «no hay» = 0). Las palabras del inserto salen de la frase. El destino del mapa está en la frase y el origen, en el guion.
  3. Nunca el mismo tipo en dos frases seguidas.
  4. En la escena de una frase con inserto, el protagonista va primero y máximo 2 personajes, el segundo a la izquierda (x ≤ 0,2): la tarjeta ocupa la derecha.
- Se usan en los momentos que mueven la trama: el detonante, cada pista, cada escalada. No decoran.

## Encuadre

- La cara del protagonista del plano queda en la franja libre entre la palabra clave (y 370-600) y los subtítulos (y 1010-1240): las cámaras la apuntan a y ≈ 850.
- El título de la obra se parte en dos líneas si pasa de 12 letras y se achica hasta caber en 768 px: nunca sale cortado. La palabra clave también se achica sola.

## Validación de cuadros (`validar_frames.mjs`)

Corre sola dentro de `construir.py`, después del chequeo y antes del render (unos 10 s). Abre el video con las mismas fuentes, se para en cada frase y en la tarjeta del título, y mide:

- **ERROR (detiene el render):** texto cortado (título, clave, subtítulos de más de 3 líneas, texto del inserto fuera de su tarjeta), texto fuera de la zona segura, clave y subtítulos que se pisan, inserto sobre la cara de **cualquier** personaje o sobre el texto, cara del protagonista fuera de cuadro.
- **ERROR de ojos (pedido del usuario, 21-12-2026):** ningún ojo de ningún personaje puede quedar tapado más del 15 % por el inserto, la palabra clave, el kicker o los subtítulos, ni más del 25 % por un brazo; tampoco por la cabeza de otro personaje que se dibuja delante. Se mide en 3 instantes de cada frase (los personajes se mueven). Se corrige moviendo al personaje (`@x`), abriendo la cámara, cambiando la pose o poniendo al acompañante a la izquierda del protagonista cuando hay inserto (la tarjeta va a la derecha).
- **ERROR de portada (pedido del usuario, 21-12-2026):** el cuadro del título es el clip de portada. El título va centrado en el cuadro (máximo 14 px de desvío horizontal y 40 px vertical respecto de 540 × 960), con 110 px de alto o más, y sin subtítulos, palabra clave ni kicker encima (la voz sigue sonando).
- **ERROR de luz:** cuadro con luz menor a 55, o video con luz media menor a 78 o saturación menor a 16 (la tarjeta del título no cuenta).
- **AVISO:** clave o subtítulos sobre más del 30 % de la cara (si no tocan los ojos), personaje secundario fuera de cuadro en un plano abierto, cabeza de más de 720 px.
- Deja `<carpeta>/frames/`: una captura por frase con su texto (`fNN.png`), `contactos.jpg` (hoja de contactos) e `informe.json`.

## Formato compacto (ahorra tokens)

```json
"reparto": {"padre": "hombre barba colorPelo=castano ropa=#7a3a2e gorra=#3a3e46",
            "hija": "nina pelo=coletas ropa=#c43b3b"},
"escena": "calle tarde lluvia | hija:caminar:feliz@-0.3> | casa_rodante@0.8 | lateral",
"ve": {"hija": "hija", "lluvia": "lluvia", "rodante": "casa_rodante"}
```

Escena = `lugar [noche|dia|tarde] [lluvia|nieve] [extrasN] | rol:pose:emoción[@x[~x2]][<|>], … | objeto[@x][+], … | cámara[>cámara2] [temblor]`.

- **Dos poses y dos caras en una frase (22-12-2026):** `tu:caminar+telefono:feliz+miedo@-0.9~0#4.2_2.6` = llega caminando feliz, y en el acento de la frase saca el teléfono y se asusta. `pose+pose2`, `emocion+emocion2`.
- `#4.2` = **marcador** sobre la cabeza (nota, vidas, puntaje); `#4.2_2.6` baja o sube durante la frase y cambia de color; `#?` deja la duda. Solo si la obra tiene un número pegado a la gente.
- `@x~x2` = **recorrido**: el personaje va de `x` a `x2` durante la frase y la cámara lo sigue. Fuera de cuadro es ±1,3 (`@-1.3~0` entra por la izquierda; `@0~1.4` sale por la derecha). Con `caminar` o `correr` mueve las piernas; al llegar se queda parado.
- `extrasN` = N figurantes (1 a 6; `extras` = 3) que cruzan el fondo caminando: calle, ciudad, aeropuerto, base, aula, hospital, bar.
- `objeto@x+` = el objeto **aparece** a mitad de frase con un salto (la maleta al decidir quedarte, el reloj cuando empieza la cuenta).
- `cámara>cámara2` = **dos planos en la frase**: corta a la mitad (`general>primer_plano`, `detalle>medio`).

- Por defecto es de noche. `x` va de −1 (izquierda) a 1 (derecha). `>` o `<` = mira y camina hacia ese lado.
- Máximo 3 personajes por plano. Si una frase no trae escena, repite la anterior con otra cámara.

### Opciones

- **Lugares:** calle (barrio con casas, faroles), sala, comedor (mesa servida con pavo y velas), dormitorio, comisaria (persianas, pizarra de pistas, escritorio; sirve de oficina), interrogatorio, sotano, bosque, carretera, ciudad, hospital, nave (sci-fi), espacio, playa, aula, bar, aeropuerto (ventanal con aviones, pantalla de vuelos, asientos y maletas), avion (cabina por dentro: ventanillas, compartimentos, asientos y pasillo), pista (avión por fuera con la puerta abierta y la escalerilla: para subir o entrar), templo (muros de piedra, columnas rojas, techo curvo y montañas), base (base militar: hangar, torre, cerca con alambre, sacos de arena), desierto (dunas, cactus), muralla (muro gigante con portón y torres con focos), boveda (búnker secreto: hormigón, contenedores, compuerta redonda y alarmas rojas), villa (pueblo navideño de cuento: casas curvas nevadas, luces de colores y gran árbol), cueva (cueva en la cima de una montaña, con montones de cosas y el pueblo abajo), monumento (explanada con el gran obelisco blanco, banderas a rayas y una cúpula a lo lejos), ferry (cubierta del ferry naranja de noche, con la ciudad y la estatua de la antorcha al fondo), prado (campiña inglesa: colinas verdes, muro de piedra seca, cerco de madera, flores y la casita del pastor), aldea (aldea inglesa: casitas de piedra con techo de paja, flores en las ventanas, campanario y calle empedrada), metro (pasillo subterráneo de azulejos menta con juntas, cenefa verde, carteles de colores, puerta de servicio, tubos fluorescentes con uno que parpadea y franja amarilla táctil), anden (la misma pared con letrero azul de estación, bancas, línea amarilla y la fosa de las vías con rieles al frente), lago (campamento de verano junto al lago: pinos al otro lado, agua oscura con brillos, muelle, cabaña con letrero y canoa naranja), distrito (distrito minero pobre: casuchas grises, polvo de carbón, torre de la mina y cerca alta con alambre), cosecha (plaza de la cosecha: edificio de justicia con columnas, estandartes rojos lisos, escenario de madera, micrófono y dos urnas de cristal), capitolio (ciudad del poder: torres pastel con techos dorados, pantalla gigante y luces de fiesta), arena (pradera de flores de colores con montaña nevada y pinos), canon (cañón a baja altura: paredes de roca con estratos, mesetas, río al fondo y rocas que pasan veloces), cabina (cabina de un caza por dentro: terreno inclinado que corre tras la cúpula, marco con espejos, HUD verde, asiento eyectable y panel de pantallas; el piloto va `sentado`), cafe (cafetería de carretera: ventanal con la calle, bancas rojas, lámparas y al frente la mesa con dos tazas humeantes; los personajes van `sentado`, uno con `<` para mirarse frente a frente), banco (banco del centro de día: fachada de piedra con columnas, frontón, escalinata y puertas de vidrio).
- **Objetos de la arena:** `cornucopia` (cuerno dorado gigante con provisiones) y `mutos` (bandada de pájaros de colores que vuela).
- **Objetos del lago y del terror:** `agujero_lago` (remolino oscuro que gira en el agua), `vhs` (cinta de video antigua) y el arma `lanza` (lanza de dos puntas: `arma=lanza`).
- **Objetos del metro:** `salida0` a `salida8` (letrero amarillo colgado con el número y la flecha) y `cartel_ojos` (cartel de la pared cuyos ojos se mueven siguiendo al que pasa: anomalía).
- **Lugar narrado → lugar en pantalla** (lo revisa `construir.py`): aeropuerto o vuelo → `aeropuerto` o `pista`; avión → `avion`, `pista` o `aeropuerto` (u objeto `avion`); templo, monasterio o santuario → `templo`; base militar o cuartel → `base`; desierto → `desierto`; bóveda o búnker → `boveda`; pueblo, aldea o villa → `aldea`, `villa` o `calle`; granja, prado, pradera, pasto, colinas o campiña → `prado` (o el objeto `maizal`); cueva, montaña o cima → `cueva`; monumento, obelisco o Washington → `monumento`; ferry → `ferry`; parque o plaza de juegos → `prado` o `calle`; muralla → `muralla`; oficina → `oficina` o `comisaria`; ascensor → objeto `ascensor`; «Afuera…» al inicio de la frase → un exterior; casa, mansión, sala o pasillo → `sala`, `comedor`, `dormitorio`, `sotano` o `calle` (un pasillo también puede ser `pasillo`, `metro` o `anden`); lago, laguna o campamento → `lago`; distrito, mina o carbón → `distrito` o `cosecha`; cosecha, escenario o urnas → `cosecha` (la plaza también acepta `cosecha`); Capitolio → `capitolio`; arena → `arena`; metro, subterráneo o andén → `metro` o `anden` (la voz no dice «tren»: el motor no lo dibuja); ciudad o una ciudad con nombre → `ciudad` o `calle`; auto, barranco o choque → `carretera`, `calle` o `ciudad` (o el objeto `auto`); otros mundos o dimensión → `espacio`; hospital o cirugía → `hospital`. Ovejas, rebaño, cordero o carnero → un personaje de tipo `oveja`. Oso u osa → un personaje de tipo `oso`. Nieve, nevada o invierno → la bandera `nieve` en el lugar (`bosque dia nieve`: copos que caen y suelo blanco en el bosque). Cárcel, iglesia, castillo, barco, tren, isla, selva, laboratorio, hotel, cementerio y otros todavía no existen: si la voz los nombra, se dibujan primero.
- **Personajes:**
  - Tipo: hombre, mujer, nino, nina, anciano, anciana, oveja, oso.
  - **Oso** (cuatro patas, como la oveja): `pelaje=` (color), `hocico=`, `erguido` (de pie sobre las patas traseras, al ataque). Con `enojo`, `grito` o `decidido` muestra colmillos y ojos amarillos.
  - **Oveja** (cuatro patas, mismas poses y emociones que un humano): `lana=` (color de la lana), `cara=` (cara negra o clara), `patas=`, `cuernos=` (carnero), `campana=`, `panuelo=`, `lentes`. Ficticia: lleva `ficticio` y 4 rasgos o más (ej. `oveja ficticio lana=#f8f4ea cara=#2e2622 orejas hocico`). Su cara está más baja que la de un humano: la cámara general baja con ella. En escenas con inserto, la oveja va al centro mirando a la izquierda (`@0.25<`) y el humano lejos a su izquierda (`@-0.8`), para que el inserto no tape su cara ni el brazo del humano la cruce. `acostado` sin cama la tiende en el pasto.
  - Rasgos: `ropa=`, `pantalon=`, `saco=`, `corbata=`, `chaleco=`, `zapatos=`, `piel=`, `colorPelo=` (negro, castano, rubio, rojo, gris, blanco o #color), `pelo=` (corto, largo, coletas, mono, rizado, calvo, ninguno), `gorra=`, `gorro=`, `barba`, `lentes`, `placa`, `casco` (sci-fi: casco de burbuja, solo astronautas), `casco_piloto=#color` (piloto de caza: casco ajustado con visera polarizada y orejeras), `aviador` (lentes de sol de piloto, en gota), `escala=` (0.8 bajo, 1.25 gigante), `cuello=` (cuello de piel de chaqueta de aviador), `careta=` (máscara de goma o casco que cubre la cabeza, con ojos visibles; `careta2=` agrega la placa facial de otro color y quita las cejas).
  - **Ficticios** (marca `ficticio`; mínimo 4 rasgos distintivos o `construir.py` se detiene):
    - Cuerpo: `juguete` (articulaciones y brillo plástico), `robot` (piel metálica, remaches), `pelaje=`, `piel=` de color no humano, `armadura=`, `reactor=` (luz en el pecho), `panel=` (botones), `estampado=` (manchas, cuadros, rayas, telarana, escamas, estrellas) con `estampadoColor=`, `emblema=` con `forma=` (estrella, rayo, circulo, triangulo, diamante, arana, murcielago; la araña va directo sobre el pecho, sin disco), `cinturon=`, `panuelo=`, `guantes=`, `botas=`, `capa=`, `alas=` (`alasLuz=`), `alasMec=` (alas mecánicas grandes de cuchillas con turbinas; `alasLuz=` tiñe las turbinas; abarcan casi medio cuadro: el protagonista (primero de la lista) se dibuja siempre al frente; un alado secundario va lejos. `validar_frames.mjs` marca error si un ala tapa una cara), `cola=`.
    - Cabeza: `antifaz=`, `mascara=` (cabeza completa con lentes blancos; esconde el pelo y tiñe las orejas), `yelmo=` (casco con visor y anillos en los ojos; con `brillo=` son gafas que brillan), `capucha=`, `sombrero=`, `orejas=` (gato, conejo, perro, oso, raton, zorro, punta; `orejasColor=`), `cuernos=`, `antena=`.
    - Rostro: `hocico`, `bigotes`, `colmillos`, `cicatriz`, `un_ojo`.
    - Efectos y manos: `aura=`, `brillo=` (ojos que brillan), `arma=` (martillo, espada, escudo, baston, varita, garras, pistola; `armaColor=`).
    - **Aluden, no copian:** colores y silueta del original, nunca su logo, nombre ni diseño exacto.
    - Ejemplo: `"vaquero": "hombre ficticio juguete sombrero=#8a5a2a chaleco=#f4f1ea estampado=manchas panuelo=#c43b3b botas=#6a4a32"`.
    - Coherencia: si la frase dice juguete, robot, héroe, mutante, criatura o un animal, la escena muestra ese rasgo.
- **Poses:** parado, caminar, correr, sentado, senalar, sorpresa, miedo, llorar, hablar, telefono, pelear, agachado, acostado (va con el objeto cama), buscar, linterna, abrazar, pensar, gritar, flotar.
- **Emociones:** neutral, feliz, triste, miedo, enojo, sorpresa, decidido, grito.
- **Objetos** (agrega `+` para que aparezca a mitad de frase): nubes (cruzan el cielo), pajaros (bandada que cruza), estante, libros_caen, polvo, maizal, cohete, planeta, tierra, agujero_negro, agujero_gusano, ola, maleta, dinero, pantalla, luces (ver § La voz manda), casa_rodante, patrulla (sirena), auto, cama, mesa, laberinto (dibujos en la pared), serpientes, reloj (agujas que corren), cartel («SE BUSCA»), pizarra (fotos e hilo rojo), puerta (luz que se cuela), sombra (silueta que acecha), arbol, fogata, pelota (pelota de vóleibol con una cara pintada con la mano en rojo: el compañero del náufrago), avion (avión con la puerta abierta en `x` y la escalerilla al piso, en cualquier exterior), incendio (muro de llamas a lo ancho del piso: algo arde), trineo (con saco de regalos), arbol_navidad (árbol decorado con luces y estrella), chimenea (de ladrillo con fuego y calcetines), tripode (máquina invasora gigante de 3 patas con ojo rojo y tentáculos), cajero (cajero de banco atacado con armas alienígenas), restos (escombros con metal alienígena morado), nucleo (núcleo de energía morado), bloques (esfera de bloques de juguete a medio armar), grieta (cubierta partida en dos con luz morada), bicicleta (bicicleta con el carrito rojo enganchado y el bebé en su manta), cuervos (bandada negra enorme que baja, bate las alas y se lleva al bebé envuelto en su manta azul), aguila (águila gigante y dorada con las alas abiertas que planea: el personaje va encima con la pose flotar), caza (avión de combate en vuelo bajo que cruza el cuadro durante la frase, con postquemador y estelas: cuenta como movimiento), escuadron (3 cazas en formación que cruzan el cuadro), blindado (camión blindado con la puerta trasera abierta y bolsas de dinero: el asalto).
- **Cámaras:** general, medio, primer_plano, acercar, orbitar, lateral, picado, contrapicado, aerea, **detalle** (manos u objeto dentro de un foco circular, como ref08). Dos en la frase con `a>b`. Más `temblor` en los picos de tensión.
  - Cambiar de cámara en cada frase; `primer_plano` en el giro emocional.
  - La cámara sigue al primer personaje de la lista.

## Cuadro (1080×1920, 30 fps)

- **Animación a pantalla completa con luz plana y color vivo** (ref08): degradados suaves (30 %) solo donde va el texto, viñeta leve (18 %) y el mundo con más saturación y brillo. El texto se lee por su propia sombra, no oscureciendo la escena.
- **Kicker:** Oswald 600, 40 px, espaciado 0,32 em, acento, en y=300.
- **Palabra clave:** League Gothic hasta 140 px, blanca con sombra, en y=370–600. Entra con golpe: escala 1,5 → 1 y desenfoque 14 → 0 px en 0,28 s.
- **Subtítulos:** Montserrat 800, 62 px, mayúsculas, grupos de 4 palabras en y=1010–1240, con píldora de acento en la palabra que suena.
- **Tarjeta del título (clip de portada):** velo oscuro, título en League Gothic 168 px en acento, letra por letra, **centrado en el cuadro** (caja de 800 px centrada en x = 540 y título en y = 960) y **sin subtítulos encima**; debajo «AÑO · TIPO · GÉNERO» (ej. «2014 · PELÍCULA · CIENCIA FICCIÓN»; el género es el principal de `firma.tratamiento.genero`; ya no dice «reseña sin spoilers»).
- **Barra de progreso:** 8 px arriba. **Zona segura de TikTok:** texto entre x=120 y 888, y entre y=288 y 1248.

## Dirección de escena (ref08: escenas que se mueven)

La referencia (*The Discovery*, la de más vistas del canal) cambia algo en pantalla cada 2,1 s y solo 3 de sus 92 segundos están quietos. Nuestros videos de Interestelar, Titanic y Rocky tenían 0 frases con movimiento real: el personaje parado en el centro y la cámara solo deriva. Desde ahora cada frase se **dirige**, no solo se ilustra.

1. **Alguien entra, cruza o sale.** El protagonista llega caminando al lugar (`@-1.3~0`), corre por el pasillo (`correr @-1.3~0.4`), el padre entra desde un lado a la sala, el robot cruza la nave. La cámara lo sigue.
2. **Dos planos por frase en los momentos fuertes:** abre en `general` (el lugar entero, cuerpo completo) y corta a `primer_plano` o `medio` en la reacción (`general>primer_plano`).
3. **Planos abiertos con el lugar lleno** en al menos el 40 % de las frases: personajes de cuerpo entero y pequeños, el escenario se ve (en ref08 el protagonista ocupa un tercio del alto).
4. **Figurantes** en los lugares públicos (`extras3`): gente que pasa por la calle, la base, el aula o el aeropuerto.
5. **Plano detalle** (`detalle`) de manos u objetos en un foco circular para el gesto clave: la mano que toma la carta, el botón, la llave.
6. **Objetos que aparecen** (`objeto@x+`) cuando la voz los nombra, y **fondo vivo** (`nubes`, `pajaros`) en los exteriores de día.
7. **Rapidez y cosas que parpadean:** recorridos de 0,6 s, figurantes veloces, estrellas, ventanas y luces que titilan. Se toma el *espíritu* de la referencia, nunca una copia literal.
8. **Muchos lugares:** 6 o más lugares distintos en el video, cada uno con su color plano.

**Mínimos de dirección (revisa `construir.py`; frases sin la tarjeta del título):
- ERROR: menos del 60 % de frases con movimiento real (recorrido, caminar con `<`/`>`, corte `a>b`, figurantes, objeto que aparece, nubes o pájaros, detalle); más de 2 frases quietas seguidas; menos de 4 recorridos; menos de 3 cortes `a>b`; menos del 40 % de planos abiertos.
- AVISO: menos de 2 escenas con figurantes, ningún plano detalle, menos de 2 objetos que aparecen o fondos vivos, menos de 4 lugares.

**Vida constante** (ya estaba): respiración, parpadeo, mirada, ciclos de caminar o correr, bocas que hablan, lágrimas, lluvia, sirenas, foco que titila, agujas del reloj. **Destello blanco** de 0,22 s con whoosh al cambiar de lugar, cada 3 frases y en el título. **Fuga de luz** en el segundo 0 y antes del título. **Grano** al 10 %.

**Lo que NO cambia:** el texto (kicker, palabra clave, subtítulos con píldora, tarjeta del título). Solo cambian escenas, cámaras, personajes y movimiento.

## La voz manda (cada palabra se ve)

La voz es la autoridad. Se escucha **cada palabra** y se retrata con el máximo detalle: si dice «libros», se ve una librería y los libros caen; si dice «tormentas de polvo», se ve la tormenta; si dice «agujero de gusano», se ve el agujero.

- **Campo `ve` en cada frase** (obligatorio salvo en la tarjeta del título): `{"palabra de la voz": "elemento de la escena"}`. 1 palabra en frases de hasta 6 palabras, 2 en frases de hasta 12, 3 en las más largas. El elemento es un objeto, el lugar, un personaje (su rol), una pose, un rasgo, `inserto`, `recorrido` o la cámara. Varios elementos posibles con `+`.
- `construir.py` se detiene si la palabra no está en la frase, si el elemento no está en la escena, o si la voz nombra un objeto que el motor no dibuja (`SIN_OBJETO`: cuchillo, bomba, corona, anillo, guitarra, bicicleta, caballo, carta, vela…). **Esos objetos se dibujan en `toon.js` antes del video**, o se muestran en un inserto.
- **Trama fiel al guion (pedido del usuario, 21-12-2026):** si la voz dice una acción, la acción se ve. `construir.py` se detiene si la frase dice un verbo de desplazamiento (camina, corre, huye, escapa, entra, sale, cruza, avanza, persigue, vuelve, sube, baja, llega) y nadie se desplaza (`@x~x2` o caminar con `<` o `>`), o un verbo de golpe (lanza, tira, ataca, cae, explota, dispara, golpea, estalla, rompe) y no aparece el objeto (`prop@x+`) ni hay temblor. No cuentan las condiciones con «si» («si cuelgas, te dispara»). El movimiento lo hace **quien dice la voz**, con **el objeto que dice la voz** (si el escapista lanza su bota, el escapista se mueve y la bota aparece; si no existe, se dibuja).
- **Los ojos siempre se ven:** las emociones enojo, decidido y triste bajan el párpado solo hasta el borde de la pupila; el gesto lo da la ceja. La pose `sorpresa` lleva las manos sobre la cabeza, sin cruzar la cara.
- Además, reglas por palabra: libros, fantasma, polvo, maíz o cosecha, despegue, planeta, la Tierra, agujero negro, agujero de gusano, ola, maleta, dinero, pantalla. Si la voz las dice y la escena no las muestra, no hay video.
- **Objetos animados que ya existen:** `estante` (librería llena), `libros_caen` (caen uno tras otro), `polvo` (tormenta que cruza), `maizal` (se mece), `cohete` (despega), `planeta` (anillos), `tierra` (se achica), `agujero_negro` (disco que gira), `agujero_gusano` (esfera que fluye), `ola` (se levanta), `maleta`, `dinero` (billetes que caen), `pantalla` (señal que corre), `luces` (focos que parpadean), `nubes`, `pajaros`, `libro` (novela abierta en las manos), `mancha` (charco verde brillante que late: una pista extraña), `huellas` (aparecen una tras otra: un rastro), `lupa` (barre el suelo buscando pistas).
- Si la frase pide algo que no existe, se **dibuja primero** (una función en `PROPS` con su `data-a` de animación) y se prueba con cuadros en secuencia. Nunca se cambia la frase para esquivarlo.

## Luz y color (las escenas no pueden verse apagadas)

- **Regla de oro: no se copia nada de la referencia que quede mal.** Un efecto que no sale bien (el remolino quedó como anillos) se quita, no se entrega. Se toma el estilo, el color y la rapidez, no un efecto literal.
- Medido: ref08 tiene luz media 87 y saturación 24; nuestros videos de Interestelar, Titanic y Rocky daban luz 62 y saturación 7. Causas: degradados negros del 72-78 %, viñeta del 55 %, noche por defecto con cielo casi negro y paletas oscuras.
- Ahora: noche en azul de color plano (no negro), degradados y viñeta suaves, filtro de saturación y brillo en el mundo. Con el guion de Interestelar sin cambios, la luz subió de 62 a 97 y la saturación de 7 a 23.
- **Prefiere `dia` o `tarde`** salvo que la escena de la obra sea de noche. Cada lugar con un color plano propio y vivo.
- `validar_frames.mjs` **mide cada cuadro**: ERROR si un cuadro tiene luz menor a 55, o si el video promedia luz menor a 78 o saturación menor a 16 (la tarjeta del título no cuenta: su velo oscuro se queda).

## Paleta por obra

- `a`: tono dominante **de color, no casi negro** (cielo de noche, tinte). `b`: segundo tono (casas, muebles). `acento`: saturado y claro (texto, barra, borde de luz).
- Ejemplos: suspenso frío `#24506e / #6b9aa6 / #ffc94c`; drama cálido `#6a3422 / #c0784c / #ffcf8a`; acción `#5a1e1a / #b83a26 / #ff6a3a`; ciencia ficción `#1a3a70 / #3a8ac8 / #59e1ff`; terror `#3a1420 / #7a2a2a / #ff4a4a`; comedia `#4a2a80 / #a070e0 / #ffd23f`.

## Sonido

- **Voz fluida (22-12-2026, `estilo/voz.py`):** Alex (Kokoro `em_alex`) lee por **párrafos** (un momento del guion a la vez), así la entonación sigue de una frase a la otra. Ritmo objetivo de 6,5 sílabas por segundo; cada frase queda entre 5,9 y 7,1. Las pausas salen de la puntuación (coma corta, punto, «…») y hay un respiro de 0,4 s entre momentos. Los subtítulos usan el tiempo real de cada palabra. −16 LUFS.
  - Si el modelo con tiempos no se puede bajar, usa la voz por frase de antes y lo avisa.
- **Música propia** (código) según el ánimo, volumen 0,45. Ánimos: suspenso 92 BPM, misterio 84, drama 76, emoción 80, acción 118, terror 70, comedia 108.
- **Efectos** (Pixabay, uso libre): whoosh en los destellos, golpe grave en el título.

## Movimiento fluido (pedido del usuario, 22-12-2026)

La fluidez y la fidelidad al guion mandan. Un plano nunca es una foto con zoom.

- **Primero la historia:** cada frase tiene un antes, un cambio y un después. Se logra con segunda pose y segunda cara, un marcador que cambia o un objeto con etapas.
- **Etapas con `paso(t0, t1, de, a, svg, ox, oy, rebote)`** en `toon/toon.js`: `t0` y `t1` van de 0 a 1 dentro de la frase; `de` y `a` son `[x, y, giro, escala, opacidad]`. Se encadenan para explicar: aparece, se transforma, deja el resultado.
- **Ya viene en el motor:** pasos ligados a la distancia, llegada suave, respiración, balanceo del torso, cámara que respira y se asienta en cada frase, motas en el primer plano y paralaje más marcado.
- **Lo que vuela** (estrellas, papeles, votos) va **detrás** de los personajes y nunca cruza una cara.

## Ampliar el motor

- **El guion pide, el motor apoya:** se dibuja lo que falta para la obra antes de buscar un parecido (SKILL § 4, 2 d).

Si una obra necesita un lugar u objeto que no existe, se agrega en `toon/toon.js` (`LUG`, `PROPS`), se suma a las listas de `construir.py` (`LUGARES` y `LUGAR_REGLAS` con las palabras que lo nombran; si estaba en `SIN_DIBUJO`, se saca de ahí) y se anota aquí. El lugar nuevo se prueba con `--sin-render` y se mira su cuadro antes del render. Un inserto nuevo se agrega en `insertos.py` (`TIPOS` y su dibujo) y en la lista de arriba.

- **Lugares y objetos agregados el 21-12-2026:** lugar `bano` (baño en ruinas: azulejos verdosos sucios, tubos oxidados, bañera, inodoro, espejo y tubo fluorescente que parpadea); objetos `cadena` (de la tubería al tobillo del personaje en x), `sierra` (dos sierras de arco en el piso), `grabadora` (microcasete con la luz roja), `maquina_tiempo` (auto plateado de puertas de ala de gaviota abiertas y bobina azul que chisporrotea), `maquina_88` (el mismo auto cruzando el cuadro y dejando dos estelas de fuego que siguen ardiendo: el icono en acción) y `torre_reloj` (torre del pueblo con el reloj detenido y el rayo en zigzag sobre la punta).
- **Objetos y ambiente agregados el 21-12-2026 (*Clayface*):** `cara_arcilla` (rostro de barro flotando junto al personaje, mitad sano y mitad que se derrite en gotas que se alargan durante el plano, con nanitos celestes que chispean; cuenta como objeto en movimiento) y `jeringa` (tubo con líquido celeste brillante y aguja). Va cerca del protagonista (unos 0,55 de distancia en @x, por ejemplo personaje @-0,3 y cara @0,28): más lejos, la cámara `medio` lo corta. De noche, `hospital` es un laboratorio turquesa (de día sigue gris verdoso).
- **Lugares, objetos y rasgos agregados el 22-12-2026 (*Black Mirror*, «Caída en picada»):**
  - **Lugares:** `barrio_pastel` (casas iguales, césped perfecto), `bano_pastel`, `cuarto_pastel`, `casa_modelo` (ventanal al mar), `boda` (arco de flores y guirnaldas frente al mar) y `cabina_camion` (asientos, volante, ruta que pasa).
  - **Objetos por etapas:** `votos` (estrellas que suben a la nota; rojas si a la protagonista le va mal, verde agua si le va bien), `espejo` (tres risas de prueba), `holograma`, `muneco`, `cafe_derrama`, `mostrador` (A TIEMPO → CANCELADO → asiento con candado), `groseria`, `voto_doble`, `auto_viejo` (batería a 0 %), `tablero`, `zapatos`, `invitacion` (se rasga) y `discurso`.
  - **Rasgo:** `vestido=largo` o `vestido=corto` (falda del color de `ropa`).
  - **Plazo con fin:** `"plazo": {…, "hasta": <frase>}` quita el reloj cuando deja de ser cierto (la boda ya no es mañana).
- **Lugares, objetos y rasgos agregados el 22-12-2026 (*Separación*):**
  - **Lugares:** `pasillo` (pasillo blanco en fuga, puertas verde agua y luces en el techo), `oficina` (alfombra verde, islas de escritorios y terminales antiguos), `sala_juntas` (paneles de madera) y `sala_castigo` (cuarto angosto con un foco ámbar y la palabra PERDÓN repetida, tenue para no pelear con el texto).
  - **Ascensor:** `ascensor` se cierra y se abre delante de los personajes; el letrero pasa de SALIDA 17:00 a ENTRADA 09:00. Con `alarma` se pone rojo y dice ALERTA. Cuenta como objeto en movimiento.
  - **Otros objetos:** `memoria_partida` (cabeza que se parte en dos, afuera y trabajo, con el chip al medio), `terminal`, `mesa_juntas` (sirve para `acostado`), `parlante`, `tele_gemela` (la gemela en la tele), `dentro_tele` (pantalla completa), `nota`, `alarma` y `puerta_salida`.
  - **Rasgos:** `pelo=melena` (mechones largos que dejan ver el cuello), `credencial=#color` y `bigote`.
- **Antes y después en una sola frase:** el mismo rol dos veces en la escena. El **primero** de la lista es el «después» y el **segundo**, el «antes». El cambio ocurre a mitad de la frase con `ascensor` y al 40 % en las demás. La cámara queda fija. Ej.: `pasillo dia | tu:caminar:miedo@0~-0.02, tu:caminar:feliz@-0.75~0 | ascensor@0 | general` (entra feliz, las puertas se cierran y sale asustada).
- **Ojos:** el párpado de enojo, decidido y triste sigue la forma del ojo (antes era un rectángulo que se notaba en primer plano). Los personajes parpadean cada 3,4 s, nunca en el segundo 0 ni en la portada (un comentario mal puesto había dejado el parpadeo sin efecto).
- **Primer cuadro limpio:** los destellos de corte llevan `immediateRender: false`; sin eso, el segundo 0 de cada video salía cubierto por un velo blanco.

## Objeto icónico y reloj del plazo (blow-up de *Volver al futuro*, 21-12-2026)

- **Objeto icónico (`firma.icono`):** el objeto que define la obra, dibujado para ella. Los objetos genéricos del motor (`auto`, `cartel`, `reloj`, `pantalla`, `luces`…) no sirven como icono: si la voz dice «máquina del tiempo», va `maquina_tiempo` o `maquina_88`, no el auto del barrio; si dice «torre del reloj», va `torre_reloj`, no un inserto de expediente. Sale en la frase 1 en acción (en plano `general` para que se vea entero; un corte a `primer_plano` lo deja fuera) y vuelve en su momento cumbre.
- **Reloj del plazo (`plazo`):** una píldora oscura arriba (x 290-790, y 286-364, la línea del kicker) con un reloj cuya aguja gira (`"tipo": "reloj"`) o una foto cuyas figuras se borran una a una (`"tipo": "foto"`), el texto («10:04 EL RAYO», «LA FOTO SE BORRA», 18 letras o menos) y una barra que se acaba hasta «Y justo cuando…». En el último cuarto el borde titila en rojo. No va en la tarjeta del título, ni junto a un kicker. `validar_frames.mjs` lo trata como texto: no puede tapar ojos ni pisar la palabra clave.
- **Cierre:** `COLA` es de 0,2 s y `construir.py` mide desde el inicio del título hasta el final del video: máximo 8 s (título, pregunta e invitación a compartir, en ese orden).

## Ambiente y caracterización (cada escenario tiene su propio clima)

Pedido del usuario (10-12-2026), a partir de *Interestelar*: el video sacó la granja, las naves, el espacio y el cuarto de la hija, pero ninguno se vio **característico**. Un escenario recurrente de la obra se reconoce por su ambiente, no solo por el lugar.

- **Ambiente por lugar (`firma.ambiente`):** para cada lugar de `firma.lugares`, anota:
  - `luz`: de dónde viene y de qué color (ej.: «luz amarillenta de tormenta», «oscuridad absoluta con anillo de luz»);
  - `clima`: polvo, humedad, frío, niebla, silencio, viento (ej.: «polvo que flota en el aire»);
  - `color`: la paleta del lugar (ej.: «ocre y marrón»);
  - `textura` (opcional): metal, madera, arena, hielo, papel.
- **Caracterización por ambiente (`firma.caracterizacion`):** para cada personaje de `firma.personajes`, anota:
  - `ambiente`: el lugar de la firma donde más aparece;
  - `rasgos_en_escena`: cómo cambia su aspecto en ese lugar (ej.: «ropa manchada de polvo y pelo recogido en la granja», «traje ajustado y casco en la nave»).
- **Escenarios que se repiten en la obra:** se listan en `evaluacion.md` § Ambiente antes del guion. Cada uno debe aparecer en al menos una escena con su ambiente visible (no solo el lugar).
- **Qué no sirve:** un fondo genérico con el lugar correcto pero sin clima, luz ni color propio no cuenta como característico.
- **Antes de generar el video:** `construir.py` se detiene si falta `firma.ambiente` o `firma.caracterizacion`, y `SKILL.md` § 4 a c exige la revisión del ambiente y de los personajes antes de cualquier render.
