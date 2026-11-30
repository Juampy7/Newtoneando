/* Simuladores del primer parcial: unidades, vectores, cinemática y dinámica. */
(function () {
  'use strict';
  const { $, $$, fmt, shell, slider, controls, canvas2d, D, loop, playBar, bindPlay, scene3d, readout, theme } = window.LAB;
  const LABS = window.LABS;
  const g = 9.8;
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;

  // ============================================================ Portada: tiro en 3D que se repite
  LABS.hero3d = {
    title: 'Tiro oblicuo', sec: 'cinematica', hidden: true,
    mount(el) {
      const S = scene3d(el, { height: w => Math.min(380, Math.max(260, w * 0.62)), cam: [7, 4.5, 13], target: [8, 3, 0], grid: 40, gridStep: 2, floor: 60, noZoomWheel: true });
      if (!S) return;
      const T = theme(el);
      const ball = S.ball(0.45, T.c.o);
      const trail = S.trail(T.c.o);
      const vArr = S.fatArrow(T.c.b, 2.6), vx = S.fatArrow(T.c.r, 2), vy = S.fatArrow(T.c.g, 2);
      const cannon = S.cyl(0.35, 0.45, 1.6, '#4b5563');
      cannon.rotation.z = -rad(90 - 55);
      cannon.position.set(0.3, 0.6, 0);
      let t = 0, ang = 55, v0 = 13;
      S.onFrame = dt => {
        t += dt;
        const vx0 = v0 * Math.cos(rad(ang)), vy0 = v0 * Math.sin(rad(ang));
        const tf = 2 * vy0 / g;
        if (t > tf + 1.2) { t = 0; trail.userData.clear(); ang = 35 + Math.random() * 35; v0 = 11 + Math.random() * 4; cannon.rotation.z = -rad(90 - ang); }
        const tt = Math.min(t, tf);
        const x = vx0 * tt, y = Math.max(0.35, 0.35 + vy0 * tt - g * tt * tt / 2);
        ball.position.set(x, y, 0);
        if (t <= tf) trail.userData.push(x, y, 0);
        const vyt = vy0 - g * tt;
        vArr.userData.set([x, y, 0], [vx0, vyt, 0], 0.3);
        vx.userData.set([x, y, 0], [vx0, 0, 0], 0.3);
        vy.userData.set([x, y, 0], [0, vyt, 0], 0.3);
      };
    }
  };

  // ============================================================ Conversor de unidades
  const UN = {
    'Longitud': { m: 1, km: 1000, cm: 0.01, mm: 0.001, 'μm': 1e-6, pulgada: 0.0254, pie: 0.3048, milla: 1609.344 },
    'Masa': { kg: 1, g: 0.001, mg: 1e-6, t: 1000, lb: 0.45359237, 'utm (técnica)': 9.8 },
    'Tiempo': { s: 1, min: 60, h: 3600, día: 86400, ms: 0.001, año: 31557600 },
    'Velocidad': { 'm/s': 1, 'km/h': 1 / 3.6, 'cm/s': 0.01, nudo: 0.514444, 'mi/h': 0.44704 },
    'Fuerza': { N: 1, kgf: 9.8, dina: 1e-5, kN: 1000, lbf: 4.44822 },
    'Energía': { J: 1, kJ: 1000, cal: 4.186, kcal: 4186, 'kW·h': 3.6e6, erg: 1e-7, 'kgf·m': 9.8 },
    'Potencia': { W: 1, kW: 1000, HP: 745.7, CV: 735.5 },
    'Presión': { Pa: 1, kPa: 1000, atm: 101325, bar: 1e5, mmHg: 133.322, 'kgf/cm²': 98000, psi: 6894.76 },
    'Superficie': { 'm²': 1, 'cm²': 1e-4, 'mm²': 1e-6, 'km²': 1e6, ha: 1e4 },
    'Volumen': { 'm³': 1, L: 0.001, 'cm³': 1e-6, 'dm³': 0.001, mL: 1e-6 }
  };
  LABS.unidades = {
    title: 'Conversor de unidades', sec: 'vectores',
    desc: 'Pasá cualquier medida entre unidades y mirá la cadena de factores de conversión.',
    mount(el) {
      const mags = Object.keys(UN);
      el.innerHTML = shell('Conversor de unidades', 'Con la cadena de factores, como se escribe en la carpeta',
        '<div class="row"><label>Magnitud <select class="u-mag">' + mags.map(k => '<option>' + k + '</option>').join('') + '</select></label>' +
        '<label>Valor <input type="text" class="u-val" value="72" style="width:110px"></label>' +
        '<label>de <select class="u-de"></select></label><label>a <select class="u-a"></select></label></div><div class="u-out" style="margin-top:12px"></div>');
      const mag = $(el, '.u-mag'), de = $(el, '.u-de'), a = $(el, '.u-a'), val = $(el, '.u-val');
      const fill = () => {
        const us = Object.keys(UN[mag.value]);
        de.innerHTML = us.map(u => '<option>' + u + '</option>').join('');
        a.innerHTML = de.innerHTML;
        if (mag.value === 'Velocidad') { de.value = 'km/h'; a.value = 'm/s'; } else a.selectedIndex = Math.min(1, us.length - 1);
      };
      const run = () => {
        const x = parseFloat(String(val.value).replace(',', '.'));
        const U = UN[mag.value];
        if (!isFinite(x)) { $(el, '.u-out').innerHTML = '<p class="muted">Escribí un número.</p>'; return; }
        const si = Object.keys(U)[0];
        const r = x * U[de.value] / U[a.value];
        const step1 = de.value === si ? '' : ' · <span class="muted">(1 ' + de.value + ' = ' + fmt(U[de.value], 6).replace(/,?0+$/, '') + ' ' + si + ')</span>';
        $(el, '.u-out').innerHTML = '<div class="resultado"><span>Resultado</span><b style="font:600 1.15rem var(--mono)">' + fmt(x, 4).replace(/,?0+$/, '') + ' ' + de.value + ' = ' + fmt(r, 6).replace(/(,\d*?)0+$/, '$1').replace(/,$/, '') + ' ' + a.value + '</b></div>' +
          '<p class="lab-note">Factor total: 1 ' + de.value + ' = ' + fmt(U[de.value] / U[a.value], 6).replace(/(,\d*?)0+$/, '$1').replace(/,$/, '') + ' ' + a.value + step1 + '</p>';
      };
      mag.onchange = () => { fill(); run(); };
      de.onchange = a.onchange = run;
      val.oninput = run;
      fill(); run();
    }
  };

  // ============================================================ Vectores en 3D
  LABS.vectores3d = {
    title: 'Vectores en 3D', sec: 'vectores', d3: true,
    desc: 'Dos vectores en el espacio: su suma, su resta, el producto escalar y el producto vectorial con la regla de la mano derecha.',
    mount(el) {
      el.innerHTML = shell('Vectores en 3D', 'Arrastrá la escena para girarla · rueda para acercar',
        '<div class="lab-grid"><div class="v3-scene"></div><div class="lab-side">' +
        '<p class="lbl" style="margin:0">Vector <b style="color:var(--c-a)">A</b></p>' + slider('ax', 'A<sub>x</sub>', -4, 4, 0.5, 3) + slider('ay', 'A<sub>y</sub>', -4, 4, 0.5, 1) + slider('az', 'A<sub>z</sub>', -4, 4, 0.5, 0) +
        '<p class="lbl" style="margin:0">Vector <b>B</b></p>' + slider('bx', 'B<sub>x</sub>', -4, 4, 0.5, 1) + slider('by', 'B<sub>y</sub>', -4, 4, 0.5, 2) + slider('bz', 'B<sub>z</sub>', -4, 4, 0.5, 2) +
        '<div class="seg v3-mode"><button type="button" data-m="suma" class="on">A + B</button><button type="button" data-m="resta">A − B</button><button type="button" data-m="cruz">A × B</button></div>' +
        '</div></div><div class="v3-read"></div><p class="lab-note">El producto vectorial (violeta) siempre es perpendicular al plano de A y B. Girá la escena hasta mirar el plano de canto para comprobarlo.</p>');
      const S = scene3d($(el, '.v3-scene'), { cam: [7, 6, 9], grid: 10, axes: 4.6, phys: true });
      if (!S) return;
      const T = theme(el);
      const aA = S.fatArrow(T.c.r), aB = S.fatArrow(T.c.b), aR = S.fatArrow(T.c.g), aC = S.fatArrow(T.c.v);
      const aB2 = S.fatArrow(T.c.b);
      const lA = S.label('A', T.c.r, 0.7), lB = S.label('B', T.c.b, 0.7), lR = S.label('A+B', T.c.g, 0.7), lC = S.label('A×B', T.c.v, 0.7);
      // paralelogramo
      const geo = new S.T3.BufferGeometry();
      geo.setAttribute('position', new S.T3.BufferAttribute(new Float32Array(18), 3));
      const para = new S.T3.Mesh(geo, new S.T3.MeshBasicMaterial({ color: T.c.v, transparent: true, opacity: 0.15, side: S.T3.DoubleSide, depthWrite: false }));
      S.scene.add(para);
      let mode = 'suma';
      const read = readout($(el, '.v3-read'), [['ma', '|A|'], ['mb', '|B|'], ['dot', 'A · B'], ['ang', 'Ángulo entre A y B', '°'], ['res', 'Resultado'], ['mr', '|resultado|']]);
      // en three.js el eje vertical es y: mostramos z física hacia arriba
      const P = v => [v[0], v[2], -v[1]];
      const draw = v => {
        const A = [v.ax, v.ay, v.az], B = [v.bx, v.by, v.bz];
        const dot = A[0] * B[0] + A[1] * B[1] + A[2] * B[2];
        const C = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]];
        const ma = Math.hypot(...A), mb = Math.hypot(...B);
        const R = mode === 'resta' ? [A[0] - B[0], A[1] - B[1], A[2] - B[2]] : [A[0] + B[0], A[1] + B[1], A[2] + B[2]];
        aA.userData.set([0, 0, 0], P(A)); aB.userData.set([0, 0, 0], P(B));
        lA.position.set(...P(A).map(x => x * 1.08)); lB.position.set(...P(B).map(x => x * 1.08));
        aR.visible = lR.visible = mode !== 'cruz'; aC.visible = lC.visible = para.visible = mode === 'cruz';
        if (mode === 'cruz') {
          aC.userData.set([0, 0, 0], P(C), 0.5);
          lC.position.set(...P(C).map(x => x * 0.54));
          const pos = geo.attributes.position.array, a = P(A), b = P(B), ab = [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
          [[0, 0, 0], a, ab, [0, 0, 0], ab, b].forEach((p, i) => { pos[i * 3] = p[0]; pos[i * 3 + 1] = p[1]; pos[i * 3 + 2] = p[2]; });
          geo.attributes.position.needsUpdate = true; geo.computeBoundingSphere();
          aB2.visible = false;
        } else {
          aR.userData.set([0, 0, 0], P(R));
          lR.userData.setText(mode === 'suma' ? 'A+B' : 'A−B');
          lR.position.set(...P(R).map(x => x * 1.08));
          // B (o −B) puesto a continuación de A: regla del polígono
          aB2.visible = true;
          aB2.userData.set(P(A), P(mode === 'suma' ? B : B.map(x => -x)));
          aB2.children.forEach(c => { c.material.transparent = true; c.material.opacity = 0.35; });
        }
        const res = mode === 'cruz' ? C : R;
        const s = x => (x >= 0 ? ' + ' : ' − ') + fmt(Math.abs(x), 1);
        read({ ma, mb, dot, ang: ma && mb ? deg(Math.acos(Math.max(-1, Math.min(1, dot / (ma * mb))))) : NaN, res: fmt(res[0], 1) + ' î' + s(res[1]) + ' ĵ' + s(res[2]) + ' k̂', mr: Math.hypot(...res) }, { ang: 1 });
      };
      const get = controls(el, v => draw(v));
      $$(el, '.v3-mode button').forEach(b => { b.onclick = () => { mode = b.dataset.m; $$(el, '.v3-mode button').forEach(x => x.classList.toggle('on', x === b)); draw(get()); }; });
      draw(get());
    }
  };

  // ============================================================ MRU: encuentro de dos móviles
  LABS.encuentro = {
    title: 'Encuentro de dos móviles (MRU)', sec: 'cinematica',
    desc: 'Dos vehículos con velocidad constante, en el mismo sentido o enfrentados, con salida demorada. El punto de cruce aparece en la ruta y en el gráfico x(t).',
    mount(el, arg) {
      const pre = { tp5: [0, 20, 5000, -5, 0], tp6: [0, 5, 0, 20, 30] }[arg] || [0, 20, 5000, -5, 0];
      el.innerHTML = shell('Encuentro de dos móviles', 'Velocidad negativa = se mueve hacia la izquierda',
        '<div class="lab-grid"><div><div class="en-road"></div><div class="en-plot"></div><div class="legend"><span><i style="background:var(--c1)"></i>Móvil A</span><span><i style="background:var(--c2)"></i>Móvil B</span></div></div><div class="lab-side">' +
        slider('xa', 'Posición inicial de A', -2000, 6000, 100, pre[0], 'm') + slider('va', 'Velocidad de A', -40, 40, 0.5, pre[1], 'm/s') +
        slider('xb', 'Posición inicial de B', -2000, 6000, 100, pre[2], 'm') + slider('vb', 'Velocidad de B', -40, 40, 0.5, pre[3], 'm/s') + slider('tb', 'B sale con demora de', 0, 300, 5, pre[4], 's') +
        '</div></div>' + playBar() + '<div class="en-read"></div>');
      const T = theme(el);
      el.style.setProperty('--c1', T.c.b); el.style.setProperty('--c2', T.c.o);
      let v = null, t = 0, tmax = 400, sol = null;
      const read = readout($(el, '.en-read'), [['t', 'Tiempo', 's'], ['xa', 'Posición de A', 'm'], ['xb', 'Posición de B', 'm'], ['te', 'Se encuentran en t =', 's'], ['xe', 'en x =', 'm']]);
      const road = canvas2d($(el, '.en-road'), 90, () => drawAll());
      const plot = canvas2d($(el, '.en-plot'), w => Math.min(300, w * 0.55), () => drawAll());
      const xA = tt => v.xa + v.va * tt, xB = tt => (tt < v.tb ? v.xb : v.xb + v.vb * (tt - v.tb));
      function solve() {
        // xa + va t = xb + vb (t - tb), con t >= tb (si B todavía no salió, B está quieto en xb)
        sol = null;
        if (v.va !== 0) { const t1 = (v.xb - v.xa) / v.va; if (t1 >= 0 && t1 <= v.tb) sol = t1; }
        if (sol === null && v.va !== v.vb) { const t2 = (v.xb - v.xa - v.vb * v.tb) / (v.va - v.vb); if (t2 >= v.tb && t2 >= 0) sol = t2; }
        tmax = sol !== null ? Math.max(sol * 1.6, 20) : 400;
      }
      function drawAll() {
        if (!v) return;
        const xs = [v.xa, v.xb, xA(tmax), xB(tmax)];
        let lo = Math.min(...xs), hi = Math.max(...xs);
        if (hi - lo < 100) { lo -= 50; hi += 50; }
        const pad = (hi - lo) * 0.08;
        // ruta
        road.clear();
        const fr = road.frame(lo - pad, hi + pad, 0, 1, { l: 20, r: 20, t: 10, b: 22 });
        const c = road.ctx, T2 = road.T;
        D.rect(c, 10, 34, road.w - 20, 26, T2.dark ? '#2a3140' : '#d9dde3');
        for (let x = 20; x < road.w - 20; x += 28) D.line(c, x, 47, x + 14, 47, T2.dark ? '#64708a' : '#ffffff', 2);
        const car = (x, col, dir, lab) => { const X = fr.X(x); D.rect(c, X - 14, dir > 0 ? 30 : 46, 28, 14, col); D.text(c, lab, X, dir > 0 ? 26 : 76, col, 12, 'center', 700); };
        car(xA(t), T.c.b, 1, 'A'); car(xB(t), T.c.o, -1, 'B');
        if (sol !== null && t >= sol) { D.circle(c, fr.X(xA(sol)), 47, 6, null, T.c.g, 2.5); }
        D.text(c, Math.round(lo - pad) + ' m', 12, 86, T2.ink2, 11); D.text(c, Math.round(hi + pad) + ' m', road.w - 12, 86, T2.ink2, 11, 'right');
        // gráfico
        plot.clear();
        const f = plot.frame(0, tmax, lo - pad, hi + pad, { l: 56, r: 14, t: 12, b: 28 });
        D.axes(plot, f, 't (s)', 'x (m)');
        D.curve(plot, f, xA, 0, tmax, T.c.b, 2.2);
        D.curve(plot, f, xB, 0, tmax, T.c.o, 2.2);
        if (sol !== null) { D.line(plot.ctx, f.X(sol), f.Y(lo - pad), f.X(sol), f.Y(xA(sol)), plot.T.ink2, 1, [4, 4]); D.circle(plot.ctx, f.X(sol), f.Y(xA(sol)), 5, T.c.g); }
        D.line(plot.ctx, f.X(t), f.Y(lo - pad), f.X(t), f.Y(hi + pad), plot.T.accent, 1.2, [2, 3]);
        read({ t, xa: xA(t), xb: xB(t), te: sol === null ? 'no se cruzan' : sol, xe: sol === null ? '—' : xA(sol) }, { t: 1, xa: 0, xb: 0, te: 1, xe: 0 });
      }
      const L = loop(el, dt => { t = Math.min(tmax, t + dt * tmax / 8); drawAll(); return t < tmax; });
      bindPlay(el, L, () => { t = 0; drawAll(); });
      controls(el, nv => { v = nv; solve(); t = Math.min(t, tmax); drawAll(); });
      v = controls(el, () => {})(); solve(); drawAll();
    }
  };

  // ============================================================ MRUV por tramos con gráficos x(t), v(t), a(t)
  LABS.mruv = {
    title: 'MRUV por tramos: gráficos x(t), v(t) y a(t)', sec: 'cinematica',
    desc: 'Un móvil que acelera, mantiene la velocidad y frena. Ajustá cada tramo y mirá cómo cambian los tres gráficos y las áreas.',
    mount(el) {
      el.innerHTML = shell('MRUV por tramos', 'El área bajo v(t) es el desplazamiento; la pendiente, la aceleración',
        '<div class="lab-grid"><div class="mv-plots"></div><div class="lab-side">' +
        slider('v1', 'Rapidez máxima', 1, 40, 1, 24, 'm/s') + slider('t1', 'Tramo 1: acelera durante', 1, 20, 0.5, 8, 's') +
        slider('t2', 'Tramo 2: velocidad constante', 0, 30, 0.5, 12, 's') + slider('t3', 'Tramo 3: frena durante', 1, 20, 0.5, 6, 's') +
        '</div></div>' + playBar() + '<div class="mv-read"></div><p class="lab-note">Con los valores iniciales es el problema 1 del primer parcial del 30/06/2026.</p>');
      const T = theme(el);
      let v, t = 0;
      const read = readout($(el, '.mv-read'), [['a1', 'a tramo 1', 'm/s²'], ['a3', 'a tramo 3', 'm/s²'], ['d', 'Distancia total', 'm'], ['vm', 'Velocidad media', 'm/s'], ['x', 'x(t) ahora', 'm'], ['vv', 'v(t) ahora', 'm/s']]);
      const host = $(el, '.mv-plots');
      const cx = canvas2d(host, 150, () => drawAll()), cv = canvas2d(host, 130, () => drawAll()), ca = canvas2d(host, 110, () => drawAll());
      [cx, cv, ca].forEach(o => { o.cv.style.marginBottom = '6px'; });
      const st = () => {
        const a1 = v.v1 / v.t1, a3 = -v.v1 / v.t3, T1 = v.t1, T2 = T1 + v.t2, T3 = T2 + v.t3;
        const x1 = 0.5 * a1 * T1 * T1, x2 = x1 + v.v1 * v.t2;
        const X = tt => (tt <= T1 ? 0.5 * a1 * tt * tt : tt <= T2 ? x1 + v.v1 * (tt - T1) : tt <= T3 ? x2 + v.v1 * (tt - T2) + 0.5 * a3 * (tt - T2) ** 2 : x2 + v.v1 * v.t3 / 2);
        const V = tt => (tt <= T1 ? a1 * tt : tt <= T2 ? v.v1 : tt <= T3 ? v.v1 + a3 * (tt - T2) : 0);
        const A = tt => (tt < T1 ? a1 : tt < T2 ? 0 : tt < T3 ? a3 : 0);
        return { a1, a3, T1, T2, T3, X, V, A, d: X(T3) };
      };
      function drawAll() {
        if (!v) return;
        const s = st();
        const pad = { l: 50, r: 12, t: 10, b: 24 };
        cx.clear(); const f1 = cx.frame(0, s.T3, 0, s.d * 1.1, pad); D.axes(cx, f1, 't (s)', 'x (m)', { nx: 6 }); D.curve(cx, f1, s.X, 0, s.T3, T.c.b, 2.4); D.curve(cx, f1, s.X, 0, t, T.c.b, 4);
        cv.clear(); const f2 = cv.frame(0, s.T3, 0, v.v1 * 1.2, pad); D.axes(cv, f2, 't (s)', 'v (m/s)', { nx: 6 });
        // área = desplazamiento
        const g2 = cv.ctx; g2.save(); g2.fillStyle = T.c.b; g2.globalAlpha = 0.15; g2.beginPath(); g2.moveTo(f2.X(0), f2.Y(0));
        for (let i = 0; i <= 200; i++) { const tt = Math.min(t, s.T3) * i / 200; g2.lineTo(f2.X(tt), f2.Y(s.V(tt))); }
        g2.lineTo(f2.X(Math.min(t, s.T3)), f2.Y(0)); g2.closePath(); g2.fill(); g2.restore();
        D.curve(cv, f2, s.V, 0, s.T3, T.c.g, 2.4, 400);
        ca.clear(); const amax = Math.max(Math.abs(s.a1), Math.abs(s.a3)) * 1.3; const f3 = ca.frame(0, s.T3, -amax, amax, pad); D.axes(ca, f3, 't (s)', 'a (m/s²)', { nx: 6 }); D.curve(ca, f3, s.A, 0, s.T3, T.c.r, 2.4, 600);
        [[cx, f1], [cv, f2], [ca, f3]].forEach(([o, f]) => D.line(o.ctx, f.X(t), f.Y(f.y0), f.X(t), f.Y(f.y1), o.T.accent, 1.2, [2, 3]));
        read({ a1: s.a1, a3: s.a3, d: s.d, vm: s.d / s.T3, x: s.X(t), vv: s.V(t) });
      }
      const L = loop(el, dt => { const s = st(); t = Math.min(s.T3, t + dt * 2); drawAll(); return t < s.T3; });
      bindPlay(el, L, () => { t = 0; drawAll(); });
      const get = controls(el, nv => { v = nv; t = Math.min(t, st().T3); drawAll(); });
      v = get(); drawAll();
    }
  };

  // ============================================================ Caída libre y tiro vertical
  LABS.caida = {
    title: 'Caída libre y tiro vertical', sec: 'cinematica',
    desc: 'Lanzá un objeto hacia arriba o hacia abajo desde una altura. Mirá la altura máxima, el tiempo de vuelo y la simetría del movimiento.',
    mount(el) {
      el.innerHTML = shell('Caída libre y tiro vertical', 'Eje y hacia arriba con origen en el suelo · g = 9,8 m/s²',
        '<div class="lab-grid"><div style="display:grid;grid-template-columns:150px 1fr;gap:10px"><div class="cl-tower"></div><div class="cl-plot"></div></div><div class="lab-side">' +
        slider('h0', 'Altura inicial', 0, 100, 1, 20, 'm') + slider('v0', 'Velocidad inicial (+ arriba)', -30, 40, 1, 15, 'm/s') +
        '<label class="chk"><input type="checkbox" data-k="luna"> Usar la gravedad de la Luna (1,62 m/s²)</label></div></div>' + playBar() + '<div class="cl-read"></div>');
      const T = theme(el);
      let v, t = 0;
      const read = readout($(el, '.cl-read'), [['t', 't', 's'], ['y', 'y(t)', 'm'], ['vy', 'v(t)', 'm/s'], ['hmax', 'Altura máxima', 'm'], ['ts', 'Tiempo de subida', 's'], ['tv', 'Llega al suelo en', 's'], ['vf', 'Velocidad al llegar', 'm/s']]);
      const tower = canvas2d($(el, '.cl-tower'), 300, () => drawAll()), plot = canvas2d($(el, '.cl-plot'), 300, () => drawAll());
      const S = () => {
        const gg = v.luna ? 1.62 : g;
        const tv = (v.v0 + Math.sqrt(v.v0 * v.v0 + 2 * gg * v.h0)) / gg;
        const ts = v.v0 > 0 ? v.v0 / gg : 0;
        return { gg, tv, ts, hmax: v.h0 + (v.v0 > 0 ? v.v0 * v.v0 / (2 * gg) : 0), Y: tt => v.h0 + v.v0 * tt - gg * tt * tt / 2, V: tt => v.v0 - gg * tt };
      };
      function drawAll() {
        if (!v) return;
        const s = S(), tt = Math.min(t, s.tv), top = Math.max(s.hmax, 5) * 1.12;
        tower.clear();
        const f = tower.frame(0, 1, 0, top, { l: 34, r: 8, t: 10, b: 20 });
        const c = tower.ctx;
        D.rect(c, f.X(0.05), f.Y(v.h0), f.X(0.35) - f.X(0.05), f.Y(0) - f.Y(v.h0), tower.T.bg2, tower.T.line);
        D.line(c, f.X(0), f.Y(0), f.X(1), f.Y(0), tower.T.ink2, 2);
        D.line(c, f.X(0.65), f.Y(s.hmax), f.X(0.95), f.Y(s.hmax), T.c.v, 1, [4, 3]);
        D.text(c, 'hmáx', f.X(0.95), f.Y(s.hmax) - 4, T.c.v, 10, 'right');
        const y = s.Y(tt);
        D.circle(c, f.X(0.65), f.Y(Math.max(0, y)), 8, T.c.o);
        D.arrow(c, f.X(0.65), f.Y(y), f.X(0.65), f.Y(y) - s.V(tt) * 2.2, T.c.b, 2.2, 'v');
        for (let yy = 0; yy <= top; yy += Math.max(1, Math.round(top / 6 / 5) * 5)) D.text(c, yy + '', 28, f.Y(yy) + 4, tower.T.ink2, 10, 'right');
        plot.clear();
        const vm = Math.max(Math.abs(v.v0), Math.abs(s.V(s.tv)));
        const fp = plot.frame(0, s.tv * 1.05, -vm * 1.15, Math.max(top, vm * 1.15), { l: 40, r: 10, t: 10, b: 24 });
        D.axes(plot, fp, 't (s)', '');
        D.curve(plot, fp, s.Y, 0, s.tv, T.c.o, 2.4);
        D.curve(plot, fp, s.V, 0, s.tv, T.c.b, 2.4);
        D.line(plot.ctx, fp.X(tt), fp.Y(fp.y0), fp.X(tt), fp.Y(fp.y1), plot.T.accent, 1, [2, 3]);
        D.text(plot.ctx, 'y(t) [m]', fp.X(s.tv * 0.02), fp.Y(fp.y1) + 14, T.c.o, 12, 'left', 600);
        D.text(plot.ctx, 'v(t) [m/s]', fp.X(s.tv * 0.02), fp.Y(fp.y1) + 30, T.c.b, 12, 'left', 600);
        read({ t: tt, y: Math.max(0, y), vy: s.V(tt), hmax: s.hmax, ts: s.ts, tv: s.tv, vf: s.V(s.tv) });
      }
      const L = loop(el, dt => { t += dt; drawAll(); return t < S().tv; });
      bindPlay(el, L, () => { t = 0; drawAll(); });
      const get = controls(el, nv => { v = nv; drawAll(); });
      v = get(); drawAll();
    }
  };

  // ============================================================ Tiro oblicuo en 3D
  LABS.tiro3d = {
    title: 'Tiro oblicuo en 3D', sec: 'cinematica', d3: true,
    desc: 'Lanzá un proyectil desde cualquier altura con la rapidez y el ángulo que quieras. Las componentes de la velocidad se ven en cada instante: la horizontal no cambia y la vertical disminuye 9,8 m/s por segundo.',
    mount(el, arg) {
      const pre = arg === 'parcial' ? [22, 35, 18] : [20, 45, 0];
      el.innerHTML = shell('Tiro oblicuo en 3D', 'Arrastrá para girar · rueda para acercar',
        '<div class="lab-grid"><div class="t3-scene"></div><div class="lab-side">' +
        slider('v0', 'Rapidez inicial v₀', 1, 40, 0.5, pre[0], 'm/s') + slider('ang', 'Ángulo de lanzamiento θ', -45, 90, 1, pre[1], '°') + slider('h0', 'Altura inicial', 0, 40, 1, pre[2], 'm') +
        '<label class="chk"><input type="checkbox" data-k="comp" checked> Mostrar v<sub>x</sub> y v<sub>y</sub></label><label class="chk"><input type="checkbox" data-k="fant"> Comparar con θ complementario</label>' +
        '</div></div>' + playBar() + '<div class="t3-read"></div><p class="lab-note">Con 22 m/s, 35° y 18 m es el problema 2 del primer parcial del 30/06/2026.</p>');
      const S = scene3d($(el, '.t3-scene'), { cam: [18, 12, 34], target: [20, 6, 0], grid: 120, gridStep: 5, floor: 200, shadow: 60 });
      if (!S) return;
      const T = theme(el);
      const ball = S.ball(0.6, T.c.o), ghost = S.ball(0.5, T.c.v, { transparent: true, opacity: 0.5 });
      const trail = S.trail(T.c.o, 4000), trailG = S.trail(T.c.v, 4000), path = S.trail(T.dark ? 0x64708a : 0x9aa3b2, 400);
      const vA = S.fatArrow(T.c.b, 4), vX = S.fatArrow(T.c.r, 3), vY = S.fatArrow(T.c.g, 3);
      const tower = S.box(4, 1, 4, T.dark ? '#3b4457' : '#9aa3b2');
      const hmLine = S.trail(T.c.v, 4);
      const lbl = S.label('', T.c.o, 1.4);
      let v, t = 0;
      const read = readout($(el, '.t3-read'), [['t', 't', 's'], ['x', 'x(t)', 'm'], ['y', 'y(t)', 'm'], ['vx', 'v<sub>x</sub>', 'm/s'], ['vy', 'v<sub>y</sub>', 'm/s'], ['tv', 'Tiempo de vuelo', 's'], ['al', 'Alcance', 'm'], ['hm', 'Altura máxima', 'm'], ['vf', '|v| al impacto', 'm/s'], ['af', 'Dirección al impacto', '°']]);
      const K = () => {
        const vx = v.v0 * Math.cos(rad(v.ang)), vy = v.v0 * Math.sin(rad(v.ang));
        const tv = (vy + Math.sqrt(vy * vy + 2 * g * v.h0)) / g;
        return { vx, vy, tv, hm: v.h0 + (vy > 0 ? vy * vy / (2 * g) : 0), al: vx * tv };
      };
      const setup = () => {
        const k = K();
        tower.scale.set(1, Math.max(0.01, v.h0), 1);
        tower.position.set(-2, v.h0 / 2, 0);
        tower.visible = v.h0 > 0;
        path.userData.clear();
        for (let i = 0; i <= 120; i++) { const tt = k.tv * i / 120; path.userData.push(k.vx * tt, v.h0 + k.vy * tt - g * tt * tt / 2, 0); }
        hmLine.userData.set([[k.vy > 0 ? k.vx * k.vy / g : 0, 0, 0], [k.vy > 0 ? k.vx * k.vy / g : 0, k.hm, 0]]);
        trail.userData.clear(); trailG.userData.clear();
        const far = Math.max(k.al, k.hm, 10);
        S.frameTo([far * 0.5, Math.max(k.hm * 0.9, far * 0.4), far * 1.25 + 10], [far / 2, k.hm / 2.2, 0]);
        const sz = Math.max(1, far / 35);
        ball.scale.setScalar(sz); ghost.scale.setScalar(sz);
      };
      const frame = () => {
        const k = K(), tt = Math.min(t, k.tv);
        const x = k.vx * tt, y = v.h0 + k.vy * tt - g * tt * tt / 2, vyt = k.vy - g * tt;
        ball.position.set(x, Math.max(0.6 * ball.scale.x, y), 0);
        if (t > 0 && t <= k.tv + 0.02) trail.userData.push(x, y, 0);
        const sc = 0.5;
        vA.userData.set([x, y, 0], [k.vx, vyt, 0], sc);
        vX.visible = vY.visible = !!v.comp;
        if (v.comp) { vX.userData.set([x, y, 0], [k.vx, 0, 0], sc); vY.userData.set([x, y, 0], [0, vyt, 0], sc); }
        ghost.visible = !!v.fant;
        if (v.fant) {
          const a2 = rad(90 - v.ang), gx = v.v0 * Math.cos(a2), gy = v.v0 * Math.sin(a2), tv2 = (gy + Math.sqrt(gy * gy + 2 * g * v.h0)) / g, t2 = Math.min(t, tv2);
          ghost.position.set(gx * t2, v.h0 + gy * t2 - g * t2 * t2 / 2, 0);
          if (t > 0 && t <= tv2 + 0.02) trailG.userData.push(ghost.position.x, ghost.position.y, 0);
        }
        lbl.position.set(x, y + 2.2, 0);
        lbl.userData.setText(fmt(Math.hypot(k.vx, vyt), 1) + ' m/s');
        const vf = Math.hypot(k.vx, k.vy - g * k.tv);
        read({ t: tt, x, y, vx: k.vx, vy: vyt, tv: k.tv, al: k.al, hm: k.hm, vf, af: deg(Math.atan2(k.vy - g * k.tv, k.vx)) }, { af: 1 });
      };
      const L = loop(el, dt => { t += dt; frame(); return t < Math.max(K().tv, v.fant ? 10 : 0) + 0.05; });
      bindPlay(el, L, () => { t = 0; trail.userData.clear(); trailG.userData.clear(); frame(); });
      const get = controls(el, (nv, k) => { v = nv; if (k !== 'comp' && k !== 'fant') { L.reset(); L.onchange(); t = 0; setup(); } frame(); });
      v = get(); setup(); frame();
    }
  };

  // ============================================================ Movimiento circular
  LABS.circular = {
    title: 'Movimiento circular: MCU y MCUV', sec: 'cinematica',
    desc: 'Una partícula en una circunferencia con aceleración angular opcional. Mirá la velocidad tangencial, la aceleración centrípeta y la tangencial.',
    mount(el) {
      el.innerHTML = shell('Movimiento circular', 'v es tangente; aₙ apunta al centro; aₜ existe solo si cambia la rapidez',
        '<div class="lab-grid"><div class="mc-cv"></div><div class="lab-side">' +
        slider('R', 'Radio R', 0.5, 5, 0.1, 2, 'm') + slider('w0', 'Velocidad angular inicial ω₀', -6, 6, 0.1, 1.5, 'rad/s') + slider('al', 'Aceleración angular α', -2, 2, 0.05, 0, 'rad/s²') +
        '</div></div>' + playBar() + '<div class="mc-read"></div>');
      const T = theme(el);
      let v, t = 0;
      const read = readout($(el, '.mc-read'), [['t', 't', 's'], ['th', 'θ recorrido', 'rad'], ['vu', 'Vueltas', ''], ['w', 'ω', 'rad/s'], ['vt', 'v = ωR', 'm/s'], ['an', 'aₙ = ω²R', 'm/s²'], ['at', 'aₜ = αR', 'm/s²'], ['a', '|a| total', 'm/s²'], ['T', 'Período (si MCU)', 's']]);
      const cv = canvas2d($(el, '.mc-cv'), w => Math.min(380, w * 0.75), () => drawAll());
      function drawAll() {
        if (!v) return;
        cv.clear();
        const f = cv.frame(-6, 6, -6, 6, { l: 10, r: 10, t: 10, b: 10 }, true);
        const c = cv.ctx, cx = f.X(0), cy = f.Y(0), Rp = v.R * f.sx;
        D.circle(c, cx, cy, Rp, null, cv.T.ink2, 1.5);
        D.circle(c, cx, cy, 3, cv.T.ink2);
        const th = v.w0 * t + v.al * t * t / 2, w = v.w0 + v.al * t;
        const px = cx + Rp * Math.cos(th), py = cy - Rp * Math.sin(th);
        // arco recorrido
        c.save(); c.strokeStyle = T.c.v; c.lineWidth = 3; c.globalAlpha = 0.35; c.beginPath(); c.arc(cx, cy, Rp, 0, -th, th > 0); c.stroke(); c.restore();
        D.line(c, cx, cy, px, py, cv.T.ink2, 1, [3, 3]);
        const sv = 18, sa = 14;
        const vt = w * v.R, an = w * w * v.R, at = v.al * v.R;
        D.arrow(c, px, py, px - Math.sin(th) * vt * sv, py - Math.cos(th) * vt * sv, T.c.b, 2.6, 'v');
        D.arrow(c, px, py, px - Math.cos(th) * an * sa, py + Math.sin(th) * an * sa, T.c.r, 2.4, 'aₙ');
        if (Math.abs(at) > 1e-6) D.arrow(c, px, py, px - Math.sin(th) * at * sa, py - Math.cos(th) * at * sa, T.c.g, 2.4, 'aₜ');
        D.circle(c, px, py, 9, T.c.o);
        read({ t, th, vu: th / (2 * Math.PI), w, vt, an, at, a: Math.hypot(an, at), T: v.al === 0 && v.w0 ? 2 * Math.PI / Math.abs(v.w0) : NaN });
      }
      const L = loop(el, dt => { t += dt; drawAll(); });
      bindPlay(el, L, () => { t = 0; drawAll(); });
      const get = controls(el, nv => { v = nv; drawAll(); });
      v = get(); drawAll();
    }
  };

  // ============================================================ Movimiento relativo: cruzar un río
  LABS.rio = {
    title: 'Movimiento relativo: cruzar un río', sec: 'cinematica',
    desc: 'Una lancha cruza un río con corriente. La velocidad respecto de la orilla es la suma de la velocidad respecto del agua y la del agua respecto de la orilla.',
    mount(el) {
      el.innerHTML = shell('Cruzar un río', 'v(lancha/orilla) = v(lancha/agua) + v(agua/orilla)',
        '<div class="lab-grid"><div class="ri-cv"></div><div class="lab-side">' +
        slider('vb', 'Rapidez de la lancha respecto del agua', 0.5, 10, 0.1, 4, 'm/s') + slider('vr', 'Rapidez de la corriente', 0, 6, 0.1, 3, 'm/s') + slider('ang', 'Rumbo (0° = perpendicular a la orilla)', -80, 80, 1, 0, '°') + slider('A', 'Ancho del río', 20, 200, 5, 80, 'm') +
        '<button type="button" class="btn ghost sm ri-best">Rumbo para llegar justo enfrente</button></div></div>' + playBar() + '<div class="ri-read"></div>');
      const T = theme(el);
      let v, t = 0;
      const read = readout($(el, '.ri-read'), [['vx', 'vₓ respecto de la orilla', 'm/s'], ['vy', 'v_y respecto de la orilla', 'm/s'], ['v', '|v| respecto de la orilla', 'm/s'], ['tc', 'Tiempo de cruce', 's'], ['d', 'Deriva aguas abajo', 'm']]);
      const cv = canvas2d($(el, '.ri-cv'), w => Math.min(360, w * 0.7), () => drawAll());
      const K = () => { const a = rad(v.ang); const vx = v.vr + v.vb * Math.sin(a), vy = v.vb * Math.cos(a); return { vx, vy, tc: v.A / vy, d: vx * v.A / vy }; };
      function drawAll() {
        if (!v) return;
        const k = K(), tt = Math.min(t, k.tc);
        cv.clear();
        const W = Math.max(v.A * 1.6, Math.abs(k.d) * 1.3 + 40);
        const f = cv.frame(-W / 2, W / 2, -v.A * 0.25, v.A * 1.25, { l: 10, r: 10, t: 10, b: 10 }, true);
        const c = cv.ctx;
        D.rect(c, 0, f.Y(v.A), cv.w, f.Y(0) - f.Y(v.A), T.dark ? '#13324a' : '#cfe6f7');
        D.rect(c, 0, f.Y(0), cv.w, cv.h - f.Y(0), T.dark ? '#2a3a22' : '#d9ead0');
        D.rect(c, 0, 0, cv.w, f.Y(v.A), T.dark ? '#2a3a22' : '#d9ead0');
        for (let i = 0; i < 6; i++) { const yy = v.A * (i + 0.5) / 6; const xx = ((t * v.vr * 3 + i * 37) % W) - W / 2; D.arrow(c, f.X(xx), f.Y(yy), f.X(xx + v.vr * 3), f.Y(yy), T.dark ? '#5b8bb0' : '#7fb2d9', 1.5); }
        const x = k.vx * tt - k.d / 2 * 0, y = k.vy * tt;
        const x0 = -k.d / 2;
        D.line(c, f.X(x0), f.Y(0), f.X(x0 + k.d), f.Y(v.A), T.c.o, 1.5, [5, 4]);
        D.circle(c, f.X(x0), f.Y(0), 4, cv.T.ink);
        D.text(c, 'enfrente', f.X(x0), f.Y(v.A) - 6, cv.T.ink2, 11, 'center');
        D.line(c, f.X(x0), f.Y(v.A), f.X(x0), f.Y(v.A) + 0, cv.T.ink, 1);
        D.circle(c, f.X(x0), f.Y(v.A), 4, null, cv.T.ink, 1.5);
        const px = f.X(x0 + x), py = f.Y(y), s = 9;
        const a = rad(v.ang);
        D.arrow(c, px, py, px + v.vb * Math.sin(a) * s, py - v.vb * Math.cos(a) * s, T.c.b, 2.4, 'v lancha/agua');
        D.arrow(c, px, py, px + v.vr * s, py, T.c.c, 2.4, 'v agua');
        D.arrow(c, px, py, px + k.vx * s, py - k.vy * s, T.c.r, 2.8, 'v resultante');
        c.save(); c.translate(px, py); c.rotate(a); D.poly(c, [[0, -12], [6, 8], [-6, 8]], T.c.o); c.restore();
        read({ vx: k.vx, vy: k.vy, v: Math.hypot(k.vx, k.vy), tc: k.tc, d: k.d });
      }
      $(el, '.ri-best').onclick = () => { if (v.vb <= v.vr) { $(el, '.ri-best').textContent = 'Imposible: la corriente es más rápida que la lancha'; return; } window.LAB.setCtl(el, 'ang', Math.round(-deg(Math.asin(v.vr / v.vb)))); };
      const L = loop(el, dt => { t += dt * Math.max(1, K().tc / 8); drawAll(); return t < K().tc; });
      bindPlay(el, L, () => { t = 0; drawAll(); });
      const get = controls(el, nv => { v = nv; t = 0; L.reset(); L.onchange(); drawAll(); });
      v = get(); drawAll();
    }
  };

  // ============================================================ Plano inclinado con rozamiento
  LABS.plano = {
    title: 'Plano inclinado con rozamiento', sec: 'dinamica',
    desc: 'Un bloque sobre un plano inclinado con una fuerza aplicada. El diagrama de cuerpo libre se dibuja solo y decide si el bloque queda quieto, sube o baja.',
    mount(el) {
      el.innerHTML = shell('Plano inclinado', 'Ejes: x paralelo al plano (hacia arriba), y perpendicular',
        '<div class="lab-grid"><div class="pl-cv"></div><div class="lab-side">' +
        slider('m', 'Masa', 0.5, 20, 0.5, 5, 'kg') + slider('a', 'Ángulo del plano α', 0, 70, 1, 30, '°') + slider('ms', 'Coef. de rozamiento estático μₑ', 0, 1, 0.01, 0.4) + slider('md', 'Coef. de rozamiento dinámico μ_d', 0, 1, 0.01, 0.3) +
        slider('F', 'Fuerza paralela al plano (+ hacia arriba)', -100, 150, 1, 0, 'N') + slider('v0', 'Velocidad inicial (+ hacia arriba)', -8, 8, 0.5, 0, 'm/s') +
        '</div></div>' + playBar() + '<div class="pl-read"></div><p class="lab-note pl-msg"></p>');
      const T = theme(el);
      let v, t = 0, s = 0, vel = 0;
      const read = readout($(el, '.pl-read'), [['P', 'Peso P = mg', 'N'], ['Px', 'Pₓ = P sen α', 'N'], ['N', 'Normal N = P cos α', 'N'], ['fr', 'Rozamiento', 'N'], ['a', 'Aceleración', 'm/s²'], ['v', 'Velocidad', 'm/s']]);
      const cv = canvas2d($(el, '.pl-cv'), w => Math.min(360, w * 0.7), () => drawAll());
      // fuerza de rozamiento según el estado
      const dyn = (vv) => {
        const al = rad(v.a), P = v.m * g, Px = P * Math.sin(al), N = P * Math.cos(al);
        const neto0 = v.F - Px; // sin rozamiento, + hacia arriba del plano
        let fr, a, estado;
        if (Math.abs(vv) < 1e-6) {
          if (Math.abs(neto0) <= v.ms * N) { fr = -neto0; a = 0; estado = 'quieto'; }
          else { fr = -Math.sign(neto0) * v.md * N; a = (neto0 + fr) / v.m; estado = neto0 > 0 ? 'arranca hacia arriba' : 'arranca hacia abajo'; }
        } else { fr = -Math.sign(vv) * v.md * N; a = (neto0 + fr) / v.m; estado = vv > 0 ? 'sube' : 'baja'; }
        return { P, Px, N, fr, a, estado, neto0 };
      };
      function drawAll() {
        if (!v) return;
        const d = dyn(vel), al = rad(v.a);
        cv.clear();
        const c = cv.ctx, W = cv.w, H = cv.h;
        const L = Math.min(W * 0.8, (H - 40) / Math.max(0.3, Math.sin(al)) * 0.9);
        const ox = W * 0.08, oy = H - 24, tx = ox + L * Math.cos(al), ty = oy - L * Math.sin(al);
        D.poly(c, [[ox, oy], [tx, oy], [tx, ty]], cv.T.bg2, cv.T.ink2);
        D.text(c, 'α = ' + v.a + '°', ox + 46, oy - 6, cv.T.ink2, 12);
        // posición del bloque sobre el plano (s en m, escala 25 px/m, envuelve)
        const span = L * 0.6, sp = ((s * 25) % span + span) % span;
        const bx = ox + (L * 0.2 + sp) * Math.cos(al), by = oy - (L * 0.2 + sp) * Math.sin(al);
        c.save(); c.translate(bx, by); c.rotate(-al);
        D.rect(c, -22, -36, 44, 36, T.c.o);
        c.restore();
        const cx = bx - 18 * Math.sin(al), cy = by - 18 * Math.cos(al);
        const k = 70 / Math.max(d.P, Math.abs(v.F), 1);
        const ux = [Math.cos(al), -Math.sin(al)], uy = [-Math.sin(al), -Math.cos(al)];
        D.arrow(c, cx, cy, cx, cy + d.P * k, T.c.r, 2.6, 'P');
        D.arrow(c, cx, cy, cx + uy[0] * d.N * k, cy + uy[1] * d.N * k, T.c.b, 2.6, 'N');
        if (Math.abs(d.fr) > 1e-3) D.arrow(c, cx, cy, cx + ux[0] * d.fr * k, cy + ux[1] * d.fr * k, T.c.g, 2.6, 'fr');
        if (Math.abs(v.F) > 1e-3) D.arrow(c, cx, cy, cx + ux[0] * v.F * k, cy + ux[1] * v.F * k, T.c.v, 2.6, 'F');
        read({ P: d.P, Px: d.Px, N: d.N, fr: Math.abs(d.fr), a: d.a, v: vel });
        const msg = $(el, '.pl-msg');
        const crit = deg(Math.atan(v.ms));
        msg.innerHTML = '<b>Estado: ' + d.estado + '.</b> ' + (d.estado === 'quieto' ? 'El rozamiento estático vale ' + fmt(Math.abs(d.fr), 1) + ' N, menor que su máximo μₑN = ' + fmt(v.ms * d.N, 1) + ' N.' : 'El rozamiento es dinámico: μ_d N = ' + fmt(v.md * d.N, 1) + ' N, opuesto a la velocidad.') +
          ' Sin fuerza aplicada, el bloque empieza a deslizar si α &gt; arctg μₑ = ' + fmt(crit, 1) + '°.';
      }
      const L = loop(el, dt => {
        const steps = 8;
        for (let i = 0; i < steps; i++) {
          const h = dt / steps, d = dyn(vel), nv = vel + d.a * h;
          if (Math.abs(vel) > 1e-6 && Math.sign(nv) !== Math.sign(vel)) { vel = 0; } else vel = nv;
          s += vel * h;
        }
        t += dt; drawAll();
      });
      bindPlay(el, L, () => { t = 0; s = 0; vel = v.v0; drawAll(); });
      const get = controls(el, (nv, key) => { v = nv; if (key === 'v0') { vel = v.v0; } drawAll(); });
      v = get(); vel = v.v0; drawAll();
    }
  };

  // ============================================================ Poleas: bloque sobre mesa + bloque colgante, y máquina de Atwood
  LABS.poleas = {
    title: 'Bloques unidos por una cuerda y una polea', sec: 'dinamica',
    desc: 'Un bloque sobre una mesa con rozamiento tirado por otro que cuelga, o dos bloques colgando (máquina de Atwood). Calcula aceleración y tensión y lo muestra en movimiento.',
    mount(el, arg) {
      el.innerHTML = shell('Sistema de bloques y polea', 'Cuerda ideal (inextensible y sin masa), polea ideal',
        '<div class="row" style="margin-bottom:8px"><div class="seg po-mode"><button type="button" data-m="mesa" class="on">Mesa + colgante</button><button type="button" data-m="atwood">Máquina de Atwood</button></div></div>' +
        '<div class="lab-grid"><div class="po-cv"></div><div class="lab-side">' +
        slider('mA', 'Masa A', 0.5, 20, 0.5, 6, 'kg') + slider('mB', 'Masa B', 0.5, 20, 0.5, 4, 'kg') + '<div class="po-mu">' + slider('mu', 'Coef. de rozamiento dinámico μ_d (mesa)', 0, 1, 0.01, 0.25) + '</div>' +
        '</div></div>' + playBar() + '<div class="po-read"></div><p class="lab-note po-msg"></p>');
      const T = theme(el);
      let v, mode = arg === 'atwood' ? 'atwood' : 'mesa', t = 0, x = 0, vel = 0;
      const read = readout($(el, '.po-read'), [['a', 'Aceleración del sistema', 'm/s²'], ['T', 'Tensión de la cuerda', 'N'], ['d', 'Recorrido', 'm'], ['v', 'Rapidez', 'm/s']]);
      const cv = canvas2d($(el, '.po-cv'), w => Math.min(340, w * 0.68), () => drawAll());
      const K = () => {
        if (mode === 'mesa') {
          const motor = v.mB * g, fr = v.mu * v.mA * g;
          if (motor <= fr) return { a: 0, T: motor, quieto: true, fr: motor };
          const a = (motor - fr) / (v.mA + v.mB);
          return { a, T: v.mA * a + fr, fr };
        }
        const a = (v.mB - v.mA) * g / (v.mA + v.mB);
        return { a, T: 2 * v.mA * v.mB * g / (v.mA + v.mB) };
      };
      function drawAll() {
        if (!v) return;
        const k = K();
        cv.clear();
        const c = cv.ctx, W = cv.w, H = cv.h, ink = cv.T.ink2;
        if (mode === 'mesa') {
          const ty = H * 0.42, px = W * 0.72, r = 16;
          D.rect(c, W * 0.05, ty, px - W * 0.05, 14, cv.T.bg2, ink);
          D.circle(c, px + r * 0.2, ty - r * 0.2, r, cv.T.bg2, ink, 2);
          const xa = Math.min(px - 70, W * 0.12 + (x * 40) % (px - W * 0.3));
          const lift = Math.min(H - 70, ty + 40 + (x * 40) % (H - ty - 90));
          D.rect(c, xa, ty - 46, 56, 46, T.c.b); D.text(c, 'A', xa + 28, ty - 18, '#fff', 15, 'center', 700);
          D.line(c, xa + 56, ty - 23, px, ty - 23 + 0, cv.T.ink, 1.6);
          D.line(c, px + r * 0.2 + r, ty - r * 0.2, px + r * 0.2 + r, lift, cv.T.ink, 1.6);
          D.rect(c, px + r * 0.2 + r - 22, lift, 44, 44, T.c.o); D.text(c, 'B', px + r * 0.2 + r, lift + 28, '#fff', 15, 'center', 700);
          const s = 40 / Math.max(v.mA, v.mB) / g;
          D.arrow(c, xa + 56, ty - 30, xa + 56 + k.T * s, ty - 30, T.c.v, 2.2, 'T');
          if (k.fr > 0.01) D.arrow(c, xa, ty - 10, xa - k.fr * s, ty - 10, T.c.g, 2.2, 'fr');
          D.arrow(c, px + r * 1.2, lift + 44, px + r * 1.2, lift + 44 + v.mB * g * s, T.c.r, 2.2, 'P_B');
          D.arrow(c, px + r * 1.2 - 14, lift, px + r * 1.2 - 14, lift - k.T * s, T.c.v, 2.2, 'T');
        } else {
          const px = W / 2, py = 40, r = 40;
          D.line(c, px, 0, px, py, ink, 2);
          D.circle(c, px, py, r, cv.T.bg2, ink, 2);
          const off = Math.max(-H * 0.3, Math.min(H * 0.3, x * 40));
          const ya = H * 0.55 - off, yb = H * 0.55 + off;
          D.line(c, px - r, py, px - r, ya, cv.T.ink, 1.6); D.line(c, px + r, py, px + r, yb, cv.T.ink, 1.6);
          D.rect(c, px - r - 24, ya, 48, 40, T.c.b); D.text(c, 'A', px - r, ya + 26, '#fff', 15, 'center', 700);
          D.rect(c, px + r - 24, yb, 48, 40, T.c.o); D.text(c, 'B', px + r, yb + 26, '#fff', 15, 'center', 700);
        }
        read({ a: k.a, T: k.T, d: Math.abs(x), v: Math.abs(vel) });
        $(el, '.po-msg').innerHTML = mode === 'mesa'
          ? (k.quieto ? '<b>No se mueve:</b> el peso de B (' + fmt(v.mB * g, 1) + ' N) no supera el rozamiento máximo. (Se supone μₑ = μ_d.)' : '<b>Ecuaciones:</b> A: T − μ_d m_A g = m_A a · B: m_B g − T = m_B a → a = (m_B − μ_d m_A) g / (m_A + m_B).')
          : '<b>Ecuaciones:</b> a = (m_B − m_A) g / (m_A + m_B) y T = 2 m_A m_B g / (m_A + m_B). Si las masas son iguales, a = 0 y T = mg.';
      }
      $$(el, '.po-mode button').forEach(b => { b.onclick = () => { mode = b.dataset.m; $$(el, '.po-mode button').forEach(q => q.classList.toggle('on', q === b)); $(el, '.po-mu').style.display = mode === 'mesa' ? '' : 'none'; L.reset(); L.onchange(); x = vel = 0; drawAll(); }; });
      const L = loop(el, dt => { const k = K(); vel += k.a * dt; x += vel * dt; drawAll(); return Math.abs(x) < 6; });
      bindPlay(el, L, () => { x = vel = 0; drawAll(); });
      const get = controls(el, nv => { v = nv; drawAll(); });
      v = get();
      $$(el, '.po-mode button').forEach(b => { if (b.dataset.m === mode) b.click(); });
    }
  };

  // ============================================================ Curva peraltada en 3D (dinámica circular)
  LABS.curva3d = {
    title: 'Auto en una curva peraltada (3D)', sec: 'dinamica', d3: true,
    desc: 'Un auto toma una curva con peralte y rozamiento. Calcula la velocidad máxima y mínima, y la que no necesita rozamiento. Si te pasás, el auto se va de la curva.',
    mount(el) {
      el.innerHTML = shell('Curva peraltada', 'La resultante de N y fr apunta al centro: es la fuerza centrípeta',
        '<div class="lab-grid"><div class="cu-scene"></div><div class="lab-side">' +
        slider('R', 'Radio de la curva', 10, 100, 1, 40, 'm') + slider('th', 'Peralte θ', 0, 40, 1, 15, '°') + slider('mu', 'Coef. de rozamiento μₑ', 0, 1.2, 0.01, 0.5) + slider('v', 'Velocidad del auto', 1, 50, 0.5, 18, 'm/s') +
        '<p class="lab-note">Flechas sobre el auto: peso (rojo), normal (azul) y rozamiento (verde). Su suma es la fuerza centrípeta (naranja, más arriba), siempre horizontal hacia el centro.</p></div></div><div class="cu-read"></div><p class="lab-note cu-msg"></p>');
      const S = scene3d($(el, '.cu-scene'), { cam: [0, 45, 70], target: [0, 0, 0], grid: 0, floor: 300, shadow: 90 });
      if (!S) return;
      const T = theme(el), T3 = S.T3;
      let v, road = null, ang = 0, drift = 0;
      const car = new T3.Group();
      const body = new T3.Mesh(new T3.BoxGeometry(4.2, 1.1, 2), S.mat(T.c.r)); body.position.y = 0.9; body.castShadow = true; car.add(body);
      const top = new T3.Mesh(new T3.BoxGeometry(2.2, 0.9, 1.8), S.mat('#dfe7f2')); top.position.set(-0.3, 1.8, 0); top.castShadow = true; car.add(top);
      [[1.4, 1], [1.4, -1], [-1.4, 1], [-1.4, -1]].forEach(([x, z]) => { const w = new T3.Mesh(new T3.CylinderGeometry(0.45, 0.45, 0.4, 16), S.mat('#222')); w.rotation.x = Math.PI / 2; w.position.set(x, 0.45, z); car.add(w); });
      S.scene.add(car);
      const aW = S.fatArrow(T.c.r, 0.9), aN = S.fatArrow(T.c.b, 0.9), aF = S.fatArrow(T.c.g, 0.9), aC = S.fatArrow(T.c.o, 1.1);
      let deco = null;
      const read = readout($(el, '.cu-read'), [['vmax', 'v máxima', 'm/s'], ['vmin', 'v mínima', 'm/s'], ['v0', 'v sin rozamiento', 'm/s'], ['ac', 'a centrípeta = v²/R', 'm/s²'], ['fr', 'Rozamiento necesario / N', '']]);
      const build = () => {
        if (road) S.scene.remove(road);
        if (deco) { S.scene.remove(deco); deco.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
        const th = rad(v.th), w = 10;
        // anillo cónico: borde interior más bajo
        const geo = new T3.CylinderGeometry(v.R + w / 2 * Math.cos(th), v.R - w / 2 * Math.cos(th), w * Math.sin(th) + 0.01, 96, 1, true);
        road = new T3.Mesh(geo, S.mat(T.dark ? '#515a70' : '#8a93a5', { side: T3.DoubleSide, roughness: 0.9 }));
        road.position.y = w / 2 * Math.sin(th);
        road.receiveShadow = true;
        S.scene.add(road);
        // borde interior, borde exterior y línea central de la pista, e isla central
        deco = new T3.Group();
        const ring = (r, y, color) => { const pts = []; for (let i = 0; i <= 128; i++) { const a = i / 128 * Math.PI * 2; pts.push(new T3.Vector3(r * Math.cos(a), y, r * Math.sin(a))); } return new T3.Line(new T3.BufferGeometry().setFromPoints(pts), new T3.LineBasicMaterial({ color })); };
        const rin = v.R - w / 2 * Math.cos(th), rout = v.R + w / 2 * Math.cos(th);
        deco.add(ring(rin, 0.03, '#f3f4f6')); deco.add(ring(rout, w * Math.sin(th) + 0.03, '#f3f4f6')); deco.add(ring(v.R, w / 2 * Math.sin(th) + 0.03, '#fbbf24'));
        const isla = new T3.Mesh(new T3.CylinderGeometry(rin, rin, 0.06, 64), S.mat(T.dark ? '#25382b' : '#9ec7a4', { roughness: 1 }));
        isla.position.y = 0.03; isla.receiveShadow = true; deco.add(isla);
        S.scene.add(deco);
        S.frameTo([0, v.R * 0.75 + 10, v.R * 1.25 + 14], [0, 0, 0]);
      };
      const calc = () => {
        const th = rad(v.th), R = v.R, mu = v.mu;
        const den1 = Math.cos(th) - mu * Math.sin(th);
        const vmax = den1 > 0 ? Math.sqrt(R * g * (Math.sin(th) + mu * Math.cos(th)) / den1) : Infinity;
        const num2 = Math.sin(th) - mu * Math.cos(th);
        const vmin = num2 > 0 ? Math.sqrt(R * g * num2 / (Math.cos(th) + mu * Math.sin(th))) : 0;
        const v0 = Math.sqrt(R * g * Math.tan(th));
        // rozamiento necesario (positivo = hacia adentro, a lo largo del plano)
        const ac = v.v * v.v / R;
        const frN = (ac * Math.cos(th) - g * Math.sin(th)) / (g * Math.cos(th) + ac * Math.sin(th));
        return { vmax, vmin, v0, ac, frN };
      };
      S.onFrame = dt => {
        if (!v) return;
        const k = calc();
        const out = v.v > k.vmax ? 1 : v.v < k.vmin ? -1 : 0;
        if (out) drift = Math.min(25, drift + dt * 6); else drift = Math.max(0, drift - dt * 10);
        ang += v.v / v.R * dt * 0.6;
        const th = rad(v.th), r = v.R + out * drift;
        const y = (r - (v.R - 5 * Math.cos(th))) * Math.tan(th);
        car.position.set(r * Math.cos(ang), Math.max(0, out === 0 ? y : y), -r * Math.sin(ang));
        car.rotation.set(0, ang + Math.PI / 2, 0);   // el auto avanza tangente a la pista
        car.rotateX(-th * (out === 0 ? 1 : 0.6));
        const rh = [Math.cos(ang), 0, -Math.sin(ang)], N = g * Math.cos(th) + k.ac * Math.sin(th), fr = N * k.frN;
        const sc = 4 / Math.max(N, g, Math.abs(fr), k.ac, 1), o = [car.position.x, car.position.y + 1.3, car.position.z];
        aW.userData.set(o, [0, -g, 0], sc);
        aN.userData.set(o, [-Math.sin(th) * rh[0] * N, Math.cos(th) * N, -Math.sin(th) * rh[2] * N], sc);
        aF.userData.set(o, [-Math.cos(th) * rh[0] * fr, -Math.sin(th) * fr, -Math.cos(th) * rh[2] * fr], sc);
        aC.userData.set([o[0], o[1] + 2.6, o[2]], [-rh[0] * k.ac, 0, -rh[2] * k.ac], sc);
      };
      const msg = () => {
        const k = calc();
        read({ vmax: isFinite(k.vmax) ? k.vmax : 'sin límite', vmin: k.vmin, v0: k.v0, ac: k.ac, fr: k.frN });
        $(el, '.cu-msg').innerHTML = v.v > k.vmax ? '<b class="bad-msg">Se va hacia afuera:</b> la velocidad supera la máxima. El rozamiento ya no alcanza para dar la fuerza centrípeta.'
          : v.v < k.vmin ? '<b class="bad-msg">Se desliza hacia adentro:</b> va tan despacio que el peralte lo hace bajar.'
            : '<b class="ok-msg">Toma la curva.</b> ' + (Math.abs(k.frN) < 0.01 ? 'A esta velocidad no necesita rozamiento.' : 'Necesita un rozamiento ' + (k.frN > 0 ? 'hacia adentro' : 'hacia afuera') + ' de ' + fmt(Math.abs(k.frN), 2) + ' N por cada newton de normal (máximo μₑ = ' + fmt(v.mu, 2) + ').');
      };
      const get = controls(el, (nv, key) => { v = nv; if (key === 'R' || key === 'th') build(); msg(); });
      v = get(); build(); msg();
    }
  };
})();
