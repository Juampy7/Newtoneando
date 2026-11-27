(function () {
  const { html, m, M, MN, lab } = NEW;

  NEW.add({
    id: 'e1', sec: 'energia', n: 1,
    title: 'Trabajo y energía cinética',
    sub: 'Trabajo de una fuerza constante y variable, signo del trabajo, energía cinética y el teorema del trabajo y la energía.',
    src: 'Teoría de la cátedra «Trabajo, Energía y Potencia» (2026) · TP N.º 6 · Sears-Zemansky, cap. 6',
    body: html`
<h2>Trabajo de una fuerza</h2>
<p>Una fuerza hace <strong>trabajo</strong> cuando su punto de aplicación se desplaza y la fuerza tiene una componente a lo largo del desplazamiento. Para una fuerza constante y un desplazamiento recto:</p>
${MN('Trabajo')`W = \vec{F}\cdot\Delta\vec{r} = F\,\Delta r\cos\theta`}
<p>Se mide en joules: ${m`1 \u{J} = 1 \u{N·m}`}. Es un <strong>escalar</strong>, y puede ser positivo, negativo o nulo:</p>
<ul>
  <li><strong>θ &lt; 90°</strong>: W &gt; 0, la fuerza «ayuda» al movimiento (motor).</li>
  <li><strong>θ = 90°</strong>: W = 0. La normal sobre un piso, la tensión de un péndulo, la fuerza centrípeta en un MCU: no hacen trabajo.</li>
  <li><strong>θ &gt; 90°</strong>: W &lt; 0, la fuerza se opone (rozamiento, freno). El rozamiento dinámico hace ${m`W = -\mu_d N\,d`}.</li>
</ul>
<p>El <strong>trabajo neto</strong> es la suma de los trabajos de todas las fuerzas, que es igual al trabajo de la resultante.</p>
<h3>Fuerza variable</h3>
<p>Si la fuerza cambia a lo largo del camino, el trabajo es la integral, que se interpreta como el <strong>área bajo la curva</strong> F(x):</p>
${M`W = \int_{x_1}^{x_2} F_x\,dx`}
<p>El caso típico es el resorte, con ${m`F = -kx`}: el trabajo que hace el resorte al pasar de ${m`x_1`} a ${m`x_2`} es ${m`W = \tfrac12 k x_1^2 - \tfrac12 k x_2^2`} (el área de un triángulo).</p>

<h2>Energía cinética</h2>
${MN('Energía cinética')`E_c = \tfrac12 m v^2`}
<p>Es la energía asociada al movimiento. Es un escalar siempre positivo y no depende de la dirección de la velocidad.</p>

<h2>Teorema del trabajo y la energía</h2>
${MN('Teorema del trabajo y la energía')`W_{neto} = \Delta E_c = \tfrac12 m v_f^2 - \tfrac12 m v_i^2`}
<p>Sale de la segunda ley: si la fuerza neta es constante, ${m`v_f^2 = v_i^2 + 2a\,d`}; multiplicando por m/2 queda ${m`\tfrac12 mv_f^2 - \tfrac12 mv_i^2 = ma\,d = F_{neta}\,d`}. Vale también para fuerzas variables y trayectorias curvas.</p>
<div class="note"><strong>Cuándo conviene</strong>: cuando el problema relaciona velocidades con <em>distancias</em> (no con tiempos). «¿Con qué velocidad llega después de recorrer…?», «¿qué distancia recorre hasta frenar?». Evita calcular aceleraciones.</div>
<h3>Ejemplo del segundo parcial (26/11/2024)</h3>
<p>Un bloque de 5,0 kg parte del reposo en A, sobre un plano de 50° con ${m`\mu_d = 0{,}10`}, y desliza 2,0 m hasta B:</p>
${M`W_P + W_f = \tfrac12 m v_B^2 \;\Rightarrow\; mg\sen50°\,d - \mu_d\,mg\cos50°\,d = \tfrac12 m v_B^2`}
${M`v_B = \sqrt{2 g d(\sen50° - 0{,}10\cos50°)} = \sqrt{2 \cdot 9{,}8 \cdot 2{,}0 \cdot 0{,}702} = 5{,}2 \u{m/s}`}
${lab('trabajo')}
`,
    quiz: [
      { q: 'Una persona sostiene una valija de 20 kg mientras camina 10 m en horizontal a velocidad constante. El trabajo de la fuerza que hace sobre la valija es…', o: ['cero', '1960 J', '200 J', '−1960 J'], e: 'La fuerza es vertical y el desplazamiento horizontal: cos 90° = 0.' },
      { q: 'El trabajo del rozamiento dinámico sobre un bloque que desliza es…', o: ['negativo', 'positivo', 'cero', 'depende del sentido'], e: 'Siempre se opone al desplazamiento relativo: θ = 180°.' },
      { q: 'Si se duplica la velocidad de un auto, su energía cinética…', o: ['se cuadruplica', 'se duplica', 'no cambia', 'aumenta un 50 %'], e: 'Eₖ = ½mv².' },
      { q: 'Un trabajo neto de 100 J actúa sobre un cuerpo de 2 kg inicialmente en reposo. Su rapidez final es…', o: ['10 m/s', '50 m/s', '100 m/s', '7,1 m/s'], e: '100 = ½·2·v² → v = 10 m/s.' },
      { q: 'En un MCU, el trabajo de la fuerza centrípeta en una vuelta es…', o: ['cero', '2πRF', 'mv²', 'F·R'], e: 'Es siempre perpendicular a la velocidad.' },
      { q: 'El trabajo de una fuerza variable F(x) es…', o: ['el área bajo la curva F(x)', 'la pendiente de F(x)', 'F máxima por la distancia', 'siempre cero'], e: 'W = ∫F dx.' }
    ]
  });

  NEW.add({
    id: 'e2', sec: 'energia', n: 2,
    title: 'Energía potencial y conservación de la energía',
    sub: 'Fuerzas conservativas, energía potencial gravitatoria y elástica, energía mecánica y su conservación.',
    src: 'Teoría de la cátedra «Trabajo, Energía y Potencia» (2026) · TP N.º 6 · Sears-Zemansky, cap. 7.1–7.3',
    body: html`
<h2>Fuerzas conservativas</h2>
<p>Una fuerza es <strong>conservativa</strong> si el trabajo que hace entre dos puntos <strong>no depende del camino</strong>, solo del punto inicial y del final. Equivalente: su trabajo en un camino cerrado es cero. El peso y la fuerza elástica son conservativas; el rozamiento no (cuanto más largo el camino, más trabajo negativo).</p>
<p>Para cada fuerza conservativa se define una <strong>energía potencial</strong> tal que:</p>
${M`W_{cons} = -\Delta E_p`}

<h2>Las dos energías potenciales del curso</h2>
${MN('Gravitatoria (cerca de la Tierra)')`E_{pg} = m\,g\,h`}
<p>h es la altura respecto de un nivel de referencia que <strong>se elige libremente</strong>: lo que importa son las diferencias.</p>
${MN('Elástica')`E_{pe} = \tfrac12 k\,x^2`}
<p>x es la deformación del resorte (estiramiento o compresión) respecto de su longitud natural.</p>

<h2>Energía mecánica y su conservación</h2>
${MN('Energía mecánica')`E_M = E_c + E_{pg} + E_{pe}`}
<p>Si sobre el cuerpo solo hacen trabajo fuerzas conservativas (o hay otras que no hacen trabajo, como la normal), la energía mecánica <strong>se conserva</strong>:</p>
${MN('Conservación')`E_{c,A} + E_{p,A} = E_{c,B} + E_{p,B}`}
<h3>Ejemplos inmediatos</h3>
<ul>
  <li><strong>Caída desde h</strong>: ${m`mgh = \tfrac12 mv^2 \Rightarrow v = \sqrt{2gh}`}, sin importar la forma del tobogán.</li>
  <li><strong>Resorte que lanza un bloque</strong>: ${m`\tfrac12 kx^2 = \tfrac12 mv^2`}.</li>
  <li><strong>Péndulo</strong>: la rapidez en el punto más bajo es ${m`\sqrt{2gL(1 - \cos\theta_0)}`}.</li>
  <li><strong>Loop</strong>: para dar la vuelta, la velocidad arriba debe ser al menos ${m`\sqrt{gR}`}; por energía, hay que soltar desde ${m`h \ge 2{,}5R`}.</li>
</ul>
<p>En la montaña rusa, la suma de las barras de energía queda constante mientras no haya rozamiento:</p>
${lab('montana3d')}
`,
    quiz: [
      { q: 'Se suelta un objeto desde 20 m. Sin aire, llega al suelo con…', o: ['19,8 m/s', '20 m/s', '392 m/s', '14 m/s'], e: 'v = √(2·9,8·20) = √392 ≈ 19,8 m/s.' },
      { q: 'Una fuerza es conservativa si…', o: ['su trabajo no depende del camino', 'siempre hace trabajo positivo', 'es constante', 'es perpendicular al movimiento'], e: 'Equivale a que el trabajo en un camino cerrado sea nulo.' },
      { q: 'Un resorte de k = 200 N/m comprimido 0,1 m almacena…', o: ['1 J', '20 J', '10 J', '2 J'], e: '½·200·0,01 = 1 J.' },
      { q: 'Dos bolitas bajan desde la misma altura por toboganes distintos sin rozamiento. Llegan abajo con…', o: ['la misma rapidez', 'más rapidez la del tobogán más empinado', 'más rapidez la del más largo', 'la misma velocidad y en el mismo tiempo'], e: 'La rapidez solo depende de la altura bajada; el tiempo sí depende del camino.' },
      { q: 'El nivel de referencia de la energía potencial gravitatoria…', o: ['se elige libremente', 'tiene que ser el suelo', 'tiene que ser el punto más bajo', 'tiene que ser el centro de la Tierra'], e: 'Solo importan las diferencias de energía potencial.' },
      { q: 'En un péndulo sin rozamiento, la energía cinética es máxima…', o: ['en el punto más bajo', 'en los extremos', 'a mitad de camino', 'es constante'], e: 'Ahí la energía potencial es mínima.' }
    ]
  });

  NEW.add({
    id: 'e3', sec: 'energia', n: 3,
    title: 'Fuerzas no conservativas y potencia',
    sub: 'Teorema general: el trabajo de las fuerzas no conservativas cambia la energía mecánica. Potencia media e instantánea y rendimiento.',
    src: 'Teoría de la cátedra «Trabajo, Energía y Potencia» (2026) · TP N.º 6 · Sears-Zemansky, cap. 6.4 y 7.3',
    body: html`
<h2>Cuando hay rozamiento o fuerzas aplicadas</h2>
<p>Si además del peso y los resortes actúan fuerzas no conservativas (rozamiento, una fuerza aplicada por una persona o un motor), su trabajo es exactamente lo que cambia la energía mecánica:</p>
${MN('Teorema general')`W_{nc} = \Delta E_M = (E_{c,B} + E_{p,B}) - (E_{c,A} + E_{p,A})`}
<p>El rozamiento hace ${m`W_{nc} < 0`}: la energía mecánica disminuye y se transforma en energía interna (calor). Una fuerza motora hace ${m`W_{nc} > 0`}.</p>
<h3>Método</h3>
<ol>
  <li>Elegir los puntos A y B (inicial y final) y un nivel de referencia de alturas.</li>
  <li>Escribir la energía mecánica en A y en B (cinética, gravitatoria y elástica, si hay resorte).</li>
  <li>Calcular el trabajo de cada fuerza no conservativa (con signo).</li>
  <li>Igualar y despejar.</li>
</ol>
<h3>Ejemplo: el bloque frenado por una fuerza</h3>
<p>Siguiendo el problema del parcial de la lección anterior: desde B, con 5,2 m/s, una fuerza F paralela al plano y hacia arriba lo detiene en 3,0 m (llega a C). Con nivel de referencia en C:</p>
${M`-F\,d - \mu_d mg\cos50°\,d = 0 - \left(\tfrac12 m v_B^2 + mg\,d\sen50°\right)`}
${M`3F + 9{,}45 = 68{,}8 + 112{,}6 \;\Rightarrow\; F \approx 57 \u{N}`}

<h2>Potencia</h2>
<p>La <strong>potencia</strong> mide la rapidez con que se hace trabajo (o se transfiere energía):</p>
${MN('Potencia media')`P_m = \frac{W}{\Delta t}`}
${MN('Potencia instantánea')`P = \frac{dW}{dt} = \vec{F}\cdot\vec{v}`}
<p>Se mide en watts (${m`1 \u{W} = 1 \u{J/s}`}); también en HP (${m`1 \u{HP} = 746 \u{W}`}) y CV (${m`735 \u{W}`}). El kilowatt-hora es una unidad de <strong>energía</strong>: ${m`1 \u{kW·h} = 3{,}6 \cdot 10^6 \u{J}`}.</p>
<p>Un auto a velocidad constante con resistencia total R necesita ${m`P = R\,v`}. Un ascensor que sube con velocidad constante: ${m`P = mg\,v`}.</p>
<h3>Rendimiento</h3>
${M`\eta = \frac{P_{útil}}{P_{consumida}} < 1`}
${lab('resorte')}
`,
    quiz: [
      { q: 'Un bloque desliza por un plano con rozamiento. Su energía mecánica…', o: ['disminuye', 'se conserva', 'aumenta', 'se anula'], e: 'El rozamiento hace trabajo negativo: W_nc = ΔE_M < 0.' },
      { q: 'Un motor sube 100 kg a 10 m en 20 s a velocidad constante. Su potencia útil es…', o: ['490 W', '9800 W', '200 W', '50 W'], e: 'P = mgh/t = 9800/20.' },
      { q: 'El kW·h es una unidad de…', o: ['energía', 'potencia', 'fuerza', 'tiempo'], e: 'Potencia por tiempo: 3,6 millones de joules.' },
      { q: 'La potencia instantánea de una fuerza es…', o: ['F · v', 'F · d', 'F / v', 'W · t'], e: 'P = dW/dt = F · dr/dt.' },
      { q: 'Un auto mantiene 25 m/s contra una resistencia de 600 N. La potencia necesaria es…', o: ['15 kW', '24 W', '600 W', '1,5 kW'], e: 'P = R v = 600 · 25.' }
    ]
  });
})();
