---
title: NIFTY options volatility engine
summary: A research engine for NIFTY 50 index options, from raw NSE files to a cost-aware backtest, with a checks report for every stage.
group: exploration
period: 2026
tools: [Python, pandas, NumPy, SciPy, statsmodels, LightGBM, pytest]
order: 1
featured: true
todo:
  - The repository is private, so there is no code link. Make it public, or add `repo:` once you are happy to share it.
  - Add the headline results from M4–M6 (forecast comparison, H1–H3, backtest) once the M7 write-up is done.
  - Add `role:` (for example 'Solo project') if you want it shown.
---

The engine covers end-of-day data for NIFTY 50 index options on NSE from 2019 to 2026. It is built in six stages, and each one writes its own checks report.

## What it does

1. **Data.** Downloads the raw NSE files (about 6,000 requests, each logged with its size and SHA-256), validates every trading day, and builds one options panel.
2. **Pricing.** Black-76 prices, an implied-volatility solver, closed-form Greeks with respect to the forward, and put–call-parity forwards for every monthly expiry on every day. The risk-free rate is the FBIL 91-day T-bill rate known at the 15:30 close.
3. **Surface.** A raw SVI smile fitted every day to the near and next monthly expiries, with butterfly and calendar arbitrage flags. Daily read-outs: 30-day implied volatility, 25-delta risk reversal and butterfly, and term slope.
4. **Forecasts.** Close-to-close and Garman–Klass realised variance, then three forecasts of the next 21 trading days: HAR-RV, LightGBM on HAR’s inputs plus the surface features, and implied variance alone. Evaluated walk-forward with monthly refits, on MSE and QLIKE.
5. **Hypotheses.** Is the variance risk premium positive? Does the expected premium predict the return of a delta-hedged short straddle? Does LightGBM beat HAR-RV (Diebold–Mariano)? Newey–West errors throughout.
6. **Backtest.** The same delta-hedged straddle, run every month and only when the expected premium is high. Each trade pays STT, exchange charges, the SEBI fee, stamp duty and GST at the rates in force on its date, plus option slippage. Daily P&L is split into delta, gamma, theta and vega, and March 2020 is reported on its own.

## India VIX, rebuilt

As a check on the surface, the engine rebuilds India VIX from the option strip with the CBOE formula that NSE’s white paper describes. A unit test checks every strike’s contribution against the paper’s worked example to six decimals.

Across 1,959 trading days the replica’s correlation with the official index is 0.999, with a tracking error of 0.29 vol points. There were nine reasonable ways to build it (three strike filters, three roll rules); the one used was chosen on 2019–2023 data only.

## How it was kept honest

- **Protocols before numbers.** Each test’s protocol was committed to the repository before any statistic was computed.
- **One look at the future.** 2024–2026 was held out and evaluated once, on 21 December 2026, and that run reproduces the committed reports.
- **Every cost cited.** Each tax and fee rate is tied to the NSE circular it comes from.

## Status

Stages 1–6 are built, including the out-of-sample run. The write-up and tear sheet are next.
