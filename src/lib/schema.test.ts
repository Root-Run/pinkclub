import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EMPRESA } from './empresa.ts';
import { grafo, pagina } from './schema.ts';

test('sin dominio no se publica JSON-LD', () => {
  assert.equal(grafo({ ...EMPRESA, dominio: null }), null);
  assert.equal(pagina('Service', 'x', '/x', { ...EMPRESA, dominio: null }), null);
});

test('con dominio: omite lo POR_CONFIRMAR y nunca aggregateRating', () => {
  const g = grafo({ ...EMPRESA, dominio: 'ejemplo.mx' })!;
  const negocio = g['@graph'][1] as Record<string, any>;
  assert.equal(negocio['@id'], 'https://ejemplo.mx/#localbusiness');
  assert.equal(negocio.telephone, '+522291116763');
  assert.ok(!('email' in negocio) && !('description' in negocio) && !('aggregateRating' in negocio));
  assert.ok(!('streetAddress' in negocio.address));
});
