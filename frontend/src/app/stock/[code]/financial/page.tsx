"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import Loading from "@/components/ui/Loading";
import ErrorState from "@/components/ui/ErrorState";
import EmptyState from "@/components/ui/EmptyState";
import type { FinancialData } from "@/types/stock";

export default function FinancialPage() {
  const { code } = useParams<{ code: string }>();
  const [data, setData] = useState<FinancialData | null>(null);
  const [year, setYear] = useState(2025);
  const [quarter, setQuarter] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/stocks/financial?code=${code}&year=${year}&quarter=${quarter}`
      );
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      } else {
        setError(json.error || "数据加载失败");
      }
    } catch {
      setError("网络错误");
    } finally {
      setLoading(false);
    }
  }, [code, year, quarter]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) return <Loading message="加载财务数据..." />;
  if (error) return <ErrorState message={error} onRetry={fetchData} />;
  if (!data) return <EmptyState message="暂无财务数据" />;

  const rows = [
    { label: "营业收入", value: data.revenue, unit: "元" },
    { label: "净利润", value: data.netProfit, unit: "元" },
    { label: "毛利率", value: data.grossMargin, unit: "%" },
    { label: "营收增长率", value: data.revenueGrowth, unit: "%" },
    { label: "净利润增长率", value: data.netProfitGrowth, unit: "%" },
    { label: "资产负债率", value: data.debtRatio, unit: "%" },
    { label: "每股收益(EPS)", value: data.eps, unit: "元" },
    { label: "每股净资产", value: data.bookValuePerShare, unit: "元" },
    { label: "ROE", value: data.roe, unit: "%" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">{code} 基本面分析</h2>
        <div className="flex space-x-3">
          <select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="bg-dark-700 text-white px-3 py-1 rounded text-sm"
          >
            {[2025, 2024, 2023, 2022].map((y) => (
              <option key={y} value={y}>{y}年</option>
            ))}
          </select>
          <select
            value={quarter}
            onChange={(e) => setQuarter(Number(e.target.value))}
            className="bg-dark-700 text-white px-3 py-1 rounded text-sm"
          >
            {[1, 2, 3, 4].map((q) => (
              <option key={q} value={q}>Q{q}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-dark-800 rounded-lg border border-dark-700 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-700">
              <th className="text-left px-6 py-3 text-sm font-medium text-gray-400">指标</th>
              <th className="text-right px-6 py-3 text-sm font-medium text-gray-400">数值</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-dark-700/50">
                <td className="px-6 py-3 text-sm text-gray-300">{row.label}</td>
                <td className="px-6 py-3 text-sm text-right font-mono text-white">
                  {row.value != null ? `${row.value.toLocaleString()}${row.unit}` : "--"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
