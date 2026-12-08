#!/usr/bin/env python3
"""
ALPHA - Analisi del weekend su PAXG/USDT 1h (solo analisi, nessuna modifica ai dati).

L'oro "vero" (OTC/COMEX) è chiuso circa da venerdì 21-22:00 a domenica 22-23:00 UTC.
Consideriamo "weekend" le candele con apertura in [ven 22:00, dom 22:00) UTC:
in quella finestra l'oro è chiuso sia con l'ora legale sia senza.

Domande:
 1. Il mercato nel weekend è più sottile (meno volume)?
 2. Il movimento fatto da PAXG nel weekend viene confermato o annullato
    quando l'oro vero riapre?

Uso: python scripts/analyze_weekend.py [--json docs/weekend_analysis.json]
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
FILE = ROOT / "user_data" / "data" / "binance" / "PAXG_USDT-1h.feather"


def is_weekend(ts: pd.Series) -> pd.Series:
    dow, hour = ts.dt.day_of_week, ts.dt.hour       # lun=0 ... dom=6
    return ((dow == 4) & (hour >= 22)) | (dow == 5) | ((dow == 6) & (hour < 22))


def quality(df: pd.DataFrame) -> dict:
    out = {}
    for name, sub in (("feriale", df[~df.wknd]), ("weekend", df[df.wknd])):
        out[name] = {
            "candele": len(sub),
            "volume_mediano_usdt_ora": round(float(sub.qvol.median()), 0),
            "movimento_medio_assoluto_pct": round(float(sub.ret.abs().mean() * 100), 4),
            "escursione_media_pct": round(float(sub.range_pct.mean() * 100), 4),
            "candele_piatte_pct": round(float(sub.flat.mean() * 100), 2),
        }
    out["rapporto_volume_weekend_su_feriale"] = round(
        out["weekend"]["volume_mediano_usdt_ora"] / out["feriale"]["volume_mediano_usdt_ora"], 3)
    return out


def reversal(df: pd.DataFrame) -> dict:
    """Per ogni weekend: movimento ven 22:00 -> dom 22:00, poi le 24 ore dopo la riapertura."""
    s = df.set_index("date")["close"]
    rows = []
    for fri in s.index[(s.index.day_of_week == 4) & (s.index.hour == 21)]:
        start = fri                                   # close candela 21:00 = prezzo alle 22:00
        end = fri + pd.Timedelta(hours=48)            # close candela dom 21:00 = prezzo dom 22:00
        after = end + pd.Timedelta(hours=24)
        if start in s.index and end in s.index and after in s.index:
            rows.append({
                "venerdi": start,
                "weekend": s[end] / s[start] - 1,
                "dopo_24h": s[after] / s[end] - 1,
            })
    r = pd.DataFrame(rows)
    big = r[r.weekend.abs() > r.weekend.abs().quantile(0.75)]   # weekend con movimento ampio
    slope = float(np.polyfit(r.weekend, r.dopo_24h, 1)[0])
    same_dir = float((np.sign(big.weekend) == np.sign(big.dopo_24h)).mean())
    return {
        "weekend_analizzati": len(r),
        "correlazione_weekend_vs_24h_dopo": round(float(r.weekend.corr(r.dopo_24h)), 3),
        "pendenza_regressione": round(slope, 3),
        "movimento_medio_assoluto_weekend_pct": round(float(r.weekend.abs().mean() * 100), 3),
        "weekend_ampi_analizzati": len(big),
        "weekend_ampi_proseguiti_stessa_direzione_pct": round(same_dir * 100, 1),
        "weekend_ampi_movimento_medio_dopo_pct": round(
            float((np.sign(big.weekend) * big.dopo_24h).mean() * 100), 3),
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--json", type=Path)
    args = ap.parse_args()

    df = pd.read_feather(FILE)
    df["date"] = pd.to_datetime(df["date"], utc=True)
    df["wknd"] = is_weekend(df["date"])
    df["qvol"] = df["volume"] * df["close"]
    df["ret"] = df["close"].pct_change()
    df["range_pct"] = (df["high"] - df["low"]) / df["close"]
    df["flat"] = (df["high"] == df["low"])

    result = {"tutto_il_periodo": {"qualita": quality(df), "inversione": reversal(df)}}
    recent = df[df.date >= "2023-01-01"].reset_index(drop=True)
    result["dal_2023"] = {"qualita": quality(recent), "inversione": reversal(recent)}

    # Volume per anno: utile a capire se i primi anni sono poco liquidi
    df["anno"] = df.date.dt.year
    result["volume_mediano_usdt_ora_per_anno"] = {
        int(y): round(float(v), 0) for y, v in df.groupby("anno").qvol.median().items()}
    result["candele_piatte_per_anno"] = {
        int(y): int(v) for y, v in df.groupby("anno").flat.sum().items()}

    print(json.dumps(result, indent=2, ensure_ascii=False, default=str))
    if args.json:
        args.json.write_text(json.dumps(result, indent=2, ensure_ascii=False, default=str) + "\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
