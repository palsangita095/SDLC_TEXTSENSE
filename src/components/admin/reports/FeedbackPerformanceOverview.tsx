"use client";

import { useState } from "react";
import type {
  ReportChartRange,
  ReportRangeData,
} from "@/data/admin/reportPage";
import ReportDonutChart from "./ReportDonutChart";
import ReportLineChart from "./ReportLineChart";

interface FeedbackPerformanceOverviewProps {
  data: ReportRangeData;
  range: ReportChartRange;
  customStart: string;
  customEnd: string;
  rangeError: string;
  onRangeChange: (range: ReportChartRange) => void;
  onCustomStartChange: (value: string) => void;
  onCustomEndChange: (value: string) => void;
  onApplyCustomRange: () => boolean;
}

const numberFormatter = new Intl.NumberFormat("en-US");

const rangeOptions: { value: ReportChartRange; label: string }[] = [
  { value: "7", label: "7 Days" },
  { value: "30", label: "30 Days" },
  { value: "90", label: "90 Days" },
];

export default function FeedbackPerformanceOverview({
  data,
  range,
  customStart,
  customEnd,
  rangeError,
  onRangeChange,
  onCustomStartChange,
  onCustomEndChange,
  onApplyCustomRange,
}: FeedbackPerformanceOverviewProps) {
  const [showCustomRange, setShowCustomRange] = useState(false);

  const handlePreset = (value: ReportChartRange) => {
    onRangeChange(value);
    setShowCustomRange(false);
  };

  const handleApplyCustom = () => {
    if (onApplyCustomRange()) {
      setShowCustomRange(false);
    }
  };

  return (
    <section className="mb-6">
      <div className="mb-4 flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
        <div>
          <h2 className="text-lg font-bold text-[#111827]">
            Feedback Performance Overview
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Sentiment and volume trends across your feedback data.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F1F5F9] p-1">
            {rangeOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handlePreset(option.value)}
                className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition ${
                  range === option.value
                    ? "bg-white text-[#4338CA] shadow-sm"
                    : "text-[#64748B] hover:bg-white/70"
                }`}>
                {option.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setShowCustomRange((value) => !value)}
              className={`inline-flex items-center rounded-lg px-3 py-1.5 text-[11px] font-semibold transition ${
                range === "custom"
                  ? "bg-white text-[#4338CA] shadow-sm"
                  : "text-[#64748B] hover:bg-white/70"
              }`}>
              Custom Range
              <i
                className={`fa-solid fa-chevron-down ml-1.5 text-[8px] transition-transform ${
                  showCustomRange ? "rotate-180" : ""
                }`}></i>
            </button>
          </div>

          <p className="text-[10px] font-medium text-[#94A3B8]">
            {data.start} – {data.end}
          </p>
        </div>
      </div>

      {showCustomRange && (
        <div className="mb-4 rounded-xl border border-[#E2E5EC] bg-white p-3 shadow-sm">
          <div className="flex flex-wrap items-end gap-2">
            <label className="min-w-[145px] flex-1">
              <span className="mb-1 block text-[10px] font-semibold text-[#64748B]">
                Start date
              </span>
              <input
                type="date"
                value={customStart}
                max={customEnd}
                onChange={(event) => onCustomStartChange(event.target.value)}
                className="w-full rounded-lg border border-[#E2E5EC] px-2.5 py-2 text-xs text-[#475569] outline-none focus:border-indigo-400"
              />
            </label>

            <label className="min-w-[145px] flex-1">
              <span className="mb-1 block text-[10px] font-semibold text-[#64748B]">
                End date
              </span>
              <input
                type="date"
                value={customEnd}
                min={customStart}
                onChange={(event) => onCustomEndChange(event.target.value)}
                className="w-full rounded-lg border border-[#E2E5EC] px-2.5 py-2 text-xs text-[#475569] outline-none focus:border-indigo-400"
              />
            </label>

            <button
              type="button"
              onClick={handleApplyCustom}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700">
              Apply
            </button>
          </div>

          {rangeError && (
            <p className="mt-2 text-[11px] font-medium text-red-600">
              <i className="fa-solid fa-circle-exclamation mr-1"></i>
              {rangeError}
            </p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <article className="h-full rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-[#111827]">
                Sentiment Distribution
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                Based on {numberFormatter.format(data.total)} feedback responses
              </p>
            </div>

            <span className="rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[10px] font-semibold text-[#64748B]">
              {data.label}
            </span>
          </div>

          <div id="sentimentDonutOverview">
            <ReportDonutChart slices={data.sentiment} total={data.total} />
          </div>

          <div className="mt-2 space-y-2">
            {data.sentiment.map((slice) => (
              <div
                key={slice.label}
                className="flex items-center justify-between rounded-xl bg-[#F8FAFC] px-3 py-2.5">
                <span className="flex items-center text-xs font-medium text-[#475569]">
                  <span
                    className="mr-2 h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: slice.color }}></span>
                  {slice.label}
                </span>

                <span className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#111827]">
                    {slice.percent.toFixed(1)}%
                  </span>
                  <span className="min-w-10 text-right text-[10px] text-[#94A3B8]">
                    {numberFormatter.format(slice.count)}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </article>

        <article className="h-full rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-[#111827]">
                Feedback Volume
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                Total feedback received in the selected period
              </p>
            </div>

            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
              <i className="fa-solid fa-arrow-trend-up mr-1"></i>
              {data.change}
            </span>
          </div>

          <div className="mb-3 flex items-end gap-2">
            <p className="text-3xl font-bold tracking-tight text-[#111827]">
              {numberFormatter.format(data.total)}
            </p>
            <span className="mb-1 text-[11px] text-[#94A3B8]">
              vs previous period
            </span>
          </div>

          <ReportLineChart
            id="feedbackVolumeLineChart"
            labels={data.volume.labels}
            series={[
              {
                name: "Feedback",
                color: "#4F46E5",
                values: data.volume.values,
              },
            ]}
            area
            heightClass="h-[250px]"
            ariaLabel={`Feedback volume: ${numberFormatter.format(
              data.total,
            )} responses for ${data.label}`}
          />
        </article>
      </div>
    </section>
  );
}
