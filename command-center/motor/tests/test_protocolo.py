import json

from cc import protocolo


def test_emitir_una_linea_json_utf8(capsys):
    protocolo.emitir("aviso", mensaje="Sáinz y la ñ")
    salida = capsys.readouterr().out
    assert salida.endswith("\n") and salida.count("\n") == 1
    assert "Sáinz" in salida  # sin escapes \u
    assert json.loads(salida) == {"tipo": "aviso", "mensaje": "Sáinz y la ñ"}
