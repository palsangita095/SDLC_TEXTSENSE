import type { CSSProperties } from "react";
import { analyticsNumberFormatter } from "@/data/admin/analyticsOverview";
import type { AnalyticsSummary } from "@/type/type/analyticsOverview.type";

interface AnalyticsSummaryCardsProps {
  summary: AnalyticsSummary;
}

const sparklinePaths = {
  total:
    "M0 42 L20 38 L40 40 L60 32 L80 35 L100 27 L120 30 L140 20 L160 24 L180 15 L200 18 L220 10",
  positive:
    "M0 38 L20 36 L40 32 L60 34 L80 28 L100 30 L120 24 L140 26 L160 20 L180 22 L200 14 L220 12",
  negative:
    "M0 18 L20 22 L40 20 L60 24 L80 22 L100 26 L120 24 L140 28 L160 26 L180 30 L200 28 L220 32",
  confidence:
    "M0 34 L20 32 L40 33 L60 28 L80 30 L100 26 L120 27 L140 22 L160 24 L180 20 L200 21 L220 18",
};

export default function AnalyticsSummaryCards({ summary }: AnalyticsSummaryCardsProps) {
  const cards = [
    {
      id: "total",
      label: "Total Feedback Analyzed",
      value: analyticsNumberFormatter.format(summary.total),
      trend: summary.totalTrend,
      trendDirection: "up" as const,
      trendClasses: "bg-green-50 text-green-600",
      icon: "fa-solid fa-layer-group",
      iconClasses: "bg-indigo-50 text-[#493BD0]",
      sparkColor: "#493BD0",
      sparkPath: sparklinePaths.total,
    },
    {
      id: "positive",
      label: "Positive Sentiment",
      value: `${summary.positivePercent}%`,
      trend: summary.positiveTrend,
      trendDirection: "up" as const,
      trendClasses: "bg-green-50 text-green-600",
      icon: "fa-regular fa-face-smile",
      iconClasses: "bg-green-50 text-green-600",
      sparkColor: "#16A34A",
      sparkPath: sparklinePaths.positive,
    },
    {
      id: "negative",
      label: "Negative Sentiment",
      value: `${summary.negativePercent}%`,
      trend: summary.negativeTrend,
      trendDirection: "down" as const,
      trendClasses: "bg-red-50 text-red-500",
      icon: "fa-regular fa-face-frown",
      iconClasses: "bg-red-50 text-red-500",
      sparkColor: "#EF4444",
      sparkPath: sparklinePaths.negative,
    },
    {
      id: "confidence",
      label: "Average AI Confidence",
      value: `${summary.confidence}%`,
      trend: summary.confidenceTrend,
      trendDirection: "up" as const,
      trendClasses: "bg-blue-50 text-blue-600",
      icon: "fa-solid fa-microchip",
      iconClasses: "bg-blue-50 text-blue-600",
      sparkColor: "#2563EB",
      sparkPath: sparklinePaths.confidence,
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => (
        <article
          key={card.id}
          className="chart-enter rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6"
          style={{ "--i": index } as CSSProperties}>
          <div className="flex items-start justify-between gap-3">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${card.iconClasses}`}>
              <i className={card.icon} aria-hidden="true"></i>
            </span>

            <span
              className={`inline-flex items-center rounded-lg px-2.5 py-2 text-[11px] font-bold ${card.trendClasses}`}>
              <i
                className={`fa-solid ${
                  card.trendDirection === "down" ? "fa-arrow-down" : "fa-arrow-up"
                } mr-1`}
                aria-hidden="true"></i>
              {card.trend}
            </span>
          </div>

          <p className="mt-6 text-sm font-medium text-slate-500">{card.label}</p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[#11162F] sm:text-4xl">
            {card.value}
          </h2>

          <svg
            viewBox="0 0 220 56"
            className="mt-6 h-14 w-full"
            preserveAspectRatio="none"
            aria-hidden="true">
            <path
              className="chart-draw"
              pathLength={1}
              style={{ "--i": index + 1 } as CSSProperties}
              d={card.sparkPath}
              fill="none"
              stroke={card.sparkColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </article>
      ))}
    </section>
  );
}
