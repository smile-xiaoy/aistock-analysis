import baostock as bs
import pandas as pd
from typing import Optional


def _login():
    lg = bs.login()
    return lg.error_code == "0"


def _logout():
    bs.logout()


def get_daily_kline(code: str, start: str, end: str, freq: str = "d") -> dict:
    freq_map = {"d": "d", "w": "w", "m": "m"}
    frequency = freq_map.get(freq, "d")

    result = {"success": False, "data": None, "error": None}

    for attempt in range(3):
        try:
            if not _login():
                continue

            rs = bs.query_history_k_data_plus(
                code,
                "date,open,high,low,close,volume",
                start_date=start,
                end_date=end,
                frequency=frequency,
                adjustflag="2",
            )

            if rs.error_code != "0":
                _logout()
                continue

            data_list = []
            while rs.next():
                row = rs.get_row_data()
                data_list.append({
                    "date": row[0],
                    "open": float(row[1]) if row[1] else 0,
                    "high": float(row[2]) if row[2] else 0,
                    "low": float(row[3]) if row[3] else 0,
                    "close": float(row[4]) if row[4] else 0,
                    "volume": float(row[5]) if row[5] else 0,
                })

            _logout()

            if len(data_list) > 0:
                result["success"] = True
                result["data"] = data_list
                return result

        except Exception as e:
            _logout()
            if attempt == 2:
                result["error"] = str(e)

    return result


def get_index_kline(code: str, start: str, end: str) -> dict:
    result = {"success": False, "data": None, "error": None}

    for attempt in range(3):
        try:
            if not _login():
                continue

            rs = bs.query_history_k_data_plus(
                code,
                "date,open,high,low,close,volume",
                start_date=start,
                end_date=end,
                frequency="d",
                adjustflag="2",
            )

            if rs.error_code != "0":
                _logout()
                continue

            data_list = []
            while rs.next():
                row = rs.get_row_data()
                data_list.append({
                    "date": row[0],
                    "open": float(row[1]) if row[1] else 0,
                    "high": float(row[2]) if row[2] else 0,
                    "low": float(row[3]) if row[3] else 0,
                    "close": float(row[4]) if row[4] else 0,
                    "volume": float(row[5]) if row[5] else 0,
                })

            _logout()

            result["success"] = True
            result["data"] = data_list
            return result

        except Exception as e:
            _logout()
            if attempt == 2:
                result["error"] = str(e)

    return result


def get_financial_data(code: str, year: int, quarter: int) -> dict:
    result = {"success": False, "data": None, "error": None}

    for attempt in range(3):
        try:
            if not _login():
                continue

            rs = bs.query_growth_data(code, year, quarter)

            if rs.error_code != "0":
                _logout()
                continue

            data = {}
            while rs.next():
                row = rs.get_row_data()
                data = {
                    "code": row[0],
                    "year": int(row[1]) if row[1] else 0,
                    "quarter": int(row[2]) if row[2] else 0,
                }

            _logout()

            result["success"] = True
            result["data"] = data
            return result

        except Exception as e:
            _logout()
            if attempt == 2:
                result["error"] = str(e)

    return result
