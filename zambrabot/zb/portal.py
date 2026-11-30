"""Portal Resultados iPLUS (resultados.tecsalud.mx).

  * PortalUI: Playwright con la interfaz actual del portal (nov 2026):
      - un solo campo "Nombres" para buscar (nombre y apellidos juntos),
      - lista de muestras con flecha para expandir; adentro, cada estudio
        (LABHEM, LABQUI, LABEAB...) se expande otra vez,
      - paginador que por defecto muestra 10 (se cambia a 50).
    La lectura del texto y el mapeo a filas están en zb/iplus.py (sin red, con pruebas).
  * `descubrir()`: equivalente a DevTools > Network. Si aparece una API JSON,
    se agrega una clase PortalAPI con la misma interfaz `leer_varios`.

Nada de este módulo imprime nombres: solo cama/iniciales."""
from __future__ import annotations

import asyncio
import json
import os
import re
from datetime import datetime, timedelta
from pathlib import Path
from urllib.parse import urlsplit

from .iplus import fecha_portal, filas_muestras, parsear_muestra
from .modelo import Lectura, Paciente
from .nombres import mismo_paciente, sin_acentos, variantes_busqueda

SEL = {
    "usuario": "input[type=email], input[name*=usu i], input[id*=usu i], input[name*=user i], "
               "input[id*=user i], input[type=text]",
    "password": "input[type=password]",
    "entrar": "button[type=submit], input[type=submit], button:has-text('Ingresar'), "
              "button:has-text('Iniciar'), button:has-text('Entrar')",
}


def cargar_selectores(ruta: Path) -> None:
    if ruta.exists():
        SEL.update(json.loads(ruta.read_text(encoding="utf-8")))


# --- JS que corre dentro de la página (probado a mano en el portal real) ------

_JS_BASE = r"""
window.__zb = window.__zb || {};
__zb.sleep = ms => new Promise(r => setTimeout(r, ms));
__zb.leafs = () => [...document.querySelectorAll('body *')].filter(e => !e.children.length && e.textContent.trim());
__zb.setIn = (el, v) => { const s = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  s.call(el, v); el.dispatchEvent(new Event('input', {bubbles: true})); el.dispatchEvent(new Event('change', {bubbles: true})); };
__zb.campoNombres = () => [...document.querySelectorAll('input')].find(i =>
  /Nombres/i.test(i.getAttribute('aria-label') || i.placeholder || i.closest('mat-form-field')?.innerText || ''));
__zb.total = () => { const m = document.body.innerText.match(/\d+ - \d+ de (\d+)|0 de 0/); return m ? (m[1] ? +m[1] : 0) : -1; };
__zb.sesionCaida = () => [...document.querySelectorAll('input[type=password]')].some(i => i.offsetParent);
"""

_JS_BUSCAR = r"""
async (q) => {
  const inp = __zb.campoNombres(); if (!inp) return 'SIN_CAMPO';
  const antes = document.body.innerText;
  __zb.setIn(inp, q); await __zb.sleep(300);
  const b = [...document.querySelectorAll('button')].find(x => x.innerText.includes('Buscar'));
  b.click();
  for (let i = 0; i < 40; i++) {
    await __zb.sleep(500);
    if (__zb.sesionCaida()) return 'SESION';
    const t = document.body.innerText;
    if (t !== antes && __zb.total() >= 0 && !/Cargando/.test(t)) break;
  }
  // 50 por página (por defecto son 10 y se pierden muestras)
  const pg = (document.body.innerText.match(/Elementos por página:\s*\n?\s*(\d+)/) || [])[1];
  if (pg && pg !== '50') {
    const sel = document.querySelector('mat-paginator mat-select, .mat-mdc-paginator mat-select');
    if (sel) { sel.click(); await __zb.sleep(600);
      const op = [...document.querySelectorAll('mat-option')].find(o => o.innerText.trim() === '50');
      if (op) { op.click(); await __zb.sleep(2500); } }
  }
  return document.body.innerText;
}
"""

_JS_EXPANDIR = r"""
async ([dt, nth]) => {
  const els = __zb.leafs().filter(e => e.textContent.trim() === dt);
  const el = els[nth - 1]; if (!el) return null;
  let row = el;
  for (let i = 0; i < 6 && row; i++) { row = row.parentElement;
    const bt = [...row.querySelectorAll('button,mat-icon,[role=button]')].find(z => z.textContent.includes('keyboard_arrow_down'));
    if (bt) { bt.click(); break; } }
  await __zb.sleep(2200);
  const seg = () => { const t = document.body.innerText; let idx = -1;
    for (let q = 0; q < nth; q++) idx = t.indexOf(dt, idx + 1);
    const nx = t.slice(idx + 20).search(/\d\d\/\d\d\/\d{4} \d\d:\d\d/);
    return t.slice(idx, nx < 0 ? undefined : idx + 20 + nx); };
  const codes = [...seg().matchAll(/(LAB[A-Z]+\d+)/g)].map(m => m[1]);
  const btnNear = e => { let p = e; for (let i = 0; i < 7 && p; i++) { p = p.parentElement; if (!p) break;
      const b = [...p.querySelectorAll('button,mat-icon,[role=button]')].find(z => /keyboard_arrow_(down|up)|expand_(more|less)/.test(z.textContent));
      if (b) return b; } return null; };
  for (const c of codes) for (const e of __zb.leafs().filter(e => e.textContent.trim().startsWith(c))) {
    const bb = btnNear(e); if (bb && bb.textContent.includes('down')) { bb.click(); await __zb.sleep(500); } }
  await __zb.sleep(1300);
  return seg();
}
"""


class SesionCaida(Exception):
    pass


class PortalUI:
    def __init__(self, url: str, usuario: str, password: str, headless: bool = True,
                 paralelo: int = 3, carpeta_debug: Path | None = None, alias: dict | None = None):
        self.url, self.usuario, self.password = url.rstrip("/"), usuario, password
        self.headless, self.paralelo, self.debug = headless, paralelo, carpeta_debug
        self.alias = alias or {}

    async def __aenter__(self):
        from playwright.async_api import async_playwright
        self._pw = await async_playwright().start()
        self.browser = await self._pw.chromium.launch(
            headless=self.headless, executable_path=os.getenv("CHROMIUM_PATH") or None)
        ctx = await self.browser.new_context(locale="es-MX", viewport={"width": 1400, "height": 900})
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
        await page.wait_for_timeout(1500)
        if await page.locator(SEL["password"]).count() and await page.locator(SEL["password"]).first.is_visible():
            raise SystemExit("No pude iniciar sesión en el portal: revisa PORTAL_USUARIO/PORTAL_PASSWORD en .env")

    async def _pagina(self):
        ctx = await self.browser.new_context(locale="es-MX", storage_state=self.estado,
                                             viewport={"width": 1400, "height": 900})
        page = await ctx.new_page()
        await page.goto(self.url + "/results/query-results", wait_until="networkidle")
        await page.evaluate(_JS_BASE)
        return ctx, page

    async def _buscar(self, page, q: str) -> str:
        r = await page.evaluate(_JS_BUSCAR, q)
        if r == "SESION":
            raise SesionCaida()
        if r == "SIN_CAMPO":
            raise RuntimeError("no encontré el campo Nombres")
        return r

    async def _una_lectura(self, page, pac: Paciente, desde: datetime) -> Lectura:
        lec = Lectura(paciente=pac)
        consultas = [self.alias[pac.cama]] if pac.cama in self.alias else []
        consultas += [" ".join(x for x in v if x) for v in variantes_busqueda(pac.nombre)]
        for q in dict.fromkeys(sin_acentos(c).upper() for c in consultas):
            texto = await self._buscar(page, q)
            filas = [f for f in filas_muestras(texto) if mismo_paciente(pac.nombre, f[1])]
            if not filas:
                continue
            lec.encontrado = True
            lec.consulta = q
            for dt, _nombre, nth in filas:
                if fecha_portal(dt) < desde:
                    continue
                await page.evaluate(_JS_BASE)
                seg = await page.evaluate(_JS_EXPANDIR, [dt, nth])
                if not seg:
                    lec.avisos.append(f"{dt[:16]}: no pude abrir la muestra")
                    continue
                mu = parsear_muestra(seg)
                if not mu.filas and not mu.extras:
                    lec.avisos.append(f"{mu.fecha:%d/%m %H:%M}: muestra sin valores (pendiente o NA)")
                    continue
                lec.muestras.append(mu)
            break
        return lec

    async def leer(self, pac: Paciente, desde: datetime, doble: bool = True) -> Lectura:
        for intento in range(2):
            ctx, page = await self._pagina()
            try:
                a = await self._una_lectura(page, pac, desde)
                if not doble or not a.encontrado:
                    return a
                # Regla de Rick: segunda lectura y comparar; solo se queda lo que coincide.
                b = await self._una_lectura(page, pac, desde)
                cb = {m.clave() for m in b.muestras}
                ok = [m for m in a.muestras if m.clave() in cb]
                for m in a.muestras:
                    if m.clave() not in cb:
                        a.avisos.append(f"{m.fecha:%d/%m %H:%M}: las 2 lecturas no coinciden, no se escribe")
                a.muestras = ok
                return a
            except SesionCaida:
                if intento == 0:
                    p2 = await ctx.new_page()
                    await self.login(p2)
                    self.estado = await ctx.storage_state()
                    continue
                lec = Lectura(paciente=pac)
                lec.avisos.append("se cerró la sesión del portal")
                return lec
            except Exception as ex:  # noqa: BLE001
                if self.debug:
                    self.debug.mkdir(parents=True, exist_ok=True)
                    try:
                        await page.screenshot(path=str(self.debug / f"error-cama-{pac.cama}.png"))
                    except Exception:  # noqa: BLE001
                        pass
                lec = Lectura(paciente=pac)
                lec.avisos.append(f"error leyendo el portal: {type(ex).__name__}")
                return lec
            finally:
                await ctx.close()

    async def leer_varios(self, pacientes: list[tuple[Paciente, datetime]], doble: bool = True) -> list[Lectura]:
        sem = asyncio.Semaphore(self.paralelo)

        async def uno(pac, desde):
            async with sem:
                return await self.leer(pac, desde, doble)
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

        await page.goto(url if not usuario else url.rstrip("/") + "/login", wait_until="networkidle")
        if usuario:
            try:
                await page.locator(SEL["usuario"]).first.fill(usuario)
                await page.locator(SEL["password"]).first.fill(password)
                await page.locator(SEL["entrar"]).first.click()
            except Exception:  # noqa: BLE001
                print("No pude llenar el login solo; inicia sesión a mano en la ventana.")
        else:
            print("Inicia sesión a mano en la ventana.")
        print("\n>>> En la ventana: busca UN paciente y abre 2-3 estudios (labs: LABHEM, LABQUI...; PACS: una Rx).")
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
