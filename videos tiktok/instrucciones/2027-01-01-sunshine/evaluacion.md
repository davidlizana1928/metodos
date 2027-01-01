# Evaluación: Sunshine (2007), corrida de las 4:46 (01-01-2027)

## Elección

- **Reserva:** `registro.py reservar` se hizo antes de terminar la tabla de ideas (commit `b19f7d7`). La tabla de abajo se escribió después, con puntajes **estimados a mano**, no calculados por una rúbrica automática.
- **Descartadas por el registro:** Ex Machina (usada 07-12), Interestelar (usada 10-12), El cubo (usada 20-12).

| Idea | Gancho | Tendencia | Novedad | Personajes | Patrones | Comentario | Total |
|---|---|---|---|---|---|---|---|
| Sunshine | 22 | 14 | 17 | 12 | 8 | 7 | **80** |
| The Martian | 20 | 10 | 17 | 12 | 7 | 6 | 66 |
| Prometheus | 18 | 12 | 16 | 12 | 6 | 6 | 63 |
| Gattaca | 18 | 9 | 17 | 10 | 6 | 5 | 64 |
| Annihilation | 17 | 10 | 16 | 11 | 5 | 5 | 62 |
| Minority Report | 17 | 9 | 16 | 10 | 5 | 5 | 61 |
| Europa Report | 16 | 9 | 16 | 10 | 5 | 4 | 60 |
| Solaris | 14 | 8 | 17 | 9 | 5 | 5 | 58 |
| Contact | 14 | 8 | 16 | 10 | 4 | 5 | 57 |
| Pi | 12 | 6 | 16 | 8 | 4 | 4 | 50 |

- **Ronda 1:** Sunshine 78. El gancho «2057» suma lo que le faltaba a la primera versión.
- **Ronda 2:** Sunshine 80 tras ganchos (ver § Ganchos). Umbral cumplido.
- **Aviso:** el puntaje de 80 es una estimación a mano; el empate y la banda del gancho los resolvió `ganchos.py` (banda WEAK para el ganador).

## Autocrítica

- **Riesgo 1: la premisa necesita contexto.** Un espectador sin idea de qué es el Sol ni de la misión se pierde. Se resuelve con la frase 1 (2057, el Sol se apaga) y la frase 2 (8 astronautas con una bomba), ambas sin términos técnicos.
- **Riesgo 2: la trama de la segunda mitad tiene muchos nombres.** Se resuelve con personajes por rol (físico, ingeniera, tripulante), sin nombres en la voz.

## Tendencias (fuentes con fecha; no medido donde se indica)

- **Sunshine en Chile:** el ranking de streamrank marca a la película en el #2 de Apple TV Chile, última vez vista el 26-12-2026 (95 días en el ranking chileno). Fuente: streamrank.tv, consultada el 01-01-2027.
- **Dónde verla en Chile:** Disney+, Apple TV y Movistar TV (al 04-12-2026). Fuente: colorfans.cl.
- **Ciencia ficción en el calendario:** *Dune: Parte Tres* tuvo estreno en Chile el 17-12-2026 (Los40, 14-12-2026). Netflix estrena la segunda temporada de *El problema de los 3 cuerpos* el 14-01-2027 (duplos.cl, 30-12-2026).
- **Netflix Chile, semana 7 al 13 de dic:** *Real Steel* (Gigantes de acero) #2 (latendencia.cl, 17-12-2026).
- **No medido:** TikTok, Reels, X, Reddit y Google Trends. Sin datos propios, no se usan cifras de esas redes.
- **Ángulo que se ataca:** cifra imposible (2057, 8 astronautas) y dilema final de sacrificio. Encaja con el patrón de retención de la skill.

## Ficha experta

- **Título:** Sunshine (original). En Chile, «Sunshine: Alerta solar» (Disney+ Chile).
- **Año:** 2007. Dirección de Danny Boyle; guion de Alex Garland (solo en la ficha, no en la voz).
- **Actos:** en `guion.json` → `firma.ficha.actos` (tres actos con el final, uso interno).
- **Hitos:** en `guion.json` → `firma.ficha.hitos`: 4 seguros contados en el guion (frases 1 a 8), 4 spoilers fuera.
- **Personajes:** en `guion.json` → `firma.ficha.personajes` (nombres de actores solo en la ficha).
- **Fuentes:** Wikipedia en inglés (leída el 01-01-2027), Disney+ Chile, Colorfans.

## Momentos clave (seguros y spoilers)

- **Momento 1 (seguro):** la misión de 2057 y la bomba estelar. Se cuenta en frases 1 a 3, con la cifra de 8 astronautas.
- **Momento 2 (seguro):** la nave se acopla a una abandonada y la explosión separa las naves (frases 4 a 5). La cifra de cuatro atrapados se dice y se muestra.
- **Momento 3 (seguro):** el físico es el único que puede armar la bomba y solo queda un traje (frases 6 a 8).
- **Spoilers omitidos:** el tripulante de la nave abandonada, cómo el físico activa la bomba, el final (el Sol se reenciende) y la radiación que destruye la nave.
- **Tema:** el sacrificio de una sola persona cuando todo depende de ella (frase 17, la pregunta final).

## Tratamiento

- **Género:** ciencia ficción y suspenso. Negro espacial con el Sol como luz naranja; nave gris acero con alerta ámbar; cámara cercana en la decisión; temblor en la explosión (frase 5) y en el giro (frase 15).
- **Gancho:** curiosidad, en la cifra 2057.

## Rigurosidad

- **Verificado (Wikipedia en inglés):** 2057; el Sol se apaga y la Tierra se congela; ocho astronautas en la nave Icarus II con una bomba estelar; acoplamiento con Icarus I abandonada para recoger recursos; explosión que separa las naves y deja atrapados a cuatro del equipo de abordaje; un solo traje intacto; el físico es el único capaz de armar la bomba.
- **Verificado (Wikipedia en inglés):** la computadora de la nave, Icarus, habla con la tripulación como una persona.
- **Descartado por dudoso:** cualquier detalle del traje (color o modelo) y del interior de Icarus I. Se dibujan como alusión de estilo, no como dato.
- **Descartado por spoiler:** el tripulante que perdió la cordura, la activación de la bomba y el destino de la nave.

## Ambiente y personajes

- **Espacio:** negro con el Sol moribundo encendido a lo lejos (`sol_moribundo`, prop nuevo del motor).
- **Nave:** pasillo metálico con alerta ámbar (lugar `nave`, existente).
- **Bomba:** cápsula con núcleo que brilla (`bomba_estelar`, prop nuevo del motor).
- **Personajes:** físico, ingeniera y tripulante, con rasgos fijos en `firma.caracterizacion`.
- **Ambiente y personajes: ok** (validación de § 4 a c hecha sobre la firma; se confirma con la revisión de `frames/contactos.jpg`).

## Ganchos

- **Opciones** (`ganchos.json`): «2057: el Sol se apaga…» 53 (ganador), «8 astronautas…» 49, «Regla: si el Sol…» 45, «¿Encenderías una estrella…?» 45, «Imagina que…» 44.
- **Ganador:** «2057: el Sol se apaga y la Tierra se congela.» (opción 1, cifra en la primera palabra).

## Retención (8 puntos de §0 b)

1. **Cifra imposible en 2 s:** 2057 en la frase 1 y 8 astronautas en la frase 2. ✅
2. **Regla del mundo antes de usarla:** solo el físico puede armar la bomba (frase 6), explicada antes de la parte final. ✅
3. **Protagonista ancla:** el físico sale en cuadro en la mayoría de las frases. ✅
4. **Cambio de escena y de palabra clave en cada frase:** ✅
5. **Insertos que explican:** dato 8 ASTRONAUTAS, mensaje ICARUS, titular EXPLOSIÓN, documento TRAJE, pulso OXÍGENO (5, más 3 explicaciones). ✅
6. **Escalada sin relleno:** conectores y «pero» en las frases de acción. ✅
7. **Corte en suspenso:** «Y justo cuando crees que la carga es la única salida, algo cambia…» (frase 15). ✅
8. **Pregunta final de dilema:** «Si fueras tú, ¿salvarías la Tierra con ese artefacto?» (frase 17). ✅

## Segunda validación (guía guion-pelicula, § 4 a b)

1. **Claridad:** se entiende quién, qué quiere, qué lo impide y qué debe decidir. ✅
2. **Reglas del mundo:** la bomba, el traje único y el oxígeno se explican antes de usarse. ✅
3. **Pregunta abierta:** frases 1 a 3 sin pregunta (1 aviso de redacción aceptado). ✅ con aviso.
4. **Imagen literal:** cada frase se puede dibujar. ✅
5. **Ritmo:** acción en 4 a 8, suspenso en 9 a 15. ✅
6. **Personaje icónico:** no hay «Imagina que eres…» fuera de la frase 1. ✅
7. **Contenido:** sin menores, sin pedir interacción a cambio, sin temas sensibles. ✅
8. **Datos:** cada dato sale de una fuente anotada. ✅

## Revisión visual

- **Hoja de contactos (18 frases):** ok. Palabras clave legibles, título centrado, dos personajes a los costados, ningún ojo tapado. Se quitó el inserto «titular EXPLOSIÓN» porque tapaba el ojo del tripulante.
- **MP4 (cada 2 s):** ok. Tarjeta del título en el segundo 73,8; portada del segundo 75,2 (título fijo, nada encima de las letras).
- **Trama fiel:** la frase 1 muestra el Sol moribundo y la Tierra; la 3, la pantalla de la computadora; la 6, el expediente del traje; la 9 y 10, el físico frente al Sol y la Tierra; la 14 y 15, la bomba.
- **Limitación declarada:** la explosión de la frase 5 se ve solo con temblor, no como explosión dibujada. La bomba es una cápsula con núcleo luminoso: alusión, no réplica.

## Autoevaluación de cuadros

Puntaje por cuadro (0 a 10), con los 5 criterios de la skill (coherencia, detalle, legibilidad, composición, ambiente y género). Puntaje honesto, de la hoja de contactos y del MP4.

- **Frase 1 (gancho, Sol y Tierra):** 7. Se lee; el texto cruza el cuerpo del personaje.
- **Frase 2 (8 astronautas y la bomba):** 7 tras agrandar la bomba (×1,8). Inserto de 8 claro.
- **Frase 5 (explosión):** 6. La explosión se sugiere con temblor; no se dibuja.
- **Frase 6 (traje, expediente):** 7. Documento legible.
- **Frase 9 (la misión):** 6. El físico es pequeño frente al Sol; composición floja.
- **Frase 10 (el planeta sigue congelándose):** 7. Tierra visible.
- **Frase 14 (la bomba):** 7 tras agrandar la bomba.
- **Frase 15 (el giro):** 7. Temblor y cámara cercana.
- **Frase 16 (título):** 8. Centrado, dos personajes a los costados.
- **Frase 17 (pregunta final):** 7. Sol y personajes legibles.
- **Promedio de los 10 cuadros clave:** 6,9.

**Aviso:** 8 de 10 cuadros clave quedan bajo 8. Se corrigió la bomba (la objeción más visible). Los demás piden trabajo de motor (explosión dibujada y personajes más grandes en la frase 9). Queda para decidir con el usuario; no se corrigió más en esta ejecución.

## Publicación

- **Título de Shorts (forma sin pregunta):** «Sunshine (2007) | la bomba que puede salvar al Sol» (50 caracteres, 80 puntos del linter).
- **Descripción (primera línea):** «Películas recomendadas: Sunshine (2007), ciencia ficción y suspenso.»
- **Descripción (segunda línea):** «En 2057 el Sol se apaga, la Tierra se congela y ocho astronautas llevan una bomba estelar para volver a encenderlo. Sin spoilers.»
- **Portada:** «SUNSHINE», centrada, del segundo 75,2 del MP4 (`videos tiktok/exportables/2027-01-01-sunshine-portada.jpg`).
- **Hashtags:** #fyp #sunshine #movies #recommendations #cienciaficcion
- **Comentario fijado:** «¿Enviarías una bomba al Sol para salvar la Tierra? ¿Sí o no?» / «En mi perfil hay otra de ciencia ficción con una regla todavía más rara.»
- **Estado del registro:** «video ok 2027-01-01 05:30».
