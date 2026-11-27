import {
  reportFormatOptions,
  reportStatusLabels,
  reportTypeOptions,
} from "@/data/admin/reports";
import type {
  ReportFormat,
  ReportStatus,
  ReportType,
  ScheduleStatus,
} from "@/type/type/report.type";

const statusStyles: Record<ReportStatus, string> = {
  completed: "bg-emerald-50 text-emerald-700",
  processing: "bg-blue-50 text-blue-700",
  failed: "bg-red-50 text-red-700",
};

const statusIcons: Record<ReportStatus, string> = {
  completed: "fa-solid fa-circle-check",
  processing: "fa-solid fa-spinner fa-spin",
  failed: "fa-solid fa-circle-xmark",
};

export function ReportStatusBadge({ status }: { status: ReportStatus }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyles[status]}`}>
      <i className={`${statusIcons[status]} mr-1.5 text-[9px]`}></i>
      {reportStatusLabels[status]}
    </span>
  );
}

export function ReportFormatBadge({ format }: { format: ReportFormat }) {
  const option = reportFormatOptions.find((item) => item.value === format);

  return (
    <span className="inline-flex items-center whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-600">
      <i className={`${option?.icon ?? "fa-regular fa-file"} ${option?.iconClasses ?? ""} mr-1.5`}></i>
      {option?.label ?? format.toUpperCase()}
    </span>
  );
}

export function ReportTypeBadge({ type }: { type: ReportType }) {
  const option = reportTypeOptions.find((item) => item.value === type);

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-lg px-2 py-1 text-[10px] font-semibold ${
        option?.iconClasses ?? "bg-slate-50 text-slate-600"
      }`}>
      <i className={`${option?.icon ?? "fa-regular fa-file-lines"} mr-1.5`}></i>
      {option?.label ?? type}
    </span>
  );
}

export function ScheduleStatusBadge({ status }: { status: ScheduleStatus }) {
  const isActive = status === "active";

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${
        isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
      }`}>
      <span
        className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-emerald-500" : "bg-slate-400"
        }`}></span>
      {isActive ? "Active" : "Paused"}
    </span>
  );
}
