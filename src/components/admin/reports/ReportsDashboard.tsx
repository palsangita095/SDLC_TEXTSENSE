"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  buildCustomRangeData,
  initialReportPageStats,
  initialReports,
  initialSchedules,
  reportRangeData,
} from "@/data/admin/reportPage";
import type {
  ReportChartRange,
  ReportPageRecord,
  ReportPageSchedule,
  ReportPageStats,
} from "@/data/admin/reportPage";
import {
  exportReportPage,
  exportReportsData,
} from "@/lib/reportPageExport";
import ChartStatesSection from "./ChartStatesSection";
import ConfirmDialog from "./ConfirmDialog";
import FeedbackPerformanceOverview from "./FeedbackPerformanceOverview";
import GenerateReportForm from "./GenerateReportForm";
import type { GenerateReportDraft } from "./GenerateReportForm";
import RecentReportsSection from "./RecentReportsSection";
import ReportsPageHeader from "./ReportsPageHeader";
import ReportStatsCards from "./ReportStatsCards";
import ScheduleReportModal from "./ScheduleReportModal";
import type { ScheduleModalDraft } from "./ScheduleReportModal";
import ScheduledReportsSection from "./ScheduledReportsSection";
import ScheduleShowcaseSection from "./ScheduleShowcaseSection";
import type { ShowcaseScheduleDraft } from "./ScheduleShowcaseSection";
import ScheduleStatesSection from "./ScheduleStatesSection";
import SentimentTrendsSection from "./SentimentTrendsSection";
import UiStatesSection from "./UiStatesSection";

function createId(prefix: string): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatToday(): string {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function ReportsDashboard() {
  const [reports, setReports] = useState<ReportPageRecord[]>(initialReports);
  const [schedules, setSchedules] =
    useState<ReportPageSchedule[]>(initialSchedules);
  const [stats, setStats] = useState<ReportPageStats>(initialReportPageStats);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [reportsResetKey, setReportsResetKey] = useState(0);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [deleteReportTarget, setDeleteReportTarget] =
    useState<ReportPageRecord | null>(null);
  const [deleteScheduleTarget, setDeleteScheduleTarget] =
    useState<ReportPageSchedule | null>(null);
  const [chartRange, setChartRange] = useState<ReportChartRange>("30");
  const [customStart, setCustomStart] = useState("2026-10-24");
  const [customEnd, setCustomEnd] = useState("2026-11-22");
  const [rangeError, setRangeError] = useState("");

  const chartData =
    chartRange === "custom"
      ? buildCustomRangeData(customStart, customEnd)
      : reportRangeData[chartRange];

  const scrollToGenerate = () => {
    document
      .getElementById("generateReportSection")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToReports = () => {
    document
      .getElementById("recentReportsSection")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleExportData = () => {
    exportReportsData(reports);
    toast.success("Reports data exported");
  };

  const handleGenerate = async (draft: GenerateReportDraft) => {
    const result = await exportReportPage({
      name: draft.name,
      type: draft.type,
      dateRange: draft.dateRange,
      format: draft.format,
      generatedOn: formatToday(),
    });

    const report: ReportPageRecord = {
      id: createId("report"),
      name: draft.name,
      type: draft.type,
      dateRange: draft.dateRange,
      generatedOn: formatToday(),
      format: draft.format,
      status: "Completed",
      size: result.size,
    };

    setReports((current) => [report, ...current]);
    setStats((current) => ({
      ...current,
      total: current.total + 1,
      month: current.month + 1,
      ready: current.ready + 1,
    }));
    setReportsResetKey((current) => current + 1);
    toast.success("Report generated and downloaded");
  };

  const handleDownload = async (report: ReportPageRecord) => {
    setDownloadingId(report.id);

    try {
      const result = await exportReportPage({
        name: report.name,
        type: report.type,
        dateRange: report.dateRange,
        format: report.format,
        generatedOn: report.generatedOn,
      });

      setReports((current) =>
        current.map((item) =>
          item.id === report.id ? { ...item, size: result.size } : item,
        ),
      );
      toast.success(`${report.name} downloaded`);
    } catch {
      toast.error("Unable to download the report. Please try again.");
    } finally {
      setDownloadingId(null);
    }
  };

  const handleConfirmDeleteReport = () => {
    if (!deleteReportTarget) return;

    setReports((current) =>
      current.filter((report) => report.id !== deleteReportTarget.id),
    );
    setStats((current) => ({
      ...current,
      total: Math.max(0, current.total - 1),
      ready:
        deleteReportTarget.status === "Completed"
          ? Math.max(0, current.ready - 1)
          : current.ready,
    }));
    toast.success("Report deleted successfully");
    setDeleteReportTarget(null);
  };

  const handleSaveSchedule = (draft: ScheduleModalDraft) => {
    setSchedules((current) => [
      {
        id: createId("schedule"),
        name: draft.name,
        type: draft.type,
        frequency: draft.frequency,
        nextRun: draft.nextRun,
        delivery: draft.delivery,
        status: "Active",
      },
      ...current,
    ]);
    setStats((current) => ({
      ...current,
      scheduled: current.scheduled + 1,
    }));
    setScheduleModalOpen(false);
    toast.success("Schedule created successfully");
  };

  const handleCreateShowcaseSchedule = (draft: ShowcaseScheduleDraft) => {
    setSchedules((current) => [
      {
        id: createId("schedule"),
        name: draft.name,
        type: draft.type,
        frequency: draft.frequency,
        nextRun: draft.nextRun,
        delivery: draft.delivery,
        status: draft.status,
      },
      ...current,
    ]);
    setStats((current) => ({
      ...current,
      scheduled: current.scheduled + 1,
    }));
    toast.success("Schedule created successfully");
  };

  const handleToggleSchedule = (schedule: ReportPageSchedule) => {
    const nextStatus = schedule.status === "Active" ? "Paused" : "Active";

    setSchedules((current) =>
      current.map((item) =>
        item.id === schedule.id ? { ...item, status: nextStatus } : item,
      ),
    );
    toast.success(
      nextStatus === "Paused"
        ? `${schedule.name} paused`
        : `${schedule.name} resumed`,
    );
  };

  const handleConfirmDeleteSchedule = () => {
    if (!deleteScheduleTarget) return;

    setSchedules((current) =>
      current.filter((schedule) => schedule.id !== deleteScheduleTarget.id),
    );
    setStats((current) => ({
      ...current,
      scheduled: Math.max(0, current.scheduled - 1),
    }));
    toast.success("Schedule deleted successfully");
    setDeleteScheduleTarget(null);
  };

  const handleRangeChange = (range: ReportChartRange) => {
    setChartRange(range);
    setRangeError("");
  };

  const applyCustomRange = (start: string, end: string): boolean => {
    if (!start || !end) {
      setRangeError("Choose both a start and end date.");
      return false;
    }

    if (new Date(start) > new Date(end)) {
      setRangeError("The start date must be before the end date.");
      return false;
    }

    setCustomStart(start);
    setCustomEnd(end);
    setChartRange("custom");
    setRangeError("");
    toast.success("Custom chart range applied");
    return true;
  };

  const handleApplyOverviewRange = (): boolean =>
    applyCustomRange(customStart, customEnd);

  const handleClearReportFilters = () => {
    setReportsResetKey((current) => current + 1);
    scrollToReports();
  };

  return (
    <main className="min-h-screen min-w-0 flex-1 overflow-x-hidden bg-[#F7F8FC] px-4 py-6 sm:px-5 lg:px-8">
      <ReportsPageHeader onExport={handleExportData} />

      <ReportStatsCards stats={stats} />

      <section className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-5">
        <div id="generateReportSection" className="scroll-mt-24 xl:col-span-2">
          <GenerateReportForm onGenerate={handleGenerate} />
        </div>

        <div id="recentReportsSection" className="scroll-mt-24 xl:col-span-3">
          <RecentReportsSection
            key={reportsResetKey}
            reports={reports}
            downloadingId={downloadingId}
            onDownload={handleDownload}
            onDelete={setDeleteReportTarget}
            onGenerateClick={scrollToGenerate}
          />
        </div>
      </section>

      <FeedbackPerformanceOverview
        data={chartData}
        range={chartRange}
        customStart={customStart}
        customEnd={customEnd}
        rangeError={rangeError}
        onRangeChange={handleRangeChange}
        onCustomStartChange={(value) => {
          setCustomStart(value);
          setRangeError("");
        }}
        onCustomEndChange={(value) => {
          setCustomEnd(value);
          setRangeError("");
        }}
        onApplyCustomRange={handleApplyOverviewRange}
      />

      <SentimentTrendsSection data={chartData} />

      <ChartStatesSection onApplyCustomRange={applyCustomRange} />

      <ScheduledReportsSection
        schedules={schedules}
        onOpenModal={() => setScheduleModalOpen(true)}
        onToggle={handleToggleSchedule}
        onDelete={setDeleteScheduleTarget}
      />

      <ScheduleStatesSection />

      <ScheduleShowcaseSection onCreate={handleCreateShowcaseSchedule} />

      <UiStatesSection
        onClearFilters={handleClearReportFilters}
        onGenerateClick={scrollToGenerate}
      />

      {scheduleModalOpen && (
        <ScheduleReportModal
          open
          onClose={() => setScheduleModalOpen(false)}
          onSave={handleSaveSchedule}
        />
      )}

      <ConfirmDialog
        open={deleteReportTarget !== null}
        title="Delete Report?"
        message={
          deleteReportTarget
            ? `"${deleteReportTarget.name}" will be permanently removed from your report library.`
            : ""
        }
        onCancel={() => setDeleteReportTarget(null)}
        onConfirm={handleConfirmDeleteReport}
      />

      <ConfirmDialog
        open={deleteScheduleTarget !== null}
        title="Delete Schedule?"
        message={
          deleteScheduleTarget
            ? `"${deleteScheduleTarget.name}" will stop delivering future reports.`
            : ""
        }
        onCancel={() => setDeleteScheduleTarget(null)}
        onConfirm={handleConfirmDeleteSchedule}
      />
    </main>
  );
}
