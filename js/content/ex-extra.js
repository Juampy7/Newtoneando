/* Más parciales de la cátedra (PDF con resolución): 2022 y 2023. */
(function () {
  const { html, m, M, pasos } = NEW;

  NEW.examen({
    id: 'p1-2023-k', parc: 'p1', tipo: 'parcial', orden: 9, fecha: '2023-07-01', short: '2023 · 1K1-1K2',
    title: 'Primer parcial · 2023 · Comisiones 1K1 y 1K2', sub: 'Auto que alcanza a un tren, bloques en un plano liso con polea y bombardeo desde dos aviones.',
    temas: ['Encuentro MRU-MRUV', 'Polea y plano inclinado', 'Tiro horizontal'],
    nota: 'Los resultados coinciden con la resolución de la cátedra.',
    problemas: [
      { titulo: 'El auto y el tren', lab: 'encuentro',
        enun: html`<p>Un auto se detiene ante un semáforo en rojo en el mismo instante en que junto a él pasa un tren a 12,0 m/s (vía paralela). El auto queda detenido 6,0 s y luego parte con 2,0 m/s². Determine: a) el tiempo que tarda en alcanzar al tren, desde que parte; b) la distancia recorrida; c) su rapidez en ese instante.</p>`,
        resp: html`<p>a) 16,4 s. b) 269 m. c) 32,8 m/s.</p>`,
        sol: pasos([['Cuando el auto arranca, el tren le lleva 72 m', html`${M`x_A = t^2 \qquad x_T = 72 + 12t`}`], ['Encuentro', html`${M`t^2 - 12t - 72 = 0 \;\Rightarrow\; t = \frac{12 + 20{,}8}{2} = 16{,}4 \u{s}`}${M`x = 16{,}4^2 = 269 \u{m} \qquad v = 2 \cdot 16{,}4 = 32{,}8 \u{m/s}`}`]]) },
      { titulo: 'Plano liso y masa colgante',
        enun: html`<p>${m`m_1 = 5{,}00 \u{kg}`} cuelga y ${m`m_2 = 3{,}00 \u{kg}`} está sobre un plano sin fricción de 60,0°, unidos por una cuerda sobre una polea ideal. a) Aceleración. b) Tensión. c) Coeficiente de roce necesario entre m₂ y el plano para que el sistema no acelere.</p>`,
        resp: html`<p>a) 2,94 m/s². b) 34,3 N. c) 1,6.</p>`,
        sol: pasos([['Fuerza neta', html`${M`m_1 g - m_2 g\sen60° = 49 - 25{,}5 = 23{,}5 \u{N} \qquad a = \frac{23{,}5}{8} = 2{,}94 \u{m/s²}`}`], ['Tensión', html`${M`T = m_1(g - a) = 34{,}3 \u{N}`}`], ['c) El rozamiento tiene que valer 23,5 N', html`${M`\mu = \frac{23{,}5}{m_2 g\cos60°} = \frac{23{,}5}{14{,}7} = 1{,}6`}`]]) },
      { titulo: 'Dos aviones y un mismo blanco', lab: 'tiro3d',
        enun: html`<p>Dos aviones en la misma vertical vuelan horizontalmente en el mismo sentido, a 2000 m y 8000 m. Quieren bombardear el mismo objetivo; el más alto va a 100 m/s. a) Velocidad del más bajo. b) Tiempo de caída de la bomba del más alto. c) Velocidad de impacto de la bomba del más bajo.</p>`,
        resp: html`<p>a) 200 m/s. b) 40,4 s. c) 281 m/s.</p>`,
        sol: pasos([['Avión alto', html`${M`t_A = \sqrt{\frac{2 \cdot 8000}{9{,}8}} = 40{,}4 \u{s} \qquad x = 100 \cdot 40{,}4 = 4040 \u{m}`}`], ['Avión bajo: mismo alcance', html`${M`t_B = \sqrt{\frac{2 \cdot 2000}{9{,}8}} = 20{,}2 \u{s} \qquad v_B = \frac{4040}{20{,}2} = 200 \u{m/s}`}`], ['Impacto', html`${M`v_y = 9{,}8 \cdot 20{,}2 = 198 \u{m/s} \qquad v = \sqrt{200^2 + 198^2} = 281 \u{m/s}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p1-2023-r2', parc: 'p1', tipo: 'parcial', orden: 10, fecha: '2023-07-01', short: '2023 · 1R2',
    title: 'Primer parcial · 2023 · Comisión 1R2', sub: 'Persecución con dos aceleraciones, plano inclinado con bloque horizontal y piedra desde un acantilado.',
    temas: ['MRUV', 'Polea', 'Rozamiento', 'Tiro oblicuo'],
    nota: 'Los resultados coinciden con la resolución de la cátedra.',
    problemas: [
      { titulo: 'Persecución acelerada',
        enun: html`<p>Dos móviles A y B, separados 2000 m, parten del reposo a la vez, A persiguiendo a B; B acelera a 0,32 m/s². Se encuentran a 3025 m del punto de partida de B. a) Tiempo hasta el encuentro. b) Aceleración de A. c) Velocidad de B en el encuentro.</p>`,
        resp: html`<p>a) 137,5 s. b) 0,532 m/s². c) 44 m/s.</p>`,
        sol: pasos([['B', html`${M`3025 = \tfrac12 \cdot 0{,}32\,t^2 \;\Rightarrow\; t = 137{,}5 \u{s}`}`], ['A recorre 5025 m en ese tiempo', html`${M`a_A = \frac{2 \cdot 5025}{137{,}5^2} = 0{,}532 \u{m/s²} \qquad v_B = 0{,}32 \cdot 137{,}5 = 44 \u{m/s}`}`]]) },
      { titulo: 'Bloque en el plano y bloque en la mesa',
        enun: html`<p>Sin rozamiento, ${m`m_1 = 3 \u{kg}`} está sobre un plano de 40° y ${m`m_2 = 7 \u{kg}`} sobre una superficie horizontal, unidos por una cuerda que pasa por una polea. a) Aceleración. b) Tensión. c) Coeficiente de roce entre m₂ y el plano horizontal para que el sistema no acelere.</p>`,
        resp: html`<p>a) 1,89 m/s². b) 13,2 N. c) 0,276.</p>`,
        sol: pasos([['Fuerza neta', html`${M`m_1 g\sen40° = 18{,}9 \u{N} \qquad a = \frac{18{,}9}{10} = 1{,}89 \u{m/s²} \qquad T = 7 \cdot 1{,}89 = 13{,}2 \u{N}`}`], ['c)', html`${M`\mu = \frac{18{,}9}{7 \cdot 9{,}8} = 0{,}276`}`]]) },
      { titulo: 'Piedra desde un acantilado', lab: 'tiro3d',
        enun: html`<p>Una roca se lanza desde un acantilado de 150 m con 40 m/s a 70° de elevación. a) ¿A qué altura sobre el borde se eleva? b) ¿Cuándo golpea el suelo? c) Alcance horizontal.</p>`,
        resp: html`<p>a) 72,1 m. b) 10,6 s. c) 145 m.</p>`,
        sol: pasos([['Componentes', html`${M`v_{0x} = 13{,}7 \u{m/s} \qquad v_{0y} = 37{,}6 \u{m/s} \qquad h = \frac{37{,}6^2}{19{,}6} = 72{,}1 \u{m}`}`], ['Vuelo', html`${M`4{,}9t^2 - 37{,}6t - 150 = 0 \;\Rightarrow\; t = 10{,}6 \u{s} \qquad x = 13{,}7 \cdot 10{,}6 = 145 \u{m}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p2-2022-k', parc: 'p2', tipo: 'parcial', orden: 4, fecha: '2022-11-29', short: '2022 · 1K1-1K2',
    title: 'Segundo parcial · 2022 · Comisiones 1K1 y 1K2', sub: 'Bloque que baja por una pista circular y choca una bola colgada, disco con masa colgante y esfera que flota en dos líquidos.',
    temas: ['Energía', 'Coeficiente de restitución', 'Polea con masa', 'Arquímedes'],
    nota: 'Los resultados coinciden con la resolución de la cátedra.',
    problemas: [
      { titulo: 'Bloque contra bola colgada', lab: 'choques',
        enun: html`<p>Un bloque A de 1,25 kg se suelta desde θ = 90° en una pista circular lisa de radio 0,600 m y choca abajo con una bola B de 2 kg colgada de una cuerda de 0,900 m (e = 0,80). a) Velocidad de A después del choque. b) Velocidad de B. c) Altura que sube B.</p>`,
        resp: html`<p>a) −0,37 m/s (rebota). b) 2,37 m/s. c) 0,29 m.</p>`,
        sol: pasos([['A llega abajo', html`${M`v_A = \sqrt{2 \cdot 9{,}8 \cdot 0{,}6} = 3{,}43 \u{m/s}`}`], ['Choque con e = 0,8', html`${M`u_A = \frac{(1{,}25 - 0{,}8 \cdot 2)\,3{,}43}{3{,}25} = -0{,}37 \u{m/s} \qquad u_B = \frac{1{,}25 \cdot 1{,}8 \cdot 3{,}43}{3{,}25} = 2{,}37 \u{m/s}`}`], ['Subida de B', html`${M`h = \frac{2{,}37^2}{19{,}6} = 0{,}29 \u{m}`}`]]) },
      { titulo: 'Disco y masa colgante', lab: 'polea3d',
        enun: html`<p>Un disco de M = 2,00 kg, R = 30,0 cm e I = 0,0900 kg·m² sostiene con una cuerda una masa de 0,500 kg que se suelta desde el reposo. a) Tensión. b) Aceleración angular. c) Velocidad tras bajar 2 m.</p>`,
        resp: html`<p>a) 3,27 N. b) 10,9 rad/s². c) 3,61 m/s.</p>`,
        sol: pasos([['Ecuaciones', html`${M`mg - T = ma \qquad TR = I\frac{a}{R} \;\Rightarrow\; a = \frac{mg}{m + I/R^2} = \frac{4{,}9}{1{,}5} = 3{,}27 \u{m/s²}`}`], ['Resultados', html`${M`T = \frac{I}{R^2}a = 3{,}27 \u{N} \qquad \alpha = \frac{a}{R} = 10{,}9 \u{rad/s²} \qquad v = \sqrt{2 \cdot 3{,}27 \cdot 2} = 3{,}61 \u{m/s}`}`]]) },
      { titulo: 'Esfera en agua y en aceite', lab: 'arquimedes3d',
        enun: html`<p>Una esfera maciza flota en agua con el 50 % sumergido y en aceite con el 60 %. a) Densidad del aceite. b) Densidad de la esfera. c) Radio para que en agua el empuje sea 10 N.</p>`,
        resp: html`<p>a) 833 kg/m³. b) 500 kg/m³. c) 7,87 cm.</p>`,
        sol: pasos([['Densidades', html`${M`\rho_e = 0{,}5 \cdot 1000 = 500 \qquad \rho_{ac} = \frac{500}{0{,}6} = 833 \u{kg/m³}`}`], ['c) Empuje = peso = 10 N', html`${M`500 \cdot 9{,}8\,V = 10 \;\Rightarrow\; V = 2{,}04 \cdot 10^{-3} \u{m³} \;\Rightarrow\; R = \sqrt[3]{\tfrac{3V}{4\pi}} = 7{,}87 \u{cm}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p2-2022-r2', parc: 'p2', tipo: 'parcial', orden: 5, fecha: '2022-11-29', short: '2022 · 1R2',
    title: 'Segundo parcial · 2022 · Comisión 1R2', sub: 'Choque plástico y resorte, bloque de madera que flota y tablón articulado con cuerda.',
    temas: ['Energía con pérdidas', 'Choque plástico', 'Flotación', 'Estática del rígido'],
    nota: 'Los resultados coinciden con la resolución de la cátedra.',
    problemas: [
      { titulo: 'Pista, choque y resorte', lab: 'resorte',
        enun: html`<p>Un bloque de 1 kg se suelta desde 5 m por una pista curva y pierde el 30 % de su energía en el descenso. Abajo, sin roce, choca con un bloque de 3 kg al que queda unido y ambos comprimen un resorte 40 cm como máximo. a) Constante del resorte. b) Energía disipada en el choque. c) Velocidad después del choque.</p>`,
        resp: html`<p>a) 107 N/m. b) 25,7 J. c) 2,07 m/s.</p>`,
        sol: pasos([['Llegada', html`${M`\tfrac12 v^2 = 0{,}7 \cdot 9{,}8 \cdot 5 \;\Rightarrow\; v = 8{,}28 \u{m/s}`}`], ['Choque plástico', html`${M`V = \frac{8{,}28}{4} = 2{,}07 \u{m/s} \qquad E = \tfrac12 \cdot 4 \cdot 2{,}07^2 = 8{,}57 \u{J}`}<p>Antes del choque había 34,3 J: se disiparon 25,7 J.</p>`], ['Resorte', html`${M`\tfrac12 k\,(0{,}40)^2 = 8{,}57 \;\Rightarrow\; k = 107 \u{N/m}`}`]]) },
      { titulo: 'Bloque de madera que flota', lab: 'arquimedes3d',
        enun: html`<p>Un bloque de 20 × 10 × 6 cm (700 kg/m³) flota con la cara mayor horizontal. a) ¿Cuánto se hunde? b) ¿Cuánto más si se lo empuja con 2 N? c) Empuje en ese caso.</p>`,
        resp: html`<p>a) 4,2 cm. b) 1 cm. c) 10,2 N.</p>`,
        sol: pasos([['a) Fracción sumergida = 0,7', html`${M`h = 0{,}7 \cdot 6 = 4{,}2 \u{cm}`}`], ['b) Los 2 N extra los equilibra más empuje', html`${M`\Delta h = \frac{2}{1000 \cdot 9{,}8 \cdot 0{,}20 \cdot 0{,}10} = 1{,}0 \u{cm} \qquad E = 700 \cdot 1{,}2 \cdot 10^{-3} \cdot 9{,}8 + 2 = 10{,}2 \u{N}`}`]]) },
      { titulo: 'Tablón con cuerda', lab: 'viga',
        enun: html`<p>Un tablón de 5 m y 50 N, apernado en A (formando 60° con la pared), está sostenido por una cuerda en su extremo superior (a 30° de la horizontal) que resiste 50 N. Una carga de 100 N cuelga a una distancia horizontal x de A. a) x máximo. b) y c) Componentes horizontal y vertical de la fuerza del perno.</p>`,
        resp: html`<p>a) 1,08 m. b) 43,3 N. c) 125 N.</p>`,
        sol: pasos([['Momentos respecto de A con T = 50 N', html`<p>Brazo de la cuerda: ${m`5\cos30° = 4{,}33 \u{m}`} (es perpendicular al tablón). Brazo del peso del tablón: ${m`2{,}5\cos30° = 2{,}165 \u{m}`}.</p>${M`50 \cdot 4{,}33 - 50 \cdot 2{,}165 - 100\,x = 0 \;\Rightarrow\; x = 1{,}08 \u{m}`}`], ['Fuerzas del perno', html`${M`R_x = 50\cos30° = 43{,}3 \u{N} \qquad R_y = 50 + 100 - 50\sen30° = 125 \u{N}`}`]]) }
    ]
  });
})();
