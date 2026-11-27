"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import InitialAvatar from "@/components/common/InitialAvatar";
import { formatDisplayDateTime } from "@/services/helpers/userDisplay.helper";
import { useDashboard } from "./dashboard-context";

interface DashboardTopbarProps {
  onOpenSidebar: () => void;
  onOpenNotifications: () => void;
  notificationsOpen: boolean;
  onCloseNotifications: () => void;
}

export default function DashboardTopbar({
  onOpenSidebar,
  onOpenNotifications,
  notificationsOpen,
  onCloseNotifications,
}: DashboardTopbarProps) {
  const {
    query,
    setQuery,
    notifications,
    unreadCount,
    profile,
    isLoadingNotifications,
    markAllNotificationsRead,
    logout,
  } = useDashboard();

  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  useEffect(() => {
    if (!notificationsOpen && !profileDropdownOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        notificationsOpen &&
        !notificationRef.current?.contains(event.target as Node)
      ) {
        onCloseNotifications();
      }
      if (
        profileDropdownOpen &&
        !profileRef.current?.contains(event.target as Node)
      ) {
        setProfileDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [notificationsOpen, profileDropdownOpen, onCloseNotifications]);

  const recentNotifications = notifications
    .filter((n) => !n.isArchived)
    .slice(0, 4);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container mx-auto flex min-h-[76px] min-w-0 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center">
            <button
              type="button"
              onClick={onOpenSidebar}
              className="mr-4 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-600 md:hidden"
              aria-label="Open sidebar">
              <i className="fa-solid fa-bars" aria-hidden="true"></i>
            </button>

            <div className="relative w-full min-w-0 max-w-md">
              <label htmlFor="dashboardSearch" className="sr-only">
                Search feedback, insights or topics
              </label>

              <i
                className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400"
                aria-hidden="true"></i>

              <input
                type="search"
                id="dashboardSearch"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search feedback, insights or topics..."
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-xs outline-none transition focus:border-[#493BD0] focus:bg-white sm:text-sm"
              />
            </div>
          </div>

          <div className="ml-3 flex shrink-0 items-center">
            <div className="mr-3 hidden items-center rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 lg:flex">
              <span className="mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
              System Active
            </div>

            <div ref={notificationRef} className="relative flex items-center">
              <button
                type="button"
                onClick={() =>
                  notificationsOpen
                    ? onCloseNotifications()
                    : onOpenNotifications()
                }
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                className="relative mr-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-indigo-300 hover:bg-slate-50 hover:text-indigo-600">
                <i className="fa-regular fa-bell text-base" aria-hidden="true"></i>
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div
                  className="ui-dropdown-enter fixed left-4 right-4 top-[84px] z-50 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-3 sm:w-80"
                  aria-label="Notifications">
                  <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                    <p className="text-sm font-bold text-slate-900">Notifications</p>
                    <div className="flex items-center gap-2">
                      {unreadCount > 0 && (
                        <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-600">
                          {unreadCount} unread
                        </span>
                      )}
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={() => void markAllNotificationsRead()}
                          className="cursor-pointer text-[11px] font-semibold text-indigo-600 hover:underline">
                          Mark all read
                        </button>
                      )}
                    </div>
                  </div>

                  {isLoadingNotifications && recentNotifications.length === 0 ? (
                    <div className="px-4 py-6 text-center text-xs text-slate-400">
                      Loading notifications...
                    </div>
                  ) : recentNotifications.length === 0 ? (
                    <div className="px-4 py-6 text-center text-xs text-slate-500">
                      No notifications right now.
                    </div>
                  ) : (
                    <ul className="divide-y divide-slate-100">
                      {recentNotifications.map((notification) => (
                        <li key={notification.id} className="flex gap-3 px-4 py-3.5">
                          <span
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                              notification.isRead
                                ? "bg-slate-100 text-slate-500"
                                : "bg-indigo-50 text-indigo-600"
                            }`}>
                            <i className="fa-regular fa-bell text-sm" aria-hidden="true"></i>
                          </span>

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-bold text-slate-800">
                              {notification.title}
                            </p>
                            <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-slate-500">
                              {notification.message}
                            </p>
                            <p className="mt-1 text-[10px] text-slate-400">
                              {formatDisplayDateTime(notification.createdAt)}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  <Link
                    href="/dashboard/notifications"
                    onClick={onCloseNotifications}
                    className="block w-full border-t border-slate-100 px-4 py-3 text-center text-xs font-semibold text-indigo-600 transition hover:bg-slate-50">
                    View all notifications
                  </Link>
                </div>
              )}
            </div>

            <div
              ref={profileRef}
              className="relative flex items-center border-l border-slate-200 pl-3 sm:pl-4">
              <button
                type="button"
                onClick={() => setProfileDropdownOpen((prev) => !prev)}
                className="flex cursor-pointer items-center rounded-xl py-1 pr-1 transition hover:bg-slate-50"
                aria-expanded={profileDropdownOpen}
                aria-haspopup="menu">
                <InitialAvatar
                  name={profile.name}
                  sizeClass="h-10 w-10 sm:mr-3"
                  textClass="text-sm"
                  title={profile.name}
                />

                <div className="hidden text-left sm:block">
                  <p className="max-w-[140px] truncate text-sm font-semibold text-slate-900">
                    {profile.name}
                  </p>
                </div>

                <i
                  className={`fa-solid fa-chevron-down ml-2 text-xs text-slate-500 transition-transform duration-300 sm:ml-3 ${
                    profileDropdownOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"></i>
              </button>

              {profileDropdownOpen && (
                <div
                  role="menu"
                  className="ui-dropdown-enter absolute right-0 top-full z-50 mt-3 w-44 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileDropdownOpen(false);
                      void logout();
                    }}
                    className="flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left text-sm font-medium text-red-500 transition hover:bg-red-50">
                    <i className="fa-solid fa-right-from-bracket mr-2.5" aria-hidden="true"></i>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
