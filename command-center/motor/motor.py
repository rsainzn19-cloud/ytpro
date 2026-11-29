"""CLI del motor: python -I motor.py <subcomando> [--json '<objeto>'].

Siempre termina con un evento "resultado" o "error" y sale con 0 o 1.
"""
import json
import os
import platform
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))  # -I quita esta carpeta

from cc import VERSION, config, escaneo  # noqa: E402
from cc.conectores import PLATAFORMAS, obtener_conector  # noqa: E402
from cc.protocolo import emitir  # noqa: E402


class ErrorMotor(Exception):
    def __init__(self, codigo: str, mensaje: str):
        super().__init__(mensaje)
        self.codigo = codigo


def cmd_version(_datos):
    return {"version": VERSION, "python": platform.python_version()}


def cmd_config(datos):
    return config.guardar(datos) if datos else config.leer()


def cmd_escanear(_datos):
    return {"videos": escaneo.escanear(config.leer(), avisar=lambda m: emitir("aviso", mensaje=m))}


def cmd_publicar(datos):
    plataforma = datos.get("plataforma")
    if plataforma not in PLATAFORMAS:
        raise ErrorMotor("plataforma_invalida", f"Plataforma desconocida: «{plataforma}».")
    ruta = Path(str(datos.get("ruta") or ""))
    if not ruta.is_file():
        raise ErrorMotor("archivo_no_existe", f"No encuentro el video: {ruta}")
    try:
        conector = obtener_conector(plataforma, seco=bool(datos.get("seco")))
    except NotImplementedError as e:
        raise ErrorMotor("conector_no_disponible", f"Publicar de verdad en {plataforma} todavía no está hecho.") from e
    texto = datos.get("texto") or {}
    r = conector.publicar(ruta, texto, lambda pct, msg: emitir("progreso", pct=pct, mensaje=msg))
    return {"plataforma": plataforma, **r}


COMANDOS = {"version": cmd_version, "config": cmd_config, "escanear": cmd_escanear, "publicar": cmd_publicar}


def _leer_args(argv):
    if not argv:
        raise ErrorMotor("subcomando_desconocido", "Falta el subcomando.")
    sub, resto = argv[0], argv[1:]
    datos = {}
    if resto:
        if resto[0] != "--json" or len(resto) != 2:
            raise ErrorMotor("argumentos_invalidos", "Uso: motor.py <subcomando> [--json '<objeto>']")
        texto = resto[1]
        try:
            texto = os.fsencode(texto).decode("utf-8")  # consola no UTF-8: argv llega con surrogates
        except UnicodeError:
            pass
        try:
            datos = json.loads(texto)
        except json.JSONDecodeError as e:
            raise ErrorMotor("argumentos_invalidos", f"El --json no es JSON válido: {e}") from e
        if not isinstance(datos, dict):
            raise ErrorMotor("argumentos_invalidos", "El --json debe ser un objeto.")
    return sub, datos


def main(argv) -> int:
    # El widget siempre lee UTF-8; en Windows un pipe sería cp1252.
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    try:
        sub, datos = _leer_args(argv)
        if sub not in COMANDOS:
            raise ErrorMotor("subcomando_desconocido", f"No conozco el subcomando «{sub}».")
        emitir("resultado", datos=COMANDOS[sub](datos))
        return 0
    except ErrorMotor as e:
        emitir("error", codigo=e.codigo, mensaje=str(e))
    except Exception as e:  # nunca un traceback suelto en stdout
        emitir("error", codigo="interno", mensaje=f"{type(e).__name__}: {e}")
    return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
