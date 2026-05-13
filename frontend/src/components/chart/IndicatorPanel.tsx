"use client";

import type { TechnicalIndicator } from "@/types/stock";

const INDICATORS = [
  { key: "macd", label: "MACD" },
  { key: "kdj", label: "KDJ" },
  { key: "rsi", label: "RSI" },
  { key: "ma", label: "MA" },
  { key: "boll", label: "BOLL" },
];

interface Props {
  active: string;
  onChange: (name: string) => void;
  indicatorData: TechnicalIndicator | null;
}

export default function IndicatorPanel({ active, onChange, indicatorData }: Props) {
  return (
    <div>
      <div className="flex space-x-2 mb-3">
        {INDICATORS.map((ind) => (
          <button
            key={ind.key}
            onClick={() => onChange(ind.key)}
            className={`px-4 py-1.5 rounded text-sm font-medium transition-colors ${
              active === ind.key
                ? "bg-accent text-white"
                : "bg-dark-700 text-gray-400 hover:bg-dark-600"
            }`}
          >
            {ind.label}
          </button>
        ))}
      </div>

      {active && (
        <div className="bg-dark-800 rounded-lg border border-dark-700 p-4">
          {indicatorData ? (
            <div className="text-sm text-gray-400">
              指标数据已加载 ({Object.keys(indicatorData.lines || {}).length} 条线)
            </div>
          ) : (
            <div className="text-sm text-gray-500">加载指标数据中...</div>
          )}
        </div>
      )}
    </div>
  );
}
