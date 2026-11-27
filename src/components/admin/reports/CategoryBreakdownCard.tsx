"use client";

import { getCategorySegments, numberFormatter } from "@/services/helpers/admin.helper";
import type { ReportSnapshot } from "@/type/type/report.type";

interface CategoryBreakdownCardProps {
  snapshot: ReportSnapshot;
}

export default function CategoryBreakdownCard({
  snapshot,
}: CategoryBreakdownCardProps) {
  const segments = getCategorySegments(snapshot.analytics, 6);
  const topCategory = segments[0];
  const total = snapshot.analytics.category_distribution.reduce(
    (sum, item) => sum + item.count,
    0,
  );

  return (
    <article className="mb-5 h-full w-full px-3 xl:w-1/2">
      <div className="h-full rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm sm:p-8">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-[#111827] sm:text-2xl">
              Category Breakdown
            </h3>
            <p className="mt-1 text-sm text-[#64748B] sm:text-base">
              Feedback distribution across categories
            </p>
          </div>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-semibold text-slate-500">
            {numberFormatter.format(total)} entries
          </span>
        </div>

        {segments.length === 0 ? (
          <div className="flex h-[280px] flex-col items-center justify-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 text-xl text-slate-400">
              <i className="fa-solid fa-layer-group"></i>
            </span>
            <p className="mt-3 text-sm font-semibold text-slate-700">
              No category data
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Category insights will appear when feedback is available.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-5 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                Highest volume
              </p>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-slate-800">
                  {topCategory?.name ?? "—"}
                </p>
                <p className="text-xs font-semibold text-indigo-600">
                  {topCategory?.percentage ?? 0}% of feedback
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {segments.map((segment) => (
                <div key={segment.name}>
                  <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                    <span className="flex min-w-0 items-center font-medium text-slate-600">
                      <span
                        className={`mr-2 h-2.5 w-2.5 shrink-0 rounded-full ${segment.colorClass}`}></span>
                      <span className="truncate">{segment.name}</span>
                    </span>

                    <span className="shrink-0 text-slate-400">
                      {numberFormatter.format(segment.count)} ·{" "}
                      <b className="font-semibold text-slate-600">
                        {segment.percentage}%
                      </b>
                    </span>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${segment.colorClass} transition-all duration-500`}
                      style={{ width: `${segment.width}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </article>
  );
}
