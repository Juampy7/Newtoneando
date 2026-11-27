/* Formulario y bibliografía. */
(function () {
  const { html, m, M } = NEW;

  NEW.pages.formulario = html`
<h2>Magnitudes y vectores</h2>
${M`A = \sqrt{A_x^2 + A_y^2 + A_z^2} \qquad A_x = A\cos\theta \qquad A_y = A\sen\theta`}
${M`\vec{A}\cdot\vec{B} = AB\cos\alpha = A_xB_x + A_yB_y + A_zB_z \qquad |\vec{A}\times\vec{B}| = AB\sen\alpha`}
<p>${m`1 \u{km/h} = 1/3{,}6 \u{m/s}`} · ${m`1 \u{kgf} = 9{,}8 \u{N}`} · ${m`1 \u{atm} = 1{,}013 \cdot 10^5 \u{Pa} = 760 \u{mmHg}`} · ${m`1 \u{HP} = 746 \u{W}`}</p>

<h2>Cinemática</h2>
<table><thead><tr><th>Movimiento</th><th>Ecuaciones</th></tr></thead><tbody>
<tr><td>MRU</td><td>${m`x = x_0 + v\,t`}</td></tr>
<tr><td>MRUV</td><td>${m`v = v_0 + a t \qquad x = x_0 + v_0 t + \tfrac12 a t^2 \qquad v^2 = v_0^2 + 2a\Delta x`}</td></tr>
<tr><td>Caída libre (y ↑)</td><td>${m`a = -g \qquad h_{máx} = \frac{v_0^2}{2g} \qquad t_s = \frac{v_0}{g}`}</td></tr>
<tr><td>Tiro oblicuo</td><td>${m`x = v_0\cos\theta\,t \qquad y = y_0 + v_0\sen\theta\,t - \tfrac12 g t^2 \qquad R = \frac{v_0^2\sen2\theta}{g}`} (mismo nivel)</td></tr>
<tr><td>MCU</td><td>${m`v = \omega R \qquad T = \frac{2\pi}{\omega} \qquad a_c = \frac{v^2}{R} = \omega^2 R`}</td></tr>
<tr><td>MCUV</td><td>${m`\omega = \omega_0 + \alpha t \qquad \theta = \omega_0 t + \tfrac12\alpha t^2 \qquad a_t = \alpha R`}</td></tr>
<tr><td>Relativo</td><td>${m`\vec{v}_{P/A} = \vec{v}_{P/B} + \vec{v}_{B/A}`}</td></tr>
</tbody></table>

<h2>Dinámica</h2>
${M`\sum\vec{F} = m\vec{a} \qquad P = mg \qquad f_e \le \mu_e N \qquad f_d = \mu_d N \qquad F_{el} = -kx`}
${M`\text{Plano inclinado: } P_x = mg\sen\alpha,\; N = mg\cos\alpha \qquad \tg\alpha_c = \mu_e`}
${M`\text{Atwood: } a = \frac{m_2 - m_1}{m_1 + m_2}g \qquad T = \frac{2m_1m_2}{m_1 + m_2}g \qquad \text{Circular: } \sum F_{rad} = m\frac{v^2}{R}`}

<h2>Trabajo y energía</h2>
${M`W = F\,d\cos\theta \qquad E_c = \tfrac12 mv^2 \qquad E_{pg} = mgh \qquad E_{pe} = \tfrac12 kx^2`}
${M`W_{neto} = \Delta E_c \qquad W_{nc} = \Delta E_M \qquad P = \frac{W}{t} = \vec{F}\cdot\vec{v} \qquad \eta = \frac{P_{útil}}{P_{cons}}`}

<h2>Sistemas, impulso y choques</h2>
${M`\vec{r}_{CM} = \frac{\sum m_i\vec{r}_i}{M} \qquad \sum\vec{F}_{ext} = M\vec{a}_{CM} \qquad \vec{p} = m\vec{v} \qquad \vec{J} = \int\vec{F}dt = \Delta\vec{p}`}
${M`\sum m_i\vec{v}_i = \sum m_i\vec{v}_i' \qquad e = -\frac{v_2' - v_1'}{v_2 - v_1} \qquad \text{plástico: } v' = \frac{m_1v_1 + m_2v_2}{m_1 + m_2}`}

<h2>Estática</h2>
${M`\sum\vec{F} = 0 \qquad \sum\vec{M}_O = 0 \qquad M = F\,d = rF\sen\theta \qquad \vec{M} = \vec{r}\times\vec{F}`}

<h2>Cuerpo rígido</h2>
${M`I = \sum m r^2 \qquad I = I_{CM} + Md^2 \qquad \sum M = I\alpha \qquad E_c = \tfrac12 I\omega^2 \qquad W = M\Delta\theta \qquad P = M\omega`}
${M`\text{Rodadura: } v_{CM} = \omega R \qquad E_c = \tfrac12 Mv^2 + \tfrac12 I\omega^2 \qquad a = \frac{g\sen\theta}{1 + I/MR^2}`}
${M`L = I\omega \qquad \sum\vec{M} = \frac{d\vec{L}}{dt} \qquad I_1\omega_1 = I_2\omega_2 \qquad \Omega = \frac{mgr}{I\omega}`}
<p>Aro ${m`MR^2`} · disco ${m`\tfrac12 MR^2`} · esfera maciza ${m`\tfrac25 MR^2`} · esfera hueca ${m`\tfrac23 MR^2`} · varilla centro ${m`\tfrac{1}{12}ML^2`} · varilla extremo ${m`\tfrac13 ML^2`}</p>

<h2>Oscilaciones</h2>
${M`x = A\cos(\omega t + \varphi) \qquad v_{máx} = A\omega \qquad a = -\omega^2 x \qquad E = \tfrac12 kA^2`}
${M`\omega = \sqrt{k/m} \qquad T = 2\pi\sqrt{\frac{m}{k}} \qquad T_{péndulo} = 2\pi\sqrt{\frac{L}{g}} \qquad T_{físico} = 2\pi\sqrt{\frac{I}{mgd}}`}

<h2>Elasticidad y ondas</h2>
${M`\sigma = \frac{F}{A} \qquad \varepsilon = \frac{\Delta L}{L_0} \qquad \sigma = Y\varepsilon \qquad \Delta L = \frac{FL_0}{AY}`}
${M`y = A\sen(kx - \omega t) \qquad v = \lambda f = \frac{\omega}{k} \qquad v = \sqrt{\frac{F}{\mu}} \qquad f_n = \frac{n v}{2L}`}

<h2>Fluidos</h2>
${M`\rho = \frac{m}{V} \qquad p = \frac{F}{A} \qquad p = p_0 + \rho g h \qquad \frac{F_1}{A_1} = \frac{F_2}{A_2} \qquad E = \rho_f g V_{sum}`}
${M`Q = Av \qquad A_1v_1 = A_2v_2 \qquad p + \tfrac12\rho v^2 + \rho g h = \text{cte} \qquad v = \sqrt{2gh}`}
${M`Q = \frac{\pi R^4\Delta p}{8\eta L} \qquad Re = \frac{\rho v D}{\eta}`}

<h2>Óptica geométrica</h2>
${M`n = \frac{c}{v} \qquad \theta_r = \theta_i \qquad n_1\sen\theta_1 = n_2\sen\theta_2 \qquad \sen\theta_c = \frac{n_2}{n_1}`}
${M`\frac1s + \frac1{s'} = \frac1f \qquad m = -\frac{s'}{s} \qquad f_{espejo} = \frac{R}{2} \qquad P = \frac1f`}
`;

  NEW.pages.biblio = html`
<h2>Material de la cátedra</h2>
<p>Física I es una materia homogénea para Ingeniería Civil, Eléctrica, Electrónica, Mecánica y Sistemas de Información (UTN-FRT). Esta guía se armó con:</p>
<ul>
  <li><strong>Programa analítico 2026</strong>, con sus diez unidades temáticas.</li>
  <li><strong>Teoría de la cátedra</strong>: Introducción, Vectores, Magnitudes, Cinemática, Tiro horizontal y oblicuo, Movimiento circular, Dinámica, Trabajo-Energía-Potencia, Sistemas de partículas, Colisiones, Estática, Rotación de cuerpos rígidos, Movimiento oscilatorio, MAS, Hidrostática e Hidrodinámica.</li>
  <li><strong>Trabajos prácticos 0 a 14 (2026)</strong>, con los ejercicios específicos de cada carrera.</li>
  <li><strong>Parciales, recuperatorios y finales</strong> de 2014 a 2026, incluidas las resoluciones publicadas por la cátedra en 2026.</li>
  <li><strong>Clases teóricas grabadas (2024)</strong> y <strong>videos de práctica (2021)</strong>, enlazados desde YouTube. La numeración de los TP de 2021 no coincide con la de 2026.</li>
</ul>

<h2>Libros del programa</h2>
<table><thead><tr><th>Libro</th><th>Para qué sirve</th></tr></thead><tbody>
<tr><td>Sears, Zemansky, Young y Freedman, <em>Física Universitaria</em>, vol. 1 (12.ª ed.)</td><td>El libro de referencia del curso: teoría clara y muchísimos problemas resueltos.</td></tr>
<tr><td>Serway y Jewett, <em>Física para ciencias e ingeniería</em>, vol. 1</td><td>El que cita el programa: buena explicación conceptual y problemas por niveles.</td></tr>
<tr><td>Bueche y Hecht, <em>Física general</em> (Schaum, 10.ª ed.)</td><td>Para practicar: problemas resueltos paso a paso, ideal antes del parcial.</td></tr>
<tr><td>Resnick, Halliday y Krane, <em>Física</em>, vol. 1</td><td>Alternativa con buen tratamiento del cuerpo rígido y las oscilaciones.</td></tr>
</tbody></table>

<h2>Qué leer para cada unidad (Sears-Zemansky, 12.ª ed.)</h2>
<table><thead><tr><th>Unidad</th><th>Capítulos</th></tr></thead><tbody>
<tr><td>Magnitudes y vectores</td><td>1</td></tr>
<tr><td>Cinemática</td><td>2 y 3</td></tr>
<tr><td>Dinámica (Newton)</td><td>4 y 5</td></tr>
<tr><td>Trabajo y energía</td><td>6 y 7</td></tr>
<tr><td>Cantidad de movimiento y choques</td><td>8</td></tr>
<tr><td>Cuerpo rígido</td><td>9 y 10</td></tr>
<tr><td>Estática y elasticidad</td><td>11</td></tr>
<tr><td>Fluidos</td><td>12</td></tr>
<tr><td>Oscilaciones</td><td>14</td></tr>
<tr><td>Ondas mecánicas</td><td>15</td></tr>
<tr><td>Óptica geométrica</td><td>33 y 34 (vol. 2)</td></tr>
</tbody></table>

<h2>Notas sobre esta guía</h2>
<ul>
  <li>Las resoluciones de los TP y de los parciales son propias de la guía; donde la cátedra publicó resultados (parciales 2026), se compararon y coinciden. Si encontrás un error, avisá en el repositorio.</li>
  <li>Algunos enunciados de los TP tienen datos ambiguos o faltantes; en esos casos la respuesta aclara qué se supuso.</li>
  <li>No hay material de la cátedra sobre ondas ni óptica: esas lecciones siguen el programa y la bibliografía.</li>
  <li>Los simuladores son modelos simplificados (sin aire, cuerdas ideales, etc.) para entender las leyes; no reemplazan al laboratorio.</li>
  <li>Guía no oficial. Las fotos de los exámenes no se publican: los enunciados están transcriptos y los dibujos, rehechos.</li>
</ul>
`;
})();
