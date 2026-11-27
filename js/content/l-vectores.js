(function () {
  const { html, m, M, MN, lab } = NEW;

  NEW.add({
    id: 'v1', sec: 'vectores', n: 1,
    title: 'Magnitudes, unidades y mediciones',
    sub: 'Qué estudia la Física, magnitudes fundamentales y derivadas, el SI, análisis dimensional, notación científica y cifras significativas.',
    src: 'Teoría de la cátedra «Introducción» y apunte «Magnitudes» (2025) · Sears-Zemansky, cap. 1',
    videos: [
      { id: 'wVHYQkN5cLg', title: 'Teoría 1K2 · 8 de abril de 2024' },
      { id: 'AGvzl0e77e8', title: 'Teoría 1R2 · 11 de abril de 2024' },
      { id: 'wQUOXPvns7o', title: 'Teoría 1K2 · 15 de abril de 2024' }
    ],
    body: html`
<h2>La Física y sus modelos</h2>
<p>La Física es una <strong>ciencia fáctica</strong>: parte de lo que se observa y se mide, y lo explica con <strong>modelos</strong> que se ponen a prueba con experimentos. Un modelo es una versión simplificada de la realidad que conserva lo importante para la pregunta que se quiere responder.</p>
<p>El primer modelo de la materia es la <strong>partícula</strong> (punto material): un cuerpo cuyas dimensiones no importan para el movimiento que se estudia. Que un cuerpo pueda tratarse como partícula <em>depende del problema</em>, no del tamaño del cuerpo:</p>
<ul>
  <li>La Tierra girando alrededor del Sol: sí, su radio es despreciable frente al radio de la órbita.</li>
  <li>La Tierra girando sobre su eje: no, lo que interesa es justamente cómo gira cada punto.</li>
  <li>Un tren de Tucumán a Buenos Aires: sí, su largo es mínimo frente a 1200 km.</li>
  <li>Un avión carreteando hasta despegar: depende; para la distancia de carreteo sí, para las fuerzas en el tren de aterrizaje no.</li>
</ul>

<h2>Magnitudes físicas</h2>
<p>Una <strong>magnitud física</strong> es una propiedad que se puede <strong>medir</strong>: comparar con un patrón y expresar como número × unidad. Medir es comparar.</p>
<ul>
  <li><strong>Fundamentales</strong>: se definen por sí mismas, con un patrón. En Mecánica alcanzan tres: longitud, masa y tiempo.</li>
  <li><strong>Derivadas</strong>: se obtienen combinando fundamentales. Velocidad (L/T), fuerza (M·L/T²), presión, energía.</li>
  <li><strong>Escalares</strong>: quedan definidas con un número y una unidad (masa, tiempo, temperatura, energía).</li>
  <li><strong>Vectoriales</strong>: necesitan además dirección y sentido (desplazamiento, velocidad, fuerza). Se ven en la próxima lección.</li>
</ul>

<h2>El Sistema Internacional (SI)</h2>
<table>
  <thead><tr><th>Magnitud fundamental</th><th>Unidad SI</th><th>Símbolo</th><th>Dimensión</th></tr></thead>
  <tbody>
    <tr><td>Longitud</td><td>metro</td><td>m</td><td>L</td></tr>
    <tr><td>Masa</td><td>kilogramo</td><td>kg</td><td>M</td></tr>
    <tr><td>Tiempo</td><td>segundo</td><td>s</td><td>T</td></tr>
    <tr><td>Corriente eléctrica</td><td>ampere</td><td>A</td><td>I</td></tr>
    <tr><td>Temperatura</td><td>kelvin</td><td>K</td><td>Θ</td></tr>
    <tr><td>Cantidad de sustancia</td><td>mol</td><td>mol</td><td>N</td></tr>
    <tr><td>Intensidad luminosa</td><td>candela</td><td>cd</td><td>J</td></tr>
  </tbody>
</table>
<p>Unidades derivadas que se usan todo el año:</p>
<table>
  <thead><tr><th>Magnitud</th><th>Unidad</th><th>En unidades fundamentales</th></tr></thead>
  <tbody>
    <tr><td>Fuerza</td><td>newton (N)</td><td>${m`1 \u{N} = 1 \u{kg·m/s²}`}</td></tr>
    <tr><td>Trabajo, energía</td><td>joule (J)</td><td>${m`1 \u{J} = 1 \u{N·m} = 1 \u{kg·m²/s²}`}</td></tr>
    <tr><td>Potencia</td><td>watt (W)</td><td>${m`1 \u{W} = 1 \u{J/s}`}</td></tr>
    <tr><td>Presión</td><td>pascal (Pa)</td><td>${m`1 \u{Pa} = 1 \u{N/m²}`}</td></tr>
    <tr><td>Frecuencia</td><td>hertz (Hz)</td><td>${m`1 \u{Hz} = 1 \u{s⁻¹}`}</td></tr>
  </tbody>
</table>
<p>El sistema técnico (MKS técnico), que todavía aparece en algunos problemas, usa el <strong>kilogramo fuerza</strong>: ${m`1 \u{kgf} = 9{,}8 \u{N}`}, el peso de 1 kg en la superficie terrestre.</p>

<h3>Prefijos</h3>
<table>
  <thead><tr><th>Prefijo</th><th>Símbolo</th><th>Factor</th><th>Prefijo</th><th>Símbolo</th><th>Factor</th></tr></thead>
  <tbody>
    <tr><td>giga</td><td>G</td><td>${m`10^9`}</td><td>mili</td><td>m</td><td>${m`10^{-3}`}</td></tr>
    <tr><td>mega</td><td>M</td><td>${m`10^6`}</td><td>micro</td><td>μ</td><td>${m`10^{-6}`}</td></tr>
    <tr><td>kilo</td><td>k</td><td>${m`10^3`}</td><td>nano</td><td>n</td><td>${m`10^{-9}`}</td></tr>
    <tr><td>hecto</td><td>h</td><td>${m`10^2`}</td><td>centi</td><td>c</td><td>${m`10^{-2}`}</td></tr>
  </tbody>
</table>

<h2>Conversión de unidades</h2>
<p>Se multiplica por <strong>factores de conversión</strong>, fracciones que valen 1 porque arriba y abajo hay la misma cantidad. La unidad que se quiere eliminar tiene que quedar una vez arriba y otra abajo.</p>
${M`72 \u{km/h} = 72 \frac{\u{km}}{\u{h}} \cdot \frac{1000 \u{m}}{1 \u{km}} \cdot \frac{1 \u{h}}{3600 \u{s}} = 20 \u{m/s}`}
<div class="note"><strong>Atajo</strong>: de km/h a m/s se divide por 3,6; de m/s a km/h se multiplica por 3,6. Con superficies y volúmenes el factor va al cuadrado o al cubo: ${m`1 \u{m²} = 10^4 \u{cm²}`}, ${m`1 \u{m³} = 10^6 \u{cm³} = 1000 \u{L}`}.</div>
${lab('unidades')}

<h2>Análisis dimensional</h2>
<p>Toda ecuación física tiene que ser <strong>dimensionalmente homogénea</strong>: cada término tiene las mismas dimensiones. Sirve para detectar errores y para deducir de qué depende una magnitud.</p>
${M`x = x_0 + v_0 t + \frac{1}{2} a t^2 \quad\Rightarrow\quad [\text{L}] = [\text{L}] + [\text{L/T}][\text{T}] + [\text{L/T}^2][\text{T}^2]`}
<p>Todos los términos son longitudes: la ecuación puede estar bien. Si un término diera L/T, seguro que está mal. El análisis dimensional <em>no</em> detecta errores en constantes numéricas (el ½ podría faltar y no se notaría).</p>

<h2>Notación científica y cifras significativas</h2>
<p>Un número en notación científica se escribe como ${m`a \times 10^n`} con ${m`1 \le |a| < 10`}. La distancia Tierra-Sol es ${m`1{,}496 \times 10^{11} \u{m}`}; la masa de un electrón, ${m`9{,}11 \times 10^{-31} \u{kg}`}.</p>
<p>Toda medición tiene una <strong>incerteza</strong>. Las <strong>cifras significativas</strong> son las que se conocen con certeza más la primera dudosa:</p>
<ul>
  <li>Los ceros a la izquierda no cuentan: 0,0052 tiene 2 cifras significativas.</li>
  <li>Los ceros entre cifras y al final después de la coma sí cuentan: 2,050 tiene 4.</li>
  <li>En una <strong>multiplicación o división</strong>, el resultado lleva tantas cifras significativas como el dato que menos tiene.</li>
  <li>En una <strong>suma o resta</strong>, el resultado lleva tantos decimales como el dato que menos decimales tiene.</li>
</ul>
<p>Por eso los enunciados de la cátedra escriben 8,0 s o 24 m/s: el «,0» dice que el dato tiene dos cifras significativas. Un resultado como 3,141592 m/s² para datos de dos cifras se redondea a 3,1 m/s².</p>

<h2>Orden de magnitud y estimaciones</h2>
<p>El <strong>orden de magnitud</strong> es la potencia de diez más cercana. Sirve para controlar resultados: si la velocidad de un auto da ${m`10^5 \u{m/s}`}, hay un error. Antes de entregar un problema conviene preguntarse si el número tiene sentido.</p>
`,
    quiz: [
      { q: 'Cuál de estas magnitudes es fundamental en el SI?', o: ['La masa', 'La fuerza', 'La velocidad', 'La energía'], e: 'Longitud, masa y tiempo son las fundamentales de la Mecánica; las otras se derivan de ellas.' },
      { q: html`¿A cuántos m/s equivalen ${m`90 \u{km/h}`}?`, o: ['25 m/s', '324 m/s', '15 m/s', '9 m/s'], e: '90 / 3,6 = 25 m/s.' },
      { q: 'El newton expresado en unidades fundamentales es…', o: ['kg·m/s²', 'kg·m/s', 'kg·m²/s²', 'kg/(m·s²)'], e: 'F = m·a: kg por m/s².' },
      { q: '¿Cuántas cifras significativas tiene 0,00340?', o: ['3', '6', '2', '5'], e: 'Los ceros a la izquierda no cuentan; el cero final después de la coma sí: 3, 4 y 0.' },
      { q: 'La Tierra puede tratarse como partícula cuando se estudia…', o: ['su órbita alrededor del Sol', 'su rotación diaria', 'las mareas', 'el movimiento de un punto del ecuador'], e: 'En la órbita su radio es despreciable frente a la distancia al Sol. En la rotación importa cómo se mueve cada punto.' },
      { q: html`Si ${m`x = A t^2`} con x en metros y t en segundos, las unidades de A son…`, o: ['m/s²', 'm/s', 'm·s²', 's²/m'], e: 'Homogeneidad dimensional: [A] = L / T².' },
      { q: html`${m`1 \u{m³}`} equivale a…`, o: ['1000 litros', '100 litros', '10⁶ litros', '1 litro'], e: '1 m³ = 1000 dm³ y 1 dm³ = 1 L.' }
    ]
  });

  NEW.add({
    id: 'v2', sec: 'vectores', n: 2,
    title: 'Vectores',
    sub: 'Módulo, dirección y sentido; componentes y versores; suma, resta, producto escalar y producto vectorial.',
    src: 'Teoría de la cátedra «Vectores» (2025) · TP N.º 0 · Sears-Zemansky, cap. 1.7 a 1.10',
    body: html`
<h2>Qué es un vector</h2>
<p>Una magnitud <strong>vectorial</strong> queda definida por su <strong>módulo</strong> (intensidad, siempre positivo), su <strong>dirección</strong> (la recta sobre la que actúa) y su <strong>sentido</strong> (hacia dónde apunta sobre esa recta). Se representa con una flecha y se escribe ${m`\vec{A}`}; su módulo, ${m`|\vec{A}|`} o simplemente A.</p>
<p>Dos vectores son iguales si tienen el mismo módulo, dirección y sentido, aunque estén en lugares distintos. El vector ${m`-\vec{A}`} tiene el mismo módulo y dirección que ${m`\vec{A}`} y sentido contrario.</p>

<h2>Componentes y versores</h2>
<p>En un sistema cartesiano, cada vector se escribe con sus <strong>componentes</strong> sobre los ejes, multiplicadas por los <strong>versores</strong> ${m`\hat{i}, \hat{j}, \hat{k}`} (vectores de módulo 1 en la dirección de x, y, z):</p>
${M`\vec{A} = A_x \hat{i} + A_y \hat{j} + A_z \hat{k}`}
<p>En el plano, si ${m`\vec{A}`} forma un ángulo θ con el eje x positivo:</p>
${M`A_x = A \cos\theta \qquad A_y = A \sen\theta`}
${M`A = \sqrt{A_x^2 + A_y^2} \qquad \tg\theta = \frac{A_y}{A_x}`}
<div class="note warn"><strong>Cuidado con el cuadrante.</strong> La calculadora devuelve ${m`\arctg`} entre −90° y 90°. Si ${m`A_x < 0`}, hay que sumar 180° al resultado. Dibujar el vector antes de calcular evita el error.</div>
<p>En el espacio, los <strong>cosenos directores</strong> dan la dirección: ${m`\cos\alpha = A_x / A`}, ${m`\cos\beta = A_y / A`}, ${m`\cos\gamma = A_z / A`}, y cumplen ${m`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`}. El <strong>versor</strong> en la dirección de ${m`\vec{A}`} es ${m`\hat{u}_A = \vec{A}/A`}.</p>

<h2>Suma y resta</h2>
<p>Gráficamente se suman con la <strong>regla del paralelogramo</strong> o poniendo uno a continuación del otro (polígono). Analíticamente se suman <strong>componente a componente</strong>:</p>
${M`\vec{A} + \vec{B} = (A_x + B_x)\hat{i} + (A_y + B_y)\hat{j} + (A_z + B_z)\hat{k}`}
<p>Restar es sumar el opuesto: ${m`\vec{A} - \vec{B} = \vec{A} + (-\vec{B})`}. Con dos vectores que forman un ángulo α entre sí, el módulo de la suma sale del <strong>teorema del coseno</strong>:</p>
${M`|\vec{A} + \vec{B}| = \sqrt{A^2 + B^2 + 2AB\cos\alpha}`}

<h2>Producto de un escalar por un vector</h2>
<p>${m`k\vec{A}`} tiene módulo ${m`|k|A`}, la misma dirección y el mismo sentido si k &gt; 0 (contrario si k &lt; 0). Así se pasa, por ejemplo, de la aceleración a la fuerza: ${m`\vec{F} = m\vec{a}`}.</p>

<h2>Producto escalar</h2>
<p>El producto escalar de dos vectores da un <strong>número</strong>:</p>
${MN('Producto escalar')`\vec{A} \cdot \vec{B} = AB\cos\alpha = A_x B_x + A_y B_y + A_z B_z`}
<ul>
  <li>Es conmutativo: ${m`\vec{A} \cdot \vec{B} = \vec{B} \cdot \vec{A}`}.</li>
  <li>Si los vectores son perpendiculares, da 0. Con versores: ${m`\hat{i}\cdot\hat{i} = 1`}, ${m`\hat{i}\cdot\hat{j} = 0`}.</li>
  <li>Sirve para hallar el ángulo entre dos vectores y la <strong>proyección</strong> de uno sobre otro: ${m`A\cos\alpha = \vec{A}\cdot\hat{u}_B`}.</li>
  <li>En Física aparece en el <strong>trabajo</strong>: ${m`W = \vec{F} \cdot \Delta\vec{r}`}.</li>
</ul>

<h2>Producto vectorial</h2>
<p>El producto vectorial da un <strong>vector perpendicular</strong> al plano de los dos:</p>
${MN('Módulo')`|\vec{A} \times \vec{B}| = AB\sen\alpha`}
<p>Su sentido sale de la <strong>regla de la mano derecha</strong>: los dedos van de ${m`\vec{A}`} hacia ${m`\vec{B}`} por el ángulo menor y el pulgar marca ${m`\vec{A} \times \vec{B}`}. En componentes se calcula con un determinante:</p>
${M`\vec{A} \times \vec{B} = (A_y B_z - A_z B_y)\hat{i} - (A_x B_z - A_z B_x)\hat{j} + (A_x B_y - A_y B_x)\hat{k}`}
<ul>
  <li><strong>No</strong> es conmutativo: ${m`\vec{A} \times \vec{B} = -\vec{B} \times \vec{A}`}.</li>
  <li>Si los vectores son paralelos, da cero.</li>
  <li>Con versores: ${m`\hat{i} \times \hat{j} = \hat{k}`}, ${m`\hat{j} \times \hat{k} = \hat{i}`}, ${m`\hat{k} \times \hat{i} = \hat{j}`}.</li>
  <li>Su módulo es el área del paralelogramo que forman los dos vectores.</li>
  <li>En Física aparece en el <strong>momento de una fuerza</strong> ${m`\vec{M} = \vec{r} \times \vec{F}`} y en el <strong>momento angular</strong> ${m`\vec{L} = \vec{r} \times \vec{p}`}.</li>
</ul>
<p>Mové los dos vectores en 3D y mirá la suma, el producto escalar y el producto vectorial. Arrastrá la escena para verla desde otro ángulo:</p>
${lab('vectores3d')}
`,
    quiz: [
      { q: html`Si ${m`\vec{A} = 3\hat{i} + 4\hat{j}`}, su módulo es…`, o: ['5', '7', '1', '25'], e: '√(3² + 4²) = √25 = 5.' },
      { q: html`El producto escalar de dos vectores perpendiculares es…`, o: ['cero', 'el producto de sus módulos', 'un vector perpendicular a ambos', 'uno'], e: 'cos 90° = 0.' },
      { q: html`${m`\hat{j} \times \hat{i}`} es igual a…`, o: [html`${m`-\hat{k}`}`, html`${m`\hat{k}`}`, '0', html`${m`\hat{i}`}`], e: html`${m`\hat{i} \times \hat{j} = \hat{k}`} y el producto vectorial cambia de signo al invertir el orden.` },
      { q: 'El producto vectorial de dos vectores paralelos es…', o: ['el vector nulo', 'el producto de sus módulos', 'un vector paralelo a ambos', 'un escalar'], e: 'sen 0° = 0.' },
      { q: html`Un vector de módulo 10 forma 150° con el eje x. Su componente x es…`, o: ['−8,66', '8,66', '5', '−5'], e: '10·cos 150° = −8,66. El signo dice que apunta hacia las x negativas.' },
      { q: 'El módulo de la suma de dos vectores de 3 y 4 unidades puede valer…', o: ['cualquier valor entre 1 y 7', 'siempre 7', 'siempre 5', 'cualquier valor entre 0 y 12'], e: 'Va de |4 − 3| = 1 (opuestos) a 4 + 3 = 7 (mismo sentido); 5 si son perpendiculares.' },
      { q: 'El módulo del producto vectorial representa…', o: ['el área del paralelogramo formado por los vectores', 'la proyección de un vector sobre el otro', 'el ángulo entre los vectores', 'la suma de los módulos'], e: 'AB sen α es base por altura del paralelogramo.' }
    ]
  });
})();
