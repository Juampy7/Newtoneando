/* Simuladores que pasaron a 3D: movimiento circular, plano inclinado, poleas, presión hidrostática y Torricelli.
   Mantienen los mismos identificadores que tenían en 2D, así que las lecciones y los TP los siguen citando igual. */
(function () {
  'use strict';
  const { $, $$, fmt, shell, slider, controls, scene3d, readout, theme } = window.LAB;
  const LABS = window.LABS;
  const g = 9.8, rad = d => d * Math.PI / 180;

  // cilindro fino que une dos puntos (cuerdas, varillas)
  const link = (T3, mesh, a, b) => {
    const d = new T3.Vector3().subVectors(b, a), L = d.length();
    mesh.visible = L > 1e-4;
    if (!mesh.visible) return;
    mesh.position.copy(a).addScaledVector(d, 0.5);
    mesh.scale.y = L;
    mesh.quaternion.setFromUnitVectors(new T3.Vector3(0, 1, 0), d.normalize());
  };
  const thin = (S, color, r) => { const m = new S.T3.Mesh(new S.T3.CylinderGeometry(r || 0.02, r || 0.02, 1, 8), S.mat(color)); S.scene.add(m); return m; };
  const lineOf = (T3, pts, color, dashed) => {
    const geo = new T3.BufferGeometry().setFromPoints(pts);
    const l = new T3.Line(geo, dashed ? new T3.LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.08 }) : new T3.LineBasicMaterial({ color }));
    if (dashed) l.computeLineDistances();
    return l;
  };
  const clampScale = (val, k, max) => { const a = Math.abs(val); return a < 1e-9 ? 1 : Math.min(max, k * a) / a; };

  // ============================================================ Movimiento circular (3D)
  LABS.circular = {
    title: 'Movimiento circular: MCU y MCUV (3D)', sec: 'cinematica', d3: true,
    desc: 'Una partícula en una circunferencia con aceleración angular opcional. Mirá la velocidad tangencial, la aceleración centrípeta, la tangencial y el vector velocidad angular sobre el eje. Se gira arrastrando.',
    mount(el) {
      el.innerHTML = shell('Movimiento circular', 'v es tangente · aₙ apunta al centro · aₜ solo si cambia la rapidez · ω por la regla de la mano derecha',
        '<div class="lab-grid"><div class="mc-scene"></div><div class="lab-side">' +
        slider('R', 'Radio R', 0.5, 5, 0.1, 2, 'm') + slider('w0', 'Velocidad angular inicial ω₀', -6, 6, 0.1, 1.5, 'rad/s') + slider('al', 'Aceleración angular α', -2, 2, 0.05, 0, 'rad/s²') +
        '<label class="chk"><input type="checkbox" data-k="pausa"> Pausar</label>' +
        '<p class="lab-note">Flechas: velocidad (azul), aceleración centrípeta (roja), aceleración tangencial (verde) y velocidad angular ω (naranja, sobre el eje: hacia arriba si gira en sentido antihorario visto desde arriba).</p></div></div><div class="mc-read"></div>');
      const S = scene3d($(el, '.mc-scene'), { cam: [0, 6, 9], target: [0, 0.6, 0], grid: 16, gridStep: 1, floor: 60, shadow: 12 });
      if (!S) return;
      const T3 = S.T3, T = theme(el);
      const ball = S.ball(0.2, T.c.o);
      const post = S.cyl(0.04, 0.04, 1, T.dark ? '#8a93a3' : '#6b7280'); post.position.y = 0.5;
      let ring = null, radius = lineOf(T3, [new T3.Vector3(), new T3.Vector3(1, 0, 0)], T.dark ? '#cfd6e4' : '#4b5563', true);
      S.scene.add(radius);
      const aV = S.fatArrow(T.c.b, 0.8), aN = S.fatArrow(T.c.r, 0.8), aT = S.fatArrow(T.c.g, 0.8), aW = S.fatArrow(T.c.o, 1);
      const read = readout($(el, '.mc-read'), [['t', 't', 's'], ['th', 'θ recorrido', 'rad'], ['vu', 'Vueltas', ''], ['w', 'ω', 'rad/s'], ['vt', 'v = ωR', 'm/s'], ['an', 'aₙ = ω²R', 'm/s²'], ['at', 'aₜ = αR', 'm/s²'], ['a', '|a| total', 'm/s²'], ['T', 'Período (si MCU)', 's']]);
      let v = null, t = 0;
      const build = () => {
        if (ring) { S.scene.remove(ring); ring.geometry.dispose(); }
        const pts = []; for (let i = 0; i <= 128; i++) { const a = i / 128 * Math.PI * 2; pts.push(new T3.Vector3(v.R * Math.cos(a), 0.02, -v.R * Math.sin(a))); }
        ring = lineOf(T3, pts, T.dark ? '#7f8aa3' : '#6b7280'); S.scene.add(ring);
        S.frameTo([0, v.R * 0.9 + 2.2, v.R * 1.5 + 3.2], [0, 0.4, 0]);
      };
      S.onFrame = dt => {
        if (!v) return;
        if (!v.pausa) t += dt;
        const th = v.w0 * t + v.al * t * t / 2, w = v.w0 + v.al * t, R = v.R;
        const vt = w * R, an = w * w * R, at = v.al * R;
        const rh = [Math.cos(th), 0, -Math.sin(th)], tg = [-Math.sin(th), 0, -Math.cos(th)];
        const p = [R * rh[0], 0.2, R * rh[2]];
        ball.position.set(p[0], p[1], p[2]);
        radius.geometry.setFromPoints([new T3.Vector3(0, 0.2, 0), new T3.Vector3(p[0], p[1], p[2])]); radius.computeLineDistances();
        aV.userData.set(p, [tg[0] * vt, 0, tg[2] * vt], clampScale(vt, 0.4, 4.5));
        aN.userData.set(p, [-rh[0] * an, 0, -rh[2] * an], clampScale(an, 0.4, 4.5));
        aT.userData.set(p, [tg[0] * at, 0, tg[2] * at], clampScale(at, 0.4, 4.5));
        aW.userData.set([0, 0, 0], [0, w, 0], clampScale(w, 0.6, 3.2));
        post.scale.y = Math.max(0.05, Math.min(3.2, 0.6 * Math.abs(w)) + 0.3); post.position.y = post.scale.y / 2;
        read({ t, th, vu: th / (2 * Math.PI), w, vt, an, at, a: Math.hypot(an, at), T: v.al === 0 && v.w0 ? 2 * Math.PI / Math.abs(v.w0) : NaN });
      };
      const get = controls(el, (nv, k) => { v = nv; if (k !== 'pausa') { t = 0; } if (k === 'R' || !ring) build(); });
      v = get(); build();
    }
  };

  // ============================================================ Plano inclinado con rozamiento (3D)
  LABS.plano = {
    title: 'Plano inclinado con rozamiento (3D)', sec: 'dinamica', d3: true,
    desc: 'Un bloque sobre un plano inclinado con una fuerza aplicada. El diagrama de cuerpo libre se dibuja solo sobre el bloque y se decide si queda quieto, sube o baja. Se gira arrastrando.',
    mount(el) {
      el.innerHTML = shell('Plano inclinado', 'Ejes: x paralelo al plano (hacia arriba), y perpendicular',
        '<div class="lab-grid"><div class="pl-scene"></div><div class="lab-side">' +
        slider('m', 'Masa', 0.5, 20, 0.5, 5, 'kg') + slider('a', 'Ángulo del plano α', 0, 70, 1, 30, '°') + slider('ms', 'Coef. de rozamiento estático μₑ', 0, 1, 0.01, 0.4) + slider('md', 'Coef. de rozamiento dinámico μ_d', 0, 1, 0.01, 0.3) +
        slider('F', 'Fuerza paralela al plano (+ hacia arriba)', -100, 150, 1, 0, 'N') + slider('v0', 'Velocidad inicial (+ hacia arriba)', -8, 8, 0.5, 0, 'm/s') +
        '<button type="button" class="btn ghost sm pl-reset">Reiniciar</button> <label class="chk"><input type="checkbox" data-k="pausa"> Pausar</label></div></div><div class="pl-read"></div><p class="lab-note pl-msg"></p>');
      const S = scene3d($(el, '.pl-scene'), { cam: [2, 5, 11], target: [0, 2, 0], grid: 20, gridStep: 1, floor: 60, shadow: 14 });
      if (!S) return;
      const T3 = S.T3, T = theme(el);
      const LS = 8, X0 = -4;                                   // largo de la pendiente y posición del pie
      const wedge = new T3.Mesh(new T3.BufferGeometry(), S.mat(T.dark ? '#4a5266' : '#aab2c0', { roughness: 0.9 }));
      wedge.castShadow = wedge.receiveShadow = true; S.scene.add(wedge);
      const blk = new T3.Group(); S.scene.add(blk);
      const body = new T3.Mesh(new T3.BoxGeometry(1, 0.7, 0.9), S.mat(T.c.o)); body.castShadow = true; blk.add(body);
      const aP = S.fatArrow(T.c.r, 0.8), aN = S.fatArrow(T.c.b, 0.8), aF = S.fatArrow(T.c.g, 0.8), aA = S.fatArrow(T.c.v, 0.8);
      const read = readout($(el, '.pl-read'), [['P', 'Peso P = mg', 'N'], ['Px', 'Pₓ = P sen α', 'N'], ['N', 'Normal N = P cos α', 'N'], ['fr', 'Rozamiento', 'N'], ['a', 'Aceleración', 'm/s²'], ['v', 'Velocidad', 'm/s']]);
      let v = null, s = 3.5, vel = 0;
      const rebuild = () => {
        const al = Math.max(rad(v.a), 0.01), sh = new T3.Shape();
        sh.moveTo(0, 0); sh.lineTo(LS * Math.cos(al), 0); sh.lineTo(LS * Math.cos(al), LS * Math.sin(al)); sh.closePath();
        const geo = new T3.ExtrudeGeometry(sh, { depth: 2.4, bevelEnabled: false }); geo.translate(X0, 0, -1.2);
        wedge.geometry.dispose(); wedge.geometry = geo;
        S.frameTo([2, 3 + LS * Math.sin(al) * 0.6, 10.5], [0, 1.6 + LS * Math.sin(al) * 0.3, 0]);
      };
      const dyn = vv => {
        const al = rad(v.a), P = v.m * g, Px = P * Math.sin(al), N = P * Math.cos(al), neto0 = v.F - Px;
        let fr, a, estado;
        if (Math.abs(vv) < 1e-6) {
          if (Math.abs(neto0) <= v.ms * N) { fr = -neto0; a = 0; estado = 'quieto'; }
          else { fr = -Math.sign(neto0) * v.md * N; a = (neto0 + fr) / v.m; estado = neto0 > 0 ? 'arranca hacia arriba' : 'arranca hacia abajo'; }
        } else { fr = -Math.sign(vv) * v.md * N; a = (neto0 + fr) / v.m; estado = vv > 0 ? 'sube' : 'baja'; }
        return { P, Px, N, fr, a, estado };
      };
      S.onFrame = dt => {
        if (!v) return;
        const al = rad(v.a);
        if (!v.pausa) {
          for (let i = 0; i < 8; i++) {
            const h = dt / 8, d = dyn(vel), nv = vel + d.a * h;
            if (Math.abs(vel) > 1e-6 && Math.sign(nv) !== Math.sign(vel)) vel = 0; else vel = nv;
            s += vel * h;
            if (s < 0.6) { s = 0.6; vel = Math.max(0, vel); } if (s > LS - 0.6) { s = LS - 0.6; vel = Math.min(0, vel); }
          }
        }
        const d = dyn(vel), ca = Math.cos(al), sa = Math.sin(al), c = new T3.Vector3(X0 + s * ca - 0.37 * sa, s * sa + 0.37 * ca, 0);
        blk.position.copy(c); blk.rotation.z = al;
        const k = 2.6 / Math.max(d.P, Math.abs(v.F), d.N, 1), o = [c.x, c.y, c.z];
        aP.userData.set(o, [0, -d.P, 0], k);
        aN.userData.set(o, [-sa * d.N, ca * d.N, 0], k);
        aF.userData.set(o, [ca * d.fr, sa * d.fr, 0], Math.abs(d.fr) > 1e-3 ? k : 1);
        aA.userData.set(o, [ca * v.F, sa * v.F, 0], Math.abs(v.F) > 1e-3 ? k : 1);
        read({ P: d.P, Px: d.Px, N: d.N, fr: Math.abs(d.fr), a: d.a, v: vel });
        $(el, '.pl-msg').innerHTML = '<b>Estado: ' + d.estado + '.</b> ' + (d.estado === 'quieto' ? 'El rozamiento estático vale ' + fmt(Math.abs(d.fr), 1) + ' N, menor que su máximo μₑN = ' + fmt(v.ms * d.N, 1) + ' N.' : 'El rozamiento es dinámico: μ_d N = ' + fmt(v.md * d.N, 1) + ' N, opuesto a la velocidad.') +
          ' Sin fuerza aplicada, el bloque empieza a deslizar si α &gt; arctg μₑ = ' + fmt(Math.atan(v.ms) * 180 / Math.PI, 1) + '°. Flechas: peso (rojo), normal (azul), rozamiento (verde) y fuerza aplicada (violeta).';
      };
      const reset = () => { s = 3.5; vel = v.v0; };
      $(el, '.pl-reset').onclick = reset;
      const get = controls(el, (nv, k) => { v = nv; if (k === 'v0') vel = v.v0; if (k === 'a') rebuild(); });
      v = get(); vel = v.v0; rebuild();
    }
  };

  // ============================================================ Poleas (3D): mesa + colgante y máquina de Atwood
  LABS.poleas = {
    title: 'Bloques unidos por una cuerda y una polea (3D)', sec: 'dinamica', d3: true,
    desc: 'Un bloque sobre una mesa con rozamiento tirado por otro que cuelga, o dos bloques colgando (máquina de Atwood). Calcula aceleración y tensión y lo muestra en movimiento. Se gira arrastrando.',
    mount(el, arg) {
      el.innerHTML = shell('Sistema de bloques y polea', 'Cuerda ideal (inextensible y sin masa), polea ideal',
        '<div class="row" style="margin-bottom:8px"><div class="seg po-mode"><button type="button" data-m="mesa" class="on">Mesa + colgante</button><button type="button" data-m="atwood">Máquina de Atwood</button></div></div>' +
        '<div class="lab-grid"><div class="po-scene"></div><div class="lab-side">' +
        slider('mA', 'Masa A', 0.5, 20, 0.5, 6, 'kg') + slider('mB', 'Masa B', 0.5, 20, 0.5, 4, 'kg') + '<div class="po-mu">' + slider('mu', 'Coef. de rozamiento dinámico μ_d (mesa)', 0, 1, 0.01, 0.25) + '</div>' +
        '<button type="button" class="btn ghost sm po-reset">Reiniciar</button> <label class="chk"><input type="checkbox" data-k="pausa"> Pausar</label></div></div><div class="po-read"></div><p class="lab-note po-msg"></p>');
      const S = scene3d($(el, '.po-scene'), { cam: [2.8, 3.4, 6.0], target: [-0.9, 2.4, 0], grid: 16, gridStep: 1, floor: 60, shadow: 10 });
      if (!S) return;
      const T3 = S.T3, T = theme(el);
      let v = null, mode = arg === 'atwood' ? 'atwood' : 'mesa', x = 0, vel = 0;
      const PR = 0.45, TY = 3.0;                               // radio de la polea y altura de la mesa
      const table = S.box(4.2, 0.16, 1.6, T.dark ? '#5a4a36' : '#c4a574'); table.position.set(-1.9, TY - 0.08, 0);
      const legs = [[-3.8, 0.7], [-3.8, -0.7], [-0.1, 0.7], [-0.1, -0.7]].map(([lx, lz]) => { const l = S.box(0.12, TY - 0.16, 0.12, T.dark ? '#4a3d2c' : '#a98a5c'); l.position.set(lx, (TY - 0.16) / 2, lz); return l; });
      const pg = new T3.Group(); S.scene.add(pg);
      const disc = new T3.Mesh(new T3.CylinderGeometry(PR, PR, 0.16, 36), S.mat(T.dark ? '#9aa3b5' : '#6b7280')); disc.rotation.x = Math.PI / 2; disc.castShadow = true; pg.add(disc);
      const spoke = new T3.Mesh(new T3.BoxGeometry(PR * 1.7, 0.05, 0.2), S.mat(T.dark ? '#e6e9ee' : '#1c2430')); pg.add(spoke);
      const A = new T3.Mesh(new T3.BoxGeometry(1, 1, 1), S.mat(T.c.b)), B = new T3.Mesh(new T3.BoxGeometry(1, 1, 1), S.mat(T.c.o));
      A.castShadow = B.castShadow = true; S.scene.add(A); S.scene.add(B);
      const lA = S.label('A', '#fff', 0.5), lB = S.label('B', '#fff', 0.5);
      const rope1 = thin(S, T.dark ? '#e6e9ee' : '#222'), rope2 = thin(S, T.dark ? '#e6e9ee' : '#222');
      const aT1 = S.fatArrow(T.c.v, 0.7), aT2 = S.fatArrow(T.c.v, 0.7), aP = S.fatArrow(T.c.r, 0.7), aFr = S.fatArrow(T.c.g, 0.7);
      const read = readout($(el, '.po-read'), [['a', 'Aceleración del sistema', 'm/s²'], ['T', 'Tensión de la cuerda', 'N'], ['d', 'Recorrido', 'm'], ['v', 'Rapidez', 'm/s']]);
      const K = () => {
        if (mode === 'mesa') {
          const motor = v.mB * g, fr = v.mu * v.mA * g;
          if (motor <= fr) return { a: 0, T: motor, quieto: true, fr: motor };
          const a = (motor - fr) / (v.mA + v.mB);
          return { a, T: v.mA * a + fr, fr };
        }
        return { a: (v.mB - v.mA) * g / (v.mA + v.mB), T: 2 * v.mA * v.mB * g / (v.mA + v.mB) };
      };
      const size = m => 0.28 + 0.028 * m, SCL = 0.5, LIM = 2.2;  // 1 m del problema = 0.5 unidades
      const layout = () => {
        const sA = size(v.mA), sB = size(v.mB), d = x * SCL;
        let pc;
        if (mode === 'mesa') {
          pc = new T3.Vector3(0.3, TY, 0);
          const ax = -2.7 + d;
          A.scale.set(sA, sA, sA); A.position.set(ax, TY + sA / 2, 0);
          const bTop = TY - 0.3 - d; B.scale.set(sB, sB, sB); B.position.set(pc.x + PR, bTop - sB / 2, 0);
          link(T3, rope1, new T3.Vector3(ax + sA / 2, TY + sA / 2, 0), new T3.Vector3(pc.x, TY + PR, 0));
          link(T3, rope2, new T3.Vector3(pc.x + PR, TY, 0), new T3.Vector3(pc.x + PR, bTop, 0));
          table.visible = true; legs.forEach(l => { l.visible = true; });
          lA.position.set(ax, TY + sA / 2, sA / 2 + 0.05); lB.position.set(pc.x + PR, B.position.y, sB / 2 + 0.05);
        } else {
          pc = new T3.Vector3(0, 5.2, 0);
          const aTop = 3.4 + d, bTop = 3.4 - d;
          A.scale.set(sA, sA, sA); A.position.set(-PR, aTop - sA / 2, 0); B.scale.set(sB, sB, sB); B.position.set(PR, bTop - sB / 2, 0);
          link(T3, rope1, new T3.Vector3(-PR, pc.y, 0), new T3.Vector3(-PR, aTop, 0)); link(T3, rope2, new T3.Vector3(PR, pc.y, 0), new T3.Vector3(PR, bTop, 0));
          table.visible = false; legs.forEach(l => { l.visible = false; });
          lA.position.set(-PR, A.position.y, sA / 2 + 0.05); lB.position.set(PR, B.position.y, sB / 2 + 0.05);
        }
        pg.position.copy(pc); pg.rotation.z = -d / PR;
        return { sA, sB, d, pc };
      };
      const arrows = (k, L) => {
        const s = 1.6 / (Math.max(v.mA, v.mB) * g), sB = L.sB, sA = L.sA;
        if (mode === 'mesa') {
          const a0 = [A.position.x + sA / 2, TY + sA / 2 + 0.05, 0.1];
          aT1.userData.set(a0, [k.T, 0, 0], s);
          aFr.userData.set([A.position.x - sA / 2, TY + 0.12, 0.1], [-k.fr, 0, 0], k.fr > 0.01 ? s : 1);
          aP.userData.set([B.position.x, B.position.y - sB / 2, 0.1], [0, -v.mB * g, 0], s);
          aT2.userData.set([B.position.x, B.position.y + sB / 2, 0.1], [0, k.T, 0], s);
        } else {
          aT1.userData.set([A.position.x, A.position.y + sA / 2, 0.1], [0, k.T, 0], s);
          aT2.userData.set([B.position.x, B.position.y + sB / 2, 0.1], [0, k.T, 0], s);
          aP.userData.set([A.position.x + sA / 2 + 0.1, A.position.y, 0.1], [0, -v.mA * g, 0], s);
          aFr.userData.set([B.position.x - sB / 2 - 0.1, B.position.y, 0.1], [0, -v.mB * g, 0], s);
        }
      };
      S.onFrame = dt => {
        if (!v) return;
        const k = K();
        if (!v.pausa) { vel += k.a * dt; x += vel * dt; if (Math.abs(x * SCL) > LIM) { x = 0; vel = 0; } }
        const L = layout(); arrows(k, L);
        read({ a: k.a, T: k.T, d: Math.abs(x), v: Math.abs(vel) });
        $(el, '.po-msg').innerHTML = mode === 'mesa'
          ? (k.quieto ? '<b>No se mueve:</b> el peso de B (' + fmt(v.mB * g, 1) + ' N) no supera el rozamiento máximo. (Se supone μₑ = μ_d.)' : '<b>Ecuaciones:</b> A: T − μ_d m_A g = m_A a · B: m_B g − T = m_B a → a = (m_B − μ_d m_A) g / (m_A + m_B).')
          : '<b>Ecuaciones:</b> a = (m_B − m_A) g / (m_A + m_B) y T = 2 m_A m_B g / (m_A + m_B). Si las masas son iguales, a = 0 y T = mg.';
      };
      $$(el, '.po-mode button').forEach(b => { b.onclick = () => { mode = b.dataset.m; $$(el, '.po-mode button').forEach(q => q.classList.toggle('on', q === b)); $(el, '.po-mu').style.display = mode === 'mesa' ? '' : 'none'; x = vel = 0; S.frameTo(mode === 'mesa' ? [2.8, 3.4, 6.0] : [0, 3.8, 7.2], mode === 'mesa' ? [-0.9, 2.4, 0] : [0, 3.2, 0], true); }; });
      $(el, '.po-reset').onclick = () => { x = vel = 0; };
      const get = controls(el, nv => { v = nv; });
      v = get();
      $$(el, '.po-mode button').forEach(b => { if (b.dataset.m === mode) b.click(); });
    }
  };

  // ============================================================ Presión hidrostática (3D)
  LABS.tanque = {
    title: 'Presión hidrostática y manómetro (3D)', sec: 'fluidos', d3: true,
    desc: 'Un tanque con dos líquidos y un sensor que podés bajar. Las flechas sobre la pared muestran cómo la presión crece linealmente con la profundidad (y cambia de pendiente en la interfaz).',
    mount(el) {
      el.innerHTML = shell('Presión en un tanque', 'p = p₀ + ρgh',
        '<div class="lab-grid"><div class="tk-scene"></div><div class="lab-side">' +
        slider('h1', 'Altura del aceite (arriba)', 0, 3, 0.05, 1, 'm') + slider('r1', 'Densidad del aceite', 600, 950, 10, 800, 'kg/m³') + slider('h2', 'Altura del agua (abajo)', 0.5, 4, 0.05, 2, 'm') + slider('y', 'Profundidad del sensor', 0, 7, 0.05, 2, 'm') +
        '<label class="chk"><input type="checkbox" data-k="abs"> Mostrar presión absoluta</label></div></div><div class="tk-read"></div>');
      const S = scene3d($(el, '.tk-scene'), { cam: [3.2, 2.0, 5.4], target: [0, 1.3, 0], grid: 10, gridStep: 1, floor: 40, shadow: 8, height: w => Math.max(340, Math.min(500, w * 0.8)) });
      if (!S) return;
      const T3 = S.T3, T = theme(el), SC = 0.5, W = 1.6, Dp = 1.2, B = 0.1;
      const glass = new T3.Mesh(new T3.BoxGeometry(W, 7 * SC + 0.2, Dp), new T3.MeshStandardMaterial({ color: '#9fb5c8', transparent: true, opacity: 0.14, side: T3.DoubleSide, depthWrite: false }));
      glass.position.y = B + (7 * SC + 0.2) / 2; S.scene.add(glass);
      const oil = new T3.Mesh(new T3.BoxGeometry(W - 0.04, 1, Dp - 0.04), new T3.MeshStandardMaterial({ color: '#d9b44a', transparent: true, opacity: 0.55, depthWrite: false }));
      const wat = new T3.Mesh(new T3.BoxGeometry(W - 0.04, 1, Dp - 0.04), new T3.MeshStandardMaterial({ color: '#3b8fd9', transparent: true, opacity: 0.45, depthWrite: false }));
      S.scene.add(oil); S.scene.add(wat);
      const base = S.box(W + 0.2, B, Dp + 0.2, T.dark ? '#3a4152' : '#aab2c0'); base.position.y = B / 2;
      const sensor = S.ball(0.1, T.c.r), rod = thin(S, T.dark ? '#cfd6e4' : '#333', 0.015);
      const lOil = S.label('aceite', T.dark ? '#f0d278' : '#8a6d00', 0.4), lWat = S.label('agua', T.dark ? '#8fc5f2' : '#145a9a', 0.4), lP = S.label('', T.c.r, 0.3);
      const arrows = []; for (let i = 0; i < 30; i++) arrows.push(S.fatArrow(T.c.b, 0.55));
      const read = readout($(el, '.tk-read'), [['p', 'Presión en el sensor', 'kPa'], ['hHg', 'Desnivel en un manómetro de mercurio', 'mm'], ['pf', 'Presión en el fondo (manométrica)', 'kPa']]);
      let v = null;
      const update = () => {
        const H = v.h1 + v.h2, y = Math.min(v.y, H), p0 = v.abs ? 101300 : 0;
        const pAt = d => (d <= v.h1 ? v.r1 * g * d : v.r1 * g * v.h1 + 1000 * g * (d - v.h1)) + p0;
        const top = B + H * SC;
        wat.scale.y = Math.max(0.001, v.h2 * SC); wat.position.y = B + v.h2 * SC / 2;
        oil.scale.y = Math.max(0.001, v.h1 * SC); oil.position.y = B + v.h2 * SC + v.h1 * SC / 2; oil.visible = v.h1 > 0.01;
        lOil.position.set(-W / 2 - 0.45, B + v.h2 * SC + v.h1 * SC / 2, 0); lOil.visible = v.h1 > 0.2;
        lWat.position.set(-W / 2 - 0.45, B + v.h2 * SC / 2, 0);
        const sy = top - y * SC; sensor.position.set(-0.15, sy, 0);
        link(T3, rod, new T3.Vector3(-0.15, sy, 0), new T3.Vector3(-0.15, B + 7 * SC + 0.2, 0));
        lP.userData.setText('p = ' + fmt(pAt(y) / 1000, 1) + ' kPa'); lP.position.set(-0.15, sy - 0.28, Dp / 2 + 0.2);
        // flechas de presión sobre la pared derecha
        const pmax = pAt(H), step = Math.max(0.25, H / 28);
        arrows.forEach((a, i) => {
          const d = i * step;
          if (d > H + 1e-6) { a.visible = false; return; }
          const L = 1.7 * (pAt(d) - (v.abs ? 0 : 0)) / pmax;
          a.userData.set([W / 2 - L, top - d * SC, 0.1], [L, 0, 0], 1);
          if (L < 0.02) a.visible = false;
        });
        read({ p: pAt(y) / 1000, hHg: (pAt(y) - p0) / (13600 * g) * 1000, pf: (pAt(H) - p0) / 1000 }, { hHg: 0 });
      };
      const get = controls(el, nv => { v = nv; update(); });
      v = get(); update();
    }
  };

  // ============================================================ Torricelli (3D)
  LABS.torricelli = {
    title: 'Teorema de Torricelli (3D)', sec: 'fluidos', d3: true,
    desc: 'Un tanque abierto con un orificio. El chorro sale a √(2gh) y hace un tiro horizontal hasta el piso. La grilla del piso marca los metros.',
    mount(el) {
      el.innerHTML = shell('Tanque con orificio', 'v = √(2gh) · alcance = 2√(h·y)',
        '<div class="lab-grid"><div class="to-scene"></div><div class="lab-side">' + slider('H', 'Altura del agua en el tanque', 0.5, 3, 0.05, 2, 'm') + slider('yo', 'Altura del orificio sobre el piso', 0, 3, 0.05, 1, 'm') + '</div></div><div class="to-read"></div><p class="lab-note">El alcance es máximo cuando el orificio está a mitad de la altura total del líquido.</p>');
      const S = scene3d($(el, '.to-scene'), { cam: [3.6, 2.6, 6.2], target: [1.4, 1.2, 0], grid: 12, gridStep: 1, floor: 40, shadow: 10 });
      if (!S) return;
      const T3 = S.T3, T = theme(el), RT = 0.7;
      const shell3 = new T3.Mesh(new T3.CylinderGeometry(RT, RT, 3.3, 48, 1, true), new T3.MeshStandardMaterial({ color: '#9fb5c8', transparent: true, opacity: 0.2, side: T3.DoubleSide, depthWrite: false }));
      shell3.position.y = 1.65; S.scene.add(shell3);
      const water = new T3.Mesh(new T3.CylinderGeometry(RT - 0.02, RT - 0.02, 1, 48), new T3.MeshStandardMaterial({ color: '#3b8fd9', transparent: true, opacity: 0.45, depthWrite: false })); S.scene.add(water);
      const hole = S.ball(0.045, T.c.r);
      let jet = null;
      const drops = new T3.Points(new T3.BufferGeometry(), new T3.PointsMaterial({ color: '#8fd0ff', size: 0.09, sizeAttenuation: true }));
      const ND = 40, dpos = new Float32Array(ND * 3); drops.geometry.setAttribute('position', new T3.BufferAttribute(dpos, 3)); drops.frustumCulled = false; S.scene.add(drops);
      const taus = []; for (let i = 0; i < ND; i++) taus.push(i / ND);
      const lX = S.label('', T.c.b, 0.46), lH = S.label('h', T.dark ? '#e6e9ee' : '#1c2430', 0.5);
      let hLine = null;
      const read = readout($(el, '.to-read'), [['h', 'Profundidad del orificio', 'm'], ['v', 'Velocidad de salida', 'm/s'], ['x', 'Alcance en el piso', 'm']]);
      let v = null, vel = 0, yo = 1, xr = 0, tf = 0;
      const update = () => {
        yo = Math.min(v.yo, v.H);
        const h = v.H - yo; vel = Math.sqrt(2 * g * h); xr = 2 * Math.sqrt(h * yo); tf = vel > 0 ? xr / vel : 0;
        water.scale.y = v.H; water.position.y = v.H / 2;
        hole.position.set(RT, yo, 0);
        if (jet) { S.scene.remove(jet); jet.geometry.dispose(); jet = null; }
        if (xr > 0.05 && vel > 0) {
          const pts = []; for (let i = 0; i <= 30; i++) { const X = xr * i / 30; pts.push(new T3.Vector3(RT + X, Math.max(0, yo - g * X * X / (2 * vel * vel)), 0)); }
          jet = new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts), 40, 0.025, 8), new T3.MeshStandardMaterial({ color: '#5aa9e6', transparent: true, opacity: 0.55 }));
          S.scene.add(jet);
        }
        if (hLine) { S.scene.remove(hLine); hLine.geometry.dispose(); }
        hLine = lineOf(T3, [new T3.Vector3(-RT - 0.25, v.H, 0), new T3.Vector3(-RT - 0.25, yo, 0)], T.dark ? '#cfd6e4' : '#333', true); S.scene.add(hLine);
        lH.position.set(-RT - 0.5, (v.H + yo) / 2, 0);
        lX.userData.setText('x = ' + fmt(xr, 2) + ' m'); lX.position.set(RT + xr, 0.3, 0.25); lX.visible = xr > 0.05;
        read({ h, v: vel, x: xr });
      };
      S.onFrame = dt => {
        if (!v) return;
        for (let i = 0; i < ND; i++) {
          if (tf <= 0) { dpos[i * 3 + 1] = -5; continue; }
          taus[i] = (taus[i] + dt * 0.6 / Math.max(tf, 0.3) * 0.9) % 1;
          const tau = taus[i] * tf, X = vel * tau;
          dpos[i * 3] = RT + X; dpos[i * 3 + 1] = Math.max(0, yo - g * tau * tau / 2); dpos[i * 3 + 2] = 0;
        }
        drops.geometry.attributes.position.needsUpdate = true;
      };
      const get = controls(el, nv => { v = nv; update(); });
      v = get(); update();
    }
  };
})();
