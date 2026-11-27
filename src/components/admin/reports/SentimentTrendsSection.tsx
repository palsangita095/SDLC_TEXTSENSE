"use client";

import type { ReportRangeData } from "@/data/admin/reportPage";
import ReportLineChart from "./ReportLineChart";

interface SentimentTrendsSectionProps {
  data: ReportRangeData;
}

const legend = [
  { label: "Positive", color: "#16A34A" },
  { label: "Neutral", color: "#94A3B8" },
  { label: "Negative", color: "#DC2626" },
];

export default function SentimentTrendsSection({
  data,
}: SentimentTrendsSectionProps) {
  return (
    <article className="mb-6 rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h3 className="text-base font-bold text-[#111827]">
            Sentiment Trends Over Time
          </h3>
          <p className="mt-1 text-xs text-[#64748B]">
            Weekly sentiment share (%) across the selected period.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold text-indigo-600">
          <i className="fa-solid fa-chart-line mr-1.5"></i>
          {data.label}
        </span>
      </div>

      <ReportLineChart
        id="sentimentTrendsLineChart"
        labels={data.trends.labels}
        series={[
          { name: "Positive", color: "#16A34A", values: data.trends.positive },
          { name: "Neutral", color: "#94A3B8", values: data.trends.neutral },
          { name: "Negative", color: "#DC2626", values: data.trends.negative },
        ]}
        yMax={100}
        yTicks={[0, 20, 40, 60, 80, 100]}
        suffix="%"
        heightClass="h-[300px]"
        ariaLabel={`Sentiment trends for ${data.label}`}
      />

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
        {legend.map((item) => (
          <span
            key={item.label}
            className="flex items-center text-xs font-medium text-[#475569]">
            <span
              className="mr-2 h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: item.color }}></span>
            {item.label}
          </span>
        ))}
      </div>
    </article>
  );
}
