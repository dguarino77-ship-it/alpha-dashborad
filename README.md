# ALPHA

Sistema di **segnali** su PAXG/USDT (token che segue il prezzo dell'oro), con il suo sito web.

> ALPHA analizza, avvisa e registra. **NON OPERA MAI.**
> Freqtrade gira solo in `dry_run`, senza chiavi API dell'exchange.

## Struttura

| Cartella | Contenuto |
|---|---|
| `user_data/` | Freqtrade: `config.json` (dry-run), strategie, dati (non su Git) |
| `scripts/` | `safety_check.py`, `check_secrets.py`, `verify_data.py`, `analyze_weekend.py` |
| `tests/` | Test automatici (pytest) |
| `docs/` | Report delle fasi e decisioni |
| `archive/` | Strategie bocciate |

## Comandi principali

```bash
uv venv .venv --python 3.13 && source .venv/bin/activate
uv pip install -r requirements.txt

python scripts/safety_check.py            # SEMPRE prima di avviare Freqtrade
freqtrade download-data -c user_data/config.json --timerange 20200801- --timeframes 1h 4h
python scripts/verify_data.py             # controlla buchi e coerenza dei dati
python -m pytest -q                        # test automatici
```

Hook Git (locale, da installare in ogni nuovo clone):

```bash
printf '#!/bin/sh\nexec "$(git rev-parse --show-toplevel)/.venv/bin/python" "$(git rev-parse --show-toplevel)/scripts/check_secrets.py"\n' > .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
```

## Segreti
Vanno solo in `.env` (modello: `.env.example`), che è in `.gitignore`.
Mai chiavi API di exchange.

## Fasi
1. ✅ Setup, dati e verifica → [`docs/fase1_dati.md`](docs/fase1_dati.md)
2. Strategia e test sugli indicatori
3. Backtest e validazione 70/30
4. Backend FastAPI
5. Sito (PWA)
6. Dry-run live e Telegram
7. Risk manager e controlli di sicurezza
8. Messa online
