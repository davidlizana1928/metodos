# Aprendizajes de blow-up

Mejoras que el usuario aprobó tras un análisis de `blow-up`. `creador-tendencias` las lee antes de las ideas y del guion (§0 b).

- **Regla:** se aplica siempre, hasta que el usuario la quite.
- **Prueba:** se aplica hasta su fecha de término; después, el usuario decide si pasa a regla o se borra.
- Solo se agrega o se quita con la aprobación del usuario, desde `blow-up` §6.

Formato de cada línea:
`- [regla|prueba hasta AAAA-MM-DD] <mejora concreta> · eje: <eje> · desde AAAA-MM-DD · origen: <video analizado>`

## Vigentes

- [prueba hasta 2026-12-14] Día temático: todos los videos del lunes 14-12 son de ciencia ficción o sobrenatural con una regla imposible sobre la muerte o el tiempo (fórmula del video más visto). Al día siguiente vuelve la variedad de géneros, foco del canal · eje: tema · desde 2026-12-14 · origen: The Discovery (2017), blow-up 2026-12-13
- [regla] Todo el video ligado al tema de la obra: el primer cuadro muestra en acción lo que define a la película (en *Top Gun: Maverick*, el avión volando bajo) y la primera frase dice una regla imposible que se entiende sin haberla visto. Ningún lugar genérico (sala de clases, pasillo) reemplaza al escenario propio de la obra · eje: gancho · desde 2026-12-14 · origen: Top Gun: Maverick (2022), blow-up 2026-12-14
- [regla] El género se ve en pantalla, con énfasis en los primeros 10-15 s: detalle máximo y muchos elementos visuales que acompañan cada frase de la voz (vehículo o peligro en movimiento, objetos, insertos, vestuario fiel al oficio; sin cascos de burbuja si no son astronautas), para que imagen y narración sean coherentes desde el inicio · eje: visual · desde 2026-12-14 · origen: Top Gun: Maverick (2022), blow-up 2026-12-14
- [regla] Una sola apertura y una sola línea narrativa, coherente y fácil de seguir de principio a fin: el conflicto antes del segundo 5 y cada frase avanza la misma historia, sin reinicios ni segundas presentaciones; máximo 6 momentos por video (agregado el 2026-12-15 tras Heat, que tenía más de 12) · eje: estructura · desde 2026-12-14 · origen: Top Gun: Maverick (2022), blow-up 2026-12-14
- [regla] Acción en vez de carteles: cada momento clave se muestra en movimiento (el asalto, el tiroteo, la persecución), nunca resuelto con un cartel de «última hora»; y cada lugar que nombra la voz se ve en pantalla como tal (si dice «un café», mesa y tazas, no una carretera) · eje: visual · desde 2026-12-15 · origen: Heat (1995), blow-up 2026-12-15
- [prueba hasta 2026-12-22] Título de YouTube Shorts con la pregunta y el título con que se conoce la obra en Chile, por ejemplo «¿Dejarías a quien amas en 30 segundos por 12 millones? | Fuego contra fuego (1995)», en vez de solo «Título (año)». Al terminar, comparar las vistas contra la mediana de los Shorts · eje: empaque · desde 2026-12-15 · origen: Heat (1995), blow-up 2026-12-15
- [regla] Cierre en menos de 5 s tras el título: después del clímax solo van el título solo («Se trata de <título>.») y la pregunta de 9 palabras o menos; el cierre para compartir pasa antes de «Y justo cuando…». `construir.py` mide la voz y se detiene si pasa de 5 s · eje: estructura · desde 2026-12-21 · origen: Volver al futuro (1985), blow-up 2026-12-21
- [regla] Una sola apertura y máximo 6 momentos anotados en `guion.json` («momentos»), cada uno abierto con su consecuencia («Pero…», «El problema…», «Lo peor…», «Entonces…»); «Imagina que…» solo en la frase 1, nunca una segunda presentación · eje: estructura · desde 2026-12-21 · origen: Volver al futuro (1985), blow-up 2026-12-21
- [regla] Un reloj visible desde la mitad del video («plazo»: la hora del rayo, la foto que se borra, la cuenta regresiva), arriba en la línea del kicker y con una barra que se acaba hasta «Y justo cuando…» · eje: retención · desde 2026-12-21 · origen: Volver al futuro (1985), blow-up 2026-12-21
- [regla] El objeto icónico de la obra se dibuja para ella y sale en acción en el primer cuadro y en su momento cumbre (el auto plateado de alas de gaviota con estelas de fuego al llegar a 88; la torre del reloj con el rayo), nunca un objeto genérico del motor ni un cartel en su lugar («firma.icono») · eje: visual · desde 2026-12-21 · origen: Volver al futuro (1985), blow-up 2026-12-21
