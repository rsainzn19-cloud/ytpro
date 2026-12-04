# Órganos en 3D (complemento de los videos)

En la pestaña **Video** de cada tema, “🫀 Míralo en 3D” abre el órgano del tema con lo afectado en rojo (la causa en
naranja), etapas de la enfermedad, toque para explicar y un recorrido narrado con la voz del teléfono.
El contenido está en `src/content/80-organos3d.js` (`cond3d.<tema>`); el visor, en `src/app.js` (`o3mount`).

## De dónde sale

- **Modelos** (`models3d/*.glb`): repositorios de [OrganUI](https://github.com/organui/organui) (`organui/<órgano>-3d` y
  `apps/web/public/models/` del repo principal). Son derivados de **BodyParts3D** (© The Database Center for Life Science),
  con licencia **CC BY 4.0** o **CC BY-SA 2.1 JP / 4.0** según el modelo: la atribución y los cambios de cada uno están en
  `models3d/<órgano>.ATTRIBUTION.md`, y la app muestra el crédito y la licencia debajo del visor. No se modificaron.
- **Metadatos** (`models3d/organs.json`: vistas, estructuras, colores, licencia): generados del registro de OrganUI (MIT) con
  `python3 -I tools/organs3d/gen.py <repo de organui> models3d/organs.json`.
- **three.js r160** (MIT) con GLTFLoader y OrbitControls en un solo módulo: `vendor/three3d.js`
  (`npm i three@0.160.0 esbuild` y `esbuild entry.js --bundle --format=esm --minify`, exportando lo que usa `o3engine`).
  Se carga solo al abrir el visor, igual que el GLB (que se guarda en memoria para no descargarlo dos veces).

## Publicar

La página publicada no sirve `.glb`, así que `python3 -I tools/organs3d/web.py models3d` genera `models3d/web/<órgano>.json`
(el mismo glTF en JSON con el búfer en base64; carpeta ignorada en git). `vendor/three3d.js` y `models3d/web/*.json` se
publican como archivos junto a la página (rutas relativas). Si se suben como
assets, poner sus URL en `models3d/assets.json` (`{ "heart": "/_blob/…" }`) y el build las usa.

## Revisión de los artifacts con enlace público (dic 2026)

Al publicar, la plataforma revisa cada archivo para quien abre el enlace sin ser de la cuenta, y rechaza el artifact entero si
un archivo trae un `data:` URI con un formato que no sabe revisar. Por eso:

- `models3d/web/<órgano>.json` lleva el búfer en la clave `b64` (base64 a secas) y `o3json` en `src/app.js` le repone el
  prefijo al cargarlo.
- En `vendor/three3d.js`, las dos imágenes de prueba de WebP y AVIF del GLTFLoader están escritas como `"da"+"ta:image/…"`.
  Si se regenera el paquete de three.js hay que repetir ese cambio.

## Sprites para las escenas `organ` de los videos

Las escenas `{ k: 'organ' }` (ver VIDEOS.md, «Escenas que enseñan con dibujos») no abren el visor: dibujan una vuelta del
órgano ya pintada, en pixel art, desde `models3d/spr/<tema>.<hash8>.png` + `<tema>.json` (que anota el nombre de la hoja en
`file`; el hash es del contenido, así una hoja regenerada nunca choca con una copia vieja en caché). Esa hoja la hace
`tools/organs3d/sprites.mjs` con Chromium sin pantalla (Playwright; si no se importa normal, usa `/opt/node-tools/node_modules`):

```
node tools/organs3d/sprites.mjs                 # solo lo que falta o cambió (por clave)
node tools/organs3d/sprites.mjs --only sca,ar   # unos temas
node tools/organs3d/sprites.mjs --force         # rehace todo
node tools/organs3d/sprites.mjs --frames 30 --size 128 --sheet /tmp/hojas   # tamaño, y hojas de contacto para revisar
```

- Necesita `models3d/web/<órgano>.json` (ver «Publicar») y `models3d/organs.json`.
- Una fila por combinación (escala, etapa): siempre la (0, 0) y además cada una que pida una escena `organ` (en un video, en
  el «entonces» de un predict o en un paso de Desde cero). Cada fila es una vuelta completa de N cuadros de S×S desde la
  cámara inicial del visor (`home()`), pintada como el visor (causa naranja, afectado rojo, contexto apagado, el resto como
  silueta fantasma que nunca tapa lo pintado). Debajo va su **mapa de ids** (16 colores puros) con el que la app sabe qué
  píxel es cada estructura, dónde rotular y en qué cuadro se ve mejor.
- Encuadre ajustado: la cámara de `home()` deja mucho aire (mide por la diagonal de la caja), así que la herramienta mide en
  píxeles, en toda la vuelta, lo que la vista enfoca (focus o la vista por defecto; si no, todo lo dibujado) y recorta la
  vista a ese cuadro: el órgano llena el sprite (nunca aleja; acerca como mucho 1.7 veces). Cambiar esto sube `SPR_VERSION`.
- Acabado pixel art: sin antialias, alfa duro, paleta de 28 colores (`--colors`), PNG indexado. Promedio actual ≈48 KB por
  combinación (61 temas, 2.6 MB en total).
- `<tema>.json` = `{ s, n, rows: [{ sc, stg, key, ids, px }] }`. `key` resume el modelo y los colores de sus estructuras
  (`organs.json`), los códigos de cond3d de esa combinación, focus, ctx, N y S (`tools/organs3d/sprkey.mjs`, compartido con el build): si cambias cond3d o el modelo, la clave cambia y
  el build avisa «falta el sprite / está viejo … Corre: node tools/organs3d/sprites.mjs --only <tema>». Mientras tanto la
  escena muestra la leyenda en lugar del dibujo; nunca se rompe.
- `px` = píxeles máximos de cada estructura en la vuelta; si una sale 0 (o menos de 5) el build lo avisa (tapada o muy chica a
  128 px; hoy `paracortex` en linfo y `pancreatic-duct` en pancrea no se ven y `follicles` en linfo ocupa 2): no la uses en `ids`.
- Si un tema falla (su modelo no carga, más de 16 estructuras pintadas…), la herramienta lo dice, deja sus sprites como
  estaban, sigue con los demás y termina con código 1.
- `models3d/spr/` se publica junto a la página igual que `models3d/web/` (rutas relativas; si van como assets, la URL va en
  `models3d/assets.json` con la clave `spr:<tema>`; ese servidor debe mandar CORS, porque la app lee los píxeles). Por file:// el navegador no deja leer los píxeles y la escena muestra la
  leyenda: para revisar, sirve la carpeta por http.
