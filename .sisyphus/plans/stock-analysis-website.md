# 股市分析网站搭建计划

## TL;DR

> **核心目标**: 从零搭建一个面向公众的A股（沪深）分析平台，提供K线图、技术指标、基本面分析和大盘概览功能。
>
> **关键交付**:
> - Next.js 前端网站（K线图、行情概览、基本面分析、用户系统）
> - Python FastAPI 数据微服务（A股数据获取、技术指标计算）
> - PostgreSQL + Redis 数据存储与缓存
> - Docker Compose 开发环境 + 云平台部署配置
>
> **预估工作量**: 大型项目（5-7天密集型开发）
> **并行执行**: YES - 4个执行波次
> **关键路径**: 项目脚手架 → 数据服务 → K线页面 → 集成 → 部署

---

## Context

### 原始需求
从零搭建一个股市分析网站，面向公众，分析A股市场。提供K线图、技术指标、基本面分析、大盘行情概览。需要用户注册登录系统，支持实时+历史数据。免费数据源，Next.js + Python混合架构，简洁现代风格，尽快出MVP。

### 已确认的决策
| 项目 | 决策 |
|------|------|
| 目标用户 | 面向公众的免费分析平台 |
| 市场 | A股（沪深交易所） |
| 技术架构 | Next.js + Python FastAPI 混合架构 |
| 数据源 | 免费方案：BaoStock + AKShare 双数据源 |
| 核心功能(MVP) | K线图、技术指标(MACD/KDJ/RSI)、基本面分析、大盘概览 |
| 用户系统 | 需要注册登录（JWT） |
| 数据需求 | 实时行情 + 历史数据 |
| 部署 | 云平台（Vercel/Railway等） |
| UI风格 | 简洁现代（TradingView风格） |
| 测试 | 需要自动化测试 |

### 自检发现的默认决策（可覆盖）
| 决策项 | 默认选择 | 原因 |
|--------|---------|------|
| 数据库 ORM | Prisma | Next.js生态最佳集成 |
| K线图表库 | TradingView Lightweight Charts | 免费、轻量、专业级 |
| 认证方案 | JWT + bcrypt | 简单无状态，适合API |
| 数据源策略 | BaoStock为主 + AKShare补充 | BaoStock稳定可靠 |
| 开发环境 | Docker Compose | 统一开发环境 |
| CI/CD | GitHub Actions | 与GitHub深度集成 |

---

## Work Objectives

### 必须包含
- 响应式设计（桌面优先，兼容移动端）
- 数据缓存策略（避免频繁请求数据源API，防止被限流）
- 错误处理（数据源不可用时的降级方案和用户提示）
- 基本安全防护（XSS/CSRF防护，密码加密存储）

### 必须不包含 (Guardrails)
- 不包含实盘交易功能
- 不包含量化回测功能
- 不包含港美股（仅限A股）
- 初期不包含新闻/舆情分析
- 不包含复杂的权限管理
- 不包含WebSocket实时推送（初期用轮询替代）

### 完成标准
- [ ] 用户可浏览大盘行情（上证/深证/创业板指数走势图）
- [ ] 用户可查看任意A股的K线图（日/周/月级别）
- [ ] 用户可切换K线图上叠加的技术指标（MACD/KDJ/RSI）
- [ ] 用户可查看个股基本面信息（营收/利润/ROE等）
- [ ] 用户可注册/登录，添加/删除自选股
- [ ] 所有自动化测试通过
- [ ] 部署到公网可正常访问

---

## Verification Strategy

> 所有验证由执行Agent通过命令/工具完成，零人工干预。

### QA 策略
- 每个任务必须包含 Agent-可执行的QA场景
- 每个任务至少1个 Happy Path + 1个 Failure/Edge Case
- 证据保存到 `.sisyphus/evidence/task-{N}-{scenario}.{ext}`
- 前端QA：Playwright (截图+DOM断言)
- API QA：curl/httpx (状态码+响应体断言)
- Python服务QA：pytest (单元测试+集成测试)

---

## Execution Strategy

### 并行波次

```
Wave 1 (基础架构 — 5个并行任务):
├── T1: 项目脚手架 + Docker Compose
├── T2: Prisma 数据库 Schema
├── T3: Python FastAPI 微服务基础框架
├── T4: 共享类型/接口定义
└── T5: 前端基础布局 + Tailwind 设计系统

Wave 2 (核心后端 — 6个并行任务):
├── T6: BaoStock 数据集成
├── T7: AKShare 数据补充模块
├── T8: 技术指标计算服务
├── T9: 用户认证 API
├── T10: Redis 数据缓存层
└── T11: 大盘行情聚合 API

Wave 3 (前端页面 — 5个并行任务):
├── T12: 大盘概览页面
├── T13: 个股K线图页面
├── T14: 技术指标交互面板
├── T15: 基本面分析页面
└── T16: 用户系统前端

Wave 4 (集成部署 — 5个并行任务):
├── T17: 前后端集成联调
├── T18: 自动化测试
├── T19: Docker 生产环境配置
├── T20: CI/CD 流水线
└── T21: 云平台部署

Final Wave (验证):
├── F1-F4: 合规、质量、QA、范围检查
```

### 依赖关系
- **T1**: 无依赖（起点），阻塞 T2-T5、T9
- **T2**: 依赖 T1，阻塞 T9
- **T3**: 依赖 T1，阻塞 T6-T8、T10、T11
- **T4**: 依赖 T1，阻塞 T6、T7、T11-T16
- **T5**: 依赖 T1，阻塞 T12-T16
- **T6**: 依赖 T3、T4，阻塞 T11
- **T7**: 依赖 T3、T4，阻塞 T11
- **T8**: 依赖 T3，阻塞 T11、T14
- **T9**: 依赖 T1、T2，阻塞 T16
- **T10**: 依赖 T3，无下游阻塞
- **T11**: 依赖 T3、T6、T7，阻塞 T12
- **T12-T16**: 各自依赖，均阻塞 T17
- **T17**: 依赖 T12-T16，阻塞 T18-T21
- **T18-T21**: 依赖 T17，阻塞 Final Wave

---

## TODOs

### Wave 1: 基础架构

- [x] 1. **项目脚手架 + Docker Compose** ✅

  **What to do**:
  - 创建项目根目录结构：
    ```
    web/
    ├── frontend/          # Next.js 应用
    │   ├── src/
    │   │   ├── app/       # App Router 页面
    │   │   ├── components/ # UI组件
    │   │   ├── lib/       # 工具函数/api客户端
    │   │   └── types/     # TypeScript类型
    │   ├── prisma/        # 数据库Schema
    │   ├── package.json
    │   └── next.config.js
    ├── backend/           # Python FastAPI 微服务
    │   ├── app/
    │   │   ├── api/       # API路由
    │   │   ├── services/  # 业务逻辑
    │   │   ├── models/    # 数据模型
    │   │   └── main.py
    │   ├── requirements.txt
    │   └── Dockerfile
    ├── docker-compose.yml
    └── .github/workflows/ # CI/CD
    ```
  - 初始化 Next.js 项目（TypeScript, App Router, Tailwind CSS, src目录）
  - 初始化 Python FastAPI 项目（fastapi, uvicorn, httpx, pandas）
  - 编写 `docker-compose.yml`：包含 nextjs（dev模式）、fastapi、postgres:15、redis:7-alpine 四个服务
  - 配置 `.env.local` 和 `.env.example` 模板文件
  - 配置 `.gitignore`（node_modules, .next, __pycache__, .env, .venv）
  - 初始化 Git 仓库并做初始提交

  **Must NOT do**:
  - 不要在脚手架阶段编写业务逻辑代码
  - 不要提交 .env 文件（仅提交 .env.example）

  **Recommended Agent Profile**:
  - **Category**: `quick` - 项目初始化，标准化操作

  **Parallelization**:
  - **Can Run In Parallel**: NO（需要先完成）
  - **Blocks**: T2, T3, T4, T5, T9
  - **Blocked By**: None

  **Acceptance Criteria**:
  - [ ] `frontend/` + `backend/` 目录存在
  - [ ] `docker-compose up` 启动后4个容器均正常运行
  - [ ] `.env.example` 存在且不包含真实密钥

  **QA Scenarios**:
  ```
  Scenario: Docker Compose 启动所有服务
    Tool: Bash
    Steps: docker-compose up -d && docker-compose ps
    Expected: 4个服务均显示 Up (nextjs, fastapi, postgres, redis)
    Evidence: .sisyphus/evidence/task-1-docker-ps.txt

  Scenario: FastAPI 健康检查
    Tool: Bash (curl)
    Steps: curl -s http://localhost:8000/health
    Expected: {"status":"ok","service":"stock-api"}
    Evidence: .sisyphus/evidence/task-1-fastapi-health.json
  ```

  **Commit**: YES - `chore: initial project scaffolding with Docker Compose`

- [x] 2. **Prisma 数据库 Schema**

  **What to do**:
  - 在 `frontend/` 中安装 Prisma：`bun add prisma @prisma/client`
  - 初始化 Prisma：`bunx prisma init`，配置连接 PostgreSQL
  - 定义数据模型：User（id, email, name, password, createdAt）、Watchlist（id, name, userId, createdAt）、Stock（id, code, name, exchange）
  - User-Watchlist 一对多，Watchlist-Stock 多对多
  - 运行 `bunx prisma db push` 创建表
  - 生成 Prisma Client：`bunx prisma generate`
  - 编写 `frontend/src/lib/prisma.ts` 单例模块

  **Must NOT do**:
  - 不要在 Schema 中包含业务计算字段

  **Recommended Agent Profile**:
  - **Category**: `quick`

  **Parallelization**:
  - **Can Run In Parallel**: NO（依赖 T1）
  - **Blocks**: T9
  - **Blocked By**: T1

  **Acceptance Criteria**:
  - [ ] `bunx prisma db push` 成功创建 3 张表
  - [ ] Prisma Client 生成成功

  **QA Scenarios**:
  ```
  Scenario: 数据库表创建
    Tool: Bash
    Steps: bunx prisma db push && docker-compose exec -T postgres psql -U postgres -c "\dt"
    Expected: User, Watchlist, Stock 三张表存在
    Evidence: .sisyphus/evidence/task-2-db-tables.txt
  ```

  **Commit**: YES - `feat: Prisma schema with User/Watchlist/Stock models`

- [x] 3. **Python FastAPI 微服务基础框架**

  **What to do**:
  - 创建 backend/ 目录结构（api/, services/, models/ 子包）
  - 编写 `requirements.txt`（fastapi, uvicorn, httpx, pandas, pydantic, python-dotenv, redis, baostock, akshare）
  - `config.py`：基于环境变量的配置管理
  - `main.py`：FastAPI 应用，含 CORS 中间件、健康检查 `GET /health`、全局异常处理器
  - Dockerfile（基于 python:3.11-slim）

  **Must NOT do**:
  - 不实现具体业务逻辑（仅路由骨架）

  **Recommended Agent Profile**:
  - **Category**: `quick`

  **Parallelization**:
  - **Can Run In Parallel**: NO（依赖 T1）
  - **Blocks**: T6, T7, T8, T10, T11
  - **Blocked By**: T1

  **Acceptance Criteria**:
  - [ ] `uvicorn app.main:app` 启动无错误
  - [ ] `GET /health` 返回 200
  - [ ] CORS 头正确设置
  - [ ] Docker 构建成功

  **QA Scenarios**:
  ```
  Scenario: 健康检查
    Tool: Bash (curl)
    Steps: uvicorn app.main:app --host 0.0.0.0 --port 8000 & sleep 2 && curl -s http://localhost:8000/health
    Expected: {"status":"ok","service":"stock-api"}
    Evidence: .sisyphus/evidence/task-3-health.json
  ```

  **Commit**: YES - `feat: Python FastAPI microservice skeleton`

- [x] 4. **共享类型/接口定义**

  **What to do**:
  - `frontend/src/types/stock.ts`：Stock, KlineData, MarketIndex, TechnicalIndicator, FinancialData 接口
  - `frontend/src/types/user.ts`：User, AuthResponse 接口
  - `frontend/src/types/api.ts`：ApiResponse<T> 通用响应格式
  - `backend/app/models/schemas.py`：对应的 Pydantic 模型（与 TS 类型保持字段一致）

  **Must NOT do**:
  - 不定义与业务无关的通用类型

  **Recommended Agent Profile**:
  - **Category**: `quick`

  **Parallelization**:
  - **Can Run In Parallel**: NO（依赖 T1）
  - **Blocks**: T6, T7, T11, T12-T16
  - **Blocked By**: T1

  **Acceptance Criteria**:
  - [ ] TypeScript 类型编译通过：`bunx tsc --noEmit`
  - [ ] Python 模型可导入：`python -c "from app.models.schemas import KlineData"`

  **QA Scenarios**:
  ```
  Scenario: TS 类型检查
    Tool: Bash
    Steps: cd frontend && bunx tsc --noEmit src/types/*.ts
    Expected: 无错误
    Evidence: .sisyphus/evidence/task-4-ts-check.txt
  ```

  **Commit**: YES - `feat: shared type definitions (TS + Pydantic)`

- [x] 5. **前端基础布局 + Tailwind 设计系统**

  **What to do**:
  - 配置 Tailwind 深色主题（金融风格暗色系配色）
  - 基础布局组件：Header（导航+用户菜单）、Sidebar（自选股）、Footer
  - 通用 UI 组件：Loading、ErrorState、EmptyState、Card
  - 根布局 layout.tsx 整合 Header/Footer
  - 全局样式 globals.css

  **Must NOT do**:
  - 不编写业务页面
  - 不引入状态管理库

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`

  **Parallelization**:
  - **Can Run In Parallel**: NO（依赖 T1）
  - **Blocks**: T12-T16
  - **Blocked By**: T1

  **Acceptance Criteria**:
  - [ ] 暗色主题正确应用
  - [ ] Header 显示导航链接和用户菜单占位
  - [ ] UI 组件可渲染

  **QA Scenarios**:
  ```
  Scenario: 根布局渲染
    Tool: Playwright
    Steps: 打开 http://localhost:3000，截图
    Expected: Header 显示，暗色主题
    Evidence: .sisyphus/evidence/task-5-layout.png
  ```

  **Commit**: YES - `feat: base layout, dark theme, shared UI components`

---

### Wave 2: 核心后端

- [x] 6. **BaoStock 数据集成模块**

  **What to do**:
  - `backend/app/services/baostock.py` 封装 BaoStock 数据获取：
    - `get_daily_kline(code, start, end, freq)` 获取日/周/月K线
    - `get_index_kline(code, start, end)` 获取指数数据
    - `get_financial_data(code, year, quarter)` 获取财务数据
    - 统一返回格式：`{"success": bool, "data": ..., "error": str | None}`
  - 错误处理：BaoStock 不可用时重试 3 次
  - 数据验证：缺失值、异常值标记

  **Must NOT do**:
  - 不在此模块中缓存（由 T10 处理）

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Blocks**: T11
  - **Blocked By**: T3, T4

  **Acceptance Criteria**:
  - [ ] 获取指定股票的日K线数据（≥100条）
  - [ ] 无效代码返回错误信息

  **QA Scenarios**:
  ```
  Scenario: 获取平安银行日K线
    Tool: Bash
    Steps: python -c "from app.services.baostock import get_daily_kline; d=get_daily_kline('sh.600000','2025-01-01','2025-12-31','d'); print(d['success'], len(d['data']))"
    Expected: True, >=100 records
    Evidence: .sisyphus/evidence/task-6-baostock-kline.json

  Scenario: 无效代码错误处理
    Tool: Bash
    Steps: python -c "from app.services.baostock import get_daily_kline; d=get_daily_kline('invalid','2025-01-01','2025-12-31','d'); print(d['success'], d['error'])"
    Expected: False, 有描述性错误信息
    Evidence: .sisyphus/evidence/task-6-baostock-error.txt
  ```

  **Commit**: YES - `feat: BaoStock data integration module`

- [x] 7. **AKShare 数据补充模块**

  **What to do**:
  - `backend/app/services/akshare.py` 封装 AKShare 数据获取：
    - `get_real_time_quote(code)` 实时行情
    - `get_market_overview()` 大盘概况（涨跌家数、成交额）
    - `get_stock_list()` 全部A股列表
  - 数据源降级：BaoStock 不可用时自动尝试 AKShare
  - 请求频率控制：每次请求间隔 ≥ 0.5 秒

  **Must NOT do**:
  - 不过度请求全量数据

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Blocks**: T11
  - **Blocked By**: T3, T4

  **Acceptance Criteria**:
  - [ ] 实时行情返回当前价格和涨跌幅
  - [ ] 大盘概况返回指数数据

  **QA Scenarios**:
  ```
  Scenario: 获取实时行情
    Tool: Bash
    Steps: python -c "from app.services.akshare import get_real_time_quote; d=get_real_time_quote('000001'); print(d['success'], d['data']['current'] if d['success'] else d['error'])"
    Expected: True, 包含当前价格
    Evidence: .sisyphus/evidence/task-7-realtime-quote.json
  ```

  **Commit**: YES - `feat: AKShare data supplement module`

- [x] 8. **技术指标计算服务**

  **What to do**:
  - `backend/app/services/indicators.py`：
    - `calc_macd(kline, fast=12, slow=26, signal=9)` → DIF, DEA, MACD柱
    - `calc_kdj(kline, n=9, k=3, d=3)` → K, D, J 值
    - `calc_rsi(kline, period=14)` → RSI 值序列
    - `calc_ma(kline, periods=[5,10,20,60])` → 移动平均线
    - `calc_boll(kline, period=20, std=2)` → 布林带
  - 优先 TA-Lib 计算，失败时用 pandas 纯 Python fallback
  - 输入验证：数据不足时返回明确错误信息

  **Must NOT do**:
  - 不修改输入的 KlineData

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Blocks**: T11, T14
  - **Blocked By**: T3

  **Acceptance Criteria**:
  - [ ] MACD 返回 DIF/DEA/MACD 三条线
  - [ ] KDJ 返回 K/D/J 值
  - [ ] RSI 返回 14周期值
  - [ ] 数据不足时返回错误

  **QA Scenarios**:
  ```
  Scenario: MACD 计算
    Tool: Bash
    Steps: python -c "from app.services.indicators import calc_macd; import numpy as np; k=[{'close':10+i*0.05+np.random.randn()*0.3} for i in range(60)]; r=calc_macd(k); print(list(r['lines'].keys()))"
    Expected: ['dif', 'dea', 'macd']
    Evidence: .sisyphus/evidence/task-8-macd.json

  Scenario: KDJ 计算
    Tool: Bash
    Steps: python -c "from app.services.indicators import calc_kdj; import numpy as np; k=[{'high':11+np.random.randn()*0.5,'low':9+np.random.randn()*0.5,'close':10+np.random.randn()*0.3} for _ in range(30)]; r=calc_kdj(k); print(list(r['lines'].keys()))"
    Expected: ['k', 'd', 'j']
    Evidence: .sisyphus/evidence/task-8-kdj.json
  ```

  **Commit**: YES - `feat: technical indicators calculation (MACD/KDJ/RSI/MA/BOLL)`

- [x] 9. **用户认证 API**

  **What to do**:
  - `frontend/src/lib/auth.ts`：JWT 工具函数（generateToken, verifyToken - 使用 jose 库）
  - `POST /api/auth/register` - 注册（bcrypt hash 密码，返回 JWT）
  - `POST /api/auth/login` - 登录（验证密码，返回 JWT）
  - `GET /api/auth/me` - 获取当前用户（需 Bearer token）
  - `POST /api/auth/watchlist` - 添加自选股
  - `GET /api/auth/watchlist` - 获取自选股列表
  - `DELETE /api/auth/watchlist?code=XXX` - 删除自选股
  - 输入验证：email 格式、密码强度（≥8位）
  - 错误处理：重复注册 409、无效凭证 401

  **Must NOT do**:
  - 不实现第三方 OAuth（初期仅邮箱密码）
  - 不存储 JWT 到数据库

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Blocks**: T16
  - **Blocked By**: T1, T2

  **Acceptance Criteria**:
  - [ ] 注册返回 token + 用户信息
  - [ ] 登录验证凭证并返回 token
  - [ ] 自选股增删查正常
  - [ ] 无效 token 返回 401
  - [ ] 重复注册返回 409

  **QA Scenarios**:
  ```
  Scenario: 注册 + 登录
    Tool: Bash (curl)
    Steps:
      1. curl -s -X POST http://localhost:3000/api/auth/register -H "Content-Type: application/json" -d '{"email":"test@test.com","password":"Test1234"}'
      2. curl -s -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d '{"email":"test@test.com","password":"Test1234"}'
    Expected: 两次均返回包含 token 和 user 的 JSON
    Evidence: .sisyphus/evidence/task-9-auth.json

  Scenario: 自选股管理
    Tool: Bash (curl)
    Steps: 使用登录 token 添加/查询/删除自选股
    Expected: 增删查均正常
    Evidence: .sisyphus/evidence/task-9-watchlist.json
  ```

  **Commit**: YES - `feat: user authentication API with JWT`

- [x] 10. **Redis 数据缓存层**

  **What to do**:
  - `backend/app/services/cache.py`：
    - `init_cache()` 初始化 Redis 连接
    - `get_cached(key)` / `set_cached(key, value, ttl)` 基本操作
    - `get_kline_cache(code, freq)` / `set_kline_cache(...)` K线缓存
    - `get_realtime_cache(code)` / `set_realtime_cache(...)` 实时行情缓存
  - 缓存 TTL 策略：日K线 1h，实时行情 30s，股票列表 24h，财务数据 6h
  - Redis 不可用时自动降级（跳过缓存，不影响功能）

  **Must NOT do**:
  - 不在此层实现业务逻辑

  **Recommended Agent Profile**:
  - **Category**: `unspecified-low`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Blocks**: None
  - **Blocked By**: T3

  **Acceptance Criteria**:
  - [ ] 基本 set/get 操作正常
  - [ ] Redis 不可用时降级（不抛异常）

  **QA Scenarios**:
  ```
  Scenario: Redis 缓存读写
    Tool: Bash
    Steps: python -c "from app.services.cache import init_cache, set_cached, get_cached; init_cache(); set_cached('t','hello',60); print(get_cached('t'))"
    Expected: 'hello'
    Evidence: .sisyphus/evidence/task-10-redis-basic.txt

  Scenario: Redis 降级
    Tool: Bash
    Steps: docker-compose stop redis && python -c "from app.services.cache import init_cache, get_cached; init_cache(); print(get_cached('x'))"
    Expected: None (不抛异常)
    Evidence: .sisyphus/evidence/task-10-redis-fallback.txt
  ```

  **Commit**: YES - `feat: Redis caching layer with graceful degradation`

- [x] 11. **大盘行情聚合 API**

  **What to do**:
  - `backend/app/api/market.py`：
    - `GET /api/market/overview` - 大盘概览（指数点位/涨跌幅/成交量）
    - `GET /api/market/index-history?code=X&start=Y&end=Z` - 指数历史走势
    - `GET /api/market/leader-board?type=top_gainers&limit=20` - 涨跌榜
  - `backend/app/api/stocks.py`：
    - `GET /api/stocks/search?keyword=X` - 股票搜索（代码+名称模糊匹配）
  - 调用 T6/T7 获取数据，T10 缓存
  - 统一使用 T4 的 Pydantic models 序列化

  **Must NOT do**:
  - 不在此模块实现数据获取逻辑（调用 T6/T7）

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Blocks**: T12
  - **Blocked By**: T3, T6, T7

  **Acceptance Criteria**:
  - [ ] 大盘概览返回主要指数数据
  - [ ] 股票搜索返回匹配结果
  - [ ] 缓存生效（连续请求第二次更快）

  **QA Scenarios**:
  ```
  Scenario: 大盘概览
    Tool: Bash (curl)
    Steps: curl -s http://localhost:8000/api/market/overview
    Expected: 包含上证指数等主要指数的 currentPoint、changePercent
    Evidence: .sisyphus/evidence/task-11-market-overview.json

  Scenario: 股票搜索
    Tool: Bash (curl)
    Steps: curl -s "http://localhost:8000/api/stocks/search?keyword=平安"
    Expected: 返回包含"平安银行"等匹配股票
    Evidence: .sisyphus/evidence/task-11-stock-search.json
  ```

  **Commit**: YES - `feat: market overview and stock search APIs`

---

### Wave 3: 前端页面

- [x] 12. **大盘概览页面**

  **What to do**:
  - `src/app/page.tsx` - 首页/大盘概览
  - 主要指数卡片：上证指数、深证成指、创业板指、科创50（当前点位、涨跌幅、成交量）
  - 涨跌榜列表：涨幅榜、跌幅榜、成交额榜
  - 调用 T11 的 API 获取数据
  - 加载态 / 错误态 / 空态处理

  **Must NOT do**:
  - 不要在此页面包含个股详情功能

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`

  **Parallelization**:
  - **Can Run In Parallel**: YES (Wave 3)
  - **Blocks**: T17
  - **Blocked By**: T5, T11

  **Acceptance Criteria**:
  - [ ] 首页显示主要指数数据
  - [ ] 涨跌榜显示正确
  - [ ] 数据加载中显示 loading 状态

  **QA Scenarios**:
  ```
  Scenario: 大盘概览首页
    Tool: Playwright
    Steps: 打开 http://localhost:3000，截图
    Expected: 显示上证指数、深证成指等指数卡片
    Evidence: .sisyphus/evidence/task-12-market-overview.png

  Scenario: 错误状态
    Tool: Playwright + Bash
    Steps: 停掉 FastAPI，刷新页面
    Expected: 显示错误提示，而非白屏
    Evidence: .sisyphus/evidence/task-12-error.png
  ```

  **Commit**: YES - `feat: market overview page`

- [x] 13. **个股K线图页面**

  **What to do**:
  - `src/app/stock/[code]/page.tsx` - 个股详情页
  - 安装 TradingView Lightweight Charts：`bun add lightweight-charts`
  - K线图组件：`src/components/chart/KlineChart.tsx`
    - OHLC 蜡烛图
    - 时间范围切换（日/周/月）
    - 缩放、平移交互
  - 股票基本信息展示（代码、名称、当前价、涨跌幅）
  - 从 FastAPI `GET /api/stocks/kline?code=X&freq=d` 获取数据

  **Must NOT do**:
  - 不在前端计算技术指标（从后端获取）

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`

  **Parallelization**:
  - **Can Run In Parallel**: YES (Wave 3)
  - **Blocks**: T17
  - **Blocked By**: T4, T5

  **Acceptance Criteria**:
  - [ ] K线图正确渲染蜡烛图
  - [ ] 日/周/月切换正常工作
  - [ ] 股票基本信息显示正确

  **QA Scenarios**:
  ```
  Scenario: K线图渲染
    Tool: Playwright
    Steps: 打开 http://localhost:3000/stock/000001，截图
    Expected: 显示 K线蜡烛图
    Evidence: .sisyphus/evidence/task-13-kline.png

  Scenario: 时间范围切换
    Tool: Playwright
    Steps: 点击"周"按钮
    Expected: K线图切换到周线显示
    Evidence: .sisyphus/evidence/task-13-weekly.png
  ```

  **Commit**: YES - `feat: stock detail page with K-line chart`

- [x] 14. **技术指标交互面板**

  **What to do**:
  - `src/components/chart/IndicatorPanel.tsx` - 技术指标选择面板
  - 指标切换按钮组：MACD / KDJ / RSI / MA / BOLL
  - 叠加绘制：MA/BOLL 直接叠加在K线图上，MACD/KDJ/RSI 在下方子图
  - 从 FastAPI `GET /api/stocks/indicators?code=X&indicator=macd` 获取数据
  - 切换指标时调用 T11 API

  **Must NOT do**:
  - 不实现指标参数自定义（MVP版使用默认参数）

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`

  **Parallelization**:
  - **Can Run In Parallel**: YES (Wave 3)
  - **Blocks**: T17
  - **Blocked By**: T4, T5, T8

  **Acceptance Criteria**:
  - [ ] 切换指标时K线图下方显示对应子图
  - [ ] 各指标的线条颜色区正确
  - [ ] 无数据时显示空状态

  **QA Scenarios**:
  ```
  Scenario: MACD 指标显示
    Tool: Playwright
    Steps: 打开个股页面，点击"MACD"按钮
    Expected: K线图下方显示 MACD 子图（DIF/DEA/MACD柱）
    Evidence: .sisyphus/evidence/task-14-macd.png

  Scenario: RSI 指标切换
    Tool: Playwright
    Steps: 点击"RSI"按钮
    Expected: 显示 RSI 指标线
    Evidence: .sisyphus/evidence/task-14-rsi.png
  ```

  **Commit**: YES - `feat: technical indicators panel (MACD/KDJ/RSI/MA/BOLL)`

- [x] 15. **基本面分析页面**

  **What to do**:
  - `src/app/stock/[code]/financial/page.tsx` - 基本面页面
  - 展示财务数据表格：
    - 盈利能力：营收、净利润、毛利率
    - 成长能力：营收增长率、净利润增长率
    - 偿债能力：资产负债率
    - 每股指标：EPS、每股净资产
    - 收益指标：ROE
  - 数据来源：FastAPI `GET /api/stocks/financial?code=X`
  - 年度/季度切换

  **Must NOT do**:
  - 不展示预测数据（仅历史财报）

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`

  **Parallelization**:
  - **Can Run In Parallel**: YES (Wave 3)
  - **Blocks**: T17
  - **Blocked By**: T4, T5

  **Acceptance Criteria**:
  - [ ] 财务数据表格正确渲染
  - [ ] 年度/季度切换正常
  - [ ] 数据为空时显示空状态

  **QA Scenarios**:
  ```
  Scenario: 基本面数据展示
    Tool: Playwright
    Steps: 打开 http://localhost:3000/stock/000001/financial
    Expected: 显示营收、净利润等财务数据表格
    Evidence: .sisyphus/evidence/task-15-financial.png
  ```

  **Commit**: YES - `feat: fundamental analysis page`

- [x] 16. **用户系统前端**

  **What to do**:
  - `src/app/login/page.tsx` - 登录页面
  - `src/app/register/page.tsx` - 注册页面
  - `src/app/profile/page.tsx` - 个人中心（自选股管理）
  - `src/contexts/AuthContext.tsx` - 认证状态管理（React Context）
    - 存储 JWT token 到 localStorage
    - 提供 login/logout/register 方法
    - 自动附带 Authorization header
  - Header 中显示用户状态（未登录显示"登录"按钮，已登录显示用户名+下拉菜单）
  - 自选股列表显示在侧边栏，点击跳转到个股页面

  **Must NOT do**:
  - 不记住密码（不实现"记住我"功能）
  - 不实现社交登录

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`

  **Parallelization**:
  - **Can Run In Parallel**: YES (Wave 3)
  - **Blocks**: T17
  - **Blocked By**: T5, T9

  **Acceptance Criteria**:
  - [ ] 注册页面可创建账户
  - [ ] 登录后可看到用户名在 Header 显示
  - [ ] 自选股可增删
  - [ ] 未登录访问需认证接口被重定向

  **QA Scenarios**:
  ```
  Scenario: 登录流程
    Tool: Playwright
    Steps: 打开登录页，填写邮箱密码，点击登录
    Expected: 登录成功，Header 显示用户名
    Evidence: .sisyphus/evidence/task-16-login.png

  Scenario: 添加自选股
    Tool: Playwright
    Steps: 登录后搜索股票，添加到自选股
    Expected: 侧边栏显示自选股列表
    Evidence: .sisyphus/evidence/task-16-watchlist.png
  ```

  **Commit**: YES - `feat: user system (login/register/watchlist)`

---

### Wave 4: 集成部署

- [x] 17. **前后端集成联调**

  **What to do**:
  - 配置 Next.js API 代理：`next.config.js` 中代理 `/api/*` 到 FastAPI（除 `/api/auth/*`）
  - 编写 `frontend/src/lib/api.ts` 前端 API 客户端：
    - `fetchMarketOverview()`、`fetchKline(code, freq)`、`fetchIndicators(code, name)`、`fetchFinancial(code)`
    - 统一错误处理、超时设置、token 自动附带
  - 端到端流程测试：首页→搜索股票→查看K线→切换指标→查看基本面→登录→添加自选股

  **Must NOT do**:
  - 不修改已完成的业务逻辑

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`

  **Parallelization**:
  - **Can Run In Parallel**: NO（需要 Wave 3 全部完成）
  - **Blocks**: T18, T19, T20, T21
  - **Blocked By**: T12, T13, T14, T15, T16

  **Acceptance Criteria**:
  - [ ] 前端页面正常调用后端 API
  - [ ] 认证流程完整（登录→访问个股→添加自选股）
  - [ ] 错误处理正常（后端不可用时前端显示提示）

  **QA Scenarios**:
  ```
  Scenario: 端到端核心流程
    Tool: Playwright
    Steps:
      1. 打开首页，确认大盘数据显示
      2. 搜索"平安银行"，点击进入
      3. K线图显示，切换指标
      4. 查看基本面页
      5. 注册→登录→添加自选股
    Expected: 全流程无报错
    Evidence: .sisyphus/evidence/task-17-e2e.png
  ```

  **Commit**: YES - `feat: frontend-backend integration`

- [x] 18. **自动化测试**

  **What to do**:
  - `backend/tests/`：
    - `test_baostock.py` - BaoStock 数据获取测试（mock）
    - `test_indicators.py` - 技术指标计算测试（已知输入验证输出）
    - `test_api.py` - API 端点测试（使用 TestClient）
  - `frontend/`：
    - `src/__tests__/` - 组件测试（React Testing Library）
    - 认证流程测试、页面渲染测试
  - 配置测试脚本：`package.json` 中 `"test": "vitest"`，`requirements.txt` 中 pytest

  **Must NOT do**:
  - 不测试外部数据源的真实调用（使用 mock）

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Blocks**: Final Wave
  - **Blocked By**: T17

  **Acceptance Criteria**:
  - [ ] `pytest` 全部通过
  - [ ] `bun test` 全部通过
  - [ ] 测试覆盖率 ≥ 60%（核心逻辑）

  **QA Scenarios**:
  ```
  Scenario: 运行所有测试
    Tool: Bash
    Steps:
      1. cd backend && pytest -v
      2. cd frontend && bun test
    Expected: 所有测试通过
    Evidence: .sisyphus/evidence/task-18-test-results.txt
  ```

  **Commit**: YES - `test: add automated tests for backend and frontend`

- [x] 19. **Docker 生产环境配置**

  **What to do**:
  - 生产级 `docker-compose.prod.yml`：
    - Next.js 使用生产模式（多阶段构建）
    - FastAPI 使用 gunicorn + uvicorn workers
    - PostgreSQL 持久化数据卷
    - Redis 持久化配置
    - Nginx 反代（可选，根据部署平台）
  - `.env.production.example` 环境变量模板
  - 健康检查脚本：`scripts/health-check.sh`

  **Must NOT do**:
  - 不包含真实密钥（仅模板）

  **Recommended Agent Profile**:
  - **Category**: `quick`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Blocks**: Final Wave
  - **Blocked By**: T17

  **Acceptance Criteria**:
  - [ ] 生产镜像构建成功
  - [ ] `docker-compose -f docker-compose.prod.yml up -d` 启动正常

  **QA Scenarios**:
  ```
  Scenario: 生产构建
    Tool: Bash
    Steps: docker-compose -f docker-compose.prod.yml build
    Expected: 所有服务构建成功
    Evidence: .sisyphus/evidence/task-19-prod-build.txt
  ```

  **Commit**: YES - `chore: Docker production configuration`

- [x] 20. **CI/CD 流水线**

  **What to do**:
  - `.github/workflows/ci.yml`：
    - trigger: push to main, pull request
    - jobs:
      - lint: eslint + prettier (frontend), flake8 (backend)
      - test: bun test (frontend), pytest (backend)
      - build: docker build (frontend + backend)
  - `.github/workflows/deploy.yml`：
    - trigger: push to main
    - 部署到 Railway 或 Vercel
    - 环境变量从 GitHub Secrets 读取

  **Must NOT do**:
  - 不包含真实的部署凭证

  **Recommended Agent Profile**:
  - **Category**: `quick`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Blocks**: Final Wave
  - **Blocked By**: T17

  **Acceptance Criteria**:
  - [ ] CI 配置文件语法正确
  - [ ] GitHub Actions 可触发

  **QA Scenarios**:
  ```
  Scenario: CI 配置验证
    Tool: Bash
    Steps: 检查 .github/workflows/ci.yml 存在且格式正确
    Expected: 文件存在，yaml 格式正确
    Evidence: .sisyphus/evidence/task-20-ci-check.txt
  ```

  **Commit**: YES - `chore: CI/CD pipeline configuration`

- [x] 21. **云平台部署**

  **What to do**:
  - 选择部署方案（推荐 Railway，支持 Docker + PostgreSQL + Redis 一站式部署）：
    - Option A: Railway（推荐）- 原生支持 Docker、PostgreSQL、Redis，国内访问速度尚可
    - Option B: Vercel（Next.js）+ Railway（FastAPI + DB）- 分离部署
  - 配置部署：
    - 创建 Railway 项目，连接 GitHub 仓库
    - 配置环境变量（DATABASE_URL, REDIS_URL, JWT_SECRET 等）
    - 部署 FastAPI 服务（Docker）
    - 部署 PostgreSQL 和 Redis
    - 配置自定义域名（可选）
  - 部署后验证所有功能正常

  **Must NOT do**:
  - 不提交敏感信息到 GitHub

  **Recommended Agent Profile**:
  - **Category**: `quick`

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Blocks**: Final Wave
  - **Blocked By**: T17

  **Acceptance Criteria**:
  - [ ] 网站可通过公网域名访问
  - [ ] 所有核心功能在公网环境正常

  **QA Scenarios**:
  ```
  Scenario: 公网访问
    Tool: Bash (curl)
    Steps: curl -s https://your-domain.com (或 Railway 分配的域名)
    Expected: 返回 HTML 页面内容
    Evidence: .sisyphus/evidence/task-21-deploy-check.txt

  Scenario: API 可用性
    Tool: Bash (curl)
    Steps: curl -s https://your-api-domain.com/health
    Expected: {"status":"ok"}
    Evidence: .sisyphus/evidence/task-21-api-health.json
  ```

  **Commit**: YES - `chore: deployment configuration`

---

## Final Verification Wave

> 4个审核Agent并行运行。全部通过后，汇总结果展示给用户，获取明确确认后方可完成。

- [x] F1. **计划合规审计** — `oracle`
  逐条阅读计划。对每个"必须包含"：验证实现是否存在（读文件，curl端点，运行命令）。对每个"必须不包含"：在代码库中搜索禁止模式——若发现则以file:line形式拒绝。检查证据文件是否存在于`.sisyphus/evidence/`。对比交付物与计划。
  输出: `Must Have [N/N] | Must NOT Have [N/N] | Tasks [N/N] | VERDICT`

- [x] F2. **代码质量审查** — `unspecified-high`
  运行 `tsc --noEmit` + linter + `pytest`/`bun test`。审查所有变更文件中的：`any`类型、空的catch块、console.log（prod）、注释掉的代码、未使用的导入。
  输出: `Build [PASS/FAIL] | Lint [PASS/FAIL] | Tests [N pass/N fail] | VERDICT`

- [x] F3. **真实QA执行** — `unspecified-high`
  从干净状态启动。执行每个任务中的每个QA场景。测试跨任务集成。测试边缘情况：空状态、无效输入。
  输出: `Scenarios [N/N pass] | Integration [N/N] | VERDICT`

- [x] F4. **范围一致性检查** — `deep`
  对每个任务：读取"要做的事"，读取实际diff。验证1:1对应——规格中的都已构建，未构建超出规格的内容。
  输出: `Tasks [N/N compliant] | Contamination [CLEAN/N issues] | VERDICT`

---

## Commit Strategy

- **Wave 1 (T1-T5)**: `feat/chore: project scaffolding and foundation`
- **Wave 2 (T6-T11)**: `feat: core backend data services`
- **Wave 3 (T12-T16)**: `feat: frontend pages and user system`
- **Wave 4 (T17-T21)**: `feat/chore: integration, testing, and deployment`

---

## Success Criteria

### 验证命令
```bash
# Docker 环境
docker-compose ps  # 4 services: nextjs, fastapi, postgres, redis

# API 健康
curl http://localhost:8000/health  # {"status":"ok"}
curl http://localhost:3000/api/health  # {"status":"ok"}

# 测试
cd backend && pytest  # all passed
cd frontend && bun test  # all passed
```

### 最终检查清单
- [x] 所有"必须包含"已实现
- [x] 所有"必须不包含"未出现
- [x] 所有测试通过
- [x] 部署后可公网访问
