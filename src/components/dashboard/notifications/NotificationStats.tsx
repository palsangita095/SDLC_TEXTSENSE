"use client";

import type { NotificationStatsValues } from "./notificationsData";

interface NotificationStatsProps {
  stats: NotificationStatsValues;
}

export default function NotificationStats({ stats }: NotificationStatsProps) {
  const cards = [
    {
      label: "Total Notifications",
      value: stats.total,
      valueId: "statTotalNotifications",
      icon: "fa-regular fa-bell",
      iconClasses: "bg-slate-100 text-slate-500",
      badge: null,
      badgeClasses: "",
    },
    {
      label: "Unread Notifications",
      value: stats.unread,
      valueId: "statUnreadNotifications",
      icon: "fa-regular fa-envelope-open",
      iconClasses: "bg-indigo-50 text-indigo-600",
      badge: `+${stats.today} today`,
      badgeClasses:
        "rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600",
    },
    {
      label: "Important Alerts",
      value: stats.important,
      valueId: "statImportantNotifications",
      icon: "fa-solid fa-triangle-exclamation",
      iconClasses: "bg-rose-50 text-rose-500",
      badge: "Important",
      badgeClasses:
        "rounded-md bg-rose-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-600",
    },
    {
      label: "Today's Updates",
      value: stats.today,
      valueId: "statTodayNotifications",
      icon: "fa-solid fa-arrows-rotate",
      iconClasses: "bg-emerald-50 text-emerald-600",
      badge: "Today",
      badgeClasses: "text-[11px] font-semibold text-emerald-600",
    },
  ];

  return (
    <div className="mb-6 flex flex-wrap -mx-2">
      {cards.map((card) => (
        <div
          key={card.valueId}
          className="mb-4 w-full px-2 sm:w-1/2 xl:w-1/4">
          <div className="flex h-full items-center rounded-2xl border border-slate-100 bg-white p-5 shadow-xs">
            <div
              className={`mr-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.iconClasses}`}>
              <i className={`${card.icon} text-lg`} aria-hidden="true"></i>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500">{card.label}</p>

              <div className="mt-1 flex items-center">
                <span
                  id={card.valueId}
                  className={`text-2xl font-extrabold text-slate-900 ${
                    card.badge ? "mr-2" : ""
                  }`}>
                  {card.value}
                </span>

                {card.badge && (
                  <span className={card.badgeClasses}>{card.badge}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
