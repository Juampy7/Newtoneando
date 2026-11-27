/* Trabajos prácticos del primer parcial (cátedra 2026): enunciados, respuestas y resoluciones. */
(function () {
  const { html, m, M, pasos, res, lab } = NEW;
  const V = (id, t) => ({ id, title: t });
  const esp = t => '<p class="tag-p" style="display:inline-block;margin-bottom:8px">' + t + '</p>';

  // ---------------------------------------------------------------- TP 0
  NEW.tp({
    id: 'tp0', n: 0, sec: 'vectores', title: 'Herramientas: unidades, cifras y vectores',
    sub: 'Notación científica, cifras significativas, análisis dimensional, conversión de unidades, incertezas, orden de magnitud y operaciones con vectores.',
    lecciones: ['v1', 'v2'],
    problemas: [
      { enun: html`<p>Calcule el resultado en cada caso:</p><p>a) ${m`8{,}93 \cdot 10^{-10} + 7{,}64 \cdot 10^{-10} - 1{,}42 \cdot 10^{-9}`}<br>b) ${m`3{,}87 \cdot 10^{-5} \cdot 5{,}96 \cdot 10^{-9}`}<br>c) ${m`\dfrac{(12{,}5 \cdot 10^7 - 8 \cdot 10^9)(3{,}5 \cdot 10^{-5} + 185)}{9{,}2 \cdot 10^6}`}</p>`,
        resp: html`<p>a) ${m`2{,}37 \cdot 10^{-10}`} &nbsp; b) ${m`2{,}31 \cdot 10^{-13}`} &nbsp; c) ${m`-1{,}58 \cdot 10^{5}`}</p>`,
        sol: pasos([
          ['Sumas y restas: llevar todo a la misma potencia', html`${M`8{,}93 \cdot 10^{-10} + 7{,}64 \cdot 10^{-10} - 14{,}2 \cdot 10^{-10} = 2{,}37 \cdot 10^{-10}`}`],
          ['Productos: se multiplican las mantisas y se suman los exponentes', html`${M`3{,}87 \cdot 5{,}96 = 23{,}07 \;\Rightarrow\; 23{,}07 \cdot 10^{-14} = 2{,}31 \cdot 10^{-13}`}`],
          ['c) Primero cada paréntesis', html`${M`1{,}25 \cdot 10^8 - 8 \cdot 10^9 = -7{,}875 \cdot 10^9 \qquad 3{,}5 \cdot 10^{-5} + 185 \approx 185`}${M`\frac{-7{,}875 \cdot 10^9 \cdot 185}{9{,}2 \cdot 10^6} = -1{,}58 \cdot 10^5`}<p>El ${m`3{,}5 \cdot 10^{-5}`} no cambia nada al lado de 185: sumar números de órdenes tan distintos «se come» al chico.</p>`]
        ]) },
      { enun: html`<p>Se deben sumar tres cantidades que son resultado de mediciones: 2,0600 u; 3,163 u y 1,12 u. ¿Cuál es su suma con el número correcto de cifras significativas?</p>`,
        resp: html`<p>6,34 u (la suma lleva tantos decimales como el dato con menos decimales: 1,12 tiene dos).</p>` },
      { enun: html`<p>Hallar las unidades de A en el SI, donde L y b son longitudes, t es tiempo y a es un área:</p>${M`A = \frac{4\pi^2 L^2 (L - b)\cos\theta}{t^2\, a}`}`,
        resp: html`<p>${m`[A] = \frac{\text{L}^2 \cdot \text{L}}{\text{T}^2 \cdot \text{L}^2} = \frac{\text{L}}{\text{T}^2}`} → <b>m/s²</b> (es una aceleración). ${m`4\pi^2`} y el coseno no tienen unidades.</p>` },
      { enun: html`<p>Un litro es un volumen de 1000 cm³. ¿Cuántos centímetros cúbicos hay en 2,5 mililitros?</p>`, resp: html`<p>2,5 cm³ (1 mL = 1 cm³).</p>` },
      { enun: html`<p>Una pieza sólida de plomo tiene una masa de 23,94 g y un volumen de 2,10 cm³. Calcule la densidad del plomo en unidades del SI.</p>`,
        resp: html`<p>${m`\rho = 11{,}4 \u{g/cm³} = 1{,}14 \cdot 10^4 \u{kg/m³}`}</p>`,
        sol: pasos([['Densidad en g/cm³', html`${M`\rho = \frac{m}{V} = \frac{23{,}94 \u{g}}{2{,}10 \u{cm³}} = 11{,}4 \u{g/cm³}`}`], ['Factores de conversión', html`${M`11{,}4 \frac{\u{g}}{\u{cm³}} \cdot \frac{1 \u{kg}}{1000 \u{g}} \cdot \frac{10^6 \u{cm³}}{1 \u{m³}} = 1{,}14 \cdot 10^4 \u{kg/m³}`}<p>Tres cifras significativas, como el dato que menos tiene (2,10).</p>`]]) },
      { enun: html`<p>Expresar correctamente las mediciones: a) (2,8 ± 0,085) m; b) (13,448 ± 0,0361) g; c) (37 ± 0,58) s; d) (3,289371 ± 0,0078) kg.</p>`,
        resp: html`<p>La incerteza se redondea a una cifra significativa y el valor se escribe hasta esa misma posición decimal: a) (2,80 ± 0,09) m; b) (13,45 ± 0,04) g; c) (37,0 ± 0,6) s; d) (3,289 ± 0,008) kg.</p>` },
      { enun: html`<p>Los lados de un rectángulo miden (1,53 ± 0,06) cm y (10,2 ± 0,1) cm. Hallar el área y el error de la medida indirecta.</p>`,
        resp: html`<p>${m`A = (15{,}6 \pm 0{,}8) \u{cm²}`}</p>`,
        sol: pasos([['Valor central', html`${M`A = 1{,}53 \cdot 10{,}2 = 15{,}606 \u{cm²}`}`], ['En un producto se suman los errores relativos', html`${M`\frac{\Delta A}{A} = \frac{0{,}06}{1{,}53} + \frac{0{,}1}{10{,}2} = 0{,}039 + 0{,}010 = 0{,}049`}${M`\Delta A = 0{,}049 \cdot 15{,}6 \approx 0{,}8 \u{cm²}`}`]]) },
      { enun: html`<p>Un átomo de hierro tiene un diámetro de unos ${m`2 \cdot 10^{-10} \u{m}`}. Considerándolo esférico, estime el orden de magnitud del número de átomos en un cubo de 1 mm de arista.</p>`,
        resp: html`<p>${m`N \approx \frac{(10^{-3})^3}{\frac{\pi}{6}(2 \cdot 10^{-10})^3} \approx 2 \cdot 10^{20}`}: orden de magnitud <b>10²⁰</b> átomos.</p>` },
      { enun: html`<p>Un vector dibujado con la escala de la figura mide 8 divisiones de 1 u y forma 20° con el eje x (horizontal, positivo hacia la derecha). Expréselo en forma polar, como par ordenado y con versores.</p>`,
        resp: html`<p>Polar: (8 u; 20°). Par ordenado: (7,52; 2,74) u. Versores: ${m`7{,}52\,\hat{i} + 2{,}74\,\hat{j}`} u. <span class="muted">(El módulo sale de contar las divisiones del dibujo de la cátedra.)</span></p>` },
      { enun: html`<p>Dados ${m`\vec{a}`} (6 u, 30° sobre la horizontal), ${m`\vec{b}`} (5 u, hacia abajo y a la derecha formando 50° con la vertical) y ${m`\vec{c}`} (3 u, vertical hacia arriba), calcule ${m`\vec{a} + \vec{b} - 2\vec{c}`} con su módulo y ángulo.</p>`,
        resp: html`<p>${m`\vec{R} = 9{,}03\,\hat{i} - 6{,}21\,\hat{j}`} u; ${m`|\vec{R}| = 10{,}96`} u, a 34,5° por debajo del eje x (325,5°).</p>`,
        sol: pasos([
          ['Componentes de cada vector', html`${M`\vec{a} = 6(\cos30°, \sen30°) = (5{,}20;\; 3{,}00)`}${M`\vec{b} = 5(\sen50°, -\cos50°) = (3{,}83;\; -3{,}21)`}${M`-2\vec{c} = (0;\; -6)`}`],
          ['Se suma componente a componente', html`${M`\vec{R} = (5{,}20 + 3{,}83 + 0;\; 3{,}00 - 3{,}21 - 6) = (9{,}03;\; -6{,}21)`}`],
          ['Módulo y dirección', html`${M`R = \sqrt{9{,}03^2 + 6{,}21^2} = 10{,}96 \qquad \tg\varphi = \frac{-6{,}21}{9{,}03} \Rightarrow \varphi = -34{,}5°`}<p>Componente x positiva e y negativa: cuarto cuadrante, el ángulo de la calculadora es el correcto.</p>`]
        ]), lab: 'vectores3d' },
      { enun: html`<p>Calcule analíticamente ${m`\vec{s} = \vec{a} + \vec{b}`} con ${m`\vec{a} = (3; 4) \u{m/s}`} y ${m`\vec{b} = (-6\hat{i} + 7\hat{j}) \u{m/s}`}.</p>`,
        resp: html`<p>${m`\vec{s} = (-3; 11) \u{m/s}`}, ${m`|\vec{s}| = 11{,}4 \u{m/s}`}, a 105,3° del eje x (segundo cuadrante).</p>` },
      { enun: html`<p>Hallar el módulo de la resultante de los vectores (−5; 5), (1; 9), (4; −1) y (−6; −5).</p>`, resp: html`<p>${m`\vec{R} = (-6; 8)`}, ${m`|\vec{R}| = 10`}.</p>` },
      { enun: html`<p>¿Qué ángulo deben formar dos fuerzas de 3 N y 5 N para que equivalgan a una sola fuerza de 7 N?</p>`,
        resp: html`<p>60°.</p>`, sol: pasos([['Teorema del coseno para la resultante', html`${M`7^2 = 3^2 + 5^2 + 2 \cdot 3 \cdot 5 \cos\alpha \;\Rightarrow\; 49 = 34 + 30\cos\alpha \;\Rightarrow\; \cos\alpha = 0{,}5`}${M`\alpha = 60°`}`]]) },
      { enun: html`<p>Los vectores ${m`\vec{a}`} y ${m`\vec{b}`} forman 30°, con ${m`|\vec{a}| = 6`} y ${m`|\vec{b}| = 5`}. Calcular ${m`|\vec{a} \times \vec{b}|`}.</p>`, resp: html`<p>${m`|\vec{a}\times\vec{b}| = 6 \cdot 5 \cdot \sen30° = 15`}</p>` },
      { titulo: 'Recomendados', enun: html`<p>1) Cifras significativas de 4,01; 4,010; 4,0; 2,00001; 0,00001. 2) Si ${m`y = \tfrac12 a t^2`}, ¿qué dimensiones tiene a? 3) Tornillo (253 ± 5) g y tuerca (48 ± 5) g: masa total. 4) ${m`\vec{a} = (3; 4)`} u en forma polar. 5) ${m`\vec{e} = (30 \u{u}; 0{,}3\pi \u{rad})`} como par ordenado. 6) ${m`\vec{r}\cdot\vec{v} = \sqrt{3} \u{m²/s}`} y ${m`|\vec{r}\times\vec{v}| = 1 \u{m²/s}`}: menor ángulo entre ellos.</p>`,
        resp: html`<p>1) 3, 4, 2, 6 y 1. 2) L/T² (m/s²). 3) (301 ± 10) g: en una suma se suman los errores absolutos. 4) (5 u; 53,1°). 5) (17,6; 24,3) u. 6) ${m`\tg\theta = \frac{1}{\sqrt3} \Rightarrow \theta = 30°`}.</p>` }
    ]
  });

  // ---------------------------------------------------------------- TP 1
  const figTP1 = `<figure class="fig"><svg viewBox="0 0 300 190" width="300"><line x1="40" y1="160" x2="280" y2="160" class="ink2"/><line x1="60" y1="180" x2="60" y2="15" class="ink2"/>
    <text x="64" y="20">x (m)</text><text x="262" y="178">t (s)</text><line x1="60" y1="40" x2="220" y2="180" class="vb" stroke-width="2.4"/>
    <line x1="60" y1="100" x2="128" y2="100" class="ink2" stroke-dasharray="4 3"/><line x1="128" y1="100" x2="128" y2="160" class="ink2" stroke-dasharray="4 3"/>
    <text x="34" y="44">24</text><text x="34" y="104">12</text><text x="124" y="176">3</text></svg><figcaption>Gráfico x(t) del problema 7.</figcaption></figure>`;
  NEW.tp({
    id: 'tp1', n: 1, sec: 'cinematica', title: 'Cinemática: MRU',
    sub: 'Partícula y sistema de referencia, ecuaciones horarias, gráficos x(t) y problemas de encuentro.',
    lecciones: ['c1', 'c2', 'c7'],
    videos: [V('Y6mhoIIHp8Y', 'TP 4 (2021) · ejercicio 5'), V('FprZXLlsELc', 'TP 5 (2021) · ejercicio 1'), V('MvjXhl563bY', 'TP 5 (2021) · ejercicio 2'), V('j7t05onyf8Y', 'TP 5 (2021) · ejercicio 3')],
    problemas: [
      { enun: html`<p>a) Discutir criterios para decidir si un cuerpo se puede modelizar como partícula. b) ¿Se pueden considerar partículas: i) un avión carreteando hasta despegar; ii) la Tierra en su órbita; iii) la Tierra girando sobre su eje; iv) un tren de Tucumán a Buenos Aires?</p>`,
        resp: html`<p>a) Si sus dimensiones son despreciables frente a las distancias del movimiento y no interesa cómo gira ni se deforma. b) i) sí para estudiar el recorrido (sus 60 m son poco frente a la pista); ii) sí; iii) no, lo que importa es la rotación de cada punto; iv) sí.</p>` },
      { enun: html`<p>a) ¿Qué determina a un sistema de referencia? b) Dado un sistema de referencia, ¿se pueden elegir distintos sistemas de coordenadas? c) ¿Pueden tres personas decir a la vez, con razón, que un objeto está en reposo, que se mueve a 360 m/s y que se mueve a más de 20 000 m/s? d) ¿Qué hay que especificar al decir que un cuerpo se mueve?</p>`,
        resp: html`<p>a) Un cuerpo (o conjunto de cuerpos) que se toma como fijo, más un reloj. b) Sí: cartesianas con distintos orígenes u orientaciones, polares, etc. c) Sí: reposo respecto del avión, 360 m/s respecto del suelo, 30 000 m/s respecto del Sol. d) Respecto de qué sistema de referencia se mueve.</p>` },
      { enun: html`<p>Un ciclista viaja con MRU a 15 m/s hacia el Este. En t = 0 pasa por x = 0 para el observador A (sentido positivo hacia el Este) y por x = 10 m para el observador B, que toma el sentido positivo hacia el Oeste. Grafique x(t) para cada observador.</p>`,
        resp: html`<p>${m`x_A(t) = 15t`} (recta creciente desde el origen); ${m`x_B(t) = 10 - 15t`} (recta decreciente desde 10 m). Es el mismo movimiento descripto con dos sistemas de coordenadas.</p>` },
      { enun: html`<p>Un colectivo a 40 km/h sobrepasa a un ciclista que va a 25 km/h en el mismo sentido. En ese instante el ciclista está a 50 m de la esquina anterior, donde hay un policía. Con t = 0 en el sobrepaso: a) grafique x(t) del colectivo para el policía; b) para el ciclista; c) ¿la velocidad del colectivo es la misma en a) y b)?</p>`,
        resp: html`<p>a) ${m`x = 50 + 11{,}1\,t`} (m, s). b) ${m`x = 4{,}17\,t`}. c) No: 40 km/h para el policía y 15 km/h para el ciclista. La velocidad depende del sistema de referencia.</p>` },
      { enun: html`<p>Dos vehículos con MRU de rapideces 20,0 m/s y 5,0 m/s van uno hacia el otro por la misma ruta; inicialmente están a 5 km. a) Esquema. b) Ecuaciones de movimiento y gráfico. c) ¿Dónde y cuándo se cruzan?</p>`,
        resp: html`<p>Se cruzan a los <b>200 s</b>, a <b>4000 m</b> del punto de partida del más rápido.</p>`,
        sol: pasos([
          ['Sistema de referencia', html`<p>Origen en el vehículo rápido (A), sentido positivo hacia el otro (B).</p>`],
          ['Ecuaciones horarias', html`${M`x_A = 20{,}0\,t \qquad x_B = 5000 - 5{,}0\,t`}`],
          ['Condición de encuentro: misma posición en el mismo instante', html`${M`20t = 5000 - 5t \;\Rightarrow\; t = 200 \u{s} \;\Rightarrow\; x = 4000 \u{m}`}`]
        ]), lab: 'encuentro', labArg: 'tp5' },
      { enun: html`<p>Igual que el anterior, pero ambos salen del mismo punto en el mismo sentido y el de 20,0 m/s sale 30,0 s más tarde.</p>`,
        resp: html`<p>Lo alcanza a los <b>40 s</b> (10 s después de salir), a <b>200 m</b> del punto de partida.</p>`,
        sol: pasos([['Ecuaciones (el rápido sale en t = 30 s)', html`${M`x_1 = 5{,}0\,t \qquad x_2 = 20{,}0\,(t - 30) \quad (t \ge 30)`}`], ['Igualar', html`${M`5t = 20t - 600 \;\Rightarrow\; t = 40 \u{s},\quad x = 200 \u{m}`}`]]), lab: 'encuentro', labArg: 'tp6' },
      { enun: html`<p>Considere el gráfico de una partícula con MRU. Determine: a) la posición inicial; b) la velocidad media; c) el desplazamiento entre 0 y 6 s; d) la ecuación x(t).</p>${figTP1}`,
        resp: html`<p>a) 24 m. b) ${m`v = \frac{12 - 24}{3} = -4 \u{m/s}`}. c) ${m`\Delta x = -4 \cdot 6 = -24 \u{m}`}. d) ${m`x = 24 - 4t`}.</p>` },
      { enun: html`<p>Un móvil que va a 15 km/h llega a destino a la hora t. Si va a 10 km/h se demora 2 h más. ¿A qué velocidad debe ir para llegar a la hora t + 1 h?</p>`,
        resp: html`<p>12 km/h.</p>`, sol: pasos([['La distancia es la misma', html`${M`15\,T = 10\,(T + 2) \;\Rightarrow\; T = 4 \u{h},\; d = 60 \u{km}`}`], ['Llegar 1 h más tarde: 5 h de viaje', html`${M`v = \frac{60}{5} = 12 \u{km/h}`}`]]) },
      { enun: html`<p>Dos relojes electrónicos están separados 1020 m; cuando dan la hora, uno se adelanta 2 s. ¿A qué distancia del reloj adelantado una persona oirá a los dos al mismo tiempo? (sonido: 340 m/s)</p>`,
        resp: html`<p>A 850 m del reloj adelantado (170 m del otro).</p>`,
        sol: pasos([['El adelantado suena en t = 0 y el otro en t = 2 s', html`${M`\frac{x}{340} = 2 + \frac{1020 - x}{340} \;\Rightarrow\; 2x = 1700 \;\Rightarrow\; x = 850 \u{m}`}`]]) },
      { enun: html`<p>Un auto va de A a B (2 km) en 50 s. En un viaje, a los 20 s se detiene 15 s por un desperfecto. ¿Con qué rapidez debe seguir para llegar sin retraso?</p>`,
        resp: html`<p>80 m/s.</p>`, sol: pasos([['Rapidez normal', html`${M`v = \frac{2000}{50} = 40 \u{m/s}`}`], ['Lo que falta y el tiempo que queda', html`${M`d = 2000 - 40 \cdot 20 = 1200 \u{m} \qquad t = 50 - 20 - 15 = 15 \u{s} \;\Rightarrow\; v = 80 \u{m/s}`}`]]) },
      { enun: html`${esp('Electrónica / Eléctrica')}<p>Una onda electromagnética viaja a 300 000 km/s en el aire y a 250 000 km/s en el agua. Se envían una señal de radio y una submarina desde Mar del Plata a Ciudad del Cabo (6651 km). ¿Qué distancia recorrió la submarina cuando llegó la de radio?</p>`,
        resp: html`<p>${m`t = 6651/300\,000 = 0{,}02217 \u{s}`} → ${m`d = 250\,000 \cdot 0{,}02217 \approx 5543 \u{km}`}.</p>` },
      { enun: html`${esp('Sistemas')}<p>En un tramo recto oeste-este hay un puente y, 50 km al este, un peaje. Un auto que iba hacia el este se detuvo 38 000 m antes del peaje. Con origen en el peaje y sentido positivo hacia el oeste, indique las posiciones del auto, del puente y del peaje.</p>`,
        resp: html`<p>Peaje: x = 0; auto: x = +38 km; puente: x = +50 km.</p>` },
      { enun: html`${esp('Sistemas')}<p>Siguiendo el anterior: el chofer llama al peaje a las 17 h. La grúa tarda 30 min en llegar, 20 min en cargar el auto y vuelve al peaje a 80 km/h. Calcule: a) distancia recorrida por la grúa; b) su desplazamiento; c) su velocidad media y rapidez media; d) distancia recorrida por el auto; e) su desplazamiento; f) su velocidad media y rapidez media; g) hora de llegada al peaje.</p>`,
        resp: html`<p>Vuelta: 38 km a 80 km/h = 28,5 min; total 78,5 min. a) 76 km. b) 0. c) velocidad media 0; rapidez media ${m`76/1{,}308 = 58{,}1 \u{km/h}`}. d) 38 km. e) −38 km (hacia el peaje). f) 29,0 km/h hacia el este, en ambos casos (no cambió de sentido). g) 18:18:30.</p>` },
      { enun: html`${esp('Mecánica / Civil')}<p>Una rampa conecta dos niveles de una carretera. Un vehículo sale con 20 km/h a 50°. Esquematice la situación para hallar la altura h y la distancia d que alcanza.</p>`,
        resp: html`<p>Es un tiro oblicuo: con ${m`v_0 = 5{,}56 \u{m/s}`}, la altura máxima sobre el borde es ${m`h = \frac{(v_0\sen50°)^2}{2g} = 0{,}92 \u{m}`} y, si cae al mismo nivel, ${m`d = \frac{v_0^2\sen100°}{g} = 3{,}10 \u{m}`}.</p>` }
    ]
  });

  // ---------------------------------------------------------------- TP 2
  const figGato = `<figure class="fig"><svg viewBox="0 0 320 200" width="320"><line x1="40" y1="150" x2="300" y2="150" class="ink2"/><line x1="40" y1="190" x2="40" y2="15" class="ink2"/>
    <text x="44" y="22">vₓ (cm/s)</text><text x="282" y="168">t (s)</text><line x1="40" y1="30" x2="275" y2="170" class="vg" stroke-width="2.4"/>
    <text x="22" y="34">8</text><text x="22" y="94">4</text>${[1, 2, 3, 4, 5, 6, 7].map(i => '<line x1="' + (40 + i * 33.6) + '" y1="146" x2="' + (40 + i * 33.6) + '" y2="154" class="ink2"/><text x="' + (36 + i * 33.6) + '" y="166">' + i + '</text>').join('')}</svg><figcaption>La velocidad baja de 8 cm/s a 0 en 6 s y sigue bajando.</figcaption></figure>`;
  NEW.tp({
    id: 'tp2', n: 2, sec: 'cinematica', title: 'MRUV, caída libre y tiro vertical',
    sub: 'Aceleración media, gráficos v(t), problemas de alcance, caída libre, tiro vertical y encuentros verticales.',
    lecciones: ['c3', 'c4'],
    videos: [V('UTJA-1jBKnc', 'TP 5 (2021) · ejercicio 8'), V('UzilvARqZrU', 'TP 5 (2021) · ejercicio 11'), V('hbiFV8OINXI', 'TP 5 (2021) · ejercicio 12'), V('c8mQ00m_twM', 'TP 5 (2021) · ejercicio 15'), V('ME-9wSl9eJk', 'TP 5 (2021) · ejercicio 16')],
    problemas: [
      { enun: html`<p>Un velocímetro marca, cada 2 s: t (s) 0, 2, 4, 6, 8, 10, 12, 14, 16 → v (m/s) 0, 0, 2, 6, 10, 16, 19, 22, 22. Calcule la aceleración media en cada intervalo. ¿Es constante? ¿Lo es en alguna parte?</p>`,
        resp: html`<p>0; 1; 2; 2; 3; 1,5; 1,5; 0 m/s². No es constante en toda la prueba; sí entre 4 y 8 s (2 m/s²) y entre 10 y 14 s (1,5 m/s²).</p>` },
      { enun: html`<p>Un gato camina sobre el eje x. Con el gráfico, determine: a) v en t = 4,0 s; b) v en t = 7,0 s; c), d), e) la aceleración en t = 3, 6 y 7 s; f) distancia en los primeros 4,5 s; g) distancia entre 0 y 7,5 s.</p>${figGato}`,
        resp: html`<p>${m`v = 8 - \tfrac43 t`} (cm/s). a) 2,67 cm/s. b) −1,33 cm/s. c, d, e) ${m`-1{,}33 \u{cm/s²}`} siempre (la recta tiene una sola pendiente). f) 22,5 cm. g) 25,5 cm (24 cm hacia adelante hasta t = 6 s y 1,5 cm hacia atrás).</p>`,
        sol: pasos([
          ['Ecuación de la recta', html`${M`a = \frac{0 - 8}{6} = -1{,}33 \u{cm/s²} \qquad v(t) = 8 - 1{,}33\,t`}`],
          ['f) Área bajo v(t) hasta 4,5 s (trapecio)', html`${M`v(4{,}5) = 2 \u{cm/s} \qquad d = \frac{8 + 2}{2} \cdot 4{,}5 = 22{,}5 \u{cm}`}`],
          ['g) Hay que separar donde v cambia de signo (t = 6 s)', html`${M`d = \tfrac12 \cdot 6 \cdot 8 + \tfrac12 \cdot 1{,}5 \cdot 2 = 24 + 1{,}5 = 25{,}5 \u{cm}`}<p>El desplazamiento, en cambio, es 24 − 1,5 = 22,5 cm.</p>`]
        ]) },
      { enun: html`<p>¿Es posible: a) frenar mientras la aceleración crece en módulo; b) aumentar la rapidez mientras la aceleración disminuye?</p>`,
        resp: html`<p>a) Sí: basta que la aceleración sea opuesta a la velocidad (frenada cada vez más brusca). b) Sí: si la aceleración tiene el sentido de la velocidad, la rapidez crece aunque cada vez más despacio (un auto que llega a su velocidad máxima).</p>` },
      { enun: html`<p>Un avión recorre 280 m en la pista desde el reposo con aceleración constante y está en el aire a los 8 s. ¿Con qué velocidad despega?</p>`,
        resp: html`<p>70 m/s (252 km/h).</p>`, sol: pasos([['Con la velocidad media', html`${M`d = \frac{0 + v}{2}\,t \;\Rightarrow\; v = \frac{2 \cdot 280}{8} = 70 \u{m/s}`}<p>(Su aceleración es 8,75 m/s².)</p>`]]) },
      { enun: html`<p>Un subte parte del reposo, acelera a 1,60 m/s² durante 14 s, viaja a velocidad constante 70,0 s y frena a 3,50 m/s² hasta detenerse. Calcule la distancia entre estaciones.</p>`,
        resp: html`<p>≈ 1,80 km (156,8 + 1568 + 71,7 m).</p>`,
        sol: pasos([['Tramo 1', html`${M`v = 1{,}60 \cdot 14 = 22{,}4 \u{m/s} \qquad d_1 = \tfrac12 \cdot 1{,}60 \cdot 14^2 = 156{,}8 \u{m}`}`], ['Tramo 2', html`${M`d_2 = 22{,}4 \cdot 70{,}0 = 1568 \u{m}`}`], ['Tramo 3 (sin el tiempo)', html`${M`0 = 22{,}4^2 - 2 \cdot 3{,}50\, d_3 \;\Rightarrow\; d_3 = 71{,}7 \u{m}`}${M`d = 156{,}8 + 1568 + 71{,}7 = 1796 \u{m}`}`]]), lab: 'mruv' },
      { enun: html`<p>Un auto pasa a 15 m/s constante frente a un policía detenido, que sale con 2 m/s² para alcanzarlo. Determine: a) cuánto tarda en alcanzarlo; b) la velocidad del policía; c) su desplazamiento.</p>`,
        resp: html`<p>a) 15 s. b) 30 m/s. c) 225 m.</p>`,
        sol: pasos([['Ecuaciones (origen en el policía)', html`${M`x_{auto} = 15t \qquad x_{pol} = \tfrac12 \cdot 2\, t^2 = t^2`}`], ['Encuentro', html`${M`15t = t^2 \;\Rightarrow\; t = 15 \u{s}`}${M`v_{pol} = 2 \cdot 15 = 30 \u{m/s} \qquad x = 225 \u{m}`}<p>Siempre que uno parte del reposo y alcanza a otro con MRU, al alcanzarlo va al doble de velocidad.</p>`]]) },
      { enun: html`<p>Dos motos van en el mismo sentido. Una pasa por A con MRU a 10,0 m/s y, en el mismo instante, la otra parte del reposo desde B, 200,0 m adelante, con a = 0,20 m/s². a) ¿Cuándo la que partió de B se adelanta definitivamente? b) ¿Dónde? c) Gráfico. d) Distancia entre ambas a los 100 s.</p>`,
        resp: html`<p>Se cruzan dos veces: A pasa a B a los 27,6 s (x = 276 m) y B vuelve a adelantarse a los <b>72,4 s</b>, en <b>x = 724 m</b>. d) 200 m (B adelante).</p>`,
        sol: pasos([['Ecuaciones con origen en A', html`${M`x_A = 10t \qquad x_B = 200 + 0{,}1\,t^2`}`], ['Igualar', html`${M`0{,}1t^2 - 10t + 200 = 0 \;\Rightarrow\; t = \frac{100 \pm \sqrt{2000}}{2} = 27{,}6 \u{s} \;\text{o}\; 72{,}4 \u{s}`}`], ['A los 100 s', html`${M`x_A = 1000 \u{m} \qquad x_B = 1200 \u{m}`}`]]) },
      { enun: html`<p>Un objeto que cae libremente desde el techo tarda 0,20 s en pasar frente a un ventanal de 1,80 m. a) ¿A qué altura sobre el borde superior está el techo? b) ¿Qué velocidad tiene en el borde inferior?</p>`,
        resp: html`<p>a) 3,28 m. b) 9,98 m/s hacia abajo.</p>`,
        sol: pasos([['Velocidad en el borde superior (eje hacia abajo)', html`${M`1{,}80 = v_1 \cdot 0{,}20 + 4{,}9 \cdot 0{,}20^2 \;\Rightarrow\; v_1 = 8{,}02 \u{m/s}`}`], ['Altura desde el techo', html`${M`h = \frac{v_1^2}{2g} = \frac{8{,}02^2}{19{,}6} = 3{,}28 \u{m}`}`], ['Borde inferior', html`${M`v_2 = 8{,}02 + 9{,}8 \cdot 0{,}20 = 9{,}98 \u{m/s}`}`]]) },
      { enun: html`<p>Dos cuerpos iguales están a 20 m de altura: uno se deja caer y a la vez el otro se lanza hacia abajo a 15 m/s. Calcule la diferencia de tiempo en llegar al piso.</p>`,
        resp: html`<p>2,02 s − 1,00 s ≈ 1,02 s.</p>` },
      { enun: html`<p>Se suelta un objeto desde un acantilado y 2,50 s después se oye el impacto (sonido: 340 m/s). Calcule la altura.</p>`,
        resp: html`<p>≈ 28,6 m (el objeto tarda 2,416 s en caer y el sonido 0,084 s en subir).</p>`,
        sol: pasos([['Dos tiempos que suman 2,50 s', html`${M`h = 4{,}9\,t_1^2 \qquad h = 340\,t_2 \qquad t_1 + t_2 = 2{,}50`}`], ['Una cuadrática en t₁', html`${M`\frac{4{,}9}{340}t_1^2 + t_1 - 2{,}50 = 0 \;\Rightarrow\; t_1 = 2{,}416 \u{s}`}${M`h = 4{,}9 \cdot 2{,}416^2 = 28{,}6 \u{m}`}`]]) },
      { enun: html`<p>Una pelota se lanza hacia arriba con ${m`v_0`} y en el mismo instante se suelta otra desde una altura H en la misma vertical. ¿Cuándo y dónde chocan? ¿Desde qué altura habría que soltar la segunda para que choquen cuando la primera esté en su altura máxima?</p>`,
        resp: html`<p>${m`t = H/v_0`}, a una altura ${m`y = H - \frac{gH^2}{2v_0^2}`}. Para chocar en la altura máxima: ${m`H = v_0^2/g`}.</p>`,
        sol: pasos([['Ecuaciones (eje hacia arriba, origen en el suelo)', html`${M`y_1 = v_0 t - \tfrac12 g t^2 \qquad y_2 = H - \tfrac12 g t^2`}`], ['Igualar: los términos de g se cancelan', html`${M`v_0 t = H \;\Rightarrow\; t = \frac{H}{v_0}`}<p>Visto desde la pelota que cae, la otra sube con velocidad constante ${m`v_0`}: los dos tienen la misma aceleración.</p>`], ['Altura máxima en t = v₀/g', html`${M`\frac{H}{v_0} = \frac{v_0}{g} \;\Rightarrow\; H = \frac{v_0^2}{g}`}`]]) },
      { enun: html`<p>Un cuerpo lanzado hacia arriba con velocidad V alcanza una altura H. Si la velocidad se duplicara, la altura aumentaría 60 m. Hallar H.</p>`, resp: html`<p>${m`H \propto V^2`}: ${m`4H = H + 60 \Rightarrow H = 20 \u{m}`}.</p>` },
      { enun: html`<p>Una canilla deja caer una gota por segundo. ¿La distancia entre gotas aumenta, disminuye o se mantiene?</p>`,
        resp: html`<p>Aumenta: ${m`\Delta y = \tfrac12 g t^2 - \tfrac12 g (t - 1)^2 = g\,t - \tfrac12 g`}, crece linealmente con el tiempo, porque la gota de adelante siempre va más rápido.</p>` },
      { enun: html`<p>Desde el borde de un acantilado de 60 m se lanza un cuerpo hacia arriba con ${m`v_0`}. ¿Cuánto tiempo después está a 35 m del suelo, bajando con rapidez ${m`1{,}5\,v_0`}?</p>`,
        resp: html`<p>${m`v_0 = 19{,}8 \u{m/s}`} y t ≈ 5,05 s.</p>`,
        sol: pasos([['Entre el borde y los 35 m bajó 25 m', html`${M`(1{,}5v_0)^2 = v_0^2 + 2 \cdot 9{,}8 \cdot 25 \;\Rightarrow\; 1{,}25\,v_0^2 = 490 \;\Rightarrow\; v_0 = 19{,}8 \u{m/s}`}`], ['Tiempo (eje hacia arriba)', html`${M`-29{,}7 = 19{,}8 - 9{,}8\,t \;\Rightarrow\; t = 5{,}05 \u{s}`}`]]) },
      { enun: html`${esp('Electrónica / Eléctrica')}<p>Una placa de circuito en una cinta pasa de 3 m/s a 1 m/s en 4 s, uniformemente. Calcule la aceleración y la distancia.</p>`, resp: html`<p>${m`a = -0{,}5 \u{m/s²}`}; ${m`d = \frac{3 + 1}{2} \cdot 4 = 8 \u{m}`}.</p>` },
      { enun: html`${esp('Sistemas')}<p>Un antílope con aceleración constante cubre 70,0 m entre dos puntos en 7,00 s y pasa por el segundo a 15,0 m/s. a) ¿Qué rapidez tenía en el primero? b) ¿Qué aceleración tiene?</p>`, resp: html`<p>a) ${m`70 = \frac{v_1 + 15}{2} \cdot 7 \Rightarrow v_1 = 5{,}0 \u{m/s}`}. b) ${m`a = \frac{15 - 5}{7} = 1{,}43 \u{m/s²}`}.</p>` },
      { enun: html`${esp('Sistemas')}<p>Desde un globo que baja a 12,0 m/s constante se cae una piedra a 1200 m de altura. a) Tipo de movimiento antes y después. b) Velocidad al impactar y tiempo de caída. c) Gráficos. d) Repetir si el globo sube a 12,0 m/s.</p>`,
        resp: html`<p>a) Antes, MRU con el globo; después, MRUV con a = g (sale con la velocidad del globo). b) ${m`v = \sqrt{12^2 + 2 \cdot 9{,}8 \cdot 1200} = 153{,}8 \u{m/s}`} hacia abajo, en 14,5 s. d) Llega con la misma rapidez (153,8 m/s), pero tarda 16,9 s: primero sube 1,2 s y vuelve.</p>` },
      { enun: html`${esp('Mecánica / Civil')}<p>Un auto eléctrico parte del reposo con aceleración 2,0 m/s² hasta 20 m/s, mantiene esa velocidad 2 s y frena a 1,0 m/s² hasta detenerse. a) Tiempo hasta 20 m/s. b) Distancia durante la aceleración. c) Distancia total.</p>`, resp: html`<p>a) 10 s. b) 100 m. c) 100 + 40 + 200 = 340 m.</p>` },
      { enun: html`${esp('Mecánica / Civil')}<p>Una rampa de 50 m sube 5 m. Si la aceleración máxima permitida es 2 m/s², ¿qué velocidad máxima puede alcanzar un vehículo que la sube desde el reposo?</p>`, resp: html`<p>${m`v = \sqrt{2 \cdot 2 \cdot 50} = 14{,}1 \u{m/s}`} (≈ 51 km/h) al final de la rampa.</p>` }
    ]
  });

  // ---------------------------------------------------------------- TP 3
  const figRisco = `<figure class="fig"><svg viewBox="0 0 300 170" width="300"><path d="M10 30 H120 V110 H180 V150" class="ink" stroke-width="2"/><line x1="180" y1="150" x2="290" y2="150" class="vb" stroke-width="5"/><text x="220" y="140">agua</text>
    <line x1="120" y1="22" x2="150" y2="22" class="vr" stroke-width="2"/><polygon points="156,22 146,17 146,27" class="fr"/><text x="158" y="26" class="it">v</text>
    <line x1="60" y1="30" x2="60" y2="110" class="ink2" stroke-dasharray="3 3"/><text x="64" y="74">9,00 m</text><line x1="120" y1="124" x2="180" y2="124" class="ink2" stroke-dasharray="3 3"/><text x="128" y="138">5,00 m</text></svg><figcaption>Problema 4: la cornisa está 9,00 m más abajo y sobresale 5,00 m.</figcaption></figure>`;
  NEW.tp({
    id: 'tp3', n: 3, sec: 'cinematica', title: 'Tiro horizontal y tiro oblicuo',
    sub: 'Composición de movimientos: alcance, altura máxima, obstáculos, encuentros en el aire y aplicaciones con campos eléctricos.',
    lecciones: ['c5'],
    videos: [V('1uyHKS6_q90', 'TP 6 (2021) · ejercicio 1'), V('QT2OWW9XpBY', 'TP 6 (2021) · ejercicio 4'), V('fG-XxWOaMYY', 'TP 6 (2021) · ejercicio 5'), V('DL2I2heBIyg', 'TP 6 (2021) · ejercicio 6'), V('QWVKL-baWso', 'TP 6 (2021) · ejercicio 9'), V('PmS6Yx8tkk8', 'TP 6 (2021) · ejercicio 12')],
    problemas: [
      { enun: html`<p>Un libro que se desliza a 1,10 m/s sobre una mesa cae al piso en 0,35 s. Calcule la altura de la mesa, la distancia horizontal hasta donde cae y la velocidad justo antes del impacto.</p>`,
        resp: html`<p>${m`h = 0{,}60 \u{m}`}; ${m`x = 0{,}385 \u{m}`}; ${m`\vec{v} = (1{,}10\,\hat{i} - 3{,}43\,\hat{j}) \u{m/s}`}, ${m`|\vec{v}| = 3{,}60 \u{m/s}`}.</p>` },
      { enun: html`<p>Un niño arroja una piedra desde una ventana a 30,0 m de altura, con 10 m/s y 37° de elevación. Elegir ejes, fuerzas en el aire, dibujo de la trayectoria con v y a, ecuaciones de posición, velocidad y aceleración, ecuación de la trayectoria, tiempo hasta el suelo, velocidad de impacto y punto de impacto.</p>`,
        resp: html`<p>Solo actúa el peso. Con origen al pie del edificio: ${m`x = 7{,}99t`}, ${m`y = 30 + 6{,}02t - 4{,}9t^2`}; trayectoria ${m`y = 30 + 0{,}753x - 0{,}0768x^2`}. Llega en <b>3,16 s</b>, a (25,3; 0) m, con ${m`\vec{v} = (7{,}99\,\hat{i} - 25{,}0\,\hat{j})`} m/s: <b>26,3 m/s</b> a 72° bajo la horizontal.</p>`,
        sol: pasos([
          ['Componentes iniciales', html`${M`v_{0x} = 10\cos37° = 7{,}99 \u{m/s} \qquad v_{0y} = 10\sen37° = 6{,}02 \u{m/s}`}`],
          ['Ecuaciones', html`${M`x = 7{,}99\,t \qquad y = 30 + 6{,}02\,t - 4{,}9\,t^2 \qquad v_y = 6{,}02 - 9{,}8\,t \qquad \vec{a} = -9{,}8\,\hat{j}`}`],
          ['Llega al suelo cuando y = 0', html`${M`4{,}9t^2 - 6{,}02t - 30 = 0 \;\Rightarrow\; t = \frac{6{,}02 + \sqrt{6{,}02^2 + 4 \cdot 4{,}9 \cdot 30}}{9{,}8} = 3{,}16 \u{s}`}`],
          ['Velocidad e impacto', html`${M`v_y = 6{,}02 - 9{,}8 \cdot 3{,}16 = -25{,}0 \u{m/s} \qquad |\vec{v}| = \sqrt{7{,}99^2 + 25{,}0^2} = 26{,}3 \u{m/s}`}${M`x = 7{,}99 \cdot 3{,}16 = 25{,}3 \u{m}`}`]
        ]), lab: 'tiro3d' },
      { enun: html`<p>Dos tenistas están a 6,00 m. Desde un golpe hasta la devolución la pelota sube y baja 1,50 m. ¿Cuánto tiempo está en vuelo? Velocidad de partida, de llegada y ángulo de partida.</p>`,
        resp: html`<p>${m`v_{0y} = \sqrt{2 \cdot 9{,}8 \cdot 1{,}5} = 5{,}42 \u{m/s}`}; vuelo 1,11 s; ${m`v_x = 5{,}42 \u{m/s}`}. Sale y llega a 7,67 m/s formando 45° con la horizontal.</p>` },
      { enun: html`<p>Un nadador se lanza horizontalmente desde un risco. ¿Qué velocidad mínima debe tener para no chocar con la cornisa?</p>${figRisco}`,
        resp: html`<p>3,69 m/s.</p>`, sol: pasos([['Tiempo en bajar 9,00 m', html`${M`t = \sqrt{\frac{2 \cdot 9{,}00}{9{,}8}} = 1{,}355 \u{s}`}`], ['En ese tiempo tiene que avanzar al menos 5,00 m', html`${M`v_{mín} = \frac{5{,}00}{1{,}355} = 3{,}69 \u{m/s}`}`]]) },
      { enun: html`<p>Un acróbata en moto deja una rampa de 25° y 2,00 m de altura a 140 km/h para pasar sobre un muro de 3,50 m. ¿Entre qué distancias mínima y máxima debe estar el muro?</p>`,
        resp: html`<p>Entre 3,3 m y 115 m del extremo de la rampa.</p>`,
        sol: pasos([['Componentes', html`${M`v_0 = 38{,}9 \u{m/s} \qquad v_{0x} = 35{,}2 \u{m/s} \qquad v_{0y} = 16{,}4 \u{m/s}`}`], ['Instantes en que la moto está a 3,50 m', html`${M`2 + 16{,}4t - 4{,}9t^2 = 3{,}5 \;\Rightarrow\; t_1 = 0{,}094 \u{s},\; t_2 = 3{,}26 \u{s}`}`], ['Distancias', html`${M`x_1 = 35{,}2 \cdot 0{,}094 = 3{,}3 \u{m} \qquad x_2 = 35{,}2 \cdot 3{,}26 = 115 \u{m}`}`]]) },
      { enun: html`<p>Una manguera lanza agua a 25,0 m/s. El agua tarda 3,0 s en llegar a un edificio a 45,0 m. Calcule el ángulo de partida, la velocidad y la aceleración en el punto más alto y la altura del impacto.</p>`,
        resp: html`<p>${m`\cos\theta = 15/25 \Rightarrow \theta = 53{,}1°`}. Arriba: v = 15 m/s horizontal, a = 9,8 m/s² hacia abajo. Impacta a ${m`20 \cdot 3 - 4{,}9 \cdot 9 = 15{,}9 \u{m}`} sobre la boquilla.</p>` },
      { enun: html`<p>Una cuidadora apunta su rifle directamente al mono, que se suelta del árbol en el instante del disparo. Demuestre que el dardo siempre golpea al mono (si lo alcanza antes de que toque el suelo).</p>`,
        resp: html`<p>Sin gravedad, el dardo iría en línea recta al mono. Con gravedad, tanto el dardo como el mono caen ${m`\tfrac12 g t^2`} por debajo de donde estarían sin ella, en el mismo tiempo. Así, cuando el dardo llega a la vertical del mono, los dos bajaron lo mismo respecto de la recta de apuntado.</p>` },
      { enun: html`<p>Desde una torre se lanza horizontalmente una piedra a 40 m/s y está 3,0 s en el aire. Altura de la torre, distancia al pie y velocidad de llegada.</p>`, resp: html`<p>44,1 m; 120 m; ${m`(40\,\hat{i} - 29{,}4\,\hat{j})`} m/s: 49,6 m/s a 36,3° bajo la horizontal.</p>` },
      { enun: html`<p>Un futbolista patea a 10 m/s y 37°, a 8 m de un arco de 2,5 m de alto. ¿Había posibilidad de gol?</p>`,
        resp: html`<p>Sí: llega al arco a los 1,00 s a una altura de 1,1 m, por debajo del travesaño.</p>`, sol: pasos([['Tiempo hasta la línea', html`${M`t = \frac{8}{10\cos37°} = 1{,}00 \u{s}`}`], ['Altura en ese instante', html`${M`y = 10\sen37° \cdot 1{,}00 - 4{,}9 \cdot 1{,}00^2 = 1{,}1 \u{m} < 2{,}5 \u{m}`}`]]), lab: 'tiro3d' },
      { enun: html`<p>Desde un avión que vuela horizontalmente a 100 m/s se deja caer una piedra que recorre 1000 m horizontales. ¿A qué altura vuela? ¿Con qué ángulo llega?</p>`, resp: html`<p>t = 10 s; h = 490 m; ${m`\tg\varphi = 98/100`} → 44,4° bajo la horizontal.</p>` },
      { enun: html`<p>Un cuerpo lanzado horizontalmente desde A (80 m de altura) llega a B, a 60 m de distancia horizontal. Calcular su velocidad en P, 20 m por debajo de A.</p>`,
        resp: html`<p>${m`v_0 = 14{,}8 \u{m/s}`}; en P: ${m`v_y = 19{,}8 \u{m/s}`}, ${m`|v| = 24{,}7 \u{m/s}`}.</p>`,
        sol: pasos([['Velocidad inicial con el punto B', html`${M`t_B = \sqrt{\frac{2 \cdot 80}{9{,}8}} = 4{,}04 \u{s} \;\Rightarrow\; v_0 = \frac{60}{4{,}04} = 14{,}8 \u{m/s}`}`], ['En P bajó 20 m', html`${M`v_y = \sqrt{2 \cdot 9{,}8 \cdot 20} = 19{,}8 \u{m/s} \qquad v = \sqrt{14{,}8^2 + 19{,}8^2} = 24{,}7 \u{m/s}`}`]]) },
      { enun: html`<p>A se lanza horizontalmente desde una altura H y B verticalmente hacia arriba desde el suelo, a una distancia x, simultáneamente y con igual rapidez. Chocan a la altura H/2. Hallar x.</p>`,
        resp: html`<p>x = H.</p>`, sol: pasos([['B sube con v y A cae', html`${M`\text{A: } \tfrac12 g t^2 = \tfrac{H}{2} \qquad \text{B: } v t - \tfrac12 g t^2 = \tfrac{H}{2}`}`], ['Sumando', html`${M`v\,t = H \qquad x = v\,t = H`}`]]) },
      { enun: html`<p>Dos proyectiles lanzados a 53° y 37° alcanzan la misma altura máxima. Si A (53°) tiene un alcance de 9 m, ¿cuál es el de B?</p>`, resp: html`<p>16 m. Igual altura → igual ${m`v_{0y}`} e igual tiempo de vuelo; el alcance es proporcional a ${m`v_{0x} = v_{0y}/\tg\theta`}: ${m`R_B = 9 \cdot \frac{\tg53°}{\tg37°} = 9 \cdot \frac{16}{9} = 16 \u{m}`}.</p>` },
      { enun: html`<p>¿Cuál es la diferencia entre las alturas máximas de un proyectil lanzado a 2 m/s con 30° y con 60°?</p>`, resp: html`<p>${m`\Delta h = \frac{v_0^2}{2g}(\sen^2 60° - \sen^2 30°) = 0{,}204 \cdot 0{,}5 = 0{,}10 \u{m}`}</p>` },
      { enun: html`${esp('Electrónica / Eléctrica')}<p>Un protón entra a ${m`1{,}60 \cdot 10^6 \u{m/s}`} entre dos placas, por el punto medio, con una aceleración uniforme hacia arriba en una región de 2,00 cm de largo. Calcule la aceleración para que pase raspando la placa superior.</p>`,
        resp: html`<p>Tomando la separación entre placas también de 2,00 cm (tiene que subir 1,00 cm): ${m`t = 1{,}25 \cdot 10^{-8} \u{s}`}, ${m`a = \frac{2 \cdot 0{,}01}{t^2} = 1{,}28 \cdot 10^{14} \u{m/s²}`}. El peso es despreciable: es un «tiro horizontal» con a en lugar de g.</p>` },
      { enun: html`${esp('Electrónica / Eléctrica')}<p>Un electrón entra a ${m`1{,}60 \cdot 10^6 \u{m/s}`} en una región de 2,00 cm con una fuerza de ${m`5{,}84 \cdot 10^{-17} \u{N}`} hacia arriba. ¿Cuánto se desvía sobre una pantalla a 4,00 cm de la región?</p>`,
        resp: html`<p>${m`a = 6{,}42 \cdot 10^{13} \u{m/s²}`}; dentro del campo sube 0,50 cm y sale con ${m`v_y = 8{,}0 \cdot 10^5 \u{m/s}`}; afuera sube 2,0 cm más en línea recta: <b>2,5 cm</b>.</p>` },
      { enun: html`${esp('Sistemas')}<p>Desde el suelo se dispara una pelota a 20,0 m/s y 35°. ¿A qué distancia puede ponerse una valla de 3,00 m para que la pelota no la toque?</p>`,
        resp: html`<p>Entre 4,9 m y 33,4 m del punto de disparo (la pelota está por encima de 3 m entre t = 0,30 s y t = 2,04 s).</p>` },
      { enun: html`${esp('Sistemas')}<p>Un helicóptero vuela a 60,0 m/s con 20° de depresión y suelta un objeto que tarda 5,0 s en llegar al piso. Altura del helicóptero y distancia horizontal recorrida.</p>`,
        resp: html`<p>${m`v_{0y} = -20{,}5 \u{m/s}`}: ${m`h = 20{,}5 \cdot 5 + 4{,}9 \cdot 25 = 225 \u{m}`}; ${m`x = 56{,}4 \cdot 5 = 282 \u{m}`}.</p>` },
      { enun: html`${esp('Mecánica / Civil')}<p>Un proyectil sale a 50 m/s y 30°. a) Tiempo de vuelo. b) Altura máxima. c) Alcance.</p>`, resp: html`<p>a) 5,10 s. b) 31,9 m. c) 221 m.</p>` },
      { enun: html`${esp('Mecánica / Civil')}<p>Dos proyectiles se lanzan simultáneamente desde A y B, separados 3d, con ángulos α y β, y chocan en el aire sobre un punto a d de A. Hallar la relación entre ${m`\tg\alpha`} y ${m`\tg\beta`}.</p>`,
        resp: html`<p>Chocan a la misma altura en el mismo instante: sus ${m`v_{0y}`} son iguales. En x, A recorre d y B recorre 2d en el mismo tiempo, así que ${m`v_{0x,B} = 2v_{0x,A}`}. Entonces ${m`\tg\alpha = 2\tg\beta`}.</p>` }
    ]
  });

  // ---------------------------------------------------------------- TP 5 (circular) va antes en el temario de cinemática
  NEW.tp({
    id: 'tp5', n: 5, sec: 'cinematica', title: 'Movimiento circunferencial de la partícula',
    sub: 'MCU y MCUV, aceleraciones normal y tangencial, transmisión por correas y engranajes, y dinámica circular.',
    lecciones: ['c6', 'd4'],
    videos: [V('myUBOotpcso', 'TP 8 (2021) · ejercicio 1'), V('hdeJrtwuWaU', 'TP 8 (2021) · ejercicio 3'), V('oeChttxN7K0', 'TP 8 (2021) · ejercicio 5'), V('dezinIHTq-o', 'TP 8 (2021) · ejercicio 6'), V('dBiP2WV3nIw', 'TP 8 (2021) · ejercicio 7'), V('MBWfjhpwfvk', 'TP 8 (2021) · ejercicio 9'), V('pV9v8ZYPfoY', 'TP 8 (2021) · ejercicio 11'), V('-xVajkGjoc8', 'TP 8 (2021) · ejercicio 14'), V('LtYTt3Vr-dU', 'TP 8 (2021) · ejercicio 15'), V('YVHGCoyHjI0', 'TP 8 (2021) · ejercicio 16'), V('qWhkI9zY9Q0', 'TP 8 (2021) · ejercicio 17'), V('wIAIKv_PEOE', 'TP 8 (2021) · ejercicio 18'), V('NydtOq0pssI', 'TP 8 (2021) · ejercicio 19'), V('DMank6MPA-U', 'TP 8 (2021) · ejercicio 26')],
    problemas: [
      { enun: html`<p>Una partícula de 10,0 g gira en un plano horizontal sobre una circunferencia de 20,0 cm a 240 rpm. En t = 0 pasa por A y en t = 0,40 s por B. a) Período, frecuencia, velocidad angular y tangencial. b) Aceleración centrípeta en A y en B. c) Fuerza neta. d) Desplazamiento angular entre A y B y longitud de arco.</p>`,
        resp: html`<p>a) T = 0,25 s; f = 4 Hz; ω = 8π = 25,1 rad/s; v = 5,03 m/s. b) ${m`a_c = \omega^2 R = 126 \u{m/s²}`} en los dos puntos. c) F = 1,26 N hacia el centro. d) Δθ = 10,1 rad (1,6 vueltas); arco 2,01 m.</p>`,
        sol: pasos([['Pasar rpm a unidades del SI', html`${M`f = \frac{240}{60} = 4 \u{Hz} \qquad T = \frac1f = 0{,}25 \u{s} \qquad \omega = 2\pi f = 25{,}1 \u{rad/s}`}`], ['Velocidad y aceleración', html`${M`v = \omega R = 25{,}1 \cdot 0{,}200 = 5{,}03 \u{m/s} \qquad a_c = \omega^2 R = 126 \u{m/s²}`}`], ['Fuerza neta (dinámica circular)', html`${M`F = m\,a_c = 0{,}0100 \cdot 126 = 1{,}26 \u{N}`}`], ['Ángulo y arco', html`${M`\Delta\theta = \omega\,\Delta t = 25{,}1 \cdot 0{,}40 = 10{,}1 \u{rad} \qquad s = R\,\Delta\theta = 2{,}01 \u{m}`}`]]), lab: 'circular' },
      { enun: html`<p>Una partícula de 50 g gira en una circunferencia de 1,00 m a 240 rpm y, después de 16 vueltas, acelera con α = 7,5 s⁻². a) Desplazamiento angular y arco en 0,10 s. b) Aceleraciones centrípeta, tangencial y total a los 0,10 s. ¿Es constante la total? c) Fuerza neta al empezar a acelerar y a los 0,10 s. d) Gráficos ω(t) y α(t).</p>`,
        resp: html`<p>a) 2,55 rad; 2,55 m. b) ${m`a_c = 670 \u{m/s²}`}, ${m`a_t = 7{,}5 \u{m/s²}`}, total ≈ 670 m/s²; no es constante: crece con ω². c) 31,6 N y 33,5 N. d) ω es una recta de 25,1 a 25,9 rad/s; α es constante; el área bajo ω(t) da 2,55 rad.</p>` },
      { enun: html`<p>Una rueda parte del reposo y llega a 1200 rpm en 6,0 s; gira un tiempo a 1200 rpm, desacelera uniformemente y se detiene en 5,0 s. En total da 3100 revoluciones. a) Gráfico ω(t). b) Tiempo total. c) Un remache de 1,0 g está en el borde (R = 0,10 m): fuerza resultante 3,0 s antes de detenerse.</p>`,
        resp: html`<p>b) 160,5 s. c) ≈ 0,57 N.</p>`,
        sol: pasos([['Vueltas en cada tramo (área bajo ω(t))', html`${M`1200 \u{rpm} = 20 \u{rev/s} \qquad N_1 = \tfrac12 \cdot 20 \cdot 6 = 60 \qquad N_3 = \tfrac12 \cdot 20 \cdot 5 = 50`}${M`N_2 = 3100 - 110 = 2990 \;\Rightarrow\; t_2 = \frac{2990}{20} = 149{,}5 \u{s}`}`], ['Tiempo total', html`${M`t = 6 + 149{,}5 + 5 = 160{,}5 \u{s}`}`], ['3 s antes de parar', html`${M`\omega = 125{,}7 \cdot \tfrac35 = 75{,}4 \u{rad/s} \qquad a_c = \omega^2 R = 569 \u{m/s²} \qquad a_t = 2{,}5 \u{m/s²}`}${M`F = m\,a \approx 0{,}001 \cdot 569 = 0{,}57 \u{N}`}`]]) },
      { enun: html`<p>Una partícula de 0,010 kg gira en una circunferencia de 3,60 m. En un instante su aceleración es 0,21 g y forma 28° con la dirección del movimiento. a) Rapidez en ese instante. b) Rapidez 2,0 s después (α constante). c) Fuerza neta a los 2,0 s.</p>`,
        resp: html`<p>a) 1,87 m/s. b) 5,50 m/s. c) 0,086 N.</p>`,
        sol: pasos([['Se descompone la aceleración', html`${M`a = 0{,}21 \cdot 9{,}8 = 2{,}06 \u{m/s²} \qquad a_t = a\cos28° = 1{,}82 \qquad a_n = a\sen28° = 0{,}966 \u{m/s²}`}`], ['Rapidez con la normal', html`${M`v = \sqrt{a_n R} = \sqrt{0{,}966 \cdot 3{,}60} = 1{,}87 \u{m/s}`}`], ['2 s después', html`${M`v = 1{,}87 + 1{,}82 \cdot 2 = 5{,}50 \u{m/s} \qquad a_n = \frac{5{,}50^2}{3{,}60} = 8{,}40 \u{m/s²}`}${M`F = 0{,}010\sqrt{8{,}40^2 + 1{,}82^2} = 0{,}086 \u{N}`}`]]) },
      { enun: html`<p>¿Por qué las curvas se construyen con peralte? Hallar el peralte para tomar a 80 km/h una curva de 300 m sin depender del rozamiento. Sin peralte, ¿qué μₑ mínimo se necesita? ¿Qué pasa si el pavimento mojado tiene μ = 0,10?</p>`,
        resp: html`<p>${m`\tg\theta = \frac{v^2}{gR} = 0{,}168`} → θ = 9,5°. Sin peralte se necesita ${m`\mu_e \ge 0{,}168`}. Con 0,10 el auto derrapa: la máxima velocidad sería ${m`\sqrt{0{,}1 \cdot 9{,}8 \cdot 300} = 17{,}1 \u{m/s} = 62 \u{km/h}`}.</p>`, lab: 'curva3d' },
      { enun: html`<p>Una piedra de 0,80 kg atada a una cuerda de 0,90 m gira en un plano horizontal sobre una mesa sin fricción. La cuerda se rompe si T &gt; 600 N. Rapidez máxima.</p>`, resp: html`<p>${m`v = \sqrt{\frac{T R}{m}} = \sqrt{\frac{600 \cdot 0{,}90}{0{,}80}} = 26{,}0 \u{m/s}`}</p>` },
      { enun: html`<p>Un balde con agua gira en un plano vertical atado a un cordón de 0,60 m. ¿Qué rapidez mínima debe tener arriba para no derramar agua?</p>`, resp: html`<p>${m`v = \sqrt{gR} = 2{,}42 \u{m/s}`} (arriba el peso del agua alcanza justo para ser la fuerza centrípeta).</p>` },
      { enun: html`<p>Un botón gira con una plataforma a 40,0 rpm si no está a más de 0,150 m del eje. a) ¿Qué μₑ hay? b) ¿A qué distancia máxima puede estar a 60,0 rpm?</p>`,
        resp: html`<p>a) ${m`\mu_e = \frac{\omega^2 r}{g} = 0{,}27`}. b) ${m`r = \frac{\mu_e g}{\omega^2} = 0{,}067 \u{m}`} (al aumentar ω 1,5 veces, el radio baja a 1/2,25).</p>` },
      { enun: html`<p>La Tierra gira alrededor del Sol en 365,25 días con radio medio ${m`1{,}5 \cdot 10^{11} \u{m}`}. a) ω en rad/día. b) Rapidez. c) Ángulo en 30 días. d) Aceleración centrípeta.</p>`, resp: html`<p>a) 0,0172 rad/día. b) ${m`2{,}99 \cdot 10^4 \u{m/s}`} (≈ 107 000 km/h). c) 0,516 rad (29,6°). d) ${m`5{,}95 \cdot 10^{-3} \u{m/s²}`}.</p>` },
      { enun: html`<p>Un piloto aguanta hasta 8 g. ¿Qué radio mínimo de giro puede tener un avión a 2300 km/h?</p>`, resp: html`<p>${m`R = \frac{v^2}{8g} = \frac{639^2}{78{,}4} \approx 5{,}2 \u{km}`}</p>` },
      { enun: html`<p>Una masa de 4200 g cuelga de un hilo de 150 cm y describe un MCU de 50 cm de radio (péndulo cónico). a) Velocidad. b) Tensión.</p>`,
        resp: html`<p>a) 1,32 m/s. b) 43,7 N.</p>`, sol: pasos([['Ángulo del hilo', html`${M`\sen\theta = \frac{0{,}50}{1{,}50} \;\Rightarrow\; \theta = 19{,}5° \qquad \cos\theta = 0{,}943`}`], ['Vertical y radial', html`${M`T\cos\theta = mg \;\Rightarrow\; T = \frac{4{,}2 \cdot 9{,}8}{0{,}943} = 43{,}7 \u{N}`}${M`T\sen\theta = m\frac{v^2}{r} \;\Rightarrow\; v = \sqrt{g\,r\,\tg\theta} = 1{,}32 \u{m/s}`}`]]) },
      { enun: html`<p>Dos bloques de 2 kg y 3 kg, unidos por cuerdas, giran con la misma ω en radios de 30 cm y 50 cm. La cuerda del centro al primer bloque tiene 40 N. Calcular la tensión entre bloques y ω.</p>`,
        resp: html`<p>${m`T_1 = \omega^2(m_1R_1 + m_2R_2) = 2{,}1\,\omega^2 = 40`} → ω = 4,36 rad/s; ${m`T_2 = m_2\omega^2 R_2 = 28{,}6 \u{N}`}.</p>` },
      { enun: html`<p>Una esfera hueca de radio 1,0 m gira alrededor de un eje vertical. Un proyectil a 430 m/s, perpendicular al eje, la perfora en un punto cuyo radio forma 30° con el eje. Mínima ω para que entre y salga por el mismo agujero.</p>`,
        resp: html`<p>Recorre una cuerda de ${m`2R\sen30° = 1{,}0 \u{m}`} en ${m`2{,}33 \cdot 10^{-3} \u{s}`}; en ese tiempo la esfera debe girar media vuelta: ${m`\omega = \pi/t = 1{,}35 \cdot 10^3 \u{rad/s}`}.</p>` },
      { enun: html`<p>Dos móviles parten de puntos diametralmente opuestos de una pista circular en el mismo sentido con π/2 y π/3 rad/s. ¿Cuándo se juntan?</p>`, resp: html`<p>Se acercan a ${m`\pi/2 - \pi/3 = \pi/6 \u{rad/s}`} y deben descontar π rad: t = 6 s.</p>` },
      { enun: html`<p>Una partícula parte del reposo en P con aceleración angular α. En Q (a 4π/3 rad de P) la aceleración pasa a −2α y llega de nuevo a P con ω = 0. Si da la vuelta en 1 s, ¿cuánto vale α?</p>`,
        resp: html`<p>α = 6π ≈ 18,8 rad/s².</p>`, sol: pasos([['Tramo PQ', html`${M`\omega_Q^2 = 2\alpha \cdot \tfrac{4\pi}{3} \qquad t_1 = \frac{\omega_Q}{\alpha}`}`], ['Tramo QP (frena con 2α)', html`${M`t_2 = \frac{\omega_Q}{2\alpha} \qquad t_1 + t_2 = \frac{3\omega_Q}{2\alpha} = 1 \;\Rightarrow\; \omega_Q = \tfrac23\alpha`}`], ['Reemplazar', html`${M`\tfrac49\alpha^2 = \tfrac{8\pi}{3}\alpha \;\Rightarrow\; \alpha = 6\pi \u{rad/s²}`}`]]) },
      { enun: html`<p>¿Con qué aceleración angular debe iniciar un MCUV (desde el reposo) para que a los 10 s sus aceleraciones tangencial y centrípeta sean iguales?</p>`, resp: html`<p>${m`\alpha R = (\alpha t)^2 R \Rightarrow \alpha = 1/t^2 = 0{,}01 \u{rad/s²}`}</p>` },
      { enun: html`${esp('Mecánica / Civil')}<p>Tres discos tangentes de radios R, R/2 y R/3. Si el mayor gira 4 vueltas, ¿cuántas da el menor?</p>`, resp: html`<p>Los bordes recorren el mismo arco: ${m`4R = n\,\frac{R}{3} \Rightarrow n = 12`} vueltas.</p>` },
      { enun: html`${esp('Mecánica / Civil')}<p>Un motor pasa de 2000 a 1000 rpm en 5 s. a) Aceleración angular. b) Revoluciones. c) Aceleración tangencial de un punto a 20 cm.</p>`, resp: html`<p>a) −20,9 rad/s². b) 125 rev. c) ${m`a_t = 4{,}19 \u{m/s²}`} (la normal cambia con ω).</p>` },
      { enun: html`${esp('Mecánica / Civil')}<p>Dos poleas concéntricas de radios a = 20 cm y b = 30 cm giran a 4 rad/s; de cada una cuelga un bloque (A de la chica, B de la grande). Velocidad relativa de alejamiento.</p>`, resp: html`<p>${m`v_A = 0{,}8 \u{m/s}`}, ${m`v_B = 1{,}2 \u{m/s}`}, ambos en el mismo sentido: se separan a 0,4 m/s.</p>` },
      { enun: html`${esp('Electrónica / Eléctrica')}<p>Un disco con un agujero a 50 cm del centro gira con ω constante. Desde 1,25 m se suelta una bolita justo sobre el agujero. Mínima ω para que pase por el agujero.</p>`, resp: html`<p>Cae en ${m`\sqrt{2 \cdot 1{,}25/9{,}8} = 0{,}505 \u{s}`}; el disco debe dar una vuelta: ${m`\omega = 2\pi/0{,}505 = 12{,}4 \u{rad/s}`}.</p>` },
      { enun: html`${esp('Electrónica / Eléctrica')}<p>Dos discos montados en un eje que gira a 1200 rpm están separados 25 cm. Un proyectil paralelo al eje los perfora y el segundo agujero está desviado 12°. Velocidad del proyectil.</p>`, resp: html`<p>${m`t = \frac{\pi/15}{40\pi} = \frac{1}{600} \u{s}`} → ${m`v = 0{,}25 \cdot 600 = 150 \u{m/s}`}.</p>` },
      { enun: html`${esp('Electrónica / Eléctrica')}<p>Una rueda (R = 1 m) gira a 100 rev/min y se apaga con desaceleración de 2 rad/s². ¿Verdaderas? I) Se detiene en 2,5 s. II) Gira 27,4 rad. III) Da 4,36 vueltas.</p>`, resp: html`<p>I falsa (5,24 s). II verdadera. III verdadera.</p>` },
      { enun: html`${esp('Sistemas')}<p>Un auto pasa de 19 a 55 km/h en 10 s; sus ruedas tienen 50 cm de diámetro. Aceleración angular.</p>`, resp: html`<p>${m`a = 1{,}0 \u{m/s²}`} → ${m`\alpha = a/R = 4{,}0 \u{rad/s²}`}.</p>` },
      { enun: html`${esp('Sistemas')}<p>Una partícula parte del reposo con α = π/5 rad/s². Desplazamiento angular en el octavo segundo.</p>`, resp: html`<p>${m`\tfrac12\alpha(8^2 - 7^2) = \tfrac12 \cdot \tfrac{\pi}{5} \cdot 15 = 1{,}5\pi \approx 4{,}71 \u{rad}`}</p>` },
      { enun: html`${esp('Sistemas')}<p>Tres ruedas tangentes (C: 5 cm, B: 15 cm, A: 20 cm) parten del reposo. C acelera a 12π rad/s² durante dos minutos. ¿Cuántas vueltas da A?</p>`, resp: html`<p>C gira ${m`\tfrac12 \cdot 12\pi \cdot 120^2 = 86\,400\pi \u{rad}`} = 43 200 vueltas; A da ${m`43\,200 \cdot \tfrac{5}{20} = 10\,800`} vueltas.</p>` }
    ]
  });

  // ---------------------------------------------------------------- TP 4
  NEW.tp({
    id: 'tp4', n: 4, sec: 'dinamica', title: 'Dinámica de la partícula',
    sub: 'Leyes de Newton, diagramas de cuerpo libre, ascensores, rozamiento, planos inclinados, poleas y sistemas acelerados.',
    lecciones: ['d1', 'd2', 'd3'],
    videos: [V('bwGlfreamYI', 'TP 7 (2021) · ejercicio 1'), V('2_sOG_LvvhQ', 'TP 7 (2021) · ejercicio 2'), V('KYlLXQP3J2Q', 'TP 7 (2021) · ejercicio 5'), V('PPZ8YgBPG9E', 'TP 7 (2021) · ejercicio 19')],
    problemas: [
      { enun: html`<p>Un ascensor de 600 kg (con las personas) acelera hacia arriba y alcanza 3 m/s en 2 m. Tensión de los cables.</p>`,
        resp: html`<p>${m`T = 7{,}23 \cdot 10^3 \u{N}`}</p>`, sol: pasos([['Aceleración (sin tiempo)', html`${M`v^2 = 2a\,d \;\Rightarrow\; a = \frac{9}{4} = 2{,}25 \u{m/s²}`}`], ['Segunda ley (eje hacia arriba)', html`${M`T - mg = ma \;\Rightarrow\; T = 600\,(9{,}8 + 2{,}25) = 7230 \u{N}`}`]]) },
      { enun: html`<p>Una persona de 70 kg está en ese ascensor mientras acelera hacia arriba. DCL, fuerza entre el piso y la persona, comparación con el peso y pares de acción y reacción.</p>`,
        resp: html`<p>${m`N = 70 \cdot 12{,}05 = 844 \u{N}`}, mayor que su peso (686 N). Pares: el piso empuja a la persona (N) ↔ la persona empuja al piso; la Tierra atrae a la persona (P) ↔ la persona atrae a la Tierra.</p>` },
      { enun: html`<p>Un cuerpo de 5,00 kg se mueve hacia la derecha cuando en t = 0 se le aplica una fuerza F hacia atrás y hacia arriba, a 41° de la horizontal. El rozamiento vale 1,0 N y se opone al movimiento. ii) ¿Qué F da una aceleración de 2,0 m/s²? iii) Normal. iv) Si ${m`v_0 = 6{,}0 \u{m/s}\,\hat{i}`}, velocidad a los 2,0 s.</p>`,
        resp: html`<p>ii) F = 11,9 N. iii) N = 41,2 N. iv) ${m`\vec{v} = 2{,}0 \u{m/s}\,\hat{i}`}.</p>`,
        sol: pasos([['Eje x: F y el rozamiento frenan', html`${M`-F\cos41° - 1{,}0 = 5{,}00 \cdot (-2{,}0) \;\Rightarrow\; F = \frac{9{,}0}{\cos41°} = 11{,}9 \u{N}`}`], ['Eje y', html`${M`N + F\sen41° - mg = 0 \;\Rightarrow\; N = 49 - 7{,}8 = 41{,}2 \u{N}`}`], ['Velocidad', html`${M`v = 6{,}0 - 2{,}0 \cdot 2{,}0 = 2{,}0 \u{m/s}`}`]]) },
      { enun: html`<p>Un hombre empuja hacia la izquierda la caja A (4,0 kg), que empuja a B (2,0 kg). μ_d = 0,15 y a = 0,50 m/s². ii) Fuerza del hombre. iii) Fuerza de contacto. iv) ¿Qué cambia si se intercambian?</p>`,
        resp: html`<p>ii) 11,8 N. iii) 3,9 N. iv) La fuerza del hombre no cambia; la de contacto pasa a 7,9 N (ahora la de adelante es la de 4 kg).</p>`,
        sol: pasos([['Sistema completo', html`${M`F - \mu_d(m_A + m_B)g = (m_A + m_B)a \;\Rightarrow\; F = 6 \cdot 0{,}5 + 0{,}15 \cdot 6 \cdot 9{,}8 = 11{,}8 \u{N}`}`], ['Solo B: lo empuja la fuerza de contacto', html`${M`F_{AB} - \mu_d m_B g = m_B a \;\Rightarrow\; F_{AB} = 2(0{,}5 + 1{,}47) = 3{,}9 \u{N}`}`]]), lab: 'poleas' },
      { enun: html`<p>Un cuerpo de 30,0 N necesita 6,0 N horizontales para arrancar y 4,5 N para moverse con MRU. i) ¿Hasta qué ángulo puede inclinarse el tablero sin que deslice? ii) Aceleración a 17°. iii) Velocidad al bajar 0,80 m desde el reposo.</p>`,
        resp: html`<p>μₑ = 0,20 y μ_d = 0,15. i) 11,3°. ii) 1,46 m/s². iii) 1,53 m/s.</p>`,
        sol: pasos([['Coeficientes', html`${M`\mu_e = \frac{6{,}0}{30{,}0} = 0{,}20 \qquad \mu_d = \frac{4{,}5}{30{,}0} = 0{,}15`}`], ['Ángulo crítico', html`${M`\tg\alpha_c = \mu_e \;\Rightarrow\; \alpha_c = 11{,}3°`}`], ['A 17° desliza', html`${M`a = g(\sen17° - \mu_d\cos17°) = 9{,}8(0{,}292 - 0{,}143) = 1{,}46 \u{m/s²}`}${M`v = \sqrt{2 \cdot 1{,}46 \cdot 0{,}80} = 1{,}53 \u{m/s}`}`]]), lab: 'plano' },
      { enun: html`<p>Un cajón de 40 kg está en la caja de un camión (μₑ = 0,30, μ_d = 0,20). Analice su movimiento si el camión acelera a: i) 2,0 m/s²; ii) 3,5 m/s².</p>`,
        resp: html`<p>El rozamiento estático puede darle como máximo ${m`\mu_e g = 2{,}94 \u{m/s²}`}. i) Se mueve con el camión, con ${m`f_e = 80 \u{N}`}. ii) Desliza: su aceleración es ${m`\mu_d g = 1{,}96 \u{m/s²}`} y respecto del camión va hacia atrás a 1,54 m/s².</p>` },
      { enun: html`<p>El bloque inferior (35 N) está sobre una mesa con μ = 0,40; el superior (15 N) está sobre él con μ = 0,20 y atado con una cuerda que pasa por una polea fija y vuelve al inferior. ¿Qué fuerza F horizontal mueve al de abajo con rapidez constante? Si se duplica F, aceleración.</p>`,
        resp: html`<p>F = 26 N; con 52 N, a = 5,1 m/s².</p>`,
        sol: pasos([['Bloque superior (va al revés que el inferior)', html`${M`T = \mu_1 P_1 = 0{,}20 \cdot 15 = 3 \u{N}`}`], ['Bloque inferior: lo frenan la cuerda, el de arriba y la mesa', html`${M`F = T + \mu_1 P_1 + \mu_2(P_1 + P_2) = 3 + 3 + 0{,}40 \cdot 50 = 26 \u{N}`}`], ['Con F = 52 N', html`${M`52 - 26 = \frac{50}{9{,}8}\,a \;\Rightarrow\; a = 5{,}1 \u{m/s²}`}`]]) },
      { enun: html`<p>Masas de 1,0 kg y 4,0 kg cuelgan de una polea ideal, en reposo, ambas a 1,20 m del suelo. Al soltarlas, ¿qué altura máxima alcanza la más liviana?</p>`,
        resp: html`<p>3,12 m.</p>`, sol: pasos([['Atwood', html`${M`a = \frac{4 - 1}{5}\,g = 5{,}88 \u{m/s²}`}`], ['Cuando la de 4 kg toca el suelo, la otra está a 2,40 m', html`${M`v^2 = 2 \cdot 5{,}88 \cdot 1{,}20 = 14{,}1 \u{m²/s²}`}`], ['La cuerda se afloja y sigue como tiro vertical', html`${M`\Delta h = \frac{v^2}{2g} = 0{,}72 \u{m} \;\Rightarrow\; h = 2{,}40 + 0{,}72 = 3{,}12 \u{m}`}`]]), lab: 'poleas', labArg: 'atwood' },
      { enun: html`<p>A (0,20 kg) sobre B (0,80 kg) se arrastran a rapidez constante por una pesa C de 0,20 kg. i) μ_d entre la mesa y B. ii) Si A se cuelga junto a C, aceleración. iii) Tensión antes y después.</p>`,
        resp: html`<p>i) μ = 0,20. ii) a = 1,96 m/s². iii) 1,96 N y 3,14 N.</p>` },
      { enun: html`<p>Dos bloques, ${m`m_1 = 5m`} sobre un plano de ángulo α y ${m`m_2 = m`} sobre otro de ángulo γ (α &gt; γ), unidos por una cuerda sobre una polea en el vértice, con rozamiento μ_d. Aceleración y tensión.</p>`,
        resp: html`${M`a = \frac{g}{6}\left[5(\sen\alpha - \mu_d\cos\alpha) - (\sen\gamma + \mu_d\cos\gamma)\right]`}${M`T = \frac{5}{6}\,m g\left[\sen\alpha - \mu_d\cos\alpha + \sen\gamma + \mu_d\cos\gamma\right]`}` },
      { enun: html`<p>Atwood con ${m`m_A = 4 \u{kg}`} y ${m`m_B = 1 \u{kg}`}: aceleración y tensión.</p>`, resp: html`<p>a = 5,88 m/s²; T = 15,7 N.</p>`, lab: 'poleas', labArg: 'atwood' },
      { enun: html`<p>¿Qué aceleración horizontal debe tener una cuña de 37° para que un bloque apoyado en su cara inclinada, sin rozamiento, no se mueva respecto de ella?</p>`,
        resp: html`<p>${m`a = g\tg37° = 7{,}4 \u{m/s²}`}: la normal tiene que dar a la vez el sostén (${m`N\cos\theta = mg`}) y la aceleración (${m`N\sen\theta = ma`}).</p>` },
      { enun: html`<p>Un bloque m está apoyado contra la cara vertical delantera de un carro M que acelera (μₑ = 0,8). Aceleración mínima para que no resbale.</p>`, resp: html`<p>La normal es la que lo acelera: ${m`N = ma`} y ${m`\mu_e N \ge mg`} → ${m`a_{mín} = g/\mu_e = 12{,}3 \u{m/s²}`}.</p>` },
      { enun: html`<p>Un resorte de 10 cm cuelga del techo de un ascensor con un peso de 10 N. Subiendo con a = 2 m/s² mide 15 cm. ¿Cuánto mide si baja acelerando a 4 m/s²?</p>`,
        resp: html`<p>≈ 12,5 cm.</p>`, sol: pasos([['Constante del resorte', html`${M`k\,(0{,}05) = m(g + 2) = 1{,}02 \cdot 11{,}8 = 12{,}0 \u{N} \;\Rightarrow\; k = 241 \u{N/m}`}`], ['Bajando con 4 m/s²', html`${M`k\,x = m(g - 4) = 5{,}92 \u{N} \;\Rightarrow\; x = 2{,}46 \u{cm} \;\Rightarrow\; L = 12{,}5 \u{cm}`}`]]) },
      { enun: html`<p>A (2 kg) apoyado sobre C (6 kg) está atado a B (2 kg), que cuelga de una polea fija. Sin rozamiento, ¿cuánto tarda A en recorrer 5 m sobre C?</p>`,
        resp: html`<p>Sin rozamiento, nada empuja horizontalmente a C: queda quieto. A y B forman un sistema con ${m`a = \frac{m_B g}{m_A + m_B} = 4{,}9 \u{m/s²}`}; ${m`t = \sqrt{2 \cdot 5 / 4{,}9} = 1{,}43 \u{s}`}.</p>` },
      { enun: html`<p>Una persona de 80 kg se eleva en una canastilla de 20 kg tirando de una cuerda que pasa por una polea fija y está atada a la canastilla. La fuerza entre la persona y la canastilla es 150 N. ¿Con qué fuerza tira de la cuerda?</p>`,
        resp: html`<p>T = 250 N (el sistema está frenando: a = −4,8 m/s²).</p>`,
        sol: pasos([['Sistema persona + canastilla: dos tramos de cuerda tiran hacia arriba', html`${M`2T - 100g = 100a`}`], ['Solo la persona', html`${M`T + 150 - 80g = 80a`}`], ['Resolver', html`${M`T - 634 = 0{,}8(2T - 980) \;\Rightarrow\; T = 250 \u{N}`}`]]) },
      { enun: html`${esp('Electrónica / Eléctrica')}<p>La velocidad de 50 g baja linealmente de 20 m/s (t = 0) a −10 m/s (t = 15 s); ${m`x_0 = 5{,}0 \u{m}`}. i) Ecuaciones. ii) Fuerza resultante. iii) Posición a los 15 s. iv) Distancia recorrida.</p>`,
        resp: html`<p>i) ${m`v = 20 - 2t`}, ${m`a = -2`}, ${m`x = 5 + 20t - t^2`}. ii) −0,1 N. iii) 80 m. iv) 125 m (100 m hasta frenar a los 10 s y 25 m de vuelta).</p>` },
      { enun: html`${esp('Electrónica / Eléctrica')}<p>En un ascensor que sube acelerando a 1,90 m/s², empujás horizontalmente una caja de 28,0 kg con velocidad constante (μ_d = 0,32). ¿Qué fuerza hacés?</p>`, resp: html`<p>${m`N = m(g + a) = 328 \u{N}`} → ${m`F = 0{,}32 \cdot 328 = 105 \u{N}`}.</p>` },
      { enun: html`${esp('Sistemas')}<p>Un cuerpo de 25 kg sobre un plano de 40° sube con 0,75 m/s² al aplicarle 500 N horizontales. Coeficiente de roce dinámico.</p>`,
        resp: html`<p>μ_d ≈ 0,41.</p>`, sol: pasos([['Componentes de F', html`${M`F_{\parallel} = 500\cos40° = 383 \u{N} \qquad F_{\perp} = 500\sen40° = 321 \u{N}`}`], ['Normal (F empuja contra el plano)', html`${M`N = mg\cos40° + F_\perp = 188 + 321 = 509 \u{N}`}`], ['A lo largo del plano', html`${M`383 - 245\sen40° - \mu_d \cdot 509 = 25 \cdot 0{,}75 \;\Rightarrow\; \mu_d = 0{,}41`}`]]) },
      { enun: html`${esp('Sistemas')}<p>Un hombre pesa 900 N en la Tierra. ¿Cuánto pesaría en la Luna (g/6)?</p>`, resp: html`<p>150 N (su masa sigue siendo 91,8 kg).</p>` },
      { enun: html`${esp('Sistemas')}<p>Una persona de 600 N está sobre una balanza en un ascensor que baja acelerando a 4 m/s². ¿Qué marca?</p>`, resp: html`<p>${m`N = m(g - a) = 61{,}2 \cdot 5{,}8 = 355 \u{N}`}</p>` },
      { enun: html`${esp('Mecánica / Civil')}<p>Se tira de un cuerpo de 1,00 kg con 8 N paralelos al plano (μ_d = 0,20), desde el reposo en A: primero 1,00 m horizontal (AB) y luego 2,00 m por una rampa de 37° (BC). Tiempo total.</p>`,
        resp: html`<p>≈ 1,13 s (0,575 s + 0,55 s).</p>`, sol: pasos([['Tramo AB', html`${M`a_1 = 8 - 0{,}2 \cdot 9{,}8 = 6{,}04 \u{m/s²} \qquad t_1 = \sqrt{2/6{,}04} = 0{,}575 \u{s} \qquad v_B = 3{,}48 \u{m/s}`}`], ['Tramo BC', html`${M`a_2 = 8 - 9{,}8\sen37° - 0{,}2 \cdot 9{,}8\cos37° = 0{,}54 \u{m/s²}`}${M`2 = 3{,}48\,t + 0{,}27\,t^2 \;\Rightarrow\; t_2 = 0{,}55 \u{s}`}`]]) },
      { enun: html`${esp('Mecánica / Civil')}<p>Un péndulo cuelga del techo de un carro con aceleración a. Ángulo del hilo con la vertical en equilibrio.</p>`, resp: html`<p>${m`T\sen\theta = ma`}, ${m`T\cos\theta = mg`} → ${m`\tg\theta = a/g`}, inclinado hacia atrás. Es un acelerómetro.</p>` }
    ]
  });
})();
