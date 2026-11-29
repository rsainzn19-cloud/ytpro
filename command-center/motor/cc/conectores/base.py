"""Interfaz común de los conectores (YouTube, TikTok, Instagram, Facebook)."""
from abc import ABC, abstractmethod
from pathlib import Path
from typing import Callable

PLATAFORMAS = ("youtube", "tiktok", "instagram", "facebook")


class Conector(ABC):
    plataforma: str

    def __init__(self, plataforma: str):
        self.plataforma = plataforma

    @abstractmethod
    def publicar(self, ruta: Path, texto: dict, avance: Callable[[int, str], None]) -> dict:
        """Devuelve {"id_externo", "url", "estado": "publicado"|"privado"|"seco"}."""

    def estadisticas(self, ids_externos: list) -> dict:
        raise NotImplementedError("plan 2")
