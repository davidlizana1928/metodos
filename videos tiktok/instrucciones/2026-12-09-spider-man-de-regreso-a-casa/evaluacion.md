# Spider-Man: De regreso a casa (2017) · 2026-12-09 08:55

## Pedido
Video pedido por el usuario: «máximo nivel de detalle y coherencia», con **especial rigurosidad en las referencias a Marvel**.
- Misma saga que *Spider-Man: Un nuevo día* (video del 2026-12-03): la regla de no repetir saga se salta solo porque el usuario lo pidió. `registro.py reservar` la rechazaba por la saga; la reserva se anotó a mano con «(pedido del usuario)».
- Formato fijo. Por la regla 80/20 tocaba variable, pero `validar_guion.py` solo acepta el formato fijo.

## Ficha
- Título en Chile: Spider-Man: De regreso a casa · Original: Spider-Man: Homecoming · 2017 · película · acción y comedia de superhéroes (Marvel Studios y Sony).

## Rigurosidad Marvel: datos verificados
Verificado con búsqueda web (Wikipedia y prensa de 2017):
- Toomes y su equipo de rescate pierden el contrato de limpieza ante el Departamento de Control de Daños (Stark y el gobierno) y fabrican y venden armas con tecnología chitauri. ✅
- El núcleo de energía es una granada chitauri inestable; explota en el Monumento a Washington y deja a Ned y a los del decatlón atrapados en el ascensor; Peter los salva, también a Liz. ✅
- El Buitre lo levanta y lo deja caer en un lago; lo rescata una armadura de Stark. ✅
- Ned lo descubre en su habitación: Peter entra por la ventana, camina por el techo y Ned suelta la esfera de bloques (Estrella de la Muerte de juguete). ✅
- Peter y Ned quitan el «Protocolo de rueditas» y despiertan funciones ocultas y la inteligencia artificial del traje. ✅
- El ferry de Staten Island se parte en dos; llega Stark a repararlo y luego le quita el traje. ✅
- **Descartado por dudoso:** la cifra de 576 combinaciones de telaraña solo aparece confirmada en los tráilers (otro tráiler decía 78). El gancho que la usaba empataba en 57 puntos y se cambió por uno con datos seguros.
- **Descartado por spoiler:** quién abre la puerta de la cita (el giro del baile) y el final en la playa.
- Sin nombres de personajes ni de actores en voz o pantalla. Solo el título de la obra y «Marvel» en la tarjeta del título.

## Ideas (pedido directo del usuario: no hubo lote)
- Spider-Man: De regreso a casa (2017): 15 años, un traje de millonario y nadie te deja ser héroe · 23+16+10+15+9+10 = **83** ✅ (novedad baja: misma saga que el 03-12).

## Gancho (ganchos.py)
- Ronda 1: máx. 54. Ronda 2: 57 (con «576 telarañas»). Ronda 3, solo con datos verificados:
  - 57 · Imagina que tienes 15 años, superpoderes, un traje de 1 millonario y nadie te deja ser héroe. ✅
  - 54 · Imagina que tienes 15 años, un traje que te regaló 1 millonario y nadie te deja ser héroe.
  - 54 · Imagina que tienes 15 años, un traje de alta tecnología y nadie te deja ser héroe.
  - 54 · Imagina que tienes 15 años, un traje de millonario y nadie te deja ser héroe.
  - 54 · Imagina que tienes 15 años, peleaste junto a los héroes más famosos y nadie te deja ser héroe.

## Firma visual (reconocer la obra sin nombrarla)
- **Paleta:** rojo y azul del traje, rojo y dorado de la armadura, verde de las gafas del villano y morado de la tecnología alienígena.
- **Lugares** (nuevos en el motor: `monumento`, `ferry`):
  - `pista`: el aeropuerto de la gran pelea entre héroes.
  - `aula`: la escuela de ciencias.
  - `calle` y `ciudad`: Queens, Nueva York.
  - `dormitorio`: la habitación de Peter.
  - `monumento`: el gran obelisco de Washington con el anillo de banderas.
  - `ferry`: el ferry naranja de noche, con la ciudad y la estatua de la antorcha al fondo.
- **Personajes (fichas de rasgos):**
  - Tú, el héroe araña (`arana`): máscara roja que cubre la cabeza, grandes ojos blancos, red negra de telaraña, araña negra en el pecho (sin disco), piernas azules, guantes y botas rojos. → `ficticio mascara estampado=telarana emblema forma=arana guantes botas` (6 rasgos).
  - Tu disfraz casero (`arana_casero`): sudadera roja con capucha, gafas sobre la máscara, araña negra dibujada, pantalón azul de buzo. → `ficticio mascara lentes capucha emblema forma=arana guantes`.
  - El millonario de la armadura (`blindado`): armadura roja con placa facial dorada, ojos blancos que brillan y reactor celeste en el pecho. → `ficticio armadura careta careta2 reactor brillo guantes botas`.
  - El hombre de las alas (`buitre`): casco oscuro con gafas verdes brillantes, chaqueta de aviador café con cuello de piel, alas mecánicas de cuchillas con turbinas. → `ficticio yelmo brillo alasMec saco cuello guantes botas`. Sin casco (`toomes`): pelo gris y la misma chaqueta.
  - Los ladrones: caretas de goma de héroes (verde con pelo negro, azul).
  - Tu mejor amigo (`amigo`), la capitana del decatlón (`capitana`), el guardaespaldas de traje y corbata (`guardaespaldas`).
- **Objetos (nuevos en el motor):** `cajero` (cajero atacado con el golpe morado), `restos` (escombros con metal alienígena), `nucleo` (núcleo morado), `bloques` (esfera de bloques de juguete), `grieta` (cubierta del ferry partida en dos).
- **Escenas:** la pelea en el aeropuerto; el asalto al cajero con máscaras de héroes; el amigo que lo descubre en el techo; trepar el obelisco; el ferry partido en dos; el traje casero.
- Alude sin copiar: sin logos, sin nombres y sin diseños exactos (araña simplificada, placa facial simplificada, alas genéricas).

## Momentos clave (detalle sin spoiler)
Pedido del usuario: explicar lo importante de la obra, sin spoiler.
- **Seguro, contado con detalle (frases 11-13):** el rescate en el monumento de Washington. La pieza alienígena explota, los amigos quedan en el ascensor, trepas 169 metros por fuera, entras por una ventana y atrapas el ascensor que cae.
- **Seguro, contado con detalle (frases 14-17):** el ferry partido en dos. Unes las mitades con telarañas, la cubierta se sigue abriendo, llega el millonario y te quita el traje con su lección: «si sin él no eres nada, no deberías tenerlo».
- **Tema:** ser héroe sin el traje (frase 17 y la pregunta final).
- **Spoilers omitidos:**
  - quién abre la puerta de la casa de la cita (la identidad del villano);
  - la pelea final en el avión y la playa;
  - la tía que descubre quién es el héroe;
  - la oferta de unirse al equipo de héroes;
  - las escenas poscréditos.

## Hilo (causa y efecto) [lugar]
1. Porque peleaste junto a los héroes, el millonario te dio tu uniforme. [pista]
2. Porque te piden esperar su llamada, vuelves a la escuela. [calle → aula]
3. Porque unos ladrones usan armas alienígenas, descubres al hombre con alas que las vende y su motivo. [ciudad]
4. Porque lo persigues, te suelta desde lo alto y la armadura vacía te rescata; tu amigo descubre tu secreto. [ciudad → dormitorio]
5. Porque una pieza alienígena explota en Washington, trepas el monumento y atrapas el ascensor. [monumento]
6. Porque el arma parte el ferry en dos, unes las mitades y el millonario te quita el traje con su lección. [ferry → ciudad]
7. Porque solo te queda tu disfraz casero, vas igual al baile. [dormitorio]
8. Corte: tocas el timbre de tu cita… [calle]
