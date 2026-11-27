"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { buildSmoothSvgPath } from "@/lib/svgChart";
import { useDashboard } from "./dashboard-context";

type ChartPeriod = "week" | "month";

const periods: { label: string; value: ChartPeriod }[] = [
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
];

export default function SentimentTrendChart() {
  const { myFeedbacks, isLoadingFeedbacks } = useDashboard();
  const [period, setPeriod] = useState<ChartPeriod>("month");
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now());
  }, []);

  const chartData = useMemo(() => {
    const bucketCount = period === "week" ? 7 : 6;
    const bucketMs =
      period === "week" ? 24 * 60 * 60 * 1000 : 5 * 24 * 60 * 60 * 1000;

    if (nowMs === null) {
      return {
        points: Array.from({ length: bucketCount }, (_, i) => ({
          label: `${i + 1}`,
          x: 45 + (i / (bucketCount - 1)) * 535,
          y: 185,
        })),
        linePath: "M45 185 L580 185",
      };
    }

    const startMs = nowMs - bucketCount * bucketMs;
    const buckets = Array.from({ length: bucketCount }, (_, idx) => {
      const d = new Date(startMs + idx * bucketMs);
      return {
        label: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        positive: 0,
        total: 0,
      };
    });

    myFeedbacks.forEach((fb) => {
      const ts = new Date(fb.createdAt).getTime();
      if (Number.isNaN(ts)) return;
      const offset = ts - startMs;
      const idx =
        offset < 0
          ? 0
          : Math.min(bucketCount - 1, Math.floor(offset / bucketMs));
      buckets[idx].total += 1;
      if (fb.sentiment === "Positive") {
        buckets[idx].positive += 1;
      }
    });

    const points = buckets.map((b, i) => {
      const pct = b.total > 0 ? Math.round((b.positive / b.total) * 100) : 0;
      const x = 45 + (i / (bucketCount - 1)) * 535;
      const y = 185 - (pct / 100) * 160;
      return { label: b.label, x, y };
    });

    return {
      points,
      linePath: buildSmoothSvgPath(points),
    };
  }, [myFeedbacks, period, nowMs]);

  const areaPath = `${chartData.linePath} L580 185 L45 185 Z`;

  return (
    <div className="mb-4 w-full px-2 xl:w-7/12">
      <div className="h-full rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Sentiment Trend</h3>
            <p className="pt-1 text-xs text-slate-500">Customer sentiment over time</p>
          </div>

          <div className="mt-3 flex rounded-lg bg-slate-100 p-1 sm:mt-0">
            {periods.map((option) => {
              const isActive = option.value === period;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setPeriod(option.value)}
                  aria-pressed={isActive}
                  className={`chart-period rounded-md px-3 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "bg-indigo-600 text-white shadow"
                      : "text-slate-500 hover:text-slate-700"
                  }`}>
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-4 flex items-center">
          <span className="mr-2 h-2.5 w-2.5 animate-pulse rounded-full bg-indigo-500"></span>
          <span className="text-xs text-slate-500">Positive sentiment</span>
        </div>

        <div className="w-full overflow-hidden">
          {nowMs === null || (isLoadingFeedbacks && myFeedbacks.length === 0) ? (
            <div className="flex h-[210px] items-center justify-center text-xs text-slate-400">
              Loading sentiment trend...
            </div>
          ) : myFeedbacks.length === 0 ? (
            <div className="flex h-[210px] flex-col items-center justify-center rounded-xl bg-slate-50 text-center text-xs text-slate-500">
              <i className="fa-solid fa-chart-line mb-2 text-xl text-slate-300" aria-hidden="true"></i>
              Submit feedback to see your sentiment trend over time.
            </div>
          ) : (
            <svg
              id="sentimentChart"
              key={period}
              viewBox="0 0 600 230"
              className="h-auto w-full"
              role="img"
              aria-label={`Sentiment trend line chart for the selected ${period}`}>
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              <line x1="45" y1="25" x2="580" y2="25" stroke="#eef0f7" strokeDasharray="4 5" />
              <line x1="45" y1="65" x2="580" y2="65" stroke="#eef0f7" strokeDasharray="4 5" />
              <line x1="45" y1="105" x2="580" y2="105" stroke="#eef0f7" strokeDasharray="4 5" />
              <line x1="45" y1="145" x2="580" y2="145" stroke="#eef0f7" strokeDasharray="4 5" />
              <line x1="45" y1="185" x2="580" y2="185" stroke="#eef0f7" strokeDasharray="4 5" />

              <g fill="#94a3b8" fontSize="10">
                <text x="8" y="29">100%</text>
                <text x="14" y="69">75%</text>
                <text x="14" y="109">50%</text>
                <text x="14" y="149">25%</text>
                <text x="14" y="189">0%</text>
              </g>

              <path
                id="chartArea"
                className="chart-area chart-fade"
                d={areaPath}
                fill="url(#chartGradient)"
              />

              <path
                id="chartLine"
                className="chart-line chart-draw"
                pathLength={1}
                d={chartData.linePath}
                fill="none"
                stroke="#4f6ee8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <g id="chartPoints" fill="#ffffff" stroke="#4f6ee8" strokeWidth="3">
                {chartData.points.map((point, index) => (
                  <circle
                    key={`${point.label}-${index}`}
                    className="chart-pop"
                    style={{ "--i": index } as CSSProperties}
                    cx={point.x}
                    cy={point.y}
                    r="4"
                  />
                ))}
              </g>

              <g id="chartLabels" fill="#94a3b8" fontSize="10" textAnchor="middle">
                {chartData.points.map((point, index) => (
                  <text key={`${point.label}-${index}`} x={point.x} y="215">
                    {point.label}
                  </text>
                ))}
              </g>
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
