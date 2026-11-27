"use client";

import type { NotificationStats } from "@/type/type/notification.type";

interface NotificationStatsCardsProps {
  stats: NotificationStats;
  isHydrated: boolean;
}

function clampPercent(value: number): number {
  return Math.min(100, Math.max(0, value));
}

export default function NotificationStatsCards({
  stats,
  isHydrated,
}: NotificationStatsCardsProps) {
  const displayNumber = (value: number): number | string =>
    isHydrated ? value : "—";

  const yesterdayLabel = !isHydrated
    ? "—"
    : stats.today === stats.yesterday
      ? "Same as yday"
      : stats.today > stats.yesterday
        ? `+${stats.today - stats.yesterday} vs yday`
        : `${stats.yesterday - stats.today} fewer vs yday`;

  const cards = [
    {
      label: "Total Notifications",
      value: displayNumber(stats.total),
      icon: "fa-regular fa-bell",
      iconWrapClasses: "bg-[#EAF0FF] text-[#2563EB]",
      badge: isHydrated ? `${stats.readPercent}% read` : "—",
      badgeClasses: "bg-[#ECFDF3] text-[#16A34A]",
      trackClasses: "bg-[#EAF0FF]",
      barClasses: "bg-[#2563EB]",
      progress: stats.readPercent,
    },
    {
      label: "Unread Notifications",
      value: displayNumber(stats.unread),
      icon: "fa-regular fa-envelope",
      iconWrapClasses: "bg-[#EFEDFF] text-[#4338CA]",
      badge: isHydrated ? `${stats.newToday} new today` : "—",
      badgeClasses: "bg-[#EFEDFF] text-[#4338CA]",
      trackClasses: "bg-[#EFEDFF]",
      barClasses: "bg-[#4338CA]",
      progress: stats.unreadPercent,
    },
    {
      label: "Critical Alerts",
      value: displayNumber(stats.critical),
      icon: "fa-solid fa-triangle-exclamation",
      iconWrapClasses: "bg-[#FEF2F2] text-[#DC2626]",
      badge: isHydrated ? `${stats.critical} unresolved` : "—",
      badgeClasses: "bg-[#FEF2F2] text-[#DC2626]",
      trackClasses: "bg-[#FEF2F2]",
      barClasses: "bg-[#DC2626]",
      progress: stats.criticalPercent,
    },
    {
      label: "Notifications Today",
      value: displayNumber(stats.today),
      icon: "fa-regular fa-calendar-check",
      iconWrapClasses: "bg-[#ECFDF3] text-[#16A34A]",
      badge: yesterdayLabel,
      badgeClasses: "bg-[#ECFDF3] text-[#16A34A]",
      trackClasses: "bg-[#ECFDF3]",
      barClasses: "bg-[#16A34A]",
      progress: stats.todayPercent,
    },
  ];

  return (
    <section className="mb-7">
      <div className="-mx-2 flex flex-wrap">
        {cards.map((card) => (
          <div
            key={card.label}
            className="w-full px-2 pb-4 sm:w-1/2 xl:w-1/4">
            <article className="h-full rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${card.iconWrapClasses}`}>
                  <i className={card.icon}></i>
                </div>

                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${card.badgeClasses}`}>
                  {card.badge}
                </span>
              </div>

              <h3 className="text-3xl font-bold text-[#111827]">{card.value}</h3>

              <p className="mt-1 text-sm text-[#64748B]">{card.label}</p>

              <div
                className={`mt-4 h-1.5 w-full overflow-hidden rounded-full ${card.trackClasses}`}>
                <div
                  className={`h-full rounded-full ${card.barClasses}`}
                  style={{ width: `${clampPercent(card.progress)}%` }}></div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
