from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime

from .iplus import Muestra


@dataclass
class Paciente:
    cama: str
    nombre: str                          # solo se usa para buscar; nunca se imprime
    ingreso: datetime | None = None

    @property
    def iniciales(self) -> str:
        from .nombres import iniciales
        return iniciales(self.nombre)


@dataclass
class Lectura:
    paciente: Paciente
    encontrado: bool = False
    consulta: str = ""                   # texto que funcionó en el buscador (no se imprime)
    muestras: list[Muestra] = field(default_factory=list)
    avisos: list[str] = field(default_factory=list)   # sin nombres ni diagnósticos
