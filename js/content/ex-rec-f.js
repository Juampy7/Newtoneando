/* Segundo parcial 2023 (comisión 1R2), su recuperatorio y el segundo recuperatorio 2024 (carpeta «Parciales resueltos» de la cátedra). */
(function () {
  const { html, m, M, pasos } = NEW;
  // Algunos problemas se repiten entre comisiones: se reutilizan de los exámenes ya cargados.
  const prob = (id, i) => NEW.examenes.find(e => e.id === id).problemas[i];

  const barraPiso = {
    titulo: 'Barra articulada en el piso con un cable a 30°', lab: 'viga',
    enun: html`<p>En el sistema mostrado en la figura, el bloque de 1000 kg está suspendido a través de un cable del extremo superior de una barra rígida y homogénea de peso despreciable, articulada por un perno en el piso. La longitud de la barra es 4 metros y forma 45° con el piso; otro cable une el extremo superior con el piso y forma 30° con la horizontal. Calcular: a) la tensión del cable entre la barra y el piso; b) la fuerza horizontal que el perno ejerce sobre la barra; c) la fuerza vertical que el perno ejerce sobre la barra.</p>`,
    resp: html`<p>a) 26 776 N. b) 23 188 N. c) 23 188 N.</p>`,
    sol: pasos([['Momentos respecto del perno (el cable forma 45° − 30° = 15° con la barra)', html`${M`T\,L\sen15° = P\,L\cos45° \;\Rightarrow\; T = \frac{9800\cos45°}{\sen15°} = 26\,776 \u{N}`}`], ['Fuerzas en el perno', html`${M`R_x = T\cos30° = 23\,188 \u{N} \qquad R_y = P + T\sen30° = 9800 + 13\,388 = 23\,188 \u{N}`}<p>La barra no pesa, por eso ${m`R_x = R_y`}.</p>`]]) };

  NEW.examen({
    id: 'p2-2023-r2', parc: 'p2', tipo: 'parcial', orden: 11, fecha: '2023-11-21', short: '2023 · 1R2',
    title: 'Segundo parcial · 2023 · Comisión 1R2', sub: 'Bola que se incrusta en un bloque y sube una rampa con roce, barra articulada en el piso y esfera hueca arrastrada por una masa.',
    temas: ['Choque plástico', 'Energía con rozamiento', 'Estática de una barra', 'Dinámica rotacional'],
    nota: 'Los problemas 1 y 3 son los mismos que en otros turnos del año; el 2 cambia el soporte de la barra. Los resultados coinciden con la resolución de la cátedra.',
    problemas: [prob('p2-2023-k-rec', 0), barraPiso, prob('p2-2023-k', 2)]
  });

  NEW.examen({
    id: 'p2-2023-r2-rec', parc: 'p2', tipo: 'recup', orden: 12, fecha: '2023-12-05', short: '2023 · Recup. 1R2',
    title: 'Recuperatorio del segundo parcial · 2023 · Comisión 1R2', sub: 'Bola atada a una cuerda con una clavija, barra con cable horizontal y dos bloques que se separan con un resorte.',
    temas: ['Energía y movimiento circular vertical', 'Estática de una barra', 'Conservación del momento lineal'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'La bola y la clavija', lab: 'pendulo3d',
        enun: html`<p>Una pequeña bola de masa m = 2 kg está unida a una cuerda de longitud a = 3 metros. Una pequeña clavija se sitúa a una distancia h por debajo del punto donde se apoya la cuerda. Si la bola se suelta desde el reposo cuando la cuerda está horizontal, calcule: a) la rapidez de la bola en el punto más bajo de la trayectoria; b) la tensión de la cuerda en el punto más bajo de la trayectoria de la bola; c) el mínimo valor de h para que la bola gire completamente alrededor de la clavija.</p>`,
        resp: html`<p>a) 7,67 m/s. b) 58,8 N. c) 1,8 m.</p>`,
        sol: pasos([['a) Conservación de la energía al bajar a', html`${M`v = \sqrt{2 g a} = \sqrt{2 \cdot 9{,}8 \cdot 3} = 7{,}67 \u{m/s}`}`], ['b) Segunda ley en el punto más bajo', html`${M`T - m g = m\frac{v^2}{a} \;\Rightarrow\; T = 2\left(9{,}8 + \frac{58{,}8}{3}\right) = 58{,}8 \u{N}`}`], ['c) Para girar alrededor de la clavija (radio r = a − h), en lo más alto debe ser v² ≥ g·r', html`${M`\tfrac12 v^2 = 2 g r + \tfrac12 g r \;\Rightarrow\; r = \frac{v^2}{5 g} = 1{,}2 \u{m} \;\Rightarrow\; h_{\min} = 3 - 1{,}2 = 1{,}8 \u{m}`}`]]) },
      { titulo: 'Barra con cable horizontal', lab: 'viga',
        enun: html`<p>La barra uniforme que se muestra pesa 3000 N. Se sostiene por el cable horizontal y el soporte de bisagra en el punto A (la barra forma 45° con el piso). De su extremo superior cuelga un bloque de 2000 N. Calcule: a) la tensión del cable horizontal; b) la componente horizontal de la fuerza ejercida por la bisagra A sobre la barra; c) la componente vertical de la fuerza ejercida por la bisagra A sobre la barra.</p>`,
        resp: html`<p>a) 3500 N. b) 3500 N. c) 5000 N.</p>`,
        sol: pasos([['Momentos respecto de A', html`${M`T\,L\sen45° = \tfrac{P_b}{2}\,L\cos45° + P\,L\cos45° \;\Rightarrow\; T = 1500 + 2000 = 3500 \u{N}`}`], ['Equilibrio de fuerzas', html`${M`R_x = T = 3500 \u{N} \qquad R_y = P_b + P = 5000 \u{N}`}`]]) },
      prob('p2-2023-k-rec', 2)
    ]
  });

  NEW.examen({
    id: 'p2-2024-k-rec2', parc: 'p2', tipo: 'recup', orden: 13, fecha: '2024-12-12', short: '2024 · 2.º recup. 1K1-1K2',
    title: 'Segundo recuperatorio del segundo parcial · 2024 · Comisiones 1K1 y 1K2', sub: 'Trabajo y energía en una pendiente con roce, impulso del piso sobre una bola que rebota y lectura de un dinamómetro en equilibrio.',
    temas: ['Trabajo y energía', 'Impulso', 'Estática'],
    nota: 'Los resultados coinciden con la resolución de la cátedra.',
    problemas: [
      { titulo: 'Bloque que baja por una pendiente con roce', lab: 'trabajo',
        enun: html`<p>Para la situación mostrada en la figura, h = 10 metros. Cuando el bloque de 20 kg va de A a B y pasa por B con una velocidad de 10 m/s, habiendo partido del reposo en A, calcule: a) el trabajo realizado por la fuerza de roce; b) el trabajo neto; c) la variación de la energía mecánica.</p>`,
        resp: html`<p>a) −960 J. b) 1000 J. c) −960 J.</p>`,
        sol: pasos([['Energías', html`${M`E_{m,A} = m g h = 20 \cdot 9{,}8 \cdot 10 = 1960 \u{J} \qquad E_{m,B} = \tfrac12 \cdot 20 \cdot 10^2 = 1000 \u{J}`}`], ['b) Trabajo neto = variación de la energía cinética', html`${M`W_{neto} = \Delta E_c = 1000 - 0 = 1000 \u{J}`}`], ['a) y c) El roce es la única fuerza no conservativa', html`${M`W_{roce} = \Delta E_m = 1000 - 1960 = -960 \u{J}`}`]]) },
      { titulo: 'Impulso del piso sobre una bola', lab: 'choques',
        enun: html`<p>Una bola de 0,150 kg de masa se deja caer desde el reposo a una altura de 1,25 m. Rebota en el suelo para alcanzar una altura de 0,960 m. ¿Qué impulso le da el piso a la bola?</p>`,
        resp: html`<p>1,39 N·s hacia arriba (−1,39 N·s con el eje y positivo hacia abajo, como en la cátedra).</p>`,
        sol: pasos([['Velocidad justo antes del choque', html`${M`v_i = \sqrt{2 g h_1} = \sqrt{2 \cdot 9{,}8 \cdot 1{,}25} = 4{,}95 \u{m/s} \text{ (hacia abajo)}`}`], ['Velocidad justo después', html`${M`v_f = \sqrt{2 g h_2} = \sqrt{2 \cdot 9{,}8 \cdot 0{,}960} = 4{,}34 \u{m/s} \text{ (hacia arriba)}`}`], ['Impulso = variación de la cantidad de movimiento', html`${M`J = m\,(v_f - v_i) = 0{,}150\,(4{,}34 + 4{,}95) = 1{,}39 \u{N·s}`}`]]) },
      { titulo: 'La lectura del dinamómetro', lab: 'nudo',
        enun: html`<p>Determine la lectura «L» del dinamómetro, sabiendo que existe equilibrio y que los pesos A y B son de 21 N y 28 N, respectivamente.</p>`,
        resp: html`<p>35 N.</p>`,
        sol: pasos([['Los dos pesos dan las componentes de la tensión del dinamómetro', html`${M`T_x = 28 \u{N} \qquad T_y = 21 \u{N}`}`], ['Lectura', html`${M`L = \sqrt{28^2 + 21^2} = 35 \u{N}`}`]]) }
    ]
  });
})();
