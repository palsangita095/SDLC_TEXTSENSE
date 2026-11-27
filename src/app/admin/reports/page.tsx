import type { Metadata } from "next";
import ReportsDashboard from "@/components/admin/reports/ReportsDashboard";

export const metadata: Metadata = {
  title: "Reports | TEXTSENSE",
};

export default function ReportsPage() {
  return <ReportsDashboard />;
}
