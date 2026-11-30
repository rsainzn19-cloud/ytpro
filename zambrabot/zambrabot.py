#!/usr/bin/env python3
"""Zambrabot: labs del portal Resultados iPLUS -> censo de Cardiología.

    python zambrabot.py                   busca el censo de HOY en Drive y lo actualiza
    python zambrabot.py --sheet LINK      usa ese Sheet (link completo o ID)
    python zambrabot.py --prueba          escribe en SHEET_ID_PRUEBA (copia)
    python zambrabot.py --simular         lee todo y muestra el plan, no escribe
    python zambrabot.py --verificar       compara lo que ya está en el Sheet contra el portal
    python zambrabot.py --corregir        además corrige celdas que no coinciden con el portal
    python zambrabot.py --camas 202,212   solo esas camas
    python zambrabot.py --descubrir       graba la pestaña Network de iPLUS (buscar API JSON)
    python zambrabot.py --descubrir-pacs  lo mismo para VuePACS (Rx/eco), login a mano

En pantalla y en los archivos de salida solo aparecen camas e iniciales."""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import sys
from datetime import datetime
from pathlib import Path

from dotenv import load_dotenv

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))

from zb import portal as zportal  # noqa: E402
from zb.censo import (Pestana, PlanCama, elegir_pestana, leer_censo, leer_encabezado,  # noqa: E402
                      planear, titulo_nueva_pestana)
from zb.imagenes import generar_png  # noqa: E402

PACS_URL = "https://miestudiorx.tecsalud.mx/portal/"


def env(nombre: str, defecto: str | None = None, requerido: bool = True) -> str:
    v = os.getenv(nombre, defecto)
    if requerido and not v:
        raise SystemExit(f"Falta {nombre} en .env (ver .env.example)")
    return v or ""


def args():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--prueba", action="store_true", help="usar SHEET_ID_PRUEBA")
    ap.add_argument("--sheet", help="link o ID del Sheet (si no, busca el censo de hoy en Drive)")
    ap.add_argument("--simular", action="store_true", help="no escribir nada en el Sheet")
    ap.add_argument("--verificar", action="store_true", help="solo comparar Sheet vs portal (no escribe)")
    ap.add_argument("--corregir", action="store_true", help="sobrescribir celdas que difieren del portal")
    ap.add_argument("--camas", help="solo estas camas, ej. 202,212")
    ap.add_argument("--descubrir", action="store_true", help="grabar tráfico de iPLUS (DevTools/Network)")
    ap.add_argument("--descubrir-pacs", action="store_true", help="grabar tráfico de VuePACS")
    ap.add_argument("--una-lectura", action="store_true", help="no hacer la doble lectura")
    ap.add_argument("--ver", action="store_true", help="mostrar el navegador")
    return ap.parse_args()


def ultima_fecha(pe: Pestana, hoy: datetime) -> datetime | None:
    fechas = [leer_encabezado(t, hoy) for t in pe.fila2[1:] if str(t).strip()]
    fechas = [f[0] for f in fechas if f]
    return max(fechas) if fechas else None


async def principal(a) -> int:
    load_dotenv(AQUI / ".env")
    url = env("PORTAL_URL", "https://resultados.tecsalud.mx")
    zportal.cargar_selectores(AQUI / "portal_sel.json")

    if a.descubrir or a.descubrir_pacs:
        if a.descubrir_pacs:
            r = await zportal.descubrir(PACS_URL, "", "", AQUI / "descubrimiento_pacs")
        else:
            r = await zportal.descubrir(url, env("PORTAL_USUARIO"), env("PORTAL_PASSWORD"),
                                        AQUI / "descubrimiento")
        print(f"Listo: {r}")
        print("Hay API JSON: SÍ" if zportal.hay_api(r) else "No vi respuestas JSON.")
        print("resumen_red.txt y dom.txt no tienen valores de pacientes; red.har SÍ, no lo compartas.")
        return 0

    usuario, password = env("PORTAL_USUARIO"), env("PORTAL_PASSWORD")
    from zb.sheets import Libro, buscar_censo_del_dia, conectar, id_de
    api, drive = conectar(AQUI / env("GOOGLE_CREDENCIALES", "credentials.json"), AQUI / "token.json")
    hoy = datetime.now()
    if a.sheet:
        sheet_id = id_de(a.sheet)
    elif a.prueba:
        sheet_id = env("SHEET_ID_PRUEBA")
    else:
        sheet_id = env("SHEET_ID", "", requerido=False) or buscar_censo_del_dia(drive, hoy)
        if not sheet_id:
            raise SystemExit("No encontré el censo de hoy en Drive. Usa --sheet LINK.")
    libro = Libro(api, sheet_id)

    pacientes, avisos_censo = leer_censo(libro.leer_censo())
    if a.camas:
        quiero = {c.strip() for c in a.camas.split(",")}
        pacientes = [p for p in pacientes if p.cama in quiero]

    titulos_cama = [t for t in libro.hojas if t[:3].isdigit()]
    pestanas = libro.leer_pestanas(titulos_cama)
    if "202" not in pestanas:
        raise SystemExit("No encontré la pestaña 202 (plantilla)")
    solo_leer = a.simular or a.verificar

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
                        columnas_grid=base.columnas_grid, col_a=base.col_a,
                        fila2=[base.fila2[0] if base.fila2 else "Fecha"], b1=p.nombre,
                        grid=[[f[0]] if f else [] for f in base.grid])
        pestanas[titulo] = nueva
        asignadas[p.cama] = nueva
        avisos_censo.append(f"Cama {p.cama} ({p.iniciales}): pestaña nueva '{titulo}' (copia de la 202)")
        siguiente_id += 1

    # ---- leer portal en paralelo (desde el día de la última columna cargada)
    alias_f = AQUI / "alias_busqueda.json"
    alias = json.loads(alias_f.read_text(encoding="utf-8")) if alias_f.exists() else {}
    trabajo = []
    for p in pacientes:
        if p.cama in asignadas:
            desde = zportal.rango_busqueda(ultima_fecha(asignadas[p.cama], hoy), p.ingreso, hoy,
                                           int(env("DIAS_MAX", "7")))
            trabajo.append((p, desde))
    print(f"Leyendo {len(trabajo)} pacientes del portal ({env('PARALELO', '3')} en paralelo)...")
    async with zportal.PortalUI(url, usuario, password, headless=not a.ver,
                                paralelo=int(env("PARALELO", "3")),
                                carpeta_debug=AQUI / "salida" / "errores", alias=alias) as portal:
        lecturas = await portal.leer_varios(trabajo, doble=not a.una_lectura)

    # ---- planear
    planes: list[PlanCama] = []
    for lec in lecturas:
        p = lec.paciente
        if not lec.encontrado:
            continue
        plan = planear(asignadas[p.cama], p, lec.muestras, hoy, corregir=a.corregir)
        if p.cama in b1_por_escribir and not plan.vacio:
            plan.celdas[(1, 1)] = b1_por_escribir[p.cama]
        plan.avisos += lec.avisos
        planes.append(plan)

    estructura = estructura_nuevas + libro.solicitudes_estructura(planes, pestanas)
    datos = libro.datos_valores([pl for pl in planes if not pl.vacio])

    # ---- escribir (una sola vez, en lote) y releer
    malos: list[str] = []
    if solo_leer:
        print("\n[SIN ESCRIBIR] modo simulación/verificación.")
    elif datos or estructura_nuevas:
        libro.escribir(estructura, datos)
        malos = libro.verificar_escrito(datos)

    # ---- salidas: PNG por cama + JSON por cama (para HC / Claude) + resumen en archivo
    salida = AQUI / env("CARPETA_SALIDA", "salida", requerido=False) / hoy.strftime("%Y-%m-%d")
    pngs = [generar_png(salida / "png", pl.cama, pl.iniciales, pl.muestras) for pl in planes if pl.muestras]
    exportar_json(salida / "json", lecturas, asignadas)
    texto = resumen(lecturas, planes, avisos_censo, malos, pngs, salida, solo_leer)
    (salida).mkdir(parents=True, exist_ok=True)
    (salida / f"resumen_{hoy:%H%M}.txt").write_text(texto, encoding="utf-8")
    print(texto)
    return 1 if malos or (a.verificar and any(pl.diferencias for pl in planes)) else 0


def exportar_json(carpeta: Path, lecturas, asignadas) -> None:
    """Un JSON por cama con todas las muestras leídas (etiqueta de la plantilla -> valor).
    Sin nombres: sirve para que Claude arme la HC o el reporte sin volver al portal."""
    carpeta.mkdir(parents=True, exist_ok=True)
    for lec in lecturas:
        pe = asignadas.get(lec.paciente.cama)
        if not lec.encontrado or not pe:
            continue
        datos = {"cama": lec.paciente.cama, "iniciales": lec.paciente.iniciales, "muestras": []}
        for m in sorted(lec.muestras, key=lambda x: x.fecha):
            datos["muestras"].append({
                "fecha": m.fecha.strftime("%d/%m/%Y %H:%M"),
                "estatus": "parcial" if m.parcial else "validada",
                "valores": {(pe.celda(r, 0) or f"fila {r}"): v for r, v in sorted(m.filas.items())},
                "extras": dict(m.extras)})
        (carpeta / f"cama-{lec.paciente.cama}.json").write_text(
            json.dumps(datos, ensure_ascii=False, indent=1), encoding="utf-8")


def resumen(lecturas, planes, avisos_censo, malos, pngs, salida, sin_escribir) -> str:
    L = ["=" * 60, f"ZAMBRABOT · {datetime.now():%d/%m/%Y %H:%M}" + ("  (SIN ESCRIBIR)" if sin_escribir else ""),
         "=" * 60]
    act = [pl for pl in planes if pl.columnas_nuevas or pl.rellenadas or pl.renombradas]
    L.append("\nACTUALIZADAS:" if act else "\nACTUALIZADAS: ninguna (sin labs nuevos)")
    for pl in sorted(act, key=lambda x: x.cama):
        partes = []
        if pl.columnas_nuevas:
            partes.append("nuevas " + ", ".join(pl.columnas_nuevas))
        if pl.renombradas:
            partes.append("encabezados " + ", ".join(pl.renombradas))
        if pl.rellenadas:
            partes.append(f"{pl.rellenadas} celdas vacías llenadas")
        L.append(f"  Cama {pl.cama} ({pl.iniciales}): " + "; ".join(partes))
    sin = [pl for pl in planes if pl not in act]
    if sin:
        L.append("\nSIN LABS NUEVOS: " + ", ".join(f"{pl.cama} ({pl.iniciales})" for pl in sorted(sin, key=lambda x: x.cama)))
    nf = [lec.paciente for lec in lecturas if not lec.encontrado]
    L.append("\nNO ENCONTRADOS EN EL PORTAL:" + ("" if nf else " ninguno"))
    for p in sorted(nf, key=lambda x: x.cama):
        L.append(f"  Cama {p.cama} ({p.iniciales})  -> agregar búsqueda en alias_busqueda.json")
    ex = [pl for pl in planes if pl.extras]
    L.append("\nEXTRAS (amarillo):" + ("" if ex else " nada"))
    for pl in ex:
        L.append(f"  Cama {pl.cama} ({pl.iniciales}): {'; '.join(dict.fromkeys(pl.extras))}")
    dif = [pl for pl in planes if pl.diferencias]
    if dif:
        L.append("\nNO COINCIDEN CON EL PORTAL (revisar; --corregir para arreglar):")
        for pl in dif:
            L.append(f"  Cama {pl.cama} ({pl.iniciales}): " + "; ".join(pl.diferencias))
    av = [(pl.cama, pl.iniciales, x) for pl in planes for x in dict.fromkeys(pl.avisos)]
    av += [(lec.paciente.cama, lec.paciente.iniciales, x) for lec in lecturas if not lec.encontrado for x in lec.avisos]
    if av or avisos_censo:
        L.append("\nAVISOS:")
        L += [f"  {x}" for x in avisos_censo]
        L += [f"  Cama {c} ({i}): {x}" for c, i, x in av]
    if malos:
        L.append(f"\n¡OJO! {len(malos)} celdas no coinciden al releer: {', '.join(malos[:20])}")
    elif act and not sin_escribir:
        L.append("\nVerificación: todo lo escrito se releyó y coincide.")
    if pngs:
        L.append(f"\nPNG ({len(pngs)}) y JSON por cama en: {salida}")
    return "\n".join(L)


if __name__ == "__main__":
    sys.exit(asyncio.run(principal(args())))
