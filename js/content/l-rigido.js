(function () {
  const { html, m, M, MN, lab } = NEW;

  NEW.add({
    id: 'r1', sec: 'rigido', n: 1,
    title: 'Rotación y momento de inercia',
    sub: 'Cinemática del rígido que gira alrededor de un eje fijo, energía cinética de rotación, momento de inercia y teorema de Steiner.',
    src: 'Teoría de la cátedra «Rotación de cuerpos rígidos» · TP N.º 9 · Sears-Zemansky, cap. 9',
    body: html`
<h2>El cuerpo rígido</h2>
<p>Un <strong>cuerpo rígido</strong> es un modelo en el que las distancias entre sus puntos no cambian. Cuando gira alrededor de un eje fijo, todos sus puntos tienen la <strong>misma</strong> ω y la misma α, pero distinta velocidad lineal: ${m`v = \omega r`}, con r la distancia al eje. Valen las ecuaciones del MCU y del MCUV de la unidad 1.</p>

<h2>Energía cinética de rotación</h2>
<p>Sumando la energía cinética de cada partícula:</p>
${M`E_c = \sum \tfrac12 m_i v_i^2 = \tfrac12\left(\sum m_i r_i^2\right)\omega^2`}
${MN('Momento de inercia')`I = \sum m_i r_i^2 = \int r^2\,dm \qquad [\u{kg·m²}]`}
${MN('Energía cinética de rotación')`E_c = \tfrac12 I\,\omega^2`}
<p>El <strong>momento de inercia</strong> es la «masa» de la rotación: mide cuánto cuesta cambiar la velocidad angular. Depende de la masa, de <strong>cómo está distribuida</strong> y del <strong>eje</strong>. La masa lejos del eje cuenta mucho más (va al cuadrado).</p>

<h2>Momentos de inercia de cuerpos homogéneos</h2>
<table>
  <thead><tr><th>Cuerpo</th><th>Eje</th><th>I</th></tr></thead>
  <tbody>
    <tr><td>Aro o cilindro hueco delgado</td><td>por el centro, perpendicular al plano</td><td>${m`MR^2`}</td></tr>
    <tr><td>Disco o cilindro macizo</td><td>por el centro (eje del cilindro)</td><td>${m`\tfrac12 MR^2`}</td></tr>
    <tr><td>Esfera maciza</td><td>por un diámetro</td><td>${m`\tfrac25 MR^2`}</td></tr>
    <tr><td>Esfera hueca delgada</td><td>por un diámetro</td><td>${m`\tfrac23 MR^2`}</td></tr>
    <tr><td>Varilla delgada de largo L</td><td>por el centro, perpendicular</td><td>${m`\tfrac{1}{12} ML^2`}</td></tr>
    <tr><td>Varilla delgada de largo L</td><td>por un extremo, perpendicular</td><td>${m`\tfrac13 ML^2`}</td></tr>
    <tr><td>Placa rectangular a × b</td><td>por el centro, perpendicular</td><td>${m`\tfrac{1}{12} M(a^2 + b^2)`}</td></tr>
  </tbody>
</table>

<h2>Teorema de Steiner (ejes paralelos)</h2>
<p>Si se conoce el momento de inercia respecto de un eje que pasa por el CM, respecto de cualquier eje paralelo a distancia d:</p>
${MN('Teorema de Steiner')`I = I_{CM} + M\,d^2`}
<p>Ejemplo: varilla por un extremo: ${m`\tfrac{1}{12}ML^2 + M\left(\tfrac{L}{2}\right)^2 = \tfrac13 ML^2`}. El momento de inercia mínimo es siempre el del eje que pasa por el CM.</p>
${lab('inercia3d')}
`,
    quiz: [
      { q: 'Todos los puntos de un rígido que gira alrededor de un eje fijo tienen la misma…', o: ['velocidad angular', 'velocidad lineal', 'aceleración centrípeta', 'energía cinética'], e: 'v = ωr cambia con la distancia al eje; ω es la misma.' },
      { q: 'Un aro y un disco de igual masa y radio: ¿cuál tiene más momento de inercia respecto de su eje?', o: ['el aro', 'el disco', 'son iguales', 'depende de la velocidad'], e: 'En el aro toda la masa está en r = R: MR² contra ½MR².' },
      { q: 'El momento de inercia de una varilla respecto de un extremo es…', o: ['ML²/3', 'ML²/12', 'ML²', 'ML²/2'], e: 'Steiner: ML²/12 + M(L/2)².' },
      { q: 'Un disco de 2 kg y 0,5 m de radio gira a 10 rad/s. Su energía cinética es…', o: ['12,5 J', '25 J', '50 J', '6,25 J'], e: 'I = ½·2·0,25 = 0,25; E = ½·0,25·100.' },
      { q: 'Según Steiner, el momento de inercia es mínimo cuando el eje…', o: ['pasa por el centro de masa', 'pasa por un extremo', 'es el más alejado', 'es perpendicular a la gravedad'], e: 'I = I_CM + Md² ≥ I_CM.' }
    ]
  });

  NEW.add({
    id: 'r2', sec: 'rigido', n: 2,
    title: 'Dinámica de rotación',
    sub: 'La segunda ley para la rotación, poleas con masa, trabajo y potencia en la rotación.',
    src: 'Teoría de la cátedra «Rotación de cuerpos rígidos» · TP N.º 9 · Sears-Zemansky, cap. 10.1–10.2',
    videos: [{ id: 'Zt7GnPRzVyE', title: 'TP 9 (2021) · ejercicio 1' }, { id: 'hCZ1GTEExq0', title: 'TP 9 (2021) · ejercicio 2' }, { id: '6c9gZ6-5LEo', title: 'TP 9 (2021) · ejercicio 3' }],
    body: html`
<h2>Segunda ley de la rotación</h2>
<p>Para un rígido que gira alrededor de un eje fijo (o de un eje que pasa por su CM), la suma de momentos de las fuerzas externas respecto de ese eje es proporcional a la aceleración angular:</p>
${MN('Segunda ley para la rotación')`\sum M = I\,\alpha`}
<p>Es la analogía exacta de ${m`\sum F = ma`}:</p>
<table>
  <thead><tr><th>Traslación</th><th>Rotación</th></tr></thead>
  <tbody>
    <tr><td>posición x</td><td>ángulo θ</td></tr>
    <tr><td>velocidad v</td><td>velocidad angular ω</td></tr>
    <tr><td>aceleración a</td><td>aceleración angular α</td></tr>
    <tr><td>masa m</td><td>momento de inercia I</td></tr>
    <tr><td>fuerza F</td><td>momento M</td></tr>
    <tr><td>${m`\sum F = ma`}</td><td>${m`\sum M = I\alpha`}</td></tr>
    <tr><td>${m`E_c = \tfrac12 mv^2`}</td><td>${m`E_c = \tfrac12 I\omega^2`}</td></tr>
    <tr><td>${m`W = F\,\Delta x`}</td><td>${m`W = M\,\Delta\theta`}</td></tr>
    <tr><td>${m`P = Fv`}</td><td>${m`P = M\omega`}</td></tr>
    <tr><td>${m`p = mv`}</td><td>${m`L = I\omega`}</td></tr>
  </tbody>
</table>

<h2>Polea con masa</h2>
<p>Un bloque de masa m cuelga de una cuerda enrollada en una polea (disco) de masa M y radio R. La cuerda no desliza: ${m`a = \alpha R`}.</p>
${M`\text{Bloque: } mg - T = ma \qquad \text{Polea: } T R = I\alpha = \tfrac12 MR^2 \frac{a}{R}`}
${M`a = \frac{mg}{m + \tfrac12 M} \qquad T = \tfrac12 M a`}
<p>Si la polea no tuviera masa, a = g (caída libre). Con dos bloques colgando de una polea con masa (Atwood real), las tensiones de los dos lados son <strong>distintas</strong>: la diferencia es lo que hace girar la polea.</p>
${lab('polea3d')}
`,
    quiz: [
      { q: 'La ecuación ΣM = Iα es la análoga rotacional de…', o: ['ΣF = ma', 'p = mv', 'W = Fd', 'E = mgh'], e: 'Momento ↔ fuerza, I ↔ masa, α ↔ a.' },
      { q: 'En una polea con masa que sostiene dos bloques en movimiento, las tensiones a cada lado…', o: ['son distintas', 'son iguales', 'son cero', 'son iguales al peso de cada bloque'], e: 'Su diferencia da el momento que acelera la polea.' },
      { q: 'Un bloque cuelga de una cuerda enrollada en una polea con masa. Comparado con la caída libre, baja…', o: ['con menor aceleración', 'con la misma aceleración', 'con mayor aceleración', 'con velocidad constante'], e: 'Parte de la energía se va en hacer girar la polea.' },
      { q: 'La potencia de un motor que aplica un momento de 50 N·m a 100 rad/s es…', o: ['5000 W', '2 W', '150 W', '500 W'], e: 'P = Mω.' }
    ]
  });

  NEW.add({
    id: 'r3', sec: 'rigido', n: 3,
    title: 'Rototraslación y rodadura',
    sub: 'Movimiento combinado, rodar sin deslizar, energía de rototraslación y la carrera de cuerpos por un plano inclinado.',
    src: 'Teoría de la cátedra «Rotación de cuerpos rígidos» · TP N.º 9 · Sears-Zemansky, cap. 10.3',
    videos: [{ id: 'ulpynmmfFcg', title: 'TP 9 (2021) · ejercicio 7' }, { id: 'K6_UtJ8YGbw', title: 'TP 9 (2021) · ejercicio 8' }, { id: 'p6ob90cTo0E', title: 'TP 9 (2021) · ejercicio 9' }],
    body: html`
<h2>Rototraslación</h2>
<p>El movimiento más general de un rígido en el plano es una traslación de su CM más una rotación alrededor del CM. Se plantean dos ecuaciones:</p>
${M`\sum F_{ext} = M\,a_{CM} \qquad \sum M_{CM} = I_{CM}\,\alpha`}
${MN('Energía de rototraslación')`E_c = \tfrac12 M v_{CM}^2 + \tfrac12 I_{CM}\,\omega^2`}

<h2>Rodar sin deslizar</h2>
<p>Una rueda rueda sin deslizar cuando el punto de contacto con el piso está <strong>instantáneamente en reposo</strong>. Entonces:</p>
${MN('Condición de rodadura')`v_{CM} = \omega R \qquad a_{CM} = \alpha R`}
<p>El punto más alto de la rueda va a ${m`2v_{CM}`}. El rozamiento en el contacto es <strong>estático</strong> y no hace trabajo (el punto no se desplaza): la energía mecánica se conserva.</p>

<h2>Bajar rodando por un plano inclinado</h2>
<p>Con ${m`I_{CM} = \beta MR^2`} (β = 1 aro, ½ disco, ⅖ esfera), por energía desde una altura h:</p>
${M`Mgh = \tfrac12 Mv^2 + \tfrac12 \beta MR^2\frac{v^2}{R^2} \;\Rightarrow\; v = \sqrt{\frac{2gh}{1 + \beta}}`}
${M`a = \frac{g\sen\theta}{1 + \beta}`}
<p>¡No depende ni de la masa ni del radio! Solo de la forma: <strong>gana la esfera maciza</strong>, después el disco y último el aro. Un bloque que desliza sin rozamiento les gana a todos, porque no gasta energía en girar.</p>
${lab('rodadura3d')}
`,
    quiz: [
      { q: 'En una rueda que rueda sin deslizar, el punto en contacto con el piso…', o: ['está instantáneamente en reposo', 'va a v_CM', 'va a 2v_CM', 'va hacia atrás a v_CM'], e: 'Es el centro instantáneo de rotación.' },
      { q: 'Una esfera, un disco y un aro bajan rodando desde la misma altura. Llega primero…', o: ['la esfera maciza', 'el disco', 'el aro', 'llegan juntos'], e: 'Es la de menor β = I/(MR²): gasta menos energía en girar.' },
      { q: 'El rozamiento sobre una rueda que rueda sin deslizar…', o: ['es estático y no hace trabajo', 'es dinámico y hace trabajo negativo', 'es nulo siempre', 'hace trabajo positivo'], e: 'El punto de contacto no se desplaza mientras actúa.' },
      { q: 'En la rodadura, el punto más alto de la rueda tiene velocidad…', o: ['2v_CM', 'v_CM', '0', 'v_CM/2'], e: 'v_CM + ωR = 2v_CM.' },
      { q: 'Un disco rueda a 4 m/s. La fracción de su energía cinética que es de rotación es…', o: ['1/3', '1/2', '2/3', '1/4'], e: 'Rotación: ¼Mv²; total: ¾Mv².' }
    ]
  });

  NEW.add({
    id: 'r4', sec: 'rigido', n: 4,
    title: 'Momento angular y giróscopo',
    sub: 'Momento angular de una partícula y de un rígido, su conservación y la precesión del giróscopo.',
    src: 'Teoría de la cátedra «Rotación de cuerpos rígidos» · TP N.º 9 · Sears-Zemansky, cap. 10.4–10.7',
    videos: [{ id: 'O-c0ufoVSQ0', title: 'TP 9 (2021) · ejercicio 13' }, { id: 'TRQ41PTm2ZM', title: 'TP 9 (2021) · ejercicio 17' }, { id: 'MCi7Sq2gyhQ', title: 'TP 9 (2021) · ejercicio 23' }],
    body: html`
<h2>Momento angular</h2>
${MN('De una partícula')`\vec{L} = \vec{r}\times\vec{p} = \vec{r}\times m\vec{v}`}
${MN('De un rígido respecto de su eje de giro')`L = I\,\omega`}
<p>La forma general de la segunda ley de la rotación es</p>
${M`\sum\vec{M}_{ext} = \frac{d\vec{L}}{dt}`}

<h2>Conservación del momento angular</h2>
<p>Si el momento neto de las fuerzas externas es cero, ${m`\vec{L}`} se conserva:</p>
${MN('Conservación')`I_1\,\omega_1 = I_2\,\omega_2`}
<ul>
  <li><strong>La patinadora</strong>: al cerrar los brazos disminuye I y gira más rápido. Su energía cinética <em>aumenta</em> (la pone ella con los músculos).</li>
  <li><strong>Choques rotacionales</strong>: una bala que se incrusta en una puerta, un disco que cae sobre otro que gira. Se conserva L, no la energía.</li>
  <li><strong>Planetas</strong>: la gravedad apunta al Sol y no hace momento; por eso un planeta va más rápido cuando está más cerca (segunda ley de Kepler).</li>
</ul>
${lab('patinadora3d')}

<h2>Giróscopo</h2>
<p>Un trompo o rueda que gira rápido tiene un L grande a lo largo de su eje. El peso hace un momento ${m`M = mg\,r`} horizontal, que no lo hace caer sino que <strong>cambia la dirección de L</strong>: el eje gira lentamente alrededor de la vertical. Es la <strong>precesión</strong>, con velocidad angular</p>
${MN('Precesión')`\Omega = \frac{M}{L} = \frac{m g r}{I\,\omega}`}
<p>Cuanto más rápido gira el trompo, más lenta es la precesión. Al frenarse, la precesión se acelera y termina cayendo.</p>
${lab('giroscopo3d')}
`,
    quiz: [
      { q: 'Una patinadora que gira cierra los brazos. Su velocidad angular…', o: ['aumenta', 'disminuye', 'no cambia', 'se anula'], e: 'L = Iω se conserva y disminuye I.' },
      { q: 'En el caso anterior, su energía cinética de rotación…', o: ['aumenta', 'se conserva', 'disminuye', 'se anula'], e: 'E = L²/(2I): con L constante e I menor, E crece.' },
      { q: 'El momento angular de un rígido que gira alrededor de su eje es…', o: ['Iω', '½Iω²', 'mvr²', 'Iα'], e: 'L = Iω.' },
      { q: 'Si un trompo gira más rápido, su precesión…', o: ['es más lenta', 'es más rápida', 'no cambia', 'desaparece'], e: 'Ω = mgr/(Iω).' },
      { q: 'El momento angular de un sistema se conserva si…', o: ['el momento neto externo es cero', 'la fuerza neta es cero', 'no hay rozamiento', 'la energía se conserva'], e: 'dL/dt = ΣM_ext.' }
    ]
  });
})();
