"use client";

import { useEffect, useRef, useState } from "react";

interface ChartStatesSectionProps {
  onApplyCustomRange: (start: string, end: string) => void;
}

const cardClasses =
  "rounded-2xl border border-[#E2E5EC] bg-white p-4 shadow-sm";

export default function ChartStatesSection({
  onApplyCustomRange,
}: ChartStatesSectionProps) {
  const [startDate, setStartDate] = useState("2026-10-01");
  const [endDate, setEndDate] = useState("2026-11-22");
  const [rangeError, setRangeError] = useState("");
  const [retrying, setRetrying] = useState(false);
  const [recovered, setRecovered] = useState(false);
  const retryTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (retryTimer.current) {
        window.clearTimeout(retryTimer.current);
      }
    };
  }, []);

  const handleRetry = () => {
    setRetrying(true);
    setRecovered(false);

    retryTimer.current = window.setTimeout(() => {
      setRetrying(false);
      setRecovered(true);
    }, 1200);
  };

  const handleApplyRange = () => {
    if (!startDate || !endDate) {
      setRangeError("Choose both a start and end date.");
      return;
    }

    if (new Date(startDate) > new Date(endDate)) {
      setRangeError("The start date must be before the end date.");
      return;
    }

    setRangeError("");
    onApplyCustomRange(startDate, endDate);
  };

  return (
    <section className="mb-6">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-[#111827]">Chart States</h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Loading, empty, error, and custom range states for chart data.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className={cardClasses}>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#111827]">Loading</h3>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-semibold text-slate-500">
              Loading
            </span>
          </div>

          <div className="flex h-[155px] flex-col justify-end rounded-xl bg-[#F8FAFC] p-3">
            <div className="mb-3 flex items-center justify-center">
              <i className="fa-solid fa-spinner fa-spin text-lg text-indigo-500"></i>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-3/4 animate-pulse rounded-full bg-slate-200"></div>
              <div className="h-2 w-1/2 animate-pulse rounded-full bg-slate-200"></div>
              <div className="h-2 w-5/6 animate-pulse rounded-full bg-slate-200"></div>
            </div>
          </div>

          <p className="mt-3 text-[10px] text-[#94A3B8]">Loading chart data...</p>
        </article>

        <article className={cardClasses}>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#111827]">Empty</h3>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-semibold text-slate-500">
              No data
            </span>
          </div>

          <div className="flex h-[155px] flex-col items-center justify-center rounded-xl border border-dashed border-[#E2E5EC] bg-[#F8FAFC] px-3 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#94A3B8] shadow-sm">
              <i className="fa-solid fa-chart-simple"></i>
            </span>
            <p className="mt-2 text-xs font-semibold text-[#475569]">
              No chart data
            </p>
            <p className="mt-1 text-[10px] leading-4 text-[#94A3B8]">
              Try adjusting the filters or date range.
            </p>
          </div>

          <p className="mt-3 text-[10px] text-[#94A3B8]">
            Displayed when no feedback matches.
          </p>
        </article>

        <article className={cardClasses}>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#111827]">Error</h3>
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[9px] font-semibold text-red-600">
              Failed
            </span>
          </div>

          <div className="flex h-[155px] flex-col items-center justify-center rounded-xl border border-red-100 bg-red-50/60 px-3 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-red-500 shadow-sm">
              <i className="fa-solid fa-triangle-exclamation"></i>
            </span>
            <p className="mt-2 text-xs font-semibold text-[#7F1D1D]">
              {recovered ? "Chart data refreshed" : "Unable to load chart"}
            </p>
            <p className="mt-1 text-[10px] leading-4 text-red-500">
              {recovered
                ? "The latest chart data is now available."
                : "Something went wrong while loading."}
            </p>

            <button
              type="button"
              onClick={handleRetry}
              disabled={retrying}
              className="mt-2 inline-flex items-center rounded-lg bg-red-600 px-3 py-1.5 text-[10px] font-semibold text-white transition hover:bg-red-700 disabled:cursor-wait disabled:opacity-70">
              <i
                className={`mr-1.5 ${
                  retrying
                    ? "fa-solid fa-spinner fa-spin"
                    : "fa-solid fa-rotate-right"
                }`}></i>
              {retrying ? "Retrying..." : "Retry"}
            </button>
          </div>

          <p className="mt-3 text-[10px] text-[#94A3B8]">
            Includes a retry action for transient errors.
          </p>
        </article>

        <article className={cardClasses}>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#111827]">Custom Range</h3>
            <i className="fa-regular fa-calendar text-xs text-indigo-500"></i>
          </div>

          <div className="space-y-2 rounded-xl bg-[#F8FAFC] p-3">
            <label className="block">
              <span className="mb-1 block text-[9px] font-semibold uppercase tracking-wide text-[#94A3B8]">
                Start date
              </span>
              <input
                id="chartStartDate"
                type="date"
                value={startDate}
                max={endDate}
                onChange={(event) => setStartDate(event.target.value)}
                className="w-full rounded-lg border border-[#E2E5EC] bg-white px-2 py-1.5 text-[10px] text-[#475569] outline-none focus:border-indigo-400"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-[9px] font-semibold uppercase tracking-wide text-[#94A3B8]">
                End date
              </span>
              <input
                id="chartEndDate"
                type="date"
                value={endDate}
                min={startDate}
                onChange={(event) => setEndDate(event.target.value)}
                className="w-full rounded-lg border border-[#E2E5EC] bg-white px-2 py-1.5 text-[10px] text-[#475569] outline-none focus:border-indigo-400"
              />
            </label>

            <button
              id="applyChartRange"
              type="button"
              onClick={handleApplyRange}
              className="w-full rounded-lg bg-indigo-600 px-3 py-1.5 text-[10px] font-semibold text-white transition hover:bg-indigo-700">
              Apply Range
            </button>

            {rangeError && (
              <p className="text-[9px] font-medium text-red-600">
                {rangeError}
              </p>
            )}
          </div>

          <p className="mt-3 text-[10px] text-[#94A3B8]">
            Applies a custom date range to the charts.
          </p>
        </article>
      </div>
    </section>
  );
}
