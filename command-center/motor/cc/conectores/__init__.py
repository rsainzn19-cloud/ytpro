from .base import PLATAFORMAS, Conector
from .simulado import ConectorSimulado


def obtener_conector(plataforma: str, seco: bool) -> Conector:
    if plataforma not in PLATAFORMAS:
        raise ValueError(plataforma)
    if seco:
        return ConectorSimulado(plataforma)
    raise NotImplementedError("plan 2")


__all__ = ["PLATAFORMAS", "Conector", "obtener_conector"]
