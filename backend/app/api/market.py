from fastapi import APIRouter, HTTPException, Query
from app.models.schemas import ApiResponse, MarketIndex
from app.services.akshare import get_market_overview as akshare_market
from app.services.cache import get_market_cache, set_market_cache

router = APIRouter(prefix="/api/market", tags=["market"])


@router.get("/overview")
async def market_overview():
    cached = get_market_cache()
    if cached:
        return ApiResponse(success=True, data=cached)

    result = akshare_market()
    if result["success"]:
        set_market_cache(result["data"])
        return ApiResponse(success=True, data=result["data"])

    raise HTTPException(status_code=502, detail=result.get("error", "数据获取失败"))


@router.get("/leader-board")
async def leader_board(
    type: str = Query("top_gainers", pattern="^(top_gainers|top_losers|top_volume)$"),
    limit: int = Query(20, ge=5, le=100),
):
    try:
        import akshare as ak
        df = ak.stock_zh_a_spot_em()
        df = df[df["最新价"] != "-"]

        if type == "top_gainers":
            df["涨跌幅_num"] = df["涨跌幅"].astype(float)
            sorted_df = df.nlargest(limit, "涨跌幅_num")
        elif type == "top_losers":
            df["涨跌幅_num"] = df["涨跌幅"].astype(float)
            sorted_df = df.nsmallest(limit, "涨跌幅_num")
        else:
            df["成交额_num"] = df["成交额"].astype(float)
            sorted_df = df.nlargest(limit, "成交额_num")

        stocks = []
        for _, row in sorted_df.iterrows():
            stocks.append({
                "code": row["代码"],
                "name": row["名称"],
                "current": float(row["最新价"]),
                "change_percent": float(row["涨跌幅"]),
                "change_amount": float(row["涨跌额"]),
                "volume": float(row["成交量"]),
                "amount": float(row["成交额"]),
            })

        return ApiResponse(success=True, data={"stocks": stocks})
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))
