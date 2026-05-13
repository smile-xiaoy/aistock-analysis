export interface Stock {
  code: string;
  name: string;
  exchange: "SH" | "SZ";
  currentPrice?: number;
  changePercent?: number;
}

export interface KlineData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface MarketIndex {
  code: string;
  name: string;
  currentPoint: number;
  change: number;
  changePercent: number;
  volume: number;
  amount: number;
}

export interface TechnicalIndicator {
  name: string;
  lines: Record<string, Array<number | null>>;
}

export interface FinancialData {
  year: number;
  quarter: number;
  revenue?: number;
  netProfit?: number;
  grossMargin?: number;
  revenueGrowth?: number;
  netProfitGrowth?: number;
  debtRatio?: number;
  eps?: number;
  bookValuePerShare?: number;
  roe?: number;
}
