# Heat (1995) · reseña rehecha con las mejoras del blow-up · 15-12-2026

Pedido del usuario después del blow-up de YouTube Shorts (44/100: 118 vistas, 0,09× la mediana). Se rehace con sus 3 mejoras.

## Las 3 mejoras aplicadas

1. ⏱️ **Abre con la regla, en acción:** el ladrón sale por la puerta mientras corre un contador de 30 s. Frase: «Su regla: no tener nada que no pueda abandonar en 30 segundos. Ni siquiera a la mujer que ama.»
2. 🎬 **Acción en movimiento, sin carteles de «última hora»:** el asalto se ve con el camión blindado en la calle; el café es una cafetería de verdad (mesa, dos tazas humeantes, frente a frente); menos noche: todas las escenas de día o tarde.
3. 🧵 **Una sola línea:** ladrón contra detective y la regla de los 30 segundos. 5 momentos (regla, asalto, detective, café, banco). Se quitaron el recién llegado, el depósito, el matrimonio como escena aparte y la segunda apertura («12 millones…» + «Imagina que eres…»).

## Motor (cambio de skill, va a main por PR)

- Lugares nuevos: `cafe` (cafetería con ventanal, bancas rojas y mesa con dos tazas) y `banco` (fachada con columnas).
- Objeto nuevo: `blindado` (camión blindado con la puerta trasera abierta y bolsas).
- Reglas de coherencia: café, banco y blindado.
- Arreglo en `insertos.py`: el contador leía «00:30» como 0 y mostraba «-1:-1:-1»; ahora entiende MM:SS, «N segundos» y «N minutos».

## Tendencias

- Sin lectura nueva: rehecho pedido por el usuario. Base: blow-up del 15-12 (YouTube Shorts) y el patrón del gancho débil en 3 análisis.

## Ficha

- Heat · 1995 · película · crimen y acción. En Latinoamérica: «Fuego contra fuego» (Argentina, México, Perú, Uruguay, Ecuador según FilmAffinity/IMDb); en Chile no está confirmado, por eso la voz dice «en Latinoamérica».

## Ficha experta (uso interno)

- Acto 1: ladrón con la regla de los 30 segundos; asalto al camión blindado (1,6 millones en bonos); el detective obsesionado toma el caso.
- Acto 2: vigilancia; el café en la carretera (ninguno tiene a nadie más; se dispararán si hace falta); golpe de 12,2 millones al banco; alguien lo delata.
- Acto 3 (spoiler): la salida del banco y el final. No se cuenta.
- Fuentes: Wikipedia (Heat, 1995), Wikiquote (Heat), FilmAffinity.

## Rigurosidad

- ✅ Regla de los 30 segundos, blindado y 1,6 millones en bonos, café en la carretera, 12 millones del banco, el soplo: Wikipedia y Wikiquote (verificados el 13-12).
- ⚠️ Título chileno «Fuego contra fuego» sin confirmar para Chile: se dice «en Latinoamérica».
- 🛑 Spoilers fuera: lo que pasa en la calle, el hotel, el aeropuerto.

## Retención

1. ✅ Cifra en 2 s: «30 SEGUNDOS» con contador que corre.
2. ✅ Regla antes de usarla: frase 1.
3. ✅ Protagonista ancla: ladrón de pelo gris y traje gris.
4. ✅ Cambio de escena y clave en cada frase.
5. ✅ Kickers: IMAGINA QUE…, EL DETONANTE, EL PROBLEMA, LO PEOR, SI FUERAS TÚ.
6. ✅ 5 insertos (contador, documento, foto, dato, teléfono).
7. ✅ Una sola línea, sin reinicios.
8. ✅ Dilema final con la cifra: «¿dejarías a quien amas en 30 segundos…?».

## Validación

- `validar_guion.py`: guion ok, 0 avisos.
- `construir.py --sin-render`: cuadros ok (16 frases, 0 avisos); check ok. Aviso de movimiento: sin plano detalle (evitado a propósito).

## Autoevaluación de cuadros

- Regla con contador (1): 9
- Blindado (4): 8
- Detective (5): 8
- Café frente a frente (9): 9
- Sin dudar (10): 8
- Banco (11): 8
- La salida (13): 9
- Título: 9
- Pregunta final (16): 8
- Promedio: 8,4

## Publicación

- Primera línea (yt-package 100/100): «¿Dejarías a quien amas en 30 segundos por 12 millones?»
- Portada: tarjeta del título «HEAT».
- Hashtags: #heat #reseñadepeliculas #peliculasrecomendadas #accion #robos
- Comentario fijado: «¿Tú podrías dejarlo todo en 30 segundos? ¿Sí o no?»
