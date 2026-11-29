"""Busca los MP4 listos para subir. Solo lee: nunca escribe en el pipeline."""
import json
import subprocess
from datetime import datetime, timezone
from pathlib import Path
from typing import Callable, Optional


def _sondear(ffprobe: str, ruta: Path):
    """Devuelve (ancho, alto, duracion_s, aviso)."""
    try:
        p = subprocess.run([ffprobe, "-v", "error", "-select_streams", "v:0",
                            "-show_entries", "stream=width,height:format=duration", "-of", "json", str(ruta)],
                           capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=20)
    except FileNotFoundError:
        return None, None, None, f"No encontré ffprobe («{ffprobe}»); no sé la resolución ni la duración."
    except subprocess.TimeoutExpired:
        return None, None, None, "ffprobe tardó más de 20 s con este archivo."
    try:
        info = json.loads(p.stdout or "{}")
        stream = (info.get("streams") or [{}])[0]
        ancho, alto = int(stream["width"]), int(stream["height"])
        duracion = float(info["format"]["duration"])
        return ancho, alto, round(duracion, 2), None
    except (KeyError, ValueError, TypeError, IndexError):
        return None, None, None, "No pude leer el video: puede estar dañado o a medio copiar."


def _guion(raiz: Optional[Path], stem: str) -> dict:
    if raiz is None:
        return {}
    ruta = raiz / "pipeline" / "guiones" / f"{stem}.json"
    if not ruta.is_file():
        return {}
    try:
        g = json.loads(ruta.read_text(encoding="utf-8"))
    except (ValueError, OSError):
        return {}
    return {"guion_id": stem, "titulo": g.get("titulo_youtube"), "idioma": g.get("idioma")}


def _descartar(ruta: Path, base: Path) -> bool:
    partes = ruta.relative_to(base).parts
    return "cache" in partes[:-1] or ruta.stem.endswith("_borrador")


def _candidatos(raiz: Optional[Path], entradas: list, avisar: Callable[[str], None]):
    if raiz is not None:
        if not raiz.is_dir():
            avisar(f"La carpeta del pipeline no existe: {raiz}")
        else:
            salida = raiz / "salida"
            if salida.is_dir():
                for d in sorted(p for p in salida.iterdir() if p.is_dir()):
                    f = d / f"{d.name}.mp4"
                    if f.is_file():
                        yield "salida", raiz, f
            for f in sorted((raiz / "canales").glob("*/salida/**/*.mp4")):
                if f.is_file() and not _descartar(f, raiz):
                    yield "salida", raiz, f
    for e in entradas:
        carpeta = Path(e)
        if not carpeta.is_dir():
            avisar(f"La carpeta de entrada no existe: {carpeta}")
            continue
        for f in sorted(carpeta.glob("*.mp4")):
            if f.is_file():
                yield "entrada", carpeta, f


def escanear(config: dict, avisar: Optional[Callable[[str], None]] = None) -> list:
    avisar = avisar or (lambda _m: None)
    raiz = Path(config["raiz_pipeline"]) if config.get("raiz_pipeline") else None
    ffprobe = config.get("ffprobe") or "ffprobe"
    videos = []
    for origen, base, f in _candidatos(raiz, config.get("carpetas_entrada") or [], avisar):
        st = f.stat()
        ancho, alto, duracion, aviso = _sondear(ffprobe, f)
        g = _guion(raiz, f.stem) if origen == "salida" else {}
        videos.append({
            "clave": f"{origen}:{f.relative_to(base).as_posix()}",
            "nombre": f.name,
            "ruta": str(f.resolve()),
            "origen": origen,
            "tamano_bytes": st.st_size,
            "modificado": datetime.fromtimestamp(st.st_mtime, timezone.utc).isoformat(timespec="seconds"),
            "ancho": ancho, "alto": alto, "duracion_s": duracion,
            "baja_resolucion": bool(ancho and alto and (ancho < 1080 or alto < 1920)),
            "guion_id": g.get("guion_id"), "titulo": g.get("titulo"), "idioma": g.get("idioma"),
            "aviso": aviso,
        })
    return videos
