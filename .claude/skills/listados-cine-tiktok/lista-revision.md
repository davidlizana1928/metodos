# Lista de revisión antes de publicar

Ejecutar: `python3 .claude/skills/listados-cine-tiktok/validar_carrusel.py "videos tiktok/instrucciones/AAAA-MM-DD-listado-tema"`. Debe salir **APTO** o **APTO con avisos**; los avisos se revisan a mano.

**Datos**
- [ ] Cada nota tiene al menos 2 fuentes y fecha de consulta del día. Si tiene una sola, confirmar en la app de IMDb.
- [ ] Títulos en su versión de Chile y Sudamérica.
- [ ] Plataforma verificada en 2 fuentes, o la descripción no la menciona.
- [ ] Ningún tema sensible sin aviso (menores en peligro, violencia explícita).

**Orden y textos**
- [ ] 10 películas, de #10 a #1, de menor a mayor nota.
- [ ] La cifra del gancho es 10.
- [ ] Título del carrusel, descripción y comentario generados con `generar_descripcion.py`.

**Imágenes**
- [ ] Cada fondo tiene el estilo de su película: técnica, paleta y luz propias, sin el look genérico del canal.
- [ ] Ningún fondo tiene letras, logos, emblemas ni personajes reconocibles.
- [ ] Ninguna imagen oficial de la película ni rostros de actores.
- [ ] La franja del texto (30 % a 55 % del alto) está despejada.
- [ ] Las 11 PNG miden 1080 x 1920.

**Publicación**
- [ ] Etiqueta de contenido IA activada.
- [ ] Audio instrumental de Sonidos comerciales, sin banda sonora de las películas.
- [ ] Comentario fijado publicado.
