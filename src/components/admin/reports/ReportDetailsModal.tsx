"use client";

import { reportSectionOptions, reportTypeOptions } from "@/data/admin/reports";
import {
  formatDateRange,
  formatReportDateTime,
  getSentimentTotals,
  numberFormatter,
} from "@/services/helpers/report.helper";
import type { ReportRecord, ReportSnapshot } from "@/type/type/report.type";
import {
  ReportFormatBadge,
  ReportStatusBadge,
  ReportTypeBadge,
} from "./ReportBadges";
import ReportModalShell from "./ReportModalShell";

interface ReportDetailsModalProps {
  report: ReportRecord | null;
  snapshot: ReportSnapshot;
  feedbackCount: number;
  isDownloading: boolean;
  onClose: () => void;
  onDownload: (report: ReportRecord) => void;
}

export default function ReportDetailsModal({
  report,
  snapshot,
  feedbackCount,
  isDownloading,
  onClose,
  onDownload,
}: ReportDetailsModalProps) {
  if (!report) return null;

  const type = reportTypeOptions.find((option) => option.value === report.type);
  const sentiment = getSentimentTotals(snapshot.analytics);
  const includedSections = reportSectionOptions.filter((section) =>
    report.sections.includes(section.id),
  );

  return (
    <ReportModalShell
      open
      onClose={onClose}
      labelledBy="report-details-title"
      maxWidthClass="max-w-2xl">
      <div className="border-b border-slate-100 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3">
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${
                type?.iconClasses ?? "bg-slate-50 text-slate-600"
              }`}>
              <i className={type?.icon ?? "fa-regular fa-file-lines"}></i>
            </span>

            <div className="min-w-0">
              <h2
                id="report-details-title"
                className="text-lg font-bold text-slate-900">
                {report.name}
              </h2>

              <p className="mt-1 flex flex-wrap items-center gap-1.5">
                <ReportTypeBadge type={report.type} />
                <ReportStatusBadge status={report.status} />
                <ReportFormatBadge format={report.format} />
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close report details"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              Date range
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {formatDateRange(report.rangeStart, report.rangeEnd)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              Generated
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {formatReportDateTime(report.generatedAt)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              File
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {report.size}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              Data source
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {snapshot.isLive ? "Live API" : "Preview snapshot"}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="text-sm font-bold text-slate-800">Included sections</h3>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {includedSections.map((section) => (
              <span
                key={section.id}
                className="inline-flex items-center rounded-lg bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold text-indigo-700">
                <i className="fa-solid fa-check mr-1.5 text-[8px]"></i>
                {section.label}
              </span>
            ))}

            {includedSections.length === 0 && (
              <span className="text-xs text-slate-400">
                No sections selected.
              </span>
            )}
          </div>
        </div>

        <div className="mt-5">
          <h3 className="text-sm font-bold text-slate-800">Snapshot preview</h3>

          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-[10px] text-slate-400">Feedback</p>
              <p className="mt-1 text-base font-bold text-slate-800">
                {numberFormatter.format(snapshot.analytics.total_feedback)}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-[10px] text-slate-400">Positive</p>
              <p className="mt-1 text-base font-bold text-emerald-600">
                {sentiment.positivePercent}%
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-[10px] text-slate-400">Pending</p>
              <p className="mt-1 text-base font-bold text-amber-600">
                {numberFormatter.format(snapshot.feedbackStatusCounts.PENDING)}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-[10px] text-slate-400">Records in range</p>
              <p className="mt-1 text-base font-bold text-slate-800">
                {numberFormatter.format(feedbackCount)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-slate-100 p-5 sm:flex-row sm:justify-end sm:p-6">
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50">
          Close
        </button>

        <button
          type="button"
          onClick={() => onDownload(report)}
          disabled={report.status !== "completed" || isDownloading}
          className="flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
          <i
            className={`mr-2 ${
              isDownloading
                ? "fa-solid fa-spinner fa-spin"
                : "fa-solid fa-download"
            }`}></i>
          {isDownloading ? "Preparing..." : "Download Report"}
        </button>
      </div>
    </ReportModalShell>
  );
}
