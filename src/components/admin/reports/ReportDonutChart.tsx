"use client";

import { useState } from "react";
import type { ReportSentimentSlice } from "@/data/admin/reportPage";

interface ReportDonutChartProps {
  slices: ReportSentimentSlice[];
  total: number;
  centerLabel?: string;
}

const radius = 74;
const circumference = 2 * Math.PI * radius;
const numberFormatter = new Intl.NumberFormat("en-US");

export default function ReportDonutChart({
  slices,
  total,
  centerLabel = "Total Feedback",
}: ReportDonutChartProps) {
  const [activeLabel, setActiveLabel] = useState<string | null>(null);
  const activeSlice = slices.find((slice) => slice.label === activeLabel);

  const segments = slices.map((slice, index) => {
    const length = (slice.percent / 100) * circumference;
    const accumulated = slices
      .slice(0, index)
      .reduce((sum, item) => sum + item.percent, 0);
    const offset = -(accumulated / 100) * circumference;

    return { ...slice, length, offset };
  });

  return (
    <div className="chart-sweep relative mx-auto h-[230px] w-full max-w-[260px]">
      <svg
        viewBox="0 0 200 200"
        className="h-full w-full"
        role="img"
        aria-label={`Sentiment distribution: ${slices
          .map((slice) => `${slice.label} ${slice.percent}%`)
          .join(", ")}`}>
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#F1F5F9"
          strokeWidth="26"
        />

        {segments.map((segment) => (
          <circle
            key={segment.label}
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={segment.color}
            strokeWidth={activeLabel === segment.label ? 32 : 26}
            strokeDasharray={`${segment.length} ${circumference - segment.length}`}
            strokeDashoffset={segment.offset}
            transform="rotate(-90 100 100)"
            className="cursor-pointer transition-all duration-300"
            onMouseEnter={() => setActiveLabel(segment.label)}
            onMouseLeave={() => setActiveLabel(null)}
            onFocus={() => setActiveLabel(segment.label)}
            onBlur={() => setActiveLabel(null)}
            tabIndex={0}>
            <title>{`${segment.label}: ${segment.percent}%`}</title>
          </circle>
        ))}

        <g pointerEvents="none">
          <text
            x="100"
            y="96"
            textAnchor="middle"
            fill="#111827"
            fontSize="24"
            fontWeight="700">
            {activeSlice
              ? `${activeSlice.percent.toFixed(1)}%`
              : numberFormatter.format(total)}
          </text>
          <text
            x="100"
            y="118"
            textAnchor="middle"
            fill="#64748B"
            fontSize="11"
            fontWeight="500">
            {activeSlice ? activeSlice.label : centerLabel}
          </text>
        </g>
      </svg>
    </div>
  );
}
