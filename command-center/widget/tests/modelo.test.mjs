import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PLATAFORMAS, NOMBRE_PLATAFORMA, claveDoc, asignarCanal, fusionarVideo, plataformasActivas,
  puedeMarcarListo, puedePublicar, capacidades } from '../lib/modelo.js';

const CANALES = [
  { id: 'historia-es', nombre: 'Historia ES', idioma: 'es', prefijos: ['historia'], plataformas: ['youtube', 'tiktok', 'instagram', 'facebook'], orden: 1, archivado: false },
  { id: 'historia-en', nombre: 'Historia EN', idioma: 'en', prefijos: ['historia'], plataformas: ['youtube', 'tiktok', 'instagram', 'facebook'], orden: 2, archivado: false },
  { id: 'viejo', nombre: 'Viejo', idioma: 'es', prefijos: ['historia'], plataformas: ['youtube'], orden: 0, archivado: true },
  { id: 'corto', nombre: 'Corto', idioma: 'es', prefijos: ['corto'], plataformas: ['youtube', 'tiktok'], orden: 3, archivado: false },
];
const ESC = { clave: 'salida:salida/historia-alkemade/historia-alkemade.mp4', nombre: 'historia-alkemade.mp4', origen: 'salida',
  tamano_bytes: 10, modificado: '2026-11-29T00:00:00+00:00', ancho: 1080, alto: 1920, duracion_s: 56, baja_resolucion: false,
  guion_id: 'historia-alkemade', titulo: 'Cayó 5,500 metros', idioma: 'es', aviso: null };

test('plataformas en orden fijo', () => {
  assert.deepEqual(PLATAFORMAS, ['youtube', 'tiktok', 'instagram', 'facebook']);
  assert.equal(NOMBRE_PLATAFORMA.tiktok, 'TikTok');
});

test('asignarCanal por prefijo e idioma, saltando archivados', () => {
  assert.equal(asignarCanal('historia-alkemade', 'es', CANALES), 'historia-es');
  assert.equal(asignarCanal('historia-alkemade', 'en', CANALES), 'historia-en');
  assert.equal(asignarCanal('x-1', 'es', CANALES), null);
  assert.equal(asignarCanal(null, null, CANALES), null);
});

test('claveDoc es segura y no choca', () => {
  const a = claveDoc('entrada:Rodrigo Sáinz/v 1.mp4'), b = claveDoc('entrada:Rodrigo Sainz/v 1.mp4');
  assert.notEqual(a, b);
  assert.match(a, /^[A-Za-z0-9_-]+$/);
  assert.match(b, /^[A-Za-z0-9_-]+$/);
  assert.equal(claveDoc('x'), claveDoc('x'));
});

test('video nuevo: textos según las plataformas del canal', () => {
  const v = fusionarVideo(null, { ...ESC, clave: 'salida:corto-1.mp4', guion_id: 'corto-1' }, CANALES, 'u1', '2026-11-29T01:00:00Z');
  assert.equal(v.canalId, 'corto');
  assert.equal(v.estado, 'borrador');
  assert.equal(v.textos.youtube.activo, true);
  assert.equal(v.textos.instagram.activo, false);
  assert.equal(v.textos.youtube.titulo, 'Cayó 5,500 metros');
  assert.deepEqual(v.textos.tiktok.hashtags, []);
  assert.deepEqual(v.publicaciones, {});
  assert.equal(v.actualizadoPor, 'u1');
});

test('video nuevo sin guion: título desde el nombre del archivo', () => {
  const v = fusionarVideo(null, { ...ESC, guion_id: null, titulo: null, idioma: null, nombre: 'del whatsapp.mp4' }, CANALES, 'u1', 't');
  assert.equal(v.canalId, null);
  assert.equal(v.textos.youtube.titulo, 'del whatsapp');
});

test('test_fusion_no_pisa_textos', () => {
  const existente = fusionarVideo(null, ESC, CANALES, 'u1', 't0');
  existente.textos.youtube.titulo = 'Editado por SeveralStuds';
  existente.estado = 'listo';
  existente.publicaciones = { youtube: { estado: 'seco' } };
  existente.canalId = 'historia-en';
  const v = fusionarVideo(existente, { ...ESC, titulo: 'Otro título', tamano_bytes: 99 }, CANALES, 'u2', 't1');
  assert.equal(v.textos.youtube.titulo, 'Editado por SeveralStuds');
  assert.equal(v.estado, 'listo');
  assert.deepEqual(v.publicaciones, { youtube: { estado: 'seco' } });
  assert.equal(v.canalId, 'historia-en');
  assert.equal(v.archivo.tamano_bytes, 99);
  assert.equal(v.actualizadoEn, 't1');
});

test('plataformasActivas respeta el canal y el orden', () => {
  const v = fusionarVideo(null, ESC, CANALES, 'u', 't');
  v.textos.tiktok.activo = false;
  assert.deepEqual(plataformasActivas(v, CANALES[0]), ['youtube', 'instagram', 'facebook']);
  assert.deepEqual(plataformasActivas(v, CANALES[3]), ['youtube']);
});

test('puedeMarcarListo exige título en cada plataforma activa', () => {
  const v = fusionarVideo(null, ESC, CANALES, 'u', 't');
  assert.equal(puedeMarcarListo(v, CANALES[0]), true);
  v.textos.facebook.titulo = '  ';
  assert.equal(puedeMarcarListo(v, CANALES[0]), false);
  for (const p of PLATAFORMAS) v.textos[p].activo = false;
  assert.equal(puedeMarcarListo(v, CANALES[0]), false);
});

test('puedePublicar solo en estado listo', () => {
  const v = fusionarVideo(null, ESC, CANALES, 'u', 't');
  assert.equal(puedePublicar(v), false);
  v.estado = 'listo';
  assert.equal(puedePublicar(v), true);
});

test('test_capacidades_sin_desktop', () => {
  const todo = { publicar: false, sincronizar: false, agregar: false, conectar: false };
  assert.deepEqual(capacidades({ tieneDesktop: false, esDueno: true }), todo);
  assert.deepEqual(capacidades({ tieneDesktop: true, esDueno: false }), todo);
  assert.deepEqual(capacidades({ tieneDesktop: true, esDueno: true }), { publicar: true, sincronizar: true, agregar: true, conectar: true });
});
