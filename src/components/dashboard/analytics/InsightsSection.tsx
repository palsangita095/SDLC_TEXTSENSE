import Link from "next/link";
import { insightItems } from "@/data/admin/analyticsOverview";

const toneStyles = {
  success: {
    badge: "bg-emerald-400/15 text-emerald-200",
    ring: "border-emerald-300/40 text-emerald-200",
    trend: "text-emerald-300",
    trendIcon: "fa-solid fa-arrow-trend-up",
  },
  danger: {
    badge: "bg-rose-400/15 text-rose-200",
    ring: "border-rose-300/40 text-rose-200",
    trend: "text-rose-300",
    trendIcon: "fa-solid fa-arrow-trend-up",
  },
  info: {
    badge: "bg-sky-400/15 text-sky-200",
    ring: "border-sky-300/40 text-sky-200",
    trend: "text-sky-300",
    trendIcon: "fa-solid fa-arrow-trend-up",
  },
};

export default function InsightsSection() {
  return (
    <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#11162F] via-[#211C69] to-[#493BD0] p-5 text-white shadow-xl sm:p-7 lg:p-8">
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#8B7CFF]/20 blur-3xl"></div>

      <div className="relative">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.16em] text-indigo-100">
              <i className="fa-solid fa-wand-magic-sparkles mr-2" aria-hidden="true"></i>
              AI-Generated
            </span>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight">Insights That Matter</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-indigo-100/80">
              The signals worth your attention this period, with recommended next steps.
            </p>
          </div>

          <Link
            href="/dashboard/analytics"
            className="inline-flex min-h-[50px] w-full items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#11162F] shadow-lg transition hover:bg-indigo-50 sm:w-fit">
            Explore All Insights
            <i className="fa-solid fa-arrow-right ml-2" aria-hidden="true"></i>
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {insightItems.map((item) => {
            const styles = toneStyles[item.tone];

            return (
              <article
                key={item.tag}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.08] p-5 backdrop-blur-sm">
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold ${styles.badge}`}>
                    <i className={`${item.icon} mr-1.5`} aria-hidden="true"></i>
                    {item.tag}
                  </span>

                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-extrabold ${styles.ring}`}>
                    {item.confidence}%
                  </div>
                </div>

                <h3 className="mt-4 text-sm font-bold leading-6 text-white">{item.title}</h3>

                <p className={`mt-2 text-[11px] font-semibold ${styles.trend}`}>
                  <i className={`${styles.trendIcon} mr-1.5`} aria-hidden="true"></i>
                  {item.metric} {item.metricLabel}
                </p>

                <div className="mt-auto pt-5">
                  <p className="text-[9px] font-bold uppercase tracking-[.16em] text-indigo-200/60">
                    Recommended Action
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-white/85">{item.action}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
