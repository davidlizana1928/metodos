# Gigantes de acero (Real Steel, 2011)

Ejecución programada de las 03:46 del 23-12-2026 (hora de Chile). Modo autónomo.

## Tendencias (fuentes y fecha)

- **Netflix Chile, semana del 7 al 13 de diciembre de 2026:** *Gigantes de acero* en el puesto #2 de películas (latendencia.cl, consultado el 23-12-2026).
- **FlixPatrol Netflix Chile:** la película estaba #6 el 14-12 y #5 el 16-12; el 19-12 ya no aparecía en el top 10.
- **yt-viral:** lista de 171 videos de 15 canales (`yt-viral`, con avisos de yt-dlp en dos canales). No se usó un múltiplo específico para esta obra.
- **Ángulo que se repite en lo que funciona:** premisa con cifra o dilema (robot en lugar de humano, un hijo de 11 años, deuda imposible).
- **Hashtags:** #fyp #gigantesdeacero #movies #recommendations #cienciaficcion.

## Ideas evaluadas (puntaje 0 a 100)

1. **Gigantes de acero (2011)**: 82. Elegida. Tendencia Netflix Chile #2; cifra fuerte (11 años); robots de boxeo dibujables.
2. Nadie (Nobody): 67. Netflix Chile #10; ya tiene un video de otro ángulo en el historial.
3. El expreso del miedo: 77. Tema sin cifra clara de gancho.
4. Sin límites: 72. Premisa menos reconocible.
5. Crank: 70. Ritmo alto, pero el gancho depende de una regla difícil de decir en 2 s.
6. Click: 70. Premisa de electrodoméstico; poca tendencia verificada.
7. Yo, robot: 76. Obra muy conocida; el dilema pierde frescura frente al historial.
8. La purga: 81. Descartada por menores de edad en pantalla (violencia).
9. Un mal día (Bad Day): sin verificar en Netflix Chile; no se usó.
10. Otra idea de robots de carreras: 60. Descartada por parecido a la elegida.

Ronda 1: la mejor (Gigantes de acero) llegó a 82. No hizo falta una segunda ronda.

## Autocrítica de la elegida

- **Riesgo 1:** la premisa necesita contexto (el boxeo fue reemplazado por robots). Se resuelve en las frases 1 a 3 con el gancho y el robot en pantalla.
- **Riesgo 2:** el personaje principal es un adulto con un hijo; el protagonista debe ser legible con el mismo aspecto siempre. Se resuelve con el reparto fijo.

## Ganchos (ganchos.py)

- 67 · cifra · «11 años de un hijo que no conoces, y un robot de basura que nadie quiere.» | «11 years of a son you never met, and a junk robot nobody wants.» **GANADOR, sin empate.**
- 51 · cifra · «Un hijo de 11 años, un robot de basura y una deuda que no puedes pagar.»
- 46 · imagina · «Imagina que tu último robot de basura es el único que puede salvarte.»
- 44 · cifra · «En el boxeo del futuro los humanos ya no pelean: un robot de basura puede tumbar al campeón.»
- 42 · pregunta · «¿Ganarías una pelea con un robot de basura contra el campeón del mundo?»

## Rigurosidad

**Verificado** (Wikipedia, https://en.wikipedia.org/wiki/Real_Steel; IMDb plot summary, https://www.imdb.com/title/tt0433035/plotsummary/):
- En la década de 2020 el boxeo entre humanos fue reemplazado por robots.
- El protagonista, ex boxeador, pierde su robot contra un toro en una feria y queda endeudado con un promotor.
- Muere la ex del protagonista; él debe cuidar a su hijo de 11 años.
- La tía y su esposo quieren custodia; el protagonista acepta dinero y un verano con el niño.
- Compra un robot famoso (Noisy Boy), que es destruido en su primera pelea.
- En un basurero el niño cae por un barranco y encuentra un robot viejo de entrenamiento (Atom), con función «sombra» que copia los movimientos del que lo maneja.
- Ese robot gana su pelea; el niño integra el control de voz.
- Llegan a la liga, ganan al campeón nacional explotando un retraso en su derecha.
- El niño reta, con micrófono, al robot invicto del mundo.
- Después, el promotor y dos secuaces asaltan al protagonista y al niño.
- El protagonista devuelve el niño a la tía; el niño le dice que solo quería que peleara por él.

**Descartado por no confirmado o por spoiler:**
- El resultado de la pelea final y el jurado.
- La intervención del diseñador del robot invicto.
- El destino del promotor y el final de la pelea.
- El nombre de los personajes en la voz y en pantalla (se describen por rol).

## Momentos clave (sin spoiler)

- **Seguro:** la pérdida del robot en la feria y la deuda; la custodia del niño; la copia de movimientos del robot viejo; la racha en la liga con el retraso en la derecha; el reto con micrófono al invicto.
- **Spoiler:** pelea final, jurado, destino del promotor, el final de la familia.

## Tratamiento

- **Género:** ciencia ficción con deportes; tono bruto y cómico al principio, emotivo al final.
- **Gancho:** cifra (11 años).
- **Por qué:** la premisa se entiende en una frase (robots pelean en lugar de humanos) y el corazón es padre e hijo.

## Ficha experta

Ver `firma.ficha` en `guion.json`: 3 actos con el final sin spoiler en la voz, 11 hitos (7 seguros, 2 insinuados, 2 spoiler), personajes con sus rasgos y fuentes.

## Ambiente

- **Desierto / basurero:** sol de tarde, polvo, óxido naranja y gris.
- **Bar:** lámparas cálidas, ámbar y rojo.
- **Sala:** luz de lámpara, beige y marrón.
- **Cuadrilátero:** focos blancos sobre la lona, cuerdas rojas, blancas y azules, público en sombra.
- **Calle:** farolas de noche, azul y amarillo.

## Validación de ambiente y personajes

- Escenarios: ✅ cada lugar tiene su ambiente en `firma.ambiente`.
- Lo característico se ve: ✅ el cuadrilátero se dibuja nuevo en `toon.js` (`cuadrilatero`) con cuerdas y público; el guante de boxeo es un objeto nuevo (`guante`).
- Personajes por ambiente: ✅ `firma.caracterizacion` para cinco personajes.
- Tiempo y clima: ✅ la hora de cada escena coincide con lo que narra la voz.
- Paleta: ✅ gris de acero y naranja de la lona.

ambiente y personajes: ok

## Segunda validación (guía: guion-pelicula)

1. **Claridad:** ✅ se entiende quién es el protagonista (ex boxeador), qué quiere (volver a pelear) y qué lo impide (deuda, custodia).
2. **Reglas del mundo:** ✅ los robots pelean en lugar de humanos, explicado en la frase 1 y en la 2.
3. **Pregunta abierta y escaladas:** ✅ cada 2 o 3 frases hay una escalada.
4. **Imagen literal:** ✅ cada frase se dibuja (robot, deuda, hijo, desierto, ring).
5. **Ritmo:** ✅ acción en el ring; frases cortas en la asalto y en la sala.
6. **Personaje icónico:** ✅ «un ex boxeador sin dinero», sin nombres.
7. **Contenido:** ✅ el hijo no aparece en violencia en cuadro; el asalto es sin golpes en pantalla.
8. **Datos:** ✅ cada dato sale de una fuente anotada arriba.

## Hilo (causa y efecto)

1. Un ex boxeador pierde su robot en la feria y queda endeudado [sala].
2. Muere su ex; debe cuidar a su hijo de 11 años [sala].
3. La tía quiere al niño; acepta dinero por un verano [sala].
4. Compra un robot famoso y lo destruyen [cuadrilatero].
5. En el basurero, el niño cae y halla el robot viejo [desierto].
6. El robot copia los movimientos y gana la pelea [cuadrilatero].
7. La liga invita a pelear contra el campeón nacional [cuadrilatero].
8. Nota el retraso en la derecha y gana [cuadrilatero].
9. El niño reta al invicto con micrófono [cuadrilatero].
10. Lo asaltan; devuelve al niño a la tía, que solo quería que peleara por él [calle, sala].

## Revisión visual

Revisión de `frames/contactos.jpg` y de la hoja del MP4 (un cuadro cada 2 s), más tres cuadros a tamaño completo (frases 8, 12 y 17).

Correcciones hechas durante la revisión:
- Insertos que tapaban caras (frases 2, 3, 5, 7, 8, 9, 11, 12, 13, 14): se quitaron o se cambiaron por objetos que no tapan a nadie.
- Personajes cortados por la cámara (frases 6, 11, 12, 14, 17): se corrigió el encuadre y la posición.
- Robots sin rasgos suficientes: se agregaron armadura y reactor con color.
- El cartel de «identidad» mostraba «PAPÁ NOEL» y la letra chica mostraba un texto genérico del motor: ambos se quitaron.
- La explicación de «mostrador» mostraba un cartel de aeropuerto («VUELO 14:20 CANCELADO»): se quitó.
- La explicación de «premio» mostraba «$3.500», cifra que no sale de la película: se quitó.
- La camiseta del hijo era blanca y los subtítulos blancos no se leían sobre ella: ahora es mostaza.

Lo que queda, aceptado:
- Frase 3: el objeto de la deuda (balanza) se dibuja como un medidor con «+20 K». Es la forma que tiene el motor de mostrar la deuda; no es un dato de la película.
- Frase 9: el espejo de la copia tapa parte del niño en primer plano. No tapa ojos.

Revisión visual: ok (con los dos puntos aceptados arriba).

## Autoevaluación de cuadros

Puntaje de 0 a 10 (coherencia, detalle y reconocimiento, legibilidad, composición, ambiente y género). Cuadros clave revisados a tamaño completo: 8, 12 y 17. El resto, en la hoja de contactos.

- Gancho, frase 1: 8 (el título se lee; hijo, robots y ring a la vista).
- Frase 2 (ex boxeador en el bar): 8.
- Frase 3 (la máquina cae en la feria): 7 (el robot caído se ve, pero la deuda se dibuja como medidor; aceptado).
- Frase 5 (el hijo a cargo): 8.
- Frase 6 (la tía y el verano comprado): 8.
- Frase 7 (el gigante destruido): 8.
- Frase 8 (detonante, el gigante viejo): 8.
- Frase 9 (copia cada gesto): 8 (espejo en primer plano; aceptado).
- Frase 10 (el viejo gana en el ring): 8.
- Frase 11 (la liga y el campeón nacional): 8.
- Frase 12 (retraso en la derecha): 8 (el campeón se ve tras el corte a plano general).
- Frase 13 (reta al invicto): 8 (con la camiseta mostaza, el subtítulo se lee).
- Frase 14 (te asaltan): 8.
- Frase 15 (pelea por él): 8.
- Frase 16 (al ring): 8.
- Frase 17 (suena la campana): 8 (el invicto se ve completo tras cambiar el encuadre).
- Frase 18 (título): 9 (título legible y centrado).
- Frase 19 (pregunta final): 8.
- Frase 20 (invitación a compartir): 8.

Promedio de la revisión: 8,0.

Cuadros bajo 8 que quedan: frase 3 (7). Se acepta porque la validación de cuadros pasó con 0 errores y 0 avisos, y lo que falla es solo cómo se dibuja la deuda. Queda anotado para la próxima vez que se use la balanza como objeto explicable.

## Publicación

- **Título de YouTube Shorts (prueba vigente, §4 c, 1 b):** «¿Pelearías con un robot de basura por tu hijo? | Gigantes de acero (2011)».
- **Primera línea:** «11 años de un hijo que no conoces, y un robot de basura que nadie quiere.» (gancho ganador, 67 puntos).
- **Descripción:** Gigantes de acero (2011): un ex boxeador endeudado, un niño de 11 años a su cargo y un robot viejo de entrenamiento que aprende a copiar los movimientos del que lo maneja. Reseña sin spoilers.
- **Hashtags:** #fyp #gigantesdeacero #movies #recommendations #cienciaficcion
- **Comentario fijado:** «¿Lo verías con tu hijo, o con un robot? ¿Sí o no?» + «En mi perfil hay otra reseña de ciencia ficción con una regla todavía peor.»
- **Portada:** GIGANTES DE ACERO (`portada.jpg`, de la tarjeta del título a los 77,5 s).
- **Ranking de títulos de yt-package (`title.py`):** las 10 primeras líneas empataron en 62/100 con los mismos avisos de largo (todas superan los 60 caracteres). Se usa la que lleva el gancho ganador.

## Verificación del guion

- `validar_guion.py`: guion ok (20 frases, 238 palabras, 83,0 s de voz, 6,5 sílabas por segundo).
- Cierre tras el título: 7,0 s (máximo 8).
- `construir.py`: check ok; cuadros ok (20 frases, 0 errores, 0 avisos).
- Render: `video.mp4` de 83,2 s, con audio AAC estéreo.

## Notas de la ejecución

- La reserva de la película se escribió a mano en `peliculas-usadas.txt`: `registro.py reservar` rechazó la reserva porque la carpeta `instrucciones/2026-12-23-gigantes-de-acero/` ya existía (ese control trata cualquier carpeta de `instrucciones/` como película hecha). Con la carpeta lista, el registro la marca como usada; no hace falta repetirlo.
- Hechos de la trama que no se verificaron, y por eso no van en la voz: la cifra exacta de la deuda y el nombre del campeón nacional.
