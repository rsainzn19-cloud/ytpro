# Videos, animaciones y vista previa

## Video de un tema (`lessons.<id>.video`)

Un video es una lista de capítulos; cada capítulo tiene escenas. Cada escena tiene un visual (`v`) y una
narración (`say`) que se narra frase por frase mientras aparecen sus conceptos clave. Ejemplo completo:
`src/content/11-sca.js` (≈8 min).

```js
video: [
  { ch: 'Título del capítulo', sc: [
    { v: { k: 'title', t: 'Síndromes coronarios agudos', s: 'Tema 2 · Cardiología' }, say: '…' },
    …
  ] }
]
```

### Visuales (`v.k`)

| k | Campos | Uso |
|---|---|---|
| `title` | `t`, `s?` | Portada del video |
| `list` | `t`, `items` (1–6) | Puntos que aparecen uno a uno mientras se narra |
| `flow` | `t`, `steps` (2–6) | Algoritmo con flechas, paso a paso |
| `big` | `t` (muy corto), `h?`, `u?`, `s?` | Un número o umbral clave (“<55”, “≥50%”) |
| `vs` | `cmp` (id de `compares`) + `rows?` (índices) **o** `a`, `b`, `rows: [[fila, a, b]]` | Comparador lado a lado de dos cosas, A × B (máx. 3–4 filas; cada fila es un atributo) |
| `vs` + `tab: 1` | `t` (título), `rows: [[clave, dato, detalle?]]` | Tabla: una fila por elemento (fármaco, anticuerpo, órgano…), con su dato y un detalle opcional (máx. 5 filas). Úsala cuando no compares dos cosas; el título entra al repaso del capítulo |
| `anim` | `id`, `step`, `cap?` | Un paso de una animación del tema, con sus etiquetas |
| `case` | `text`, `t?`, `p?` (paciente como en `cases`), `vit?` ({FC: '98', …}) | Viñeta clínica con paciente en pixel art |
| `quiz` | `q`, `opts` (2–4), `a` + **`exp`** en la escena | Pausa: 6 s para elegir, luego se narra `exp` |
| `mnemo` | `t`, `d` | Mnemotecnia |
| `tip` | `kind: 'pearl' \| 'trap'`, `t` | Perla o trampa |

### Reglas

- `say` y `exp` se leen en voz alta: sin símbolos (el build rechaza `< > ≥ ≤ ↑ ↓ → × ± = % / & * # @ _ ~ ^ | [ ]`),
  siglas desarrolladas (“electrocardiograma”, “tasa de filtración glomerular”), decimales con palabras
  (“uno punto cinco”) y frases de 30 palabras o menos.
- El texto en pantalla (`v`) sí puede llevar símbolos y siglas, pero debe ser corto: la pantalla es
  cuadrada y del ancho de un iPhone. La vista previa avisa si algo no cabe.
- Duración: 1000–1400 palabras para prioridad alta (≈7–9 min) y 800–1100 para media o baja.

## Escenas que enseñan con dibujos (mech, range, predict, organ)

Cuatro visuales dibujan **cómo funciona** algo en vez de enlistarlo. Los tres de dibujo (`mech`, `range`, `organ`) se
escriben solo con datos (`src/vis.js`) y funcionan igual en tres lugares: una escena del video, el visual `then` de un
`predict` y un paso de “Desde cero” (`facil.<tema>.steps[i].vis`). `build.mjs` valida todo lo de abajo: si algo no
cumple, el build falla con el lugar exacto (“sca video cap 3 escena 2: …”).

### Qué visual para qué

| Quieres enseñar… | Usa |
|---|---|
| Una cadena causa → efecto, un circuito con freno (retroalimentación) o dónde actúa un fármaco | `mech` |
| Un valor contra sus umbrales (potasio, HbA1c, TFG, presión): normal, alto, urgencia | `range` |
| Que la alumna adivine antes de oír la explicación (y luego verla dibujada) | `predict` con `then` |
| **Dónde** está el daño en el órgano real: arteria culpable, cara afectada, qué se respeta | `organ` |

### Beats y frases (cómo se sincroniza el dibujo con la voz)

- La narración (`say`; en un `then`, `exp`) se corta en frases: corta en `.` `!` `?` `…` seguidos de espacio y de
  mayúscula, `¿`, `¡` o comillas. Una abreviatura con punto seguida de mayúscula (“Dr. García”) también corta: evítala.
  Una frase de más de 230 caracteres se parte en `;`, `:` o `,`.
- Cada dibujo tiene **beats** (pasos): `mech` = `beats.length` + número de bloqueos; `range` = `stops.length`;
  `organ` = 1 + número de `ids` (el beat 0 es el órgano completo girando).
- **Sin `at`**: el beat k empieza en la frase k (frase 0 → beat 0). Necesitas al menos tantas frases como beats
  (si no, error); si sobran más de una, aviso: las últimas frases muestran el dibujo completo.
- **Con `at: [i0, i1, …]`**: un número por beat = la frase (desde 0) en la que empieza ese beat. Reglas: tantos números
  como beats, `at[0]` es `0`, siempre crecen (enteros, sin repetir) y el último es menor que el número de frases.
  El beat k dura de la frase `at[k]` a la frase anterior a `at[k+1]`.
  Ejemplo: 5 frases y 3 beats con `at: [0, 2, 4]` → frases 0–1 beat 0, frases 2–3 beat 1, frase 4 beat 2.
- `at` del visual no es el `at` de un nodo de `mech` (posición en la cuadrícula) ni el de un bloqueo (dónde bloquea).
- En “Desde cero” no hay voz: el botón **Paso ›** avanza un beat; `at` se ignora (el build avisa).

### Narración grabada: qué pasa si cambias un video

Los 67 temas tienen la narración grabada (`src/voice/<tema>.json` + su mp3 en `audio/`). El reproductor busca cada frase
por su texto exacto: una frase que cambia, aunque sea una coma, pierde su grabación y se oye con la voz del teléfono
hasta que el tema se vuelve a grabar (ver «Narración grabada» al final: un minuto por tema, se regraba el tema entero).

- **Si el tema se va a regrabar** (lo normal cuando se reescribe o se amplía un video): puedes cambiar `say` y `exp`,
  y agregar, quitar o convertir escenas. Al terminar se regraba y se comprueba que no quede ninguna frase sin grabar.
- **Si el tema no se va a regrabar**: cambia **solo** el visual `v` de una escena existente (por ejemplo un `list` o
  `vs` por un `mech` u `organ`) y usa `at` para que los beats caigan en las frases que ya existen; también puedes
  cambiar el `then` de un `predict`. No toques un solo carácter de `say` ni de `exp`, y no agregues ni quites escenas
  `quiz` o `predict` (su `exp` también está grabado).
- Cuidado: el “Repaso relámpago” de cada capítulo toma hasta 4 títulos de `big`, `list`, `flow`, `mnemo`, `mech`,
  `range` y `vs` (no `organ`, `case`, `tip` ni `anim`) y, por cada uno, **dice una frase completa que el capítulo ya
  narró**: la que comparte más palabras con el título (frases de 6 a 26 palabras que se entienden solas; no las que
  señalan el dibujo, como «Ahora mira…» o «Así se ve…»). Si ninguna comparte palabras, toma de la escena que muestra
  ese título la primera frase completa que nombra lo que está en pantalla. Solo si no hay ninguna frase útil (o en
  `big` y `mnemo` sin frase afín) lee el título tal cual. Por eso conviene que cada escena con título tenga al menos
  una frase que se entienda sola y lo resuma. Si quitas o cambias una escena, cambia el repaso: cambiar un `vs` por un
  `organ` quita esa idea, y un título leído tal cual es una frase nueva que también hay que grabar.
  `__gp.segs(tema)` (con `#preview`) da todas las frases que el video dice; las que no estén en
  `src/voice/<tema>.json` son las que faltan por grabar.
- `say` y `exp` no pueden llevar estos caracteres: `< > ≥ ≤ ↑ ↓ → ← × ± = % / & * # @ _ ~ ^ |` ni corchetes `[ ]`
  (el build lo rechaza: escríbelos con palabras). El texto en pantalla (`t`, etiquetas) sí puede llevarlos.

### `mech`: mecanismo animado

```js
{ k: 'mech', t: 'título (máx. 60)',
  nodes: [ { id: 'ins', l: 'Insulina', ic: 'insulin', st: 'down', at: [0, 0] }, … ],   // 3 a 7 nodos
  links: [ ['ins', 'lip'], ['lip', 'cet', 'brake'] ],                                  // 0 a 10 enlaces
  beats: [ 'ins', ['lip', 'glu'], 'cet' ],                                             // 1 a 8 beats
  block: { at: 'lip', by: 'Insulina IV', ic: 'syringe' },                              // opcional: uno o lista de hasta 3
  at: [0, 1, 3, 4] }                                                                   // opcional: frase de cada beat
```

- `nodes[].id`: letras, números o `_`, único. `l`: etiqueta de 14 caracteres o menos. `ic`: ícono (lista abajo; uno que no
  existe se dibuja como caja con trama y da aviso). `st` opcional: `up` (↑ ámbar), `down` (↓ cian), `bad` (! rojo), `ok` (✓ verde).
- `nodes[].at` opcional: `[columna 0–2, fila 0–2]`; va en **todos** los nodos o en ninguno y no se repite. Sin él, el
  acomodo es automático (por capas según los enlaces y el orden de los beats); si un enlace pasa sobre otro nodo, el
  build avisa: reordena los beats o usa `at` de nodos.
- `links[i]`: `[desde, hacia]` o `[desde, hacia, 'flow' | 'brake']` (por omisión `flow`, flecha con partículas;
  `brake` = barra en T roja, inhibe). Sin repetir, entre nodos distintos.
- `beats`: cada beat es un id o una lista de ids que se encienden juntos; **cada nodo en exactamente un beat**.
- `block` (uno u hasta 3): `at` = id de nodo (lo bloquea: se apaga lo que sigue) o `'a>b'` (frena ese enlace: se apaga
  `b` y lo que sigue); `by` = qué bloquea (24 caracteres o menos; la franja dice “`by` bloquea/frena: nodo”); `ic`
  opcional (por omisión `pill`). Cada bloqueo es un beat más, después de los de `beats`, en orden.
- Íconos (`ic`), 12×12:
  - Órganos: `heart lung kidney liver pancreas stomach gut brain thyroid adrenal pituitary bone joint vessel marrow lymph spleen`
  - Actores: `bacteria virus fungus antibody immune platelet rbc clot glucose insulin hormone receptor enzyme acid toxin crystal stone plaque fluid o2 co2 na k ca`
  - Acciones: `pill syringe scalpel catheter ventilator dialysis`
  - Extras: `alveolus airway dna cell fat smoke muscle gauge`

Ejemplo 1 (cetoacidosis; 4 beats + 1 bloqueo = 5 frases):

```js
{ v: { k: 'mech', t: 'Cetoacidosis: falta insulina',
    nodes: [{ id: 'ins', l: 'Insulina', ic: 'insulin', st: 'down' }, { id: 'lip', l: 'Lipólisis', ic: 'fat', st: 'up' },
      { id: 'glu', l: 'Glucosa', ic: 'glucose', st: 'up' }, { id: 'cet', l: 'Cetonas', ic: 'acid', st: 'bad' },
      { id: 'diu', l: 'Diuresis', ic: 'kidney', st: 'up' }],
    links: [['ins', 'lip'], ['ins', 'glu'], ['lip', 'cet'], ['glu', 'diu']],
    beats: ['ins', ['lip', 'glu'], 'cet', 'diu'],
    block: { at: 'lip', by: 'Insulina IV', ic: 'syringe' } },
  say: 'Todo empieza porque falta insulina. Sin ella, la grasa se rompe y la glucosa sube sin freno. En el hígado, esos ácidos grasos se vuelven cetonas: eso es la acidosis. La glucosa alta arrastra agua por la orina y el paciente se deshidrata. Por eso el tratamiento es insulina en infusión, que frena la lipólisis y apaga la fábrica de cetonas.' }
```

Ejemplo 2 (sistema renina angiotensina; 4 beats + 1 bloqueo en un enlace; 6 frases repartidas con `at`):

```js
{ v: { k: 'mech', t: 'Renina, angiotensina y aldosterona',
    nodes: [{ id: 'ren', l: 'Renina', ic: 'kidney', st: 'up' }, { id: 'ang', l: 'Angiotensina', ic: 'hormone', st: 'up' },
      { id: 'vas', l: 'Vasoconstric.', ic: 'vessel', st: 'up' }, { id: 'ald', l: 'Aldosterona', ic: 'adrenal', st: 'up' },
      { id: 'na', l: 'Retiene sodio', ic: 'na', st: 'up' }],
    links: [['ren', 'ang'], ['ang', 'vas'], ['ang', 'ald'], ['ald', 'na']],
    beats: ['ren', 'ang', ['vas', 'ald'], 'na'],
    block: { at: 'ren>ang', by: 'IECA', ic: 'pill' },
    at: [0, 1, 2, 4, 5] },
  say: 'Cuando al riñón le llega poca presión, libera renina. La renina inicia la cadena que termina en angiotensina dos. La angiotensina dos cierra las arteriolas. Además estimula a la suprarrenal para que libere aldosterona. La aldosterona retiene sodio y agua, y la presión sube. Un IECA frena la conversión a angiotensina dos, y por eso baja la presión y protege al riñón.' }
```

### `range`: escala con umbrales

```js
{ k: 'range', t: 'título (máx. 60)', unit: 'mEq/L',   // unit opcional, 12 caracteres o menos
  min: 2, max: 8,                                      // números, min < max
  bands: [[3.5, 'Bajo', 'warn'], [5, 'Normal', 'ok'], [8, 'Alto', 'bad']],   // 2 a 6 bandas: [hasta, etiqueta, tono, oMás?]
  stops: [4.2, 6.8],                                   // 1 a 8 valores: un beat cada uno, el marcador viaja ahí
  at: [0, 2] }                                         // opcional
```

- Bandas de abajo (min) hacia arriba: cada `hasta` mayor que el anterior y la última termina exactamente en `max`.
  Etiqueta de 18 caracteres o menos. Tono: `ok` (verde), `warn` (ámbar), `bad` (rojo), `info` (cian; por omisión).
  Un valor justo en el límite cae en la banda de abajo (`x ≤ hasta`). Si el corte se enseña como «X o más» (GOLD 2 desde
  50, diabetes desde 6.5), escribe el corte real y agrega un cuarto elemento `1` a la banda que termina ahí:
  `[6.5, 'Prediabetes', 'warn', 1]` deja el 6.5 en la banda de arriba y la escala muestra 6.5, no 6.4. Nunca recorras
  un límite (6.4, 29, 99) para acomodar el valor: en pantalla se ve el número que escribas y es el que ella memoriza.
- Todas las bandas miden lo mismo en pantalla (no es a escala); los decimales que se muestran son los que escribas.
- `stops`: números entre `min` y `max`; la cifra corre del valor anterior al nuevo y su banda se enciende.

Ejemplo 1 (potasio; 3 beats, 3 frases):

```js
{ v: { k: 'range', t: 'Potasio sérico', unit: 'mEq/L', min: 2, max: 8,
    bands: [[3.5, 'Bajo', 'warn'], [5, 'Normal', 'ok'], [6.5, 'Hiperkalemia', 'warn', 1], [8, 'Urgencia', 'bad']],
    stops: [4.2, 5.8, 7.1] },
  say: 'Lo normal es de tres punto cinco a cinco miliequivalentes por litro. Con cinco punto ocho ya hay hiperkalemia: revisa fármacos y función renal. Con seis punto cinco o más es una urgencia, y si hay cambios en el electrocardiograma va primero el gluconato de calcio.' }
```

Ejemplo 2 (hemoglobina glucosilada; 3 beats en 4 frases con `at`):

```js
{ v: { k: 'range', t: 'HbA1c: diagnóstico', unit: '%', min: 4, max: 12,
    bands: [[5.7, 'Normal', 'ok', 1], [6.5, 'Prediabetes', 'warn', 1], [12, 'Diabetes', 'bad']],
    stops: [5.2, 6, 7.4], at: [0, 1, 3] },
  say: 'Una hemoglobina glucosilada menor de cinco punto siete es normal. De cinco punto siete a seis punto cuatro es prediabetes. Ahí todavía se puede frenar con dieta, ejercicio y bajar de peso. Seis punto cinco o más es diabetes, y si no hay síntomas se confirma con una segunda prueba.' }
```

### `predict`: predice antes de la explicación

```js
{ v: { k: 'predict', q: 'pregunta', opts: ['…', '…'], a: 1,   // 2 a 4 opciones; a = índice de la correcta (desde 0)
    then: { k: 'organ', … } },                                  // opcional: mech, range, organ, anim, big, list, flow, tip o mnemo
  say: 'la pregunta en voz alta',
  exp: 'la explicación' }                                       // obligatoria; sin los caracteres prohibidos
```

Se narra `say`, se espera 8 s (las opciones se barajan cada vez), se marca la correcta (equivocarse no cuenta: no
quita XP ni racha) y se narra `exp`. Con `then`, 1.4 s después de responder el escenario cambia a ese visual y **sus beats
siguen las frases de `exp`** (con las mismas reglas de `at`). Un `then` lleva los campos obligatorios de su tipo.

Ejemplo 1 (`then` con `range`; `exp` de 3 frases, 2 beats):

```js
{ v: { k: 'predict', q: 'Cetoacidosis: empiezas la insulina. ¿Qué le pasa al potasio?', opts: ['Sube', 'Baja', 'No cambia'], a: 1,
    then: { k: 'range', t: 'Potasio al iniciar insulina', unit: 'mEq/L', min: 2, max: 7,
      bands: [[3.3, 'No des insulina', 'bad'], [5, 'Normal', 'ok'], [7, 'Alto', 'warn']], stops: [4.6, 3.1], at: [0, 1] } },
  say: 'Predice. En la cetoacidosis empiezas la infusión de insulina. ¿Qué le pasa al potasio?',
  exp: 'Baja, y a veces mucho. La insulina mete el potasio a la célula junto con la glucosa. Por eso, si está por debajo de tres punto tres, primero se repone y después se inicia la insulina.' }
```

Ejemplo 2 (`then` con `organ`; 3 frases, 3 beats):

```js
{ v: { k: 'predict', q: 'ST elevado en DII, DIII y aVF. ¿Qué arteria se tapó?', opts: ['Descendente anterior', 'Coronaria derecha', 'Circunfleja'], a: 1,
    then: { k: 'organ', t: 'Infarto inferior', c3: 'sca', ids: ['right-coronary', 'right-ventricle'] } },
  say: 'Predice. Infarto con elevación del ST en DII, DIII y aVF. ¿Qué arteria se tapó?',
  exp: 'La coronaria derecha, en ocho o nueve de cada diez casos. Irriga la cara inferior y, si se tapa cerca de su origen, también el ventrículo derecho. Ese ventrículo depende de la precarga: nada de nitratos y sí volumen.' }
```

### `organ`: el órgano 3D en pixel art

```js
{ k: 'organ', t: 'título (máx. 60)',
  c3: 'sca',              // opcional: tema con cond3d (src/content/80-organos3d.js y 88-organos3d-*.js); por omisión, el tema dueño
  scale: 0,               // opcional (0): índice en cond3d.<c3>.scales (qué órgano)
  stage: 0,               // opcional (0): índice en cond3d.<c3>.stages (qué etapa; sus find cambian o agregan hallazgos)
  ids: ['left-coronary'], // opcional: 1 a 8 estructuras PINTADAS (en find de esa escala + etapa), en el orden en que se narran
  ls: [null],             // opcional: una etiqueta propia por id (1 a 32 caracteres) o null para usar la de cond3d
  at: [0, 1] }            // opcional
```

- Se ve el sprite del órgano (pre-renderizado del mismo modelo del visor 3D) pintado como el visor: **causa** (código 2)
  naranja, **afectado** (1) rojo, código 0 en su color propio, el resto como silueta tenue.
- Beat 0: el órgano completo gira (una vuelta cada 5 s). Beat i: gira al ángulo donde más se ve `ids[i-1]`, se queda
  meciéndose, lo demás se oscurece, la estructura se contornea en dorado parpadeante, una etiqueta aparece junto a ella (sin
  taparla) y la franja de abajo dice su nombre con su color y “causa” o “afectado”. Con movimiento reducido no gira ni
  parpadea. En “Desde cero” el pie dice “k de n · etiqueta: explicación” con la explicación de `cond3d`.
- Sin `ids`: las de código 2 y luego las de código 1, en el orden de `find` (las de código 0 solo si las pones en `ids`).
  Si esa escala y etapa no tienen ninguna de código 2 ni 1, `ids` es obligatorio (error). Un id puede repetirse (para
  volver a la misma estructura, por ejemplo una arteria que tiene dos ramas que el modelo no separa: dilo en `ls`).
- `ls[i]` reemplaza la etiqueta de `cond3d` en pantalla (útil cuando la de cond3d es de otro contexto, o para poner
  derivaciones); con etiqueta propia no se muestra “causa/afectado” ni la explicación de cond3d.
- Ids de estructura: los de `models3d/organs.json` (`st`) que el tema pinta en `find`. Si una estructura no se ve en
  ningún ángulo (queda dentro de otra) o se ve con menos de 5 píxeles, el build avisa: saldrá solo en la franja (sin
  contorno ni etiqueta) o casi no se distinguirá. Hoy no se ven `paracortex` (linfo) ni
  `pancreatic-duct` (pancrea), y `follicles` (linfo) ocupa 2 píxeles.
- El sprite mide 128 px y se ve 1:1 en un lienzo de 160. En las escalas de **cuerpo entero** (vasos de `tep` y `smdl`;
  esqueleto de `ar`, `gota`, `oa`…) una estructura pequeña ocupa pocos píxeles: si el tema tiene otra escala
  con `focus` (por ejemplo los pulmones o el corazón), úsala para estructuras pequeñas.
- **Sprites**: cada combinación (tema, escala, etapa) necesita su fila en la hoja del tema, `models3d/spr/<tema>.<hash8>.png`
  (el nombre exacto está en `models3d/spr/<tema>.json`, campo `file`; lleva el hash del contenido). Después de escribir
  o cambiar un `organ` (o el `find` de un tema) corre `node tools/organs3d/sprites.mjs --only <tema>` (ver
  `tools/organs3d/README.md`). Si falta o está viejo, el build da un **aviso** con ese comando y la escena muestra la
  leyenda (cuadros de color con las etiquetas, la actual resaltada) en lugar del órgano: nunca truena.

Ejemplo 1 (sca, ya en el video: “Leer el electrocardiograma”, escena 2; 5 frases, 4 beats, `say` intacto):

```js
{ v: { k: 'organ', t: 'Cada cara tiene su arteria', ids: ['left-coronary', 'right-coronary', 'left-coronary'],
    ls: ['Cor. izq. → DA: V1–V4', 'Cor. derecha: DII, DIII, aVF', 'Cor. izq. → Cx: DI, aVL, V5, V6'], at: [0, 1, 2, 3] },
  say: 'Luego localiza. De V1 a V4 es la cara anterior: la descendente anterior. DII, DIII y aVF es la cara inferior: casi siempre la coronaria derecha. DI, aVL, V5 y V6 es la cara lateral: la circunfleja. Y si ves infradesnivel de V1 a V3 con ondas R altas, piensa en un infarto posterior y toma V7 a V9.' }
```

Ejemplo 2 (tromboembolia pulmonar, corazón = escala 2 de `cond3d.tep`; 3 frases, 3 beats):

```js
{ v: { k: 'organ', t: 'El corazón en una TEP grande', c3: 'tep', scale: 2, ids: ['right-ventricle', 'left-ventricle'] },
  say: 'Ahora mira el corazón en una tromboembolia grande. El ventrículo derecho empuja contra arterias pulmonares tapadas, se dilata y empuja el septum hacia la izquierda. El ventrículo izquierdo se llena menos, baja el gasto y aparece el choque: eso es una tromboembolia de alto riesgo.' }
```

### Vista previa

- `node build.mjs --only <tema> --out /tmp/prueba.html` valida y compila solo ese tema (los órganos 3D de todos se cargan).
- `node tools/preview.cjs <tema> /tmp/prev`: PNG de cada escena. Abre la página por `file://`, donde el navegador no deja
  leer los píxeles del sprite: ahí `organ` sale como leyenda. Para ver el órgano, sirve la carpeta por http (la página
  junto a `models3d/`), por ejemplo `python3 -m http.server` y abre `/prueba.html#preview`.
- Con `#preview` en la URL existe `window.__gp`: `__gp.says(tema)` → `[[k, say], …]` de cada escena (con repasos);
  en la pestaña Video de ese tema, `__gp.show(i)` pone la escena i; `__gp.beat(n)` pone la frase n (el dibujo muestra el
  beat que le toca, con `at`); `__gp.beat(n, 'exp')` responde un `predict` y muestra su `then` en la frase n de `exp`.

## Retención (automática en todos los videos)

El reproductor agrega, sin tocar los guiones: efectos 8-bit (cambio de escena, capítulo, cada punto que
aparece, cifra clave, trampa, perla, mnemotecnia, tic-tac del quiz, acierto/error y final; botón “♪”),
tarjeta de capítulo, “Repaso relámpago” al final de cada capítulo (con las cifras, listas, algoritmos y
comparadores que se vieron), “3 cosas para recordar” al final, racha de aciertos en los quizzes y, en la franja inferior,
los conceptos centrales de lo que se va narrando (botón “Aa”) y música lo-fi de fondo a 80 BPM (botón “Lo-fi”):
se genera en el teléfono al abrir el video (sin archivos), suena como `<audio>` igual que la voz, y el marco,
los conceptos, los puntos que aparecen y los cambios de escena caen en su pulso.

## Animaciones

`anims.<id>` en el archivo del tema (pasos con `cap` y `labels` `[x, y, texto]` en un lienzo de 160×120)
y el dibujo en `src/scenes/<id>.js`:

```js
SCENES.<id> = [
  (g, t) => { /* paso 1: t = segundos */ },
  …
];
```

Utilidades en `src/scenes.js`: `g.clear`, `g.r`, `g.p`, `g.disk`, `g.ring`, `g.line`, `g.spr`, `ell`, `xMark`,
`along`, `gauge`, `frameBox`, `ecgStrip`, `kidneyBean`, `neutro`, `text3`, `rnd`, `tri`, `lerp`, `blink`, `COL`.
Todo determinista: usa `rnd(i, semilla)`, nunca `Math.random`.

## Probar sin tocar los demás temas

```
node build.mjs --only scc,mitral --out /tmp/prueba.html      # valida y compila solo esos temas
node tools/preview.cjs scc,mitral /tmp/prev                  # PNG de cada escena y cada paso + hojas de contacto
```

## Narración grabada

Cada video tiene su audio en `audio/` (voz Piper es_MX “claude-high”, un solo mp3 por tema) y un mapa de tiempos por
frase en `src/voice/<tema>.json`; el reproductor toca cada frase desde el audio (funciona en cualquier
teléfono, también con el modo silencio) y, mientras la voz va de fondo, hace aparecer con calma
los términos centrales de cada frase (máximo 4 a la vez; tienen prioridad los que también están en la escena).
Si una frase cambia, se vuelve a grabar el tema:

```
python3 -m venv venv && venv/bin/pip install piper-tts
# modelo: https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-es_MX-claude-high.tar.bz2
PIPER_PY=venv/bin/python PIPER_VOICE=vits-piper-es_MX-claude-high node tools/narrate.cjs [tema1,tema2]
node build.mjs
```

- **Nombre del mp3**: una grabación nueva se llama `audio/<tema>.<hash8>.mp3` (hash de su contenido) y el mapa lo
  anota en `"_file"`; el build lo pasa a la página (`C.vfile`). Así una regrabación tiene otra dirección y el teléfono
  nunca mezcla el mapa nuevo con una copia vieja del audio en caché. `narrate.py` borra el mp3 anterior del tema.
  Los mapas sin `"_file"` usan `audio/<tema>.mp3` (las grabaciones anteriores a este cambio).
- **Timbres**: Normal, Héroe y Espartano salen de la MISMA grabación: el reproductor la toca un poco más rápido o más
  lento sin conservar el tono (`TIMBRES` en `src/app.js`). No hay archivos por timbre.
- **Al publicar**: los mp3 de `audio/` y las hojas de `models3d/spr/` van junto a la página con su mismo nombre; los
  que ya no existan en el repositorio se quitan del artifact en esa misma publicación.
