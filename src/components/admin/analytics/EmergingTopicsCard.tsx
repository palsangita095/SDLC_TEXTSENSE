"use client";

import type { AnalyticsUserActivity } from "@/type/type/analyticsOverview.type";

const numberFormatter = new Intl.NumberFormat("en-US");

interface EmergingTopicsCardProps {
  userActivity: AnalyticsUserActivity | null;
}

export default function EmergingTopicsCard({ userActivity }: EmergingTopicsCardProps) {
  const items = userActivity
    ? [
        {
          title: "Total Registered Users",
          value: numberFormatter.format(userActivity.total_users),
          badge: "All Accounts",
          tone: "bg-indigo-50 text-indigo-600",
          description: "Total user accounts registered across the TEXTSENSE platform.",
          icon: "fa-solid fa-users",
        },
        {
          title: "Active Users",
          value: numberFormatter.format(userActivity.active_users),
          badge:
            userActivity.total_users > 0
              ? `${Math.round((userActivity.active_users / userActivity.total_users) * 100)}% Active`
              : "Active",
          tone: "bg-emerald-50 text-emerald-600",
          description: "Users with active access submitting or reviewing feedback.",
          icon: "fa-solid fa-user-check",
        },
        {
          title: "New Users This Month",
          value: numberFormatter.format(userActivity.new_users_this_month),
          badge: "30 Days",
          tone: "bg-blue-50 text-blue-600",
          description: "Accounts created during the current monthly window.",
          icon: "fa-solid fa-user-plus",
        },
        {
          title: "Admin & Staff Accounts",
          value: numberFormatter.format(userActivity.total_admins),
          badge: "Team",
          tone: "bg-violet-50 text-violet-600",
          description: "Administrators managing feedback, categories, and content.",
          icon: "fa-solid fa-user-shield",
        },
      ]
    : [];

  return (
    <section className="h-full rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
      <div>
        <h3 className="text-lg font-bold text-[#11162F]">User Activity</h3>
        <p className="mt-1 text-sm text-slate-500">
          Live user engagement and account activity metrics from the backend.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
          User activity metrics are currently unavailable.
        </div>
      ) : (
        <div className="mt-4 divide-y divide-slate-100">
          {items.map((item) => (
            <div key={item.title} className="flex items-start gap-3 py-4 first:pt-1 last:pb-0">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.tone}`}>
                <i className={item.icon}></i>
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-[#11162F]">{item.title}</p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${item.tone}`}>
                    {item.badge}
                  </span>
                </div>

                <p className="mt-1 text-xs leading-5 text-slate-500">{item.description}</p>
              </div>

              <span className="ml-1 whitespace-nowrap text-base font-extrabold text-[#11162F]">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
