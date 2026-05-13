from pydantic import BaseModel
from typing import Optional


class KlineData(BaseModel):
    date: str
    open: float
    high: float
    low: float
    close: float
    volume: float


class StockInfo(BaseModel):
    code: str
    name: str
    exchange: str
    current_price: Optional[float] = None
    change_percent: Optional[float] = None


class MarketIndex(BaseModel):
    code: str
    name: str
    current_point: float
    change: float
    change_percent: float
    volume: float
    amount: float


class TechnicalIndicator(BaseModel):
    name: str
    lines: dict[str, list[Optional[float]]]


class FinancialData(BaseModel):
    year: int
    quarter: int
    revenue: Optional[float] = None
    net_profit: Optional[float] = None
    gross_margin: Optional[float] = None
    revenue_growth: Optional[float] = None
    net_profit_growth: Optional[float] = None
    debt_ratio: Optional[float] = None
    eps: Optional[float] = None
    book_value_per_share: Optional[float] = None
    roe: Optional[float] = None


class ApiResponse(BaseModel):
    success: bool
    data: Optional[dict] = None
    error: Optional[str] = None
