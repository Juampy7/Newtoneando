/* Parciales del segundo parcial: transcriptos y resueltos paso a paso. */
(function () {
  const { html, m, M, pasos } = NEW;
  const fig = (svg, cap) => '<figure class="fig">' + svg + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>';

  const figPlano = fig(`<svg viewBox="0 0 320 190" width="320"><polygon points="30,170 290,170 30,10" class="soft"/>
    <g transform="translate(120,96) rotate(31.6)"><rect x="-20" y="-30" width="40" height="30" class="fill-acc" opacity=".85"/></g>
    <text x="40" y="28">A</text><text x="112" y="84">B</text><text x="262" y="160">C</text><path d="M 250 170 A 40 40 0 0 1 256 150" class="ink2"/><text x="226" y="160">50°</text><text x="60" y="186">μ_d = 0,10</text></svg>`, 'Problema 1: el bloque parte de A, pasa por B (2,0 m más abajo) y se detiene en C (3,0 m después de B).');
  const figBarra = fig(`<svg viewBox="0 0 360 220" width="360"><rect x="34" y="20" width="10" height="190" class="soft"/>
    <line x1="44" y1="150" x2="300" y2="150" class="ink" stroke-width="6"/><circle cx="48" cy="150" r="5" class="fill-bg" stroke="currentColor"/>
    <line x1="44" y1="30" x2="300" y2="150" class="ink2" stroke-width="1.6"/><text x="16" y="34">B</text><text x="14" y="160">A</text><text x="304" y="146">C</text>
    <line x1="204" y1="150" x2="204" y2="180" class="ink" stroke-width="1.5"/><rect x="184" y="180" width="40" height="26" class="soft"/><text x="190" y="198">20 N</text>
    <text x="110" y="170">5L</text><text x="244" y="170">3L</text><text x="50" y="96">6L</text></svg>`, 'Problema 2: barra AC de peso despreciable articulada en A y sostenida por el cable BC.');

  // ------------------------------------------------------------------ 26/11/2024 · López
  NEW.examen({
    id: 'p2-2024-lopez', parc: 'p2', tipo: 'parcial', orden: 1, fecha: '2024-11-26', short: '26/11/2024 · 1K1-1K2',
    title: 'Segundo parcial · 26/11/2024 · Comisiones 1K1 y 1K2', sub: 'Trabajo y energía en un plano inclinado, barra con cable y choque con coeficiente de restitución.',
    temas: ['Trabajo y energía', 'Rozamiento', 'Estática del rígido', 'Choque frontal', 'Impulso'],
    problemas: [
      { titulo: 'Plano inclinado con trabajo y energía', lab: 'plano',
        enun: html`<p>Un bloque de 5,0 kg parte del reposo desde A en un plano inclinado rugoso (α = 50°, ${m`\mu_d = 0{,}10`}). Desliza hasta B recorriendo 2,0 m. A partir de allí recibe una fuerza constante paralela al plano (hacia arriba) y recorre 3,0 m hasta detenerse en C. Usando los teoremas de trabajo y energía, calcular: a) la velocidad en B; b) el módulo de F.</p>${figPlano}`,
        resp: html`<p>a) 5,2 m/s. b) 57 N.</p>`,
        sol: pasos([
          ['Fuerzas que trabajan', html`${M`mg = 49 \u{N} \qquad mg\sen50° = 37{,}5 \u{N} \qquad f = \mu_d\,mg\cos50° = 3{,}15 \u{N}`}`],
          ['a) De A a B: trabajo neto = ΔEc', html`${M`(37{,}5 - 3{,}15) \cdot 2{,}0 = \tfrac12 \cdot 5{,}0\,v_B^2 \;\Rightarrow\; v_B = \sqrt{\frac{68{,}8}{2{,}5}} = 5{,}2 \u{m/s}`}`],
          ['b) De B a C: el peso sigue haciendo trabajo positivo; F y el rozamiento, negativo', html`${M`37{,}5 \cdot 3{,}0 - 3{,}15 \cdot 3{,}0 - F \cdot 3{,}0 = 0 - 68{,}8`}${M`F = \frac{112{,}5 - 9{,}45 + 68{,}8}{3{,}0} = 57 \u{N}`}`]
        ]) },
      { titulo: 'Barra sostenida por un cable', lab: 'viga',
        enun: html`<p>Una barra de peso despreciable soporta un bloque de 20 N en la posición indicada y está sostenida por un cable en B. Calcular: a) la tensión del cable; b) la componente vertical de la fuerza que el perno A hace sobre la barra.</p>${figBarra}`,
        resp: html`<p>a) 20,8 N. b) 7,5 N hacia arriba.</p>`,
        sol: pasos([
          ['Geometría del cable', html`<p>El cable va de C (a 8L de A) a B (6L sobre A): ${m`\tg\theta = 6/8`}, ${m`\sen\theta = 0{,}6`}, ${m`\cos\theta = 0{,}8`}.</p>`],
          ['a) Momentos respecto de A (el perno no aparece)', html`${M`T\sen\theta \cdot 8L = 20 \cdot 5L \;\Rightarrow\; T = \frac{100}{4{,}8} = 20{,}8 \u{N}`}`],
          ['b) Fuerzas verticales', html`${M`R_{Ay} + 20{,}8 \cdot 0{,}6 - 20 = 0 \;\Rightarrow\; R_{Ay} = 7{,}5 \u{N}`}<p>(La horizontal es ${m`R_{Ax} = T\cos\theta = 16{,}7 \u{N}`}.)</p>`]
        ]) },
      { titulo: 'Choque frontal', lab: 'choques', labArg: 'parcial',
        enun: html`<p>Un bloque A de 2,0 kg en reposo recibe el impacto de un bloque B de 1,0 kg que viaja a 10,0 m/s. El coeficiente de restitución de este choque frontal es 0,5. Calcular: a) la rapidez de B después del choque; b) el impulso que recibió A durante el choque.</p>`,
        resp: html`<p>a) 0 (B queda en reposo). b) 10 N·s en el sentido del movimiento inicial de B.</p>`,
        sol: pasos([
          ['Conservación de p (sentido de B positivo)', html`${M`1{,}0 \cdot 10 = 1{,}0\,v_B' + 2{,}0\,v_A'`}`],
          ['Coeficiente de restitución', html`${M`v_A' - v_B' = 0{,}5\,(10 - 0) = 5`}`],
          ['Resolver', html`${M`10 = (v_A' - 5) + 2v_A' \;\Rightarrow\; v_A' = 5{,}0 \u{m/s},\; v_B' = 0`}`],
          ['b) Impulso sobre A', html`${M`J = m_A\,\Delta v_A = 2{,}0 \cdot 5{,}0 = 10 \u{N·s}`}<p>Por la tercera ley, B recibió −10 N·s: perdió toda su cantidad de movimiento.</p>`]
        ]) }
    ],
    tips: html`<ul><li>El problema 1 pide explícitamente «usando teoremas de trabajo y energía»: resolverlo con cinemática y Newton puede costar puntos.</li><li>En estática, tomá momentos respecto del perno: elimina las dos componentes desconocidas de una vez.</li></ul>`
  });

  // ------------------------------------------------------------------ 2025 · Carrión-Oris
  NEW.examen({
    id: 'p2-2025-co', parc: 'p2', tipo: 'parcial', orden: 2, fecha: '2025-11-25', short: '2025 · Carrión-Oris',
    title: 'Segundo parcial · 2025 · Profs. Carrión y Oris', sub: 'Polea con masa entre un plano horizontal y uno inclinado, loop, proyectil que cae en un carrito y choque oblicuo.',
    temas: ['Polea con masa', 'Rozamiento', 'Loop', 'Cantidad de movimiento', 'Choque oblicuo'],
    nota: 'Los resultados coinciden con los anotados en el examen.',
    problemas: [
      { titulo: 'Dos bloques y una polea pesada', lab: 'polea3d',
        enun: html`<p>${m`m_1 = 12 \u{kg}`} sobre un plano horizontal y ${m`m_2 = 38 \u{kg}`} sobre un plano inclinado de 34° se mueven hacia la derecha, unidos por una cuerda ideal que pasa por una polea de masa M = 146 kg y radio R = 0,7 m (${m`I = MR^2/2`}). El coeficiente de roce en todas las superficies es ${m`\mu_k = 0{,}17`}. Calcular: a) la aceleración tangencial de un punto del borde de la polea; b) la aceleración lineal de cada masa.</p>`,
        resp: html`<p>a) y b) ${m`a = 1{,}10 \u{m/s²}`}: la misma para las dos masas y para el borde de la polea.</p>`,
        sol: pasos([
          ['Fuerzas a lo largo de la cuerda', html`${M`m_2 g\sen34° = 208{,}2 \u{N} \qquad \mu m_2 g\cos34° = 52{,}5 \u{N} \qquad \mu m_1 g = 20{,}0 \u{N}`}`],
          ['Ecuaciones', html`${M`m_2 g\sen34° - f_2 - T_2 = m_2 a \qquad T_1 - f_1 = m_1 a \qquad (T_2 - T_1)R = \tfrac12 MR^2\frac{a}{R}`}`],
          ['Sumando', html`${M`a = \frac{208{,}2 - 52{,}5 - 20{,}0}{12 + 38 + 73} = \frac{135{,}7}{123} = 1{,}10 \u{m/s²}`}<p>La polea «pesa» como ${m`M/2 = 73 \u{kg}`} más en la inercia del sistema.</p>`]
        ]) },
      { titulo: 'El rizo', lab: 'montana3d',
        enun: html`<p>Un carrito de masa m se abandona en la posición A. Determinar la altura mínima H para que pase por el punto B, el más alto de un rizo de radio R. Despreciar el rozamiento.</p>`,
        resp: html`<p>${m`H = 2{,}5R`}.</p>`,
        sol: pasos([['En B, la mínima velocidad es la que hace N = 0', html`${M`mg = m\frac{v_B^2}{R} \;\Rightarrow\; v_B^2 = gR`}`], ['Conservación de la energía de A a B', html`${M`mgH = mg(2R) + \tfrac12 m\,gR \;\Rightarrow\; H = 2{,}5R`}`]]) },
      { titulo: 'Proyectil que cae en un carrito',
        enun: html`<p>Un proyectil de 5 kg con velocidad horizontal de 10 m/s cae sobre un móvil de 15 kg inicialmente en reposo (sin rozamiento con el piso). Hallar la rapidez final del conjunto.</p>`,
        resp: html`<p>2,5 m/s.</p>`,
        sol: pasos([['Solo se conserva la componente horizontal de p', html`<p>El piso ejerce una fuerza vertical grande durante el impacto (frena la caída del proyectil), pero ninguna horizontal.</p>${M`5 \cdot 10 = (5 + 15)\,V \;\Rightarrow\; V = 2{,}5 \u{m/s}`}`]]) },
      { titulo: 'Choque oblicuo de dos esferas',
        enun: html`<p>Dos esferas idénticas chocan de modo que la línea que une los centros tiene la dirección de ${m`\vec{v}_2`}; ${m`\vec{v}_1`} forma 30° con esa línea. Con ${m`\varepsilon = 0{,}6`}, ${m`v_1 = 183 \u{m/s}`} y ${m`v_2 = 122 \u{m/s}`}, determinar las velocidades inmediatamente después.</p>`,
        resp: html`<p>${m`u_1 = 112{,}8 \u{m/s}`}; ${m`u_2 = 102{,}4 \u{m/s}`}.</p>`,
        sol: pasos([
          ['Se descompone en la línea de centros (n) y la perpendicular (t)', html`${M`v_{1n} = -183\cos30° = -158{,}5 \u{m/s} \qquad v_{1t} = 183\sen30° = 91{,}5 \u{m/s} \qquad v_{2n} = 122 \u{m/s}`}<p>Las componentes t no cambian (sin rozamiento entre las esferas).</p>`],
          ['Choque 1D en la dirección n (masas iguales)', html`${M`u_{1n} = \tfrac{1 - e}{2}v_{1n} + \tfrac{1 + e}{2}v_{2n} = 0{,}2(-158{,}5) + 0{,}8(122) = 65{,}9 \u{m/s}`}${M`u_{2n} = \tfrac{1 + e}{2}v_{1n} + \tfrac{1 - e}{2}v_{2n} = -102{,}4 \u{m/s}`}`],
          ['Módulos', html`${M`u_1 = \sqrt{65{,}9^2 + 91{,}5^2} = 112{,}8 \u{m/s} \qquad u_2 = 102{,}4 \u{m/s}`}`]
        ]), lab: 'billar3d' }
    ]
  });

  // ------------------------------------------------------------------ 28/11/2023 · Carrión
  NEW.examen({
    id: 'p2-2023-carrion', parc: 'p2', tipo: 'parcial', orden: 3, fecha: '2023-11-28', short: '28/11/2023 · Carrión',
    title: 'Segundo parcial · 28/11/2023 · Prof. Carrión', sub: 'Este año el segundo parcial incluyó hidrostática y MAS: empuje, energía con pérdidas, impulso de un taco y oscilador.',
    temas: ['Empuje', 'Energía con pérdidas', 'Impulso', 'MAS'],
    nota: 'Según la cátedra y el año, algunos temas del final (fluidos, MAS) entran en el segundo parcial: confirmalo con tu comisión.',
    problemas: [
      { titulo: 'Bloque de latón colgado', lab: 'arquimedes3d',
        enun: html`<p>Un bloque de latón de 0,5 kg (densidad 8000 kg/m³) está suspendido de una cuerda. Determine la tensión cuando está en el aire y cuando está completamente sumergido en agua.</p>`,
        resp: html`<p>4,90 N en el aire y 4,29 N sumergido.</p>`,
        sol: pasos([['Volumen y empuje', html`${M`V = \frac{0{,}5}{8000} = 6{,}25 \cdot 10^{-5} \u{m³} \qquad E = \rho_{agua} g V = 1000 \cdot 9{,}8 \cdot 6{,}25 \cdot 10^{-5} = 0{,}61 \u{N}`}`], ['Equilibrio', html`${M`T_{aire} = mg = 4{,}90 \u{N} \qquad T_{agua} = mg - E = 4{,}29 \u{N}`}`]]) },
      { titulo: 'Cuarto de circunferencia y tramo con rozamiento',
        enun: html`<p>Un cuerpo se suelta en lo alto de una pista con forma de cuarto de circunferencia de radio 1 m, y en ese trayecto pierde el 30 % de su energía inicial. Abajo continúa por un tramo horizontal con ${m`\mu = 0{,}2`}. ¿Cuántos metros recorre hasta detenerse?</p>`,
        resp: html`<p>3,5 m.</p>`,
        sol: pasos([['Energía al llegar abajo', html`${M`E_c = 0{,}7\,mgr`}`], ['El rozamiento la consume toda', html`${M`\mu mg\,d = 0{,}7\,mgr \;\Rightarrow\; d = \frac{0{,}7 \cdot 1}{0{,}2} = 3{,}5 \u{m}`}<p>No depende de la masa.</p>`]]) },
      { titulo: 'El golpe del taco',
        enun: html`<p>La fuerza de un taco sobre una bola de billar de 20 g sube linealmente de 0 a 80 N en 6 ms y baja a 0 a los 12 ms. a) Impulso. b) Velocidad de la bola si estaba en reposo.</p>`,
        resp: html`<p>a) 0,48 N·s. b) 24 m/s.</p>`,
        sol: pasos([['Impulso = área del triángulo', html`${M`J = \tfrac12 \cdot 0{,}012 \cdot 80 = 0{,}48 \u{N·s}`}`], ['Teorema del impulso', html`${M`v = \frac{J}{m} = \frac{0{,}48}{0{,}020} = 24 \u{m/s}`}`]]) },
      { titulo: 'Oscilador horizontal', lab: 'mas',
        enun: html`<p>Un cuerpo de 0,1 kg oscila sobre un plano horizontal sujeto a un resorte de k = 60 N/m, con energía total 0,3 J. Determine: a) la amplitud; b) la rapidez máxima; c) el período.</p>`,
        resp: html`<p>a) 0,10 m. b) 2,45 m/s. c) 0,26 s.</p>`,
        sol: pasos([['Energía en los extremos (toda elástica)', html`${M`E = \tfrac12 kA^2 \;\Rightarrow\; A = \sqrt{\frac{2 \cdot 0{,}3}{60}} = 0{,}10 \u{m}`}`], ['En el centro (toda cinética)', html`${M`v_{máx} = \sqrt{\frac{2E}{m}} = 2{,}45 \u{m/s}`}`], ['Período', html`${M`T = 2\pi\sqrt{\frac{m}{k}} = 2\pi\sqrt{\frac{0{,}1}{60}} = 0{,}26 \u{s}`}`]]) }
    ]
  });
})();
