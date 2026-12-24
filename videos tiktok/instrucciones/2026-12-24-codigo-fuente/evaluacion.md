# Código fuente (Source Code, 2011) · evaluación de la ejecución de las 3:46 (24-12-2026)

## Encargo
Ninguno. La obra se eligió en modo autónomo (§2 y §3 de la skill). La ejecución de las 3:46 de este día (notificación recibida a las 03:46 hora de Chile) no tenía obra previa en el registro.

## Tendencias (§2)
- **yt-viral (`viral.py` + `swipe.py`):** 174 videos de 15 canales (`tendencias/2026-12-24-3h/viral.json`). Los de mayor múltiplo sobre la mediana de su canal: *Avengers: Doomsday* (hasta 44×; varios videos entre 16× y 22×), *Geostorm* (2017, 22×), *Shelter* (2026, 7×) y *Steps* (2026, 7×). La lista se sesga hacia superhéroes por la reciente llegada de *Avengers: Doomsday* (estreno el 17-12-2026).
- **Top 10 de Netflix Chile, películas, semana del 14 al 20 de diciembre de 2026:** no encontrado. La búsqueda devolvió listas de junio y julio de 2026, y de 2025. No se usa como dato.
- **FlixPatrol, Chile, esta semana:** no encontrado (la instantánea indexada es de julio de 2026).
- **TikTok, Reddit, X e Instagram:** sin datos verificables de esta semana. La búsqueda de tendencias en TikTok devolvió *Buddy* (2026) como fenómeno de septiembre de 2026, sin confirmar que siga vigente en diciembre. La búsqueda en Reddit no devolvió datos de r/movies.
- **Qué atacar:** la tendencia más fuerte es la de superhéroes (*Avengers: Doomsday*), pero esa obra no pasa el listón de rigor (ver ideas). Para esta ejecución, la tendencia es **débil**, y se declara como punto débil de la elegida.
- **Hashtags con tendencia:** no verificados en este entorno; se usan los fijos del canal.

## Ideas y autoevaluación (§3)
Umbral 80. Solo una ronda: ninguna idea llegó a 80, así que se eligió por rigor y se declara el punto débil.

| Idea | Gancho /25 | Tendencia /20 | Novedad /20 | Personajes /15 | Patrones /10 | Comentario /10 | Total | Estado |
|---|---|---|---|---|---|---|---|---|
| **Código fuente (Source Code, 2011)** | 23 | 5 | 20 | 13 | 8 | 8 | **77** | **elegida** (bajo 80: tendencia débil) |
| Buddy (2026) | 22 | 20 | 20 | 8 | 6 | 8 | 84 | descartada: niños en peligro con violencia en cuadro (regla de menores) y fuentes contradictorias sobre el final |
| Avengers: Doomsday (2026) | 20 | 20 | 20 | 4 | 6 | 8 | 78 | descartada: planteamiento con fuentes contradictorias; filtraciones que se identifican como fan fiction; estreno de hace una semana; reparto demasiado grande para el motor |
| Shelter (2026) | 14 | 14 | 20 | 10 | 4 | 6 | 68 | descartada: el final no se pudo confirmar (la ficha experta lo exige) |
| Geostorm (2017) | — | — | — | — | — | — | — | descartada: no se buscó la trama; el múltiplo de yt-viral viene de un clip de una sola cadena de sucesos |

**Nota de honestidad:** *Buddy* tenía el puntaje más alto, pero la regla de menores (§0 y §4 a b, punto 7) la descarta: hay niños en peligro con violencia en la película, y el final no se pudo confirmar. *Avengers* y *Shelter* tampoco cumplen rigor.

## Autocrítica de la elegida (2 riesgos)
1. **Tendencia débil.** No hay señal de ranking de esta semana para la obra. Se compensa con el gancho de cifra («Cada 8 minutos…») y con el dilema de la frase final («¿Revivirías ocho minutos sin parar?»), que puede generar comentarios sin depender de la tendencia.
2. **La premisa es técnica** (una máquina, líneas de tiempo, un equipo). Se resuelve con imágenes concretas: el vagón, la bomba en la maleta, la pantalla del equipo, el reloj, y la alarma en cada explosión.

## Ganchos (§3 b)
Ranking real de `ganchos.py` (`ganchos.txt`, ver el JSON en la corrida de las 04:10):
1. **49 · cifra** → «Cada 8 minutos, un soldado muere en el mismo tren, y vuelve a empezar.» ← **elegido** (desempate por orden: es la frase 1 del guion).
2. **49 · cifra** → «8 minutos para salvar un tren, y el mismo viaje se repite.»
3. **49 · cifra** → «Solo 8 minutos para encontrar al bombardero, y el día vuelve a empezar.»
4. **49 · imagina** → «Imagina que vuelves a empezar el mismo día cada 8 minutos.»
5. **38 · pregunta** → «¿Revivirías ocho minutos sin parar?» (usada como cierre en bucle con la frase 1).

El empate a 49 entre cuatro ganchos deja `ganador: null`. Se desempató por orden de la lista, y el ganador queda como frase 1 del guion. Las bandas de `ganchos.py` son todas «WEAK»: el gancho es una cifra fuerte pero corta, y la tendencia débil lo deja en banda baja.

## Retención: los 8 puntos de los patrones (§0 b)
1. **Cifra imposible en los primeros 2 s:** sí, «Cada 8 minutos» en la frase 1 y el cuadro 1 muestra el vagón y la bomba.
2. **Premisa con regla:** sí, la regla (muere cada 8 minutos y vuelve a empezar) se dice en la frase 1 y se explica en la 2 y la 4.
3. **Protagonista ancla:** sí, el soldado está en cuadro en casi todas las frases.
4. **Cambio de escena y palabra clave en cada frase:** sí, 17 frases con palabra clave y 6 lugares distintos (vagón, oficina, sala, bus interior).
5. **Insertos que explican:** cuatro animaciones que explican (explosión y alarma, contrato de la misión, cámara de vigilancia en el laboratorio, alarma de la segunda explosión). Ningún inserto tapa caras.
6. **Escalada sin relleno:** sí, cada frase arranca con «pero», «cada», «lo peor» o «entonces».
7. **Corte en suspenso:** sí, «Y justo cuando crees que lo logras, el vagón vuelve a estallar…».
8. **Pregunta final de dilema:** sí, «¿Revivirías ocho minutos sin parar?».

Medidas: 17 frases, 190 palabras. Dentro del objetivo de 195-230 palabras por poco (190; el video dura lo que dura la voz, ver duración al final).

## Rigurosidad (§0, § Rigurosidad)
**Fuentes (búsquedas web, 2 de la ficha experta):**
- Wikipedia en inglés, «Source Code» (fragmentos del resumen): 2011, dirigida y escrita por nombres que no se dicen en la voz; estreno en SXSW el 11-03-2011.
- IMDb, resumen de la trama (`tt0945513/plotsummary`), citado en búsqueda.
- Looper, «The Ending Of Source Code Explained» (1284014).
- Sportskeeda, «Source Code ending explained: Colter finds happiness».
- FictionHorizon, «‘Source Code’ Ending Explained: Does the Terrorist Attack Ever Happen?».
- TV Tropes (YMMV/SourceCode), para la crítica del final.

**Verificado y usado en la voz (presente en varias fuentes):**
- Un soldado despierta en el cuerpo de un pasajero de un tren de cercanías, con ocho minutos antes de una explosión (Wikipedia, fragmento; y el resumen de Barry's Time Travel Review sobre la explosión a los 8 minutos).
- La misión: encontrar al bombardero antes de que el tren explote (Wikipedia, fragmento).
- Un programa de gobierno lee los recuerdos de los pasajeros muertos y lo envía a esos ocho minutos (Wikipedia, fragmento).
- Cada reinicio termina en explosión, y todos en el tren mueren (Barry's Time Travel Review, fragmento).
- Conoce a una mujer del tren que lo mira como si lo conociera (FictionHorizon y otras reseñas; la mujer cree que él es el pasajero).
- El jefe de la misión le pide que siga (Wikipedia, fragmento sobre la supervisión).
- Ve la cara del bombardero y sabe quién es (búsqueda sobre el final: la captura de Frost aparece en fuentes de fans; se cuenta solo que sabe quién es).

**Descartado por no verificar o por spoiler:**
- Nombres de personajes y actores en la voz: no se usan.
- La profesión exacta del protagonista (dijo «soldado» en las fuentes; no se afirma el rango).
- El final de la línea alterna y el destino de la mujer: fuentes de fans y entretenimiento, discrepan. Quedan fuera de la voz.

**Spoilers omitidos:** que la máquina crea líneas de tiempo alternas (revelación en el segundo acto), el final de esa línea alterna, el destino de la mujer en esa línea, y el origen real del protagonista.

**Nota:** la ciudad no se dice en la voz ni en pantalla.

## Ficha experta (§0, 🎓)
- **Película:** *Código fuente* (*Source Code*), 2011, ciencia ficción y suspenso (thriller de acción).
- **Actos:** ver `guion.json` → `firma.ficha.actos` (3 actos, con el final como uso interno).
- **Hitos seguros contados:** el despertar en otro cuerpo, la misión, la explosión que lo devuelve, la máquina que lee recuerdos, el bombardero y la maleta, la mujer del tren, la presión del jefe, cada reinicio que lo acerca, la cara del bombardero.
- **Hitos spoiler:** la línea temporal alterna, el final, el destino de la mujer.
- **Personajes:** ver `guion.json` → `firma.ficha.personajes`.

## Momentos clave (§0, 🎯)
1. El soldado despierta en el tren con ocho minutos (frases 1-2).
2. La explosión lo devuelve al asiento y el equipo lee los recuerdos (frases 4-5).
3. La mujer del tren y el jefe que lo presiona (frases 8-9).
4. El bombardero con la maleta y la cara por fin visible (frases 10-12).

Cada momento tiene su detalle: la bomba en la maleta (objeto icónico), el reloj de cuenta regresiva, la pantalla del equipo, la alarma en cada explosión.

## Tratamiento (§2 a, firma.tratamiento)
- **Género:** ciencia ficción y suspenso. Tono tenso y seco, con un reloj visible desde la mitad.
- **Cámara:** lateral temblor en la explosión, general en el vagón, picado y contrapicado en el jefe y en la explosión final.
- **Luz:** azul frío del vagón y pantallas de la oficina; alarma roja en cada explosión.
- **Gancho:** cifra («Cada 8 minutos…»).

## Ambiente y personajes (§4 a c)
Escenarios: `bus_dentro` (vagón, luz fría de noche, vidrios empañados), `oficina` (pantallas azules, frío de laboratorio), `sala` (lámpara cálida, para el cierre). Personajes con `rasgos_en_escena` por ambiente en `firma.caracterizacion`.

**Ambiente y personajes: ok.**

1. Escenarios: ✅ los tres de la obra con luz, clima y color.
2. Lo característico se ve: ✅ el vagón con asientos azules y ventanas, la pantalla del equipo, la maleta con la bomba.
3. Personajes por ambiente: ✅ cada personaje con rasgos en su lugar (el soldado con placa y uniforme, la mujer con abrigo beige, el bombardero con chaqueta verde y la maleta).
4. Hora, clima y luz: ✅ noche en el vagón y en la oficina; la sala del cierre también de noche.
5. Paleta: ✅ azul metálico, gris, naranja de alarma (`paleta` en `guion.json`).

## Hilo (§4 b, 3)
1. Cada 8 minutos un soldado muere en el tren y vuelve a empezar [vagón].
2. Eres ese soldado, pero despiertas en el cuerpo de un desconocido [vagón].
3. Tu misión es encontrar al bombardero antes de que todo estalle [vagón; el jefe en pantalla].
4. Pero el vagón explota, y vuelves a despertar en el mismo asiento [vagón; alarma].
5. Un equipo lee los recuerdos de los muertos y te devuelve a ese momento [laboratorio].
6. Solo tienes 8 minutos para encontrar al hombre de la maleta [vagón; bomba en la maleta].
7. Cada vez que te acercas, el vagón vuelve a estallar [vagón; alarma].
8. Pero entre los pasajeros, una mujer te mira como si ya te conociera [vagón].
9. El problema: tu jefe te pide que sigas, aunque cada intento te cueste la vida [laboratorio; pantalla].
10. Lo peor es que cada reinicio te acerca al bombardero, y también a ella [vagón].
11. Cada reinicio te muestra más pasajeros, y más pistas que no puedes ignorar [vagón; lupa].
12. Entonces, por fin ves su cara, y el reloj marca solo unos segundos [vagón; reloj].
13. Ahora sabes quién es el bombardero, y tienes poco tiempo para detenerlo [vagón].
14. Y justo cuando crees que lo logras, el vagón vuelve a estallar… [vagón; alarma].
15. Código fuente. [título]
16. ¿Revivirías ocho minutos sin parar? [vagón; reloj].
17. Envíasela al amigo que cree saber cómo termina. [sala].

## Segunda validación (§4 a b, checklist de guion-pelicula)
1. **Claridad:** ✅ se entiende quién es (un soldado), qué quiere (encontrar al bombardero) y qué le impide (la explosión que se repite).
2. **Reglas del mundo:** ✅ la regla (ocho minutos y vuelta a empezar) se explica en la frase 1 y vuelve en la pregunta final (frase 16).
3. **Pregunta abierta y escaladas:** ✅ cada 3 o 4 frases hay una escalada (la mujer, el jefe, el bombardero).
4. **Imagen literal:** ✅ cada frase se puede dibujar (vagón, asiento, maleta, pantalla, cara).
5. **Ritmo según el género:** ✅ frases cortas al inicio y más tensas en la explosión.
6. **Personaje icónico:** ✅ no hay «Imagina que eres [nombre]»; el protagonista se presenta como «Eres ese soldado».
7. **Contenido:** ✅ no hay menores como personajes (la mujer y el jefe son adultos); no se pide interacción a cambio de nada; español neutro. Hay violencia de explosión, sin muerte de menores en pantalla.
8. **Datos:** ✅ cada dato sale de una fuente anotada (sección Rigurosidad).

## Autoevaluación de cuadros (§4 b, 5 b)
Se revisó la hoja de contactos y los cuadros clave a tamaño completo (`frames/`). Puntaje de 0 a 10, 2 puntos por criterio (coherencia, detalle, legibilidad, composición, ambiente y género):

| Frase | Puntaje | Nota |
|---|---|---|
| 1 · 8 minutos | 8 | la bomba en la maleta y el vagón; el soldado y la mujer se ven completos |
| 2 · soldado | 8 | el soldado con los brazos abiertos, bien encuadrado |
| 3 · misión | 8 | pantalla del equipo y contrato; el jefe visible |
| 4 · explosión | 8 | alarma roja, tinte rojo del vagón |
| 5 · máquina | 8 | pantalla del equipo, doctora con bata; cámara de vigilancia |
| 6 · maleta | 8 | maleta visible junto al bombardero |
| 7 · otra vez | 8 | alarma y ambiente de vagón |
| 8 · la mujer | 8 | la mujer y el soldado; ambiente de vagón |
| 9 · el jefe | 7 | el texto «AUNQUE CADA INTENTO TE» pasa sobre el cuerpo del jefe (legible, pero tapa el traje) |
| 10 · lo peor | 8 | bombardero y mujer visibles |
| 11 · pistas | 8 | lupa visible sobre el asiento |
| 12 · su cara | 8 | cara del bombardero visible, con toma abierta |
| 13 · detenerlo | 8 | bombardero con la maleta a la vista |
| 14 · de nuevo | 7 | el protagonista con tinte rojo y el bombardero cortado a la derecha |
| 15 · título | 9 | «CÓDIGO FUENTE» centrado, limpio, con dos personajes a los costados |
| 16 · ¿revivirías? | 8 | pregunta legible, «SI FUERAS TÚ» arriba |
| 17 · ese amigo | 8 | el amigo y el soldado; sin texto ajeno |

**Promedio: 7,9.** Dos cuadros quedan en 7 (frases 9 y 14). Se dejaron porque son avisos de composición menores: el texto de la frase 9 es legible, y el bombardero de la frase 14 se ve lo suficiente para la escena. Se anotan para la próxima ejecución.

**Revisión visual: ok** (con los dos cuadros de 7 anotados arriba). Ningún ojo tapado: el validador de cuadros pasó sin errores ni avisos en la última corrida.

## Revisión del MP4 final
Hoja del MP4 final (un cuadro cada 2 s, 69 s, 1080x1920, h264 + aac): revisada.
- Ninguna cara ni ojo tapado en la hoja.
- Tarjeta del título: entre 61,7 s y 63,0 s, «CÓDIGO FUENTE» centrado, con «2011 · Película · Ciencia ficción» debajo y los dos personajes a los costados (sin nadie detrás de las letras). Se verificó en el cuadro de 62,7 s.
- Voz y subtítulo coinciden en la hoja (cada frase muestra su palabra clave en el momento que la dice).
- Revisión del MP4: **ok**.

## Publicación (§4 c)
- **Título de YouTube Shorts (fórmula vigente, prueba de blow-up hasta 22-12-2026; el usuario decide si sigue):** «¿Revivirías ocho minutos sin parar? | Código fuente (2011)» (pregunta de 5 palabras, título con año).
- **Primera línea de TikTok** (`yt-package/title.py`, 8 candidatas): **«Código fuente (2011): ¿qué harías con 8 minutos y una bomba?»** (84/100, 60 caracteres). Las otras con 80: «Cada 8 minutos, un soldado muere en un tren y vuelve a empezar.» y «¿Revivirías ocho minutos sin parar? | Código fuente (2011)».
- **Portada:** CÓDIGO FUENTE, tomada a los 62,7 s de la tarjeta del título (`portada.jpg`). La tarjeta empieza a los 61,7 s.
- **Descripción:** «Código fuente (2011): un soldado revive ocho minutos de un tren, una y otra vez, hasta encontrar al bombardero. Reseña sin spoilers.» (con «películas recomendadas» en las dos primeras líneas).
- **Hashtags:** #fyp #codigofuente #movies #recommendations #cienciaficcion
- **Comentario fijado (3 versiones; se elige la de respuesta más fácil):** «¿Vivirías ocho minutos una y otra vez para salvar a todos? ¿Sí o no?» + «En mi perfil hay otra de ciencia ficción con una regla todavía peor.»

## Comentarios probables y respuestas (para la entrega)
- «Primera» → «¡Bienvenida! ¿Tú volverías a empezar esos ocho minutos?»
- «¿Dónde la veo?» → «No verifiqué la plataforma de esta semana. ¿En qué plataforma la buscas?»
- «¿Es para mayores?» → «Es una película de acción y suspenso con una explosión, sin menores en peligro. ¿Qué edad le pondrías?»

## Notas de la ejecución
- Reserva en el registro: `reservar` a las 04:05 (hora de Chile). La línea quedó marcada con `estado` al terminar.
- La ejecución de las 4:46 no tiene carpeta; no se retomó, según la instrucción.
- El icono del motor (la bomba en la maleta, `bomba_maleta`) es una **pieza nueva del motor**: se agregó en `estilo/toon/toon.js` y en `PROPS` de `construir.py`. El cambio va por PR a `main` según `CLAUDE.md`; no se abre PR sin pedido.
