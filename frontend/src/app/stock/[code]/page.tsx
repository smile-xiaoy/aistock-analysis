"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import KlineChart from "@/components/chart/KlineChart";
import IndicatorPanel from "@/components/chart/IndicatorPanel";
import Loading from "@/components/ui/Loading";
import ErrorState from "@/components/ui/ErrorState";
import type { KlineData, TechnicalIndicator } from "@/types/stock";

type Freq = "d" | "w" | "m";

export default function StockDetail() {
  const { code } = useParams<{ code: string }>();
  const [klineData, setKlineData] = useState<KlineData[]>([]);
  const [freq, setFreq] = useState<Freq>("d");
  const [indicator, setIndicator] = useState<string>("");
  const [indicatorData, setIndicatorData] = useState<TechnicalIndicator | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchKline = useCallback(async (f: Freq) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/stocks/kline?code=${code}&freq=${f}`);
      const json = await res.json();
      if (json.success && json.data?.kline) {
        setKlineData(json.data.kline);
      } else {
        setError(json.error || "数据加载失败");
      }
    } catch {
      setError("网络错误");
    } finally {
      setLoading(false);
    }
  }, [code]);

  const fetchIndicator = useCallback(async (name: string) => {
    if (!name) {
      setIndicatorData(null);
      return;
    }
    try {
      const res = await fetch(`/api/stocks/indicators?code=${code}&indicator=${name}`);
      const json = await res.json();
      if (json.success) {
        setIndicatorData(json.data);
      }
    } catch {
      // ignore indicator fetch errors
    }
  }, [code]);

  useEffect(() => {
    fetchKline(freq);
  }, [fetchKline, freq]);

  useEffect(() => {
    fetchIndicator(indicator);
  }, [fetchIndicator, indicator]);

  const handleFreqChange = (f: Freq) => {
    setFreq(f);
  };

  const handleIndicatorChange = (name: string) => {
    setIndicator(name === indicator ? "" : name);
  };

  if (loading) return <Loading message="加载K线数据..." />;
  if (error) return <ErrorState message={error} onRetry={() => fetchKline(freq)} />;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">
          {code} K线图
        </h2>
        <div className="flex space-x-2">
          {(["d", "w", "m"] as Freq[]).map((f) => (
            <button
              key={f}
              onClick={() => handleFreqChange(f)}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                freq === f
                  ? "bg-accent text-white"
                  : "bg-dark-700 text-gray-400 hover:bg-dark-600"
              }`}
            >
              {f === "d" ? "日K" : f === "w" ? "周K" : "月K"}
            </button>
          ))}
        </div>
      </div>

      <KlineChart data={klineData} freq={freq} />

      <div className="mt-4">
        <IndicatorPanel
          active={indicator}
          onChange={handleIndicatorChange}
          indicatorData={indicatorData}
        />
      </div>
    </div>
  );
}
