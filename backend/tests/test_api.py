import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    assert data["service"] == "stock-api"


def test_root():
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert "message" in data


def test_stock_search_invalid():
    response = client.get("/api/stocks/search?keyword=")
    assert response.status_code == 422


def test_market_overview():
    response = client.get("/api/market/overview")
    assert response.status_code in (200, 502)
