import type { Metadata } from "next";
import NotificationsPage from "@/components/dashboard/notifications/NotificationsPage";

export const metadata: Metadata = {
  title: "Notifications | TEXTSENSE",
};

export default function DashboardNotificationsPage() {
  return <NotificationsPage />;
}
