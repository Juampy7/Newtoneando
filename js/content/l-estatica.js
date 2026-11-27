(function () {
  const { html, m, M, MN, lab } = NEW;
  const figViga = `<figure class="fig"><svg viewBox="0 0 360 220" width="360">
    <rect x="34" y="20" width="10" height="190" class="soft"/>${[30, 55, 80, 105, 130, 155, 180].map(y => '<line x1="34" y1="' + y + '" x2="24" y2="' + (y + 10) + '" class="hatch"/>').join('')}
    <line x1="44" y1="150" x2="300" y2="150" class="ink" stroke-width="6"/><circle cx="48" cy="150" r="5" class="fill-bg" stroke="currentColor"/>
    <line x1="44" y1="30" x2="300" y2="150" class="ink2" stroke-width="1.6"/><text x="16" y="28">B</text><text x="14" y="160">A</text><text x="304" y="146">C</text>
    <line x1="204" y1="150" x2="204" y2="180" class="ink" stroke-width="1.5"/><rect x="184" y="180" width="40" height="26" class="soft"/><text x="190" y="198">20 N</text>
    <text x="110" y="170">5L</text><text x="244" y="170">3L</text><text x="50" y="96">6L</text></svg>
    <figcaption>Barra AC de peso despreciable articulada en A, sostenida por el cable BC y cargada con 20 N a 5L de A (2.º parcial, 26/11/2024).</figcaption></figure>`;

  NEW.add({
    id: 'es1', sec: 'estatica', n: 1,
    title: 'Equilibrio de la partícula',
    sub: 'Fuerza resultante, condición de equilibrio, nudos con varias cuerdas, el teorema de Lamy y el polígono de fuerzas.',
    src: 'Teoría de la cátedra «Estática» (2026) · TP N.º 10 · Sears-Zemansky, cap. 5.1',
    videos: [
      { id: 'a7kOS2mBXvo', title: 'Práctica TP 3 (2021) · ejercicio 1' },
      { id: 'Vc86cUaUsME', title: 'Práctica TP 3 (2021) · ejercicio 2' },
      { id: 'kiMZH9vaEzI', title: 'TP 3 (2021) · ejercicio 3' }
    ],
    body: html`
<h2>Condición de equilibrio</h2>
<p>Una partícula está en <strong>equilibrio</strong> si su aceleración es nula (en reposo o en MRU). Por la segunda ley, eso ocurre si y solo si la resultante es cero:</p>
${MN('Equilibrio de la partícula')`\sum\vec{F} = 0 \;\Leftrightarrow\; \sum F_x = 0,\quad \sum F_y = 0`}
<p>Son dos ecuaciones escalares en el plano: permiten hallar dos incógnitas (dos tensiones, o una tensión y un ángulo).</p>

<h2>Nudos con cuerdas</h2>
<p>El caso clásico: un cuerpo cuelga de un nudo del que salen dos cuerdas sujetas al techo con ángulos ${m`\alpha`} y ${m`\beta`} respecto de la horizontal. En el nudo:</p>
${M`T_1\cos\alpha = T_2\cos\beta \qquad T_1\sen\alpha + T_2\sen\beta = P`}
<ul>
  <li>Cuanto más horizontal es una cuerda, mayor es su tensión. Una cuerda <strong>perfectamente horizontal</strong> no puede sostener un peso: haría falta tensión infinita.</li>
  <li>Si las cuerdas son simétricas, cada una soporta ${m`P/(2\sen\alpha)`}.</li>
</ul>
${lab('nudo')}

<h2>Teorema de Lamy</h2>
<p>Si tres fuerzas concurrentes están en equilibrio, cada una es proporcional al seno del ángulo formado por las otras dos:</p>
${M`\frac{F_1}{\sen\alpha_1} = \frac{F_2}{\sen\alpha_2} = \frac{F_3}{\sen\alpha_3}`}
<p>Gráficamente: tres fuerzas en equilibrio, puestas una a continuación de la otra, forman un <strong>triángulo cerrado</strong> (polígono de fuerzas).</p>
`,
    quiz: [
      { q: 'Un cuerpo de 100 N cuelga de dos cuerdas simétricas que forman 30° con la horizontal. Cada una soporta…', o: ['100 N', '50 N', '57,7 N', '200 N'], e: '2T sen 30° = 100 → T = 100 N.' },
      { q: 'Una partícula está en equilibrio cuando…', o: ['la resultante es cero', 'está en reposo únicamente', 'no actúa ninguna fuerza', 'la velocidad es máxima'], e: 'Puede moverse con MRU y tener fuerzas que se anulan.' },
      { q: 'Al hacer más horizontales las cuerdas que sostienen un peso, la tensión…', o: ['aumenta', 'disminuye', 'no cambia', 'se anula'], e: 'La componente vertical tiene que seguir siendo P/2 con un seno cada vez menor.' },
      { q: 'Tres fuerzas en equilibrio, dibujadas una a continuación de otra, forman…', o: ['un triángulo cerrado', 'una línea recta', 'un triángulo abierto', 'un paralelogramo'], e: 'La suma vuelve al punto de partida: resultante nula.' }
    ]
  });

  NEW.add({
    id: 'es2', sec: 'estatica', n: 2,
    title: 'Momento de una fuerza y equilibrio del rígido',
    sub: 'Momento (torque), brazo de palanca, cuplas, las dos condiciones de equilibrio, reacciones en articulaciones y apoyos, y escaleras.',
    src: 'Teoría de la cátedra «Estática» (2026) · TP N.º 10 · Sears-Zemansky, cap. 11.1–11.3',
    videos: [
      { id: 'ZySKiN73Mz4', title: 'TP 3 (2021) · ejercicio 5' },
      { id: 'NZRZT5UvHbU', title: 'TP 3 (2021) · ejercicio 6' },
      { id: 'mZXqZf2pTQU', title: 'TP 3 (2021) · ejercicio 10' },
      { id: 'U-8XKm-5evw', title: 'TP 3 (2021) · ejercicio 11' },
      { id: '7FdysZIpZrg', title: 'TP 3 (2021) · ejercicio 16' }
    ],
    body: html`
<h2>Momento de una fuerza</h2>
<p>En un cuerpo extenso importa <em>dónde</em> se aplica la fuerza, porque puede hacerlo girar. El <strong>momento</strong> (o torque) de una fuerza respecto de un punto O mide esa tendencia a girar:</p>
${MN('Momento')`\vec{M}_O = \vec{r}\times\vec{F} \qquad M_O = F\,d = F\,r\sen\theta`}
<p>d es el <strong>brazo de palanca</strong>: la distancia de O a la recta de acción de la fuerza. Si la fuerza pasa por O, su momento es cero. Por convención, en el plano se toma positivo el giro antihorario.</p>
<h3>Cupla</h3>
<p>Dos fuerzas iguales, opuestas y no colineales forman una <strong>cupla</strong>: su resultante es nula pero su momento no, y vale lo mismo respecto de cualquier punto: ${m`M = F\,d`}, con d la distancia entre las rectas de acción. Un volante que se gira con las dos manos.</p>

<h2>Las dos condiciones de equilibrio</h2>
${MN('Traslación')`\sum\vec{F} = 0`}
${MN('Rotación')`\sum\vec{M}_O = 0 \quad \text{respecto de cualquier punto O}`}
<p>En el plano son tres ecuaciones: ${m`\sum F_x = 0`}, ${m`\sum F_y = 0`} y ${m`\sum M_O = 0`}. Tres incógnitas como máximo.</p>
<div class="note"><strong>El truco</strong>: tomar momentos respecto del punto donde hay más incógnitas (una articulación, un apoyo). Sus fuerzas tienen brazo cero y desaparecen de la ecuación.</div>

<h2>Vínculos</h2>
<table>
  <thead><tr><th>Vínculo</th><th>Reacciones</th></tr></thead>
  <tbody>
    <tr><td>Apoyo simple (rodillo, superficie lisa)</td><td>una fuerza perpendicular a la superficie</td></tr>
    <tr><td>Articulación (perno, bisagra)</td><td>una fuerza de dirección desconocida: dos componentes ${m`R_x, R_y`}</td></tr>
    <tr><td>Empotramiento</td><td>dos componentes y un momento</td></tr>
    <tr><td>Cable o cuerda</td><td>tensión a lo largo del cable, tirando</td></tr>
  </tbody>
</table>

<h2>Ejemplo del segundo parcial (26/11/2024)</h2>
${figViga}
<p>La barra mide 8L, el bloque está a 5L de A y el cable va de C (a 8L) hasta B, 6L sobre A. El cable forma con la barra un ángulo con ${m`\tg\theta = 6/8`}, ${m`\sen\theta = 0{,}6`}.</p>
${M`\sum M_A = 0: \quad T\sen\theta \cdot 8L - 20 \cdot 5L = 0 \;\Rightarrow\; T = \frac{100}{4{,}8} = 20{,}8 \u{N}`}
${M`\sum F_y = 0: \quad R_{Ay} + T\sen\theta - 20 = 0 \;\Rightarrow\; R_{Ay} = 20 - 12{,}5 = 7{,}5 \u{N}`}
<p>La componente horizontal del perno equilibra la del cable: ${m`R_{Ax} = T\cos\theta = 16{,}7 \u{N}`}.</p>
${lab('viga')}

<h2>Centro de gravedad y estabilidad</h2>
<p>El peso de un cuerpo extenso actúa en su <strong>centro de gravedad</strong>, que coincide con el CM en un campo g uniforme. Un cuerpo apoyado vuelca cuando la vertical de su CG sale de la base de apoyo. El equilibrio es <strong>estable</strong> si al apartarlo el CG sube (vuelve solo), <strong>inestable</strong> si baja e <strong>indiferente</strong> si no cambia de altura.</p>
`,
    quiz: [
      { q: 'Una llave de 0,25 m se empuja con 40 N perpendicular al mango. El momento es…', o: ['10 N·m', '160 N·m', '40 N·m', '0,16 N·m'], e: 'M = F d = 40 · 0,25.' },
      { q: 'El momento de una fuerza cuya recta de acción pasa por el punto O es…', o: ['cero', 'máximo', 'igual a F', 'negativo'], e: 'Brazo de palanca nulo.' },
      { q: 'Para un cuerpo rígido en equilibrio en el plano se pueden plantear…', o: ['tres ecuaciones', 'dos ecuaciones', 'una ecuación', 'seis ecuaciones'], e: 'ΣFx = 0, ΣFy = 0 y ΣM = 0.' },
      { q: 'Una articulación (perno) ejerce sobre la barra…', o: ['una fuerza de dirección desconocida (dos componentes)', 'solo una fuerza vertical', 'solo un momento', 'nada'], e: 'Por eso se suele tomar momentos respecto de ella.' },
      { q: 'Una cupla de fuerzas tiene…', o: ['resultante nula y momento no nulo', 'resultante no nula y momento nulo', 'resultante y momento nulos', 'solo efecto de traslación'], e: 'Solo hace girar.' },
      { q: 'Un sube y baja está en equilibrio con 30 kg a 2 m del eje. Para equilibrar, un niño de 40 kg se sienta a…', o: ['1,5 m', '2,67 m', '2 m', '1 m'], e: '30·2 = 40·d.' }
    ]
  });
})();
