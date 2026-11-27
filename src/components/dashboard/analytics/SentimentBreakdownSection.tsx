import {
  analyticsNumberFormatter,
  sentimentBreakdownRows,
} from "@/data/admin/analyticsOverview";

interface SentimentBreakdownSectionProps {
  total: number;
}

export default function SentimentBreakdownSection({
  total,
}: SentimentBreakdownSectionProps) {
  const scale = total / 24892;

  return (
    <section className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-7 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#11162F] sm:text-2xl">
            Sentiment Breakdown
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Sentiment distribution across feedback categories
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

      <div className="mt-6">
        <div className="hidden border-b border-slate-100 pb-3 text-[10px] font-bold uppercase tracking-[.14em] text-slate-400 md:flex">
          <div className="w-[20%]">Category</div>
          <div className="w-[58%]">Sentiment Breakdown</div>
          <div className="w-[22%] text-right">Volume</div>
        </div>

        <div className="divide-y divide-slate-100">
          {sentimentBreakdownRows.map((row) => (
            <div
              key={row.category}
              className="flex flex-col gap-3 py-4 md:flex-row md:items-center md:gap-4">
              <div className="flex items-center gap-3 md:w-[20%]">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${row.iconClasses}`}>
                  <i className={row.icon} aria-hidden="true"></i>
                </span>
                <span className="text-sm font-semibold text-[#11162F]">{row.category}</span>
              </div>

              <div className="flex-1 md:w-[58%]">
                <div className="flex h-10 w-full overflow-hidden rounded-lg bg-slate-100">
                  <div
                    className="flex h-full items-center justify-center border-r border-white/20 bg-emerald-500 text-[10px] font-bold text-white"
                    style={{ width: `${row.positive}%` }}>
                    {row.positive}%
                  </div>
                  <div
                    className="flex h-full items-center justify-center border-r border-white/20 bg-amber-400 text-[10px] font-bold text-white"
                    style={{ width: `${row.neutral}%` }}>
                    {row.neutral}%
                  </div>
                  <div
                    className="flex h-full items-center justify-center bg-rose-500 text-[10px] font-bold text-white"
                    style={{ width: `${row.negative}%` }}>
                    {row.negative}%
                  </div>
                </div>

                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-medium text-slate-500">
                  <span className="flex items-center">
                    <span className="mr-1.5 h-2 w-2 rounded-full bg-emerald-500"></span>
                    Positive
                  </span>
                  <span className="flex items-center">
                    <span className="mr-1.5 h-2 w-2 rounded-full bg-amber-400"></span>
                    Neutral
                  </span>
                  <span className="flex items-center">
                    <span className="mr-1.5 h-2 w-2 rounded-full bg-rose-500"></span>
                    Negative
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 md:w-[22%] md:justify-end">
                <div className="text-right">
                  <p className="text-sm font-bold text-[#11162F]">
                    {analyticsNumberFormatter.format(Math.round(row.volume * scale))}
                  </p>
                  <p className="text-[11px] text-slate-400">feedback</p>
                </div>

                <div className="h-1.5 w-[130px] overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#493BD0]"
                    style={{ width: `${row.share}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
