/* Recuperatorios del primer parcial 2024 (carpeta «Parciales resueltos» de la cátedra). */
(function () {
  const { html, m, M, pasos } = NEW;

  NEW.examen({
    id: 'p1-2024-k-rec2', parc: 'p1', tipo: 'recup', orden: 16, fecha: '2024-08-08', short: '2024 · 2.º recup. 1K1-1K2',
    title: 'Segundo recuperatorio del primer parcial · 2024 · Comisiones 1K1 y 1K2', sub: 'Velocidad media de un viaje, tres bloques unidos por cuerdas y pelota lanzada horizontalmente.',
    temas: ['Velocidad media', 'Dinámica de bloques', 'Tiro horizontal'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'El viaje de A a B', lab: 'mruv',
        enun: html`<p>Una mujer conduce desde el lugar A hasta el lugar B por un camino recto. Durante los primeros 80 minutos conduce a una rapidez media de 90 km/h. A continuación se detiene durante 15 minutos. Continúa su viaje a 75 km/h durante 45 minutos. Después conduce a 105 km/h durante 2,25 h y llega a su destino. a) Calcule la velocidad media entre A y B. b) Si en vez de 15 minutos se hubiera detenido durante 2 horas, ¿cuál hubiera sido la velocidad media entre A y B?</p>`,
        resp: html`<p>a) 90 km/h (90,1 en la resolución de la cátedra). b) 65,1 km/h (65,2 km/h).</p>`,
        sol: pasos([['Distancias de cada tramo', html`${M`d_1 = 90 \cdot \tfrac{80}{60} = 120 \u{km} \quad d_2 = 0 \quad d_3 = 75 \cdot 0{,}75 = 56{,}25 \u{km} \quad d_4 = 105 \cdot 2{,}25 = 236{,}25 \u{km}`}${M`d_{total} = 412{,}5 \u{km}`}`], ['a) Tiempo total', html`${M`t = 1{,}33 + 0{,}25 + 0{,}75 + 2{,}25 = 4{,}58 \u{h} \;\Rightarrow\; v_m = \frac{412{,}5}{4{,}58} = 90 \u{km/h}`}`], ['b) Con 2 h de parada', html`${M`t = 1{,}33 + 2 + 0{,}75 + 2{,}25 = 6{,}33 \u{h} \;\Rightarrow\; v_m = \frac{412{,}5}{6{,}33} = 65{,}1 \u{km/h}`}`]]) },
      { titulo: 'Tres bloques y dos poleas', lab: 'poleas',
        enun: html`<p>En el sistema de la figura no hay rozamiento y las cuerdas son ideales. Un bloque de 3 kg está sobre la mesa; de la cuerda izquierda cuelga un bloque de 6 kg y de la derecha uno de 1 kg. Calcule: a) el módulo de la aceleración de los bloques; b) la tensión de la cuerda izquierda; c) la tensión de la cuerda derecha.</p>`,
        resp: html`<p>a) 4,9 m/s². b) 29,4 N. c) 14,7 N.</p>`,
        sol: pasos([['Todo el sistema se mueve hacia el lado del bloque de 6 kg', html`${M`a = \frac{(6 - 1)\,g}{6 + 3 + 1} = \frac{49}{10} = 4{,}9 \u{m/s²}`}`], ['Cuerda izquierda (bloque de 6 kg)', html`${M`T_1 = 6\,(9{,}8 - 4{,}9) = 29{,}4 \u{N}`}`], ['Cuerda derecha (bloque de 1 kg, que sube)', html`${M`T_2 = 1\,(9{,}8 + 4{,}9) = 14{,}7 \u{N}`}`]]) },
      { titulo: 'Pelota desde la azotea', lab: 'tiro3d',
        enun: html`<p>Una pelota se lanza horizontalmente desde la azotea de un edificio de 35 m de altura y golpea el suelo en un punto a 80 m de la base. Encuentre: a) el tiempo que la pelota permanece en vuelo; b) su velocidad inicial; c) el módulo de la velocidad de la pelota justo antes de golpear el suelo.</p>`,
        resp: html`<p>a) 2,67 s. b) 30 m/s. c) 39,8 m/s.</p>`,
        sol: pasos([['a) Caída libre vertical', html`${M`t = \sqrt{\frac{2 \cdot 35}{9{,}8}} = 2{,}67 \u{s}`}`], ['b) Horizontal con MRU', html`${M`v_0 = \frac{80}{2{,}67} = 30 \u{m/s}`}`], ['c) Velocidad de impacto', html`${M`v_y = g t = 26{,}2 \u{m/s} \qquad v = \sqrt{30^2 + 26{,}2^2} = 39{,}8 \u{m/s}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p1-2024-k-rec', parc: 'p1', tipo: 'recup', orden: 17, fecha: '2024-07-30', short: '2024 · Recup. 1K1-1K2',
    title: 'Recuperatorio del primer parcial · 2024 · Comisiones 1K1 y 1K2', sub: 'Auto contra camión, tiro libre de Messi y Lautaro, fuerza normal en un ascensor y disco rígido de una PC.',
    temas: ['Encuentro MRU-MRUV', 'Tiro oblicuo', 'Dinámica del ascensor', 'Movimiento circular'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo). El enunciado salta del inciso b al c: aquí se resuelven los tres casos.',
    problemas: [
      { titulo: 'El auto que arranca y el camión', lab: 'encuentro',
        enun: html`<p>Un auto está detenido esperando que cambie la luz roja de un semáforo. Cuando la luz cambia a verde, el auto acelera uniformemente durante 5 s a razón de 2,5 m/s², después de lo cual se mueve con velocidad constante. En el instante en que el auto comenzó a moverse, un camión que se mueve en la misma dirección y sentido con movimiento uniforme de 8 m/s lo pasa. a) ¿En qué tiempo se encontrarán nuevamente el auto y el camión? b) ¿A qué distancia del semáforo? c) ¿Qué velocidad tendrá el auto en el momento de alcanzar al camión?</p>`,
        resp: html`<p>a) 6,9 s. b) 55 m. c) 12,5 m/s.</p>`,
        sol: pasos([['Al terminar la aceleración (t = 5 s)', html`${M`v = 2{,}5 \cdot 5 = 12{,}5 \u{m/s} \qquad x = \tfrac12\,2{,}5 \cdot 25 = 31{,}25 \u{m}`}`], ['Después, MRU del auto y del camión', html`${M`x_A = 31{,}25 + 12{,}5\,(t - 5) \qquad x_C = 8\,t`}`], ['Encuentro', html`${M`8\,t = 31{,}25 + 12{,}5\,t - 62{,}5 \;\Rightarrow\; t = 6{,}9 \u{s} \qquad x = 8 \cdot 6{,}9 = 55 \u{m}`}`], ['Velocidad del auto', html`${M`v = 12{,}5 \u{m/s}`}`]]) },
      { titulo: 'El tiro libre de Messi', lab: 'tiro3d',
        enun: html`<p>Messi ejecuta un tiro libre lanzando la pelota con una rapidez de 20 m/s y un ángulo de elevación de 30° respecto de la horizontal, con movimiento en un plano vertical. Lautaro Martínez corre a velocidad constante para alcanzar la pelota, partiendo al mismo tiempo que ella desde 18 m más adelante de la posición del tiro libre. Desprecie el rozamiento con el aire. a) ¿A qué velocidad deberá correr Lautaro para alcanzar la pelota justo cuando ésta llegue al suelo? b) ¿Cuánto fue el tiempo de vuelo de la pelota? c) ¿Cuánto se elevó la pelota?</p>`,
        resp: html`<p>a) 8,5 m/s. b) 2,04 s. c) 5,1 m.</p>`,
        sol: pasos([['Componentes', html`${M`v_{0x} = 20\cos30° = 17{,}3 \u{m/s} \qquad v_{0y} = 10 \u{m/s}`}`], ['b) Tiempo de vuelo', html`${M`t_v = \frac{2 v_{0y}}{g} = 2{,}04 \u{s}`}`], ['Alcance de la pelota', html`${M`R = 17{,}3 \cdot 2{,}04 = 35{,}3 \u{m}`}`], ['a) Lautaro recorre R − 18 m en ese tiempo', html`${M`v = \frac{35{,}3 - 18}{2{,}04} = 8{,}5 \u{m/s}`}`], ['c) Altura máxima', html`${M`h = \frac{v_{0y}^2}{2g} = \frac{100}{19{,}6} = 5{,}1 \u{m}`}`]]) },
      { titulo: 'Un hombre en un ascensor', lab: 'plano',
        enun: html`<p>Un hombre de 75 kg está apoyado sobre el piso de un ascensor. Calcule qué fuerza ejerce el ascensor sobre el hombre cuando: a) sube con velocidad constante; b) sube con una aceleración de 2,5 m/s²; c) baja con una aceleración constante de 2,5 m/s².</p>`,
        resp: html`<p>a) 735 N. b) 922,5 N. c) 547,5 N.</p>`,
        sol: pasos([['Segunda ley en la vertical (positivo hacia arriba)', html`${M`N - m g = m a \;\Rightarrow\; N = m\,(g + a)`}`], ['Los tres casos', html`${M`a = 0:\; N = 735 \u{N} \qquad a = +2{,}5:\; N = 75 \cdot 12{,}3 = 922{,}5 \u{N} \qquad a = -2{,}5:\; N = 75 \cdot 7{,}3 = 547{,}5 \u{N}`}`]]) },
      { titulo: 'El disco rígido', lab: 'circular',
        enun: html`<p>El disco rígido de una PC gira a 7200 rpm y tiene un radio de 4,75 cm. a) ¿Cuánto es la velocidad angular del disco en rad/s? b) ¿Cuál es la aceleración centrípeta de un punto ubicado a la mitad del radio? c) ¿Cuánto es el período de rotación, expresado en segundos?</p>`,
        resp: html`<p>a) 754 rad/s. b) 1,35·10⁴ m/s². c) 8,3·10⁻³ s.</p>`,
        sol: pasos([['a) Velocidad angular', html`${M`\omega = 7200 \cdot \frac{2\pi}{60} = 754 \u{rad/s}`}`], ['b) A R/2 = 2,375 cm', html`${M`a_c = \omega^2 r = 754^2 \cdot 0{,}02375 = 1{,}35 \cdot 10^{4} \u{m/s²}`}`], ['c) Período', html`${M`T = \frac{2\pi}{\omega} = 8{,}3 \cdot 10^{-3} \u{s}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p1-2024-r2-rec2', parc: 'p1', tipo: 'recup', orden: 18, fecha: '2024-08-08', short: '2024 · 2.º recup. 1R2',
    title: 'Segundo recuperatorio del primer parcial · 2024 · Comisión 1R2', sub: 'Dos autos en una ruta, tres bloques de 60 kg unidos por cuerdas y pelota lanzada desde una ventana.',
    temas: ['MRU y encuentro', 'Dinámica de bloques', 'Tiro horizontal'],
    nota: 'Los resultados coinciden con la resolución de la cátedra.',
    problemas: [
      { titulo: 'Dos autos en la ruta', lab: 'encuentro',
        enun: html`<p>En cierto instante, en un tramo recto de una carretera, un automóvil lleva una velocidad uniforme de 70 km/h y, detrás de éste, a 35 km de distancia, otro automóvil avanza con velocidad uniforme de 110 km/h. a) ¿En cuánto tiempo alcanza éste al primero, suponiendo que mantienen el movimiento rectilíneo y uniforme? b) ¿Qué distancia recorre el auto de atrás hasta alcanzar al delantero?</p>`,
        resp: html`<p>a) 0,875 h = 52,5 min. b) 96,25 km.</p>`,
        sol: pasos([['Velocidad relativa', html`${M`v_{rel} = 110 - 70 = 40 \u{km/h}`}`], ['a) Tiempo', html`${M`t = \frac{35}{40} = 0{,}875 \u{h} = 52{,}5 \u{min}`}`], ['b) Distancia del auto de atrás', html`${M`d = 110 \cdot 0{,}875 = 96{,}25 \u{km}`}`]]) },
      { titulo: 'Tres bloques de 60 kg', lab: 'poleas',
        enun: html`<p>En el sistema de la figura no hay rozamiento y cada bloque tiene una masa de 60 kg; las cuerdas son ideales. Los bloques 1 y 2 están sobre la mesa y el 3 cuelga. Calcule: a) el módulo de la aceleración de los bloques; b) la tensión de la cuerda que une los bloques 1 y 2; c) la tensión de la cuerda que une los bloques 2 y 3.</p>`,
        resp: html`<p>a) 3,27 m/s². b) 196 N. c) 392 N.</p>`,
        sol: pasos([['Aceleración de todo el sistema', html`${M`a = \frac{m g}{3m} = \frac{g}{3} = 3{,}27 \u{m/s²}`}`], ['Cuerda 1-2 (solo arrastra al bloque 1)', html`${M`T_{12} = m a = 60 \cdot 3{,}27 = 196 \u{N}`}`], ['Cuerda 2-3 (arrastra a los bloques 1 y 2)', html`${M`T_{23} = 2 m a = 392 \u{N}`}`]]) },
      { titulo: 'Pelota desde la ventana', lab: 'tiro3d',
        enun: html`<p>Se lanza una pelota desde la ventana del piso más alto de un edificio, con una velocidad inicial de 8 m/s en forma horizontal. La pelota golpea el suelo 3 s después. a) ¿A qué distancia horizontal de la base del edificio golpea el suelo? b) ¿Cuál es la altura desde la cual se lanzó? c) ¿Cuánto tiempo tarda la pelota en alcanzar un punto 10 m por debajo del nivel de lanzamiento?</p>`,
        resp: html`<p>a) 24 m. b) 44,1 m. c) 1,43 s.</p>`,
        sol: pasos([['a) MRU horizontal', html`${M`x = 8 \cdot 3 = 24 \u{m}`}`], ['b) Caída libre', html`${M`h = \tfrac12 \cdot 9{,}8 \cdot 3^2 = 44{,}1 \u{m}`}`], ['c) Caída de 10 m', html`${M`t = \sqrt{\frac{2 \cdot 10}{9{,}8}} = 1{,}43 \u{s}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p1-2024-r2-rec', parc: 'p1', tipo: 'recup', orden: 19, fecha: '2024-07-30', short: '2024 · Recup. 1R2',
    title: 'Recuperatorio del primer parcial · 2024 · Comisión 1R2', sub: 'Tren que cruza una estación, piedra lanzada desde una torre, bloques con rozamiento y satélite geosincrónico.',
    temas: ['MRUV', 'Tiro vertical', 'Rozamiento y polea', 'Movimiento circular'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'El tren y la estación', lab: 'mruv',
        enun: html`<p>Un tren expreso pasa por una estación. Entra con una velocidad inicial de 22,0 m/s y desacelera a una tasa de 0,150 m/s² a medida que pasa. La estación mide 210,0 m de longitud. a) ¿A qué velocidad va cuando la parte delantera del tren sale de la estación? b) ¿Cuánto tiempo está la parte delantera del tren en la estación? c) Si el tren mide 130 m de longitud, ¿cuál es la velocidad del tren al terminar de salir?</p>`,
        resp: html`<p>a) 20,5 m/s. b) 9,9 s (10 s en la cátedra). c) 19,5 m/s.</p>`,
        sol: pasos([['a) Después de recorrer 210 m', html`${M`v^2 = 22^2 - 2 \cdot 0{,}15 \cdot 210 = 421 \;\Rightarrow\; v = 20{,}5 \u{m/s}`}`], ['b) Tiempo', html`${M`t = \frac{22 - 20{,}5}{0{,}15} \approx 10 \u{s}`}`], ['c) La parte trasera sale cuando la delantera recorrió 210 + 130 = 340 m', html`${M`v^2 = 22^2 - 2 \cdot 0{,}15 \cdot 340 = 382 \;\Rightarrow\; v = 19{,}5 \u{m/s}`}`]]) },
      { titulo: 'Piedra lanzada desde una torre', lab: 'caida',
        enun: html`<p>Una piedra se lanza verticalmente hacia arriba con una velocidad de 60 m/s, desde lo alto de una torre de 80 m. a) ¿Qué altura máxima alcanza la piedra, medida desde la base de la torre? b) ¿Cuánto tiempo pasa desde que se lanzó hasta que llega a la base de la torre? c) ¿A qué altura se encontrará la piedra con respecto a la base de la torre 10 s después de que se lanzó?</p>`,
        resp: html`<p>a) 263,7 m. b) 13,5 s. c) 190 m.</p>`,
        sol: pasos([['a) Altura máxima', html`${M`h = 80 + \frac{60^2}{2 \cdot 9{,}8} = 80 + 183{,}7 = 263{,}7 \u{m}`}`], ['b) Llega a la base (y = 0)', html`${M`80 + 60\,t - 4{,}9\,t^2 = 0 \;\Rightarrow\; t = 13{,}5 \u{s}`}`], ['c) A los 10 s', html`${M`y = 80 + 600 - 490 = 190 \u{m}`}`]]) },
      { titulo: 'Bloques con roce y masa colgante', lab: 'poleas',
        enun: html`<p>En la figura, A es un bloque de 4,4 kg y B es otro de 2,2 kg (B cuelga de una cuerda que pasa por una polea). a) Determine la masa mínima del bloque C que debe colocarse sobre A para impedir que resbale, si el coeficiente de rozamiento estático entre A y la mesa es 0,20. b) Si el bloque C se retira repentinamente de A, ¿cuál sería la aceleración del bloque A si el coeficiente de rozamiento cinético es 0,15? c) En la situación de la pregunta b, ¿cuánto sería la tensión de la cuerda de masa despreciable que une los bloques A y B?</p>`,
        resp: html`<p>a) 6,6 kg. b) 2,29 m/s². c) 16,6 N.</p>`,
        sol: pasos([['a) El roce estático máximo debe igualar el peso de B', html`${M`\mu_e\,(m_A + m_C)\,g = m_B g \;\Rightarrow\; m_A + m_C = \frac{2{,}2}{0{,}20} = 11 \;\Rightarrow\; m_C = 6{,}6 \u{kg}`}`], ['b) Sin C, roce cinético', html`${M`f = 0{,}15 \cdot 4{,}4 \cdot 9{,}8 = 6{,}5 \u{N} \qquad a = \frac{m_B g - f}{m_A + m_B} = \frac{21{,}6 - 6{,}5}{6{,}6} = 2{,}29 \u{m/s²}`}`], ['c) Tensión (bloque B)', html`${M`T = m_B\,(g - a) = 2{,}2 \cdot 7{,}51 = 16{,}6 \u{N}`}`]]) },
      { titulo: 'Satélite geosincrónico', lab: 'circular',
        enun: html`<p>Un satélite geosincrónico (también llamado geoestacionario) orbita a una distancia de 42 250,0 km del centro de la Tierra y tiene un período de 1 día. a) ¿Cuál es la aceleración centrípeta del satélite? b) ¿Cuál es la velocidad tangencial del satélite? c) ¿Cuál es su velocidad angular?</p>`,
        resp: html`<p>a) 0,223 m/s². b) 3071 m/s. c) 7,27·10⁻⁵ rad/s.</p>`,
        sol: pasos([['c) Velocidad angular', html`${M`\omega = \frac{2\pi}{86\,400} = 7{,}27 \cdot 10^{-5} \u{rad/s}`}`], ['b) Velocidad tangencial', html`${M`v = \omega R = 7{,}27 \cdot 10^{-5} \cdot 4{,}225 \cdot 10^{7} = 3071 \u{m/s}`}`], ['a) Aceleración centrípeta', html`${M`a_c = \omega^2 R = 0{,}223 \u{m/s²}`}`]]) }
    ]
  });
})();
