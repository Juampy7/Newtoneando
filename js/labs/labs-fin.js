/* Simuladores del final: oscilaciones, elasticidad y ondas, fluidos y óptica. */
(function () {
  'use strict';
  const { $, $$, fmt, shell, slider, controls, canvas2d, D, loop, playBar, bindPlay, scene3d, readout, theme } = window.LAB;
  const LABS = window.LABS;
  const g = 9.8;
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;

  // ============================================================ MAS: masa y resorte con gráficos y amortiguamiento
  LABS.mas = {
    title: 'Masa y resorte: MAS y amortiguamiento', sec: 'oscilaciones',
    desc: 'Un bloque oscila unido a un resorte. Mirá x(t), v(t) y la energía; agregá rozamiento viscoso para ver la oscilación amortiguada.',
    mount(el) {
      el.innerHTML = shell('Masa y resorte', 'ω = √(k/m) · T = 2π√(m/k)',
        '<div class="lab-grid"><div><div class="ms-cv"></div><div class="ms-plot"></div><div class="legend"><span><i style="background:var(--q1)"></i>x(t)</span><span><i style="background:var(--q2)"></i>v(t)</span></div></div><div class="lab-side">' +
        slider('m', 'Masa', 0.1, 5, 0.1, 1, 'kg') + slider('k', 'Constante k', 5, 500, 5, 100, 'N/m') + slider('A', 'Amplitud inicial', 0.02, 0.3, 0.01, 0.2, 'm') + slider('b', 'Amortiguamiento b', 0, 5, 0.05, 0, 'kg/s') +
        '<div class="ms-bars"></div></div></div>' + playBar() + '<div class="ms-read"></div>');
      const T = theme(el);
      el.style.setProperty('--q1', T.c.b); el.style.setProperty('--q2', T.c.o);
      let v, t = 0, x = 0, vel = 0, hist = [];
      const read = readout($(el, '.ms-read'), [['w', 'ω', 'rad/s'], ['T', 'Período', 's'], ['f', 'Frecuencia', 'Hz'], ['vmax', 'v máxima (sin amort.)', 'm/s'], ['E', 'Energía actual', 'J'], ['reg', 'Régimen', '']]);
      const cv = canvas2d($(el, '.ms-cv'), 110, () => draw()), pl = canvas2d($(el, '.ms-plot'), 160, () => draw());
      $(el, '.ms-bars').innerHTML = '<div class="bars" style="height:110px"><div><i class="eb1" style="background:' + T.c.b + '"></i><span>Cinética</span></div><div><i class="eb2" style="background:' + T.c.g + '"></i><span>Elástica</span></div></div>';
      function draw() {
        if (!v) return;
        const c = cv.ctx; cv.clear();
        const W = cv.w, x0 = 20, eq = W * 0.55, s = (W * 0.35) / 0.32;
        D.rect(c, 10, 20, 10, 70, cv.T.bg2, cv.T.ink2);
        D.line(c, 10, 90, W - 10, 90, cv.T.ink2, 2);
        const bx = eq + x * s;
        c.save(); c.strokeStyle = T.c.v; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, 60);
        const n = 16; for (let i = 1; i <= n; i++) c.lineTo(x0 + (bx - 25 - x0) * i / n, 60 + (i === n ? 0 : (i % 2 ? -12 : 12))); c.stroke(); c.restore();
        D.rect(c, bx - 25, 40, 50, 50, T.c.o);
        D.line(c, eq, 20, eq, 96, cv.T.ink2, 1, [3, 3]); D.text(c, 'x = 0', eq, 16, cv.T.ink2, 11, 'center');
        pl.clear();
        const tmax = Math.max(10, t);
        const f = pl.frame(tmax - 10, tmax, -0.35, 0.35, { l: 40, r: 10, t: 8, b: 22 });
        D.axes(pl, f, 't (s)', '');
        const vs = Math.sqrt(v.k / v.m);
        D.pts(pl, f, hist.map(h => [h[0], h[1]]), T.c.b, 2);
        D.pts(pl, f, hist.map(h => [h[0], h[2] / Math.max(vs, 1)]), T.c.o, 1.6);
        const ec = 0.5 * v.m * vel * vel, ep = 0.5 * v.k * x * x, E0 = 0.5 * v.k * v.A * v.A;
        $(el, '.eb1').style.height = 100 * ec / E0 + '%'; $(el, '.eb2').style.height = 100 * ep / E0 + '%';
        const w = Math.sqrt(v.k / v.m), bc = 2 * Math.sqrt(v.k * v.m);
        read({ w, T: 2 * Math.PI / w, f: w / 2 / Math.PI, vmax: v.A * w, E: ec + ep, reg: v.b === 0 ? 'sin amortiguar' : v.b < bc ? 'subamortiguado' : v.b === bc ? 'crítico' : 'sobreamortiguado' });
      }
      const L = loop(el, dt => {
        const n = 20, h = dt / n;
        for (let i = 0; i < n; i++) { const a = (-v.k * x - v.b * vel) / v.m; vel += a * h; x += vel * h; }
        t += dt; hist.push([t, x, vel]); if (hist.length > 1200) hist.shift();
        draw();
      });
      const reset = () => { t = 0; x = v.A; vel = 0; hist = [[0, x, 0]]; draw(); };
      bindPlay(el, L, reset);
      const get = controls(el, (nv, k) => { v = nv; if (k === 'A' || k === 'm' || k === 'k') { L.reset(); L.onchange(); reset(); } else draw(); });
      v = get(); reset();
    }
  };

  // ============================================================ Péndulo 3D: simple contra físico y ángulo grande
  LABS.pendulo3d = {
    title: 'Péndulo simple y péndulo físico (3D)', sec: 'oscilaciones', d3: true,
    desc: 'Un péndulo simple y una varilla colgada del extremo, lado a lado. Compará sus períodos y mirá qué pasa con ángulos grandes.',
    mount(el) {
      el.innerHTML = shell('Péndulos', 'T = 2π√(L/g) · T = 2π√(I/mgd)',
        '<div class="lab-grid"><div class="pe-scene"></div><div class="lab-side">' +
        slider('L', 'Largo', 0.2, 2.5, 0.05, 1, 'm') + slider('th', 'Amplitud inicial', 2, 80, 1, 15, '°') + slider('g', 'Gravedad', 1.6, 25, 0.1, 9.8, 'm/s²') +
        '<label class="chk"><input type="checkbox" data-k="fis" checked> Mostrar la varilla (péndulo físico)</label></div></div>' + playBar() + '<div class="pe-read"></div><p class="lab-note">Con ángulos grandes el período real (medido) supera al de la fórmula: la aproximación sen θ ≈ θ deja de valer.</p>');
      const S = scene3d($(el, '.pe-scene'), { cam: [0, 1.2, 4.2], target: [0, 1.2, 0], floor: 20, shadow: 5 });
      if (!S) return;
      const T = theme(el), T3 = S.T3;
      const bar = S.box(2.4, 0.06, 0.06, '#666'); bar.position.y = 2.6;
      const p1 = new T3.Group(), p2 = new T3.Group(); p1.position.set(-0.5, 2.6, 0); p2.position.set(0.6, 2.6, 0); S.scene.add(p1); S.scene.add(p2);
      const thread = new T3.Mesh(new T3.CylinderGeometry(0.008, 0.008, 1, 8), S.mat(T.dark ? '#ddd' : '#333')); p1.add(thread);
      const bob = new T3.Mesh(new T3.SphereGeometry(0.08, 24, 16), S.mat(T.c.o)); bob.castShadow = true; p1.add(bob);
      const rod = new T3.Mesh(new T3.BoxGeometry(0.05, 1, 0.05), S.mat(T.c.b)); rod.castShadow = true; p2.add(rod);
      let v, t = 0, s1 = [0, 0], s2 = [0, 0], c1 = { n: 0, last: 0, T: 0 }, c2 = { n: 0, last: 0, T: 0 };
      const read = readout($(el, '.pe-read'), [['T1', 'Simple: T (fórmula)', 's'], ['m1', 'Simple: T medido', 's'], ['T2', 'Varilla: T (fórmula)', 's'], ['m2', 'Varilla: T medido', 's']]);
      const reset = () => { t = 0; s1 = [rad(v.th), 0]; s2 = [rad(v.th), 0]; c1 = { n: 0, last: 0, T: 0, prev: 0 }; c2 = { n: 0, last: 0, T: 0, prev: 0 }; pose(); };
      const pose = () => {
        thread.scale.y = v.L; thread.position.y = -v.L / 2; bob.position.y = -v.L;
        p1.rotation.z = s1[0];
        rod.scale.y = v.L; rod.position.y = -v.L / 2; p2.rotation.z = s2[0]; p2.visible = !!v.fis;
        const Tf1 = 2 * Math.PI * Math.sqrt(v.L / v.g), Tf2 = 2 * Math.PI * Math.sqrt(2 * v.L / (3 * v.g));
        read({ T1: Tf1, m1: c1.T || '—', T2: Tf2, m2: c2.T || '—' }, { T1: 3, m1: 3, T2: 3, m2: 3 });
      };
      const step = (s, w2, h) => { const a = -w2 * Math.sin(s[0]); s[1] += a * h; s[0] += s[1] * h; };
      const track = (c, s) => { if (c.prev < 0 && s[1] >= 0) { if (c.last) c.T = t - c.last; c.last = t; } c.prev = s[1]; };
      const L = loop(el, dt => {
        const n = 40, h = dt / n;
        for (let i = 0; i < n; i++) { t += h; step(s1, v.g / v.L, h); step(s2, 3 * v.g / (2 * v.L), h); track(c1, s1); track(c2, s2); }
        pose();
      });
      bindPlay(el, L, reset);
      const get = controls(el, (nv, k) => { v = nv; if (k !== 'fis') { L.reset(); L.onchange(); reset(); } else pose(); });
      v = get(); reset();
    }
  };

  // ============================================================ Ensayo de tracción
  LABS.traccion = {
    title: 'Ensayo de tracción', sec: 'ondas',
    desc: 'Estirá un alambre de distintos materiales: zona elástica (Hooke), límite elástico, zona plástica y rotura.',
    mount(el) {
      const MAT = { acero: { Y: 200e9, el: 250e6, rot: 400e6, n: 'Acero' }, aluminio: { Y: 70e9, el: 95e6, rot: 110e6, n: 'Aluminio' }, cobre: { Y: 110e9, el: 70e6, rot: 220e6, n: 'Cobre' }, vidrio: { Y: 60e9, el: 50e6, rot: 50e6, n: 'Vidrio' } };
      el.innerHTML = shell('Ensayo de tracción', 'σ = F/A · ε = ΔL/L₀ · σ = Yε',
        '<div class="lab-grid"><div class="tc-cv"></div><div class="lab-side"><label>Material <select data-k="mat">' + Object.keys(MAT).map(k => '<option value="' + k + '">' + MAT[k].n + '</option>').join('') + '</select></label>' +
        slider('d', 'Diámetro del alambre', 0.5, 5, 0.1, 2, 'mm') + slider('L0', 'Largo inicial', 0.5, 5, 0.1, 2, 'm') + slider('F', 'Fuerza', 0, 1500, 5, 300, 'N') +
        '</div></div><div class="tc-read"></div><p class="lab-note tc-msg"></p>');
      const T = theme(el);
      let v;
      const read = readout($(el, '.tc-read'), [['s', 'Tensión σ', 'MPa'], ['e', 'Deformación ε', '×10⁻³'], ['dL', 'Alargamiento ΔL', 'mm'], ['k', 'k equivalente = AY/L₀', 'N/m']]);
      const cv = canvas2d($(el, '.tc-cv'), 260, () => draw());
      function draw() {
        if (!v) return;
        const M_ = MAT[v.mat], A = Math.PI * (v.d / 1000) ** 2 / 4, s = v.F / A;
        // curva σ(ε): lineal hasta el límite elástico, luego plástica suave hasta la rotura
        const eEl = M_.el / M_.Y, eRot = M_.rot === M_.el ? eEl : eEl * 12;
        const sig = e => (e <= eEl ? M_.Y * e : M_.el + (M_.rot - M_.el) * Math.sqrt(Math.min(1, (e - eEl) / (eRot - eEl))));
        const eps = s <= M_.el ? s / M_.Y : (s >= M_.rot ? eRot : eEl + (eRot - eEl) * ((s - M_.el) / (M_.rot - M_.el)) ** 2);
        cv.clear();
        const f = cv.frame(0, eRot * 1.15 * 1000, 0, M_.rot * 1.2 / 1e6, { l: 50, r: 14, t: 12, b: 28 });
        D.axes(cv, f, 'ε (×10⁻³)', 'σ (MPa)');
        D.curve(cv, f, e => sig(e / 1000) / 1e6, 0, eRot * 1000, T.c.b, 2.4, 300);
        D.line(cv.ctx, f.X(eEl * 1000), f.Y(0), f.X(eEl * 1000), f.Y(M_.el / 1e6), cv.T.ink2, 1, [3, 3]);
        D.text(cv.ctx, 'límite elástico', f.X(eEl * 1000) + 4, f.Y(M_.el / 1e6) - 6, cv.T.ink2, 11);
        const broke = s > M_.rot;
        D.circle(cv.ctx, f.X(Math.min(eps, eRot) * 1000), f.Y(Math.min(s, M_.rot) / 1e6), 7, broke ? T.c.r : T.c.o);
        read({ s: s / 1e6, e: eps * 1000, dL: eps * v.L0 * 1000, k: A * M_.Y / v.L0 }, { k: 0 });
        $(el, '.tc-msg').innerHTML = broke ? '<b class="bad-msg">¡Se rompió!</b> La tensión supera la de rotura (' + fmt(M_.rot / 1e6, 0) + ' MPa).' : s > M_.el ? '<b>Zona plástica:</b> al descargar queda alargado en forma permanente.' : '<b>Zona elástica:</b> vale Hooke y recupera su largo al descargarlo.';
      }
      const get = controls(el, nv => { v = nv; draw(); });
      v = get(); draw();
    }
  };

  // ============================================================ Onda viajera en una cuerda
  LABS.onda = {
    title: 'Onda en una cuerda', sec: 'ondas',
    desc: 'Una onda senoidal viaja por una cuerda tensa. Cambiá tensión, densidad, frecuencia y amplitud: la velocidad depende solo del medio.',
    mount(el) {
      el.innerHTML = shell('Onda viajera', 'v = √(F/μ) · λ = v/f',
        '<div class="ov-cv"></div><div class="lab-grid" style="margin-top:8px"><div>' + slider('F', 'Tensión F', 1, 200, 1, 50, 'N') + slider('mu', 'Densidad lineal μ', 0.005, 0.2, 0.005, 0.02, 'kg/m') + '</div><div>' + slider('f', 'Frecuencia', 0.2, 10, 0.1, 2, 'Hz') + slider('A', 'Amplitud', 0.01, 0.15, 0.01, 0.08, 'm') + '</div></div>' + playBar() + '<div class="ov-read"></div><p class="lab-note">El punto rojo es un trocito de cuerda: solo sube y baja. Lo que avanza es la forma de la onda (y la energía).</p>');
      const T = theme(el);
      let v, t = 0;
      const read = readout($(el, '.ov-read'), [['v', 'Velocidad de la onda', 'm/s'], ['l', 'Longitud de onda λ', 'm'], ['T', 'Período', 's'], ['vy', 'v máx de un punto (Aω)', 'm/s'], ['P', 'Potencia media', 'W']]);
      const cv = canvas2d($(el, '.ov-cv'), 180, () => draw());
      function draw() {
        if (!v) return;
        const vel = Math.sqrt(v.F / v.mu), lam = vel / v.f, k = 2 * Math.PI / lam, w = 2 * Math.PI * v.f, Lx = 10;
        cv.clear();
        const f = cv.frame(0, Lx, -0.2, 0.2, { l: 30, r: 10, t: 10, b: 24 });
        D.axes(cv, f, 'x (m)', '', { ny: 4 });
        D.curve(cv, f, x => (x <= vel * t ? v.A * Math.sin(k * x - w * t) : 0), 0, Lx, T.c.b, 2.6, 500);
        const xp = 3, yp = xp <= vel * t ? v.A * Math.sin(k * xp - w * t) : 0;
        D.circle(cv.ctx, f.X(xp), f.Y(yp), 6, T.c.r);
        if (lam < Lx) { D.line(cv.ctx, f.X(6), f.Y(0.17), f.X(6 + lam), f.Y(0.17), T.c.g, 2); D.text(cv.ctx, 'λ', f.X(6 + lam / 2), f.Y(0.17) - 4, T.c.g, 13, 'center', 700); }
        read({ v: vel, l: lam, T: 1 / v.f, vy: v.A * w, P: 0.5 * Math.sqrt(v.mu * v.F) * w * w * v.A * v.A });
      }
      const L = loop(el, dt => { t += dt; draw(); });
      bindPlay(el, L, () => { t = 0; draw(); });
      const get = controls(el, nv => { v = nv; draw(); });
      v = get(); t = 100; draw();
    }
  };

  // ============================================================ Ondas estacionarias
  LABS.estacionarias = {
    title: 'Ondas estacionarias en una cuerda', sec: 'ondas',
    desc: 'Dos ondas iguales que viajan en sentidos opuestos forman una onda estacionaria. Elegí el armónico y mirá nodos y vientres.',
    mount(el) {
      el.innerHTML = shell('Ondas estacionarias', 'L = nλ/2 · fₙ = n v / 2L',
        '<div class="es-cv"></div><div class="lab-grid" style="margin-top:8px"><div>' + slider('n', 'Armónico n', 1, 8, 1, 3) + slider('L', 'Largo de la cuerda', 0.3, 2, 0.05, 1, 'm') + '</div><div>' + slider('F', 'Tensión', 5, 300, 5, 80, 'N') + slider('mu', 'Densidad lineal', 0.001, 0.05, 0.001, 0.005, 'kg/m') +
        '<label class="chk"><input type="checkbox" data-k="comp"> Mostrar las dos ondas viajeras</label></div></div>' + playBar() + '<div class="es-read"></div>');
      const T = theme(el);
      let v, t = 0;
      const read = readout($(el, '.es-read'), [['v', 'Velocidad', 'm/s'], ['l', 'λ', 'm'], ['f', 'Frecuencia fₙ', 'Hz'], ['f1', 'Fundamental f₁', 'Hz'], ['nod', 'Nodos', '']]);
      const cv = canvas2d($(el, '.es-cv'), 200, () => draw());
      function draw() {
        if (!v) return;
        const vel = Math.sqrt(v.F / v.mu), lam = 2 * v.L / v.n, k = 2 * Math.PI / lam, fr = vel / lam, w = 2 * Math.PI * Math.min(fr, 3); // animación lenta
        cv.clear();
        const f = cv.frame(0, v.L, -1.2, 1.2, { l: 20, r: 20, t: 14, b: 20 });
        D.line(cv.ctx, f.X(0), f.Y(0), f.X(v.L), f.Y(0), cv.T.line, 1);
        D.curve(cv, f, x => Math.sin(k * x), 0, v.L, cv.T.line, 1, 300);
        D.curve(cv, f, x => -Math.sin(k * x), 0, v.L, cv.T.line, 1, 300);
        if (v.comp) { D.curve(cv, f, x => 0.5 * Math.sin(k * x - w * t), 0, v.L, T.c.g, 1.4, 300); D.curve(cv, f, x => 0.5 * Math.sin(k * x + w * t), 0, v.L, T.c.o, 1.4, 300); }
        D.curve(cv, f, x => Math.sin(k * x) * Math.cos(w * t), 0, v.L, T.c.b, 2.8, 400);
        for (let i = 0; i <= v.n; i++) D.circle(cv.ctx, f.X(i * lam / 2), f.Y(0), 5, T.c.r);
        D.rect(cv.ctx, f.X(0) - 8, f.Y(1.2), 8, f.Y(-1.2) - f.Y(1.2), cv.T.ink2); D.rect(cv.ctx, f.X(v.L), f.Y(1.2), 8, f.Y(-1.2) - f.Y(1.2), cv.T.ink2);
        read({ v: vel, l: lam, f: fr, f1: vel / (2 * v.L), nod: String(v.n + 1) });
      }
      const L = loop(el, dt => { t += dt * 0.5; draw(); });
      bindPlay(el, L, () => { t = 0; draw(); });
      const get = controls(el, nv => { v = nv; draw(); });
      v = get(); draw();
    }
  };

  // ============================================================ Presión en un tanque y manómetro
  LABS.tanque = {
    title: 'Presión hidrostática y manómetro', sec: 'fluidos',
    desc: 'Un tanque con dos líquidos y un sensor que podés bajar. La presión crece linealmente con la profundidad; el manómetro en U la mide.',
    mount(el) {
      el.innerHTML = shell('Presión en un tanque', 'p = p₀ + ρgh',
        '<div class="lab-grid"><div class="tk-cv"></div><div class="lab-side">' +
        slider('h1', 'Altura del aceite (arriba)', 0, 3, 0.05, 1, 'm') + slider('r1', 'Densidad del aceite', 600, 950, 10, 800, 'kg/m³') + slider('h2', 'Altura del agua (abajo)', 0.5, 4, 0.05, 2, 'm') + slider('y', 'Profundidad del sensor', 0, 7, 0.05, 2, 'm') +
        '<label class="chk"><input type="checkbox" data-k="abs"> Mostrar presión absoluta</label></div></div><div class="tk-read"></div>');
      const T = theme(el);
      let v;
      const read = readout($(el, '.tk-read'), [['p', 'Presión en el sensor', 'kPa'], ['hHg', 'Desnivel en un manómetro de mercurio', 'mm'], ['pf', 'Presión en el fondo (manométrica)', 'kPa']]);
      const cv = canvas2d($(el, '.tk-cv'), 300, () => draw());
      function draw() {
        if (!v) return;
        const H = v.h1 + v.h2, y = Math.min(v.y, H);
        const pAt = d => (d <= v.h1 ? v.r1 * g * d : v.r1 * g * v.h1 + 1000 * g * (d - v.h1));
        const c = cv.ctx; cv.clear();
        const W = cv.w * 0.45, top = 20, sc = (cv.h - 40) / 7;
        D.rect(c, 20, top + 0, W, H * sc, null, cv.T.ink2);
        D.rect(c, 21, top, W - 2, v.h1 * sc, T.dark ? '#5a4a1f' : '#f3dc8a');
        D.rect(c, 21, top + v.h1 * sc, W - 2, v.h2 * sc, T.dark ? '#13324a' : '#9fd0f2');
        D.text(c, 'aceite', 30, top + 16, cv.T.ink, 11); D.text(c, 'agua', 30, top + v.h1 * sc + 16, cv.T.ink, 11);
        D.circle(c, 20 + W / 2, top + y * sc, 7, T.c.r);
        // gráfico p(d)
        const f = cv.frame(0, pAt(7) / 1000 * 1.05 + (v.abs ? 101.3 : 0), 7, 0, { l: cv.w * 0.55, r: 12, t: top, b: 20 });
        D.axes(cv, f, 'p (kPa)', 'profundidad', { ny: 7 });
        D.curve(cv, f, () => 0, 0, 0, T.c.b, 0);
        const pts = []; for (let i = 0; i <= 100; i++) { const d = H * i / 100; pts.push([pAt(d) / 1000 + (v.abs ? 101.3 : 0), d]); }
        // en este gráfico x = presión y = profundidad
        const fr = cv.frame(0, (pAt(H) / 1000 + (v.abs ? 101.3 : 0)) * 1.1 + 1, H > 0 ? H : 1, 0, { l: cv.w * 0.55, r: 12, t: top, b: 20 });
        D.pts(cv, fr, pts, T.c.b, 2.4);
        D.circle(c, fr.X(pAt(y) / 1000 + (v.abs ? 101.3 : 0)), fr.Y(y), 6, T.c.r);
        D.text(c, 'p (kPa) →', cv.w - 12, cv.h - 4, cv.T.ink2, 11, 'right');
        D.text(c, 'quiebre en la interfaz', fr.X(pAt(v.h1) / 1000) + 6, fr.Y(v.h1) - 4, cv.T.ink2, 10);
        read({ p: pAt(y) / 1000 + (v.abs ? 101.3 : 0), hHg: pAt(y) / (13600 * g) * 1000, pf: pAt(H) / 1000 }, { hHg: 0 });
      }
      const get = controls(el, nv => { v = nv; draw(); });
      v = get(); draw();
    }
  };

  // ============================================================ Prensa hidráulica
  LABS.prensa = {
    title: 'Prensa hidráulica', sec: 'fluidos',
    desc: 'Empujá el pistón chico: la presión se transmite y el grande levanta una carga mucho mayor, pero se mueve mucho menos.',
    mount(el) {
      el.innerHTML = shell('Prensa hidráulica', 'F₁/A₁ = F₂/A₂ · F₁d₁ = F₂d₂',
        '<div class="lab-grid"><div class="pr-cv"></div><div class="lab-side">' +
        slider('d1', 'Diámetro del pistón chico', 1, 10, 0.5, 3, 'cm') + slider('d2', 'Diámetro del pistón grande', 10, 60, 1, 30, 'cm') + slider('F1', 'Fuerza en el chico', 10, 500, 5, 100, 'N') + slider('x1', 'Cuánto baja el chico', 0, 30, 0.5, 10, 'cm') +
        '</div></div><div class="pr-read"></div>');
      const T = theme(el);
      let v;
      const read = readout($(el, '.pr-read'), [['p', 'Presión transmitida', 'kPa'], ['F2', 'Fuerza en el grande', 'N'], ['m', 'Masa que levanta', 'kg'], ['x2', 'Cuánto sube el grande', 'mm'], ['W', 'Trabajo de entrada = salida', 'J']]);
      const cv = canvas2d($(el, '.pr-cv'), 240, () => draw());
      function draw() {
        if (!v) return;
        const A1 = Math.PI * (v.d1 / 200) ** 2, A2 = Math.PI * (v.d2 / 200) ** 2, p = v.F1 / A1, F2 = p * A2, x2 = v.x1 * A1 / A2;
        const c = cv.ctx; cv.clear();
        const W = cv.w, base = 200, w1 = 10 + v.d1 * 3, w2 = 20 + v.d2 * 3;
        const xa = W * 0.2, xb = W * 0.65;
        const h1 = 120 - v.x1 * 2, h2 = 120 + x2 * 2 / 10;
        D.rect(c, xa - w1 / 2, base - h1, w1, h1, T.dark ? '#13324a' : '#9fd0f2');
        D.rect(c, xb - w2 / 2, base - h2, w2, h2, T.dark ? '#13324a' : '#9fd0f2');
        D.rect(c, xa - w1 / 2, base, xb + w2 / 2 - (xa - w1 / 2), 24, T.dark ? '#13324a' : '#9fd0f2', cv.T.ink2);
        D.rect(c, xa - w1 / 2, base - h1 - 8, w1, 8, cv.T.ink2); D.rect(c, xb - w2 / 2, base - h2 - 10, w2, 10, cv.T.ink2);
        D.arrow(c, xa, base - h1 - 70, xa, base - h1 - 10, T.c.r, 2.6, 'F₁');
        D.rect(c, xb - 30, base - h2 - 50, 60, 40, T.c.o); D.text(c, fmt(F2 / g, 0) + ' kg', xb, base - h2 - 25, '#fff', 12, 'center', 700);
        read({ p: p / 1000, F2, m: F2 / g, x2: x2 * 10, W: v.F1 * v.x1 / 100 }, { m: 0, x2: 2 });
      }
      const get = controls(el, nv => { v = nv; draw(); });
      v = get(); draw();
    }
  };

  // ============================================================ Arquímedes 3D
  LABS.arquimedes3d = {
    title: 'Principio de Arquímedes (3D)', sec: 'fluidos', d3: true,
    desc: 'Un cubo en un tanque: si flota, se hunde hasta que el empuje iguala al peso. Cambiá su densidad y la del líquido.',
    mount(el) {
      el.innerHTML = shell('Flotación', 'E = ρ_fluido · g · V_sumergido',
        '<div class="lab-grid"><div class="ar-scene"></div><div class="lab-side">' +
        slider('rc', 'Densidad del cubo', 100, 3000, 10, 600, 'kg/m³') + slider('a', 'Arista del cubo', 0.1, 0.5, 0.01, 0.3, 'm') +
        '<label>Líquido <select data-k="rf"><option value="1000">Agua (1000)</option><option value="1025">Agua de mar (1025)</option><option value="800">Aceite (800)</option><option value="13600">Mercurio (13 600)</option></select></label>' +
        '<label class="chk"><input type="checkbox" data-k="dina"> Colgado de un dinamómetro</label></div></div><div class="ar-read"></div><p class="lab-note ar-msg"></p>');
      const S = scene3d($(el, '.ar-scene'), { cam: [1.6, 1.4, 2.4], target: [0, 0.5, 0], floor: 20, shadow: 4 });
      if (!S) return;
      const T = theme(el), T3 = S.T3;
      const tank = new T3.Mesh(new T3.BoxGeometry(1.4, 1.2, 1), new T3.MeshStandardMaterial({ color: '#9fb5c8', transparent: true, opacity: 0.18, side: T3.DoubleSide, depthWrite: false }));
      tank.position.y = 0.6; S.scene.add(tank);
      const water = new T3.Mesh(new T3.BoxGeometry(1.38, 0.9, 0.98), new T3.MeshStandardMaterial({ color: '#3b8fd9', transparent: true, opacity: 0.38, depthWrite: false }));
      water.position.y = 0.45; S.scene.add(water);
      const cube = S.box(1, 1, 1, T.c.o);
      const thread = S.box(0.01, 1, 0.01, T.dark ? '#ddd' : '#333');
      const eArr = S.fatArrow(T.c.b, 0.8), pArr = S.fatArrow(T.c.r, 0.8);
      let v, y = 1.2, vy = 0;
      const read = readout($(el, '.ar-read'), [['P', 'Peso', 'N'], ['E', 'Empuje', 'N'], ['fs', 'Fracción sumergida', '%'], ['Pa', 'Peso aparente (dinamómetro)', 'N']]);
      S.onFrame = dt => {
        if (!v) return;
        water.material.color.set(v.rf > 5000 ? '#b8bcc4' : v.rf < 900 ? '#d9b44a' : '#3b8fd9');
        const a = v.a, Vc = a ** 3, P = v.rc * Vc * g, surf = 0.9;
        cube.scale.setScalar(a);
        const sub = Math.max(0, Math.min(a, surf - (y - a / 2)));
        const E = v.rf * g * a * a * sub;
        const target = v.dina ? surf - a / 2 - 0.05 : null;
        if (v.dina) { y += (target - y) * Math.min(1, dt * 3); vy = 0; }
        else {
          const drag = -vy * 8 * (sub > 0 ? 1 : 0.1);
          const acc = (E - P) / (v.rc * Vc) + drag;
          vy += acc * dt; y += vy * dt;
          if (y - a / 2 < 0) { y = a / 2; vy = 0; }
        }
        cube.position.set(0, y, 0);
        thread.visible = !!v.dina; thread.scale.y = 2.2 - (y + a / 2); thread.position.set(0, (2.2 + y + a / 2) / 2, 0);
        eArr.userData.set([0.0, y, a / 2 + 0.02], [0, E, 0], 0.6 / Math.max(P, E, 1));
        pArr.userData.set([0.0, y, a / 2 + 0.02], [0, -P, 0], 0.6 / Math.max(P, E, 1));
        const Ss = sub / a;
        read({ P, E, fs: Ss * 100, Pa: Math.max(0, P - E) }, { fs: 0 });
        $(el, '.ar-msg').innerHTML = v.rc < v.rf ? 'Flota: queda sumergido el ' + fmt(100 * v.rc / v.rf, 0) + ' % (ρ_cubo/ρ_líquido).' : v.rc === v.rf ? 'Queda entre dos aguas.' : 'Se hunde: su densidad supera la del líquido.';
      };
      const get = controls(el, (nv, k) => { v = nv; if (k !== 'dina') { y = 1.2; vy = 0; } });
      v = get();
    }
  };

  // ============================================================ Venturi 3D
  LABS.venturi = {
    title: 'Tubo de Venturi (3D): continuidad y Bernoulli', sec: 'fluidos', d3: true,
    desc: 'Agua que pasa por un estrechamiento: la velocidad sube y la presión baja. Las columnas de agua muestran la presión de cada sección y la línea de energía total se mantiene constante. Se gira arrastrando.',
    mount(el) {
      el.innerHTML = shell('Tubo de Venturi', 'A₁v₁ = A₂v₂ · p/ρg + v²/2g = constante',
        '<div class="lab-grid"><div class="vn-scene"></div><div class="lab-side">' +
        slider('D1', 'Diámetro de la parte ancha', 2, 10, 0.5, 6, 'cm') + slider('D2', 'Diámetro de la garganta', 1, 9, 0.5, 3, 'cm') +
        slider('v1', 'Velocidad en la parte ancha', 0.1, 3, 0.05, 0.6, 'm/s') + slider('h1', 'Altura de la columna en la entrada', 10, 60, 1, 40, 'cm') +
        '<p class="lab-note">Las partículas van en cámara lenta y cambian de color con la rapidez: azul lento, naranja rápido.</p></div></div><div class="vn-read"></div><p class="lab-note vn-msg"></p>');
      const S = scene3d($(el, '.vn-scene'), { cam: [3.6, 2.8, 6.4], target: [0, 1.9, 0], floor: 24, shadow: 8, height: w => Math.max(340, Math.min(520, w * 0.85)) });
      if (!S) return;
      const T3 = S.T3, T = theme(el);
      const KR = 0.09;           // radios: 1 cm del problema = 0.09 unidades de la escena
      const KH = 0.04;           // alturas de las columnas: 1 cm = 0.04 unidades
      const Y0 = 0.9;            // altura del eje del tubo
      const PX = [-1.75, 0, 1.75];
      const TOPH = 4.7;          // altura de los tubitos transparentes
      const radius = (x, r1, r2) => {
        const ax = Math.abs(x);
        if (ax <= 0.5) return r2;
        if (ax >= 1.5) return r1;
        return r2 + (r1 - r2) * (0.5 - 0.5 * Math.cos(Math.PI * (ax - 0.5)));
      };
      const glass = new T3.MeshStandardMaterial({ color: '#a9c8e2', transparent: true, opacity: 0.22, side: T3.DoubleSide, depthWrite: false, roughness: 0.2 });
      const water = new T3.MeshStandardMaterial({ color: '#3b8fd9', transparent: true, opacity: 0.4, depthWrite: false });
      const pipe = new T3.Mesh(new T3.BufferGeometry(), glass), fluid = new T3.Mesh(new T3.BufferGeometry(), water);
      pipe.rotation.z = fluid.rotation.z = -Math.PI / 2; pipe.position.y = fluid.position.y = Y0;
      S.scene.add(pipe); S.scene.add(fluid);
      // base y soportes
      S.box(5.2, 0.1, 1.2, T.dark ? '#2c3340' : '#c9ced6').position.set(0, 0.05, 0);
      [-1.9, 1.9].forEach(x => { const r = S.cyl(0.04, 0.04, Y0 - 0.35, T.dark ? '#8a93a3' : '#6b7280'); r.position.set(x, 0.1 + (Y0 - 0.35) / 2, 0); });
      // tubitos piezométricos: vidrio, columna de agua y rótulo
      const tubes = PX.map((x, i) => {
        const gl = new T3.Mesh(new T3.CylinderGeometry(0.06, 0.06, 1, 20, 1, true), glass);
        const col = new T3.Mesh(new T3.CylinderGeometry(0.045, 0.045, 1, 20), new T3.MeshStandardMaterial({ color: '#2f86e0', roughness: 0.3 }));
        S.scene.add(gl); S.scene.add(col);
        const lb = S.label('p' + ['₁', '₂', '₃'][i], T.c.ink || (T.dark ? '#e6e9ee' : '#1c2430'), 0.5);
        return { x, gl, col, lb };
      });
      // línea de energía total y línea piezométrica
      const dashMat = new T3.LineDashedMaterial({ color: T.c.o, dashSize: 0.14, gapSize: 0.1 });
      const eLine = new T3.Line(new T3.BufferGeometry().setFromPoints([new T3.Vector3(-2.4, 0, 0), new T3.Vector3(2.4, 0, 0)]), dashMat);
      S.scene.add(eLine);
      const eLab = S.label('Energía total', T.c.o, 0.42); S.scene.add(eLab);
      const pLine = new T3.Line(new T3.BufferGeometry(), new T3.LineBasicMaterial({ color: T.c.b }));
      S.scene.add(pLine);
      const flow = S.fatArrow(T.c.b, 0.8);
      flow.userData.set([-2.9, Y0, 0], [1, 0, 0], 0.7);
      // partículas
      const N = 160, P = [], pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) P.push({ x: -2 + 4 * Math.random(), f: 0.85 * Math.sqrt(Math.random()), th: Math.random() * Math.PI * 2 });
      const pg = new T3.BufferGeometry();
      pg.setAttribute('position', new T3.BufferAttribute(pos, 3)); pg.setAttribute('color', new T3.BufferAttribute(col, 3));
      const pts = new T3.Points(pg, new T3.PointsMaterial({ size: 0.075, vertexColors: true, sizeAttenuation: true }));
      pts.frustumCulled = false; S.scene.add(pts);
      const cLo = new T3.Color('#3b8fd9'), cHi = new T3.Color('#ff8a3d'), cc = new T3.Color();

      const read = readout($(el, '.vn-read'), [['Q', 'Caudal', 'L/s'], ['v2', 'Velocidad en la garganta', 'm/s'], ['dp', 'p₁ − p₂', 'Pa'], ['dh', 'Diferencia de columnas', 'cm']]);
      let v = null, r1 = 0.15, r2 = 0.075, v2 = 0, hs = [0, 0, 0];
      function rebuild() {
        const D2 = Math.min(v.D2, v.D1);
        r1 = v.D1 / 2 * KR; r2 = D2 / 2 * KR;
        const A1 = Math.PI * (v.D1 / 200) ** 2, A2 = Math.PI * (D2 / 200) ** 2;
        v2 = v.v1 * A1 / A2;
        const mk = k => { const pts2 = []; for (let i = 0; i <= 90; i++) { const x = -2 + 4 * i / 90; pts2.push(new T3.Vector2(radius(x, r1, r2) * k, x)); } return new T3.LatheGeometry(pts2, 48); };
        pipe.geometry.dispose(); pipe.geometry = mk(1); fluid.geometry.dispose(); fluid.geometry = mk(0.96);
        const vAt = x => v.v1 * (r1 / radius(x, r1, r2)) ** 2;
        hs = PX.map(x => v.h1 + (v.v1 * v.v1 - vAt(x) ** 2) / (2 * g) * 100);   // altura de la columna sobre el eje, cm
        const tops = [];
        tubes.forEach((t, i) => {
          const base = Y0 + radius(t.x, r1, r2), top = Y0 + Math.max(0, hs[i]) * KH, len = Math.max(0.002, top - base);
          t.gl.scale.y = TOPH - (base - Y0) - 0.4; t.gl.position.set(t.x, base + t.gl.scale.y / 2, 0);
          t.col.scale.y = len; t.col.position.set(t.x, base + len / 2, 0);
          t.lb.position.set(t.x, Math.max(top, base) + 0.28, 0);
          tops.push(new T3.Vector3(t.x, Math.max(top, base), 0));
        });
        pLine.geometry.dispose();
        pLine.geometry = new T3.BufferGeometry().setFromPoints([new T3.Vector3(-2.4, tops[0].y, 0), tops[0], tops[1], tops[2], new T3.Vector3(2.4, tops[2].y, 0)]);
        const H = Y0 + (v.h1 + v.v1 * v.v1 / (2 * g) * 100) * KH;
        eLine.geometry.dispose(); eLine.geometry = new T3.BufferGeometry().setFromPoints([new T3.Vector3(-2.4, H, 0), new T3.Vector3(2.4, H, 0)]); eLine.computeLineDistances();
        eLab.position.set(1.7, H + 0.28, 0);
        const dp = 0.5 * 1000 * (v2 * v2 - v.v1 * v.v1);
        read({ Q: A1 * v.v1 * 1000, v2, dp, dh: (hs[0] - hs[1]) });
        const lowP = hs[1] < radius(0, r1, r2) / KH;
        $(el, '.vn-msg').innerHTML = 'La velocidad se multiplica por (D₁/D₂)² = <b>' + fmt((v.D1 / D2) ** 2, 1) + '</b>.' +
          (lowP ? ' <b>En la garganta la presión baja de la atmosférica</b>: el tubito aspiraría aire (y con presiones aún menores el agua herviría: cavitación). Subí la altura de la entrada o bajá la velocidad.' : ' Fuera de la garganta la presión se recupera (modelo ideal, sin viscosidad).');
      }
      S.onFrame = dt => {
        if (!v) return;
        const vmax = Math.max(v2, v.v1) || 1;
        for (let i = 0; i < N; i++) {
          const p = P[i], r = radius(p.x, r1, r2), sp = v.v1 * (r1 / r) ** 2;
          p.x += sp * 0.6 * dt;
          if (p.x > 2) { p.x = -2; p.f = 0.85 * Math.sqrt(Math.random()); p.th = Math.random() * Math.PI * 2; }
          pos[i * 3] = p.x; pos[i * 3 + 1] = Y0 + r * p.f * Math.cos(p.th); pos[i * 3 + 2] = r * p.f * Math.sin(p.th);
          cc.copy(cLo).lerp(cHi, vmax > v.v1 ? Math.min(1, (sp - v.v1) / (vmax - v.v1)) : 0);
          col[i * 3] = cc.r; col[i * 3 + 1] = cc.g; col[i * 3 + 2] = cc.b;
        }
        pg.attributes.position.needsUpdate = true; pg.attributes.color.needsUpdate = true;
      };
      const get = controls(el, nv => { v = nv; rebuild(); });
      v = get(); rebuild();
    }
  };

  // ============================================================ Torricelli
  LABS.torricelli = {
    title: 'Teorema de Torricelli', sec: 'fluidos',
    desc: 'Un tanque abierto con un orificio. El chorro sale a √(2gh) y hace un tiro horizontal hasta el piso.',
    mount(el) {
      el.innerHTML = shell('Tanque con orificio', 'v = √(2gh) · alcance = 2√(h·y)',
        '<div class="lab-grid"><div class="to-cv"></div><div class="lab-side">' + slider('H', 'Altura del agua en el tanque', 0.5, 3, 0.05, 2, 'm') + slider('yo', 'Altura del orificio sobre el piso', 0, 3, 0.05, 1, 'm') + '</div></div><div class="to-read"></div><p class="lab-note">El alcance es máximo cuando el orificio está a mitad de la altura total del líquido.</p>');
      const T = theme(el);
      let v;
      const read = readout($(el, '.to-read'), [['h', 'Profundidad del orificio', 'm'], ['v', 'Velocidad de salida', 'm/s'], ['x', 'Alcance en el piso', 'm']]);
      const cv = canvas2d($(el, '.to-cv'), 280, () => draw());
      function draw() {
        if (!v) return;
        const yo = Math.min(v.yo, v.H), h = v.H - yo, vel = Math.sqrt(2 * g * h), x = 2 * Math.sqrt(h * yo);
        const c = cv.ctx; cv.clear();
        const f = cv.frame(-1, 6, 0, 3.4, { l: 10, r: 10, t: 10, b: 20 }, true);
        D.line(c, f.X(-1), f.Y(0), f.X(6), f.Y(0), cv.T.ink2, 2);
        D.rect(c, f.X(-0.8), f.Y(v.H), f.X(0) - f.X(-0.8), f.Y(0) - f.Y(v.H), T.dark ? '#13324a' : '#9fd0f2', cv.T.ink2);
        D.curve(cv, f, X => yo - g * X * X / (2 * vel * vel || 1), 0, x, T.c.b, 3, 100);
        D.circle(c, f.X(0), f.Y(yo), 4, T.c.r);
        D.line(c, f.X(-0.4), f.Y(v.H), f.X(-0.4), f.Y(yo), cv.T.ink, 1, [3, 3]); D.text(c, 'h', f.X(-0.4) + 4, f.Y((v.H + yo) / 2), cv.T.ink, 13, 'left', 700);
        D.text(c, fmt(x, 2) + ' m', f.X(x), f.Y(0) + 16, T.c.b, 12, 'center', 700);
        read({ h, v: vel, x });
      }
      const get = controls(el, nv => { v = nv; draw(); });
      v = get(); draw();
    }
  };

  // ============================================================ Refracción: ley de Snell
  LABS.snell = {
    title: 'Refracción y reflexión total', sec: 'optica',
    desc: 'Un rayo pasa de un medio a otro. Cambiá los índices y el ángulo: se cumple n₁ sen θ₁ = n₂ sen θ₂ hasta llegar al ángulo crítico.',
    mount(el) {
      el.innerHTML = shell('Ley de Snell', 'n₁ sen θ₁ = n₂ sen θ₂',
        '<div class="lab-grid"><div class="sn-cv"></div><div class="lab-side">' + slider('n1', 'Índice del medio de arriba n₁', 1, 2.5, 0.01, 1.5, '') + slider('n2', 'Índice del medio de abajo n₂', 1, 2.5, 0.01, 1, '') + slider('th', 'Ángulo de incidencia θ₁', 0, 89, 0.5, 30, '°') + '</div></div><div class="sn-read"></div><p class="lab-note sn-msg"></p>');
      const T = theme(el);
      let v;
      const read = readout($(el, '.sn-read'), [['t2', 'Ángulo de refracción θ₂', '°'], ['tc', 'Ángulo crítico', '°'], ['r', 'Ángulo de reflexión', '°']]);
      const cv = canvas2d($(el, '.sn-cv'), w => Math.min(340, w * 0.75), () => draw());
      function draw() {
        if (!v) return;
        const c = cv.ctx; cv.clear();
        const W = cv.w, H = cv.h, ox = W / 2, oy = H / 2, R = Math.min(W, H) * 0.45;
        D.rect(c, 0, 0, W, oy, T.dark ? 'rgba(132,170,255,' + (0.05 + (v.n1 - 1) * 0.12) + ')' : 'rgba(29,95,214,' + (0.04 + (v.n1 - 1) * 0.1) + ')');
        D.rect(c, 0, oy, W, H - oy, T.dark ? 'rgba(132,170,255,' + (0.05 + (v.n2 - 1) * 0.12) + ')' : 'rgba(29,95,214,' + (0.04 + (v.n2 - 1) * 0.1) + ')');
        D.line(c, 0, oy, W, oy, cv.T.ink2, 1.5); D.line(c, ox, 10, ox, H - 10, cv.T.ink2, 1, [4, 4]);
        D.text(c, 'n₁ = ' + fmt(v.n1, 2), 10, 20, cv.T.ink, 12, 'left', 600); D.text(c, 'n₂ = ' + fmt(v.n2, 2), 10, H - 10, cv.T.ink, 12, 'left', 600);
        const a = rad(v.th), sin2 = v.n1 * Math.sin(a) / v.n2, tot = sin2 > 1;
        const sx = ox - R * Math.sin(a), sy = oy - R * Math.cos(a);
        D.arrow(c, sx, sy, ox, oy, '#e8b100', 3);
        // reflejado: intensidad aproximada (Fresnel simplificado)
        const refl = tot ? 1 : Math.min(1, Math.pow((v.n1 - v.n2) / (v.n1 + v.n2), 2) + Math.pow(Math.sin(a), 8));
        c.save(); c.globalAlpha = 0.25 + 0.75 * refl; D.arrow(c, ox, oy, ox + R * Math.sin(a), oy - R * Math.cos(a), '#e8b100', 2.4); c.restore();
        if (!tot) { const b = Math.asin(sin2); D.arrow(c, ox, oy, ox + R * Math.sin(b), oy + R * Math.cos(b), '#e8b100', 3); }
        const tc = v.n1 > v.n2 ? deg(Math.asin(v.n2 / v.n1)) : NaN;
        read({ t2: tot ? 'no hay' : deg(Math.asin(sin2)), tc: isFinite(tc) ? tc : 'no existe', r: v.th }, { t2: 1, tc: 1, r: 1 });
        $(el, '.sn-msg').innerHTML = tot ? '<b>Reflexión total interna:</b> θ₁ supera el ángulo crítico y toda la luz vuelve al primer medio.' : v.n2 > v.n1 ? 'Pasa a un medio de mayor índice: se acerca a la normal.' : v.n2 < v.n1 ? 'Pasa a un medio de menor índice: se aleja de la normal.' : 'Mismo índice: no se desvía.';
      }
      const get = controls(el, nv => { v = nv; draw(); });
      v = get(); draw();
    }
  };

  // ============================================================ Lentes y espejos: trazado de rayos
  LABS.lentes = {
    title: 'Lentes y espejos: trazado de rayos', sec: 'optica',
    desc: 'Mové el objeto y cambiá la distancia focal. Los tres rayos principales forman la imagen; la ecuación de los focos da su posición y aumento.',
    mount(el) {
      el.innerHTML = shell('Trazado de rayos', '1/s + 1/s′ = 1/f · m = −s′/s',
        '<div class="row" style="margin-bottom:8px"><div class="seg ln-mode"><button type="button" data-m="lente" class="on">Lente delgada</button><button type="button" data-m="espejo">Espejo esférico</button></div></div>' +
        '<div class="ln-cv"></div><div class="lab-grid" style="margin-top:8px"><div>' + slider('s', 'Distancia del objeto s', 2, 60, 0.5, 30, 'cm') + slider('h', 'Altura del objeto', 1, 8, 0.5, 4, 'cm') + '</div><div>' + slider('f', 'Distancia focal f (− = divergente)', -30, 30, 0.5, 10, 'cm') + '</div></div><div class="ln-read"></div><p class="lab-note ln-msg"></p>');
      const T = theme(el);
      let v, mode = 'lente';
      const read = readout($(el, '.ln-read'), [['sp', 'Distancia imagen s′', 'cm'], ['m', 'Aumento m', ''], ['tipo', 'Imagen', '']]);
      const cv = canvas2d($(el, '.ln-cv'), 260, () => draw());
      function draw() {
        if (!v) return;
        const f0 = Math.abs(v.f) < 0.5 ? 0.5 : v.f;
        const c = cv.ctx; cv.clear();
        const F = cv.frame(-70, 70, -15, 15, { l: 10, r: 10, t: 10, b: 10 });
        const X = F.X, Y = F.Y, ax = Y(0);
        D.line(c, X(-70), ax, X(70), ax, cv.T.ink2, 1);
        // dispositivo
        if (mode === 'lente') { D.line(c, X(0), Y(13), X(0), Y(-13), T.c.c, 3); if (f0 > 0) { D.arrow(c, X(0), Y(0), X(0), Y(13), T.c.c, 3); D.arrow(c, X(0), Y(0), X(0), Y(-13), T.c.c, 3); } else { D.line(c, X(-1.5), Y(13), X(1.5), Y(13), T.c.c, 3); D.line(c, X(-1.5), Y(-13), X(1.5), Y(-13), T.c.c, 3); } }
        else { c.save(); c.strokeStyle = T.c.c; c.lineWidth = 3; c.beginPath(); for (let yy = -13; yy <= 13; yy += 0.5) { const xx = -(yy * yy) / (4 * f0) * 0.6; if (yy === -13) c.moveTo(X(xx), Y(yy)); else c.lineTo(X(xx), Y(yy)); } c.stroke(); c.restore(); }
        (mode === 'lente' ? [f0, -f0, 2 * f0, -2 * f0] : [-f0, -2 * f0]).forEach((p, i) => { if (Math.abs(p) < 70) { D.circle(c, X(p), ax, 3, cv.T.ink); D.text(c, i < 2 ? 'F' : '2F', X(p), ax + 14, cv.T.ink2, 10, 'center'); } });
        // objeto (a la izquierda)
        const s = v.s, h = v.h, ox = -s;
        D.arrow(c, X(ox), ax, X(ox), Y(h), T.c.o, 3, 'objeto');
        const sp = 1 / (1 / f0 - 1 / s), mm = -sp / s, hi = mm * h;
        // posición de la imagen: lente → x = +sp; espejo → x = −sp (del lado del objeto si es real)
        const ix = mode === 'lente' ? sp : -sp;
        const col = '#e8b100';
        const ray = (x1, y1, x2, y2, solid) => D.line(c, X(x1), Y(y1), X(x2), Y(y2), col, 1.6, solid ? null : [5, 4]);
        if (mode === 'lente') {
          // 1: paralelo → por F' (o desde F si divergente)
          ray(ox, h, 0, h, true); { const sl = -h / f0; ray(0, h, 70, h + sl * 70, true); if (sp < 0) ray(0, h, ix, hi, false); }
          // 2: por el centro, sin desviarse
          { const sl = (0 - h) / (0 - ox); ray(ox, h, 70, h + sl * (70 - ox), true); if (sp < 0) ray(ox, h, ix, hi, false); }
          // 3: hacia F → sale paralelo
          { const sl = (0 - h) / (-f0 - ox); const y0 = h + sl * (0 - ox); ray(ox, h, 0, y0, true); ray(0, y0, 70, y0, true); if (sp < 0) ray(0, y0, ix, y0, false); }
        } else {
          // espejo: rayos reflejados vuelven hacia la izquierda
          // 1: paralelo al eje → se refleja pasando por F (recta por (0,h) y (−f,0))
          ray(ox, h, 0, h, true); ray(0, h, -70, h - 70 * h / f0, true); if (sp < 0) ray(0, h, ix, h + ix * h / f0, false);
          // 2: al vértice → se refleja simétrico respecto del eje
          ray(ox, h, 0, 0, true); ray(0, 0, -70, -70 * h / s, true); if (sp < 0) ray(0, 0, ix, ix * h / s, false);
        }
        if (isFinite(sp) && Math.abs(ix) < 70 && Math.abs(hi) < 15) D.arrow(c, X(ix), ax, X(ix), Y(hi), sp > 0 ? T.c.v : T.c.g, 3, 'imagen');
        const real = sp > 0;
        read({ sp, m: mm, tipo: !isFinite(sp) || Math.abs(sp) > 1e4 ? 'en el infinito' : (real ? 'real' : 'virtual') + ', ' + (mm < 0 ? 'invertida' : 'derecha') + ', ' + (Math.abs(mm) > 1 ? 'mayor' : Math.abs(mm) < 1 ? 'menor' : 'igual') }, { m: 2 });
        $(el, '.ln-msg').innerHTML = mode === 'lente' ? 'Convención: s′ &gt; 0 imagen real del otro lado de la lente; s′ &lt; 0 imagen virtual del mismo lado que el objeto.' : 'Espejo: f &gt; 0 cóncavo, f &lt; 0 convexo. s′ &gt; 0: imagen real delante del espejo.';
      }
      $$(el, '.ln-mode button').forEach(b => { b.onclick = () => { mode = b.dataset.m; $$(el, '.ln-mode button').forEach(q => q.classList.toggle('on', q === b)); draw(); }; });
      const get = controls(el, nv => { v = nv; draw(); });
      v = get(); draw();
    }
  };
})();
