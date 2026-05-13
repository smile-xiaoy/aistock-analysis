const API_BASE = "/api";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    signal: AbortSignal.timeout(15000),
  });

  const json = await res.json();

  if (!json.success) {
    throw new Error(json.error || "请求失败");
  }

  return json.data;
}

export function fetchMarketOverview() {
  return request<{ indices: any[] }>("/market/overview");
}

export function fetchKline(code: string, freq: string = "d") {
  return request<{ kline: any[] }>(`/stocks/kline?code=${code}&freq=${freq}`);
}

export function fetchIndicators(code: string, indicator: string) {
  return request(`/stocks/indicators?code=${code}&indicator=${indicator}`);
}

export function fetchFinancial(code: string, year: number, quarter: number) {
  return request(`/stocks/financial?code=${code}&year=${year}&quarter=${quarter}`);
}

export function searchStocks(keyword: string) {
  return request<{ stocks: any[] }>(`/stocks/search?keyword=${encodeURIComponent(keyword)}`);
}

export function fetchLeaderBoard(type: string = "top_gainers", limit: number = 20) {
  return request<{ stocks: any[] }>(`/market/leader-board?type=${type}&limit=${limit}`);
}

export async function loginUser(email: string, password: string) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.error);
  return json.data;
}

export async function registerUser(email: string, password: string, name?: string) {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, name }),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.error);
  return json.data;
}
