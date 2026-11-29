from conftest import correr


def test_cli_version(config_tmp):
    codigo, eventos = correr(["version"], cfg=config_tmp)
    assert codigo == 0
    assert eventos[-1]["tipo"] == "resultado"
    assert eventos[-1]["datos"]["version"] == "0.1.0"


def test_cli_config_guarda_y_devuelve(config_tmp):
    codigo, eventos = correr(["config", "--json", '{"carpetas_entrada": ["D:/Drive/entrada"]}'], cfg=config_tmp)
    assert codigo == 0
    assert eventos[-1]["datos"]["carpetas_entrada"] == ["D:/Drive/entrada"]


def test_cli_subcomando_desconocido(config_tmp):
    codigo, eventos = correr(["volar"], cfg=config_tmp)
    assert codigo == 1
    assert eventos[-1] == {"tipo": "error", "codigo": "subcomando_desconocido", "mensaje": eventos[-1]["mensaje"]}


def test_cli_json_invalido_es_error_no_traceback(config_tmp):
    codigo, eventos = correr(["config", "--json", "{no es json"], cfg=config_tmp)
    assert codigo == 1
    assert eventos[-1]["tipo"] == "error"


def test_cli_salida_utf8_aunque_la_consola_no_lo_sea(config_tmp):
    # En Windows, un pipe usa cp1252; aquí lo imitamos con una consola ASCII.
    codigo, eventos = correr(["config", "--json", '{"raiz_pipeline": "C:/Users/Rodrigo Sáinz/ñ"}'],
                             cfg=config_tmp, env_extra={"LC_ALL": "C"}, py_args=("-X", "utf8=0"))
    assert codigo == 0
    assert eventos[-1]["datos"]["raiz_pipeline"] == "C:/Users/Rodrigo Sáinz/ñ"
