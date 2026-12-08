# Fase 1 — Setup e verifica dei dati

Data: 2026-12-08 · Mercato: PAXG/USDT, Binance spot · Fonte: `data-api.binance.vision` (endpoint pubblico, solo dati)

## 1. Accesso ai dati

| Indirizzo | Esito | Nota |
|---|---|---|
| `api.binance.com` | ❌ HTTP 451 | Binance blocca la località del server cloud |
| `data-api.binance.vision` | ✅ | Endpoint ufficiale di Binance per i soli dati di mercato pubblici. Non accetta ordini |
| `data.binance.vision` | ✅ | Archivio storico (riserva) |

La config punta CCXT su `data-api.binance.vision`. È anche una **barriera di sicurezza in più**: quell'indirizzo non accetta ordini.

## 2. Qualità dei dati (`scripts/verify_data.py` → `docs/data_quality.json`)

| | 1h | 4h |
|---|---|---|
| Periodo | 28/08/2020 → 08/12/2026 (6,28 anni) | uguale |
| Candele presenti / attese | 55.010 / 55.030 | 13.757 / 13.757 |
| Mancanti | **20** (99,96% completo), in 10 buchi, il più lungo **4 ore** | 0 |
| Doppioni, fuori ordine, OHLC incoerenti | 0 | 0 |
| Volume zero / candele piatte | 6 / 43 (41 piatte nel 2020) | 0 / 0 |

- 9 buchi su 10 sono nel 2020-2021, quasi certamente manutenzioni di Binance. L'ultimo è del 24/03/2023 (1 candela).
- **Coerenza 1h ↔ 4h**: ricostruendo le 4h dalle 1h, 13.743 blocchi su 13.744 coincidono esattamente. L'unica differenza è il 19/09/2020 alle 04:00, sull'apertura (0,41%).
- Le candele ancora aperte non vengono salvate: l'ultima 1h è quella delle 09:00, chiusa alle 10:00.

### Proposta: usare i dati dal 01/01/2021
Il 2020 (agosto-dicembre) è molto poco liquido: volume mediano di **8.500 USDT/ora**, contro 45.000-525.000 negli anni successivi. Contiene anche 41 delle 43 candele piatte. Un mercato così sottile produce indicatori poco affidabili.
→ Restano **5,9 anni** (51.826 candele 1h fino al 01/12/2026): ben oltre il minimo di 2 anni.

### Proposta di divisione 70/30 (si congela in fase 3)
| | Periodo | Candele 1h |
|---|---|---|
| Sviluppo + hyperopt (70%) | 01/01/2021 → 21/02/2025 | 36.278 |
| Test finale (30%) | 21/02/2025 → 01/12/2026 | 15.548 |

⚠️ Il volume dal 2025 è molto più alto: 5-10 volte quello del 2023-2024. Il test cade quindi in un mercato con caratteristiche diverse. Per un test onesto è un bene, perché è proprio la prova che la strategia regge a condizioni nuove, ma va tenuto presente quando leggeremo i risultati.

## 3. Weekend (`scripts/analyze_weekend.py` → `docs/weekend_analysis.json`)

"Weekend" = candele da venerdì 22:00 a domenica 22:00 UTC, quando l'oro vero è chiuso.

**Qualità del mercato (dal 2023)**
| | Feriale | Weekend |
|---|---|---|
| Volume mediano USDT/ora | 192.144 | 77.137 (**40%**) |
| Movimento medio orario | 0,158% | 0,086% |
| Escursione media della candela | 0,353% | 0,210% |

**Il movimento del weekend regge alla riapertura?**
| | Tutto il periodo | Dal 2023 |
|---|---|---|
| Weekend analizzati | 328 | 205 |
| Correlazione weekend → 24 h dopo | **−0,16** (p = 0,004) | −0,10 (p = 0,14) |
| Weekend con movimento ampio (25% più grandi): proseguono nella stessa direzione | 41,5% (p = 0,15) | **35,3%** (p = 0,049) |
| Movimento medio nelle 24 h dopo, nella direzione del weekend | −0,25% | −0,24% |

**Lettura onesta:** dopo un weekend, PAXG tende a **ritracciare in parte** il movimento quando l'oro vero riapre. È più evidente dopo i weekend con movimenti ampi: in circa 6 casi su 10 il giorno dopo va nella direzione opposta. L'effetto è **debole e solo in parte significativo**, quindi è un indizio e non una prova.

**Raccomandazione:** non generare **nuovi** segnali nella finestra del weekend. I motivi:
1. il mercato è più sottile (40% del volume), quindi gli indicatori sono più rumorosi;
2. i movimenti del weekend tendono a essere ritracciati, quindi un segnale nato lì poggia su un prezzo che "non è ancora oro";
3. "meglio nessun segnale che un segnale scarso".

I segnali **già aperti** restano monitorati nel weekend: PAXG si muove davvero, e SL e TP possono scattare.

Il filtro sarà un parametro della strategia. La conferma si fa in fase 3 **solo sul 70% di sviluppo**, confrontando i risultati con e senza filtro, mai guardando il 30% di test.

## 4. Note per la fase 2
- Freqtrade riempie le candele mancanti con il prezzo precedente e volume 0. La strategia scarterà i segnali se, nelle ultime candele, ce n'è una con volume 0 (regola "dati mancanti → nessun segnale").
