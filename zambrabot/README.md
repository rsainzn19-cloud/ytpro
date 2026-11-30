# Zambrabot

La skill `labs-cardiologia-censo` convertida en script. Corre en tu PC y no gasta tokens.

```
python zambrabot.py
```

## Qué hace

1. Busca en Drive el censo de **hoy** ("Cardiología D de Mes de AAAA"). Para otro día: `--sheet LINK`.
2. Lee la pestaña **CENSO** (se salta egresados y camas sin número, como UTIM/HD).
3. Entra a Resultados iPLUS y busca a varios pacientes a la vez:
   - El portal tiene **un solo campo "Nombres"**: escribe nombre y apellidos juntos, sin acentos.
   - Si no sale, prueba variantes: sin materno, apellidos invertidos, **cada nombre suelto + paterno** (así salió la 233: "SALVADOR MARTINEZ") y al final solo nombre.
   - Pone **50 por página** (con 10 se pierden muestras).
   - **Filtra cada muestra por nombre**: la búsqueda trae a otros pacientes (ej. todas las "GABRIELA").
   - Si un paciente nunca sale, agrega la búsqueda que sí funciona en `alias_busqueda.json`: `{"233": "SALVADOR MARTINEZ"}`.
4. Expande cada muestra y cada estudio (LABHEM, LABQUI, LABEAB...) y lee el texto. El mapeo a filas es el mismo que se usó a mano en el censo (`zb/iplus.py`).
5. **Lee cada paciente dos veces** y solo se queda con lo que sale igual.
6. Compara con lo que ya está en la pestaña:
   - Muestra ya cargada (mismo encabezado con hora, o ≥80% de valores iguales en la columna de ese día) → no la repite; solo llena celdas vacías.
   - Si una celda ya cargada **no coincide** con el portal, avisa (`--corregir` la arregla). Ej.: la pO₂ de la 416 que decía 27 y era 37.
   - Encabezado `DD/MM` si es la única muestra del día; `DD/MM (HH:MM)` si hay varias, y **le pone hora a la columna de la mañana** que no la tenía.
   - Tomas con ≤2 min de diferencia (gasometría 13:36 + electrolitos 13:37) van en una sola columna.
   - Columnas nuevas en orden cronológico (inserta en medio si hace falta).
   - Sin fila en la plantilla → **EXTRAS** desde la fila 199, etiqueta en amarillo. Paneles PCR se resumen en una línea ("Detectado: S. aureus …; resto No Detectado"), con "(parcial)" si aplica.
   - Si falta la pestaña de la cama, la crea copiando la 202.
7. Escribe **una sola vez** (estructura + valores, como texto para que "1.07" no se vuelva fecha) y relee todo.
8. Deja en `salida/AAAA-MM-DD/`:
   - `png/cama-NNN_DD-MM_HHMM.png` con marca de agua "CAMA NNN" (para WhatsApp),
   - `json/cama-NNN.json` con todas las muestras leídas (sin nombres) → para que Claude haga la HC o el reporte **sin volver a entrar al portal**,
   - `resumen_HHMM.txt` (solo camas e iniciales).

## Dónde entra Claude (para gastar pocos tokens)

| Tarea | Antes | Ahora |
|---|---|---|
| Labs al censo + doble revisión + PNG | Claude en el navegador (~1 h, muchos tokens) | `python zambrabot.py` (minutos, 0 tokens) |
| Reporte del día | Claude reconstruía todo | Pega `resumen_HHMM.txt` en el chat |
| HC de MI | Claude buscaba labs en iPLUS | Sube `json/cama-NNN.json` + tu audio |
| Rx / eco (VuePACS) | Claude en el navegador | Igual por ahora; `--descubrir-pacs` para ver si hay API |

Claude solo se usa para lo que necesita criterio: casos que el script marcó en AVISOS, HC, interpretación.

## Instalación (una vez)

```
cd zambrabot
python -m venv .venv
.venv\Scripts\activate            # Windows
pip install -r requirements.txt
python -m playwright install chromium
copy .env.example .env            # y llénalo
```

### Google
1. https://console.cloud.google.com → proyecto → activa **Google Sheets API** y **Google Drive API**.
2. Credenciales → ID de cliente OAuth → App de escritorio → descarga el JSON como `credentials.json`.
3. La primera corrida abre el navegador para autorizar con tu cuenta. Si ya tenías `token.json` de la versión anterior, **bórralo** (ahora también pide leer nombres de archivos en Drive).

`.env`, `credentials.json`, `token.json` y `alias_busqueda.json` no se suben a git.

## Antes de usarlo en el censo real

```
python zambrabot.py --descubrir                 # ¿iPLUS tiene API JSON? (ver abajo)
python zambrabot.py --sheet LINK_COPIA --simular --ver   # navegador visible, no escribe
python zambrabot.py --sheet LINK_COPIA --verificar       # compara la copia contra el portal
python zambrabot.py --sheet LINK_COPIA                   # escribe en la copia
```

`--descubrir` graba la pestaña Network. Si encuentra API JSON, pásale a Claude **solo** `descubrimiento/resumen_red.txt` (no tiene valores) para agregar un lector por API: más rápido y no se rompe si cambian la página. `red.har` sí tiene datos de pacientes: no lo compartas.

## Opciones

| | |
|---|---|
| `--sheet LINK` | otro Sheet (link completo o ID) |
| `--prueba` | usa `SHEET_ID_PRUEBA` |
| `--simular` | no escribe |
| `--verificar` | solo compara Sheet vs portal; código 1 si hay diferencias |
| `--corregir` | sobrescribe celdas que difieren del portal |
| `--camas 202,212` | solo esas camas |
| `--una-lectura` | sin doble lectura (más rápido) |
| `--ver` | muestra el navegador |
| `--descubrir-pacs` | graba el tráfico de VuePACS (login a mano) |

## Programarlo (solo días de guardia)

```
schtasks /Create /TN "Zambrabot" /SC HOURLY /MO 2 /ST 07:00 ^
  /TR "\"%CD%\.venv\Scripts\python.exe\" \"%CD%\zambrabot.py\" >> \"%CD%\salida\log.txt\" 2>&1"
```
Deshabilítalo en el Programador de tareas los días que no estás de guardia.

## Pruebas

```
python -m pytest -q tests
```
Usan texto con la forma real del portal y valores ficticios.

## Archivos

```
zambrabot.py      el comando
zb/iplus.py       texto del portal -> filas de la plantilla (sin red)
zb/portal.py      navegador (Playwright) + --descubrir
zb/censo.py       CENSO, pestaña de cada cama, plan de columnas/EXTRAS/encabezados
zb/sheets.py      Google Sheets/Drive: lectura y escritura en lote
zb/imagenes.py    PNG con marca de agua
zb/nombres.py     variantes de búsqueda, iniciales
```
