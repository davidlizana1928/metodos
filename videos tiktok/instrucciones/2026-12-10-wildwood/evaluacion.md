# Wildwood: El bosque salvaje (2026) · evaluación

Pedido directo del usuario (`/creador-tendencia Wildwood 2026`, 10-12-2026 18:54). La obra la eligió el usuario: no hubo lote de 10 ideas; se puntuó solo esta.

## Tendencias

- **Sin `yt-viral`:** la obra viene dada por el usuario; no se armó lista de YouTube en esta ejecución.
- **Contexto público verificado (búsqueda web):**
  - Estreno en EE. UU. el 23-10-2026; en cines de Chile desde fines de octubre (Emol, crítica del 01-11-2026: «ya está disponible, solo en cines», nota 5/5).
  - La película stop motion más larga de la historia (Smithsonian Magazine).
  - Crítica muy favorable (RogerEbert.com, Boston Globe, Pajiba, Common Sense Media).
- **Ángulo que calza con los patrones:** regla extrema del mundo («una regla: el bebé nunca sale de casa») + bosque prohibido + dilema final de sí o no.
- **Hashtags y palabras:** stop motion, Laika, «del estudio de Coraline», animación para adultos.

## Puntaje de la idea (0-100)

- 🪝 Gancho en 2 s: 19/25 (regla del mundo y rapto; cifra débil: «una regla», «un año»)
- 📈 Tendencia real: 14/20 (estreno reciente en cines, críticas altas; sin dato de viralidad propio)
- 🆕 Novedad: 20/20 (no está en el registro; primera animación stop motion del canal)
- 🦸 Personajes dibujables: 13/15 (cuervos, coyotes soldados, águila y gobernadora con rasgos propios)
- 🔁 Patrones de retención: 8/10
- 💬 Comentario o guardado: 7/10
- **Total: 81** (pasa el umbral de 80).

## Autocrítica (2 riesgos)

1. **El público (83 % hombres de 18 a 34) puede leer «animación» como cine infantil.** Se resuelve con el tono oscuro: rapto, ejército de coyotes, gobernadora desterrada y bosque al borde de la guerra.
2. **Los personajes animales parecen genéricos.** Se resuelve con 2 objetos dibujados para esta obra (la nube de cuervos que carga al bebé y el águila dorada) y coyotes con uniforme, cinturón, gorra y colmillos.

## Ganchos (yt-script, `ganchos.py`)

Ranking completo en `ranking-ganchos.txt`. Ganador (48, empate con otro de 16 palabras): «Imagina que tus padres tienen 1 regla, la rompes y unos cuervos raptan a tu hermano.»
- En el guion la cifra va en letras («una regla»): la voz Alex lee «1 regla» como «uno regla» (fonemas comprobados). El inserto y la palabra clave muestran el «1».
- Todos los ganchos dieron WEAK (36-48): `hookscore.py` premia cifras grandes y la obra no tiene una cifra imposible verificable.

## Ficha experta

- **Ficha:** Wildwood (Chile/LatAm: *Wildwood: El bosque salvaje*), 2026, película, animación stop motion de fantasía, 130-139 min.
- **Actos:** ver `guion.json` → `firma.ficha.actos` (final incluido, uso interno).
- **Hitos seguros contados:** la regla de casa (1-2), el bosque prohibido (3), la bicicleta con el carrito rojo (4), los cuervos (5-6), el compañero de lentes y el cruce (7-8), los coyotes soldados y la separación (9-12), la gobernadora en su madriguera (13-15), el vuelo en el águila (16-17).
- **Insinuado:** encontrar dónde esconden al hermano (18).
- **Spoilers omitidos:** el trato de los padres con la gobernadora, para qué quiere al bebé (el ritual por su hijo muerto), la batalla y el poder sobre las plantas, el final y quién vuelve a casa.
- **Fuentes:** Wikipedia (novela), RogerEbert.com, Boston Globe, Aleteia, Seven Days, Common Sense Media, Canberra Times, Smithsonian, Ceros/Empire, Espinof, Fiction Horizon, Emol.

## Rigurosidad

- **Verificado:** Mac tiene un año (Aleteia); los padres prohíben sacarlo de casa (Canberra Times, Aleteia, Boston Globe); a Prue le advierten no entrar al bosque (Common Sense); carrito rojo enganchado a la bicicleta (Ceros); los cuervos lo raptan en el parque (Pajiba, Film Threat); compañero con lentes (Ceros); coyotes soldados uniformados (Aleteia, Seven Days); la gobernadora desterrada manda a coyotes y cuervos y vive en una base subterránea que huele a perro mojado (Ceros/Empire); trata a Curtis como a un hijo sustituto (Deep Focus Review); Prue vuela sobre un águila gigante, la General (Inverse); guerra entre facciones del bosque (Seven Days, Koimoi); película stop motion más larga de la historia (Smithsonian).
- **Descartado:** «cientos de cuervos» (sin cifra confirmada); Curtis como «oficial» del ejército (es del libro, no confirmado en la película); el puente del tren (confirmado, pero sin lugar en el motor y sin espacio en 70 s).
- **Diseños:** colores de ropa por alusión; sin logos, nombres ni diseños exactos.

## Tratamiento

- Animación + fantasía. Tono: aventura de fantasía oscura, épica y tierna.
- Planos generales y aéreos para la escala del bosque; contrapicados para los cuervos y los coyotes; 4 temblores; casi todo de día o tarde, con la madriguera en penumbra violeta.
- Música en ánimo acción.

## Ambiente

- **Bosque:** sol otoñal entre troncos gigantes, neblina baja, verde musgo y ocre.
- **Madriguera (sótano):** penumbra de ampolleta, humedad, café terroso y violeta de la magia.
- **Calle de Portland:** día fresco de otoño, casas de madera, rojo del carrito.
- **Parque (prado):** sol de tarde que se oscurece con los cuervos.
- **Validación de ambiente:** los 5 puntos ✅ (cada lugar con luz, clima y color en `firma.ambiente`; los personajes cambian según el lugar en `firma.caracterizacion`; hora y luz calzan con la voz; paleta verde, ocre, rojo y negro).
- **ambiente y personajes: ok**

## Retención (8 puntos de los patrones)

1. Cifra en 2 s: «una regla» / «1 REGLA» en pantalla (débil, ver riesgo).
2. Regla del mundo: el bebé nunca sale de casa y nadie entra al bosque (frases 1-3).
3. Protagonista ancla: la hermana, igual en todo el video.
4. Cambio de escena y clave en cada frase; kickers IMAGINA QUE…, EL DETONANTE, AL OTRO LADO, EL PROBLEMA, LO PEOR, EN EL AIRE, SI FUERAS TÚ.
5. Insertos: dato 1 regla, expediente NUNCA SALIR, mapa Parque>Bosque, expediente DESTERRADA, titular de la guerra.
6. Escalada: rapto → bosque → coyotes → sola → gobernadora → guerra.
7. Corte en suspenso: «por fin sabes dónde esconden a tu hermano…».
8. Pregunta final de sí o no: «¿entrarías al bosque prohibido para salvar a tu hermano?».

## Segunda validación (guía: guion-pelicula)

1. Claridad ✅ (soy la hermana, quiero a mi hermano, me lo impiden los coyotes y la gobernadora, decido entrar).
2. Reglas del mundo antes de usarse ✅; la regla de casa vuelve en la pregunta final («salvar a tu hermano»).
3. Pregunta abierta y escalada cada 10-15 s ✅.
4. Imagen literal por frase ✅.
5. Ritmo de aventura: frases de 9 a 16 palabras ✅.
6. Sin «Imagina que eres [nombre]» ✅.
7. Contenido ✅: el bebé es raptado, nunca ligado a muerte ni violencia en la voz; sin pedir interacción; español neutro.
8. Datos con fuente ✅.

## Revisión visual (contactos.jpg)

- Corregido en las pasadas: la hermana parecía niño (pelo largo castaño oscuro); el águila era una persona dorada (se dibujó un águila de verdad, objeto `aguila`); los coyotes no se veían al «rodear» (frase 10); el expediente tapaba la cara de la gobernadora (frase 14); los subtítulos sobre la cara en la frase 20.
- Prueba de reconocimiento: la nube de cuervos que carga al bebé, la bicicleta con el carrito rojo y los coyotes con uniforme.
- **revisión visual: ok**

## Autoevaluación de cuadros (0-10)

- f01 gancho: 9 (cuervos, bebé, bicicleta y «1 REGLA»)
- f05 cuervos en el parque: 9
- f06 se lo llevan (mapa): 8
- f10 coyotes soldados: 8 (orejas tapan parte del kicker)
- f13 la desterrada: 9
- f16 el águila: 8 (la montura se lee, el águila queda baja)
- f18 Y justo cuando…: 8
- f19 título: 9
- f20 pregunta final: 9
- **Promedio: 8,6**

## Publicación

- **Primera línea (yt-package, 66/100):** Tu hermano de un año desaparece entre cuervos. ¿Entrarías al bosque prohibido?
- **Portada:** WILDWOOD
- **Búsquedas (yt-seo):** «Wildwood película de qué trata», «película animada stop motion 2026», «película del estudio de Coraline».
- **Descripción:** ver la entrega en el chat.
- **Hashtags:** #WildwoodElBosqueSalvaje #reseñadepeliculas #peliculasrecomendadas #animacion #stopmotion
- **Comentario fijado:** ¿Entrarías al bosque por tu hermano? ¿Sí o no?
