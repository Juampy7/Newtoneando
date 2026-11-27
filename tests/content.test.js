/* Controla la estructura del contenido: node tests/content.test.js
   - cada pregunta tiene 4 opciones distintas y explicación
   - los simuladores citados en lecciones, TP y exámenes existen
   - las lecciones citadas por los TP y el glosario existen
   - las fórmulas se convierten a MathML sin dejar comandos sin traducir */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="(js\/[^"]+)"/g)].map(m => m[1]).filter(s => !/labs\/|app\.js/.test(s));

// entorno mínimo de navegador para cargar el contenido
const ctx = { console };
ctx.window = ctx;   // el objeto global hace de window
vm.createContext(ctx);
for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), ctx, { filename: s });
const NEW = ctx.NEW;
// los simuladores se registran sobre window.LABS: alcanza con leer los ids del código
const labIds = new Set();
for (const f of fs.readdirSync(path.join(root, 'js/labs'))) for (const m of fs.readFileSync(path.join(root, 'js/labs', f), 'utf8').matchAll(/LABS\.(\w+) = \{/g)) labIds.add(m[1]);

let fails = 0;
const fail = msg => { fails++; console.error('✗ ' + msg); };
const ids = new Set(NEW.lessons.map(l => l.id));

for (const l of NEW.lessons) {
  (l.quiz || []).forEach((q, i) => {
    if (q.o.length !== 4) fail(l.id + ':' + i + ' no tiene 4 opciones');
    if (new Set(q.o).size !== q.o.length) fail(l.id + ':' + i + ' tiene opciones repetidas');
    if (!q.e) fail(l.id + ':' + i + ' no tiene explicación');
  });
}
const labRefs = [];
NEW.lessons.forEach(l => [...l.body.matchAll(/data-lab="([\w]+)/g)].forEach(m => labRefs.push([l.id, m[1]])));
NEW.tps.forEach(t => { t.problemas.forEach((p, i) => { if (p.lab) labRefs.push([t.id + ':' + (i + 1), p.lab]); if (!p.enun) fail(t.id + ':' + (i + 1) + ' sin enunciado'); if (!p.resp && !p.sol) fail(t.id + ':' + (i + 1) + ' sin respuesta'); }); (t.lecciones || []).forEach(x => { if (!ids.has(x)) fail(t.id + ' cita la lección inexistente ' + x); }); });
NEW.examenes.forEach(e => e.problemas.forEach((p, i) => { if (p.lab) labRefs.push([e.id + ':' + (i + 1), p.lab]); if (!p.sol) fail(e.id + ':' + (i + 1) + ' sin resolución'); }));
labRefs.forEach(([where, id]) => { if (!labIds.has(id)) fail(where + ' cita el simulador inexistente ' + id); });
NEW.glossary.forEach(g => { if (!ids.has(g.l)) fail('glosario «' + g.t + '» cita la lección inexistente ' + g.l); });

// comandos TeX que quedaron sin traducir (aparecen como <mi>comando</mi> con más de una letra)
const allHtml = NEW.lessons.map(l => l.body).join('') + NEW.tps.map(t => t.problemas.map(p => p.enun + (p.resp || '') + (p.sol || '')).join('')).join('') + NEW.examenes.map(e => e.problemas.map(p => p.enun + (p.resp || '') + p.sol).join('')).join('');
const unknown = [...allHtml.matchAll(/<mi>([a-zA-Z]{2,})<\/mi>/g)].map(m => m[1]);
if (unknown.length) fail('comandos TeX sin traducir: ' + [...new Set(unknown)].join(', '));

const nq = NEW.lessons.reduce((a, l) => a + (l.quiz || []).length, 0);
console.log(`${NEW.lessons.length} lecciones, ${nq} preguntas, ${NEW.tps.length} TP con ${NEW.tps.reduce((a, t) => a + t.problemas.length, 0)} problemas, ${NEW.examenes.length} exámenes, ${labIds.size} simuladores, ${NEW.glossary.length} términos.`);
console.log(fails ? fails + ' errores' : 'Todo bien.');
process.exit(fails ? 1 : 0);
