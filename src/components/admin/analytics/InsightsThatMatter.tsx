"use client";

import Link from "next/link";
import type { InsightItem } from "@/type/type/analyticsOverview.type";

const toneStyles = {
  success: {
    metric: "text-emerald-300",
    icon: "text-emerald-300",
  },
  danger: {
    metric: "text-rose-300",
    icon: "text-rose-300",
  },
  info: {
    metric: "text-sky-300",
    icon: "text-sky-300",
  },
};

export default function InsightsThatMatter({ insights }: { insights: InsightItem[] }) {
  return (
    <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#11162F] via-[#211C69] to-[#493BD0] p-5 text-white shadow-xl sm:p-7 lg:p-8">
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#8B7CFF]/20 blur-3xl"></div>

      <div className="relative">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.16em] text-indigo-100">
              <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
              Live Insights
            </span>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight">Insights That Matter</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-indigo-100/80">
              Observations derived directly from your analyzed feedback, sentiment, and keywords.
            </p>
          </div>

          <Link
            href="/admin/feedback"
            className="inline-flex w-fit items-center rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20">
            Review Feedback
            <i className="fa-solid fa-arrow-right ml-2"></i>
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {insights.map((item) => {
            const styles = toneStyles[item.tone];

            return (
              <article
                key={item.tag}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.08] p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[11px] font-semibold text-indigo-100">
                    <i className={`${item.icon} ${styles.icon}`}></i>
                    {item.tag}
                  </span>

                  {item.confidence !== null && (
                    <span className="whitespace-nowrap rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-white">
                      {item.confidence}%
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className={`text-2xl font-extrabold tracking-tight ${styles.metric}`}>
                    {item.metric}
                  </span>
                  <span className="text-[11px] text-indigo-100/80">{item.metricLabel}</span>
                </div>

                <p className="mt-3 text-xs leading-5 text-indigo-50/80">{item.description}</p>

                <div className="mt-auto pt-4">
                  <div className="rounded-xl border border-white/10 bg-[#11162F]/30 p-3">
                    <p className="text-[9px] font-bold uppercase tracking-[.16em] text-indigo-200/60">
                      Recommended Action
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-white/90">{item.action}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
