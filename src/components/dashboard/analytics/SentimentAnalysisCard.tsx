import type { CSSProperties } from "react";
import { analyticsNumberFormatter } from "@/data/admin/analyticsOverview";
import type {
  AnalyticsSummary,
  SentimentTrendPeriod,
} from "@/type/type/analyticsOverview.type";
import SentimentTrendChart from "./SentimentTrendChart";

interface SentimentAnalysisCardProps {
  summary: AnalyticsSummary;
  period: SentimentTrendPeriod;
  onPeriodChange: (period: SentimentTrendPeriod) => void;
}

const periodOptions: { value: SentimentTrendPeriod; label: string }[] = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
];

export default function SentimentAnalysisCard({
  summary,
  period,
  onPeriodChange,
}: SentimentAnalysisCardProps) {
  const neutralOffset = -summary.positivePercent;
  const negativeOffset = -(summary.positivePercent + summary.neutralPercent);

  const legend = [
    {
      label: "Positive",
      count: summary.positive,
      percent: summary.positivePercent,
      dotClasses: "bg-[#22C55E]",
    },
    {
      label: "Neutral",
      count: summary.neutral,
      percent: summary.neutralPercent,
      dotClasses: "bg-[#F59E0B]",
    },
    {
      label: "Negative",
      count: summary.negative,
      percent: summary.negativePercent,
      dotClasses: "bg-[#EF4444]",
    },
  ];

  return (
    <section className="mt-7 rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-7 lg:p-8">
      <div className="mb-7">
        <h2 className="text-xl font-bold text-[#11162F] sm:text-2xl">Sentiment Analysis</h2>
        <p className="mt-1 text-sm text-slate-500">
          How customers feel across all analyzed feedback
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
        <div className="min-w-0">
          <h3 className="mb-8 text-base font-bold text-[#11162F]">Sentiment Distribution</h3>

          <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-center lg:flex-col xl:flex-row">
            <div
              key={period}
              className="chart-sweep relative h-[194px] w-[194px] shrink-0">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full -rotate-90"
                aria-label={`Sentiment distribution: ${summary.positivePercent}% positive, ${summary.neutralPercent}% neutral, ${summary.negativePercent}% negative`}>
                <circle cx="50" cy="50" r="42" fill="none" stroke="#F1F5F9" strokeWidth="14" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#22C55E"
                  strokeWidth="14"
                  strokeDasharray={`${summary.positivePercent} ${100 - summary.positivePercent}`}
                  strokeLinecap="round"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="14"
                  strokeDasharray={`${summary.neutralPercent} ${100 - summary.neutralPercent}`}
                  strokeDashoffset={neutralOffset}
                  strokeLinecap="round"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth="14"
                  strokeDasharray={`${summary.negativePercent} ${100 - summary.negativePercent}`}
                  strokeDashoffset={negativeOffset}
                  strokeLinecap="round"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-[#11162F]">
                  {summary.positivePercent}%
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-400">
                  Positive
                </span>
              </div>
            </div>

            <div className="w-full space-y-4">
              {legend.map((item, index) => (
                <div
                  key={item.label}
                  className="chart-enter flex items-center justify-between gap-3"
                  style={{ "--i": index } as CSSProperties}>
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${item.dotClasses}`}></span>
                    <span className="text-sm font-medium text-slate-600">{item.label}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-sm text-slate-400">
                      {analyticsNumberFormatter.format(item.count)}
                    </span>
                    <span className="w-10 text-right text-sm font-bold text-[#11162F]">
                      {item.percent}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="min-w-0 border-t border-slate-100 pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-bold text-[#11162F]">Sentiment Trend</h3>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex flex-wrap items-center gap-3 text-[10px] font-medium text-slate-500">
                <span className="flex items-center">
                  <span className="mr-1.5 h-2 w-2 rounded-full bg-[#22C55E]"></span>
                  Positive
                </span>
                <span className="flex items-center">
                  <span className="mr-1.5 h-2 w-2 rounded-full bg-[#F59E0B]"></span>
                  Neutral
                </span>
                <span className="flex items-center">
                  <span className="mr-1.5 h-2 w-2 rounded-full bg-[#EF4444]"></span>
                  Negative
                </span>
              </div>

              <div className="inline-flex rounded-lg bg-slate-100 p-1">
                {periodOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => onPeriodChange(option.value)}
                    className={`rounded-md px-3 py-1.5 text-[11px] font-semibold transition ${
                      period === option.value
                        ? "bg-white text-[#493BD0] shadow-sm"
                        : "text-slate-500 hover:text-[#493BD0]"
                    }`}>
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <SentimentTrendChart period={period} />
        </div>
      </div>
    </section>
  );
}
