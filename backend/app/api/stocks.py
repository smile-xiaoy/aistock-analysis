from fastapi import APIRouter, HTTPException, Query
from app.models.schemas import ApiResponse
from app.services.baostock import get_daily_kline, get_financial_data
from app.services.akshare import get_stock_list as akshare_stocks
from app.services.indicators import calc_macd, calc_kdj, calc_rsi, calc_ma, calc_boll
from app.services.cache import (
    get_kline_cache, set_kline_cache,
    get_stock_list_cache, set_stock_list_cache,
)

router = APIRouter(prefix="/api/stocks", tags=["stocks"])

INDICATOR_MAP = {
    "macd": calc_macd,
    "kdj": calc_kdj,
    "rsi": calc_rsi,
    "ma": calc_ma,
    "boll": calc_boll,
}


@router.get("/search")
async def search_stocks(keyword: str = Query(..., min_length=1)):
    cached = get_stock_list_cache()
    if cached:
        stocks = cached
    else:
        result = akshare_stocks()
        if not result["success"]:
            raise HTTPException(status_code=502, detail=result.get("error", "数据获取失败"))
        stocks = result["data"]["stocks"]
        set_stock_list_cache(stocks)

    matches = [
        s for s in stocks
        if keyword.lower() in s["code"].lower() or keyword in s["name"]
    ][:50]

    return ApiResponse(success=True, data={"stocks": matches})


@router.get("/kline")
async def stock_kline(
    code: str = Query(..., min_length=1),
    freq: str = Query("d", pattern="^(d|w|m)$"),
    start: str = Query("2025-01-01"),
    end: str = Query("2025-12-31"),
):
    cached = get_kline_cache(code, freq)
    if cached:
        return ApiResponse(success=True, data={"kline": cached})

    result = get_daily_kline(code, start, end, freq)
    if not result["success"]:
        raise HTTPException(status_code=502, detail=result.get("error", "数据获取失败"))

    set_kline_cache(code, freq, result["data"])
    return ApiResponse(success=True, data={"kline": result["data"]})


@router.get("/indicators")
async def stock_indicators(
    code: str = Query(..., min_length=1),
    indicator: str = Query(..., pattern="^(macd|kdj|rsi|ma|boll)$"),
    start: str = Query("2025-01-01"),
    end: str = Query("2025-12-31"),
):
    kline_result = get_daily_kline(code, start, end, "d")
    if not kline_result["success"]:
        raise HTTPException(status_code=502, detail=kline_result.get("error", "数据获取失败"))

    calc_fn = INDICATOR_MAP.get(indicator)
    if not calc_fn:
        raise HTTPException(status_code=400, detail=f"Unknown indicator: {indicator}")

    result = calc_fn(kline_result["data"])
    if not result["success"]:
        raise HTTPException(status_code=422, detail=result.get("error", "指标计算失败"))

    return ApiResponse(success=True, data=result)


@router.get("/financial")
async def stock_financial(
    code: str = Query(..., min_length=1),
    year: int = Query(2025),
    quarter: int = Query(1, ge=1, le=4),
):
    result = get_financial_data(code, year, quarter)
    if not result["success"]:
        raise HTTPException(status_code=502, detail=result.get("error", "数据获取失败"))

    return ApiResponse(success=True, data=result["data"])
