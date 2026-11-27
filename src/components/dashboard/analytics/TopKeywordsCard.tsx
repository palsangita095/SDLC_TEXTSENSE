import {
  analyticsNumberFormatter,
  getScaledKeywords,
} from "@/data/admin/analyticsOverview";
import type { AnalyticsSummary } from "@/type/type/analyticsOverview.type";

interface TopKeywordsCardProps {
  summary: AnalyticsSummary;
}

export default function TopKeywordsCard({ summary }: TopKeywordsCardProps) {
  const keywords = getScaledKeywords(summary.total);

  return (
    <section className="h-full rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#11162F] sm:text-2xl">Top Keywords</h2>
          <p className="mt-1 text-sm text-slate-500">
            Most mentioned themes in customer feedback
          </p>
        </div>

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF0FF] text-[#493BD0]">
          <i className="fa-solid fa-hashtag" aria-hidden="true"></i>
        </span>
      </div>

      <div className="mt-6 space-y-5">
        {keywords.map((keyword, index) => (
          <div key={keyword.label}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400">{index + 1}</span>
                <span className="text-sm font-semibold text-[#11162F]">{keyword.label}</span>
              </div>

              <span className="text-xs font-semibold text-slate-600">
                <strong className="text-[#11162F]">
                  {analyticsNumberFormatter.format(keyword.value)}
                </strong>{" "}
                mentions
              </span>
            </div>

            <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${keyword.barClass}`}
                style={{ width: `${keyword.percent}%` }}
                role="progressbar"
                aria-label={`${keyword.label} keyword volume`}
                aria-valuenow={keyword.percent}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
