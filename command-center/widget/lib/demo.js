// Números de ejemplo para el modo DEMO. Nunca se guardan en la db.
import { fnv1a } from './modelo.js';

function mulberry32(semilla) {
  let s = semilla >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const ESCALA = { youtube: 1.0, tiktok: 1.8, instagram: 0.5, facebook: 0.25 };

export function metricasDemo(canalId, plataforma, dias = 28, hoy = new Date()) {
  const r = mulberry32(fnv1a(canalId + '|' + plataforma));
  const base = (800 + r() * 4000) * (ESCALA[plataforma] ?? 1);
  const serie = [];
  for (let i = dias - 1; i >= 0; i--) {
    const f = new Date(Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth(), hoy.getUTCDate() - i));
    const pico = r() < 0.12 ? 2 + r() * 4 : 1;
    serie.push({ fecha: f.toISOString().slice(0, 10), vistas: Math.round(base * (0.6 + r() * 0.8) * pico * (1 + (dias - i) / dias)) });
  }
  const suma = xs => xs.reduce((s, d) => s + d.vistas, 0);
  return { serie, seguidores: Math.round(base * (3 + r() * 6)), vistas7: suma(serie.slice(-7)), vistas28: suma(serie) };
}

export function metricasVideoDemo(claveDoc, plataforma) {
  const r = mulberry32(fnv1a(claveDoc + '|' + plataforma));
  const vistas = Math.round((500 + r() * 30000) * (ESCALA[plataforma] ?? 1));
  const likes = Math.round(vistas * (0.02 + r() * 0.08));
  return { vistas, likes, comentarios: Math.round(likes * (0.03 + r() * 0.1)), compartidos: Math.round(likes * (0.05 + r() * 0.2)), pctVisto: Math.round(40 + r() * 55) };
}
