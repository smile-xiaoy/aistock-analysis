import json
from typing import Optional

import redis
from app.config import REDIS_URL

_client: Optional[redis.Redis] = None


def init_cache() -> Optional[redis.Redis]:
    global _client
    try:
        _client = redis.Redis.from_url(REDIS_URL, decode_responses=True, socket_connect_timeout=2)
        _client.ping()
        return _client
    except (redis.ConnectionError, redis.TimeoutError):
        _client = None
        return None


def _get_client() -> Optional[redis.Redis]:
    global _client
    if _client is None:
        return init_cache()
    try:
        _client.ping()
        return _client
    except (redis.ConnectionError, redis.TimeoutError):
        _client = None
        return None


def get_cached(key: str) -> Optional[str]:
    client = _get_client()
    if client is None:
        return None
    try:
        return client.get(key)
    except (redis.ConnectionError, redis.TimeoutError):
        return None


def set_cached(key: str, value: str, ttl: int) -> bool:
    client = _get_client()
    if client is None:
        return False
    try:
        client.setex(key, ttl, value)
        return True
    except (redis.ConnectionError, redis.TimeoutError):
        return False


def get_kline_cache(code: str, freq: str) -> Optional[list]:
    key = f"kline:{code}:{freq}"
    data = get_cached(key)
    if data:
        return json.loads(data)
    return None


def set_kline_cache(code: str, freq: str, data: list) -> bool:
    key = f"kline:{code}:{freq}"
    return set_cached(key, json.dumps(data), ttl=3600)


def get_realtime_cache(code: str) -> Optional[dict]:
    key = f"realtime:{code}"
    data = get_cached(key)
    if data:
        return json.loads(data)
    return None


def set_realtime_cache(code: str, data: dict) -> bool:
    key = f"realtime:{code}"
    return set_cached(key, json.dumps(data), ttl=30)


def get_market_cache() -> Optional[dict]:
    data = get_cached("market:overview")
    if data:
        return json.loads(data)
    return None


def set_market_cache(data: dict) -> bool:
    return set_cached("market:overview", json.dumps(data), ttl=60)


def get_stock_list_cache() -> Optional[list]:
    data = get_cached("stock:list")
    if data:
        return json.loads(data)
    return None


def set_stock_list_cache(data: list) -> bool:
    return set_cached("stock:list", json.dumps(data), ttl=86400)
