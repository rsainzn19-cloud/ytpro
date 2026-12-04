// Sprites del órgano 3D para los videos: cada combinación (escala, etapa) de un tema con cond3d se dibuja como una vuelta
// completa alrededor del eje vertical, pintada como el visor 3D (causa naranja, afectado rojo, código 0 en su color, ctx
// semisólido, lo demás como silueta tenue), con acabado de pixel art (sin antialias, alfa duro, paleta corta), más una fila
// "mapa de ids" (cada estructura pintada en un color plano único) para que el reproductor la contornee y la ubique.
//
// Uso (desde guardia-pixel/):
//   node tools/organs3d/sprites.mjs                    → todos los temas con cond3d (solo los que cambiaron)
//   node tools/organs3d/sprites.mjs --only sca,tep     → solo esos temas
//   opciones: --force (redibuja aunque la clave no cambie) · --frames N (30) · --size S (128) · --colors K (28)
//             --sheet <carpeta> (hojas de contacto: 6 cuadros de cada fila a 3×, una PNG por tema)
// Salida por tema: models3d/spr/<tema>.png (filas: color y luego ids, por combinación) y models3d/spr/<tema>.json
//   { s, n, rows: [{ sc, stg, key, ids, px }] }   (px = píxeles de cada id en su mejor cuadro, para los avisos del build)
// Necesita models3d/web/<órgano>.json (python3 -I tools/organs3d/web.py models3d) y vendor/three3d.js.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync, unlinkSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { deflateSync } from 'node:zlib';
import { join, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sprFind, sprIds, sprKey, organVisuals } from './sprkey.mjs';

const ROOT = resolve(fileURLToPath(new URL('../../', import.meta.url)));
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const ONLY = opt('--only') ? new Set(opt('--only').split(',').map((x) => x.trim()).filter(Boolean)) : null;
const FORCE = args.includes('--force'), N = +opt('--frames', 30), S = +opt('--size', 128), K = +opt('--colors', 28), SHEET = opt('--sheet');
if (!(N >= 4 && N <= 72 && S >= 32 && S <= 256 && K >= 4 && K <= 200)) { console.error('--frames 4–72, --size 32–256, --colors 4–200'); process.exit(1); }

let chromium;
try { ({ chromium } = await import('playwright')); } catch (e) { ({ chromium } = createRequire(import.meta.url)('/opt/node-tools/node_modules/playwright')); }

// ───── Contenido, como lo junta build.mjs
const C = { lessons: {}, cond3d: {}, facil: {} };
for (const f of readdirSync(join(ROOT, 'src/content')).filter((f) => f.endsWith('.js')).sort()) {
  const part = (await import(join(ROOT, 'src/content', f))).default;
  for (const k of Object.keys(C)) if (part[k]) Object.assign(C[k], part[k]);
}
const ORG = JSON.parse(readFileSync(join(ROOT, 'models3d/organs.json'), 'utf8'));

// Combinaciones por tema: siempre (escala 0, etapa 0) y las que pide algún visual "organ"
const want = {};
for (const tid of Object.keys(C.cond3d)) want[tid] = [[0, 0]];
for (const o of organVisuals(C)) {
  const D = C.cond3d[o.c3];
  if (!D || !D.scales[o.sc] || (o.stg && !(D.stages && D.stages[o.stg]))) { console.warn(`aviso: ${o.where} pide ${o.c3} escala ${o.sc} etapa ${o.stg}, que no existe`); continue; }
  if (!want[o.c3].some(([a, b]) => a === o.sc && b === o.stg)) want[o.c3].push([o.sc, o.stg]);
}
const OUT = join(ROOT, 'models3d/spr');
mkdirSync(OUT, { recursive: true });
const jobs = [];
for (const [tid, combos] of Object.entries(want)) {
  if (ONLY && !ONLY.has(tid)) continue;
  const D = C.cond3d[tid];
  combos.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const rows = combos.map(([sc, stg]) => ({ sc, stg, key: sprKey(D, sc, stg, ORG, N, S), ids: sprIds(sprFind(D, sc, stg)) }));
  let old = null; try { old = JSON.parse(readFileSync(join(OUT, tid + '.json'), 'utf8')); } catch (e) { /* nuevo */ }
  const same = old && old.s === S && old.n === N && old.rows.length === rows.length && rows.every((r, i) => old.rows[i].key === r.key && old.rows[i].sc === r.sc && old.rows[i].stg === r.stg) && existsSync(join(OUT, old.file || tid + '.png'));
  if (same && !FORCE) { if (SHEET) jobs.push({ tid, D, rows, sheetOnly: true }); continue; }
  jobs.push({ tid, D, rows });
}
if (ONLY) for (const t of ONLY) if (!want[t]) console.warn(`aviso: ${t} no tiene cond3d`);
if (!jobs.length) { console.log('Sprites al día: nada que dibujar.'); process.exit(0); }

// ───── Servidor local (la página carga three.js y el glTF por http, como la app)
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json' };
const PAGE = '<!doctype html><meta charset="utf-8"><body style="margin:0;background:#000"></body>';
const srv = createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/__spr.html') { res.writeHead(200, { 'content-type': TYPES['.html'] }); return res.end(PAGE); }
  const f = join(ROOT, u);
  if (!f.startsWith(ROOT) || !/^\/(vendor|models3d\/web)\//.test(u)) { res.writeHead(403); return res.end(); }
  try { const d = readFileSync(f); res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream' }); res.end(d); } catch (e) { res.writeHead(404); res.end(); }
});
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
const browser = await chromium.launch();
const page = await browser.newPage();
const perrs = []; page.on('pageerror', (e) => perrs.push(e.message));
await page.goto(`http://127.0.0.1:${srv.address().port}/__spr.html`);

// Colores del mapa de ids: muy separados (≥128 por canal) para decodificar al más cercano aunque haya redondeo
const IDC = [[255, 0, 0], [0, 255, 0], [0, 0, 255], [255, 255, 0], [255, 0, 255], [0, 255, 255], [255, 255, 255], [255, 128, 0], [128, 0, 255], [0, 255, 128], [255, 0, 128], [128, 255, 0], [0, 128, 255], [128, 128, 255], [255, 128, 128], [128, 255, 128]];

// ───── Dibujo dentro de la página (three.js): una fila de color y una de ids por combinación
async function renderOrgan(organ, rows) {
  return page.evaluate(async ({ organ, M, rows, N, S, IDC, FIT, ZMAX }) => {
    const L = window.__L || (window.__L = await import('/vendor/three3d.js'));
    const r = await fetch('/models3d/web/' + M.file.replace(/\.glb$/, '.json'));
    if (!r.ok) throw new Error('modelo ' + organ + ': HTTP ' + r.status);
    const txt = (await r.text()).replace('"b64":"', '"uri":"da' + 'ta:application/octet-stream;base64,');
    const gltf = await new L.GLTFLoader().parseAsync(txt, '');
    const scene = gltf.scene, known = new Set(Object.keys(M.st)), meshes = new Map();
    scene.traverse((o) => {
      if (!o.isMesh) return;
      let id = null;
      for (let n = o; n; n = n.parent) if (known.has(n.name)) { id = n.name; break; }
      if (!id) { o.visible = false; return; }
      o.userData.base = new L.Color((M.st[id] || [])[1] || '#c9b8a8');
      o.userData.lit = new L.MeshStandardMaterial(); o.userData.idm = new L.MeshStandardMaterial({ color: '#000000', roughness: 1, metalness: 0 });
      (meshes.get(id) || meshes.set(id, []).get(id)).push(o);
    });
    // Las mismas luces que o3engine
    const stage = new L.Scene(), lights = [new L.AmbientLight('#ffffff', 0.8), new L.HemisphereLight('#fffcf3', '#a49b8f', 1.6)];
    for (const [p, i, c] of [[[-4, 6, 6], 2.6, '#fff5e6'], [[5, 1, -4], 1.8, '#e1edff'], [[-3, -3, 0], 0.45, '#ffffff']]) { const d = new L.DirectionalLight(c, i); d.position.set(...p); lights.push(d); }
    stage.add(...lights, scene);
    const cv = document.createElement('canvas');
    const R = new L.WebGLRenderer({ canvas: cv, antialias: false, alpha: true, preserveDrawingBuffer: true });
    R.setPixelRatio(1); R.setSize(S, S, false); R.autoClear = false; R.setClearColor(0x000000, 0);
    const boxOf = (ids) => { const b = new L.Box3(); for (const id of ids) for (const m of meshes.get(id) || []) b.expandByObject(m); return b; };
    const all = new L.Box3().setFromObject(scene), Rr = all.getSize(new L.Vector3()).length() / 2;
    const cam = new L.PerspectiveCamera(34, 1, Rr / 200, Rr * 30);
    const strip = document.createElement('canvas'); strip.width = S * N; strip.height = S;
    const sg = strip.getContext('2d', { willReadFrequently: true });
    const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
    const grey = new L.Color('#8a90a6'), COL = { 1: '#e5484d', 2: '#ff9f1c' }, EM = { 2: '#6a3a00', 1: '#5a0d10', 0: '#000000' };
    const out = [];
    for (const row of rows) {
      const F = row.find, ctx = new Set(row.ctx || []), idOf = {};
      row.ids.forEach((id, j) => { idOf[id] = j; });
      // home() de o3engine: la caja de focus de la escala, o la de la vista por defecto, vista desde su dirección
      const v = M.views.find((x) => x.n === M.def) || M.views[0], box = row.focus ? boxOf(row.focus) : v.ids ? boxOf(v.ids) : all;
      const c = box.getCenter(new L.Vector3()), rad = Math.max(box.getSize(new L.Vector3()).length() / 2, Rr * 0.08);
      const dist = Math.min(Math.max((rad / Math.sin((34 * Math.PI) / 360)) * 1.05, Rr * 0.15), Rr * 6);
      const off = new L.Vector3(...v.d).normalize().multiplyScalar(dist);
      // Capas: 0 silueta (lo no citado), 1 ctx, 2 pintado; null = oculto (st[3] === 0)
      const layer = (id) => (F[id] ? 2 : ctx.has(id) ? 1 : (M.st[id] || [])[3] === 0 ? null : 0);
      for (const [id, ms] of meshes) for (const m of ms) {
        const L2 = layer(id), mat = m.userData.lit;
        mat.transparent = false; mat.opacity = 1; mat.depthWrite = true; mat.roughness = 1; mat.metalness = 0;
        if (L2 === 2) { const f = F[id]; mat.color.copy(f[0] ? new L.Color(COL[f[0]]) : m.userData.base); mat.emissive.set(EM[f[0]] || '#000000'); mat.emissiveIntensity = 1; mat.roughness = 0.6; }
        else if (L2 === 1) { mat.color.copy(m.userData.base).lerp(grey, 0.45).multiplyScalar(0.55); mat.emissive.set('#000000'); }
        else { mat.color.copy(m.userData.base).lerp(grey, 0.6).multiplyScalar(0.3); mat.emissive.set('#0a0d26'); mat.emissiveIntensity = 1; }
        mat.needsUpdate = true;
        if (L2 === 2) { m.userData.idm.emissive.setRGB(...IDC[idOf[id]].map((x) => x / 255)); m.userData.idm.emissive.convertSRGBToLinear(); m.userData.idm.emissiveIntensity = 1; }
      }
      const show = (which, idPass) => { for (const [id, ms] of meshes) { const L2 = layer(id); for (const m of ms) { m.visible = L2 === which; m.material = idPass ? m.userData.idm : m.userData.lit; } } };
      const place = (i) => {
        const a = (i / N) * Math.PI * 2, o = off.clone().applyAxisAngle(new L.Vector3(0, 1, 0), a);
        cam.position.copy(c).add(o); cam.up.set(0, 1, 0);
        if (Math.abs(o.clone().normalize().y) > 0.995) cam.up.set(0, 0, -1);
        cam.lookAt(c); cam.updateProjectionMatrix();
      };
      // Encuadre ajustado: home() mide por la diagonal de la caja y deja mucho aire (el corazón ocupaba la mitad del cuadro).
      // Aquí se mide en píxeles, en toda la vuelta, lo que la vista enfoca (focus o la vista por defecto; si no, todo lo que
      // se dibuja) y la vista se recorta a ese cuadro: el órgano llena el sprite. Nunca aleja, y acerca como mucho ZMAX veces.
      const span = (pred) => {
        for (const [id, ms] of meshes) { const on = layer(id) !== null && pred(id); for (const m of ms) { m.visible = on; m.material = m.userData.lit; } }
        sg.clearRect(0, 0, strip.width, strip.height);
        for (let i = 0; i < N; i++) { place(i); R.clear(); R.render(stage, cam); sg.drawImage(cv, i * S, 0); }
        const d = sg.getImageData(0, 0, strip.width, strip.height).data, W = S * N;
        let hw = 0, y0 = S, y1 = -1;
        for (let y = 0; y < S; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] >= 128) { hw = Math.max(hw, Math.abs((x % S) + 0.5 - S / 2)); if (y < y0) y0 = y; if (y > y1) y1 = y; }
        return y1 < 0 ? null : { hw, y0, y1 };
      };
      cam.clearViewOffset();
      const fo = new Set(row.focus || v.ids || []), sp = (fo.size && span((id) => fo.has(id))) || span(() => true);
      if (sp) {
        const side = Math.max(Math.max(2 * sp.hw, sp.y1 - sp.y0 + 1) / FIT, S / ZMAX);
        if (side < S * 0.97) cam.setViewOffset(S, S, (S - side) / 2, (sp.y0 + sp.y1 + 1) / 2 - side / 2, side, side);
      }
      const res = { color: null, id: null };
      for (const pass of ['color', 'id']) {
        sg.clearRect(0, 0, strip.width, strip.height);
        for (let i = 0; i < N; i++) {
          place(i);
          R.clear();
          if (pass === 'color') {
            // Silueta tenue primero; luego ctx y lo pintado encima (se limpia la profundidad entre capas: nada pintado queda oculto)
            show(0, false); R.render(stage, cam); R.clearDepth();
            show(1, false); R.render(stage, cam); R.clearDepth();
            show(2, false); R.render(stage, cam);
          } else {
            lights.forEach((l) => { l.visible = false; });
            show(2, true); R.render(stage, cam);
            lights.forEach((l) => { l.visible = true; });
          }
          sg.drawImage(cv, i * S, 0);
        }
        res[pass] = b64(new Uint8Array(sg.getImageData(0, 0, strip.width, strip.height).data.buffer));
      }
      out.push(res);
    }
    R.dispose(); R.forceContextLoss();
    scene.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.userData.lit && o.userData.lit.dispose(); o.userData.idm && o.userData.idm.dispose(); } });
    return out;
  }, { organ, M: ORG[organ], rows, N, S, IDC, FIT: 0.94, ZMAX: 1.7 });
}

// ───── PNG (paleta indexada o RGBA), sin dependencias
const CRC = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc32 = (b) => { let c = -1; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
function chunk(type, data) { const len = Buffer.alloc(4), td = Buffer.concat([Buffer.from(type), data]), crc = Buffer.alloc(4); len.writeUInt32BE(data.length); crc.writeUInt32BE(crc32(td)); return Buffer.concat([len, td, crc]); }
function png(w, h, pixels, pal) {
  // pal: [[r,g,b,a], ...] → indexado (pixels = índices); sin pal → RGBA
  const bpp = pal ? 1 : 4, raw = Buffer.alloc((w * bpp + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * bpp + 1)] = 0; pixels.copy ? pixels.copy(raw, y * (w * bpp + 1) + 1, y * w * bpp, (y + 1) * w * bpp) : raw.set(pixels.subarray(y * w * bpp, (y + 1) * w * bpp), y * (w * bpp + 1) + 1); }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = pal ? 3 : 6; ihdr[10] = ihdr[11] = ihdr[12] = 0;
  const parts = [Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr)];
  if (pal) {
    parts.push(chunk('PLTE', Buffer.from(pal.flatMap((p) => p.slice(0, 3)))));
    let last = pal.length; while (last > 0 && pal[last - 1][3] === 255) last--;
    if (last) parts.push(chunk('tRNS', Buffer.from(pal.slice(0, last).map((p) => p[3]))));
  }
  parts.push(chunk('IDAT', deflateSync(raw, { level: 9, memLevel: 9 })), chunk('IEND', Buffer.alloc(0)));
  return Buffer.concat(parts);
}

// ───── Paleta corta (corte de la mediana sobre los colores de las filas de color, ya con alfa duro)
function medianCut(hist, k) {
  // hist: Map(color24 → cuenta)
  let boxes = [[...hist.entries()].map(([c, n]) => [c >> 16, (c >> 8) & 255, c & 255, n])];
  const range = (b, ch) => { let lo = 255, hi = 0; for (const p of b) { lo = Math.min(lo, p[ch]); hi = Math.max(hi, p[ch]); } return hi - lo; };
  while (boxes.length < k) {
    let bi = -1, best = -1, bch = 0;
    boxes.forEach((b, i) => { if (b.length < 2) return; const w = b.reduce((a, p) => a + p[3], 0); for (let ch = 0; ch < 3; ch++) { const s = range(b, ch) * Math.sqrt(w); if (s > best) { best = s; bi = i; bch = ch; } } });
    if (bi < 0 || best <= 0) break;
    const b = boxes[bi].sort((p, q) => p[bch] - q[bch]), tot = b.reduce((a, p) => a + p[3], 0);
    let acc = 0, cut = 1;
    for (let i = 0; i < b.length - 1; i++) { acc += b[i][3]; if (acc >= tot / 2) { cut = i + 1; break; } }
    boxes.splice(bi, 1, b.slice(0, cut), b.slice(cut));
  }
  return boxes.filter((b) => b.length).map((b) => { const w = b.reduce((a, p) => a + p[3], 0); return [0, 1, 2].map((ch) => Math.round(b.reduce((a, p) => a + p[ch] * p[3], 0) / w)); });
}
const near = (pal, r, g, b) => { let bi = 0, bd = 1e9; pal.forEach((p, i) => { const d = (p[0] - r) ** 2 * 2 + (p[1] - g) ** 2 * 3 + (p[2] - b) ** 2; if (d < bd) { bd = d; bi = i; } }); return bi; };

const sheets = [];
let totalBytes = 0, totalRows = 0;
const failed = [];
for (const job of jobs) {
  // Un tema que falla (modelo que no carga, más de 16 estructuras pintadas…) no detiene a los demás
  try {
  const { tid, D, rows } = job;
  let strips;
  if (job.sheetOnly) {
    strips = null;
  } else {
    // Agrupa las filas por órgano para cargar cada modelo una vez
    const byOrgan = {};
    rows.forEach((r, i) => { const o = D.scales[r.sc].organ; (byOrgan[o] = byOrgan[o] || []).push(i); });
    strips = new Array(rows.length);
    for (const [organ, idx] of Object.entries(byOrgan)) {
      const t0 = Date.now();
      const res = await renderOrgan(organ, idx.map((i) => { const r = rows[i], sc = D.scales[r.sc]; return { find: sprFind(D, r.sc, r.stg), ids: r.ids, focus: sc.focus || null, ctx: sc.ctx || null }; }));
      idx.forEach((i, k) => { strips[i] = { color: Buffer.from(res[k].color, 'base64'), id: Buffer.from(res[k].id, 'base64') }; });
      process.stdout.write(`${tid}: ${organ} ${idx.length} fila(s) en ${((Date.now() - t0) / 1000).toFixed(1)} s · `);
    }
    // Alfa duro y paleta corta del tema; el mapa de ids va con sus colores exactos
    const W = N * S, hist = new Map();
    for (const st of strips) { const d = st.color; for (let k = 0; k < d.length; k += 4) if (d[k + 3] >= 128) { const c = ((d[k] & 0xf8) << 16) | ((d[k + 1] & 0xf8) << 8) | (d[k + 2] & 0xf8); hist.set(c, (hist.get(c) || 0) + 1); } }
    const cols = medianCut(hist, K), nid = Math.max(0, ...rows.map((r) => r.ids.length));
    if (nid > IDC.length) throw new Error(`${tid}: ${nid} estructuras pintadas; el mapa de ids admite ${IDC.length}`);
    const pal = [[0, 0, 0, 0], ...IDC.slice(0, nid).map((c) => [...c, 255]), ...cols.map((c) => [...c, 255])], P0 = 1 + nid;
    const cache = new Map(), idx = Buffer.alloc(W * S * 2 * rows.length);
    strips.forEach((st, ri) => {
      const d = st.color, e = st.id, base = ri * 2 * W * S;
      const counts = rows[ri].ids.map(() => new Array(N).fill(0));
      for (let p = 0; p < W * S; p++) {
        const k = p * 4;
        if (d[k + 3] >= 128) { const c = ((d[k] & 0xf8) << 16) | ((d[k + 1] & 0xf8) << 8) | (d[k + 2] & 0xf8); let q = cache.get(c); if (q == null) { q = P0 + near(cols, d[k] | 4, d[k + 1] | 4, d[k + 2] | 4); cache.set(c, q); } idx[base + p] = q; }
        if (e[k + 3] >= 128 && e[k] + e[k + 1] + e[k + 2] > 60) {
          let bj = 0, bd = 1e9;
          for (let j = 0; j < rows[ri].ids.length; j++) { const c = IDC[j], dd = (c[0] - e[k]) ** 2 + (c[1] - e[k + 1]) ** 2 + (c[2] - e[k + 2]) ** 2; if (dd < bd) { bd = dd; bj = j; } }
          idx[base + W * S + p] = 1 + bj; counts[bj][Math.floor((p % W) / S)]++;
        }
      }
      rows[ri].px = counts.map((c) => Math.max(...c));
    });
    const buf = png(W, S * 2 * rows.length, idx, pal);
    // El nombre lleva el hash del contenido: un sprite regenerado tiene otra dirección y el teléfono nunca usa una copia vieja en caché
    const file = `${tid}.${createHash('sha256').update(buf).digest('hex').slice(0, 8)}.png`;
    for (const f of readdirSync(OUT)) if (f !== file && (f === tid + '.png' || (f.startsWith(tid + '.') && /^\.[0-9a-f]{8}\.png$/.test(f.slice(tid.length))))) unlinkSync(join(OUT, f));
    writeFileSync(join(OUT, file), buf);
    writeFileSync(join(OUT, tid + '.json'), JSON.stringify({ s: S, n: N, file, rows: rows.map(({ sc, stg, key, ids, px }) => ({ sc, stg, key, ids, px })) }) + '\n');
    totalBytes += buf.length; totalRows += rows.length;
    console.log(`${file} ${(buf.length / 1024).toFixed(1)} KB · ${rows.length} combinación(es) · ${(buf.length / 1024 / rows.length).toFixed(1)} KB c/u · ${pal.length} colores`);
    const hidden = rows.flatMap((r) => r.ids.filter((id, j) => !r.px[j]).map((id) => `${id} (escala ${r.sc}, etapa ${r.stg})`));
    if (hidden.length) console.warn(`  aviso ${tid}: no se ve en ningún cuadro: ${hidden.join(', ')}`);
    job.img = { W, H: S * 2 * rows.length, idx, pal };
  }
  if (SHEET) sheets.push(job);
  } catch (e) { failed.push(job.tid); console.error(`\nERROR ${job.tid}: ${e && e.message} (sus sprites no cambiaron)`); }
}
await browser.close(); srv.close();
if (perrs.length) console.warn('errores de la página:', [...new Set(perrs)].join(' | '));
if (failed.length) { console.error(`Fallaron: ${failed.join(', ')}`); process.exitCode = 1; }
if (totalRows) console.log(`Total: ${(totalBytes / 1024).toFixed(0)} KB en ${totalRows} combinaciones · promedio ${(totalBytes / 1024 / totalRows).toFixed(1)} KB por combinación`);

// ───── Hojas de contacto: 6 cuadros de cada fila (color e ids) a 3× sobre el fondo de la app
if (SHEET) {
  const { inflateSync } = await import('node:zlib');
  mkdirSync(SHEET, { recursive: true });
  for (const job of sheets) {
    let img = job.img;
    if (!img) { let file = job.tid + '.png'; try { file = JSON.parse(readFileSync(join(OUT, job.tid + '.json'), 'utf8')).file || file; } catch (e) { /* sin manifiesto */ } img = readIndexed(join(OUT, file)); }
    const Z = 3, cols = 6, nrow = img.H / S, Wd = cols * S * Z + (cols + 1) * 4, Hd = nrow * (S * Z + 4) + 4, out = Buffer.alloc(Wd * Hd * 4);
    for (let p = 0; p < Wd * Hd; p++) { out[p * 4] = 0x0b; out[p * 4 + 1] = 0x0e; out[p * 4 + 2] = 0x2a; out[p * 4 + 3] = 255; }
    const W = img.W;
    for (let r = 0; r < nrow; r++) for (let c = 0; c < cols; c++) {
      const f = Math.floor((c * N) / cols), ox = 4 + c * (S * Z + 4), oy = 4 + r * (S * Z + 4);
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const q = img.idx[(r * S + y) * W + f * S + x], p = img.pal[q];
        if (!p[3]) continue;
        for (let dy = 0; dy < Z; dy++) for (let dx = 0; dx < Z; dx++) { const o = ((oy + y * Z + dy) * Wd + ox + x * Z + dx) * 4; out[o] = p[0]; out[o + 1] = p[1]; out[o + 2] = p[2]; }
      }
    }
    writeFileSync(join(SHEET, job.tid + '.png'), png(Wd, Hd, out, null));
  }
  console.log(`Hojas de contacto en ${SHEET}`);
  // Lee una PNG indexada escrita por esta herramienta (filtro 0)
  function readIndexed(f) {
    const b = readFileSync(f); let o = 8, W = 0, H = 0, pal = [], trns = [], dat = [];
    while (o < b.length) { const len = b.readUInt32BE(o), type = b.toString('latin1', o + 4, o + 8), d = b.subarray(o + 8, o + 8 + len); o += 12 + len;
      if (type === 'IHDR') { W = d.readUInt32BE(0); H = d.readUInt32BE(4); } else if (type === 'PLTE') for (let i = 0; i < d.length; i += 3) pal.push([d[i], d[i + 1], d[i + 2], 255]); else if (type === 'tRNS') trns = [...d]; else if (type === 'IDAT') dat.push(d); }
    trns.forEach((a, i) => { pal[i][3] = a; });
    const raw = inflateSync(Buffer.concat(dat)), idx = Buffer.alloc(W * H);
    for (let y = 0; y < H; y++) raw.copy(idx, y * W, y * (W + 1) + 1, (y + 1) * (W + 1));
    return { W, H, idx, pal };
  }
}
