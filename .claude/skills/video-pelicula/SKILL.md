---
name: video-pelicula
description: Crea el video de TikTok de una película (9:16, 70-90 s) en el estilo Sci-Fi Sitcom Toon de la librería lemo-opuscar, con voz Alex, subtítulos y música del estilo y la firma del canal (sala de cine, «Imagina que…», «Se trata de…»). Parte del guion de la skill guion-pelicula, valida ritmo y look de forma automática y exporta a «videos tiktok/exportables». Usar al pedir «video de [título]», «reseña y video de [título]», «analiza esta referencia» o «actualiza el estilo».
---

# Video película · Sci-Fi Sitcom Toon · modo eficiente

Meta: **5 videos al día sin saturar el uso**, con calidad profesional. Los scripts hacen el trabajo pesado; Claude escribe las escenas y decide. Estilo vigente: `videos tiktok/ESTILO.md` §0 (manda) + `~/lemo-opuscar/styles/scifi-toon/STYLE.md` (invariantes del dibujo).

## Presupuesto por video (no superarlo)

- **1 lectura** de `ESTILO.md` §0 y de `STYLE.md` por sesión. No leer el resto de la librería (AGENTS, DIRECTOR, demo) salvo que algo falle.
- **Máx. 3 hojas de revisión** mirada por video (`revision.jpg`, 270×480). Nunca abrir fotogramas a tamaño completo.
- **Máx. 2 rondas de corrección** antes de pedir aprobación; corregir todo junto.
- **Un solo render** (≈1,5 min), cuando el usuario aprueba la hoja. Sin borradores.
- **Respuestas cortas:** resultado, lo que falta y la pregunta (máx. ~12 líneas).

## Flujo (5 pasos)

0. **Sin guion:** usar la skill `guion-pelicula` (deja `ficha.txt`, `guion-voz.txt`, `guion-visual.txt` y `publicacion.txt` en `videos tiktok/instrucciones/<nombre>/`).
1. **Preparar** (contenedor nuevo): `bash "videos tiktok/motor/instalar.sh"` (instala también el motor toon y la librería).
2. **Crear el proyecto** (voz Alex + plantilla + `pelicula.js` con la firma armada):
   `python3 -I "videos tiktok/motor-toon/nuevo.py" <nombre> "videos tiktok/instrucciones/<nombre>/guion-voz.txt" "<TÍTULO EN CHILE>" <año> --genero <género>`
3. **Escribir `motor-toon/proyectos/<nombre>/pelicula.js`** (lo único que se edita por película):
   - `TITULO` (usar `\n` para partirlo), `SUB` (año), `GENERO`, `PALETA` (3 colores del guion visual) y `PORTAL` (3 colores, solo el portal los usa).
   - **Ficha de continuidad:** cada personaje como un objeto (`const PROTA = {piel, pelo, peinado, top, pant, chal, falda, barba, lentes…}`) usado siempre con `persona({...PROTA, x, y, pose, brazos, look, boca, ceja, lid, blink, temblor, holo})`.
   - **`ESCENAS`:** una función por lugar `(t, u) => { … }` con `cielo`, `ventana`, `sillon`, `silla`, `mesa`, `lampara`, `emisor`, `persona` y las primitivas de `toon.js` (`shape`, `fillOnly`, `stroke`, `ell`, `rr`, `rect`, `spline`, `dot`, `text`). Colores planos con sombra dura; paleta de 3-5 colores por lugar. Acción de los personajes con `window.q(t)` (12 fps).
   - **`PLANOS`:** `{frase, escena, cam: [cx, cy, zoomA, zoomB], wipe, tag: ['LUGAR · TIEMPO', 'dato'], musica, temblor, sfx: [[nombre, dt]]}`. El primer plano empieza en la frase 3 (antes va la sala); la sala final empieza sola en «Se trata de». `wipe: true` = remolino del portal al cambiar de lugar o tiempo; si no, corte duro. Un cambio visual cada ~ritmo del género (ESTILO §5): si un plano dura más, agregar dentro un gesto, un objeto o un movimiento.
   - Gramática del estilo: primer plano de reacción después de cada imagen absurda, `temblor` en la palabra clave, `musica: 'silencio'` en la revelación.
   - Referencia completa: la `pelicula.js` de ejemplo en `motor-toon/plantilla/` y las de `motor-toon/proyectos/*/`.
4. **Revisar** (≈5 s: eventos + fotogramas + ritmo + look + hoja):
   `python3 -I "videos tiktok/motor-toon/revisar.py" "videos tiktok/motor-toon/proyectos/<nombre>"`
   Corregir primero lo que el script marque; después mirar `revision.jpg` una vez contra ESTILO §0, §7.1 b/c y el registro de errores. Enviar la hoja al usuario y esperar aprobación.
5. **Exportar** (≈1,5 min; render + mezcla + validación + vista previa):
   `python3 -I "videos tiktok/motor-toon/exportar.py" "videos tiktok/motor-toon/proyectos/<nombre>" <nombre>`
   Copiar `instrucciones/<nombre>/publicacion.txt` a `exportables/<nombre>.txt`; commit y push del MP4, el proyecto y las instrucciones; enviar `final-liviano.mp4`.

## Reglas que no se negocian

- **Estilo:** Sci-Fi Sitcom Toon (ESTILO §0). Nunca copiar personajes, colores, frases ni objetos de series existentes; nunca escribir el nombre de esas series.
- **Firma:** sala de cine al inicio y al final; el Espectador solo en la sala; título en «Se trata de».
- **Duración:** 61 s mínimo, 70-90 s objetivo. **Voz:** Alex, generada.
- **Subtítulos** del estilo en todo el video; **música y efectos** sintetizados.
- **Contenido:** reglas de `guion-pelicula` §2 (sin caras reales ni nombres de personas reales, sin menores, sin spoilers).

## Referencias y estilo

- Referencia nueva: copiarla a `referencias/`, medir con `npx hyperframes measure cuts` y una hoja `ffmpeg fps=…,tile=8x3`, anotar en `referencias/GUSTOS.md` solo lo que el usuario dijo que le gusta y llevarlo a `ESTILO.md` como regla medible.
- Error nuevo: corregirlo en todo el video y sumarlo al registro de `ESTILO.md`.
- El motor anterior (2D con volumen en HyperFrames: `videos tiktok/motor/`) queda archivado; solo se usa si el usuario lo pide. Notas técnicas: `references/notas-tecnicas.md`.
