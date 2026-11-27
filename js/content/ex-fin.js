/* Finales. */
(function () {
  const { html, m, M, pasos } = NEW;

  NEW.examen({
    id: 'fin-2017-09-04', parc: 'fin', tipo: 'final', orden: 1, fecha: '2017-09-04', short: 'Final 04/09/2017',
    title: 'Examen final · 04/09/2017', sub: 'Tres preguntas de teoría (definiciones y deducciones) y dos problemas: encuentro en una pista y un tanque presurizado.',
    temas: ['Teoría', 'Trabajo y energía', 'Giróscopo', 'Movimiento circular', 'Bernoulli'],
    nota: 'El final combina definiciones, deducciones de la teoría y problemas: conviene repasar las deducciones de las lecciones, no solo las fórmulas.',
    problemas: [
      { titulo: 'Definiciones', pts: 'teoría',
        enun: html`<p>Defina conceptualmente: A) fuerza; B) impulso y cantidad de movimiento; C) fluido y características de los fluidos ideales.</p>`,
        sol: html`<p><b>A) Fuerza</b>: interacción entre dos cuerpos capaz de cambiar el estado de movimiento de uno de ellos (o de deformarlo). Es un vector; por la segunda ley, ${m`\sum\vec{F} = d\vec{p}/dt`}. Siempre aparece de a pares (tercera ley).</p>
<p><b>B) Cantidad de movimiento</b>: ${m`\vec{p} = m\vec{v}`}, vector con la dirección de la velocidad. <b>Impulso</b>: efecto acumulado de una fuerza en el tiempo, ${m`\vec{J} = \int\vec{F}\,dt`}; el impulso neto es igual al cambio de cantidad de movimiento (${m`\vec{J} = \Delta\vec{p}`}).</p>
<p><b>C) Fluido</b>: sustancia que no resiste esfuerzos de corte en reposo y por eso fluye (líquidos y gases). <b>Fluido ideal</b>: incompresible (densidad constante), no viscoso (sin rozamiento interno), en flujo estacionario (la velocidad en cada punto no cambia con el tiempo) e irrotacional.</p>
<p>Ver: <a href="#/leccion/d1">Leyes de Newton</a>, <a href="#/leccion/s2">Impulso</a>, <a href="#/leccion/f3">Continuidad y Bernoulli</a>.</p>` },
      { titulo: 'Teorema general del trabajo y la energía', pts: 'teoría',
        enun: html`<p>Deduzca la ecuación del teorema general del trabajo y la energía.</p>`,
        sol: pasos([
          ['Teorema del trabajo y la energía cinética', html`<p>De ${m`\sum F = m\,dv/dt`} y ${m`dx = v\,dt`}: ${m`\sum F\,dx = m v\,dv`}. Integrando entre A y B:</p>${M`W_{neto} = \tfrac12 m v_B^2 - \tfrac12 m v_A^2 = \Delta E_c`}`],
          ['Se separan las fuerzas conservativas y las no conservativas', html`${M`W_{neto} = W_c + W_{nc}`}<p>Para las conservativas se define la energía potencial: ${m`W_c = -\Delta E_p`} (peso: ${m`mgh`}; resorte: ${m`\tfrac12 kx^2`}).</p>`],
          ['Reemplazando', html`${M`-\Delta E_p + W_{nc} = \Delta E_c \;\Rightarrow\; W_{nc} = \Delta E_c + \Delta E_p = \Delta E_M`}<p>El trabajo de las fuerzas no conservativas es igual al cambio de energía mecánica. Si ${m`W_{nc} = 0`}, la energía mecánica se conserva.</p>`]
        ]) },
      { titulo: 'Precesión del giróscopo', pts: 'teoría', lab: 'giroscopo3d',
        enun: html`<p>Deduzca la ecuación del movimiento de precesión (giróscopo).</p>`,
        sol: pasos([
          ['Momento angular del rotor', html`<p>Un rotor que gira rápido con ω alrededor de su eje horizontal tiene ${m`L = I\omega`} a lo largo del eje. Está apoyado en un extremo, a una distancia r de su CM.</p>`],
          ['El peso produce un momento horizontal', html`${M`\vec{M} = \vec{r}\times m\vec{g} \qquad |\vec{M}| = m g r`}<p>Es perpendicular a ${m`\vec{L}`} y horizontal.</p>`],
          ['El momento cambia la dirección de L, no su módulo', html`${M`d\vec{L} = \vec{M}\,dt \qquad |d\vec{L}| = L\,d\phi`}<p>En un dt el eje gira un ángulo ${m`d\phi = M\,dt/L`} en el plano horizontal.</p>`],
          ['Velocidad angular de precesión', html`${M`\Omega = \frac{d\phi}{dt} = \frac{M}{L} = \frac{m g r}{I\,\omega}`}<p>Cuanto más rápido gira el rotor, más lenta es la precesión.</p>`]
        ]) },
      { titulo: 'Susy y Connie', lab: 'circular',
        enun: html`<p>Susy y Connie corren en una pista de atletismo de 400 m. Susy tarda 12 min en dar una vuelta y Connie 20 min. Salen del mismo lugar. Calcular: A) el tiempo de encuentro; B) cuántas vueltas completas da cada una en ese tiempo; C) el valor de la velocidad media y de la rapidez.</p>`,
        resp: html`<p>A) 30 min (corriendo en el mismo sentido). B) Susy 2,5 vueltas (2 completas), Connie 1,5 (1 completa). C) Rapidez: Susy 0,56 m/s y Connie 0,33 m/s. Velocidad media en esos 30 min: el desplazamiento es media vuelta, que en una pista circular es el diámetro (127 m) → 0,071 m/s para las dos.</p>`,
        sol: pasos([
          ['Se encuentran cuando Susy le saca una vuelta', html`${M`\frac{t}{12} - \frac{t}{20} = 1 \;\Rightarrow\; t\left(\frac{5 - 3}{60}\right) = 1 \;\Rightarrow\; t = 30 \u{min}`}<p>Si corrieran en sentidos opuestos: ${m`\frac{t}{12} + \frac{t}{20} = 1 \Rightarrow t = 7{,}5 \u{min}`}.</p>`],
          ['Vueltas', html`<p>Susy: 30/12 = 2,5 vueltas. Connie: 30/20 = 1,5 vueltas. Están en el mismo punto: media vuelta del lugar de salida.</p>`],
          ['Rapidez y velocidad media', html`${M`v_S = \frac{400}{720} = 0{,}56 \u{m/s} \qquad v_C = \frac{400}{1200} = 0{,}33 \u{m/s}`}<p>Tomando la pista como circular, media vuelta separa puntos diametralmente opuestos: ${m`d = 400/\pi = 127 \u{m}`}, y ${m`v_m = 127/1800 = 0{,}071 \u{m/s}`}. La diferencia entre rapidez y velocidad media es justamente lo que se evalúa.</p>`]
        ]) },
      { titulo: 'Tanque con aire a presión', lab: 'venturi',
        enun: html`<p>Un tanque cerrado contiene un líquido de 0,8 g/cm³ y aire encerrado arriba. Descarga por una manguera cuyo extremo B está 1 m por encima del nivel del líquido. Para que el líquido salga a 10 m/s, calcular la presión manométrica del aire.</p>`,
        resp: html`<p>${m`p_{man} = 47{,}8 \u{kPa}`}</p>`,
        sol: pasos([
          ['Bernoulli entre la superficie del líquido (1) y la salida B', html`${M`p_1 + \tfrac12\rho v_1^2 + \rho g h_1 = p_B + \tfrac12\rho v_B^2 + \rho g h_B`}<p>Superficie del tanque grande: ${m`v_1 \approx 0`}. En B la presión es la atmosférica. Nivel de referencia en la superficie: ${m`h_B = 1 \u{m}`}.</p>`],
          ['Despejar la presión manométrica', html`${M`p_1 - p_{atm} = \tfrac12\rho v_B^2 + \rho g h_B = \tfrac12 \cdot 800 \cdot 100 + 800 \cdot 9{,}8 \cdot 1 = 40\,000 + 7840`}${M`p_{man} = 47{,}8 \u{kPa}`}`]
        ]) }
    ],
    tips: html`<ul><li>Las deducciones que más se toman: teorema del trabajo y la energía, conservación de p, ecuación del MAS, período del péndulo físico, precesión, continuidad y Bernoulli, principio de la hidrostática.</li><li>Practicá escribirlas de memoria con cada paso justificado: el formulario no alcanza.</li></ul>`
  });
})();
