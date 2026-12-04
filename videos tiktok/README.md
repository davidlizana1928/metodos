# Videos TikTok

- 📝 **instrucciones/**: material en bruto. Una subcarpeta por video (`instrucciones/AAAA-MM-DD-titulo/`) con guion, voz grabada, imágenes, música y notas.
- 🎯 **referencias/**: videos que te gustan. Anota en `referencias/GUSTOS.md` qué te gusta de cada uno.
- ✅ **exportables/**: MP4 final aprobado, con su descripción y hashtags en un `.txt` al lado.
- 🎨 **ESTILO.md**: el estilo de la casa. Se actualiza con cada referencia y cada corrección.
- ⚙️ **motor-toon/**: Sci-Fi Sitcom Toon (lemo-opuscar). Motor predeterminado.
- ⚙️ **motor/**: HyperFrames (HeyGen) + Remotion, 2D con volumen. Motor de respaldo: solo si el toon se cae por una falla técnica (nunca por validación). En un contenedor nuevo, `bash "videos tiktok/motor/instalar.sh"` instala los dos.
- 📦 **skills-cuenta/**: copia en .zip de las skills de la cuenta (iguales a las de `.claude/skills/`).

Skills (en `.claude/skills/`): `guion-pelicula` (guion) y `video-pelicula` (video).

Skills para la cuenta de claude.ai: `skills-cuenta/guion-pelicula.md`, `skills-cuenta/video-pelicula.md` y `skills-cuenta/motor-toon.md` (un archivo por skill). Se regeneran con `python3 -I "videos tiktok/skills-cuenta/construir.py"`.
