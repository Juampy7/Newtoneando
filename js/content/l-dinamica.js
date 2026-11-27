(function () {
  const { html, m, M, MN, lab } = NEW;
  const VID = [
    { id: 'ISP8vMXqkw0', title: 'Teoría 1K2 · 13 de mayo de 2024' },
    { id: 'D3r9qa0Vxa0', title: 'Teoría 1K2 · 20 de mayo de 2024' }
  ];
  // diagrama de cuerpo libre de un bloque en un plano inclinado
  const figPlano = `<figure class="fig"><svg viewBox="0 0 420 230" width="420">
    <polygon points="30,210 390,210 390,40" class="soft"/>
    <path d="M 90 210 A 60 60 0 0 0 86 190" class="ink2"/><text x="96" y="200" class="it">α</text>
    <g transform="translate(250,124) rotate(-25.2)">
      <rect x="-32" y="-46" width="64" height="46" class="fill-acc" opacity=".85"/>
      <line x1="0" y1="-23" x2="0" y2="-110" class="vb" stroke-width="2.6"/><polygon points="0,-118 -6,-104 6,-104" class="fb"/>
      <text x="8" y="-100" class="it">N</text>
      <line x1="0" y1="-23" x2="-78" y2="-23" class="vg" stroke-width="2.6"/><polygon points="-86,-23 -72,-29 -72,-17" class="fg"/>
      <text x="-96" y="-30" class="it">f</text>
    </g>
    <line x1="240" y1="103" x2="240" y2="200" class="vr" stroke-width="2.6"/><polygon points="240,208 234,194 246,194" class="fr"/>
    <text x="248" y="196" class="it">P</text>
    <line x1="240" y1="103" x2="240" y2="103" />
  </svg><figcaption>Fuerzas sobre un bloque que tiende a bajar: peso P, normal N (perpendicular al plano) y rozamiento f (paralelo al plano, opuesto al deslizamiento).</figcaption></figure>`;

  NEW.add({
    id: 'd1', sec: 'dinamica', n: 1,
    title: 'Las leyes de Newton',
    sub: 'Fuerza, masa e inercia; las tres leyes; peso y masa; sistemas inerciales; el diagrama de cuerpo libre.',
    src: 'Teoría de la cátedra «Dinámica» (2025) · TP N.º 4 · Sears-Zemansky, cap. 4',
    videos: VID,
    body: html`
<h2>Fuerza</h2>
<p>Una <strong>fuerza</strong> es una interacción entre dos cuerpos que puede cambiar el estado de movimiento de uno de ellos (o deformarlo). Es un <strong>vector</strong> y se mide en newtons. Hay fuerzas de <strong>contacto</strong> (normal, rozamiento, tensión, empuje de un resorte) y fuerzas <strong>a distancia</strong> (peso, eléctrica, magnética).</p>
<p>Cuando sobre un cuerpo actúan varias fuerzas, su efecto es el de la <strong>resultante</strong>: la suma vectorial ${m`\vec{R} = \sum \vec{F}`}.</p>

<h2>Primera ley: inercia</h2>
<blockquote>Todo cuerpo permanece en reposo o en movimiento rectilíneo uniforme mientras la resultante de las fuerzas que actúan sobre él sea nula.</blockquote>
<p>Un cuerpo no necesita una fuerza para <em>seguir moviéndose</em>; la necesita para <em>cambiar</em> su velocidad. Los sistemas de referencia donde vale esta ley se llaman <strong>inerciales</strong>: los que no aceleran. Un colectivo que frena no es inercial: los pasajeros «se van hacia adelante» sin que nada los empuje.</p>

<h2>Segunda ley: masa y aceleración</h2>
${MN('Segunda ley de Newton')`\sum \vec{F} = m\,\vec{a}`}
<p>La aceleración tiene la dirección y el sentido de la resultante, y es inversamente proporcional a la <strong>masa</strong>, que mide la inercia del cuerpo (su resistencia a cambiar de velocidad). Se usa por componentes:</p>
${M`\sum F_x = m\,a_x \qquad \sum F_y = m\,a_y`}
<p>Definición del newton: la fuerza que le da a 1 kg una aceleración de 1 m/s². ${m`1 \u{N} = 1 \u{kg·m/s²}`}.</p>

<h2>Tercera ley: acción y reacción</h2>
<blockquote>Si A ejerce una fuerza sobre B, B ejerce sobre A una fuerza de igual módulo y dirección, y sentido contrario.</blockquote>
<div class="note warn"><strong>Acción y reacción actúan sobre cuerpos distintos</strong>, por eso nunca se anulan entre sí. El peso de un libro (la Tierra lo atrae) y la normal de la mesa <em>no</em> son par de acción y reacción: actúan sobre el mismo cuerpo. La reacción del peso es la fuerza con que el libro atrae a la Tierra; la reacción de la normal es la fuerza con que el libro aprieta la mesa.</div>

<h2>Peso y masa</h2>
<p>El <strong>peso</strong> es la fuerza con que la Tierra atrae a un cuerpo: ${m`\vec{P} = m\vec{g}`}, vertical hacia abajo. La masa es una propiedad del cuerpo (la misma en la Luna); el peso depende de dónde está. Una persona de 70 kg pesa 686 N en la Tierra y 113 N en la Luna.</p>

<h2>El diagrama de cuerpo libre (DCL)</h2>
<p>Es el paso más importante de cualquier problema de dinámica:</p>
<ol>
  <li><strong>Aislar</strong> el cuerpo: dibujarlo solo, sin lo que lo rodea.</li>
  <li>Dibujar <strong>todas las fuerzas que actúan sobre él</strong>: el peso, y una fuerza por cada cosa que lo toca (normal y rozamiento por cada superficie, tensión por cada cuerda).</li>
  <li>No dibujar fuerzas que el cuerpo hace sobre otros, ni «la fuerza del movimiento», ni la «fuerza centrípeta» como fuerza aparte.</li>
  <li>Elegir ejes: uno en la dirección de la aceleración (si se conoce) simplifica las cuentas.</li>
  <li>Escribir ${m`\sum F = ma`} en cada eje.</li>
</ol>
${figPlano}

<h2>Fuerzas que aparecen siempre</h2>
<table>
  <thead><tr><th>Fuerza</th><th>Dirección</th><th>Cuánto vale</th></tr></thead>
  <tbody>
    <tr><td>Peso P</td><td>vertical, hacia abajo</td><td>${m`mg`}</td></tr>
    <tr><td>Normal N</td><td>perpendicular a la superficie de apoyo, «saliendo» de ella</td><td>lo que haga falta (se despeja de las ecuaciones); no siempre es igual al peso</td></tr>
    <tr><td>Tensión T</td><td>a lo largo de la cuerda, tirando</td><td>se despeja; en una cuerda ideal es la misma en toda la cuerda</td></tr>
    <tr><td>Rozamiento f</td><td>paralelo a la superficie, opuesto al deslizamiento</td><td>estático ${m`\le \mu_e N`}; dinámico ${m`= \mu_d N`}</td></tr>
    <tr><td>Elástica</td><td>a lo largo del resorte, hacia su posición natural</td><td>${m`k\,\Delta x`} (ley de Hooke)</td></tr>
  </tbody>
</table>
<h3>Ascensor</h3>
<p>Una persona de masa m sobre una balanza en un ascensor que acelera hacia arriba con a: ${m`N - mg = ma`}, así que la balanza marca ${m`N = m(g + a)`}, más que su peso. Si baja acelerando, marca ${m`m(g - a)`}; en caída libre marcaría cero («ingravidez aparente»).</p>
`,
    quiz: [
      { q: 'Un cuerpo se mueve con velocidad constante. La resultante de las fuerzas sobre él es…', o: ['nula', 'en el sentido del movimiento', 'opuesta al movimiento', 'igual a su peso'], e: 'Primera ley: sin aceleración, la resultante es cero.' },
      { q: 'El par de acción y reacción del peso de un libro apoyado en una mesa es…', o: ['la fuerza con que el libro atrae a la Tierra', 'la normal de la mesa sobre el libro', 'la fuerza del libro sobre la mesa', 'no tiene reacción'], e: 'El peso es la Tierra tirando del libro; la reacción es el libro tirando de la Tierra.' },
      { q: 'Una fuerza neta de 20 N actúa sobre 4 kg. La aceleración es…', o: ['5 m/s²', '80 m/s²', '0,2 m/s²', '24 m/s²'], e: 'a = F/m.' },
      { q: 'Una persona de 60 kg está en un ascensor que sube acelerando a 2 m/s². La balanza marca…', o: ['708 N', '588 N', '468 N', '120 N'], e: 'N = m(g + a) = 60 · 11,8.' },
      { q: 'La masa de un astronauta en la Luna, comparada con la que tiene en la Tierra, es…', o: ['igual', 'seis veces menor', 'seis veces mayor', 'cero'], e: 'La masa no depende del lugar; el peso sí.' },
      { q: 'En el diagrama de cuerpo libre de un bloque NO se dibuja…', o: ['la fuerza que el bloque hace sobre el piso', 'el peso', 'la normal', 'el rozamiento'], e: 'Solo van las fuerzas que actúan sobre el cuerpo aislado.' },
      { q: 'Un sistema de referencia inercial es uno que…', o: ['no tiene aceleración', 'está en reposo absoluto', 'gira con velocidad constante', 'está fijo a la Tierra siempre'], e: 'Reposo o MRU; uno que gira o frena no es inercial.' }
    ]
  });

  NEW.add({
    id: 'd2', sec: 'dinamica', n: 2,
    title: 'Rozamiento y plano inclinado',
    sub: 'Rozamiento estático y dinámico, coeficientes, ángulo crítico, y el plano inclinado con fuerzas aplicadas.',
    src: 'Teoría de la cátedra «Dinámica» (2025) · TP N.º 4 · Sears-Zemansky, cap. 5.3',
    body: html`
<h2>Rozamiento</h2>
<p>Cuando dos superficies en contacto deslizan (o tienden a deslizar), aparece una fuerza paralela a ellas que se opone al deslizamiento relativo: el <strong>rozamiento</strong>. Se modela con dos coeficientes, que dependen de los materiales y no del área de contacto:</p>
<ul>
  <li><strong>Estático</strong> (no hay deslizamiento): vale <em>lo que haga falta</em> para que el cuerpo no se mueva, hasta un máximo.
    ${M`f_e \le \mu_e N`}</li>
  <li><strong>Dinámico o cinético</strong> (hay deslizamiento): vale siempre lo mismo, opuesto a la velocidad relativa.
    ${M`f_d = \mu_d N`}</li>
</ul>
<p>Normalmente ${m`\mu_d < \mu_e`}: cuesta más arrancar un mueble que mantenerlo en movimiento.</p>
<div class="note warn"><strong>Error clásico:</strong> escribir ${m`f_e = \mu_e N`} cuando el cuerpo está quieto. Eso es solo el valor máximo, el que tiene a punto de deslizar. Si un bloque de 10 kg está quieto en el piso y nadie lo empuja, el rozamiento es cero.</div>

<h2>El plano inclinado</h2>
<p>Se eligen ejes paralelo (x) y perpendicular (y) al plano. El peso se descompone:</p>
${M`P_x = mg\sen\alpha \quad \text{(a lo largo del plano, hacia abajo)} \qquad P_y = mg\cos\alpha \quad \text{(contra el plano)}`}
<p>Como no hay movimiento perpendicular al plano, ${m`N = mg\cos\alpha`} (si no hay otras fuerzas con componente en y).</p>
<h3>Bloque que baja solo</h3>
${M`mg\sen\alpha - \mu_d\,mg\cos\alpha = m a \;\Rightarrow\; a = g\,(\sen\alpha - \mu_d \cos\alpha)`}
<h3>Ángulo crítico</h3>
<p>Un bloque apoyado empieza a deslizar cuando ${m`mg\sen\alpha`} supera al rozamiento estático máximo:</p>
${MN('Ángulo crítico')`\tg\alpha_c = \mu_e`}
<p>Así se mide μₑ en el laboratorio: se inclina el plano hasta que el bloque arranca.</p>
<h3>Bloque que sube</h3>
<p>Si se lanza hacia arriba, el rozamiento apunta <strong>hacia abajo</strong> (se opone a la velocidad) y suma con ${m`P_x`}: ${m`a = -g(\sen\alpha + \mu_d\cos\alpha)`}. Al detenerse, hay que volver a preguntarse si queda quieto (${m`\tg\alpha \le \mu_e`}) o baja.</p>
${lab('plano')}

<h2>Fuerza aplicada con un ángulo</h2>
<p>Si se tira de un bloque con una fuerza F que forma un ángulo β con la horizontal, la componente vertical de F <strong>cambia la normal</strong>: ${m`N = mg - F\sen\beta`} si tira hacia arriba (y el rozamiento disminuye), o ${m`N = mg + F\sen\beta`} si empuja hacia abajo. Por eso es más fácil tirar de un carrito que empujarlo.</p>
`,
    quiz: [
      { q: 'Un bloque de 5 kg está quieto en el piso y nadie lo empuja (μₑ = 0,4). El rozamiento vale…', o: ['0 N', '19,6 N', '49 N', '2 N'], e: 'El estático vale lo necesario para que no se mueva: si nada lo empuja, cero.' },
      { q: 'Un bloque baja por un plano de 30° sin rozamiento. Su aceleración es…', o: ['4,9 m/s²', '9,8 m/s²', '8,5 m/s²', '0'], e: 'a = g sen 30°.' },
      { q: 'Un bloque empieza a deslizar cuando el plano llega a 31°. El coeficiente estático es aproximadamente…', o: ['0,60', '0,52', '0,86', '0,31'], e: 'μₑ = tg 31° ≈ 0,60.' },
      { q: 'En un plano inclinado sin otras fuerzas, la normal vale…', o: ['mg cos α', 'mg', 'mg sen α', 'mg tg α'], e: 'Equilibra la componente del peso perpendicular al plano.' },
      { q: 'Un bloque sube por un plano con rozamiento después de ser lanzado. El rozamiento apunta…', o: ['hacia abajo del plano', 'hacia arriba del plano', 'perpendicular al plano', 'no hay rozamiento'], e: 'Siempre opuesto a la velocidad relativa.' },
      { q: 'Si se tira de un carrito con una cuerda inclinada hacia arriba, la normal del piso…', o: ['es menor que el peso', 'es igual al peso', 'es mayor que el peso', 'es cero'], e: 'La componente vertical de la tensión ayuda a sostenerlo.' }
    ]
  });

  NEW.add({
    id: 'd3', sec: 'dinamica', n: 3,
    title: 'Sistemas de cuerpos vinculados',
    sub: 'Bloques unidos por cuerdas y poleas, contacto entre bloques y la máquina de Atwood.',
    src: 'Teoría de la cátedra «Dinámica» (2025) · TP N.º 4 · Sears-Zemansky, cap. 5.2',
    body: html`
<h2>Cuerdas y poleas ideales</h2>
<ul>
  <li>Una <strong>cuerda ideal</strong> no tiene masa y no se estira: transmite la misma tensión en toda su longitud, y los cuerpos que une tienen la <strong>misma aceleración</strong> (en módulo).</li>
  <li>Una <strong>polea ideal</strong> no tiene masa ni rozamiento: solo cambia la dirección de la cuerda. (Con polea con masa, la tensión es distinta de cada lado: se ve en cuerpo rígido.)</li>
</ul>

<h2>Método</h2>
<ol>
  <li>Hacer un DCL <strong>por cada cuerpo</strong>.</li>
  <li>Elegir para cada cuerpo un eje en el sentido en que se mueve el sistema (todos «hacia el mismo lado» a lo largo de la cuerda). Así la aceleración es la misma a en todos.</li>
  <li>Escribir ${m`\sum F = ma`} para cada cuerpo.</li>
  <li>Resolver el sistema de ecuaciones: sumarlas elimina las tensiones.</li>
  <li>Si da a &lt; 0, el sistema se mueve al revés de lo supuesto (¡y si hay rozamiento, hay que replantear, porque el rozamiento cambia de sentido!).</li>
</ol>

<h2>Bloque sobre una mesa y bloque colgante</h2>
<p>El bloque A (masa ${m`m_A`}) está sobre una mesa con rozamiento ${m`\mu_d`}; B (masa ${m`m_B`}) cuelga de una cuerda que pasa por una polea en el borde.</p>
${M`\text{A:}\quad T - \mu_d m_A g = m_A a \qquad\qquad \text{B:}\quad m_B g - T = m_B a`}
${M`a = \frac{m_B - \mu_d m_A}{m_A + m_B}\,g \qquad T = m_B (g - a)`}
<p>Es el problema 3 del primer parcial del 30/06/2026, con ${m`m_A = 6{,}0 \u{kg}`}, ${m`m_B = 4{,}0 \u{kg}`} y ${m`\mu_d = 0{,}25`}: ${m`a = 2{,}45 \u{m/s²}`} y ${m`T = 29{,}4 \u{N}`}. Notá que la tensión es <strong>menor</strong> que el peso de B (39,2 N): si fueran iguales, B no aceleraría.</p>
${lab('poleas')}

<h2>Máquina de Atwood</h2>
<p>Dos masas cuelgan de los extremos de una cuerda que pasa por una polea fija:</p>
${M`a = \frac{m_2 - m_1}{m_1 + m_2}\,g \qquad T = \frac{2 m_1 m_2}{m_1 + m_2}\,g`}
<p>Con masas parecidas, la aceleración es mucho menor que g: así se la midió históricamente.</p>

<h2>Bloques en contacto</h2>
<p>Si una fuerza F empuja dos bloques apoyados uno contra otro sobre un piso liso, los dos aceleran igual: ${m`a = F/(m_1 + m_2)`}. La fuerza de contacto entre ellos es la que necesita el de adelante para acelerar: ${m`F_{12} = m_2 a`}. Si se empuja desde el otro lado, la fuerza de contacto cambia.</p>
`,
    quiz: [
      { q: 'En una máquina de Atwood con masas de 3 kg y 5 kg, la aceleración es…', o: ['2,45 m/s²', '9,8 m/s²', '4,9 m/s²', '1,96 m/s²'], e: 'a = (5 − 3)·9,8/8 = 2,45 m/s².' },
      { q: 'En un sistema mesa (sin rozamiento) + bloque colgante, la tensión de la cuerda es…', o: ['menor que el peso del colgante', 'igual al peso del colgante', 'mayor que el peso del colgante', 'cero'], e: 'Si fuera igual al peso, el colgante no aceleraría.' },
      { q: 'Al sumar las ecuaciones de todos los cuerpos de una cuerda ideal…', o: ['se eliminan las tensiones', 'se eliminan los pesos', 'se elimina la aceleración', 'no se simplifica nada'], e: 'Cada tensión aparece con signo + en un cuerpo y − en el otro.' },
      { q: 'Una fuerza de 30 N empuja dos bloques de 2 kg y 4 kg en contacto (piso liso), aplicada sobre el de 2 kg. La fuerza entre los bloques es…', o: ['20 N', '10 N', '30 N', '15 N'], e: 'a = 30/6 = 5 m/s²; el de 4 kg necesita 4·5 = 20 N.' },
      { q: 'En una cuerda ideal que pasa por una polea ideal, la tensión…', o: ['es la misma de ambos lados', 'es mayor del lado más pesado', 'es cero', 'depende del radio de la polea'], e: 'Sin masa en la cuerda ni en la polea, no hay nada que la haga cambiar.' }
    ]
  });

  NEW.add({
    id: 'd4', sec: 'dinamica', n: 4,
    title: 'Dinámica del movimiento circular',
    sub: 'La fuerza centrípeta como resultante: curvas planas y peraltadas, péndulo cónico, loop y satélites.',
    src: 'Teoría de la cátedra «Dinámica» (2025) · TP N.º 5 · Sears-Zemansky, cap. 5.4',
    body: html`
<h2>La resultante apunta al centro</h2>
<p>En un movimiento circular uniforme la aceleración es ${m`v^2/R`} hacia el centro. Por la segunda ley, la <strong>resultante</strong> de las fuerzas reales también tiene que apuntar al centro:</p>
${MN('Dinámica circular')`\sum F_{\text{hacia el centro}} = m\frac{v^2}{R} = m\,\omega^2 R`}
<div class="note warn"><strong>La «fuerza centrípeta» no es una fuerza más</strong>: es el nombre de la resultante en la dirección radial. En el DCL se dibujan el peso, la normal, la tensión o el rozamiento, y la suma de sus componentes hacia el centro tiene que dar ${m`mv^2/R`}. Tampoco existe una «fuerza centrífuga» en un sistema inercial.</div>

<h2>Casos típicos</h2>
<h3>Auto en una curva plana</h3>
<p>Lo único que apunta al centro es el rozamiento <strong>estático</strong> entre las ruedas y el piso (las ruedas no patinan hacia los costados): ${m`f_e = mv^2/R \le \mu_e mg`}, así que ${m`v_{máx} = \sqrt{\mu_e g R}`}.</p>
<h3>Curva peraltada</h3>
<p>Con peralte θ, la normal está inclinada y su componente horizontal ayuda. Sin rozamiento, la única velocidad posible es</p>
${M`\tg\theta = \frac{v^2}{gR} \;\Rightarrow\; v = \sqrt{gR\tg\theta}`}
<p>Con rozamiento hay un rango de velocidades: por encima de la máxima el auto se va hacia afuera; por debajo de la mínima, se desliza hacia adentro.</p>
${lab('curva3d')}
<h3>Péndulo cónico</h3>
<p>Una masa atada a un hilo de largo L gira en un círculo horizontal y el hilo forma un ángulo θ con la vertical: ${m`T\cos\theta = mg`} y ${m`T\sen\theta = m\omega^2 L\sen\theta`}, de donde ${m`\omega = \sqrt{g/(L\cos\theta)}`}.</p>
<h3>Movimiento en un plano vertical (loop, balde que gira)</h3>
<p>En el punto más alto, el peso y la normal (o la tensión) apuntan los dos hacia el centro: ${m`N + mg = mv^2/R`}. La velocidad mínima para no despegarse es la que hace N = 0: ${m`v_{mín} = \sqrt{gR}`}. En el punto más bajo, ${m`N - mg = mv^2/R`}: la normal es mayor que el peso (se siente «más pesado»).</p>
<h3>Satélites</h3>
<p>La gravedad es la fuerza centrípeta: ${m`GMm/r^2 = mv^2/r`}, de donde ${m`v = \sqrt{GM/r}`}. No depende de la masa del satélite.</p>
`,
    quiz: [
      { q: 'En una curva plana, la fuerza que mantiene al auto en la curva es…', o: ['el rozamiento estático lateral', 'la fuerza centrífuga', 'la normal', 'el peso'], e: 'Es la única fuerza horizontal hacia el centro.' },
      { q: 'La velocidad máxima en una curva plana de 50 m de radio con μₑ = 0,8 es aproximadamente…', o: ['19,8 m/s', '39,2 m/s', '9,9 m/s', '392 m/s'], e: '√(0,8 · 9,8 · 50) = √392 ≈ 19,8 m/s.' },
      { q: 'En el punto más alto de un loop, a la velocidad mínima…', o: ['la normal es cero y solo el peso da la fuerza centrípeta', 'la normal es igual al peso', 'la velocidad es cero', 'la normal es máxima'], e: 'mg = mv²/R → v = √(gR).' },
      { q: 'En el punto más bajo de un columpio en movimiento, la tensión de las cadenas es…', o: ['mayor que el peso', 'igual al peso', 'menor que el peso', 'cero'], e: 'T − mg = mv²/R > 0.' },
      { q: 'Si se duplica la velocidad de un auto en una curva, la fuerza centrípeta necesaria…', o: ['se cuadruplica', 'se duplica', 'no cambia', 'se reduce a la mitad'], e: 'F = mv²/R.' },
      { q: 'En una curva peraltada sin rozamiento, la componente que da la fuerza centrípeta es…', o: ['la componente horizontal de la normal', 'el peso', 'la componente vertical de la normal', 'la fuerza centrífuga'], e: 'N sen θ = mv²/R y N cos θ = mg.' }
    ]
  });
})();
