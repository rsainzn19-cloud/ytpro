import { test } from 'node:test';
import assert from 'node:assert/strict';
import { errorParaDb, parcheSincronizacion, transicionValida, parcheTextos } from '../lib/modelo.js';
import { ejecutarMotor } from '../lib/puente.js';

test('errorParaDb nunca guarda rutas de la PC', () => {
  const e = errorParaDb({ codigo: 'archivo_no_existe', mensaje: 'No encuentro el video: C:\\Users\\Rodrigo Sáinz\\Videos\\x.mp4' });
  assert.equal(e.codigo, 'archivo_no_existe');
  assert.ok(!/C:|Users|Sáinz|\\|\//.test(e.mensaje), e.mensaje);
  const raro = errorParaDb({ codigo: 'motor_salio', mensaje: "can't open file '/home/r/motor.py'" });
  assert.ok(!raro.mensaje.includes('/home'));
  assert.equal(errorParaDb(new Error('boom /tmp/x')).codigo, 'desconocido');
});

test('parcheSincronizacion: solo archivo y canal, y null si nada cambió (campo por campo)', () => {
  const previo = { canalId: 'a', archivo: { nombre: 'v.mp4', tamano_bytes: 1, ancho: 1080 }, textos: { youtube: { titulo: 'X' } }, estado: 'listo' };
  const igualOtroOrden = { archivo: { ancho: 1080, tamano_bytes: 1, nombre: 'v.mp4' }, canalId: 'a', textos: {}, estado: 'borrador' };
  assert.equal(parcheSincronizacion(previo, igualOtroOrden, 'u', 't'), null);
  const p = parcheSincronizacion(previo, { ...igualOtroOrden, archivo: { ...igualOtroOrden.archivo, tamano_bytes: 2 } }, 'u', 't');
  assert.deepEqual(Object.keys(p).sort(), ['actualizadoEn', 'actualizadoPor', 'archivo', 'canalId']);
  assert.equal(p.archivo.tamano_bytes, 2);
});

test('transicionValida evita volver a listo algo ya publicado', () => {
  assert.equal(transicionValida('borrador', 'listo'), true);
  assert.equal(transicionValida('error', 'listo'), true);
  assert.equal(transicionValida('publicado', 'listo'), false);
  assert.equal(transicionValida('publicando', 'listo'), false);
  assert.equal(transicionValida('listo', 'publicando'), true);
  assert.equal(transicionValida('borrador', 'publicando'), false);
  assert.equal(transicionValida('publicando', 'publicado'), true);
  assert.equal(transicionValida('publicando', 'error'), true);
});

test('parcheTextos solo manda lo que el editor cambió', () => {
  const orig = { canalId: 'a', textos: { youtube: { titulo: 'A' } }, estado: 'listo', publicaciones: { youtube: { estado: 'seco' } } };
  assert.deepEqual(parcheTextos(orig, structuredClone(orig)), {});
  const ed = structuredClone(orig); ed.textos.youtube.titulo = 'B'; ed.estado = 'borrador'; ed.publicaciones = {};
  assert.deepEqual(parcheTextos(orig, ed), { textos: { youtube: { titulo: 'B' } } });
  const ed2 = structuredClone(orig); ed2.canalId = 'b';
  assert.deepEqual(parcheTextos(orig, ed2), { canalId: 'b' });
});

test('ejecutarMotor espera a close: no pierde el resultado que llega después de exit', async () => {
  const oy = { stdout: [], stderr: [], exit: [], close: [], error: [] };
  const desktop = { childProcess: { spawn: () => {
    setTimeout(() => { oy.exit.forEach(f => f(0, null)); oy.stdout.forEach(f => f('{"tipo":"resultado","datos":{"ok":true}}\n')); oy.close.forEach(f => f(0, null)); }, 0);
    return { stdout: { on: (_e, f) => oy.stdout.push(f) }, stderr: { on: (_e, f) => oy.stderr.push(f) }, on: (e, f) => oy[e].push(f) };
  } } };
  assert.deepEqual(await ejecutarMotor(desktop, { python: 'python', motor: 'm.py' }, 'escanear'), { ok: true });
});
