"use client";

import SentimentTrendChart from "./SentimentTrendChart";
import type {
  AnalyticsSummary,
  SentimentTrendPeriod,
  SentimentTrendPoint,
} from "@/type/type/analyticsOverview.type";

const numberFormatter = new Intl.NumberFormat("en-US");

interface SentimentAnalysisSectionProps {
  summary: AnalyticsSummary;
  trendData: SentimentTrendPoint[];
  period: SentimentTrendPeriod;
  onPeriodChange: (period: SentimentTrendPeriod) => void;
}

const periodOptions: { value: SentimentTrendPeriod; label: string }[] = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
];

export default function SentimentAnalysisSection({
  summary,
  trendData,
  period,
  onPeriodChange,
}: SentimentAnalysisSectionProps) {
  const hasCounts = summary.positive + summary.neutral + summary.negative > 0;
  const positiveEnd = summary.positivePercent;
  const neutralEnd = summary.positivePercent + summary.neutralPercent;

  const donutStyle = {
    background: hasCounts
      ? `conic-gradient(#16A34A 0% ${positiveEnd}%, #F59E0B ${positiveEnd}% ${neutralEnd}%, #EF4444 ${neutralEnd}% 100%)`
      : "conic-gradient(#E2E8F0 0% 100%)",
  };

  const legend = [
    {
      label: "Positive",
      count: summary.positive,
      percent: summary.positivePercent,
      dotClasses: "bg-emerald-500",
      textClasses: "text-emerald-600",
    },
    {
      label: "Neutral",
      count: summary.neutral,
      percent: summary.neutralPercent,
      dotClasses: "bg-amber-400",
      textClasses: "text-amber-600",
    },
    {
      label: "Negative",
      count: summary.negative,
      percent: summary.negativePercent,
      dotClasses: "bg-rose-500",
      textClasses: "text-rose-600",
    },
  ];

  return (
    <section className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#11162F]">Sentiment Analysis</h3>
          <p className="mt-1 text-sm text-slate-500">
            Live sentiment distribution and trends across analyzed feedback.
          </p>
        </div>

        <div className="inline-flex w-fit rounded-xl bg-slate-100 p-1">
          {periodOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onPeriodChange(option.value)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                period === option.value
                  ? "bg-white text-[#493BD0] shadow-sm"
                  : "text-slate-500 hover:text-[#493BD0]"
              }`}>
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.35fr] lg:items-center">
        <div className="flex flex-col items-center">
          <div className="relative h-56 w-56">
            <div
              className="h-full w-full rounded-full shadow-inner"
              style={donutStyle}
              role="img"
              aria-label={`Sentiment distribution: ${summary.positivePercent}% positive, ${summary.neutralPercent}% neutral, ${summary.negativePercent}% negative`}
            />

            <div className="absolute inset-[27px] flex flex-col items-center justify-center rounded-full bg-white shadow-sm">
              <span className="text-2xl font-extrabold tracking-tight text-[#11162F]">
                {numberFormatter.format(summary.analyzed)}
              </span>
              <span className="mt-1 text-[11px] font-medium text-slate-500">
                Analyzed Feedback
              </span>
            </div>
          </div>

          <div className="mt-6 w-full max-w-[280px] space-y-3">
            {legend.map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="flex items-center text-sm text-slate-600">
                  <span className={`mr-2 h-2.5 w-2.5 rounded-full ${item.dotClasses}`}></span>
                  {item.label}
                </span>

                <span className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[#11162F]">
                    {numberFormatter.format(item.count)}
                  </span>
                  <span className={`text-xs font-bold ${item.textClasses}`}>
                    {item.percent}%
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <SentimentTrendChart key={period} data={trendData} />
      </div>
    </section>
  );
}
