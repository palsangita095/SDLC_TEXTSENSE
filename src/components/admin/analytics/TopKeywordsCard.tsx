"use client";

import type { KeywordItem } from "@/type/type/analyticsOverview.type";

const numberFormatter = new Intl.NumberFormat("en-US");

interface TopKeywordsCardProps {
  keywords: KeywordItem[];
}

export default function TopKeywordsCard({ keywords }: TopKeywordsCardProps) {
  return (
    <section className="h-full rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#11162F]">Top Keywords</h3>
          <p className="mt-1 text-sm text-slate-500">
            The topics customers mention most often.
          </p>
        </div>

        <span className="rounded-full bg-[#EEF0FF] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-[#493BD0]">
          Top {keywords.length}
        </span>
      </div>

      {keywords.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
          No extracted keywords available yet.
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {keywords.map((keyword) => (
            <div key={keyword.label}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#11162F]">{keyword.label}</span>

                <span className="flex items-baseline gap-2">
                  <span className="text-xs font-semibold text-slate-600">
                    {numberFormatter.format(keyword.value)}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400">
                    {keyword.percent}%
                  </span>
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${keyword.barClass}`}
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
      )}
    </section>
  );
}
