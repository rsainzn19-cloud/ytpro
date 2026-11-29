import json
import subprocess
import sys
from pathlib import Path

import pytest

MOTOR = Path(__file__).resolve().parent.parent / "motor.py"
sys.path.insert(0, str(MOTOR.parent))


@pytest.fixture
def config_tmp(tmp_path, monkeypatch):
    ruta = tmp_path / "cfg" / "config.json"
    monkeypatch.setenv("CC_CONFIG", str(ruta))
    return ruta


def correr(args, env_extra=None, cfg=None, py_args=()):
    """Corre motor.py como lo hará el widget y devuelve (código, eventos)."""
    import os
    env = dict(os.environ)
    if cfg is not None:
        env["CC_CONFIG"] = str(cfg)
    env.update(env_extra or {})
    p = subprocess.run([sys.executable, "-I", *py_args, str(MOTOR), *args], capture_output=True, text=True, encoding="utf-8", env=env, timeout=120)
    eventos = [json.loads(l) for l in p.stdout.splitlines() if l.strip()]
    return p.returncode, eventos
