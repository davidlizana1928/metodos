# Evaluación · 2026-12-07 · ejecución manual (02:40, America/Santiago)

## Formato del día

- `historial.md` en `main` está vacío → video 1 de un nuevo bloque de 5 → **fijo** (firma del canal).

## Tendencias

- `tendencias/` solo trae `canales.txt` y `busquedas.txt` (sin capturas, hashtags ni listas propias de los últimos 14 días).
- **yt-viral no corrió:** `viral.py` devolvió 0 videos; la red del entorno no llega a YouTube (yt-dlp sin acceso). Sin lista, no hay múltiplos ni fórmula.
- Búsqueda web de apoyo: sin ranking de cine utilizable para diciembre de 2026.
- **Decisión:** lote con criterio propio. Se usa como «tendencia» el formato ref08 (el de más vistas del canal, `ESTILO.md` §0) y la temporada (diciembre, fin de año).

## Ideas (ronda 1)

Rúbrica: gancho 2 s (25) · tendencia (20) · novedad (20) · protagonista humano y sin spoilers (15) · formato del día (10) · comentario o guardado (10).

| # | Obra | Gancho | Puntaje |
|---|------|--------|---------|
| 1 | Mi pobre angelito (1990) | «Imagina que tu familia se va de viaje y te olvida en casa» | 84 → **descartada**: protagonista menor de edad (guion-pelicula §2.5) |
| 2 | El show de Truman (1998) | «Imagina que toda tu vida es un programa de televisión en vivo» | **88** (25 · 13 · 19 · 15 · 10 · 6) |
| 3 | Hechizo del tiempo (1993) | «Imagina que vives el mismo día, todos los días, para siempre» | 81 |
| 4 | Separación (serie, 2022) | «Imagina que tu trabajo borra tu memoria cada vez que entras» | 82 |
| 5 | El juego del calamar (serie, 2021) | «Imagina que te ofrecen pagar tus deudas si ganas juegos de niños» | 78 (violencia, difícil sin spoilers) |
| 6 | El hoyo (2019) | «Imagina una cárcel donde la comida baja por un hoyo» | 74 (violencia explícita) |
| 7 | Duro de matar (1988) | «Imagina que la fiesta de Navidad de tu esposa es tomada por ladrones» | 76 (armas apuntando a personas) |
| 8 | El efecto mariposa (2004) | «Imagina que leer tu diario te devuelve al pasado» | 77 |
| 9 | Buscando (2018) | «Imagina que tu hija desaparece y solo tienes su computador» | 72 (pantallas, poca imagen) |
| 10 | Atrapado en el tiempo… (descartada, duplica la 3) | — | — |

### Detalle de la elegida: El show de Truman (1998)

- 🪝 Gancho en 2 s: 25/25. La premisa completa cabe en 10 palabras y se dibuja al instante (cámara oculta mirando a un hombre feliz).
- 📈 Tendencia: 13/20. Sin datos de yt-viral; encaja con ref08 (reglas del mundo en ráfaga, una imagen literal por frase) y con el tema vigente de vivir grabado en redes.
- 🆕 Novedad: 19/20. Ninguna película de realities ni de vigilancia en el registro.
- 🧑 Protagonista humano y sin spoilers: 15/15. Adulto; se cuenta solo hasta la mitad (luz que cae, radio que narra, el padre que reaparece).
- 🔁 Formato fijo: 10/10. «Imagina que…» y «Si fueras tú…» salen naturales.
- 💬 Comentario o guardado: 6/10. Pregunta espejo fuerte («¿Querrías saber la verdad?»).
- **Total: 88/100. Supera el umbral (80) en la ronda 1.**

Punto débil: es una película conocida; la novedad se juega en el ángulo (reglas del mundo en ráfaga) y no en el descubrimiento del título.

## Gancho (yt-script · ganchos.py)

Ronda 1: los 5 ganchos quedaron en WEAK (39 a 44). Ronda 2: 3 ganchos más con cifra concreta y una incógnita.
- Ganador: **55 · WORKABLE · Contrarian Flip**: «Imagina que cinco mil cámaras te graban desde hace treinta años, y nadie te dice por qué.»
- Ajuste: se agregó «desde» («desde hace treinta años») por gramática; el sentido no cambia.
- Ranking completo: `ganchos-ranking.json`.

## Empaque (yt-package · yt-seo)

- Primera línea ganadora (98/100, empate en 4; se elige la que repite el gancho): «El show de Truman: 5.000 cámaras y él no lo sabe». Ranking: `ranking-primera-linea.txt`.
- Portada: cartel con el título + «TE ESTÁN MIRANDO» (3 palabras, sin repetir la primera línea fuera del título).
- Búsquedas objetivo: «película de un hombre grabado toda su vida», «película sobre un reality», «películas que te vuelan la cabeza». La segunda línea de la descripción contiene sus palabras.

## Producción

- Motor toon, sin respaldo. Duración 91,4 s (1,4 s sobre el objetivo de 90).
- Avisos no bloqueantes: luminosidad 172-184 en la calle de día (paleta pastel de pueblo perfecto, coherente con la película); contraste 29-32 en la orilla de noche con foco teatral.
