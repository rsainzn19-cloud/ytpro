// Lógica pura de datos del Command Center (sin DOM, sin db): se prueba con node --test.

export const PLATAFORMAS = ['youtube', 'tiktok', 'instagram', 'facebook'];
export const NOMBRE_PLATAFORMA = { youtube: 'YouTube', tiktok: 'TikTok', instagram: 'Instagram', facebook: 'Facebook' };

export function fnv1a(texto) {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(texto)) { h ^= b; h = Math.imul(h, 16777619) >>> 0; }
  return h >>> 0;
}

/** Id de documento seguro para la db a partir de la clave del motor. */
export function claveDoc(clave) {
  const limpio = String(clave).replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 100);
  return limpio + '-' + fnv1a(String(clave)).toString(16).padStart(8, '0');
}

export function asignarCanal(guionId, idioma, canales) {
  if (!guionId) return null;
  const prefijo = String(guionId).split('-')[0];
  const c = canales.find(c => !c.archivado && (c.prefijos || []).includes(prefijo) && c.idioma === idioma);
  return c ? c.id : null;
}

function archivoDe(esc) {
  const { nombre, origen, tamano_bytes, ancho, alto, duracion_s, baja_resolucion, modificado } = esc;
  return { nombre, origen, tamano_bytes, ancho, alto, duracion_s, baja_resolucion, modificado };
}

function textosIniciales(titulo, canal) {
  const activas = new Set(canal ? canal.plataformas || [] : PLATAFORMAS);
  return Object.fromEntries(PLATAFORMAS.map(p => [p, { activo: activas.has(p), titulo, descripcion: '', hashtags: [] }]));
}

/** Junta lo que encontró el motor con lo que ya hay en la db. Nunca pisa textos, estado ni publicaciones. */
export function fusionarVideo(existente, escaneado, canales, quien, ahora) {
  if (existente) {
    return { ...existente, archivo: archivoDe(escaneado), actualizadoPor: quien, actualizadoEn: ahora,
      canalId: existente.canalId ?? asignarCanal(escaneado.guion_id, escaneado.idioma, canales) };
  }
  const canalId = asignarCanal(escaneado.guion_id, escaneado.idioma, canales);
  const canal = canales.find(c => c.id === canalId);
  const titulo = escaneado.titulo ?? String(escaneado.nombre || '').replace(/\.mp4$/i, '');
  return {
    clave: escaneado.clave, canalId, archivo: archivoDe(escaneado), guionId: escaneado.guion_id ?? null,
    tituloBase: titulo, textos: textosIniciales(titulo, canal), estado: 'borrador', publicaciones: {},
    actualizadoPor: quien, actualizadoEn: ahora,
  };
}

export function plataformasActivas(video, canal) {
  const del = new Set(canal?.plataformas || []);
  return PLATAFORMAS.filter(p => del.has(p) && video.textos?.[p]?.activo);
}

export function puedeMarcarListo(video, canal) {
  if (!['borrador', 'error'].includes(video.estado)) return false;
  const activas = plataformasActivas(video, canal);
  return activas.length > 0 && activas.every(p => String(video.textos[p].titulo || '').trim() !== '');
}

export const puedePublicar = video => video.estado === 'listo';

export function capacidades({ tieneDesktop, esDueno }) {
  const si = Boolean(tieneDesktop && esDueno);
  return { publicar: si, sincronizar: si, agregar: si, conectar: si };
}

// ---------- correcciones de la revisión ----------
const MENSAJE_ERROR = {
  archivo_no_existe: 'No se encontró el archivo del video en la PC del dueño.',
  plataforma_invalida: 'Plataforma desconocida.',
  conector_no_disponible: 'Esta plataforma todavía no está conectada.',
  motor_salio: 'El motor terminó sin responder.',
  no_arranco: 'No se pudo arrancar Python en la PC del dueño.',
  sin_ajustes: 'Faltan los ajustes de la PC del dueño.',
  interno: 'Error interno del motor.',
};
/** Lo único de un error que se guarda en la db compartida: un código y un texto fijo, sin rutas. */
export function errorParaDb(e) {
  const codigo = typeof e?.codigo === 'string' && /^[a-z_]{1,40}$/.test(e.codigo) ? e.codigo : 'desconocido';
  return { codigo, mensaje: MENSAJE_ERROR[codigo] || 'Falló la publicación. El dueño ve el detalle en su PC.' };
}

function igualProfundo(a, b) {
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  return ka.length === kb.length && ka.every(k => Object.prototype.hasOwnProperty.call(b, k) && igualProfundo(a[k], b[k]));
}

/** Qué escribir al re-sincronizar un video que ya existe: solo archivo y canal. null si no cambió nada. */
export function parcheSincronizacion(previo, fusion, quien, ahora) {
  if (igualProfundo(previo.archivo, fusion.archivo) && previo.canalId === fusion.canalId) return null;
  return { archivo: fusion.archivo, canalId: fusion.canalId, actualizadoPor: quien, actualizadoEn: ahora };
}

const TRANSICIONES = { listo: ['borrador', 'error'], publicando: ['listo'], publicado: ['publicando'], error: ['publicando'], borrador: ['publicando', 'error', 'listo'] };
export const transicionValida = (actual, nuevo) => (TRANSICIONES[nuevo] || []).includes(actual);

/** Solo los campos que el editor de subida puede cambiar y que de verdad cambiaron. */
export function parcheTextos(original, editado) {
  const p = {};
  if (!igualProfundo(original.textos, editado.textos)) p.textos = editado.textos;
  if ((original.canalId ?? null) !== (editado.canalId ?? null)) p.canalId = editado.canalId ?? null;
  return p;
}
