#!/usr/bin/env python3
"""
ALPHA - Controllo di sicurezza.

Da lanciare PRIMA di ogni avvio di Freqtrade. Se trova anche un solo problema
esce con codice 1, così l'avvio che viene dopo non parte:

    python scripts/safety_check.py && freqtrade trade -c user_data/config.json

Blocca se:
  - dry_run non è esattamente true
  - force_entry_enable è attivo
  - trading_mode non è spot (niente futures, niente leva)
  - ci sono chiavi o secret dell'exchange (in config, in ccxt_config,
    nelle variabili d'ambiente o nel file .env)
  - una variabile d'ambiente FREQTRADE__ tenta di spegnere il dry-run
  - .env non è in .gitignore o è stato caricato su Git
  - un file di config non si legge (meglio fermarsi che indovinare)

ALPHA analizza, avvisa e registra. NON OPERA MAI.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_CONFIG = ROOT / "user_data" / "config.json"

# Nomi di campo che contengono credenziali di un exchange (confronto senza maiuscole).
SECRET_FIELDS = {
    "key", "apikey", "api_key", "secret", "secretkey", "secret_key",
    "password", "uid", "privatekey", "private_key", "walletaddress",
    "token", "passphrase",
}
# Variabili d'ambiente che darebbero credenziali all'exchange.
SECRET_ENV_PREFIX = "FREQTRADE__EXCHANGE__"

TRUE_STRINGS = {"true", "1", "yes", "on"}


class Report:
    def __init__(self) -> None:
        self.errors: list[str] = []
        self.oks: list[str] = []

    def ok(self, msg: str) -> None:
        self.oks.append(msg)

    def fail(self, msg: str) -> None:
        self.errors.append(msg)


def _has_value(v) -> bool:
    """True se il valore non è vuoto (stringa non vuota, numero, lista piena...)."""
    if v is None:
        return False
    if isinstance(v, str):
        return v.strip() != ""
    if isinstance(v, (list, dict)):
        return len(v) > 0
    return True


def _find_secrets(obj, path: str = "") -> list[str]:
    """Cerca ricorsivamente campi-credenziale con un valore."""
    found = []
    if isinstance(obj, dict):
        for k, v in obj.items():
            p = f"{path}.{k}" if path else k
            if k.lower() in SECRET_FIELDS and not isinstance(v, (dict, list)) and _has_value(v):
                found.append(p)
            found += _find_secrets(v, p)
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            found += _find_secrets(v, f"{path}[{i}]")
    return found


def load_config(path: Path, rep: Report) -> dict | None:
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        rep.fail(f"{path.name}: file non trovato")
    except json.JSONDecodeError as e:
        rep.fail(f"{path.name}: non è un JSON valido ({e})")
    return None


def check_config(cfg: dict, name: str, rep: Report, is_main: bool) -> None:
    # 1) dry_run
    if "dry_run" in cfg or is_main:
        if cfg.get("dry_run") is True:
            rep.ok(f"{name}: dry_run = true")
        else:
            rep.fail(f"{name}: dry_run deve essere true (trovato: {cfg.get('dry_run')!r})")

    # 2) force_entry_enable
    if cfg.get("force_entry_enable", False) is not False:
        rep.fail(f"{name}: force_entry_enable deve essere false")
    elif is_main:
        rep.ok(f"{name}: force_entry_enable = false")

    # 3) solo spot
    tm = cfg.get("trading_mode", "spot")
    if tm != "spot":
        rep.fail(f"{name}: trading_mode deve essere 'spot' (trovato: {tm!r})")
    elif is_main:
        rep.ok(f"{name}: trading_mode = spot")

    # 4) nessuna credenziale dell'exchange
    ex = cfg.get("exchange", {})
    secrets = _find_secrets(ex, "exchange")
    if secrets:
        rep.fail(f"{name}: credenziali exchange presenti in: {', '.join(secrets)}")
    elif is_main:
        rep.ok(f"{name}: nessuna chiave/secret dell'exchange")


def check_env_vars(env: dict, source: str, rep: Report) -> None:
    bad = []
    dr = env.get("FREQTRADE__DRY_RUN")
    if dr is not None and dr.strip().lower() not in TRUE_STRINGS:
        bad.append(f"FREQTRADE__DRY_RUN={dr!r} spegnerebbe il dry-run")
    fe = env.get("FREQTRADE__FORCE_ENTRY_ENABLE")
    if fe is not None and fe.strip().lower() in TRUE_STRINGS:
        bad.append("FREQTRADE__FORCE_ENTRY_ENABLE attivo")
    tm = env.get("FREQTRADE__TRADING_MODE")
    if tm is not None and tm.strip().lower() != "spot":
        bad.append(f"FREQTRADE__TRADING_MODE={tm!r} (solo spot)")
    for k, v in env.items():
        if k.upper().startswith(SECRET_ENV_PREFIX) and _has_value(v):
            last = k.upper().split("__")[-1].lower()
            if last in SECRET_FIELDS:
                bad.append(f"{k} contiene una credenziale dell'exchange")
    if bad:
        for b in bad:
            rep.fail(f"{source}: {b}")
    else:
        rep.ok(f"{source}: nessuna variabile pericolosa")


def parse_dotenv(path: Path) -> dict:
    env = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        if line.startswith("export "):
            line = line[7:]
        k, v = line.split("=", 1)
        env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def check_git(root: Path, rep: Report) -> None:
    gi = root / ".gitignore"
    lines = gi.read_text(encoding="utf-8").splitlines() if gi.exists() else []
    if ".env" in [ln.strip() for ln in lines]:
        rep.ok(".gitignore contiene .env")
    else:
        rep.fail(".gitignore non contiene .env")
    try:
        out = subprocess.run(
            ["git", "-C", str(root), "log", "--all", "--format=%H", "--", ".env"],
            capture_output=True, text=True, timeout=30,
        )
        if out.returncode == 0 and out.stdout.strip():
            rep.fail(".env è presente nella storia di Git: i segreti vanno revocati e cambiati")
        elif out.returncode == 0:
            rep.ok(".env non è mai stato caricato su Git")
    except (OSError, subprocess.SubprocessError):
        rep.fail("impossibile verificare Git")


def run(config_paths: list[Path], root: Path = ROOT, env: dict | None = None) -> Report:
    rep = Report()
    env = dict(os.environ) if env is None else env
    seen: set[Path] = set()
    queue = [(p, i == 0) for i, p in enumerate(config_paths)]
    while queue:
        path, is_main = queue.pop(0)
        path = path.resolve()
        if path in seen:
            continue
        seen.add(path)
        cfg = load_config(path, rep)
        if cfg is None:
            continue
        check_config(cfg, path.name, rep, is_main)
        for extra in cfg.get("add_config_files", []) or []:
            queue.append(((path.parent / extra), False))

    check_env_vars(env, "variabili d'ambiente", rep)
    dotenv = root / ".env"
    if dotenv.exists():
        check_env_vars(parse_dotenv(dotenv), ".env", rep)
    check_git(root, rep)
    return rep


def main(argv: list[str]) -> int:
    paths = [Path(a) for a in argv] or [DEFAULT_CONFIG]
    rep = run(paths)
    print("ALPHA - controllo di sicurezza")
    for m in rep.oks:
        print(f"  OK    {m}")
    for m in rep.errors:
        print(f"  ERRORE {m}")
    if rep.errors:
        print(f"\nBLOCCATO: {len(rep.errors)} problema/i. Freqtrade NON deve partire.")
        return 1
    print("\nTutto in regola: modalità simulazione confermata.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
