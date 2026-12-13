# Krampus (2015) · encargo del usuario · 13-12-2026 05:46

## Tendencias
- Obra elegida por el usuario (encargo del 13-12), no por ranking. No se corrió yt-viral ni búsquedas de tendencias en esta ejecución: sin datos de tendencias verificados.
- Temporada: diciembre, Navidad (regla de §4 c). La obra calza de lleno con el tema, así que «Navidad» y «Papá Noel/Santa» entran en la descripción.

## Idea y autocrítica
- Puntaje: solo se puntúa la obra encargada (eligió el usuario). Gancho con cifra («3 días antes de Navidad») y regla del mundo (la criatura castiga a quien pierde el espíritu navideño).
- Riesgo 1: el protagonista es un niño. Se resuelve sin violencia en cuadro: las criaturas amenazan pero nadie es atacado en pantalla, y nada de quién desaparece.
- Riesgo 2: los juguetes asesinos y las desapariciones son spoilers del segundo y tercer acto. Se cuentan solo los regalos que nadie compró y las galletas que se mueven, sin víctimas.

## Ganchos (ganchos.py)
1. «Tres días antes de Navidad, rompes tu carta a Santa y la tiras por la ventana.» · cifra · 66 (ganador)
2. «¿Qué pasa si dejas de creer en la Navidad tres días antes?» · pregunta
3. «Imagina que tu familia se burla de tu carta a Santa en plena cena.» · imagina (usado como frase 2)
- Ranking completo en `ganchos.txt`.

## Ficha
- Krampus · original: Krampus · 2015 · película · comedia de terror navideña.
- Fuentes: https://en.wikipedia.org/wiki/Krampus_(film) · https://decine21.com/peliculas/krampus-32151 · https://www.imdb.com/title/tt3850590/

## Ficha experta (uso interno, nunca en la voz)
- Acto 1: tres días antes de Navidad, el niño ve cómo sus primos se burlan de su carta a Santa; la rompe y la tira por la ventana. Esa noche una tormenta de nieve deja el barrio sin luz.
- Acto 2: el padre encuentra casas en ruinas; algo bajo la nieve casi arrastra al tío; tapan las ventanas; aparecen regalos que nadie compró, juguetes y galletas de jengibre vivos; la abuela cuenta que de niña invocó a la criatura, que se llevó a su pueblo.
- Acto 3 (no se cuenta): la criatura sale de la chimenea y se lleva a la familia; el niño se ofrece a cambio; el final en Navidad y el adorno que revela que siguen vigilados.
- Seguros contados: carta rota (1-3), tormenta y apagón (4-5), casa en ruinas (6), algo bajo la nieve (7), ventanas tapadas (8), regalos y galletas (9-10), historia de la abuela (11-13).
- Insinuado: algo se mueve en la chimenea (15). Spoilers: quién desaparece, qué sale de la chimenea, el final.

## Rigurosidad
- Verificado en Wikipedia: tres días antes de Navidad, la carta leída en burla y tirada por la ventana, la tormenta y el apagón, la casa en ruinas, el monstruo bajo la nieve que ataca al tío, las ventanas tapadas, los regalos de la criatura, las galletas de jengibre vivas, la historia de la abuela y la descripción de la criatura (cuernos de cabra, pezuñas, garras, máscara con barba).
- Descartado: cadenas y campana en el techo (no confirmadas); la persecución de la hermana y las víctimas menores (spoiler y menores).

## Tratamiento
- Comedia de terror: noche y tormenta, temblor en los sustos, planos cerrados en la casa sitiada; la cena en caos da el toque de humor.

## Ambiente
- Sala: luz de chimenea tras el apagón. Calle: nieve, silencio y casas sin luz. Pueblo de la abuela: pueblo de cuento nevado de noche.

## Retención
- Cifra en 2 s (3 DÍAS). Regla del mundo: castiga a quien pierde el espíritu navideño. Protagonista ancla: el niño. Kickers: IMAGINA QUE…, EL DETONANTE, LO PEOR, EL PROBLEMA, SI FUERAS TÚ. Promesa (frase 3: alguien escucha ese deseo) pagada en el estribillo (frase 14: todo empezó con ese papel roto, retoma «ventana»). Cierre en bucle: la pregunta final retoma «Santa» de la frase 1.

## Segunda validación (guion-pelicula)
1. Claridad ✅ (niño que pierde la fe, la criatura que castiga, qué decidir: seguir creyendo).
2. Reglas del mundo antes de usarse ✅; la carta del inicio vuelve en el estribillo.
3. Pregunta abierta y escaladas ✅.
4. Imagen literal ✅.
5. Ritmo de terror ✅ (frases cortas hasta el susto).
6. Personaje icónico descrito sin nombre ✅.
7. Contenido ✅: niño protagonista sin violencia en cuadro; nadie menor ligado a muerte; sin pedir interacción a cambio.
8. Datos con fuente ✅.

## Validación
- `validar_guion.py`: guion ok (226 palabras, 18 frases, 6 insertos).
- `construir.py --sin-render`: cuadros ok (18 frases, 0 avisos). Voz 69,3 s · video 71,3 s · luz media 104 · saturación 25.
- `check.json`: 10 «text_occluded» en t = 59,445 s, en la entrada con fundido de la tarjeta del título (una sola muestra, heldMs 0). Es un efecto del muestreo: en el cuadro f16 el título se lee completo.

## Validación de ambiente
1. Escenarios ✅: sala con chimenea, calle nevada sin luz y pueblo de la abuela nevado de noche.
2. Lo característico se ve ✅: nieve, tablas en las ventanas, árbol con regalos y chimenea encendida.
3. Personajes por ambiente ✅: el niño (pelo rizado, chaleco verde) es igual en todo el video y la abuela lleva su saco morado y su pañuelo verde.
4. Tiempo y clima ✅: la tormenta y la noche siguen a la voz; la cena y el cierre van de día.
5. Paleta ✅: rojos y verdes navideños, naranja de chimenea y azul de noche.

ambiente y personajes: ok

## Revisión visual (contactos.jpg)
- Cena (f02): el tío con gorra verde y el niño se ven completos; el inserto «Esa carta» no tapa ninguna cara.
- Galletas (f10): la galleta con colmillos está a la vista sobre la mesa, junto al niño y la mamá.
- Criatura (f11 y f12): cuernos, pezuñas, garras, máscara con barba y ojos naranjas; se distingue de un humano.
- Título (f16): KRAMPUS se lee sobre la noche del pueblo, con «2015 · película · terror».
- Prueba de reconocimiento: la criatura con cuernos, las galletas de jengibre que se mueven y la familia encerrada junto a la chimenea con nieve.
- Sin spoilers: nada del abismo ni del final.

revisión visual: ok

## Autoevaluación de cuadros
- f01 gancho (carta rota en la ventana): 9
- f02 cena y burla: 9
- f04 tormenta y apagón: 9
- f06 casa en ruinas: 9
- f09 regalos bajo el árbol: 9
- f10 galletas que se mueven: 8
- f12 la criatura: 10
- f15 «Y justo cuando…» (la chimenea): 9
- f16 título: 9
- f18 pregunta final: 9
- Promedio: 9,0

## Revisión del MP4
- Hoja cada 2 s: sin caras tapadas ni textos que se pisen; la tarjeta del título se lee. Duración 71,4 s.

## Publicación
- Ranking (title.py): «Tres días antes de Navidad, dejas de creer en Santa. ¿Qué harías?» 66 · «Regalos que nadie compró aparecen bajo tu árbol. ¿Los abrirías?» 66 · el resto, 62.
- Primera línea: Tres días antes de Navidad, dejas de creer en Santa. ¿Qué harías?
- Portada: KRAMPUS · 2015
- Descripción: Tres días antes de Navidad, dejas de creer en Santa. ¿Qué harías? 🎄 Una de las películas recomendadas de terror para esta Navidad: una tormenta entierra el barrio, aparecen regalos que nadie compró y una criatura castiga a quien pierde el espíritu de las fiestas. Krampus (2015), con la familia Engel y la abuela Omi.
- Hashtags: #fyp #krampus #movies #recommendations #terror
- Comentario fijado: ¿Seguirías creyendo en Santa después de esto? ¿Sí o no? 🎅 En mi perfil hay más películas recomendadas.
