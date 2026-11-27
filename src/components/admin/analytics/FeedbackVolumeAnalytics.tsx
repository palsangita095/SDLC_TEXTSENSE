"use client";

import type {
  FeedbackVolumePeriod,
  FeedbackVolumePoint,
} from "@/type/type/analyticsOverview.type";

const numberFormatter = new Intl.NumberFormat("en-US");

interface FeedbackVolumeAnalyticsProps {
  period: FeedbackVolumePeriod;
  onPeriodChange: (period: FeedbackVolumePeriod) => void;
  data: FeedbackVolumePoint[];
  total: number;
  trend: string;
}

const periodOptions: { value: FeedbackVolumePeriod; label: string }[] = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
];

const chartWidth = 1000;
const chartHeight = 260;
const padding = { top: 18, right: 16, bottom: 38, left: 56 };
const plotWidth = chartWidth - padding.left - padding.right;
const plotHeight = chartHeight - padding.top - padding.bottom;

function formatAxisValue(value: number): string {
  if (value === 0) return "0";
  if (value >= 1000) {
    const thousands = value / 1000;
    return `${Number.isInteger(thousands) ? thousands : thousands.toFixed(1)}k`;
  }
  return String(Math.round(value));
}

export default function FeedbackVolumeAnalytics({
  period,
  onPeriodChange,
  data,
  total,
  trend,
}: FeedbackVolumeAnalyticsProps) {
  const peak = Math.max(
    4,
    ...data.flatMap((point) => [point.current, point.previous]),
  );
  const step = Math.ceil(peak / 5);
  const maximum = Math.max(step * 5, 5);
  const tickValues = Array.from({ length: 6 }, (_, index) => (maximum / 5) * index);
  const groupWidth = plotWidth / Math.max(1, data.length);
  const barWidth = Math.min(20, groupWidth * 0.3);
  const barGap = 4;

  const yForValue = (value: number) =>
    padding.top + plotHeight - (value / maximum) * plotHeight;

  return (
    <section className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#11162F]">Feedback Volume Analytics</h3>
          <p className="mt-1 text-sm text-slate-500">
            Submission volume over time compared against prior period buckets.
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

      <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-3">
        <div>
          <p className="text-2xl font-extrabold tracking-tight text-[#11162F]">
            {numberFormatter.format(total)}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">Total feedback</p>
        </div>

        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-600">
          <i className="fa-solid fa-chart-simple mr-1"></i>
          {trend}
        </span>

        <div className="ml-auto flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="flex items-center text-[11px] font-medium text-slate-500">
            <span className="mr-1.5 h-2 w-2 rounded-full bg-[#493BD0]"></span>
            Current Period
          </span>
          <span className="flex items-center text-[11px] font-medium text-slate-500">
            <span className="mr-1.5 h-2 w-2 rounded-full bg-[#C7D2FE]"></span>
            Previous Period
          </span>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="mt-5 flex h-48 items-center justify-center rounded-2xl bg-slate-50 text-sm text-slate-500">
          No feedback volume data available yet.
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="h-auto w-full min-w-[720px]"
            role="img"
            aria-label="Feedback volume comparison chart">
            {tickValues.map((tick) => {
              const y = yForValue(tick);

              return (
                <g key={tick}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={chartWidth - padding.right}
                    y2={y}
                    stroke="#EDF0F5"
                  />
                  <text
                    x={padding.left - 10}
                    y={y + 3.5}
                    textAnchor="end"
                    fill="#94A3B8"
                    fontSize="10">
                    {formatAxisValue(tick)}
                  </text>
                </g>
              );
            })}

            {data.map((point, index) => {
              const groupX = padding.left + index * groupWidth;
              const centerX = groupX + groupWidth / 2;
              const currentHeight = (point.current / maximum) * plotHeight;
              const previousHeight = (point.previous / maximum) * plotHeight;
              const currentY = padding.top + plotHeight - currentHeight;
              const previousY = padding.top + plotHeight - previousHeight;

              return (
                <g key={`${point.label}-${index}`}>
                  <rect
                    x={centerX - barGap / 2 - barWidth}
                    y={currentY}
                    width={barWidth}
                    height={currentHeight}
                    rx={Math.min(4, currentHeight / 2)}
                    fill="#493BD0"
                    className="transition-opacity hover:opacity-80">
                    <title>{`${point.label}: ${numberFormatter.format(point.current)} feedback`}</title>
                  </rect>

                  <rect
                    x={centerX + barGap / 2}
                    y={previousY}
                    width={barWidth}
                    height={previousHeight}
                    rx={Math.min(4, previousHeight / 2)}
                    fill="#C7D2FE"
                    className="transition-opacity hover:opacity-80">
                    <title>{`${point.label} (prev): ${numberFormatter.format(point.previous)} feedback`}</title>
                  </rect>

                  <text
                    x={centerX}
                    y={chartHeight - 12}
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="10">
                    {point.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </section>
  );
}
