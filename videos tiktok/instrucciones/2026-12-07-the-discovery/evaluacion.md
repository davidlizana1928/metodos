# The Discovery (2017) · 2026-12-07 · nueva versión pedida por el usuario

## Contexto
- Ya reseñada en el canal (es la referencia ref08, que impactó las vistas). El usuario pidió rehacerla con el estilo Toon de cine aprobado (patrón Beetlejuice).
- No se reserva de nuevo: el registro la marca como «rehecha».
- Formato fijo. Sin ronda de 10 ideas: la película la eligió el usuario.
- Toma de ref08 lo que ya está en el estilo: protagonista ancla (barba, chaqueta verde, bufanda), la máquina, el ferry, colores caramelo.

## Gancho (yt-script, ganchos.py)
Ronda 1: máx. 48 («Imagina que una máquina puede grabar lo que ves después de morir.»). Ronda 2:
- 52 · Imagina que tu padre construye una máquina que graba lo que ves al morir. ✅
- 48 · Imagina que una máquina puede grabar lo que ves después de morir.
- 46 · Imagina que una máquina te muestra adónde vas cuando mueres.
- 42 · Imagina que ves en una pantalla lo que hay después de la muerte.
- 40 · Imagina que el más allá existe y tu padre tiene la prueba.

## Hilo (causa y efecto)
1. Porque tu padre prueba que existe vida después de la muerte, millones deciden irse antes de tiempo.
2. Porque lo culpas, viajas a la isla donde él se esconde con sus seguidores.
3. Porque probarlo no le basta, construye una máquina para ver el más allá.
4. Porque necesita un cuerpo, lo roban de la morgue.
5. Porque la pantalla queda en negro, tu padre se rinde y tú revisas solo la grabación.
6. Porque aparece un recuerdo que no es del muerto, descubres que el más allá no es lo que todos creen.

## Cuidado del tema
- La ola de muertes se nombra sin métodos ni detalles («deciden irse antes de tiempo»).

## Ficha de personajes
Todos humanos (ningún personaje ficticio).

## Validación
- `validar_guion.py`: guion ok (253 palabras, 20 frases, 6 insertos; 1 aviso: 3 frases seguidas sin «tú», el tramo del padre).
- `construir.py` marcaba «máquina» como robot: falso positivo de la regla nueva; se quitó «máquina» de la regla en la skill.
- Chequeo de HyperFrames: 1 aviso de texto superpuesto en el titular de 3 líneas; en el cuadro se lee completo (lo mide por la caja de cada línea).
- Cuadros: ok (20 frases, 0 avisos).

## Revisión visual (frames/contactos.jpg)
- Frases 1, 6 y 12: el padre o el «tú» quedaban cortados en el borde. Corregido con plano general.
- Título «THE DISCOVERY» completo; claves legibles; insertos coherentes (titular, 4 millones, ruta puerto>isla, pulso, expediente de la morgue, la imagen).
- Protagonista ancla igual en todo el video: barba, chaqueta verde, bufanda (como en ref08).
- revisión visual: ok

## Empaque (yt-package · yt-seo)
- Primera línea: «Una máquina graba lo que ves al morir. ¿La usarías?» (84/100).
- La de más puntaje, «4 millones se van cuando la ciencia prueba el más allá.» (98), se descarta: pone la ola de muertes en la primera línea, tema delicado para TikTok.
- Búsquedas: «película sobre la vida después de la muerte», «película de ciencia ficción y misterio», «película que te deja pensando». Sus palabras van en las dos primeras líneas.
