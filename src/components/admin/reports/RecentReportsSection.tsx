"use client";

import { useMemo, useState } from "react";
import {
  reportFormatIcons,
  reportFormatStyles,
  reportPageTypeLabels,
  reportStatusDotStyles,
  reportStatusStyles,
  reportTypeOptions,
} from "@/data/admin/reportPage";
import type {
  ReportPageRecord,
  ReportPageStatus,
  ReportPageType,
} from "@/data/admin/reportPage";

interface RecentReportsSectionProps {
  reports: ReportPageRecord[];
  downloadingId: string | null;
  onDownload: (report: ReportPageRecord) => void;
  onDelete: (report: ReportPageRecord) => void;
  onGenerateClick: () => void;
}

const typeIcons: Record<
  ReportPageType,
  { icon: string; classes: string }
> = {
  sentiment: {
    icon: "fa-regular fa-face-smile",
    classes: "bg-emerald-50 text-emerald-600",
  },
  feedback: {
    icon: "fa-regular fa-comment-dots",
    classes: "bg-blue-50 text-blue-600",
  },
  category: {
    icon: "fa-solid fa-layer-group",
    classes: "bg-violet-50 text-violet-600",
  },
  keywords: {
    icon: "fa-solid fa-hashtag",
    classes: "bg-amber-50 text-amber-600",
  },
  comprehensive: {
    icon: "fa-solid fa-chart-pie",
    classes: "bg-indigo-50 text-indigo-600",
  },
  users: {
    icon: "fa-regular fa-user",
    classes: "bg-sky-50 text-sky-600",
  },
};

const statusOptions: { value: "all" | ReportPageStatus; label: string }[] = [
  { value: "all", label: "All Statuses" },
  { value: "Completed", label: "Completed" },
  { value: "Processing", label: "Processing" },
  { value: "Failed", label: "Failed" },
];

const selectClasses =
  "w-full appearance-none rounded-xl border border-[#E2E5EC] bg-white py-2.5 pl-3 pr-8 text-xs font-medium text-[#475569] outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

export default function RecentReportsSection({
  reports,
  downloadingId,
  onDownload,
  onDelete,
  onGenerateClick,
}: RecentReportsSectionProps) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | ReportPageType>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | ReportPageStatus>(
    "all",
  );
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [page, setPage] = useState(1);

  const filteredReports = useMemo(() => {
    const query = search.trim().toLowerCase();

    return reports.filter((report) => {
      const matchesSearch =
        query.length === 0 || report.name.toLowerCase().includes(query);
      const matchesType =
        typeFilter === "all" || report.type === typeFilter;
      const matchesStatus =
        statusFilter === "all" || report.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [reports, search, statusFilter, typeFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredReports.length / rowsPerPage));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * rowsPerPage;
  const visibleReports = filteredReports.slice(
    startIndex,
    startIndex + rowsPerPage,
  );
  const showingStart = filteredReports.length === 0 ? 0 : startIndex + 1;
  const showingEnd = Math.min(startIndex + rowsPerPage, filteredReports.length);

  const pageNumbers: (number | "ellipsis")[] = [];

  for (let item = 1; item <= totalPages; item += 1) {
    if (
      item === 1 ||
      item === totalPages ||
      Math.abs(item - safePage) <= 1
    ) {
      pageNumbers.push(item);
    } else if (pageNumbers[pageNumbers.length - 1] !== "ellipsis") {
      pageNumbers.push("ellipsis");
    }
  }

  const clearFilters = () => {
    setSearch("");
    setTypeFilter("all");
    setStatusFilter("all");
    setPage(1);
  };

  const hasFilters =
    search.trim().length > 0 || typeFilter !== "all" || statusFilter !== "all";

  return (
    <article className="h-full rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
        <div>
          <h2 className="text-lg font-bold text-[#111827]">Recent Reports</h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Your latest generated reports and exports.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[10px] font-semibold text-[#64748B]">
          <i className="fa-regular fa-clock mr-1.5"></i>
          Updated just now
        </span>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_150px_150px]">
        <label className="relative block">
          <span className="sr-only">Search reports</span>
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#94A3B8]"></i>
          <input
            id="reportSearch"
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search reports..."
            className="w-full rounded-xl border border-[#E2E5EC] bg-white py-2.5 pl-9 pr-3 text-xs text-[#334155] outline-none transition placeholder:text-[#94A3B8] focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          />
        </label>

        <label className="relative block">
          <span className="sr-only">Filter by report type</span>
          <select
            id="reportTypeFilter"
            value={typeFilter}
            onChange={(event) => {
              setTypeFilter(event.target.value as "all" | ReportPageType);
              setPage(1);
            }}
            className={selectClasses}>
            <option value="all">All Types</option>
            {reportTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <i className="fa-solid fa-chevron-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-[#94A3B8]"></i>
        </label>

        <label className="relative block">
          <span className="sr-only">Filter by status</span>
          <select
            id="reportStatusFilter"
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value as "all" | ReportPageStatus);
              setPage(1);
            }}
            className={selectClasses}>
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <i className="fa-solid fa-chevron-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-[#94A3B8]"></i>
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse text-left">
          <thead>
            <tr className="border-y border-[#EEF1F6] bg-[#F8FAFC] text-[10px] font-bold uppercase tracking-[.12em] text-[#64748B]">
              <th className="px-3 py-3">Report Name</th>
              <th className="px-3 py-3">Type</th>
              <th className="px-3 py-3">Date Range</th>
              <th className="px-3 py-3">Generated On</th>
              <th className="px-3 py-3">Format</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody id="recentReportsBody">
            {visibleReports.map((report) => {
              const typeIcon = typeIcons[report.type];

              return (
                <tr
                  key={report.id}
                  className="border-b border-[#F1F5F9] text-sm transition hover:bg-[#F8FAFC]">
                  <td className="px-3 py-3.5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm ${typeIcon.classes}`}>
                        <i className={typeIcon.icon}></i>
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#111827]">
                          {report.name}
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#94A3B8]">
                          {report.size}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-xs text-[#64748B]">
                    {reportPageTypeLabels[report.type]}
                  </td>
                  <td className="px-3 py-3.5 text-xs text-[#64748B]">
                    {report.dateRange}
                  </td>
                  <td className="px-3 py-3.5 text-xs text-[#64748B]">
                    {report.generatedOn}
                  </td>
                  <td className="px-3 py-3.5">
                    <span className="inline-flex items-center text-xs font-semibold text-[#475569]">
                      <i
                        className={`${reportFormatIcons[report.format]} ${
                          reportFormatStyles[report.format]
                        } mr-1.5`}></i>
                      {report.format}
                    </span>
                  </td>
                  <td className="px-3 py-3.5">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold ${reportStatusStyles[report.status]}`}>
                      <span
                        className={`mr-1.5 h-1.5 w-1.5 rounded-full ${reportStatusDotStyles[report.status]}`}></span>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onDownload(report)}
                        disabled={
                          report.status !== "Completed" ||
                          downloadingId === report.id
                        }
                        title={
                          report.status === "Completed"
                            ? "Download report"
                            : "Report is not ready"
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] transition hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40">
                        <i
                          className={`${
                            downloadingId === report.id
                              ? "fa-solid fa-spinner fa-spin"
                              : "fa-solid fa-download"
                          } text-xs`}></i>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(report)}
                        title="Delete report"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] transition hover:bg-red-50 hover:text-red-600">
                        <i className="fa-regular fa-trash-can text-xs"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filteredReports.length === 0 && (
        <div
          id="reportEmptyState"
          className="flex flex-col items-center justify-center border-b border-[#F1F5F9] px-4 py-12 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1F5F9] text-[#94A3B8]">
            <i className="fa-solid fa-magnifying-glass text-lg"></i>
          </span>
          <h3 className="mt-3 text-sm font-bold text-[#111827]">
            No reports found
          </h3>
          <p className="mt-1 max-w-xs text-xs leading-5 text-[#64748B]">
            Try adjusting your search or filters to find what you are looking
            for.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-lg border border-[#E2E5EC] bg-white px-3 py-2 text-[11px] font-semibold text-[#475569] transition hover:bg-[#F8FAFC]">
                Clear Filters
              </button>
            )}

            <button
              type="button"
              onClick={onGenerateClick}
              className="rounded-lg bg-indigo-600 px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-indigo-700">
              Generate Report
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <p
            id="reportShowingInfo"
            className="text-[11px] font-medium text-[#64748B]">
            Showing{" "}
            <span className="font-bold text-[#334155]">
              {showingStart}-{showingEnd}
            </span>{" "}
            of{" "}
            <span className="font-bold text-[#334155]">
              {filteredReports.length}
            </span>{" "}
            reports
          </p>

          <label className="flex items-center gap-1.5 text-[10px] text-[#94A3B8]">
            <span>Rows per page</span>
            <select
              id="reportRowsPerPage"
              value={rowsPerPage}
              onChange={(event) => {
                setRowsPerPage(Number(event.target.value));
                setPage(1);
              }}
              className="rounded-lg border border-[#E2E5EC] bg-white px-2 py-1 text-[10px] font-semibold text-[#475569] outline-none focus:border-indigo-400">
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </label>
        </div>

        <div id="reportPagination" className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={safePage <= 1}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E5EC] text-[10px] text-[#64748B] transition hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40">
            <i className="fa-solid fa-chevron-left"></i>
          </button>

          {pageNumbers.map((item, index) =>
            item === "ellipsis" ? (
              <span
                key={`ellipsis-${index}`}
                className="px-1 text-[10px] text-[#94A3B8]">
                ...
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => setPage(item)}
                aria-current={item === safePage ? "page" : undefined}
                className={`h-8 min-w-8 rounded-lg px-2 text-[10px] font-bold transition ${
                  item === safePage
                    ? "bg-indigo-600 text-white"
                    : "border border-[#E2E5EC] text-[#64748B] hover:bg-[#F8FAFC]"
                }`}>
                {item}
              </button>
            ),
          )}

          <button
            type="button"
            onClick={() =>
              setPage((current) => Math.min(totalPages, current + 1))
            }
            disabled={safePage >= totalPages}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E5EC] text-[10px] text-[#64748B] transition hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40">
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </article>
  );
}
