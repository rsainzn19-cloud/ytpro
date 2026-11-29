import json

from conftest import correr

TEXTO = {"titulo": "El microondas nació de un chocolate", "descripcion": "", "hashtags": ["#shorts"]}


def publicar(cfg, **datos):
    return correr(["publicar", "--json", json.dumps(datos)], cfg=cfg)


def test_publicar_seco_emite_progreso_y_resultado(tmp_path, config_tmp):
    video = tmp_path / "v.mp4"
    video.write_bytes(b"x")
    codigo, eventos = publicar(config_tmp, ruta=str(video), plataforma="tiktok", texto=TEXTO, seco=True)
    assert codigo == 0
    assert [e["pct"] for e in eventos if e["tipo"] == "progreso"] == [0, 50, 100]
    r = eventos[-1]["datos"]
    assert r["plataforma"] == "tiktok" and r["estado"] == "seco" and r["url"] is None
    assert r["id_externo"].startswith("seco-tiktok-") and len(r["id_externo"]) == len("seco-tiktok-") + 8


def test_publicar_plataforma_invalida(tmp_path, config_tmp):
    video = tmp_path / "v.mp4"
    video.write_bytes(b"x")
    codigo, eventos = publicar(config_tmp, ruta=str(video), plataforma="myspace", texto=TEXTO, seco=True)
    assert codigo == 1 and eventos[-1]["codigo"] == "plataforma_invalida"


def test_publicar_archivo_no_existe(tmp_path, config_tmp):
    codigo, eventos = publicar(config_tmp, ruta=str(tmp_path / "no.mp4"), plataforma="youtube", texto=TEXTO, seco=True)
    assert codigo == 1 and eventos[-1]["codigo"] == "archivo_no_existe"


def test_publicar_real_no_disponible_en_plan1(tmp_path, config_tmp):
    video = tmp_path / "v.mp4"
    video.write_bytes(b"x")
    codigo, eventos = publicar(config_tmp, ruta=str(video), plataforma="youtube", texto=TEXTO, seco=False)
    assert codigo == 1 and eventos[-1]["codigo"] == "conector_no_disponible"
    assert not any(e["tipo"] == "progreso" for e in eventos)
