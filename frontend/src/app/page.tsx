"use client";

import { useEffect, useState } from "react";
import Card from "@/components/ui/Card";
import Loading from "@/components/ui/Loading";
import ErrorState from "@/components/ui/ErrorState";
import type { MarketIndex } from "@/types/stock";

const INDEX_NAMES: Record<string, string> = {
  "000001": "上证指数",
  "399001": "深证成指",
  "399006": "创业板指",
  "000688": "科创50",
};

export default function Home() {
  const [indices, setIndices] = useState<MarketIndex[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/market/overview");
      const json = await res.json();
      if (json.success && json.data?.indices) {
        setIndices(json.data.indices);
      } else {
        setError(json.error || "数据加载失败");
      }
    } catch {
      setError("网络错误，请检查后端服务是否启动");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <Loading message="加载大盘数据..." />;
  if (error) return <ErrorState message={error} onRetry={fetchData} />;

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">大盘概览</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {indices.map((idx) => (
          <Card key={idx.code}>
            <div className="text-sm text-gray-400 mb-2">
              {INDEX_NAMES[idx.code] || idx.name}
            </div>
            <div className="text-2xl font-mono font-bold text-white mb-1">
              {idx.currentPoint?.toFixed(2) ?? "--"}
            </div>
            <div
              className={`text-sm font-mono ${
                (idx.changePercent ?? 0) >= 0 ? "text-up" : "text-down"
              }`}
            >
              {(idx.changePercent ?? 0) >= 0 ? "+" : ""}
              {idx.changePercent?.toFixed(2) ?? "--"}%
            </div>
            <div className="text-xs text-gray-500 mt-2">
              成交 {idx.amount ? (idx.amount / 1e8).toFixed(1) + "亿" : "--"}
            </div>
          </Card>
        ))}
      </div>
      {indices.length === 0 && (
        <p className="text-gray-500 text-center py-12">暂无指数数据</p>
      )}
    </div>
  );
}