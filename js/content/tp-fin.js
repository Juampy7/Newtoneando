/* Trabajos prácticos de los temas del final (cátedra 2026). */
(function () {
  const { html, m, M, pasos } = NEW;
  const V = (id, t) => ({ id, title: t });
  const esp = t => '<p class="tag-p" style="display:inline-block;margin-bottom:8px">' + t + '</p>';

  // ---------------------------------------------------------------- TP 11
  NEW.tp({
    id: 'tp11', n: 11, sec: 'oscilaciones', title: 'Movimiento armónico simple',
    sub: 'Gráficos y ecuación del MAS, sistema masa-resorte, energía, péndulo simple, choques con resortes y relación con el MCU.',
    lecciones: ['o1', 'o2', 'o3'],
    intro: html`<div class="note">Sistemas: obligatorios 1, 4, 7, 9 y 12.</div>`,
    problemas: [
      { enun: html`<p>Un objeto oscila con MAS: x(t) parte de 0 en t = 0, llega a su máximo de 0,2 m en t = 1,0 s y vuelve a cero a los 2 s. i) Período, frecuencia y amplitud. ii) Ecuación. iii) Velocidad y aceleración máximas.</p>`,
        resp: html`<p>i) T = 4 s, f = 0,25 Hz, A = 0,2 m. ii) ${m`x = 0{,}2\sen\left(\frac{\pi}{2}t\right)`} m. iii) ${m`v_{máx} = 0{,}31 \u{m/s}`}, ${m`a_{máx} = 0{,}49 \u{m/s²}`}.</p>`, lab: 'mas' },
      { enun: html`<p>Un cuerpo unido a un resorte de k = 120 N/m vibra a 6,00 Hz. Período, masa y energía mecánica.</p>`,
        resp: html`<p>T = 0,167 s; ${m`m = k/\omega^2 = 120/(2\pi \cdot 6)^2 = 0{,}084 \u{kg}`}. La energía necesita la amplitud, que el enunciado no da: ${m`E = \tfrac12 \cdot 120\,A^2`}.</p>` },
      { enun: html`<p>La velocidad de un MAS (0,30 kg) empieza en su máximo de 2,0 m/s y se anula por primera vez a los 0,3 s. i) Ecuación del movimiento. ii) Velocidad y aceleración en x = A/3.</p>`,
        resp: html`<p>T = 1,2 s, ω = 5,24 rad/s, ${m`A = v_{máx}/\omega = 0{,}38 \u{m}`}: ${m`x = 0{,}38\sen(5{,}24\,t)`} m. En A/3: ${m`v = v_{máx}\sqrt{8/9} = 1{,}89 \u{m/s}`}, ${m`a = -\omega^2 A/3 = -3{,}5 \u{m/s²}`}.</p>` },
      { enun: html`<p>La fuerza neta de un MAS de 0,45 kg es ${m`F(t) = 0{,}5\sen(100\pi t + \pi/4)`} (SI). Período, amplitud y energía cinética máxima.</p>`,
        resp: html`<p>T = 0,02 s; ${m`k = m\omega^2 = 4{,}44 \cdot 10^4 \u{N/m}`}; ${m`A = F_{máx}/k = 1{,}1 \cdot 10^{-5} \u{m}`}; ${m`E_{c,máx} = \tfrac12 F_{máx}A = 2{,}8 \cdot 10^{-6} \u{J}`}.</p>` },
      { enun: html`<p>En un sistema masa-resorte, ¿qué cambiaría y cuánto para: i) duplicar el período; ii) triplicar la energía; iii) reducir a la mitad la fuerza máxima; iv) quintuplicar la velocidad máxima?</p>`,
        resp: html`<p>i) Cuadruplicar la masa (o dividir k por 4). ii) Multiplicar la amplitud por √3. iii) Reducir la amplitud a la mitad. iv) Quintuplicar la amplitud (o multiplicar k/m por 25).</p>` },
      { enun: html`<p>Un deslizador de 0,5 kg en un resorte de k = 450 N/m oscila con A = 0,040 m. Rapidez máxima, rapidez en x = −0,015 m, aceleración máxima, aceleración en x = −0,015 m y energía.</p>`,
        resp: html`<p>ω = 30 rad/s: ${m`v_{máx} = 1{,}20 \u{m/s}`}; ${m`v = 30\sqrt{0{,}04^2 - 0{,}015^2} = 1{,}11 \u{m/s}`}; ${m`a_{máx} = 36 \u{m/s²}`}; ${m`a = +13{,}5 \u{m/s²}`}; E = 0,36 J.</p>`, lab: 'mas' },
      { enun: html`<p>Un oscilador con ω y A: desplazamiento y velocidad cuando Ep = Ec. Cuando x = A/2, ¿qué fracción de la energía es cinética y cuál potencial?</p>`,
        resp: html`<p>${m`x = A/\sqrt2`}, ${m`v = \omega A/\sqrt2`}. En A/2: potencial ¼ y cinética ¾.</p>` },
      { enun: html`<p>Un resorte vertical se alarga 0,5 cm al colgarle 0,70 kg. Se lo estira 0,01 m y se suelta. Ecuación x(t) con t = 0 al pasar por el equilibrio subiendo. Energía cinética en x = A/3.</p>`,
        resp: html`<p>${m`k = 1372 \u{N/m}`}, ω = 44,3 rad/s: ${m`x = 0{,}01\sen(44{,}3\,t)`} m (eje hacia arriba). E = 0,069 J; en A/3, ${m`E_c = \tfrac89 E = 0{,}061 \u{J}`}.</p>` },
      { enun: html`<p>Un péndulo simple tiene T = 0,8 s. ¿Cuánto cambia el período si se acorta el hilo 2,0 cm (g = 9,8)? Si en otro lugar el período es 0,78 s con el largo original, ¿cuánto vale g?</p>`,
        resp: html`<p>L = 15,9 cm; con 13,9 cm, T = 0,748 s (baja 0,052 s). ${m`g = 4\pi^2L/T^2 = 10{,}3 \u{m/s²}`}.</p>`, lab: 'pendulo3d' },
      { enun: html`<p>Un bloque de 0,3 kg en reposo, unido a un resorte de 250 N/m sobre un plano liso, recibe el impacto plástico de otro de 1,0 kg a 2,0 m/s. Energía del sistema, período y amplitud.</p>`,
        resp: html`<p>V = 1,54 m/s; E = 1,54 J; ${m`T = 2\pi\sqrt{1{,}3/250} = 0{,}45 \u{s}`}; A = 0,11 m.</p>`,
        sol: pasos([['Choque plástico (conserva p)', html`${M`1{,}0 \cdot 2{,}0 = 1{,}3\,V \;\Rightarrow\; V = 1{,}54 \u{m/s}`}`], ['Después oscila 1,3 kg', html`${M`E = \tfrac12 \cdot 1{,}3 \cdot 1{,}54^2 = 1{,}54 \u{J} = \tfrac12 k A^2 \;\Rightarrow\; A = 0{,}11 \u{m}`}`]]) },
      { enun: html`<p>Un cuerpo colgado de un resorte oscila con T = 2 s; al agregarle 1,0 kg, T = 3 s. Masa inicial.</p>`, resp: html`<p>${m`\frac{9}{4} = \frac{m + 1}{m} \Rightarrow m = 0{,}8 \u{kg}`}</p>` },
      { enun: html`<p>Un punto recorre una circunferencia de 20 cm en T = 2 s. Ecuación de su proyección sobre un diámetro si, al empezar a contar el tiempo, la proyección está por primera vez en la mitad del radio (habiendo partido del centro).</p>`, resp: html`<p>${m`x = 0{,}2\sen\left(\pi t + \frac{\pi}{6}\right)`} m.</p>` },
      { enun: html`<p>Un resorte se alarga 2 cm con 8 N. Se lo separa 2 cm del equilibrio con ese peso colgado. Período.</p>`, resp: html`<p>${m`T = 2\pi\sqrt{\Delta l/g} = 2\pi\sqrt{0{,}02/9{,}8} = 0{,}28 \u{s}`} (no depende de los 2 cm de amplitud).</p>` },
      { enun: html`${esp('Electrónica / Eléctrica')}<p>1) Componente de 0,05 kg en un resorte de 20 N/m con energía potencial máxima 0,01 J: amplitud. 2) Cristal de 10 MHz: frecuencia angular. 3) Disipador de 0,2 kg que debe oscilar a 2 Hz: k.</p>`,
        resp: html`<p>1) ${m`A = \sqrt{2E/k} = 3{,}2 \u{cm}`} (con esos k y m, ω = 20 rad/s, no 100). 2) ${m`\omega = 2\pi f = 6{,}3 \cdot 10^7 \u{rad/s}`}; la amplitud no se puede obtener sin la energía. 3) ${m`k = m(2\pi f)^2 = 31{,}6 \u{N/m}`}.</p>` },
      { enun: html`${esp('Mecánica / Civil')}<p>1) Disco de 937 g con T = 4,6 s y A = 26,8 cm: v y a máximas; v y a un quinto de período después de pasar por el equilibrio; fuerza. 2) Resorte que se alarga 1 cm con 5 kg; con 20 kg oscila con A = 4 cm: frecuencia. 3) Partícula de 2,4 g, T = 1/6 s, A = 4 cm: Ec en el equilibrio. 4) a = 1,9 cm/s² a 0,48 cm del centro: período. 6) Suspensión de k = 500 N/m y 10 kg comprimida 0,1 m: T, f, E y v máxima.</p>`,
        resp: html`<p>1) 0,37 m/s y 0,50 m/s²; a T/5 (72°): v = 0,11 m/s, a = −0,48 m/s², F = −0,45 N. 2) ${m`k = 4900 \u{N/m}`}, f = 2,5 Hz. 3) ${m`2{,}7 \cdot 10^{-3} \u{J}`}. 4) ω = 1,99 rad/s, T = 3,2 s. 6) T = 0,89 s, f = 1,13 Hz, E = 2,5 J, v = 0,71 m/s.</p>` }
    ]
  });

  // ---------------------------------------------------------------- TP 12
  NEW.tp({
    id: 'tp12', n: 12, sec: 'ondas', title: 'Elasticidad',
    sub: 'Tensión, deformación, módulo de Young, rotura, energía elástica y el alambre como resorte.',
    lecciones: ['w1'],
    problemas: [
      { enun: html`<p>¿Qué diámetro mínimo debe tener un cable de acero con esfuerzo de rotura ${m`7{,}85 \cdot 10^8 \u{N/m²}`} para soportar ${m`9{,}86 \cdot 10^3 \u{N}`}?</p>`, resp: html`<p>${m`A = W/\sigma_r = 1{,}26 \cdot 10^{-5} \u{m²}`} → D = 4,0 mm.</p>`, lab: 'traccion' },
      { enun: html`<p>Un hombre de 686 N cuelga de un cable de acero de 4 m, D = 2 mm, ${m`E = 2{,}16 \cdot 10^{11} \u{N/m²}`}. Alargamiento.</p>`,
        resp: html`<p>${m`\Delta l = \frac{W l}{A E} = \frac{686 \cdot 4}{3{,}14 \cdot 10^{-6} \cdot 2{,}16 \cdot 10^{11}} = 4{,}0 \u{mm}`}</p>` },
      { enun: html`<p>Al elevar un bloque de ${m`10^4 \u{N}`} con un cable de 2 m, A = 0,1 cm² y ${m`E = 2 \cdot 10^{11}`}, el cable se alarga 14 mm. Aceleración (g = 10).</p>`,
        resp: html`<p>${m`T = EA\frac{\Delta l}{l} = 14\,000 \u{N}`} → ${m`a = \frac{14\,000 - 10\,000}{1000} = 4 \u{m/s²}`}.</p>` },
      { enun: html`<p>¿Cuánto se comprime por su propio peso una columna de 30 m, ρ = 2,7 g/cm³ y ${m`E = 10^{11}`}? (g = 10)</p>`,
        resp: html`<p>Cada tramo soporta el peso de lo que tiene encima: ${m`\Delta h = \frac{\rho g h^2}{2E} = 0{,}12 \u{mm}`}.</p>` },
      { enun: html`<p>Un alambre de 5 m, A = 0,04 cm² y ${m`E = 2{,}46 \cdot 10^6 \u{N/cm²}`} sostiene un bloque de 2 N que oscila verticalmente. Período (g = 10).</p>`,
        resp: html`<p>${m`k = \frac{EA}{l} = 1{,}97 \cdot 10^4 \u{N/m}`}; ${m`T = 2\pi\sqrt{0{,}2/k} = 0{,}020 \u{s}`}.</p>` },
      { enun: html`<p>Cobre (8 cm, ${m`E_1 = 11{,}8 \cdot 10^{10}`}) y acero (4 cm, ${m`E_2 = 21{,}6 \cdot 10^{10}`}), misma sección y misma tracción. Razón ${m`\Delta l_1/\Delta l_2`}.</p>`, resp: html`<p>${m`\frac{l_1/E_1}{l_2/E_2} = 3{,}66`}</p>` },
      { enun: html`<p>La densidad de energía elástica de un alambre es ${m`2 \cdot 10^5 \u{J/m³}`} con deformación ${m`2 \cdot 10^{-3}`}. Módulo de Young.</p>`, resp: html`<p>${m`w = \tfrac12 E\varepsilon^2 \Rightarrow E = 10^{11} \u{N/m²}`}</p>` },
      { enun: html`<p>Un alambre de 36 g y 1 m (${m`E = 11{,}8 \cdot 10^{10}`}) se estira 1 mm con 500 N. Densidad.</p>`, resp: html`<p>${m`A = \frac{F l}{E\Delta l} = 4{,}24 \cdot 10^{-6} \u{m²}`} → ${m`\rho = \frac{m}{Al} = 8{,}5 \cdot 10^3 \u{kg/m³}`} (cobre).</p>` },
      { enun: html`<p>Una esferita de 9,81 N gira en un plano vertical atada a un alambre de hierro de 50 cm, D = 1 mm y ${m`\sigma_r = 2{,}94 \cdot 10^8`}. Máxima frecuencia sin romperlo.</p>`,
        resp: html`<p>${m`T_{máx} = \sigma_r A = 231 \u{N}`}. Abajo: ${m`231 = 9{,}81 + 1 \cdot \omega^2 \cdot 0{,}5`} → ω = 21 rad/s → f = 3,3 Hz.</p>` }
    ]
  });

  // ---------------------------------------------------------------- TP 13
  NEW.tp({
    id: 'tp13', n: 13, sec: 'fluidos', title: 'Hidrostática',
    sub: 'Flotación, empuje, manómetros y barómetros, cuerpos entre dos líquidos, globos y tubos en U.',
    lecciones: ['f1', 'f2'],
    videos: [V('Vq4cBiUfwvA', 'TP 14 (2021) · ejercicio 1'), V('ia0Hs-Sh5eU', 'TP 14 (2021) · ejercicio 2'), V('wF7NgX0oY2k', 'TP 14 (2021) · ejercicio 3'), V('kNKsMmWIeG8', 'TP 14 (2021) · ejercicio 4'), V('ig9_BncQcFk', 'TP 14 (2021) · ejercicio 5')],
    intro: html`<div class="note">Mecánica/Civil: obligatorios del 1 al 11.</div>`,
    problemas: [
      { enun: html`<p>Una madera de 0,5 g/cm³ flota con el 30 % de su volumen sumergido. Densidad del líquido. ¿Depende de la forma?</p>`, resp: html`<p>${m`\rho_L = 0{,}5/0{,}3 = 1{,}67 \u{g/cm³}`}. No depende de la forma: solo de las densidades.</p>`, lab: 'arquimedes3d' },
      { enun: html`<p>Una esfera de plomo (11,3 g/cm³) de 1 cm de radio cuelga sumergida en agua. Tensión de la cuerda.</p>`,
        resp: html`<p>V = 4,19 cm³: peso 0,464 N, empuje 0,041 N → T = 0,42 N.</p>` },
      { enun: html`<p>¿Qué peso mínimo hay que agregar a un cubo de plástico (0,7 g/cm³, 5 cm de lado) para hundirlo completamente en agua?</p>`, resp: html`<p>El empuje total es el de 125 g de agua; el cubo pesa 87,5 g: faltan 37,5 g → 0,37 N.</p>` },
      { enun: html`<p>Presión del gas en un recipiente conectado a un manómetro con agua (h₁ = 7 cm), alcohol (h₂ = 10 cm, 0,73 g/cm³) y mercurio (h₃ = 4 cm, 13,63 g/cm³).</p>`,
        resp: html`<p>Recorriendo el manómetro desde el extremo abierto: ${m`p_{gas} = p_{atm} + \rho_{Hg} g h_3 + \rho_{alc} g h_2 - \rho_{ag} g h_1`} = ${m`p_{atm} + 5{,}37 \u{kPa}`} (≈ 106,7 kPa absoluta).</p>`,
        sol: pasos([['La regla', html`<p>Al bajar dentro de un líquido la presión aumenta ${m`\rho g h`}; al subir, disminuye. Se recorre el tubo desde el gas hasta la atmósfera sumando y restando.</p>`], ['Cuenta', html`${M`p_{man} = 13\,630 \cdot 9{,}8 \cdot 0{,}04 + 730 \cdot 9{,}8 \cdot 0{,}10 - 1000 \cdot 9{,}8 \cdot 0{,}07 = 5343 + 715 - 686 = 5372 \u{Pa}`}`]]), lab: 'tanque' },
      { enun: html`<p>En el manómetro de mercurio de la figura, la rama abierta está 24 cm más alta que la del gas. Presión absoluta del gas (p_atm = 76 cmHg, g = 10).</p>`, resp: html`<p>100 cmHg: ${m`13\,600 \cdot 10 \cdot 1{,}00 = 136 \u{kPa}`}.</p>` },
      { enun: html`<p>Un bloque de 2000 cm³ y 700 g está sumergido en agua, atado al fondo con una cuerda vertical AB. Tensión.</p>`, resp: html`<p>${m`T = E - P = 19{,}6 - 6{,}9 = 12{,}7 \u{N}`} (13 N con g = 10).</p>` },
      { enun: html`<p>Un cuerpo flota en la interfaz de dos líquidos (D₁ = 1000 arriba, D₂ = 3000 abajo) con el 10 % de su volumen en el líquido 1. Su densidad.</p>`, resp: html`<p>${m`\rho = 0{,}1 \cdot 1000 + 0{,}9 \cdot 3000 = 2800 \u{kg/m³}`}</p>` },
      { enun: html`<p>Dos esferas de igual volumen (900 y 1700 kg/m³), unidas por una cuerda, están en equilibrio sumergidas en un líquido. Densidad del líquido.</p>`, resp: html`<p>Peso total = empuje total: ${m`\rho_L = \frac{900 + 1700}{2} = 1300 \u{kg/m³}`}.</p>` },
      { enun: html`<p>Un globo de 1 m³ con helio (0,1 kg/m³) está atado a un bloque de 1100 kg/m³ y 0,005 m³ sumergido en agua, en equilibrio. Peso del material del globo (aire 1,2 kg/m³).</p>`,
        resp: html`<p>El bloque «pesa» en el agua ${m`(1100 - 1000) \cdot 9{,}8 \cdot 0{,}005 = 4{,}9 \u{N}`}. Globo: ${m`11{,}76 - 0{,}98 - W = 4{,}9`} → W = 5,9 N.</p>` },
      { enun: html`<p>Dos bloques de igual volumen (10 N y 40 N), sumergidos en agua: el 1 tira hacia arriba de una cuerda que pasa por una polea en el fondo y sostiene al 2 sobre un plano liso de 60°. Volumen de cada bloque.</p>`,
        resp: html`<p>${m`\rho g V - 10 = (40 - \rho g V)\sen60°`} → ${m`\rho g V = 23{,}9 \u{N}`} → V ≈ 2,4 L.</p>` },
      { enun: html`<p>En un tubo en U con agua se vierte una columna de 6 cm de querosene (820 kg/m³). Diferencia h entre las superficies libres.</p>`, resp: html`<p>${m`h_{agua} = 0{,}82 \cdot 6 = 4{,}92 \u{cm}`} → h = 1,1 cm.</p>` },
      { enun: html`${esp('Electrónica / Eléctrica')}<p>1) Sensor a 1 m del fondo de un tanque de 5 m. 2) Sistema de 0,02 m³ y 15 kg en agua. 3) Generador de 200 kg y 0,25 m³: % sumergido. 4) Módulo de 0,003 m³ y 2,5 kg en refrigerante de 900 kg/m³. 5) Cable a 200 m en el mar (1025 kg/m³). 6) Contenedor que soporta 200 kPa: profundidad máxima.</p>`,
        resp: html`<p>1) 39,2 kPa manométrica. 2) Flota (empuje máximo 196 N &gt; 147 N); flotando, el empuje vale 147 N. 3) 80 %. 4) 26,5 N. 5) 2,11 MPa absoluta. 6) 20,4 m si 200 kPa es manométrica; 10,1 m si es absoluta.</p>` },
      { enun: html`${esp('Sistemas')}<p>1) ¿A qué profundidad en agua de mar (1,02 g/cm³) la presión es tres veces la atmosférica? 2) Un bloque flota con el 20 % fuera del agua: densidad.</p>`, resp: html`<p>1) ${m`\rho g h = 2 \u{atm}`} → h = 20,3 m. 2) 800 kg/m³.</p>` }
    ]
  });

  // ---------------------------------------------------------------- TP 14
  NEW.tp({
    id: 'tp14', n: 14, sec: 'fluidos', title: 'Hidrodinámica',
    sub: 'Caudal, continuidad, Bernoulli, Torricelli, Venturi, Pitot y sifones.',
    lecciones: ['f3', 'f4'],
    problemas: [
      { enun: html`<p>Un tanque con 1 m de agua sobre un caño de 1 cm de diámetro llena un recipiente de 50 L. ¿En qué tiempo?</p>`,
        resp: html`<p>${m`v = \sqrt{2g \cdot 1} = 4{,}43 \u{m/s}`}; ${m`Q = 3{,}5 \cdot 10^{-4} \u{m³/s}`}; t ≈ 144 s (2,4 min).</p>`, lab: 'torricelli' },
      { enun: html`<p>Un líquido de 0,5 g/cm³ circula a 2 L/s por una conducción horizontal de 1,50 cm que se estrecha a 0,5 cm. Desnivel h en el manómetro de mercurio.</p>`,
        resp: html`<p>v₁ = 11,3 m/s, v₂ = 102 m/s; ${m`\Delta p = 2{,}56 \cdot 10^6 \u{Pa}`}; ${m`h = \frac{\Delta p}{(\rho_{Hg} - \rho)g} \approx 20 \u{m}`} (un valor irreal: con esos datos el caudal es enorme para ese caño).</p>`, lab: 'venturi' },
      { enun: html`<p>Una cañería de 2,0 cm lleva 0,3 L/s de agua a ${m`2{,}0 \cdot 10^5 \u{Pa}`}. En un tramo con sarro el radio se reduce a la mitad. Presión en la obstrucción.</p>`,
        resp: html`<p>v₁ = 0,95 m/s, v₂ = 3,82 m/s: ${m`p_2 = 2{,}0 \cdot 10^5 - \tfrac12 \cdot 1000(3{,}82^2 - 0{,}95^2) = 1{,}93 \cdot 10^5 \u{Pa}`}.</p>`,
        sol: pasos([['Continuidad: radio a la mitad, área a la cuarta parte', html`${M`v_1 = \frac{0{,}3 \cdot 10^{-3}}{\pi \cdot 0{,}01^2} = 0{,}95 \u{m/s} \qquad v_2 = 4v_1 = 3{,}82 \u{m/s}`}`], ['Bernoulli horizontal', html`${M`p_2 = p_1 - \tfrac12\rho(v_2^2 - v_1^2) = 2{,}0 \cdot 10^5 - 6{,}8 \cdot 10^3 = 1{,}93 \cdot 10^5 \u{Pa}`}`]]), lab: 'venturi' },
      { enun: html`<p>En A (3,5 cm de diámetro) el agua va a 0,8 m/s con 4 atm. La cañería sube 5 m hasta B (5 cm), donde hay un tubo vertical abierto. Altura h del agua en el tubo.</p>`,
        resp: html`<p>${m`v_B = 0{,}39 \u{m/s}`}; ${m`p_B = p_A + \tfrac12\rho(v_A^2 - v_B^2) - \rho g\,5`} = 3,57·10⁵ Pa absoluta → ${m`h = \frac{p_B - p_{atm}}{\rho g} = 26 \u{m}`}.</p>` },
      { enun: html`<p>Pasan 2 m³/min por un tubo horizontal. Velocidad donde el diámetro es a) 10 cm; b) 5 cm.</p>`, resp: html`<p>a) 4,24 m/s. b) 17,0 m/s.</p>` },
      { enun: html`<p>Un agujero en un tanque está 16 m bajo la superficie y pierde ${m`2{,}5 \cdot 10^{-3} \u{m³/min}`}. a) Velocidad de salida. b) Diámetro del agujero.</p>`, resp: html`<p>a) 17,7 m/s. b) A = 2,35 mm² → d = 1,7 mm. (El enunciado dice mm³/min; con m³/min da un resultado razonable.)</p>` },
      { enun: html`<p>Un tubo de 10 cm se reduce a 5 cm; las presiones son ${m`8 \cdot 10^4`} y ${m`6 \cdot 10^4 \u{Pa}`}. Caudal.</p>`,
        resp: html`<p>${m`2 \cdot 10^4 = \tfrac12 \cdot 1000 \cdot 15\,v_1^2`} → v₁ = 1,63 m/s → Q = 12,8 L/s.</p>`,
        sol: pasos([['Continuidad', html`${M`v_2 = v_1\left(\frac{10}{5}\right)^2 = 4v_1`}`], ['Bernoulli', html`${M`p_1 - p_2 = \tfrac12\rho(16 - 1)v_1^2 \;\Rightarrow\; v_1 = \sqrt{\frac{2 \cdot 2 \cdot 10^4}{1000 \cdot 15}} = 1{,}63 \u{m/s}`}${M`Q = \pi(0{,}05)^2 \cdot 1{,}63 = 1{,}28 \cdot 10^{-2} \u{m³/s}`}`]]) },
      { enun: html`<p>Se bombea agua del río Vipos (200 m) a Potrero (1500 m) por un caño de 15 cm. a) Presión mínima de bombeo. b) Velocidad si se bombean 3300 m³ por día. c) Presión adicional para ese flujo.</p>`,
        resp: html`<p>a) ${m`\rho g \Delta h = 1{,}27 \cdot 10^7 \u{Pa}`} (≈ 126 atm manométricas). b) 2,16 m/s. c) ${m`\tfrac12\rho v^2 = 2{,}3 \u{kPa}`} (sin contar pérdidas por fricción).</p>` },
      { enun: html`<p>Un Venturi con gasolina (700 kg/m³), radios 2 cm y 1 cm, marca ${m`p_1 - p_2 = 21 \u{kPa}`}. Caudal.</p>`, resp: html`<p>${m`21\,000 = \tfrac12 \cdot 700 \cdot 15 v_1^2`} → v₁ = 2 m/s → ${m`Q = 2{,}5 \cdot 10^{-3} \u{m³/s}`}.</p>`, lab: 'venturi' },
      { enun: html`<p>Un tubo de Pitot con mercurio marca Δh = 5 cm en aire (1,25 kg/m³). Velocidad del aire.</p>`, resp: html`<p>${m`\Delta p = 13\,600 \cdot 9{,}8 \cdot 0{,}05 = 6664 \u{Pa}`} → ${m`v = \sqrt{2\Delta p/\rho_{aire}} = 103 \u{m/s}`}.</p>` },
      { enun: html`<p>Un sifón descarga agua 1 m por debajo de la superficie del tanque. a) Velocidad de salida. b) Altura máxima del punto alto del sifón sobre la superficie.</p>`, resp: html`<p>a) 4,43 m/s. b) Para que la presión arriba no caiga a cero: ${m`y \le \frac{p_{atm}}{\rho g} - h = 10{,}3 - 1 = 9{,}3 \u{m}`}.</p>` },
      { enun: html`<p>Un tanque lleno hasta h₀ se perfora a una altura h del fondo. ¿A qué distancia cae el chorro?</p>`, resp: html`<p>${m`x = 2\sqrt{h(h_0 - h)}`}</p>`, lab: 'torricelli' },
      { enun: html`<p>Un recipiente de 20 cm de agua: ¿a qué altura hay que perforarlo para que el chorro llegue lo más lejos? ¿Cuánto llega?</p>`, resp: html`<p>A la mitad, 10 cm; llega a 20 cm del recipiente.</p>`, lab: 'torricelli' }
    ]
  });
})();
