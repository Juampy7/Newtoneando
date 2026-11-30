/* Segundo parcial 2023 y sus recuperatorios (carpeta «Parciales resueltos» de la cátedra). */
(function () {
  const { html, m, M, pasos } = NEW;

  NEW.examen({
    id: 'p2-2023-k', parc: 'p2', tipo: 'parcial', orden: 8, fecha: '2023-11-21', short: '2023 · 1K1-1K2',
    title: 'Segundo parcial · 2023 · Comisiones 1K1 y 1K2', sub: 'Choque elástico tras un carril y un tramo con roce, barra articulada con un bloque colgado y esfera hueca que gira arrastrada por una masa.',
    temas: ['Energía con rozamiento', 'Choque elástico', 'Estática de una barra', 'Dinámica rotacional'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'Carril circular, tramo con roce y choque elástico', lab: 'choques',
        enun: html`<p>Por el carril circular sin rozamiento de radio R se lanza una masa m de dimensiones despreciables con una velocidad ${m`v_0`}. En el tramo rectilíneo siguiente, de longitud d, el coeficiente de rozamiento cinético entre la masa y el suelo es μ. Suspendida de una cuerda y en reposo se encuentra una masa M. El choque entre m y M es <strong>perfectamente elástico</strong>. Datos: ${m`m = 3 \u{kg}`}; ${m`M = 6 \u{kg}`}; ${m`v_0 = 10 \u{m/s}`}; ${m`\mu = 0{,}6`}; ${m`R = 1 \u{m}`}; ${m`d = 4 \u{m}`}; ${m`g = 9{,}8 \u{m/s²}`}. Calcular: a) la velocidad de la masa m en el punto B, antes de chocar con la masa M; b) la velocidad de la masa m después del choque; c) la altura h alcanzada por la masa M.</p>`,
        resp: html`<p>a) 9,6 m/s. b) −3,2 m/s (rebota). c) 2,1 m.</p>`,
        sol: pasos([['Carril sin roce: baja 2R', html`${M`v_A^2 = v_0^2 + 4 g R = 100 + 39{,}2 = 139{,}2 \u{m²/s²}`}`], ['a) Tramo con roce', html`${M`v_B^2 = v_A^2 - 2\mu g d = 139{,}2 - 47{,}0 = 92{,}2 \;\Rightarrow\; v_B = 9{,}6 \u{m/s}`}`], ['b) y c) Choque elástico (m = 3, M = 6)', html`${M`u_m = \frac{m - M}{m + M}\,v_B = -\tfrac13\,9{,}6 = -3{,}2 \u{m/s} \qquad u_M = \frac{2m}{m + M}\,v_B = \tfrac23\,9{,}6 = 6{,}4 \u{m/s}`}`], ['Altura que sube M', html`${M`h = \frac{u_M^2}{2g} = \frac{6{,}4^2}{19{,}6} = 2{,}1 \u{m}`}`]]) },
      { titulo: 'Barra articulada con un bloque colgado', lab: 'viga',
        enun: html`<p>En el sistema de la figura, el bloque de 1000 kg está suspendido a través de un cable del extremo de una barra rígida y homogénea de 200 kg articulada por un perno en la pared. La longitud de la barra es 4 metros y forma 30° con la horizontal; el cable que la sostiene es horizontal (une el extremo con la pared). Calcular: a) la tensión del cable entre la barra y la pared; b) la fuerza horizontal que el perno ejerce sobre la barra; c) la fuerza vertical que el perno ejerce sobre la barra.</p>`,
        resp: html`<p>a) 18 671 N. b) 18 671 N. c) 11 760 N.</p>`,
        sol: pasos([['Pesos', html`${M`P_b = 200 \cdot 9{,}8 = 1960 \u{N} \qquad P_B = 1000 \cdot 9{,}8 = 9800 \u{N}`}`], ['Momentos respecto del perno', html`${M`T\,L\sen30° = \left(\tfrac{P_b}{2} + P_B\right) L\cos30° \;\Rightarrow\; T = 10\,780 \cdot \tg60° = 18\,671 \u{N}`}`], ['Equilibrio de fuerzas', html`${M`R_x = T = 18\,671 \u{N} \qquad R_y = P_b + P_B = 11\,760 \u{N}`}<p>El resultado no depende de la longitud de la barra.</p>`]]) },
      { titulo: 'Esfera hueca arrastrada por una masa', lab: 'polea3d',
        enun: html`<p>Una esfera hueca de masa M = 6 kg y radio R = 8 cm puede rotar alrededor de un eje vertical sin rozamiento. Una cuerda sin masa está enrollada alrededor del plano ecuatorial de la esfera, pasa por una polea de masa despreciable y está atada al final a un bloque de masa m = 0,6 kg. No hay fricción en el eje de la polea. ${m`I_{esfera\ hueca} = \tfrac23 M R^2`}. Calcular: a) la tensión de la cuerda; b) la aceleración del bloque; c) la velocidad angular de la esfera cuando el bloque ha descendido 80 cm, habiendo partido del reposo.</p>`,
        resp: html`<p>a) 5,1 N. b) 1,28 m/s². c) 17,9 rad/s.</p>`,
        sol: pasos([['Momento de inercia', html`${M`I = \tfrac23 \cdot 6 \cdot 0{,}08^2 = 0{,}0256 \u{kg·m²}`}`], ['Bloque y esfera', html`${M`m g - T = m a \qquad T R = I\,\frac{a}{R} \;\Rightarrow\; a = \frac{m g}{m + I/R^2} = \frac{5{,}88}{0{,}6 + 4} = 1{,}28 \u{m/s²}`}`], ['a) Tensión', html`${M`T = m(g - a) = 0{,}6 \cdot 8{,}52 = 5{,}1 \u{N}`}`], ['c) Velocidad angular', html`${M`v = \sqrt{2 a h} = \sqrt{2 \cdot 1{,}278 \cdot 0{,}80} = 1{,}43 \u{m/s} \;\Rightarrow\; \omega = \frac{v}{R} = 17{,}9 \u{rad/s}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p2-2023-k-rec', parc: 'p2', tipo: 'recup', orden: 9, fecha: '2023-12-05', short: '2023 · Recup. 1K1-1K2',
    title: 'Recuperatorio del segundo parcial · 2023 · Comisiones 1K1 y 1K2', sub: 'Choque plástico y rampa con roce, barra con bisagra y cable a 45°, y dos bloques que se separan con un resorte.',
    temas: ['Choque plástico', 'Energía con rozamiento', 'Estática', 'Conservación del momento lineal'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'La bola incrustada y la rampa con roce', lab: 'choques',
        enun: html`<p>Una bola de acero de masa m se mueve en línea recta con una velocidad de módulo 14 m/s e impacta en un bloque de masa M, inicialmente en reposo en una superficie sin rozamiento, quedando incrustada en él. Tras el choque el conjunto sube por un plano inclinado (tramo AB con rozamiento) y se detiene en el punto B. Datos: ${m`m = 1 \u{kg}`}, ${m`M = 3 \u{kg}`}, ${m`h = 0{,}4 \u{m}`}, ${m`\alpha = 30°`}. Calcular: a) la velocidad del conjunto bola-bloque justo después del choque; b) la energía cinética perdida en la colisión; c) el coeficiente de rozamiento cinético en el tramo AB.</p>`,
        resp: html`<p>a) 3,5 m/s. b) 73,5 J. c) 0,32.</p>`,
        sol: pasos([['a) Choque plástico', html`${M`m v = (m + M)\,V \;\Rightarrow\; V = \frac{1 \cdot 14}{4} = 3{,}5 \u{m/s}`}`], ['b) Energía perdida', html`${M`\Delta E = \tfrac12 \cdot 1 \cdot 14^2 - \tfrac12 \cdot 4 \cdot 3{,}5^2 = 98 - 24{,}5 = 73{,}5 \u{J}`}`], ['c) Rampa: la energía cinética se reparte entre altura y roce', html`${M`24{,}5 = 4 \cdot 9{,}8 \cdot 0{,}4 + \mu\,(4 \cdot 9{,}8\cos30°)\,d \qquad d = \frac{0{,}4}{\sen30°} = 0{,}8 \u{m}`}${M`\mu = \frac{24{,}5 - 15{,}7}{27{,}2} = 0{,}32`}`]]) },
      { titulo: 'Barra con bisagra y cable a 45°', lab: 'viga',
        enun: html`<p>La barra uniforme de la figura es de peso despreciable, mientras que el objeto que cuelga de su extremo derecho pesa 400 N. La barra, que forma 20° con la horizontal, se sostiene por un cable ligero que forma 45° con la horizontal y por una bisagra en la pared. Calcule: a) la tensión del cable; b) la componente horizontal de la fuerza ejercida por la bisagra sobre la barra; c) la componente vertical de esa fuerza.</p>`,
        resp: html`<p>a) 414,7 N. b) 293,3 N. c) 106,7 N (hacia arriba).</p>`,
        sol: pasos([['Momentos respecto de la bisagra (el cable forma 45° + 20° = 65° con la barra)', html`${M`T\,L\sen65° = 400\,L\cos20° \;\Rightarrow\; T = \frac{400\cos20°}{\sen65°} = 414{,}7 \u{N}`}`], ['Fuerzas en la bisagra', html`${M`R_x = T\cos45° = 293{,}3 \u{N} \qquad R_y = 400 - T\sen45° = 106{,}7 \u{N}`}`]]) },
      { titulo: 'Dos bloques y un resorte comprimido', lab: 'resorte',
        enun: html`<p>El bloque A de la figura tiene una masa de 1,00 kg y el B de 3,00 kg. A y B se juntan a la fuerza, comprimiendo 20 cm un resorte S entre ellos; luego el sistema se suelta del reposo en una superficie plana sin fricción. El resorte, de masa despreciable, está suelto y cae a la superficie después de extenderse. El bloque B adquiere una rapidez de 1,20 m/s. Calcule: a) la rapidez final del bloque A; b) cuánta energía potencial se almacenó en el resorte comprimido; c) la constante elástica K del resorte.</p>`,
        resp: html`<p>a) 3,60 m/s. b) 8,64 J. c) 432 N/m.</p>`,
        sol: pasos([['a) Cantidad de movimiento total nula', html`${M`0 = m_A v_A - m_B v_B \;\Rightarrow\; v_A = \frac{3 \cdot 1{,}2}{1} = 3{,}60 \u{m/s}`}`], ['b) La energía del resorte pasa a cinética', html`${M`E = \tfrac12\,1\,(3{,}6)^2 + \tfrac12\,3\,(1{,}2)^2 = 6{,}48 + 2{,}16 = 8{,}64 \u{J}`}`], ['c) Constante', html`${M`K = \frac{2E}{x^2} = \frac{2 \cdot 8{,}64}{0{,}20^2} = 432 \u{N/m}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p2-2023-rec2', parc: 'p2', tipo: 'recup', orden: 10, fecha: '2023-12-19', short: '2023 · 2.º recuperatorio',
    title: 'Segundo recuperatorio del segundo parcial · 2023 · 1K1, 1K2 y 1R2', sub: 'Péndulo balístico, viga apoyada con tensor intermedio y bloque que hace girar una polea con masa.',
    temas: ['Péndulo balístico', 'Estática', 'Dinámica rotacional'],
    nota: 'Los resultados coinciden con la resolución de la cátedra.',
    problemas: [
      { titulo: 'Péndulo balístico', lab: 'choques',
        enun: html`<p>Se dispara horizontalmente una bala de masa m = 10 g con una velocidad inicial desconocida hacia un bloque de madera de masa M = 500 g suspendido de una cuerda de longitud L = 1 m. La bala se incrusta en el bloque y el sistema conjunto se eleva hasta una altura máxima h = 10 cm. Calcular: a) la velocidad de la bala justo antes de chocar con el bloque; b) la energía cinética disipada en el choque; c) la velocidad del bloque con la bala incrustada, justo después del choque.</p>`,
        resp: html`<p>a) 71,4 m/s. b) 25 J. c) 1,4 m/s.</p>`,
        sol: pasos([['c) Después del choque la energía se conserva hasta la altura máxima', html`${M`U = \sqrt{2 g h} = \sqrt{2 \cdot 9{,}8 \cdot 0{,}10} = 1{,}4 \u{m/s}`}`], ['a) Conservación de la cantidad de movimiento', html`${M`m\,v = (m + M)\,U \;\Rightarrow\; v = \frac{0{,}510 \cdot 1{,}4}{0{,}010} = 71{,}4 \u{m/s}`}`], ['b) Energía disipada', html`${M`\tfrac12 \cdot 0{,}010 \cdot 71{,}4^2 - \tfrac12 \cdot 0{,}510 \cdot 1{,}4^2 = 25{,}5 - 0{,}5 = 25 \u{J}`}`]]) },
      { titulo: 'Viga con una cuerda a 3 m del muro', lab: 'viga',
        enun: html`<p>En la imagen se observa una viga horizontal de 5 metros de longitud y masa despreciable, en equilibrio estático. La viga está apoyada en un muro en su extremo izquierdo y sujeta por una cuerda en un punto intermedio. La cuerda forma un ángulo de 30° con la horizontal. La distancia entre el muro y el punto donde la cuerda se une a la viga es de 3 metros. En el extremo derecho de la viga se suspende un objeto de 150 N de peso. Calcular: a) la tensión de la cuerda; b) la componente horizontal de la fuerza que hace el muro a la viga; c) la componente vertical de la fuerza que hace el muro a la viga.</p>`,
        resp: html`<p>a) 500 N. b) 433 N. c) −100 N (hacia abajo).</p>`,
        sol: pasos([['Momentos respecto del apoyo', html`${M`T\sen30° \cdot 3 = 150 \cdot 5 \;\Rightarrow\; T = \frac{750}{1{,}5} = 500 \u{N}`}`], ['Fuerzas', html`${M`R_x = T\cos30° = 433 \u{N} \qquad R_y = 150 - T\sen30° = -100 \u{N}`}`]]) },
      { titulo: 'Bloque en el plano con una polea con masa', lab: 'polea3d',
        enun: html`<p>Un bloque de 10 kg, que desciende por un plano inclinado de 30° respecto de la horizontal, sin fricción, está unido a una cuerda inextensible de masa despreciable. Dicha cuerda está enrollada a una polea de radio 20 cm y de masa NO despreciable, SIN fricción en su eje. Si la aceleración del bloque sobre el plano es de 2,5 m/s² y la cuerda no resbala en la polea, calcular: a) la tensión de la cuerda; b) el momento de inercia de la polea; c) cuánto demora el bloque en recorrer 1 metro sobre el plano inclinado partiendo del reposo.</p>`,
        resp: html`<p>a) 24 N. b) 0,384 kg·m². c) 0,894 s.</p>`,
        sol: pasos([['a) Segunda ley sobre el bloque', html`${M`m g\sen30° - T = m a \;\Rightarrow\; T = 49 - 25 = 24 \u{N}`}`], ['b) Polea: T·R = I·α con α = a/R', html`${M`I = \frac{T R^2}{a} = \frac{24 \cdot 0{,}04}{2{,}5} = 0{,}384 \u{kg·m²}`}`], ['c) MRUV', html`${M`t = \sqrt{\frac{2 \cdot 1}{2{,}5}} = 0{,}894 \u{s}`}`]]) }
    ]
  });
})();
