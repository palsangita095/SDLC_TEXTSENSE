"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import API from "@/api/axios/axiosInstance";
import { endpoints } from "@/api/endpoints/endPoints";
import { getErrorMessage } from "@/services/helpers/global.helper";
import { formatDisplayDateTime } from "@/services/helpers/userDisplay.helper";
import { useDashboard } from "../dashboard-context";
import NotificationCard from "./NotificationCard";
import NotificationSettingsModal from "./NotificationSettingsModal";
import NotificationStats from "./NotificationStats";
import NotificationsHeader from "./NotificationsHeader";
import NotificationsPagination from "./NotificationsPagination";
import NotificationsToolbar from "./NotificationsToolbar";
import {
  initialNotificationSettings,
  isSameDay,
  isWithinNotificationRange,
  NOTIFICATIONS_PER_PAGE,
  type NotificationAction,
  type NotificationFilter,
  type NotificationItem,
  type NotificationRange,
  type NotificationSettings,
  type NotificationSort,
  type NotificationType,
} from "./notificationsData";

const USER_NOTIFICATION_FLAGS_KEY = "textsense-user-notification-flags-v1";
const USER_NOTIFICATION_SETTINGS_KEY = "textsense-user-notification-settings-v1";

export default function NotificationsPage() {
  const {
    notifications: rawNotifications,
    isLoadingNotifications,
    notificationsError,
    refreshNotifications,
    markAllNotificationsRead,
    markNotificationRead,
    toggleNotificationReadLocal,
    deleteNotification,
  } = useDashboard();

  const [nowMs, setNowMs] = useState<number | null>(null);
  const [localFlags, setLocalFlags] = useState<
    Record<number, { isImportant?: boolean; isArchived?: boolean }>
  >(() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = window.localStorage.getItem(USER_NOTIFICATION_FLAGS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [selectedDetail, setSelectedDetail] = useState<{
    id: number;
    title: string;
    description: string;
    timeLabel: string;
    categoryLabel: string;
    isRead: boolean;
  } | null>(null);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);

  useEffect(() => {
    setNowMs(Date.now());
    void refreshNotifications();
  }, [refreshNotifications]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        USER_NOTIFICATION_FLAGS_KEY,
        JSON.stringify(localFlags),
      );
    } catch {
      // Ignore storage errors
    }
  }, [localFlags]);

  const notifications = useMemo<NotificationItem[]>(() => {
    return rawNotifications.map((item) => {
      const numericId = Number(item.id);
      const flags = localFlags[numericId] ?? {};
      const titleLower = item.title.toLowerCase();
      const type: NotificationType = titleLower.includes("analysis")
        ? "insight"
        : titleLower.includes("account") || titleLower.includes("password")
          ? "account"
          : "alert";
      const isCritical = item.isCritical;
      return {
        id: numericId,
        title: item.title,
        description: item.message,
        type,
        isRead: item.isRead,
        isImportant: flags.isImportant ?? item.isImportant,
        isArchived: flags.isArchived ?? item.isArchived,
        isCritical,
        isTrending: false,
        createdAt: item.createdAt,
        timeLabel: formatDisplayDateTime(item.createdAt),
        categoryLabel:
          type === "insight"
            ? "AI Insight"
            : type === "account"
              ? "Account"
              : "Feedback",
        categoryClasses:
          type === "insight"
            ? "bg-indigo-50 text-indigo-700"
            : type === "account"
              ? "bg-slate-100 text-slate-700"
              : "bg-emerald-50 text-emerald-700",
        icon:
          type === "insight"
            ? "fa-solid fa-wand-magic-sparkles"
            : type === "account"
              ? "fa-regular fa-user"
              : "fa-regular fa-bell",
        iconClasses:
          type === "insight"
            ? "bg-indigo-50 text-indigo-600"
            : type === "account"
              ? "bg-slate-100 text-slate-600"
              : "bg-emerald-50 text-emerald-600",
        highlightBorder: isCritical || !item.isRead,
      };
    });
  }, [rawNotifications, localFlags]);

  const [activeFilter, setActiveFilter] = useState<NotificationFilter>("all");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<NotificationType | "all">("all");
  const [rangeFilter, setRangeFilter] = useState<NotificationRange>("30d");
  const [sort, setSort] = useState<NotificationSort>("newest");
  const [page, setPage] = useState(1);
  const [settings, setSettings] = useState<NotificationSettings>(() => {
    if (typeof window === "undefined") return initialNotificationSettings;
    try {
      const raw = window.localStorage.getItem(USER_NOTIFICATION_SETTINGS_KEY);
      return raw
        ? { ...initialNotificationSettings, ...JSON.parse(raw) }
        : initialNotificationSettings;
    } catch {
      return initialNotificationSettings;
    }
  });
  const [settingsOpen, setSettingsOpen] = useState(false);

  const counts = useMemo<Record<NotificationFilter, number>>(() => {
    const active = notifications.filter(
      (notification) => !notification.isArchived,
    );

    return {
      all: active.length,
      unread: active.filter((notification) => !notification.isRead).length,
      read: active.filter((notification) => notification.isRead).length,
      important: active.filter(
        (notification) => notification.isImportant || notification.isCritical,
      ).length,
      archived: notifications.filter((notification) => notification.isArchived)
        .length,
    };
  }, [notifications]);

  const stats = useMemo(() => {
    const active = notifications.filter(
      (notification) => !notification.isArchived,
    );

    return {
      total: active.length,
      unread: active.filter((notification) => !notification.isRead).length,
      important: active.filter(
        (notification) => notification.isImportant || notification.isCritical,
      ).length,
      today:
        nowMs === null
          ? 0
          : active.filter((notification) =>
              isSameDay(notification.createdAt, nowMs),
            ).length,
    };
  }, [notifications, nowMs]);

  const filteredNotifications = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matches = notifications.filter((notification) => {
      const tabMatch =
        activeFilter === "archived"
          ? notification.isArchived
          : !notification.isArchived &&
            (activeFilter === "all" ||
              (activeFilter === "unread" && !notification.isRead) ||
              (activeFilter === "read" && notification.isRead) ||
              (activeFilter === "important" && notification.isImportant));

      if (!tabMatch) return false;

      const searchText =
        `${notification.title} ${notification.description} ${notification.categoryLabel}`.toLowerCase();
      const searchMatch = !query || searchText.includes(query);
      const typeMatch =
        typeFilter === "all" || notification.type === typeFilter;
      const rangeMatch =
        nowMs === null
          ? true
          : isWithinNotificationRange(
              notification.createdAt,
              rangeFilter,
              nowMs,
            );

      return searchMatch && typeMatch && rangeMatch;
    });

    return [...matches].sort((first, second) => {
      const firstTime = new Date(first.createdAt).getTime();
      const secondTime = new Date(second.createdAt).getTime();

      return sort === "newest"
        ? secondTime - firstTime
        : firstTime - secondTime;
    });
  }, [notifications, activeFilter, search, typeFilter, rangeFilter, sort, nowMs]);

  const total = filteredNotifications.length;
  const totalPages = Math.max(1, Math.ceil(total / NOTIFICATIONS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * NOTIFICATIONS_PER_PAGE;
  const visibleNotifications = filteredNotifications.slice(
    startIndex,
    startIndex + NOTIFICATIONS_PER_PAGE,
  );
  const showingStart = total === 0 ? 0 : startIndex + 1;
  const showingEnd = Math.min(startIndex + NOTIFICATIONS_PER_PAGE, total);

  const handleFilterChange = (filter: NotificationFilter) => {
    setActiveFilter(filter);
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleTypeFilterChange = (value: NotificationType | "all") => {
    setTypeFilter(value);
    setPage(1);
  };

  const handleRangeFilterChange = (value: NotificationRange) => {
    setRangeFilter(value);
    setPage(1);
  };

  const handleSortChange = (value: NotificationSort) => {
    setSort(value);
    setPage(1);
  };

  const handleMarkAllRead = () => {
    void markAllNotificationsRead();
  };

  const handleAction = (id: number, action: NotificationAction) => {
    const target = notifications.find((notification) => notification.id === id);

    if (!target) return;

    switch (action) {
      case "toggle-read":
        if (!target.isRead) {
          void markNotificationRead(String(id));
        } else {
          toggleNotificationReadLocal(String(id));
          toast.success("Marked as unread");
        }
        break;
      case "toggle-important":
        setLocalFlags((prev) => ({
          ...prev,
          [id]: { ...prev[id], isImportant: !target.isImportant },
        }));
        toast.success(
          target.isImportant
            ? "Removed from important"
            : "Marked as important",
        );
        break;
      case "archive":
        setLocalFlags((prev) => ({
          ...prev,
          [id]: { ...prev[id], isArchived: true },
        }));
        if (!target.isRead) {
          void markNotificationRead(String(id));
        }
        toast.success("Notification archived");
        break;
      case "restore":
        setLocalFlags((prev) => ({
          ...prev,
          [id]: { ...prev[id], isArchived: false },
        }));
        toast.success("Notification restored");
        break;
      case "delete":
        void deleteNotification(String(id));
        break;
    }
  };

  const handleSaveSettings = (next: NotificationSettings) => {
    setSettings(next);
    try {
      window.localStorage.setItem(
        USER_NOTIFICATION_SETTINGS_KEY,
        JSON.stringify(next),
      );
    } catch {
      // Ignore storage errors
    }
    setSettingsOpen(false);
    toast.success("Notification settings saved");
  };

  const handleViewDetail = async (notification: NotificationItem) => {
    setSelectedDetail({
      id: notification.id,
      title: notification.title,
      description: notification.description,
      timeLabel: notification.timeLabel,
      categoryLabel: notification.categoryLabel,
      isRead: notification.isRead,
    });
    setIsLoadingDetail(true);
    try {
      const res = await API.get(
        `${endpoints.notifications.details}${notification.id}`,
      );
      const data = res.data?.notification ?? res.data?.data ?? res.data;
      if (data && typeof data === "object") {
        setSelectedDetail({
          id: notification.id,
          title: String(data.title || data.subject || notification.title),
          description: String(
            data.message || data.text || notification.description,
          ),
          timeLabel: data.created_at
            ? formatDisplayDateTime(String(data.created_at))
            : notification.timeLabel,
          categoryLabel: notification.categoryLabel,
          isRead: Boolean(
            data.read_status ?? data.is_read ?? data.read ?? true,
          ),
        });
      }
      if (!notification.isRead) {
        void markNotificationRead(String(notification.id));
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoadingDetail(false);
    }
  };

  const handleResetFilters = () => {
    setActiveFilter("all");
    setSearch("");
    setTypeFilter("all");
    setRangeFilter("7d");
    setSort("newest");
    setPage(1);
  };

  return (
    <main>
      <div id="notifications" className="px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
        <div className="container mx-auto w-full max-w-7xl">
          <NotificationsHeader
            onMarkAllRead={handleMarkAllRead}
            onOpenSettings={() => setSettingsOpen(true)}
          />

          {notificationsError && (
            <div
              role="alert"
              className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
              <p>
                <i className="fa-solid fa-circle-exclamation mr-2" aria-hidden="true"></i>
                {notificationsError}
              </p>
              <button
                type="button"
                onClick={() => void refreshNotifications()}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-700">
                Retry
              </button>
            </div>
          )}

          <NotificationStats stats={stats} />

          <NotificationsToolbar
            activeFilter={activeFilter}
            counts={counts}
            search={search}
            typeFilter={typeFilter}
            rangeFilter={rangeFilter}
            sort={sort}
            onFilterChange={handleFilterChange}
            onSearchChange={handleSearchChange}
            onTypeFilterChange={handleTypeFilterChange}
            onRangeFilterChange={handleRangeFilterChange}
            onSortChange={handleSortChange}
          />

          <div id="notificationsList">
            {isLoadingNotifications && notifications.length === 0 ? (
              <div className="rounded-2xl border border-slate-100 bg-white px-5 py-12 text-center text-sm text-slate-400">
                <i className="fa-solid fa-spinner fa-spin mr-2 text-indigo-600" aria-hidden="true"></i>
                Loading notifications...
              </div>
            ) : visibleNotifications.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-5 py-12 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 text-xl text-slate-400">
                  <i className="fa-regular fa-bell-slash" aria-hidden="true"></i>
                </span>

                <h3 className="mt-4 text-sm font-bold text-slate-800">
                  No notifications found
                </h3>

                <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-500">
                  Try a different search term, notification type or date range
                  to see more notifications.
                </p>

                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-4 inline-flex cursor-pointer items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700">
                  <i
                    className="fa-solid fa-rotate-left mr-2"
                    aria-hidden="true"></i>
                  Reset Filters
                </button>
              </div>
            ) : (
              visibleNotifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={(e) => {
                    const target = e.target as HTMLElement;
                    if (target.closest("button") || target.closest('[role="menu"]')) {
                      return;
                    }
                    void handleViewDetail(notification);
                  }}
                  className="cursor-pointer"
                >
                  <NotificationCard
                    notification={notification}
                    onAction={handleAction}
                  />
                </div>
              ))
            )}
          </div>

          <NotificationsPagination
            page={currentPage}
            totalPages={totalPages}
            total={total}
            showingStart={showingStart}
            showingEnd={showingEnd}
            onPageChange={setPage}
          />
        </div>
      </div>

      {selectedDetail && (
        <div
          className="ui-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedDetail(null)}
        >
          <div
            className="ui-modal-panel w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-md bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                  {selectedDetail.categoryLabel}
                </span>
                <h2 className="mt-2 text-lg font-bold text-slate-900">
                  {selectedDetail.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDetail(null)}
                aria-label="Close notification details"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            </div>

            {isLoadingDetail ? (
              <div className="py-6 text-center text-xs text-slate-400">
                <i className="fa-solid fa-spinner fa-spin mr-2 text-indigo-600" aria-hidden="true"></i>
                Loading notification details...
              </div>
            ) : (
              <p className="text-sm leading-6 text-slate-600">
                {selectedDetail.description}
              </p>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">
              <span>
                <i className="fa-regular fa-clock mr-1.5" aria-hidden="true"></i>
                {selectedDetail.timeLabel}
              </span>
              <button
                type="button"
                onClick={() => setSelectedDetail(null)}
                className="cursor-pointer rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {settingsOpen && (
        <NotificationSettingsModal
          settings={settings}
          onClose={() => setSettingsOpen(false)}
          onSave={handleSaveSettings}
        />
      )}
    </main>
  );
}
