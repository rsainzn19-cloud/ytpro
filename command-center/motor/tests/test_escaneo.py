import json
import shutil
import subprocess

import pytest

from cc import escaneo
from conftest import correr

pytestmark = pytest.mark.skipif(shutil.which("ffmpeg") is None, reason="necesita ffmpeg")


def mp4(ruta, ancho=1080, alto=1920):
    ruta.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"testsrc=size={ancho}x{alto}:rate=10",
                    "-t", "2", "-pix_fmt", "yuv420p", str(ruta)], check=True)
    return ruta


@pytest.fixture
def pipeline(tmp_path):
    raiz = tmp_path / "canal-historias-bloques"
    mp4(raiz / "salida" / "historia-alkemade" / "historia-alkemade.mp4")
    (raiz / "pipeline" / "guiones").mkdir(parents=True)
    (raiz / "pipeline" / "guiones" / "historia-alkemade.json").write_text(
        json.dumps({"idioma": "es", "titulo_youtube": "Cayó 5,500 metros sin paracaídas… y vivió"}), encoding="utf-8")
    return raiz


def cfg(raiz=None, entradas=(), ffprobe="ffprobe"):
    return {"raiz_pipeline": str(raiz) if raiz else None, "carpetas_entrada": [str(e) for e in entradas], "ffprobe": ffprobe}


def test_escanear_salida_con_guion(pipeline):
    [v] = escaneo.escanear(cfg(pipeline))
    assert v["origen"] == "salida" and v["clave"] == "salida:salida/historia-alkemade/historia-alkemade.mp4"
    assert v["titulo"] == "Cayó 5,500 metros sin paracaídas… y vivió" and v["idioma"] == "es"
    assert v["guion_id"] == "historia-alkemade"
    assert (v["ancho"], v["alto"]) == (1080, 1920) and v["duracion_s"] == pytest.approx(2, abs=0.2)
    assert v["baja_resolucion"] is False and v["aviso"] is None


def test_ignora_borrador_y_cache(pipeline):
    d = pipeline / "salida" / "historia-alkemade"
    shutil.copy(d / "historia-alkemade.mp4", d / "historia-alkemade_borrador.mp4")
    mp4(d / "cache" / "prueba" / "toma.mp4", 108, 192)
    mp4(pipeline / "canales" / "ciencia" / "salida" / "rayo" / "rayo_B_sintetizador.mp4")
    mp4(pipeline / "canales" / "ciencia" / "salida" / "rayo" / "cache" / "x.mp4", 108, 192)
    claves = sorted(v["clave"] for v in escaneo.escanear(cfg(pipeline)))
    assert claves == ["salida:canales/ciencia/salida/rayo/rayo_B_sintetizador.mp4",
                      "salida:salida/historia-alkemade/historia-alkemade.mp4"]


def test_escanear_entrada_marca_baja_resolucion(tmp_path):
    entrada = tmp_path / "entrada"
    mp4(entrada / "whatsapp.mp4", 720, 1280)
    mp4(entrada / "sub" / "no_baja.mp4")
    [v] = escaneo.escanear(cfg(entradas=[entrada]))
    assert v["origen"] == "entrada" and v["clave"] == "entrada:whatsapp.mp4"
    assert v["baja_resolucion"] is True and v["guion_id"] is None and v["titulo"] is None


def test_escanear_ruta_con_espacios_y_acentos(tmp_path):
    entrada = tmp_path / "Rodrigo Sáinz" / "Command Center" / "entrada"
    mp4(entrada / "versión final.mp4")
    [v] = escaneo.escanear(cfg(entradas=[entrada]))
    assert v["nombre"] == "versión final.mp4"
    assert (entrada / "versión final.mp4").samefile(v["ruta"])


def test_escanear_sin_ffprobe(tmp_path):
    entrada = tmp_path / "entrada"
    mp4(entrada / "a.mp4")
    [v] = escaneo.escanear(cfg(entradas=[entrada], ffprobe="no-existe-ffprobe"))
    assert (v["ancho"], v["alto"], v["duracion_s"]) == (None, None, None)
    assert v["baja_resolucion"] is False and v["aviso"]


def test_escanear_mp4_corrupto(tmp_path):
    entrada = tmp_path / "entrada"
    entrada.mkdir()
    (entrada / "medio_copiado.mp4").write_bytes(bytes(range(256)) * 4)
    [v] = escaneo.escanear(cfg(entradas=[entrada]))
    assert v["ancho"] is None and v["aviso"] and v["tamano_bytes"] == 1024


def test_carpeta_inexistente_da_aviso(tmp_path, config_tmp):
    correr(["config", "--json", json.dumps({"carpetas_entrada": [str(tmp_path / "no-hay")]})], cfg=config_tmp)
    codigo, eventos = correr(["escanear"], cfg=config_tmp)
    assert codigo == 0
    assert any(e["tipo"] == "aviso" and "no-hay" in e["mensaje"] for e in eventos)
    assert eventos[-1] == {"tipo": "resultado", "datos": {"videos": []}}
