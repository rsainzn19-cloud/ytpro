import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parsearLineas, ejecutarMotor, leerAjustes, guardarAjustes, AJUSTES_PC_RUTA } from '../lib/puente.js';

test('una línea partida en dos fragmentos da un solo evento', () => {
  let r = parsearLineas('', '{"tipo":"progr');
  assert.deepEqual(r.eventos, []);
  r = parsearLineas(r.resto, 'eso","pct":50}\n');
  assert.deepEqual(r.eventos, [{ tipo: 'progreso', pct: 50 }]);
  assert.equal(r.resto, '');
});

test('ignora basura y CRLF sin lanzar', () => {
  const r = parsearLineas('', 'basura\n{"tipo":"aviso","mensaje":"á"}\r\n[1,2]\n{"sin":"tipo"}\n{"tipo":');
  assert.deepEqual(r.eventos, [{ tipo: 'aviso', mensaje: 'á' }]);
  assert.equal(r.resto, '{"tipo":');
});

function desktopFalso(guion) {
  const llamadas = [];
  return {
    llamadas,
    childProcess: {
      spawn(cmd, args) {
        llamadas.push([cmd, args]);
        const oyentes = { stdout: [], stderr: [], exit: [], close: [], error: [] };
        const hijo = {
          stdout: { on: (_e, f) => oyentes.stdout.push(f) },
          stderr: { on: (_e, f) => oyentes.stderr.push(f) },
          on: (e, f) => oyentes[e].push(f),
        };
        setTimeout(() => guion(oyentes), 0);
        return hijo;
      },
    },
  };
}

test('ejecutarMotor resuelve con los datos del resultado y pasa los eventos', async () => {
  const d = desktopFalso(o => {
    o.stdout.forEach(f => f('{"tipo":"progreso","pct":0}\n{"tipo":"resul'));
    o.stdout.forEach(f => f('tado","datos":{"ok":1}}\n'));
    o.exit.forEach(f => f(0, null));
  });
  const vistos = [];
  const datos = await ejecutarMotor(d, { python: 'py', motor: 'C:/m/motor.py' }, 'publicar', { a: 'ñ' }, ev => vistos.push(ev.tipo));
  assert.deepEqual(datos, { ok: 1 });
  assert.deepEqual(vistos, ['progreso', 'resultado']);
  assert.deepEqual(d.llamadas[0], ['py', ['-I', 'C:/m/motor.py', 'publicar', '--json', '{"a":"ñ"}']]);
});

test('ejecutarMotor rechaza con el código del evento error', async () => {
  const d = desktopFalso(o => { o.stdout.forEach(f => f('{"tipo":"error","codigo":"archivo_no_existe","mensaje":"no"}\n')); o.exit.forEach(f => f(1, null)); });
  await assert.rejects(ejecutarMotor(d, { python: 'python', motor: 'm.py' }, 'publicar'), { codigo: 'archivo_no_existe' });
});

test('ejecutarMotor rechaza motor_salio si termina sin resultado', async () => {
  const d = desktopFalso(o => { o.stderr.forEach(f => f('Traceback: boom')); o.exit.forEach(f => f(1, null)); });
  await assert.rejects(ejecutarMotor(d, { python: 'python', motor: 'm.py' }, 'version'),
    e => e.codigo === 'motor_salio' && e.mensaje.includes('boom'));
});

test('ejecutarMotor rechaza si el programa no arranca', async () => {
  const d = desktopFalso(o => o.error.forEach(f => f(new Error('ENOENT: python'))));
  await assert.rejects(ejecutarMotor(d, { python: 'python', motor: 'm.py' }, 'version'), { codigo: 'no_arranco' });
});

test('ajustes de la PC: por defecto y guardado', async () => {
  const archivos = {};
  const fs = {
    readFile: async (p) => { if (!(p in archivos)) throw new Error('ENOENT: ' + p); return archivos[p]; },
    writeFile: async (p, d) => { archivos[p] = d; },
    mkdir: async () => {},
  };
  assert.deepEqual(await leerAjustes({ fs }), { python: 'python', motor: '' });
  await guardarAjustes({ fs }, { python: 'py', motor: 'C:/x/motor.py', token: 'no' });
  assert.deepEqual(JSON.parse(archivos[AJUSTES_PC_RUTA]), { python: 'py', motor: 'C:/x/motor.py' });
  assert.deepEqual(await leerAjustes({ fs }), { python: 'py', motor: 'C:/x/motor.py' });
});
