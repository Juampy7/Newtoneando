(function () {
  const { html, m, M, MN, lab } = NEW;

  NEW.add({
    id: 'o1', sec: 'oscilaciones', n: 1,
    title: 'Movimiento armónico simple',
    sub: 'Fuerza restauradora, ecuación del MAS, amplitud, fase, período, frecuencia, velocidad y aceleración, y el sistema masa-resorte.',
    src: 'Teoría de la cátedra «Movimiento oscilatorio» y «M.A.S.» (2025) · TP N.º 11 · Sears-Zemansky, cap. 14.1–14.2',
    body: html`
<h2>Oscilaciones y fuerza restauradora</h2>
<p>Un movimiento es <strong>periódico</strong> si se repite a intervalos iguales de tiempo. El caso más importante es el que produce una <strong>fuerza restauradora proporcional al desplazamiento</strong> respecto del equilibrio:</p>
${MN('Ley de Hooke')`F_x = -k\,x`}
<p>Con la segunda ley, ${m`m\ddot{x} = -kx`}: la aceleración es proporcional al desplazamiento y opuesta a él. Esa es la definición del <strong>movimiento armónico simple</strong> (MAS):</p>
${MN('Ecuación del MAS')`\frac{d^2x}{dt^2} = -\omega^2 x \qquad \omega = \sqrt{\frac{k}{m}}`}

<h2>La solución</h2>
${MN('Posición')`x(t) = A\cos(\omega t + \varphi)`}
<ul>
  <li><strong>A</strong>: amplitud, el máximo apartamiento del equilibrio.</li>
  <li><strong>ω</strong>: frecuencia angular (rad/s), fijada por el sistema (k y m), no por cómo se lo larga.</li>
  <li><strong>φ</strong>: fase inicial, depende de las condiciones iniciales.</li>
</ul>
${MN('Período y frecuencia')`T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{m}{k}} \qquad f = \frac{1}{T}`}
<p>El período <strong>no depende de la amplitud</strong> (isocronismo): un resorte oscila igual de rápido con 1 cm que con 10 cm.</p>
<h3>Velocidad y aceleración</h3>
${M`v(t) = -A\omega\sen(\omega t + \varphi) \qquad a(t) = -A\omega^2\cos(\omega t + \varphi) = -\omega^2 x`}
<table>
  <thead><tr><th></th><th>En el equilibrio (x = 0)</th><th>En los extremos (x = ±A)</th></tr></thead>
  <tbody>
    <tr><td>Velocidad</td><td>máxima: ${m`v_{máx} = A\omega`}</td><td>cero</td></tr>
    <tr><td>Aceleración</td><td>cero</td><td>máxima: ${m`a_{máx} = A\omega^2`}</td></tr>
  </tbody>
</table>
${M`v = \pm\,\omega\sqrt{A^2 - x^2}`}
<h3>Condiciones iniciales</h3>
<p>Con la posición ${m`x_0`} y la velocidad ${m`v_0`} en t = 0:</p>
${M`A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}} \qquad \tg\varphi = -\frac{v_0}{\omega\,x_0}`}

<h2>MAS y movimiento circular</h2>
<p>La proyección sobre un diámetro de un punto que gira con MCU (radio A, velocidad angular ω) hace exactamente un MAS. Por eso ω se llama frecuencia «angular».</p>

<h2>Resorte vertical</h2>
<p>Con un peso colgado, el resorte se estira ${m`\Delta l = mg/k`} hasta el nuevo equilibrio. Alrededor de esa posición oscila con el mismo ${m`\omega = \sqrt{k/m}`}: el peso solo corre el centro. Un truco: ${m`T = 2\pi\sqrt{\Delta l/g}`}.</p>
<h3>Resortes combinados</h3>
<p>En <strong>paralelo</strong>, ${m`k = k_1 + k_2`}. En <strong>serie</strong>, ${m`\frac1k = \frac{1}{k_1} + \frac{1}{k_2}`}.</p>
${lab('mas')}
`,
    quiz: [
      { q: 'En un MAS, la aceleración es máxima…', o: ['en los extremos', 'en el equilibrio', 'a mitad de camino', 'es constante'], e: 'a = −ω²x: máxima donde |x| es máximo.' },
      { q: 'Si se cuadruplica la masa colgada de un resorte, el período…', o: ['se duplica', 'se cuadruplica', 'se reduce a la mitad', 'no cambia'], e: 'T = 2π√(m/k).' },
      { q: 'Si se duplica la amplitud de un MAS, el período…', o: ['no cambia', 'se duplica', 'se reduce a la mitad', 'se cuadruplica'], e: 'El período no depende de la amplitud.' },
      { q: 'Una masa de 0,5 kg en un resorte de 200 N/m oscila con ω igual a…', o: ['20 rad/s', '400 rad/s', '10 rad/s', '0,05 rad/s'], e: '√(200/0,5) = √400.' },
      { q: 'La velocidad máxima de un MAS con A = 0,1 m y ω = 10 rad/s es…', o: ['1 m/s', '10 m/s', '0,1 m/s', '100 m/s'], e: 'v_máx = Aω.' },
      { q: 'Dos resortes de 100 N/m en serie equivalen a uno de…', o: ['50 N/m', '200 N/m', '100 N/m', '25 N/m'], e: '1/k = 1/100 + 1/100.' }
    ]
  });

  NEW.add({
    id: 'o2', sec: 'oscilaciones', n: 2,
    title: 'Energía del MAS y oscilaciones amortiguadas',
    sub: 'Intercambio entre energía cinética y potencial, energía total, amortiguamiento y resonancia.',
    src: 'Teoría de la cátedra «Movimiento oscilatorio» (2025) · TP N.º 11 · Sears-Zemansky, cap. 14.3 y 14.7–14.8',
    body: html`
<h2>La energía se conserva</h2>
${MN('Energía del MAS')`E = \tfrac12 m v^2 + \tfrac12 k x^2 = \tfrac12 k A^2 = \tfrac12 m v_{máx}^2`}
<p>En los extremos toda la energía es potencial elástica; en el equilibrio, toda cinética. En el medio se reparte. La energía total es proporcional al <strong>cuadrado de la amplitud</strong>.</p>
<p>En ${m`x = A/\sqrt2`} la energía está repartida en partes iguales. En ${m`x = A/2`}, la potencial es solo la cuarta parte del total.</p>

<h2>Oscilaciones amortiguadas</h2>
<p>Con rozamiento viscoso (${m`F = -b\,v`}) la amplitud decae exponencialmente:</p>
${M`x(t) = A\,e^{-\frac{b}{2m}t}\cos(\omega' t + \varphi) \qquad \omega' = \sqrt{\frac{k}{m} - \frac{b^2}{4m^2}}`}
<ul>
  <li><strong>Subamortiguado</strong> (b chico): oscila con amplitud cada vez menor.</li>
  <li><strong>Crítico</strong> (${m`b = 2\sqrt{km}`}): vuelve al equilibrio lo más rápido posible sin oscilar (amortiguadores de autos).</li>
  <li><strong>Sobreamortiguado</strong>: vuelve lentamente, sin oscilar.</li>
</ul>
<h2>Oscilaciones forzadas y resonancia</h2>
<p>Si una fuerza periódica empuja al sistema con frecuencia ${m`\omega_f`}, la amplitud se hace muy grande cuando ${m`\omega_f`} se acerca a la frecuencia natural: <strong>resonancia</strong>. Así se rompe una copa con la voz y así se diseñan (o se evitan) vibraciones en puentes y máquinas.</p>
${lab('mas')}
`,
    quiz: [
      { q: 'Si se duplica la amplitud de un oscilador, su energía…', o: ['se cuadruplica', 'se duplica', 'no cambia', 'se reduce a la mitad'], e: 'E = ½kA².' },
      { q: 'En el punto de equilibrio de un MAS, la energía es…', o: ['toda cinética', 'toda potencial', 'mitad y mitad', 'cero'], e: 'x = 0: no hay energía elástica.' },
      { q: 'En x = A/2, la fracción de la energía que es cinética es…', o: ['3/4', '1/2', '1/4', '1'], e: 'Potencial = ¼ del total.' },
      { q: 'Un amortiguador de auto trabaja cerca del amortiguamiento…', o: ['crítico', 'nulo', 'subamortiguado leve', 'negativo'], e: 'Vuelve al equilibrio sin rebotar y rápido.' },
      { q: 'La resonancia ocurre cuando…', o: ['la frecuencia de la fuerza externa coincide con la natural', 'no hay rozamiento', 'la amplitud es pequeña', 'la masa es muy grande'], e: 'La energía entra en fase con el movimiento.' }
    ]
  });

  NEW.add({
    id: 'o3', sec: 'oscilaciones', n: 3,
    title: 'Péndulo simple y péndulo físico',
    sub: 'Aproximación de ángulos pequeños, período del péndulo, péndulo físico y péndulo de torsión.',
    src: 'Teoría de la cátedra «Movimiento oscilatorio» (2025) · TP N.º 11 · Sears-Zemansky, cap. 14.5–14.6',
    body: html`
<h2>Péndulo simple</h2>
<p>Una masa puntual colgada de un hilo de largo L. La fuerza restauradora es la componente tangencial del peso: ${m`F = -mg\sen\theta`}. Para <strong>ángulos pequeños</strong> (menos de unos 15°), ${m`\sen\theta \approx \theta`} y la ecuación es la del MAS:</p>
${M`\ddot{\theta} = -\frac{g}{L}\theta`}
${MN('Período del péndulo simple')`T = 2\pi\sqrt{\frac{L}{g}}`}
<ul>
  <li>No depende de la masa ni (para ángulos chicos) de la amplitud.</li>
  <li>Sirve para medir g: con un péndulo de 1 m, ${m`T \approx 2{,}0 \u{s}`}.</li>
  <li>Para ángulos grandes el período es un poco mayor: el péndulo «real» no es exactamente un MAS.</li>
</ul>
${lab('pendulo3d')}

<h2>Péndulo físico</h2>
<p>Un cuerpo rígido que oscila alrededor de un eje que no pasa por su CM, a distancia d de él. El momento del peso es ${m`-mgd\sen\theta`} y ${m`\sum M = I\alpha`} da, para ángulos chicos:</p>
${MN('Período del péndulo físico')`T = 2\pi\sqrt{\frac{I}{m g d}}`}
<p>I es el momento de inercia respecto del eje de giro (usar Steiner). Ejemplo: una varilla colgada de un extremo: ${m`I = \tfrac13 mL^2`}, ${m`d = L/2`}, ${m`T = 2\pi\sqrt{\frac{2L}{3g}}`}. La <strong>longitud equivalente</strong> ${m`L_{eq} = I/(md)`} es la de un péndulo simple con el mismo período.</p>

<h2>Péndulo de torsión</h2>
<p>Un disco colgado de un alambre que se retuerce: el alambre hace un momento ${m`M = -\kappa\theta`} y ${m`T = 2\pi\sqrt{I/\kappa}`}. Así funcionan los relojes mecánicos y la balanza de Cavendish.</p>
`,
    quiz: [
      { q: 'El período de un péndulo simple depende de…', o: ['su longitud y de g', 'su masa', 'su amplitud (para ángulos chicos)', 'su masa y su longitud'], e: 'T = 2π√(L/g).' },
      { q: 'Para que el período de un péndulo se duplique, la longitud debe…', o: ['cuadruplicarse', 'duplicarse', 'reducirse a la mitad', 'no cambiar'], e: 'T ∝ √L.' },
      { q: 'En la Luna (g/6), un péndulo de reloj atrasaría porque su período…', o: ['aumenta √6 veces', 'disminuye', 'no cambia', 'aumenta 6 veces'], e: 'T ∝ 1/√g.' },
      { q: 'En el péndulo físico, I es el momento de inercia respecto…', o: ['del eje de suspensión', 'del CM siempre', 'del punto más bajo', 'de cualquier eje'], e: 'Se usa Steiner para pasar del CM al eje.' },
      { q: 'La aproximación sen θ ≈ θ es razonable para…', o: ['ángulos pequeños', 'cualquier ángulo', 'ángulos cercanos a 90°', 'solo θ = 0'], e: 'Con θ < 15° el error es menor al 1 %.' }
    ]
  });
})();
