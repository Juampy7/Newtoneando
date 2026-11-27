/* Mini conversor de notación tipo TeX a MathML (lo dibuja el navegador, sin librerías).
   Soporta: ^ _ {} \frac \sqrt \vec \hat \bar \dot \ddot \text \u (unidad) \left( \right)
   letras griegas, operadores comunes, funciones (sen, cos, tg, ln, log...) y espacios (\, \quad). */
(function () {
  'use strict';
  const GREEK = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', eta: 'η', theta: 'θ', lambda: 'λ', mu: 'μ', nu: 'ν',
    pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'φ', omega: 'ω', xi: 'ξ', kappa: 'κ', zeta: 'ζ', chi: 'χ', psi: 'ψ',
    Delta: 'Δ', Sigma: 'Σ', Omega: 'Ω', Phi: 'Φ', Theta: 'Θ', Gamma: 'Γ', Lambda: 'Λ', Pi: 'Π'
  };
  const OPS = {
    cdot: '·', times: '×', pm: '±', mp: '∓', approx: '≈', neq: '≠', ne: '≠', le: '≤', leq: '≤', ge: '≥', geq: '≥', to: '→', rightarrow: '→',
    Rightarrow: '⇒', iff: '⇔', Leftrightarrow: '⇔', infty: '∞', sum: '∑', int: '∫', oint: '∮', partial: '∂', propto: '∝', perp: '⊥', parallel: '∥',
    circ: '°', deg: '°', cdots: '⋯', ldots: '…', equiv: '≡', sim: '∼', nabla: '∇', angle: '∠', in: '∈', forall: '∀', degree: '°', gg: '≫', ll: '≪'
  };
  const FUNCS = ['sen', 'sin', 'cos', 'tg', 'tan', 'cotg', 'sec', 'cosec', 'ln', 'log', 'exp', 'max', 'min', 'lim', 'arcsen', 'arccos', 'arctg', 'senh', 'cosh'];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function tokenize(s) {
    const t = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === '\\') {
        const m = s.slice(i + 1).match(/^([A-Za-z]+|.)/);
        t.push({ k: 'cmd', v: m[1], s: i, e: i + 1 + m[1].length });
        i += 1 + m[1].length;
        continue;
      }
      if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(s[i + 1] || ''))) {
        const m = s.slice(i).match(/^[0-9]+(?:[.,][0-9]+)*/);
        t.push({ k: 'num', v: m[0], s: i, e: i + m[0].length });
        i += m[0].length;
        continue;
      }
      if (/[A-Za-zÁÉÍÓÚáéíóúñÑ]/.test(ch)) {
        const m = s.slice(i).match(/^[A-Za-zÁÉÍÓÚáéíóúñÑ]+/);
        t.push({ k: 'word', v: m[0], s: i, e: i + m[0].length });
        i += m[0].length;
        continue;
      }
      t.push({ k: 'sym', v: ch, s: i, e: i + 1 });
      i++;
    }
    return t;
  }

  function parse(src) {
    // coma decimal escrita a la TeX: 9{,}8 → 9,8 (un solo número, sin espacio)
    src = src.replace(/(\d)\{,\}(?=\d)/g, '$1,');
    const t = tokenize(src);
    let p = 0;
    const peek = () => t[p];
    const rawGroup = () => {
      // texto crudo entre llaves para \text y \u
      if (peek() && peek().k === 'sym' && peek().v === '{') {
        const start = t[p].e;
        p++;
        let depth = 1, end = src.length;
        while (p < t.length) {
          const x = t[p++];
          if (x.k === 'sym' && x.v === '{') depth++;
          if (x.k === 'sym' && x.v === '}') { depth--; if (!depth) { end = x.s; break; } }
        }
        return src.slice(start, end).replace(/\\[,;]/g, ' ').replace(/\\([A-Za-z]+)/g, (a, c) => GREEK[c] || OPS[c] || a).replace(/\s+/g, ' ');
      }
      const x = t[p++];
      return x ? x.v : '';
    };
    function group() {
      // un argumento: {…} o un solo átomo
      if (peek() && peek().k === 'sym' && peek().v === '{') {
        p++;
        const r = seq('}');
        p++;
        return '<mrow>' + r.join('') + '</mrow>';
      }
      // sin llaves, como en TeX: \frac12 toma un solo dígito o una sola letra
      const x = peek();
      if (x && (x.k === 'num' || x.k === 'word') && x.v.length > 1 && !(x.k === 'word' && FUNCS.includes(x.v))) {
        t.splice(p, 1, { k: x.k, v: x.v[0] }, { k: x.k, v: x.v.slice(1) });
      }
      return '<mrow>' + (atom() || '') + '</mrow>';
    }
    function atom() {
      const x = t[p];
      if (!x) return null;
      p++;
      if (x.k === 'num') return '<mn>' + esc(x.v) + '</mn>';
      if (x.k === 'word') {
        if (FUNCS.includes(x.v)) return '<mi mathvariant="normal">' + x.v + '</mi><mo>&#x2061;</mo>';
        return x.v.split('').map(c => '<mi>' + esc(c) + '</mi>').join('');
      }
      if (x.k === 'sym') {
        const v = x.v;
        if (v === '{') { const r = seq('}'); p++; return '<mrow>' + r.join('') + '</mrow>'; }
        if (v === '-') return '<mo>−</mo>';
        if (v === '*') return '<mo>·</mo>';
        if (v === "'") return '<mo>′</mo>';
        if (v === '(' || v === ')' || v === '[' || v === ']' || v === '|') return '<mo stretchy="false">' + esc(v) + '</mo>';
        return '<mo>' + esc(v) + '</mo>';
      }
      // comandos
      const c = x.v;
      if (GREEK[c]) return '<mi>' + GREEK[c] + '</mi>';
      if (OPS[c]) return c === 'sum' || c === 'int' || c === 'oint' ? '<mo largeop="true">' + OPS[c] + '</mo>' : '<mo>' + OPS[c] + '</mo>';
      if (FUNCS.includes(c)) return '<mi mathvariant="normal">' + c + '</mi><mo>&#x2061;</mo>';
      switch (c) {
        case 'frac': case 'tfrac': { const a = group(), b = group(); return '<mfrac>' + a + b + '</mfrac>'; }
        case 'dots': return '<mo>…</mo>';
        case 'dfrac': { const a = group(), b = group(); return '<mstyle displaystyle="true"><mfrac>' + a + b + '</mfrac></mstyle>'; }
        case 'sqrt': {
          if (peek() && peek().k === 'sym' && peek().v === '[') { p++; const r = seq(']'); p++; const b = group(); return '<mroot>' + b + '<mrow>' + r.join('') + '</mrow></mroot>'; }
          return '<msqrt>' + group() + '</msqrt>';
        }
        case 'vec': return '<mover accent="true">' + group() + '<mo stretchy="false">→</mo></mover>';
        case 'hat': return '<mover accent="true">' + group() + '<mo>^</mo></mover>';
        case 'bar': case 'overline': return '<mover accent="true">' + group() + '<mo>‾</mo></mover>';
        case 'dot': return '<mover accent="true">' + group() + '<mo>˙</mo></mover>';
        case 'ddot': return '<mover accent="true">' + group() + '<mo>¨</mo></mover>';
        case 'text': return '<mtext>' + esc(rawGroup()) + '</mtext>';
        case 'u': return '<mspace width="0.2em"></mspace><mtext class="u">' + esc(rawGroup()) + '</mtext>';
        case 'mathrm': return '<mi mathvariant="normal">' + esc(rawGroup()) + '</mi>';
        case 'boxed': return '<menclose notation="box"><mrow>' + group() + '</mrow></menclose>';
        case 'left': { const o = t[p++]; const r = seq('right'); p++; const cl = t[p++]; const f = v => v && v.v !== '.' ? '<mo fence="true">' + esc(v.k === 'cmd' ? (v.v === '{' ? '{' : v.v === '}' ? '}' : v.v === '|' ? '‖' : v.v) : v.v) + '</mo>' : ''; return '<mrow>' + f(o) + r.join('') + f(cl) + '</mrow>'; }
        case ',': return '<mspace width="0.17em"></mspace>';
        case ';': return '<mspace width="0.28em"></mspace>';
        case 'quad': return '<mspace width="1em"></mspace>';
        case 'qquad': return '<mspace width="2em"></mspace>';
        case '{': return '<mo>{</mo>';
        case '}': return '<mo>}</mo>';
        case '%': return '<mo>%</mo>';
        case '\\': return '<mspace linebreak="newline"></mspace>';
        default: return '<mi>' + esc(c) + '</mi>';
      }
    }
    function seq(end) {
      const out = [];
      while (p < t.length) {
        const x = peek();
        if (end === '}' && x.k === 'sym' && x.v === '}') break;
        if (end === ']' && x.k === 'sym' && x.v === ']') break;
        if (end === 'right' && x.k === 'cmd' && x.v === 'right') break;
        if (x.k === 'sym' && (x.v === '^' || x.v === '_')) {
          // sub/superíndice sobre el átomo anterior
          let base = out.pop() || '<mrow></mrow>';
          let sub = null, sup = null;
          while (peek() && peek().k === 'sym' && (peek().v === '^' || peek().v === '_')) {
            const op = t[p++].v;
            const g = group();
            if (op === '^') sup = g; else sub = g;
          }
          // una palabra se partió en letras: el índice va sobre la última
          const m = base.match(/^(.*)(<mi>[^<]*<\/mi>)$/s);
          let pre = '';
          if (m && m[1] && !/^<m(sub|sup|over|frac|row|sqrt)/.test(base)) { pre = m[1]; base = m[2]; }
          const res = sub && sup ? '<msubsup>' + base + sub + sup + '</msubsup>' : sub ? '<msub>' + base + sub + '</msub>' : '<msup>' + base + sup + '</msup>';
          out.push(pre + res);
          continue;
        }
        const a = atom();
        if (a !== null) out.push(a);
      }
      return out;
    }
    return seq(null).join('');
  }

  const toMML = (tex, display) =>
    '<math' + (display ? ' display="block"' : '') + '>' + '<mrow>' + parse(tex) + '</mrow></math>';
  window.TeX = { toMML, parse };
})();
