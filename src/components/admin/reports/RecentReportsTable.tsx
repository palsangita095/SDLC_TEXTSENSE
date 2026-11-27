"use client";

import { useMemo, useState } from "react";
import Pagination from "@/components/admin/Pagination";
import useCurrentTime from "@/hooks/useCurrentTime";
import {
  reportStatusLabels,
  reportTypeLabels,
  reportTypeOptions,
} from "@/data/admin/reports";
import {
  formatDateRange,
  formatRelativeTime,
  numberFormatter,
} from "@/services/helpers/report.helper";
import type {
  ReportRecord,
  ReportStatus,
  ReportType,
} from "@/type/type/report.type";
import {
  ReportFormatBadge,
  ReportStatusBadge,
  ReportTypeBadge,
} from "./ReportBadges";

const REPORTS_PAGE_SIZE = 5;

interface RecentReportsTableProps {
  reports: ReportRecord[];
  isHydrated: boolean;
  downloadingId: string | null;
  onDownload: (report: ReportRecord) => void;
  onView: (report: ReportRecord) => void;
  onDelete: (report: ReportRecord) => void;
}

const filterClasses =
  "h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

function ReportIcon({ type }: { type: ReportType }) {
  const option = reportTypeOptions.find((item) => item.value === type);

  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm ${
        option?.iconClasses ?? "bg-slate-50 text-slate-600"
      }`}>
      <i className={option?.icon ?? "fa-regular fa-file-lines"}></i>
    </span>
  );
}

export default function RecentReportsTable({
  reports,
  isHydrated,
  downloadingId,
  onDownload,
  onView,
  onDelete,
}: RecentReportsTableProps) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<ReportType | "all">("all");
  const [statusFilter, setStatusFilter] = useState<ReportStatus | "all">("all");
  const [page, setPage] = useState(1);
  const nowMs = useCurrentTime();

  const filteredReports = useMemo(() => {
    const query = search.trim().toLowerCase();

    return reports.filter((report) => {
      const typeLabel = reportTypeLabels[report.type];
      const statusLabel = reportStatusLabels[report.status];
      const searchText = [report.name, typeLabel, statusLabel, report.format]
        .join(" ")
        .toLowerCase();

      const searchMatch = !query || searchText.includes(query);
      const typeMatch = typeFilter === "all" || report.type === typeFilter;
      const statusMatch =
        statusFilter === "all" || report.status === statusFilter;

      return searchMatch && typeMatch && statusMatch;
    });
  }, [reports, search, statusFilter, typeFilter]);

  const totalItems = filteredReports.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / REPORTS_PAGE_SIZE));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const pageRows = filteredReports.slice(
    (currentPage - 1) * REPORTS_PAGE_SIZE,
    currentPage * REPORTS_PAGE_SIZE,
  );

  const resetFilters = () => {
    setSearch("");
    setTypeFilter("all");
    setStatusFilter("all");
    setPage(1);
  };

  return (
    <article className="mb-5 h-full rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Recent Reports</h2>
          <p className="mt-1 text-sm text-slate-500">
            {numberFormatter.format(reports.length)} reports saved in this
            workspace.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full bg-slate-100 px-3 py-1 text-[10px] font-semibold text-slate-500">
          <i className="fa-solid fa-laptop-file mr-1.5 text-[9px]"></i>
          Local history
        </span>
      </div>

      <div className="flex flex-col gap-2 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
        <div className="relative w-full lg:max-w-xs">
          <i className="fa-solid fa-magnifying-glass pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400"></i>
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search reports..."
            aria-label="Search reports"
            className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <select
            value={typeFilter}
            onChange={(event) => {
              setTypeFilter(event.target.value as ReportType | "all");
              setPage(1);
            }}
            aria-label="Filter reports by type"
            className={filterClasses}>
            <option value="all">All types</option>
            {reportTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value as ReportStatus | "all");
              setPage(1);
            }}
            aria-label="Filter reports by status"
            className={filterClasses}>
            <option value="all">All statuses</option>
            {(Object.keys(reportStatusLabels) as ReportStatus[]).map((status) => (
              <option key={status} value={status}>
                {reportStatusLabels[status]}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={resetFilters}
            className="flex h-10 items-center justify-center rounded-xl border border-slate-200 px-3.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50">
            <i className="fa-solid fa-rotate-left mr-1.5"></i>
            Reset
          </button>
        </div>
      </div>

      {!isHydrated ? (
        <div className="space-y-3 p-5">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="flex animate-pulse items-center gap-3 rounded-xl border border-slate-100 p-3">
              <div className="h-9 w-9 rounded-xl bg-slate-100"></div>
              <div className="flex-1">
                <div className="mb-2 h-2.5 w-1/2 rounded-full bg-slate-100"></div>
                <div className="h-2 w-1/3 rounded-full bg-slate-100"></div>
              </div>
              <div className="h-7 w-20 rounded-lg bg-slate-100"></div>
            </div>
          ))}
        </div>
      ) : totalItems === 0 ? (
        <div className="p-5">
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-5 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-xl text-slate-400 shadow-sm">
              <i className="fa-regular fa-file-lines"></i>
            </div>

            <h3 className="mt-4 text-sm font-bold text-slate-800">
              {reports.length === 0
                ? "No reports generated yet"
                : "No reports match your filters"}
            </h3>

            <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-500">
              {reports.length === 0
                ? "Use the report builder to create your first downloadable report."
                : "Try a different search term or reset the filters to see more reports."}
            </p>

            {reports.length > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700">
                <i className="fa-solid fa-rotate-left mr-2"></i>
                Reset Filters
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto md:block">
            <table className="min-w-full text-left">
              <thead className="border-b border-slate-100 bg-slate-50/60 text-[10px] uppercase tracking-wide text-slate-400">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Report
                  </th>
                  <th scope="col" className="px-3 py-3 font-semibold">
                    Format
                  </th>
                  <th scope="col" className="px-3 py-3 font-semibold">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
                {pageRows.map((report) => {
                  const isDownloading = downloadingId === report.id;

                  return (
                    <tr key={report.id} className="transition hover:bg-slate-50/70">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <ReportIcon type={report.type} />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-slate-800">
                              {report.name}
                            </p>
                            <p className="mt-1 flex flex-wrap items-center gap-1.5">
                              <ReportTypeBadge type={report.type} />
                              <span className="text-[10px] text-slate-400">
                                {formatRelativeTime(report.generatedAt, nowMs)}
                              </span>
                            </p>
                            <p className="mt-0.5 truncate text-[10px] text-slate-400">
                              {formatDateRange(report.rangeStart, report.rangeEnd)}{" "}
                              · {report.size} · {report.owner}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3.5">
                        <ReportFormatBadge format={report.format} />
                      </td>
                      <td className="px-3 py-3.5">
                        <ReportStatusBadge status={report.status} />
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => onView(report)}
                            aria-label={`View ${report.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
                            <i className="fa-regular fa-eye"></i>
                          </button>

                          <button
                            type="button"
                            onClick={() => onDownload(report)}
                            disabled={
                              report.status !== "completed" || isDownloading
                            }
                            aria-label={`Download ${report.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-35">
                            <i
                              className={`${
                                isDownloading
                                  ? "fa-solid fa-spinner fa-spin"
                                  : "fa-solid fa-download"
                              }`}></i>
                          </button>

                          <button
                            type="button"
                            onClick={() => onDelete(report)}
                            aria-label={`Delete ${report.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600">
                            <i className="fa-regular fa-trash-can"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-slate-100 md:hidden">
            {pageRows.map((report) => {
              const isDownloading = downloadingId === report.id;

              return (
                <div key={report.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <ReportIcon type={report.type} />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {report.name}
                      </p>
                      <p className="mt-1 flex flex-wrap items-center gap-1.5">
                        <ReportTypeBadge type={report.type} />
                        <ReportStatusBadge status={report.status} />
                      </p>
                      <p className="mt-2 text-[11px] text-slate-500">
                        {formatDateRange(report.rangeStart, report.rangeEnd)} ·{" "}
                        {formatRelativeTime(report.generatedAt, nowMs)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                    <ReportFormatBadge format={report.format} />

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onView(report)}
                        aria-label={`View ${report.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
                        <i className="fa-regular fa-eye"></i>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDownload(report)}
                        disabled={report.status !== "completed" || isDownloading}
                        aria-label={`Download ${report.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-35">
                        <i
                          className={`${
                            isDownloading
                              ? "fa-solid fa-spinner fa-spin"
                              : "fa-solid fa-download"
                          }`}></i>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(report)}
                        aria-label={`Delete ${report.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600">
                        <i className="fa-regular fa-trash-can"></i>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <Pagination
            page={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={REPORTS_PAGE_SIZE}
            onPageChange={setPage}
            itemLabel="reports"
          />
        </>
      )}
    </article>
  );
}
