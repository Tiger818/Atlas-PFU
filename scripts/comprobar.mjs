// Revisa la web construida (dist/): que cada tema tenga índice, test y nada sin rellenar.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const errores = [];
const paginas = [];
const recorrer = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) recorrer(p);
    else if (f.endsWith('.html')) paginas.push(p);
  }
};
recorrer('dist');

for (const p of paginas) {
  const html = readFileSync(p, 'utf8');
  if (/MATERIAL DEL MÁSTER|Material del máster relacionado/i.test(html)) errores.push(`${p}: material privado de UNIR en una página pública`);
  if (/\{\{[^}]*\}\}/.test(html)) errores.push(`${p}: marcador {{…}} sin rellenar`);
  if (/href="\/(?!_astro|favicon)[^"]*[^/"]"/.test(html.replace(/href="[^"]*\.(css|svg|js|png)"/g, ''))) errores.push(`${p}: enlace interno sin barra final`);
  if (/\/tema-\d+\/index\.html$/.test(p)) {
    if (!html.includes('id="toc-btn"')) errores.push(`${p}: falta el índice`);
    if (!html.includes('data-quiz')) errores.push(`${p}: falta el test`);
    const preguntas = (html.match(/<span class="ans">/g) || []).length;
    if (preguntas !== 25) errores.push(`${p}: el test tiene ${preguntas} preguntas (deben ser 25)`);
    if ((html.match(/<section class="section-block/g) || []).length < 8) errores.push(`${p}: menos de 8 apartados`);
  }
}

console.log(`${paginas.length} páginas revisadas`);
if (errores.length) { console.error(errores.join('\n')); process.exit(1); }
console.log('OK');
