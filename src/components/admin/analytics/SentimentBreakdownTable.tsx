"use client";

import type { SentimentBreakdownRow } from "@/type/type/analyticsOverview.type";

const numberFormatter = new Intl.NumberFormat("en-US");

interface SentimentBreakdownTableProps {
  rows: SentimentBreakdownRow[];
}

export default function SentimentBreakdownTable({ rows }: SentimentBreakdownTableProps) {
  return (
    <section className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#11162F]">Category-wise Distribution</h3>
          <p className="mt-1 text-sm text-slate-500">
            Sentiment distribution and volume across feedback categories.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="flex items-center text-[11px] font-medium text-slate-500">
            <span className="mr-1.5 h-2 w-2 rounded-full bg-emerald-500"></span>
            Positive
          </span>
          <span className="flex items-center text-[11px] font-medium text-slate-500">
            <span className="mr-1.5 h-2 w-2 rounded-full bg-amber-400"></span>
            Neutral
          </span>
          <span className="flex items-center text-[11px] font-medium text-slate-500">
            <span className="mr-1.5 h-2 w-2 rounded-full bg-rose-500"></span>
            Negative
          </span>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="mt-5 rounded-2xl bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
          No category distribution data available yet.
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] uppercase tracking-[.14em] text-slate-400">
                <th className="pb-3 pl-1 font-bold">Category</th>
                <th className="pb-3 font-bold">Sentiment Breakdown</th>
                <th className="pb-3 pr-1 text-right font-bold">Volume</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row.category} className="transition hover:bg-slate-50/70">
                  <td className="py-4 pl-1 pr-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${row.iconClasses}`}>
                        <i className={row.icon}></i>
                      </span>
                      <span className="text-sm font-semibold text-[#11162F]">
                        {row.category}
                      </span>
                    </div>
                  </td>

                  <td className="py-4 pr-4">
                    <div className="flex h-2.5 w-full max-w-[360px] overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="bg-emerald-500"
                        style={{ width: `${row.positive}%` }}
                        aria-hidden="true"
                      />
                      <div
                        className="bg-amber-400"
                        style={{ width: `${row.neutral}%` }}
                        aria-hidden="true"
                      />
                      <div
                        className="bg-rose-500"
                        style={{ width: `${row.negative}%` }}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-medium">
                      <span className="flex items-center text-emerald-600">
                        <span className="mr-1 h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        {row.positive}% Positive
                      </span>
                      <span className="flex items-center text-amber-600">
                        <span className="mr-1 h-1.5 w-1.5 rounded-full bg-amber-400"></span>
                        {row.neutral}% Neutral
                      </span>
                      <span className="flex items-center text-rose-600">
                        <span className="mr-1 h-1.5 w-1.5 rounded-full bg-rose-500"></span>
                        {row.negative}% Negative
                      </span>
                    </div>
                  </td>

                  <td className="py-4 pr-1 text-right">
                    <p className="text-sm font-bold text-[#11162F]">
                      {numberFormatter.format(row.volume)}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">{row.share}% of total</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
