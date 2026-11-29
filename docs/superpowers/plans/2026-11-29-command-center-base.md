# Command Center, plan 1: prueba técnica, motor base y widget compartido

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Un widget de Claude compartido (canales, videos, textos por plataforma, cola y modo demo) que en la PC del dueño lanza un motor Python local capaz de escanear videos y simular publicaciones, listo para enchufarle YouTube, Meta y TikTok en los planes 2, 3 y 4.

**Architecture:** El widget es un artifact con `db` (datos compartidos), `user` y `desktop` (`"full-access"`). En la app de escritorio del dueño, el widget corre `python -I motor.py <subcomando>` con `desktop.childProcess.spawn`, lee eventos JSON por líneas y guarda los resultados en la db. La lógica pura del widget vive en módulos ES que se prueban con `node --test`; la del motor, en un paquete Python que se prueba con pytest.

**Tech Stack:** HTML/CSS/JS sin framework (módulos ES), runtime de artifacts 0.2.99 (`db`, `user`, `desktop`), Python 3.11+ solo con la biblioteca estándar, `ffprobe` (ya está en la PC por el pipeline), pytest, `node --test`.

**Spec:** `docs/superpowers/specs/2026-11-29-command-center-design.md`

**Fuera de este plan:** los conectores reales. Plan 2: YouTube (OAuth, subida, Analytics). Plan 3: Meta (IG y FB). Plan 4: TikTok. v2: programar publicaciones.

## Global Constraints

- Todo el código vive en `ytpro/command-center/`; `canal-historias-bloques` solo se **lee** (spec §2 anti-metas).
- Publicar exige un clic del dueño; la cola nunca se publica sola (spec §8).
- Tokens, contraseñas y rutas de la PC **nunca** van a la db; los ajustes de la PC se guardan en un archivo local (spec §5).
- Los datos demo se ven siempre con la franja "DEMO" y **nunca** se escriben en la db (spec §2 anti-metas).
- Plataformas, con estos ids exactos y en este orden: `youtube`, `tiktok`, `instagram`, `facebook`.
- Resolución esperada: 1080×1920. Si un video llega más chico, se marca `baja_resolucion: true` (spec §9).
- Texto de la interfaz en español. Valores que vienen de la db o de archivos se ponen con `textContent`, nunca como HTML.
- El motor usa solo la biblioteca estándar de Python (no hay `pip install` en el plan 1). Todo se corre con `python -I`, como el pipeline.
- SeveralStuds se comparte como **Contribuidor**, nunca como Editor (spec §8).

## Review Focus

1. **El widget abierto en un navegador o por SeveralStuds** (sin `desktop`): todo menos Publicar, Sincronizar y Agregar debe funcionar, y esos tres botones deben verse ocultos o explicados, no rotos. → prueba `test_capacidades_sin_desktop` (Task 5).
2. **El motor manda una línea JSON partida en dos fragmentos de stdout, o mezclada con basura de un `print`**: el puente debe unir los fragmentos e ignorar lo que no sea JSON, sin romperse. → `parsearLineas` con fragmentos y ruido (Task 6).
3. **Re-sincronizar un video cuyos textos ya editó SeveralStuds**: el escaneo actualiza los datos del archivo y nunca pisa `textos`, `estado` ni `publicaciones`. → `test_fusion_no_pisa_textos` (Task 5).
4. **Rutas de Windows con espacios y acentos** (`C:\Users\Rodrigo Sáinz\Videos\Command Center\entrada`): el motor las escanea y devuelve rutas que el widget puede volver a mandar. → `test_escanear_ruta_con_espacios_y_acentos` (Task 3).
5. **Falta `ffprobe`, o el MP4 está corrupto o a medio copiar desde Drive**: el escaneo no se cae; ese video sale con `ancho/alto/duracion_s = null` y un `aviso`. → `test_escanear_sin_ffprobe` y `test_escanear_mp4_corrupto` (Task 3).

---

## Estructura de archivos

```
command-center/
  README.md                      cómo instalar y usar (Task 9)
  prueba/prueba.html             prueba técnica de la fase 1 (Task 1)
  motor/
    motor.py                     CLI: version | config | escanear | publicar
    cc/__init__.py               VERSION = "0.1.0"
    cc/protocolo.py              eventos JSON por líneas a stdout
    cc/config.py                 config local de la PC
    cc/escaneo.py                busca MP4, lee guion, ffprobe
    cc/conectores/__init__.py    registro: obtener_conector(plataforma)
    cc/conectores/base.py        interfaz Conector
    cc/conectores/simulado.py    conector "en seco" para todas las plataformas
    tests/                       pytest
  widget/
    index.html                   la página (UI y conexión con db y desktop)
    lib/modelo.js                lógica pura de datos
    lib/puente.js                parseo de líneas y ejecución del motor
    lib/demo.js                  métricas demo deterministas
    tests/*.test.mjs             node --test
```

---

### Task 1: Prueba técnica (spike, puerta de todo el plan)

**Files:**
- Create: `command-center/prueba/prueba.html`

**Interfaces:**
- Produces: nada que usen otras tareas. Solo un sí o un no del dueño.

Es un spike: sin pruebas automáticas. Una página mínima, con `capabilities: {db: {}, user: {}, desktop: {}}` y el manifiesto `{"permissions": ["full-access"]}`, que hace esto:
- Muestra `await desktop?.permissions.state("full-access")` y, si `desktop?.fs` no existe, el botón de instalar (patrón de `desktop.d.ts`).
- Botón "Probar Python": `desktop.childProcess.exec("python --version")` (y si falla, `py --version`), y muestra stdout, stderr y code.
- Botón "Escribir en la db": `db.collection("prueba").add({quien: await user.id(), cuando: new Date().toISOString()})`, más una lista en vivo de `prueba` con `onSnapshot`.

- [ ] **Step 1: Escribir `prueba.html`** siguiendo el contrato de la skill `artifact-design` (título "Prueba Command Center", tokens de color en `:root`, modo oscuro).
- [ ] **Step 2: Publicarlo** con el Artifact tool (`icon: "test"`) y declarar las capacidades de arriba.
- [ ] **Step 3: Pasarle al dueño este checklist y esperar el resultado:**
  1. Abrirlo en la app de escritorio de Claude e instalarlo como app.
  2. "Probar Python" debe mostrar `Python 3.x`.
  3. Compartirlo con SeveralStuds como Contribuidor. Él aprieta "Escribir en la db".
  4. El dueño cierra y vuelve a abrir la app. `full-access` debe seguir en `granted` y "Probar Python" debe seguir funcionando.
- [ ] **Step 4: Puerta.** Si falla el punto 2 o el 4, se para el plan y se vuelve a la spec (plan B = enfoque A). Si pasa, se anota en la spec §9 (fecha y resultado) y se hace commit:

```bash
git add command-center/prueba/prueba.html docs/superpowers/specs/2026-11-29-command-center-design.md
git commit -m "command-center: prueba técnica de desktop + db compartida"
```

---

### Task 2: Motor, protocolo, config y CLI

**Files:**
- Create: `command-center/motor/motor.py`, `cc/__init__.py`, `cc/protocolo.py`, `cc/config.py`
- Test: `command-center/motor/tests/test_protocolo.py`, `tests/test_config.py`, `tests/test_cli.py`

**Interfaces:**
- Produces:
  - `cc.protocolo.emitir(tipo: str, **datos) -> None`: escribe una línea `{"tipo": tipo, ...datos}` en stdout con `ensure_ascii=False` y hace flush. Tipos: `"progreso"` (`pct: int`, `mensaje: str`), `"aviso"` (`mensaje`), `"resultado"` (`datos: dict`), `"error"` (`codigo: str`, `mensaje: str`).
  - `cc.config.ruta_config() -> Path`: `%APPDATA%\CommandCenter\config.json` en Windows y `~/.config/command-center/config.json` en otros sistemas. La variable `CC_CONFIG` la reemplaza, para las pruebas.
  - `cc.config.leer() -> dict` y `cc.config.guardar(cambios: dict) -> dict`. Claves: `raiz_pipeline: str | None`, `carpetas_entrada: list[str]`, `ffprobe: str` (por defecto `"ffprobe"`). Las que no se conocen se descartan.
  - CLI: `python -I motor.py <subcomando> [--json '<objeto>']`. Siempre termina con exactamente un evento `resultado` o `error`. El código de salida es 0 o 1.
    - `version` → resultado `{"version": "0.1.0", "python": "3.x.y"}`
    - `config` → resultado: la config actual. Con `--json '{"raiz_pipeline": "..."}'` primero la guarda.
    - Un subcomando desconocido → error `codigo: "subcomando_desconocido"`.
    - Cualquier excepción → error `codigo: "interno"` con el mensaje. Nunca un traceback suelto en stdout.

- [ ] **Step 1: Pruebas que fallan**: `test_emitir_una_linea_json_utf8` (emite `"aviso"` con `"Sáinz"` y la línea se lee con `json.loads` con la ñ y el acento intactos); `test_config_descarta_claves_desconocidas`; `test_config_respeta_CC_CONFIG`; `test_cli_version` (subprocess con `-I`; la última línea tiene `tipo == "resultado"` y `datos["version"] == "0.1.0"`); `test_cli_subcomando_desconocido` (código 1, `codigo == "subcomando_desconocido"`).
- [ ] **Step 2:** `cd command-center/motor && python -I -m pytest -q` → FAIL.
- [ ] **Step 3: Implementar** los cuatro archivos. `motor.py` agrega su carpeta a `sys.path`, porque `-I` la quita.
- [ ] **Step 4:** `python -I -m pytest -q` → PASS.
- [ ] **Step 5: Commit** `command-center: motor base (protocolo, config, CLI)`.

---

### Task 3: Motor, escaneo de videos

**Files:**
- Create: `command-center/motor/cc/escaneo.py`; modificar `motor.py` (subcomando `escanear`)
- Test: `command-center/motor/tests/test_escaneo.py`, más los MP4 de prueba que se generan con ffmpeg en un fixture (`testsrc`, 2 s, uno de 1080×1920 y uno de 720×1280), sin guardarlos en git.

**Interfaces:**
- Consumes: `cc.config.leer()`, `cc.protocolo.emitir`.
- Produces: `cc.escaneo.escanear(config: dict) -> list[dict]`. Cada elemento:
  ```
  {"clave": str, "nombre": str, "ruta": str (absoluta), "origen": "salida"|"entrada",
   "tamano_bytes": int, "modificado": str ISO8601,
   "ancho": int|None, "alto": int|None, "duracion_s": float|None, "baja_resolucion": bool,
   "guion_id": str|None, "titulo": str|None, "idioma": str|None, "aviso": str|None}
  ```
  - `clave`: `origen + ":" + ruta relativa a su raíz con "/"` (estable entre corridas y entre sistemas).
  - Qué busca:
    - En `<raiz_pipeline>/salida/<id>/<id>.mp4` y en `<raiz_pipeline>/canales/*/salida/**/*.mp4`: origen `"salida"`. Ignora `*_borrador.mp4` y lo que esté dentro de carpetas `cache`.
    - En cada carpeta de `carpetas_entrada` (sin bajar a subcarpetas): `*.mp4`, origen `"entrada"`.
  - Guion: si existe `<raiz_pipeline>/pipeline/guiones/<stem>.json`, lee `titulo_youtube` → `titulo` e `idioma`. `guion_id = stem`.
  - ffprobe: `-v error -select_streams v:0 -show_entries stream=width,height:format=duration -of json`, con timeout de 20 s. Si falla, deja los tres campos en `None` y pone un `aviso` legible.
  - `baja_resolucion = ancho < 1080 or alto < 1920` (en `False` si no se sabe).
  - Subcomando `escanear` → resultado `{"videos": [...]}`. Las carpetas que no existen generan un evento `aviso` y no un error.

- [ ] **Step 1: Pruebas que fallan**: `test_escanear_salida_con_guion` (`titulo == "Cayó 5,500 metros sin paracaídas… y vivió"`, `idioma == "es"` en un guion falso); `test_ignora_borrador_y_cache`; `test_escanear_entrada_marca_baja_resolucion` (720×1280 → `True`); `test_escanear_ruta_con_espacios_y_acentos` (la carpeta `Rodrigo Sáinz/Command Center/entrada` encuentra el MP4 y `ruta` existe); `test_escanear_sin_ffprobe` (`ffprobe: "no-existe"` → campos en `None` y `aviso` no vacío); `test_escanear_mp4_corrupto` (un archivo de 1 KB de bytes al azar → no lanza excepción y sale con `aviso`); `test_carpeta_inexistente_da_aviso`.
- [ ] **Step 2:** pytest → FAIL.
- [ ] **Step 3: Implementar** `escanear` con `pathlib` y `subprocess.run`.
- [ ] **Step 4:** pytest → PASS.
- [ ] **Step 5: Commit** `command-center: motor escanea salida/ y carpetas de entrada`.

---

### Task 4: Motor, conectores y publicación en seco

**Files:**
- Create: `cc/conectores/__init__.py`, `base.py`, `simulado.py`; modificar `motor.py` (subcomando `publicar`)
- Test: `command-center/motor/tests/test_publicar.py`

**Interfaces:**
- Produces:
  - `class Conector` (en `base.py`), abstracta, con `plataforma: str` y estos métodos:
    - `publicar(self, ruta: Path, texto: dict, avance: Callable[[int, str], None]) -> dict`. `texto = {"titulo", "descripcion", "hashtags": list[str]}`. Devuelve `{"id_externo": str, "url": str|None, "estado": "publicado"|"privado"|"seco"}`.
    - `estadisticas(self, ids_externos: list[str]) -> dict`. Queda definida, sin implementación, para el plan 2.
  - `class ConectorSimulado(Conector)`: llama a `avance` en 0, 50 y 100, no hace red y devuelve `{"id_externo": "seco-<plataforma>-<sha1 de la ruta, 8 caracteres>", "url": None, "estado": "seco"}`.
  - `obtener_conector(plataforma: str, seco: bool) -> Conector`. En el plan 1, cualquier plataforma válida con `seco=True` da el simulado. Con `seco=False` lanza `NotImplementedError("plan 2")`, que la CLI convierte en error `codigo: "conector_no_disponible"`.
  - Subcomando: `publicar --json '{"ruta": str, "plataforma": str, "texto": {...}, "seco": true}'`. Emite eventos `progreso` (los `pct` del conector) y luego resultado `{"plataforma", "id_externo", "url", "estado"}`. Si la plataforma no es válida → `codigo: "plataforma_invalida"`. Si la ruta no existe → `codigo: "archivo_no_existe"`.

- [ ] **Step 1: Pruebas que fallan**: `test_publicar_seco_emite_progreso_y_resultado` (`pct` == [0, 50, 100] y `estado == "seco"`); `test_publicar_plataforma_invalida`; `test_publicar_archivo_no_existe`; `test_publicar_real_no_disponible_en_plan1`.
- [ ] **Step 2:** pytest → FAIL.
- [ ] **Step 3: Implementar.**
- [ ] **Step 4:** pytest → PASS.
- [ ] **Step 5: Commit** `command-center: interfaz de conectores y publicación en seco`.

---

### Task 5: Widget, modelo de datos (lógica pura)

**Files:**
- Create: `command-center/widget/lib/modelo.js`
- Test: `command-center/widget/tests/modelo.test.mjs`

**Interfaces:**
- Produces (exportaciones ES):
  - `PLATAFORMAS = ["youtube", "tiktok", "instagram", "facebook"]` y `NOMBRE_PLATAFORMA = {youtube: "YouTube", tiktok: "TikTok", instagram: "Instagram", facebook: "Facebook"}`.
  - Forma de los documentos de la db (colecciones):
    - `canales/{id}`: `{nombre, idioma: "es"|"en", prefijos: string[], plataformas: string[], orden: number, archivado: boolean}`. `plataformas` dice cuáles muestra el canal.
    - `conexiones/{canalId}`: `{youtube?: {estado: "conectada"|"desconectada", cuenta: string}, ...}`. Solo la escribe el dueño.
    - `videos/{claveDoc}`: `{clave, canalId: string|null, archivo: {nombre, origen, tamano_bytes, ancho, alto, duracion_s, baja_resolucion, modificado}, guionId, tituloBase, textos: {<plat>: {activo, titulo, descripcion, hashtags: string[]}}, estado: "borrador"|"listo"|"publicando"|"publicado"|"error", publicaciones: {<plat>: {estado, idExterno, url, cuando, error}}, actualizadoPor, actualizadoEn}`
    - `metricas/{videoClaveDoc}__{plat}__{AAAA-MM-DD}` y `metricas_cuenta/{canalId}__{plat}__{AAAA-MM-DD}`: `{valores: {...}}`. Las llenan los planes 2 a 4.
  - `claveDoc(clave: string) -> string`: reemplaza cada carácter fuera de `[A-Za-z0-9_-]` por `_` y agrega `-` más 8 caracteres hexadecimales de un hash FNV-1a de la clave original, para que no choquen dos claves distintas.
  - `asignarCanal(guionId, idioma, canales) -> string|null`: el primer canal no archivado cuyo `prefijos` contiene lo que va antes del primer `-` de `guionId` y cuyo `idioma` es igual. Si no hay, `null`.
  - `fusionarVideo(existente|null, escaneado, canales, quien: string, ahora: string) -> object`:
    - Si el video es nuevo: `textos` arranca con `titulo = escaneado.titulo ?? escaneado.nombre sin .mp4`, `activo` según `canal.plataformas`, `descripcion: ""`, `hashtags: []`, y `estado: "borrador"`.
    - Si ya existía: solo cambian `archivo` y `actualizadoEn`. `canalId` se queda si ya tenía uno.
    - **Nunca toca** `textos`, `estado` ni `publicaciones`.
  - `plataformasActivas(video, canal) -> string[]`: las de `canal.plataformas` (en el orden de `PLATAFORMAS`) con `textos[p].activo`.
  - `puedeMarcarListo(video) -> boolean` (estado `borrador` o `error`, al menos una plataforma activa y un título no vacío en cada activa) y `puedePublicar(video) -> boolean` (estado `listo`).
  - `capacidades({tieneDesktop: boolean, esDueno: boolean}) -> {publicar, sincronizar, agregar, conectar}`: todo `true` solo con `tieneDesktop && esDueno`.

- [ ] **Step 1: Pruebas que fallan**:
  - `asignarCanal("historia-alkemade", "es", canales)` → id de Historia ES; con `"en"` → Historia EN; `"x-1"` → `null`.
  - `test_fusion_no_pisa_textos`: un existente con `textos.youtube.titulo = "Editado por SeveralStuds"` y `estado: "listo"`, más un escaneo con otro `titulo` → conserva los dos y actualiza `archivo.tamano_bytes`.
  - Un video nuevo de un canal con `plataformas: ["youtube", "tiktok"]` → `textos.instagram.activo === false`.
  - `claveDoc("entrada:Rodrigo Sáinz/v 1.mp4") !== claveDoc("entrada:Rodrigo Sainz/v 1.mp4")` y las dos cumplen `/^[A-Za-z0-9_-]+$/`.
  - `puedeMarcarListo` es falso si una plataforma activa tiene el título vacío.
  - `test_capacidades_sin_desktop`: `{tieneDesktop: false, esDueno: true}` → todo `false`.
- [ ] **Step 2:** `node --test command-center/widget/tests/` → FAIL.
- [ ] **Step 3: Implementar** `modelo.js`.
- [ ] **Step 4:** `node --test command-center/widget/tests/` → PASS.
- [ ] **Step 5: Commit** `command-center: modelo de datos del widget`.

---

### Task 6: Widget, puente con el motor y datos demo

**Files:**
- Create: `command-center/widget/lib/puente.js`, `command-center/widget/lib/demo.js`
- Test: `command-center/widget/tests/puente.test.mjs`, `tests/demo.test.mjs`

**Interfaces:**
- Consumes: `PLATAFORMAS` (Task 5). El protocolo de eventos (Task 2).
- Produces:
  - `parsearLineas(resto: string, fragmento: string) -> {eventos: object[], resto: string}`: separa por `\n` (y quita `\r`), parsea cada línea completa con `JSON.parse`, descarta las líneas que no son JSON o no tienen `tipo` string, y deja en `resto` la última línea si está incompleta.
  - `ejecutarMotor(desktop, ajustes: {python: string, motor: string}, subcomando: string, datos?: object, alEvento?: (ev) => void) -> Promise<object>`: corre `desktop.childProcess.spawn(ajustes.python, ["-I", ajustes.motor, subcomando, ...(datos ? ["--json", JSON.stringify(datos)] : [])])` y pasa cada evento a `alEvento`. Resuelve con `datos` del evento `resultado`. Rechaza con `{codigo, mensaje}` si llega `error`, o con `codigo: "motor_salio"` si termina sin resultado (incluye lo último de stderr).
  - `AJUSTES_PC_RUTA = "~/CommandCenter/ajustes.json"`, más `leerAjustes(desktop) -> Promise<{python, motor}>` y `guardarAjustes(desktop, ajustes)`. Por defecto `python: "python"` y `motor: ""`.
  - `metricasDemo(canalId: string, plataforma: string, dias = 28) -> {serie: {fecha, vistas}[], seguidores: number, vistas7: number, vistas28: number}`: deterministas, con semilla `canalId + plataforma` (el mismo `rng` que ya usa el proyecto, mulberry32 con hash FNV-1a). `metricasVideoDemo(claveDoc, plataforma)` → `{vistas, likes, comentarios, compartidos, pctVisto}`, igual de deterministas.

- [ ] **Step 1: Pruebas que fallan**:
  - Una línea partida en dos fragmentos produce un solo evento.
  - `"basura\n{\"tipo\":\"aviso\",\"mensaje\":\"á\"}\r\n"` → un evento, sin lanzar excepción.
  - `ejecutarMotor` con un `desktop` falso, cuyo `spawn` emite `progreso`, `resultado` y luego exit 0 → resuelve con `datos`. Si emite `error` → rechaza con su `codigo`. Si sale con código 1 sin resultado → `motor_salio`.
  - `metricasDemo("historia-es", "youtube")` devuelve lo mismo en dos llamadas, la serie trae 28 elementos y los valores son ≥ 0.
- [ ] **Step 2:** `node --test command-center/widget/tests/` → FAIL.
- [ ] **Step 3: Implementar** los dos archivos.
- [ ] **Step 4:** `node --test command-center/widget/tests/` → PASS.
- [ ] **Step 5: Commit** `command-center: puente widget-motor y datos demo`.

---

### Task 7: Widget, pantalla principal con db y modo demo (primera publicación)

**Files:**
- Create: `command-center/widget/index.html` (importa `lib/*.js`, que se publican como archivos aparte con `files`)

**Interfaces:**
- Consumes: todo lo de las Tasks 5 y 6.
- Produces: el artifact publicado, cuya URL se anota en `command-center/README.md` (Task 9), y estos ids de elementos, que usa la Task 8: `#lista-canales`, `#panel-canal`, `#btn-subir`, `#tabla-videos`, `#detalle-video`, `#franja-demo`, `#btn-sincronizar`, `#btn-ajustes`.

Pantalla (spec §5, boceto aprobado):
- A la izquierda, los canales no archivados por `orden`, con "+ Agregar" (nombre, idioma, prefijos, plataformas). En el encabezado de cada canal, "Editar" abre el mismo formulario, con un "Archivar" (spec §5: agregar, renombrar, archivar).
- A la derecha: encabezado del canal; una tarjeta por cada plataforma de `canal.plataformas` (si está conectada, sus números desde `metricas_cuenta`; si no, un botón "Conectar" que solo ve el dueño y que en el plan 1 explica "llega en el plan 2"); y la tabla de últimos videos con una columna por plataforma.
- Si el canal no tiene ninguna conexión `conectada`, las tarjetas y la tabla usan `demo.js` y se muestra `#franja-demo` ("DEMO: datos de ejemplo, no son de tus cuentas").
- `#detalle-video`: un gráfico SVG simple de la serie, números por plataforma y la advertencia de baja resolución si aplica.
- Base de datos: escucha `canales`, `conexiones` y `videos` con un `onSnapshot` por colección, suscrito una sola vez. Timer de 10 s para el estado "No pude cargar los datos". Si la db está vacía, explica cómo agregar el primer canal.

- [ ] **Step 1: Cargar la skill `artifact-design`** y escribir `index.html` según su contrato (título "Command Center", tokens de color, modo oscuro, funciona en teléfono).
- [ ] **Step 2: Publicar** con `icon: "dashboard"`, `files` para `lib/modelo.js`, `lib/puente.js` y `lib/demo.js`, y estas capacidades:
  ```
  {db: {rules: [
     {path: "canales",       read: "view", write: "interact"},
     {path: "videos",        read: "view", write: "interact"},
     {path: "conexiones",    read: "view", write: "admin"},
     {path: "metricas",      read: "view", write: "admin"},
     {path: "metricas_cuenta", read: "view", write: "admin"}]},
   user: {}, desktop: {}}
  ```
  Y el manifiesto `{"permissions": ["full-access"]}`.
- [ ] **Step 3: Cargar los canales iniciales** con `ArtifactData` `batch` (no van fijos en la página):

  | id | nombre | idioma | prefijos | plataformas | orden |
  |---|---|---|---|---|---|
  | `historia-es` | Historia ES | es | `["historia"]` | youtube, tiktok, instagram, facebook | 1 |
  | `historia-en` | Historia EN | en | `["historia"]` | youtube, tiktok, instagram, facebook | 2 |
  | `que-pasaria-si` | ¿Qué pasaría si…? | es | `["que_pasaria_si", "whatif"]` | youtube, tiktok, instagram, facebook | 3 |
  | `salud` | Salud | es | `["salud"]` | facebook | 4 |
  | `ciencia` | Ciencia | en | `["ciencia", "rayo"]` | youtube, tiktok, instagram, facebook | 5 |

  Todos con `archivado: false`. El idioma y las plataformas de los últimos tres son suposiciones; el dueño los cambia desde el widget.
- [ ] **Step 4: Verificar**: `ArtifactData list` de `canales` devuelve 5 documentos, y `list` de `conexiones` responde vacío sin error. Captura con Playwright a 390 px y a 1280 px: sin scroll horizontal y con la franja DEMO visible.
- [ ] **Step 5: Commit** `command-center: widget, pantalla principal y modo demo`.

---

### Task 8: Widget, subida, cola, sincronizar y ajustes de la PC

**Files:**
- Modify: `command-center/widget/index.html`

**Interfaces:**
- Consumes: `fusionarVideo`, `puedeMarcarListo`, `puedePublicar`, `capacidades` (Task 5); `ejecutarMotor`, `leerAjustes`, `guardarAjustes` (Task 6); subcomandos `escanear`, `publicar` y `config` (Tasks 2 a 4).

Comportamiento:
- **`#btn-ajustes`** (solo con `capacidades.sincronizar`): rutas de Python y del motor (archivo local), y `raiz_pipeline` y `carpetas_entrada` (con `motor.py config --json`). "Probar" corre `version` y muestra el resultado.
- **`#btn-sincronizar`**: corre `escanear`; por cada video hace `fusionarVideo` con el documento existente y lo escribe en `videos`, uno por uno y solo si cambió; muestra los `aviso`.
- **Agregar video** (solo en la PC del dueño): un `<input type=file accept="video/mp4">` lo copia con `desktop.fs.writeFile` a la primera carpeta de entrada y luego sincroniza. Junto al botón, el texto fijo: "¿Te lo mandaron por WhatsApp? Que lo manden como documento, no como video: así no pierde calidad."
- **`#btn-subir`**: elegir un video del canal, una pestaña por plataforma de `canal.plataformas` (activar, título, descripción, hashtags) y guardar en `videos`.
  - SeveralStuds ve "Marcar listo para subir" (`estado` → `listo`, si `puedeMarcarListo`).
  - El dueño, con `capacidades.publicar`, ve además "Publicar (en seco)". Corre `publicar` con `seco: true` para cada plataforma activa, una tras otra, con una barra de avance; escribe `publicaciones[plat]` y al final `estado: "publicado"`, o `"error"` con el mensaje si alguna falla.
  - En el plan 1, el botón dice "en seco" y nada sale a internet.
- **Videos sin canal** (`canalId: null`, por ejemplo los que llegan por WhatsApp sin guion): aparecen en una lista "Sin canal" arriba de los canales. El editor de subida tiene un selector de canal que, al cambiar, guarda `canalId` y vuelve a calcular qué plataformas quedan activas (spec §9).
- **Cola**: en el encabezado, "N listos para subir" (los videos en `listo`), que abre la lista.

- [ ] **Step 1: Implementar** lo de arriba en `index.html`.
- [ ] **Step 2: Republicar** con el mismo `file_path`, sin `capabilities` (se mantienen las de antes).
- [ ] **Step 3: Verificar** con Playwright en la vista de navegador (sin desktop): Ajustes, Sincronizar y Agregar no se ven; "Marcar listo" se activa solo cuando cada plataforma activa tiene título. Luego `ArtifactData get` del video de prueba muestra `estado: "listo"`. La parte con desktop solo se puede probar en la PC del dueño: pasarle el checklist de la Task 9.
- [ ] **Step 4: Commit** `command-center: subida por plataforma, cola, sincronizar y ajustes`.

---

### Task 9: README y entrega al dueño

**Files:**
- Create: `command-center/README.md`

En el README van:
- Qué es, con enlace a la spec.
- La URL del widget.
- Instalación en la PC del dueño: clonar `ytpro`; en Ajustes, poner `motor` = `<ytpro>\command-center\motor\motor.py`, `raiz_pipeline` = la carpeta de `canal-historias-bloques` y la carpeta de entrada (por ejemplo, la de Drive sincronizada).
- Cómo compartirlo con SeveralStuds (como Contribuidor).
- Cómo llegan los videos (Drive, o WhatsApp como documento).
- El checklist de prueba en la PC: Probar, Sincronizar, Subir, Publicar en seco.
- Qué falta: planes 2 a 4.

- [ ] **Step 1: Escribir el README.**
- [ ] **Step 2: Correr todo**: `cd command-center/motor && python -I -m pytest -q` y `node --test command-center/widget/tests/` → los dos en PASS.
- [ ] **Step 3: Commit y push**

```bash
git add command-center/README.md
git commit -m "command-center: README de instalación y uso"
git push -u origin claude/vigilant-cori-dauoh3
```
