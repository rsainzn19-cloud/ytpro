// Lo que comparten la herramienta de sprites (sprites.mjs) y el build (build.mjs): qué combinaciones de un tema se dibujan,
// qué estructuras van en el mapa de ids y la clave corta que cambia cuando cambia algo del dibujo.
export const SPR_VERSION = 2; // 2: encuadre ajustado (el órgano llena el cuadro)

// Hallazgos de una escala y una etapa, como o3find() del visor: la etapa agrega o cambia los de su órgano
export function sprFind(D, sc, stg) {
  const S = D.scales[sc], st = D.stages && D.stages[stg];
  return { ...S.find, ...((st && st.find && st.find[S.organ]) || {}) };
}
// Estructuras pintadas (códigos 2, 1 y 0 citados en find), en el orden de find: es el orden de los colores del mapa de ids
export const sprIds = (find) => Object.keys(find);

// FNV-1a de 32 bits en base 36: corta y estable
export function fnv(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(36);
}
// Clave de una fila: todo lo que cambia la imagen (órgano, su vista inicial y los colores de sus estructuras, códigos, focus,
// ctx, etapa, versión, cuadros y tamaño)
export function sprKey(D, sc, stg, organs, n, s) {
  const S = D.scales[sc], M = organs[S.organ] || {}, F = sprFind(D, sc, stg), v = (M.views || []).find((x) => x.n === M.def) || (M.views || [])[0] || null;
  // st: color propio (código 0 y silueta) y visibilidad de cada estructura del modelo
  const st = Object.entries(M.st || {}).map(([id, x]) => [id, x[1], x[3] === 0 ? 0 : 1]);
  return fnv(JSON.stringify([SPR_VERSION, S.organ, M.file, v, st, Object.entries(F).map(([id, f]) => [id, f[0]]), S.focus || null, S.ctx || null, n, s]));
}

// Visuales "organ" de todo el contenido: en escenas del video, en el "then" de un predict y en pasos de Desde cero.
// Devuelve [{ c3, sc, stg, where, v }] (c3 = el tema dueño si el visual no lo dice).
export function organVisuals(C) {
  const out = [], add = (v, tid, where) => { if (v && v.k === 'organ') out.push({ c3: v.c3 || tid, sc: v.scale || 0, stg: v.stage || 0, where, v, tid }); };
  for (const [tid, L] of Object.entries(C.lessons || {})) (Array.isArray(L.video) ? L.video : []).forEach((ch, ci) => (ch.sc || []).forEach((s, si) => {
    add(s.v, tid, `${tid} video cap ${ci + 1} escena ${si + 1}`);
    if (s.v && s.v.k === 'predict') add(s.v.then, tid, `${tid} video cap ${ci + 1} escena ${si + 1} (then)`);
  }));
  for (const [tid, D] of Object.entries(C.facil || {})) (D.steps || []).forEach((st, i) => add(st.vis, tid, `desde cero ${tid} paso ${i + 1}`));
  return out;
}
