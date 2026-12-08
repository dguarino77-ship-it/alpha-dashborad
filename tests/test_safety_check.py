"""Test del controllo di sicurezza: ogni configurazione pericolosa deve essere bloccata."""
import json
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import safety_check as sc  # noqa: E402


@pytest.fixture
def project(tmp_path):
    """Finto progetto: repo git con .gitignore corretto e una config sicura."""
    subprocess.run(["git", "init", "-q", str(tmp_path)], check=True)
    (tmp_path / ".gitignore").write_text(".env\n")
    return tmp_path


def safe_config():
    return json.loads((ROOT / "user_data" / "config.json").read_text())


def write(project, cfg, name="config.json"):
    p = project / name
    p.write_text(json.dumps(cfg))
    return p


def run(project, cfg, env=None):
    return sc.run([write(project, cfg)], root=project, env=env or {})


def test_config_reale_del_progetto_passa():
    rep = sc.run([ROOT / "user_data" / "config.json"], root=ROOT, env={})
    assert rep.errors == []


def test_config_sicura_passa(project):
    assert run(project, safe_config()).errors == []


@pytest.mark.parametrize("value", [False, "true", 1, None])
def test_dry_run_non_true_blocca(project, value):
    cfg = safe_config()
    cfg["dry_run"] = value
    assert run(project, cfg).errors


def test_dry_run_mancante_blocca(project):
    cfg = safe_config()
    del cfg["dry_run"]
    assert run(project, cfg).errors


def test_force_entry_blocca(project):
    cfg = safe_config()
    cfg["force_entry_enable"] = True
    assert run(project, cfg).errors


def test_futures_blocca(project):
    cfg = safe_config()
    cfg["trading_mode"] = "futures"
    assert run(project, cfg).errors


@pytest.mark.parametrize("field", ["key", "secret", "password", "uid"])
def test_credenziali_exchange_bloccano(project, field):
    cfg = safe_config()
    cfg["exchange"][field] = "abc123"
    assert run(project, cfg).errors


def test_credenziali_nascoste_in_ccxt_config_bloccano(project):
    cfg = safe_config()
    cfg["exchange"]["ccxt_config"]["apiKey"] = "abc123"
    assert run(project, cfg).errors


@pytest.mark.parametrize("env", [
    {"FREQTRADE__DRY_RUN": "false"},
    {"FREQTRADE__DRY_RUN": "0"},
    {"FREQTRADE__FORCE_ENTRY_ENABLE": "true"},
    {"FREQTRADE__TRADING_MODE": "futures"},
    {"FREQTRADE__EXCHANGE__KEY": "abc"},
    {"FREQTRADE__EXCHANGE__SECRET": "abc"},
])
def test_variabili_ambiente_pericolose_bloccano(project, env):
    assert run(project, safe_config(), env=env).errors


def test_telegram_in_env_e_permesso(project):
    env = {"FREQTRADE__TELEGRAM__TOKEN": "123:abc", "FREQTRADE__DRY_RUN": "true"}
    assert run(project, safe_config(), env=env).errors == []


def test_dotenv_pericoloso_blocca(project):
    (project / ".env").write_text("FREQTRADE__DRY_RUN=false\n")
    assert run(project, safe_config()).errors


def test_config_aggiuntiva_pericolosa_blocca(project):
    write(project, {"dry_run": False}, "extra.json")
    cfg = safe_config()
    cfg["add_config_files"] = ["extra.json"]
    assert run(project, cfg).errors


def test_json_non_valido_blocca(project):
    p = project / "config.json"
    p.write_text("{ non valido")
    assert sc.run([p], root=project, env={}).errors


def test_gitignore_senza_env_blocca(project):
    (project / ".gitignore").write_text("")
    assert run(project, safe_config()).errors


def test_env_nella_storia_git_blocca(project):
    (project / ".gitignore").write_text("")
    (project / ".env").write_text("X=1\n")
    git = ["git", "-C", str(project), "-c", "user.email=t@t", "-c", "user.name=t"]
    subprocess.run(git + ["add", ".env"], check=True)
    subprocess.run(git + ["commit", "-qm", "x"], check=True)
    (project / ".gitignore").write_text(".env\n")
    assert run(project, safe_config()).errors


def test_main_esce_con_1_se_bloccato(project, monkeypatch):
    cfg = safe_config()
    cfg["dry_run"] = False
    p = write(project, cfg)
    monkeypatch.setattr(sc, "ROOT", project)
    assert sc.main([str(p)]) == 1
