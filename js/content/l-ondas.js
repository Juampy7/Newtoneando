(function () {
  const { html, m, M, MN, lab } = NEW;

  NEW.add({
    id: 'w1', sec: 'ondas', n: 1,
    title: 'Elasticidad',
    sub: 'Tensión y deformación, ley de Hooke, módulos de Young, de corte y volumétrico, y la curva tensión-deformación.',
    src: 'Programa, unidad 7 · TP N.º 12 · Sears-Zemansky, cap. 11.4–11.5',
    body: html`
<h2>Tensión y deformación</h2>
<p>Un sólido real se deforma cuando se le aplican fuerzas. Para comparar materiales sin depender del tamaño de la pieza se usan magnitudes por unidad de área y por unidad de longitud:</p>
${MN('Tensión (esfuerzo)')`\sigma = \frac{F}{A} \qquad [\u{Pa} = \u{N/m²}]`}
${MN('Deformación unitaria')`\varepsilon = \frac{\Delta L}{L_0} \qquad \text{(adimensional)}`}

<h2>Ley de Hooke y módulos elásticos</h2>
<p>Mientras la deformación es pequeña (zona elástica), tensión y deformación son proporcionales:</p>
${MN('Módulo de Young')`\sigma = Y\,\varepsilon \;\Rightarrow\; \Delta L = \frac{F L_0}{A\,Y}`}
<table>
  <thead><tr><th>Tipo de esfuerzo</th><th>Deformación</th><th>Módulo</th></tr></thead>
  <tbody>
    <tr><td>Tracción o compresión</td><td>${m`\Delta L/L_0`}</td><td>Young Y</td></tr>
    <tr><td>Corte (fuerza tangencial)</td><td>ángulo ${m`\gamma \approx \Delta x/h`}</td><td>corte S (o G): ${m`F/A = S\gamma`}</td></tr>
    <tr><td>Volumétrico (presión)</td><td>${m`\Delta V/V_0`}</td><td>volumétrico B: ${m`\Delta p = -B\,\Delta V/V_0`}</td></tr>
  </tbody>
</table>
<p>Valores típicos de Y: acero ${m`2 \cdot 10^{11} \u{Pa}`}, aluminio ${m`7 \cdot 10^{10}`}, cobre ${m`1{,}1 \cdot 10^{11}`}, hueso ${m`\sim 10^{10}`}.</p>
<h3>El alambre como resorte</h3>
<p>Comparando ${m`F = \frac{AY}{L_0}\Delta L`} con ${m`F = k\,x`}, un alambre se comporta como un resorte de constante ${m`k = AY/L_0`}. Más largo y más fino, más «blando».</p>

<h2>La curva tensión-deformación</h2>
<ul>
  <li><strong>Límite de proporcionalidad</strong>: hasta ahí vale Hooke.</li>
  <li><strong>Límite elástico</strong>: hasta ahí la pieza recupera su forma al descargarla.</li>
  <li><strong>Zona plástica</strong>: queda deformada en forma permanente.</li>
  <li><strong>Tensión de rotura</strong>: el material se rompe. Un material dúctil (cobre) tiene zona plástica grande; uno frágil (vidrio), casi nula.</li>
</ul>
${lab('traccion')}
`,
    quiz: [
      { q: 'La deformación unitaria ΔL/L₀ tiene unidades de…', o: ['ninguna (es adimensional)', 'metros', 'pascales', 'N/m'], e: 'Es un cociente de longitudes.' },
      { q: 'Si se duplica el diámetro de un alambre (misma carga y largo), su estiramiento…', o: ['se reduce a la cuarta parte', 'se reduce a la mitad', 'se duplica', 'no cambia'], e: 'ΔL = FL/(AY) y A crece con el cuadrado del diámetro.' },
      { q: 'El módulo de Young se mide en…', o: ['pascales', 'newtons', 'metros', 'N·m'], e: 'Es tensión dividida una magnitud adimensional.' },
      { q: 'Más allá del límite elástico, al quitar la carga la pieza…', o: ['queda deformada', 'recupera su forma', 'se rompe siempre', 'se encoge'], e: 'Es la zona plástica.' }
    ]
  });

  NEW.add({
    id: 'w2', sec: 'ondas', n: 2,
    title: 'Ondas mecánicas',
    sub: 'Qué es una onda, tipos de ondas, ondas viajeras, ecuación de la onda senoidal, velocidad en una cuerda y energía transmitida.',
    src: 'Programa, unidad 7 · Sears-Zemansky, cap. 15.1–15.5',
    body: html`
<h2>Qué es una onda mecánica</h2>
<p>Una <strong>onda mecánica</strong> es una perturbación que se propaga por un medio elástico transportando <strong>energía y cantidad de movimiento, pero no materia</strong>: cada punto del medio oscila alrededor de su posición y vuelve.</p>
<ul>
  <li><strong>Transversales</strong>: el medio oscila perpendicular a la propagación (cuerda, ola en un estadio).</li>
  <li><strong>Longitudinales</strong>: el medio oscila en la dirección de propagación (sonido, resorte que se comprime).</li>
</ul>

<h2>Onda senoidal viajera</h2>
${MN('Función de onda')`y(x, t) = A\sen(kx - \omega t + \varphi)`}
<table>
  <thead><tr><th>Magnitud</th><th>Significado</th><th>Relación</th></tr></thead>
  <tbody>
    <tr><td>Longitud de onda λ</td><td>distancia entre dos crestas</td><td>${m`k = 2\pi/\lambda`} (número de onda)</td></tr>
    <tr><td>Período T</td><td>tiempo de una oscilación de un punto</td><td>${m`\omega = 2\pi/T = 2\pi f`}</td></tr>
    <tr><td>Velocidad v</td><td>rapidez de la cresta</td><td>${m`v = \lambda f = \omega/k`}</td></tr>
  </tbody>
</table>
<p>El signo dice el sentido: ${m`kx - \omega t`} viaja hacia +x; ${m`kx + \omega t`}, hacia −x. La velocidad <em>de cada punto</em> de la cuerda es otra cosa: ${m`v_y = \partial y/\partial t`}, con máximo ${m`A\omega`}.</p>

<h2>Velocidad en una cuerda</h2>
${MN('Cuerda tensa')`v = \sqrt{\frac{F}{\mu}} \qquad \mu = \frac{m}{L}`}
<p>Depende solo del medio (tensión F y densidad lineal μ), no de la frecuencia. La frecuencia la impone la fuente; λ se ajusta: ${m`\lambda = v/f`}.</p>
<h2>Energía y potencia</h2>
${MN('Potencia media en una cuerda')`P_m = \tfrac12\sqrt{\mu F}\,\omega^2 A^2`}
<p>Proporcional al cuadrado de la amplitud y al cuadrado de la frecuencia.</p>
${lab('onda')}

<h2>Reflexión y transmisión</h2>
<p>Al llegar a un extremo fijo, el pulso se refleja <strong>invertido</strong>; en un extremo libre, derecho. En la unión de dos cuerdas distintas, parte se transmite (sin invertirse) y parte se refleja (invertida si la segunda cuerda es más densa).</p>
`,
    quiz: [
      { q: 'Una onda mecánica transporta…', o: ['energía, pero no materia', 'materia y energía', 'solo materia', 'nada'], e: 'Las partículas oscilan alrededor de su lugar.' },
      { q: 'El sonido en el aire es una onda…', o: ['longitudinal', 'transversal', 'electromagnética', 'estacionaria'], e: 'Las moléculas oscilan en la dirección de propagación.' },
      { q: 'Si se cuadruplica la tensión de una cuerda, la velocidad de las ondas…', o: ['se duplica', 'se cuadruplica', 'no cambia', 'se reduce a la mitad'], e: 'v = √(F/μ).' },
      { q: 'Una onda de 500 Hz viaja a 340 m/s. Su longitud de onda es…', o: ['0,68 m', '1,47 m', '170 000 m', '0,5 m'], e: 'λ = v/f.' },
      { q: 'y = 0,02 sen(4x − 20t) viaja hacia…', o: ['+x a 5 m/s', '−x a 5 m/s', '+x a 80 m/s', '−x a 20 m/s'], e: 'v = ω/k = 20/4, signo menos entre los términos: +x.' },
      { q: 'Un pulso que se refleja en un extremo fijo vuelve…', o: ['invertido', 'derecho', 'con el doble de amplitud', 'no se refleja'], e: 'El extremo fijo hace una fuerza opuesta.' }
    ]
  });

  NEW.add({
    id: 'w3', sec: 'ondas', n: 3,
    title: 'Superposición y ondas estacionarias',
    sub: 'Principio de superposición, interferencia constructiva y destructiva, ondas estacionarias, nodos, vientres y modos normales.',
    src: 'Programa, unidad 7 · Sears-Zemansky, cap. 15.6–15.8',
    body: html`
<h2>Principio de superposición</h2>
<p>Cuando dos ondas se encuentran en un medio lineal, el desplazamiento resultante es la <strong>suma</strong> de los desplazamientos de cada una. Después siguen su camino como si nada.</p>
<ul>
  <li><strong>Interferencia constructiva</strong>: llegan en fase, las amplitudes se suman.</li>
  <li><strong>Interferencia destructiva</strong>: llegan en contrafase, se restan (y si son iguales, se anulan).</li>
</ul>

<h2>Ondas estacionarias</h2>
<p>La superposición de dos ondas iguales que viajan en sentidos opuestos (por ejemplo, una onda y su reflejo) da</p>
${M`y(x, t) = 2A\sen(kx)\cos(\omega t)`}
<p>Cada punto oscila con una amplitud fija ${m`2A\sen(kx)`}: hay puntos que nunca se mueven (<strong>nodos</strong>, separados λ/2) y puntos de máxima oscilación (<strong>vientres</strong> o antinodos).</p>
<h3>Cuerda fija en los dos extremos</h3>
<p>Los extremos tienen que ser nodos, así que en la cuerda entra un número entero de medias longitudes de onda:</p>
${MN('Modos normales')`L = n\frac{\lambda_n}{2} \qquad f_n = n\frac{v}{2L} = \frac{n}{2L}\sqrt{\frac{F}{\mu}} \qquad n = 1, 2, 3\dots`}
<p>${m`f_1`} es la <strong>fundamental</strong>; las demás son sus <strong>armónicos</strong>. Al apretar una cuerda de guitarra se acorta L y sube la frecuencia; al tensarla sube v y también la frecuencia.</p>
${lab('estacionarias')}
`,
    quiz: [
      { q: 'La distancia entre dos nodos consecutivos de una onda estacionaria es…', o: ['λ/2', 'λ', 'λ/4', '2λ'], e: 'sen(kx) = 0 cada π en kx: Δx = λ/2.' },
      { q: 'La frecuencia fundamental de una cuerda de 0,5 m con v = 200 m/s es…', o: ['200 Hz', '400 Hz', '100 Hz', '50 Hz'], e: 'f₁ = v/(2L).' },
      { q: 'El tercer armónico de esa cuerda tiene…', o: ['3 vientres', '3 nodos', '2 vientres', '1 vientre'], e: 'n = número de medias longitudes de onda = número de vientres.' },
      { q: 'Dos ondas iguales en contrafase al superponerse…', o: ['se anulan', 'duplican su amplitud', 'duplican su frecuencia', 'forman una estacionaria siempre'], e: 'Interferencia destructiva total.' }
    ]
  });
})();
