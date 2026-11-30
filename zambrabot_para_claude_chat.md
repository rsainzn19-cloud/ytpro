# Zambrabot — script de Python (convierte mi skill labs-cardiologia-censo)

Contexto para Claude: este es mi script `zambrabot.py` que carga los labs del portal Resultados iPLUS (resultados.tecsalud.mx) al censo de Cardiología en Google Sheets, sin gastar tokens. Corre en mi PC con `python zambrabot.py`. Todavía falta: correr `--descubrir` en el portal real (pestaña Network) y verificar 3 camas contra el portal en una copia del Sheet. Abajo va cada archivo con su ruta.

Estructura:
```
zambrabot/
  zambrabot.py
  zb/__init__.py
  zb/modelo.py
  zb/nombres.py
  zb/valores.py
  zb/censo.py
  zb/sheets.py
  zb/portal.py
  zb/imagenes.py
  requirements.txt
  .env.example
  .gitignore
  README.md
  tests/  (pruebas con datos ficticios; no incluidas aquí)
```

## `zambrabot/README.md`

````markdown
# Zambrabot

La skill `labs-cardiologia-censo` convertida en un script de Python. Corre en tu PC y no gasta tokens.

```
python zambrabot.py
```

Hace lo mismo que la skill:

1. Lee la pestaña **CENSO** (se salta a los egresados y las camas que no tienen número, como UTIM/HD).
2. Entra al portal Resultados iPLUS y busca a **varios pacientes a la vez** (`PARALELO`). Primero prueba el nombre tal cual, luego sin acentos, luego con variantes del apellido y al final solo con el nombre. Si busca solo por nombre, acepta el resultado únicamente si el nombre del portal coincide con el del censo.
3. Lee cada paciente **dos veces** (es tu regla) y solo se queda con los estudios que salen iguales en las dos lecturas.
4. Limpia los valores, quitando "Anormal/Crítico por encima/debajo (Numérico)". Los "NA" no se escriben.
5. Prepara las columnas `DD/MM (HH:MM)` con la "Fecha de creación", ordenadas por fecha de izquierda a derecha:
   - Si ya existe una columna con esa fecha y hora, **no la repite**.
   - Si ya existe una columna `DD/MM` sin hora y ese día solo hubo una muestra, la toma como la misma muestra. Si ese día hubo más de una, te avisa y no escribe nada.
   - Si un analito no tiene fila en la plantilla, lo pone en **EXTRAS** con la etiqueta en amarillo. Si la etiqueta ya existe, usa esa fila.
   - Si un panel sale todo "No detectado", lo anota en AISLAMIENTOS.
   - Si un paciente no tiene pestaña, la crea copiando la 202. Si la pestaña de esa cama es de un paciente anterior, crea una nueva `NNN (DD/MM)` y no toca la anterior.
6. Escribe en el Sheet **una sola vez al final, en lote**: una llamada para la estructura (columnas, filas y amarillo) y otra para los valores. Los valores se mandan con `RAW`, así que se guardan como texto y "1.07" no se convierte en fecha. Nunca escribe celdas vacías. Después relee lo que escribió y lo compara.
7. Genera un PNG por cama en `salida/png/AAAA-MM-DD/cama-NNN_DD-MM_HHMM.png`, con los valores, la fecha y hora de la muestra, las iniciales y la marca de agua "CAMA NNN".
8. Imprime un resumen **solo con cama e iniciales**: qué camas se actualizaron, quién no se encontró, qué fue a EXTRAS y los avisos (muestras parcialmente validadas, lecturas que no coincidieron). Nunca muestra nombres ni diagnósticos.

## Instalación (una vez)

```
cd zambrabot
python -m venv .venv
.venv\Scripts\activate            # Windows
# source .venv/bin/activate       # Mac/Linux
pip install -r requirements.txt
python -m playwright install chromium
copy .env.example .env            # (cp en Mac/Linux) y llénalo
mkdir salida
```

### Google (para escribir en el Sheet)
El script entra con **tu** cuenta de Google, la que ya puede editar el censo:
1. En https://console.cloud.google.com crea un proyecto y activa la **Google Sheets API**.
2. Ve a *APIs y servicios → Credenciales → Crear credenciales → ID de cliente OAuth → App de escritorio*.
3. Descarga el JSON y guárdalo como `zambrabot/credentials.json`.
4. La primera vez que corras el script se abre el navegador para autorizar. Después usa `token.json` y ya no lo pide.

`.env`, `credentials.json` y `token.json` están en `.gitignore`: las credenciales nunca van en el código.

## Antes de usar el Sheet real

1. **¿El portal tiene API JSON? (lo mismo que ver la pestaña Network de las DevTools)**
   ```
   python zambrabot.py --descubrir
   ```
   Se abre el navegador, inicia sesión y graba todo el tráfico. Busca un paciente, abre 2 o 3 estudios y presiona Enter en la terminal. Al final te dice si vio una API JSON y deja estos archivos en `descubrimiento/`:
   - `resumen_red.txt`: método, ruta y forma del JSON, **sin valores** (sí se puede compartir).
   - `dom.txt`: estructura de la página **sin texto** (sí se puede compartir).
   - `red.har`: el tráfico completo. **Tiene datos de pacientes: no lo compartas.**

   Si hay API, pásame `resumen_red.txt` y agrego un lector por API en `zb/portal.py` con la misma interfaz, así que el resto no cambia. Si no la hay, se queda el modo navegador. Si algún selector no coincide con el portal real, se ajusta en `portal_sel.json` (mismas claves que `SEL` en `zb/portal.py`) sin tocar el código.

2. **Prueba contra la copia del Sheet** (pon su ID en `SHEET_ID_PRUEBA`):
   ```
   python zambrabot.py --prueba --simular --ver     # navegador visible, no escribe
   python zambrabot.py --prueba                     # escribe en la copia
   python zambrabot.py --prueba --verificar 202,212,443
   ```
   `--verificar` vuelve a leer esas camas en el portal y compara cada valor con su celda del Sheet. Imprime `Cama 202 (JPL): 18/18 coinciden` o la lista de diferencias con su celda (ej. `TP: Sheet=(vacío) portal=13.1 [B59]`). Si algo no coincide, termina con código 1.

3. Si todo coincide, quita `--prueba`.

## Opciones

| | |
|---|---|
| `--prueba` | usa `SHEET_ID_PRUEBA` |
| `--sheet ID` | usa otro Sheet (por ejemplo, el censo de otro día) |
| `--simular` | lee todo y muestra el resumen, pero no escribe nada |
| `--camas 202,212` | procesa solo esas camas |
| `--verificar 202,212,443` | compara el Sheet contra el portal |
| `--una-lectura` | se salta la doble lectura (más rápido) |
| `--ver` | muestra el navegador |

Códigos de salida: 0 = bien; 1 = hubo diferencias al releer o al verificar.

## Programarlo para que corra solo

La PC tiene que estar encendida y con sesión iniciada.

**Windows (Programador de tareas):** en una terminal, desde la carpeta `zambrabot`:
```
schtasks /Create /TN "Zambrabot" /SC HOURLY /MO 2 /ST 07:00 ^
  /TR "\"%CD%\.venv\Scripts\python.exe\" \"%CD%\zambrabot.py\" >> \"%CD%\salida\log.txt\" 2>&1"
```
Así corre cada 2 horas desde las 7:00. Para quitarlo: `schtasks /Delete /TN "Zambrabot" /F`. Para pausarlo en los días que no estás de guardia: Programador de tareas → Zambrabot → Deshabilitar.

**Mac / Linux (cron):** `crontab -e` y agrega:
```
0 7-21/2 * * * cd /ruta/a/zambrabot && .venv/bin/python zambrabot.py >> salida/log.txt 2>&1
```
(cada 2 horas, de 7:00 a 21:00). En Mac, dale "Acceso total al disco" a `cron` si no corre.

El log también contiene solo camas e iniciales.

## Pruebas

```
pip install pytest
python -m pytest -q tests
```
Las pruebas usan datos ficticios: un portal falso local, para probar el login, la búsqueda sin acentos, los pacientes en paralelo, la doble lectura y la limpieza de valores, y un Google Sheet simulado en memoria, para probar la columna nueva, que no duplique, EXTRAS, la escritura en 2 llamadas, el PNG, que el resumen no tenga nombres y `--verificar`.

## Archivos

```
zambrabot.py      el comando
zb/portal.py      portal (navegador + --descubrir); selectores en SEL
zb/censo.py       CENSO, pestaña de cada cama, plan de columnas y EXTRAS
zb/valores.py     limpieza de valores, alias portal→fila, secciones, fechas
zb/sheets.py      Google Sheets: lectura y escritura en lote
zb/imagenes.py    PNG con marca de agua
zb/nombres.py     variantes de búsqueda, iniciales
```
````

## `zambrabot/requirements.txt`

````text
playwright>=1.45
google-api-python-client>=2.100
google-auth-oauthlib>=1.2
python-dotenv>=1.0
pillow>=10.0
````

## `zambrabot/.env.example`

````bash
# Copia este archivo como .env y llénalo. El .env NO se sube a git.

# Portal Resultados iPLUS (cuenta compartida de "EMIS Cardiología")
PORTAL_URL=https://resultados.tecsalud.mx
PORTAL_USUARIO=
PORTAL_PASSWORD=

# Google Sheets: el ID es lo que va entre /d/ y /edit en el link
SHEET_ID=
SHEET_ID_PRUEBA=
# Archivo OAuth descargado de Google Cloud (ver README)
GOOGLE_CREDENCIALES=credentials.json

# Opcionales
PARALELO=4          # pacientes leídos a la vez
DIAS_MAX=7          # cuántos días hacia atrás buscar como máximo
CARPETA_PNG=salida/png
# CHROMIUM_PATH=    # solo si usas un Chrome/Chromium propio
````

## `zambrabot/.gitignore`

````bash
.env
credentials.json
token.json
salida/
descubrimiento/
portal_sel.json
__pycache__/
.pytest_cache/
````

## `zambrabot/zambrabot.py`

````python
#!/usr/bin/env python3
"""Zambrabot: labs del portal Resultados iPLUS -> censo de Cardiología.

    python zambrabot.py               corrida normal (escribe en SHEET_ID)
    python zambrabot.py --prueba      escribe en SHEET_ID_PRUEBA (copia)
    python zambrabot.py --simular     lee todo y muestra el plan, no escribe
    python zambrabot.py --verificar 202,212,443   compara Sheet vs portal
    python zambrabot.py --descubrir   graba la pestaña Network del portal

En pantalla solo aparecen camas e iniciales."""
from __future__ import annotations

import argparse
import asyncio
import os
import sys
from datetime import datetime
from pathlib import Path

from dotenv import load_dotenv

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))

from zb import portal as zportal  # noqa: E402
from zb.censo import (Pestana, PlanCama, col_letra, elegir_pestana, leer_censo,  # noqa: E402
                      planear, titulo_nueva_pestana)
from zb.imagenes import generar_png  # noqa: E402
from zb.nombres import normalizar  # noqa: E402
from zb.valores import encabezado, fecha_de_encabezado, secciones_de_estudio  # noqa: E402


def env(nombre: str, defecto: str | None = None, requerido: bool = True) -> str:
    v = os.getenv(nombre, defecto)
    if requerido and not v:
        raise SystemExit(f"Falta {nombre} en .env (ver .env.example)")
    return v or ""


def args():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--prueba", action="store_true", help="usar SHEET_ID_PRUEBA")
    ap.add_argument("--sheet", help="ID del Sheet (sobrescribe .env)")
    ap.add_argument("--simular", action="store_true", help="no escribir nada en el Sheet")
    ap.add_argument("--camas", help="solo estas camas, ej. 202,212")
    ap.add_argument("--verificar", metavar="CAMAS", help="comparar Sheet vs portal en estas camas")
    ap.add_argument("--descubrir", action="store_true", help="grabar tráfico del portal (DevTools/Network)")
    ap.add_argument("--una-lectura", action="store_true", help="no hacer la doble lectura")
    ap.add_argument("--ver", action="store_true", help="mostrar el navegador")
    return ap.parse_args()


def ultima_fecha(pe: Pestana, hoy: datetime) -> datetime | None:
    fechas = [fecha_de_encabezado(t, hoy) for t in pe.fila2[1:] if str(t).strip()]
    fechas = [f for f in fechas if f]
    return max(fechas) if fechas else None


async def principal(a) -> int:
    load_dotenv(AQUI / ".env")
    url = env("PORTAL_URL", "https://resultados.tecsalud.mx")
    usuario, password = env("PORTAL_USUARIO"), env("PORTAL_PASSWORD")
    zportal.cargar_selectores(AQUI / "portal_sel.json")

    if a.descubrir:
        r = await zportal.descubrir(url, usuario, password, AQUI / "descubrimiento")
        print(f"Listo: {r}")
        print("Hay API JSON: SÍ" if zportal.hay_api(r) else
              "No vi respuestas JSON: se queda el modo navegador (Playwright).")
        print("resumen_red.txt y dom.txt no tienen valores de pacientes; red.har SÍ, no lo compartas.")
        return 0

    from zb.sheets import Libro, conectar
    sheet_id = a.sheet or (env("SHEET_ID_PRUEBA") if a.prueba else env("SHEET_ID"))
    api = conectar(AQUI / env("GOOGLE_CREDENCIALES", "credentials.json"), AQUI / "token.json")
    libro = Libro(api, sheet_id)
    hoy = datetime.now()

    pacientes, avisos_censo = leer_censo(libro.leer_censo())
    filtro = a.verificar or a.camas
    if filtro:
        quiero = {c.strip() for c in filtro.split(",")}
        pacientes = [p for p in pacientes if p.cama in quiero]

    titulos_cama = [t for t in libro.hojas if t[:3].isdigit()]
    pestanas = libro.leer_pestanas(titulos_cama)
    if "202" not in pestanas:
        raise SystemExit("No encontré la pestaña 202 (plantilla)")

    # ---- pestaña de cada paciente (creando la que falte, copia de la 202)
    estructura_nuevas: list[dict] = []
    asignadas: dict[str, Pestana] = {}
    b1_por_escribir: dict[str, str] = {}
    siguiente_id = max(p["sheetId"] for p in libro.hojas.values()) + 1
    existentes = set(libro.hojas)
    for p in pacientes:
        pe, motivo = elegir_pestana(p.cama, p, pestanas)
        if pe:
            asignadas[p.cama] = pe
            if motivo == "b1_vacio":
                b1_por_escribir[p.cama] = p.nombre
            continue
        if a.verificar:
            continue
        titulo = titulo_nueva_pestana(p.cama, hoy, existentes)
        existentes.add(titulo)
        base = pestanas["202"]
        orden = sorted([t for t in libro.hojas if t[:3].isdigit()] + [titulo], key=lambda t: (t[:3], t))
        vecina = orden[orden.index(titulo) - 1] if orden.index(titulo) else None
        indice = libro.hojas[vecina]["index"] + 1 if vecina in libro.hojas else 2
        estructura_nuevas += libro.solicitudes_pestana_nueva(base, titulo, siguiente_id, indice, p.nombre)
        nueva = Pestana(titulo=titulo, sheet_id=siguiente_id, filas_grid=base.filas_grid,
                        columnas_grid=base.columnas_grid, col_a=base.col_a, fila2=[base.fila2[0] if base.fila2 else "Fecha"],
                        b1=p.nombre)
        pestanas[titulo] = nueva
        asignadas[p.cama] = nueva
        avisos_censo.append(f"Cama {p.cama} ({p.iniciales}): pestaña nueva '{titulo}' (copia de la 202)")
        siguiente_id += 1

    # ---- leer portal en paralelo
    trabajo = []
    for p in pacientes:
        if p.cama not in asignadas:
            continue
        desde = zportal.rango_busqueda(ultima_fecha(asignadas[p.cama], hoy), p.ingreso, hoy,
                                       int(env("DIAS_MAX", "7")))
        trabajo.append((p, desde))
    print(f"Leyendo {len(trabajo)} pacientes del portal ({env('PARALELO', '4')} en paralelo)...")
    async with zportal.PortalUI(url, usuario, password, headless=not a.ver,
                                paralelo=int(env("PARALELO", "4")),
                                carpeta_debug=AQUI / "salida" / "errores") as portal:
        lecturas = await portal.leer_varios(trabajo, hoy, doble=not a.una_lectura)

    if a.verificar:
        return verificar(lecturas, asignadas, libro)

    # ---- planear
    planes: list[PlanCama] = []
    for lec in lecturas:
        p = lec.paciente
        if not lec.encontrado:
            continue
        plan = planear(asignadas[p.cama], p, lec.estudios, hoy)
        if p.cama in b1_por_escribir and not plan.vacio:
            plan.celdas[(1, 1)] = b1_por_escribir[p.cama]
        plan.avisos += lec.avisos
        planes.append(plan)

    estructura = estructura_nuevas + libro.solicitudes_estructura(planes, pestanas)
    datos = libro.datos_valores([pl for pl in planes if not pl.vacio])

    # ---- escribir (una sola vez, en lote)
    malos: list[str] = []
    if a.simular:
        print("\n[SIMULACIÓN] No se escribió nada en el Sheet.")
    elif datos or estructura_nuevas:
        libro.escribir(estructura, datos)
        malos = libro.verificar_escrito(datos)

    # ---- imágenes
    carpeta_png = AQUI / env("CARPETA_PNG", "salida/png", requerido=False) / hoy.strftime("%Y-%m-%d")
    pngs = [generar_png(carpeta_png, pl.cama, pl.iniciales, pl.muestras) for pl in planes if pl.muestras]

    resumen(lecturas, planes, avisos_censo, malos, pngs, carpeta_png, a.simular)
    return 1 if malos else 0


def verificar(lecturas, asignadas, libro) -> int:
    """Compara, para cada muestra del portal, el valor del Sheet en la columna
    con ese encabezado. Solo muestra cama, iniciales, analito y valores."""
    print("\n=== VERIFICACIÓN Sheet vs portal ===")
    from zb.sheets import _rango
    titulos = sorted({pe.titulo for pe in asignadas.values()})
    hoja = {}
    for t, grid in zip(titulos, libro.valores([_rango(t, "A1:ZZ600") for t in titulos])):
        for r, fila in enumerate(grid, start=1):
            for j, v in enumerate(fila):
                hoja[(t, r, j)] = str(v)
    fallas = 0
    for lec in lecturas:
        p = lec.paciente
        pe = asignadas.get(p.cama)
        if not lec.encontrado or not pe:
            print(f"Cama {p.cama} ({p.iniciales}): no se encontró en el portal")
            continue
        from zb.valores import Plantilla
        plantilla = Plantilla.desde_columna_a(pe.col_a)
        cols = {str(t).strip(): j for j, t in enumerate(pe.fila2) if str(t).strip()}
        total = ok = 0
        difs = []
        for e in lec.estudios:
            j = cols.get(encabezado(e.fecha)) or cols.get(e.fecha.strftime("%d/%m"))
            if j is None:
                difs.append(f"  {encabezado(e.fecha)} {e.codigo}: no hay columna en el Sheet")
                continue
            usadas: set[int] = set()
            for analito, v in e.valores:
                r = plantilla.fila_para(analito, secciones_de_estudio(e.codigo, e.titulo), usadas)
                if r is None and plantilla.fila_extras:            # buscar en EXTRAS
                    lab = normalizar(analito)
                    r = next((f for f, t in plantilla.filas.items()
                              if f > plantilla.fila_extras and t == lab), None)
                if r is None:
                    difs.append(f"  {encabezado(e.fecha)} {analito}: no está en el Sheet (ni en EXTRAS)")
                    continue
                usadas.add(r)
                total += 1
                celda = hoja.get((pe.titulo, r, j), "")
                if celda == v:
                    ok += 1
                else:
                    difs.append(f"  {encabezado(e.fecha)} {analito}: Sheet={celda or '(vacío)'} portal={v} "
                                f"[{col_letra(j)}{r}]")
        fallas += len(difs)
        print(f"Cama {p.cama} ({p.iniciales}): {ok}/{total} coinciden")
        for d in difs:
            print(d)
    return 1 if fallas else 0


def resumen(lecturas, planes, avisos_censo, malos, pngs, carpeta_png, simulado) -> None:
    print("\n" + "=" * 60)
    print(f"ZAMBRABOT · {datetime.now():%d/%m/%Y %H:%M}" + ("  (SIMULACIÓN)" if simulado else ""))
    print("=" * 60)
    act = [pl for pl in planes if not pl.vacio]
    print("\nACTUALIZADAS:" if act else "\nACTUALIZADAS: ninguna (sin labs nuevos)")
    for pl in sorted(act, key=lambda x: x.cama):
        print(f"  Cama {pl.cama} ({pl.iniciales}): {', '.join(pl.columnas_nuevas)}")
    sin_nuevo = [pl for pl in planes if pl.vacio]
    if sin_nuevo:
        print("\nSIN LABS NUEVOS: " + ", ".join(f"{pl.cama} ({pl.iniciales})" for pl in sorted(sin_nuevo, key=lambda x: x.cama)))
    nf = [lec.paciente for lec in lecturas if not lec.encontrado]
    print("\nNO ENCONTRADOS EN EL PORTAL:" + ("" if nf else " ninguno"))
    for p in sorted(nf, key=lambda x: x.cama):
        print(f"  Cama {p.cama} ({p.iniciales})")
    ex = [pl for pl in act if pl.extras]
    print("\nA EXTRAS (amarillo):" + ("" if ex else " nada"))
    for pl in ex:
        print(f"  Cama {pl.cama} ({pl.iniciales}): {'; '.join(pl.extras)}")
    av = [(pl.cama, pl.iniciales, x) for pl in planes for x in pl.avisos]
    av += [(lec.paciente.cama, lec.paciente.iniciales, x) for lec in lecturas if not lec.encontrado for x in lec.avisos]
    if av or avisos_censo:
        print("\nAVISOS:")
        for x in avisos_censo:
            print(f"  {x}")
        for cama, ini, x in av:
            print(f"  Cama {cama} ({ini}): {x}")
    if malos:
        print(f"\n¡OJO! {len(malos)} celdas no coinciden al releer: {', '.join(malos[:20])}")
    elif act and not simulado:
        print("\nVerificación: todo lo escrito se releyó y coincide.")
    if pngs:
        print(f"\nPNG ({len(pngs)}): {carpeta_png}")


if __name__ == "__main__":
    sys.exit(asyncio.run(principal(args())))
````

## `zambrabot/zb/__init__.py`

````python
````

## `zambrabot/zb/modelo.py`

````python
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime


@dataclass
class Estudio:
    """Un estudio (tarjeta) del portal: LABHEM, LABQUI, ..."""
    codigo: str
    titulo: str
    fecha: datetime                      # "Fecha de creación"
    estatus: str = ""                    # Validada / Parcialmente validada
    valores: list[tuple[str, str]] = field(default_factory=list)  # (analito, valor limpio)

    @property
    def parcial(self) -> bool:
        return "parcial" in self.estatus.lower()

    def clave(self) -> tuple:
        return (self.codigo, self.fecha, tuple(self.valores))


@dataclass
class Paciente:
    cama: str
    nombre: str                          # solo se usa para buscar; nunca se imprime
    ingreso: datetime | None = None

    @property
    def iniciales(self) -> str:
        from .nombres import iniciales
        return iniciales(self.nombre)


@dataclass
class Lectura:
    paciente: Paciente
    encontrado: bool = False
    estudios: list[Estudio] = field(default_factory=list)
    avisos: list[str] = field(default_factory=list)   # sin nombres ni diagnósticos
````

## `zambrabot/zb/nombres.py`

````python
"""Nombres de pacientes: separar en nombres/apellidos, generar variantes de
búsqueda e iniciales. Nada de aquí imprime nombres completos."""
from __future__ import annotations

import re
import unicodedata

# Partículas que forman parte de un apellido compuesto ("De la Garza", "del Río").
PARTICULAS = {"de", "del", "la", "las", "los", "y", "san", "santa", "van", "von", "di", "da"}


def sin_acentos(texto: str) -> str:
    nfkd = unicodedata.normalize("NFKD", texto)
    return "".join(c for c in nfkd if not unicodedata.combining(c))


def normalizar(texto: str) -> str:
    """Mayúsculas, sin acentos, sin signos, espacios simples."""
    t = sin_acentos(str(texto)).upper()
    t = re.sub(r"[^A-Z0-9%#/ ]+", " ", t)
    return re.sub(r"\s+", " ", t).strip()


def _agrupar_apellidos(tokens: list[str]) -> list[list[str]]:
    """Agrupa tokens desde el final para que las partículas se peguen al
    apellido que sigue: ['Rosa','Elena','De','la','Garza','Soto'] ->
    [['Rosa'],['Elena'],['De','la','Garza'],['Soto']]."""
    grupos: list[list[str]] = []
    i = len(tokens) - 1
    while i >= 0:
        grupo = [tokens[i]]
        i -= 1
        while i >= 0 and tokens[i].lower() in PARTICULAS:
            grupo.insert(0, tokens[i])
            i -= 1
        grupos.insert(0, grupo)
    return grupos


def separar(nombre_completo: str) -> tuple[str, str, str]:
    """(nombres, apellido_paterno, apellido_materno). Supone que los dos
    últimos grupos son apellidos."""
    tokens = nombre_completo.split()
    if len(tokens) <= 1:
        return (nombre_completo.strip(), "", "")
    grupos = _agrupar_apellidos(tokens)
    if len(grupos) == 2:
        return (" ".join(grupos[0]), " ".join(grupos[1]), "")
    nombres = " ".join(t for g in grupos[:-2] for t in g)
    return (nombres, " ".join(grupos[-2]), " ".join(grupos[-1]))


def variantes_busqueda(nombre_completo: str) -> list[tuple[str, str, str]]:
    """Orden de la skill: tal cual -> sin acentos -> variantes del apellido
    -> solo el nombre. Sin repetidos."""
    n, p, m = separar(nombre_completo)
    candidatos = [
        (n, p, m),
        (sin_acentos(n), sin_acentos(p), sin_acentos(m)),
        # solo paterno (pacientes registrados sin materno o con otro materno)
        (sin_acentos(n), sin_acentos(p), ""),
        # solo materno como paterno (apellidos invertidos)
        (sin_acentos(n), sin_acentos(m), ""),
        # primer nombre + paterno
        (sin_acentos(n.split()[0]) if n else "", sin_acentos(p), ""),
        # solo nombre(s)
        (sin_acentos(n), "", ""),
    ]
    vistos, salida = set(), []
    for c in candidatos:
        clave = tuple(x.strip().lower() for x in c)
        if not any(clave) or clave in vistos:
            continue
        vistos.add(clave)
        salida.append(tuple(x.strip() for x in c))
    return salida


def iniciales(nombre_completo: str) -> str:
    tokens = [t for t in nombre_completo.split() if t.lower() not in PARTICULAS]
    return "".join(sin_acentos(t)[0].upper() for t in tokens if t)


def mismo_paciente(nombre_censo: str, nombre_portal: str) -> bool:
    """¿El nombre que regresa el portal corresponde al del censo?
    Pide al menos 2 palabras en común y que una sea apellido."""
    a = set(normalizar(nombre_censo).split()) - {p.upper() for p in PARTICULAS}
    b = set(normalizar(nombre_portal).split()) - {p.upper() for p in PARTICULAS}
    comunes = a & b
    if len(comunes) < 2:
        return False
    _, p, m = separar(nombre_censo)
    apellidos = set(normalizar(p + " " + m).split())
    return bool(comunes & apellidos)
````

## `zambrabot/zb/valores.py`

````python
"""Limpieza de valores del portal y mapeo analito -> fila de la plantilla."""
from __future__ import annotations

import re
from dataclasses import dataclass, field
from datetime import datetime

from .nombres import normalizar

# ---------------------------------------------------------------- valores ---

_ANOTACIONES = re.compile(
    r"\b(anormal|cr[ií]tico|critico)\s+(por\s+)?(encima|debajo|arriba|abajo)\b"
    r"(\s*\((num[eé]rico|texto)\))?",
    re.IGNORECASE,
)
_SUELTAS = re.compile(r"^\s*(normal|anormal|cr[ií]tico)\s*$", re.IGNORECASE)


def limpiar_valor(crudo: str) -> str | None:
    """Quita 'Anormal/Crítico por encima/debajo (Numérico)' y regresa el valor
    como texto. None si no hay valor (vacío o NA)."""
    if crudo is None:
        return None
    v = _ANOTACIONES.sub("", str(crudo))
    v = re.sub(r"\(\s*(num[eé]rico|texto)\s*\)", "", v, flags=re.IGNORECASE)
    v = re.sub(r"\s+", " ", v).strip(" \t-|")
    if not v or _SUELTAS.match(v) or v.upper() in {"NA", "N/A", "N.A.", "--"}:
        return None
    return v


# --------------------------------------------------------------- secciones ---
# Encabezados de sección en la columna A de la plantilla (pestaña 202).
SECCIONES = {
    "HEM": ["BIOMETRIA HEMATICA"],
    "QUI": ["PB24"],
    "COA": ["COAGULACION"],
    "VERIFY": ["VERIFY NOW"],
    "GA": ["GA"],
    "GV": ["GV"],
    "BIO": ["BIOMARCADORES"],
    "AISL": ["AISLAMIENTOS"],
    "LIP": ["P DE LIPIDOS"],
    "TIR": ["PERFIL TIROIDEO"],
    "EGO": ["EGO"],
    "FE": ["PERFIL DE HIERRO"],
    "CHOQUE": ["CHOQUE CARDIOGENICO"],
    "EXTRAS": ["EXTRAS"],
}


def secciones_de_estudio(codigo: str, titulo: str) -> list[str]:
    """Secciones donde buscar primero, según código y nombre del estudio.
    Si el analito no está ahí, se busca en toda la plantilla (si el nombre
    es único) y si no, va a EXTRAS."""
    c = (codigo or "").upper()
    t = normalizar(titulo or "")
    if "VENOS" in t:
        return ["GV"]
    if "ARTERIAL" in t:
        return ["GA"]
    if "ORINA" in t or "EGO" in t.split() or c.startswith("LABURI") or c == "LABEGO":
        return ["EGO"]
    if "LIPID" in t:
        return ["LIP", "QUI"]
    if "TIROID" in t:
        return ["TIR"]
    if "HIERRO" in t or "FERRITINA" in t:
        return ["FE", "QUI"]
    tabla = {
        "LABHEM": ["HEM"],
        "LABQUI": ["QUI", "BIO", "LIP", "FE"],
        "LABCOA": ["COA"],
        "LABEAB": ["GA", "GV"],   # equilibrio ácido-base; el título decide arriba
        "LABINM": ["BIO", "TIR", "FE"],
    }
    return tabla.get(c, ["BIO", "QUI"])


# Nombre en el portal -> posibles etiquetas en la columna A (ya normalizadas).
# Se prueban en orden; también se intenta siempre la etiqueta idéntica.
ALIAS = {
    "LEUCOCITOS": ["LEU", "LEUCOCITOS"],
    "ERITROCITOS": ["ERIT", "ERITROCITOS"],
    "HEMOGLOBINA": ["HB", "HEMOGLOBINA", "HEMOGLOBINA TOTAL"],
    "HEMATOCRITO": ["HTC", "HEMATOCRITO"],
    "PLAQUETAS": ["PLT"],
    "VOLUMEN CORPUSCULAR MEDIO": ["VCM"],
    "VOLUMEN GLOBULAR MEDIO": ["VCM"],
    "HEMOGLOBINA CORPUSCULAR MEDIA": ["HB C M"],
    "CONCENTRACION MEDIA DE HEMOGLOBINA CORPUSCULAR": ["CMHC"],
    "CONCENTRACION DE HEMOGLOBINA CORPUSCULAR MEDIA": ["CMHC"],
    "ANCHO DE DISTRIBUCION ERITROCITARIA": ["RDW"],
    "RDW CV": ["RDW"],
    "VOLUMEN PLAQUETARIO MEDIO": ["MPV"],
    "NEUTROFILOS %": ["NEU %"], "NEUTROFILOS": ["NEU %"],
    "LINFOCITOS %": ["LINF %"], "LINFOCITOS": ["LINF %"],
    "MONOCITOS %": ["MON %"], "MONOCITOS": ["MON %"],
    "EOSINOFILOS %": ["EOS %"], "EOSINOFILOS": ["EOS %"],
    "BASOFILOS %": ["BAS %"], "BASOFILOS": ["BAS %"],
    "GRANULOCITOS INMADUROS %": ["GRAN INM %"], "GRANULOCITOS INMADUROS": ["GRAN INM %"],
    "NEUTROFILOS #": ["NEU #"], "NEUTROFILOS ABSOLUTOS": ["NEU #"],
    "LINFOCITOS #": ["LINF #"], "LINFOCITOS ABSOLUTOS": ["LINF #"],
    "MONOCITOS #": ["MON #"], "MONOCITOS ABSOLUTOS": ["MON #"],
    "EOSINOFILOS #": ["EOS #"], "EOSINOFILOS ABSOLUTOS": ["EOS #"],
    "BASOFILOS #": ["BAS #"], "BASOFILOS ABSOLUTOS": ["BAS #"],
    "GRANULOCITOS INMADUROS #": ["GRAN INM #"],
    "NITROGENO UREICO": ["BUN"], "NITROGENO UREICO BUN": ["BUN"],
    "RELACION BUN/CREATININA": ["BUN/CR"],
    "ALBUMINA/GLOBULINA": ["ALBUMINA/GLOBULINA"], "RELACION A/G": ["ALBUMINA/GLOBULINA"],
    "PROTEINAS TOTALES": ["PROTEINAS"],
    "ASPARTATO AMINOTRANSFERASA": ["AST"], "TGO": ["AST"], "AST TGO": ["AST"],
    "ALANINO AMINOTRANSFERASA": ["ALT"], "TGP": ["ALT"], "ALT TGP": ["ALT"],
    "FOSFATASA ALCALINA": ["FA"],
    "DESHIDROGENASA LACTICA": ["DHL"], "LDH": ["DHL"],
    "CLORURO": ["CLORO"], "CLORO": ["CLORO"],
    "CALCIO SERICO": ["CALCIO"],
    "TIEMPO DE TROMBOPLASTINA PARCIAL": ["TIEMPO PARCIAL DE TROMBOPLASTINA"],
    "TTP": ["TIEMPO PARCIAL DE TROMBOPLASTINA"], "TPT": ["TIEMPO PARCIAL DE TROMBOPLASTINA"],
    "TP": ["TIEMPO DE PROTROMBINA"],
    "TT": ["TIEMPO DE TROMBINA"],
    "PH": ["PH"],
    "SODIO": ["SODIO", "NA"],
    "POTASIO": ["POTASIO", "K"],
    "CALCIO IONIZADO": ["CALCIO IONICO"],
    "SATURACION DE O2": ["SAT O2"], "SATURACION DE OXIGENO": ["SAT O2"], "SO2": ["SAT O2"],
    "EXCESO DE BASE": ["EXCESO DE BASE"], "BE": ["EXCESO DE BASE"], "BEECF": ["EXCESO DE BASE"],
    "BICARBONATO": ["HCO3"], "HCO3 ACT": ["HCO3"],
    "CO2 TOTAL": ["CO2T"], "TCO2": ["CO2T"],
    "ACIDO LACTICO": ["LACTATO"],
    "OXIHEMOGLOBINA": ["O2HB"], "DESOXIHEMOGLOBINA": ["HHB"],
    "CARBOXIHEMOGLOBINA": ["COHB"], "METAHEMOGLOBINA": ["METHB"],
    "CREATINFOSFOQUINASA": ["CPK"], "CK TOTAL": ["CPK"], "CREATIN CINASA": ["CPK"],
    "CK MB": ["CK MB"], "CPK MB": ["CK MB"],
    "TROPONINA T ULTRASENSIBLE": ["CTNT"], "TROPONINA T": ["CTNT"],
    "TROPONINA I": ["CTNI"], "TROPONINA I ULTRASENSIBLE": ["CTNI"],
    "DIMERO D": ["DIMERO D"],
    "PEPTIDO NATRIURETICO TIPO B": ["BNP"],
    "NT PROBNP": ["NT PROBNP"], "PRO BNP": ["NT PROBNP"], "NT PRO BNP": ["NT PROBNP"],
    "PROTEINA C REACTIVA": ["PCR"], "PROTEINA C REACTIVA ULTRASENSIBLE": ["PCR"],
    "VELOCIDAD DE SEDIMENTACION GLOBULAR": ["VSG"],
    "PROCALCITONINA": ["PROCAL"],
    "HEMOGLOBINA GLICOSILADA": ["HBA1C"], "HBA1C": ["HBA1C"],
    "COLESTEROL HDL": ["HDL"], "COLESTEROL LDL": ["LDL"],
    "TIROXINA LIBRE": ["T4 LIBRE"], "TRIYODOTIRONINA LIBRE": ["T3 LIBRE"],
    "HORMONA ESTIMULANTE DE TIROIDES": ["TSH"],
    "CAPACIDAD TOTAL DE FIJACION DE HIERRO": ["TIBC"],
    "PORCENTAJE DE SATURACION DE TRANSFERRINA": ["% SAT TRANSFERRINA"],
    "DENSIDAD": ["DENSIDAD URINARIA"],
    "PROTEINAS": ["PROTEINAS"],
    "ESTERASA LEUCOCITARIA": ["LEUCOCITOS ESTERASA"],
    "HEMOGLOBINA EN ORINA": ["ERITROCITOS"], "SANGRE": ["ERITROCITOS"],
    "CELULAS EPITELIALES": ["CELULAS EPITELIALES"],
    "UROBILINOGENO": ["UROBILINOGENO"],
}


def etiqueta(texto: str) -> str:
    """Normaliza una etiqueta de la columna A: quita sufijos '_2' y puntos."""
    t = normalizar(texto)
    t = re.sub(r"\s+\d$", "", t.replace("_", " ")).strip()  # 'SODIO 2' -> 'SODIO'
    return t


@dataclass
class Plantilla:
    """Columna A de una pestaña de cama, con secciones detectadas."""
    filas: dict[int, str]                       # fila (1-based) -> etiqueta normalizada
    crudas: dict[int, str]                      # fila -> texto original
    secciones: dict[str, tuple[int, int]] = field(default_factory=dict)  # (ini, fin)
    fila_extras: int | None = None

    @classmethod
    def desde_columna_a(cls, col_a: list[str]) -> "Plantilla":
        crudas = {i + 1: (v or "") for i, v in enumerate(col_a)}
        filas = {r: etiqueta(v) for r, v in crudas.items() if str(v).strip()}
        p = cls(filas=filas, crudas=crudas)
        encabezados = []
        for r, lab in sorted(filas.items()):
            lab_s = lab.rstrip(":").strip()
            for clave, nombres in SECCIONES.items():
                if lab_s in nombres and clave not in [c for c, _ in encabezados]:
                    encabezados.append((clave, r))
                    break
        encabezados.sort(key=lambda x: x[1])
        ultimo = max(crudas) if crudas else 0
        for i, (clave, r) in enumerate(encabezados):
            fin = encabezados[i + 1][1] - 1 if i + 1 < len(encabezados) else ultimo
            p.secciones[clave] = (r + 1, fin)
            if clave == "EXTRAS":
                p.fila_extras = r
        return p

    def _buscar_en(self, candidatos: list[str], ini: int, fin: int, usadas: set[int]) -> int | None:
        for cand in candidatos:
            for r in range(ini, fin + 1):
                if r in usadas:
                    continue
                if self.filas.get(r) == cand:
                    return r
        return None

    def fila_para(self, analito: str, secciones: list[str], usadas: set[int]) -> int | None:
        """Fila para un analito, o None (-> EXTRAS)."""
        n = etiqueta(analito)
        candidatos = [n] + [etiqueta(a) for a in ALIAS.get(n, [])]
        for s in secciones:
            if s in self.secciones:
                ini, fin = self.secciones[s]
                r = self._buscar_en(candidatos, ini, fin, usadas)
                if r:
                    return r
        # fuera de su sección: solo si la etiqueta es única en la plantilla
        # (evita meter un sodio de gases en química o al revés)
        limite = self.fila_extras or (max(self.filas) if self.filas else 0)
        for cand in candidatos:
            hits = [r for r, lab in self.filas.items() if lab == cand and r < limite and r not in usadas]
            todas = [r for r, lab in self.filas.items() if lab == cand and r < limite]
            if len(todas) == 1 and hits:
                return hits[0]
        return None


# -------------------------------------------------------------- encabezados ---

_ENC = re.compile(r"^\s*(\d{1,2})/(\d{1,2})(?:/(\d{2,4}))?\s*(?:\(\s*(\d{1,2}):(\d{2})\s*\))?\s*$")


def leer_encabezado(texto: str) -> tuple[int, int, int | None, int | None] | None:
    """'12/11 (07:30)' -> (12, 11, 7, 30); '12/11' -> (12, 11, None, None)."""
    m = _ENC.match(str(texto or ""))
    if not m:
        return None
    d, mes, _, h, mi = m.groups()
    return (int(d), int(mes), int(h) if h else None, int(mi) if mi else None)


def encabezado(fecha: datetime) -> str:
    return fecha.strftime("%d/%m (%H:%M)")


def fecha_de_encabezado(texto: str, referencia: datetime) -> datetime | None:
    """Convierte un encabezado a datetime; infiere el año (si el mes queda en el
    futuro respecto a la referencia, es del año anterior)."""
    e = leer_encabezado(texto)
    if not e:
        return None
    d, mes, h, mi = e
    anio = referencia.year - (1 if mes > referencia.month + 1 else 0)
    try:
        return datetime(anio, mes, d, h if h is not None else 0, mi if mi is not None else 0)
    except ValueError:
        return None


_FECHA = re.compile(
    r"(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})[ T,]+(\d{1,2}):(\d{2})(?::\d{2})?\s*([ap]\.?\s?m\.?)?",
    re.IGNORECASE,
)


def leer_fecha_portal(texto: str) -> datetime | None:
    """'25/11/2026 07:31:00 a. m.' -> datetime."""
    m = _FECHA.search(texto or "")
    if not m:
        return None
    d, mes, a, h, mi, ampm = m.groups()
    a, h = int(a), int(h)
    if a < 100:
        a += 2000
    if ampm:
        p = ampm.lower().replace(".", "").replace(" ", "")
        if p == "pm" and h < 12:
            h += 12
        if p == "am" and h == 12:
            h = 0
    try:
        return datetime(a, int(mes), int(d), h, int(mi))
    except ValueError:
        return None
````

## `zambrabot/zb/censo.py`

````python
"""Lógica del censo, sin red: leer la pestaña CENSO, ubicar la pestaña de
cada cama y planear qué celdas escribir. Todo se puede probar sin Google."""
from __future__ import annotations

import re
from collections import defaultdict
from dataclasses import dataclass, field
from datetime import datetime

from .modelo import Estudio, Paciente
from .nombres import mismo_paciente, normalizar
from .valores import Plantilla, encabezado, fecha_de_encabezado, leer_encabezado, secciones_de_estudio

# ------------------------------------------------------------------ CENSO ---


def _fecha_censo(texto: str) -> datetime | None:
    m = re.match(r"\s*(\d{1,2})/(\d{1,2})/(\d{4})", str(texto or ""))
    if not m:
        return None
    try:
        return datetime(int(m.group(3)), int(m.group(2)), int(m.group(1)))
    except ValueError:
        return None


def leer_censo(filas: list[list[str]]) -> tuple[list[Paciente], list[str]]:
    """Devuelve (pacientes activos con cama numérica, avisos).
    Busca la fila de encabezados ('Cama', 'Nombre', 'Egreso'...)."""
    avisos: list[str] = []
    idx = {}
    inicio = None
    for i, fila in enumerate(filas):
        norm = [normalizar(c) for c in fila]
        if "CAMA" in norm and "NOMBRE" in norm:
            idx = {n: j for j, n in enumerate(norm)}
            inicio = i + 1
            break
    if inicio is None:
        raise ValueError("No encontré la fila de encabezados (Cama / Nombre) en CENSO")

    def col(fila, nombre):
        j = idx.get(nombre)
        return (fila[j] if j is not None and j < len(fila) else "").strip()

    pacientes = []
    for fila in filas[inicio:]:
        cama, nombre = col(fila, "CAMA"), col(fila, "NOMBRE")
        if not nombre or not cama:
            continue                                   # filas de sección (UTIA, PISO...)
        if col(fila, "EGRESO"):
            continue                                   # egresado
        if not re.match(r"^\d{3}", cama):
            avisos.append(f"Cama '{cama}': no es cama numerada (UTIM/HD), no se procesa")
            continue
        pacientes.append(Paciente(cama=re.match(r"^\d{3}", cama).group(0), nombre=nombre,
                                  ingreso=_fecha_censo(col(fila, "INGRESO"))))
    return pacientes, avisos


# --------------------------------------------------------- pestaña de cama ---


@dataclass
class Pestana:
    titulo: str
    sheet_id: int
    filas_grid: int
    columnas_grid: int
    col_a: list[str]
    fila2: list[str]          # encabezados (fila 2) desde la columna A
    b1: str = ""              # nombre del paciente

    @property
    def plantilla(self) -> Plantilla:
        return Plantilla.desde_columna_a(self.col_a)


def elegir_pestana(cama: str, paciente: Paciente, pestanas: dict[str, Pestana]) -> tuple[Pestana | None, str]:
    """('202', '202 (12/11)', '443.') -> la pestaña de esa cama cuyo B1 es el
    paciente. Regresa (pestaña|None, motivo)."""
    cands = [p for t, p in pestanas.items() if re.match(rf"^{cama}(\D|$)", t.strip())]
    if not cands:
        return None, "sin_pestana"
    for p in cands:
        if p.b1.strip() and mismo_paciente(paciente.nombre, p.b1):
            return p, "ok"
    vacias = [p for p in cands if not p.b1.strip()]
    if vacias:
        return vacias[0], "b1_vacio"
    return None, "otro_paciente"


def titulo_nueva_pestana(cama: str, hoy: datetime, existentes: set[str]) -> str:
    t = cama if cama not in existentes else f"{cama} ({hoy:%d/%m})"
    n = 2
    while t in existentes:
        t = f"{cama} ({hoy:%d/%m}) {n}"
        n += 1
    return t


# ------------------------------------------------------------------ plan ---


def col_letra(idx0: int) -> str:
    s, n = "", idx0 + 1
    while n:
        n, r = divmod(n - 1, 26)
        s = chr(65 + r) + s
    return s


@dataclass
class PlanCama:
    cama: str
    iniciales: str
    titulo: str
    sheet_id: int
    insertar_columnas: list[int] = field(default_factory=list)   # índices 0-based, en orden
    celdas: dict[tuple[int, int], str] = field(default_factory=dict)  # (fila 1-based, col 0-based) -> texto
    amarillas: list[tuple[int, int]] = field(default_factory=list)    # etiquetas de EXTRAS
    filas_necesarias: int = 0
    columnas_nuevas: list[str] = field(default_factory=list)          # encabezados nuevos
    extras: list[str] = field(default_factory=list)                   # "ANALITO=valor"
    avisos: list[str] = field(default_factory=list)
    muestras: list[tuple[datetime, list[tuple[str, str]]]] = field(default_factory=list)  # para el PNG

    @property
    def vacio(self) -> bool:
        return not self.celdas


def _agrupar_por_hora(estudios: list[Estudio]) -> dict[datetime, list[Estudio]]:
    g: dict[datetime, list[Estudio]] = defaultdict(list)
    for e in estudios:
        g[e.fecha.replace(second=0, microsecond=0)].append(e)
    return dict(sorted(g.items()))


def _es_panel_negativo(e: Estudio) -> bool:
    neg = re.compile(r"^(no detectad[oa]|negativ[oa])$", re.IGNORECASE)
    return len(e.valores) >= 5 and all(neg.match(v.strip()) for _, v in e.valores)


def planear(pestana: Pestana, paciente: Paciente, estudios: list[Estudio], hoy: datetime) -> PlanCama:
    plan = PlanCama(cama=paciente.cama, iniciales=paciente.iniciales,
                    titulo=pestana.titulo, sheet_id=pestana.sheet_id)
    plantilla = pestana.plantilla

    # -- encabezados existentes (fila 2, desde columna B)
    existentes: list[tuple[int, str, datetime | None]] = []
    for j, txt in enumerate(pestana.fila2[1:], start=1):
        if str(txt).strip():
            existentes.append((j, str(txt).strip(), fecha_de_encabezado(txt, hoy)))
    ya = {encabezado(f) for _, t, f in existentes if f and leer_encabezado(t)[2] is not None}
    dias_sin_hora = {(f.day, f.month) for _, t, f in existentes if f and leer_encabezado(t)[2] is None}

    grupos = _agrupar_por_hora(estudios)
    por_dia = defaultdict(int)
    for f in grupos:
        por_dia[(f.day, f.month)] += 1

    nuevas: list[tuple[datetime, list[Estudio]]] = []
    for f, es in grupos.items():
        if encabezado(f) in ya:
            continue                                         # ya cargada: no duplicar
        if (f.day, f.month) in dias_sin_hora:
            if por_dia[(f.day, f.month)] == 1:
                continue                                     # 'DD/MM' sin hora = esa misma muestra
            plan.avisos.append(f"{f:%d/%m}: hay columna sin hora y {por_dia[(f.day, f.month)]} "
                               "muestras ese día; revisar a mano")
            continue
        nuevas.append((f, es))
    if not nuevas:
        return plan

    # -- posiciones finales, ordenadas por fecha de izquierda a derecha
    ultima_col = max([j for j, _, _ in existentes], default=0)
    secuencia = [(f or datetime.min, False, j) for j, _, f in existentes]
    secuencia += [(f, True, None) for f, _ in nuevas]
    # estable: lo existente conserva su orden relativo
    orden_exist = sorted(secuencia, key=lambda x: (x[0], 0 if not x[1] else 1))
    # si lo existente no está ordenado, no lo movemos: solo agregamos al final
    exist_ordenado = [x for x in orden_exist if not x[1]] == [x for x in secuencia if not x[1]]
    if not exist_ordenado:
        plan.avisos.append("columnas existentes fuera de orden; las nuevas van al final")
        orden_exist = [x for x in secuencia if not x[1]] + sorted([x for x in secuencia if x[1]])
    col_de_nueva: dict[datetime, int] = {}
    for pos, (f, es_nueva, _) in enumerate(orden_exist, start=1):
        if es_nueva:
            col_de_nueva[f] = pos
    # Hay columnas vacías entre B y la última con encabezado? Las respetamos:
    # si no hay huecos, pos == índice real; con huecos, insertamos tras la última.
    if ultima_col != len(existentes):
        base = ultima_col
        col_de_nueva = {f: base + i for i, (f, _) in enumerate(sorted(nuevas), start=1)}
        plan.avisos.append("hay columnas sin encabezado en la fila 2; las nuevas van al final")
    plan.insertar_columnas = sorted(col_de_nueva.values())

    # -- filas de EXTRAS
    extras_por_etiqueta: dict[str, int] = {}
    siguiente_extra = None
    if plantilla.fila_extras:
        ini, fin = plantilla.secciones["EXTRAS"]
        for r in range(ini, fin + 1):
            if plantilla.filas.get(r):
                extras_por_etiqueta[plantilla.filas[r]] = r
        ocupadas = [r for r in range(ini, fin + 1) if plantilla.filas.get(r)]
        siguiente_extra = (max(ocupadas) if ocupadas else plantilla.fila_extras) + 1
    else:
        ultima = max(plantilla.filas) if plantilla.filas else 1
        fila_enc = ultima + 2
        plan.celdas[(fila_enc, 0)] = "EXTRAS"
        plan.amarillas.append((fila_enc, 0))
        siguiente_extra = fila_enc + 1

    fila_aisl = None
    if "AISL" in plantilla.secciones:
        fila_aisl = plantilla.secciones["AISL"][0]

    for f, es in nuevas:
        c = col_de_nueva[f]
        plan.celdas[(2, c)] = encabezado(f)
        plan.columnas_nuevas.append(encabezado(f))
        usadas: set[int] = set()
        para_png: list[tuple[str, str]] = []
        for e in es:
            if e.parcial:
                plan.avisos.append(f"{encabezado(f)} {e.codigo}: parcialmente validada")
            if _es_panel_negativo(e) and fila_aisl:
                nota = f"{e.titulo or e.codigo}: todo No detectado"
                previa = plan.celdas.get((fila_aisl, c))
                plan.celdas[(fila_aisl, c)] = f"{previa}; {nota}" if previa else nota
                para_png.append((e.titulo or e.codigo, "todo No detectado"))
                continue
            secs = secciones_de_estudio(e.codigo, e.titulo)
            for analito, valor in e.valores:
                para_png.append((analito, valor))
                r = plantilla.fila_para(analito, secs, usadas)
                if r is None:
                    lab = normalizar(analito)
                    if lab in extras_por_etiqueta:
                        r = extras_por_etiqueta[lab]
                    else:
                        r = siguiente_extra
                        siguiente_extra += 1
                        extras_por_etiqueta[lab] = r
                        plan.celdas[(r, 0)] = analito.strip()
                        plan.amarillas.append((r, 0))
                    plan.extras.append(f"{analito.strip()}={valor}")
                if (r, c) in plan.celdas and plan.celdas[(r, c)] != valor:
                    plan.avisos.append(f"{encabezado(f)} {analito}: dos valores distintos "
                                       f"({plan.celdas[(r, c)]} / {valor}); se deja el primero")
                    continue
                usadas.add(r)
                plan.celdas[(r, c)] = valor
        plan.muestras.append((f, para_png))

    plan.filas_necesarias = max(r for r, _ in plan.celdas)
    return plan
````

## `zambrabot/zb/sheets.py`

````python
"""Google Sheets: lectura en lote y escritura en lote (2 llamadas: estructura
y valores). Los valores se escriben con RAW para que queden como texto."""
from __future__ import annotations

from pathlib import Path

from .censo import Pestana, PlanCama, col_letra

SCOPES = ["https://www.googleapis.com/auth/spreadsheets"]


def _rango(titulo: str, a1: str) -> str:
    return "'" + titulo.replace("'", "''") + "'!" + a1


def conectar(credenciales: Path, token: Path):
    """OAuth de escritorio: la primera vez abre el navegador para autorizar
    con TU cuenta de Google (la que puede editar el censo); luego usa token.json."""
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials
    from google_auth_oauthlib.flow import InstalledAppFlow
    from googleapiclient.discovery import build

    creds = None
    if token.exists():
        creds = Credentials.from_authorized_user_file(str(token), SCOPES)
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
        else:
            if not credenciales.exists():
                raise SystemExit(f"Falta {credenciales}. Ver README, sección 'Google'.")
            flow = InstalledAppFlow.from_client_secrets_file(str(credenciales), SCOPES)
            creds = flow.run_local_server(port=0)
        token.write_text(creds.to_json())
    return build("sheets", "v4", credentials=creds, cache_discovery=False).spreadsheets()


class Libro:
    def __init__(self, api, spreadsheet_id: str):
        self.api = api
        self.id = spreadsheet_id
        self.meta = api.get(spreadsheetId=spreadsheet_id,
                            fields="sheets(properties(sheetId,title,index,gridProperties))").execute()
        self.hojas = {s["properties"]["title"]: s["properties"] for s in self.meta["sheets"]}

    def valores(self, rangos: list[str]) -> list[list[list[str]]]:
        salida = []
        for i in range(0, len(rangos), 100):
            r = self.api.values().batchGet(spreadsheetId=self.id, ranges=rangos[i:i + 100],
                                           valueRenderOption="FORMATTED_VALUE").execute()
            salida += [vr.get("values", []) for vr in r.get("valueRanges", [])]
        return salida

    def leer_censo(self) -> list[list[str]]:
        return self.valores([_rango("CENSO", "A1:Z300")])[0]

    def leer_pestanas(self, titulos: list[str]) -> dict[str, Pestana]:
        rangos = []
        for t in titulos:
            rangos += [_rango(t, "A1:A600"), _rango(t, "2:2"), _rango(t, "B1")]
        vals = self.valores(rangos)
        out = {}
        for k, t in enumerate(titulos):
            col_a, fila2, b1 = vals[3 * k], vals[3 * k + 1], vals[3 * k + 2]
            p = self.hojas[t]
            g = p.get("gridProperties", {})
            out[t] = Pestana(
                titulo=t, sheet_id=p["sheetId"],
                filas_grid=g.get("rowCount", 1000), columnas_grid=g.get("columnCount", 26),
                col_a=[(f[0] if f else "") for f in col_a],
                fila2=fila2[0] if fila2 else [],
                b1=(b1[0][0] if b1 and b1[0] else ""),
            )
        return out

    # ------------------------------------------------------------ escritura --

    def solicitudes_estructura(self, planes: list[PlanCama], pestanas: dict[str, Pestana]) -> list[dict]:
        req: list[dict] = []
        for p in planes:
            if p.vacio:
                continue
            pe = pestanas[p.titulo]
            for c in p.insertar_columnas:                    # ascendente: ver censo.planear
                req.append({"insertDimension": {
                    "range": {"sheetId": p.sheet_id, "dimension": "COLUMNS",
                              "startIndex": c, "endIndex": c + 1},
                    "inheritFromBefore": True}})
            if p.filas_necesarias > pe.filas_grid:
                req.append({"appendDimension": {"sheetId": p.sheet_id, "dimension": "ROWS",
                                                "length": p.filas_necesarias - pe.filas_grid + 5}})
            for (r, c) in p.amarillas:
                req.append({"repeatCell": {
                    "range": {"sheetId": p.sheet_id, "startRowIndex": r - 1, "endRowIndex": r,
                              "startColumnIndex": c, "endColumnIndex": c + 1},
                    "cell": {"userEnteredFormat": {"backgroundColor": {"red": 1, "green": 1, "blue": 0}}},
                    "fields": "userEnteredFormat.backgroundColor"}})
        return req

    def solicitudes_pestana_nueva(self, plantilla: Pestana, titulo: str, nuevo_id: int,
                                  indice: int, nombre: str) -> list[dict]:
        """Duplica la 202 completa (formato, congeladas, anchos) y borra sus
        valores de la columna B en adelante, menos la fila 1 que lleva el nombre."""
        return [
            {"duplicateSheet": {"sourceSheetId": plantilla.sheet_id, "newSheetId": nuevo_id,
                                "insertSheetIndex": indice, "newSheetName": titulo}},
            {"updateCells": {"range": {"sheetId": nuevo_id, "startRowIndex": 1, "startColumnIndex": 1},
                             "fields": "userEnteredValue"}},
            {"updateCells": {"range": {"sheetId": nuevo_id, "startRowIndex": 0, "endRowIndex": 1,
                                       "startColumnIndex": 1, "endColumnIndex": 2},
                             "rows": [{"values": [{"userEnteredValue": {"stringValue": nombre}}]}],
                             "fields": "userEnteredValue"}},
        ]

    def datos_valores(self, planes: list[PlanCama]) -> list[dict]:
        data = []
        for p in planes:
            for (r, c), v in sorted(p.celdas.items()):
                data.append({"range": _rango(p.titulo, f"{col_letra(c)}{r}"), "values": [[str(v)]]})
        return data

    def escribir(self, estructura: list[dict], datos: list[dict]) -> None:
        if estructura:
            self.api.batchUpdate(spreadsheetId=self.id, body={"requests": estructura}).execute()
        if datos:
            # RAW = se guarda exactamente el texto ("1.07" no se vuelve fecha).
            self.api.values().batchUpdate(spreadsheetId=self.id, body={
                "valueInputOption": "RAW", "data": datos}).execute()

    def verificar_escrito(self, datos: list[dict]) -> list[str]:
        """Relee cada celda escrita y regresa las que no coinciden."""
        if not datos:
            return []
        leidos = self.valores([d["range"] for d in datos])
        malos = []
        for d, v in zip(datos, leidos):
            real = v[0][0] if v and v[0] else ""
            if str(real) != str(d["values"][0][0]):
                malos.append(d["range"].split("!")[1])
        return malos
````

## `zambrabot/zb/portal.py`

````python
"""Portal Resultados iPLUS (resultados.tecsalud.mx).

  * `descubrir()`: equivalente a DevTools > Network. Graba el tráfico mientras
    haces una búsqueda y deja un resumen SIN datos de pacientes. Si ahí aparece
    una API JSON, se agrega aquí una clase PortalAPI con esas rutas (misma
    interfaz `leer_varios`) y el resto del script no cambia.
  * PortalUI: Playwright llena la búsqueda, abre cada tarjeta y lee la tabla.
    Los selectores están en SEL y se pueden ajustar en portal_sel.json.

Nada de este módulo imprime nombres: solo cama/iniciales."""
from __future__ import annotations

import asyncio
import json
import os
import re
from datetime import datetime, timedelta
from pathlib import Path
from urllib.parse import urlsplit

from .modelo import Estudio, Lectura, Paciente
from .nombres import mismo_paciente, variantes_busqueda
from .valores import leer_fecha_portal, limpiar_valor

CODIGO = re.compile(r"\bLAB[A-Z]{2,6}\b")

# Selectores por defecto. Se sobrescriben con portal_sel.json si existe.
SEL = {
    "usuario": "input[type=email], input[name*=usu i], input[id*=usu i], input[name*=user i], "
               "input[id*=user i], input[type=text]",
    "password": "input[type=password]",
    "entrar": "button[type=submit], input[type=submit], button:has-text('Ingresar'), "
              "button:has-text('Iniciar'), button:has-text('Entrar')",
    "nombres": r"nombre",
    "paterno": r"apellido\s*paterno|paterno",
    "materno": r"apellido\s*materno|materno",
    "fecha_ini": r"fecha\s*inicial|desde|fecha\s*inicio",
    "fecha_fin": r"fecha\s*final|hasta|fecha\s*fin",
    "buscar": r"buscar|consultar",
    "detalle_filas": "tr",
}


def cargar_selectores(ruta: Path) -> None:
    if ruta.exists():
        SEL.update(json.loads(ruta.read_text(encoding="utf-8")))


# ------------------------------------------------------------ utilidades ----

async def _campo(page, patron: str):
    """Campo por etiqueta, placeholder, name o id (en ese orden)."""
    rx = re.compile(patron, re.IGNORECASE)
    for loc in (page.get_by_label(rx), page.get_by_placeholder(rx)):
        if await loc.count():
            return loc.first
    css = ", ".join(f"input[{a}*='{p}' i]" for a in ("name", "id", "formcontrolname")
                    for p in re.split(r"\W+", patron.split("|")[-1]) if p)
    loc = page.locator(css)
    return loc.first if await loc.count() else None


async def _llenar(page, patron: str, valor: str) -> bool:
    c = await _campo(page, patron)
    if c is None:
        return False
    await c.fill("")
    if valor:
        await c.fill(valor)
    return True


async def _llenar_fecha(page, patron: str, f: datetime) -> None:
    c = await _campo(page, patron)
    if c is None:
        return
    tipo = (await c.get_attribute("type")) or ""
    await c.fill(f.strftime("%Y-%m-%d") if tipo == "date" else f.strftime("%d/%m/%Y"))
    await c.press("Tab")


# Marca con data-zb las "tarjetas": el contenedor más chico que tiene un
# código LABxxx y una fecha.
_JS_TARJETAS = r"""
() => {
  const cod = /\bLAB[A-Z]{2,6}\b/, fec = /\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}/;
  document.querySelectorAll('[data-zb]').forEach(e => e.removeAttribute('data-zb'));
  const todos = [...document.querySelectorAll('body *')].filter(e => {
    const t = e.innerText || ''; return e.offsetParent !== null && cod.test(t) && fec.test(t);
  });
  const minimos = todos.filter(e => !todos.some(o => o !== e && e.contains(o)));
  minimos.forEach((e, i) => e.setAttribute('data-zb', String(i)));
  return minimos.map(e => e.innerText);
}
"""

_JS_FILAS = r"""
(sel) => [...document.querySelectorAll(sel)]
  .filter(r => r.offsetParent !== null)
  .map(r => [...r.querySelectorAll('td,th')].map(c => (c.innerText || '').trim()))
  .filter(c => c.length >= 2)
"""


def _datos_tarjeta(texto: str) -> dict:
    cod = CODIGO.search(texto)
    m = re.search(r"creaci[oó]n\W*([^\n]+)", texto, re.IGNORECASE)
    fecha = leer_fecha_portal(m.group(1)) if m else leer_fecha_portal(texto)
    est = re.search(r"(parcialmente\s+validad[ao]|validad[ao]|pendiente|en\s+proceso)", texto, re.I)
    lineas = [l.strip() for l in texto.splitlines() if l.strip()]
    titulo = ""
    for i, l in enumerate(lineas):
        if cod and cod.group(0) in l:
            resto = l.replace(cod.group(0), "").strip(" -:|")
            titulo = resto or (lineas[i + 1] if i + 1 < len(lineas) else "")
            break
    return {"codigo": cod.group(0) if cod else "", "fecha": fecha, "titulo": titulo,
            "estatus": est.group(1) if est else "", "texto": texto}


def _valores_de_filas(filas: list[list[str]]) -> list[tuple[str, str]]:
    out, vistos = [], set()
    for celdas in filas:
        analito = celdas[0].strip()
        if not analito or re.match(r"^(prueba|analito|estudio|par[aá]metro|resultado)$", analito, re.I):
            continue
        v = limpiar_valor(celdas[1])
        if v is None or (analito, v) in vistos:
            continue
        vistos.add((analito, v))
        out.append((analito, v))
    return out


# --------------------------------------------------------------- PortalUI ---

class PortalUI:
    def __init__(self, url: str, usuario: str, password: str, headless: bool = True,
                 paralelo: int = 4, carpeta_debug: Path | None = None):
        self.url, self.usuario, self.password = url.rstrip("/"), usuario, password
        self.headless, self.paralelo, self.debug = headless, paralelo, carpeta_debug

    async def __aenter__(self):
        from playwright.async_api import async_playwright
        self._pw = await async_playwright().start()
        self.browser = await self._pw.chromium.launch(
            headless=self.headless, executable_path=os.getenv("CHROMIUM_PATH") or None)
        ctx = await self.browser.new_context(locale="es-MX")
        page = await ctx.new_page()
        await self.login(page)
        self.estado = await ctx.storage_state()
        await ctx.close()
        return self

    async def __aexit__(self, *a):
        await self.browser.close()
        await self._pw.stop()

    async def login(self, page) -> None:
        await page.goto(self.url + "/login", wait_until="networkidle")
        await page.locator(SEL["usuario"]).first.fill(self.usuario)
        await page.locator(SEL["password"]).first.fill(self.password)
        await page.locator(SEL["entrar"]).first.click()
        await page.wait_for_load_state("networkidle")
        await page.wait_for_timeout(1000)
        if await page.locator(SEL["password"]).count() and await page.locator(SEL["password"]).first.is_visible():
            raise SystemExit("No pude iniciar sesión en el portal: revisa PORTAL_USUARIO/PORTAL_PASSWORD en .env")

    async def _pagina(self):
        ctx = await self.browser.new_context(locale="es-MX", storage_state=self.estado)
        return ctx, await ctx.new_page()

    async def _buscar(self, page, n: str, p: str, m: str, desde: datetime, hasta: datetime) -> list[dict]:
        if "/login" in page.url or page.url == "about:blank":
            await page.goto(self.url, wait_until="networkidle")
        await _llenar(page, SEL["nombres"], n)
        await _llenar(page, SEL["paterno"], p)
        await _llenar(page, SEL["materno"], m)
        await _llenar_fecha(page, SEL["fecha_ini"], desde)
        await _llenar_fecha(page, SEL["fecha_fin"], hasta)
        await page.get_by_role("button", name=re.compile(SEL["buscar"], re.I)).first.click()
        await page.wait_for_load_state("networkidle")
        await page.wait_for_timeout(800)
        textos = await page.evaluate(_JS_TARJETAS)
        return [dict(_datos_tarjeta(t), idx=i) for i, t in enumerate(textos)]

    async def _abrir(self, page, tarjeta: dict) -> list[tuple[str, str]]:
        antes = {tuple(f) for f in await page.evaluate(_JS_FILAS, SEL["detalle_filas"])}
        url_antes = page.url
        await page.locator(f"[data-zb='{tarjeta['idx']}']").click()
        await page.wait_for_load_state("networkidle")
        await page.wait_for_timeout(600)
        filas = [f for f in await page.evaluate(_JS_FILAS, SEL["detalle_filas"]) if tuple(f) not in antes]
        valores = _valores_de_filas(filas)
        # cerrar: modal -> Escape; página nueva -> atrás; acordeón -> clic otra vez
        if page.url != url_antes:
            await page.go_back(wait_until="networkidle")
            await page.evaluate(_JS_TARJETAS)
        elif await page.locator("[role=dialog]").count():
            await page.keyboard.press("Escape")
        else:
            loc = page.locator(f"[data-zb='{tarjeta['idx']}']")
            if await loc.count():
                await loc.click()
        await page.wait_for_timeout(300)
        return valores

    async def _una_lectura(self, page, pac: Paciente, desde: datetime, hasta: datetime) -> Lectura:
        lec = Lectura(paciente=pac)
        for n, p, m in variantes_busqueda(pac.nombre):
            tarjetas = await self._buscar(page, n, p, m, desde, hasta)
            if not tarjetas:
                continue
            if not p:   # búsqueda solo por nombre: aceptar solo si el nombre coincide
                tarjetas = [t for t in tarjetas if mismo_paciente(pac.nombre, t["texto"])]
                if not tarjetas:
                    continue
            lec.encontrado = True
            for t in tarjetas:
                if not t["codigo"] or not t["fecha"]:
                    continue
                if t["estatus"] and not re.search("validad", t["estatus"], re.I):
                    lec.avisos.append(f"{t['codigo']} {t['fecha']:%d/%m %H:%M}: {t['estatus']} (sin resultados)")
                    continue
                vals = await self._abrir(page, t)
                if vals:
                    lec.estudios.append(Estudio(t["codigo"], t["titulo"], t["fecha"], t["estatus"], vals))
                else:
                    lec.avisos.append(f"{t['codigo']} {t['fecha']:%d/%m %H:%M}: no pude leer valores")
            break
        return lec

    async def leer(self, pac: Paciente, desde: datetime, hasta: datetime, doble: bool = True) -> Lectura:
        ctx, page = await self._pagina()
        try:
            a = await self._una_lectura(page, pac, desde, hasta)
            if not doble or not a.encontrado:
                return a
            # Regla de Rick: segunda lectura y comparar. Solo se queda lo que coincide.
            b = await self._una_lectura(page, pac, desde, hasta)
            claves_b = {e.clave() for e in b.estudios}
            ok = [e for e in a.estudios if e.clave() in claves_b]
            for e in a.estudios:
                if e.clave() not in claves_b:
                    a.avisos.append(f"{e.codigo} {e.fecha:%d/%m %H:%M}: las 2 lecturas no coinciden, no se escribe")
            a.estudios = ok
            return a
        except Exception as ex:  # noqa: BLE001
            if self.debug:
                self.debug.mkdir(parents=True, exist_ok=True)
                await page.screenshot(path=str(self.debug / f"error-cama-{pac.cama}.png"))
            lec = Lectura(paciente=pac)
            lec.avisos.append(f"error leyendo el portal: {type(ex).__name__}")
            return lec
        finally:
            await ctx.close()

    async def leer_varios(self, pacientes: list[tuple[Paciente, datetime]], hasta: datetime,
                          doble: bool = True) -> list[Lectura]:
        sem = asyncio.Semaphore(self.paralelo)

        async def uno(pac, desde):
            async with sem:
                return await self.leer(pac, desde, hasta, doble)
        return await asyncio.gather(*(uno(p, d) for p, d in pacientes))


# -------------------------------------------------------------- descubrir ---

def _forma(obj, prof=0):
    """Estructura de un JSON sin valores (para no exponer datos)."""
    if prof > 4:
        return "…"
    if isinstance(obj, dict):
        return {k: _forma(v, prof + 1) for k, v in list(obj.items())[:40]}
    if isinstance(obj, list):
        return [_forma(obj[0], prof + 1), f"x{len(obj)}"] if obj else []
    return type(obj).__name__


async def descubrir(url: str, usuario: str, password: str, carpeta: Path) -> Path:
    """Equivalente a DevTools > Network: abre el navegador visible, inicia
    sesión, y graba TODO el tráfico mientras tú haces una búsqueda y abres un
    estudio. Guarda:
      red.har            tráfico completo (tiene datos de pacientes: no lo compartas)
      resumen_red.txt    solo método, ruta, estado y forma del JSON (sin valores)
      dom.txt            estructura de la página (etiquetas/clases, sin texto)"""
    from playwright.async_api import async_playwright
    carpeta.mkdir(parents=True, exist_ok=True)
    resumen: list[str] = []

    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=False, executable_path=os.getenv("CHROMIUM_PATH") or None)
        ctx = await browser.new_context(locale="es-MX", record_har_path=str(carpeta / "red.har"))
        page = await ctx.new_page()

        async def on_resp(resp):
            req = resp.request
            if req.resource_type not in ("xhr", "fetch"):
                return
            ct = resp.headers.get("content-type", "")
            u = urlsplit(resp.url)
            params = sorted({kv.split("=")[0] for kv in u.query.split("&") if kv})
            linea = f"{req.method} {u.netloc}{u.path} params={params} -> {resp.status} {ct.split(';')[0]}"
            if req.post_data:
                try:
                    linea += f"\n    cuerpo: {json.dumps(_forma(json.loads(req.post_data)), ensure_ascii=False)}"
                except Exception:  # noqa: BLE001
                    linea += "\n    cuerpo: (form) campos=" + str(sorted({kv.split('=')[0] for kv in req.post_data.split('&')}))
            if "json" in ct:
                try:
                    linea += f"\n    respuesta: {json.dumps(_forma(await resp.json()), ensure_ascii=False)[:1500]}"
                except Exception:  # noqa: BLE001
                    pass
            resumen.append(linea)
        page.on("response", lambda r: asyncio.ensure_future(on_resp(r)))

        await page.goto(url.rstrip("/") + "/login", wait_until="networkidle")
        try:
            await page.locator(SEL["usuario"]).first.fill(usuario)
            await page.locator(SEL["password"]).first.fill(password)
            await page.locator(SEL["entrar"]).first.click()
        except Exception:  # noqa: BLE001
            print("No pude llenar el login solo; inicia sesión a mano en la ventana.")
        print("\n>>> En la ventana: busca UN paciente, abre 2-3 estudios (LABHEM, LABQUI...).")
        await asyncio.get_event_loop().run_in_executor(None, input, ">>> Cuando termines, presiona Enter aquí... ")
        dom = await page.evaluate("""() => [...document.querySelectorAll('body *')].slice(0, 3000).map(e => {
            let d = 0, p = e; while (p.parentElement) { d++; p = p.parentElement; }
            return '  '.repeat(Math.min(d, 30)) + e.tagName.toLowerCase()
              + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string'
                 ? '.' + e.className.trim().split(/\\s+/).join('.') : '')
              + (e.getAttribute('role') ? '[role=' + e.getAttribute('role') + ']' : '')
              + (e.getAttribute('formcontrolname') ? '[fc=' + e.getAttribute('formcontrolname') + ']' : '');
          }).join('\\n')""")
        (carpeta / "dom.txt").write_text(dom, encoding="utf-8")
        await ctx.close()
        await browser.close()

    (carpeta / "resumen_red.txt").write_text("\n".join(resumen), encoding="utf-8")
    return carpeta / "resumen_red.txt"


def hay_api(resumen: Path) -> bool:
    """¿El portal pidió datos a una API JSON?"""
    return resumen.exists() and "application/json" in resumen.read_text(encoding="utf-8")


def rango_busqueda(ultima_cargada: datetime | None, ingreso: datetime | None, hoy: datetime,
                   dias_max: int = 7) -> datetime:
    """Desde cuándo buscar: el día de la última columna cargada; si no hay,
    el ingreso (para traer labs de días previos), con tope de dias_max."""
    tope = hoy - timedelta(days=dias_max)
    base = ultima_cargada or ingreso or hoy
    return max(base.replace(hour=0, minute=0), tope.replace(hour=0, minute=0))
````

## `zambrabot/zb/imagenes.py`

````python
"""PNG por cama: tabla de valores por muestra + iniciales + marca de agua."""
from __future__ import annotations

from datetime import datetime
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

_FUENTES = [
    "arial.ttf", "Arial.ttf", "DejaVuSans.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/System/Library/Fonts/Supplemental/Arial.ttf",
    "C:/Windows/Fonts/arial.ttf",
]


def _fuente(tam: int, negrita: bool = False) -> ImageFont.FreeTypeFont:
    nombres = (["arialbd.ttf", "Arial Bold.ttf", "DejaVuSans-Bold.ttf",
                "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
                "C:/Windows/Fonts/arialbd.ttf"] if negrita else []) + _FUENTES
    for n in nombres:
        try:
            return ImageFont.truetype(n, tam)
        except OSError:
            continue
    return ImageFont.load_default(size=tam)


def generar_png(carpeta: Path, cama: str, iniciales: str,
                muestras: list[tuple[datetime, list[tuple[str, str]]]]) -> Path:
    """Una imagen por cama; una columna por muestra nueva (fecha/hora de la
    muestra en el encabezado). Nombre: cama-NNN_DD-MM_HHMM.png (última muestra)."""
    carpeta.mkdir(parents=True, exist_ok=True)
    muestras = sorted(muestras, key=lambda m: m[0])
    analitos: list[str] = []
    for _, vals in muestras:
        for a, _ in vals:
            if a not in analitos:
                analitos.append(a)
    tabla = {(a, i): v for i, (_, vals) in enumerate(muestras) for a, v in vals}

    f_tit, f_enc, f_txt = _fuente(34, True), _fuente(22, True), _fuente(21)
    alto_fila, margen = 32, 30
    ancho_analito = max([int(f_txt.getlength(a)) for a in analitos] + [220]) + 30
    ancho_col = max([int(f_txt.getlength(v)) for v in tabla.values()] + [150]) + 30
    ancho = margen * 2 + ancho_analito + ancho_col * len(muestras)
    ancho = max(ancho, 700)
    alto = margen * 2 + 70 + alto_fila * (len(analitos) + 1)

    img = Image.new("RGB", (ancho, alto), "white")
    d = ImageDraw.Draw(img)
    d.text((margen, margen), f"CAMA {cama}  ·  {iniciales}", fill="#111", font=f_tit)
    y = margen + 70
    d.rectangle([margen, y, ancho - margen, y + alto_fila], fill="#1f3b5c")
    d.text((margen + 8, y + 4), "Analito", fill="white", font=f_enc)
    for i, (f, _) in enumerate(muestras):
        d.text((margen + ancho_analito + i * ancho_col + 8, y + 4), f.strftime("%d/%m %H:%M"),
               fill="white", font=f_enc)
    for k, a in enumerate(analitos):
        y += alto_fila
        if k % 2:
            d.rectangle([margen, y, ancho - margen, y + alto_fila], fill="#eef2f7")
        d.text((margen + 8, y + 5), a, fill="#111", font=f_txt)
        for i in range(len(muestras)):
            v = tabla.get((a, i), "")
            d.text((margen + ancho_analito + i * ancho_col + 8, y + 5), v, fill="#111", font=f_txt)

    # marca de agua grande, diagonal y semitransparente
    marca = f"CAMA {cama}"
    capa = Image.new("RGBA", img.size, (0, 0, 0, 0))
    tam = max(60, int(min(ancho, alto) / 3.2))
    f_marca = _fuente(tam, True)
    cd = ImageDraw.Draw(capa)
    w = cd.textlength(marca, font=f_marca)
    txt = Image.new("RGBA", (int(w) + 40, tam + 40), (0, 0, 0, 0))
    ImageDraw.Draw(txt).text((20, 10), marca, font=f_marca, fill=(200, 30, 30, 70))
    txt = txt.rotate(30, expand=True)
    capa.paste(txt, ((ancho - txt.width) // 2, (alto - txt.height) // 2), txt)
    img = Image.alpha_composite(img.convert("RGBA"), capa).convert("RGB")

    ultima = muestras[-1][0]
    ruta = carpeta / f"cama-{cama}_{ultima:%d-%m_%H%M}.png"
    img.save(ruta)
    return ruta
````
