#!/usr/bin/env python3
"""
ALPHA - Controllo segreti prima del commit.

Esamina i file "in stage" (quelli che stanno per andare nel commit) e blocca
se trova segreti. Installato come hook di Git in .git/hooks/pre-commit.
Uso manuale:  python scripts/check_secrets.py          (file in stage)
              python scripts/check_secrets.py --all    (tutti i file tracciati)
"""
from __future__ import annotations

import re
import subprocess
import sys

PATTERNS = {
    "token Telegram": re.compile(r"\b\d{8,10}:[A-Za-z0-9_-]{35}\b"),
    "chiave privata": re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
    "possibile chiave API (64 caratteri)": re.compile(r"(?<![A-Za-z0-9])[A-Za-z0-9]{64}(?![A-Za-z0-9])"),
    "chiave AWS": re.compile(r"\bAKIA[0-9A-Z]{16}\b"),
    "token GitHub": re.compile(r"\bgh[pousr]_[A-Za-z0-9]{36,}\b"),
}
# Valori di config non vuoti per campi sensibili (password, token, secret...)
JSON_SECRET = re.compile(
    r'"(key|secret|password|token|jwt_secret_key|chat_id|apiKey)"\s*:\s*"([^"]+)"', re.I  # check_secrets: ignora
)
# Una riga con questo commento viene saltata (solo per le regole stesse, mai per valori veri).
IGNORE_MARK = "check_secrets: ignora"
FORBIDDEN_FILES = re.compile(r"(^|/)\.env($|\.(?!example$))")


def git(*args: str) -> str:
    return subprocess.run(["git", *args], capture_output=True, text=True, check=True).stdout


def main(argv: list[str]) -> int:
    if "--all" in argv:
        files = git("ls-files").splitlines()
        read = lambda f: open(f, encoding="utf-8", errors="ignore").read()  # noqa: E731
    else:
        files = git("diff", "--cached", "--name-only", "--diff-filter=ACMR").splitlines()
        read = lambda f: git("show", f":{f}")  # noqa: E731
    problems = []
    for f in files:
        if FORBIDDEN_FILES.search(f):
            problems.append(f"{f}: i file .env non vanno MAI su GitHub")
            continue
        if f.endswith((".feather", ".png", ".jpg", ".ico", ".sqlite", ".zip")):
            continue
        try:
            text = read(f)
        except (subprocess.CalledProcessError, OSError):
            continue
        for n, line in enumerate(text.splitlines(), 1):
            if IGNORE_MARK in line:
                continue
            for name, pat in PATTERNS.items():
                if pat.search(line):
                    problems.append(f"{f}:{n}: {name}")
            m = JSON_SECRET.search(line)
            if m:
                problems.append(f"{f}:{n}: campo '{m.group(1)}' con un valore")
    if problems:
        print("BLOCCATO - possibili segreti nel commit:")
        for p in problems:
            print("  -", p)
        print("Sposta i segreti in .env (che è in .gitignore) e riprova.")
        return 1
    print(f"Controllo segreti: OK ({len(files)} file esaminati)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
