"use client";

import type { ReportPageStats } from "@/data/admin/reportPage";

interface ReportStatsCardsProps {
  stats: ReportPageStats;
}

const numberFormatter = new Intl.NumberFormat("en-US");

export default function ReportStatsCards({ stats }: ReportStatsCardsProps) {
  const cards = [
    {
      label: "Total Reports",
      value: numberFormatter.format(stats.total),
      detail: "All reports generated",
      icon: "fa-regular fa-file-lines",
      iconClasses: "bg-indigo-50 text-indigo-600",
      trend: "+8.2%",
      trendClasses: "text-emerald-600",
    },
    {
      label: "Generated This Month",
      value: numberFormatter.format(stats.month),
      detail: "Reports created this month",
      icon: "fa-solid fa-arrow-trend-up",
      iconClasses: "bg-blue-50 text-blue-600",
      trend: "+3",
      trendClasses: "text-emerald-600",
    },
    {
      label: "Scheduled Reports",
      value: numberFormatter.format(stats.scheduled),
      detail: "Recurring report deliveries",
      icon: "fa-regular fa-calendar-check",
      iconClasses: "bg-emerald-50 text-emerald-600",
      trend: "2 active",
      trendClasses: "text-emerald-600",
    },
    {
      label: "Ready to Download",
      value: numberFormatter.format(stats.ready),
      detail: "Completed and available",
      icon: "fa-solid fa-download",
      iconClasses: "bg-amber-50 text-amber-600",
      trend: "Updated",
      trendClasses: "text-slate-400",
    },
  ];

  return (
    <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <article
          key={card.label}
          className="rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-[#64748B]">{card.label}</p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-[#111827]">
                {card.value}
              </p>
            </div>

            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${card.iconClasses}`}>
              <i className={card.icon}></i>
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#EEF1F6] pt-3">
            <p className="truncate text-[11px] text-[#94A3B8]">{card.detail}</p>
            <span className={`shrink-0 text-[11px] font-bold ${card.trendClasses}`}>
              {card.trend}
            </span>
          </div>
        </article>
      ))}
    </section>
  );
}
