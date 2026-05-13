#!/bin/bash
set -e

echo "=== Health Check ==="

echo -n "FastAPI: "
curl -sf http://localhost:8000/health > /dev/null && echo "OK" || echo "FAIL"

echo -n "Next.js: "
curl -sf http://localhost:3000 > /dev/null && echo "OK" || echo "FAIL"

echo -n "PostgreSQL: "
docker-compose exec -T postgres pg_isready -U postgres > /dev/null && echo "OK" || echo "FAIL"

echo -n "Redis: "
docker-compose exec -T redis redis-cli ping > /dev/null && echo "OK" || echo "FAIL"

echo "=== Done ==="
