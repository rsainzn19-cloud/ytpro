// Arma index.html: une shell + CSS + contenido (como JSON) + app, y valida el contenido.
// Uso: node build.mjs                       → index.html con los 30 temas
//      node build.mjs --only sca,scc --out /ruta/prueba.html
//        → compila solo esos temas (más meta y diagnóstico) para probarlos sin depender del resto.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { sprKey, sprFind, organVisuals, fnv } from './tools/organs3d/sprkey.mjs';

const src = new URL('./src/', import.meta.url);
const read = (p) => readFileSync(new URL(p, src), 'utf8');
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const OUT = opt('--out');
const ONLY = opt('--only') ? new Set(opt('--only').split(',').map((x) => x.trim())) : null;
const keepTopic = (tid) => !ONLY || ['meta', 'diagnostico'].includes(tid) || ONLY.has(tid);

const C = { questions: [], cards: [], cases: [], lessons: {}, compares: {}, anims: {}, paths: {}, algos: {}, ecg: {}, frotis: {}, soplos: {}, guias: {}, chuletas: {}, libro: {}, cond3d: {}, facil: {}, facilvis: {}, ecgsim: {}, hssim: {}, sliders: {} };
for (const f of readdirSync(new URL('content/', src)).filter((f) => f.endsWith('.js')).sort()) {
  const part = (await import(new URL('content/' + f, src))).default;
  // Con --only se cargan solo esos temas, pero los comparadores y órganos 3D de todos (una lección puede usar uno ajeno)
  if (!keepTopic(f.replace(/^\d+-|\.js$/g, ''))) { Object.assign(C.compares, part.compares || {}); Object.assign(C.cond3d, part.cond3d || {}); continue; }
  for (const [k, v] of Object.entries(part)) {
    if (k === 'cards') {
      // Tarjetas: [frente, reverso] → objetos con id estable por tema
      const tid = f.replace(/^\d+-|\.js$/g, '');
      v.forEach(([fr, bk], i) => C.cards.push({ id: `${tid}-c${String(i + 1).padStart(2, '0')}`, topic: tid, f: fr, b: bk }));
    } else if (k === 'guias') {
      // Guías de la rotación: varias fuentes pueden complementar el mismo tema
      for (const [tid, G] of Object.entries(v)) (C.guias[tid] = C.guias[tid] || []).push(G);
    } else if (Array.isArray(v)) C[k] = (C[k] || []).concat(v);
    else if (typeof v === 'object' && ['lessons', 'compares', 'anims', 'paths', 'algos', 'ecg', 'frotis', 'soplos', 'chuletas', 'libro', 'cond3d', 'facil', 'facilvis', 'ecgsim', 'hssim', 'sliders'].includes(k)) Object.assign(C[k], v);
    else C[k] = v;
  }
}

// Narración grabada: src/voice/<tema>.json → C.voice (mapa hash de frase → [inicio, fin] en el mp3 del tema).
// El mp3 es audio/<tema>.mp3 o, en las grabaciones nuevas, el que diga "_file" (audio/<tema>.<hash8>.mp3) → C.vfile
C.voice = {}; C.vfile = {};
try { for (const f of readdirSync(new URL('voice/', src)).filter((f) => f.endsWith('.json'))) { const tid = f.replace(/\.json$/, ''); if (C.lessons[tid]) { const m = JSON.parse(read('voice/' + f)); if (m._file) { C.vfile[tid] = m._file; delete m._file; } C.voice[tid] = m; } } } catch (e) { /* sin grabaciones */ }

// Órganos 3D (OrganUI / BodyParts3D): metadatos de models3d/organs.json y, si ya se subieron como assets, sus URL
C.organs3d = {}; C.o3urls = {};
try {
  C.organs3d = JSON.parse(readFileSync(new URL('./models3d/organs.json', import.meta.url), 'utf8'));
  for (const M of Object.values(C.organs3d)) try { M.kb = Math.round(statSync(new URL('./models3d/' + M.file, import.meta.url)).size / 1024); } catch (e) { M.kb = 0; }
  try { C.o3urls = JSON.parse(readFileSync(new URL('./models3d/assets.json', import.meta.url), 'utf8')); } catch (e) { /* se sirven desde models3d/ */ }
} catch (e) { /* sin modelos */ }

// Clips “en 1 minuto”: motion/<tema>.json ({dur, title}) y, si ya se subieron como assets, motion/assets.json ({tema: url})
C.motion = {};
try {
  const root = new URL('./motion/', import.meta.url), urls = (() => { try { return JSON.parse(readFileSync(new URL('assets.json', root), 'utf8')); } catch (e) { return {}; } })();
  for (const f of readdirSync(root).filter((f) => f.endsWith('.json') && f !== 'assets.json')) {
    const tid = f.replace(/\.json$/, '');
    const web = (() => { try { return readdirSync(new URL('web/', root)); } catch (e) { return []; } })();
    if (C.lessons[tid] && (urls[tid] || web.includes(tid + '.mp4'))) C.motion[tid] = { ...JSON.parse(readFileSync(new URL(f, root), 'utf8')), url: urls[tid] || `motion/web/${tid}.mp4` };
  }
} catch (e) { /* sin clips */ }

// ───── Validación
const errs = [], warns = [];
// Visuales desde datos (mech, range): src/vis.js valida sus propios datos y da el corte de frases del reproductor
const visSrc = read('vis.js');
const VIS = new Function('clamp', read('scenes.js') + '\n' + visSrc + '\nreturn { VIS_ICONS, visCheck, splitSay, VIS_DATA };')((v, a, b) => Math.max(a, Math.min(b, v)));
VIS.VIS_DATA.cond3d = C.cond3d; VIS.VIS_DATA.organs3d = C.organs3d;
// Órgano 3D en pixel art (visual "organ"): c3 = el tema dueño si no lo dice; sprites de models3d/spr/<tema>.json (tools/organs3d/sprites.mjs)
const ORGV = organVisuals(C);
for (const o of ORGV) if (!o.v.c3) o.v.c3 = o.tid;
{
  const man = {}, need = {};
  for (const o of ORGV) { const D = C.cond3d[o.c3]; if (D && D.scales[o.sc] && (!o.stg || (D.stages && D.stages[o.stg]))) (need[o.c3] = need[o.c3] || new Map()).set(o.sc + ':' + o.stg, o); }
  C.spr = {};
  for (const [tid, combos] of Object.entries(need)) {
    try { man[tid] = JSON.parse(readFileSync(new URL(`./models3d/spr/${tid}.json`, import.meta.url), 'utf8')); } catch (e) { man[tid] = null; }
    const M = man[tid], rows = [], bad = [];
    for (const o of combos.values()) {
      const r = M && M.rows.findIndex((x) => x.sc === o.sc && x.stg === o.stg), row = M && r >= 0 ? M.rows[r] : null;
      if (!row || row.key !== sprKey(C.cond3d[tid], o.sc, o.stg, C.organs3d, M.n, M.s)) { bad.push(`${o.where}: ${row ? 'el sprite' : 'falta el sprite'} de ${tid} escala ${o.sc} etapa ${o.stg}${row ? ' está viejo' : ''}`); continue; }
      rows.push({ sc: o.sc, stg: o.stg, ids: row.ids, r });
      const ids = Array.isArray(o.v.ids) ? o.v.ids : Object.keys(sprFind(C.cond3d[tid], o.sc, o.stg)).filter((id) => sprFind(C.cond3d[tid], o.sc, o.stg)[id][0]);
      for (const id of ids) {
        const j = row.ids.indexOf(id), px = j >= 0 && row.px ? row.px[j] : null;
        if (px === 0) warns.push(`${o.where}: ${id} no se ve en ningún cuadro del sprite (queda dentro de otra estructura); solo saldrá en la franja`);
        else if (px != null && px < 5) warns.push(`${o.where}: ${id} se ve con apenas ${px} píxeles en su mejor cuadro; casi no se distingue (usa otra escala o quítalo de ids)`);
      }
    }
    for (const b of bad) warns.push(`${b}: se verá la leyenda en lugar del órgano. Corre: node tools/organs3d/sprites.mjs --only ${tid}`);
    if (rows.length) C.spr[tid] = { s: M.s, n: M.n, v: fnv(M.rows.map((x) => x.key).join()), f: M.file || undefined, rows };
  }
}
const topics = new Map(C.topics.map((t) => [t.id, t]));
const SUBJ_IDS = new Set(C.subjects.map((s) => s.id));
const seen = new Set();
for (const q of C.questions) {
  if (seen.has(q.id)) errs.push(`id repetido: ${q.id}`);
  seen.add(q.id);
  const t = topics.get(q.topic);
  if (!t) errs.push(`${q.id}: tema ${q.topic} no existe`);
  else if (t.subj !== q.subj) errs.push(`${q.id}: materia ${q.subj} ≠ ${t.subj}`);
  if (!(q.ans >= 0 && q.ans < q.opts.length)) errs.push(`${q.id}: ans fuera de rango`);
  if (!q.why || q.why.length !== q.opts.length) errs.push(`${q.id}: why tiene ${q.why?.length} y opts ${q.opts.length}`);
  q.why?.forEach((w, i) => { if (i !== q.ans && !w) errs.push(`${q.id}: falta why[${i}]`); });
  if (q.why && q.why[q.ans]) errs.push(`${q.id}: why[${q.ans}] debe ir vacío (es la correcta); revisa el orden`);
  if (!q.exp || !q.stem || !q.ref) errs.push(`${q.id}: falta stem/exp/ref`);
  if (![1, 2, 3].includes(q.dif)) errs.push(`${q.id}: dif inválida`);
}
for (const tid of Object.keys(C.lessons)) {
  if (!topics.has(tid)) errs.push(`lección de tema inexistente: ${tid}`);
  const L = C.lessons[tid];
  for (const cid of L.compare || []) if (!C.compares[cid]) errs.push(`${tid}: comparador ${cid} no existe`);
  if (L.anim && !C.anims[L.anim]) errs.push(`${tid}: animación ${L.anim} no existe`);
}
for (const t of C.topics) if (!C.lessons[t.id] && keepTopic(t.id)) errs.push(`tema ${t.id} sin lección`);
// Algoritmos: cada opción lleva a un nodo que existe y cada caso, siguiendo su camino, llega a su hoja
for (const [aid, A] of Object.entries(C.algos)) {
  const N = A.nodes || {};
  if (!N[A.start]) errs.push(`algoritmo ${aid}: inicio ${A.start} no existe`);
  for (const tid of A.topics || []) if (!C.topics.some((t) => t.id === tid)) errs.push(`algoritmo ${aid}: tema ${tid} no existe`);
  for (const [nid, n] of Object.entries(N)) {
    if (!n.end && !(n.q && n.opts && n.opts.length >= 2)) errs.push(`algoritmo ${aid}: nodo ${nid} sin pregunta u opciones`);
    for (const o of n.opts || []) if (!N[o.go]) errs.push(`algoritmo ${aid}: ${nid} → ${o.go} no existe`);
  }
  (A.cases || []).forEach((cs, i) => {
    let cur = A.start, guard = 0;
    while (N[cur] && !N[cur].end && guard++ < 20) { const k = cs.path[cur]; if (k == null || !N[cur].opts[k]) { errs.push(`algoritmo ${aid}, caso ${i + 1}: sin respuesta en ${cur}`); return; } cur = N[cur].opts[k].go; }
    if (cur !== cs.end) errs.push(`algoritmo ${aid}, caso ${i + 1}: el camino llega a ${cur}, no a ${cs.end}`);
  });
}
for (const [sid, D] of Object.entries(C.sliders)) {
  if (!(D.title && D.label && D.bands && D.bands.length >= 2 && D.min < D.max && D.start >= D.min && D.start <= D.max)) errs.push(`simulador ${sid}: faltan datos`);
  for (const tid of D.topics || []) if (!C.topics.some((t) => t.id === tid)) errs.push(`simulador ${sid}: tema ${tid} no existe`);
  D.bands.forEach((x, i) => { if (!['ok', 'warn', 'bad'].includes(x[2]) || !x[3]) errs.push(`simulador ${sid}: banda ${i + 1} inválida`); if (i && x[0] <= D.bands[i - 1][0]) errs.push(`simulador ${sid}: bandas fuera de orden`); });
}
for (const [eid, e] of [...Object.entries(C.ecg), ...Object.entries(C.frotis)]) {
  if (!e.name || !e.why) errs.push(`ECG ${eid}: falta nombre o explicación`);
  for (const tid of e.topics || []) if (!C.topics.some((t) => t.id === tid)) errs.push(`ECG ${eid}: tema ${tid} no existe`);
}
// Guías de la rotación: tarjetas con id estable por tema; cada punto con fuente
for (const [tid, list] of Object.entries(C.guias)) {
  if (!topics.has(tid)) { errs.push(`guía: tema ${tid} no existe`); continue; }
  let n = 0;
  for (const G of list) {
    if (!G.src?.name || !Array.isArray(G.puntos) || !G.puntos.length) errs.push(`guía ${tid}: faltan fuente o puntos`);
    (G.cards || []).forEach(([fr, bk]) => C.cards.push({ id: `${tid}-g${String(++n).padStart(2, '0')}`, topic: tid, f: fr, b: bk }));
  }
}
// Capítulo completo (estilo libro): secciones con título y HTML
for (const [tid, B] of Object.entries(C.libro)) {
  if (!topics.has(tid)) errs.push(`libro: tema ${tid} no existe`);
  if (!Array.isArray(B.secs) || B.secs.length < 6 || B.secs.some((x) => !x.h || !x.html)) errs.push(`libro ${tid}: faltan secciones (mínimo 6, cada una con h y html)`);
}
// Desde cero: pasos con título y texto; visual conocido; la respuesta de control existe
const FVIS = ['fabrica', 'tamano', 'hierro', 'hemolisis', 'mapa', 'tiempos', 'donde', 'cascada'];
for (const [tid, D] of Object.entries(C.facil)) {
  if (!topics.has(tid)) errs.push(`desde cero: tema ${tid} no existe`);
  (D.steps || []).forEach((st, i) => {
    if (!st.h || !st.html) errs.push(`desde cero ${tid} paso ${i + 1}: falta título o texto`);
    if (st.vis && typeof st.vis === 'object') { const r = VIS.visCheck(st.vis, null); r.errs.forEach((e) => errs.push(`desde cero ${tid} paso ${i + 1}: ${e}`)); r.warns.forEach((e) => warns.push(`desde cero ${tid} paso ${i + 1}: ${e}`)); }
    else if (st.vis && !FVIS.includes(st.vis)) errs.push(`desde cero ${tid} paso ${i + 1}: visual ${st.vis} no existe`);
    if (st.check && !(st.check.a >= 0 && st.check.a < st.check.opts.length && st.check.why)) errs.push(`desde cero ${tid} paso ${i + 1}: pregunta mal definida`);
  });
}
// Dibujos del video dentro de Desde cero: facilvis.<tema> = { <paso desde 0>: [capítulo, toma] | [capítulo, toma, 'then'] | { r: [...], t: 'título' } }.
// Cada entrada apunta a un mech, range u organ que existe en el video de ESE tema; un dibujo no se repite en dos pasos del tema.
for (const [tid, M] of Object.entries(C.facilvis)) {
  const D = C.facil[tid], V = C.lessons[tid] && C.lessons[tid].video;
  if (!D || !Array.isArray(V)) { errs.push(`dibujos de desde cero: ${tid} no tiene Desde cero o video`); continue; }
  const used = new Set();
  for (const [i, e] of Object.entries(M)) {
    const w = `dibujos de desde cero ${tid} paso ${+i + 1}`, r = Array.isArray(e) ? e : e && e.r, st = /^\d+$/.test(i) ? D.steps[+i] : null;
    if (!st) { errs.push(`${w}: ese paso no existe`); continue; }
    if (st.vis) errs.push(`${w}: el paso ya tiene su propio dibujo`);
    if (!Array.isArray(r) || r.length < 2 || r.length > 3 || !Number.isInteger(r[0]) || !Number.isInteger(r[1]) || (r.length === 3 && r[2] !== 'then')) { errs.push(`${w}: la referencia es [capítulo, toma] o [capítulo, toma, 'then']`); continue; }
    const sc = V[r[0]] && V[r[0]].sc && V[r[0]].sc[r[1]], v = sc && sc.v && (r[2] === 'then' ? sc.v.then : sc.v);
    if (!v || !['mech', 'range', 'organ'].includes(v.k)) { errs.push(`${w}: [${r.join(', ')}] no es un mech, range u organ del video`); continue; }
    if (!Array.isArray(e)) {
      const extra = Object.keys(e).filter((k) => k !== 'r' && k !== 't');
      if (extra.length) errs.push(`${w}: campos no admitidos (${extra.join(', ')})`);
      if (typeof e.t !== 'string' || e.t.length < 6 || e.t.length > 60) errs.push(`${w}: t (título propio) lleva de 6 a 60 caracteres`);
    }
    const key = r.join('.'); if (used.has(key)) errs.push(`${w}: el dibujo [${r.join(', ')}] ya se usa en otro paso`); used.add(key);
  }
}
// Abordajes del temario: ids únicos, temas existentes, pasos con título y texto
{
  const seen = new Set();
  for (const A of C.abordajes || []) {
    if (!A.id || seen.has(A.id)) errs.push(`abordaje: id repetido o vacío (${A.id})`);
    seen.add(A.id);
    if (!SUBJ_IDS.has(A.subj)) errs.push(`abordaje ${A.id}: materia ${A.subj} no existe`);
    if (!A.tema || !A.examen) errs.push(`abordaje ${A.id}: falta tema o examen`);
    for (const tid of A.topics || []) if (!topics.has(tid)) errs.push(`abordaje ${A.id}: tema ${tid} no existe`);
    if (!Array.isArray(A.pasos) || A.pasos.length < 5) errs.push(`abordaje ${A.id}: mínimo 5 pasos`);
    (A.pasos || []).forEach((p, i) => { if (!p.h || !p.t) errs.push(`abordaje ${A.id} paso ${i + 1}: falta título o texto`); });
    if (new Set((A.pasos || []).map((p) => p.h)).size !== (A.pasos || []).length) errs.push(`abordaje ${A.id}: títulos de paso repetidos`);
  }
}
// Simuladores de cardio: derivaciones, tipos de soplo y focos conocidos; cada etapa con texto
{
  const LD = new Set(['I', 'II', 'III', 'aVR', 'aVL', 'aVF', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6']);
  const MT = new Set(['diam', 'holo', 'holoR', 'early', 'civ', 'decres', 'gs', 'rumble', 'presis', 'roce']);
  const FO = new Set(['aortico', 'pulmonar', 'erb', 'tricuspideo', 'mitral']);
  for (const [kind, set] of [['ECG', C.ecgsim], ['soplos', C.hssim]]) for (const [tid, D] of Object.entries(set)) {
    if (!topics.has(tid)) errs.push(`simulador ${kind}: tema ${tid} no existe`);
    for (const sc of D.scen || []) {
      if (!sc.stages?.length) errs.push(`simulador ${kind} ${tid}/${sc.id}: sin etapas`);
      if (kind === 'soplos' && !FO.has(sc.foco)) errs.push(`simulador soplos ${tid}/${sc.id}: foco ${sc.foco}`);
      (sc.stages || []).forEach((st, i) => {
        const w = `simulador ${kind} ${tid}/${sc.id} etapa ${i + 1}`;
        if (!st.l || !st.t) errs.push(`${w}: falta título o texto`);
        for (const l of [...Object.keys(st.m || {}), ...(st.hl || [])]) if (!LD.has(l)) errs.push(`${w}: derivación ${l}`);
        for (const mr of st.s?.mur || []) if (!MT.has(mr[0])) errs.push(`${w}: soplo ${mr[0]}`);
        if (st.foco && !FO.has(st.foco)) errs.push(`${w}: foco ${st.foco}`);
      });
    }
  }
}
// Complemento 3D: cada estructura citada existe en su modelo
for (const [tid, D] of Object.entries(C.cond3d)) {
  if (!topics.has(tid)) errs.push(`3D: tema ${tid} no existe`);
  const orgs = new Set();
  for (const sc of D.scales || []) {
    const M = C.organs3d[sc.organ];
    if (!M) { errs.push(`3D ${tid}: órgano ${sc.organ} no existe`); continue; }
    orgs.add(sc.organ);
    for (const id of [...Object.keys(sc.find || {}), ...(sc.focus || []), ...(sc.ctx || [])]) if (!M.st[id]) errs.push(`3D ${tid}: ${sc.organ} no tiene ${id}`);
  }
  for (const st of D.stages || []) for (const [o, f] of Object.entries(st.find || {})) {
    if (!orgs.has(o)) errs.push(`3D ${tid}: la etapa ${st.l} usa ${o}, que no está en sus escalas`);
    else for (const id of Object.keys(f)) if (!C.organs3d[o].st[id]) errs.push(`3D ${tid}: ${o} no tiene ${id}`);
  }
}
const FOCOS = ['aortico', 'pulmonar', 'erb', 'tricuspideo', 'mitral'];
for (const [sid, e] of Object.entries(C.soplos)) {
  if (!e.name || !e.why || !e.caso || !e.short || !FOCOS.includes(e.foco)) errs.push(`soplo ${sid}: faltan nombre, explicación, caso o foco válido`);
  for (const tid of e.topics || []) if (!C.topics.some((t) => t.id === tid)) errs.push(`soplo ${sid}: tema ${tid} no existe`);
}
// “¿Dónde actúa?”: cada fármaco apunta a un nodo que existe y cada vía a temas que existen
for (const [pid, p] of Object.entries(C.paths)) {
  if (!p.title || !Array.isArray(p.nodes) || p.nodes.length < 3 || !Array.isArray(p.drugs) || p.drugs.length < 3) errs.push(`vía ${pid}: faltan título, nodos o fármacos`);
  for (const tid of p.topics || []) if (!C.topics.some((t) => t.id === tid)) errs.push(`vía ${pid}: tema ${tid} no existe`);
  for (const d of p.drugs || []) if (!(d.n >= 0 && d.n < p.nodes.length) || !d.d || !d.why) errs.push(`vía ${pid}: fármaco ${d.d} mal definido`);
}
for (const [tid, L] of Object.entries(C.lessons)) {
  if (!Array.isArray(L.nn) || typeof L.yt !== 'string' || !L.yt) errs.push(`${tid}: faltan videos (nn/yt)`);
  for (const k of ['hook', 'sections', 'mnemo', 'pearl', 'trap', 'guide', 'refs']) if (!L[k]) errs.push(`${tid}: falta ${k}`);
}
for (const cs of C.cases) {
  if (!topics.has(cs.topic)) errs.push(`${cs.id}: tema no existe`);
  cs.nodes.forEach((n, i) => {
    if (!n.A || !n.B) errs.push(`${cs.id} nodo ${i}: faltan opciones`);
    else if (n.A.ok === n.B.ok) errs.push(`${cs.id} nodo ${i}: debe haber exactamente una opción correcta`);
    if (!n.why || !n.q) errs.push(`${cs.id} nodo ${i}: falta q/why`);
  });
}
// Escenas: scenes.js (utilidades + escenas base) y un archivo por animación en src/scenes/<id>.js
const sceneFiles = readdirSync(new URL('scenes/', src)).filter((f) => f.endsWith('.js')).sort()
  .filter((f) => !ONLY || Object.keys(C.anims).includes(f.replace(/\.js$/, '')));
const scenesSrc = [read('scenes.js'), ...sceneFiles.map((f) => `// ─── scenes/${f}\n` + read('scenes/' + f))].join('\n');
// Cada animación necesita un dibujo por paso
const SCENES = new Function('clamp', scenesSrc + '\nreturn SCENES;')((v, a, b) => Math.max(a, Math.min(b, v)));
for (const [id, a] of Object.entries(C.anims)) {
  if (!SCENES[id]) errs.push(`animación ${id}: falta SCENES.${id} (src/scenes/${id}.js)`);
  else if (SCENES[id].length !== a.steps.length) errs.push(`animación ${id}: ${a.steps.length} pasos y ${SCENES[id].length} dibujos`);
}

// Videos: capítulos → escenas con visual (v) y narración (say) escrita para leerse en voz alta
const VK = { title: ['t'], list: ['t', 'items'], big: ['t'], vs: [], flow: ['t', 'steps'], anim: ['id'], case: ['text'], quiz: ['q', 'opts'], mnemo: ['t', 'd'], tip: ['kind', 't'], mech: ['t', 'nodes', 'beats'], range: ['t', 'bands', 'stops'], organ: ['t'], predict: ['q', 'opts'] };
// Lo que puede mostrarse en pantalla después de responder un predict (then): visuales sin pregunta
const THEN_K = ['mech', 'range', 'organ', 'anim', 'big', 'list', 'flow', 'tip', 'mnemo'];
const visErr = (here, v, txt) => { const r = VIS.visCheck(v, txt == null ? null : VIS.splitSay(txt).length); r.errs.forEach((e) => errs.push(`${here}: ${e}`)); r.warns.forEach((e) => warns.push(`${here}: ${e}`)); };
const SYM = /[<>≥≤↑↓→←×±=%\/&*#@_~^|]|\[|\]/;
const vidWords = {};
for (const [tid, L] of Object.entries(C.lessons)) {
  if (!L.video) { errs.push(`${tid}: sin video`); continue; }
  if (!Array.isArray(L.video) || !L.video.length) { errs.push(`${tid}: video vacío`); continue; }
  let w = 0;
  L.video.forEach((ch, ci) => {
    const at = `${tid} video cap ${ci + 1}`;
    if (!ch.ch || !Array.isArray(ch.sc) || !ch.sc.length) { errs.push(`${at}: falta ch o sc`); return; }
    ch.sc.forEach((s, si) => {
      const here = `${at} escena ${si + 1}`, v = s.v;
      if (!v || !VK[v.k]) { errs.push(`${here}: visual desconocido ${v && v.k}`); return; }
      for (const f of VK[v.k]) if (v[f] == null || v[f] === '') errs.push(`${here}: ${v.k} sin ${f}`);
      if (!s.say) errs.push(`${here}: falta say`);
      else { if (SYM.test(s.say)) errs.push(`${here}: say con símbolos (${s.say.match(SYM)[0]}); escríbelo con palabras`); w += s.say.split(/\s+/).length; }
      if (v.k === 'anim') { const a = C.anims[v.id]; if (!a) errs.push(`${here}: animación ${v.id} no existe`); else if (!(v.step >= 0 && v.step < a.steps.length)) errs.push(`${here}: paso ${v.step} fuera de rango`); }
      if (v.k === 'vs') { if (v.cmp ? !C.compares[v.cmp] : !(((v.a && v.b) || (v.tab && v.t)) && Array.isArray(v.rows) && v.rows.length)) errs.push(`${here}: vs necesita cmp existente, o a, b y rows, o tab, t y rows`); }
      if (v.k === 'list' && !(Array.isArray(v.items) && v.items.length >= 1 && v.items.length <= 6)) errs.push(`${here}: list con 1 a 6 items`);
      if (v.k === 'flow' && !(Array.isArray(v.steps) && v.steps.length >= 2 && v.steps.length <= 6)) errs.push(`${here}: flow con 2 a 6 pasos`);
      if (v.k === 'mech' || v.k === 'range' || v.k === 'organ') visErr(here, v, s.say);
      if (v.k === 'predict' && v.then != null) {
        const tv = v.then;
        if (!tv || !THEN_K.includes(tv.k)) errs.push(`${here}: predict.then es un visual ${THEN_K.join(', ')}`);
        else {
          for (const f of VK[tv.k]) if (tv[f] == null || tv[f] === '') errs.push(`${here}: then ${tv.k} sin ${f}`);
          if (tv.k === 'mech' || tv.k === 'range' || tv.k === 'organ') visErr(here + ' (then)', tv, s.exp || '');
          if (tv.k === 'anim') { const a = C.anims[tv.id]; if (!a || !(tv.step >= 0 && tv.step < a.steps.length)) errs.push(`${here}: then anim ${tv.id} paso ${tv.step} no existe`); }
        }
      }
      if (v.k === 'quiz' || v.k === 'predict') { if (!(Array.isArray(v.opts) && v.opts.length >= 2 && v.opts.length <= 4 && v.a >= 0 && v.a < v.opts.length)) errs.push(`${here}: ${v.k} con 2–4 opciones y a válido`); if (!s.exp) errs.push(`${here}: ${v.k} sin exp`); else if (SYM.test(s.exp)) errs.push(`${here}: exp con símbolos`); else w += s.exp.split(/\s+/).length; }
      if (v.k === 'tip' && !['pearl', 'trap'].includes(v.kind)) errs.push(`${here}: tip.kind es pearl o trap`);
    });
  });
  vidWords[tid] = w;
}
const diag = C.questions.filter((q) => q.diag), diagSubj = C.subjects.filter((x) => !x.nodiag);
if (diag.length !== 5 * diagSubj.length) errs.push(`el diagnóstico tiene ${diag.length} preguntas, no ${5 * diagSubj.length} (5 por materia)`);
for (const s of diagSubj) {
  const n = diag.filter((q) => q.subj === s.id).length;
  if (n !== 5) errs.push(`diagnóstico: ${s.id} tiene ${n} preguntas, no 5`);
}
for (const tid of Object.keys(C.lessons)) {
  const n = C.questions.filter((q) => q.topic === tid && !q.diag).length;
  const need = topics.get(tid)?.pri === 'alta' ? 20 : 15;
  if (n < need) errs.push(`${tid}: ${n} preguntas, mínimo ${need}`);
}
if (warns.length) console.warn('Avisos:\n- ' + warns.join('\n- '));
if (errs.length) {
  console.error('Errores de contenido:\n- ' + errs.join('\n- '));
  process.exit(1);
}

const json = JSON.stringify(C).replace(/</g, '\\u003c');
const html = read('shell.html')
  .replace('/*CSS*/', () => read('style.css'))
  .replace('/*JSON*/', () => json)
  .replace('/*APP*/', () => "(() => {\n'use strict';\n" + scenesSrc + '\n' + visSrc + '\n' + read('app.js') + '\n' + read('tutor.js') + '\n})();'); // tutor.js: Tutor IA, después de app.js
const out = OUT ? new URL('file://' + (OUT.startsWith('/') ? OUT : process.cwd() + '/' + OUT)) : new URL('./index.html', import.meta.url);
writeFileSync(out, html);
const vids = Object.values(vidWords), vmin = vids.reduce((a, w) => a + w / 150, 0);
console.log(`${out.pathname.split('/').pop()} listo · ${(html.length / 1024).toFixed(0)} KB · ${C.questions.length} preguntas · ${C.cards.length} tarjetas · ${C.cases.length} casos · ${Object.keys(C.lessons).length} lecciones · ${Object.keys(C.anims).length} animaciones · ${vids.length} videos (~${Math.round(vmin)} min)`);
if (ONLY) for (const [tid, w] of Object.entries(vidWords)) console.log(`  video ${tid}: ${w} palabras ≈ ${(w / 150).toFixed(1)} min`);
