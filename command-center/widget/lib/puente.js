// Puente entre el widget y el motor Python (solo en la app de escritorio del dueño).

export const AJUSTES_PC_RUTA = '~/CommandCenter/ajustes.json';
const AJUSTES_POR_DEFECTO = { python: 'python', motor: '' };

/** Une fragmentos de stdout y devuelve los eventos completos; ignora lo que no sea un evento JSON. */
export function parsearLineas(resto, fragmento) {
  const partes = (resto + fragmento).split('\n');
  const nuevoResto = partes.pop();
  const eventos = [];
  for (const crudo of partes) {
    const linea = crudo.replace(/\r$/, '').trim();
    if (!linea) continue;
    try {
      const ev = JSON.parse(linea);
      if (ev && typeof ev === 'object' && !Array.isArray(ev) && typeof ev.tipo === 'string') eventos.push(ev);
    } catch { /* un print suelto del motor: se ignora */ }
  }
  return { eventos, resto: nuevoResto };
}

export function ejecutarMotor(desktop, ajustes, subcomando, datos, alEvento) {
  return new Promise((resolver, rechazar) => {
    const args = ['-I', ajustes.motor, subcomando, ...(datos ? ['--json', JSON.stringify(datos)] : [])];
    let resto = '', stderr = '', resultado, error, terminado = false;
    const fin = (fn, v) => { if (!terminado) { terminado = true; fn(v); } };
    let hijo;
    try { hijo = desktop.childProcess.spawn(ajustes.python, args); }
    catch (e) { return fin(rechazar, { codigo: 'no_arranco', mensaje: String(e?.message || e) }); }
    hijo.stdout.on('data', chunk => {
      const r = parsearLineas(resto, String(chunk));
      resto = r.resto;
      for (const ev of r.eventos) {
        if (ev.tipo === 'resultado') resultado = ev;
        if (ev.tipo === 'error') error = ev;
        try { alEvento?.(ev); } catch { /* un error de la pantalla no corta el motor */ }
      }
    });
    hijo.stderr.on('data', chunk => { stderr = (stderr + String(chunk)).slice(-2000); });
    hijo.on('error', e => fin(rechazar, { codigo: 'no_arranco', mensaje: String(e?.message || e) }));
    const terminar = () => {
      if (resto) {
        const r = parsearLineas(resto, '\n'); resto = '';
        for (const ev of r.eventos) { if (ev.tipo === 'resultado') resultado = ev; if (ev.tipo === 'error') error = ev; try { alEvento?.(ev); } catch { /* la pantalla no corta el motor */ } }
      }
      if (error) fin(rechazar, { codigo: error.codigo, mensaje: error.mensaje });
      else if (resultado) fin(resolver, resultado.datos);
      else fin(rechazar, { codigo: 'motor_salio', mensaje: 'El motor terminó sin responder. ' + stderr.trim() });
    };
    // 'close' llega cuando ya se leyó toda la salida; 'exit' puede llegar antes que las últimas líneas.
    hijo.on('close', terminar);
    hijo.on('exit', () => setTimeout(terminar, 1500));
  });
}

export async function leerAjustes(desktop) {
  try {
    const guardado = JSON.parse(await desktop.fs.readFile(AJUSTES_PC_RUTA, 'utf8'));
    return { python: String(guardado.python || AJUSTES_POR_DEFECTO.python), motor: String(guardado.motor || '') };
  } catch { return { ...AJUSTES_POR_DEFECTO }; }
}

export async function guardarAjustes(desktop, ajustes) {
  const limpio = { python: String(ajustes.python || 'python'), motor: String(ajustes.motor || '') };
  await desktop.fs.mkdir('~/CommandCenter', { recursive: true });
  await desktop.fs.writeFile(AJUSTES_PC_RUTA, JSON.stringify(limpio, null, 2), 'utf8');
  return limpio;
}
