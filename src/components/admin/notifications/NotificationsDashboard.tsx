"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import useCurrentTime from "@/hooks/useCurrentTime";
import useNotificationCenter from "@/hooks/useNotificationCenter";
import { getNotificationStats } from "@/services/helpers/notification.helper";
import type { NotificationPreferences } from "@/type/type/notification.type";
import NotificationCenterCard from "./NotificationCenterCard";
import NotificationSettingsModal from "./NotificationSettingsModal";
import NotificationStatsCards from "./NotificationStatsCards";
import NotificationsPageHeader from "./NotificationsPageHeader";

export default function NotificationsDashboard() {
  const {
    notifications,
    preferences,
    isHydrated,
    updateNotification,
    markRead,
    markAllRead,
    archiveNotifications,
    restoreNotifications,
    deleteNotifications,
    savePreferences,
  } = useNotificationCenter();
  const nowMs = useCurrentTime();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const stats = useMemo(
    () => getNotificationStats(notifications, nowMs),
    [notifications, nowMs],
  );

  const handleMarkAllRead = () => {
    markAllRead();
    toast.success("All notifications marked as read");
  };

  const handleSavePreferences = (next: NotificationPreferences) => {
    savePreferences(next);
    setSettingsOpen(false);
    toast.success("Notification preferences saved");
  };

  return (
    <main className="min-h-screen min-w-0 flex-1 overflow-x-hidden bg-[#F6F7FB] px-4 py-6 sm:px-5 lg:px-8">
      <NotificationsPageHeader
        unreadCount={stats.unread}
        isHydrated={isHydrated}
        onOpenSettings={() => setSettingsOpen(true)}
        onMarkAllRead={handleMarkAllRead}
      />

      <NotificationStatsCards stats={stats} isHydrated={isHydrated} />

      <NotificationCenterCard
        notifications={notifications}
        stats={stats}
        isHydrated={isHydrated}
        nowMs={nowMs}
        onUpdate={updateNotification}
        onMarkRead={markRead}
        onArchive={archiveNotifications}
        onRestore={restoreNotifications}
        onDelete={deleteNotifications}
      />

      {settingsOpen && (
        <NotificationSettingsModal
          preferences={preferences}
          onClose={() => setSettingsOpen(false)}
          onSave={handleSavePreferences}
        />
      )}
    </main>
  );
}
