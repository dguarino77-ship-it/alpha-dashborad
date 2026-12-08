#!/usr/bin/env python3
"""
ALPHA - Verifica della qualità dei dati scaricati (nessun dato viene modificato).

Uso:  python scripts/verify_data.py [--json docs/data_quality.json]
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "user_data" / "data" / "binance"
PAIR_FILE = "PAXG_USDT-{tf}.feather"
TF = {"1h": pd.Timedelta(hours=1), "4h": pd.Timedelta(hours=4)}
MIN_YEARS = 2


def load(tf: str) -> pd.DataFrame:
    df = pd.read_feather(DATA / PAIR_FILE.format(tf=tf))
    df["date"] = pd.to_datetime(df["date"], utc=True)
    return df


def check(df: pd.DataFrame, tf: str) -> dict:
    step = TF[tf]
    first, last = df["date"].iloc[0], df["date"].iloc[-1]
    expected = int((last - first) / step) + 1
    dup = int(df["date"].duplicated().sum())
    full = pd.date_range(first, last, freq=step, tz="UTC")
    missing = full.difference(df["date"])

    # Raggruppa le candele mancanti in buchi continui
    gaps = []
    if len(missing):
        s = pd.Series(missing)
        group = (s.diff() != step).cumsum()
        for _, g in s.groupby(group):
            gaps.append({
                "da": g.iloc[0].isoformat(),
                "a": g.iloc[-1].isoformat(),
                "candele_mancanti": len(g),
                "ore": len(g) * step / pd.Timedelta(hours=1),
            })

    bad_ohlc = int(((df["high"] < df[["open", "close"]].max(axis=1))
                    | (df["low"] > df[["open", "close"]].min(axis=1))
                    | (df["low"] <= 0)).sum())
    zero_vol = int((df["volume"] == 0).sum())
    flat = int(((df["open"] == df["high"]) & (df["high"] == df["low"])
                & (df["low"] == df["close"])).sum())
    unsorted = int((df["date"].diff().dt.total_seconds() <= 0).sum())
    years = (last - first).days / 365.25

    return {
        "timeframe": tf,
        "prima_candela": first.isoformat(),
        "ultima_candela": last.isoformat(),
        "anni": round(years, 2),
        "anni_sufficienti": years >= MIN_YEARS,
        "candele_presenti": len(df),
        "candele_attese": expected,
        "candele_mancanti": len(missing),
        "completezza_pct": round(100 * len(df) / expected, 3),
        "numero_buchi": len(gaps),
        "buchi_principali": sorted(gaps, key=lambda g: -g["candele_mancanti"])[:10],
        "doppioni": dup,
        "fuori_ordine": unsorted,
        "ohlc_incoerenti": bad_ohlc,
        "volume_zero": zero_vol,
        "candele_piatte": flat,
    }


def cross_check(h1: pd.DataFrame, h4: pd.DataFrame) -> dict:
    """Ricostruisce le 4h dalle 1h e le confronta con le 4h di Binance."""
    g = h1.set_index("date").resample("4h", origin="epoch")
    rebuilt = pd.DataFrame({
        "open": g["open"].first(), "high": g["high"].max(),
        "low": g["low"].min(), "close": g["close"].last(),
        "n": g["close"].count(),
    })
    rebuilt = rebuilt[rebuilt["n"] == 4].add_suffix("_r")   # solo blocchi 4h completi
    m = h4.set_index("date").join(rebuilt, how="inner")
    cols = ("open", "high", "low", "close")
    rel = pd.DataFrame({c: (m[c] - m[f"{c}_r"]).abs() / m[c] * 100 for c in cols})
    mismatch = rel.max(axis=1) > 1e-6
    return {
        "blocchi_confrontati": len(m),
        "blocchi_diversi": int(mismatch.sum()),
        "date_blocchi_diversi": [d.isoformat() for d in rel.index[mismatch]][:20],
        "differenza_massima_pct": {c: round(float(rel[c].max()), 6) for c in cols},
        # tolleriamo anomalie isolate: meno dello 0,1% dei blocchi
        "coerenti": bool(mismatch.mean() < 0.001),
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--json", type=Path)
    args = ap.parse_args()

    h1, h4 = load("1h"), load("4h")
    result = {"1h": check(h1, "1h"), "4h": check(h4, "4h"),
              "coerenza_1h_4h": cross_check(h1, h4)}

    for tf in ("1h", "4h"):
        r = result[tf]
        print(f"\n=== PAXG/USDT {tf} ===")
        for k, v in r.items():
            if k != "buchi_principali":
                print(f"  {k:20s} {v}")
        for g in r["buchi_principali"]:
            print(f"    buco: {g['da']} -> {g['a']}  ({g['candele_mancanti']} candele, {g['ore']:.0f} ore)")
    print("\n=== Coerenza 1h vs 4h ===")
    for k, v in result["coerenza_1h_4h"].items():
        print(f"  {k:20s} {v}")

    if args.json:
        args.json.write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n")
        print(f"\nSalvato in {args.json}")
    ok = all(result[tf]["anni_sufficienti"] and result[tf]["doppioni"] == 0
             and result[tf]["ohlc_incoerenti"] == 0 and result[tf]["fuori_ordine"] == 0
             for tf in ("1h", "4h"))
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
