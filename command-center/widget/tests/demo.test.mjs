import { test } from 'node:test';
import assert from 'node:assert/strict';
import { metricasDemo, metricasVideoDemo } from '../lib/demo.js';

test('metricasDemo es determinista y tiene 28 días', () => {
  const a = metricasDemo('historia-es', 'youtube'), b = metricasDemo('historia-es', 'youtube');
  assert.deepEqual(a, b);
  assert.equal(a.serie.length, 28);
  assert.ok(a.serie.every(d => d.vistas >= 0 && /^\d{4}-\d{2}-\d{2}$/.test(d.fecha)));
  assert.equal(a.vistas7, a.serie.slice(-7).reduce((s, d) => s + d.vistas, 0));
  assert.equal(a.vistas28, a.serie.reduce((s, d) => s + d.vistas, 0));
  assert.ok(a.seguidores > 0);
  assert.notDeepEqual(metricasDemo('historia-es', 'tiktok').serie, a.serie);
});

test('metricasVideoDemo es determinista y razonable', () => {
  const v = metricasVideoDemo('salida_x-1234abcd', 'instagram');
  assert.deepEqual(v, metricasVideoDemo('salida_x-1234abcd', 'instagram'));
  assert.ok(v.vistas >= v.likes && v.likes >= 0 && v.pctVisto > 0 && v.pctVisto <= 100);
});
