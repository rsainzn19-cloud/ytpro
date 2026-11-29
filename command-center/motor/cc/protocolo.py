"""Eventos JSON por líneas en stdout: es lo único que lee el widget."""
import json
import sys


def emitir(tipo: str, **datos) -> None:
    linea = json.dumps({"tipo": tipo, **datos}, ensure_ascii=False)
    sys.stdout.write(linea + "\n")
    sys.stdout.flush()
