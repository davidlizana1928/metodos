---
name: "resenas-cine-tiktok"
description: "Genera reseñas de películas o series para TikTok (ficha verificada, guion de voz, guion visual en .txt, textos, descripción y checklist) y revisa videos terminados. Usar al pedir «reseña de [título]»."
---

# Motor de reseñas de cine para TikTok

Produce el paquete completo de una reseña para una cuenta personal de TikTok dedicada 100% al cine (películas y series) y hecha 100% con IA. Claude investiga, escribe y entrega las piezas en `videos tiktok/instrucciones/<AAAA-MM-DD-titulo>/`; después la skill `video-resena-tiktok` genera la voz Alex, anima el video en 2D con volumen y lo exporta. El usuario aprueba y publica.

Las cifras viven solo en la sección 2. Las reglas que aplican a todo viven solo en la sección 3. El resto de la skill se remite a ellas.

Cada reseña mantiene la estructura característica del canal (firma, Espectador, orden del relato y reglas), pero la música, los textos de apoyo y el ritmo se adaptan a cada película, para que ninguna reseña se vea igual a otra.

## 1. Cuándo usar

- «Reseña de [título]»: paquete completo (secciones 4 a 9).
- El usuario sube un video terminado: revisión técnica (sección 10).
- El usuario trae datos de TikTok Studio: medición (sección 11).

Las reseñas se hacen solo cuando el usuario las pide explícitamente. No se proponen títulos ni calendarios por iniciativa propia.

## 2. Parámetros del canal (única fuente de cifras)

- Duración del video: 61 s o más, requisito de monetización indicado por el usuario. Objetivo: 70 a 90 s.
- Velocidad de la voz: 3,0 palabras por segundo con pausas (voz Alex, `em_alex`, medida el 28-11-2026 en Marjorie Prime: 241 palabras = 79,4 s).
- Extensión del guion: 215 a 280 palabras. Mínimo absoluto: 210.
- Duración estimada del guion: palabras ÷ 3,0.
- Pausas «…»: máximo 8 por guion, de 0,3 a 0,4 s cada una.
- Silencio máximo: 0,4 s en cualquier punto; 1 s al final, después de la pregunta espejo.
- Voz presente: 90% del video o más.
- Escenas: de 3 a 8 s cada una, con un cambio visual interno cada 2 a 3 s.
- Hashtags: exactamente 5.
- Fuentes por hecho de la trama: 2.
- Estilo visual: el de la imagen ancla del canal (sección 7.2).

## 3. Reglas no negociables

Aplican a todas las piezas: voz, imágenes, textos en pantalla, ficha, descripción, hashtags y comentario fijado.

1. Publicar siempre con la etiqueta de contenido IA, desde una cuenta personal (no de empresa).
2. Nunca nombrar personas reales famosas: actores, directores, cantantes ni otras figuras públicas. Si se pide reseñar una biografía o un documental centrado en una de ellas, avisar antes de escribir que no se puede hacer sin nombrarla.
3. Los nombres de personajes de ficción solo van en la descripción y los hashtags, nunca en la voz ni en los textos en pantalla.
4. Ningún material de la película: ni escenas, ni tráileres, ni pósters, ni banda sonora, ni versiones o remixes de su música.
5. En las imágenes: solo personas adultas con proporciones claramente adultas; sin caras reales ni parecidos con actores; sin personajes, logos ni símbolos reconocibles de la película; sin armas apuntando a personas.
6. No mencionar edades menores de 18 años ni relacionar a menores con muerte o violencia. Si la edad importa, reformular sin decirla («el día de tu cumpleaños» en vez de «cumples dieciséis»). Si la historia no se entiende sin decir que el protagonista es menor de edad, avisar antes de escribir.
7. Sin spoilers: nada posterior a la mitad de la historia (sección 5.4), ni en la voz ni en las imágenes.
8. Nunca pedir interacción a cambio de algo («like si…», «comenta para la parte 2»). Solo preguntas abiertas y reales.
9. Títulos en su versión para Chile (sección 4.4).
10. Cada hecho de la trama confirmado en 2 fuentes (sección 4).
11. Español latinoamericano neutro, sin modismos regionales ni jerga.
12. Si la historia toca un tema sensible, aplicar la sección 6.

## 4. Investigación y control de veracidad

### 4.1 Fuentes

- Primarias: IMDb, FilmAffinity, Letterboxd, Rotten Tomatoes, Wikipedia (en español o inglés) y la ficha oficial de la plataforma o la distribuidora.
- Secundarias: reseñas publicadas en medios reconocidos.
- Cada hecho necesita 2 fuentes independientes, y al menos una debe ser primaria. Si una fuente bloquea la lectura, usar otra de la lista. Nunca completar un dato de memoria.

### 4.2 Qué cuenta como hecho

Todo lo que la voz afirma sobre la historia: quién es el protagonista, dónde vive, qué ocurre, quién lo hace, en qué orden, las reglas del mundo y cualquier cifra.

### 4.3 Control de alucinaciones

- No inventar emociones, motivaciones, recuerdos, rasgos ni detalles del protagonista que las fuentes no indiquen. El encuadre dramático está permitido («Y lo peor es que…») siempre que no agregue hechos.
- No completar la historia con el libro, la saga, la versión original, teorías de fans ni interpretaciones del tráiler.
- Cifras, fechas y cantidades solo si aparecen en 2 fuentes. Si no, usar términos generales («millones», «cada año»).
- Si dos fuentes se contradicen, omitir el dato o usar su versión más general.
- Estrenos con poca información: usar solo la sinopsis oficial y reseñas ya publicadas. Si con eso no se alcanza el mínimo de palabras manteniendo la claridad, avisar al usuario y proponer esperar o elegir otra película. Nunca rellenar.

### 4.4 Título y ficha

- Título en Chile, en este orden de prioridad: 1) el nombre en la plataforma de streaming en Chile; 2) el título del estreno en cines en Chile; 3) el «también conocida como» de IMDb para Chile; 4) el título de FilmAffinity para Latinoamérica. Si en Chile se usa el título original, se usa tal cual.
- Registrar también el título original y el año.
- Plataforma en Chile: confirmada en 2 fuentes (la propia plataforma, JustWatch Chile u otra). Si no se confirma, marcarla como «no confirmada» y no ponerla en la descripción.
- Duración: si las fuentes difieren, informar ambas cifras.
- Series: se reseña la temporada 1, salvo que el usuario indique otra. La ficha agrega el número de temporadas y de episodios.
- La sinopsis y el guion se escriben con palabras propias; nunca se copian textos de las fuentes.

## 5. Guion de voz

### 5.1 Forma

- Una sola narración continua, en un solo bloque, sin títulos internos ni divisiones por clip.
- Segunda persona y tiempo presente de principio a fin: el protagonista es «tú».

### 5.2 Estructura y presupuesto de palabras

Las palabras por bloque son orientativas; manda el total de la sección 2. Las fórmulas de los bloques 1 y 8 son obligatorias y exactas. Las de los bloques 3 a 7 son recomendadas y pueden variar si suenan forzadas.

1. Gancho (20 a 25 palabras): empieza con «Imagina que…» y presenta la situación más extrema de la premisa dentro de las primeras 10 palabras (unos 3 s).
2. Mundo normal (25 a 30): quién eres, dónde vives, qué quieres o temes y las reglas del mundo.
3. Detonante (25 a 30): «Pero un día…» o «Pero este año…»; el hecho que rompe la normalidad.
4. Escalada (30 a 35): «Y lo peor es que…».
5. Segunda escalada (35 a 40): «Lo que no sabes es que…».
6. Transformación (25 a 30): el cambio de objetivo o de actitud que ocurre antes de la mitad de la historia («Llegaste para… y terminas…»).
7. Corte en suspenso (25 a 30): «Y justo cuando…»; se detiene en un momento anterior a la mitad de la historia.
8. Cierre (20 a 25): «Se trata de [Título en Chile]…» y la pregunta espejo.

### 5.3 Firma del canal

- Apertura: «Imagina que…» son siempre las primeras palabras.
- Cierre: «Se trata de [Título en Chile]…», sin variantes como «Esta película se llama» o «Se titula».
- Pregunta espejo: siempre empieza con «Si fueras tú, ¿» y plantea la decisión central del protagonista con dos opciones («Si fueras tú, ¿obedecerías… o te rebelarías?»). Nunca pregunta por hacerse daño, morir ni ejercer violencia.

### 5.4 Límite de spoilers

- Película: solo lo que ocurre hasta la mitad de su duración, aproximadamente.
- Serie: solo lo que ocurre hasta la mitad de la temporada reseñada.
- Nunca se revela el final, el giro principal, la identidad de un antagonista revelada después de la mitad ni la muerte de un personaje principal.

### 5.5 Claridad (prioridad máxima)

- Escribir para alguien que no conoce la película ni la saga. Si al terminar no entiende de qué trata, el guion falló, aunque suene dramático.
- Explicar las reglas del mundo en una o dos frases simples antes de usarlas: dónde ocurre, quién manda, qué está en juego y por qué es peligroso.
- Reemplazar los nombres propios del universo (lugares, instituciones, cargos, términos inventados) por palabras comunes: «la capital», «el gobierno», «el sorteo».
- Referirse a los personajes por su relación o su rol: «tu padre», «la mujer del ferry», «el presidente».
- Hechos concretos en vez de ideas abstractas: qué pasa, quién lo hace y qué consecuencia tiene. Nada de «vencer al sistema» sin decir cómo ni por qué.
- Cada pronombre con un referente claro: «desafiar al gobierno», no «desafiarlos».
- Una sola línea de historia, sin subtramas: quién eres, qué quieres, qué te lo impide, qué arriesgas y qué decides.
- El misterio está en cómo termina, nunca en de qué se trata.

### 5.6 Redacción

- Frases cortas, contrastes, y cada bloque termina con algo que obliga a seguir escuchando.
- El suspenso se construye con palabras, no con silencios. Las pausas «…» se usan según la sección 2.
- Sin adjetivos vacíos («increíble», «épica»).
- Si el guion queda bajo 220 palabras, se agrega información de la historia (contexto del mundo, una consecuencia concreta, un detalle de la escalada), nunca relleno ni silencio.

### 5.6 b Cómo explicar (estilo aprobado)

- El gancho trae la paradoja o el resultado dentro de «Imagina que…».
- Un hecho por frase, de 12 palabras o menos; cadena hecho → causa → consecuencia; giros con «pero».
- Cada frase tiene una imagen literal posible: lo que la voz nombra se puede dibujar en ese momento.
- Sin raya (—) ni estructuras «no es X, es Y».

### 5.6 c Hilo que retiene

Aplicar `videos tiktok/ESTILO.md` §6.2: una sola línea causal, una pregunta abierta en cada bloque, una escalada cada 10 a 15 s, y un detalle del inicio que vuelve en el clímax. Quitar toda frase que no cambie la historia.

### 5.7 Control antes de entregar

1. Contar las palabras y los «…», y calcular la duración estimada con la fórmula de la sección 2.
2. Prueba de claridad: responder, solo con el guion: ¿quién es el protagonista y dónde vive?, ¿qué quiere o qué teme?, ¿qué lo pone en peligro?, ¿qué tiene que decidir? Si una respuesta no queda clara, reescribir.
3. Respaldo: cada hecho del guion con sus 2 fuentes. Si un hecho no tiene respaldo, se elimina del guion.

## 6. Temas sensibles

Aplica cuando la historia trata de suicidio o autolesión, violencia sexual, abuso o trastornos de la conducta alimentaria.

- Presentarlo como una tragedia, nunca como solución, salida ni camino a algo mejor.
- Sin métodos, lugares, cantidades ni planes, ni en la voz ni en las imágenes.
- En las imágenes, solo consecuencias sociales (noticieros, homenajes con velas y flores, personas consolándose); nunca el acto, cuerpos ni lugares de riesgo.
- La pregunta espejo apunta a otra decisión del protagonista.
- La descripción incluye: «Si estás pasando por un momento difícil, en Chile puedes llamar gratis al *4141, las 24 horas.»
- Avisar al usuario que TikTok puede poner una advertencia o reducir el alcance del video. Nunca recomendar palabras en clave para esquivar la moderación.

## 7. Guion visual (archivo .txt)

### 7.1 Montaje con la voz primero

1. Grabar la voz completa en una sola toma.
2. Ponerla en el editor como una sola pista continua, sin cortarla ni separarla por escenas.
3. Ajustar cada escena a la duración de su frase, recortando o acelerando la imagen. La imagen espera a la voz, nunca la voz a la imagen. Si una escena dura más que su frase, se recorta la escena.

Las marcas de tiempo del .txt se calculan con la fórmula de la sección 2 y se presentan como aproximadas: manda la grabación real.

### 7.2 Identidad visual

- El Espectador: hombre adulto de unos 28 años, estilizado, pelo oscuro corto con los costados rebajados, barba ligera y chaqueta con capucha color mostaza anaranjado. Siempre de espaldas o de perfil, nunca de frente. No tiene nombre: representa a quien mira.
- La sala: cine vacío con butacas de terciopelo carmesí, un proyector arriba a la izquierda y la pantalla a la derecha. Pocas butacas grandes en primer plano (4 a 5 por fila) y menos hacia el fondo; la pantalla ocupa casi todo el ancho del cuadro. No llenar la sala de butacas.
- Estilo: 2D con volumen dibujado en código (ver `videos tiktok/ESTILO.md` §7). El guion visual describe escenas que se puedan armar con la biblioteca: interiores, exteriores, calles, personas de perfil, sentadas, de pie o arrodilladas, objetos simples. Evitar multitudes, animales, vehículos complejos y primeros planos de rostros.

### 7.3 Estructura fija

- Escena 1 (de 0 a 4 s): la sala con el Espectador de espaldas. Desde el segundo 0, la pantalla del cine ya muestra la primera imagen de la historia, que ilustra el gancho, y la cámara avanza hasta entrar en ella.
- Escenas intermedias: la historia. El Espectador aparece de espaldas, como testigo y sin intervenir, en 2 o 3 de ellas.
- Última escena: la cámara sale de la pantalla y vuelve a la sala para «Se trata de…»; la tarjeta del título aparece en ese momento.

### 7.4 Escenas clave

- Una escena por frase de la voz; dos frases cortas pueden compartir escena. La duración sigue la sección 2.
- Cada escena responde al menos una de estas preguntas: ¿dónde estamos?, ¿quién está?, ¿qué pasa?, ¿qué está en juego? Si no responde ninguna, se elimina.
- Dentro de cada escena hay sub-momentos a), b), c)…, uno cada 2 a 3 s (cantidad: duración ÷ 2,5, redondeada hacia arriba). Cada sub-momento es un movimiento de cámara, un elemento nuevo en el mismo lugar o un avance de la acción. Nunca es un corte a otro lugar ni un primer plano aislado.
- Detalles que informan: elementos del mundo que explican el contexto sin palabras, como guardias vigilando, pantallas que transmiten, cercas, contraste entre pobreza y lujo o multitudes mirando.
- Transiciones: la cámara atraviesa algo que conecta ambas escenas (una pantalla, una ventana, una puerta, un vehículo) o una forma coincide con la siguiente.

### 7.5 Prohibido en el guion visual

- Primeros planos o destellos en los ojos.
- Objetos sueltos sin contexto (una vela, un papel, unas manos).
- Símbolos abstractos que haya que interpretar (lentes en el cielo, iris, formas geométricas).
- Escenas vacías o sin información.
- Texto legible generado por la IA dentro de la imagen: todo texto se agrega en el editor.
- Destellos o fundidos sin motivo.
- Lugares, objetos o personajes del desenlace.

### 7.6 Ritmo de montaje

- Cada sub-momento cambia en un tiempo fuerte de la música elegida, dentro del rango de 2 a 3 s de la sección 2.
- En los contratiempos, el editor puede agregar acentos de montaje: un micro-zoom de 2 a 3%, una leve sacudida o la aparición de un texto de apoyo. Son decisiones del montaje: no se escriben en el guion visual y nunca son imágenes nuevas.

### 7.7 Escala y proporciones

Una imagen con tamaños incoherentes se rechaza aunque la historia funcione.

- Medidas de referencia: hombre adulto 1,75 m (hombros 0,45 m); mujer adulta 1,65 m; butaca de cine 0,55 m de ancho; pantalla de cine 12 m de ancho; puerta 2,0 m de alto; mesa 0,75 m; mostrador 1,0 m; auto 1,45 m de alto y 1,75 m de ancho.
- Los objetos de un mismo plano comparten escala. Ejemplo: un auto junto a una persona mide unas 0,83 veces su altura; si se ve más alto que la persona, o de menos de la mitad, está mal.
- El Espectador sentado: sus hombros miden unas 0,8 veces el ancho de una butaca de su misma fila.
- Una persona detrás de un mueble (mostrador, mesa, baranda) conserva su altura real y el mueble tapa la parte del cuerpo que corresponde.
- Para objetos sin medida en la lista, usar su medida real aproximada y declararla en la escena.
- Antes de entregar, revisar a mano cada escena con personas u objetos contra estas medidas. Cada escena del .txt indica en la línea ESCALA el tamaño relativo de sus elementos principales («el auto llega a la cintura de la persona», «la pantalla ocupa el ancho de la sala»).

### 7.8 Textos en pantalla

Todo texto se agrega en el editor, nunca dentro de la imagen generada.

- Tarjeta del título: banda oscura semitransparente centrada en la zona superior, bajo la barra de TikTok y lejos de los botones del lado derecho. El título en Chile en grande (hasta dos líneas); debajo y en pequeño, el título original y el año (solo el año si el título es el mismo). Entra con un fundido cuando la voz dice «Se trata de» y se mantiene hasta el final. Misma tipografía en todos los videos.
- Textos de apoyo: números o palabras clave que ayudan a entender sin sonido o que dan dinamismo («EN VIVO», «x2», «48 H»), nunca nombres. No hay una cantidad fija: se usan donde el relato los pide (un dato clave, una cifra, un giro) y duran lo necesario para leerlos. Una reseña puede no tener ninguno. Nunca tapan rostros, los botones del lado derecho ni el 20% inferior del cuadro, donde aparece la descripción. Formatos disponibles:
  - Banner de palabra clave: fondo rojo oscuro, texto blanco o crema en tipografía de peso Black, centrado en el tercio inferior (por encima del 20% inferior), con entrada y salida suaves de 0,15 s.
  - Sello sobre un objeto: el texto en un recuadro, rotado unos -8°, sobre el objeto o la etiqueta que nombra, con un leve zoom que se apaga.
  - Número junto a un objeto: el número en amarillo con contorno oscuro, al lado de lo que cuenta.

### 7.9 Formato del .txt

Texto plano, sin símbolos de formato, con esta plantilla:

```
GUION VISUAL
[Título en Chile] ([año]) / Duración aproximada m:ss / N escenas clave

NOTAS DE PRODUCCIÓN
- Tiempos aproximados, montaje con la voz primero, ritmo, estilo, el Espectador y las reglas de imagen de la sección 3.

PALETA Y RITMO
- Paleta de la película: acento, oscuro y claro (hex), según tono y género. Ritmo: segundos por cambio visual según ESTILO.md §5.

FICHAS DE INTERFAZ
- [frase exacta] → TÍTULO / 2 a 6 palabras (un dato de la historia; máx. una cada 10 s).

ELEMENTOS RECURRENTES
- [Objeto o lugar que se repite]: forma, colores, tamaño y en qué escenas aparece. Se dibuja idéntico cada vez (ESTILO.md §7.1 b).

DESCRIPTORES DE PERSONAJES
- [Rol]: edad adulta, pelo, ropa y rasgos distintivos, sin parecido con el actor. Se repite igual en cada escena para mantener la continuidad.

NOTAS DE SENSIBILIDAD
- Solo si aplica la sección 6.

VOZ: "[frase o frases exactas del guion]"

ESCENA n | m:ss-m:ss | [nombre breve]
a) ...
b) ...
DETALLES QUE INFORMAN: ...
ESCALA: ... (si la escena tiene personas u objetos)
TEXTO EN PANTALLA: [texto] (aprox. m:ss, hasta m:ss). Solo si corresponde.
TRANSICIÓN: ...
```

Control: las líneas VOZ, leídas en orden, reproducen el guion de voz completo, palabra por palabra.

## 8. Audio

- Voz: la genera la skill `video-resena-tiktok` con Alex (`em_alex`), frase por frase. Las pausas salen de los «…». El usuario no graba, salvo que lo indique.
- Música: se elige para cada película según su género, su tono y el ritmo del relato; no hay un tipo ni un tempo estándar. Puede cambiar de intensidad, o de pista, si el relato lo pide. Se agrega después de la voz, siempre por debajo de ella y sin letra que compita con la narración. Debe tener licencia de uso: «Sonidos comerciales» de TikTok, Pixabay Music (guardar una captura de la página de la pista) o una biblioteca de pago con licencia.
- Para cada reseña, proponer la música: estilo, tono, tempo aproximado, cómo acompaña cada tramo del relato y palabras clave para buscarla.

## 9. Entrega (orden fijo)

Guardar en `videos tiktok/instrucciones/<AAAA-MM-DD-titulo>/`: `ficha.txt`, `guion-voz.txt` (solo el texto que se lee, una frase por línea), `guion-visual.txt` y `publicacion.txt` (descripción, hashtags, comentario fijado). En el chat, mostrar solo la ficha breve, el guion de voz y los conteos; el resto va en los archivos. Luego seguir con `video-resena-tiktok` paso 2 (`nuevo.py`).

Ahorro: máximo 6 búsquedas web por reseña (2 fuentes por hecho, priorizando IMDb, FilmAffinity y Wikipedia); no repetir búsquedas ya hechas.


1. **Ficha verificada:** título en Chile, título original, año, género, duración, plataforma en Chile (o «no confirmada»), sinopsis de 3 o 4 líneas y fuentes.
2. **Guion de voz:** el bloque listo para copiar; debajo, las palabras, los «…» y la duración estimada; la prueba de claridad en 4 líneas; y el respaldo de cada hecho.
3. **Guion visual:** el .txt de la sección 7, enviado como archivo y no pegado en la respuesta.
4. **Texto en pantalla:** la tarjeta del título con su segundo de entrada estimado y, si el relato los pide, los textos de apoyo con su formato y su segundo, según la sección 7.8.
5. **Música:** la propuesta de la sección 8 para esta película.
6. **Descripción y hashtags:**
   - Plantilla: «[Título en Chile] ([año]) | [frase con el nombre del protagonista y la premisa] | reseña sin spoilers | [película o serie] de [género] en [plataforma] | qué ver en [plataforma]». Si el título original es distinto: «[Título en Chile] ([Título original], [año])». Sin plataforma confirmada, se omiten los dos tramos que la mencionan.
   - La línea de ayuda de la sección 6, si aplica.
   - Hashtags (5): #[TítuloSinEspacios] #reseñadepeliculas #peliculasrecomendadas #[género] #[plataforma]. Si el protagonista es muy conocido, #[NombreDelProtagonista] reemplaza a #peliculasrecomendadas.
7. **Comentario fijado:** una pregunta abierta y real («¿Qué película o serie reseño ahora?», «¿De qué plataforma quieres la próxima?»).
8. **Lista de revisión:**
   - Publicación: etiqueta IA activada; cuenta personal; comentario fijado publicado.
   - Duración y voz: 61 s o más; voz presente en el 90% o más; ningún silencio mayor al máximo de la sección 2; voz en una sola toma; música elegida para esta película y por debajo de la voz.
   - Guion: «Imagina que…» en el segundo 0; «Se trata de [Título]…» y «Si fueras tú, ¿…?» al final; prueba de claridad aprobada; hechos con 2 fuentes; sin spoilers; sin edades menores de 18.
   - Imagen: escenas clave sin relleno; Espectador al inicio y al final; transiciones con sentido; escala y proporciones coherentes; reglas de imagen de la sección 3 cumplidas.
   - Textos: tarjeta del título en su formato y posición; textos de apoyo solo donde aportan, sin tapar rostros ni botones; sin nombres de personas reales ni de personajes en voz o pantalla.
   - Descripción: título, género y plataforma; línea de ayuda si aplica la sección 6.
9. **Notas de riesgo (solo si aplica):** tema sensible, datos sin confirmar, plataforma no confirmada o riesgo de alcance.

## 10. Revisión técnica de un video terminado

Medir antes de opinar:

1. Con ffmpeg: duración, silencios (silencedetect a -35 dB y 0,35 s), porcentaje del video con voz, cada hueco mayor a 0,4 s con su segundo exacto y la velocidad real de la voz (palabras del guion ÷ segundos con voz).
2. Una hoja de fotogramas (uno cada 4 s) para revisar las reglas de imagen de la sección 3, la escala y las proporciones, el Espectador al inicio y al final, la tarjeta del título y los textos de apoyo.
3. Si la velocidad real se aleja más de 0,3 palabras por segundo de la referencia, proponer actualizar la sección 2.
4. Si hay huecos, entregar una versión recortada que deje cada silencio en 0,4 s, siempre que siga durando 61 s o más.

## 11. Medición de resultados

Con los datos de TikTok Studio por video (vistas, tiempo medio de reproducción, porcentaje que lo vio completo, origen del tráfico entre Para ti, Búsqueda y Perfil, términos de búsqueda, seguidores nuevos, comentarios y compartidos), analizar por grupos de 5 videos:

- Qué géneros, ganchos y extensiones de guion retienen más.
- Si la gente abandona en los primeros 3 segundos.
- Si los comentarios muestran confusión sobre la historia.

Proponer qué repetir y qué ajustar, y llevar a la sección 2 las cifras que queden como estándar.