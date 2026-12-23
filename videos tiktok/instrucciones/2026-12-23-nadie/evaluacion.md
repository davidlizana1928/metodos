# Nadie (Nobody, 2021) · evaluación de la ejecución de las 5:46 (23-12-2026)

## Encargo
Ninguno. La obra se eligió en modo autónomo (§2 y §3 de la skill). La ejecución de las 4:46 no tiene carpeta ni línea en el registro, así que no se retomó.

## Tendencias (§2)
- **Netflix Chile, Top 10 de películas, semana del 7 al 13 de diciembre de 2026:** *Nadie* (título original *Nobody*) ocupa el puesto 10 con 3 semanas en el top de Chile. Fuente: Netflix Tudum, citado en latendencia.cl, publicado el 17-12-2026 (https://latendencia.cl/top-10-de-netflix-chile-esta-semana-series-y-peliculas-mas-vistas).
- **FlixPatrol, Chile, 17 y 19 de diciembre de 2026:** *Nadie* no aparece en el top 10 de esos días. Lo señalo porque la tendencia se apoya sobre todo en la semana de Tudum.
- **yt-viral (`viral.py` + `swipe.py`):** 159 videos de 14 canales. Ninguno supera 2× la mediana de su canal (`--min 2.0`), así que no hay una fórmula de éxito que atacar en la lista.
- **Otras redes:** no se consultó TikTok, Instagram, X ni Reddit en vivo (bloqueados desde este entorno, §7). Sin dato de esas redes.
- **Qué atacar:** un hombre común que nadie respeta y se convierte en guerrero de golpe (premisa con cifra en las primeras palabras); la pelea en un bus como imagen de impacto; la familia en riesgo como dilema personal.
- **Hashtags con tendencia:** no verificados en este entorno; se usan los fijos del canal.

## Ideas y autoevaluación (§3)
Umbral 80. Se puntúan solo las obras con trama verificada; las demás se descartan por falta de fuente.

| Idea | Gancho /25 | Tendencia /20 | Novedad /20 | Personajes /15 | Patrones /10 | Comentario /10 | Total |
|---|---|---|---|---|---|---|---|
| **Nadie (Nobody, 2021)** | 21 | 14 | 19 | 13 | 8 | 8 | **83** |
| Un mal día (Bad Day, 2026) | 10 | 15 | 20 | 6 | 3 | 5 | 59 (trama sin fuente) |
| En nombre de otro (Proxies, 2026) | 8 | 15 | 20 | 5 | 3 | 4 | 55 (trama sin fuente) |
| Atrapada en las vacaciones (In a Holidaze) | 7 | 12 | 15 | 6 | 2 | 6 | 48 |
| Rio · El Grinch · Gigantes de acero | — | — | — | — | — | — | descartadas: animación infantil, ya hecha o ya reservada |

Elegida: **Nadie**, 83 puntos. Umbral superado en la primera ronda.

Nota de la tabla: las ideas sin trama verificada se puntúan con lo que sí se sabe (tendencia, novedad). Sin una fuente de trama no pueden llegar a 80, y por eso no entran.

## Autocrítica de la elegida (2 riesgos)
1. **El protagonista es pasivo al principio** y el público puede aburrirse. Se resuelve con la cifra de la frase 1 («2 ladrones, 1 pulsera rosa y un hombre que nadie respeta») y con la pelea del bus en la frase 7-8, que llega antes del segundo 20.
2. **Hay muchos personajes** (familia, matones, mafioso, guardias). Se resuelve con un reparto de 8 personas, con el mafioso como única figura del tercer acto del video, y con el validador de coherencia de `ve`.

## Ganchos (§3 b)
Ranking de `ganchos.py` (`ganchos.txt`):
1. **54 · cifra** → «2 ladrones, 1 pulsera rosa y un hombre que nadie respeta.» ← **ganador** (en el guion, la frase 1 usa «pulsera rosa» en lugar de «pulsera de gato»: el validador exige que el animal salga en escena y el motor no dibuja un gato).
2. 52 · pregunta → «¿Te quedarías callado si entran a tu casa?» (usada como cierre, reescrita como «¿Te quedarías callado si robaran tu pulsera?» para cerrar en bucle con la frase 1).
3. 52 · cifra → «Dos ladrones entran a tu casa, y tú les dejas el reloj.»
4. 46 · imagina → «Imagina que te roban en tu casa y no haces nada.»
5. 44 · cifra → «Un papá tranquilo derrota a una banda de matones en un bus.»

## Retención: los 8 puntos de los patrones (§0 b)
1. **Cifra imposible en los primeros 2 s:** sí, «2 ladrones» en la frase 1.
2. **Premisa con regla:** sí, un hombre que nadie respeta; la regla se explica en las frases 1-2.
3. **Protagonista ancla:** sí, el protagonista está en cuadro en la mayoría de las frases.
4. **Cambio de escena y palabra clave en cada frase:** sí, 19 frases con palabra clave y 10 escenas distintas.
5. **Insertos que explican:** parcial. No hay insertos (un inserto tapa caras en el encuadre actual); se cubre con 5 animaciones que explican (contrato, alarma, espejo, cámara de vigilancia y botella).
6. **Escalada sin relleno:** sí, cada frase nace de la anterior con «pero», «entonces» o «lo peor».
7. **Corte en suspenso:** sí, «Y justo cuando crees que los tuyos están a salvo, suena tu teléfono…».
8. **Pregunta final de dilema sí o no:** sí, «¿Te quedarías callado si robaran tu pulsera?».

Medidas: 19 frases, 209 palabras, 72,2 s de video. Dentro del objetivo de 195-230 palabras.

## Rigurosidad (§0, § Rigurosidad)
Fuentes: Wikipedia (en.wikipedia.org/wiki/Nobody_(2021_film)), IMDb (tt7888964, plot summary), Arcplot (arcplot.com/movies/nobody-2021), Rotten Tomatoes (rottentomatoes.com/m/nobody_2021), MoviesPoilers (moviespoilers.io/movie/nobody), Universal Pictures At Home (sinopsis), Eiga-Watch (eiga-watch.com/nobody, en japonés, para el sótano y la fábrica).

**Verificado y usado en la voz:**
- Dos ladrones entran a la casa; el protagonista no reacciona con violencia (Wikipedia, IMDb).
- La pulsera de gato de la hija desaparece; él sale a buscar a los ladrones (IMDb).
- Los encuentra y ve que robaron para pagar el tratamiento médico de su bebé (Wikipedia).
- Lo llaman cobarde en la familia: la familia lo ve como un fracaso (Wikipedia, MoviesPoilers).
- En el bus, matones borrachos molestan a una joven; él los golpea con calma (IMDb, Wikipedia).
- El jefe de los matones es pariente de un capo ruso: es hermano de Yulian Kuznetsov, el jefe de la mafia (Wikipedia).
- Los hombres del capo atacan la casa; la familia se esconde en el sótano y él enfrenta a los atacantes (Wikipedia, Eiga-Watch).
- La esposa le dice que lo extraña, en una charla tarde en la noche (Arcplot).
- El capo localiza al protagonista con una tarjeta de metro que se le cayó (Wikipedia).
- Harry lo llama para advertirle (Wikipedia): el teléfono que suena.
- Contador en la empresa de la familia de su esposa (Eiga-Watch: «会計士»).

**Descartado por no verificar o por spoiler:**
- «tú bloqueas la puerta»: no hay fuente. Se cambió a «enfrentas a los hombres solo» (Eiga-Watch).
- «la esposa te pregunta quién eres de verdad»: no coincide con la fuente. Se cambió a «que te extraña».
- «tú los esperas en la sala»: no hay fuente. Se cambió a «tú los enfrentas».
- Nombres de personajes y de la obra en la voz: no se usan.

**Spoilers omitidos:** el pasado de agente del protagonista (revelado a mitad de la película), la trampa en la fábrica, la pelea final y el destino del capo, el padre que mata a dos asesinos en el asilo, y el final de la familia.

**Nota sobre el color de la pulsera:** rosa es un dibujo del motor, no un dato de la película. Se deja anotado.

**Nota sobre la promesa de la frase 3:** «Juras que nunca más dejarás que se rían de ti.» es un recurso del guion. No es un hecho de la película. Lo confirma el estribillo de la frase 14.

## Ficha experta (§0, 🎓)
- **Película:** *Nadie* (*Nobody*), 2021, acción y comedia negra; 92 minutos según Rotten Tomatoes (1 h 32 m). Protagonista de Bob Odenkirk (no se nombra en la voz).
- **Actos:** ver `guion.json` → `firma.ficha.actos` (3 actos, con el final como uso interno).
- **Hitos seguros contados:** el robo y la pulsera, la humillación en la familia, la búsqueda de los ladrones, la pelea del bus, el jefe de los matones y su pariente, el ataque a la casa, la charla de la esposa, el teléfono que suena.
- **Hitos spoiler (fuera de la voz):** el pasado de agente, la trampa en la fábrica, la pelea final, el destino del capo.
- **Personajes:** ver `guion.json` → `firma.ficha.personajes` (todos con 10 o más palabras de firma).

## Momentos clave (§0, 🎯)
1. Los ladrones entran y el protagonista no reacciona (frases 1-2).
2. La pelea calmada en el bus (frases 7-8).
3. La familia se esconde en el sótano mientras el protagonista enfrenta solo a los atacantes (frases 10-11).

Cada momento tiene su detalle: la pulsera (objeto icónico), el bus con cartel y figurantes, y el sótano con la cámara de primer plano.

## Tratamiento (§2 a, firma.tratamiento)
- **Género:** acción y comedia negra. Tono seco y cómico al principio, bruto en la pelea, emotivo en la familia.
- **Cámara:** picado (frase 2), contrapicado (frase 3), lateral en el bus (frase 8), picado con temblor (frase 10), medio en el bar (frase 14).
- **Luz:** noche en la mayoría de las escenas, día en la oficina.
- **Gancho:** familia «giro» (lo que parece un hombre común resulta ser otra cosa).

## Ambiente y personajes (§4 a c)
Escenarios: sala (noche), calle (noche), bus_dentro (noche), sótano (noche), bar (noche), más una sala de día. Cada uno con su luz, clima y color en `firma.ambiente`. Personajes con `rasgos_en_escena` por ambiente (`firma.caracterizacion`).

**Ambiente y personajes: ok.**

Validación de ambiente, punto por punto:
1. Escenarios: ✅ los 5 de la obra con luz, clima y color.
2. Lo característico se ve: ✅ el bus con sus asientos azules y luces, el sótano con paredes de ladrillo, el bar con botellas.
3. Personajes por ambiente: ✅ cada personaje con rasgos en su lugar.
4. Hora, clima y luz: ✅ noche en la mayoría de las frases; día solo en la frase 2.
5. Paleta: ✅ azul noche, ámbar del bar, beige de la casa y rosa de la pulsera.

## Hilo (§4 b, 3)
1. Dos ladrones entran a la casa y el protagonista los deja ir [sala].
2. Eres un contador aburrido; en tu casa todos lo saben [sala].
3. Juras que nunca más dejarás que se rían de ti [sala].
4. La hija pierde la pulsera; sales a buscar a los ladrones [calle].
5. Los encuentras y ves que robaron por necesidad [calle].
6. Te vas en silencio; tu esposa cree que eres un cobarde [sala].
7. En el bus, los matones molestan a una joven [bus].
8. Los golpeas con calma hasta que el bus queda en silencio [bus].
9. El jefe de los matones es pariente de un capo ruso [bus].
10. Sus hombres atacan tu casa y tú los enfrentas [sala].
11. Tu esposa y tu hija se esconden en el sótano; tú enfrentas a los hombres solo [sótano].
12. Tu esposa te dice que te extraña [sótano].
13. Solo quieres proteger a los tuyos [sótano].
14. Vuelves a pelear, y nunca más dejarás que se rían de ti [bar].
15. El mafioso ya sabe dónde vives [bar].
16. Justo cuando crees que los tuyos están a salvo, suena tu teléfono [calle].
17. Nadie. [título]
18. ¿Te quedarías callado si robaran tu pulsera? [sala]
19. Envíasela al amigo que cree que nadie lo respeta. [calle]

## Segunda validación (§4 a b, checklist de guion-pelicula)
1. **Claridad:** ✅ se entiende quién es (un contador), qué quiere (paz para su familia) y qué le impide (el capo y su pariente).
2. **Reglas del mundo:** ✅ la regla del mundo (un hombre que nadie respeta) se explica en la frase 2 y vuelve en la pregunta final (frase 18).
3. **Pregunta abierta y escaladas:** ✅ cada 3 frases hay una escalada.
4. **Imagen literal:** ✅ cada frase se puede dibujar (ladrones, pulsera, bus, sótano).
5. **Ritmo según el género:** ✅ frases cortas en la pelea y más largas en la familia.
6. **Personaje icónico:** ✅ no hay «Imagina que eres [nombre]»; el protagonista se presenta como «Eres un contador aburrido».
7. **Contenido:** ✅ no hay menores en violencia en pantalla (la pelea es contra adultos); no se pide interacción a cambio de nada; español neutro; el tema no es sensible.
8. **Datos:** ✅ cada dato sale de una fuente anotada (sección Rigurosidad).

## Autoevaluación de cuadros (§4 b, 5 b)
Se revisó la hoja del MP4 final (un cuadro cada 2 s) y `frames/contactos.jpg`. Puntaje de 0 a 10 por cuadro (2 puntos por criterio):

| Frase | Puntaje | Nota |
|---|---|---|
| 1 · 2 ladrones | 8 | la pulsera se ve en el cuadro |
| 2 · contador | 8 | el contrato «FIRMA ✓» se lee |
| 3 · nunca más | 7 | la niña queda casi fuera de cuadro (aviso del validador; no es el protagonista) |
| 4 · la pulsera | 9 | el dije de gato y la calle se leen bien |
| 5 · por necesidad | 8 | |
| 6 · cobarde | 8 | |
| 7 · el bus | 8 | los matones y la joven se ven completos tras mover a la joven |
| 8 · pelea calmada | 8 | |
| 9 · el hermano | 8 | sin el traje de Papá Noel (quitado) |
| 10 · ataque | 8 | |
| 11 · sótano | 8 | la familia se ve completa tras separar a los personajes |
| 12 · la esposa | 8 | el espejo se ve al fondo |
| 13 · proteger | 8 | |
| 14 · sin reglas | 8 | la botella se ve en el cuadro |
| 15 · el mafioso | 8 | la cámara espía es pequeña pero visible |
| 16 · teléfono | 8 | |
| 17 · título «NADIE» | 9 | centrado, limpio, sin nadie detrás de las letras |
| 18 · ¿callado? | 8 | la pulsera en el suelo |
| 19 · ese amigo | 8 | sin texto ajeno (se quitó «BODA») |

**Promedio: 8,1.** Un cuadro quedó en 7 (frase 3): la niña queda casi fuera de cuadro. Se dejó porque lo señala el validador como aviso y no tapa al protagonista, y porque corregirlo habría cruzado las 7:30 de la publicación. Queda anotado para la próxima ejecución.

**Revisión visual: ok** (con el cuadro 3 anotado arriba).

## Revisión del MP4 final
- Se corrigió en esta ejecución: «BODA» (motor, invitación), traje de Papá Noel (motor, traje rojo), cicatrices sobre los ojos de los matones, y las frases con datos no verificados (ver Rigurosidad).
- Título final: centrado, sin nadie detrás de las letras (tomado en 64,9 s).
- Sin ojos tapados en la hoja final.

## Publicación (§4 c)
- **Título de YouTube Shorts (fórmula mantenida por el usuario, 23-12-2026):** «¿Te quedarías callado si robaran tu pulsera? | Nadie (2021)» (8 palabras en la pregunta).
- **Primera línea de TikTok** (`title.py`, 84/100): «Nadie (2021): ¿qué harías si ladrones entran a tu casa?»
- **Portada:** NADIE, tomada en 64,9 s (`portada.jpg`).
- **Descripción:** Nadie (2021): un contador tranquilo que nadie respeta derrota a una banda de matones en un bus. Reseña sin spoilers.
- **Hashtags:** #fyp #nadie #movies #recommendations #accion
- **Comentario fijado (3 versiones; se elige la de respuesta más fácil):** «¿Te quedarías callado o pelearías por los tuyos? ¿Sí o no?» + «En mi perfil hay otra de acción con una regla todavía peor.»

## Comentarios probables y respuestas (para la entrega)
- «Primera» → «¡Bienvenida! ¿Tú te quedarías callado en tu casa?»
- «¿Dónde la veo?» → «Estuvo en el top 10 de Netflix Chile en la semana del 7 al 13 de diciembre. ¿La ves en tu plataforma?»
- «¿Es para mayores?» → «Es una película de acción con peleas. ¿Qué edad le pondrías?»

## Notas de la ejecución
- La reserva quedó en el registro antes del guion (`reservar`, 05:58, Chile). La línea final quedó marcada con `estado` («video ok 2026-12-23 07:20»); el git diff lo confirma.
- La pulsera rosa es un dibujo del motor, no un dato de la película.
- Las 4:46 no tiene carpeta ni registro: no se retomó, según la instrucción.
