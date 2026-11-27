"use client";

import {
  notificationFilterOptions,
  notificationRangeOptions,
  notificationSortOptions,
  notificationTypeOptions,
  type NotificationFilter,
  type NotificationRange,
  type NotificationSort,
  type NotificationType,
} from "./notificationsData";

interface NotificationsToolbarProps {
  activeFilter: NotificationFilter;
  counts: Record<NotificationFilter, number>;
  search: string;
  typeFilter: NotificationType | "all";
  rangeFilter: NotificationRange;
  sort: NotificationSort;
  onFilterChange: (filter: NotificationFilter) => void;
  onSearchChange: (value: string) => void;
  onTypeFilterChange: (value: NotificationType | "all") => void;
  onRangeFilterChange: (value: NotificationRange) => void;
  onSortChange: (value: NotificationSort) => void;
}

export default function NotificationsToolbar({
  activeFilter,
  counts,
  search,
  typeFilter,
  rangeFilter,
  sort,
  onFilterChange,
  onSearchChange,
  onTypeFilterChange,
  onRangeFilterChange,
  onSortChange,
}: NotificationsToolbarProps) {
  return (
    <div className="mb-6 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs sm:p-5">
      <div className="mb-4 flex flex-wrap items-center border-b border-slate-100 pb-4 -mx-1">
        {notificationFilterOptions.map((option) => {
          const active = option.value === activeFilter;

          return (
            <div
              key={option.value}
              className={
                option.value === "archived"
                  ? "px-1"
                  : "mb-2 px-1 sm:mb-0"
              }>
              <button
                type="button"
                data-filter={option.value}
                aria-pressed={active}
                onClick={() => onFilterChange(option.value)}
                className={`notif-tab inline-flex cursor-pointer items-center rounded-xl px-3.5 py-2 text-xs transition ${
                  active
                    ? "bg-indigo-600 font-bold text-white shadow-xs"
                    : "bg-transparent font-semibold text-slate-600 hover:bg-slate-100"
                }`}>
                <span>{option.label}</span>

                <span
                  className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}>
                  {counts[option.value]}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between -mx-1.5">
        <div className="mb-3 w-full px-1.5 lg:mb-0 lg:flex-1">
          <div className="relative">
            <i
              className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400"
              aria-hidden="true"></i>

            <input
              type="search"
              id="notifSearchInput"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search notifications..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-9 pr-4 text-xs text-slate-800 outline-none transition focus:border-indigo-500 focus:bg-white"
            />
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center -mx-1 lg:w-auto">
          <div className="mb-2 w-full px-1 sm:mb-0 sm:w-auto">
            <select
              id="notifTypeFilter"
              value={typeFilter}
              onChange={(event) =>
                onTypeFilterChange(
                  event.target.value as NotificationType | "all",
                )
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 outline-none transition focus:border-indigo-500">
              {notificationTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="w-1/2 px-1 sm:w-auto">
            <select
              id="notifRangeFilter"
              value={rangeFilter}
              onChange={(event) =>
                onRangeFilterChange(event.target.value as NotificationRange)
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 outline-none transition focus:border-indigo-500">
              {notificationRangeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="w-1/2 px-1 sm:w-auto">
            <select
              id="notifSortFilter"
              value={sort}
              onChange={(event) =>
                onSortChange(event.target.value as NotificationSort)
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 outline-none transition focus:border-indigo-500">
              {notificationSortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
