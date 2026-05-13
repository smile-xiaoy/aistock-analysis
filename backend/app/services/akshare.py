import time
from typing import Optional

_last_request_time = 0


def _rate_limit():
    global _last_request_time
    now = time.time()
    elapsed = now - _last_request_time
    if elapsed < 0.5:
        time.sleep(0.5 - elapsed)
    _last_request_time = time.time()


def get_real_time_quote(code: str) -> dict:
    result = {"success": False, "data": None, "error": None}

    try:
        import akshare as ak
        _rate_limit()

        df = ak.stock_zh_a_spot_em()
        stock = df[df["代码"] == code]

        if stock.empty:
            result["error"] = f"Stock code {code} not found"
            return result

        row = stock.iloc[0]
        result["success"] = True
        result["data"] = {
            "code": row["代码"],
            "name": row["名称"],
            "current": float(row["最新价"]) if row["最新价"] != "-" else None,
            "change_percent": float(row["涨跌幅"]) if row["涨跌幅"] != "-" else None,
            "change_amount": float(row["涨跌额"]) if row["涨跌额"] != "-" else None,
            "volume": float(row["成交量"]) if row["成交量"] != "-" else None,
            "amount": float(row["成交额"]) if row["成交额"] != "-" else None,
            "high": float(row["最高"]) if row["最高"] != "-" else None,
            "low": float(row["最低"]) if row["最低"] != "-" else None,
            "open": float(row["今开"]) if row["今开"] != "-" else None,
            "pre_close": float(row["昨收"]) if row["昨收"] != "-" else None,
        }

    except Exception as e:
        result["error"] = str(e)

    return result


def get_market_overview() -> dict:
    result = {"success": False, "data": None, "error": None}

    try:
        import akshare as ak
        _rate_limit()

        df = ak.stock_zh_index_spot_em()

        indices = []
        target_codes = ["000001", "399001", "399006", "000688"]
        for _, row in df.iterrows():
            code = row["代码"]
            if code in target_codes:
                indices.append({
                    "code": code,
                    "name": row["名称"],
                    "current_point": float(row["最新价"]) if row["最新价"] != "-" else 0,
                    "change": float(row["涨跌额"]) if row["涨跌额"] != "-" else 0,
                    "change_percent": float(row["涨跌幅"]) if row["涨跌幅"] != "-" else 0,
                    "volume": float(row["成交量"]) if row["成交量"] != "-" else 0,
                    "amount": float(row["成交额"]) if row["成交额"] != "-" else 0,
                })

        result["success"] = True
        result["data"] = {"indices": indices}

    except Exception as e:
        result["error"] = str(e)

    return result


def get_stock_list() -> dict:
    result = {"success": False, "data": None, "error": None}

    try:
        import akshare as ak
        _rate_limit()

        df = ak.stock_zh_a_spot_em()
        stocks = []
        for _, row in df.iterrows():
            stocks.append({
                "code": row["代码"],
                "name": row["名称"],
            })

        result["success"] = True
        result["data"] = {"stocks": stocks, "total": len(stocks)}

    except Exception as e:
        result["error"] = str(e)

    return result
