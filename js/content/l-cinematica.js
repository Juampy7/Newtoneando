(function () {
  const { html, m, M, MN, lab } = NEW;
  const VID = [
    { id: 'TaEoxE_yDkA', title: 'Teoría 1K2 · 22 de abril de 2024' },
    { id: 'ww802i8vPKQ', title: 'Teoría 1K2 · 29 de abril de 2024' },
    { id: '5QPtyIoD2oY', title: 'Teoría 1K2 · 6 de mayo de 2024' },
    { id: 'Q5Ud3GmDTlM', title: 'Teoría 1K2 · 27 de mayo de 2024' },
    { id: 'p-sMBuJO7v0', title: 'Teoría 1K2 · 3 de junio de 2024' },
    { id: '40dWimEpcag', title: 'Teoría 1K2 · 10 de junio de 2024' }
  ];

  NEW.add({
    id: 'c1', sec: 'cinematica', n: 1,
    title: 'Posición, velocidad y aceleración',
    sub: 'Sistema de referencia, trayectoria, desplazamiento, velocidad media e instantánea, aceleración, y cómo leer los gráficos.',
    src: 'Teoría de la cátedra «Cinemática» (2025) · TP N.º 1 · Sears-Zemansky, cap. 2 y 3.1–3.2',
    videos: VID.slice(0, 2),
    body: html`
<h2>Sistema de referencia</h2>
<p>La <strong>cinemática</strong> describe el movimiento sin preguntarse por sus causas. Para decir que algo se mueve hay que decir <em>respecto de qué</em>: un <strong>sistema de referencia</strong> es un cuerpo (o conjunto de cuerpos) que se toma como fijo, con un reloj y un sistema de coordenadas atado a él.</p>
<ul>
  <li>El sistema de referencia es el <strong>cuerpo</strong>; el sistema de coordenadas es <strong>cómo se miden las posiciones</strong> (cartesianas, polares). Sobre el mismo sistema de referencia se pueden usar distintas coordenadas.</li>
  <li>El movimiento es <strong>relativo</strong>: un mismo objeto puede estar en reposo para un pasajero, moverse a 360 m/s para alguien en tierra y a más de 20 000 m/s respecto del Sol. Las tres afirmaciones son verdaderas a la vez.</li>
  <li>Al resolver un problema siempre hay que fijar: <strong>origen</strong>, <strong>sentido positivo</strong> de cada eje y <strong>origen de tiempos</strong> (t = 0).</li>
</ul>

<h2>Posición, trayectoria y desplazamiento</h2>
<p>La <strong>posición</strong> de una partícula es el vector ${m`\vec{r}(t) = x(t)\hat{i} + y(t)\hat{j} + z(t)\hat{k}`} que va del origen hasta ella. La curva que describe en el espacio es la <strong>trayectoria</strong>. Las funciones ${m`x(t), y(t), z(t)`} son las <strong>ecuaciones horarias</strong> (o ecuaciones paramétricas de la trayectoria).</p>
<p>El <strong>desplazamiento</strong> entre dos instantes es la diferencia de posiciones:</p>
${M`\Delta\vec{r} = \vec{r}(t_2) - \vec{r}(t_1)`}
<div class="note"><strong>Desplazamiento no es distancia recorrida.</strong> Si un auto va 10 km hacia el norte y vuelve 4 km, recorrió 14 km pero su desplazamiento es de 6 km hacia el norte. La distancia recorrida es un escalar que siempre suma; el desplazamiento es un vector que solo depende del punto inicial y del final.</div>

<h2>Velocidad</h2>
<p>La <strong>velocidad media</strong> es el desplazamiento dividido el tiempo empleado. Tiene la dirección del desplazamiento:</p>
${MN('Velocidad media')`\vec{v}_m = \frac{\Delta\vec{r}}{\Delta t}`}
<p>La <strong>rapidez media</strong>, en cambio, es la distancia recorrida sobre el tiempo, y es un escalar. En el ejemplo anterior, si el viaje duró 2 h: velocidad media 3 km/h hacia el norte, rapidez media 7 km/h.</p>
<p>La <strong>velocidad instantánea</strong> es el límite de la velocidad media cuando el intervalo tiende a cero, es decir, la <strong>derivada</strong> de la posición:</p>
${MN('Velocidad instantánea')`\vec{v} = \lim_{\Delta t \to 0} \frac{\Delta\vec{r}}{\Delta t} = \frac{d\vec{r}}{dt}`}
<p>Siempre es <strong>tangente a la trayectoria</strong>. Su módulo es la <strong>rapidez</strong> (lo que marca el velocímetro).</p>

<h2>Aceleración</h2>
<p>La aceleración mide cuánto cambia la velocidad por unidad de tiempo, en módulo <em>o en dirección</em>:</p>
${M`\vec{a}_m = \frac{\Delta\vec{v}}{\Delta t} \qquad \vec{a} = \frac{d\vec{v}}{dt} = \frac{d^2\vec{r}}{dt^2}`}
<p>Una partícula que gira con rapidez constante <strong>tiene aceleración</strong>, porque la dirección de su velocidad cambia. Se ve en la lección de movimiento circular.</p>

<h2>Leer los gráficos</h2>
<table>
  <thead><tr><th>Gráfico</th><th>La pendiente da…</th><th>El área bajo la curva da…</th></tr></thead>
  <tbody>
    <tr><td>x(t)</td><td>la velocidad</td><td>(no tiene significado útil)</td></tr>
    <tr><td>v(t)</td><td>la aceleración</td><td>el desplazamiento (área con signo)</td></tr>
    <tr><td>a(t)</td><td>(la sobreaceleración)</td><td>el cambio de velocidad Δv</td></tr>
  </tbody>
</table>
<ul>
  <li>En x(t), una recta es velocidad constante; una parábola, aceleración constante.</li>
  <li>Donde x(t) tiene un máximo o un mínimo, la velocidad es cero (el móvil se da vuelta).</li>
  <li>Si v y a tienen el <strong>mismo signo</strong>, el móvil acelera (su rapidez aumenta); si tienen <strong>signos opuestos</strong>, frena.</li>
</ul>
<p>Probalo con un movimiento en tres tramos. Las áreas sombreadas bajo v(t) son lo que avanza el móvil:</p>
${lab('mruv')}
`,
    quiz: [
      { q: 'Un corredor da una vuelta completa a una pista circular de 400 m en 80 s. Su velocidad media es…', o: ['0 m/s', '5 m/s', '400 m/s', '80 m/s'], e: 'Vuelve al punto de partida: el desplazamiento es nulo. Su rapidez media sí es 5 m/s.' },
      { q: 'La velocidad instantánea es siempre…', o: ['tangente a la trayectoria', 'perpendicular a la trayectoria', 'paralela a la aceleración', 'dirigida hacia el origen'], e: 'Es la derivada de la posición: apunta hacia donde se mueve la partícula en ese instante.' },
      { q: 'En un gráfico v(t), el área bajo la curva representa…', o: ['el desplazamiento', 'la aceleración', 'la posición inicial', 'la rapidez media'], e: 'Δx = ∫v dt.' },
      { q: 'Un móvil tiene v = −4 m/s y a = +2 m/s². Entonces…', o: ['está frenando', 'está acelerando', 'está en reposo', 'se mueve con MRU'], e: 'Signos opuestos: la rapidez disminuye. Dentro de 2 s se detiene y empieza a moverse en sentido positivo.' },
      { q: 'Un auto toma una curva con el velocímetro clavado en 60 km/h. ¿Tiene aceleración?', o: ['Sí, porque cambia la dirección de la velocidad', 'No, porque la rapidez es constante', 'Solo si frena', 'Solo si la curva tiene peralte'], e: 'La aceleración mide cambios del vector velocidad, en módulo o en dirección.' },
      { q: 'La pendiente de la recta tangente al gráfico x(t) en un instante es…', o: ['la velocidad instantánea', 'la velocidad media', 'la aceleración', 'el desplazamiento'], e: 'v = dx/dt.' }
    ]
  });

  NEW.add({
    id: 'c2', sec: 'cinematica', n: 2,
    title: 'Movimiento rectilíneo uniforme (MRU)',
    sub: 'Velocidad constante, ecuación horaria, gráficos y problemas de encuentro.',
    src: 'Teoría de la cátedra «Cinemática» (2025) · TP N.º 1 · Sears-Zemansky, cap. 2.1–2.2',
    body: html`
<h2>Características</h2>
<p>En el MRU la trayectoria es una recta y la <strong>velocidad es constante</strong> en módulo, dirección y sentido. Por lo tanto la aceleración es cero y la velocidad media coincide con la instantánea.</p>
${MN('Ecuación horaria del MRU')`x(t) = x_0 + v\,(t - t_0)`}
<p>Si se elige ${m`t_0 = 0`}, queda ${m`x(t) = x_0 + v t`}. El signo de v dice el sentido: positiva si avanza hacia donde crece x.</p>
<ul>
  <li>Gráfico <strong>x(t)</strong>: una recta de pendiente v y ordenada al origen ${m`x_0`}.</li>
  <li>Gráfico <strong>v(t)</strong>: una recta horizontal. El área (rectángulo) es el desplazamiento ${m`v\,\Delta t`}.</li>
  <li>Gráfico <strong>a(t)</strong>: cero.</li>
</ul>

<h2>Problemas de encuentro</h2>
<p>Dos móviles se encuentran cuando están en la <strong>misma posición en el mismo instante</strong>. El método:</p>
<ol>
  <li>Dibujar la situación: elegir <strong>un solo</strong> origen y sentido positivo para los dos móviles.</li>
  <li>Escribir la ecuación horaria de cada uno, con su signo de velocidad y su instante de partida.</li>
  <li>Igualar ${m`x_A(t) = x_B(t)`} y despejar t. Reemplazar en cualquiera de las dos para hallar la posición.</li>
  <li>Controlar que el tiempo sea posible (positivo y posterior a la salida de los dos).</li>
</ol>
<h3>Ejemplo: dos vehículos enfrentados</h3>
<p>Dos vehículos van uno hacia el otro con rapideces de 20 m/s y 5 m/s; inicialmente están a 5 km. Con origen en el primero y sentido positivo hacia el segundo:</p>
${M`x_A = 20t \qquad x_B = 5000 - 5t`}
${M`20t = 5000 - 5t \;\Rightarrow\; t = \frac{5000}{25} = 200 \u{s} \;\Rightarrow\; x = 20 \cdot 200 = 4000 \u{m}`}
<p>Se cruzan a los 200 s, a 4 km del punto de partida de A. Es el problema 5 del TP 1:</p>
${lab('encuentro', 'tp5')}
<h3>Salida demorada</h3>
<p>Si un móvil sale ${m`\Delta t`} segundos más tarde, su ecuación usa ${m`(t - \Delta t)`} y solo vale para ${m`t \ge \Delta t`}. En el TP 1, problema 6, el móvil de 20 m/s sale 30 s después que el de 5 m/s, desde el mismo punto:</p>
${M`5t = 20(t - 30) \;\Rightarrow\; 15t = 600 \;\Rightarrow\; t = 40 \u{s},\; x = 200 \u{m}`}

<h2>Velocidad relativa en una dimensión</h2>
<p>La velocidad de B vista desde A es ${m`v_{BA} = v_B - v_A`}. En el TP 1, problema 4, un colectivo a 40 km/h pasa a un ciclista a 25 km/h: para el policía en la esquina el colectivo va a 40 km/h, para el ciclista va a 15 km/h. Las dos son correctas; cambia el sistema de referencia.</p>
`,
    quiz: [
      { q: 'En un MRU el gráfico x(t) es…', o: ['una recta inclinada', 'una parábola', 'una recta horizontal', 'una hipérbola'], e: 'x = x₀ + vt es lineal en t; la pendiente es v.' },
      { q: 'Dos autos parten a la vez desde ciudades a 300 km, uno hacia el otro, a 60 y 90 km/h. Se cruzan a las…', o: ['2 h', '3 h', '1,5 h', '5 h'], e: 'Se acercan a 150 km/h: 300 / 150 = 2 h.' },
      { q: 'Un móvil está en x = 40 m en t = 0 y en x = 10 m en t = 5 s, con MRU. Su velocidad es…', o: ['−6 m/s', '6 m/s', '−2 m/s', '10 m/s'], e: '(10 − 40)/5 = −6 m/s: se mueve en sentido negativo.' },
      { q: 'Un camión a 72 km/h es alcanzado por un auto a 90 km/h. La velocidad del auto respecto del camión es…', o: ['5 m/s', '18 m/s', '45 m/s', '162 km/h'], e: '90 − 72 = 18 km/h = 5 m/s.' },
      { q: 'En el gráfico v(t) de un MRU, el área bajo la recta representa…', o: ['el desplazamiento', 'la aceleración', 'la posición inicial', 'nada'], e: 'Es un rectángulo de altura v y base Δt.' }
    ]
  });

  NEW.add({
    id: 'c3', sec: 'cinematica', n: 3,
    title: 'Movimiento rectilíneo uniformemente variado (MRUV)',
    sub: 'Aceleración constante, las tres ecuaciones, gráficos y problemas por tramos.',
    src: 'Teoría de la cátedra «Cinemática» (2025) · TP N.º 2 · Sears-Zemansky, cap. 2.4',
    videos: VID.slice(2, 3),
    body: html`
<h2>Las ecuaciones</h2>
<p>En el MRUV la trayectoria es recta y la <strong>aceleración es constante</strong>. La velocidad cambia lo mismo en cada segundo.</p>
${MN('Velocidad')`v(t) = v_0 + a\,t`}
${MN('Posición')`x(t) = x_0 + v_0\,t + \tfrac{1}{2}a\,t^2`}
${MN('Sin el tiempo')`v^2 = v_0^2 + 2a\,(x - x_0)`}
${MN('Velocidad media')`v_m = \frac{v_0 + v}{2}`}
<p>La tercera ecuación sale de eliminar t entre las dos primeras. Conviene cuando el problema no da ni pide el tiempo (por ejemplo, distancia de frenado).</p>
<div class="note">Las ecuaciones están escritas con ${m`t_0 = 0`}. Si el tramo empieza en otro instante, se reemplaza t por ${m`(t - t_0)`}.</div>

<h2>Gráficos</h2>
<ul>
  <li><strong>a(t)</strong>: recta horizontal.</li>
  <li><strong>v(t)</strong>: recta de pendiente a. El área entre la recta y el eje es el desplazamiento (un trapecio).</li>
  <li><strong>x(t)</strong>: parábola. Si a &gt; 0 es cóncava hacia arriba. El vértice está donde v = 0.</li>
</ul>

<h2>Problemas por tramos</h2>
<p>Muchos problemas (y casi todos los primeros problemas de parcial) tienen varios tramos: acelera, mantiene la velocidad, frena. El método:</p>
<ol>
  <li>Hacer un esquema con los instantes y posiciones en cada cambio de tramo (${m`t_0, t_1, t_2 \dots`}).</li>
  <li>Resolver cada tramo con sus ecuaciones. <strong>La velocidad final de un tramo es la inicial del siguiente</strong>, y lo mismo con la posición.</li>
  <li>Para la distancia total, sumar las de cada tramo (o calcular el área total bajo v(t)).</li>
</ol>
<h3>Ejemplo del primer parcial (30/06/2026)</h3>
<p>Un móvil parte del reposo, acelera durante 8,0 s hasta 24 m/s, mantiene esa rapidez 12 s y frena hasta detenerse en 6,0 s.</p>
${M`a_1 = \frac{24 - 0}{8{,}0} = 3{,}0 \u{m/s²} \qquad a_2 = 0 \qquad a_3 = \frac{0 - 24}{6{,}0} = -4{,}0 \u{m/s²}`}
${M`d = \tfrac12 (8)(24) + 12 \cdot 24 + \tfrac12 (6)(24) = 96 + 288 + 72 = 456 \u{m}`}
${M`v_m = \frac{456 \u{m}}{26 \u{s}} \approx 17{,}5 \u{m/s}`}
${lab('mruv')}

<h2>Errores frecuentes</h2>
<ul>
  <li>Usar a = Δv/Δt con las velocidades en km/h y el tiempo en segundos. Pasar todo a SI antes de empezar.</li>
  <li>Olvidar el signo de la aceleración al frenar (si el eje positivo es el de avance, frenar es a &lt; 0).</li>
  <li>Calcular la velocidad media como el promedio de las velocidades de cada tramo: es la distancia total sobre el tiempo total.</li>
</ul>
`,
    quiz: [
      { q: 'Un auto a 20 m/s frena con a = −5 m/s². ¿Cuánto recorre hasta detenerse?', o: ['40 m', '20 m', '80 m', '4 m'], e: 'v² = v₀² + 2aΔx → 0 = 400 − 10Δx → Δx = 40 m.' },
      { q: 'En un MRUV el gráfico x(t) es…', o: ['una parábola', 'una recta', 'una recta horizontal', 'una exponencial'], e: 'x tiene un término en t².' },
      { q: 'Un móvil parte del reposo con a = 2 m/s². ¿Qué distancia recorre en el tercer segundo (entre t = 2 s y t = 3 s)?', o: ['5 m', '9 m', '4 m', '3 m'], e: 'x(3) − x(2) = 9 − 4 = 5 m.' },
      { q: 'Si en un MRUV la velocidad pasa de 10 a 30 m/s en 4 s, la velocidad media en ese intervalo es…', o: ['20 m/s', '5 m/s', '40 m/s', '10 m/s'], e: 'Con aceleración constante, v_m = (v₀ + v)/2.' },
      { q: 'La ecuación v² = v₀² + 2aΔx conviene cuando…', o: ['no se conoce ni se pide el tiempo', 'el movimiento es uniforme', 'la aceleración es variable', 'hay que hallar el tiempo'], e: 'Es la ecuación del MRUV que no tiene t.' },
      { q: 'En el gráfico v(t), un tramo con pendiente negativa y v positiva indica que el móvil…', o: ['avanza frenando', 'retrocede acelerando', 'está quieto', 'avanza acelerando'], e: 'v > 0 y a < 0: la rapidez disminuye.' }
    ]
  });

  NEW.add({
    id: 'c4', sec: 'cinematica', n: 4,
    title: 'Caída libre y tiro vertical',
    sub: 'El MRUV vertical con a = −g: altura máxima, tiempo de vuelo, simetría y elección del eje.',
    src: 'Teoría de la cátedra «Cinemática» (2025) · TP N.º 2 · Sears-Zemansky, cap. 2.5',
    body: html`
<h2>El modelo</h2>
<p>Si se desprecia el rozamiento con el aire, todo cuerpo cerca de la superficie terrestre cae con la misma aceleración, dirigida hacia abajo: la <strong>aceleración de la gravedad</strong>, ${m`g \approx 9{,}8 \u{m/s²}`}. No depende de la masa: en el vacío, una pluma y un martillo caen juntos.</p>
<p>Caída libre y tiro vertical son un <strong>MRUV</strong> sobre un eje vertical. Con el eje y <strong>hacia arriba</strong>:</p>
${M`a = -g \qquad v(t) = v_0 - g\,t \qquad y(t) = y_0 + v_0 t - \tfrac12 g\,t^2 \qquad v^2 = v_0^2 - 2g\,(y - y_0)`}
<div class="note warn"><strong>El signo de g depende del eje, no del movimiento.</strong> Con el eje hacia arriba, la aceleración es −g tanto al subir como al bajar. Si se elige el eje hacia abajo (cómodo en caída libre pura), es +g. Lo que no se puede hacer es cambiar de convención a mitad del problema.</div>

<h2>Tiro vertical hacia arriba</h2>
<ul>
  <li>En el punto más alto, <strong>v = 0</strong>, pero la aceleración sigue siendo g hacia abajo.</li>
  <li>Tiempo de subida: ${m`t_s = v_0 / g`}.</li>
  <li>Altura máxima sobre el punto de lanzamiento: ${m`h_{máx} = v_0^2 / (2g)`}.</li>
  <li><strong>Simetría</strong>: si vuelve al mismo nivel, tarda en bajar lo mismo que en subir y llega con la misma rapidez, hacia abajo.</li>
</ul>
<h3>Lanzado desde una altura</h3>
<p>Si se lanza desde ${m`y_0 = h`} y se pregunta cuándo llega al suelo, se iguala ${m`y(t) = 0`} y queda una ecuación cuadrática:</p>
${M`0 = h + v_0 t - \tfrac12 g t^2 \;\Rightarrow\; t = \frac{v_0 + \sqrt{v_0^2 + 2gh}}{g}`}
<p>La otra raíz es negativa y se descarta: sería el instante en que «habría salido del suelo» si el movimiento hubiera empezado antes.</p>
${lab('caida')}

<h2>Dos cuerpos</h2>
<p>Cuando se lanzan dos cuerpos (uno cae, otro sube; o uno se suelta después que otro), se trata como un problema de encuentro: se escribe y(t) de cada uno con el mismo eje y el mismo origen y se iguala. Si salen en instantes distintos, se usa ${m`(t - t_0)`} en el que sale después.</p>
`,
    quiz: [
      { q: 'Se lanza una piedra hacia arriba. En el punto más alto…', o: ['la velocidad es cero y la aceleración es g hacia abajo', 'la velocidad y la aceleración son cero', 'la aceleración cambia de sentido', 'la velocidad es máxima'], e: 'La aceleración es g todo el tiempo; solo la velocidad se anula un instante.' },
      { q: html`Se lanza un objeto hacia arriba a 19,6 m/s. ¿Qué altura máxima alcanza? (g = 9,8 m/s²)`, o: ['19,6 m', '9,8 m', '39,2 m', '2 m'], e: 'h = v₀²/(2g) = 384,16 / 19,6 = 19,6 m.' },
      { q: 'Se sueltan desde la misma altura una pelota de 1 kg y otra de 5 kg (sin aire). Llega primero…', o: ['las dos llegan juntas', 'la de 5 kg', 'la de 1 kg', 'depende de la altura'], e: 'La aceleración de caída no depende de la masa.' },
      { q: 'Una piedra lanzada hacia arriba a 15 m/s vuelve a la mano. ¿Con qué rapidez llega?', o: ['15 m/s', '0', '30 m/s', '7,5 m/s'], e: 'Por simetría, llega al mismo nivel con la misma rapidez y sentido contrario.' },
      { q: 'Con el eje y hacia arriba, mientras un cuerpo cae su aceleración vale…', o: ['−9,8 m/s²', '+9,8 m/s²', '0', 'depende de la velocidad'], e: 'Con eje hacia arriba, a = −g siempre.' },
      { q: 'Se deja caer una piedra desde un puente y tarda 3 s en llegar al agua. La altura es aproximadamente…', o: ['44 m', '29 m', '88 m', '15 m'], e: 'h = ½ g t² = 4,9 · 9 = 44,1 m.' }
    ]
  });

  NEW.add({
    id: 'c5', sec: 'cinematica', n: 5,
    title: 'Tiro horizontal y tiro oblicuo',
    sub: 'Composición de movimientos: MRU en x y MRUV en y. Alcance, altura máxima, tiempo de vuelo y velocidad de impacto.',
    src: 'Teoría de la cátedra «Tiro horizontal - Tiro oblicuo» (2026) · TP N.º 3 · Sears-Zemansky, cap. 3.3',
    videos: VID.slice(3, 4),
    body: html`
<h2>Principio de independencia</h2>
<p>Galileo observó que un movimiento en el plano se puede descomponer en dos movimientos <strong>independientes</strong>, uno sobre cada eje, que transcurren al mismo tiempo. En un proyectil (sin rozamiento del aire):</p>
<ul>
  <li>En <strong>x</strong> no hay aceleración: es un <strong>MRU</strong>.</li>
  <li>En <strong>y</strong> la aceleración es −g: es un <strong>MRUV</strong> (como el tiro vertical).</li>
  <li>El <strong>tiempo</strong> es el mismo para los dos: es lo que los une.</li>
</ul>
<p>Si se lanza con rapidez ${m`v_0`} y ángulo θ sobre la horizontal, desde ${m`(x_0, y_0)`}:</p>
${M`v_{0x} = v_0\cos\theta \qquad v_{0y} = v_0\sen\theta`}
${MN('Ecuaciones paramétricas')`x(t) = x_0 + v_0\cos\theta\; t \qquad y(t) = y_0 + v_0\sen\theta\; t - \tfrac12 g t^2`}
${MN('Velocidad')`v_x = v_0\cos\theta \qquad v_y(t) = v_0\sen\theta - g\,t`}
<p>Eliminando t se obtiene la <strong>ecuación de la trayectoria</strong>, una parábola:</p>
${M`y = y_0 + \tg\theta\,(x - x_0) - \frac{g}{2 v_0^2 \cos^2\theta}(x - x_0)^2`}

<h2>Las preguntas típicas</h2>
<table>
  <thead><tr><th>Se pide…</th><th>Condición</th></tr></thead>
  <tbody>
    <tr><td>Altura máxima</td><td>${m`v_y = 0`} → ${m`t_s = v_0\sen\theta / g`}, y luego ${m`h_{máx} = y(t_s)`}</td></tr>
    <tr><td>Tiempo de vuelo</td><td>${m`y(t) = `} altura del suelo (cuadrática en t; quedarse con la raíz positiva)</td></tr>
    <tr><td>Alcance</td><td>${m`x(t_{vuelo})`}</td></tr>
    <tr><td>Velocidad de impacto</td><td>${m`v = \sqrt{v_x^2 + v_y^2}`} y dirección ${m`\tg\varphi = v_y / v_x`} (bajo la horizontal si ${m`v_y < 0`})</td></tr>
    <tr><td>¿Pasa por encima de un obstáculo?</td><td>calcular t cuando x llega al obstáculo y comparar y(t) con su altura</td></tr>
  </tbody>
</table>
<p>Si sale y llega a la <strong>misma altura</strong>, hay fórmulas directas:</p>
${M`t_v = \frac{2v_0\sen\theta}{g} \qquad R = \frac{v_0^2\sen(2\theta)}{g} \qquad h_{máx} = \frac{v_0^2\sen^2\theta}{2g}`}
<p>El alcance es máximo para 45°, y ángulos complementarios (30° y 60°) dan el mismo alcance. Eso <em>solo</em> vale si sale y llega al mismo nivel.</p>

<h2>Tiro horizontal</h2>
<p>Es el caso θ = 0: sale con ${m`v_{0y} = 0`} desde una altura h. El tiempo de caída es el mismo que si se lo soltara: ${m`t = \sqrt{2h/g}`}. Una bala disparada horizontalmente y otra soltada desde la misma altura llegan juntas al suelo.</p>

<h2>Ejemplo del primer parcial (30/06/2026)</h2>
<p>Desde una terraza a 18 m se lanza una pelota a 22 m/s y 35° sobre la horizontal, con origen en el punto de lanzamiento.</p>
${M`v_{0x} = 22\cos 35° = 18{,}0 \u{m/s} \qquad v_{0y} = 22\sen 35° = 12{,}6 \u{m/s}`}
${M`x(t) = 18{,}0\,t \qquad y(t) = 12{,}6\,t - 4{,}9\,t^2`}
<p>Llega al suelo cuando ${m`y = -18 \u{m}`}: ${m`4{,}9t^2 - 12{,}6t - 18 = 0`}, de donde ${m`t \approx 3{,}60 \u{s}`}. El alcance es ${m`x \approx 64{,}8 \u{m}`} y la altura máxima, ${m`18 + 12{,}6^2/19{,}6 \approx 26{,}1 \u{m}`} sobre el suelo.</p>
${lab('tiro3d', 'parcial')}
`,
    quiz: [
      { q: 'En el punto más alto de un tiro oblicuo, la velocidad…', o: ['es horizontal e igual a v₀ cos θ', 'es cero', 'es vertical', 'es igual a v₀'], e: 'Solo se anula la componente vertical; la horizontal no cambia nunca.' },
      { q: 'Desde la misma altura se suelta una piedra y se lanza otra horizontalmente. Llega primero al suelo…', o: ['llegan juntas', 'la soltada', 'la lanzada', 'depende de la rapidez'], e: 'El movimiento vertical es el mismo para las dos.' },
      { q: 'Sin rozamiento y al mismo nivel, ¿qué ángulo da el mayor alcance?', o: ['45°', '30°', '60°', '90°'], e: 'R = v₀² sen 2θ / g es máximo para 2θ = 90°.' },
      { q: 'Si se lanza a 30° y luego a 60° con la misma rapidez (mismo nivel)…', o: ['tienen el mismo alcance', 'el de 60° llega más lejos', 'el de 30° tarda más', 'tienen la misma altura máxima'], e: 'sen 60° = sen 120°: ángulos complementarios dan igual alcance.' },
      { q: 'Durante todo el vuelo de un proyectil, la aceleración…', o: ['es g vertical hacia abajo', 'es tangente a la trayectoria', 'se anula en el punto más alto', 'tiene componente horizontal'], e: 'Sin aire, la única fuerza es el peso.' },
      { q: 'Un proyectil sale con v₀ₓ = 10 m/s y v₀ᵧ = 20 m/s. Al cabo de 1 s, su velocidad vertical es aproximadamente…', o: ['10,2 m/s', '20 m/s', '29,8 m/s', '0'], e: 'v_y = 20 − 9,8 · 1 = 10,2 m/s.' }
    ]
  });

  NEW.add({
    id: 'c6', sec: 'cinematica', n: 6,
    title: 'Movimiento circular',
    sub: 'Variables angulares, MCU y MCUV, período y frecuencia, aceleración normal (centrípeta) y tangencial.',
    src: 'Teoría de la cátedra «Movimiento circunferencial de la partícula» (2026) · TP N.º 5 · Sears-Zemansky, cap. 3.4 y 9.1–9.3',
    videos: VID.slice(4),
    body: html`
<h2>Variables angulares</h2>
<p>Para una partícula que se mueve sobre una circunferencia de radio R conviene describir la posición con el <strong>ángulo</strong> θ (en radianes). El arco recorrido es ${m`s = R\,\theta`}.</p>
${M`\omega = \frac{d\theta}{dt} \;[\u{rad/s}] \qquad \alpha = \frac{d\omega}{dt} \;[\u{rad/s²}]`}
<p>Las magnitudes lineales y las angulares se relacionan con el radio:</p>
${MN('Relaciones lineal-angular')`v = \omega R \qquad a_t = \alpha R`}
<div class="note">Un radián es el ángulo cuyo arco mide igual que el radio. Una vuelta son ${m`2\pi`} rad; ${m`1 \u{rpm} = \frac{2\pi}{60} \u{rad/s}`}.</div>

<h2>Movimiento circular uniforme (MCU)</h2>
<p>La rapidez es constante, ω es constante y ${m`\theta(t) = \theta_0 + \omega t`}.</p>
${MN('Período y frecuencia')`T = \frac{2\pi}{\omega} \qquad f = \frac{1}{T} \qquad \omega = 2\pi f`}
<p>Aunque la rapidez no cambie, la velocidad <strong>cambia de dirección</strong>: hay una aceleración dirigida hacia el centro, la <strong>aceleración normal o centrípeta</strong>:</p>
${MN('Aceleración centrípeta')`a_n = \frac{v^2}{R} = \omega^2 R`}

<h2>Movimiento circular uniformemente variado (MCUV)</h2>
<p>Con α constante valen las mismas ecuaciones que en el MRUV, con las variables angulares:</p>
${M`\omega = \omega_0 + \alpha t \qquad \theta = \theta_0 + \omega_0 t + \tfrac12 \alpha t^2 \qquad \omega^2 = \omega_0^2 + 2\alpha\,\Delta\theta`}
<p>Ahora la aceleración tiene dos componentes perpendiculares:</p>
<ul>
  <li><strong>Tangencial</strong> ${m`a_t = \alpha R`}: cambia el módulo de la velocidad.</li>
  <li><strong>Normal</strong> ${m`a_n = \omega^2 R`}: cambia la dirección. Crece a medida que crece ω.</li>
</ul>
${M`|\vec{a}| = \sqrt{a_t^2 + a_n^2}`}
${lab('circular')}

<h2>Transmisión del movimiento</h2>
<p>En poleas unidas por una correa o en engranajes que engranan, los puntos de contacto tienen la <strong>misma velocidad lineal</strong>: ${m`\omega_1 R_1 = \omega_2 R_2`}. La rueda chica gira más rápido. En ruedas solidarias (montadas en el mismo eje) es igual la <strong>velocidad angular</strong>.</p>

<h2>Componentes intrínsecas en cualquier trayectoria</h2>
<p>En cualquier movimiento curvo, la aceleración se puede descomponer en una parte tangente a la trayectoria (cambia la rapidez) y una normal hacia el centro de curvatura (cambia la dirección), con ${m`a_n = v^2/\rho`}, donde ρ es el radio de curvatura en ese punto. En el tiro oblicuo, en el punto más alto toda la aceleración g es normal.</p>
`,
    quiz: [
      { q: 'Una rueda gira a 120 rpm. Su velocidad angular es aproximadamente…', o: ['12,6 rad/s', '120 rad/s', '2 rad/s', '754 rad/s'], e: '120 · 2π / 60 = 4π ≈ 12,6 rad/s.' },
      { q: 'En un MCU, la aceleración…', o: ['apunta al centro y vale v²/R', 'es cero', 'es tangente a la trayectoria', 'apunta hacia afuera'], e: 'La rapidez es constante pero la dirección de la velocidad cambia.' },
      { q: 'Si en un MCU se duplica la rapidez sin cambiar el radio, la aceleración centrípeta…', o: ['se cuadruplica', 'se duplica', 'no cambia', 'se reduce a la mitad'], e: 'a = v²/R.' },
      { q: 'Dos poleas unidas por una correa tienen radios de 10 cm y 30 cm. Si la chica gira a 90 rpm, la grande gira a…', o: ['30 rpm', '270 rpm', '90 rpm', '10 rpm'], e: 'Igual velocidad lineal: ω₁R₁ = ω₂R₂ → ω₂ = 90 · 10/30.' },
      { q: 'En un MCUV que acelera, la aceleración total…', o: ['tiene componente tangencial y normal', 'es solo tangencial', 'es solo centrípeta', 'es nula'], e: 'aₜ = αR cambia la rapidez; aₙ = ω²R cambia la dirección.' },
      { q: 'El período de un MCU con ω = π rad/s es…', o: ['2 s', 'π s', '0,5 s', '1 s'], e: 'T = 2π/ω = 2 s.' }
    ]
  });

  NEW.add({
    id: 'c7', sec: 'cinematica', n: 7,
    title: 'Movimiento relativo',
    sub: 'Cómo se suman las velocidades entre sistemas de referencia que se trasladan: ríos, aviones con viento y lluvia vista desde un auto.',
    src: 'Programa, unidad 1 · Sears-Zemansky, cap. 3.5',
    body: html`
<h2>La regla de composición</h2>
<p>Si un sistema de referencia B se traslada (sin girar) respecto de otro A, la posición de una partícula P vista desde A es la que se ve desde B más la posición de B:</p>
${M`\vec{r}_{P/A} = \vec{r}_{P/B} + \vec{r}_{B/A}`}
<p>Derivando respecto del tiempo:</p>
${MN('Velocidades relativas')`\vec{v}_{P/A} = \vec{v}_{P/B} + \vec{v}_{B/A}`}
<p>Una regla para no equivocarse: los subíndices se «encadenan» (P/B y B/A dan P/A). Además, ${m`\vec{v}_{A/B} = -\vec{v}_{B/A}`}.</p>
<p>Si B se mueve con velocidad constante respecto de A, las aceleraciones son iguales en los dos sistemas: ${m`\vec{a}_{P/A} = \vec{a}_{P/B}`}. Por eso las leyes de Newton valen igual en todos los <strong>sistemas inerciales</strong>.</p>

<h2>El río</h2>
<p>Una lancha con velocidad ${m`\vec{v}_{L/A}`} respecto del agua cruza un río cuya corriente tiene velocidad ${m`\vec{v}_{A/O}`} respecto de la orilla:</p>
<ul>
  <li><strong>Para cruzar en el menor tiempo</strong>: apuntar perpendicular a la orilla. El tiempo es ancho / ${m`v_{L/A}`}, pero la corriente la arrastra aguas abajo.</li>
  <li><strong>Para llegar justo enfrente</strong>: apuntar aguas arriba con un ángulo tal que la componente de la lancha anule a la corriente: ${m`\sen\varphi = v_{A/O} / v_{L/A}`}. Solo es posible si la lancha es más rápida que la corriente.</li>
</ul>
${lab('rio')}

<h2>Otros casos</h2>
<ul>
  <li><strong>Avión con viento</strong>: la velocidad respecto del suelo es la del avión respecto del aire más la del viento. Para mantener un rumbo hay que «corregir» la nariz contra el viento.</li>
  <li><strong>Lluvia vista desde un auto</strong>: la lluvia que cae vertical se ve inclinada hacia atrás, porque ${m`\vec{v}_{lluvia/auto} = \vec{v}_{lluvia/suelo} - \vec{v}_{auto/suelo}`}.</li>
  <li><strong>Dos móviles en una ruta</strong>: la velocidad de uno visto desde el otro es la diferencia de sus velocidades (lección de MRU).</li>
</ul>
`,
    quiz: [
      { q: 'Una lancha va a 5 m/s respecto del agua, río abajo, en una corriente de 2 m/s. Su velocidad respecto de la orilla es…', o: ['7 m/s', '3 m/s', '5 m/s', '√29 m/s'], e: 'Mismo sentido: se suman.' },
      { q: 'La misma lancha apunta perpendicular a la orilla. Su rapidez respecto de la orilla es…', o: ['√29 ≈ 5,4 m/s', '7 m/s', '3 m/s', '5 m/s'], e: 'Las velocidades son perpendiculares: √(5² + 2²).' },
      { q: 'Para cruzar un río en el menor tiempo posible, la lancha debe apuntar…', o: ['perpendicular a la orilla', 'aguas arriba', 'aguas abajo', 'a 45°'], e: 'Así toda su velocidad respecto del agua se usa para cruzar.' },
      { q: 'La lluvia cae vertical. Desde un auto en marcha se la ve…', o: ['inclinada hacia atrás', 'vertical', 'inclinada hacia adelante', 'horizontal'], e: 'v(lluvia/auto) = v(lluvia) − v(auto): aparece una componente hacia atrás.' },
      { q: 'Si v(B/A) = 10 m/s hacia el este, entonces v(A/B) es…', o: ['10 m/s hacia el oeste', '10 m/s hacia el este', '0', '20 m/s hacia el oeste'], e: 'Las velocidades relativas son opuestas.' }
    ]
  });
})();
