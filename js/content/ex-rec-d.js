/* Recuperatorios del primer parcial 2025 y del segundo parcial 2022 (carpeta «Parciales resueltos» de la cátedra). */
(function () {
  const { html, m, M, pasos } = NEW;

  NEW.examen({
    id: 'p1-2025-k-rec', parc: 'p1', tipo: 'recup', orden: 20, fecha: '2025-08-07', short: '2025 · Recup. 1K1-1K2-1K4',
    title: 'Recuperatorio del primer parcial · 2025 · Comisiones 1K1, 1K2 y 1K4', sub: 'Dos móviles en sentidos opuestos, pelota que debe superar un obstáculo y trencito en una pista circular.',
    temas: ['MRU y MRUV', 'Tiro oblicuo', 'Movimiento circular uniforme'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'Dos móviles en sentidos opuestos', lab: 'encuentro',
        enun: html`<p>Dos móviles (A y B) se mueven en la misma línea, en sentidos opuestos. Inicialmente están separados 200,0 m. El móvil A se desplaza con rapidez constante de 23,0 m/s, mientras que B parte de reposo y acelera de manera uniforme. Si el encuentro se produce cuando A se ha desplazado 55,0 m, determine el vector aceleración de B.</p>`,
        resp: html`<p>${m`\vec a_B = -50{,}8 \u{m/s²}`}: apunta hacia el origen, o sea hacia A (módulo 50,8 m/s²).</p>`,
        sol: pasos([['Tiempo hasta el encuentro (MRU de A)', html`${M`t = \frac{55{,}0}{23{,}0} = 2{,}39 \u{s}`}`], ['B recorre 200 − 55 = 145 m partiendo del reposo, hacia atrás', html`${M`-145 = \tfrac12\,a_B\,t^2 \;\Rightarrow\; a_B = -\frac{2 \cdot 145}{2{,}39^2} = -50{,}8 \u{m/s²}`}`]]) },
      { titulo: 'Pelota contra un obstáculo', lab: 'tiro3d',
        enun: html`<p>Desde una superficie horizontal se golpea una pelota de modo que sale con una velocidad inicial que forma 65° con dicha superficie. A una distancia de 12,0 m se encuentra un obstáculo de 8,5 m de altura. Determine la rapidez mínima inicial con la que debe ser lanzada la pelota para superarlo.</p>`,
        resp: html`<p>15,1 m/s (15,2 m/s en la resolución de la cátedra).</p>`,
        sol: pasos([['Ecuación de la trayectoria', html`${M`y = x\tg\theta - \frac{g\,x^2}{2 v_0^2\cos^2\theta}`}`], ['Condición: y(12 m) ≥ 8,5 m', html`${M`12\,\tg65° - \frac{9{,}8 \cdot 144}{2 v_0^2 \cos^2 65°} \ge 8{,}5 \;\Rightarrow\; 25{,}73 - \frac{3951}{v_0^2} \ge 8{,}5`}`], ['Despeje', html`${M`v_0^2 \ge \frac{3951}{17{,}23} = 229 \;\Rightarrow\; v_{0,\min} = 15{,}1 \u{m/s}`}`]]) },
      { titulo: 'El trencito de juguete', lab: 'circular',
        enun: html`<p>Un trencito de juguete gira en una pista horizontal circular de 0,50 m de radio con rapidez constante, de modo que da una vuelta en 15 segundos. Si la masa del cuerpo es de 150 g, realice un gráfico donde se observen los vectores fuerza neta, aceleración, velocidad y velocidad angular. Calcule el módulo de la velocidad angular y de la fuerza neta.</p>`,
        resp: html`<p>${m`\omega = 0{,}42 \u{rad/s}`}; ${m`F = 0{,}013 \u{N}`}. La velocidad es tangente, la aceleración y la fuerza apuntan al centro y ${m`\vec\omega`} es perpendicular al plano de la pista (regla de la mano derecha: hacia arriba si el giro es antihorario).</p>`,
        sol: pasos([['Velocidad angular', html`${M`\omega = \frac{2\pi}{T} = \frac{2\pi}{15} = 0{,}42 \u{rad/s}`}`], ['Aceleración centrípeta', html`${M`a_c = \omega^2 r = 0{,}42^2 \cdot 0{,}50 = 0{,}088 \u{m/s²}`}`], ['Fuerza neta (es la centrípeta)', html`${M`F = m\,a_c = 0{,}150 \cdot 0{,}088 = 0{,}013 \u{N}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p1-2025-r2-rec', parc: 'p1', tipo: 'recup', orden: 21, fecha: '2025-08-07', short: '2025 · Recup. 1R2',
    title: 'Recuperatorio del primer parcial · 2025 · Comisión 1R2', sub: 'Gráfico velocidad-tiempo en tres etapas, tiro libre de Messi y Julián Álvarez, y la vuelta al mundo del London Eye.',
    temas: ['Gráficos de cinemática', 'Tiro oblicuo', 'Movimiento circular uniforme'],
    nota: 'Los resultados coinciden con la resolución de la cátedra.',
    problemas: [
      { titulo: 'Gráfico velocidad-tiempo en tres etapas', lab: 'mruv',
        enun: html`<p>El gráfico representa la velocidad en función del tiempo de un movimiento rectilíneo en tres etapas: la velocidad crece de 0 a 10 m/s entre 0 y 2 s, baja a 6 m/s entre 2 y 5 s y se mantiene en 6 m/s hasta los 10 s. a) Encuentre la expresión de la aceleración en función del tiempo en cada etapa y represéntelas en un gráfico. b) Suponiendo que a t = 0 el móvil está en x = 0, encuentre la expresión de la posición en función del tiempo, determinando los valores correspondientes a los tiempos indicados, y represente el espacio en función del tiempo en un único gráfico para cada intervalo. c) Encuentre el camino recorrido en cada etapa. d) Calcule la velocidad media entre 0 y 10 s.</p>`,
        resp: html`<p>a) +5 m/s², −1,33 m/s² y 0. b) x(2) = 10 m, x(5) = 34 m, x(10) = 64 m. c) 10 m, 24 m y 30 m (64 m en total). d) 6,4 m/s.</p>`,
        sol: pasos([['a) Pendientes del gráfico', html`${M`a_1 = \frac{10 - 0}{2} = +5 \qquad a_2 = \frac{6 - 10}{3} = -1{,}33 \qquad a_3 = 0 \u{m/s²}`}`], ['b) Posición en cada tramo', html`${M`0 \le t \le 2:\; x = 2{,}5\,t^2 \qquad 2 \le t \le 5:\; x = 10 + 10(t-2) - 0{,}667(t-2)^2 \qquad 5 \le t \le 10:\; x = 34 + 6(t-5)`}`], ['Valores', html`${M`x(2) = 10 \u{m} \qquad x(5) = 10 + 30 - 6 = 34 \u{m} \qquad x(10) = 34 + 30 = 64 \u{m}`}`], ['c) y d) Como v > 0 siempre, el camino es igual al desplazamiento', html`${M`\Delta x = 64 \u{m} \qquad v_m = \frac{64}{10} = 6{,}4 \u{m/s}`}`]]) },
      { titulo: 'El tiro libre de Messi y Julián Álvarez', lab: 'tiro3d',
        enun: html`<p>Messi ejecuta un tiro libre, lanzando la pelota con un ángulo de 30° respecto de la horizontal y una velocidad de 20 m/s. Julián Álvarez corre para alcanzar la pelota a una velocidad constante partiendo al mismo tiempo que ella desde 20 m más adelante de la posición del tiro libre. Calcule con qué velocidad deberá correr Julián para alcanzar la pelota justo cuando ésta llegue al suelo.</p>`,
        resp: html`<p>7,5 m/s.</p>`,
        sol: pasos([['Tiempo de vuelo y alcance', html`${M`t_v = \frac{2 \cdot 20\sen30°}{9{,}8} = 2{,}04 \u{s} \qquad R = \frac{20^2\sen60°}{9{,}8} = 35{,}35 \u{m}`}`], ['Julián recorre R − 20 m en ese tiempo', html`${M`v = \frac{35{,}35 - 20}{2{,}04} = 7{,}5 \u{m/s}`}`]]) },
      { titulo: 'El London Eye', lab: 'circular',
        enun: html`<p>El London Eye es una vuelta al mundo que mide 120 m de diámetro. Javier, cuya masa es de 70 kg, sube a dar una vuelta y comprueba que tarda media hora. ¿Cuál es la velocidad angular y la velocidad tangencial de Javier? ¿Cuál es la aceleración y la fuerza centrípeta que experimenta?</p>`,
        resp: html`<p>${m`\omega = 3{,}5 \cdot 10^{-3} \u{rad/s}`}; ${m`v = 0{,}21 \u{m/s}`}; ${m`a_c = 7{,}3 \cdot 10^{-4} \u{m/s²}`}; ${m`F_c = 5{,}1 \cdot 10^{-2} \u{N}`}.</p>`,
        sol: pasos([['Velocidad angular y tangencial (R = 60 m, T = 1800 s)', html`${M`\omega = \frac{2\pi}{1800} = 3{,}5 \cdot 10^{-3} \u{rad/s} \qquad v = \omega R = 0{,}21 \u{m/s}`}`], ['Aceleración y fuerza centrípetas', html`${M`a_c = \frac{v^2}{R} = 7{,}3 \cdot 10^{-4} \u{m/s²} \qquad F_c = m\,a_c = 70 \cdot 7{,}3 \cdot 10^{-4} = 5{,}1 \cdot 10^{-2} \u{N}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p2-2022-rec2', parc: 'p2', tipo: 'recup', orden: 6, fecha: '2022-12-15', short: '2022 · 2.º recuperatorio',
    title: 'Segundo recuperatorio del segundo parcial · 2022', sub: 'Bala que golpea un saco colgado y torno que sube un bloque de 2000 kg.',
    temas: ['Choque y conservación de la cantidad de movimiento', 'Torque y potencia'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'Bala contra un saco', lab: 'choques',
        enun: html`<p>Una bala de masa 0,3 kg y velocidad desconocida choca contra un saco de 4,0 kg suspendido de una cuerda de 0,5 m de largo y en reposo. Después del choque el saco se eleva hasta que la cuerda hace un ángulo de 30° con la vertical, mientras tanto la bala describe una parábola, estando el punto de impacto a 20 m de distancia horizontal y 1,5 m por debajo del lugar del choque. Calcular: a) la velocidad del saco inmediatamente después del choque; b) la velocidad de la bala inmediatamente después del choque; c) la velocidad de la bala antes del choque.</p>`,
        resp: html`<p>a) 1,15 m/s. b) 36,2 m/s (36,4 en la cátedra). c) 51,5 m/s (51,7).</p>`,
        sol: pasos([['a) El saco sube ΔH = L(1 − cos30°) = 0,067 m', html`${M`U = \sqrt{2 g\,\Delta H} = \sqrt{2 \cdot 9{,}8 \cdot 0{,}067} = 1{,}15 \u{m/s}`}`], ['b) La bala sale como tiro horizontal', html`${M`t = \sqrt{\frac{2 \cdot 1{,}5}{9{,}8}} = 0{,}553 \u{s} \qquad u = \frac{20}{0{,}553} = 36{,}2 \u{m/s}`}`], ['c) Cantidad de movimiento en el choque', html`${M`m\,v = m\,u + M\,U \;\Rightarrow\; v = \frac{0{,}3 \cdot 36{,}2 + 4 \cdot 1{,}15}{0{,}3} = 51{,}5 \u{m/s}`}`]]) },
      { titulo: 'El torno y el bloque', lab: 'polea3d',
        enun: html`<p>Un bloque de 2000 kg está suspendido en el aire por un cable de acero que pasa por una polea y acaba en un torno motorizado. El bloque asciende con velocidad constante de 8 cm/s. El radio del tambor del torno es de 30 cm y la masa de la polea y el cable son despreciables. Calcule: a) el momento de fuerza que ejerce el cable sobre el tambor del torno; b) la velocidad angular del tambor del torno; c) la potencia que tiene que desarrollar el motor.</p>`,
        resp: html`<p>a) 5880 N·m. b) 0,267 rad/s. c) 1568 W.</p>`,
        sol: pasos([['El bloque sube sin aceleración: T = m g', html`${M`T = 2000 \cdot 9{,}8 = 19\,600 \u{N} \qquad M = T R = 19\,600 \cdot 0{,}30 = 5880 \u{N·m}`}`], ['Velocidad angular', html`${M`\omega = \frac{v}{R} = \frac{0{,}08}{0{,}30} = 0{,}267 \u{rad/s}`}`], ['Potencia', html`${M`P = M\,\omega = 5880 \cdot 0{,}267 = 1568 \u{W} \qquad (= T\,v)`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p2-2022-rec3', parc: 'p2', tipo: 'recup', orden: 7, fecha: '2022-12-22', short: '2022 · 3.er recuperatorio',
    title: 'Tercer recuperatorio del segundo parcial · 2022', sub: 'Bala incrustada en un bloque con resorte y cuerpo que sube por un plano inclinado con rozamiento.',
    temas: ['Choque plástico y resorte', 'Trabajo y energía con rozamiento'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'Bala, bloque y resorte', lab: 'resorte',
        enun: html`<p>Una bala de 10 g se incrusta en un bloque de 990 g que descansa sobre una superficie horizontal sin fricción, sujeto a un resorte. El impacto comprime el resorte 15 cm. Del resorte sabemos que una fuerza de 2 N produce una compresión de 0,25 cm. Calcular: a) la constante elástica del resorte; b) la velocidad del conjunto bloque + bala justo después del choque; c) la velocidad de la bala antes del choque.</p>`,
        resp: html`<p>a) 800 N/m. b) 4,24 m/s. c) 424 m/s.</p>`,
        sol: pasos([['a) Constante del resorte', html`${M`k = \frac{F}{x} = \frac{2}{0{,}0025} = 800 \u{N/m}`}`], ['b) La energía cinética del conjunto pasa a energía elástica', html`${M`\tfrac12 (m + M) V^2 = \tfrac12 k x^2 = \tfrac12 \cdot 800 \cdot 0{,}15^2 = 9 \u{J} \;\Rightarrow\; V = \sqrt{\frac{2 \cdot 9}{1}} = 4{,}24 \u{m/s}`}`], ['c) Cantidad de movimiento en el choque', html`${M`m\,v = (m + M)\,V \;\Rightarrow\; v = \frac{1 \cdot 4{,}24}{0{,}010} = 424 \u{m/s}`}`]]) },
      { titulo: 'Plano inclinado con rozamiento', lab: 'trabajo',
        enun: html`<p>Sobre un plano inclinado un ángulo de 30° con la horizontal se lanza hacia arriba un cuerpo de masa 100 g y con velocidad inicial de 10 m/s. Siendo el coeficiente de rozamiento dinámico con el plano 0,3, determinar: a) el espacio que recorre el cuerpo sobre el plano hasta que se para; b) la energía desprendida en forma de calor debida al rozamiento; c) alcanzada la máxima altura el cuerpo desciende: ¿cuál es su velocidad al pasar por su posición inicial?</p>`,
        resp: html`<p>a) 6,7 m. b) 1,7 J. c) 5,6 m/s (5,66 m/s con la cátedra).</p>`,
        sol: pasos([['a) Trabajo neto = variación de la energía cinética', html`${M`-m g\,d\,(\sen30° + \mu\cos30°) = -\tfrac12 m v_0^2 \;\Rightarrow\; 0{,}745\,d = 5 \;\Rightarrow\; d = 6{,}7 \u{m}`}`], ['b) Calor disipado en la subida', html`${M`Q = \mu\,m g\cos30°\,d = 0{,}254 \cdot 6{,}7 = 1{,}7 \u{J}`}`], ['c) En el descenso se disipa otro tanto', html`${M`E_f = 5 - 2 \cdot 1{,}7 = 1{,}6 \u{J} \;\Rightarrow\; v = \sqrt{\frac{2 \cdot 1{,}6}{0{,}1}} = 5{,}7 \u{m/s}`}`]]) }
    ]
  });
})();
