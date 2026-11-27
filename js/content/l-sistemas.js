(function () {
  const { html, m, M, MN, lab } = NEW;

  NEW.add({
    id: 's1', sec: 'sistemas', n: 1,
    title: 'Sistemas de partículas y centro de masa',
    sub: 'Posición, velocidad y aceleración del centro de masa; fuerzas internas y externas; el CM se mueve como una partícula.',
    src: 'Teoría de la cátedra «Sistemas de partículas, centro de masa, impulso y cantidad de movimiento» (2026) · TP N.º 7 · Sears-Zemansky, cap. 8.5',
    body: html`
<h2>Centro de masa</h2>
<p>El <strong>centro de masa</strong> (CM) de un sistema es el punto que se mueve como si toda la masa estuviera concentrada en él y todas las fuerzas externas actuaran sobre él. Su posición es el promedio de las posiciones pesado por las masas:</p>
${MN('Centro de masa')`\vec{r}_{CM} = \frac{\sum m_i \vec{r}_i}{\sum m_i} \qquad x_{CM} = \frac{m_1x_1 + m_2x_2 + \dots}{m_1 + m_2 + \dots}`}
<ul>
  <li>Está más cerca de las masas grandes. Para dos masas, divide la distancia en la razón inversa de las masas.</li>
  <li>En un cuerpo homogéneo y simétrico está en el centro de simetría. Puede quedar fuera del cuerpo (un anillo, una L, un boomerang).</li>
  <li>Para cuerpos compuestos, cada pieza se reemplaza por su masa en su propio CM. Un agujero se trata como una masa negativa.</li>
</ul>
${lab('cm')}

<h2>Movimiento del centro de masa</h2>
${M`\vec{v}_{CM} = \frac{\sum m_i\vec{v}_i}{M} \qquad \vec{a}_{CM} = \frac{\sum m_i\vec{a}_i}{M}`}
<p>Las fuerzas que las partículas se hacen entre sí (<strong>internas</strong>) se cancelan de a pares por la tercera ley. Queda:</p>
${MN('Segunda ley para sistemas')`\sum \vec{F}_{ext} = M\,\vec{a}_{CM}`}
<p>Consecuencias:</p>
<ul>
  <li>Un proyectil que explota en el aire: los fragmentos se dispersan, pero el CM sigue la misma parábola (hasta que algún fragmento toca el suelo).</li>
  <li>Si la fuerza externa neta es cero, el CM se mueve con velocidad constante (o queda quieto). Una persona que camina sobre un bote quieto en agua sin rozamiento hace que el bote se mueva al revés, de modo que el CM no se mueva.</li>
</ul>
`,
    quiz: [
      { q: 'Dos masas de 1 kg y 3 kg están en x = 0 y x = 4 m. El CM está en…', o: ['x = 3 m', 'x = 2 m', 'x = 1 m', 'x = 4 m'], e: '(1·0 + 3·4)/4 = 3 m: más cerca de la masa grande.' },
      { q: 'Una granada que sigue una parábola explota en el aire. Su centro de masa…', o: ['sigue la misma parábola', 'cae verticalmente', 'se detiene', 'sigue en línea recta horizontal'], e: 'Las fuerzas de la explosión son internas: la única externa sigue siendo el peso.' },
      { q: 'Las fuerzas internas de un sistema…', o: ['no cambian el movimiento del CM', 'aceleran el CM', 'siempre son nulas', 'solo actúan en choques'], e: 'Se anulan de a pares (acción y reacción).' },
      { q: 'El centro de masa de un anillo homogéneo está…', o: ['en el centro, fuera del material', 'sobre el anillo', 'en cualquier punto', 'no existe'], e: 'Por simetría está en el centro, donde no hay masa.' },
      { q: 'Una persona camina hacia la proa en un bote quieto (sin rozamiento con el agua). El bote…', o: ['se mueve hacia la popa', 'no se mueve', 'se mueve hacia la proa', 'gira'], e: 'Sin fuerza externa horizontal, el CM del sistema no se mueve.' }
    ]
  });

  NEW.add({
    id: 's2', sec: 'sistemas', n: 2,
    title: 'Impulso y cantidad de movimiento',
    sub: 'Cantidad de movimiento lineal, impulso de una fuerza, teorema del impulso y conservación de la cantidad de movimiento.',
    src: 'Teoría de la cátedra «Sistemas de partículas, centro de masa, impulso y cantidad de movimiento» (2026) · TP N.º 7 · Sears-Zemansky, cap. 8.1–8.3',
    body: html`
<h2>Cantidad de movimiento</h2>
${MN('Cantidad de movimiento lineal')`\vec{p} = m\,\vec{v} \qquad [\u{kg·m/s}]`}
<p>Es un vector con la dirección de la velocidad. Newton escribió su segunda ley en términos de p, que es la forma general:</p>
${M`\sum\vec{F} = \frac{d\vec{p}}{dt}`}

<h2>Impulso</h2>
<p>El <strong>impulso</strong> de una fuerza es su efecto acumulado en el tiempo:</p>
${MN('Impulso')`\vec{J} = \int_{t_1}^{t_2}\vec{F}\,dt = \vec{F}_m\,\Delta t \qquad [\u{N·s}]`}
<p>En un gráfico F(t), es el <strong>área bajo la curva</strong>. Integrando la segunda ley:</p>
${MN('Teorema del impulso')`\vec{J}_{neto} = \Delta\vec{p} = m\vec{v}_f - m\vec{v}_i`}
<p>Por eso las bolsas de aire, los guantes de arquero y doblar las rodillas al caer «amortiguan»: el cambio de p es el mismo, pero si el tiempo de frenado es mayor, la fuerza media es menor.</p>
<div class="note warn"><strong>Es un vector.</strong> Una pelota de 0,5 kg que llega a una pared a 10 m/s y rebota a 10 m/s cambia su p en ${m`0{,}5 \cdot (10 - (-10)) = 10 \u{kg·m/s}`}, no en cero.</div>

<h2>Conservación de la cantidad de movimiento</h2>
<p>Para un sistema, ${m`\sum\vec{F}_{ext} = d\vec{P}/dt`}. Si la fuerza externa neta es cero (o despreciable durante el breve tiempo de una interacción), la cantidad de movimiento total se conserva:</p>
${MN('Conservación')`\vec{P}_{antes} = \vec{P}_{después} \qquad \sum m_i\vec{v}_{i} = \sum m_i\vec{v}_i'`}
<ul>
  <li>Se aplica por componentes; puede conservarse en un eje y no en otro.</li>
  <li><strong>Retroceso</strong>: un arma de masa M dispara una bala m con velocidad v; desde el reposo, ${m`0 = mv + MV`}, así que ${m`V = -mv/M`}.</li>
  <li><strong>Explosiones</strong>: los fragmentos salen con cantidades de movimiento que suman la del cuerpo antes de explotar.</li>
  <li>En choques breves, el peso y el rozamiento son despreciables frente a las fuerzas del choque: se conserva p aunque no se conserve la energía cinética.</li>
</ul>
`,
    quiz: [
      { q: 'Una pelota de 0,2 kg llega a 15 m/s a una pared y rebota a 10 m/s. El impulso que recibió vale…', o: ['5 N·s', '1 N·s', '3 N·s', '0'], e: '0,2·(10 − (−15)) = 5 N·s, apuntando hacia afuera de la pared.' },
      { q: 'La bolsa de aire de un auto reduce la fuerza sobre el pasajero porque…', o: ['aumenta el tiempo del frenado', 'disminuye el cambio de velocidad', 'disminuye la masa', 'aumenta el impulso'], e: 'F_m = Δp/Δt: mismo Δp en más tiempo.' },
      { q: 'Un cañón de 1000 kg dispara un proyectil de 10 kg a 300 m/s. Retrocede a…', o: ['3 m/s', '30 m/s', '0,3 m/s', '300 m/s'], e: '0 = 10·300 + 1000·V.' },
      { q: 'La cantidad de movimiento de un sistema se conserva si…', o: ['la fuerza externa neta es cero', 'no hay fuerzas internas', 'la energía cinética se conserva', 'el choque es elástico'], e: 'dP/dt = ΣF_ext.' },
      { q: 'Las unidades del impulso son…', o: ['N·s', 'N·m', 'J/s', 'kg·m²/s'], e: 'Fuerza por tiempo; equivale a kg·m/s.' }
    ]
  });

  NEW.add({
    id: 's3', sec: 'sistemas', n: 3,
    title: 'Choques',
    sub: 'Choques elásticos, inelásticos y plásticos; coeficiente de restitución; choques en dos dimensiones y el péndulo balístico.',
    src: 'Teoría de la cátedra «Colisiones» (2026) · TP N.º 8 · Sears-Zemansky, cap. 8.3–8.4',
    body: html`
<h2>Qué se conserva en un choque</h2>
<p>Durante un choque las fuerzas entre los cuerpos son enormes y muy breves: las externas son despreciables y <strong>siempre se conserva la cantidad de movimiento</strong>. La energía cinética, en cambio, puede perderse (deformación, calor, sonido).</p>
<table>
  <thead><tr><th>Tipo</th><th>Energía cinética</th><th>Coeficiente de restitución</th></tr></thead>
  <tbody>
    <tr><td>Elástico</td><td>se conserva</td><td>e = 1</td></tr>
    <tr><td>Inelástico</td><td>se pierde una parte</td><td>0 &lt; e &lt; 1</td></tr>
    <tr><td>Plástico (totalmente inelástico)</td><td>se pierde la máxima posible; quedan unidos</td><td>e = 0</td></tr>
  </tbody>
</table>

<h2>Coeficiente de restitución</h2>
<p>En un choque frontal (en una línea), mide con qué velocidad relativa se separan comparada con la que se acercaban:</p>
${MN('Coeficiente de restitución')`e = -\frac{v_2' - v_1'}{v_2 - v_1} = \frac{\text{velocidad de alejamiento}}{\text{velocidad de acercamiento}}`}
<p>Junto con la conservación de p, da un sistema de dos ecuaciones con las dos velocidades finales:</p>
${M`m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2' \qquad v_2' - v_1' = -e\,(v_2 - v_1)`}
<h3>Ejemplo del segundo parcial (26/11/2024)</h3>
<p>B (1,0 kg, 10,0 m/s) choca frontalmente con A (2,0 kg, en reposo), con e = 0,5. Eje positivo en el sentido de B:</p>
${M`1{,}0 \cdot 10 = 1{,}0\,v_B' + 2{,}0\,v_A' \qquad v_A' - v_B' = 0{,}5 \cdot 10 = 5`}
${M`v_A' = 5{,}0 \u{m/s} \qquad v_B' = 0`}
<p>B queda quieto y A sale a 5,0 m/s. El impulso que recibió A es ${m`2{,}0 \cdot 5{,}0 = 10 \u{N·s}`}.</p>
${lab('choques')}

<h2>Casos particulares (elástico)</h2>
<ul>
  <li>Masas iguales y una quieta: <strong>intercambian velocidades</strong> (el péndulo de Newton).</li>
  <li>Una masa muy grande quieta (una pared): la chica rebota con la misma rapidez.</li>
  <li>Plástico: ${m`v' = \frac{m_1v_1 + m_2v_2}{m_1 + m_2}`}, la velocidad del CM.</li>
</ul>

<h2>Péndulo balístico</h2>
<p>Una bala m a velocidad v se incrusta en un bloque M colgado. Se resuelve en <strong>dos etapas</strong>: el choque (conserva p, no energía) y la subida (conserva energía):</p>
${M`m v = (m + M)V \qquad \tfrac12(m + M)V^2 = (m + M)g\,h \;\Rightarrow\; v = \frac{m + M}{m}\sqrt{2gh}`}

<h2>Choques en dos dimensiones</h2>
<p>p se conserva <strong>en cada eje</strong>. En un choque elástico entre masas iguales con una en reposo, las dos salen formando 90° entre sí (como en el billar).</p>
${lab('billar3d')}
`,
    quiz: [
      { q: 'En cualquier choque entre dos cuerpos aislados se conserva…', o: ['la cantidad de movimiento total', 'la energía cinética total', 'la velocidad de cada cuerpo', 'nada'], e: 'La energía cinética solo se conserva en los elásticos.' },
      { q: 'Dos bolas de igual masa chocan elásticamente de frente; una estaba quieta. Después…', o: ['intercambian velocidades', 'quedan juntas', 'rebotan las dos', 'siguen juntas a la mitad'], e: 'La que venía se detiene y la otra sale con su velocidad.' },
      { q: 'Un vagón de 2 t a 6 m/s choca y se engancha con otro de 4 t en reposo. Siguen juntos a…', o: ['2 m/s', '3 m/s', '6 m/s', '4 m/s'], e: '2·6 = 6·v → v = 2 m/s.' },
      { q: 'El coeficiente de restitución de un choque plástico es…', o: ['0', '1', '0,5', 'infinito'], e: 'No se separan: velocidad de alejamiento nula.' },
      { q: 'En el péndulo balístico, la energía cinética se conserva…', o: ['solo en la subida, no en el choque', 'en el choque y en la subida', 'solo en el choque', 'nunca'], e: 'El choque es plástico; después, sin rozamiento, se conserva la energía mecánica.' },
      { q: 'Una pelota que se suelta de 1 m rebota hasta 0,64 m. El coeficiente de restitución con el piso es…', o: ['0,8', '0,64', '0,36', '0,4'], e: 'e = √(h₂/h₁) = √0,64.' }
    ]
  });
})();
