"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import InitialAvatar from "@/components/common/InitialAvatar";
import useHasMounted from "@/hooks/useHasMounted";
import useNotificationCenter from "@/hooks/useNotificationCenter";
import { useAppSeletor } from "@/services/helpers/redux";

const pageMeta: Record<
  string,
  { breadcrumb: string; title: string; subtitle?: string }
> = {
  "/admin/dashboard": { breadcrumb: "Dashboard / Overview", title: "Dashboard Overview" },
  "/admin/users": { breadcrumb: "Users / Management", title: "User Management" },
  "/admin/profile": {
    breadcrumb: "Admin / Profile",
    title: "Profile",
    subtitle: "View account details, feedback activity and admin controls.",
  },
  "/admin/settings": { breadcrumb: "System / Settings", title: "System Settings" },
  "/admin/analytics": {
    breadcrumb: "Admin / Analytics / Analytics Overview",
    title: "Analytics Overview",
    subtitle: "Explore customer sentiment, discover emerging topics and turn feedback into actionable insights.",
  },
  "/admin/keywords": {
    breadcrumb: "Admin / Keywords & Topics",
    title: "Keywords & Topics",
  },
  "/admin/feedback": { breadcrumb: "Dashboard / Feedback", title: "Feedback Management" },
  "/admin/reports": {
    breadcrumb: "Dashboard / Reports",
    title: "Reports",
    subtitle: "Generate, schedule, and export feedback reports.",
  },
  "/admin/notifications": {
    breadcrumb: "Dashboard / Notifications",
    title: "Notifications",
  },
  "/admin/categories": {
    breadcrumb: "Admin / Categories",
    title: "Categories Management",
    subtitle: "Organize feedback categories for consistent analysis.",
  },
  "/admin/articles": {
    breadcrumb: "Admin / Content & Articles",
    title: "Content Management",
    subtitle: "Create, organize, and manage your platform content.",
  },
  "/admin/articles/create": {
    breadcrumb: "Admin / Content & Articles / Create Content",
    title: "Create New Content",
    subtitle: "Create, edit and publish content for your platform.",
  },
};

interface HeaderProps {
  onOpenSidebar: () => void;
  onLogout: () => void;
}

export default function Header({ onOpenSidebar, onLogout }: HeaderProps) {
  const pathname = usePathname();
  const hasMounted = useHasMounted();
  const user = useAppSeletor((state) => state.auth.user);
  const { notifications } = useNotificationCenter();
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const dropdownWrapRef = useRef<HTMLDivElement>(null);

  const unreadNotifications = notifications.filter(
    (notification) => !notification.isArchived && !notification.isRead,
  ).length;

  const meta = pageMeta[pathname] ?? pageMeta["/admin/dashboard"];
  const currentUser = hasMounted ? user : null;
  const displayName =
    currentUser?.name?.trim() || currentUser?.username?.trim() || "Admin User";
  const roleLabel =
    currentUser?.role === "SUPER_USER"
      ? "Super Admin"
      : currentUser?.role === "REACT_ADMIN"
        ? "Admin"
        : currentUser?.role === "REACT_USER"
          ? "User"
          : "Super Admin";

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      if (!dropdownWrapRef.current?.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-[76px] w-full flex-wrap items-center justify-between px-3 py-3 sm:px-6 xl:px-8">
        <div className="flex min-w-0 items-center">
          <button
            onClick={onOpenSidebar}
            className="mr-3 rounded-lg px-3 py-2 text-lg text-slate-700 lg:hidden"
            aria-label="Open sidebar">
            <i className="fa-solid fa-bars"></i>
          </button>

          <div className="min-w-0">
            <p className="text-xs text-slate-500 sm:text-sm">{meta.breadcrumb}</p>
            <h2 className="truncate text-lg font-bold sm:text-2xl">{meta.title}</h2>
            {meta.subtitle && (
              <p className="mt-0.5 hidden truncate text-xs text-slate-500 sm:block">
                {meta.subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="mt-3 flex w-full flex-wrap items-center sm:mt-0 sm:w-auto">
          <label
            className={`relative mb-2 mr-2 min-w-0 flex-1 sm:mb-0 sm:w-56 sm:flex-none ${
              pathname === "/admin/analytics" ? "lg:w-80" : "lg:w-64"
            }`}>
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"></i>
            <input
              type="search"
              placeholder={
                pathname === "/admin/analytics"
                  ? "Search feedback, insights or topics..."
                  : pathname === "/admin/reports"
                    ? "Search reports..."
                    : pathname === "/admin/notifications"
                      ? "Search notifications..."
                      : pathname === "/admin/categories"
                        ? "Search categories..."
                        : pathname === "/admin/articles" ||
                            pathname === "/admin/articles/create"
                          ? "Search anything..."
                          : "Search feedback, users..."
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm outline-none focus:border-indigo-500"
            />
          </label>

          <Link
            href="/admin/notifications"
            className="relative mb-2 mr-2 rounded-xl border border-slate-200 px-4 py-3 text-slate-500 transition hover:border-indigo-300 hover:text-indigo-600 sm:mb-0"
            aria-label={`Notifications${
              unreadNotifications > 0
                ? `, ${unreadNotifications} unread`
                : ""
            }`}>
            <i className="fa-regular fa-bell"></i>
            {hasMounted && unreadNotifications > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {unreadNotifications}
              </span>
            )}
          </Link>

          <div ref={dropdownWrapRef} className="relative hidden items-center border-l border-slate-200 pl-4 md:flex">
            <button
              type="button"
              onClick={() => setDropdownOpen((value) => !value)}
              className="flex cursor-pointer items-center rounded-xl py-1 pr-1 transition hover:bg-slate-50"
              aria-expanded={dropdownOpen}
              aria-haspopup="menu">
              <InitialAvatar
                name={displayName}
                sizeClass="h-10 w-10 mr-3"
                textClass="text-sm"
                title={displayName}
              />

              <div className="text-left">
                <p className="text-sm font-semibold text-slate-900">{displayName}</p>
                <p className="text-xs text-slate-500">{roleLabel}</p>
              </div>

              <i
                className={`fa-solid fa-chevron-down ml-4 text-slate-500 transition-transform duration-300 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}></i>
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                className="ui-dropdown-enter absolute right-0 top-full z-50 mt-3 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setDropdownOpen(false);
                    onLogout();
                  }}
                  className="flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left text-sm font-medium text-red-500 transition hover:bg-red-50">
                  <i className="fa-solid fa-right-from-bracket mr-2.5"></i> Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
