"use client";

import { useMemo, type CSSProperties } from "react";
import { useDashboard } from "./dashboard-context";

export default function StatsCards() {
  const { summary, myFeedbacks, isLoadingFeedbacks } = useDashboard();

  const stats = useMemo(() => {
    const total = summary.total_feedback;
    const positiveRate =
      summary.total_analyzed > 0
        ? Math.round((summary.positive / summary.total_analyzed) * 100)
        : 0;
    const pending = summary.pending_feedback;
    const reviewed = summary.reviewed_feedback;

    const keywordCounts = new Map<string, number>();
    myFeedbacks.forEach((fb) => {
      fb.keywords.forEach((kw) => {
        const key = kw.trim();
        if (key) {
          keywordCounts.set(key, (keywordCounts.get(key) ?? 0) + 1);
        }
      });
    });
    const topCategory =
      Array.from(keywordCounts.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] ||
      myFeedbacks[0]?.categoryName ||
      "—";

    return [
      {
        id: "total-signals",
        label: "Total Feedback Submitted",
        value: isLoadingFeedbacks && total === 0 ? "—" : String(total),
        description: "All feedback submitted by your account",
        icon: "fa-regular fa-comment-dots",
        iconClasses: "bg-indigo-50 text-indigo-600",
        trend: `${summary.total_analyzed} analyzed`,
        trendIcon: "fa-solid fa-wand-magic-sparkles",
        trendClasses:
          "inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-600",
      },
      {
        id: "sentiment-score",
        label: "Positive Sentiment",
        value: isLoadingFeedbacks && total === 0 ? "—" : `${positiveRate}%`,
        description: `${summary.positive} positive · ${summary.neutral} neutral · ${summary.negative} negative`,
        icon: "fa-regular fa-face-smile",
        iconClasses: "bg-emerald-50 text-emerald-600",
        trend: summary.total_analyzed > 0 ? "Analyzed" : "Pending",
        trendIcon: "fa-solid fa-chart-line",
        trendClasses:
          "inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700",
      },
      {
        id: "actionable-items",
        label: "Pending Reviews",
        value: isLoadingFeedbacks && total === 0 ? "—" : String(pending),
        description: `${reviewed} reviewed feedback items`,
        icon: "fa-regular fa-clock",
        iconClasses: "bg-amber-50 text-amber-600",
        trend: pending > 0 ? "In queue" : "All clear",
        trendIcon: "fa-solid fa-circle-info",
        trendClasses:
          pending > 0
            ? "inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700"
            : "inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700",
      },
      {
        id: "top-topic",
        label: "Top Topic / Category",
        value: isLoadingFeedbacks && total === 0 ? "—" : topCategory,
        description: "Most prominent theme in your feedback",
        icon: "fa-solid fa-hashtag",
        iconClasses: "bg-violet-50 text-violet-600",
        trend: `${reviewed} resolved`,
        trendIcon: "fa-solid fa-check",
        trendClasses:
          "inline-flex items-center rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700",
      },
    ];
  }, [summary, myFeedbacks, isLoadingFeedbacks]);

  return (
    <div className="mb-8 flex flex-wrap -mx-2">
      {stats.map((card, index) => (
        <div
          key={card.id}
          className="mb-4 w-full px-2 sm:w-1/2 xl:w-1/4">
          <div
            className="chart-enter h-full rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            style={{ "--i": index } as CSSProperties}>
            <div className="mb-5 flex items-center justify-between">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.iconClasses}`}>
                <i className={card.icon} aria-hidden="true"></i>
              </span>

              <span className={card.trendClasses}>
                {card.trendIcon && (
                  <i className={`${card.trendIcon} mr-1`} aria-hidden="true"></i>
                )}
                {card.trend}
              </span>
            </div>

            <p className="text-xs font-medium text-slate-500">{card.label}</p>

            <h3 className="truncate pt-2 text-2xl font-extrabold text-slate-900">
              {card.value}
            </h3>

            <p className="pt-2 text-[11px] text-slate-400">{card.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
