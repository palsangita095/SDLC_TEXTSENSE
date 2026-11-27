"use client";

import { useState, type CSSProperties } from "react";
import { buildSmoothSvgPath } from "@/lib/svgChart";
import type { SentimentTrendPoint } from "@/type/type/analyticsOverview.type";

interface SentimentTrendChartProps {
  data: SentimentTrendPoint[];
}

const chartWidth = 500;
const chartHeight = 230;
const padding = { top: 18, right: 18, bottom: 32, left: 34 };
const plotWidth = chartWidth - padding.left - padding.right;
const plotHeight = chartHeight - padding.top - padding.bottom;
const yTicks = [0, 20, 40, 60, 80, 100];

const seriesMeta = [
  { key: "positive" as const, label: "Positive", color: "#16A34A" },
  { key: "neutral" as const, label: "Neutral", color: "#F59E0B" },
  { key: "negative" as const, label: "Negative", color: "#EF4444" },
];

export default function SentimentTrendChart({ data }: SentimentTrendChartProps) {
  const [activeIndex, setActiveIndex] = useState(Math.max(0, data.length - 1));
  const safeActiveIndex = Math.min(activeIndex, Math.max(0, data.length - 1));

  if (data.length === 0) {
    return (
      <div className="flex h-56 items-center justify-center rounded-2xl bg-slate-50 text-sm text-slate-500">
        No feedback trend data available for the selected range.
      </div>
    );
  }

  const xForIndex = (index: number) =>
    padding.left + (data.length === 1 ? plotWidth / 2 : (index / (data.length - 1)) * plotWidth);
  const yForValue = (value: number) => padding.top + ((100 - value) / 100) * plotHeight;

  const series = seriesMeta.map((item) => ({
    ...item,
    points: data.map((point, index) => ({
      x: xForIndex(index),
      y: yForValue(point[item.key]),
    })),
  }));

  const positivePoints = series[0].points;
  const positiveLine = buildSmoothSvgPath(positivePoints);
  const plotBottom = padding.top + plotHeight;
  const positiveArea = `${positiveLine} L${positivePoints[positivePoints.length - 1].x} ${plotBottom} L${positivePoints[0].x} ${plotBottom} Z`;

  const activePoint = data[safeActiveIndex];
  const activeX = xForIndex(safeActiveIndex);
  const activeY = Math.min(
    ...seriesMeta.map((item) => yForValue(data[safeActiveIndex][item.key])),
  );
  const tooltipBelow = activeY < 95;
  const tooltipLeft = Math.min(Math.max(activeX, 76), 424);

  return (
    <div>
      <div className="mb-2 flex items-start justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-[#11162F]">Sentiment Trend</h4>
          <p className="mt-0.5 text-xs text-slate-500">
            Positive, neutral and negative sentiment distribution over time.
          </p>
        </div>
      </div>

      <div className="relative mt-3 w-full">
        <div className="relative w-full" style={{ aspectRatio: `${chartWidth} / ${chartHeight}` }}>
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="h-full w-full overflow-visible"
            role="img"
            aria-label="Sentiment trend line chart"
            onMouseLeave={() => setActiveIndex(data.length - 1)}>
            <defs>
              <linearGradient id="sentimentPositiveArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#16A34A" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#16A34A" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {yTicks.map((tick) => {
              const y = yForValue(tick);

              return (
                <g key={tick}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={chartWidth - padding.right}
                    y2={y}
                    stroke="#EDF0F5"
                  />
                  <text
                    x={padding.left - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    fill="#94A3B8"
                    fontSize="9">
                    {tick}%
                  </text>
                </g>
              );
            })}

            <path className="chart-fade" d={positiveArea} fill="url(#sentimentPositiveArea)" />

            {series.map((item, seriesIndex) => (
              <path
                key={item.key}
                className="chart-draw"
                pathLength={1}
                style={{ "--i": seriesIndex } as CSSProperties}
                d={buildSmoothSvgPath(item.points)}
                fill="none"
                stroke={item.color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}

            {data.map((point, index) => (
              <rect
                key={`hover-${point.label}-${index}`}
                x={xForIndex(index) - plotWidth / Math.max(data.length, 1) / 2}
                y={padding.top}
                width={plotWidth / Math.max(data.length, 1)}
                height={plotHeight}
                fill="transparent"
                onMouseEnter={() => setActiveIndex(index)}
              />
            ))}

            {series.map((item) =>
              item.points.map((point, index) => (
                <circle
                  key={`${item.key}-${index}`}
                  cx={point.x}
                  cy={point.y}
                  r={index === safeActiveIndex ? 4.5 : 3}
                  fill="#FFFFFF"
                  stroke={item.color}
                  strokeWidth="2"
                  pointerEvents="none"
                />
              )),
            )}

            {data.map((point, index) => (
              <text
                key={`label-${point.label}-${index}`}
                x={xForIndex(index)}
                y={chartHeight - 10}
                textAnchor="middle"
                fill="#94A3B8"
                fontSize="9">
                {point.label}
              </text>
            ))}
          </svg>

          <div
            className="pointer-events-none absolute z-20 min-w-[124px] rounded-xl border border-white/10 bg-[#11162F] px-3 py-2 shadow-xl"
            style={{
              left: `${(tooltipLeft / chartWidth) * 100}%`,
              top: `${(activeY / chartHeight) * 100}%`,
              transform: tooltipBelow ? "translate(-50%, 10px)" : "translate(-50%, -110%)",
            }}>
            <p className="text-[10px] font-bold text-white">{activePoint.label}</p>

            <div className="mt-1.5 space-y-1">
              {seriesMeta.map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-4">
                  <span className="flex items-center text-[10px] text-slate-300">
                    <span
                      className="mr-1.5 h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: item.color }}></span>
                    {item.label}
                  </span>
                  <span className="text-[10px] font-bold text-white">
                    {activePoint[item.key]}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {seriesMeta.map((item) => (
            <span
              key={item.key}
              className="flex items-center text-[11px] font-medium text-slate-500">
              <span
                className="mr-1.5 h-2 w-2 rounded-full"
                style={{ backgroundColor: item.color }}></span>
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
