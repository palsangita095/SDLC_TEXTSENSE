"use client";

import { useId, useState, type CSSProperties } from "react";
import { buildSmoothSvgPath } from "@/lib/svgChart";

export interface ReportLineSeries {
  name: string;
  color: string;
  values: number[];
}

interface ReportLineChartProps {
  id?: string;
  labels: string[];
  series: ReportLineSeries[];
  yMax?: number;
  yTicks?: number[];
  suffix?: string;
  area?: boolean;
  heightClass?: string;
  ariaLabel: string;
}

const numberFormatter = new Intl.NumberFormat("en-US");
const chartWidth = 700;
const chartHeight = 270;
const padding = { top: 16, right: 18, bottom: 36, left: 46 };
const plotWidth = chartWidth - padding.left - padding.right;
const plotHeight = chartHeight - padding.top - padding.bottom;

function getNiceTicks(maxValue: number): number[] {
  if (maxValue <= 0) return [0, 1];

  const roughStep = maxValue / 4;
  const magnitude = 10 ** Math.floor(Math.log10(roughStep));
  const normalized = roughStep / magnitude;
  const step =
    normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  const niceStep = step * magnitude;
  const niceMax = Math.ceil(maxValue / niceStep) * niceStep;

  return Array.from(
    { length: Math.round(niceMax / niceStep) + 1 },
    (_, index) => index * niceStep,
  );
}

export default function ReportLineChart({
  id,
  labels,
  series,
  yMax,
  yTicks,
  suffix = "",
  area = false,
  heightClass = "h-[230px]",
  ariaLabel,
}: ReportLineChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const gradientId = useId().replaceAll(":", "");
  const allValues = series.flatMap((item) => item.values);
  const ticks = yTicks ?? getNiceTicks(Math.max(...allValues, 1));
  const maxValue = yMax ?? ticks[ticks.length - 1] ?? 1;
  const columnWidth = plotWidth / Math.max(labels.length, 1);
  const plotBottom = padding.top + plotHeight;

  const xForIndex = (index: number) =>
    padding.left +
    (labels.length === 1 ? plotWidth / 2 : (index / (labels.length - 1)) * plotWidth);
  const yForValue = (value: number) =>
    padding.top + ((maxValue - Math.min(Math.max(value, 0), maxValue)) / maxValue) * plotHeight;

  const seriesPoints = series.map((item) => ({
    ...item,
    points: item.values.map((value, index) => ({
      x: xForIndex(index),
      y: yForValue(value),
    })),
  }));

  const activeLabel = activeIndex === null ? null : labels[activeIndex];
  const activeX = activeIndex === null ? 0 : xForIndex(activeIndex);
  const tooltipWidth = 156;
  const tooltipHeight = 24 + series.length * 17;
  const tooltipX = Math.min(
    Math.max(activeX - tooltipWidth / 2, padding.left),
    chartWidth - padding.right - tooltipWidth,
  );
  const tooltipY = padding.top + 6;

  return (
    <div id={id} className={`${heightClass} w-full`}>
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="h-full w-full"
        role="img"
        aria-label={ariaLabel}
        onMouseLeave={() => setActiveIndex(null)}>
        <defs>
          <linearGradient id={`${gradientId}-area`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={series[0]?.color ?? "#4F46E5"} stopOpacity="0.22" />
            <stop offset="100%" stopColor={series[0]?.color ?? "#4F46E5"} stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {ticks.map((tick) => {
          const y = yForValue(tick);

          return (
            <g key={tick}>
              <line
                x1={padding.left}
                y1={y}
                x2={chartWidth - padding.right}
                y2={y}
                stroke="#E2E8F0"
                strokeDasharray={tick === 0 ? "0" : "3 4"}
              />
              <text
                x={padding.left - 10}
                y={y + 4}
                textAnchor="end"
                fill="#94A3B8"
                fontSize="11">
                {numberFormatter.format(tick)}
                {suffix}
              </text>
            </g>
          );
        })}

        {area && seriesPoints[0] && (
          <path
            className="chart-fade"
            d={`${buildSmoothSvgPath(seriesPoints[0].points)} L${
              seriesPoints[0].points[seriesPoints[0].points.length - 1].x
            } ${plotBottom} L${seriesPoints[0].points[0].x} ${plotBottom} Z`}
            fill={`url(#${gradientId}-area)`}
          />
        )}

        {seriesPoints.map((item, seriesIndex) => (
          <path
            key={item.name}
            className="chart-draw"
            pathLength={1}
            style={{ "--i": seriesIndex } as CSSProperties}
            d={buildSmoothSvgPath(item.points)}
            fill="none"
            stroke={item.color}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}

        {labels.map((label, index) => (
          <rect
            key={`hover-${label}`}
            x={xForIndex(index) - columnWidth / 2}
            y={padding.top}
            width={columnWidth}
            height={plotHeight}
            fill="transparent"
            onMouseEnter={() => setActiveIndex(index)}
          />
        ))}

        <g pointerEvents="none">
          {seriesPoints.map((item) =>
            item.points.map((point, index) => (
              <circle
                key={`${item.name}-${index}`}
                cx={point.x}
                cy={point.y}
                r={activeIndex === index ? 5 : 3.2}
                fill="#FFFFFF"
                stroke={item.color}
                strokeWidth="2.2"
              />
            )),
          )}
        </g>

        <g pointerEvents="none">
          {labels.map((label, index) => (
            <text
              key={`label-${label}`}
              x={xForIndex(index)}
              y={chartHeight - 14}
              textAnchor="middle"
              fill="#64748B"
              fontSize="11">
              {label}
            </text>
          ))}
        </g>

        {activeIndex !== null && activeLabel && (
          <g pointerEvents="none">
            <line
              x1={activeX}
              y1={padding.top}
              x2={activeX}
              y2={plotBottom}
              stroke="#CBD5E1"
              strokeDasharray="3 4"
            />

            <rect
              x={tooltipX}
              y={tooltipY}
              width={tooltipWidth}
              height={tooltipHeight}
              rx="8"
              fill="#0F172A"
              opacity="0.96"
            />
            <text
              x={tooltipX + 10}
              y={tooltipY + 16}
              fill="#F8FAFC"
              fontSize="11"
              fontWeight="700">
              {activeLabel}
            </text>

            {series.map((item, index) => (
              <g key={`tooltip-${item.name}`}>
                <circle
                  cx={tooltipX + 13}
                  cy={tooltipY + 32 + index * 17}
                  r="3"
                  fill={item.color}
                />
                <text
                  x={tooltipX + 22}
                  y={tooltipY + 36 + index * 17}
                  fill="#CBD5E1"
                  fontSize="10">
                  {item.name}
                </text>
                <text
                  x={tooltipX + tooltipWidth - 10}
                  y={tooltipY + 36 + index * 17}
                  textAnchor="end"
                  fill="#F8FAFC"
                  fontSize="10"
                  fontWeight="700">
                  {numberFormatter.format(item.values[activeIndex])}
                  {suffix}
                </text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
