import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from app.services.indicators import calc_macd, calc_kdj, calc_rsi, calc_ma, calc_boll


def make_kline(prices: list[float]) -> list[dict]:
    return [{"open": p, "high": p + 0.5, "low": p - 0.5, "close": p, "volume": 1000, "date": f"2025-01-{i+1:02d}"} for i, p in enumerate(prices)]


def test_macd_basic():
    prices = [10 + i * 0.1 for i in range(60)]
    kline = make_kline(prices)
    result = calc_macd(kline)
    assert result["success"] is True
    assert "dif" in result["lines"]
    assert "dea" in result["lines"]
    assert "macd" in result["lines"]


def test_macd_insufficient_data():
    kline = make_kline([10, 10.5, 11])
    result = calc_macd(kline)
    assert result["success"] is False
    assert result["error"] is not None


def test_kdj_basic():
    prices = [10 + i * 0.05 for i in range(30)]
    kline = make_kline(prices)
    result = calc_kdj(kline)
    assert result["success"] is True
    assert "k" in result["lines"]
    assert "d" in result["lines"]
    assert "j" in result["lines"]


def test_rsi_basic():
    prices = [10 + i * 0.1 for i in range(30)]
    kline = make_kline(prices)
    result = calc_rsi(kline)
    assert result["success"] is True
    assert "rsi" in result["lines"]


def test_rsi_insufficient_data():
    kline = make_kline([10, 11])
    result = calc_rsi(kline)
    assert result["success"] is False


def test_ma_basic():
    prices = [10 + i * 0.1 for i in range(70)]
    kline = make_kline(prices)
    result = calc_ma(kline, [5, 10, 20, 60])
    assert result["success"] is True
    assert "ma5" in result["lines"]
    assert "ma60" in result["lines"]


def test_boll_basic():
    prices = [10 + i * 0.05 for i in range(30)]
    kline = make_kline(prices)
    result = calc_boll(kline)
    assert result["success"] is True
    assert "middle" in result["lines"]
    assert "upper" in result["lines"]
    assert "lower" in result["lines"]
