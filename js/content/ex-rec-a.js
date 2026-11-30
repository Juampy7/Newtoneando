/* Recuperatorios del primer parcial 2022 (carpeta «Parciales resueltos» de la cátedra). */
(function () {
  const { html, m, M, pasos } = NEW;

  NEW.examen({
    id: 'p1-2022-rec2', parc: 'p1', tipo: 'recup', orden: 11, fecha: '2022-08-01', short: '2022 · 2.º recuperatorio',
    title: 'Segundo recuperatorio del primer parcial · 2022', sub: 'Paquete lanzado desde un avión y bloque colgante que arrastra a otro por un plano inclinado con rozamiento.',
    temas: ['Tiro horizontal', 'Polea y plano inclinado', 'Rozamiento'],
    nota: 'Los resultados coinciden con la resolución de la cátedra (con pequeñas diferencias de redondeo).',
    problemas: [
      { titulo: 'Paquete desde un avión', lab: 'tiro3d',
        enun: html`<p>Un avión que se desplaza a 350 km/h (manteniendo su altitud constante a 4000 m) debe dejar caer un paquete para que lo reciba un grupo que lo espera en un lugar ubicado a 1000 m de altitud. a) ¿A qué distancia del grupo (medida horizontalmente) debe soltar el paquete? b) ¿Cuánto tarda en caer? c) ¿Con qué velocidad es recibido?</p>`,
        resp: html`<p>a) 2,40 km (2401 m con la cátedra). b) 24,7 s. c) 261 m/s (260,9 con la cátedra).</p>`,
        sol: pasos([['Datos', html`${M`v_x = \frac{350}{3{,}6} = 97{,}2 \u{m/s} \qquad \Delta h = 4000 - 1000 = 3000 \u{m}`}`], ['Tiempo de caída (tiro horizontal)', html`${M`t = \sqrt{\frac{2\,\Delta h}{g}} = \sqrt{\frac{6000}{9{,}8}} = 24{,}7 \u{s}`}`], ['Distancia y velocidad de llegada', html`${M`D = v_x t = 97{,}2 \cdot 24{,}7 \approx 2{,}40 \cdot 10^{3} \u{m}`}${M`v_y = g t = 242 \u{m/s} \qquad v = \sqrt{97{,}2^2 + 242^2} = 261 \u{m/s}`}`]]) },
      { titulo: 'Bloque colgante y bloque en el plano con roce', lab: 'poleas',
        enun: html`<p>En la figura el sistema acelera a 2 m/s². Es ${m`m_1 = 6 \u{kg}`} (cuelga) y ${m`m_2 = 4 \u{kg}`} (sube por un plano de 37°); ${m`g = 9{,}8 \u{m/s²}`}. Determine: a) el coeficiente de rozamiento en el plano inclinado; b) la tensión de la cuerda; c) el tiempo que tarda en recorrer 2 m la masa 1 si parte del reposo.</p>`,
        resp: html`<p>a) 0,49. b) 46,8 N. c) 1,41 s.</p>`,
        sol: pasos([['Bloque 1 (cuelga)', html`${M`m_1 g - T = m_1 a \;\Rightarrow\; T = 6\,(9{,}8 - 2) = 46{,}8 \u{N}`}`], ['Bloque 2 (sube por el plano)', html`${M`T - f_r - m_2 g\sen37° = m_2 a \;\Rightarrow\; f_r = 46{,}8 - 23{,}6 - 8 = 15{,}2 \u{N}`}`], ['Coeficiente de roce', html`${M`N = m_2 g\cos37° = 31{,}3 \u{N} \qquad \mu = \frac{15{,}2}{31{,}3} = 0{,}49`}`], ['c) MRUV desde el reposo', html`${M`\Delta x = \tfrac12 a t^2 \;\Rightarrow\; t = \sqrt{\frac{2 \cdot 2}{2}} = 1{,}41 \u{s}`}`]]) }
    ]
  });

  NEW.examen({
    id: 'p1-2022-rec3', parc: 'p1', tipo: 'recup', orden: 12, fecha: '2022-08-15', short: '2022 · 3.er recuperatorio',
    title: 'Tercer recuperatorio del primer parcial · 2022', sub: 'Proyectil desde una montaña, dos bloques en un doble plano liso y un cajón sobre la plataforma de una camioneta.',
    temas: ['Tiro oblicuo', 'Polea y planos inclinados', 'Rozamiento estático y dinámico'],
    nota: 'Los enunciados son los de la cátedra. Las respuestas de los problemas 2 y 3 coinciden con la resolución; las del problema 1 son propias (g = 9,8 m/s²).',
    problemas: [
      { titulo: 'Proyectil desde una montaña', lab: 'tiro3d',
        enun: html`<p>Se dispara un proyectil desde la cima de una montaña de 150 m de altura con una velocidad inicial de 180 m/s formando un ángulo de 30° por encima de la horizontal. Despreciando la resistencia del aire, calcular: a) la distancia horizontal desde el cañón al punto de caída; b) la altura máxima alcanzada por el proyectil; c) el tiempo de vuelo.</p>`,
        resp: html`<p>a) 3,10 km. b) 563 m sobre el suelo (413 m sobre la cima). c) 19,9 s.</p>`,
        sol: pasos([['Componentes', html`${M`v_{0x} = 180\cos30° = 155{,}9 \u{m/s} \qquad v_{0y} = 180\sen30° = 90 \u{m/s}`}`], ['c) Tiempo de vuelo: llega al pie de la montaña (y = −150 m)', html`${M`-150 = 90\,t - 4{,}9\,t^2 \;\Rightarrow\; 4{,}9\,t^2 - 90\,t - 150 = 0 \;\Rightarrow\; t = 19{,}9 \u{s}`}`], ['a) Alcance', html`${M`D = v_{0x}\,t = 155{,}9 \cdot 19{,}9 = 3{,}10 \cdot 10^{3} \u{m}`}`], ['b) Altura máxima', html`${M`h = \frac{v_{0y}^2}{2g} = \frac{90^2}{19{,}6} = 413 \u{m} \text{ sobre la cima } \Rightarrow 563 \u{m} \text{ sobre el suelo}`}`]]) },
      { titulo: 'Dos bloques en planos opuestos', lab: 'poleas',
        enun: html`<p>Para el sistema de la figura, suponer que los cuerpos deslizan sin fricción y que la polea tiene masa despreciable. Un bloque de 5 kg está en un plano de 30° y uno de 3 kg en un plano de 45°, unidos por una cuerda. Calcular: a) la aceleración del sistema; b) la tensión de la cuerda; c) el tiempo que demoran los bloques en avanzar 2 metros.</p>`,
        resp: html`<p>a) 0,46 m/s² (el bloque de 5 kg baja). b) 22,2 N. c) 2,95 s.</p>`,
        sol: pasos([['Quién gana', html`${M`m_1 g\sen30° = 24{,}5 \u{N} \;>\; m_2 g\sen45° = 20{,}8 \u{N}`}`], ['Aceleración', html`${M`a = \frac{24{,}5 - 20{,}8}{5 + 3} = 0{,}46 \u{m/s²}`}`], ['Tensión (bloque de 3 kg)', html`${M`T = 20{,}8 + 3 \cdot 0{,}46 = 22{,}2 \u{N}`}`], ['Tiempo para 2 m', html`${M`t = \sqrt{\frac{2 \cdot 2}{0{,}46}} = 2{,}95 \u{s}`}`]]) },
      { titulo: 'Cajón sobre la camioneta', lab: 'plano',
        enun: html`<p>Una camioneta transporta un cajón de 20 kg. El cajón no está sujeto a la plataforma, pero el coeficiente de rozamiento estático entre ambos es 0,7 y el dinámico 0,65 (${m`g = 10 \u{m/s²}`}). Estudie la dinámica del cajón determinando la fuerza de rozamiento entre el cajón y la plataforma y la aceleración del cajón cuando la aceleración de la camioneta vale: 1) está parada; 2) 3 m/s²; 3) 7 m/s²; 4) 8 m/s². 5) ¿Cuál es la máxima aceleración con la que puede arrancar la camioneta en un semáforo, sobre una calle horizontal, para que el cajón no deslice hacia atrás? 6) Indique, en cada caso, la aceleración del cajón respecto del conductor.</p>`,
        resp: html`<p>1) f = 0, a = 0. 2) f = 60 N, a = 3 m/s². 3) f = 140 N (justo en el límite), a = 7 m/s². 4) desliza: f = 130 N, a = 6,5 m/s². 5) 7 m/s². 6) 0, 0, 0 y −1,5 m/s² (el cajón se atrasa respecto de la cabina).</p>`,
        sol: pasos([['Rozamiento estático máximo', html`${M`f_{e,\max} = \mu_e m g = 0{,}7 \cdot 20 \cdot 10 = 140 \u{N}`}`], ['El cajón acelera con la camioneta si hace falta m·a ≤ 140 N', html`${M`a = 3\;\Rightarrow\; f = 20 \cdot 3 = 60 \u{N} \qquad a = 7\;\Rightarrow\; f = 140 \u{N} \text{ (límite)}`}`], ['Con 8 m/s² no alcanza el estático: desliza', html`${M`f_d = \mu_d m g = 130 \u{N} \qquad a_c = \frac{130}{20} = 6{,}5 \u{m/s²}`}`], ['Máxima aceleración sin deslizar', html`${M`a_{\max} = \mu_e g = 7 \u{m/s²}`}`], ['Respecto del conductor', html`${M`a_{rel} = 6{,}5 - 8 = -1{,}5 \u{m/s²}`}`]]) }
    ]
  });
})();
