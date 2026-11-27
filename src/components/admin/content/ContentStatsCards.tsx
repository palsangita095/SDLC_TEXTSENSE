"use client";

import type { ContentStats } from "@/type/type/contentManagement.type";

interface ContentStatsCardsProps {
  stats: ContentStats;
}

const wrapperClasses = [
  "w-full pb-3 sm:w-1/2 sm:pr-3 xl:w-1/4",
  "w-full pb-3 sm:w-1/2 sm:pl-3 xl:w-1/4 xl:pl-3 xl:pr-3",
  "w-full pb-3 sm:w-1/2 sm:pr-3 xl:w-1/4 xl:pl-3 xl:pr-3",
  "w-full pb-3 sm:w-1/2 sm:pl-3 xl:w-1/4 xl:pl-3",
];

export default function ContentStatsCards({ stats }: ContentStatsCardsProps) {
  const cards = [
    {
      label: "Total Content",
      value: stats.total,
      hint: "Active content items",
      hintClass: "text-[#94A3B8]",
      icon: "fa-solid fa-layer-group",
      iconClass: "bg-indigo-50 text-[#4338CA]",
    },
    {
      label: "Published",
      value: stats.published,
      hint: `${stats.publishedPercent}% of total content`,
      hintClass: "text-[#16A34A]",
      icon: "fa-regular fa-circle-check",
      iconClass: "bg-emerald-50 text-[#16A34A]",
    },
    {
      label: "Drafts",
      value: stats.drafts,
      hint: `${stats.needsReview} need review`,
      hintClass: "text-[#D97706]",
      icon: "fa-regular fa-pen-to-square",
      iconClass: "bg-amber-50 text-[#D97706]",
    },
    {
      label: "Scheduled",
      value: stats.scheduled,
      hint: "Publishing soon",
      hintClass: "text-[#2563EB]",
      icon: "fa-regular fa-calendar",
      iconClass: "bg-blue-50 text-[#2563EB]",
    },
  ];

  return (
    <div className="mb-2 flex flex-wrap">
      {cards.map((card, index) => (
        <div key={card.label} className={wrapperClasses[index]}>
          <div className="h-full rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#64748B]">
                  {card.label}
                </p>

                <h3 className="mt-2 text-[28px] font-bold leading-none text-[#111827]">
                  {card.value}
                </h3>

                <p className={`mt-2 text-[11px] font-medium ${card.hintClass}`}>
                  {card.hint}
                </p>
              </div>

              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.iconClass}`}>
                <i className={card.icon}></i>
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
