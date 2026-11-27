(function () {
  const { html, m, M, MN, lab } = NEW;

  NEW.add({
    id: 'op1', sec: 'optica', n: 1,
    title: 'Reflexión y refracción',
    sub: 'Naturaleza de la luz, rayos, índice de refracción, leyes de la reflexión y de Snell, reflexión total y dispersión.',
    src: 'Programa, unidad 10 · Sears-Zemansky (tomo 2), cap. 33',
    body: html`
<div class="note">La carpeta de material no incluye teoría de la cátedra sobre óptica: esta unidad sigue el programa y la bibliografía (Sears-Zemansky y Serway).</div>
<h2>La luz y el modelo de rayos</h2>
<p>La luz es una onda electromagnética (y también se comporta como partículas, los fotones). En el vacío viaja a ${m`c = 3{,}00 \cdot 10^8 \u{m/s}`}. La <strong>óptica geométrica</strong> la modela con <strong>rayos</strong>, rectas perpendiculares a los frentes de onda, válido cuando los objetos son mucho más grandes que la longitud de onda.</p>
${MN('Índice de refracción')`n = \frac{c}{v} \ge 1`}
<p>Aire ≈ 1,00; agua 1,33; vidrio 1,5; diamante 2,42. Al pasar de un medio a otro, la frecuencia no cambia; la velocidad y la longitud de onda sí: ${m`\lambda = \lambda_0/n`}.</p>

<h2>Reflexión</h2>
<p>El rayo incidente, el reflejado y la normal están en un mismo plano, y</p>
${MN('Ley de la reflexión')`\theta_r = \theta_i`}
<p>Los ángulos se miden respecto de la <strong>normal</strong> a la superficie, no respecto de la superficie.</p>

<h2>Refracción</h2>
${MN('Ley de Snell')`n_1\sen\theta_1 = n_2\sen\theta_2`}
<p>Al pasar a un medio de mayor índice (más «denso» ópticamente), el rayo se acerca a la normal; al pasar a uno de menor índice, se aleja. Por eso una pileta parece menos profunda: profundidad aparente ${m`\approx h\,n_2/n_1`} (mirando de arriba).</p>

<h2>Reflexión total interna</h2>
<p>Si la luz va de un medio de mayor índice a uno de menor, a partir de un <strong>ángulo crítico</strong> ya no hay refracción: toda la luz se refleja.</p>
${MN('Ángulo crítico')`\sen\theta_c = \frac{n_2}{n_1} \quad (n_1 > n_2)`}
<p>Vidrio-aire: ${m`\theta_c \approx 42°`}. Así funcionan la fibra óptica, los prismas de los binoculares y el brillo del diamante.</p>
<h2>Dispersión</h2>
<p>El índice de refracción depende levemente de la longitud de onda (mayor para el violeta que para el rojo): un prisma separa la luz blanca en colores. El arco iris es dispersión más reflexión en las gotas de lluvia.</p>
${lab('snell')}
`,
    quiz: [
      { q: 'La luz pasa del aire al agua con 30° de incidencia. El ángulo de refracción es aproximadamente…', o: ['22°', '30°', '42°', '60°'], e: 'sen θ₂ = sen 30°/1,33 = 0,376.' },
      { q: 'Al pasar a un medio de mayor índice, el rayo…', o: ['se acerca a la normal', 'se aleja de la normal', 'no se desvía', 'se refleja totalmente'], e: 'n₁ sen θ₁ = n₂ sen θ₂ con n₂ > n₁.' },
      { q: 'La reflexión total interna puede ocurrir cuando la luz va…', o: ['del vidrio al aire', 'del aire al vidrio', 'del aire al agua', 'en el vacío'], e: 'Solo de mayor a menor índice.' },
      { q: 'Al entrar en el agua, la frecuencia de la luz…', o: ['no cambia', 'aumenta', 'disminuye', 'se anula'], e: 'Cambian la velocidad y λ.' },
      { q: 'El índice de refracción de un medio donde la luz va a 2·10⁸ m/s es…', o: ['1,5', '0,67', '2', '3'], e: 'n = c/v.' }
    ]
  });

  NEW.add({
    id: 'op2', sec: 'optica', n: 2,
    title: 'Espejos y lentes',
    sub: 'Imagen real y virtual, espejo plano, espejos esféricos, lentes delgadas, ecuación de los focos, aumento, potencia e instrumentos.',
    src: 'Programa, unidad 10 · Sears-Zemansky (tomo 2), cap. 34',
    body: html`
<h2>Imágenes</h2>
<p>Una <strong>imagen real</strong> se forma donde los rayos efectivamente se cruzan (se puede proyectar en una pantalla). Una <strong>imagen virtual</strong> está donde parecen cruzarse las prolongaciones de los rayos (la del espejo del baño).</p>
<h3>Espejo plano</h3>
<p>Imagen virtual, derecha, del mismo tamaño, a la misma distancia detrás del espejo, e invertida izquierda-derecha.</p>

<h2>Espejos esféricos</h2>
<p>El <strong>foco</strong> está a la mitad del radio de curvatura: ${m`f = R/2`}. Cóncavo: f &gt; 0 (convergente). Convexo: f &lt; 0 (divergente, como los de los autos: «los objetos están más cerca de lo que parecen»).</p>

<h2>Lentes delgadas</h2>
<p>Convergentes (más gruesas en el centro, f &gt; 0) y divergentes (más finas en el centro, f &lt; 0).</p>
${MN('Ecuación de los focos (espejos y lentes)')`\frac{1}{s} + \frac{1}{s'} = \frac{1}{f}`}
${MN('Aumento lateral')`m = -\frac{s'}{s} = \frac{y'}{y}`}
<p>Convención (la de Sears-Zemansky): s &gt; 0 para objetos reales; s' &gt; 0 para imágenes reales (del lado donde sale la luz en una lente, del lado del objeto en un espejo). m &lt; 0 indica imagen invertida.</p>
${MN('Ecuación del fabricante de lentes')`\frac1f = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`}
<p><strong>Potencia</strong> de una lente: ${m`P = 1/f`} en dioptrías (m⁻¹). Una lente de +2 dioptrías tiene f = 50 cm.</p>
<h3>Los casos de la lente convergente</h3>
<table>
  <thead><tr><th>Objeto</th><th>Imagen</th><th>Uso</th></tr></thead>
  <tbody>
    <tr><td>más allá de 2f</td><td>real, invertida, menor</td><td>cámara de fotos, ojo</td></tr>
    <tr><td>en 2f</td><td>real, invertida, igual (en 2f)</td><td></td></tr>
    <tr><td>entre f y 2f</td><td>real, invertida, mayor</td><td>proyector</td></tr>
    <tr><td>en f</td><td>no se forma (rayos paralelos)</td><td>faro</td></tr>
    <tr><td>entre la lente y f</td><td>virtual, derecha, mayor</td><td>lupa</td></tr>
  </tbody>
</table>
${lab('lentes')}

<h2>Instrumentos</h2>
<ul>
  <li><strong>Lupa</strong>: lente convergente con el objeto dentro de f; aumento angular ≈ 25 cm / f.</li>
  <li><strong>Microscopio</strong>: objetivo (f muy chica) que forma una imagen real aumentada, observada con un ocular que actúa como lupa. Aumento total = aumento del objetivo × aumento del ocular.</li>
  <li><strong>Telescopio</strong>: objetivo de f grande y ocular de f chica; aumento angular ${m`-f_{obj}/f_{oc}`}.</li>
  <li><strong>Aberraciones</strong>: esférica (los rayos de los bordes enfocan en otro lugar) y cromática (cada color tiene su propio foco).</li>
</ul>
`,
    quiz: [
      { q: 'Un objeto está a 30 cm de una lente convergente de f = 10 cm. La imagen está a…', o: ['15 cm, real', '20 cm, virtual', '7,5 cm, real', '30 cm, real'], e: '1/s′ = 1/10 − 1/30 = 2/30.' },
      { q: 'En el caso anterior, el aumento es…', o: ['−0,5', '2', '−2', '0,5'], e: 'm = −15/30: invertida y de la mitad.' },
      { q: 'Una lupa forma una imagen…', o: ['virtual, derecha y mayor', 'real, invertida y mayor', 'real, derecha y menor', 'virtual, invertida y menor'], e: 'Objeto entre la lente y el foco.' },
      { q: 'Un espejo convexo siempre da imágenes…', o: ['virtuales, derechas y menores', 'reales e invertidas', 'del mismo tamaño', 'reales y mayores'], e: 'Es divergente.' },
      { q: 'Una lente de −4 dioptrías tiene una distancia focal de…', o: ['−25 cm', '−4 m', '25 cm', '4 cm'], e: 'f = 1/P = −0,25 m.' },
      { q: 'La distancia focal de un espejo cóncavo de radio 40 cm es…', o: ['20 cm', '40 cm', '80 cm', '10 cm'], e: 'f = R/2.' }
    ]
  });
})();
