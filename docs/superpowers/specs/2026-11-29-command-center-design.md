# Command Center de canales: diseño

_2026-11-29 · Dueño: rsainzn19 · Colaborador: SeveralStuds (cuenta de Claude propia, fuera de la organización)_

## 1. Para qué es

El dueño y SeveralStuds hacen Shorts animados para varios canales (repo `rsainzn19-cloud/canal-historias-bloques`). Hoy, al terminar un video, hay que abrir YouTube Studio, TikTok Studio y Meta Business Suite por separado para subirlo y luego para ver cómo le fue.

El Command Center junta todo en un solo lugar:
- Una **lista de canales**. Al elegir uno se ven sus cuentas (YouTube, TikTok, Instagram, Facebook) con sus métricas.
- **Subir un video una vez** y publicarlo en las plataformas de ese canal, con un texto propio para cada una.
- **Las métricas de los "Studios"**, juntas y comparables entre plataformas para el mismo video.
- **Compartido entre los dos**: SeveralStuds ve y edita lo mismo desde su cuenta.

`canal-historias-bloques/docs/ESTADO.md` ya planeaba esta app ("una subida publica en YouTube, Instagram, Facebook y quizá TikTok, y muestra las métricas de cada video").

## 2. Metas, no-metas y anti-metas

**Metas (v1)**
1. Lista de canales; cada canal tiene de 0 a 4 cuentas conectadas y solo muestra las que tiene.
2. Panel por canal: totales de cada cuenta (seguidores, vistas de 7 y 28 días) y lista de videos con sus números por plataforma, lado a lado.
3. Subida: eliges un MP4, el canal precarga título y textos, editas el texto por plataforma, desmarcas las que no quieras y publicas.
4. Detalle de un video: las métricas que cada API entregue (ver §6), incluida la curva de retención de YouTube.
5. Los dos usuarios ven los mismos canales, videos, textos e historial.

**No-metas (v1)**
- Programar publicaciones por fecha y hora (es la v2, ya acordada como siguiente paso).
- Que SeveralStuds suba desde su PC (no se puede: ver §4).
- Editar videos, generar miniaturas o responder comentarios.
- Una versión web en línea independiente de Claude.

**Anti-metas (si pasa esto, falló aunque "funcione")**
- Publicar algo sin un clic explícito del dueño.
- Guardar tokens o contraseñas de las redes en los datos compartidos del widget.
- Tocar o romper el pipeline de `canal-historias-bloques`. El Command Center solo **lee** sus carpetas.
- Mostrar números inventados como si fueran reales. El modo demo debe verse claramente como demo.

## 3. Restricciones

- **Widgets de Claude (artifacts):** desde la página solo se llega a los conectores de claude.ai, y no existe ninguno para YouTube ni para Meta. Los archivos subidos al widget tienen un tope de 20 MiB, y un Short de 1080p suele pesar más.
- **App de escritorio de Claude (`desktop`, permiso `"full-access"`):** permite leer el disco y correr programas, pero solo para personas de la organización del dueño, y solo en un artifact "en el que nadie de fuera haya escrito". SeveralStuds está fuera de la organización.
- **Videos:** viven en las PCs, no en git (`salida/<id>/<id>.mp4`; los de Ciencia en `canales/ciencia/salida/...`). El título está en el guion: `pipeline/guiones/<id>.json` → `titulo_youtube`, `idioma`.
- **PC del dueño:** Windows, con Python y la app de escritorio de Claude (confirmado).
- **Límites de las plataformas:**
  - **YouTube Data API:** cuota inicial de 10 000 unidades al día por proyecto de Google Cloud; cada subida cuesta ~1 600, o sea unas 6 subidas al día entre todos los canales. Mientras el proyecto no pase la auditoría de Google, los videos subidos por API quedan **privados**.
  - **Meta (IG y FB):** Instagram tiene que ser cuenta Business o Creator vinculada a una página de Facebook. En modo desarrollo, la app funciona para las cuentas de quien tenga un rol en ella, sin pedir revisión.
  - **TikTok Content Posting API:** sin la auditoría de la app solo se publica en privado (`SELF_ONLY`). Las métricas que entrega son básicas.
  - **Originalidad en TikTok:** se evalúa por cuenta (`ESTADO.md`). Por eso el texto se puede cambiar en cada plataforma.

## 4. Enfoques considerados

| Enfoque | Qué es | A favor | En contra |
|---|---|---|---|
| A. App web local en Python | `python -I panel.py` abre `localhost` y usa las APIs oficiales | Simple, gratis, es el stack del pipeline | Solo la usa el dueño; no se comparte |
| B. A + servicio intermediario (Ayrshare, Upload-Post) | Un servicio de pago hace las 4 conexiones | Evita las auditorías de TikTok y Google | $20–50 USD al mes; métricas limitadas a lo que entregue el servicio |
| C. Programa de escritorio (.exe) | Ventana propia | Se ve como app | Mucho más trabajo por lo mismo que A |
| **D. Widget de Claude compartido + motor Python local** ← **elegido** | El widget es la pantalla y los datos compartidos. Un motor Python en la PC del dueño, que el widget lanza desde la app de escritorio de Claude, sube y trae las métricas | Los dos ven y editan lo mismo; mantiene las APIs oficiales y gratis de A | Depende de la app de escritorio de Claude; las subidas solo salen de la PC del dueño; las métricas se actualizan solo cuando el dueño tiene la app abierta |

**Por qué D:** el dueño eligió A y pidió que fuera "un widget de Claude que compartamos los dos". D es A más esa parte compartida. El costo es que SeveralStuds, con cuenta aparte, no puede correr el motor. Lo aceptó: "tú subes y los dos ven todo".

## 5. Cómo funciona (lo decidido)

```
 SeveralStuds (navegador)          Dueño (app de escritorio de Claude, Windows)
 ┌───────────────────────┐         ┌──────────────────────────────────────────┐
 │ Widget: ve todo,      │         │ Widget: ve todo + botón Publicar         │
 │ edita textos, marca   │         │   │ desktop.childProcess.spawn           │
 │ "listo para subir"    │         │   ▼                                      │
 └──────────┬────────────┘         │ motor.py (Python) ── OAuth/tokens en PC  │
            │                      │   │  sube MP4, trae métricas            │
            ▼                      │   ▼                                      │
   ┌──────────────────────────┐    │ YouTube · Meta (IG+FB) · TikTok APIs     │
   │ db compartida del widget │◄───┤ (el widget guarda los resultados en db)  │
   │ canales, videos, textos, │    └──────────────────────────────────────────┘
   │ estados, métricas        │
   └──────────────────────────┘
```

**Widget (artifact publicado desde este repo, `ytpro`):**
- Capacidades: `db` (datos compartidos), `user` (quién hizo cada cambio), `desktop` con `"full-access"` (solo funciona en la PC del dueño).
- Pantalla: barra lateral con los canales y "+ Agregar". Encabezado del canal con el botón "Subir video". Una tarjeta por cuenta conectada (las no conectadas aparecen como "Conectar", y solo el dueño puede conectar). Tabla de últimos videos con columnas por plataforma. Detalle del video con las gráficas.
- Subida: elegir un video (en la PC del dueño, de la lista que se lee de `salida/`; SeveralStuds elige entre los que ya sincronizó la PC del dueño). Luego una pestaña por plataforma con título, descripción, hashtags y casilla de activar, y al final "Publicar". SeveralStuds no ve "Publicar": ve "Marcar listo para subir". El dueño ve la cola y publica con un clic.
- **Modo demo:** sin cuentas conectadas, el widget muestra datos de ejemplo con una franja visible de "DEMO". Así SeveralStuds puede usarlo desde el día 1.
- Los ajustes de cada PC (ruta de `canal-historias-bloques`, ruta del motor, ejecutable de Python) se guardan en un archivo local de esa PC, no en la db.

**Motor (`command-center/motor/`, Python, en este repo):**
- Es un CLI sin pantalla. Recibe JSON y devuelve JSON por líneas, para reportar avances: `conectar <plataforma>`, `subir`, `stats`, `escanear` (lista los MP4 y lee su guion).
- Guarda los tokens OAuth **solo en la PC del dueño**, en una carpeta de usuario fuera del repo. Nunca los manda al widget.
- Tiene un conector por plataforma, todos con la misma interfaz: YouTube (Data API v3 con subida reanudable, y Analytics API), Meta Graph (Reels de IG y de la página de FB), y TikTok (Content Posting API y Display API).
- Mientras se desarrolla, cada conector tiene un modo "en seco" que hace todo menos publicar.

**Canales:**
- Cada idioma cuenta como canal aparte ("Historia ES" e "Historia EN"), cada uno con sus cuentas. Es propuesta de Claude y el dueño no la ha corregido.
- Los iniciales vienen de `canal-historias-bloques/canales/`: Historia ES, Historia EN, ¿Qué pasaría si…?, Salud, Ciencia. Se pueden agregar, renombrar y archivar.
- Un video se asigna a un canal por el prefijo de su id (`historia-…`) y el `idioma` del guion, y el usuario puede corregirlo a mano.

**Orden de construcción (fases):**
1. **Prueba técnica corta:** un widget mínimo con `desktop` full-access en la PC del dueño corre `python --version`. Con SeveralStuds como Contribuidor, se escribe un dato en la db y se comprueba que el full-access sigue permitido. **Si esto falla, se para y se vuelve a decidir (plan B = enfoque A).**
2. Widget con db, canales, videos, textos por plataforma, cola y modo demo.
3. Motor y YouTube: conectar, subir y traer métricas.
4. Meta: Instagram y Facebook.
5. TikTok.
6. (v2) Programar publicaciones.

## 6. Métricas por plataforma (lo que se puede traer de verdad)

| Plataforma | Cuenta | Por video |
|---|---|---|
| YouTube | suscriptores, vistas | vistas, minutos vistos, duración y % promedio visto, curva de retención, suscriptores ganados y perdidos, likes, comentarios, compartidos |
| Instagram (Reels) | seguidores, alcance | vistas, alcance, likes, comentarios, compartidos, guardados, tiempo promedio visto |
| Facebook (página) | seguidores | vistas, tiempo promedio visto, alcance, reacciones |
| TikTok | seguidores | vistas, likes, comentarios, compartidos (sin retención ni fuentes de tráfico) |

Se guarda una foto diaria de los números (por video y por cuenta) para dibujar la evolución. Las métricas se actualizan al abrir la app en la PC del dueño y con un botón "Actualizar".

## 7. Lo que decide quien construya

- Las librerías de Python, el formato exacto del JSON entre el widget y el motor, y cómo se organizan las colecciones de la db (con reglas que impidan a SeveralStuds tocar los ajustes de conexión).
- El diseño visual del widget, dentro de lo descrito en §5.
- Cómo se ve el avance de una subida y cómo se reintenta cuando falla.
- Las decisiones marcadas como "de Claude" en el §8.

## 8. Decisiones que tomó Claude (el dueño puede corregirlas)

- Publicar siempre requiere un clic del dueño. La cola no se publica sola.
- Una franja de "DEMO" deja claro cuándo los datos no son reales.
- Los tokens se quedan en la PC; la db guarda solo los nombres de las cuentas y su estado de conexión.
- Cada idioma cuenta como canal aparte.
- SeveralStuds se comparte como **Contribuidor**, no como Editor, para que no publique versiones del widget, lo que podría quitarle el full-access al dueño.
- El código vive en `ytpro/command-center/`; `canal-historias-bloques` solo se lee.

## 9. Respuestas del dueño (2026-11-29)

1. **Sí usa la app de escritorio de Claude** en su PC con Windows. El diseño D sigue en pie.
2. **Los videos de SeveralStuds llegan por WhatsApp o Google Drive.** Diseño:
   - El motor revisa una **carpeta de entrada** en la PC del dueño (por defecto `Command Center/entrada`, configurable), además de `salida/` del pipeline.
   - **Drive:** esa carpeta puede ser una carpeta compartida de Google Drive sincronizada con Google Drive para escritorio. Lo que SeveralStuds deja ahí aparece solo.
   - **WhatsApp:** el dueño guarda el archivo en la carpeta de entrada, o lo agrega con el botón "Agregar video" del widget, que lo copia ahí. Advertencia visible en el widget: WhatsApp comprime los videos si se mandan como video, así que hay que mandarlos **como documento** para que conserven la calidad de 1080p. El motor revisa la resolución y avisa si un video viene por debajo de 1080×1920.
   - Un video sin guion (por ejemplo, uno que llega por WhatsApp) se asigna al canal a mano, y su título se escribe en el widget.

## 10. Cuentas y correo (recomendación al dueño)

- Un **Gmail nuevo solo para el proyecto**, con verificación en dos pasos. No el personal. Es el dueño del proyecto de Google Cloud y de los canales de YouTube, creados como cuentas de marca para poder agregar a SeveralStuds como administrador sin darle la contraseña.
- Facebook e Instagram dentro de un **portafolio comercial de Meta** (Business Manager), al que se agrega a SeveralStuds con un rol.
- Para plataformas que piden un correo distinto por cuenta (TikTok, Instagram): alias con `+` del mismo Gmail (`nombre+historia@gmail.com`). Si alguna lo rechaza, se crea otro Gmail.
- Las contraseñas van en un gestor de contraseñas y nunca se comparten; cada persona entra con su propio rol.
