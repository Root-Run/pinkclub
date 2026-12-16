// Lista lo que bloquea la publicación: datos POR_CONFIRMAR y huecos «así» en las páginas.
// Sin --estricto solo avisa; con --estricto (prepublicar) cualquier pendiente falla.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pendientes } from '../src/lib/empresa.ts';

const estricto = process.argv.includes('--estricto');
const avisos = pendientes().map((k) => `empresa.ts: ${k} POR_CONFIRMAR`);

for (const archivo of readdirSync('src/pages', { recursive: true, encoding: 'utf8' }).filter((a) => a.endsWith('.astro'))) {
  const huecos = readFileSync(join('src/pages', archivo), 'utf8').match(/«[^»]*»/g);
  if (huecos) avisos.push(`src/pages/${archivo}: ${huecos.length} hueco(s) por redactar`);
}

for (const a of avisos) console.log(`  ! ${a}`);
if (!avisos.length) console.log('  Sin pendientes.');
if (estricto && avisos.length) process.exit(1);
