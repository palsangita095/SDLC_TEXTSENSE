"use client";

import { useAppSeletor } from "@/services/helpers/redux";

interface StatCard {
  label: string;
  value: string;
  icon: string;
  iconClasses: string;
  trend: string;
  trendClasses: string;
  trendIcon: string;
}

export default function UserStatsCards() {
  const analyticsSummary = useAppSeletor((state) => state.users.analyticsSummary);
  const isLoading = useAppSeletor((state) => state.users.isLoading);

  const fmt = (val?: number) =>
    typeof val === "number" ? val.toLocaleString() : isLoading ? "..." : "—";

  const statCards: StatCard[] = [
    {
      label: "Total Users",
      value: fmt(analyticsSummary?.total_users),
      icon: "fa-solid fa-users",
      iconClasses: "bg-blue-100 text-blue-600",
      trend: analyticsSummary ? "Live from server" : "Awaiting data",
      trendClasses: "text-emerald-600",
      trendIcon: "fa-solid fa-arrow-up",
    },
    {
      label: "Active Users",
      value: fmt(analyticsSummary?.active_users),
      icon: "fa-solid fa-user-check",
      iconClasses: "bg-emerald-100 text-emerald-600",
      trend: analyticsSummary ? "Active accounts" : "Awaiting data",
      trendClasses: "text-emerald-600",
      trendIcon: "fa-solid fa-arrow-up",
    },
    {
      label: "New Users This Month",
      value: fmt(analyticsSummary?.new_users_this_month),
      icon: "fa-solid fa-user-plus",
      iconClasses: "bg-purple-100 text-purple-600",
      trend: analyticsSummary ? "Joined past 30 days" : "Awaiting data",
      trendClasses: "text-emerald-600",
      trendIcon: "fa-solid fa-arrow-up",
    },
    {
      label: "Admins & Staff",
      value: fmt(analyticsSummary?.total_admins),
      icon: "fa-solid fa-user-shield",
      iconClasses: "bg-purple-100 text-purple-600",
      trend: analyticsSummary ? "Admin access" : "Awaiting data",
      trendClasses: "text-blue-600",
      trendIcon: "fa-solid fa-shield",
    },
  ];

  return (
    <section className="mb-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{card.label}</p>

                <h3 className="mt-3 text-2xl font-bold text-slate-800">{card.value}</h3>

                <p className={`mt-2 text-xs font-semibold ${card.trendClasses}`}>
                  <i className={`${card.trendIcon} mr-1`}></i>
                  {card.trend}
                </p>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.iconClasses}`}>
                <i className={`${card.icon} text-xl`}></i>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
