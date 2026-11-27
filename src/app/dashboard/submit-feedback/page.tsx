import type { Metadata } from "next";
import SubmitFeedbackPage from "@/components/dashboard/submit-feedback/SubmitFeedbackPage";

export const metadata: Metadata = {
  title: "Submit Feedback | TEXTSENSE",
};

export default function DashboardSubmitFeedbackPage() {
  return <SubmitFeedbackPage />;
}
