import numpy as np
from typing import Optional


def _extract_prices(kline: list[dict], key: str = "close") -> np.ndarray:
    return np.array([float(k[key]) for k in kline])


def calc_macd(kline: list[dict], fast: int = 12, slow: int = 26, signal: int = 9) -> dict:
    closes = _extract_prices(kline, "close")

    if len(closes) < slow + signal:
        return {"success": False, "error": f"Need at least {slow + signal} data points, got {len(closes)}", "lines": {}}

    ema_fast = _ema(closes, fast)
    ema_slow = _ema(closes, slow)
    dif = ema_fast - ema_slow
    dea = _ema(dif, signal)
    macd_bar = 2 * (dif - dea)

    return {
        "success": True,
        "error": None,
        "lines": {
            "dif": [None if np.isnan(x) else float(x) for x in dif],
            "dea": [None if np.isnan(x) else float(x) for x in dea],
            "macd": [None if np.isnan(x) else float(x) for x in macd_bar],
        },
    }


def calc_kdj(kline: list[dict], n: int = 9, k_period: int = 3, d_period: int = 3) -> dict:
    highs = _extract_prices(kline, "high")
    lows = _extract_prices(kline, "low")
    closes = _extract_prices(kline, "close")

    if len(closes) < n:
        return {"success": False, "error": f"Need at least {n} data points, got {len(closes)}", "lines": {}}

    k_values = np.full(len(closes), np.nan)
    d_values = np.full(len(closes), np.nan)
    j_values = np.full(len(closes), np.nan)

    for i in range(n - 1, len(closes)):
        high_n = np.max(highs[i - n + 1:i + 1])
        low_n = np.min(lows[i - n + 1:i + 1])
        rsv = ((closes[i] - low_n) / (high_n - low_n)) * 100 if high_n != low_n else 50
        rsv = np.clip(rsv, 0, 100)

        if i == n - 1:
            k_values[i] = 50
            d_values[i] = 50
        else:
            k_values[i] = (2 / k_period) * rsv + (1 - 2 / k_period) * k_values[i - 1]
            d_values[i] = (2 / d_period) * k_values[i] + (1 - 2 / d_period) * d_values[i - 1]

        j_values[i] = 3 * k_values[i] - 2 * d_values[i]

    return {
        "success": True,
        "error": None,
        "lines": {
            "k": [None if np.isnan(x) else round(float(x), 2) for x in k_values],
            "d": [None if np.isnan(x) else round(float(x), 2) for x in d_values],
            "j": [None if np.isnan(x) else round(float(x), 2) for x in j_values],
        },
    }


def calc_rsi(kline: list[dict], period: int = 14) -> dict:
    closes = _extract_prices(kline, "close")

    if len(closes) < period + 1:
        return {"success": False, "error": f"Need at least {period + 1} data points, got {len(closes)}", "lines": {}}

    deltas = np.diff(closes)
    gains = np.where(deltas > 0, deltas, 0)
    losses = np.where(deltas < 0, -deltas, 0)

    rsi_values = np.full(len(closes), np.nan)
    avg_gain = np.mean(gains[:period])
    avg_loss = np.mean(losses[:period])

    if avg_loss == 0:
        rsi_values[period] = 100
    else:
        rs = avg_gain / avg_loss
        rsi_values[period] = 100 - (100 / (1 + rs))

    for i in range(period + 1, len(closes)):
        avg_gain = (avg_gain * (period - 1) + gains[i - 1]) / period
        avg_loss = (avg_loss * (period - 1) + losses[i - 1]) / period

        if avg_loss == 0:
            rsi_values[i] = 100
        else:
            rs = avg_gain / avg_loss
            rsi_values[i] = 100 - (100 / (1 + rs))

    return {
        "success": True,
        "error": None,
        "lines": {
            "rsi": [None if np.isnan(x) else round(float(x), 2) for x in rsi_values],
        },
    }


def calc_ma(kline: list[dict], periods: list = None) -> dict:
    if periods is None:
        periods = [5, 10, 20, 60]
    closes = _extract_prices(kline, "close")

    max_period = max(periods)
    if len(closes) < max_period:
        return {"success": False, "error": f"Need at least {max_period} data points, got {len(closes)}", "lines": {}}

    lines = {}
    for p in periods:
        ma = np.full(len(closes), np.nan)
        for i in range(p - 1, len(closes)):
            ma[i] = np.mean(closes[i - p + 1:i + 1])
        lines[f"ma{p}"] = [None if np.isnan(x) else round(float(x), 2) for x in ma]

    return {"success": True, "error": None, "lines": lines}


def calc_boll(kline: list[dict], period: int = 20, std: int = 2) -> dict:
    closes = _extract_prices(kline, "close")

    if len(closes) < period:
        return {"success": False, "error": f"Need at least {period} data points, got {len(closes)}", "lines": {}}

    middle = np.full(len(closes), np.nan)
    upper = np.full(len(closes), np.nan)
    lower = np.full(len(closes), np.nan)

    for i in range(period - 1, len(closes)):
        window = closes[i - period + 1:i + 1]
        middle[i] = np.mean(window)
        std_val = np.std(window, ddof=0)
        upper[i] = middle[i] + std * std_val
        lower[i] = middle[i] - std * std_val

    return {
        "success": True,
        "error": None,
        "lines": {
            "middle": [None if np.isnan(x) else round(float(x), 2) for x in middle],
            "upper": [None if np.isnan(x) else round(float(x), 2) for x in upper],
            "lower": [None if np.isnan(x) else round(float(x), 2) for x in lower],
        },
    }


def _ema(data: np.ndarray, period: int) -> np.ndarray:
    result = np.full(len(data), np.nan)
    if len(data) < period:
        return result
    result[period - 1] = np.mean(data[:period])
    multiplier = 2 / (period + 1)
    for i in range(period, len(data)):
        result[i] = (data[i] - result[i - 1]) * multiplier + result[i - 1]
    return result
