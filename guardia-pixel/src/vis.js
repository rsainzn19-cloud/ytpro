// ═══════════ Visuales didácticos escritos solo con datos: mecanismo animado (mech) y escala con umbrales (range)
// Una sola implementación para tres superficies: escenas del video (el "beat" es la frase que se narra), la vista
// "predice" (después de responder) y los pasos de "Desde cero" (el beat avanza con un botón, sin voz).
// El build (build.mjs) evalúa este archivo para validar los datos: aquí no se toca nada del DOM al cargar.

// Paleta de los íconos (una letra por color; '.' = transparente)
const VIS_PAL = {
  k: '#1A1F45', w: '#F4F4FF', s: '#C9C2A8', d: '#6E7396', r: '#FF5C70', R: '#B32638', p: '#E79AB3', P: '#B93A4E',
  o: '#FF9B3D', y: '#F2C14E', Y: '#B9832A', g: '#4BE38F', G: '#1E6B45', c: '#62E3FF', b: '#4DB8FF', B: '#2D5BB8',
  v: '#B48CFF', V: '#6B4CB8', l: '#A65A34', L: '#6E3218', u: '#E8D25A', t: '#F3B6BE'
};
// Íconos de 12×12. Un arreglo = 12 filas completas; { m: [...] } = 12 medias filas de 6 que se reflejan (simétricos).
const VIS_ICON_DEF = {
  // Órganos
  heart: ['............', '..RR....RR..', '.RrrR..RrrR.', 'RrwrrRRrrrrR', 'RrwrrrrrrrrR', 'RrrrrrrrrrrR', '.RrrrrrrrrR.', '..RrrrrrrR..', '...RrrrrR...', '....RrrR....', '.....RR.....', '............'],
  lung: { m: ['.....s', '.....s', '..PPss', '.Pppps', 'Ppppp.', 'Ppwpp.', 'Ppppp.', 'Ppppp.', 'Ppppp.', '.Pppp.', '..PPP.', '......'] },
  kidney: ['............', '...RRRRR....', '..RPPPPPR...', '.RPpPPPPPR..', '.RPPPPPPR...', '.RPPPPR.....', '.RPPPPR..u..', '.RPPPPPPR.u.', '.RPPPPPPPR.u', '..RPPPPPR...', '...RRRRR....', '............'],
  liver: ['............', '..LLLLLLLLL.', '.LlllllllllL', 'LllwlllllllL', 'LlllllllllL.', 'LllllllllL..', '.LlllllllL..', '..LllllLL...', '...LlllL....', '....LLL.....', '............', '............'],
  pancreas: ['............', '............', '............', '........YYY.', '..YYYYYYuuuY', '.YuuuuuuuuY.', 'YuuwuuuuuY..', 'YuuuuuuuY...', '.YYuuYYY....', '...YY.......', '............', '............'],
  stomach: ['..ss........', '..ss........', '..sRRRR.....', '..RppppRR...', '.RppwpppPR..', '.RpppppppR..', '.RppppppppR.', '..RpppppppR.', '...RRpppppR.', '.....RRppR..', '.......RRss.', '..........s.'],
  gut: ['............', '.PPPPPPPPPP.', '.P........P.', '.P.tttttt.P.', '.P......t.P.', '.P.tttttt.P.', '.P.t......P.', '.P.tttttt.P.', '.P........P.', '.P..PPPPPPP.', '.P..........', '............'],
  brain: ['............', '...pppppp...', '..ppPpppPpp.', '.pPpppPpppp.', '.pppPppppPp.', 'pPppppPpppPp', 'pppPpppppPpp', '.pppppPpppp.', '..pPppppPpp.', '...pppp..pp.', '......PP....', '......PP....'],
  thyroid: { m: ['......', 'PP...s', 'PpP..s', 'PppP.s', 'PpppPs', 'PpwppP', 'PppppP', 'PpppPs', 'PppP.s', '.PP..s', '.....s', '......'] },
  adrenal: ['....yyy.....', '...yYYYy....', '..yYyyyYy...', '.yYYYYYYYy..', '..RRRRRR....', '.RPPppPPR...', '.RPpppPR....', '.RPppR......', '.RPpppPR....', '.RPPppPPR...', '..RRRRRR....', '............'],
  pituitary: { m: ['pppppp', 'pPpppp', '......', '.....P', '.....P', '....PP', '..vvvv', '.vvvwv', '.vvvvv', '..vvvv', '...VVV', '......'] },
  bone: { m: ['......', '......', '.ss...', 'swws..', 'swwwss', '.swwww', '.swwww', 'swwwss', 'swws..', '.ss...', '......', '......'] },
  joint: { m: ['....sw', '....sw', '....sw', '...sww', '..swww', '..cccc', '......', '..cccc', '..swww', '...sww', '....sw', '....sw'] },
  vessel: ['............', '............', 'PPPPPPPPPPPP', 'pppppppppppp', 'kkrrkkkkrrkk', 'krrrrkkrrrrk', 'kkrrkkkkrrkk', 'pppppppppppp', 'PPPPPPPPPPPP', '............', '............', '............'],
  marrow: { m: ['......', '...sss', '..swww', '.swwRR', '.swRrr', 'swRrvr', 'swRrrr', '.swRrv', '.swwRR', '..swww', '...sss', '......'] },
  lymph: ['............', '..g......g..', '...g....g...', '...GGGGGG...', '..GggggggG..', '.GggwgggggG.', '.GgggGGgggG.', '.GggggggggG.', '..GggggggG..', '...GGGGGG...', '.....gg.....', '.....gg.....'],
  spleen: ['............', '...VVVVV....', '..VvvvvvVV..', '.VvwvvvvvvV.', '.VvvvVVVVV..', '.VvvV.......', '.VvvV.......', '.VvvvVVVVV..', '.VvvvvvvvvV.', '..VvvvvvVV..', '...VVVVV....', '............'],
  // Actores
  bacteria: ['............', '............', 'g..GGGGGG...', '.gGggggggG..', '..GgwggGggG.', 'g.GggGgggggG', '.gGgggggGggG', '..GggGggggG.', 'g..GGGGGGG..', '............', '............', '............'],
  virus: { m: ['......', '.o...o', '..o.RR', '...Rrr', '..Rrwr', 'ooRrrr', '..Rrrr', '...Rrr', '..o.RR', '.o...o', '......', '......'] },
  fungus: ['............', '..uuu.......', '.uwwuu......', '.uwwwu......', '..uuuuuu....', '.....uwwu...', '....uwwwwu..', '....uwwwwuu.', '.....uuuuwwu', '.........uuu', '............', '............'],
  antibody: { m: ['y.....', 'cc....', '.cc...', '..cc..', '...ccc', '....cc', '.....c', '.....c', '.....c', '.....c', '.....c', '......'] },
  immune: { m: ['......', '...sss', '..swww', '.swwVV', '.swVvv', 'swwVvv', 'swwVvv', '.swVvv', '.swwVV', '..swww', '...sss', '......'] },
  platelet: ['............', '..vvv.......', '.vwvvv......', '.vvvvv..vv..', '..vvv..vwvv.', '.......vvvv.', '...vv...vv..', '..vwvv......', '..vvvv......', '...vv.......', '............', '............'],
  rbc: { m: ['......', '......', '...RRR', '..Rrrr', '.RrrRR', '.RrRpp', '.RrRpp', '.RrrRR', '..Rrrr', '...RRR', '......', '......'] },
  clot: ['............', '...RRRRR....', '..RrRrrRRR..', '.RrpRrRrrrR.', 'RRrrpRrpRrrR', 'RrRrrpRprRrR', 'RrrRrrpRrrR.', '.RrrpRrRpRR.', '..RRrrRrrR..', '....RRRRR...', '............', '............'],
  glucose: { m: ['......', '....yy', '..yyYY', '.yYYYY', '.yYYYY', '.yYYYw', '.yYYYY', '.yYYYY', '.yYYYY', '..yyYY', '....yy', '......'] },
  insulin: ['............', '............', '.bbbb.......', 'bccccb......', 'bc..cbbbbbbb', 'bc..cccccccc', 'bccccbbbbbbb', '.bbbb...c.cc', '........c.cc', '............', '............', '............'],
  hormone: ['............', '.....o......', '....ooo.....', '...ooyoo....', '..ooyyyoo...', '..oyywyyo...', '..oyyyyyo...', '...oyyyo....', '....ooo.....', '............', '............', '............'],
  receptor: ['............', '............', '..cc....cc..', '..cc....cc..', '..ccc..ccc..', '...cccccc...', '.....cc.....', 'pppppccppppp', 'PPPPPccPPPPP', 'pppppccppppp', '.....cc.....', '............'],
  enzyme: ['............', '...GGGGG....', '..GgggggG...', '.GgwgggG....', '.GgggGG.....', '.GggG....yy.', '.GgggGG..yy.', '.GggggggG...', '..GgggggGG..', '...GGGGG....', '............', '............'],
  acid: ['............', '............', 'rr..rr......', 'rr..rr...rr.', 'rr..rr...rr.', 'rrrrrr.rrrrr', 'rrrrrr.rrrrr', 'rr..rr...rr.', 'rr..rr...rr.', 'rr..rr......', '............', '............'],
  toxin: { m: ['......', '...www', '..wwww', '.wwwww', '.wkkww', '.wkkww', '..wwwk', '..wwww', '...w.w', '...www', '......', '......'] },
  crystal: { m: ['......', '...ccc', '..cwcc', '.cwccc', 'cccccc', '.bcccc', '..bccc', '...bcc', '....bc', '.....b', '......', '......'] },
  stone: ['............', '............', '....dddd....', '..ddsssdd...', '.dsswsssssd.', '.dssssdsssd.', 'dsssssssssd.', 'dssdssssdsd.', '.dssssssssd.', '..dddssddd..', '.....dd.....', '............'],
  plaque: ['............', 'PPPPPPPPPPPP', 'pppppppppppp', 'kkyyyyyyyykk', 'kkkyYyyYykkk', 'krrkyyyykrrk', 'kkkkkkkkkkkk', 'krrkkkkkkrrk', 'pppppppppppp', 'PPPPPPPPPPPP', '............', '............'],
  fluid: ['............', '.....b......', '.....b......', '....bcb.....', '...bcccb....', '..bcwcccb...', '..bcwcccb...', '..bcccccb...', '...bcccb....', '....bbb.....', '............', '............'],
  o2: ['............', '............', '.cccc.......', 'cc..cc......', 'cc..cc......', 'cc..cc......', 'cc..cc.ccc..', 'cc..cc...c..', '.cccc..ccc..', '.......c....', '.......ccc..', '............'],
  co2: ['............', '............', '............', 'sss.sss.....', 's...s.s.....', 's...s.s.sss.', 's...s.s...s.', 'sss.sss.sss.', '........s...', '........sss.', '............', '............'],
  na: ['............', '............', '............', 'b...b.......', 'bb..b..bb...', 'b.b.b....b..', 'b.b.b..bbb..', 'b..bb.b..b..', 'b...b..bbb..', '............', '............', '............'],
  k: ['............', '............', '............', 'v...v.......', 'v..v.....v..', 'v.v.....vvv.', 'vv.......v..', 'v.v.........', 'v..v........', 'v...v.......', '............', '............'],
  ca: ['............', '............', '............', '.www........', 'w......ww...', 'w........w..', 'w......www..', 'w.....w..w..', '.www...www..', '............', '............', '............'],
  // Acciones
  pill: ['............', '............', '............', '...rrrwww...', '..rrrrwwww..', '.rrwrrwwwws.', '.rrrrrwwwws.', '..rrrrwwws..', '...rrrsss...', '............', '............', '............'],
  syringe: ['............', '............', '............', 's..wwwwww...', 's..wccccw...', 'ssswccccwsss', 's..wccccw...', 's..wwwwww...', '............', '............', '............', '............'],
  scalpel: ['............', '............', '............', '............', '........ww..', 'ddddddswwww.', 'ddddddswwwww', '............', '............', '............', '............', '............'],
  catheter: ['............', 'yy..........', 'yyw.........', '..ww........', '...ww.......', '....ww......', '.....ww.....', '......www...', '........cc..', '.......cccc.', '........cc..', '............'],
  ventilator: ['............', 'ssssssssss..', 'skkkkkkkks.c', 'skkgkkkgks.c', 'sggkgggkgsc.', 'skkkkkkkks.c', 'ssssssssss.c', '....ss....c.', '..ssssss..c.', '............', '............', '............'],
  dialysis: ['rrrrrr......', '.....r......', '...ssssss...', '...swcwcs...', '...scwcws...', '...swcwcs...', '...scwcws...', '...swcwcs...', '...ssssss...', '......b.....', '......bbbbbb', '............'],
  // Extras útiles
  alveolus: ['.....ss.....', '.....ss.....', '..pp.ss.pp..', '.pkkpsspkkp.', '.pkkp..pkkp.', '..pp....pp..', '.....pp.....', '....pkkp....', '....pkkp....', '.....pp.....', '............', '............'],
  airway: { m: ['......', '...ppp', '..pppp', '.ppPPP', '.ppPkk', 'ppPkkk', 'ppPkkk', '.ppPkk', '.ppPPP', '..pppp', '...ppp', '......'] },
  dna: ['............', '...c....b...', '....c..b....', '.....cb.....', '.....bc.....', '...bwwwwc...', '...bwwwwc...', '.....cb.....', '.....bc.....', '....c..b....', '...c....b...', '............'],
  cell: { m: ['......', '...ppp', '..pttt', '.ptttt', '.pttVV', 'pttVvv', 'pttVvv', '.pttVV', '.ptttt', '..pttt', '...ppp', '......'] },
  fat: ['............', '..YYY..YYY..', '.YywyYYywyY.', '.YyyyYYyyyY.', '.YyyyYYyyyY.', '..YYY..YYY..', '..YYY..YYY..', '.YywyYYywyY.', '.YyyyYYyyyY.', '.YyyyYYyyyY.', '..YYY..YYY..', '............'],
  smoke: ['..d.........', '.d..........', '..d.........', '.d..........', '..d.........', '............', 'Rwwwwwwwoooo', 'rwwwwwwwoooo', '............', '............', '............', '............'],
  muscle: ['............', '....PPPP....', '..PpPpPpPp..', '.PpPpPpPpPp.', '.PpPpPpPpPp.', 'PpPpPpPpPpPp', 'PpPpPpPpPpPp', '.PpPpPpPpPp.', '.PpPpPpPpPp.', '..PpPpPpPp..', '....PPPP....', '............'],
  gauge: ['............', '............', '....yyyy....', '..ggyyyyrr..', '.gg......rr.', '.g......w.r.', 'gg.....w..rr', 'g.....w....r', 'g....ww....r', '....ssss....', '............', '............']
};
const VIS_ICONS = {};
for (const [id, d] of Object.entries(VIS_ICON_DEF)) VIS_ICONS[id] = Array.isArray(d) ? d : d.m.map((r) => r + [...r].reverse().join(''));
const VIS_ICON_IDS = Object.keys(VIS_ICONS);
const VIS_TONES = { ok: '#4BE38F', warn: '#FFB547', bad: '#FF5C70', info: '#62E3FF' };
const VIS_ST = ['up', 'down', 'bad', 'ok'];

// Frases de una narración: el mismo corte que sentences() del reproductor (app.js). Si se cambia uno, se cambian los dos.
function splitSay(s) {
  const t = String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(), out = [];
  let st = 0;
  for (let i = 0; i < t.length; i++) if ('.!?…'.includes(t[i]) && (i === t.length - 1 || (t[i + 1] === ' ' && /[¿¡A-ZÁÉÍÓÚÑ"“]/.test(t[i + 2] || '')))) { out.push(t.slice(st, i + 1).trim()); st = i + 1; }
  if (st < t.length) out.push(t.slice(st).trim());
  return out.filter(Boolean).flatMap((p) => {
    const parts = [];
    while (p.length > 230) { const cut = Math.max(p.lastIndexOf(';', 210), p.lastIndexOf(':', 210), p.lastIndexOf(',', 210)); if (cut < 60) break; parts.push(p.slice(0, cut + 1)); p = p.slice(cut + 1).trim(); }
    return [...parts, p];
  });
}

// ───── Mecanismo: nodos (ícono + etiqueta + estado), enlaces flow/brake, beats y bloqueos
const visList = (b) => (Array.isArray(b) ? b : [b]);
const mechBlocks = (v) => (v.block ? (Array.isArray(v.block) ? v.block : [v.block]) : []);
// Número de pasos que se pueden mostrar: un beat por grupo de nodos y uno por cada bloqueo
const visBeats = (v) => (v.k === 'mech' ? v.beats.length + mechBlocks(v).length : v.k === 'range' ? v.stops.length : v.k === 'organ' ? organIds(v).length + 1 : 1);
// Beat que corresponde a la frase n de la narración. Sin at, el beat k empieza en la frase k (como siempre); con
// at: [i0, i1, …] (uno por beat, at[0] = 0, creciente), el beat k empieza en la frase at[k] y dura hasta la siguiente.
function visBeatAt(v, n) {
  if (!v || !Array.isArray(v.at) || !v.at.length) return n;
  let b = 0;
  for (let k = 1; k < v.at.length; k++) if (n >= v.at[k]) b = k;
  return b;
}
const MECH_X = { 1: [80], 2: [45, 115], 3: [27, 80, 133] }, MECH_Y = { 1: [64], 2: [40, 94], 3: [24, 65, 106] };
const MECH_H = 15; // medio lado de la caja de un nodo (30×30 en un lienzo de 160; 26×26 si hay 3 filas)
const MECH_LAY = new WeakMap();
function mechLayout(v) {
  if (MECH_LAY.has(v)) return MECH_LAY.get(v);
  const ids = v.nodes.map((n) => n.id), fb = {};
  (v.beats || []).forEach((b, i) => visList(b).forEach((id) => { if (fb[id] == null) fb[id] = i; }));
  const order = ids.slice().sort((a, b) => (fb[a] ?? 99) - (fb[b] ?? 99) || ids.indexOf(a) - ids.indexOf(b));
  const L = (v.links || []).map((l) => ({ a: l[0], b: l[1], brake: l[2] === 'brake' }));
  // Capa = 1 + la capa más alta de quien lo causa (en el orden en que se narra; un enlace hacia atrás no cuenta)
  const layer = {};
  for (const id of order) layer[id] = Math.max(0, ...L.filter((l) => l.b === id && layer[l.a] != null).map((l) => layer[l.a] + 1));
  const nl = Math.max(...order.map((id) => layer[id])) + 1, per = Array.from({ length: nl }, (_, k) => order.filter((id) => layer[id] === k));
  const pos = {}, n = order.length;
  let how;
  if (v.nodes.every((x) => Array.isArray(x.at))) {
    const rows = Math.max(...v.nodes.map((x) => x.at[1])) + 1;
    v.nodes.forEach((x) => { pos[x.id] = [MECH_X[3][x.at[0]], MECH_Y[rows][x.at[1]]]; });
    how = 'at';
  } else if (nl <= 3 && per.every((p) => p.length <= 3) && per.some((p) => p.length > 1)) {
    per.forEach((p, r) => p.forEach((id, c) => { pos[id] = [MECH_X[p.length][c], MECH_Y[nl][r]]; }));
    how = 'capas';
  } else {
    // Cadena (o lo que no cabe en capas): serpiente de izquierda a derecha y de regreso
    const cols = n === 4 ? 2 : Math.min(3, n), rows = Math.ceil(n / cols);
    order.forEach((id, k) => { const r = Math.floor(k / cols), c0 = k % cols, c = r % 2 ? cols - 1 - c0 : c0; pos[id] = [MECH_X[cols][c], MECH_Y[rows][r]]; });
    how = 'serpiente';
  }
  const nrows = new Set(Object.values(pos).map((q) => q[1])).size;
  const lay = { pos, how, L, h: nrows >= 3 ? 13 : MECH_H };
  L.forEach((l) => { l.pts = mechPath(lay, l); });
  MECH_LAY.set(v, lay);
  return lay;
}
// Recorte de un segmento al borde de la caja del nodo
function mechClip(x0, y0, x1, y1, h) {
  const dx = x1 - x0, dy = y1 - y0, s = Math.min(dx ? h / Math.abs(dx) : 1e9, dy ? h / Math.abs(dy) : 1e9);
  return [x0 + dx * s, y0 + dy * s];
}
const mechHit = (lay, x, y, skip) => Object.entries(lay.pos).some(([id, [px, py]]) => !skip.includes(id) && Math.abs(x - px) <= lay.h + 1 && Math.abs(y - py) <= lay.h + 1);
// Puntos del enlace: recto si no atraviesa otro nodo; si lo atraviesa, una curva que lo rodea
function mechPath(lay, l) {
  const [ax, ay] = lay.pos[l.a], [bx, by] = lay.pos[l.b], N = 24;
  const straight = (k) => [ax + ((bx - ax) * k) / N, ay + ((by - ay) * k) / N];
  let crosses = false;
  for (let k = 1; k < N; k++) { const [x, y] = straight(k); if (mechHit(lay, x, y, [l.a, l.b])) crosses = true; }
  let f = straight;
  if (crosses) {
    const mx = (ax + bx) / 2, my = (ay + by) / 2, len = Math.hypot(bx - ax, by - ay) || 1, off = 30;
    let nx = -(by - ay) / len, ny = (bx - ax) / len;
    if (my + ny * off > 128 || my + ny * off < 8 || mx + nx * off < 4 || mx + nx * off > 156) { nx = -nx; ny = -ny; }
    const cx = mx + nx * off * 2, cy = my + ny * off * 2;
    f = (k) => { const u = k / N; return [(1 - u) * (1 - u) * ax + 2 * (1 - u) * u * cx + u * u * bx, (1 - u) * (1 - u) * ay + 2 * (1 - u) * u * cy + u * u * by]; };
  }
  const pts = [];
  for (let k = 0; k <= N; k++) { const [x, y] = f(k); if (Math.abs(x - ax) <= lay.h + 1 && Math.abs(y - ay) <= lay.h + 1) continue; if (Math.abs(x - bx) <= lay.h + 2 && Math.abs(y - by) <= lay.h + 2) continue; pts.push([x, y]); }
  if (!pts.length) { pts.push(mechClip(ax, ay, bx, by, lay.h + 1), mechClip(bx, by, ax, ay, lay.h + 2)); }
  else {
    // Extremos exactos en el borde de cada caja
    const [fx, fy] = pts[0], [lx, ly] = pts[pts.length - 1];
    pts.unshift(mechClip(ax, ay, fx, fy, lay.h + 1)); pts.push(mechClip(bx, by, lx, ly, lay.h + 2));
  }
  let bad = false;
  for (let k = 1; k < pts.length; k++) for (let j = 0; j <= 4; j++) { const x = lerp(pts[k - 1][0], pts[k][0], j / 4), y = lerp(pts[k - 1][1], pts[k][1], j / 4); if (mechHit(lay, x, y, [l.a, l.b])) bad = true; }
  pts.crosses = bad;
  return pts;
}
// Estado de un beat: qué está encendido, qué es nuevo, qué se bloqueó y qué quedó apagado aguas abajo
function mechState(v, beat) {
  const nb = v.beats.length, B = mechBlocks(v), lit = new Set(), cur = new Set();
  v.beats.slice(0, Math.min(beat + 1, nb)).forEach((b, i) => visList(b).forEach((id) => { lit.add(id); if (i === beat) cur.add(id); }));
  const nbk = clamp(beat - nb + 1, 0, B.length), blocks = B.slice(0, nbk), dim = new Set(), lay = mechLayout(v);
  const down = (from) => { const st = [from]; while (st.length) { const x = st.pop(); for (const l of lay.L) if (l.a === x && !l.brake && !dim.has(l.b)) { dim.add(l.b); st.push(l.b); } } };
  for (const bk of blocks) { if (bk.at.includes('>')) { const b = bk.at.split('>')[1]; dim.add(b); down(b); } else down(bk.at); }
  const blk = new Set(blocks.filter((b) => !b.at.includes('>')).map((b) => b.at));
  for (const id of blk) dim.delete(id);
  return { lit, cur, blocks, blk, curBlock: beat >= nb && beat < nb + B.length ? B[beat - nb] : null, dim };
}
function visIcon(g, id, x, y, s = 2) {
  const rows = VIS_ICONS[id];
  if (!rows) {
    // Ícono desconocido: caja con trama (la etiqueta dice qué es)
    g.r(x, y, 12 * s, 12 * s, '#2A3170');
    for (let k = 0; k < 12 * s; k += 4) { g.r(x + k, y + k, 2, 2, '#4150A8'); g.r(x + 12 * s - k - 2, y + k, 2, 2, '#4150A8'); }
    return;
  }
  rows.forEach((row, j) => { for (let i = 0; i < 12; i++) { const c = VIS_PAL[row[i]]; if (c) g.r(x + i * s, y + j * s, s, s, c); } });
}
const VIS_URL = {};
function visIconURL(id, s = 3) {
  const k = id + ':' + s;
  if (VIS_URL[k]) return VIS_URL[k];
  try { const cv = document.createElement('canvas'); cv.width = cv.height = 12 * s; visIcon(Pix(cv.getContext('2d')), id, 0, 0, s); VIS_URL[k] = cv.toDataURL(); } catch (e) { VIS_URL[k] = ''; }
  return VIS_URL[k];
}
const MECH_BADGE = {
  up: [ARROW_UP, '#FFB547'], down: [ARROW_DN, '#62E3FF'],
  bad: [['..X..', '..X..', '..X..', '.....', '..X..'], '#FF5C70'], ok: [['.....', '....X', '...X.', 'X.X..', '.X...'], '#4BE38F']
};
const MECH_T = new WeakMap();
// Dibuja el mecanismo en un lienzo de 160×160 (la franja de abajo, desde y=131, es del título)
function mechDraw(g, v, beat, t) {
  const lay = mechLayout(v), S = mechState(v, beat), H = lay.h, bw = H > 13 ? 2 : 1;
  let tm = MECH_T.get(v);
  if (!tm || tm.b !== beat || t < tm.bt) { tm = { b: beat, bt: t }; MECH_T.set(v, tm); }
  const bt = t - tm.bt, still = typeof reduce !== 'undefined' && reduce;
  g.clear(COL.bg);
  for (let y = 4; y < 131; y += 8) for (let x = 4; x < 160; x += 8) g.p(x, y, '#161C4A');
  // Enlaces: punteados si aún no se encienden; encendidos con partículas que viajan en la dirección del efecto
  for (const l of lay.L) {
    const pts = l.pts, on = S.lit.has(l.a) && S.lit.has(l.b), off = S.dim.has(l.a) || S.dim.has(l.b) || S.blk.has(l.a) || S.blocks.some((b) => b.at === l.a + '>' + l.b);
    const isNew = on && S.cur.has(l.b), base = !on ? '#2D3680' : off ? '#3A3F5E' : l.brake ? '#B32638' : isNew ? '#F2C14E' : '#4150A8';
    let acc = 0;
    for (let k = 1; k < pts.length; k++) {
      const [x0, y0] = pts[k - 1], [x1, y1] = pts[k], len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(len));
      for (let j = 0; j <= n; j++) {
        const x = lerp(x0, x1, j / n), y = lerp(y0, y1, j / n), d = acc + (len * j) / n;
        if (!on) { if (Math.floor(d) % 4 < 2) g.r(x, y, 1, 1, base); } else if (l.brake && Math.floor(d) % 5 === 4) continue; else g.r(x - 0.5, y - 0.5, 2, 2, base);
      }
      acc += len;
    }
    // Punta: flecha (flow) o barra en T (brake)
    const [ex, ey] = pts[pts.length - 1], [px, py] = pts[Math.max(0, pts.length - 2)], dl = Math.hypot(ex - px, ey - py) || 1, ux = (ex - px) / dl, uy = (ey - py) / dl;
    const tip = !on ? '#3A448F' : base;
    if (l.brake) { for (let k = -5; k <= 5; k++) g.r(ex - uy * k - 1, ey + ux * k - 1, 3, 3, tip); }
    else for (let k = 0; k <= 5; k++) g.line(ex - ux * k - uy * k * 0.75, ey - uy * k + ux * k * 0.75, ex - ux * k + uy * k * 0.75, ey - uy * k - ux * k * 0.75, tip);
    if (on && !off) {
      // Partículas a lo largo del camino (3 en los enlaces nuevos, 2 en los anteriores)
      const tot = acc, np = isNew ? 3 : 2, sp = isNew ? 0.7 : 0.3, col = l.brake ? '#FF5C70' : isNew ? '#FFE7A6' : '#62E3FF';
      for (let q = 0; q < np; q++) {
        const f = still ? (q + 0.5) / np : (((t * sp + q / np) % 1) + 1) % 1, want = f * tot;
        let a2 = 0;
        for (let k = 1; k < pts.length; k++) {
          const [x0, y0] = pts[k - 1], [x1, y1] = pts[k], len = Math.hypot(x1 - x0, y1 - y0);
          if (a2 + len >= want) { const u = len ? (want - a2) / len : 0; g.r(lerp(x0, x1, u) - 1.5, lerp(y0, y1, u) - 1.5, 4, 4, col); break; }
          a2 += len;
        }
      }
    }
  }
  // Nodos
  for (const nd of v.nodes) {
    const [x, y] = lay.pos[nd.id], on = S.lit.has(nd.id), cur = S.cur.has(nd.id), dimd = S.dim.has(nd.id);
    const bob = cur && !still && bt < 0.45 ? -Math.round(Math.sin((bt / 0.45) * Math.PI) * 3) : 0, yy = y + bob;
    if (cur && !still) { const rr = H + 2 + Math.round(tri(t * 4, 2)); g.r(x - rr, yy - rr, rr * 2, 1, '#B9832A'); g.r(x - rr, yy + rr, rr * 2 + 1, 1, '#B9832A'); g.r(x - rr, yy - rr, 1, rr * 2, '#B9832A'); g.r(x + rr, yy - rr, 1, rr * 2, '#B9832A'); }
    const border = !on ? '#2D3680' : dimd ? '#4A4F70' : cur ? '#F2C14E' : nd.st === 'bad' ? '#FF5C70' : '#8FA2FF';
    g.r(x - H, yy - H, H * 2, H * 2, border); g.r(x - H + bw, yy - H + bw, H * 2 - 2 * bw, H * 2 - 2 * bw, on && !dimd ? '#1B2253' : '#10153A');
    visIcon(g, nd.ic, x - 12, yy - 12, 2);
    if (!on || dimd) g.r(x - H + bw, yy - H + bw, H * 2 - 2 * bw, H * 2 - 2 * bw, dimd ? 'rgba(16,21,58,.72)' : 'rgba(16,21,58,.62)');
    if (on && !dimd && nd.st && MECH_BADGE[nd.st]) {
      const [spr, c] = MECH_BADGE[nd.st];
      if (!(cur && !still && !blink(t, 3))) { g.r(x + H, yy - H - 1, 12, 12, '#0B0E2A'); for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) if (spr[j][i] === 'X') g.r(x + H + 1 + i * 2, yy - H + j * 2, 2, 2, c); }
    }
  }
  // Bloqueos: cruz roja sobre el nodo (o a mitad del enlace) y el ícono de lo que bloquea
  S.blocks.forEach((bk) => {
    let x, y;
    if (bk.at.includes('>')) { const [a, b] = bk.at.split('>'), l = lay.L.find((q) => q.a === a && q.b === b); const m = l.pts[Math.floor(l.pts.length / 2)]; [x, y] = m; } else [x, y] = lay.pos[bk.at];
    const live = bk === S.curBlock, show = !live || still || bt > 0.25 || blink(t, 6);
    if (!show) return;
    const c = live ? '#FF5C70' : '#C23246', h = bk.at.includes('>') ? 7 : H - 2;
    for (let k = -h; k <= h; k++) { g.r(x + k - 1, y + k - 1, 3, 3, c); g.r(x + k - 1, y - k - 1, 3, 3, c); }
    const ic = bk.ic || 'pill';
    const ix = bk.at.includes('>') ? x - 7 : x - H - 4, iy = bk.at.includes('>') ? y - h - 16 : y - H - 4;
    g.r(ix - 2, iy - 2, 16, 16, '#0B0E2A'); g.r(ix - 1, iy - 1, 14, 14, c); g.r(ix, iy, 12, 12, '#0B0E2A');
    visIcon(g, ic, ix, iy, 1);
  });
}
// Etiquetas (DOM, nítidas) de un mecanismo dentro de una capa posicionada sobre el lienzo
function mechLabelsHTML(v) {
  const lay = mechLayout(v);
  return v.nodes.map((nd) => { const [x, y] = lay.pos[nd.id]; return `<span class="ml" data-id="${esc(nd.id)}" style="left:${(x / 160) * 100}%;top:${((y + lay.h + 6) / 160) * 100}%">${esc(nd.l)}</span>`; }).join('');
}
function mechSync(layer, v, beat) {
  if (!layer) return;
  const S = mechState(v, beat), blk = S.blk;
  layer.querySelectorAll('.ml').forEach((sp) => {
    const id = sp.dataset.id;
    sp.classList.toggle('on', S.lit.has(id)); sp.classList.toggle('cur', S.cur.has(id)); sp.classList.toggle('dim', S.dim.has(id)); sp.classList.toggle('blk', blk.has(id));
  });
  const band = layer.parentNode && layer.parentNode.querySelector('.mbk'), bk = S.curBlock || S.blocks[S.blocks.length - 1];
  if (band) {
    band.hidden = !bk;
    if (bk) {
      const lk = bk.at.includes('>'), tg = (v.nodes.find((n) => n.id === (lk ? bk.at.split('>')[1] : bk.at)) || {}).l;
      const u = visIconURL(bk.ic || 'pill');
      band.innerHTML = `${u ? `<img src="${u}" alt="">` : ''}<span><b>${esc(bk.by)}</b> ${lk ? 'frena' : 'bloquea'}: ${esc(tg || '')}</span>`;
    }
  }
}
// Texto corto de lo que se acaba de encender (para "Desde cero", que no tiene voz)
function mechNote(v, beat) {
  const S = mechState(v, beat), n = visBeats(v);
  if (S.curBlock) return `${beat + 1} de ${n} · ✕ ${S.curBlock.by} bloquea aquí`;
  const ar = { up: ' ↑', down: ' ↓', bad: ' (daño)', ok: ' ✓' };
  return `${Math.min(beat, n - 1) + 1} de ${n} · ` + [...S.cur].map((id) => { const nd = v.nodes.find((x) => x.id === id); return nd.l + (ar[nd.st] || ''); }).join(' + ');
}
const mechHTML = (v) => `<div class="vs-mech"><span class="mt">${esc(v.t)}</span><span class="mbk" hidden></span></div>`;

// ───── Escala con umbrales: bandas de colores de abajo (min) hacia arriba (max), todas de la misma altura
const rangeDec = (v) => Math.max(0, ...[v.min, v.max, ...v.stops, ...v.bands.map((b) => b[0])].map((x) => (String(x).split('.')[1] || '').length));
const rangeFmt = (v, x) => (+x).toFixed(rangeDec(v));
// Un valor igual a un límite queda en la banda de abajo («hasta X»); si la banda lleva un 4o elemento, queda en la de arriba («X o más»)
function rangeBand(v, x) { const j = v.bands.findIndex((b) => (b[3] ? x < b[0] : x <= b[0])); return j < 0 ? v.bands.length - 1 : j; }
// Posición (porcentaje desde arriba): lineal dentro de cada banda
function rangeY(v, x) {
  const nb = v.bands.length, j = rangeBand(v, x), lo = j ? v.bands[j - 1][0] : v.min, hi = v.bands[j][0];
  const f = (j + clamp((x - lo) / ((hi - lo) || 1), 0, 1)) / nb;
  return (1 - f) * 100;
}
function rangeHTML(v) {
  const nb = v.bands.length, edges = [v.min, ...v.bands.map((b) => b[0])];
  return `<div class="vs-range"><span class="h">${esc(v.t)}${v.unit ? ` <small>${esc(v.unit)}</small>` : ''}</span>
    <div class="rgs" style="--nb:${nb}">${v.bands.map((b, j) => { const r = nb - j; return `<i class="rgb t-${b[2] || 'info'}" style="grid-row:${r}"></i><span class="rgl t-${b[2] || 'info'}" data-j="${j}" style="grid-row:${r}">${esc(b[1])}</span>`; }).join('')}
    ${edges.map((x, k) => `<span class="rge" style="top:${(1 - k / nb) * 100}%">${esc(rangeFmt(v, x))}</span>`).join('')}
    <div class="rgm" style="--y:100%" aria-hidden="true"><b>${esc(rangeFmt(v, v.min))}</b><i></i></div></div></div>`;
}
// Mueve el marcador al valor del beat (con barrido y cifra que corre) y enciende su banda
function rangeSync(root, v, beat, instant) {
  const m = root && root.querySelector('.rgm');
  if (!m) return;
  const i = clamp(beat, 0, v.stops.length - 1), to = v.stops[i], j = rangeBand(v, to);
  if (m.dataset.i === String(i)) return;
  const from = m.dataset.v != null ? +m.dataset.v : v.min, still = instant || (typeof reduce !== 'undefined' && reduce);
  m.dataset.i = i; m.dataset.v = to;
  void m.offsetWidth;
  m.classList.toggle('still', !!still);
  m.style.setProperty('--y', rangeY(v, to) + '%');
  root.querySelectorAll('.rgl').forEach((l) => l.classList.toggle('on', +l.dataset.j === j));
  const b = m.querySelector('b'), tok = (m._tok = (m._tok || 0) + 1);
  if (still) { b.textContent = rangeFmt(v, to); return; }
  for (let k = 1; k <= 9; k++) setTimeout(() => { if (m._tok === tok) b.textContent = rangeFmt(v, from + ((to - from) * k) / 9); }, k * 100);
}
const rangeNote = (v, beat) => { const i = clamp(beat, 0, v.stops.length - 1), x = v.stops[i]; return `${i + 1} de ${v.stops.length} · ${rangeFmt(v, x)}${v.unit ? ' ' + v.unit : ''}: ${v.bands[rangeBand(v, x)][1]}`; };

// ───── Órgano 3D en pixel art (organ): sprite pre-renderizado por tools/organs3d/sprites.mjs (models3d/spr/<tema>.png),
// una vuelta completa en N cuadros; la fila "mapa de ids" dice qué estructura pintada hay en cada píxel. Beat 0: el órgano
// pintado gira; beat i: gira al cuadro donde más se ve ids[i-1], se queda meciéndose y esa estructura se contornea en dorado.
// Si falta el sprite (o no se puede leer), se muestra la leyenda en su lugar: nunca truena.
// Datos: en la app, C (cond3d, organs3d, spr, o3urls); en el build, VIS_DATA (lo llena build.mjs para validar).
const VIS_DATA = { cond3d: null, organs3d: null, spr: null, o3urls: null };
const visData = () => (typeof C !== 'undefined' && C && C.cond3d ? C : VIS_DATA);
const ORG_COL = { 2: '#ff9f1c', 1: '#e5484d' };
// Colores del mapa de ids: los mismos de tools/organs3d/sprites.mjs (IDC), en el mismo orden. Se decodifican al más cercano.
const ORG_IDC = [[255, 0, 0], [0, 255, 0], [0, 0, 255], [255, 255, 0], [255, 0, 255], [0, 255, 255], [255, 255, 255], [255, 128, 0], [128, 0, 255], [0, 255, 128], [255, 0, 128], [128, 255, 0], [0, 128, 255], [128, 128, 255], [255, 128, 128], [128, 255, 128]];
const ORG_TURN = 5; // segundos por vuelta en el beat 0
const ORG_RES = new WeakMap();
// Escala, etapa, hallazgos (como o3find del visor) e ids que se narran (por omisión: causa y luego afectados, en el orden de find)
function organRes(v) {
  if (ORG_RES.has(v)) return ORG_RES.get(v);
  const X = visData(), D = X.cond3d && X.cond3d[v.c3], si = v.scale || 0, gi = v.stage || 0, sc = D && D.scales && D.scales[si];
  if (!sc) return null;
  const st = D.stages && D.stages[gi], find = { ...sc.find, ...((st && st.find && st.find[sc.organ]) || {}) }, M = (X.organs3d || {})[sc.organ] || { st: {} };
  const keys = Object.keys(find);
  const ids = Array.isArray(v.ids) ? v.ids : [...keys.filter((id) => find[id][0] === 2), ...keys.filter((id) => find[id][0] === 1)];
  const r = { D, sc, si, gi, find, ids, M, organ: sc.organ, col: (id) => (find[id] && ORG_COL[find[id][0]]) || (M.st[id] || [])[1] || '#A0A4C0' };
  ORG_RES.set(v, r);
  return r;
}
const organIds = (v) => { const r = organRes(v); return r ? r.ids : Array.isArray(v.ids) ? v.ids : []; };
// Lo que se dice de la estructura del beat i (1..n): etiqueta (la propia de ls o la de cond3d), explicación y "causa"/"afectado"
function organItem(v, i) {
  const r = organRes(v); if (!r || i < 1 || i > r.ids.length) return null;
  const id = r.ids[i - 1], f = r.find[id] || [0, id, ''], own = Array.isArray(v.ls) && v.ls[i - 1];
  return { id, l: own || f[1], x: own ? '' : f[2], tag: own ? '' : f[0] === 2 ? 'causa' : f[0] === 1 ? 'afectado' : '', col: r.col(id) };
}
// Sprites por tema: se cargan una sola vez, cuando una escena (o el inicio del video) los pide
const ORG_SPR = {};
function organLoad(tid, cb) {
  const X = visData(), m = X.spr && X.spr[tid];
  if (!m || typeof Image === 'undefined') return null;
  let L = ORG_SPR[tid];
  if (!L) {
    L = ORG_SPR[tid] = { st: 'loading', cbs: [], rows: {} };
    const img = new Image(), done = (ok) => { L.st = ok ? 'ok' : 'fail'; if (ok) L.img = img; const cbs = L.cbs; L.cbs = []; cbs.forEach((f) => { try { f(); } catch (e) { /* la escena ya cambió */ } }); };
    img.onload = () => done(true); img.onerror = () => done(false);
    const asset = X.o3urls && X.o3urls['spr:' + tid];
    if (asset) img.crossOrigin = 'anonymous'; // otro origen: sin CORS el lienzo quedaría contaminado (y saldría la leyenda)
    img.src = asset || (m.f ? `models3d/spr/${m.f}` : `models3d/spr/${tid}.png?v=${encodeURIComponent(m.v || '')}`); // m.f ya lleva el hash del contenido
  }
  if (cb && L.st === 'loading') { L.cbs = L.cbs.filter((f) => f.vis !== cb.vis || !cb.vis); L.cbs.push(cb); }
  return L;
}
// Fila del sprite de este visual ya decodificada (colores, mapa de ids, mejor cuadro de cada id); 'loading', o null si no hay
function organRow(v) {
  const r = organRes(v), X = visData(), m = r && X.spr && X.spr[v.c3];
  const mr = m && m.rows.find((x) => x.sc === r.si && x.stg === r.gi);
  if (!mr) return null;
  const L = organLoad(v.c3);
  if (!L || L.st !== 'ok') return L && L.st === 'loading' ? 'loading' : null;
  if (L.rows[mr.r] !== undefined) return L.rows[mr.r];
  let R = null;
  try {
    const S = m.s, N = m.n, W = S * N, cv = document.createElement('canvas');
    cv.width = W; cv.height = 2 * S;
    const cx = cv.getContext('2d', { willReadFrequently: true });
    cx.drawImage(L.img, 0, mr.r * 2 * S, W, 2 * S, 0, 0, W, 2 * S);
    const col = cx.getImageData(0, 0, W, S).data, e = cx.getImageData(0, S, W, S).data, nid = mr.ids.length;
    const idm = new Uint8Array(W * S), cnt = mr.ids.map(() => new Array(N).fill(0));
    for (let p = 0; p < W * S; p++) {
      const k = p * 4;
      if (e[k + 3] < 128) continue;
      let bj = -1, bd = 3 * 70 * 70;
      for (let j = 0; j < nid; j++) { const c = ORG_IDC[j], d = (c[0] - e[k]) ** 2 + (c[1] - e[k + 1]) ** 2 + (c[2] - e[k + 2]) ** 2; if (d < bd) { bd = d; bj = j; } }
      if (bj >= 0) { idm[p] = bj + 1; cnt[bj][Math.floor((p % W) / S)]++; }
    }
    // Mejor cuadro: el de más píxeles (a igualdad, el más cercano a la vista inicial)
    const best = cnt.map((c) => { let b = 0; c.forEach((n, f) => { if (n > c[b] || (n === c[b] && Math.min(f, N - f) < Math.min(b, N - b))) b = f; }); return c[b] ? b : -1; });
    R = { S, N, W, col, idm, ids: mr.ids, best, fc: new Map(), ol: new Map() };
  } catch (e) { R = null; } // lienzo contaminado o imagen rota: leyenda
  L.rows[mr.r] = R;
  return R;
}
const organJ = (R, id) => (R ? R.ids.indexOf(id) : -1);
// Cuadro f como lienzo; con una estructura elegida, lo demás se oscurece para que ella resalte
function organFrame(R, f, j) {
  const k = f + ':' + j;
  if (R.fc.has(k)) return R.fc.get(k);
  const cv = document.createElement('canvas'); cv.width = cv.height = R.S;
  const cx = cv.getContext('2d'), im = cx.createImageData(R.S, R.S), d = im.data;
  for (let y = 0; y < R.S; y++) for (let x = 0; x < R.S; x++) {
    const p = y * R.W + f * R.S + x, q = (y * R.S + x) * 4;
    if (R.col[p * 4 + 3] < 128) continue;
    const dim = j >= 0 && R.idm[p] !== j + 1;
    d[q] = dim ? R.col[p * 4] * 0.42 + 6 : R.col[p * 4]; d[q + 1] = dim ? R.col[p * 4 + 1] * 0.42 + 8 : R.col[p * 4 + 1]; d[q + 2] = dim ? R.col[p * 4 + 2] * 0.42 + 25 : R.col[p * 4 + 2]; d[q + 3] = 255;
  }
  cx.putImageData(im, 0, 0);
  if (R.fc.size > 48) R.fc.delete(R.fc.keys().next().value);
  R.fc.set(k, cv);
  return cv;
}
// Contorno de la estructura j en el cuadro f: anillo 1 (oscuro, la separa) y anillo 2 (dorado), siempre por fuera
function organRing(R, f, j) {
  const k = f + ':' + j;
  if (R.ol.has(k)) return R.ol.get(k);
  const S = R.S, at = (x, y) => (x >= 0 && y >= 0 && x < S && y < S ? R.idm[y * R.W + f * S + x] === j + 1 : false);
  // Cada anillo queda en su propio lienzo (se dibuja con un solo drawImage por cuadro, no píxel por píxel)
  const mk = () => { const cv = document.createElement('canvas'); cv.width = cv.height = S; const cx = cv.getContext('2d'); return { cv, cx, im: cx.createImageData(S, S) }; };
  const A = mk(), Bq = mk(), put = (o, x, y, c) => { const q = (y * S + x) * 4; o.im.data[q] = c[0]; o.im.data[q + 1] = c[1]; o.im.data[q + 2] = c[2]; o.im.data[q + 3] = 255; };
  const r1 = new Uint8Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (!at(x, y) && (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1) || at(x - 1, y - 1) || at(x + 1, y + 1) || at(x - 1, y + 1) || at(x + 1, y - 1))) { r1[y * S + x] = 1; put(A, x, y, [5, 6, 26]); }
  const in1 = (x, y) => x >= 0 && y >= 0 && x < S && y < S && r1[y * S + x];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (!r1[y * S + x] && !at(x, y) && (in1(x - 1, y) || in1(x + 1, y) || in1(x, y - 1) || in1(x, y + 1))) put(Bq, x, y, [242, 193, 78]);
  A.cx.putImageData(A.im, 0, 0); Bq.cx.putImageData(Bq.im, 0, 0);
  const o = { a: A.cv, b: Bq.cv };
  if (R.ol.size > 24) R.ol.delete(R.ol.keys().next().value);
  R.ol.set(k, o);
  return o;
}
// Dónde se dibuja el sprite: centrado en los 131 px de arriba, 1:1 (o reducido si mide más de 128)
const organBox = (S) => { const k = Math.min(1, 128 / S), w = S * k; return { k, x: Math.round((160 - w) / 2), y: Math.max(0, Math.round((131 - w) / 2)) }; };
const ORG_T = new WeakMap();
// Cuadro que se muestra: gira en el beat 0; en el beat i va (con suavidad, por el camino corto) al mejor cuadro y se mece
function organPos(v, R, beat, t) {
  const still = typeof reduce !== 'undefined' && reduce, it = organItem(v, beat), j = it ? organJ(R, it.id) : -1, best = j >= 0 ? R.best[j] : -1;
  if (still) return beat > 0 && best >= 0 ? best : 0;
  let st = ORG_T.get(v);
  if (!st || st.b !== beat || t < st.tb) { const p0 = st && t >= st.tb ? st.pos : 0; st = { b: beat, tb: t, p0, pos: p0 }; ORG_T.set(v, st); }
  const N = R.N, dt = t - st.tb;
  let p;
  if (best < 0) p = st.p0 + (beat === 0 ? (dt * N) / ORG_TURN : 0);
  else {
    const from = ((st.p0 % N) + N) % N, d = ((((best - from) % N) + N + N / 2) % N) - N / 2, u = clamp(dt / 0.9, 0, 1);
    p = u < 1 ? st.p0 + d * u * u * (3 - 2 * u) : best + Math.round(Math.sin(((dt - 0.9) * Math.PI * 2) / 3.2) * 0.8);
  }
  st.pos = p;
  return ((Math.round(p) % N) + N) % N;
}
function organDraw(g, v, beat, t) {
  try {
    beat = Math.min(beat, organIds(v).length); // más frases que beats: se queda en el último
    g.clear(COL.bg);
    for (let y = 4; y < 131; y += 8) for (let x = 4; x < 160; x += 8) g.p(x, y, '#161C4A');
    const R = organRow(v);
    if (!R || R === 'loading' || !g.ctx) return;
    const f = organPos(v, R, beat, t), it = organItem(v, beat), j0 = it ? organJ(R, it.id) : -1, B = organBox(R.S), cx = g.ctx;
    const j = j0 >= 0 && R.best[j0] >= 0 ? j0 : -1; // una estructura que no se ve en ningún cuadro no oscurece lo demás
    cx.imageSmoothingEnabled = false;
    cx.drawImage(organFrame(R, f, j), B.x, B.y, R.S * B.k, R.S * B.k);
    if (j < 0) return;
    const o = organRing(R, f, j), still = typeof reduce !== 'undefined' && reduce, on = still || Math.floor(t * 2.5) % 3 !== 2;
    cx.drawImage(o.a, B.x, B.y, R.S * B.k, R.S * B.k);
    if (on) cx.drawImage(o.b, B.x, B.y, R.S * B.k, R.S * B.k);
  } catch (e) { /* nunca truena: queda la leyenda */ }
}
// Etiqueta (DOM) y leyenda de respaldo, en la capa de etiquetas
function organLabelsHTML(v) {
  const r = organRes(v);
  const leg = r ? r.ids.map((id, k) => { const it = organItem(v, k + 1); return `<span class="oli" data-k="${k + 1}"><i style="background:${esc(it.col)}"></i>${esc(it.l)}</span>`; }).join('') : '';
  return `<span class="ol" hidden></span><div class="olg" hidden>${leg}</div>`;
}
const organHTML = (v) => `<div class="vs-mech vs-org"><span class="mt">${esc(v.t)}</span><span class="osub" hidden></span></div>`;
// Pone la etiqueta cerca de la estructura sin taparla ni salirse del escenario: prueba lugares alrededor y gana el que no la tapa
function organPlace(layer, el, v, R, beat) {
  const it = organItem(v, beat), j = it ? organJ(R, it.id) : -1, best = j >= 0 ? R.best[j] : -1;
  if (best < 0) { el.hidden = true; return; }
  const B = organBox(R.S), W = layer.clientWidth || 0;
  if (!W) return;
  const u = 160 / W, lw = el.offsetWidth * u, lh = el.offsetHeight * u, pts = [];
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const f of [best - 1, best, best + 1].map((f) => (f + R.N) % R.N)) for (let y = 0; y < R.S; y++) for (let x = 0; x < R.S; x++) if (R.idm[y * R.W + f * R.S + x] === j + 1) {
    const X = B.x + x * B.k, Y = B.y + y * B.k; pts.push(X, Y);
    x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y);
  }
  const cxm = (x0 + x1) / 2, cym = (y0 + y1) / 2, gap = 4, c = [];
  for (const [ax, ay] of [[cxm - lw / 2, y0 - gap - lh], [cxm - lw / 2, y1 + gap], [x1 + gap, cym - lh / 2], [x0 - gap - lw, cym - lh / 2], [x1 + gap, y0 - gap - lh], [x0 - gap - lw, y0 - gap - lh], [x1 + gap, y1 + gap], [x0 - gap - lw, y1 + gap]]) {
    const x = clamp(ax, 1, 159 - lw), y = clamp(ay, 1, 130 - lh);
    let hit = 0;
    for (let q = 0; q < pts.length; q += 2) if (pts[q] >= x - 2 && pts[q] <= x + lw + 2 && pts[q + 1] >= y - 2 && pts[q + 1] <= y + lh + 2) hit++;
    c.push([hit * 100 + Math.hypot(x + lw / 2 - cxm, y + lh / 2 - cym), x, y]);
  }
  c.sort((a, b) => a[0] - b[0]);
  el.style.left = (c[0][1] / 160) * 100 + '%'; el.style.top = (c[0][2] / 160) * 100 + '%';
  el.dataset.hit = Math.floor(c[0][0] / 100);
}
// Etiqueta, franja del título y leyenda de un beat. ready: se llama cuando el sprite termina de cargar (o falla)
function organSync(layer, v, beat, ready) {
  try {
    if (!layer) return;
    beat = Math.min(beat, organIds(v).length);
    const r = organRes(v), it = organItem(v, beat);
    if (ready) ready.vis = v;
    organLoad(v.c3, ready);
    const R = organRow(v), ok = !!R && R !== 'loading', el = layer.querySelector('.ol'), leg = layer.querySelector('.olg');
    const band = layer.parentNode && layer.parentNode.querySelector('.vs-org');
    if (band) {
      const sub = band.querySelector('.osub');
      sub.hidden = !it;
      if (it) sub.innerHTML = `<i style="background:${esc(it.col)}"></i><b>${esc(it.l)}</b>${it.tag ? ` <em class="tg${it.tag === 'causa' ? 2 : 1}">${it.tag}</em>` : ''}`;
    }
    if (leg) {
      leg.hidden = ok || !r || !r.ids.length;
      leg.querySelectorAll('.oli').forEach((s) => s.classList.toggle('cur', +s.dataset.k === beat));
    }
    if (el) {
      el.hidden = !ok || !it;
      if (ok && it) { el.innerHTML = `<i style="background:${esc(it.col)}"></i>${esc(it.l)}`; organPlace(layer, el, v, R, beat); }
    }
  } catch (e) { /* bastan la leyenda y el título */ }
}
// Texto de "Desde cero" (sin voz): k de n · etiqueta: explicación de cond3d
function organNote(v, beat) {
  const n = visBeats(v), it = organItem(v, beat);
  return `${Math.min(beat, n - 1) + 1} de ${n} · ` + (it ? `${it.l}${it.x ? ': ' + it.x : ''}` : v.t);
}
// Textos en pantalla (para los conceptos de la franja)
const organTexts = (v) => organIds(v).map((_, k) => (organItem(v, k + 1) || {}).l);

// ───── Validación (la usa build.mjs). nSent = frases de la narración (null fuera del video). Devuelve { errs, warns }.
function visCheck(v, nSent) {
  const errs = [], warns = [], E = (s) => errs.push(s);
  if (!v || typeof v !== 'object') return { errs: ['visual vacío'], warns };
  if (!v.t || typeof v.t !== 'string') E(`${v.k} sin t (título)`); else if (v.t.length > 60) E(`${v.k}: t de más de 60 caracteres`);
  if (v.k === 'mech') {
    const N = Array.isArray(v.nodes) ? v.nodes : [], ids = new Set();
    if (N.length < 3 || N.length > 7) E('mech: de 3 a 7 nodos');
    N.forEach((n, i) => {
      if (!n || !n.id || !/^[a-z0-9_]+$/i.test(n.id)) return E(`mech nodo ${i + 1}: id con letras, números o _`);
      if (ids.has(n.id)) E(`mech: id repetido ${n.id}`);
      ids.add(n.id);
      if (!n.l || typeof n.l !== 'string') E(`mech nodo ${n.id}: falta l (etiqueta)`); else if (n.l.length > 14) E(`mech nodo ${n.id}: etiqueta de más de 14 caracteres (${n.l})`);
      if (!n.ic) E(`mech nodo ${n.id}: falta ic (ícono)`); else if (!VIS_ICONS[n.ic]) warns.push(`mech nodo ${n.id}: ícono ${n.ic} no existe; se dibuja una caja con trama`);
      if (n.st != null && !VIS_ST.includes(n.st)) E(`mech nodo ${n.id}: st es up, down, bad u ok`);
      if (n.at != null && !(Array.isArray(n.at) && n.at[0] >= 0 && n.at[0] <= 2 && n.at[1] >= 0 && n.at[1] <= 2)) E(`mech nodo ${n.id}: at es [columna 0–2, fila 0–2]`);
    });
    const ats = N.filter((n) => n && n.at);
    if (ats.length && ats.length !== N.length) E('mech: at va en todos los nodos o en ninguno');
    if (ats.length && new Set(ats.map((n) => n.at.join())).size !== ats.length) E('mech: dos nodos con el mismo at');
    const links = Array.isArray(v.links) ? v.links : (v.links == null ? [] : null), seen = new Set();
    if (!links) E('mech: links es una lista de [desde, hacia, tipo]');
    else {
      if (links.length > 10) E('mech: máximo 10 enlaces');
      links.forEach((l, i) => {
        if (!Array.isArray(l) || !ids.has(l[0]) || !ids.has(l[1]) || l[0] === l[1]) return E(`mech enlace ${i + 1}: [desde, hacia] con ids de nodos distintos`);
        if (l[2] != null && !['flow', 'brake'].includes(l[2])) E(`mech enlace ${i + 1}: tipo flow o brake`);
        if (seen.has(l[0] + '>' + l[1])) E(`mech enlace repetido ${l[0]}>${l[1]}`);
        seen.add(l[0] + '>' + l[1]);
      });
    }
    const beats = Array.isArray(v.beats) ? v.beats : [], inBeat = new Set();
    if (!beats.length || beats.length > 8) E('mech: de 1 a 8 beats');
    beats.forEach((b, i) => { const L = visList(b); if (!L.length) E(`mech beat ${i + 1} vacío`); L.forEach((id) => { if (!ids.has(id)) E(`mech beat ${i + 1}: nodo ${id} no existe`); if (inBeat.has(id)) E(`mech: el nodo ${id} está en dos beats`); inBeat.add(id); }); });
    for (const id of ids) if (!inBeat.has(id)) E(`mech: el nodo ${id} no está en ningún beat (nunca se encendería)`);
    const B = mechBlocks(v);
    if (B.length > 3) E('mech: máximo 3 bloqueos');
    B.forEach((bk, i) => {
      if (!bk || !bk.at) return E(`mech bloqueo ${i + 1}: falta at`);
      if (bk.at.includes('>') ? !seen.has(bk.at) : !ids.has(bk.at)) E(`mech bloqueo ${i + 1}: at ${bk.at} no es un nodo ni un enlace "a>b"`);
      if (!bk.by || typeof bk.by !== 'string') E(`mech bloqueo ${i + 1}: falta by (qué bloquea)`); else if (bk.by.length > 24) E(`mech bloqueo ${i + 1}: by de más de 24 caracteres`);
      if (bk.ic && !VIS_ICONS[bk.ic]) warns.push(`mech bloqueo ${i + 1}: ícono ${bk.ic} no existe`);
    });
    if (!errs.length) {
      const lay = mechLayout(v);
      lay.L.forEach((l) => { if (l.pts.crosses) warns.push(`mech "${v.t}": el enlace ${l.a}>${l.b} pasa sobre otro nodo; reordena los beats o usa at`); });
    }
  } else if (v.k === 'range') {
    if (!(typeof v.min === 'number' && typeof v.max === 'number' && v.min < v.max)) E('range: min y max numéricos, min menor que max');
    if (v.unit != null && (typeof v.unit !== 'string' || v.unit.length > 12)) E('range: unit es texto de 12 caracteres o menos');
    const bands = Array.isArray(v.bands) ? v.bands : [];
    if (bands.length < 2 || bands.length > 6) E('range: de 2 a 6 bandas');
    let prev = v.min;
    bands.forEach((b, i) => {
      if (!Array.isArray(b) || typeof b[0] !== 'number' || !b[1]) return E(`range banda ${i + 1}: [hasta, etiqueta, tono]`);
      if (!(b[0] > prev)) E(`range banda ${i + 1}: el límite ${b[0]} debe ser mayor que ${prev}`);
      prev = b[0];
      if (String(b[1]).length > 18) E(`range banda ${i + 1}: etiqueta de más de 18 caracteres`);
      if (b[2] != null && !VIS_TONES[b[2]]) E(`range banda ${i + 1}: tono ok, warn, bad o info`);
      if (b[3] && i === bands.length - 1) E('range: la última banda no lleva la marca de «o más» (termina en max)');
    });
    if (bands.length && bands[bands.length - 1][0] !== v.max) E('range: la última banda termina en max');
    const stops = Array.isArray(v.stops) ? v.stops : [];
    if (!stops.length || stops.length > 8) E('range: de 1 a 8 stops');
    stops.forEach((x, i) => { if (!(typeof x === 'number' && x >= v.min && x <= v.max)) E(`range stop ${i + 1}: número entre min y max`); });
  } else if (v.k === 'organ') {
    // c3 lo pone el build (el tema dueño) si el visual no lo dice; aquí ya viene
    const X = visData(), D = X.cond3d && X.cond3d[v.c3];
    if (!v.c3 || typeof v.c3 !== 'string') E('organ: falta c3 (tema con cond3d)');
    else if (!D) E(`organ: el tema ${v.c3} no tiene cond3d (órgano 3D)`);
    if (v.scale != null && !(Number.isInteger(v.scale) && v.scale >= 0)) E('organ: scale es un entero desde 0');
    if (v.stage != null && !(Number.isInteger(v.stage) && v.stage >= 0)) E('organ: stage es un entero desde 0');
    if (D && !errs.length) {
      if (!D.scales[v.scale || 0]) E(`organ: ${v.c3} tiene ${D.scales.length} escala(s); scale va de 0 a ${D.scales.length - 1}`);
      const ns = D.stages ? D.stages.length : 0;
      if ((v.stage || 0) > 0 && (v.stage || 0) >= ns) E(`organ: ${v.c3} tiene ${ns} etapa(s); stage va de 0 a ${Math.max(0, ns - 1)}`);
    }
    if (v.ids != null && !(Array.isArray(v.ids) && v.ids.length >= 1 && v.ids.length <= 8)) E('organ: ids es una lista de 1 a 8 estructuras');
    if (!errs.length) {
      const r = organRes(v);
      if (r) {
        if (Array.isArray(v.ids)) v.ids.forEach((id, i) => { if (!r.find[id]) E(`organ ids[${i}]: ${id} no está pintada en ${v.c3} escala ${r.si} etapa ${r.gi} (pintadas: ${Object.keys(r.find).join(', ')})`); });
        else if (!r.ids.length) E(`organ: ${v.c3} escala ${r.si} etapa ${r.gi} no tiene causa ni afectados; escribe ids`);
      }
    }
    if (v.ls != null) {
      if (!Array.isArray(v.ls) || v.ls.length !== organIds(v).length) E('organ: ls lleva una etiqueta (o null) por cada id');
      else v.ls.forEach((l, i) => { if (l != null && (typeof l !== 'string' || !l || l.length > 32)) E(`organ ls[${i}]: texto de 1 a 32 caracteres o null`); });
    }
  } else E(`visual ${v.k}: solo mech, range u organ`);
  if (v.at != null && !errs.length) {
    const need = visBeats(v), at = v.at;
    if (!Array.isArray(at) || at.length !== need) E(`${v.k} "${v.t}": at lleva un número por beat (${need})`);
    else if (at[0] !== 0) E(`${v.k} "${v.t}": at[0] es 0`);
    else if (at.some((x, i) => !Number.isInteger(x) || (i && x <= at[i - 1]))) E(`${v.k} "${v.t}": at son enteros que siempre crecen`);
    else if (nSent != null && at[at.length - 1] >= nSent) E(`${v.k} "${v.t}": at[${at.length - 1}] = ${at[at.length - 1]}, pero la narración tiene ${nSent} frases (de 0 a ${nSent - 1})`);
    if (nSent == null && !errs.length) warns.push(`${v.k} "${v.t}": at no se usa en Desde cero (no hay narración)`);
  } else if (nSent != null && !errs.length) {
    const need = visBeats(v);
    if (need > nSent) errs.push(`${v.k} "${v.t}": ${need} beats y solo ${nSent} frases en la narración (una frase por beat${v.k === 'mech' && mechBlocks(v).length ? ', más una por bloqueo' : ''}); usa menos beats`);
    else if (need < nSent - 1) warns.push(`${v.k} "${v.t}": ${nSent} frases y ${need} beats; las últimas frases muestran el dibujo completo (con at puedes repartir los beats)`);
  }
  return { errs, warns };
}

// ───── "Desde cero": el mismo dibujo dentro de un paso, con ▶ y Paso ›, sin voz
function visStep(box, v) {
  if (!box) return;
  const n = visBeats(v);
  let beat = 0, timer = null;
  const org = v.k === 'organ';
  box.innerHTML = `<div class="fvis">${v.k === 'mech' || org
    ? `<div class="fvstage${org ? ' fvo' : ''}"><canvas width="160" height="160" aria-hidden="true"></canvas><div class="vlabels">${org ? organLabelsHTML(v) : mechLabelsHTML(v)}</div><div class="vslide">${org ? organHTML(v) : mechHTML(v)}</div></div>`
    : `<div class="fvstage fvr"><div class="vslide">${rangeHTML(v)}</div></div>`}
    <p class="fvcap" aria-live="polite"></p>
    <div class="row fvctl"><button class="btn small gold-btn" data-act="fvplay">▶ Ver</button><button class="btn small" data-act="fvstep">Paso ›</button><button class="btn small ghost" data-act="fvreset" aria-label="Desde el principio">↺</button></div></div>`;
  const cv = box.querySelector('canvas'), g = cv ? Pix(cv.getContext('2d')) : null, t0 = performance.now();
  const draw = (ts) => { if (g) (org ? organDraw : mechDraw)(g, v, beat, ((ts == null ? performance.now() : ts) - t0) / 1000); };
  const ready = () => { if (box.isConnected) sync(); };
  const sync = () => {
    if (v.k === 'mech') mechSync(box.querySelector('.vlabels'), v, beat); else if (org) organSync(box.querySelector('.vlabels'), v, beat, ready); else rangeSync(box.querySelector('.vs-range'), v, beat);
    box.querySelector('.fvcap').textContent = v.k === 'mech' ? mechNote(v, beat) : org ? organNote(v, beat) : rangeNote(v, beat);
    const st = box.querySelector('[data-act=fvstep]'); if (st) st.disabled = beat >= n - 1;
    draw();
  };
  const stop = () => { if (timer) clearInterval(timer); timer = null; const b = box.querySelector('[data-act=fvplay]'); if (b) b.textContent = '▶ Ver'; };
  ACT.fvstep = () => { stop(); if (beat < n - 1) { beat++; sync(); } };
  ACT.fvreset = () => { stop(); beat = 0; const m = box.querySelector('.rgm'); if (m) { delete m.dataset.i; delete m.dataset.v; } sync(); };
  ACT.fvplay = (b) => {
    if (timer) { stop(); return; }
    if (beat >= n - 1) ACT.fvreset();
    b.textContent = '⏸ Pausa';
    timer = setInterval(() => { if (!box.isConnected || beat >= n - 1) { stop(); return; } beat++; sync(); }, 2200);
  };
  sync();
  if (g) { const fn = (ts) => { if (!cv.isConnected) { loops.delete(fn); return; } draw(ts); }; loop(fn); }
}
