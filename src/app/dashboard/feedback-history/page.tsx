import type { Metadata } from "next";
import FeedbackHistoryPage from "@/components/dashboard/feedback-history/FeedbackHistoryPage";

export const metadata: Metadata = {
  title: "Feedback History | TEXTSENSE",
};

export default function DashboardFeedbackHistoryPage() {
  return <FeedbackHistoryPage />;
}
