"""Config local de la PC. Nunca guarda tokens: eso va en otra carpeta (plan 2)."""
import json
import os
import sys
from pathlib import Path

POR_DEFECTO = {"raiz_pipeline": None, "carpetas_entrada": [], "ffprobe": "ffprobe"}


def ruta_config() -> Path:
    if os.environ.get("CC_CONFIG"):
        return Path(os.environ["CC_CONFIG"])
    if sys.platform == "win32" and os.environ.get("APPDATA"):
        return Path(os.environ["APPDATA"]) / "CommandCenter" / "config.json"
    return Path.home() / ".config" / "command-center" / "config.json"


def _limpiar(datos: dict) -> dict:
    return {k: v for k, v in datos.items() if k in POR_DEFECTO}


def leer() -> dict:
    ruta = ruta_config()
    guardado = {}
    if ruta.exists():
        guardado = _limpiar(json.loads(ruta.read_text(encoding="utf-8")))
    return {**POR_DEFECTO, **guardado}


def guardar(cambios: dict) -> dict:
    nuevo = {**leer(), **_limpiar(cambios)}
    ruta = ruta_config()
    ruta.parent.mkdir(parents=True, exist_ok=True)
    ruta.write_text(json.dumps(nuevo, ensure_ascii=False, indent=2), encoding="utf-8")
    return nuevo
