"use client";

import { useEffect, useRef, useState } from "react";
import type {
  NotificationAction,
  NotificationItem,
} from "./notificationsData";

interface NotificationCardProps {
  notification: NotificationItem;
  onAction: (id: number, action: NotificationAction) => void;
}

interface MenuAction {
  action: NotificationAction;
  label: string;
  icon: string;
}

export default function NotificationCard({
  notification,
  onAction,
}: NotificationCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const onDocumentClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", onDocumentClick);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onDocumentClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const actions: MenuAction[] = [
    {
      action: "toggle-read",
      label: notification.isRead ? "Mark as unread" : "Mark as read",
      icon: notification.isRead ? "fa-regular fa-envelope" : "fa-solid fa-check",
    },
    {
      action: "toggle-important",
      label: notification.isImportant
        ? "Remove from important"
        : "Mark as important",
      icon: "fa-solid fa-star",
    },
    notification.isArchived
      ? {
          action: "restore",
          label: "Restore notification",
          icon: "fa-solid fa-rotate-left",
        }
      : {
          action: "archive",
          label: "Archive notification",
          icon: "fa-solid fa-box-archive",
        },
    {
      action: "delete",
      label: "Delete notification",
      icon: "fa-regular fa-trash-can",
    },
  ];

  return (
    <div
      data-status={notification.isRead ? "read" : "unread"}
      data-important={notification.isImportant}
      data-type={notification.type}
      data-date={notification.createdAt}
      className={`notification-card relative mb-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-xs transition hover:shadow-sm ${
        notification.highlightBorder ? "border-l-4 border-l-rose-500" : ""
      }`}>
      <div className="flex items-start justify-between">
        <div className="flex min-w-0 flex-1 items-start">
          <span
            className={`mr-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${notification.iconClasses}`}>
            <i
              className={`${notification.icon} text-sm`}
              aria-hidden="true"></i>
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center">
              <h3
                className={`text-sm font-bold text-slate-900 ${
                  notification.isCritical || notification.isTrending
                    ? "mr-2.5"
                    : ""
                }`}>
                {notification.title}
              </h3>

              {notification.isCritical && (
                <span className="rounded bg-rose-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  Critical
                </span>
              )}

              {notification.isTrending && (
                <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700">
                  Trending
                </span>
              )}
            </div>

            <p className="mt-1 text-xs text-slate-500">
              {notification.description}
            </p>

            <div className="mt-3 flex flex-wrap items-center text-[11px] text-slate-400">
              <span className="mr-3 inline-flex items-center">
                <i
                  className="fa-regular fa-clock mr-1"
                  aria-hidden="true"></i>
                <span>{notification.timeLabel}</span>
              </span>

              <span
                className={`mr-3 rounded px-2 py-0.5 text-[10px] font-semibold ${notification.categoryClasses}`}>
                {notification.categoryLabel}
              </span>

              {notification.isRead ? (
                <span className="notif-read-badge inline-flex items-center text-slate-400">
                  <i
                    className="fa-solid fa-check mr-1 text-[10px] text-emerald-500"
                    aria-hidden="true"></i>
                  <span>Read</span>
                </span>
              ) : (
                <span className="notif-unread-badge inline-flex items-center font-semibold text-indigo-600">
                  <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-indigo-600"></span>
                  <span>Unread</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={`Options for ${notification.title}`}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            className="notif-action-btn ml-3 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
            <i
              className="fa-solid fa-ellipsis-vertical text-xs"
              aria-hidden="true"></i>
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-full z-20 mt-2 w-52 rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg">
              {actions.map((item) => (
                <button
                  key={item.action}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onAction(notification.id, item.action);
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center rounded-md px-3 py-2 text-left text-xs font-medium text-slate-600 transition hover:bg-slate-100">
                  <i
                    className={`${item.icon} mr-2 w-4 text-center`}
                    aria-hidden="true"></i>
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
