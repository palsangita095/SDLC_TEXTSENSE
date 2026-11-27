"use client";

import Link from "next/link";
import type {
  AnalyticsActivityRow,
  AnalyticsSentiment,
} from "@/type/type/analyticsOverview.type";

interface RecentAnalyticsActivityProps {
  rows: AnalyticsActivityRow[];
  totalCount: number;
  onView: (row: AnalyticsActivityRow) => void;
}

const sentimentStyles: Record<
  AnalyticsSentiment,
  { badge: string; dot: string; bar: string }
> = {
  Positive: {
    badge: "bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
    bar: "bg-emerald-500",
  },
  Neutral: {
    badge: "bg-amber-50 text-amber-700",
    dot: "bg-amber-400",
    bar: "bg-amber-400",
  },
  Negative: {
    badge: "bg-rose-50 text-rose-700",
    dot: "bg-rose-500",
    bar: "bg-rose-500",
  },
};

export default function RecentAnalyticsActivity({
  rows,
  totalCount,
  onView,
}: RecentAnalyticsActivityProps) {
  return (
    <section className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#11162F]">Recent Analytics Activity</h3>
          <p className="mt-1 text-sm text-slate-500">
            Latest feedback analyses and their sentiment results.
          </p>
        </div>

        <Link
          href="/admin/feedback"
          className="inline-flex w-fit items-center text-xs font-semibold text-[#493BD0] transition hover:text-[#372BB5]">
          View All
          <i className="fa-solid fa-arrow-right ml-1.5"></i>
        </Link>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100 text-[10px] uppercase tracking-[.14em] text-slate-400">
              <th className="pb-3 pl-1 font-bold">Feedback ID</th>
              <th className="pb-3 font-bold">Feedback Topic</th>
              <th className="pb-3 font-bold">Sentiment</th>
              <th className="pb-3 font-bold">Confidence</th>
              <th className="pb-3 font-bold">Submitted</th>
              <th className="pb-3 pr-1 text-right font-bold">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="py-10 text-center text-sm text-slate-500">
                  No analytics activity matches this filter.
                </td>
              </tr>
            )}

            {rows.map((row) => {
              const styles = sentimentStyles[row.sentiment];

              return (
                <tr key={row.id} className="transition hover:bg-slate-50/70">
                  <td className="whitespace-nowrap py-4 pl-1 pr-4">
                    <span className="text-xs font-bold text-[#493BD0]">{row.id}</span>
                  </td>

                  <td className="py-4 pr-4">
                    <span className="text-sm font-semibold text-[#11162F]">{row.topic}</span>
                    <p className="mt-0.5 text-[11px] text-slate-400">{row.category}</p>
                  </td>

                  <td className="py-4 pr-4">
                    <span
                      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold ${styles.badge}`}>
                      <span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${styles.dot}`}></span>
                      {row.sentiment}
                    </span>
                  </td>

                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${styles.bar}`}
                          style={{ width: `${row.confidence}%` }}
                          aria-hidden="true"
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-600">
                        {row.confidence > 0 ? `${row.confidence}%` : "—"}
                      </span>
                    </div>
                  </td>

                  <td className="whitespace-nowrap py-4 pr-4 text-xs text-slate-500">
                    {row.date}
                  </td>

                  <td className="py-4 pr-1 text-right">
                    <button
                      type="button"
                      onClick={() => onView(row)}
                      className="inline-flex cursor-pointer items-center rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-600 transition hover:border-[#493BD0] hover:bg-[#EEF0FF] hover:text-[#493BD0]">
                      <i className="fa-regular fa-eye mr-1.5"></i>
                      View Details
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-col justify-between gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
        <p className="text-[11px] text-slate-400">
          Showing {rows.length} of {totalCount} records
        </p>
        <p className="text-[11px] text-slate-400">Live backend data</p>
      </div>
    </section>
  );
}
