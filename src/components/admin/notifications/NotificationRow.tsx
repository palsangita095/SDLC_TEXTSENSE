"use client";

import { useEffect, useRef, useState } from "react";
import { notificationCategoryStyles } from "@/data/admin/notifications";
import { formatNotificationTime } from "@/services/helpers/notification.helper";
import type {
  NotificationRecord,
  NotificationRowAction,
} from "@/type/type/notification.type";

interface NotificationRowProps {
  notification: NotificationRecord;
  nowMs: number;
  selected: boolean;
  onSelectChange: (id: string, selected: boolean) => void;
  onAction: (id: string, action: NotificationRowAction) => void;
}

interface RowMenuAction {
  action: NotificationRowAction;
  label: string;
  icon: string;
  danger?: boolean;
}

export default function NotificationRow({
  notification,
  nowMs,
  selected,
  onSelectChange,
  onAction,
}: NotificationRowProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const style = notificationCategoryStyles[notification.category];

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

    document.addEventListener("click", onDocumentClick);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("click", onDocumentClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const rowVariant = notification.isArchived
    ? "border-[#E2E5EC] bg-white hover:bg-[#F7F8FC]"
    : !notification.isRead && notification.isCritical
      ? "border-[#FECACA] bg-[#FEF2F2]/60 hover:shadow-sm"
      : !notification.isRead
        ? `${style.unreadBorderClasses} ${style.unreadBackgroundClasses} hover:shadow-sm`
        : "border-[#E2E5EC] bg-white hover:bg-[#F7F8FC]";

  const menuActions: RowMenuAction[] = [
    {
      action: "toggle-read",
      label: notification.isRead ? "Mark as unread" : "Mark as read",
      icon: notification.isRead
        ? "fa-regular fa-envelope"
        : "fa-solid fa-check",
    },
    {
      action: "toggle-important",
      label: notification.isImportant
        ? "Remove important"
        : "Mark important",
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
          label: "Archive",
          icon: "fa-solid fa-box-archive",
        },
    {
      action: "delete",
      label: "Delete",
      icon: "fa-regular fa-trash-can",
      danger: true,
    },
  ];

  return (
    <div
      data-notification
      className={`mb-3 flex flex-col justify-between rounded-xl border p-4 transition lg:flex-row lg:items-center ${rowVariant}`}>
      <div className="flex min-w-0 items-start">
        <input
          type="checkbox"
          checked={selected}
          onChange={(event) =>
            onSelectChange(notification.id, event.target.checked)
          }
          aria-label={`Select ${notification.title}`}
          className="notification-checkbox mr-3 mt-1.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#4338CA] text-[#4338CA] focus:ring-[#4338CA]"
        />

        <div
          className={`mr-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.iconWrapClasses}`}>
          <i className={notification.icon ?? style.icon}></i>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center">
            <h4
              className={`mr-2 text-sm text-[#111827] ${
                notification.isRead ? "font-semibold" : "font-bold"
              }`}>
              {!notification.isRead && <span className="sr-only">Unread: </span>}
              {notification.title}
            </h4>

            {notification.isCritical && (
              <span className="rounded bg-[#DC2626] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                Critical
              </span>
            )}

            {notification.isImportant && (
              <span
                className="ml-2 inline-flex items-center text-[10px] text-amber-500"
                title="Marked as important">
                <i className="fa-solid fa-star" aria-hidden="true"></i>
                <span className="sr-only">Marked as important</span>
              </span>
            )}
          </div>

          <p className="mt-0.5 text-xs text-[#64748B]">
            {notification.message}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end lg:mt-0 lg:ml-4 lg:shrink-0">
        <span
          className={`mr-3 rounded-full px-3 py-1 text-xs font-semibold ${style.badgeClasses}`}>
          {notification.category}
        </span>

        <span className="mr-3 whitespace-nowrap text-xs text-[#64748B]">
          {formatNotificationTime(notification.createdAt, nowMs)}
        </span>

        {!notification.isRead && (
          <span
            className={`mr-3 h-2 w-2 shrink-0 rounded-full ${style.dotClasses}`}
            aria-hidden="true"></span>
        )}

        <div ref={menuRef} className="relative">
          <button
            type="button"
            className="moreBtn text-slate-400 hover:text-slate-700"
            aria-label={`More options for ${notification.title}`}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}>
            <i className="fa-solid fa-ellipsis"></i>
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-full z-20 mt-2 w-52 rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg">
              {menuActions.map((item) => (
                <button
                  key={item.action}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onAction(notification.id, item.action);
                    setMenuOpen(false);
                  }}
                  className={`flex w-full items-center rounded-md px-3 py-2 text-left text-xs font-medium transition ${
                    item.danger
                      ? "text-red-600 hover:bg-red-50"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}>
                  <i className={`${item.icon} mr-2 w-4 text-center`}></i>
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
