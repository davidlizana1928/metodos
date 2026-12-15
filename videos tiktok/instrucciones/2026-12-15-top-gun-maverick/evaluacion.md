# Top Gun: Maverick (2022) · reseña rehecha con las mejoras del blow-up · 15-12-2026

Pedido del usuario: rehacer el video del 12-12 con las 3 reglas del PR #53 (`aprendizajes-blowup.md`).

## Las 3 reglas aplicadas

1. ✈️ **Primer cuadro ligado al tema:** el caza vuela bajo por el cañón desde el segundo 0. Nada de sala de clases: se eliminó el lugar `aula`.
2. 🗣️ **Primera frase con regla imposible:** «Tienes 2 minutos y medio para volar bajo el radar, destruir el objetivo y volver vivo.» Se entiende sin haber visto la película.
3. 🧵 **Una sola apertura:** el conflicto está en la frase 1 (antes del segundo 5). Sin «36 años después» ni segunda presentación: cada frase avanza la misma misión.
- 🎨 **Regla visual (género en pantalla):** caza en movimiento, escuadrilla, cabina con HUD, casco de piloto ajustado (sin casco de burbuja) y lentes de aviador.

## Motor (cambio de skill, va a main por PR)

- 🗺️ Lugares nuevos: `canon` (cañón a baja altura) y `cabina` (cabina del caza por dentro).
- ✈️ Objetos nuevos: `caza` (cruza el cuadro con postquemador) y `escuadron` (3 cazas en formación). Cuentan como movimiento.
- 🪖 Rasgos nuevos: `casco_piloto=#color` y `aviador`.
- 🔎 Reglas de coherencia: cañón, cabina, caza/jet y radar.

## Tendencias

- Sin lectura nueva: es un rehecho pedido por el usuario. Base: blow-up del 14-12 sobre el video del 12-12.

## Ficha

- Título en Chile: Top Gun: Maverick · original: Top Gun: Maverick · 2022 · película · acción y drama.

## Ficha experta (uso interno)

- Acto 1: veterano piloto de pruebas, sin ascenso, entrena a graduados para atacar una planta de uranio enterrada al final de un cañón con misiles.
- Acto 2: los vuelos de prueba fracasan; el hijo de su amigo caído lo culpa porque frenó su carrera; un piloto arrogante lo provoca; el almirante le quita el mando y él vuela la ruta solo, sin permiso.
- Acto 3 (spoiler, no se cuenta): la misión y su desenlace.
- Fuentes: Wikipedia (Top Gun: Maverick), TV Tropes (temporizador de 2:30), SOFREP (dos minutos y medio, luego cuatro).

## Rigurosidad

- ✅ 2 minutos y medio para llegar al objetivo: TV Tropes y SOFREP.
- ✅ Planta de uranio en un cañón con misiles, hijo del amigo caído, carrera frenada, almirante que le quita el mando: Wikipedia.
- ❌ Descartado: los 2:15 del vuelo de prueba (fuentes en desacuerdo, y además es el resultado: insinuado).
- ⚠️ Plataforma en Chile: solo fuentes de 2022 (Paramount+ y Star+). No se confirma, así que la descripción no nombra plataforma.

## Momentos clave

- Seguro: la misión imposible y los vuelos que fracasan (frases 3 a 5).
- Seguro: el hijo del amigo caído que lo culpa (frases 6 a 8).
- Insinuado: cómo le va en el vuelo solo (frase 12).
- Spoiler: la misión y el final.

## Retención

1. ✅ Cifra en 2 s: «2 MINUTOS».
2. ✅ Regla antes de usarla: frase 1.
3. ✅ Protagonista ancla (lentes de aviador / casco blanco).
4. ✅ Cambio de escena y clave en cada frase.
5. ✅ Kickers: IMAGINA QUE…, EL PROBLEMA, LO PEOR, SI FUERAS TÚ.
6. ⚠️ 5 insertos (titular, mensaje, documento, lista, titular): en el mínimo.
7. ✅ Escalada sin reinicios.
8. ✅ Dilema final con la misma cifra: «¿volarías esa ruta en 2 minutos y medio…?».

## Validación

- `validar_guion.py`: guion ok (0 errores, 0 avisos).
- `construir.py --sin-render`: cuadros ok (15 frases, 0 avisos de cuadro). Aviso de movimiento: sin plano detalle.
- Luz media 134 · saturación 25.
- Ambiente y personajes: ok (cañón naranja, cabina gris con HUD, base verde, desierto dorado, oficina).

## Autoevaluación de cuadros

- Gancho (frase 1, caza en el cañón): 9
- Misión (frase 3): 8 (el inserto roza el ala)
- Cabina (frase 4): 8
- Culpa (frase 7): 9
- Quién vuela (frase 9): 8
- Sin permiso (frase 11): 9
- «Y justo cuando…» (frase 12): 9
- Título: 8 (personajes en los bordes)
- Pregunta final (frase 15): 9
- Promedio: 8,6

## Publicación

- Primera línea (yt-package 100/100): «2 minutos y medio para volar bajo el radar: ¿lo lograrías?»
- Portada: tarjeta del título «TOP GUN: MAVERICK».
- Hashtags: #topgunmaverick #reseñadepeliculas #peliculasrecomendadas #accion #aviones
- Comentario fijado: «¿Volarías esa ruta en 2 minutos y medio? ¿Sí o no?»
