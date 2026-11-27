import { analyticsNumberFormatter } from "@/data/admin/analyticsOverview";
import type { FeedbackVolumePeriod } from "@/type/type/analyticsOverview.type";
import FeedbackVolumeChart from "./FeedbackVolumeChart";

interface FeedbackVolumeCardProps {
  period: FeedbackVolumePeriod;
  onPeriodChange: (period: FeedbackVolumePeriod) => void;
  total: number;
  trend: string;
}

const periodOptions: { value: FeedbackVolumePeriod; label: string }[] = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
];

export default function FeedbackVolumeCard({
  period,
  onPeriodChange,
  total,
  trend,
}: FeedbackVolumeCardProps) {
  return (
    <section className="mt-7 rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-7 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#11162F] sm:text-2xl">Feedback Volume</h2>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="text-2xl font-extrabold tracking-tight text-[#11162F]">
              {analyticsNumberFormatter.format(total)}
            </span>
            <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-[11px] font-bold text-green-600">
              <i className="fa-solid fa-arrow-trend-up mr-1" aria-hidden="true"></i>
              {trend}
            </span>
            <span className="text-xs text-slate-400">vs previous period</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-wrap items-center gap-3 text-[10px] font-medium text-slate-500">
            <span className="flex items-center">
              <span className="mr-1.5 h-2 w-2 rounded-full bg-[#493BD0]"></span>
              Current Period
            </span>
            <span className="flex items-center">
              <span className="mr-1.5 h-2 w-2 rounded-full bg-[#C7D2FE]"></span>
              Previous Period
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

      <FeedbackVolumeChart period={period} />
    </section>
  );
}
