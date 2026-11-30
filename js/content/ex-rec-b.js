/* Recuperatorios del primer parcial 2023 (carpeta «Parciales resueltos» de la cátedra). */
(function () {
  const { html, m, M, pasos } = NEW;

  const autoTren = {
    titulo: 'El auto y el tren', lab: 'encuentro',
    enun: html`<p>Un automóvil se detiene ante un semáforo en rojo en el mismo instante en que junto a él pasa un tren con una rapidez constante de 12,0 m/s (vía paralela). El automóvil permanece detenido 6,0 s y luego parte con una aceleración constante de 2,0 m/s². Determine: a) el tiempo que emplea el automóvil en alcanzar al tren, medido desde que partió; b) la distancia que recorrió desde el semáforo hasta que alcanzó al tren; c) la rapidez del automóvil en ese instante.</p>`,
    resp: html`<p>a) 16,4 s. b) 269 m (268,6 m con la cátedra). c) 32,8 m/s.</p>`,
    sol: pasos([['Cuando el auto arranca, el tren ya le lleva 72 m', html`${M`x_A = t^2 \qquad x_T = 72 + 12\,t`}`], ['Encuentro', html`${M`t^2 - 12\,t - 72 = 0 \;\Rightarrow\; t = \frac{12 + 20{,}8}{2} = 16{,}4 \u{s}`}`], ['Distancia y rapidez', html`${M`x = 16{,}4^2 = 269 \u{m} \qquad v = 2 \cdot 16{,}4 = 32{,}8 \u{m/s}`}`]]) };

  const aviones = {
    titulo: 'Dos aviones y un mismo blanco', lab: 'tiro3d',
    enun: html`<p>Dos aviones están en la misma vertical y se mueven horizontalmente, en línea recta, en la misma dirección y sentido. Uno está a 2000 m del suelo y el otro a 8000 m. Pretenden bombardear el mismo objetivo. Siendo 100 m/s la velocidad del más alto: a) ¿qué velocidad debe llevar el avión que vuela más bajo? b) ¿cuánto demora la bomba del avión superior en llegar al piso? c) ¿cuál es la velocidad de impacto de la bomba del avión inferior?</p>`,
    resp: html`<p>a) 200 m/s. b) 40,4 s. c) 281 m/s.</p>`,
    sol: pasos([['Avión alto', html`${M`t_A = \sqrt{\frac{2 \cdot 8000}{9{,}8}} = 40{,}4 \u{s} \qquad x = 100 \cdot 40{,}4 = 4040 \u{m}`}`], ['Avión bajo: mismo alcance', html`${M`t_B = \sqrt{\frac{2 \cdot 2000}{9{,}8}} = 20{,}2 \u{s} \qquad v_B = \frac{4040}{20{,}2} = 200 \u{m/s}`}`], ['Impacto de la bomba baja', html`${M`v_y = 9{,}8 \cdot 20{,}2 = 198 \u{m/s} \qquad v = \sqrt{200^2 + 198^2} = 281 \u{m/s}`}`]]) };

  NEW.examen({
    id: 'p1-2023-k-rec', parc: 'p1', tipo: 'recup', orden: 13, fecha: '2023-07-15', short: '2023 · Recup. 1K1-1K2',
    title: 'Recuperatorio del primer parcial · 2023 · Comisiones 1K1 y 1K2', sub: 'Persecución con dos aceleraciones, bloque en un plano que arrastra a otro sobre la mesa y motociclista que salta un charco.',
    temas: ['MRUV', 'Polea y plano inclinado', 'Tiro oblicuo'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'Persecución acelerada', lab: 'encuentro',
        enun: html`<p>Dos móviles A y B, situados a 2000 m de distancia, salen simultáneamente uno en persecución del otro, con aceleración constante ambos. La del más lento, el B, es de 0,32 m/s² y la del móvil A es de 0,53 m/s². Calcular: a) el tiempo que tardan en encontrarse; b) la distancia que recorre A hasta alcanzar a B; c) la velocidad de A en el momento del encuentro.</p>`,
        resp: html`<p>a) 138 s. b) 5,05 km (5046 m con la cátedra). c) 73 m/s.</p>`,
        sol: pasos([['Posiciones (parten del reposo)', html`${M`x_A = \tfrac12\,0{,}53\,t^2 \qquad x_B = 2000 + \tfrac12\,0{,}32\,t^2`}`], ['Encuentro: x_A = x_B', html`${M`0{,}105\,t^2 = 2000 \;\Rightarrow\; t = 138 \u{s}`}`], ['Distancia y velocidad de A', html`${M`x_A = 0{,}265 \cdot 138^2 \approx 5{,}05 \cdot 10^3 \u{m} \qquad v_A = 0{,}53 \cdot 138 = 73 \u{m/s}`}`]]) },
      { titulo: 'Bloque en el plano y bloque en la mesa', lab: 'poleas',
        enun: html`<p>En el sistema de la figura no existe rozamiento entre los bloques y la superficie donde se apoyan. Si ${m`m_1 = 3 \u{kg}`} (en el plano) y ${m`m_2 = 7 \u{kg}`} (sobre la mesa horizontal), con el plano inclinado a 40°, calcule: a) el módulo de la aceleración de los bloques; b) la tensión de la cuerda; c) el coeficiente de rozamiento necesario entre m₂ y el plano horizontal para que el sistema no acelere.</p>`,
        resp: html`<p>a) 1,89 m/s². b) 13,2 N. c) 0,276.</p>`,
        sol: pasos([['Fuerza neta', html`${M`m_1 g\sen40° = 18{,}9 \u{N} \qquad a = \frac{18{,}9}{3 + 7} = 1{,}89 \u{m/s²}`}`], ['Tensión (bloque sobre la mesa)', html`${M`T = m_2 a = 7 \cdot 1{,}89 = 13{,}2 \u{N}`}`], ['c) El roce debe valer 18,9 N', html`${M`\mu = \frac{18{,}9}{m_2 g} = \frac{18{,}9}{68{,}6} = 0{,}276`}`]]) },
      { titulo: 'La moto y el charco', lab: 'tiro3d',
        enun: html`<p>Un motociclista abandona una rampa de 15° para cruzar un charco de agua de 20 m de ancho (la rampa y la orilla opuesta están al mismo nivel). a) ¿Cuál es la mínima velocidad que debe llevar la moto al abandonar la rampa para cruzar el charco? b) ¿Cuánto tiempo demora en cruzarlo? c) ¿Cuánto se eleva sobre el nivel del agua?</p>`,
        resp: html`<p>a) 19,8 m/s. b) 1,05 s. c) 1,33 m.</p>`,
        sol: pasos([['a) Alcance igual al ancho del charco', html`${M`R = \frac{v_0^2\sen(2\cdot15°)}{g} = 20 \;\Rightarrow\; v_0 = \sqrt{\frac{20 \cdot 9{,}8}{0{,}5}} = 19{,}8 \u{m/s}`}`], ['b) Tiempo de vuelo', html`${M`t = \frac{20}{v_0\cos15°} = \frac{20}{19{,}1} = 1{,}05 \u{s}`}`], ['c) Altura máxima', html`${M`h = \frac{(v_0\sen15°)^2}{2g} = \frac{5{,}12^2}{19{,}6} = 1{,}33 \u{m}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p1-2023-rec2', parc: 'p1', tipo: 'recup', orden: 14, fecha: '2023-08-01', short: '2023 · 2.º recuperatorio',
    title: 'Segundo recuperatorio del primer parcial · 2023 · 1K1, 1K2 y 1R2', sub: 'Policía en moto que persigue a un auto, bloque en un plano que levanta a otro y pelota lanzada desde una azotea.',
    temas: ['Encuentro MRU-MRUV', 'Polea y plano inclinado', 'Tiro oblicuo'],
    nota: 'Las respuestas coinciden con la resolución de la cátedra, salvo diferencias de redondeo en el problema 1.',
    problemas: [
      { titulo: 'El policía en moto', lab: 'encuentro',
        enun: html`<p>Un auto circula a una velocidad constante de 30 m/s por una carretera recta. Un policía en moto, ubicado 100 m detrás del auto, lo observa y decide perseguirlo. La moto parte del reposo y acelera a una tasa constante de 5 m/s². Calcular: a) ¿cuánto tarda el policía en alcanzar al auto? b) ¿qué distancia total ha recorrido la moto cuando alcanza al auto? c) ¿a qué velocidad se encuentra la moto cuando alcanza al auto?</p>`,
        resp: html`<p>a) 14,7 s (14,8 s en la resolución de la cátedra). b) 542 m (543 m). c) 73,6 m/s (73,8 m/s).</p>`,
        sol: pasos([['Posiciones', html`${M`x_M = 2{,}5\,t^2 \qquad x_A = 100 + 30\,t`}`], ['Encuentro', html`${M`2{,}5\,t^2 - 30\,t - 100 = 0 \;\Rightarrow\; t = \frac{30 + 43{,}6}{5} = 14{,}7 \u{s}`}`], ['Distancia y velocidad de la moto', html`${M`x = 2{,}5 \cdot 14{,}7^2 \approx 542 \u{m} \qquad v = 5 \cdot 14{,}7 = 73{,}6 \u{m/s}`}`]]) },
      { titulo: 'Bloque en el plano y masa colgante', lab: 'poleas',
        enun: html`<p>Dos bloques de masas ${m`m_1 = 2 \u{kg}`} y ${m`m_2 = 3 \u{kg}`} están conectados por una cuerda inextensible y sin masa que pasa por una polea ideal. El bloque m₁ está sobre un plano inclinado liso de 30° y m₂ cuelga. El sistema está inicialmente en reposo. Calcular: a) la aceleración con la que se mueven los bloques; b) la tensión en la cuerda; c) si m₁ se desplaza 5 m a lo largo del plano, ¿cuál es la velocidad final de los bloques?</p>`,
        resp: html`<p>a) 3,92 m/s². b) 17,6 N. c) 6,26 m/s.</p>`,
        sol: pasos([['Fuerza neta (m₂ baja, m₁ sube por el plano)', html`${M`m_2 g - m_1 g\sen30° = 29{,}4 - 9{,}8 = 19{,}6 \u{N} \qquad a = \frac{19{,}6}{5} = 3{,}92 \u{m/s²}`}`], ['Tensión (bloque colgante)', html`${M`T = m_2(g - a) = 3 \cdot 5{,}88 = 17{,}6 \u{N}`}`], ['Velocidad después de 5 m', html`${M`v = \sqrt{2 a d} = \sqrt{2 \cdot 3{,}92 \cdot 5} = 6{,}26 \u{m/s}`}`]]) },
      { titulo: 'Pelota desde la azotea', lab: 'tiro3d',
        enun: html`<p>Un niño lanza una pelota desde la azotea de un edificio de 20 m de altura con una velocidad inicial de 15 m/s formando un ángulo de 30° por sobre la horizontal. Calcular: a) la altura máxima que alcanza la pelota; b) el tiempo que tarda en llegar al suelo; c) la distancia horizontal que recorre hasta que llega al suelo.</p>`,
        resp: html`<p>a) 22,9 m. b) 2,92 s. c) 38 m.</p>`,
        sol: pasos([['Componentes', html`${M`v_{0x} = 15\cos30° = 13{,}0 \u{m/s} \qquad v_{0y} = 15\sen30° = 7{,}5 \u{m/s}`}`], ['a) Altura máxima (medida desde el suelo)', html`${M`h_{\max} = 20 + \frac{7{,}5^2}{19{,}6} = 22{,}9 \u{m}`}`], ['b) Vuelo (y = −20 m)', html`${M`4{,}9\,t^2 - 7{,}5\,t - 20 = 0 \;\Rightarrow\; t = 2{,}92 \u{s}`}`], ['c) Alcance', html`${M`x = 13{,}0 \cdot 2{,}92 = 38 \u{m}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p1-2023-r2-rec', parc: 'p1', tipo: 'recup', orden: 15, fecha: '2023-07-15', short: '2023 · Recup. 1R2',
    title: 'Recuperatorio del primer parcial · 2023 · Comisión 1R2', sub: 'Auto que alcanza a un tren, máquina de Atwood con un bloque que cae al piso y dos aviones sobre un mismo blanco.',
    temas: ['Encuentro MRU-MRUV', 'Máquina de Atwood', 'Tiro horizontal'],
    nota: 'Los resultados coinciden con la resolución de la cátedra.',
    problemas: [
      autoTren,
      { titulo: 'Dos bloques colgantes y el piso', lab: 'poleas',
        enun: html`<p>Los bloques del sistema de la figura (${m`m_1 = 10 \u{kg}`} y ${m`m_2 = 30 \u{kg}`}, colgados de una polea) son dejados en libertad; el bloque 2 está a 10 m del piso. Calcule: a) el módulo de la aceleración de los bloques; b) el módulo de la tensión de la cuerda; c) la velocidad con la que el bloque 2 llega al piso.</p>`,
        resp: html`<p>a) 4,9 m/s². b) 147 N. c) 9,9 m/s.</p>`,
        sol: pasos([['Máquina de Atwood', html`${M`a = \frac{(m_2 - m_1)\,g}{m_1 + m_2} = \frac{20 \cdot 9{,}8}{40} = 4{,}9 \u{m/s²}`}`], ['Tensión', html`${M`T = m_1 (g + a) = 10 \cdot 14{,}7 = 147 \u{N}`}`], ['Llegada al piso', html`${M`v = \sqrt{2 a H} = \sqrt{2 \cdot 4{,}9 \cdot 10} = 9{,}9 \u{m/s}`}`]]) },
      aviones
    ]
  });
})();
