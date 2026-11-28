"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  notificationCategoryOptions,
  notificationCategoryPills,
  notificationRangeOptions,
  notificationSortOptions,
  notificationTabOptions,
} from "@/data/admin/notifications";
import { isWithinNotificationRange } from "@/services/helpers/notification.helper";
import type {
  NotificationCategory,
  NotificationRange,
  NotificationRecord,
  NotificationRowAction,
  NotificationSort,
  NotificationStats,
  NotificationTab,
} from "@/type/type/notification.type";
import NotificationRow from "./NotificationRow";

interface NotificationCenterCardProps {
  notifications: NotificationRecord[];
  stats: NotificationStats;
  isHydrated: boolean;
  nowMs: number;
  onUpdate: (
    id: string,
    patch: Partial<Omit<NotificationRecord, "id">>,
  ) => void;
  onMarkRead: (ids: string[]) => void;
  onArchive: (ids: string[]) => void;
  onRestore: (ids: string[]) => void;
  onDelete: (ids: string[]) => void;
}

interface SelectAllCheckboxProps {
  checked: boolean;
  indeterminate: boolean;
  onChange: () => void;
}

function SelectAllCheckbox({
  checked,
  indeterminate,
  onChange,
}: SelectAllCheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <input
      ref={inputRef}
      type="checkbox"
      id="selectAll"
      checked={checked}
      onChange={onChange}
      aria-label="Select all visible notifications"
      className="mr-3 h-4 w-4 rounded border-slate-300 accent-[#4338CA] text-[#4338CA] focus:ring-[#4338CA]"
    />
  );
}

function pluralize(count: number): string {
  return count === 1 ? "notification" : "notifications";
}

export default function NotificationCenterCard({
  notifications,
  stats,
  isHydrated,
  nowMs,
  onUpdate,
  onMarkRead,
  onArchive,
  onRestore,
  onDelete,
}: NotificationCenterCardProps) {
  const [tab, setTab] = useState<NotificationTab>("all");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<NotificationCategory | "all">("all");
  const [range, setRange] = useState<NotificationRange>("all");
  const [sort, setSort] = useState<NotificationSort>("newest");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const activeNotifications = useMemo(
    () => notifications.filter((record) => !record.isArchived),
    [notifications],
  );

  const tabRecords = useMemo(() => {
    switch (tab) {
      case "all":
        return activeNotifications;
      case "unread":
        return activeNotifications.filter((record) => !record.isRead);
      case "read":
        return activeNotifications.filter((record) => record.isRead);
      case "important":
        return activeNotifications.filter((record) => record.isImportant);
      case "archived":
        return notifications.filter((record) => record.isArchived);
      default:
        return activeNotifications;
    }
  }, [tab, activeNotifications, notifications]);

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matches = tabRecords.filter((record) => {
      const searchText = [record.title, record.message, record.category]
        .join(" ")
        .toLowerCase();
      const searchMatch = !query || searchText.includes(query);
      const categoryMatch =
        category === "all" || record.category === category;
      const rangeMatch = isWithinNotificationRange(
        record.createdAt,
        range,
        nowMs,
      );

      return searchMatch && categoryMatch && rangeMatch;
    });

    return [...matches].sort((first, second) => {
      const firstTime = new Date(first.createdAt).getTime();
      const secondTime = new Date(second.createdAt).getTime();

      return sort === "newest"
        ? secondTime - firstTime
        : firstTime - secondTime;
    });
  }, [tabRecords, search, category, range, nowMs, sort]);

  const visibleIds = useMemo(
    () => filteredRecords.map((record) => record.id),
    [filteredRecords],
  );
  const visibleIdSet = useMemo(() => new Set(visibleIds), [visibleIds]);
  const validSelectedIds = useMemo(
    () => selectedIds.filter((id) => visibleIdSet.has(id)),
    [selectedIds, visibleIdSet],
  );
  const allVisibleSelected =
    visibleIds.length > 0 &&
    visibleIds.every((id) => selectedIds.includes(id));
  const someVisibleSelected =
    validSelectedIds.length > 0 && !allVisibleSelected;

  const clearSelection = () => setSelectedIds([]);

  const toggleSelect = (id: string, selected: boolean) => {
    setSelectedIds((current) =>
      selected
        ? Array.from(new Set([...current, id]))
        : current.filter((value) => value !== id),
    );
  };

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((current) =>
        current.filter((id) => !visibleIds.includes(id)),
      );
      return;
    }

    setSelectedIds((current) =>
      Array.from(new Set([...current, ...visibleIds])),
    );
  };

  const resetFilters = () => {
    setTab("all");
    setSearch("");
    setCategory("all");
    setRange("all");
    setSort("newest");
    clearSelection();
  };

  const handleRowAction = (id: string, action: NotificationRowAction) => {
    const record = notifications.find((item) => item.id === id);
    if (!record) return;

    switch (action) {
      case "toggle-read":
        onUpdate(id, { isRead: !record.isRead });
        toast.success(
          record.isRead ? "Marked as unread" : "Marked as read",
        );
        break;
      case "toggle-important":
        onUpdate(id, { isImportant: !record.isImportant });
        toast.success(
          record.isImportant
            ? "Removed from important"
            : "Marked as important",
        );
        break;
      case "archive":
        onArchive([id]);
        setSelectedIds((current) => current.filter((value) => value !== id));
        toast.success("Notification archived");
        break;
      case "restore":
        onRestore([id]);
        setSelectedIds((current) => current.filter((value) => value !== id));
        toast.success("Notification restored");
        break;
      case "delete":
        onDelete([id]);
        setSelectedIds((current) => current.filter((value) => value !== id));
        toast.success("Notification deleted");
        break;
    }
  };

  const handleBulkRead = () => {
    if (validSelectedIds.length === 0) return;

    onMarkRead(validSelectedIds);
    toast.success(
      `${validSelectedIds.length} ${pluralize(validSelectedIds.length)} marked as read`,
    );
    clearSelection();
  };

  const handleBulkArchive = () => {
    if (validSelectedIds.length === 0) return;

    if (tab === "archived") {
      onRestore(validSelectedIds);
      toast.success(
        `${validSelectedIds.length} ${pluralize(validSelectedIds.length)} restored`,
      );
    } else {
      onArchive(validSelectedIds);
      toast.success(
        `${validSelectedIds.length} ${pluralize(validSelectedIds.length)} archived`,
      );
    }

    clearSelection();
  };

  const handleBulkDelete = () => {
    if (validSelectedIds.length === 0) return;

    onDelete(validSelectedIds);
    toast.success(
      `${validSelectedIds.length} ${pluralize(validSelectedIds.length)} deleted`,
    );
    clearSelection();
  };

  return (
    <section className="mb-7 rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-5 flex flex-wrap items-center border-b border-slate-200 pb-4">
        <h3 className="mr-3 text-lg font-bold text-[#111827]">
          All Notifications
        </h3>

        <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-xs font-bold text-[#64748B]">
          {isHydrated ? stats.total : "—"}
        </span>
      </div>

      <div className="mb-5 flex flex-wrap items-center border-b border-slate-100 pb-3 text-sm">
        {notificationTabOptions.map((option) => {
          const isActive = tab === option.value;
          const count =
            option.value === "all"
              ? stats.total
              : option.value === "unread"
                ? stats.unread
                : null;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                setTab(option.value);
                clearSelection();
              }}
              aria-pressed={isActive}
              className={`mb-2 mr-4 border-b-2 pb-2 transition ${
                isActive
                  ? "border-[#4338CA] font-semibold text-[#4338CA]"
                  : "border-transparent font-medium text-[#64748B] hover:text-[#111827]"
              }`}>
              {option.label}

              {count !== null && (
                <span
                  className={`ml-1 rounded-full px-2 py-0.5 text-xs ${
                    isActive
                      ? "bg-[#EFEDFF] text-[#4338CA]"
                      : "bg-[#F1F5F9] text-[#64748B]"
                  }`}>
                  {isHydrated ? count : "—"}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mb-4 flex flex-col justify-between lg:flex-row lg:items-center">
        <label className="relative mb-3 w-full lg:mb-0 lg:w-72">
          <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#64748B]"></i>

          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              clearSelection();
            }}
            placeholder="Search notifications..."
            aria-label="Search notifications"
            className="w-full rounded-xl border border-[#E2E5EC] bg-[#F7F8FC] py-2.5 pl-9 pr-3 text-xs text-slate-700 outline-none focus:border-[#4338CA] sm:text-sm"
          />
        </label>

        <div className="flex flex-wrap items-center">
          <select
            value={category}
            onChange={(event) => {
              setCategory(event.target.value as NotificationCategory | "all");
              clearSelection();
            }}
            aria-label="Filter by category"
            className="mb-2 mr-2 rounded-xl border border-[#E2E5EC] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#111827] outline-none focus:border-[#4338CA] sm:mb-0">
            <option value="all">All Categories</option>
            {notificationCategoryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <select
            value={range}
            onChange={(event) => {
              setRange(event.target.value as NotificationRange);
              clearSelection();
            }}
            aria-label="Filter by date range"
            className="mb-2 mr-2 rounded-xl border border-[#E2E5EC] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#111827] outline-none focus:border-[#4338CA] sm:mb-0">
            {notificationRangeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(event) => {
              setSort(event.target.value as NotificationSort);
              clearSelection();
            }}
            aria-label="Sort notifications"
            className="mb-2 rounded-xl border border-[#E2E5EC] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#111827] outline-none focus:border-[#4338CA] sm:mb-0">
            {notificationSortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center text-xs">
        <span className="mr-3 font-semibold text-[#64748B]">Category:</span>

        {notificationCategoryPills.map((option) => {
          const isActive = category === option;

          return (
            <button
              key={option}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setCategory(isActive ? "all" : option);
                clearSelection();
              }}
              className={`mb-1 mr-2 rounded-full px-3 py-1 transition ${
                isActive
                  ? "bg-[#EAF0FF] font-semibold text-[#2563EB]"
                  : "bg-[#F1F5F9] font-medium text-[#64748B] hover:bg-slate-200"
              }`}>
              {option}
            </button>
          );
        })}
      </div>

      <div className="mb-4 flex flex-col justify-between rounded-xl border border-[#E2E5EC] bg-[#F7F8FC] px-4 py-3 sm:flex-row sm:items-center">
        <div className="mb-2 flex items-center sm:mb-0">
          <SelectAllCheckbox
            checked={allVisibleSelected}
            indeterminate={someVisibleSelected}
            onChange={toggleSelectAll}
          />

          <span
            id="selectedCount"
            className="text-xs font-semibold text-[#111827]">
            {validSelectedIds.length} selected
          </span>
        </div>

        <div className="flex flex-wrap items-center text-xs font-semibold">
          <button
            type="button"
            id="bulkRead"
            onClick={handleBulkRead}
            disabled={validSelectedIds.length === 0}
            className="mr-4 text-[#4338CA] hover:underline disabled:cursor-not-allowed disabled:opacity-40">
            <i className="fa-solid fa-check mr-1"></i>
            Mark as Read
          </button>

          <button
            type="button"
            id="bulkArchive"
            onClick={handleBulkArchive}
            disabled={validSelectedIds.length === 0}
            className="mr-4 text-[#64748B] hover:text-[#111827] disabled:cursor-not-allowed disabled:opacity-40">
            <i
              className={`${
                tab === "archived"
                  ? "fa-solid fa-rotate-left"
                  : "fa-solid fa-box-archive"
              } mr-1`}></i>
            {tab === "archived" ? "Restore" : "Archive"}
          </button>

          <button
            type="button"
            id="bulkDelete"
            onClick={handleBulkDelete}
            disabled={validSelectedIds.length === 0}
            className="text-[#DC2626] hover:underline disabled:cursor-not-allowed disabled:opacity-40">
            <i className="fa-regular fa-trash-can mr-1"></i>
            Delete Selected
          </button>
        </div>
      </div>

      <div id="notificationList">
        {!isHydrated ? (
          <div>
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="mb-3 flex animate-pulse items-center rounded-xl border border-[#E2E5EC] bg-white p-4">
                <div className="mr-3 h-4 w-4 rounded bg-slate-100"></div>
                <div className="mr-3 h-10 w-10 rounded-xl bg-slate-100"></div>
                <div className="flex-1">
                  <div className="mb-2 h-2.5 w-1/2 rounded-full bg-slate-100"></div>
                  <div className="h-2 w-2/3 rounded-full bg-slate-100"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#E2E5EC] bg-[#F7F8FC] px-5 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-xl text-slate-400 shadow-sm">
              <i className="fa-regular fa-bell-slash"></i>
            </div>

            <h4 className="mt-4 text-sm font-bold text-[#111827]">
              No notifications found
            </h4>

            <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-[#64748B]">
              Try a different search term, category, or date range to see more
              notifications.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center rounded-xl bg-[#4338CA] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#3730A3]">
              <i className="fa-solid fa-rotate-left mr-2"></i>
              Reset Filters
            </button>
          </div>
        ) : (
          filteredRecords.map((record) => (
            <NotificationRow
              key={record.id}
              notification={record}
              nowMs={nowMs}
              selected={selectedIds.includes(record.id)}
              onSelectChange={toggleSelect}
              onAction={handleRowAction}
            />
          ))
        )}
      </div>
    </section>
  );
}
