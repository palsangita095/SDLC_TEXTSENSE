import type { Metadata } from "next";
import NotificationsDashboard from "@/components/admin/notifications/NotificationsDashboard";

export const metadata: Metadata = {
  title: "Notifications | TEXTSENSE",
};

export default function NotificationsPage() {
  return <NotificationsDashboard />;
}
