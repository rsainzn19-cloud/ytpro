from cc import config


def test_config_respeta_CC_CONFIG(config_tmp):
    assert config.ruta_config() == config_tmp


def test_config_por_defecto(config_tmp):
    assert config.leer() == {"raiz_pipeline": None, "carpetas_entrada": [], "ffprobe": "ffprobe"}


def test_config_descarta_claves_desconocidas(config_tmp):
    r = config.guardar({"raiz_pipeline": "C:/x", "token": "secreto"})
    assert "token" not in r
    assert config.leer()["raiz_pipeline"] == "C:/x"
    assert "secreto" not in config_tmp.read_text(encoding="utf-8")
