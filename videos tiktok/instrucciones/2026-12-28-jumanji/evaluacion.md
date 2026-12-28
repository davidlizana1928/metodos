# Evaluación: Jumanji (1995) · ejecución 5:46 del 28-12-2026

## Tendencias (yt-viral y otras redes)
- Escaneos: `tendencias/2026-12-28-3h`, `-4h` y `-5h` (`viral.json`).
- Señal más fuerte: resúmenes de **Jumanji** en YouTube.
  - «JUMANJI: OPEN WORLD (2026) RESUMEN EN MINUTOS»: 7,17x su mediana (129.000 vistas contra 18.000).
  - «Jumanji recap»: 7,64x (escaneo de 3h). «JUMANJI: OPEN WORLD (2026) RECAP IN MINUTES»: 7,31x (escaneo de 4h).
- Otros picos de 5h: Shooter (25,56x, ya reseñada), Cliff Booth (13,54x) y el recap de Ghost Soldier (11,38x).
- Ángulo que se repite en lo que funciona: película con regla extrema y cifra fuerte (26 años), que es el patrón del canal.
- No se encontró dato de TikTok directo (la red del entorno bloquea TikTok y Reddit). Se usa la búsqueda web de forma puntual.

## Ideas (puntaje estimado, rúbrica de 0 a 100)
- Jumanji (1995): ~84 (gancho 23, tendencia 15, novedad 18, personajes 13, patrones 9, comentario 8).
- Jumanji: Open World (2026): ~76. Película nueva, muchos personajes, final con spoilers pesados.
- Avengers: Doomsday: ~70. Pocas fuentes verificables de la trama.
- Superman: ~63.
- Elegida: **Jumanji (1995)**, con 84 de 100. Los puntajes son estimaciones de criterio, no datos medidos.

## Autocrítica (2 riesgos y cómo se resuelven)
- **Explicar la regla del juego en 60 s.** Se dice en la frase 1 (el juego atrapa 26 años y solo sales si lo terminas) y la frase 8 la muestra en acción: el dado y la ficha.
- **Dibujar selva y animales sin tenerlos en el motor.** Se agregó el lugar `selva` y los objetos `tablero_juego`, `dado_cae`, `ficha_avanza`, `mono_selva`, `mosquitos`, `rinoceronte` y `enredadera_crece` en `toon.js` y `construir.py`. Son dibujos sencillos; el rinoceronte y los monos quedan simplificados (ver autoevaluación).

## Ficha experta
- **Acto 1:** en 1969, Alan, de 12 años, encuentra el juego de mesa. Al jugar con su amiga Sarah desaparece dentro de la selva del juego.
- **Acto 2:** 26 años después, Judy y Peter se mudan a la casa de la familia, encuentran el juego y lo reanudan. El adulto Alan aparece. Los monos, los mosquitos, los rinocerontes y la tormenta invaden la casa. Buscan a Sarah.
- **Acto 3 (solo uso interno, no se cuenta en la voz):** Alan llega a la última casilla, enfrenta al cazador Van Pelt y grita la palabra del juego. Todo lo que salió vuelve al tablero. Alan y Sarah regresan a 1969 como niños con sus recuerdos y tiran el juego al río. Más tarde el juego aparece en una playa.
- **Hitos seguros contados:** juego enterrado en 1969; desaparición; hermanos que hallan el tablero; monos y mosquitos; regreso del adulto; cazador; hay que encontrar a la amiga; rinocerontes; tormenta; reencuentro con Sarah.
- **Hito insinuado:** el último lanzamiento del dado (frase 14, sin revelar el resultado).
- **Spoilers omitidos:** cómo gana el adulto; la palabra final; el regreso a 1969 con recuerdos; el reencuentro de la Navidad de 1995.
- **Fuentes:**
  - Wikipedia, *Jumanji (film)*.
  - Roger Ebert, reseña del 15-12-1995.
  - Sony Pictures (1995).
  - TCM.
  - The Review Geek (30-12-2023).
  - Spoiler Town (01-08-2025).
  - OrderToWatch (17-10-2026).
  - GTLF (22-12-2026), que cita la escena del final.

## Rigurosidad
- Verificado con fuente: 1869 y 1969; el juego enterrado en una obra; la búsqueda de 26 años; los hermanos Judy y Peter; la búsqueda de Sarah; los monos, mosquitos y rinocerontes; el cazador Van Pelt; el monzón (la voz dice «tormenta», término genérico que incluye el monzón); el final por varias fuentes.
- Descartado por dudoso: no se usa ninguna cifra que solo aparece en una fuente.
- No se usan nombres de actores ni de directores en la voz ni en pantalla. Los nombres de personajes solo van en la descripción y en la ficha.
- Sin afiches, escenas filmadas, logos ni música de la película; todo lo dibuja el motor.

## Momentos clave
- **Seguros:**
  - el juego enterrado en la obra y la desaparición de Alan;
  - la casa de la familia, con los monos que salen del tablero;
  - la estampida de rinocerontes y la tormenta que invade la sala.
- **Spoilers:** el final, la palabra del juego y el regreso a 1969.
- **Tema:** terminar lo que uno empieza, aunque dé miedo. Va en la pregunta final.

## Tratamiento
- Género: aventura y fantasía, con acción de selva dentro de una casa.
- Cámara: planos generales de la selva; primer plano en los momentos de tensión; temblor en la estampida.
- Luz: sala cálida de día; selva verde o azul de noche; calle con farol.
- Música: acción (`accion`). La regla de música permite `accion`, `emocion`, `misterio` y `suspenso`.

## Ambiente
- **Selva:** luz verde de día, azul de noche, humedad.
- **Sala:** luz cálida de día, ámbar y madera.
- **Calle:** luz de farol de noche, azul y gris.
- Personajes con rasgos por ambiente, definidos en `firma.caracterizacion`.
- Ambiente y personajes validados: ok.

## Segunda validación (guía `guion-pelicula`)
- ✅ Claridad: se entiende quién es el protagonista, qué quiere y qué lo impide.
- ✅ Reglas del mundo: el juego se explica en la frase 1 y vuelve en la 8.
- ✅ Pregunta abierta y escaladas: cada frase deja algo pendiente.
- ✅ Imagen literal: cada frase se dibuja (tablero, monos, rinoceronte, tormenta).
- ✅ Ritmo: acción con frases cortas.
- ✅ Personaje icónico: se describe en diez palabras o menos en la voz.
- ✅ Contenido: sin violencia explícita en pantalla (el cazador apunta, no dispara); sin temas sensibles que requieran línea de ayuda.
- ✅ Datos: cada dato sale de una fuente anotada.

## Validaciones
- `validar_guion.py`: **guion ok**, con 2 avisos menores (repetición de «juego» y de «jugar»).
- `construir.py --sin-render`: cuadros ok, 17 frases, 1 aviso (el subtítulo de la frase 17 tapa parte de la cara de Judy).
- Render: ver el log final en `jum_render.log`.

## Retención (8 puntos de los patrones)
1. Cifra imposible en los primeros 2 s: **26 años** (frase 1 y el inserto).
2. Regla del mundo explicada en las primeras 9 frases: el juego atrapa y hay que terminarlo.
3. Protagonista ancla: Alan, en cuadro en casi todas las frases.
4. Cambio de escena y de palabra clave en cada frase, con kickers por tramo.
5. Insertos que explican: 26 años, 1969 y DOS DÉCADAS, más tres animaciones que explican (ficha, dado, enredadera).
6. Escalada sin relleno: cada frase nace de la anterior («Pero», «Entonces», «Lo peor»).
7. Corte en suspenso: «Y justo cuando crees que ya lo sabes todo… la última tirada cambia el destino…».
8. Pregunta final de dilema personal: «¿Te atreverías a jugar un juego así?».

## Autoevaluación de cuadros (0 a 10; 2 puntos por criterio)
- F01 gancho: 8. El tablero queda cortado a la derecha, pero la cifra y el protagonista se leen.
- F04 la casa: 8.
- F05 los monos: **7**. Los monos son pequeños y casi no se ven. Se deja como defecto conocido.
- F06 lo peor: 8.
- F07 la caza: 8.
- F08 el dado: **7**. El dado y la ficha son pequeños y quedan cerca del borde. Se deja como defecto conocido.
- F10 el rinoceronte: 8. Se ve con cuerpo, patas y cuerno, pero el dibujo es sencillo.
- F11 la tormenta: 8.
- F13 coraje: 8. Van Pelt queda en el borde derecho.
- F14 el giro: 8. Van Pelt queda cortado a la derecha.
- F15 título: 8. Dos personajes a los lados (±1,1), centrados.
- F16 pregunta: 8.
- F17 envíasela: 8. El subtítulo tapa parte de la cara de Judy (35 %).
- Promedio de los 13 cuadros revisados: **7,8**.

## Revisión visual
- Título y palabras clave: se leen.
- Lugar, personajes y objeto coinciden con la frase: sí, salvo el monos de la frase 5 y el dado de la frase 8.
- Tratamiento de aventura: se distingue de los videos de terror y suspenso.
- Ojos tapados: ninguno (tras corregir los solapamientos de las frases 3, 4, 7, 8, 9, 10, 11, 14 y 17).
- Revisión visual: ok con los defectos anotados arriba.

## Publicación
- **Primera línea (título para YouTube Shorts y TikTok):** «Jumanji (1995) | Un juego de mesa que atrapa 26 años».
- **Portada:** «¿TERMINARÍAS?». Centrada y limpia.
- **Formato del título de Shorts:** la prueba de pregunta venció el 22-12-2026 y el usuario no ha decidido si sigue. Se usa la forma sin pregunta, igual que en el video de Predestination entregado a las 4:46.
- **Descripción (las dos primeras líneas incluyen «películas recomendadas»):**
  - «Si buscas películas recomendadas de aventura, esta es una de las clásicas.»
  - «Jumanji (1995): un juego de mesa atrapa a Alan en 1969 y lo deja 26 años en la selva. Reseña sin spoilers.»
- **Hashtags:** #fyp #jumanji #movies #recommendations #aventura
- **Comentario fijado:**
  - «¿Terminarías un juego que te atrapa 26 años? Sí o no 👇»
  - «En mi perfil está Predestination, otra reseña con una regla del tiempo que no perdona.»
- **Búsquedas que este video debería ganar:** películas de aventura con juegos, Jumanji 1995 y «películas recomendadas».

## Avisos
- Los monos (frase 5) y el dado (frase 8) quedan pequeños: defecto conocido.
- El rinoceronte es un dibujo sencillo del motor: una mejora posible para una próxima versión.
- Motor: se agregaron `selva` y siete objetos nuevos en `toon.js` y `construir.py`. Son cambios de la skill `creador-tendencias`, que por el CLAUDE.md deben ir a `main` por pull request. Por ahora solo están en la rama de trabajo, sin PR.
- Frases 13 y 14: Van Pelt queda en el borde del cuadro.
- Shorts: la forma de título con pregunta venció; el usuario debe decidir.
