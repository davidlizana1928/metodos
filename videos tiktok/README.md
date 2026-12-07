# Videos TikTok

- 📝 **instrucciones/**: material en bruto. Una subcarpeta por video (`instrucciones/AAAA-MM-DD-titulo/`) con guion, voz grabada, imágenes, música y notas.
- 🎯 **referencias/**: videos que te gustan. Anota en `referencias/GUSTOS.md` qué te gusta de cada uno.
- ✅ **exportables/**: MP4 final aprobado, con su descripción y hashtags en un `.txt` al lado.
- 🎨 **ESTILO.md**: el estilo de la casa. Se actualiza con cada referencia y cada corrección.
- ⚙️ **motor-toon/**: Sci-Fi Sitcom Toon (lemo-opuscar). Motor predeterminado.
- ⚙️ **motor/**: HyperFrames (HeyGen) + Remotion, 2D con volumen. Motor de respaldo: solo si el toon se cae por una falla técnica (nunca por validación). En un contenedor nuevo, `bash "videos tiktok/motor/instalar.sh"` instala los dos.
- 📦 **skills-cuenta/**: las skills de la cuenta de claude.ai, un .md por skill (ver abajo).

Skills (en `.claude/skills/`): `creador-tendencias` (orquesta el lote de 2 videos al día: ideas, evaluación, guion y video), `guion-pelicula` (guion) y `video-pelicula` (video).

- 📈 **tendencias/**: lo que tú dejas para el análisis (capturas, hashtags, enlaces). Ver `tendencias/README.md`.
- 🧾 **historial.md**: lo ya publicado. La skill lo lee para no repetir películas, series ni ángulos.
- 🎙️ **voz-alex.md**: perfil de voz del narrador Alex para las skills `yt-*` (lo usa `yt-script` sin pedir videos).

Skills para la cuenta de claude.ai: `skills-cuenta/guion-pelicula.md`, `skills-cuenta/video-pelicula.md` y `skills-cuenta/motor-toon.md` (un archivo por skill). Se regeneran con `python3 -I "videos tiktok/skills-cuenta/construir.py"`.
