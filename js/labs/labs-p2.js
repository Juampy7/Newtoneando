/* Simuladores del segundo parcial: energía, sistemas y choques, estática y cuerpo rígido. */
(function () {
  'use strict';
  const { $, $$, fmt, shell, slider, controls, canvas2d, D, loop, playBar, bindPlay, scene3d, readout, theme } = window.LAB;
  const LABS = window.LABS;
  const g = 9.8;
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  const bars = (host, items) => {
    host.innerHTML = '<div class="bars">' + items.map(([k, l, c]) => '<div><b data-bv="' + k + '">0</b><i data-b="' + k + '" style="background:' + c + '"></i><span>' + l + '</span></div>').join('') + '</div>';
    return (vals, max) => { for (const k in vals) { const i = host.querySelector('[data-b="' + k + '"]'); if (i) i.style.height = Math.max(0, Math.min(100, 100 * vals[k] / max)) + '%'; const b = host.querySelector('[data-bv="' + k + '"]'); if (b) b.textContent = fmt(vals[k], 0) + ' J'; } };
  };

  // ============================================================ Trabajo de una fuerza: bloque arrastrado
  LABS.trabajo = {
    title: 'Trabajo y energía cinética', sec: 'energia',
    desc: 'Una fuerza inclinada arrastra un bloque con rozamiento. Mirá el trabajo de cada fuerza y cómo su suma es el cambio de energía cinética.',
    mount(el) {
      el.innerHTML = shell('Trabajo y energía cinética', 'W = F d cos θ · el trabajo neto es ΔEc',
        '<div class="lab-grid"><div class="tr-cv"></div><div class="lab-side">' +
        slider('m', 'Masa', 1, 20, 0.5, 5, 'kg') + slider('F', 'Fuerza aplicada F', 0, 120, 1, 40, 'N') + slider('th', 'Ángulo de F con la horizontal', -60, 80, 1, 30, '°') + slider('mu', 'μ_d', 0, 0.8, 0.01, 0.2) + slider('d', 'Distancia', 1, 20, 0.5, 5, 'm') +
        '</div></div>' + playBar() + '<div class="tr-read"></div>');
      const T = theme(el);
      let v, x = 0, vel = 0;
      const read = readout($(el, '.tr-read'), [['WF', 'Trabajo de F', 'J'], ['Wf', 'Trabajo del rozamiento', 'J'], ['WN', 'Trabajo de N y P', 'J'], ['Wn', 'Trabajo neto', 'J'], ['Ec', 'Ec final', 'J'], ['vf', 'Rapidez final', 'm/s']]);
      const cv = canvas2d($(el, '.tr-cv'), 220, () => draw());
      const K = () => { const N = Math.max(0, v.m * g - v.F * Math.sin(rad(v.th))); const fr = v.mu * N; const net = v.F * Math.cos(rad(v.th)) - fr; return { N, fr, a: net / v.m }; };
      function draw() {
        if (!v) return;
        const k = K(), c = cv.ctx;
        cv.clear();
        const f = cv.frame(-1, v.d + 1.5, 0, 1, { l: 20, r: 20, t: 20, b: 40 });
        D.line(c, f.X(-1), 170, f.X(v.d + 1.5), 170, cv.T.ink2, 2);
        D.line(c, f.X(0), 176, f.X(0), 160, cv.T.ink2, 1); D.line(c, f.X(v.d), 176, f.X(v.d), 160, T.c.g, 2);
        D.text(c, 'd = ' + fmt(v.d, 1) + ' m', f.X(v.d), 194, T.c.g, 12, 'center');
        const bx = f.X(Math.min(x, v.d));
        D.rect(c, bx - 26, 128, 52, 42, T.c.o);
        const s = 1.2;
        D.arrow(c, bx, 149, bx + v.F * Math.cos(rad(v.th)) * s, 149 - v.F * Math.sin(rad(v.th)) * s, T.c.v, 2.6, 'F');
        if (k.fr > 0.1) D.arrow(c, bx - 26, 165, bx - 26 - k.fr * s, 165, T.c.g, 2.4, 'f');
        D.arrow(c, bx, 170, bx, 170 + 0, T.c.b, 1);
        const xx = Math.min(x, v.d);
        const WF = v.F * Math.cos(rad(v.th)) * v.d, Wf = -k.fr * v.d, Wn = WF + Wf;
        read({ WF, Wf, WN: 0, Wn, Ec: Math.max(0, Wn), vf: Wn > 0 ? Math.sqrt(2 * Wn / v.m) : 0 }, { WF: 1, Wf: 1, WN: 0, Wn: 1, Ec: 1 });
        D.text(c, 'v = ' + fmt(vel, 2) + ' m/s', 14, 20, cv.T.ink, 13, 'left', 600);
        if (k.a <= 0 && xx === 0) D.text(c, 'Con estos valores el bloque no arranca (se supone que parte del reposo).', 14, 40, cv.T.bad, 12);
      }
      const L = loop(el, dt => { const k = K(); if (k.a <= 0 && vel <= 0) return false; vel += k.a * dt; x += vel * dt; draw(); return x < v.d; });
      bindPlay(el, L, () => { x = 0; vel = 0; draw(); });
      const get = controls(el, nv => { v = nv; draw(); });
      v = get(); draw();
    }
  };

  // ============================================================ Montaña rusa 3D: conservación de la energía
  LABS.montana3d = {
    title: 'Montaña rusa (3D): conservación de la energía', sec: 'energia', d3: true,
    desc: 'Un carrito recorre una montaña rusa con un loop. Las barras muestran energía cinética, potencial y perdida por rozamiento en cada punto.',
    mount(el) {
      el.innerHTML = shell('Montaña rusa', 'Arrastrá para girar · la suma de las barras es constante',
        '<div class="lab-grid"><div class="mr-scene"></div><div class="lab-side">' +
        slider('h', 'Altura de partida', 8, 30, 0.5, 22, 'm') + slider('mu', 'Rozamiento (coef. efectivo)', 0, 0.06, 0.005, 0) + slider('m', 'Masa del carrito', 100, 800, 50, 400, 'kg') +
        '<div class="mr-bars"></div><p class="lab-note mr-msg"></p></div></div>' + playBar() + '<div class="mr-read"></div>');
      const S = scene3d($(el, '.mr-scene'), { cam: [-8, 22, 72], target: [-8, 8, 0], grid: 120, gridStep: 5, floor: 200, shadow: 70 });
      if (!S) return;
      const T = theme(el), T3 = S.T3;
      const R = 6; // radio del loop
      // camino: lista de puntos 3D (x, y, z) con longitud de arco
      let path = [], v;
      const build = h => {
        path = [];
        const add = (x, y, z) => path.push(new T3.Vector3(x, y, z));
        for (let i = 0; i <= 60; i++) { const t = i / 60; add(-45 + t * 25, h - (h - 1) * (0.5 - 0.5 * Math.cos(Math.PI * t)) + 0.5, 0); }
        for (let i = 1; i <= 30; i++) { const t = i / 30; add(-20 + t * 20, 1.5, 0); }
        for (let i = 1; i <= 80; i++) { const a = -Math.PI / 2 + 2 * Math.PI * i / 80; add(R * Math.cos(a), 1.5 + R + R * Math.sin(a), (i / 80) * 3); }
        for (let i = 1; i <= 40; i++) { const t = i / 40; add(t * 30, 1.5 + 5 * Math.sin(Math.PI * t), 3); }
        // longitudes de arco
        path.s = [0];
        for (let i = 1; i < path.length; i++) path.s.push(path.s[i - 1] + path[i].distanceTo(path[i - 1]));
        return path;
      };
      let track = null;
      const makeTrack = () => {
        if (track) { S.scene.remove(track); track.geometry.dispose(); }
        const curve = new T3.CatmullRomCurve3(path);
        track = new T3.Mesh(new T3.TubeGeometry(curve, 400, 0.25, 8, false), S.mat(T.dark ? '#8aa0c8' : '#475569'));
        track.castShadow = true;
        S.scene.add(track);
      };
      const cart = S.box(3, 1.8, 2.2, T.c.r);
      const setBars = bars($(el, '.mr-bars'), [['ec', 'Cinética', T.c.b], ['ep', 'Potencial', T.c.g], ['q', 'Perdida', T.c.o], ['em', 'Mecánica', T.c.v]]);
      const read = readout($(el, '.mr-read'), [['v', 'Rapidez', 'm/s'], ['y', 'Altura', 'm'], ['vmin', 'v mínima arriba del loop √(gR)', 'm/s'], ['hmin', 'h mínima sin rozamiento (2,5R + base)', 'm']]);
      const S0 = 2;
      let s = S0, vel = 0, lost = 0, fail = false;
      const at = ss => { let i = path.s.findIndex(x => x >= ss); if (i <= 0) i = 1; const t = (ss - path.s[i - 1]) / (path.s[i] - path.s[i - 1] || 1); return path[i - 1].clone().lerp(path[i], Math.max(0, Math.min(1, t))); };
      const E0 = () => v.m * g * (path[0].y - 0.5);
      const frame = () => {
        const p = at(s), p2 = at(Math.min(path.s[path.s.length - 1], s + 0.3));
        cart.position.copy(p);
        cart.lookAt(p2);
        cart.rotateY(Math.PI / 2);
        const ec = 0.5 * v.m * vel * vel, ep = v.m * g * (p.y - 0.5);
        setBars({ ec, ep, q: lost, em: ec + ep }, E0() * 1.05);
        read({ v: vel, y: p.y - 0.5, vmin: Math.sqrt(g * R), hmin: 2.5 * R + 1 });
      };
      const L = loop(el, dt => {
        const steps = 10;
        for (let i = 0; i < steps; i++) {
          const h = dt / steps, p = at(s), p2 = at(s + 0.05);
          const slope = (p2.y - p.y) / 0.05;
          // en el loop: si arriba la velocidad no alcanza, se cae
          const inLoop = s > path.s[90] && s < path.s[170];
          if (inLoop && p.y > 1.5 + R * 1.6 && vel * vel < g * R * 0.98) { fail = true; break; }
          const a = -g * slope - v.mu * g * Math.sign(vel);
          vel += a * h;
          if (vel < 0 && s < 1) { vel = 0; }
          const ds = vel * h;
          lost += v.mu * v.m * g * Math.abs(ds);
          s += ds;
          if (s < 0) { s = 0; vel = Math.abs(vel) * 0; }
        }
        frame();
        $(el, '.mr-msg').innerHTML = fail ? '<b class="bad-msg">¡Se cayó del loop!</b> Arriba necesitaba al menos √(gR) = ' + fmt(Math.sqrt(g * R), 1) + ' m/s.' : '';
        if (fail) return false;
        return s < path.s[path.s.length - 1] - 0.2 && !(Math.abs(vel) < 0.01 && s > 5);
      });
      bindPlay(el, L, () => { s = S0; vel = 0; lost = 0; fail = false; $(el, ".mr-msg").innerHTML = ""; frame(); });
      const get = controls(el, (nv, k) => { v = nv; if (k === 'h' || !path.length) { build(v.h); makeTrack(); } L.reset(); L.onchange(); s = S0; vel = 0; lost = 0; fail = false; frame(); });
      v = get(); build(v.h); makeTrack(); frame();
    }
  };

  // ============================================================ Resorte que lanza un bloque
  LABS.resorte = {
    title: 'Resorte, rampa y rozamiento', sec: 'energia',
    desc: 'Un resorte comprimido lanza un bloque por un tramo con rozamiento hacia una rampa. Energía elástica, cinética, potencial y trabajo del rozamiento en cada etapa.',
    mount(el) {
      el.innerHTML = shell('Resorte que lanza un bloque', 'W_nc = ΔE_M',
        '<div class="lab-grid"><div class="rs-cv"></div><div class="lab-side">' +
        slider('k', 'Constante del resorte k', 100, 2000, 50, 800, 'N/m') + slider('x', 'Compresión', 0.05, 0.5, 0.01, 0.25, 'm') + slider('m', 'Masa', 0.2, 5, 0.1, 1, 'kg') + slider('mu', 'μ_d en el tramo horizontal', 0, 0.6, 0.01, 0.2) + slider('L', 'Largo del tramo con rozamiento', 0.5, 5, 0.1, 2, 'm') +
        '</div></div><div class="rs-bars"></div><div class="rs-read"></div>');
      const T = theme(el);
      let v;
      const setB = bars($(el, '.rs-bars'), [['pe', 'Elástica inicial', T.c.v], ['w', 'Pierde en el rozamiento', T.c.o], ['ec', 'Cinética al llegar a la rampa', T.c.b], ['ep', 'Potencial arriba', T.c.g]]);
      const read = readout($(el, '.rs-read'), [['v0', 'Rapidez al salir del resorte', 'm/s'], ['v1', 'Rapidez al llegar a la rampa', 'm/s'], ['h', 'Altura que sube', 'm']]);
      const cv = canvas2d($(el, '.rs-cv'), 200, () => draw());
      function draw() {
        if (!v) return;
        const Ee = 0.5 * v.k * v.x * v.x, Wf = v.mu * v.m * g * v.L, Ec = Math.max(0, Ee - Wf), h = Ec / (v.m * g);
        const c = cv.ctx; cv.clear();
        const W = cv.w, y0 = 160;
        D.rect(c, 10, y0 - 60, 10, 60, cv.T.bg2, cv.T.ink2);
        const comp = 80 - v.x * 120;
        c.save(); c.strokeStyle = T.c.v; c.lineWidth = 2; c.beginPath(); c.moveTo(20, y0 - 20);
        for (let i = 0; i <= 12; i++) c.lineTo(20 + comp * i / 12, y0 - 20 + (i % 2 ? -10 : 10) * (i > 0 && i < 12 ? 1 : 0)); c.stroke(); c.restore();
        D.rect(c, 20 + comp, y0 - 40, 40, 40, T.c.o);
        D.line(c, 10, y0, W * 0.6, y0, cv.T.ink2, 2);
        D.rect(c, 120, y0, Math.min(W * 0.6 - 120, v.L * 50), 6, T.c.o);
        D.text(c, 'μ = ' + fmt(v.mu, 2), 124, y0 + 22, T.c.o, 12);
        D.line(c, W * 0.6, y0, W - 10, y0 - (W * 0.4 - 10) * 0.6, cv.T.ink2, 2);
        const hp = Math.min(h * 40, y0 - 20);
        D.line(c, W * 0.6, y0 - hp, W - 10, y0 - hp, T.c.g, 1, [4, 3]);
        D.text(c, 'h = ' + fmt(h, 2) + ' m', W - 14, y0 - hp - 6, T.c.g, 12, 'right');
        setB({ pe: Ee, w: Math.min(Wf, Ee), ec: Ec, ep: Ec }, Math.max(Ee, 1));
        read({ v0: Math.sqrt(2 * Ee / v.m), v1: Math.sqrt(2 * Ec / v.m), h });
      }
      const get = controls(el, nv => { v = nv; draw(); });
      v = get(); draw();
    }
  };

  // ============================================================ Centro de masa: masas en un plano
  LABS.cm = {
    title: 'Centro de masa', sec: 'sistemas',
    desc: 'Arrastrá masas en el plano y cambiá sus valores: el centro de masa se recalcula al instante.',
    mount(el) {
      el.innerHTML = shell('Centro de masa', 'Arrastrá los círculos · cambiá las masas abajo',
        '<div class="cm-cv"></div><div class="row cm-ms" style="margin-top:10px"></div><div class="cm-read"></div>');
      const T = theme(el);
      const ms = [{ x: -3, y: -1, m: 2 }, { x: 3, y: 2, m: 1 }, { x: 1, y: -3, m: 4 }];
      const cols = [T.c.r, T.c.b, T.c.g, T.c.o];
      const read = readout($(el, '.cm-read'), [['x', 'x_CM', 'm'], ['y', 'y_CM', 'm'], ['M', 'Masa total', 'kg']]);
      let ready = false;
      const cv = canvas2d($(el, '.cm-cv'), w => Math.min(380, w * 0.65), () => { if (ready) draw(); });
      let f, drag = -1;
      ready = true;
      const msHost = $(el, '.cm-ms');
      const renderMs = () => { msHost.innerHTML = ms.map((p, i) => '<label>m' + (i + 1) + ' <input type="number" min="0.5" max="20" step="0.5" value="' + p.m + '" data-i="' + i + '"> kg</label>').join('') + (ms.length < 4 ? '<button type="button" class="btn ghost sm cm-add">+ masa</button>' : ''); $$(msHost, 'input').forEach(i => { i.oninput = () => { ms[+i.dataset.i].m = Math.max(0.1, +i.value || 0.1); draw(); }; }); const ad = $(msHost, '.cm-add'); if (ad) ad.onclick = () => { ms.push({ x: 0, y: 3, m: 1 }); renderMs(); draw(); }; };
      function draw() {
        cv.clear();
        f = cv.frame(-6, 6, -4.5, 4.5, { l: 30, r: 10, t: 10, b: 24 }, true);
        D.axes(cv, f, 'x', 'y', { dx: 1, dy: 1 });
        const M = ms.reduce((a, p) => a + p.m, 0), X = ms.reduce((a, p) => a + p.m * p.x, 0) / M, Y = ms.reduce((a, p) => a + p.m * p.y, 0) / M;
        ms.forEach((p, i) => { D.line(cv.ctx, f.X(p.x), f.Y(p.y), f.X(X), f.Y(Y), cv.T.ink2, 1, [3, 3]); });
        ms.forEach((p, i) => { D.circle(cv.ctx, f.X(p.x), f.Y(p.y), 8 + 4 * Math.sqrt(p.m), cols[i], null); D.text(cv.ctx, p.m + ' kg', f.X(p.x), f.Y(p.y) + 4, '#fff', 11, 'center', 700); });
        const cx = f.X(X), cy = f.Y(Y);
        D.circle(cv.ctx, cx, cy, 9, cv.T.bg, cv.T.ink, 2.5); D.line(cv.ctx, cx - 9, cy, cx + 9, cy, cv.T.ink, 2); D.line(cv.ctx, cx, cy - 9, cx, cy + 9, cv.T.ink, 2);
        D.text(cv.ctx, 'CM', cx + 12, cy - 10, cv.T.ink, 13, 'left', 700);
        read({ x: X, y: Y, M });
      }
      const pos = e => { const r = cv.cv.getBoundingClientRect(); return [f.ix(e.clientX - r.left), f.iy(e.clientY - r.top)]; };
      cv.cv.onpointerdown = e => { const [x, y] = pos(e); drag = ms.findIndex(p => Math.hypot(p.x - x, p.y - y) < 0.8); if (drag >= 0) cv.cv.setPointerCapture(e.pointerId); };
      cv.cv.onpointermove = e => { if (drag < 0) return; const [x, y] = pos(e); ms[drag].x = Math.max(-6, Math.min(6, Math.round(x * 2) / 2)); ms[drag].y = Math.max(-4.5, Math.min(4.5, Math.round(y * 2) / 2)); draw(); };
      cv.cv.onpointerup = () => { drag = -1; };
      renderMs(); draw();
    }
  };

  // ============================================================ Choques en una dimensión
  LABS.choques = {
    title: 'Choques en una dimensión', sec: 'sistemas',
    desc: 'Dos carritos chocan de frente. Elegí masas, velocidades y coeficiente de restitución: p total se conserva siempre; la energía cinética solo si e = 1.',
    mount(el, arg) {
      const pre = arg === 'parcial' ? [1, 10, 2, 0, 0.5] : [1, 10, 2, 0, 0.5];
      el.innerHTML = shell('Choques en una dimensión', 'e = 1 elástico · 0 < e < 1 inelástico · e = 0 plástico',
        '<div class="ch-cv"></div><div class="lab-grid" style="margin-top:10px"><div>' +
        slider('m1', 'Masa del carrito 1', 0.5, 10, 0.5, pre[0], 'kg') + slider('v1', 'Velocidad del 1', -15, 15, 0.5, pre[1], 'm/s') +
        slider('m2', 'Masa del carrito 2', 0.5, 10, 0.5, pre[2], 'kg') + slider('v2', 'Velocidad del 2', -15, 15, 0.5, pre[3], 'm/s') + slider('e', 'Coeficiente de restitución e', 0, 1, 0.05, pre[4]) +
        '</div><div class="lab-side"><div class="ch-bars"></div></div></div>' + playBar() + '<div class="ch-read"></div><p class="lab-note">Con los valores iniciales es el problema 3 del segundo parcial del 26/11/2024.</p>');
      const T = theme(el);
      let v, t = 0;
      const read = readout($(el, '.ch-read'), [['u1', 'v₁ después', 'm/s'], ['u2', 'v₂ después', 'm/s'], ['p', 'p total (antes = después)', 'kg·m/s'], ['ka', 'Ec antes', 'J'], ['kd', 'Ec después', 'J'], ['J', 'Impulso sobre 2', 'N·s']]);
      const cv = canvas2d($(el, '.ch-cv'), 150, () => draw());
      $(el, '.ch-bars').innerHTML = '<p class="lbl" style="margin:0 0 4px">Cantidad de movimiento</p><div class="bars" style="height:100px"><div><i class="pb1" style="background:' + T.c.b + '"></i><span>p₁</span></div><div><i class="pb2" style="background:' + T.c.o + '"></i><span>p₂</span></div><div><i class="pbt" style="background:' + T.c.v + '"></i><span>total</span></div></div>';
      const sol = () => {
        const { m1, v1, m2, v2, e } = v, P = m1 * v1 + m2 * v2, K0 = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
        if (v1 <= v2) return { u1: v1, u2: v2, P, ka: K0, kd: K0, J: 0, approach: false };   // se alejan o van igual: no chocan
        const u1 = (P - m2 * e * (v1 - v2)) / (m1 + m2), u2 = (P + m1 * e * (v1 - v2)) / (m1 + m2);
        return { u1, u2, P, ka: 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2, kd: 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2, J: m2 * (u2 - v2), approach: v1 > v2 };
      };
      // posición: el choque ocurre cuando se tocan; antes MRU, después MRU con las nuevas velocidades
      const x0a = -4, x0b = 4, wA = () => 0.4 + 0.12 * v.m1, wB = () => 0.4 + 0.12 * v.m2;
      const tc = () => { const gap = (x0b - wB()) - (x0a + wA()); return v.v1 > v.v2 ? gap / (v.v1 - v.v2) : Infinity; };
      function draw() {
        if (!v) return;
        const s = sol(), T1 = tc(), c = cv.ctx;
        cv.clear();
        const f = cv.frame(-8, 8, 0, 1, { l: 10, r: 10, t: 10, b: 20 });
        D.line(c, f.X(-8), 120, f.X(8), 120, cv.T.ink2, 2);
        const after = t > T1;
        const xa = after ? x0a + v.v1 * T1 + s.u1 * (t - T1) : x0a + v.v1 * t, xb = after ? x0b + v.v2 * T1 + s.u2 * (t - T1) : x0b + v.v2 * t;
        const box = (x, w, col, lab, vv) => { D.rect(c, f.X(x - w), 120 - 30 - w * 20, f.X(x + w) - f.X(x - w), 30 + w * 20, col); D.text(c, lab, f.X(x), 112, '#fff', 13, 'center', 700); D.arrow(c, f.X(x), 120 - 40 - w * 20, f.X(x) + vv * 8, 120 - 40 - w * 20, col, 2.2, fmt(vv, 1) + ' m/s'); };
        box(xa, wA(), T.c.b, '1', after ? s.u1 : v.v1);
        box(xb, wB(), T.c.o, '2', after ? s.u2 : v.v2);
        const p1 = v.m1 * (after ? s.u1 : v.v1), p2 = v.m2 * (after ? s.u2 : v.v2), pm = Math.max(Math.abs(v.m1 * v.v1) + Math.abs(v.m2 * v.v2), 1);
        const setb = (cls, val) => { const i = $(el, '.' + cls); i.style.height = Math.abs(val) / pm * 100 + '%'; i.style.opacity = val < 0 ? 0.45 : 1; };
        setb('pb1', p1); setb('pb2', p2); setb('pbt', p1 + p2);
        read({ u1: s.u1, u2: s.u2, p: s.P, ka: s.ka, kd: s.kd, J: s.J });
      }
      const L = loop(el, dt => { t += dt; draw(); return t < (isFinite(tc()) ? tc() + 3 : 4); });
      bindPlay(el, L, () => { t = 0; draw(); });
      const get = controls(el, nv => { v = nv; L.reset(); L.onchange(); t = 0; draw(); });
      v = get(); draw();
    }
  };

  // ============================================================ Billar 3D: choque en dos dimensiones
  LABS.billar3d = {
    title: 'Choque en dos dimensiones (billar 3D)', sec: 'sistemas', d3: true,
    desc: 'Una bola choca a otra quieta con un parámetro de impacto. Con masas iguales y choque elástico, salen a 90°; p se conserva en cada eje.',
    mount(el) {
      el.innerHTML = shell('Billar', 'Arrastrá para girar · cambiá el punto de impacto',
        '<div class="lab-grid"><div class="bi-scene"></div><div class="lab-side">' +
        slider('b', 'Parámetro de impacto (0 = de frente)', 0, 0.95, 0.05, 0.5, '× 2R') + slider('v', 'Rapidez de la bola blanca', 1, 6, 0.5, 3, 'm/s') + slider('e', 'Coeficiente de restitución', 0, 1, 0.1, 1) + slider('m2', 'Masa de la bola roja / blanca', 0.5, 3, 0.1, 1) +
        '</div></div>' + playBar() + '<div class="bi-read"></div>');
      const S = scene3d($(el, '.bi-scene'), { cam: [0, 9, 7], target: [0, 0, 0], shadow: 10 });
      if (!S) return;
      const T = theme(el);
      const table = S.box(12, 0.3, 7, '#1f6f4a', { roughness: 0.9 }); table.position.y = -0.15;
      const R = 0.25;
      const b1 = S.ball(R, '#f5f5f0'), b2 = S.ball(R, T.c.r);
      const tr1 = S.trail(0xffffff), tr2 = S.trail(T.c.r);
      let v, t = 0;
      const read = readout($(el, '.bi-read'), [['a1', 'Ángulo de la blanca', '°'], ['a2', 'Ángulo de la roja', '°'], ['sep', 'Ángulo entre ellas', '°'], ['px', 'pₓ antes / después', ''], ['py', 'p_y después', ''], ['ke', 'Ec después / antes', '%']]);
      const K = () => {
        const m1 = 1, m2 = v.m2, b = v.b * 2 * R;
        // normal de contacto: desde el centro de 1 al de 2 en el instante del choque
        const ny = -b / (2 * R), nx = Math.sqrt(Math.max(0, 1 - ny * ny));
        const vn = v.v * nx, vt = v.v * -ny * -1;
        // componente normal: choque 1D con e; tangencial se conserva (sin rozamiento)
        const u1n = (m1 * vn - m2 * v.e * vn) / (m1 + m2), u2n = (m1 * vn + m1 * v.e * vn) / (m1 + m2);
        const tx = -ny, ty = nx; const vT = v.v * tx; // componente tangencial de la blanca
        const u1 = [u1n * nx + vT * tx, u1n * ny + vT * ty], u2 = [u2n * nx, u2n * ny];
        return { u1, u2, nx, ny, m1, m2 };
      };
      const x1 = -4, tHit = () => { const k = K(); const xc = 0 - k.nx * 2 * R; return (xc - x1) / v.v; };
      const frame = () => {
        const k = K(), th = tHit(), b = v.b * 2 * R;
        let p1, p2;
        if (t < th) { p1 = [x1 + v.v * t, b]; p2 = [0, 0]; }
        else { const dt = t - th, c1 = [x1 + v.v * th, b]; p1 = [c1[0] + k.u1[0] * dt, c1[1] + k.u1[1] * dt]; p2 = [k.u2[0] * dt, k.u2[1] * dt]; }
        b1.position.set(p1[0], R, -p1[1]); b2.position.set(p2[0], R, -p2[1]);
        if (t > 0) { tr1.userData.push(p1[0], 0.02, -p1[1]); if (t > th) tr2.userData.push(p2[0], 0.02, -p2[1]); }
        const a1 = deg(Math.atan2(k.u1[1], k.u1[0])), a2 = deg(Math.atan2(k.u2[1], k.u2[0]));
        const ke = (0.5 * (k.u1[0] ** 2 + k.u1[1] ** 2) + 0.5 * k.m2 * (k.u2[0] ** 2 + k.u2[1] ** 2)) / (0.5 * v.v * v.v) * 100;
        read({ a1, a2, sep: Math.abs(a1 - a2), px: fmt(v.v, 2) + ' / ' + fmt(k.u1[0] + k.m2 * k.u2[0], 2), py: fmt(k.u1[1] + k.m2 * k.u2[1], 2), ke }, { a1: 1, a2: 1, sep: 1, ke: 0 });
      };
      const L = loop(el, dt => { t += dt; frame(); const p = b1.position, q = b2.position; return Math.abs(p.x) < 6 && Math.abs(p.z) < 3.5 && Math.abs(q.x) < 6 && Math.abs(q.z) < 3.5; });
      bindPlay(el, L, () => { t = 0; tr1.userData.clear(); tr2.userData.clear(); frame(); });
      const get = controls(el, nv => { v = nv; L.reset(); L.onchange(); t = 0; tr1.userData.clear(); tr2.userData.clear(); frame(); });
      v = get(); frame();
    }
  };

  // ============================================================ Nudo con dos cuerdas
  LABS.nudo = {
    title: 'Peso colgado de dos cuerdas', sec: 'estatica',
    desc: 'Cambiá los ángulos de las cuerdas y el peso: las tensiones se recalculan y el polígono de fuerzas se cierra.',
    mount(el) {
      el.innerHTML = shell('Equilibrio de un nudo', 'ΣFx = 0 y ΣFy = 0 en el nudo',
        '<div class="lab-grid"><div class="nu-cv"></div><div class="lab-side">' +
        slider('P', 'Peso', 10, 500, 5, 100, 'N') + slider('a', 'Ángulo de la cuerda izquierda (con la horizontal)', 5, 89, 1, 30, '°') + slider('b', 'Ángulo de la cuerda derecha', 5, 89, 1, 60, '°') +
        '</div></div><div class="nu-read"></div>');
      const T = theme(el);
      let v;
      const read = readout($(el, '.nu-read'), [['T1', 'Tensión izquierda T₁', 'N'], ['T2', 'Tensión derecha T₂', 'N']]);
      const cv = canvas2d($(el, '.nu-cv'), w => Math.min(340, w * 0.62), () => draw());
      function draw() {
        if (!v) return;
        const a = rad(v.a), b = rad(v.b);
        const T1 = v.P * Math.cos(b) / Math.sin(a + b), T2 = v.P * Math.cos(a) / Math.sin(a + b);
        const c = cv.ctx; cv.clear();
        const W = cv.w * 0.62, H = cv.h, nx = W * 0.5, ny = H * 0.45;
        D.rect(c, 10, 10, W - 20, 10, cv.T.bg2, cv.T.ink2);
        const lx = nx - (ny - 20) / Math.tan(a), rx = nx + (ny - 20) / Math.tan(b);
        D.line(c, nx, ny, lx, 20, cv.T.ink, 2); D.line(c, nx, ny, rx, 20, cv.T.ink, 2); D.line(c, nx, ny, nx, ny + 60, cv.T.ink, 2);
        D.rect(c, nx - 22, ny + 60, 44, 36, T.c.o); D.text(c, v.P + ' N', nx, ny + 83, '#fff', 12, 'center', 700);
        const k = 60 / Math.max(v.P, T1, T2);
        D.arrow(c, nx, ny, nx - Math.cos(a) * T1 * k, ny - Math.sin(a) * T1 * k, T.c.b, 2.6, 'T₁');
        D.arrow(c, nx, ny, nx + Math.cos(b) * T2 * k, ny - Math.sin(b) * T2 * k, T.c.r, 2.6, 'T₂');
        // polígono de fuerzas
        const ox = cv.w * 0.8, oy = H * 0.2, s = (H * 0.6) / v.P;
        D.text(c, 'Polígono de fuerzas', ox, 18, cv.T.ink2, 11, 'center');
        const p1 = [ox, oy], p2 = [ox, oy + v.P * s], p3 = [p2[0] - Math.cos(a) * T1 * s, p2[1] - Math.sin(a) * T1 * s];
        D.arrow(c, p1[0], p1[1], p2[0], p2[1], T.c.o, 2.2, 'P');
        D.arrow(c, p2[0], p2[1], p3[0], p3[1], T.c.b, 2.2, 'T₁');
        D.arrow(c, p3[0], p3[1], p1[0], p1[1], T.c.r, 2.2, 'T₂');
        read({ T1, T2 });
      }
      const get = controls(el, nv => { v = nv; draw(); });
      v = get(); draw();
    }
  };

  // ============================================================ Viga articulada con cable
  LABS.viga = {
    title: 'Barra articulada sostenida por un cable', sec: 'estatica',
    desc: 'Una barra articulada en la pared y sostenida por un cable, con una carga que podés mover. Tensión del cable y reacción en la articulación por momentos.',
    mount(el) {
      el.innerHTML = shell('Barra, cable y articulación', 'ΣM_A = 0 → T · ΣF = 0 → reacción en A',
        '<div class="lab-grid"><div class="vi-cv"></div><div class="lab-side">' +
        slider('W', 'Carga colgada', 5, 200, 5, 20, 'N') + slider('d', 'Posición de la carga (en L, desde A)', 0, 8, 0.5, 5) + slider('h', 'Altura del anclaje B (en L)', 1, 12, 0.5, 6) + slider('Pb', 'Peso de la barra', 0, 100, 1, 0, 'N') +
        '</div></div><div class="vi-read"></div><p class="lab-note">La barra mide 8L. Con 20 N a 5L, B a 6L y barra sin peso es el problema 2 del segundo parcial del 26/11/2024.</p>');
      const T = theme(el);
      let v;
      const read = readout($(el, '.vi-read'), [['T', 'Tensión del cable', 'N'], ['Ax', 'Reacción en A, horizontal', 'N'], ['Ay', 'Reacción en A, vertical', 'N'], ['A', '|Reacción en A|', 'N']]);
      const cv = canvas2d($(el, '.vi-cv'), w => Math.min(320, w * 0.65), () => draw());
      function draw() {
        if (!v) return;
        const Lb = 8, th = Math.atan2(v.h, Lb), Ts = (v.W * v.d + v.Pb * 4) / (Lb * Math.sin(th));
        const Ax = Ts * Math.cos(th), Ay = v.W + v.Pb - Ts * Math.sin(th);
        const c = cv.ctx; cv.clear();
        const f = cv.frame(-1.5, 10, -3, 12.5, { l: 10, r: 10, t: 10, b: 10 }, true);
        D.rect(c, f.X(-1), f.Y(12.5), f.X(0) - f.X(-1), f.Y(-3) - f.Y(12.5), cv.T.bg2, cv.T.ink2);
        D.line(c, f.X(0), f.Y(0), f.X(8), f.Y(0), cv.T.ink, 7);
        D.circle(c, f.X(0), f.Y(0), 6, cv.T.bg, cv.T.ink, 2);
        D.line(c, f.X(0), f.Y(v.h), f.X(8), f.Y(0), cv.T.ink2, 2);
        D.text(c, 'A', f.X(0) + 8, f.Y(0) + 18, cv.T.ink, 13, 'left', 700); D.text(c, 'B', f.X(0) + 8, f.Y(v.h) + 4, cv.T.ink, 13, 'left', 700); D.text(c, 'C', f.X(8) + 6, f.Y(0) - 6, cv.T.ink, 13, 'left', 700);
        D.line(c, f.X(v.d), f.Y(0), f.X(v.d), f.Y(-1.5), cv.T.ink, 1.5);
        D.rect(c, f.X(v.d) - 18, f.Y(-1.5), 36, 24, T.c.o); D.text(c, v.W + ' N', f.X(v.d), f.Y(-1.5) + 16, '#fff', 11, 'center', 700);
        const k = 70 / Math.max(Ts, v.W, Math.hypot(Ax, Ay), 1);
        D.arrow(c, f.X(8), f.Y(0), f.X(8) - Math.cos(th) * Ts * k, f.Y(0) - Math.sin(th) * Ts * k, T.c.b, 2.6, 'T');
        D.arrow(c, f.X(0), f.Y(0), f.X(0) + Ax * k, f.Y(0) - Ay * k, T.c.r, 2.6, 'R_A');
        read({ T: Ts, Ax, Ay, A: Math.hypot(Ax, Ay) });
      }
      const get = controls(el, nv => { v = nv; draw(); });
      v = get(); draw();
    }
  };

  // ============================================================ Momentos de inercia en 3D
  LABS.inercia3d = {
    title: 'Momentos de inercia (3D)', sec: 'rigido', d3: true,
    desc: 'Mismo par motor, distintos cuerpos y ejes: el que tiene menos momento de inercia acelera más. Mové el eje y verificá el teorema de Steiner.',
    mount(el) {
      el.innerHTML = shell('Momento de inercia', 'Mismo momento aplicado M = Iα',
        '<div class="lab-grid"><div class="in-scene"></div><div class="lab-side">' +
        '<label>Cuerpo <select data-k="c"><option value="disco">Disco macizo</option><option value="aro">Aro</option><option value="varilla">Varilla</option><option value="esfera">Esfera maciza</option></select></label>' +
        slider('M', 'Masa', 0.5, 5, 0.5, 2, 'kg') + slider('R', 'Radio (o medio largo de la varilla)', 0.2, 1.2, 0.05, 0.6, 'm') + slider('d', 'Distancia del eje al CM (Steiner)', 0, 1.2, 0.05, 0, 'm') + slider('tau', 'Momento aplicado', 0.1, 5, 0.1, 1, 'N·m') +
        '</div></div>' + playBar() + '<div class="in-read"></div>');
      const S = scene3d($(el, '.in-scene'), { cam: [3, 3, 4], target: [0, 0, 0], grid: 8, gridStep: 0.5 });
      if (!S) return;
      const T = theme(el), T3 = S.T3;
      let v, body = null, om = 0, ang = 0;
      const pivot = new T3.Group(); S.scene.add(pivot);
      const axis = S.cyl(0.03, 0.03, 3, T.dark ? '#ddd' : '#333'); axis.position.y = 0.6;
      const read = readout($(el, '.in-read'), [['Icm', 'I respecto del CM', 'kg·m²'], ['I', 'I respecto del eje', 'kg·m²'], ['al', 'α = M/I', 'rad/s²'], ['w', 'ω', 'rad/s'], ['E', 'Ec de rotación', 'J']]);
      const Icm = () => ({ disco: 0.5, aro: 1, esfera: 0.4, varilla: 1 / 3 })[v.c] * v.M * v.R * v.R; // varilla: largo 2R → ML²/12 = M(2R)²/12 = MR²/3
      const build = () => {
        if (body) { pivot.remove(body); body.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
        const mat = S.mat(T.c.o);
        if (v.c === 'disco') body = new T3.Mesh(new T3.CylinderGeometry(v.R, v.R, 0.12, 48), mat);
        else if (v.c === 'aro') body = new T3.Mesh(new T3.TorusGeometry(v.R, 0.05, 12, 64), mat), body.rotation.x = Math.PI / 2;
        else if (v.c === 'esfera') body = new T3.Mesh(new T3.SphereGeometry(v.R, 32, 20), mat);
        else body = new T3.Mesh(new T3.BoxGeometry(2 * v.R, 0.08, 0.08), mat);
        body.castShadow = true;
        const wrap = new T3.Group(); wrap.add(body); wrap.position.set(v.d, 0.6, 0);
        // marca para ver el giro
        const dot = new T3.Mesh(new T3.SphereGeometry(0.06, 12, 8), S.mat(T.c.b)); dot.position.set(v.c === 'varilla' ? v.R : v.R * 0.8, 0.12, 0); wrap.add(dot);
        body = wrap; pivot.add(body);
      };
      S.onFrame = dt => {
        if (!v) return;
        if (L.playing) { const I = Icm() + v.M * v.d * v.d; om += v.tau / I * dt * L.speed; ang += om * dt * L.speed; }
        pivot.rotation.y = ang;
        const I = Icm() + v.M * v.d * v.d;
        read({ Icm: Icm(), I, al: v.tau / I, w: om, E: 0.5 * I * om * om }, { Icm: 3, I: 3 });
      };
      const L = loop(el, () => {});
      bindPlay(el, L, () => { om = 0; ang = 0; });
      const get = controls(el, (nv, k) => { v = nv; if (k !== 'tau') build(); om = 0; ang = 0; });
      v = get(); build();
    }
  };

  // ============================================================ Polea con masa (3D)
  LABS.polea3d = {
    title: 'Polea con masa (3D)', sec: 'rigido', d3: true,
    desc: 'Un bloque cuelga de una cuerda enrollada en un disco. Cuanto más pesada es la polea, más despacio baja el bloque.',
    mount(el) {
      el.innerHTML = shell('Bloque y polea con masa', 'mg − T = ma · TR = ½MR²·a/R',
        '<div class="lab-grid"><div class="pp-scene"></div><div class="lab-side">' +
        slider('m', 'Masa del bloque', 0.2, 10, 0.1, 2, 'kg') + slider('M', 'Masa de la polea (disco)', 0, 20, 0.5, 4, 'kg') + slider('R', 'Radio de la polea', 0.1, 0.6, 0.05, 0.3, 'm') +
        '</div></div>' + playBar() + '<div class="pp-read"></div>');
      const S = scene3d($(el, '.pp-scene'), { cam: [2.2, 1.2, 3.4], target: [0, 0.2, 0], floor: 20, shadow: 5 });
      if (!S) return;
      const T = theme(el);
      let v, y = 0, vel = 0;
      const disc = S.cyl(0.3, 0.3, 0.12, T.c.c); disc.rotation.x = Math.PI / 2; disc.position.y = 2;
      const spoke = S.box(0.56, 0.04, 0.14, T.c.y); spoke.position.y = 2;
      const rope = S.box(0.015, 1, 0.015, T.dark ? '#ddd' : '#333');
      const block = S.box(0.3, 0.3, 0.3, T.c.o);
      const stand = S.box(0.08, 2.4, 0.08, '#777'); stand.position.set(0, 1.2, -0.2);
      const read = readout($(el, '.pp-read'), [['a', 'Aceleración del bloque', 'm/s²'], ['T', 'Tensión', 'N'], ['al', 'α de la polea', 'rad/s²'], ['ag', 'a / g', '']]);
      const K = () => { const a = v.m * g / (v.m + v.M / 2); return { a, T: v.M / 2 * a, al: a / v.R }; };
      const frame = () => {
        const k = K();
        disc.scale.set(v.R / 0.3, 1, v.R / 0.3); spoke.scale.x = v.R / 0.3;
        spoke.rotation.z = -y / v.R;
        const top = 2, by = 1.5 - y;
        rope.position.set(v.R, (top + by) / 2, 0); rope.scale.y = top - by;
        block.position.set(v.R, by - 0.15, 0);
        read({ a: k.a, T: k.T, al: k.al, ag: k.a / g }, { ag: 2 });
      };
      const L = loop(el, dt => { vel += K().a * dt; y += vel * dt; frame(); return y < 1.2; });
      bindPlay(el, L, () => { y = 0; vel = 0; frame(); });
      const get = controls(el, nv => { v = nv; L.reset(); L.onchange(); y = 0; vel = 0; frame(); });
      v = get(); frame();
    }
  };

  // ============================================================ Carrera de rodadura (3D)
  LABS.rodadura3d = {
    title: 'Carrera de rodadura (3D)', sec: 'rigido', d3: true,
    desc: 'Esfera, disco, aro y un bloque sin rozamiento bajan por el mismo plano. Gana el que menos energía gasta en girar.',
    mount(el) {
      el.innerHTML = shell('Carrera por el plano inclinado', 'a = g sen θ / (1 + I/MR²)',
        '<div class="lab-grid"><div class="ro-scene"></div><div class="lab-side">' +
        slider('th', 'Inclinación', 5, 45, 1, 20, '°') + slider('L', 'Largo del plano', 2, 10, 0.5, 6, 'm') +
        '<p class="lab-note">La masa y el radio no cambian el resultado: probá en la cabeza con una esfera chica y una grande.</p></div></div>' + playBar() + '<div class="ro-read"></div>');
      const S = scene3d($(el, '.ro-scene'), { cam: [-1, 4, 9], target: [0, 1, 0], floor: 40, shadow: 10 });
      if (!S) return;
      const T = theme(el), T3 = S.T3;
      const R = 0.3;
      const items = [
        { n: 'Bloque (sin rozamiento)', b: 0, mesh: S.box(0.5, 0.5, 0.5, T.c.v), z: -1.5 },
        { n: 'Esfera maciza', b: 0.4, mesh: S.ball(R, T.c.r), z: -0.5 },
        { n: 'Disco', b: 0.5, mesh: S.cyl(R, R, 0.25, T.c.b), z: 0.5 },
        { n: 'Aro', b: 1, mesh: new T3.Mesh(new T3.TorusGeometry(R * 0.88, 0.05, 12, 40), S.mat(T.c.g)), z: 1.5 }
      ];
      S.scene.add(items[3].mesh);
      items[2].mesh.rotation.x = Math.PI / 2;
      [1, 2, 3].forEach(i => { const sp = S.box(0.04, 2 * R * 0.95, 0.06, '#fff'); items[i].mesh.add(sp); if (i === 2) sp.rotation.x = -Math.PI / 2; });
      let v, ramp = null, t = 0;
      const read = readout($(el, '.ro-read'), items.map((it, i) => ['t' + i, it.n + ': llega en', 's']));
      const build = () => {
        if (ramp) { S.scene.remove(ramp); ramp.geometry.dispose(); }
        const th = rad(v.th), h = v.L * Math.sin(th), w = v.L * Math.cos(th);
        const shape = new T3.Shape(); shape.moveTo(0, 0); shape.lineTo(w, 0); shape.lineTo(0, h); shape.lineTo(0, 0);
        ramp = new T3.Mesh(new T3.ExtrudeGeometry(shape, { depth: 4, bevelEnabled: false }), S.mat(T.dark ? '#4b5568' : '#c8ced8'));
        ramp.position.set(-w / 2, 0, -2); ramp.receiveShadow = true;
        S.scene.add(ramp);
      };
      const frame = () => {
        const th = rad(v.th), h = v.L * Math.sin(th), w = v.L * Math.cos(th), res = {};
        items.forEach((it, i) => {
          const a = g * Math.sin(th) / (1 + it.b), tf = Math.sqrt(2 * v.L / a);
          const s = Math.min(v.L, 0.5 * a * t * t);
          const r = it.b === 0 ? 0.25 : R;
          const x = -w / 2 + s * Math.cos(th) + r * Math.sin(th), y = h - s * Math.sin(th) + r * Math.cos(th);
          it.mesh.position.set(x, y, it.z);
          if (it.b === 0) it.mesh.rotation.z = -th;
          else if (i === 2) { it.mesh.rotation.set(Math.PI / 2, 0, 0); it.mesh.rotateY(s / R); }
          else it.mesh.rotation.z = -s / R;
          res['t' + i] = tf;
        });
        read(res);
      };
      const L = loop(el, dt => { t += dt; frame(); const a = g * Math.sin(rad(v.th)) / 2; return 0.5 * a * t * t < v.L; });
      bindPlay(el, L, () => { t = 0; frame(); });
      const get = controls(el, nv => { v = nv; L.reset(); L.onchange(); t = 0; build(); frame(); });
      v = get(); build(); frame();
    }
  };

  // ============================================================ Patinadora: conservación de L (3D)
  LABS.patinadora3d = {
    title: 'Conservación del momento angular (3D)', sec: 'rigido', d3: true,
    desc: 'Una patinadora gira con los brazos abiertos. Al cerrarlos, I disminuye y ω aumenta; L = Iω se mantiene y la energía cinética crece.',
    mount(el) {
      el.innerHTML = shell('La patinadora', 'L = I ω se conserva',
        '<div class="lab-grid"><div class="pa-scene"></div><div class="lab-side">' +
        slider('br', 'Posición de los brazos (0 = cerrados, 1 = abiertos)', 0, 1, 0.01, 1) + slider('w0', 'ω inicial (brazos abiertos)', 0.5, 6, 0.1, 2, 'rad/s') +
        '</div></div><div class="pa-read"></div>');
      const S = scene3d($(el, '.pa-scene'), { cam: [0, 2.2, 4.4], target: [0, 1.1, 0], floor: 20, shadow: 5 });
      if (!S) return;
      const T = theme(el), T3 = S.T3;
      const body = new T3.Group(); S.scene.add(body);
      const torso = S.cyl(0.18, 0.22, 1.1, T.c.v); torso.position.y = 1.05; body.add(torso);
      const head = S.ball(0.16, '#f2c9a0'); head.position.y = 1.8; body.add(head);
      const leg = S.cyl(0.07, 0.05, 0.6, '#333'); leg.position.y = 0.3; body.add(leg);
      const arms = [S.cyl(0.05, 0.05, 0.75, T.c.v), S.cyl(0.05, 0.05, 0.75, T.c.v)];
      const hands = [S.ball(0.12, T.c.o), S.ball(0.12, T.c.o)];
      arms.forEach(a => body.add(a)); hands.forEach(h => body.add(h));
      let v, ang = 0;
      const read = readout($(el, '.pa-read'), [['I', 'Momento de inercia', 'kg·m²'], ['w', 'ω', 'rad/s'], ['L', 'L = Iω (constante)', 'kg·m²/s'], ['E', 'Ec de rotación', 'J']]);
      const Ib = 0.8, mh = 4, rmin = 0.25, rmax = 0.95;
      const I = br => Ib + 2 * mh * Math.pow(rmin + (rmax - rmin) * br, 2);
      S.onFrame = dt => {
        if (!v) return;
        const r = rmin + (rmax - rmin) * v.br, Lz = I(1) * v.w0, w = Lz / I(v.br);
        ang += w * dt;
        body.rotation.y = ang;
        [-1, 1].forEach((s, i) => { arms[i].position.set(s * r / 2 + s * 0.1, 1.35, 0); arms[i].rotation.z = Math.PI / 2; arms[i].scale.y = Math.max(0.2, r / 0.75); hands[i].position.set(s * (r + 0.12), 1.35, 0); });
        read({ I: I(v.br), w, L: Lz, E: 0.5 * I(v.br) * w * w });
      };
      const get = controls(el, nv => { v = nv; });
      v = get();
    }
  };

  // ============================================================ Giróscopo (3D)
  LABS.giroscopo3d = {
    title: 'Giróscopo y precesión (3D)', sec: 'rigido', d3: true,
    desc: 'Una rueda que gira rápido, apoyada en un extremo de su eje, no cae: precesa. Ω = mgr/(Iω).',
    mount(el) {
      el.innerHTML = shell('Giróscopo', 'El peso hace un momento horizontal que cambia la dirección de L',
        '<div class="lab-grid"><div class="gi-scene"></div><div class="lab-side">' +
        slider('w', 'Velocidad de giro de la rueda ω', 5, 100, 1, 40, 'rad/s') + slider('m', 'Masa de la rueda', 0.2, 3, 0.1, 1, 'kg') + slider('r', 'Distancia del apoyo a la rueda', 0.1, 0.6, 0.05, 0.3, 'm') +
        '</div></div><div class="gi-read"></div>');
      const S = scene3d($(el, '.gi-scene'), { cam: [1.6, 1.4, 2.2], target: [0, 1, 0], floor: 20, shadow: 4 });
      if (!S) return;
      const T = theme(el), T3 = S.T3;
      const post = S.cyl(0.03, 0.05, 1, '#777'); post.position.y = 0.5;
      const prec = new T3.Group(); prec.position.y = 1; S.scene.add(prec);
      const axle = new T3.Mesh(new T3.CylinderGeometry(0.015, 0.015, 1, 12), S.mat('#999')); axle.rotation.z = Math.PI / 2; prec.add(axle);
      const spin = new T3.Group(); prec.add(spin);
      const wheel = new T3.Mesh(new T3.TorusGeometry(0.2, 0.03, 12, 48), S.mat(T.c.o)); wheel.rotation.y = Math.PI / 2; spin.add(wheel);
      const sp = new T3.Mesh(new T3.BoxGeometry(0.01, 0.4, 0.03), S.mat('#fff')); spin.add(sp);
      const Larr = S.fatArrow(T.c.v, 0.7); prec.add(Larr);
      let v, phi = 0, rot = 0;
      const R = 0.2;
      const read = readout($(el, '.gi-read'), [['I', 'I de la rueda (aro)', 'kg·m²'], ['L', 'L = Iω', 'kg·m²/s'], ['M', 'Momento del peso mgr', 'N·m'], ['W', 'Precesión Ω = M/L', 'rad/s'], ['T', 'Período de precesión', 's']]);
      S.onFrame = dt => {
        if (!v) return;
        const I = v.m * R * R, L = I * v.w, M = v.m * g * v.r, W = M / L;
        phi += W * dt; rot += Math.min(v.w, 25) * dt;
        prec.rotation.y = phi;
        axle.scale.y = v.r * 1.4; axle.position.x = v.r * 0.7;
        spin.position.x = v.r; spin.rotation.x = rot;
        Larr.userData.set([v.r, 0, 0], [Math.min(0.8, L * 0.3) + 0.15, 0, 0]);
        read({ I, L, M, W, T: 2 * Math.PI / W }, { I: 3 });
      };
      const get = controls(el, nv => { v = nv; });
      v = get();
    }
  };
})();
