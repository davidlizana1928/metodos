# Evaluación: Las ovejas detectives (2026)

Prueba de la skill actualizada (pedido del usuario, 2026-12-10): una sola película, elegida por el usuario. Reserva en `peliculas-usadas.txt` antes del guion (commit 457b694).

## Ideas y puntajes

- **Las ovejas detectives (2026): «tu pastor aparece muerto y solo el rebaño sospecha» →** gancho 17, tendencia 15, novedad 20, personajes 14, patrones 7, comentario 9. **Total: 82.**
- Elegida por el usuario: no se generaron otras 10 ideas.
- Punto débil: no hay cifra imposible verificable (las fuentes hablan de «una fortuna» o «millones», sin cifra exacta). Se reemplaza por la regla del mundo: entiendes a los humanos, pero ellos no te entienden.

## Autocrítica

- **Riesgo 1: el motor no tenía ovejas ni campiña inglesa.** Se dibujaron antes del guion: personaje `oveja` (lana, cara, orejas, cuernos de carnero), lugares `prado` y `aldea`, y los objetos `libro`, `mancha`, `huellas` y `lupa`.
- **Riesgo 2: la cara de la oveja queda más baja que la de un humano.** Caía sobre los subtítulos en los planos generales. La cámara general ahora baja 200 px cuando el protagonista es una oveja.

## Tendencias

- Sin `viral.py` en esta prueba (película fijada por el usuario).
- Ángulo: premisa con regla del mundo (los humanos no te entienden) y dilema final de sí o no.

## Retención (8 puntos)

1. Cifra en el gancho: ❌ no hay cifra verificable (ver punto débil). El gancho abre con la imagen fuerte: «tu pastor aparece muerto en el prado».
2. Regla del mundo: el rebaño aprendió a pensar como detective con las novelas (frases 2 y 3) y los humanos no lo entienden (frase 11).
3. Protagonista ancla: la oveja de cara negra está en 16 de 18 frases.
4. Cambio de escena y palabra clave en cada frase; kickers IMAGINA QUE…, EL DETONANTE, EL PROBLEMA, LO PEOR, Y JUSTO CUANDO, SI FUERAS TÚ.
5. Insertos que explican: titular «Fue el corazón», expediente «Caso cerrado», mapa Prado>Pueblo, expediente del testamento y lista de sospechosos.
6. Escalada: muerte → caso cerrado → investigación → testamento → fortuna → motivos → hija que vuelve.
7. Corte en suspenso: «una pista lo cambia todo…».
8. Pregunta final como dilema: «¿resolverías un crimen sin poder decir una palabra?».

## Ficha experta

- Actos: 3 (el tercero solo para uso interno).
- Hitos seguros contados: 7 (novelas cada noche, pastor tendido con mancha verde, infarto y caso cerrado, investigación del rebaño, testamento y fortuna, carnicero y vecino que querían las tierras, la hija que vuelve).
- Insinuado: 1 (la pista que cambia al sospechoso, solo en «Y justo cuando…»).
- Spoilers omitidos: 6 (quién es el periodista y que es el asesino, el origen de la mancha, la detención de la hija, el negocio de carne de oveja, la muerte de una oveja y el final).
- Palabras de spoiler vigiladas: periodista, disfrazado, tinte, carne de oveja, medicina azul. Ninguna aparece en el guion.

## Momentos clave

- **Seguro:** el pastor sin vida con la mancha verde y el policía que lo da por infarto (frases 4 a 7).
- **Seguro:** el rebaño investiga por su cuenta y nadie lo entiende (frases 8 a 11).
- **Seguro:** el testamento, la fortuna y los sospechosos con motivo (frases 12 a 15).
- **Spoiler:** todo el tercer acto.
- **Tema:** la verdad y la lealtad cuando nadie escucha a quien la sabe. Vuelve en la pregunta final.

## Tratamiento

- Género: comedia + misterio (suspenso). La tarjeta del título dice «2026 · PELÍCULA · COMEDIA».
- Tono: acogedor, luminoso y con humor tierno.
- Cámara: planos medios, laterales y picados luminosos; acercamiento con temblor solo en el «Caso cerrado» y en la pista final.
- Música: ánimo misterio.

## Ambiente

- **Prado:** sol suave de mañana, nubes blancas y cielo estrellado en las lecturas nocturnas. Verde vivo con flores, muro de piedra seca, cerco de madera y la casita del pastor.
- **Aldea:** sol cálido de tarde sobre piedra color miel. Techos de paja, flores en las ventanas, puertas de colores, campanario y calle empedrada.

## Validación de ambiente

1. ✅ Prado y aldea tienen luz, clima y color en `firma.ambiente`; cada uno se ve en varias frases.
2. ✅ En la hoja se distinguen de un fondo genérico: muro de piedra seca y colinas en el prado; techos de paja, empedrado y campanario en la aldea.
3. ✅ Los personajes de la firma tienen `rasgos_en_escena`: la oveja protagonista, la oveja que nunca olvida y el pastor (de noche sentado leyendo, de día tendido en el pasto).
4. ✅ Hora y clima coherentes: las lecturas de noche, el hallazgo de mañana, la aldea de día y de tarde.
5. ✅ Paleta verde vivo, blanco de lana, piedra miel y azul de cielo.

ambiente y personajes: ok

## Rigurosidad (fuentes)

- Filmaffinity y La Tercera: ficha, estreno en Chile (mayo de 2026) y premisa.
- Common Sense Media, Scroll.in y Creators: tono familiar y trama sin spoilers.
- Highonfilms, The Cinemaholic, Auralcrave y JustWatch (finales explicados): tercer acto y final, solo para uso interno.
- **Descartado:** la cifra de la herencia (las fuentes dicen «una fortuna» o «millones» sin cifra exacta), el número de ovejas del rebaño y la plataforma en Chile (no confirmada a la fecha).

## Segunda validación (guion-pelicula §2 y §3)

1. ✅ Claridad: soy una oveja, quiero saber quién mató a mi pastor, nadie me entiende y debo decidir si resuelvo el crimen.
2. ✅ Reglas del mundo antes de usarse: las novelas de detectives (frases 2 y 3); vuelven en la investigación.
3. ✅ Pregunta abierta y escalada cada 10 a 15 s.
4. ✅ Imagen literal en cada frase (libro, mancha, titular, huellas, testamento, dinero, maleta).
5. ✅ Ritmo de comedia de misterio: frases cortas y ligeras.
6. ✅ Ningún nombre de personaje en la voz ni en pantalla.
7. ✅ Contenido: sin menores ligados a violencia; español neutro; no se pide interacción a cambio de nada.
8. ✅ Datos con fuente; la cifra de la herencia no entra.

## Revisión visual

- Hoja `frames/contactos.jpg`: 19 cuadros ok, 1 aviso (el policía sale de cuadro en la frase 7, a propósito: se va).
- Luz media 142 y saturación 25 (mínimos 78 y 16).
- La voz manda: cada frase tiene su campo `ve` validado. Novelas → libro en manos del pastor; mancha verde → charco que aparece y late; huellas → aparecen una tras otra; pueblo → aldea; testamento → expediente; fortuna → billetes que aparecen; tierras → prado con cultivo; vuelve → la hija entra con su maleta.
- Secuencias de 6 instantes revisadas (frases 3, 5 y 10): la lupa aparece y barre, la mancha aparece y late, las huellas se marcan y la ruta del mapa se dibuja.
- Prueba de reconocimiento: rebaño de ovejas que investiga, pastor de barba y sombrero con un libro bajo las estrellas, mancha verde en el pasto.

revisión visual: ok

## Autoevaluación de cuadros

- Frase 1, gancho: 8. La oveja llega al pastor tendido en el prado.
- Frase 4, detonante: 8. La oveja corre hacia el pastor tendido.
- Frase 5, mancha verde: 9. El pastor y el charco verde que late.
- Frase 6, «Fue el corazón»: 8. El policía llega, con el titular.
- Frase 10, investigación: 9. Huellas, mapa Prado>Pueblo y la aldea.
- Frase 12, testamento: 8. La abogada queda medio cortada a la izquierda.
- Frase 17, «Y justo cuando…»: 8. Noche, huellas y temblor.
- Frase 18, título: 9. «2026 · PELÍCULA · COMEDIA».
- Frase 19, pregunta final: 8.
- **Promedio: 8,3.**

## Publicación

- **Primera línea (yt-package, 66/100):** «Si fueras una oveja, ¿resolverías la muerte de tu pastor? ¿Qué harías?»
- Ranking: 66 (la elegida); 62 para «Tu pastor aparece muerto en el prado…», «Las ovejas detectives (2026) | …» y «La policía dijo infarto. Las ovejas dicen asesinato.»; 44 para el resto.
- **Portada:** «LAS OVEJAS DETECTIVES».
- **Búsquedas (yt-seo):** «película de ovejas detectives», «comedia de misterio 2026», «película familiar de misterio».
- **Hashtags (5):** #LasOvejasDetectives #reseñadepeliculas #peliculasrecomendadas #comedia #misterio. La plataforma en Chile no está confirmada.
- **Comentario fijado:** «¿Le creerías a una oveja? ¿Sí o no?»
