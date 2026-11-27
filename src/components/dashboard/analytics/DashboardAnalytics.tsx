"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  analyticsActivityRows,
  analyticsCategoryOptions,
  analyticsDateOptions,
  getAnalyticsCategoryLabel,
  getAnalyticsRangeLabel,
  getAnalyticsSummary,
  getScaledKeywords,
} from "@/data/admin/analyticsOverview";
import { downloadCsv } from "@/lib/exportCsv";
import type {
  AnalyticsActivityRow,
  AnalyticsCategoryFilter,
  AnalyticsDateRange,
  FeedbackVolumePeriod,
  SentimentTrendPeriod,
} from "@/type/type/analyticsOverview.type";
import { useDashboard } from "../dashboard-context";
import AnalyticsDetailModal from "./AnalyticsDetailModal";
import AnalyticsSummaryCards from "./AnalyticsSummaryCards";
import EmergingTopicsCard from "./EmergingTopicsCard";
import FeedbackVolumeCard from "./FeedbackVolumeCard";
import InsightsSection from "./InsightsSection";
import RecentActivityTable from "./RecentActivityTable";
import SentimentAnalysisCard from "./SentimentAnalysisCard";
import SentimentBreakdownSection from "./SentimentBreakdownSection";
import TopKeywordsCard from "./TopKeywordsCard";

export default function DashboardAnalytics() {
  const { query } = useDashboard();
  const [range, setRange] = useState<AnalyticsDateRange>("30");
  const [category, setCategory] = useState<AnalyticsCategoryFilter>("all");
  const [trendPeriod, setTrendPeriod] = useState<SentimentTrendPeriod>("month");
  const [volumePeriod, setVolumePeriod] = useState<FeedbackVolumePeriod>("weekly");
  const [selectedActivity, setSelectedActivity] = useState<AnalyticsActivityRow | null>(null);
  const [customOpen, setCustomOpen] = useState(false);
  const [customStart, setCustomStart] = useState("2025-06-01");
  const [customEnd, setCustomEnd] = useState("2025-06-30");

  const summary = getAnalyticsSummary(range);
  const rangeLabel = getAnalyticsRangeLabel(range, customStart, customEnd);
  const categoryLabel = getAnalyticsCategoryLabel(category);
  const searchTerm = query.trim().toLowerCase();

  const filteredActivity = analyticsActivityRows
    .filter((row) => category === "all" || row.category === category)
    .filter((row) => {
      if (!searchTerm) return true;

      return [row.id, row.topic, row.category, row.sentiment, row.date]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm);
    });

  const handleRangeSelect = (value: AnalyticsDateRange) => {
    if (value === "custom") {
      setCustomOpen(true);
      return;
    }

    setRange(value);
    setCustomOpen(false);
  };

  const handleApplyCustomRange = () => {
    if (!customStart || !customEnd) {
      toast.error("Select both a start and end date.");
      return;
    }

    if (customStart > customEnd) {
      toast.error("The start date must be before the end date.");
      return;
    }

    setRange("custom");
    setCustomOpen(false);
    toast.success("Custom date range applied.");
  };

  const handleExportReport = () => {
    const keywords = getScaledKeywords(summary.total);

    downloadCsv(`textsense-analytics-${range}.csv`, [
      ["TEXTSENSE Feedback Analytics"],
      ["Date Range", rangeLabel],
      ["Category", categoryLabel],
      ["Generated At", new Date().toLocaleString("en-US")],
      [],
      ["Metric", "Value"],
      ["Total Feedback Analyzed", summary.total],
      ["Positive Sentiment", `${summary.positive} (${summary.positivePercent}%)`],
      ["Neutral Sentiment", `${summary.neutral} (${summary.neutralPercent}%)`],
      ["Negative Sentiment", `${summary.negative} (${summary.negativePercent}%)`],
      ["Average AI Confidence", `${summary.confidence}%`],
      [],
      ["Top Keywords", "Mentions", "Share"],
      ...keywords.map((keyword) => [keyword.label, keyword.value, `${keyword.percent}%`]),
      [],
      ["Analysis ID", "Feedback Topic", "Category", "Sentiment", "Confidence", "Date"],
      ...filteredActivity.map((row) => [
        row.id,
        row.topic,
        row.category,
        row.sentiment,
        `${row.confidence}%`,
        row.date,
      ]),
    ]);

    toast.success("Analytics report exported.");
  };

  return (
    <section className="min-w-0 overflow-x-hidden bg-[#F7F8FC] py-7 sm:py-9 lg:py-10">
      <div className="container mx-auto w-full px-4 sm:px-5 lg:px-8">
        <div className="mb-7 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#11162F] sm:text-3xl">
              Feedback Analytics
            </h1>
            <p className="mt-1.5 max-w-lg text-sm text-slate-500">
              Monitor sentiment, track trends, and uncover actionable insights from every
              customer conversation.
            </p>
          </div>

          <div className="flex w-full min-w-0 flex-col gap-3 xl:w-auto">
            <div className="relative w-full min-w-0">
              <div className="flex w-full min-w-0 items-center gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
                {analyticsDateOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleRangeSelect(option.value)}
                    className={`whitespace-nowrap rounded-lg px-3 py-2.5 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                      range === option.value || (option.value === "custom" && customOpen)
                        ? "bg-[#493BD0] text-white shadow-sm"
                        : "text-slate-500 hover:text-[#493BD0]"
                    }`}>
                    {option.label}
                  </button>
                ))}
              </div>

              {customOpen && (
                <div className="absolute right-0 top-full z-30 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-100 bg-white p-4 shadow-xl">
                  <p className="text-xs font-bold text-[#11162F]">Custom date range</p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Choose the period you want to analyze.
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">
                      Start
                      <input
                        type="date"
                        value={customStart}
                        onChange={(event) => setCustomStart(event.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-600 outline-none focus:border-[#493BD0]"
                      />
                    </label>

                    <label className="text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">
                      End
                      <input
                        type="date"
                        value={customEnd}
                        onChange={(event) => setCustomEnd(event.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-600 outline-none focus:border-[#493BD0]"
                      />
                    </label>
                  </div>

                  <div className="mt-3 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setCustomOpen(false)}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-500 transition hover:bg-slate-50">
                      Cancel
                    </button>

                    <button
                      type="button"
                      onClick={handleApplyCustomRange}
                      className="rounded-lg bg-[#493BD0] px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-[#392DB5]">
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-row sm:items-center">
              <label className="relative min-w-0 flex-1 sm:flex-none">
                <span className="sr-only">Category</span>
                <select
                  value={category}
                  onChange={(event) =>
                    setCategory(event.target.value as AnalyticsCategoryFilter)
                  }
                  className="h-11 w-full min-w-0 appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-4 pr-9 text-xs font-semibold text-slate-600 outline-none transition focus:border-[#493BD0] sm:min-w-[155px] sm:text-sm">
                  {analyticsCategoryOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <i className="fa-solid fa-chevron-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400"></i>
              </label>

              <button
                type="button"
                onClick={handleExportReport}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#493BD0] px-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#392DB5] active:translate-y-px sm:flex-none sm:px-5">
                <i className="fa-regular fa-circle-question" aria-hidden="true"></i>
                <i className="fa-solid fa-download" aria-hidden="true"></i>
                Export Report
              </button>
            </div>
          </div>
        </div>

        <AnalyticsSummaryCards summary={summary} />

        <SentimentAnalysisCard
          summary={summary}
          period={trendPeriod}
          onPeriodChange={setTrendPeriod}
        />

        <FeedbackVolumeCard
          period={volumePeriod}
          onPeriodChange={setVolumePeriod}
          total={summary.total}
          trend={summary.totalTrend}
        />

        <div className="mt-7 grid grid-cols-1 gap-5 xl:grid-cols-2">
          <TopKeywordsCard summary={summary} />
          <EmergingTopicsCard />
        </div>
      </div>

      <div className="container mx-auto mt-7 w-full px-4 sm:px-5 lg:px-8">
        <InsightsSection />
      </div>

      <div className="container mx-auto mt-7 w-full px-4 sm:px-5 lg:px-8">
        <SentimentBreakdownSection total={summary.total} />
        <RecentActivityTable rows={filteredActivity} onView={setSelectedActivity} />
      </div>

      {selectedActivity && (
        <AnalyticsDetailModal
          row={selectedActivity}
          onClose={() => setSelectedActivity(null)}
        />
      )}
    </section>
  );
}
