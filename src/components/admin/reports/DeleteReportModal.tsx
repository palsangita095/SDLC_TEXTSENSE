"use client";

import type { ReportRecord } from "@/type/type/report.type";
import ReportModalShell from "./ReportModalShell";

interface DeleteReportModalProps {
  report: ReportRecord | null;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteReportModal({
  report,
  onClose,
  onConfirm,
}: DeleteReportModalProps) {
  if (!report) return null;

  return (
    <ReportModalShell
      open
      onClose={onClose}
      labelledBy="delete-report-title"
      maxWidthClass="max-w-md">
      <div className="flex justify-end px-3 pt-3">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close delete confirmation"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div className="px-5 pb-6 text-center sm:px-6">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-xl text-red-600">
          <i className="fa-regular fa-trash-can"></i>
        </div>

        <h2
          id="delete-report-title"
          className="text-lg font-bold text-slate-900">
          Delete this report?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          The report will be removed from local history. The downloaded file
          will not be affected.
        </p>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left">
          <p className="line-clamp-2 text-sm font-semibold text-slate-800">
            {report.name}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {report.size} · {report.owner}
          </p>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50">
            Keep Report
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex items-center justify-center rounded-xl bg-red-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-red-700">
            <i className="fa-solid fa-trash-can mr-2"></i>
            Delete Report
          </button>
        </div>
      </div>
    </ReportModalShell>
  );
}
