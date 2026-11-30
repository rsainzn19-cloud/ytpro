"""Lógica del censo, sin red: leer la pestaña CENSO, ubicar la pestaña de
cada cama y planear qué celdas escribir. Todo se puede probar sin Google."""
from __future__ import annotations

import re
from collections import defaultdict
from dataclasses import dataclass, field
from datetime import datetime

from .iplus import Muestra
from .modelo import Paciente
from .nombres import mismo_paciente, normalizar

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
    grid: list[list[str]] = field(default_factory=list)   # A1:ZZ260 (valores mostrados)

    def celda(self, r: int, c: int) -> str:
        fila = self.grid[r - 1] if 0 < r <= len(self.grid) else []
        return str(fila[c]).strip() if c < len(fila) else ""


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


_ENC = re.compile(r"^\s*(\d{1,2})/(\d{1,2})(?:/\d{2,4})?(?:\s*\(\s*(\d{1,2}):(\d{2})\s*\))?(.*)$")


def leer_encabezado(texto: str, hoy: datetime) -> tuple[datetime, bool, bool] | None:
    """'28/11 (03:05)' -> (fecha, tiene_hora=True, limpio=True); '27/11 C2' -> (..., False, False)."""
    m = _ENC.match(str(texto or ""))
    if not m:
        return None
    d, mo, h, mi, resto = m.groups()
    anio = hoy.year - (1 if int(mo) > hoy.month + 1 else 0)
    try:
        f = datetime(anio, int(mo), int(d), int(h or 0), int(mi or 0))
    except ValueError:
        return None
    return f, h is not None, not resto.strip()


def _num(x: str):
    try:
        return float(str(x).replace(",", ""))
    except ValueError:
        return str(x).strip().lower()


def _clave_extra(t: str) -> str:
    return re.sub(r"[%\s]", "", normalizar(t))


@dataclass
class PlanCama:
    cama: str
    iniciales: str
    titulo: str
    sheet_id: int
    insertar_columnas: list[int] = field(default_factory=list)
    columnas_total: int = 0
    celdas: dict[tuple[int, int], str] = field(default_factory=dict)   # (fila 1-based, col 0-based)
    amarillas: list[tuple[int, int]] = field(default_factory=list)
    filas_necesarias: int = 0
    columnas_nuevas: list[str] = field(default_factory=list)
    renombradas: list[str] = field(default_factory=list)
    rellenadas: int = 0
    extras: list[str] = field(default_factory=list)
    diferencias: list[str] = field(default_factory=list)
    avisos: list[str] = field(default_factory=list)
    muestras: list[tuple[datetime, list[tuple[str, str]]]] = field(default_factory=list)  # para el PNG

    @property
    def vacio(self) -> bool:
        return not self.celdas


def fusionar(muestras: list[Muestra]) -> list[Muestra]:
    """Junta muestras tomadas con ≤2 min de diferencia (p. ej. gasometría y química juntas)."""
    g: dict[datetime, Muestra] = {}
    for m in sorted(muestras, key=lambda x: x.fecha):
        k = m.fecha.replace(second=0, microsecond=0)
        cerca = [x for x in g if 0 <= (k - x).total_seconds() <= 120]    # misma toma (±2 min)
        if cerca:
            k = cerca[-1]
        if k not in g:
            g[k] = Muestra(fecha=k, nombre=m.nombre, estatus=m.estatus, filas=dict(m.filas),
                           extras=list(m.extras), items=list(m.items), avisos=list(m.avisos))
        else:
            a = g[k]
            for r, v in m.filas.items():
                a.filas.setdefault(r, v)
            a.extras += m.extras
            a.items += m.items
            a.avisos += m.avisos
            if m.parcial:
                a.estatus = "P"
    return list(g.values())


def planear(pe: Pestana, pac: Paciente, muestras: list[Muestra], hoy: datetime,
            corregir: bool = False) -> PlanCama:
    plan = PlanCama(cama=pac.cama, iniciales=pac.iniciales, titulo=pe.titulo, sheet_id=pe.sheet_id)
    grupos = fusionar(muestras)

    # -- columnas existentes (fila 2, desde la B)
    exist = []          # (j, texto, fecha|None, tiene_hora, limpio)
    for j, t in enumerate(pe.fila2[1:], start=1):
        if str(t).strip():
            e = leer_encabezado(t, hoy)
            exist.append((j, str(t).strip(), *(e if e else (None, False, False))))
    ultima = max([j for j, *_ in exist], default=0)
    huecos = ultima != len(exist)

    # -- ¿qué muestras ya están cargadas?
    col_de: dict[datetime, int] = {}           # grupo -> columna existente (índice original)
    for g in grupos:
        mismos = [x for x in exist if x[2] and x[2].date() == g.fecha.date()]
        exacta = [x for x in mismos if x[3] and x[2].hour == g.fecha.hour and x[2].minute == g.fecha.minute]
        if exacta:
            col_de[g.fecha] = exacta[0][0]
            continue
        mejor, pm = None, 0.0
        for j, *_ in mismos:
            if j in col_de.values():
                continue
            comunes = [r for r in g.filas if pe.celda(r, j)]
            if not comunes:
                continue
            p = sum(_num(pe.celda(r, j)) == _num(g.filas[r]) for r in comunes) / len(comunes)
            if p > pm:
                mejor, pm = j, p
        if mejor is not None and pm >= 0.8:
            col_de[g.fecha] = mejor

    nuevos = [g for g in grupos if g.fecha not in col_de]
    usadas_exist = set(col_de.values())

    # -- encabezados: 'DD/MM' si es la única muestra del día; si no, 'DD/MM (HH:MM)'
    def n_del_dia(d) -> int:
        return (sum(1 for g in grupos if g.fecha.date() == d)
                + sum(1 for x in exist if x[2] and x[2].date() == d and x[0] not in usadas_exist))

    # -- posiciones finales (orden cronológico de izquierda a derecha)
    if huecos:
        plan.avisos.append("hay columnas sin encabezado en la fila 2; las nuevas van al final")
    seq: list[tuple[datetime, str, object]] = []
    prev = datetime.min
    for j, t, f, *_ in exist:
        prev = f or prev
        seq.append((prev, "e", j))
    for g in sorted(nuevos, key=lambda x: x.fecha):
        pos = len(seq) if huecos else max([i + 1 for i, s in enumerate(seq) if s[0] <= g.fecha], default=0)
        seq.insert(pos, (g.fecha, "n", g))
    final_exist = {s[2]: i + 1 for i, s in enumerate(seq) if s[1] == "e"} if not huecos else \
        {j: j for j, *_ in exist}
    if huecos:
        final_nuevo = {g.fecha: ultima + k for k, g in enumerate(sorted(nuevos, key=lambda x: x.fecha), start=1)}
    else:
        final_nuevo = {s[2].fecha: i + 1 for i, s in enumerate(seq) if s[1] == "n"}
    ultima_final = max(list(final_exist.values()) + [0])
    plan.insertar_columnas = sorted(c for c in final_nuevo.values() if c <= ultima_final)
    plan.columnas_total = max(list(final_exist.values()) + list(final_nuevo.values()) + [0]) + 1

    # -- filas de EXTRAS (debajo de la plantilla)
    extras_fila: dict[str, int] = {}
    ultima_a = 0
    for r, fila in enumerate(pe.grid, start=1):
        if fila and str(fila[0]).strip():
            ultima_a = r
            if r >= 198:
                extras_fila[_clave_extra(fila[0])] = r
    siguiente = max(ultima_a, 198) + 1

    def poner_extra(etq: str, v: str, c: int):
        nonlocal siguiente
        k = _clave_extra(etq)
        if k not in extras_fila:
            extras_fila[k] = siguiente
            plan.celdas[(siguiente, 0)] = etq
            plan.amarillas.append((siguiente, 0))
            siguiente += 1
        r = extras_fila[k]
        if not pe.celda(r, c) or (corregir and _num(pe.celda(r, c)) != _num(v)):
            plan.celdas[(r, c)] = v
        plan.extras.append(f"{etq}={v}")

    for g in grupos:
        hh = g.fecha.strftime("%d/%m %H:%M")
        varias = n_del_dia(g.fecha.date()) > 1
        if g.parcial:
            plan.avisos.append(f"{hh}: parcialmente validada")
        plan.avisos += g.avisos
        if g.fecha in col_de:                                 # ya cargada
            j0 = col_de[g.fecha]
            c = final_exist[j0]
            txt, f, tiene_hora, limpio = next(x[1:] for x in exist if x[0] == j0)
            if varias and not tiene_hora:
                if limpio:
                    nuevo = g.fecha.strftime("%d/%m (%H:%M)")
                    plan.celdas[(2, c)] = nuevo
                    plan.renombradas.append(f"{txt} -> {nuevo}")
                else:
                    plan.avisos.append(f"encabezado '{txt}' sin hora y hay más muestras ese día; revisar")
            for r, v in g.filas.items():
                actual = pe.celda(r, j0)
                if not actual:
                    if pe.celda(r, 0):
                        plan.celdas[(r, c)] = v
                        plan.rellenadas += 1
                elif _num(actual) != _num(v):
                    plan.diferencias.append(f"{col_letra(j0)}{r}: Sheet={actual} portal={v}")
                    if corregir:
                        plan.celdas[(r, c)] = v
            for etq, v in g.extras:
                poner_extra(etq, v, c)
            continue
        c = final_nuevo[g.fecha]                                # muestra nueva
        enc = g.fecha.strftime("%d/%m (%H:%M)") if varias else g.fecha.strftime("%d/%m")
        plan.celdas[(2, c)] = enc
        plan.columnas_nuevas.append(enc)
        for r, v in g.filas.items():
            if pe.celda(r, 0):
                plan.celdas[(r, c)] = v
            else:
                poner_extra(f"fila {r} ({hh})", v, c)
        for etq, v in g.extras:
            poner_extra(etq, v, c)
        plan.muestras.append((g.fecha, g.items))

    # quitar EXTRAS ya escritos idénticos (no reescribir lo que ya está)
    plan.filas_necesarias = max([r for r, _ in plan.celdas] + [0])
    return plan
