"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { volumeRangeOptions } from "@/data/admin/reports";
import useCurrentTime from "@/hooks/useCurrentTime";
import {
  buildVolumeSeries,
  numberFormatter,
} from "@/services/helpers/report.helper";
import type { FeedbackRecord } from "@/type/type/admin.type";
import type { VolumeRange } from "@/type/type/report.type";

interface FeedbackVolumeChartProps {
  feedbacks: FeedbackRecord[];
}

const chartWidth = 720;
const chartHeight = 300;
const padding = { top: 20, right: 20, bottom: 38, left: 54 };
const plotWidth = chartWidth - padding.left - padding.right;
const plotHeight = chartHeight - padding.top - padding.bottom;

export default function FeedbackVolumeChart({
  feedbacks,
}: FeedbackVolumeChartProps) {
  const [range, setRange] = useState<VolumeRange>("30");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const nowMs = useCurrentTime();

  const series = useMemo(
    () => buildVolumeSeries(feedbacks, range, nowMs),
    [feedbacks, range, nowMs],
  );

  const maxValue = Math.max(...series.points.map((point) => point.value), 1);
  const roundedMax = Math.ceil(maxValue / 10) * 10;
  const barSlot = plotWidth / Math.max(series.points.length, 1);
  const barWidth = Math.min(52, barSlot * 0.54);
  const yTicks = Array.from({ length: 5 }, (_, index) =>
    Math.round((roundedMax / 4) * index),
  );
  const activePoint =
    activeIndex === null ? null : series.points[activeIndex];

  return (
    <article className="mb-5 h-full w-full px-3 xl:w-1/2">
      <div className="h-full rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm sm:p-8">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-bold text-[#111827] sm:text-2xl">
                Feedback Volume
              </h3>

              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-semibold ${
                  series.isSample
                    ? "bg-amber-50 text-amber-700"
                    : "bg-emerald-50 text-emerald-700"
                }`}>
                <span
                  className={`mr-1 h-1.5 w-1.5 rounded-full ${
                    series.isSample
                      ? "bg-amber-500"
                      : "animate-pulse bg-emerald-500"
                  }`}
                  aria-hidden="true"></span>
                {series.isSample ? "Sample trend" : "Live records"}
              </span>
            </div>

            <p className="mt-1 text-sm text-[#64748B] sm:text-base">
              Feedback received over time
            </p>
          </div>

          <label className="relative inline-flex items-center">
            <span className="sr-only">Feedback volume range</span>
            <select
              value={range}
              onChange={(event) => setRange(event.target.value as VolumeRange)}
              className="appearance-none rounded-xl border border-[#E2E5EC] bg-white py-3 pl-4 pr-10 text-sm font-semibold text-[#64748B] outline-none transition focus:border-[#4338CA]">
              {volumeRangeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <i className="fa-solid fa-chevron-down pointer-events-none absolute right-4 text-xs text-[#64748B]"></i>
          </label>
        </div>

        <div className="mb-4 flex flex-wrap items-end gap-x-4 gap-y-2">
          <p className="text-3xl font-bold text-[#111827]">
            {numberFormatter.format(series.total)}
          </p>

          <span
            className={`mb-1 inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold ${
              series.change.startsWith("-")
                ? "bg-red-50 text-red-600"
                : "bg-emerald-50 text-emerald-700"
            }`}>
            <i
              className={`mr-1 text-[8px] ${
                series.change.startsWith("-")
                  ? "fa-solid fa-arrow-down"
                  : "fa-solid fa-arrow-up"
              }`}></i>
            {series.change}
          </span>

          <span className="mb-1 text-xs text-[#64748B]">
            {series.label}
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <div className="h-[290px] w-full min-w-[420px]">
            <svg
              key={range}
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="h-full w-full"
              role="img"
              aria-label={`Feedback volume for ${series.label}`}
              onMouseLeave={() => setActiveIndex(null)}>
              <defs>
                <linearGradient id="volumeBarGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4338CA" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#818CF8" stopOpacity="0.45" />
                </linearGradient>
              </defs>

              {yTicks.map((tick) => {
                const y =
                  padding.top + plotHeight - (tick / roundedMax) * plotHeight;

                return (
                  <g key={tick}>
                    <line
                      x1={padding.left}
                      y1={y}
                      x2={chartWidth - padding.right}
                      y2={y}
                      stroke="#E8ECF2"
                    />
                    <text
                      x={padding.left - 12}
                      y={y + 4}
                      textAnchor="end"
                      fill="#94A3B8"
                      fontSize="13">
                      {numberFormatter.format(tick)}
                    </text>
                  </g>
                );
              })}

              {series.points.map((point, index) => {
                const valueHeight = (point.value / roundedMax) * plotHeight;
                const x =
                  padding.left + index * barSlot + (barSlot - barWidth) / 2;
                const y = padding.top + plotHeight - valueHeight;
                const isActive = activeIndex === index;

                return (
                  <g key={`${point.label}-${index}`}>
                    <rect
                      x={padding.left + index * barSlot}
                      y={padding.top}
                      width={barSlot}
                      height={plotHeight}
                      fill="transparent"
                      onMouseEnter={() => setActiveIndex(index)}
                    />
                    <rect
                      className="chart-bar transition-opacity duration-200"
                      style={{ "--i": index } as CSSProperties}
                      x={x}
                      y={y}
                      width={barWidth}
                      height={Math.max(valueHeight, 2)}
                      rx="7"
                      fill="url(#volumeBarGradient)"
                      opacity={activeIndex === null || isActive ? 1 : 0.45}
                    />
                    <text
                      x={x + barWidth / 2}
                      y={chartHeight - 14}
                      textAnchor="middle"
                      fill={isActive ? "#111827" : "#94A3B8"}
                      fontSize="13"
                      fontWeight={isActive ? "700" : "500"}>
                      {point.label}
                    </text>
                  </g>
                );
              })}

              {activePoint && activeIndex !== null && (
                <g pointerEvents="none">
                  <rect
                    x={Math.min(
                      Math.max(
                        padding.left + activeIndex * barSlot + barSlot / 2 - 55,
                        padding.left,
                      ),
                      chartWidth - padding.right - 110,
                    )}
                    y={Math.max(
                      padding.top +
                        plotHeight -
                        (activePoint.value / roundedMax) * plotHeight -
                        48,
                      padding.top,
                    )}
                    width="110"
                    height="38"
                    rx="9"
                    fill="#111827"
                    opacity="0.96"
                  />
                  <text
                    x={Math.min(
                      Math.max(
                        padding.left + activeIndex * barSlot + barSlot / 2,
                        padding.left + 55,
                      ),
                      chartWidth - padding.right - 55,
                    )}
                    y={
                      Math.max(
                        padding.top +
                          plotHeight -
                          (activePoint.value / roundedMax) * plotHeight -
                        24,
                        padding.top + 24,
                      )
                    }
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="12"
                    fontWeight="700">
                    {numberFormatter.format(activePoint.value)} feedback
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </div>
    </article>
  );
}
