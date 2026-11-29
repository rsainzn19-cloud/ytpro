"""Conector en seco: hace todo menos publicar. No toca la red."""
import hashlib
from pathlib import Path
from typing import Callable

from .base import Conector


class ConectorSimulado(Conector):
    def publicar(self, ruta: Path, texto: dict, avance: Callable[[int, str], None]) -> dict:
        avance(0, "Preparando (en seco)")
        avance(50, "Simulando la subida")
        huella = hashlib.sha1(str(ruta).encode("utf-8")).hexdigest()[:8]
        avance(100, "Listo (en seco, no se publicó nada)")
        return {"id_externo": f"seco-{self.plataforma}-{huella}", "url": None, "estado": "seco"}
