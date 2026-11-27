"use client";

interface NotificationsPageHeaderProps {
  unreadCount: number;
  isHydrated: boolean;
  onOpenSettings: () => void;
  onMarkAllRead: () => void;
}

export default function NotificationsPageHeader({
  unreadCount,
  isHydrated,
  onOpenSettings,
  onMarkAllRead,
}: NotificationsPageHeaderProps) {
  const markAllDisabled = !isHydrated || unreadCount === 0;

  return (
    <section className="mb-7">
      <div className="flex flex-col justify-between lg:flex-row lg:items-center">
        <div>
          <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
            Notifications
          </h2>

          <p className="mt-2 text-sm text-[#64748B]">
            Stay on top of feedback, reports, users and system events.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center lg:mt-0">
          <button
            type="button"
            onClick={onOpenSettings}
            className="mr-2 rounded-xl border border-[#E2E5EC] bg-white px-4 py-3 text-sm font-semibold text-[#111827] transition hover:border-[#4338CA] hover:bg-[#F5F3FF]">
            <i className="fa-solid fa-gear mr-2 text-[#64748B]"></i>
            Notification Settings
          </button>

          <button
            type="button"
            onClick={onMarkAllRead}
            disabled={markAllDisabled}
            className="mt-2 rounded-xl bg-[#4338CA] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#3730A3] disabled:cursor-not-allowed disabled:opacity-50 sm:mt-0">
            <i className="fa-solid fa-check-double mr-2"></i>
            Mark All as Read
          </button>
        </div>
      </div>
    </section>
  );
}
