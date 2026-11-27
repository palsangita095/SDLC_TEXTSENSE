import Link from "next/link";
import type {
  AnalyticsActivityRow,
  AnalyticsSentiment,
} from "@/type/type/analyticsOverview.type";

interface RecentActivityTableProps {
  rows: AnalyticsActivityRow[];
  onView: (row: AnalyticsActivityRow) => void;
}

const sentimentStyles: Record<
  AnalyticsSentiment,
  { badge: string; dot: string }
> = {
  Positive: {
    badge: "bg-green-50 text-green-600",
    dot: "bg-green-500",
  },
  Neutral: {
    badge: "bg-amber-50 text-amber-600",
    dot: "bg-amber-400",
  },
  Negative: {
    badge: "bg-red-50 text-red-500",
    dot: "bg-red-500",
  },
};

export default function RecentActivityTable({
  rows,
  onView,
}: RecentActivityTableProps) {
  return (
    <section className="mt-7 rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-7 lg:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#11162F] sm:text-2xl">
            Recent Analytics Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Latest feedback analyses processed by the AI engine
          </p>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex w-fit items-center text-xs font-semibold text-[#493BD0] transition hover:text-[#392DB5]">
          View All
          <i className="fa-solid fa-arrow-right ml-1.5" aria-hidden="true"></i>
        </Link>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse text-left">
          <thead>
            <tr className="border-y border-slate-100 bg-slate-50/70 text-[10px] uppercase tracking-[.14em] text-slate-400">
              <th className="px-4 py-4 font-bold">Analysis ID</th>
              <th className="px-4 py-4 font-bold">Feedback Topic</th>
              <th className="px-4 py-4 font-bold">Sentiment</th>
              <th className="px-4 py-4 font-bold">Confidence</th>
              <th className="px-4 py-4 font-bold">Date</th>
              <th className="px-4 py-4 text-right font-bold">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="py-10 text-center text-sm text-slate-500">
                  No analytics activity matches this category.
                </td>
              </tr>
            )}

            {rows.map((row) => {
              const styles = sentimentStyles[row.sentiment];

              return (
                <tr key={row.id} className="transition hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-4 py-4 text-sm font-bold text-slate-700">
                    {row.id}
                  </td>

                  <td className="px-4 py-4 text-sm font-medium text-[#11162F]">
                    {row.topic}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold ${styles.badge}`}>
                      <span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${styles.dot}`}></span>
                      {row.sentiment}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-[90px] overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#5145E5]"
                          style={{ width: `${row.confidence}%` }}
                          aria-hidden="true"
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-600">
                        {row.confidence}%
                      </span>
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-500">
                    {row.date}
                  </td>

                  <td className="px-4 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onView(row)}
                      className="rounded-lg border border-indigo-200 px-4 py-2 text-xs font-bold text-[#493BD0] transition hover:bg-indigo-50 sm:text-sm">
                      View Details
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
