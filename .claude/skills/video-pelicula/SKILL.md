---
name: video-pelicula
description: Crea el video de TikTok de una película (9:16, 70-90 s) en 2D con volumen, animado en código con HyperFrames, con voz Alex, la firma del canal (sala de cine, «Imagina que…», «Se trata de…»), paleta y ritmo según la película. Parte del guion de la skill guion-pelicula, valida ritmo, coherencia y look de forma automática y exporta a «videos tiktok/exportables». Usar al pedir «video de [título]», «reseña y video de [título]», «analiza esta referencia» o «actualiza el estilo».
---

# Video película · modo eficiente

Meta: **5 videos al día sin saturar el uso**, con la calidad aprobada (Marjorie Prime, revisión v2). Todo el trabajo pesado lo hacen scripts; Claude escribe escenas y decide.

## Presupuesto por video (no superarlo)

- **1 lectura** de `ESTILO.md` por sesión (no por video). Este archivo y `ESTILO.md` mandan; `references/notas-tecnicas.md` solo si algo falla.
- **Máx. 3 hojas de revisión** mirada por video (`revision.jpg`, 270×480). Nunca abrir PNG a tamaño completo; si hay una duda puntual, recortar esa zona.
- **Máx. 2 rondas de corrección** antes de pedir aprobación. Corregir todo junto, no error por error.
- **Sin borradores en video.** Un solo render, cuando el usuario aprueba la hoja.
- **Procesos largos** (voz, render) en segundo plano; esperar la notificación, sin bucles de consulta.
- **Respuestas cortas:** resultado, lo que falta y la pregunta (máx. ~12 líneas). No repetir listas ya entregadas.
- **No buscar en el registro de HyperFrames, no cargar otras skills ni leer documentación** salvo que algo falle.

## Flujo (5 pasos)

0. **Sin guion:** usar la skill `guion-pelicula`, que deja `ficha.txt`, `guion-voz.txt`, `guion-visual.txt` y `publicacion.txt` en `instrucciones/<nombre>/`. Pedido «reseña y video de [título]» = ese paso 0 + este flujo.
1. **Guion** (`instrucciones/<AAAA-MM-DD-titulo>/`). Si el usuario trae guion de voz y guion visual (skill `guion-pelicula`), revisar solo contra `ESTILO.md` §6.1: «Imagina que…» con la paradoja, un hecho por frase (≤12 palabras), «Se trata de…» + «Si fueras tú, ¿…?», 215-280 palabras. Proponer cambios marcados en una lista corta y esperar el visto bueno.
2. **Crear el proyecto** (un comando; voz Alex + proyecto + `build.py` con la firma armada):
   `python3 -I "videos tiktok/motor/nuevo.py" <nombre> <guion-voz.txt> "<TÍTULO EN CHILE>" <año> --genero <género>` (luego copiar la PALETA del guion visual a `build.py`)
3. **Escribir las escenas** en `motor/proyectos/<nombre>/build.py`: completar `HISTORIA` (una entrada por escena del guion visual: frase inicial, función, cámara) y los personajes. Reutilizar antes de dibujar:
   - `motor/biblioteca/escenarios.py`: living día/noche, exterior de playa, calle con cine.
   - `motor/biblioteca/svgkit.py`: `persona` (de pie, sentada, arrodillada; holograma), `sillon`, `silla`, `mesa`, `lampara_pie`, `planta`, `lluvia`, `espectador_pie`, `sala_cine`.
   - Escenas de videos anteriores en `motor/proyectos/*/build.py` (ej.: comedor, cocina, terraza, pared de fotos en Marjorie Prime).
   - `ensamble.Video`: `plano`, `banner` (palabra exacta que dice la voz), `ficha`, `etiqueta` (anclada al hombro, con rol), `cabecera` (lugar y tiempo), `foco` (haz sobre el protagonista), `gancho_html`, `tarjeta_html`, `tw`. Protagonista ancla al centro (ESTILO §7.1 c).
   Escenario nuevo que sirva para otros videos → agregarlo a `escenarios.py` sin personajes.
   **Paleta de la película** (3 colores) en `Video(paleta=…)`, **ritmo según el género** (ESTILO §5) y **fichas de interfaz** con `v.ficha()` para los datos clave (máx. una cada 10 s).
   **Ficha de continuidad** al principio de `build.py`: personajes, objetos recurrentes y lugares definidos una vez y reutilizados idénticos (ESTILO §7.1 b).
4. **Revisar** (un comando: build + check + **ritmo y coherencia** + fotogramas + validación + hoja):
   `python3 -I "videos tiktok/motor/revisar.py" "videos tiktok/motor/proyectos/<nombre>" --sala 0-<fin sala inicial>,<inicio sala final>-<total>`
   - **Ritmo automático:** `Video(genero=…)` fija los segundos por cambio (ESTILO §5) y el motor agrega micro-acentos donde falten; `revisar.py` falla si queda un hueco mayor, con el plano y el arreglo.
   - **Coherencia automática:** avisa de personajes sin ficha de continuidad, Espectador fuera de la sala, fichas a menos de 10 s y falta de paleta.
   - Corregir **todo lo que el script marque antes de mirar la hoja**; después mirar `revision.jpg` una vez contra §7.1 y el registro de errores. Máx. 2 rondas. Enviar la hoja al usuario y esperar aprobación.
5. **Exportar** (un comando, en segundo plano; render + validación + vista previa liviana):
   `python3 -I "videos tiktok/motor/exportar.py" "videos tiktok/motor/proyectos/<nombre>" <nombre> --sala ...`
   Si falla solo por quietud en un tramo, subir el movimiento de ese plano y exportar de nuevo. Copiar `instrucciones/<nombre>/publicacion.txt` a `exportables/<nombre>.txt`, commit y push del MP4 y el proyecto. Enviar la vista previa liviana.

## Reglas que no se negocian (detalle en ESTILO.md)

- **Acabado:** 2D con volumen, todo en código. Sin fondos con IA ni pintura digital (descartados por el usuario).
- **Firma:** sala de cine al inicio (gancho en pantalla desde el segundo 0) y al final (tarjeta del título en «Se trata de»). **El Espectador solo aparece en la sala.**
- **Duración:** 61 s mínimo, 70-90 s objetivo. **Voz:** Alex (`em_alex`), generada; la del usuario solo si la entrega.
- **Texto en pantalla:** solo palabras de énfasis (banner) en la palabra exacta. Sin subtítulos continuos.
- **Imagen:** personas con volumen y sentadas en algo; escala real; nada quieto >3 s; colores vivos; nada ajeno al video dentro del cuadro; reglas de la sección 3 de `guion-pelicula` (sin caras reales, sin menores, sin spoilers).
- Texto, color y estructura los define Claude desde el guion; el usuario aprueba la hoja.

## Referencias y estilo

- Referencia nueva: copiarla a `referencias/`, medir con `hyperframes measure cuts|look` y una hoja `ffmpeg fps=1/3,tile=5x5`, anotar en `referencias/GUSTOS.md` solo lo que el usuario dijo que le gusta, y llevar la regla medible a `ESTILO.md` (subir versión).
- Error nuevo que marque el usuario: corregirlo en todo el video y sumarlo al registro de `ESTILO.md` §7.2.

## Entorno

- Contenedor nuevo: `bash "videos tiktok/motor/instalar.sh"`.
- Comandos de HyperFrames con `NODE_USE_ENV_PROXY=1` (los scripts ya lo ponen).
- Problemas técnicos conocidos y soluciones: `references/notas-tecnicas.md`.
