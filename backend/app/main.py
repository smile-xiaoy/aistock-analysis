from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import CORS_ORIGINS
from app.api.market import router as market_router
from app.api.stocks import router as stocks_router

app = FastAPI(title="Stock Analysis API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(market_router)
app.include_router(stocks_router)


@app.get("/health")
async def health():
    return {"status": "ok", "service": "stock-api"}


@app.get("/")
async def root():
    return {"message": "Stock Analysis API", "docs": "/docs"}
