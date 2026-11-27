"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDashboard } from "./dashboard-context";

interface DashboardSidebarProps {
  open: boolean;
  onClose: () => void;
}

const linkBase = "flex w-full items-center rounded-xl px-4 py-3 text-sm transition";
const activeLink =
  "bg-[#493BD0] font-semibold text-white shadow-lg shadow-indigo-950/30";
const inactiveLink =
  "font-medium text-slate-300 hover:bg-white/10 hover:text-white";

export default function DashboardSidebar({
  open,
  onClose,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const { unreadCount, logout } = useDashboard();

  const dashboardActive = pathname === "/dashboard";
  const submitFeedbackActive = pathname === "/dashboard/submit-feedback";
  const historyActive = pathname === "/dashboard/feedback-history";
  const notificationsActive = pathname === "/dashboard/notifications";

  return (
    <aside
      id="sidebar"
      className={`sidebar-scroll fixed inset-y-0 left-0 z-50 flex h-screen w-[280px] max-w-[85vw] -translate-x-full flex-col overflow-y-auto bg-[#11162F] px-4 pb-5 pt-4 text-white shadow-2xl transition-transform duration-300 ease-in-out md:sticky md:top-0 md:h-screen md:w-[280px] md:max-w-none md:shrink-0 md:translate-x-0 ${
        open ? "translate-x-0" : ""
      }`}>
      <div className="mb-8 flex items-center gap-2 px-2">
        <Link
          href="/dashboard"
          onClick={onClose}
          className="flex min-w-0 items-center gap-2">
          <Image
            src="/assets/images/home_page/small-logo.png"
            alt="TEXTSENSE Logo"
            width={40}
            height={40}
            priority
            className="h-10 w-10 shrink-0 rounded-xl object-contain"
          />

          <span className="text-xl font-extrabold tracking-wide text-white">TEXTSENSE</span>
        </Link>

        <button
          type="button"
          onClick={onClose}
          className="ml-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white md:hidden"
          aria-label="Close sidebar">
          <i className="fa-solid fa-xmark text-lg" aria-hidden="true"></i>
        </button>
      </div>

      <nav className="space-y-1">
        <Link
          href="/dashboard"
          onClick={onClose}
          aria-current={dashboardActive ? "page" : undefined}
          className={`sidebar-link ${linkBase} ${
            dashboardActive ? activeLink : inactiveLink
          }`}>
          <i
            className={`fa-solid fa-house mr-2 w-5 text-center text-base ${
              dashboardActive ? "" : "text-slate-400"
            }`}
            aria-hidden="true"></i>
          <span>Dashboard</span>
        </Link>

        <Link
          href="/dashboard/submit-feedback"
          onClick={onClose}
          aria-current={submitFeedbackActive ? "page" : undefined}
          className={`sidebar-link ${linkBase} ${
            submitFeedbackActive ? activeLink : inactiveLink
          }`}>
          <i
            className={`fa-solid fa-plus mr-2 w-5 text-center text-base ${
              submitFeedbackActive ? "" : "text-slate-400"
            }`}
            aria-hidden="true"></i>
          <span>Submit Feedback</span>
        </Link>

        <Link
          href="/dashboard/feedback-history"
          onClick={onClose}
          aria-current={historyActive ? "page" : undefined}
          className={`sidebar-link ${linkBase} ${
            historyActive ? activeLink : inactiveLink
          }`}>
          <i
            className={`fa-regular fa-clock mr-2 w-5 text-center text-base ${
              historyActive ? "" : "text-slate-400"
            }`}
            aria-hidden="true"></i>
          <span>Feedback History</span>
        </Link>
      </nav>

      <p className="mb-3 mt-8 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
        Account
      </p>

      <nav className="space-y-1">
        <Link
          href="/dashboard/notifications"
          onClick={onClose}
          aria-current={notificationsActive ? "page" : undefined}
          className={`sidebar-link ${linkBase} ${
            notificationsActive ? activeLink : inactiveLink
          } justify-between`}>
          <span className="flex items-center">
            <i
              className={`fa-regular fa-bell mr-2 w-5 text-center text-base ${
                notificationsActive ? "" : "text-slate-400"
              }`}
              aria-hidden="true"></i>
            Notifications
          </span>

          {unreadCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">
              {unreadCount}
            </span>
          )}
        </Link>
      </nav>

      <div className="mt-auto border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={logout}
          className="flex w-full cursor-pointer items-center rounded-xl px-4 py-3 text-left text-sm font-medium text-rose-300 transition hover:bg-rose-500/15 hover:text-rose-200">
          <i
            className="fa-solid fa-arrow-right-from-bracket mr-2.5 w-5 text-center text-base"
            aria-hidden="true"></i>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
