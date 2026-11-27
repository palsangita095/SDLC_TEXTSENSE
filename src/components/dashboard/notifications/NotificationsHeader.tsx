"use client";

interface NotificationsHeaderProps {
  onMarkAllRead: () => void;
  onOpenSettings: () => void;
}

export default function NotificationsHeader({
  onMarkAllRead,
  onOpenSettings,
}: NotificationsHeaderProps) {
  return (
    <div className="mb-7 flex flex-wrap items-start justify-between">
      <div className="mb-4 w-full lg:mb-0 lg:w-auto">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Notifications
        </h1>

        <p className="pt-1.5 text-xs text-slate-500 sm:text-sm">
          Stay updated with important feedback alerts, AI insights and account
          activities.
        </p>
      </div>

      <div className="flex flex-wrap items-center -mx-1.5">
        <div className="mb-2 px-1.5 sm:mb-0">
          <button
            type="button"
            id="markAllReadBtn"
            onClick={onMarkAllRead}
            className="inline-flex cursor-pointer items-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50">
            <i
              className="fa-solid fa-check-double mr-2 text-slate-500"
              aria-hidden="true"></i>
            <span>Mark All as Read</span>
          </button>
        </div>

        <div className="px-1.5">
          <button
            type="button"
            id="notificationSettingsBtn"
            onClick={onOpenSettings}
            className="inline-flex cursor-pointer items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700">
            <i className="fa-solid fa-gear mr-2" aria-hidden="true"></i>
            <span>Notification Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
