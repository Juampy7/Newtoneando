/* Parciales del primer parcial: enunciados transcriptos de la cátedra y resoluciones paso a paso. */
(function () {
  const { html, m, M, pasos } = NEW;
  const fig = (svg, cap) => '<figure class="fig">' + svg + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>';
  const flecha = (x1, y1, x2, y2, cls) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 9; return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + cls + '" stroke-width="2.4"/><polygon points="' + x2 + ',' + y2 + ' ' + (x2 - h * Math.cos(a - 0.4)) + ',' + (y2 - h * Math.sin(a - 0.4)) + ' ' + (x2 - h * Math.cos(a + 0.4)) + ',' + (y2 - h * Math.sin(a + 0.4)) + '" class="' + cls.replace('v', 'f') + '"/>'; };

  const figMesa = fig(`<svg viewBox="0 0 340 200" width="340"><rect x="20" y="90" width="230" height="12" class="soft"/><circle cx="262" cy="84" r="14" class="soft"/>
    <rect x="120" y="44" width="70" height="46" class="fill-acc" opacity=".85"/><text x="146" y="73" fill="#fff">A</text>
    <line x1="190" y1="70" x2="262" y2="70" class="ink" stroke-width="1.6"/><line x1="276" y1="84" x2="276" y2="140" class="ink" stroke-width="1.6"/>
    <rect x="254" y="140" width="44" height="44" class="fill-acc" opacity=".6"/><text x="270" y="168">B</text><text x="40" y="122">μ = 0,25</text></svg>`, 'Problema 3: A (6,0 kg) sobre la mesa y B (4,0 kg) colgando.');

  // ------------------------------------------------------------------ 2026 · turno mañana · tema I
  NEW.examen({
    id: 'p1-2026-tm1', parc: 'p1', tipo: 'parcial', orden: 1, fecha: '2026-06-30', short: '30/06/2026 · Tema I',
    title: 'Primer parcial · 30/06/2026 · Tema I', sub: 'Turno mañana (Prof. López). MRUV por tramos, tiro oblicuo desde una terraza y bloques con polea.',
    temas: ['MRUV por tramos', 'Gráficos', 'Tiro oblicuo', 'Plano horizontal + polea', 'Rozamiento'],
    nota: 'Los resultados coinciden con la resolución publicada por la cátedra.',
    problemas: [
      { pts: '3 pts', titulo: 'Movimiento en tres tramos', lab: 'mruv',
        enun: html`<p>Un móvil parte desde el reposo en una pista rectilínea y acelera uniformemente durante 8,0 s hasta alcanzar una rapidez de 24 m/s. Luego mantiene esa rapidez durante 12 s y finalmente frena uniformemente hasta detenerse en 6,0 s.</p><p>a) Calcular la aceleración en cada tramo. b) Determinar la distancia total recorrida. c) Construir, en forma cualitativa y con valores característicos, los gráficos x(t), v(t) y a(t). d) Calcular la velocidad media durante todo el movimiento.</p>`,
        resp: html`<p>a) 3,0 m/s²; 0; −4,0 m/s². b) 456 m. d) 17,5 m/s.</p>`,
        sol: pasos([
          ['Esquema con los instantes clave', html`<p>${m`t_0 = 0`} (v = 0) → ${m`t_1 = 8 \u{s}`} (v = 24 m/s) → ${m`t_2 = 20 \u{s}`} (v = 24 m/s) → ${m`t_3 = 26 \u{s}`} (v = 0). Eje x en el sentido del movimiento, origen en la salida.</p>`],
          ['a) Aceleración de cada tramo', html`${M`a_1 = \frac{24 - 0}{8{,}0 - 0} = 3{,}0 \u{m/s²} \qquad a_2 = 0 \qquad a_3 = \frac{0 - 24}{26 - 20} = -4{,}0 \u{m/s²}`}`],
          ['b) Distancia de cada tramo', html`${M`\Delta x_1 = \tfrac12 \cdot 3{,}0 \cdot 8{,}0^2 = 96 \u{m} \qquad \Delta x_2 = 24 \cdot 12 = 288 \u{m} \qquad \Delta x_3 = 24 \cdot 6{,}0 - \tfrac12 \cdot 4{,}0 \cdot 6{,}0^2 = 72 \u{m}`}${M`d = 96 + 288 + 72 = 456 \u{m}`}<p>Control: el área del trapecio bajo v(t) es ${m`\frac{(26 + 12)}{2} \cdot 24 = 456 \u{m}`}.</p>`],
          ['c) Gráficos', html`<p><b>a(t)</b>: escalones 3, 0 y −4 m/s². <b>v(t)</b>: trapecio que sube a 24 m/s en 8 s, se mantiene hasta 20 s y baja a 0 en 26 s. <b>x(t)</b>: parábola cóncava hacia arriba hasta 96 m, recta hasta 384 m y parábola cóncava hacia abajo hasta 456 m, con tangente horizontal al final.</p>`],
          ['d) Velocidad media', html`${M`v_m = \frac{456 \u{m}}{26 \u{s}} = 17{,}5 \u{m/s}`}<p>No es el promedio de 12, 24 y 12 m/s.</p>`]
        ]) },
      { pts: '3,5 pts', titulo: 'Tiro oblicuo desde una terraza', lab: 'tiro3d', labArg: 'parcial',
        enun: html`<p>Desde una terraza situada a 18 m sobre el suelo se lanza una pelota con rapidez inicial de 22 m/s formando un ángulo de 35° sobre la horizontal. Tomar el origen en el punto de lanzamiento.</p><p>a) Escribir las ecuaciones paramétricas x(t) e y(t). b) Determinar el tiempo total de vuelo hasta tocar el suelo. c) Calcular el alcance horizontal. d) Hallar la altura máxima medida desde el suelo. e) Calcular el módulo y la dirección de la velocidad justo antes del impacto.</p>`,
        resp: html`<p>a) ${m`x = 18{,}0\,t`}, ${m`y = 12{,}6\,t - 4{,}9\,t^2`}. b) 3,60 s. c) 64,8 m. d) 26,1 m. e) 28,9 m/s, 51,5° por debajo de la horizontal.</p>`,
        sol: pasos([
          ['Componentes de la velocidad inicial', html`${M`v_{0x} = 22\cos35° = 18{,}0 \u{m/s} \qquad v_{0y} = 22\sen35° = 12{,}6 \u{m/s}`}`],
          ['a) Ecuaciones (origen en el lanzamiento, y hacia arriba)', html`${M`x(t) = 18{,}0\,t \qquad y(t) = 12{,}6\,t - 4{,}9\,t^2`}<p>El suelo queda en ${m`y = -18 \u{m}`}.</p>`],
          ['b) Tiempo de vuelo', html`${M`-18 = 12{,}6\,t - 4{,}9\,t^2 \;\Rightarrow\; 4{,}9t^2 - 12{,}6t - 18 = 0`}${M`t = \frac{12{,}6 + \sqrt{12{,}6^2 + 4 \cdot 4{,}9 \cdot 18}}{2 \cdot 4{,}9} = 3{,}60 \u{s}`}`],
          ['c) Alcance', html`${M`x = 18{,}0 \cdot 3{,}60 = 64{,}8 \u{m}`}`],
          ['d) Altura máxima', html`${M`t_s = \frac{12{,}6}{9{,}8} = 1{,}29 \u{s} \qquad y_{máx} = \frac{12{,}6^2}{2 \cdot 9{,}8} = 8{,}1 \u{m}`}<p>Sobre el suelo: ${m`18 + 8{,}1 = 26{,}1 \u{m}`}.</p>`],
          ['e) Velocidad al impacto', html`${M`v_y = 12{,}6 - 9{,}8 \cdot 3{,}60 = -22{,}7 \u{m/s} \qquad |\vec{v}| = \sqrt{18{,}0^2 + 22{,}7^2} = 28{,}9 \u{m/s}`}${M`\varphi = \arctg\frac{-22{,}7}{18{,}0} = -51{,}5°`}<p>Control por energía: ${m`v^2 = v_0^2 + 2gh = 484 + 353 = 837`}, ${m`v = 28{,}9 \u{m/s}`}.</p>`]
        ]) },
      { pts: '3,5 pts', titulo: 'Bloque sobre la mesa y bloque colgante', lab: 'poleas',
        enun: html`<p>Dos bloques están unidos por una cuerda ideal que pasa por una polea ideal. El bloque A, de masa 6,0 kg, está sobre una mesa horizontal con coeficiente de rozamiento cinético ${m`\mu = 0{,}25`}. El bloque B, de masa 4,0 kg, cuelga verticalmente. El sistema se libera desde el reposo.</p>${figMesa}<p>a) Dibujar los diagramas de cuerpo libre. b) Determinar la aceleración del sistema. c) Calcular la tensión de la cuerda. d) Si el bloque A recorre 1,50 m sobre la mesa, determinar la rapidez del sistema en ese instante.</p>`,
        resp: html`<p>b) 2,45 m/s². c) 29,4 N. d) 2,71 m/s.</p>`,
        sol: pasos([
          ['a) Fuerzas', html`<p><b>A</b>: peso ${m`m_A g = 58{,}8 \u{N}`} hacia abajo, normal N hacia arriba, tensión T hacia la polea y rozamiento ${m`\mu N`} hacia atrás. <b>B</b>: peso ${m`m_B g = 39{,}2 \u{N}`} hacia abajo y tensión T hacia arriba.</p>`],
          ['Ecuaciones (sentido positivo: el del movimiento)', html`${M`\text{A:}\; T - \mu m_A g = m_A a \qquad \text{B:}\; m_B g - T = m_B a`}`],
          ['b) Sumando se elimina T', html`${M`a = \frac{m_B g - \mu m_A g}{m_A + m_B} = \frac{39{,}2 - 14{,}7}{10} = 2{,}45 \u{m/s²}`}`],
          ['c) Tensión', html`${M`T = m_B(g - a) = 4{,}0\,(9{,}8 - 2{,}45) = 29{,}4 \u{N}`}<p>Es menor que el peso de B: si no, B no bajaría acelerando.</p>`],
          ['d) Rapidez tras 1,50 m (MRUV desde el reposo)', html`${M`v = \sqrt{2 a d} = \sqrt{2 \cdot 2{,}45 \cdot 1{,}50} = 2{,}71 \u{m/s}`}`]
        ]) }
    ],
    tips: html`<ul><li>En los tres problemas el primer paso fue un esquema con ejes y datos: la cátedra lo puntúa.</li><li>Escribí las respuestas con unidades y dos o tres cifras significativas, como los datos.</li><li>En tiro oblicuo, cuidado con dónde está el suelo si el origen está en el punto de lanzamiento: es y = −18 m.</li></ul>`
  });

  // ------------------------------------------------------------------ 2026 · tema II
  NEW.examen({
    id: 'p1-2026-tm2', parc: 'p1', tipo: 'parcial', orden: 2, fecha: '2026-06-30', short: '30/06/2026 · Tema II',
    title: 'Primer parcial · 30/06/2026 · Tema II', sub: 'Turno mañana (Prof. López). Acelerar y frenar, tiro sobre una pared y plano inclinado con fuerza.',
    temas: ['MRUV', 'Tiro oblicuo con obstáculo', 'Plano inclinado', 'Rozamiento'],
    problemas: [
      { pts: '3 pts', titulo: 'Acelerar y frenar',
        enun: html`<p>Un automóvil se mueve en línea recta con velocidad inicial de 15 m/s. Al pasar por un punto P comienza a acelerar uniformemente con a = 1,8 m/s² durante 10 s. Después, el conductor frena y el automóvil se detiene uniformemente tras recorrer 90 m adicionales.</p><p>a) Velocidad al finalizar la aceleración. b) Distancia en los primeros 10 s. c) Aceleración de frenado. d) Tiempo total desde P hasta detenerse. e) Distancia total desde P.</p>`,
        resp: html`<p>a) 33 m/s. b) 240 m. c) −6,05 m/s². d) 15,5 s. e) 330 m.</p>`,
        sol: pasos([
          ['a) y b) Tramo de aceleración', html`${M`v_1 = 15 + 1{,}8 \cdot 10 = 33 \u{m/s} \qquad \Delta x_1 = 15 \cdot 10 + \tfrac12 \cdot 1{,}8 \cdot 10^2 = 240 \u{m}`}`],
          ['c) Frenado: no hay tiempo de dato, se usa la ecuación sin t', html`${M`0 = 33^2 + 2a_2 \cdot 90 \;\Rightarrow\; a_2 = -\frac{1089}{180} = -6{,}05 \u{m/s²}`}`],
          ['d) Tiempo total', html`${M`t_2 = \frac{0 - 33}{-6{,}05} = 5{,}45 \u{s} \qquad t = 10 + 5{,}45 = 15{,}5 \u{s}`}`],
          ['e) Distancia total', html`${M`d = 240 + 90 = 330 \u{m}`}`]
        ]) },
      { pts: '3,5 pts', titulo: 'Proyectil y pared', lab: 'tiro3d',
        enun: html`<p>Un proyectil se lanza desde el suelo con rapidez inicial de 28 m/s. Debe pasar por encima de una pared de 9,0 m de altura situada a 35 m del punto de lanzamiento.</p><p>a) Determinar si existe algún ángulo que permita superar la pared. b) Para 50°, calcular la altura del proyectil al llegar a la pared. c) El tiempo en que alcanza la posición horizontal de la pared. d) La altura máxima para ese ángulo. e) El alcance si vuelve al nivel del suelo.</p>`,
        resp: html`<p>a) Sí: cualquier ángulo entre 28,7° y 75,7°. b) 23,2 m. c) 1,94 s. d) 23,5 m. e) 78,8 m.</p>`,
        sol: pasos([
          ['a) Altura al llegar a x = 35 m en función del ángulo', html`<p>Con ${m`t = 35/(28\cos\theta)`} y ${m`1/\cos^2\theta = 1 + \tg^2\theta`}:</p>${M`y = 35\,\tg\theta - \frac{9{,}8 \cdot 35^2}{2 \cdot 28^2}(1 + \tg^2\theta) = 35T - 7{,}81(1 + T^2)`}${M`y \ge 9 \;\Rightarrow\; 7{,}81T^2 - 35T + 16{,}81 \le 0 \;\Rightarrow\; 0{,}547 \le T \le 3{,}93`}<p>Es decir ${m`28{,}7° \le \theta \le 75{,}7°`}: sí existen ángulos.</p>`],
          ['Componentes para 50°', html`${M`v_{0x} = 28\cos50° = 18{,}0 \u{m/s} \qquad v_{0y} = 28\sen50° = 21{,}4 \u{m/s}`}`],
          ['c) y b) Llegada a la pared', html`${M`t = \frac{35}{18{,}0} = 1{,}94 \u{s} \qquad y = 21{,}4 \cdot 1{,}94 - 4{,}9 \cdot 1{,}94^2 = 23{,}2 \u{m} > 9{,}0 \u{m}`}`],
          ['d) Altura máxima', html`${M`h_{máx} = \frac{21{,}4^2}{2 \cdot 9{,}8} = 23{,}5 \u{m}`}<p>Llega a la pared casi en el punto más alto (que ocurre a 2,19 s).</p>`],
          ['e) Alcance', html`${M`R = \frac{v_0^2\sen(2\theta)}{g} = \frac{784\sen100°}{9{,}8} = 78{,}8 \u{m}`}`]
        ]) },
      { pts: '3,5 pts', titulo: 'Bloque tirado por un plano inclinado', lab: 'plano',
        enun: html`<p>Un bloque de 12 kg está sobre un plano inclinado 25°. El coeficiente de rozamiento cinético es ${m`\mu = 0{,}18`}. Una fuerza constante F, paralela al plano e inclinada hacia arriba, tira del bloque.</p><p>a) Diagrama de cuerpo libre. b) F necesaria para que suba con velocidad constante. c) Si F = 95 N, aceleración del bloque. d) Si parte del reposo y recorre 2,0 m con esa fuerza, rapidez final.</p>`,
        resp: html`<p>b) 68,9 N. c) 2,18 m/s². d) 2,95 m/s.</p>`,
        sol: pasos([
          ['a) Fuerzas y componentes', html`<p>Peso (117,6 N), normal, F hacia arriba del plano y rozamiento hacia abajo (el bloque sube).</p>${M`P_x = 117{,}6\sen25° = 49{,}7 \u{N} \qquad N = 117{,}6\cos25° = 106{,}6 \u{N} \qquad f = 0{,}18 \cdot 106{,}6 = 19{,}2 \u{N}`}`],
          ['b) Velocidad constante: resultante nula', html`${M`F = P_x + f = 49{,}7 + 19{,}2 = 68{,}9 \u{N}`}`],
          ['c) Con F = 95 N', html`${M`a = \frac{95 - 68{,}9}{12} = 2{,}18 \u{m/s²}`}`],
          ['d) Rapidez tras 2,0 m', html`${M`v = \sqrt{2 \cdot 2{,}18 \cdot 2{,}0} = 2{,}95 \u{m/s}`}`]
        ]) }
    ]
  });

  // ------------------------------------------------------------------ 2026 · turno noche · tema 1
  NEW.examen({
    id: 'p1-2026-tn1', parc: 'p1', tipo: 'parcial', orden: 3, fecha: '2026-06-30', short: '2026 · Noche · Tema 1',
    title: 'Primer parcial · 2026 · Turno noche · Tema 1', sub: 'Un tren en tres tramos, tiro desde una plataforma y fuerza inclinada con rozamiento.',
    temas: ['MRUV por tramos', 'Tiro oblicuo', 'Fuerza inclinada', 'Normal ≠ peso'],
    nota: 'Los resultados coinciden con la resolución publicada por la cátedra.',
    problemas: [
      { pts: '3 pts', titulo: 'El tren de prueba',
        enun: html`<p>Un tren se desplaza en línea recta a 12 m/s. Al ingresar a una zona de prueba acelera uniformemente durante 15 s hasta 30 m/s. Luego continúa con esa velocidad 20 s y finalmente frena con aceleración constante hasta 8 m/s en 11 s.</p><p>a) Aceleración en la etapa de aumento de velocidad. b) Distancia en cada tramo. c) Aceleración durante el frenado. d) Distancia total. e) Gráficos v(t) y a(t).</p>`,
        resp: html`<p>a) 1,2 m/s². b) 315 m, 600 m y 209 m. c) −2,0 m/s². d) 1124 m.</p>`,
        sol: pasos([
          ['a)', html`${M`a_1 = \frac{30 - 12}{15} = 1{,}2 \u{m/s²}`}`],
          ['b) Cada tramo', html`${M`\Delta x_1 = 12 \cdot 15 + \tfrac12 \cdot 1{,}2 \cdot 15^2 = 315 \u{m} \qquad \Delta x_2 = 30 \cdot 20 = 600 \u{m}`}${M`a_3 = \frac{8 - 30}{11} = -2{,}0 \u{m/s²} \qquad \Delta x_3 = 30 \cdot 11 - \tfrac12 \cdot 2 \cdot 11^2 = 209 \u{m}`}`],
          ['d) y e)', html`${M`d = 315 + 600 + 209 = 1124 \u{m}`}<p>v(t): sube de 12 a 30 m/s entre 0 y 15 s, constante hasta 35 s, baja a 8 m/s a los 46 s. a(t): escalones 1,2; 0; −2 m/s².</p>`]
        ]) },
      { pts: '3,5 pts', titulo: 'Tiro desde una plataforma', lab: 'tiro3d',
        enun: html`<p>Desde el borde de una plataforma de 12 m de altura se lanza una partícula a 18 m/s formando 40° sobre la horizontal. a) Ecuaciones horarias. b) Tiempo hasta el suelo. c) Alcance desde la base de la plataforma. d) Altura máxima respecto del suelo. e) Módulo de la velocidad al impactar.</p>`,
        resp: html`<p>a) ${m`x = 13{,}8\,t`}, ${m`y = 11{,}6\,t - 4{,}9\,t^2`} (origen en el borde). b) 3,14 s. c) 43,3 m. d) 18,8 m. e) 23,6 m/s.</p>`,
        sol: pasos([
          ['a)', html`${M`v_{0x} = 18\cos40° = 13{,}8 \u{m/s} \qquad v_{0y} = 18\sen40° = 11{,}6 \u{m/s}`}`],
          ['b) El suelo está en y = −12 m', html`${M`4{,}9t^2 - 11{,}6t - 12 = 0 \;\Rightarrow\; t = 3{,}14 \u{s}`}`],
          ['c) y d)', html`${M`R = 13{,}8 \cdot 3{,}14 = 43{,}3 \u{m} \qquad h_{máx} = 12 + \frac{11{,}6^2}{19{,}6} = 18{,}8 \u{m}`}`],
          ['e)', html`${M`v_y = 11{,}6 - 9{,}8 \cdot 3{,}14 = -19{,}2 \u{m/s} \qquad |v| = \sqrt{13{,}8^2 + 19{,}2^2} = 23{,}6 \u{m/s}`}`]
        ]) },
      { pts: '3,5 pts', titulo: 'Fuerza inclinada sobre un bloque',
        enun: html`<p>Un bloque de 8,0 kg está sobre una superficie horizontal rugosa (${m`\mu = 0{,}20`}). Sobre él actúa una fuerza constante de 35 N formando 25° por encima de la horizontal. a) DCL. b) Normal. c) Rozamiento cinético. d) Aceleración. e) Si parte del reposo, distancia en 4,0 s.</p>`,
        resp: html`<p>b) 63,6 N. c) 12,7 N. d) 2,38 m/s². e) 19,0 m.</p>`,
        sol: pasos([
          ['b) La componente vertical de F alivia el apoyo', html`${M`N = mg - F\sen25° = 78{,}4 - 14{,}8 = 63{,}6 \u{N}`}`],
          ['c)', html`${M`f = 0{,}20 \cdot 63{,}6 = 12{,}7 \u{N}`}`],
          ['d)', html`${M`a = \frac{F\cos25° - f}{m} = \frac{31{,}7 - 12{,}7}{8{,}0} = 2{,}38 \u{m/s²}`}`],
          ['e)', html`${M`d = \tfrac12 \cdot 2{,}38 \cdot 4{,}0^2 = 19{,}0 \u{m}`}`]
        ]) }
    ]
  });

  // ------------------------------------------------------------------ 2026 · turno noche · tema 2
  NEW.examen({
    id: 'p1-2026-tn2', parc: 'p1', tipo: 'parcial', orden: 4, fecha: '2026-06-30', short: '2026 · Noche · Tema 2',
    title: 'Primer parcial · 2026 · Turno noche · Tema 2', sub: 'Movimiento en tres etapas, tiro libre sobre una barrera y dos bloques arrastrados.',
    temas: ['MRUV', 'Tiro oblicuo', 'Bloques unidos por cuerda', 'Rozamiento'],
    nota: 'Los resultados coinciden con la resolución publicada por la cátedra.',
    problemas: [
      { pts: '3 pts', titulo: 'Tres etapas',
        enun: html`<p>Un cuerpo se mueve sobre una recta. Durante 6,0 s parte con 5,0 m/s y acelera uniformemente con a = 2,5 m/s². Luego se mueve 9,0 s con la velocidad alcanzada y, por último, desacelera uniformemente hasta detenerse en 7,0 s. a) Velocidad al final de la primera etapa. b) Distancia en cada intervalo. c) Aceleración de frenado. d) Desplazamiento total. e) Velocidad media.</p>`,
        resp: html`<p>a) 20 m/s. b) 75 m, 180 m y 70 m. c) −2,86 m/s². d) 325 m. e) 14,8 m/s.</p>`,
        sol: pasos([['Etapas', html`${M`v_1 = 5 + 2{,}5 \cdot 6 = 20 \u{m/s} \qquad \Delta x_1 = 5 \cdot 6 + \tfrac12 \cdot 2{,}5 \cdot 36 = 75 \u{m}`}${M`\Delta x_2 = 20 \cdot 9 = 180 \u{m} \qquad a_3 = -\frac{20}{7} = -2{,}86 \u{m/s²} \qquad \Delta x_3 = \frac{20}{2} \cdot 7 = 70 \u{m}`}`], ['Totales', html`${M`\Delta x = 325 \u{m} \qquad v_m = \frac{325}{22} = 14{,}8 \u{m/s}`}`]]) },
      { pts: '3,5 pts', titulo: 'Tiro libre y barrera', lab: 'tiro3d',
        enun: html`<p>Un jugador patea una pelota desde el suelo a 24 m/s y 37°. A 32 m hay una barrera de 2,5 m. a) Ecuaciones de posición. b) Tiempo hasta la barrera. c) Altura en ese punto: ¿la supera? d) Tiempo de vuelo. e) Alcance y velocidad justo antes de volver al suelo.</p>`,
        resp: html`<p>a) ${m`x = 19{,}2\,t`}, ${m`y = 14{,}4\,t - 4{,}9\,t^2`}. b) 1,67 s. c) 10,4 m: sí. d) 2,95 s. e) 56,5 m; 24 m/s a 37° bajo la horizontal (simetría).</p>`,
        sol: pasos([['Componentes', html`${M`v_{0x} = 24\cos37° = 19{,}2 \u{m/s} \qquad v_{0y} = 24\sen37° = 14{,}4 \u{m/s}`}`], ['Barrera', html`${M`t = \frac{32}{19{,}2} = 1{,}67 \u{s} \qquad y = 14{,}4 \cdot 1{,}67 - 4{,}9 \cdot 1{,}67^2 = 10{,}4 \u{m}`}`], ['Vuelo y alcance', html`${M`t_v = \frac{2 \cdot 14{,}4}{9{,}8} = 2{,}95 \u{s} \qquad R = 19{,}2 \cdot 2{,}95 = 56{,}5 \u{m}`}<p>Sale y llega al mismo nivel: vuelve con la misma rapidez y el ángulo simétrico.</p>`]]) },
      { pts: '3,5 pts', titulo: 'Dos bloques arrastrados', lab: 'poleas',
        enun: html`<p>Dos bloques de 5,0 kg y 7,0 kg están unidos por una cuerda ideal sobre una superficie horizontal. Una fuerza horizontal de 48 N actúa sobre el de 7,0 kg y arrastra al sistema. ${m`\mu = 0{,}15`} para ambos. a) DCL. b) Aceleración. c) Tensión. d) Fuerza neta sobre cada bloque. e) Rapidez luego de 3,0 m desde el reposo.</p>`,
        resp: html`<p>b) 2,53 m/s². c) 20,0 N. d) 12,7 N y 17,7 N. e) 3,90 m/s.</p>`,
        sol: pasos([['Sistema completo', html`${M`a = \frac{48 - 0{,}15 \cdot 12 \cdot 9{,}8}{12} = \frac{48 - 17{,}6}{12} = 2{,}53 \u{m/s²}`}`], ['Bloque de atrás (5 kg): solo lo tira la cuerda', html`${M`T - 0{,}15 \cdot 49 = 5 \cdot 2{,}53 \;\Rightarrow\; T = 20{,}0 \u{N}`}`], ['Fuerzas netas y rapidez', html`${M`F_1 = 5 \cdot 2{,}53 = 12{,}7 \u{N} \qquad F_2 = 7 \cdot 2{,}53 = 17{,}7 \u{N} \qquad v = \sqrt{2 \cdot 2{,}53 \cdot 3} = 3{,}90 \u{m/s}`}`]]) }
    ]
  });

  // ------------------------------------------------------------------ Recuperatorio 06/08/2026 · tema I
  NEW.examen({
    id: 'p1-2026-rec1', parc: 'p1', tipo: 'recup', orden: 5, fecha: '2026-08-06', short: 'Recup. 06/08/2026 · Tema I',
    title: 'Recuperatorio del primer parcial · 06/08/2026 · Tema I', sub: 'Prof. López. Movimiento circular uniforme, tiro sobre una red y bloque con rozamiento.',
    temas: ['MCU', 'Tiro oblicuo', 'Rozamiento', 'Segunda ley'],
    problemas: [
      { pts: '3 pts', titulo: 'Una rueda que gira', lab: 'circular',
        enun: html`<p>Una rueda de radio 0,40 m gira con MCU a 180 rpm. En el borde se marca un punto P. a) Frecuencia en Hz y período. b) Velocidad angular en rad/s. c) Rapidez tangencial de P. d) Aceleración centrípeta y hacia dónde está dirigida.</p>`,
        resp: html`<p>a) 3,0 Hz; 0,33 s. b) 18,8 rad/s. c) 7,54 m/s. d) 142 m/s², hacia el centro.</p>`,
        sol: pasos([['a) y b)', html`${M`f = \frac{180}{60} = 3{,}0 \u{Hz} \qquad T = \frac{1}{3{,}0} = 0{,}33 \u{s} \qquad \omega = 2\pi f = 18{,}8 \u{rad/s}`}`], ['c) y d)', html`${M`v = \omega R = 7{,}54 \u{m/s} \qquad a_c = \frac{v^2}{R} = 142 \u{m/s²}`}<p>Apunta siempre al centro de la rueda: cambia la dirección de la velocidad, no su módulo.</p>`]]) },
      { pts: '3,5 pts', titulo: 'Pelota sobre una red', lab: 'tiro3d',
        enun: html`<p>Desde el suelo se lanza una pelota a 26 m/s y 40°. A 45 m hay una red de 3,0 m. a) x(t) e y(t). b) Tiempo de vuelo y alcance. c) Altura máxima. d) Altura al llegar a la red: ¿la supera? e) Módulo y dirección de la velocidad justo antes de tocar el suelo.</p>`,
        resp: html`<p>a) ${m`x = 19{,}9\,t`}, ${m`y = 16{,}7\,t - 4{,}9\,t^2`}. b) 3,41 s; 67,9 m. c) 14,3 m. d) 12,8 m: la supera. e) 26 m/s a 40° bajo la horizontal.</p>`,
        sol: pasos([['Componentes', html`${M`v_{0x} = 26\cos40° = 19{,}9 \u{m/s} \qquad v_{0y} = 26\sen40° = 16{,}7 \u{m/s}`}`], ['b) y c)', html`${M`t_v = \frac{2 \cdot 16{,}7}{9{,}8} = 3{,}41 \u{s} \qquad R = 19{,}9 \cdot 3{,}41 = 67{,}9 \u{m} \qquad h = \frac{16{,}7^2}{19{,}6} = 14{,}3 \u{m}`}`], ['d) La red', html`${M`t = \frac{45}{19{,}9} = 2{,}26 \u{s} \qquad y = 16{,}7 \cdot 2{,}26 - 4{,}9 \cdot 2{,}26^2 = 12{,}8 \u{m} > 3{,}0 \u{m}`}`]]) },
      { pts: '3,5 pts', titulo: 'Bloque empujado con rozamiento',
        enun: html`<p>Un bloque de 10 kg está sobre una superficie horizontal rugosa. Sobre él actúa una fuerza horizontal de 55 N; ${m`\mu_c = 0{,}22`}. a) DCL. b) Normal y rozamiento. c) Aceleración. d) Rapidez tras 4,0 m desde el reposo. e) ¿Cómo cambia la aceleración si se duplica la masa con la misma fuerza?</p>`,
        resp: html`<p>b) 98 N y 21,6 N. c) 3,34 m/s². d) 5,17 m/s. e) Pasa a 0,59 m/s²: no se reduce a la mitad, porque el rozamiento también se duplica.</p>`,
        sol: pasos([['b) y c)', html`${M`N = 98 \u{N} \qquad f = 0{,}22 \cdot 98 = 21{,}6 \u{N} \qquad a = \frac{55 - 21{,}6}{10} = 3{,}34 \u{m/s²}`}`], ['d)', html`${M`v = \sqrt{2 \cdot 3{,}34 \cdot 4{,}0} = 5{,}17 \u{m/s}`}`], ['e) Con 20 kg', html`${M`a = \frac{55 - 0{,}22 \cdot 196}{20} = \frac{55 - 43{,}1}{20} = 0{,}59 \u{m/s²}`}`]]) }
    ]
  });

  // ------------------------------------------------------------------ Recuperatorio 06/08/2026 · tema II
  NEW.examen({
    id: 'p1-2026-rec2', parc: 'p1', tipo: 'recup', orden: 6, fecha: '2026-08-06', short: 'Recup. 06/08/2026 · Tema II',
    title: 'Recuperatorio del primer parcial · 06/08/2026 · Tema II', sub: 'Prof. López. Ventilador, tiro desde una altura sobre una plataforma y bloques en contacto.',
    temas: ['MCU', 'Tiro oblicuo', 'Bloques en contacto'],
    problemas: [
      { pts: '3 pts', titulo: 'Ventilador',
        enun: html`<p>Las aspas de un ventilador completan 12 vueltas en 4,0 s; el extremo de cada aspa está a 0,35 m del eje. a) Frecuencia y período. b) Velocidad angular. c) Rapidez tangencial del extremo. d) Aceleración centrípeta y por qué existe aunque la rapidez sea constante.</p>`,
        resp: html`<p>a) 3,0 Hz; 0,33 s. b) 18,8 rad/s. c) 6,60 m/s. d) 124 m/s²: la dirección de la velocidad cambia todo el tiempo.</p>`,
        sol: pasos([['a) y b)', html`${M`f = \frac{12 \u{vueltas}}{4{,}0 \u{s}} = 3{,}0 \u{Hz} \qquad T = 0{,}33 \u{s} \qquad \omega = 2\pi f = 18{,}8 \u{rad/s}`}`], ['c) y d)', html`${M`v = \omega R = 18{,}8 \cdot 0{,}35 = 6{,}60 \u{m/s} \qquad a_c = \omega^2 R = 124 \u{m/s²}`}<p>Existe aunque la rapidez sea constante porque la velocidad cambia de dirección en cada instante; apunta al eje.</p>`]]), lab: 'circular' },
      { pts: '3,5 pts', titulo: 'Piedra y plataforma', lab: 'tiro3d',
        enun: html`<p>Una piedra se lanza desde 15 m de altura a 20 m/s y 30°. A 25 m horizontales hay una plataforma de 5,0 m. a) Ecuaciones paramétricas. b) Tiempo hasta el suelo. c) Alcance. d) Altura sobre la plataforma: ¿pasa por encima? e) Velocidad vertical al impactar.</p>`,
        resp: html`<p>a) ${m`x = 17{,}3\,t`}, ${m`y = 15 + 10\,t - 4{,}9\,t^2`} (origen al pie). b) 3,05 s. c) 52,8 m. d) 19,2 m: pasa holgadamente. e) 19,9 m/s hacia abajo.</p>`,
        sol: pasos([['b)', html`${M`4{,}9t^2 - 10t - 15 = 0 \;\Rightarrow\; t = \frac{10 + \sqrt{100 + 294}}{9{,}8} = 3{,}05 \u{s}`}`], ['d)', html`${M`t = \frac{25}{17{,}3} = 1{,}44 \u{s} \qquad y = 15 + 14{,}4 - 10{,}2 = 19{,}2 \u{m}`}`], ['e)', html`${M`v_y = 10 - 9{,}8 \cdot 3{,}05 = -19{,}9 \u{m/s}`}`]]) },
      { pts: '3,5 pts', titulo: 'Bloques en contacto',
        enun: html`<p>Bloques de 4,0 kg y 6,0 kg en contacto sobre una superficie sin rozamiento. Una fuerza horizontal de 36 N actúa sobre el de 4,0 kg. a) DCL. b) Aceleración. c) Fuerza de contacto. d) Distancia en 3,0 s desde el reposo. e) ¿Qué cambia si la fuerza actúa sobre el de 6,0 kg?</p>`,
        resp: html`<p>b) 3,6 m/s². c) 21,6 N. d) 16,2 m. e) La aceleración no cambia; la fuerza de contacto pasa a 14,4 N (ahora empuja al de 4 kg).</p>`,
        sol: pasos([['b) y c)', html`${M`a = \frac{36}{10} = 3{,}6 \u{m/s²} \qquad F_c = 6{,}0 \cdot 3{,}6 = 21{,}6 \u{N}`}`], ['d) y e)', html`${M`d = \tfrac12 \cdot 3{,}6 \cdot 9 = 16{,}2 \u{m} \qquad F_c' = 4{,}0 \cdot 3{,}6 = 14{,}4 \u{N}`}`]]) }
    ]
  });

  // ------------------------------------------------------------------ 2025 · Carrión-Oris
  const figPerro = fig(`<svg viewBox="0 0 340 110" width="340"><line x1="10" y1="80" x2="330" y2="80" class="ink2"/><circle cx="40" cy="70" r="9" class="fill-acc"/><text x="26" y="100">perro</text>
    <rect x="160" y="56" width="34" height="18" rx="5" class="fill-ink"/><circle cx="166" cy="76" r="5" class="fill-ink"/><circle cx="188" cy="76" r="5" class="fill-ink"/><text x="150" y="100">moto (v₀ = 0, a = 1 m/s²)</text>
    <line x1="40" y1="30" x2="176" y2="30" class="ink2" stroke-dasharray="4 3"/><text x="94" y="24">32 m</text></svg>`, 'Problema 4.');
  NEW.examen({
    id: 'p1-2025-co', parc: 'p1', tipo: 'parcial', orden: 7, fecha: '2025-06-30', short: '2025 · Carrión-Oris',
    title: 'Primer parcial · 2025 · Profs. Carrión y Oris', sub: 'Cinco problemas cortos: tiro vertical, obstáculo, plano con colgante, encuentro y bloques en contacto.',
    temas: ['Tiro vertical', 'Tiro oblicuo', 'Plano inclinado + polea', 'Encuentro MRU-MRUV', 'Bloques en contacto'],
    problemas: [
      { titulo: 'La gorra del ingresante', lab: 'caida',
        enun: html`<p>Un estudiante lanza su gorra hacia arriba a 14,7 m/s (g = 9,81 m/s²). a) ¿Cuánto tarda en llegar al punto más alto? b) Altura máxima. c) ¿Cuánto tiempo está en el aire?</p>`,
        resp: html`<p>a) 1,50 s. b) 11,0 m. c) 3,00 s.</p>`,
        sol: pasos([['Subida', html`${M`t_s = \frac{v_0}{g} = \frac{14{,}7}{9{,}81} = 1{,}50 \u{s} \qquad h = \frac{v_0^2}{2g} = 11{,}0 \u{m}`}`], ['Simetría', html`<p>Vuelve a la mano en el doble del tiempo de subida: 3,00 s.</p>`]]) },
      { titulo: '¿Sortea la pared?', lab: 'tiro3d',
        enun: html`<p>Se lanza un proyectil a 20 m/s y 37°. A 35 m hay una pared de 5 m. ¿Logrará sortearla?</p>`,
        resp: html`<p>No: al llegar a la pared está a unos 2,8 m de altura.</p>`,
        sol: pasos([['Tiempo hasta la pared', html`${M`v_{0x} = 20\cos37° = 16{,}0 \u{m/s} \qquad t = \frac{35}{16{,}0} = 2{,}19 \u{s}`}`], ['Altura', html`${M`y = 12{,}0 \cdot 2{,}19 - 4{,}9 \cdot 2{,}19^2 = 2{,}8 \u{m} < 5 \u{m}`}<p>Su alcance total es 39 m: cuando llega a la pared ya está bajando.</p>`]]) },
      { titulo: 'Plano inclinado y masa colgante',
        enun: html`<p>${m`m_1 = 5 \u{kg}`} está sobre un plano de 20° y ${m`m_2 = 2 \u{kg}`} cuelga de una cuerda que pasa por una polea ideal. Coeficiente de roce 0,2. ¿Aceleración y tensión?</p>`,
        resp: html`<p>El sistema <b>no se mueve</b>: a = 0 y T = 19,6 N.</p>`,
        sol: pasos([
          ['Hacia dónde «quiere» moverse', html`${M`m_2 g = 19{,}6 \u{N} \qquad m_1 g\sen20° = 16{,}8 \u{N}`}<p>Sin rozamiento, ${m`m_2`} bajaría y ${m`m_1`} subiría, con una fuerza neta de 2,8 N.</p>`],
          ['Rozamiento disponible', html`${M`\mu\,m_1 g\cos20° = 0{,}2 \cdot 49 \cdot 0{,}940 = 9{,}2 \u{N} > 2{,}8 \u{N}`}<p>El rozamiento alcanza para impedir el movimiento: el sistema queda en reposo con un rozamiento estático de solo 2,8 N.</p>`],
          ['Tensión', html`<p>${m`m_2`} está en equilibrio: ${m`T = m_2 g = 19{,}6 \u{N}`}.</p><div class="note warn">Si se aplica a ciegas la fórmula con rozamiento, da a &lt; 0: señal de que el sistema no arranca. Siempre hay que verificar primero si se mueve.</div>`]
        ]) },
      { titulo: 'El perro y la moto',
        enun: html`<p>Un perro está echado en el piso. A 32 m de él un motociclista arranca desde el reposo con a = 1 m/s². Determinar la mínima velocidad constante del perro para alcanzar al motociclista.</p>${figPerro}`,
        resp: html`<p>8 m/s (lo alcanza a los 8 s, justo cuando la moto llega a 8 m/s).</p>`,
        sol: pasos([['Encuentro', html`${M`v\,t = 32 + \tfrac12 t^2 \;\Rightarrow\; t^2 - 2v\,t + 64 = 0`}`], ['Para que haya solución real, el discriminante no puede ser negativo', html`${M`4v^2 - 256 \ge 0 \;\Rightarrow\; v \ge 8 \u{m/s}`}<p>Con 8 m/s hay una sola solución (t = 8 s): el perro apenas toca a la moto en el momento en que tienen la misma velocidad.</p>`]]), lab: 'encuentro' },
      { titulo: 'Tres bloques empujados',
        enun: html`<p>Tres bloques A, B y C son empujados por F = 40 N sobre un plano horizontal liso, con ${m`m_A = m_B = 2m_C`}. Determine la fuerza que ejerce C sobre B.</p>`,
        resp: html`<p>8 N.</p>`, sol: pasos([['Aceleración del conjunto', html`${M`a = \frac{40}{2m_C + 2m_C + m_C} = \frac{8}{m_C}`}`], ['C solo necesita acelerarse a sí mismo', html`${M`F_{BC} = m_C\,a = 8 \u{N}`}<p>Por la tercera ley, C empuja a B con 8 N.</p>`]]) }
    ]
  });

  // ------------------------------------------------------------------ 2024 · López · turno mañana
  NEW.examen({
    id: 'p1-2024-tm', parc: 'p1', tipo: 'parcial', orden: 8, fecha: '2024-07-25', short: '25/07/2024 · Mañana',
    title: 'Primer parcial · 25/07/2024 · Turno mañana', sub: 'Trenes que casi chocan, tiro desde un edificio, plano inclinado con colgante y rueda de la fortuna.',
    temas: ['Distancia mínima', 'Tiro oblicuo', 'Polea y plano liso', 'MCU'],
    problemas: [
      { titulo: 'Dos trenes en la misma vía',
        enun: html`<p>Un tren de pasajeros a 25,0 m/s avista un tren de carga cuyo último vagón está 200 m adelante, en la misma vía y sentido, a 15,0 m/s. Frena de inmediato con −0,300 m/s². a) Distancia mínima entre ambos. b) ¿En qué tiempo ocurre? c) Rapidez del tren de pasajeros en ese instante.</p>`,
        resp: html`<p>a) 33,3 m (no chocan). b) 33,3 s. c) 15,0 m/s.</p>`,
        sol: pasos([['La distancia es mínima cuando las velocidades se igualan', html`${M`25 - 0{,}300\,t = 15 \;\Rightarrow\; t = 33{,}3 \u{s}`}`], ['Cuánto se acercaron', html`<p>Visto desde el tren de carga, el de pasajeros arranca a 10 m/s y frena con 0,300 m/s²:</p>${M`\Delta = \frac{10^2}{2 \cdot 0{,}300} = 167 \u{m} \;\Rightarrow\; d_{mín} = 200 - 167 = 33{,}3 \u{m}`}`]]) },
      { titulo: 'Pelota desde un edificio', lab: 'tiro3d',
        enun: html`<p>Desde lo alto de un edificio de 45 m se dispara una pelota a 50 m/s y 53° de elevación. a) Altura máxima respecto de la base. b) Tiempo de vuelo. c) Alcance.</p>`,
        resp: html`<p>a) ≈ 126 m. b) 9,15 s. c) 275 m.</p>`,
        sol: pasos([['Componentes', html`${M`v_{0x} = 50\cos53° = 30{,}1 \u{m/s} \qquad v_{0y} = 50\sen53° = 39{,}9 \u{m/s}`}`], ['a)', html`${M`h = 45 + \frac{39{,}9^2}{19{,}6} = 45 + 81{,}3 = 126 \u{m}`}`], ['b) y c)', html`${M`4{,}9t^2 - 39{,}9t - 45 = 0 \;\Rightarrow\; t = 9{,}15 \u{s} \qquad R = 30{,}1 \cdot 9{,}15 = 275 \u{m}`}`]]) },
      { titulo: 'Plano liso y masa colgante',
        enun: html`<p>${m`m_1 = 2{,}00 \u{kg}`} cuelga y ${m`m_2 = 6{,}00 \u{kg}`} está sobre un plano sin fricción de 55,0°, unidos por una cuerda que pasa por una polea sin fricción. a) Aceleración. b) Tensión. c) Rapidez 2,00 s después de soltarlos.</p>`,
        resp: html`<p>a) 3,57 m/s² (${m`m_2`} baja por el plano). b) 26,7 N. c) 7,14 m/s.</p>`,
        sol: pasos([['¿Quién gana?', html`${M`m_2 g\sen55° = 48{,}2 \u{N} > m_1 g = 19{,}6 \u{N}`}`], ['Ecuaciones', html`${M`a = \frac{48{,}2 - 19{,}6}{8{,}00} = 3{,}57 \u{m/s²} \qquad T = m_1(g + a) = 26{,}7 \u{N}`}${M`v = 3{,}57 \cdot 2{,}00 = 7{,}14 \u{m/s}`}`]]) },
      { titulo: 'Rueda de la fortuna', lab: 'circular',
        enun: html`<p>Una rueda de la fortuna de 14,0 m de radio gira con rapidez constante de 7,00 m/s en el borde. a) Aceleración del pasajero en el punto más bajo. b) En el más alto. c) ¿Cuánto tarda una revolución?</p>`,
        resp: html`<p>a) 3,50 m/s² hacia arriba. b) 3,50 m/s² hacia abajo. c) 12,6 s.</p>`,
        sol: pasos([['MCU: la aceleración es solo centrípeta', html`${M`a = \frac{v^2}{R} = \frac{49}{14} = 3{,}50 \u{m/s²}`}<p>Mismo módulo en todos los puntos; siempre hacia el centro.</p>`], ['Período', html`${M`T = \frac{2\pi R}{v} = 12{,}6 \u{s}`}`]]) }
    ]
  });
})();
