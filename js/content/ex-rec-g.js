/* Segundo parcial 2024 (comisión 1R2) y recuperatorios de 2024 (carpeta «Parciales resueltos» de la cátedra). */
(function () {
  const { html, m, M, pasos } = NEW;

  NEW.examen({
    id: 'p2-2024-k-rec', parc: 'p2', tipo: 'recup', orden: 14, fecha: '2024-12-05', short: '2024 · Recup. 1K1-1K2',
    title: 'Recuperatorio del segundo parcial · 2024 · Comisiones 1K1 y 1K2', sub: 'Pluma de una grúa, bloque que comprime un resorte tras un tramo con roce y bloque con movimiento armónico simple.',
    temas: ['Estática de una pluma', 'Trabajo y energía', 'MAS'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'La pluma de la grúa', lab: 'viga',
        enun: html`<p>Se muestra la pluma de 12,0 metros de largo AB de una grúa que levanta una carga de 3000 kg. El centro de masa de la pluma está en su centro geométrico y su masa es de 1000 kg. La pluma forma 30° con la horizontal y el cable que la sostiene forma 10° con ella. Para la posición indicada, calcule: a) la tensión T en el cable que está arriba de la pluma; b) la componente vertical de la fuerza sobre la pluma en el punto A.</p>`,
        resp: html`<p>a) T ≈ 1,71·10⁵ N (171 500 N con la cátedra). b) ≈ 9,8·10⁴ N (97 856 N con la cátedra).</p>`,
        sol: pasos([['Pesos y brazos respecto de A', html`${M`P_p = 9800 \u{N}\;(\text{a } 6\cos30° = 5{,}2 \u{m}) \qquad P_c = 29\,400 \u{N}\;(\text{a } 12\cos30° = 10{,}4 \u{m})`}`], ['a) Momentos: el brazo del cable es L·sen10°', html`${M`T\,(12\sen10°) = 9800 \cdot 5{,}2 + 29\,400 \cdot 10{,}4 \;\Rightarrow\; T = \frac{3{,}56 \cdot 10^{5}}{2{,}08} \approx 1{,}71 \cdot 10^{5} \u{N}`}`], ['b) Equilibrio vertical (el cable baja 20° respecto de la horizontal)', html`${M`R_y = P_p + P_c + T\sen20° \approx 39\,200 + 58\,500 = 9{,}8 \cdot 10^{4} \u{N}`}`]]) },
      { titulo: 'Bloque, tramo con roce y resorte', lab: 'trabajo',
        enun: html`<p>Un bloque de 10,0 kg se libera desde el punto A, a 3,00 m de altura, como se ve en la figura. La pista no tiene fricción excepto por la porción entre los puntos B y C, que tiene una longitud de 6,00 metros. El bloque viaja por la pista, golpea un resorte con 2250 N/m de constante elástica y lo comprime 0,300 m desde su posición sin comprimir, hasta que la masa llega al reposo momentáneamente. Determine: a) la velocidad del bloque en la ubicación B; b) el trabajo realizado por el resorte desde la ubicación en que la masa entra en contacto con él hasta que se detiene momentáneamente.</p>`,
        resp: html`<p>a) 7,67 m/s. b) −101 J (el resorte absorbe 101,3 J).</p>`,
        sol: pasos([['a) Pista lisa hasta B', html`${M`v_B = \sqrt{2 g h} = \sqrt{2 \cdot 9{,}8 \cdot 3} = 7{,}67 \u{m/s}`}`], ['b) El resorte frena al bloque', html`${M`W_{res} = -\tfrac12 k x^2 = -\tfrac12 \cdot 2250 \cdot 0{,}300^2 = -101{,}3 \u{J}`}`]]) },
      { titulo: 'Bloque con movimiento armónico simple', lab: 'mas',
        enun: html`<p>Un bloque de masa 2 kg desarrolla MAS sobre una superficie horizontal sin rozamiento con una amplitud de 0,2 metro y 15 oscilaciones por minuto. Determine: a) su energía cinética medio segundo después de pasar por la posición de equilibrio; b) la aceleración de la masa en el mismo instante.</p>`,
        resp: html`<p>a) 0,049 J (0,048 J con la cátedra). b) −0,35 m/s².</p>`,
        sol: pasos([['Frecuencia y pulsación', html`${M`f = \frac{15}{60} = 0{,}25 \u{Hz} \qquad T = 4 \u{s} \qquad \omega = \frac{2\pi}{T} = 1{,}57 \u{rad/s}`}`], ['Posición y velocidad a los 0,5 s (x = A sen ωt)', html`${M`x = 0{,}2\sen(0{,}785) = 0{,}141 \u{m} \qquad v = A\omega\cos(0{,}785) = 0{,}222 \u{m/s}`}`], ['a) Energía cinética', html`${M`E_c = \tfrac12 \cdot 2 \cdot 0{,}222^2 = 0{,}049 \u{J}`}`], ['b) Aceleración', html`${M`a = -\omega^2 x = -2{,}47 \cdot 0{,}141 = -0{,}35 \u{m/s²}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p2-2024-r2-rec2', parc: 'p2', tipo: 'recup', orden: 15, fecha: '2024-12-12', short: '2024 · 2.º recup. 1R2',
    title: 'Segundo recuperatorio del segundo parcial · 2024 · Comisión 1R2', sub: 'Masa que comprime un resorte al pie de una rampa lisa, impulso sobre una pelota de tenis y polea móvil en equilibrio.',
    temas: ['Conservación de la energía', 'Impulso', 'Estática de una polea'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'Rampa lisa y resorte', lab: 'resorte',
        enun: html`<p>Una masa de 8 kg se deja libre a partir del reposo sobre una rampa curva lisa. Al pie de la rampa, 10 m más abajo, se instala un resorte de constante k = 400 N/m. Calcule: a) la máxima compresión que sufrirá el resorte; b) el trabajo neto sobre la masa desde que parte hasta justo antes de tocar el resorte; c) la máxima energía potencial que acumula el resorte.</p>`,
        resp: html`<p>a) 1,98 m. b) 784 J. c) 784 J.</p>`,
        sol: pasos([['b) Trabajo neto = variación de la energía cinética', html`${M`W = m g h = 8 \cdot 9{,}8 \cdot 10 = 784 \u{J}`}`], ['c) Toda esa energía se almacena en el resorte', html`${M`E_{p,\max} = 784 \u{J}`}`], ['a) Compresión', html`${M`\tfrac12 k x^2 = 784 \;\Rightarrow\; x = \sqrt{\frac{2 \cdot 784}{400}} = 1{,}98 \u{m}`}`]]) },
      { titulo: 'La raqueta y la pelota de tenis', lab: 'choques',
        enun: html`<p>Un jugador de tenis recibe un tiro con la pelota (0,060 kg) que viaja horizontalmente a 50,0 m/s y regresa el tiro con la pelota viajando horizontalmente a 40,0 m/s en sentido opuesto. a) ¿Cuál es el impulso que la raqueta entrega a la pelota?</p>`,
        resp: html`<p>5,4 N·s, en el sentido del tiro de regreso (−5,4 N·s con el eje x positivo en el sentido de llegada).</p>`,
        sol: pasos([['Impulso = variación de la cantidad de movimiento', html`${M`J = m\,(v_f - v_i) = 0{,}060\,(-40 - 50) = -5{,}4 \u{N·s}`}`]]) },
      { titulo: 'Polea móvil en equilibrio', lab: 'nudo',
        enun: html`<p>Si la polea es de masa despreciable y el bloque W pesa 100 newton, calcule la fuerza P necesaria para mantener el sistema en la posición mostrada (cuerda que sube a 53° con la horizontal hacia la izquierda y a la vertical hacia el techo; P actúa horizontalmente sobre el eje de la polea).</p>`,
        resp: html`<p>33,4 N (33,5 N con la cátedra).</p>`,
        sol: pasos([['Equilibrio vertical: la cuerda tira dos veces (un tramo vertical y uno a 53°)', html`${M`T + T\sen53° = W \;\Rightarrow\; T = \frac{100}{1{,}8} = 55{,}6 \u{N}`}`], ['Equilibrio horizontal', html`${M`P = T\cos53° = 55{,}6 \cdot 0{,}60 = 33{,}4 \u{N}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p2-2024-r2', parc: 'p2', tipo: 'parcial', orden: 16, fecha: '2024-11-26', short: '2024 · 1R2',
    title: 'Segundo parcial · 2024 · Comisión 1R2', sub: 'Bloque en un plano rugoso con una fuerza aplicada, viga sostenida por un tensor y carro que arrastra una polea con inercia.',
    temas: ['Trabajo y energía', 'Estática de una viga', 'Dinámica rotacional'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'Plano inclinado rugoso con una fuerza', lab: 'trabajo',
        enun: html`<p>Un bloque de masa 2,0 kg es lanzado deslizándose sobre el plano inclinado rugoso (α = 30°, ${m`\mu_d = 0{,}20`}) desde el punto A, con una energía cinética de 49 J. Recorre 1,0 m hasta el punto B. A partir de ahí actúa sobre el bloque una fuerza constante paralela al plano, de módulo 15 N, recorriendo hasta el punto C una distancia de 2,0 m (el bloque sigue subiendo). Usando los teoremas trabajo-energía, calcular: a) la velocidad en B; b) la energía mecánica en C (tomando como nivel cero la altura de A).</p>`,
        resp: html`<p>a) 5,98 m/s. b) 68,8 J.</p>`,
        sol: pasos([['a) Tramo AB: sube 1 m con roce', html`${M`W_{AB} = -m g\,d\,(\sen30° + \mu\cos30°) = -19{,}6\,(0{,}673) = -13{,}2 \u{J}`}${M`E_{c,B} = 49 - 13{,}2 = 35{,}8 \u{J} \;\Rightarrow\; v_B = \sqrt{\frac{2 \cdot 35{,}8}{2}} = 5{,}98 \u{m/s}`}`], ['Energía mecánica en B (altura 0,5 m)', html`${M`E_{m,B} = 35{,}8 + 2 \cdot 9{,}8 \cdot 0{,}5 = 45{,}6 \u{J}`}`], ['b) Tramo BC: la fuerza no conservativa neta es F − roce', html`${M`f_r = 0{,}20 \cdot 2 \cdot 9{,}8\cos30° = 3{,}39 \u{N} \qquad E_{m,C} = 45{,}6 + (15 - 3{,}39) \cdot 2 = 68{,}8 \u{J}`}`]]) },
      { titulo: 'Viga con un tensor y una masa colgada', lab: 'viga',
        enun: html`<p>El sistema de la figura se encuentra en equilibrio: una viga horizontal homogénea de masa M = 100 kg y longitud l = 12,0 m, articulada en la pared (punto A), sostenida por un tensor que forma α = 60° con la viga y se une a ella a 2/3 de la longitud desde A; del extremo libre cuelga una masa m = 300 kg. Calcular: a) la tensión del cable I; b) la componente horizontal de la fuerza en el apoyo A.</p>`,
        resp: html`<p>a) 5941 N. b) 2971 N.</p>`,
        sol: pasos([['Momentos respecto de A', html`${M`T\sen60°\cdot\tfrac23 l = M g\,\tfrac{l}{2} + m g\,l \;\Rightarrow\; T = \frac{490 + 2940}{\tfrac23\sen60°} = 5941 \u{N}`}`], ['Equilibrio horizontal', html`${M`R_x = T\cos60° = 2971 \u{N}`}`]]) },
      { titulo: 'El carro, la polea y el bloque', lab: 'polea3d',
        enun: html`<p>El carro que se muestra se desplaza por el tablero de la mesa a medida que el bloque cae. Considere la masa de las ruedas del carro despreciable, ${m`m_1 = 2{,}0 \u{kg}`} (bloque), ${m`m_2 = 4{,}0 \u{kg}`} (carro), ${m`I = 0{,}4 \u{kg·m²}`} y ${m`r = 20{,}0 \u{cm}`} (polea). Descarte la fricción. Calcular: a) la aceleración del carro; b) la tensión de la cuerda (de cada lado de la polea).</p>`,
        resp: html`<p>a) 1,23 m/s². b) 17,2 N en el tramo del bloque y 4,9 N en el tramo del carro.</p>`,
        sol: pasos([['Ecuaciones', html`${M`m_1 g - T_1 = m_1 a \qquad T_2 = m_2 a \qquad (T_1 - T_2)\,r = I\,\frac{a}{r}`}`], ['a) Aceleración', html`${M`a = \frac{m_1 g}{m_1 + m_2 + I/r^2} = \frac{19{,}6}{2 + 4 + 10} = 1{,}23 \u{m/s²}`}`], ['b) Tensiones', html`${M`T_1 = m_1(g - a) = 17{,}2 \u{N} \qquad T_2 = m_2 a = 4{,}9 \u{N}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p2-2024-r2-rec', parc: 'p2', tipo: 'recup', orden: 17, fecha: '2024-12-05', short: '2024 · Recup. 1R2',
    title: 'Recuperatorio del segundo parcial · 2024 · Comisión 1R2', sub: 'Andamio con dos cables, choque frontal entre un auto y un camión y sistema masa-resorte.',
    temas: ['Estática de un andamio', 'Choque plástico', 'MAS'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'El andamio y el pintor', lab: 'viga',
        enun: html`<p>Un andamio uniforme de 40,0 kg y de 6,0 metros de longitud está soportado por dos cables de masa despreciable. Un pintor de 80,0 kg se sitúa a 1,0 m del extremo izquierdo del andamio y su equipo de pintura (balde) está a 1,5 m del extremo derecho. Si la tensión del cable izquierdo es el doble que la del cable derecho, calcule: a) la tensión del cable más cercano al pintor; b) la masa del balde con su equipo de pintura.</p>`,
        resp: html`<p>a) 888,6 N. b) 16 kg.</p>`,
        sol: pasos([['Equilibrio vertical con T_izq = 2·T_der', html`${M`3\,T_d = (40 + 80 + m_b)\,g`}`], ['Momentos respecto del extremo izquierdo', html`${M`6\,T_d = 40 g \cdot 3 + 80 g \cdot 1 + m_b g \cdot 4{,}5`}`], ['Resolución', html`${M`2\,(120 + m_b) = 120 + 80 + 4{,}5\,m_b \;\Rightarrow\; m_b = 16 \u{kg}`}${M`T_d = \frac{136 \cdot 9{,}8}{3} = 444{,}3 \u{N} \qquad T_i = 2\,T_d = 888{,}6 \u{N}`}`]]) },
      { titulo: 'Choque frontal entre un auto y un camión', lab: 'choques',
        enun: html`<p>Un auto deportivo de 1050 kg se desplaza hacia el oeste a 15,0 m/s por una carretera horizontal cuando choca frontalmente con un camión de 6320 kg, que viaja hacia el este por el mismo camino a 10,0 m/s. Los dos vehículos quedan pegados después del choque. Determine: a) la velocidad (módulo, dirección y sentido) que tendrán los dos vehículos inmediatamente después del choque; b) el cambio de energía cinética del sistema de los dos vehículos debido al choque.</p>`,
        resp: html`<p>a) 6,44 m/s hacia el este. b) −2,81·10⁵ J.</p>`,
        sol: pasos([['a) Conservación de la cantidad de movimiento (este positivo)', html`${M`6320 \cdot 10 - 1050 \cdot 15 = 7370\,U \;\Rightarrow\; U = \frac{47\,450}{7370} = 6{,}44 \u{m/s}`}`], ['b) Variación de energía cinética', html`${M`E_{c,i} = \tfrac12 \cdot 1050 \cdot 15^2 + \tfrac12 \cdot 6320 \cdot 10^2 = 4{,}34 \cdot 10^{5} \u{J}`}${M`E_{c,f} = \tfrac12 \cdot 7370 \cdot 6{,}44^2 = 1{,}53 \cdot 10^{5} \u{J} \;\Rightarrow\; \Delta E_c = -2{,}81 \cdot 10^{5} \u{J}`}`]]) },
      { titulo: 'Sistema masa-resorte', lab: 'mas',
        enun: html`<p>Un sistema masa-resorte oscila con MAS en un plano horizontal sin rozamiento de modo tal que cuando se ha desplazado 0,05 metro de la posición de equilibrio, su energía cinética es de 7,0 J. Sabiendo que la masa es de 0,070 kg y la constante elástica del resorte es de 50,0 N/m, calcule: a) el período del movimiento expresado en segundos; b) la energía mecánica del sistema.</p>`,
        resp: html`<p>a) 0,235 s. b) 7,06 J.</p>`,
        sol: pasos([['a) Período', html`${M`T = 2\pi\sqrt{\frac{m}{k}} = 2\pi\sqrt{\frac{0{,}070}{50}} = 0{,}235 \u{s}`}`], ['b) Energía mecánica = cinética + potencial elástica', html`${M`E = 7{,}0 + \tfrac12 \cdot 50 \cdot 0{,}05^2 = 7{,}0 + 0{,}0625 = 7{,}06 \u{J}`}`]]) }
    ]
  });
})();
