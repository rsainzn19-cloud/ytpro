"""Pruebas con texto con la forma real del portal (valores ficticios)."""
from datetime import datetime

from zb.censo import Pestana, leer_encabezado, planear
from zb.iplus import filas_muestras, parsear_muestra
from zb.modelo import Paciente

PLANTILLA = {1: "Paciente", 2: "Fecha", 3: "Biometría Hemática", 4: "LEU", 5: "ERIT", 6: "HB", 7: "HTC", 11: "PLT",
             14: "NEU %", 20: "NEU #", 27: "PB24", 28: "GLUCOSA", 29: "CREATININA", 30: "UREA", 31: "BUN", 46: "SODIO", 47: "POTASIO",
             48: "CLORO", 54: "MAGNESIO", 87: "pH", 88: "PCO2", 89: "PO2", 105: "GLUCOSA", 106: "LACTATO",
             112: "cTnT", 115: "BNP", 117: "PCR", 145: "ASPECTO", 153: "ERITROCITOS", 157: "ERITROCITOS",
             158: "LEUCOCITOS", 197: "Impella"}

SEG_BH = """27/11/2026 13:58
FULANO DE TAL PEREZ
Ambulatorio
HOSPITAL ZAMBRANO HELLION
Validada
Estudio
order
keyboard_arrow_up
LABHEM0002 BIOMETRIA HEMATICA CON PLAQUETAS
HZ2611270198
1000 - LEUCOCITOS
6.19
Ver detalle
expand_more
1006 - HEMOGLOBINA
13.0 (Anormal por debajo)
Ver detalle
expand_more
1030 - %NEUTROFILOS TOTALES
60.5
Ver detalle
1045 - NEUTROFILOS ABSOLUTOS
3.74
1066 - %MIELOCITOS
5.0
1069 - %METAMIELOCITOS
NA
1060 - OBSERVACIONES
La toma fue realizada...
keyboard_arrow_up
LABQUI0168 NITROGENO DE LA UREA
HZ2611270198
6012 - UREA
43
6171 - NITROGENO DE LA UREA
20
keyboard_arrow_up
LABQUI0262 POTASIO EN SUERO
HZ2611270198
6198 - POTASIO
5.75 (Crítico por encima (Numérico))
keyboard_arrow_up
LABCOA0080 TIEMPO DE PROTROMBINA
HZ2611270198
2024 - TIEMPO DE PROTROMBINA
NA
"""

SEG_PANEL = """28/11/2026 15:53
FULANO DE TAL PEREZ
HOSPITAL ZAMBRANO HELLION
Parcialmente validada
LABMOL0100 PANEL NEUMONIA PCR
HZ1
1 - TIPO DE ESPECIMEN
(!)
2 - ESCHERICHIA COLI
No Detectado
3 - STAPHYLOCOCCUS AUREUS
Detectado
4 - BIN SEMI-CUANTITATIVO
10^5
5 - KLEBSIELLA OXYTOCA
No Detectado
6 - PSEUDOMONAS AERUGINOSA
No Detectado
7 - INFLUENZA A
No Detectado
"""

SEG_GAS = """28/11/2026 13:36
FULANO DE TAL PEREZ
HOSPITAL ZAMBRANO HELLION
Validada
LABEAB0010 GASOMETRIA VENOSA
HZ2
1 - pH
7.44
2 - PCO2
34
3 - PO2
43
4 - GLUCOSA
146
5 - LACTATO
1.4
"""
SEG_LYTES = SEG_GAS.replace("13:36", "13:37").split("LABEAB")[0] + """LABQUI0268 SODIO EN SUERO
HZ3
6195 - SODIO
134.7
"""


def test_parseo_bh():
    m = parsear_muestra(SEG_BH)
    assert m.fecha == datetime(2026, 11, 27, 13, 58) and m.estatus == "V"
    assert m.filas == {4: "6.19", 6: "13.0", 14: "60.5", 20: "3.74", 30: "43", 31: "20", 47: "5.75"}
    assert ("%MIELOCITOS", "5.0") in m.extras


def test_panel_resumen_y_parcial():
    m = parsear_muestra(SEG_PANEL)
    assert m.parcial and not m.filas and len(m.extras) == 1
    etq, v = m.extras[0]
    assert etq.startswith("Panel Neumonia Pcr (28/11 15:53)")
    assert "STAPHYLOCOCCUS AUREUS Detectado" in v and "resto No Detectado" in v and "(parcial)" in v


def test_lista_filtra_nth():
    txt = "Estatus\n28/11/2026 05:05\nA B C\nx\n28/11/2026 05:05\nA B C\n27/11/2026 01:00\nOTRO\n"
    assert filas_muestras(txt) == [("28/11/2026 05:05", "A B C", 1), ("28/11/2026 05:05", "A B C", 2),
                                   ("27/11/2026 01:00", "OTRO", 1)]


def _pestana(cols):
    """cols: lista de (encabezado, {fila: valor})"""
    grid = []
    for r in range(1, 200):
        fila = [PLANTILLA.get(r, "")]
        for enc, vals in cols:
            fila.append(enc if r == 2 else vals.get(r, ""))
        grid.append(fila)
    return Pestana(titulo="202", sheet_id=1, filas_grid=1000, columnas_grid=26,
                   col_a=[f[0] for f in grid], fila2=grid[1], b1="", grid=grid)


HOY = datetime(2026, 11, 29, 8, 0)
PAC = Paciente(cama="202", nombre="Fulano de Tal Perez")


def test_misma_muestra_no_duplica_y_renombra():
    mañana = parsear_muestra(SEG_BH.replace("27/11/2026 13:58", "28/11/2026 03:05"))
    pe = _pestana([("27/11", {4: "1"}), ("28/11", dict(mañana.filas))])
    gas, lytes = parsear_muestra(SEG_GAS), parsear_muestra(SEG_LYTES)
    plan = planear(pe, PAC, [mañana, gas, lytes], HOY)
    assert plan.columnas_nuevas == ["28/11 (13:36)"]           # 13:36 y 13:37 = una sola toma
    assert plan.renombradas == ["28/11 -> 28/11 (03:05)"]
    assert plan.celdas[(2, 2)] == "28/11 (03:05)"
    assert plan.celdas[(87, 3)] == "7.44" and plan.celdas[(46, 3)] == "134.7"
    assert plan.insertar_columnas == []                         # va al final


def test_una_sola_muestra_del_dia_sin_hora():
    pe = _pestana([("27/11", {4: "1"})])
    m = parsear_muestra(SEG_BH.replace("27/11/2026 13:58", "29/11/2026 04:00"))
    plan = planear(pe, PAC, [m], HOY)
    assert plan.columnas_nuevas == ["29/11"] and plan.celdas[(4, 2)] == "6.19"
    # EXTRAS con etiqueta en amarillo desde la fila 199
    assert plan.celdas[(199, 0)] == "%MIELOCITOS" and (199, 0) in plan.amarillas and plan.celdas[(199, 2)] == "5.0"


def test_inserta_en_orden_cronologico():
    pe = _pestana([("26/11", {4: "1"}), ("28/11", {4: "2"})])
    m = parsear_muestra(SEG_BH)          # 27/11 13:58 -> entre 26 y 28
    plan = planear(pe, PAC, [m], HOY)
    assert plan.insertar_columnas == [2] and plan.celdas[(2, 2)] == "27/11"


def test_diferencias_y_corregir():
    m = parsear_muestra(SEG_GAS.replace("28/11/2026 13:36", "28/11/2026 05:43"))
    pe = _pestana([("28/11", {87: "7.44", 88: "34", 89: "27", 105: "146", 106: "1.4"})])
    plan = planear(pe, PAC, [m], HOY)
    assert plan.diferencias == ["B89: Sheet=27 portal=43"] and (89, 1) not in plan.celdas
    plan = planear(pe, PAC, [m], HOY, corregir=True)
    assert plan.celdas[(89, 1)] == "43"


def test_encabezados_raros():
    assert leer_encabezado("27/11 C2", HOY)[2] is False
    assert leer_encabezado("28/11 (03:05)", HOY)[1] is True
