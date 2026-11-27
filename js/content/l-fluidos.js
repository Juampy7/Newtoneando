(function () {
  const { html, m, M, MN, lab } = NEW;

  NEW.add({
    id: 'f1', sec: 'fluidos', n: 1,
    title: 'Presión e hidrostática',
    sub: 'Fluido ideal, densidad, presión, principio general de la hidrostática, presión atmosférica, manómetros, barómetros y vasos comunicantes.',
    src: 'Teoría de la cátedra «Hidrostática» (2024) · TP N.º 13 · Sears-Zemansky, cap. 12.1–12.2',
    videos: [{ id: 'Vq4cBiUfwvA', title: 'TP 14 (2021) · ejercicio 1' }, { id: 'ia0Hs-Sh5eU', title: 'TP 14 (2021) · ejercicio 2' }, { id: 'wF7NgX0oY2k', title: 'TP 14 (2021) · ejercicio 3' }],
    body: html`
<h2>Fluidos, densidad y presión</h2>
<p>Un <strong>fluido</strong> (líquido o gas) no resiste esfuerzos de corte en reposo: fluye. En reposo solo ejerce fuerzas <strong>perpendiculares</strong> a las superficies que lo contienen.</p>
${MN('Densidad')`\rho = \frac{m}{V} \qquad [\u{kg/m³}]`}
<p>Agua: 1000 kg/m³. Mercurio: 13 600 kg/m³. Aire: 1,2 kg/m³. La <strong>densidad relativa</strong> es la densidad dividida la del agua (adimensional).</p>
${MN('Presión')`p = \frac{F_\perp}{A} \qquad [\u{Pa} = \u{N/m²}]`}
<p>Es un escalar: en un punto de un fluido en reposo, la presión es la misma en todas las direcciones.</p>

<h2>Principio general de la hidrostática</h2>
<p>En un líquido en reposo, la presión aumenta con la profundidad, porque cada capa sostiene el peso de las de arriba:</p>
${MN('Principio general de la hidrostática')`p = p_0 + \rho\,g\,h`}
<ul>
  <li>Todos los puntos a la misma profundidad (en el mismo líquido en reposo y conectados) tienen la misma presión, sin importar la forma del recipiente (<strong>paradoja hidrostática</strong>).</li>
  <li><strong>Vasos comunicantes</strong>: un mismo líquido alcanza el mismo nivel. Con dos líquidos inmiscibles en un tubo en U, las alturas medidas desde la interfaz son inversamente proporcionales a las densidades: ${m`\rho_1 h_1 = \rho_2 h_2`}.</li>
</ul>

<h2>Presión atmosférica, absoluta y manométrica</h2>
<p>Al nivel del mar, ${m`p_{atm} = 1{,}013 \cdot 10^5 \u{Pa} = 760 \u{mmHg} = 1 \u{atm}`}. La <strong>presión manométrica</strong> es la diferencia con la atmosférica: ${m`p_{man} = p_{abs} - p_{atm} = \rho g h`}.</p>
<ul>
  <li><strong>Barómetro de Torricelli</strong>: un tubo con mercurio invertido; la columna mide ${m`h = p_{atm}/(\rho_{Hg} g) = 0{,}76 \u{m}`}. Con agua serían 10,3 m.</li>
  <li><strong>Manómetro de tubo abierto</strong>: la diferencia de niveles del líquido en el tubo en U da la presión manométrica del gas.</li>
</ul>
${lab('tanque')}
`,
    quiz: [
      { q: 'A 10 m de profundidad en agua, la presión manométrica es aproximadamente…', o: ['1 atm', '10 atm', '0,1 atm', '2 atm'], e: 'ρgh = 1000·9,8·10 ≈ 98 000 Pa ≈ 1 atm.' },
      { q: 'En recipientes de distinta forma llenos de agua hasta la misma altura, la presión en el fondo…', o: ['es la misma', 'es mayor en el más ancho', 'es mayor en el que tiene más agua', 'depende del área'], e: 'Solo depende de h.' },
      { q: 'La presión absoluta es…', o: ['la manométrica más la atmosférica', 'la manométrica menos la atmosférica', 'siempre 1 atm', 'la presión del gas solo'], e: 'p_abs = p_atm + p_man.' },
      { q: 'Si el barómetro de Torricelli se hiciera con agua, la columna mediría…', o: ['unos 10 m', '76 cm', '1 m', '13,6 cm'], e: '13,6 veces más que con mercurio.' },
      { q: '1 Pa equivale a…', o: ['1 N/m²', '1 N·m', '1 kg/m³', '1 atm'], e: 'Fuerza por unidad de área.' }
    ]
  });

  NEW.add({
    id: 'f2', sec: 'fluidos', n: 2,
    title: 'Pascal y Arquímedes',
    sub: 'Principio de Pascal y prensa hidráulica, principio de Arquímedes, flotación, peso aparente, tensión superficial y capilaridad.',
    src: 'Teoría de la cátedra «Hidrostática» (2024) · TP N.º 13 · Sears-Zemansky, cap. 12.2–12.3',
    videos: [{ id: 'kNKsMmWIeG8', title: 'TP 14 (2021) · ejercicio 4' }, { id: 'ig9_BncQcFk', title: 'TP 14 (2021) · ejercicio 5' }],
    body: html`
<h2>Principio de Pascal</h2>
<blockquote>Un cambio de presión aplicado a un fluido encerrado se transmite sin disminución a todos los puntos del fluido y a las paredes del recipiente.</blockquote>
<h3>Prensa hidráulica</h3>
${MN('Prensa hidráulica')`\frac{F_1}{A_1} = \frac{F_2}{A_2} \;\Rightarrow\; F_2 = F_1\frac{A_2}{A_1}`}
<p>Multiplica la fuerza, pero no la energía: el pistón grande sube ${m`d_2 = d_1 A_1/A_2`}, de modo que ${m`F_1d_1 = F_2d_2`}. Así funcionan los frenos de los autos y los gatos hidráulicos.</p>
${lab('prensa')}

<h2>Principio de Arquímedes</h2>
<blockquote>Todo cuerpo sumergido total o parcialmente en un fluido recibe un empuje vertical hacia arriba igual al peso del fluido desalojado.</blockquote>
${MN('Empuje')`E = \rho_{fluido}\,g\,V_{sumergido}`}
<p>El empuje es la resultante de las presiones sobre el cuerpo: abajo la presión es mayor que arriba.</p>
<ul>
  <li><strong>Peso aparente</strong> de un cuerpo sumergido: ${m`P_{ap} = P - E`}. Es lo que marca un dinamómetro.</li>
  <li><strong>Flota</strong> si su densidad media es menor que la del fluido. En equilibrio, ${m`E = P`} y la fracción sumergida es ${m`\frac{V_{sum}}{V} = \frac{\rho_{cuerpo}}{\rho_{fluido}}`}. Un iceberg (917 kg/m³) en agua de mar (1025 kg/m³) tiene sumergido el 89 %.</li>
  <li><strong>Se hunde</strong> si su densidad es mayor; queda «entre dos aguas» si es igual.</li>
</ul>
${lab('arquimedes3d')}

<h2>Tensión superficial y capilaridad</h2>
<p>Las moléculas de la superficie de un líquido están atraídas hacia adentro: la superficie se comporta como una membrana tensa. La <strong>tensión superficial</strong> γ es la fuerza por unidad de longitud (N/m). Por eso flotan agujas y caminan insectos sobre el agua.</p>
<p>En un tubo fino el líquido sube (agua en vidrio) o baja (mercurio) según el ángulo de contacto θ: ley de Jurin, ${m`h = \frac{2\gamma\cos\theta}{\rho g r}`}. Cuanto más fino el tubo, más sube.</p>
`,
    quiz: [
      { q: 'En una prensa hidráulica con áreas de 10 cm² y 500 cm², una fuerza de 20 N en el pistón chico produce en el grande…', o: ['1000 N', '20 N', '0,4 N', '100 N'], e: 'F₂ = F₁·A₂/A₁ = 20·50.' },
      { q: 'El empuje sobre un cuerpo sumergido depende de…', o: ['la densidad del fluido y el volumen sumergido', 'la densidad del cuerpo', 'la profundidad', 'el peso del cuerpo'], e: 'E = ρ_fluido g V_sum.' },
      { q: 'Un cuerpo de densidad 600 kg/m³ flota en agua con una fracción sumergida de…', o: ['60 %', '40 %', '100 %', '6 %'], e: 'ρ_c/ρ_f = 0,6.' },
      { q: 'Una piedra pesa 30 N en el aire y 20 N sumergida en agua. Su volumen es aproximadamente…', o: ['1 L', '2 L', '3 L', '0,1 L'], e: 'E = 10 N → V = 10/(1000·9,8) ≈ 1,02·10⁻³ m³.' },
      { q: 'La prensa hidráulica multiplica…', o: ['la fuerza, no la energía', 'la energía', 'la fuerza y la energía', 'la presión'], e: 'El pistón grande se mueve menos.' }
    ]
  });

  NEW.add({
    id: 'f3', sec: 'fluidos', n: 3,
    title: 'Dinámica de fluidos: continuidad y Bernoulli',
    sub: 'Flujo estacionario, caudal, ecuación de continuidad, teorema de Bernoulli, Torricelli, Venturi y tubo de Pitot.',
    src: 'Teoría de la cátedra «Hidrodinámica» (2024) · TP N.º 14 · Sears-Zemansky, cap. 12.4–12.5',
    body: html`
<h2>Fluido ideal y flujo estacionario</h2>
<p>El modelo de <strong>fluido ideal</strong>: incompresible (densidad constante) y sin viscosidad. En <strong>flujo estacionario</strong>, la velocidad en cada punto no cambia con el tiempo; las partículas siguen <strong>líneas de corriente</strong>.</p>
${MN('Caudal')`Q = \frac{V}{t} = A\,v \qquad [\u{m³/s}]`}

<h2>Ecuación de continuidad</h2>
<p>Lo que entra por un extremo de un tubo sale por el otro (conservación de la masa):</p>
${MN('Continuidad')`A_1 v_1 = A_2 v_2`}
<p>Donde el tubo se angosta, el fluido va más rápido: al tapar parcialmente la manguera con el dedo, el chorro sale más lejos.</p>

<h2>Teorema de Bernoulli</h2>
<p>Aplicando el teorema del trabajo y la energía a una porción de fluido ideal en flujo estacionario, a lo largo de una línea de corriente:</p>
${MN('Bernoulli')`p + \tfrac12\rho v^2 + \rho g h = \text{constante}`}
<p>Es la conservación de la energía por unidad de volumen: presión + energía cinética + energía potencial.</p>
<h3>Aplicaciones</h3>
<ul>
  <li><strong>Teorema de Torricelli</strong>: un tanque abierto con un orificio a una profundidad h: ${m`v = \sqrt{2gh}`}, como si el agua cayera libremente.</li>
  <li><strong>Tubo de Venturi</strong>: en el estrechamiento la velocidad aumenta y la <strong>presión baja</strong>. Midiendo la diferencia de presión se calcula el caudal.</li>
  <li><strong>Tubo de Pitot</strong>: mide la velocidad de un fluido (o de un avión) con ${m`v = \sqrt{2\Delta p/\rho}`}.</li>
  <li><strong>Sustentación</strong>: el aire más rápido sobre el ala tiene menor presión.</li>
</ul>
${lab('venturi')}
${lab('torricelli')}
`,
    quiz: [
      { q: 'Un caño pasa de 4 cm² a 1 cm² de sección. Si el agua iba a 2 m/s, en la parte angosta va a…', o: ['8 m/s', '0,5 m/s', '2 m/s', '4 m/s'], e: 'A₁v₁ = A₂v₂.' },
      { q: 'En el estrechamiento de un tubo de Venturi (horizontal), la presión…', o: ['disminuye', 'aumenta', 'no cambia', 'se anula siempre'], e: 'Más velocidad, menos presión (Bernoulli).' },
      { q: 'Por un orificio a 5 m bajo la superficie libre, el agua sale a…', o: ['9,9 m/s', '5 m/s', '98 m/s', '49 m/s'], e: 'Torricelli: √(2·9,8·5).' },
      { q: 'La ecuación de Bernoulli expresa la conservación de…', o: ['la energía', 'la masa', 'la cantidad de movimiento', 'el caudal'], e: 'Por unidad de volumen.' },
      { q: 'El caudal se mide en…', o: ['m³/s', 'm/s', 'kg/m³', 'Pa'], e: 'Volumen por tiempo.' }
    ]
  });

  NEW.add({
    id: 'f4', sec: 'fluidos', n: 4,
    title: 'Fluidos reales: viscosidad y régimen turbulento',
    sub: 'Viscosidad, ley de Poiseuille, número de Reynolds, flujo laminar y turbulento, y la ley de Stokes.',
    src: 'Teoría de la cátedra «Hidrodinámica» (2024) · TP N.º 14 · Sears-Zemansky, cap. 12.6',
    body: html`
<h2>Viscosidad</h2>
<p>En un fluido real, las capas que se mueven a distinta velocidad se frenan entre sí: es la <strong>viscosidad</strong>, una fricción interna. El coeficiente de viscosidad η se mide en Pa·s (agua a 20 °C: ${m`10^{-3} \u{Pa·s}`}; miel: unos 10 Pa·s).</p>
<p>Por la viscosidad, en un caño la velocidad es máxima en el centro y nula junto a las paredes (perfil parabólico), y hace falta una diferencia de presión para mantener el flujo aun en un caño horizontal de sección constante.</p>

<h2>Ley de Poiseuille</h2>
${MN('Poiseuille (flujo laminar en un caño)')`Q = \frac{\pi R^4\,\Delta p}{8\,\eta\,L}`}
<p>El caudal depende de la <strong>cuarta potencia del radio</strong>: si una arteria se reduce a la mitad de su radio, para mantener el caudal el corazón tiene que generar 16 veces más diferencia de presión.</p>

<h2>Número de Reynolds</h2>
${MN('Número de Reynolds')`Re = \frac{\rho\,v\,D}{\eta}`}
<ul>
  <li>Re &lt; 2000: flujo <strong>laminar</strong>, ordenado en capas.</li>
  <li>Re &gt; 3000 (aprox.): flujo <strong>turbulento</strong>, con remolinos; Bernoulli y Poiseuille dejan de valer.</li>
</ul>

<h2>Ley de Stokes</h2>
<p>Una esfera que se mueve lentamente en un fluido viscoso sufre una fuerza ${m`F = 6\pi\eta r v`}. Cae hasta una <strong>velocidad límite</strong> cuando peso = empuje + rozamiento viscoso: así se mide η con una bolita en un tubo con aceite.</p>
`,
    quiz: [
      { q: 'Si se duplica el radio de un caño (Poiseuille, mismo Δp), el caudal…', o: ['se multiplica por 16', 'se duplica', 'se cuadruplica', 'no cambia'], e: 'Q ∝ R⁴.' },
      { q: 'Un número de Reynolds de 50 000 indica flujo…', o: ['turbulento', 'laminar', 'ideal', 'estático'], e: 'Muy por encima de 2000.' },
      { q: 'En un fluido viscoso que circula por un caño, la velocidad es máxima…', o: ['en el centro', 'junto a las paredes', 'igual en toda la sección', 'en la entrada'], e: 'Perfil parabólico.' },
      { q: 'La viscosidad se mide en…', o: ['Pa·s', 'Pa', 'N/m', 'm²/s solamente'], e: 'Unidad SI del coeficiente de viscosidad dinámica.' }
    ]
  });
})();
