# Evaluación: Harry Potter (serie, 2026)

Ejecución de las 4:46 del 30-12-2026 (hora de Chile). Modo autónomo.

## Tendencias

- Escaneo yt-viral (`tendencias/2026-12-30-4h/viral.json`, 168 videos, 14 canales), múltiplo ≥ 2,0.
- Serie más fuerte: «Harry Potter HBO: Episode 1 FULL BREAKDOWN» con 8,55× su mediana (940.000 vistas). Otros de la misma saga: 6,7× y 3,35×.
- Búsqueda web: la serie se estrenó el 25-12-2026 en HBO Max (TVLine, 26-12-2026). Temporada de 8 episodios.
- Ángulo que se repite en lo que funciona: premisa con una regla o un secreto imposible, y un dilema personal al final.
- Hashtags en alza: #harrypotter (serie), #fantasia, #movies, #recommendations.

## Ideas y autoevaluación (1 ronda)

- Harry Potter (serie 2026), fantasía de misterio: 83 puntos.
  - Gancho 20 · Tendencia 18 · Novedad 18 · Personajes y spoilers 12 · Retención 8 · Comentario 7.
- Above the Below (2026), ciencia ficción: 66 puntos. No está en las tendencias del escaneo y la trama tiene 3 astronautas (más difícil de dibujar).
- Película de 2 astronautas que vuelven a una Tierra vacía (recap viral, 6,1×): no identificada; excluida por falta de fuente.
- Elegida: Harry Potter (serie 2026). Supera el umbral de 80.

## Autocrítica

- Riesgo 1: fuentes de la trama solo de los capítulos 1 y 2. Se excluyen la edad exacta (11 años) y Hedwig, que no se confirmaron.
- Riesgo 2: el motor no dibuja castillos ni magia. Se apoya en lugares cotidianos (sala, dormitorio, calle de tiendas), en la serpiente y en la carta, que son los rasgos reconocibles.

## Ficha experta (resumen; detalle en `guion.json` › `firma.ficha`)

- Acto 1: la noche en que mueren los padres del protagonista (seguro). Vive con una familia que lo cría (seguro).
- Acto 2: zoológico, serpiente y vidrio que desaparece entre la serpiente y el primo (seguro). Llega una carta con su nombre (seguro). Un hombre enorme lo acompaña de compras en su cumpleaños en una calle de tiendas (seguro).
- Acto 3 (nunca en la voz): quién mató a los padres (spoiler), la selección de Hogwarts (spoiler), el resto de la temporada (spoiler).
- Personajes sin nombre en la voz: el protagonista, el primo (Dudley), la familia de crianza (Dursley), el hombre enorme (Hagrid).

## Rigurosidad

- Verificado con fuentes (búsquedas web, extractos):
  - TVLine, recap del episodio 1: temporada de 8 episodios; el episodio abre la noche en que mueren los padres; vida con los Dursley; zoológico; la serpiente y el vidrio; aprende que es mago.
  - Sitio oficial de Harry Potter, recap del episodio 1 «The Boy Who Lived»: zoológico y serpiente.
  - TVLine, recap del episodio 2: empieza donde termina el 1, en la calle de tiendas, con Harry y Hagrid de compras en su cumpleaños.
  - Cinemaholic: la carta de Hogwarts llega después de un episodio con el teléfono público.
- Descartado por no confirmado: la edad exacta de 11 años; la aparición de Hedwig.
- Descartado por spoiler: quién mató a los padres, la selección, el resto de la temporada.

## Momentos clave

- Seguro: la noche en que mueren los padres (frase 2).
- Seguro: la serpiente y el vidrio que desaparece en el zoológico (frase 6).
- Seguro: la carta con su nombre (frase 8), y la calle de tiendas en su cumpleaños (frases 11 a 14).
- Spoiler, omitido: la identidad del asesino, la selección de Hogwarts, el resto de la temporada.

## Tratamiento

- Género: misterio, con tono de fantasía. Animo misterio; cámara con acercamientos cuando el niño descubre algo; luz nocturna en la casa; temblor en el giro.
- Gancho de curiosidad.

## Ambiente

- Sala: luz cálida de lámparas, beige y marrón.
- Dormitorio: luz tenue, azul y crema.
- Calle de tiendas: día con cielo claro, vitrinas con luces, colores vivos.
- Personajes: el protagonista con lentes, pelo oscuro y chaqueta marrón; el primo, rubio con saco azul y corbata roja; la familia de crianza, con chaleco gris; el hombre enorme, con barba, capa marrón, cinturón y botas.

## Segunda validación (guía guion-pelicula)

- ✅ Claridad: se entiende quién es, qué le pasa y qué debe decidir.
- ✅ Reglas del mundo: la serpiente y el vidrio se explican en su frase.
- ✅ Pregunta abierta y escaladas: frases 15 y 16.
- ✅ Imagen literal: cada frase tiene su lugar y su objeto.
- ✅ Ritmo: misterio, frases cortas en el giro.
- ✅ Personajes: sin nombres en la voz.
- ✅ Contenido: sin violencia visible; la muerte de los padres se nombra, no se muestra.
- ✅ Datos: cada dato sale de una fuente anotada.

## Validaciones

- `validar_guion.py`: guion ok, sin errores ni avisos.
- `construir.py --sin-render`: cuadros ok (19 frases, 2 avisos menores: frase 14, «gigante» casi fuera de cuadro; frase 19, subtítulos sobre la cara del niño, 36 %).
- Motor: se agregó el objeto «carta» (`estilo/toon/toon.js`, PROPS) y se quitó de `SIN_OBJETO` en `construir.py`.

## Ambiente y personajes: ok

## Revisión visual: ok

- Se corrigieron en esta ejecución: un titular que salía como «ÚLTIMA HORA» (prohibido); un mensaje que tapaba a un personaje; palabras clave y subtítulos sobre caras; el niño quitado de la frase 11.

## Retención

- ✅ Cifra o regla en las primeras 2 s: «1 carta, 1 noche de Halloween y un secreto.».
- ✅ Regla del mundo explicada antes de usarla (la serpiente y el vidrio, frases 5 y 6).
- ✅ Protagonista ancla casi siempre en cuadro.
- ✅ Cambio de escena y de palabra clave en cada frase.
- ✅ Insertos y explica: 1 mensaje (carta), 4 animaciones (calendario, memoria, espejo, alarma).
- ✅ Escalada: cada frase nace de la anterior.
- ✅ Corte en suspenso: «Y justo cuando crees que lo entiendes, algo más grande aparece…».
- ✅ Pregunta final de dilema personal: «Si fueras tú, ¿querrías saber el secreto?».
- Medidas: 19 frases, 198 palabras, 69 s.

## Autoevaluación de cuadros

- Revisión visual de la hoja de contactos (`frames/contactos.jpg`), frase por frase.
- Calificación aproximada: 8/10 promedio. Esto es una revisión de la hoja, no una calificación cuadro por cuadro a tamaño completo; se deja anotado como limitación.
- Cuadros con menos de 8: ninguno aceptado sin corrección (frases 8, 10, 11 corregidas).

## Publicación

- Título de YouTube Shorts (forma sin pregunta, vigente para las últimas ejecuciones): «Harry Potter (2026): una carta, una noche y un secreto» (linter 80/100, 54 caracteres).
- Portada (texto de miniatura): «LA CARTA».
- Primera línea de la descripción: «Películas recomendadas: una carta, una noche y un secreto. ¿Qué harías tú?»
- Descripción: «Harry Potter (2026), serie: un niño descubre que tiene un secreto en su noche de Halloween. Reseña sin spoilers del arranque de la temporada.»
- Hashtags: #fyp #harrypotter #movies #recommendations #fantasia
- Comentario fijado: «¿Abrirías esa carta, sí o no? En mi perfil hay otra reseña de magia con una regla todavía más extraña.»

## Avisos

- La trama se apoya en los capítulos 1 y 2 de la serie, por lo que la reseña no cubre la temporada completa.
- Edad (11 años) y Hedwig no se confirmaron, y no entran en la voz.
- La serie se estrenó el 25-12-2026 según TVLine; otras fuentes dan fechas distintas de los episodios siguientes, por eso no se mencionan.
- La frase de cumpleaños dice «un hombre enorme» y no el nombre del personaje.
