"""Lectura del texto del portal Resultados iPLUS y mapeo a filas de la plantilla.

El portal (2026-11) muestra cada muestra como una fila expandible:

    27/11/2026 13:58
    NOMBRE DEL PACIENTE
    Ambulatorio            <- tipo de paciente (a veces no viene)
    HOSPITAL ZAMBRANO HELLION
    Validada | Parcialmente validada
    ...
    LABHEM0002 BIOMETRIA HEMATICA CON PLAQUETAS
    HZ2611270198
    1000 - LEUCOCITOS
    6.19
    Ver detalle
    ...

Este módulo no toca la red: recibe ese texto y regresa filas/valores.
El mapeo es el mismo que se usó a mano en el censo (probado contra el Sheet).
"""
from __future__ import annotations

import re
from dataclasses import dataclass, field
from datetime import datetime

FECHA_RE = re.compile(r"^(\d\d)/(\d\d)/(\d{4}) (\d\d):(\d\d)$")
_RUIDO = re.compile(r"^(keyboard_arrow_\w+|HZ\d+|order|Estudio|query_stats|Ver detalle|expand_more|expand_less)$")
_ITEM = re.compile(r"^\d+ - (.+)$")


def limpiar(v: str) -> str:
    v = re.sub(r"\s*\((Anormal|Cr[ií]tico)[^)]*\)+", "", v)
    v = re.sub(r"\s*\(Num[eé]rico\)\)?", "", v)
    return v.strip()


def items(seg: str) -> list[tuple[str, str, str]]:
    """[(estudio, analito, valor)] del texto de una muestra expandida."""
    L = [x.strip() for x in seg.split("\n")]
    L = [x for x in L if x and not _RUIDO.match(x)]
    out, st, i = [], "", 0
    while i < len(L):
        m = _ITEM.match(L[i])
        if m:
            v = limpiar(L[i + 1] if i + 1 < len(L) else "")
            if v in ("query_stats", "Ver detalle"):
                v = ""
            out.append((st, m.group(1), v))
            i += 2
            continue
        if L[i].startswith("LAB"):
            st = L[i]
        i += 1
    return out


def _gas(n: str, base: int, venosa: bool) -> int | None:
    for k, o in (("PH", 0), ("PCO2", 1), ("PO2", 2), ("CO2T", 3), ("HCO3", 4), ("SODIO", 5), ("POTASIO", 6)):
        if n == k or n.startswith(k + " "):
            return base + o
    if venosa:
        if n.startswith("CLORO"):
            return base + 7
        tabla = (("CALCIO", 8), ("HEMATOCRITO", 9), ("HEMOGLOBINA", 10), ("SATURACION", 11), ("EXCESO", 12),
                 ("ANION", 13), ("OXIHEMO", 14), ("DESOXI", 15), ("CARBOXI", 16), ("METAHEMO", 17),
                 ("GLUCOSA", 18), ("LACTATO", 19))
    else:
        tabla = (("CALCIO", 7), ("HEMATOCRITO", 8), ("HEMOGLOBINA", 9), ("SATURACION", 10), ("EXCESO", 11),
                 ("GLUCOSA", 12), ("LACTATO", 13))
    for k, o in tabla:
        if n.startswith(k):
            return base + o
    return None


_BH = (("%NEUTROFILOS T", 14), ("%LINFOCITOS T", 15), ("%MONOCITOS", 16), ("%EOSINOFILOS", 17), ("%BASOFILOS", 18),
       ("%GRANULOCITOS", 19), ("NEUTROFILOS AB", 20), ("LINFOCITOS AB", 21), ("MONOCITOS AB", 22),
       ("EOSINOFILOS AB", 23), ("BASOFILOS AB", 24), ("GRANULOCITOS I", 25), ("LEUCOCITOS", 4), ("ERITROCITOS", 5),
       ("HEMOGLOBINA", 6), ("HEMATOCRITO", 7), ("VCM", 8), ("MCHC", 10), ("MCH", 9), ("PLAQUETAS", 11),
       ("RDW", 12), ("MPV", 13))
_QUI = (("RELACION BUN", 32), ("RELACIÓN BUN", 32), ("RELACION AST", 43), ("RELACIÓN AST", 43),
        ("RELACIÓN ALBUMINA", 37), ("RELACION ALBUMINA", 37), ("GLUCOSA", 28), ("CREATININA", 29), ("NITROGENO", 31),
        ("UREA", 30), ("ACIDO URICO", 33), ("BILIRRUBINA DIRECTA", 34), ("BILIRRUBINA INDIRECTA", 35),
        ("BILIRRUBINA TOTAL", 36), ("ALBUMINA", 38), ("PROTEINAS", 39), ("GLOBULINAS", 40), ("ASPARTATO", 41),
        ("ALANINO", 42), ("FOSFATASA", 44), ("DESHIDROGENASA", 45), ("SODIO", 46), ("POTASIO", 47), ("CLORO", 48),
        ("CALCIO", 49), ("FOSFORO", 50), ("COLESTEROL", 51), ("TRIGLICERIDOS", 52), ("HIERRO", 53), ("MAGNESIO", 54),
        ("TIEMPO PARCIAL", 57), ("TESTIGO TPT", 58), ("TIEMPO DE PROTROMBINA", 59), ("TESTIGO TP", 60), ("INR", 61),
        ("TIEMPO DE TROMBINA", 62), ("TESTIGO TT", 63), ("FIBRINOGENO", 64), ("CREATIN", 109), ("CK-MB", 110),
        ("CKMB", 110), ("TROPONINA I", 111), ("TROPONINA", 112), ("MIOGLOBINA", 113), ("DIMERO", 114),
        ("NT-PRO", 116), ("NT PRO", 116), ("PEPTIDO", 115), ("PÉPTIDO", 115), ("BNP", 115), ("PROTEINA C", 117),
        ("SEDIMENTACION", 118), ("PROCALCITONINA", 119), ("HEMOGLOBINA GLUC", 120))
_EGO = (("ASPECTO", 145), ("COLOR", 146), ("PH", 147), ("DENSIDAD", 148), ("PROTE", 149), ("GLUCOSA", 150),
        ("CETONA", 151), ("BILIRRUBINA", 152), ("NITRITO", 154), ("UROBILIN", 155), ("LEUCOCITOS (ESTERASA)", 156),
        ("CELULAS EPITELIALES", 159), ("CÉLULAS EPITELIALES", 159), ("MOCO", 160), ("CRISTALES", 161),
        ("CILINDROS", 162), ("BACTERIAS", 163), ("LEVADURAS", 164))
_TIR = (("T4 TOTAL", 137), ("T3 TOTAL", 138), ("TSH", 139), ("T4 LIBRE", 140), ("T3 LIBRE", 141), ("T-UPTAKE", 142))
_IGNORAR = re.compile(r"OBSERV|TOTAL DE LEUCO|OTRAS CEL|NUCLEADOS|PERFIL BIOQUIMICO")


def fila_de(estudio: str, analito: str) -> int | None:
    n, S = analito.upper(), estudio.upper()
    if S.startswith("LABHEM0002"):
        return next((r for k, r in _BH if n.startswith(k)), None)
    if S.startswith("LABEAB"):
        return _gas(n, 71, False) if "ARTERIAL" in S else _gas(n, 87, True)
    if S.startswith("LABHEM") and not re.search(r"TIEMPO|FIBRIN|INR|TROMB|COAG", S):
        return None
    return next((r for k, r in _QUI if n.startswith(k)), None)


@dataclass
class Muestra:
    fecha: datetime
    nombre: str                       # nombre del portal; nunca se imprime
    estatus: str                      # "V" validada / "P" parcial
    filas: dict[int, str] = field(default_factory=dict)       # fila de plantilla -> valor
    extras: list[tuple[str, str]] = field(default_factory=list)  # (etiqueta, valor) -> EXTRAS
    items: list[tuple[str, str]] = field(default_factory=list)   # (analito, valor) para el PNG
    avisos: list[str] = field(default_factory=list)

    @property
    def parcial(self) -> bool:
        return self.estatus == "P"

    def clave(self) -> tuple:
        return (self.fecha, tuple(sorted(self.filas.items())), tuple(self.extras))


def _es_panel(estudio: str, vals: list[tuple[str, str]]) -> bool:
    if re.search(r"PANEL|PCR MULTIPLE|MULTIPLEX|FILMARRAY|BIOFIRE", estudio, re.I):
        return True
    cuali = [v for _, v in vals if re.match(r"^(no )?detectad[oa]$", v, re.I)]
    return len(vals) >= 5 and len(cuali) >= len(vals) - 3


def _nombre_estudio(st: str) -> str:
    t = re.sub(r"^LAB[A-Z]+\d+\s*", "", st).strip()
    return t.title() if t else st


def parsear_muestra(seg: str) -> Muestra:
    L = [x.strip() for x in seg.split("\n") if x.strip()]
    m = FECHA_RE.match(L[0])
    fecha = datetime(int(m[3]), int(m[2]), int(m[1]), int(m[4]), int(m[5]))
    nombre = L[1] if len(L) > 1 else ""
    estatus = "P" if re.search(r"Parcialmente validada", seg) else "V"
    mu = Muestra(fecha=fecha, nombre=nombre, estatus=estatus)
    hh = fecha.strftime("%d/%m %H:%M")

    por_estudio: dict[str, list[tuple[str, str]]] = {}
    for st, n0, v in items(seg):
        if not v or v in ("NA", "A") or _IGNORAR.search(n0.upper()) or "Copyright" in v:
            continue
        por_estudio.setdefault(st, []).append((n0, v))

    for st, vals in por_estudio.items():
        S = st.upper()
        if _es_panel(S, vals) and not S.startswith("LABHEM0002"):
            det = [f"{n} {v}" for n, v in vals if re.match(r"^detectad[oa]", v, re.I)]
            otros = [(n, v) for n, v in vals if not re.match(r"^(no )?detectad[oa]$", v, re.I)
                     and not re.match(r"^(detectad[oa]|TIPO DE ESPECIMEN)", n, re.I)]
            res = ("Detectado: " + "; ".join(det) + "; resto No Detectado") if det else "Todo No Detectado"
            if otros:
                res += " | " + "; ".join(f"{n}: {v}" for n, v in otros)
            if estatus == "P":
                res += " (parcial)"
            mu.extras.append((f"{_nombre_estudio(st)} ({hh})", res))
            mu.items.append((_nombre_estudio(st), res))
            continue
        eri = 0
        for n0, v in vals:
            n = n0.upper()
            r = None
            if re.search(r"EGO|PARCIAL DE ORINA|EXAMEN GENERAL DE ORINA", S):
                r = next((x for k, x in _EGO if n.startswith(k)), None)
                if r is None and n.startswith("ERITROCITOS"):
                    r = 157 if eri else 153
                    eri += 1
                if r is None and n.startswith("LEUCOCITOS"):
                    r = 158
            elif re.search(r"ORINA|COCIENTE|24 H|LIQUIDO|LÍQUIDO|CITOQUIMICO|CULTIVO", S):
                r = None
            elif re.search(r"TIROIDEO|TSH", S):
                r = next((x for k, x in _TIR if n.startswith(k)), None)
            elif re.search(r"GLUCOSILADA|A1C", S + n):
                r = 120
            else:
                r = fila_de(st, n0)
            mu.items.append((n0.title(), v))
            if r:
                if r in mu.filas and mu.filas[r] != v:
                    mu.avisos.append(f"{hh} {n0}: dos valores para la misma fila ({mu.filas[r]} / {v})")
                else:
                    mu.filas[r] = v
            else:
                if re.search(r"LIQUIDO|LÍQUIDO|CITOQ", S):
                    etq = f"Líquido: {n0.title()} ({hh})"
                elif re.search(r"ORINA|COCIENTE|24 H", S):
                    etq = f"{n0.title()} en orina ({hh})"
                else:
                    etq = n0.strip()
                mu.extras.append((etq, v))
    return mu


def filas_muestras(texto_pagina: str) -> list[tuple[str, str, int]]:
    """De la lista de resultados (sin expandir): [(fecha 'dd/mm/aaaa hh:mm', nombre, n-ésima aparición)]."""
    L = [x.strip() for x in texto_pagina.split("\n")]
    out, cnt = [], {}
    for i, x in enumerate(L):
        if FECHA_RE.match(x):
            cnt[x] = cnt.get(x, 0) + 1
            out.append((x, L[i + 1] if i + 1 < len(L) else "", cnt[x]))
    return out


def fecha_portal(texto: str) -> datetime:
    m = FECHA_RE.match(texto)
    return datetime(int(m[3]), int(m[2]), int(m[1]), int(m[4]), int(m[5]))
