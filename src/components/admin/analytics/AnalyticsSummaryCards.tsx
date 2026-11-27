"use client";

import Sparkline from "./Sparkline";
import type { AnalyticsSummary } from "@/type/type/analyticsOverview.type";

const numberFormatter = new Intl.NumberFormat("en-US");

interface AnalyticsSummaryCardsProps {
  summary: AnalyticsSummary;
}

export default function AnalyticsSummaryCards({ summary }: AnalyticsSummaryCardsProps) {
  const cards = [
    {
      id: "total",
      label: "Total Feedback",
      value: numberFormatter.format(summary.total),
      trend: summary.totalTrend,
      trendDirection: "up" as const,
      trendClasses: "bg-[#EEF0FF] text-[#493BD0]",
      icon: "fa-solid fa-layer-group",
      iconClasses: "bg-[#EEF0FF] text-[#493BD0]",
      sparkColor: "#493BD0",
      sparkValues: summary.sparklines.total,
    },
    {
      id: "positive",
      label: "Positive Feedback",
      value: `${numberFormatter.format(summary.positive)} (${summary.positivePercent}%)`,
      trend: summary.positiveTrend,
      trendDirection: "up" as const,
      trendClasses: "bg-emerald-50 text-emerald-600",
      icon: "fa-regular fa-face-smile",
      iconClasses: "bg-emerald-50 text-emerald-600",
      sparkColor: "#16A34A",
      sparkValues: summary.sparklines.positive,
    },
    {
      id: "neutral",
      label: "Neutral Feedback",
      value: `${numberFormatter.format(summary.neutral)} (${summary.neutralPercent}%)`,
      trend: summary.neutralTrend,
      trendDirection: "up" as const,
      trendClasses: "bg-amber-50 text-amber-600",
      icon: "fa-regular fa-face-meh",
      iconClasses: "bg-amber-50 text-amber-600",
      sparkColor: "#F59E0B",
      sparkValues: summary.sparklines.neutral,
    },
    {
      id: "negative",
      label: "Negative Feedback",
      value: `${numberFormatter.format(summary.negative)} (${summary.negativePercent}%)`,
      trend: summary.negativeTrend,
      trendDirection: "down" as const,
      trendClasses: "bg-rose-50 text-rose-600",
      icon: "fa-regular fa-face-frown",
      iconClasses: "bg-rose-50 text-rose-500",
      sparkColor: "#F43F5E",
      sparkValues: summary.sparklines.negative,
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <article
          key={card.id}
          className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg">
          <div className="flex items-start justify-between gap-3">
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-2xl text-lg ${card.iconClasses}`}>
              <i className={card.icon}></i>
            </span>

            <span
              className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold ${card.trendClasses}`}>
              <i
                className={`fa-solid ${
                  card.trendDirection === "down" ? "fa-arrow-trend-down" : "fa-arrow-trend-up"
                } mr-1`}></i>
              {card.trend}
            </span>
          </div>

          <p className="mt-5 text-2xl font-extrabold tracking-tight text-[#11162F] sm:text-[26px]">
            {card.value}
          </p>
          <p className="mt-1 text-sm font-medium text-slate-500">{card.label}</p>

          <Sparkline id={card.id} values={card.sparkValues} color={card.sparkColor} />
        </article>
      ))}
    </section>
  );
}
