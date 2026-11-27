"use client";

import { useMemo, useState } from "react";
import {
  reportPageTypeLabels,
  reportTypeOptions,
  scheduleFrequencyOptions,
} from "@/data/admin/reportPage";
import type {
  ReportPageSchedule,
  ReportPageType,
  ReportScheduleDelivery,
  ReportScheduleFrequency,
  ReportScheduleStatus,
} from "@/data/admin/reportPage";

interface ScheduledReportsSectionProps {
  schedules: ReportPageSchedule[];
  onOpenModal: () => void;
  onToggle: (schedule: ReportPageSchedule) => void;
  onDelete: (schedule: ReportPageSchedule) => void;
}

const frequencyIcons: Record<ReportScheduleFrequency, string> = {
  Daily: "fa-solid fa-sun",
  Weekly: "fa-regular fa-calendar-days",
  Monthly: "fa-regular fa-calendar",
};

const deliveryIcons: Record<ReportScheduleDelivery, string> = {
  Email: "fa-regular fa-envelope",
  Slack: "fa-brands fa-slack",
  Both: "fa-solid fa-shuffle",
};

const selectClasses =
  "w-full appearance-none rounded-xl border border-[#E2E5EC] bg-white py-2.5 pl-3 pr-8 text-xs font-medium text-[#475569] outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

export default function ScheduledReportsSection({
  schedules,
  onOpenModal,
  onToggle,
  onDelete,
}: ScheduledReportsSectionProps) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | ReportPageType>("all");
  const [frequencyFilter, setFrequencyFilter] = useState<
    "all" | ReportScheduleFrequency
  >("all");
  const [statusFilter, setStatusFilter] = useState<
    "all" | ReportScheduleStatus
  >("all");

  const filteredSchedules = useMemo(() => {
    const query = search.trim().toLowerCase();

    return schedules.filter((schedule) => {
      const matchesSearch =
        query.length === 0 || schedule.name.toLowerCase().includes(query);
      const matchesType =
        typeFilter === "all" || schedule.type === typeFilter;
      const matchesFrequency =
        frequencyFilter === "all" || schedule.frequency === frequencyFilter;
      const matchesStatus =
        statusFilter === "all" || schedule.status === statusFilter;

      return (
        matchesSearch && matchesType && matchesFrequency && matchesStatus
      );
    });
  }, [frequencyFilter, schedules, search, statusFilter, typeFilter]);

  const clearFilters = () => {
    setSearch("");
    setTypeFilter("all");
    setFrequencyFilter("all");
    setStatusFilter("all");
  };

  const hasFilters =
    search.trim().length > 0 ||
    typeFilter !== "all" ||
    frequencyFilter !== "all" ||
    statusFilter !== "all";

  return (
    <section className="mb-6">
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-[#111827]">
            Scheduled Reports
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Manage recurring report deliveries for your team.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenModal}
          className="inline-flex w-fit items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">
          <i className="fa-regular fa-calendar-plus mr-2"></i>
          Schedule New Report
        </button>
      </div>

      <div className="rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_150px_145px_135px]">
          <label className="relative block">
            <span className="sr-only">Search schedules</span>
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#94A3B8]"></i>
            <input
              id="scheduleSearch"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search schedules..."
              className="w-full rounded-xl border border-[#E2E5EC] bg-white py-2.5 pl-9 pr-3 text-xs text-[#334155] outline-none transition placeholder:text-[#94A3B8] focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            />
          </label>

          <label className="relative block">
            <span className="sr-only">Filter by type</span>
            <select
              id="scheduleTypeFilter"
              value={typeFilter}
              onChange={(event) =>
                setTypeFilter(event.target.value as "all" | ReportPageType)
              }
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
            <span className="sr-only">Filter by frequency</span>
            <select
              id="scheduleFrequencyFilter"
              value={frequencyFilter}
              onChange={(event) =>
                setFrequencyFilter(
                  event.target.value as "all" | ReportScheduleFrequency,
                )
              }
              className={selectClasses}>
              <option value="all">All Frequencies</option>
              {scheduleFrequencyOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <i className="fa-solid fa-chevron-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-[#94A3B8]"></i>
          </label>

          <label className="relative block">
            <span className="sr-only">Filter by status</span>
            <select
              id="scheduleStatusFilter"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(
                  event.target.value as "all" | ReportScheduleStatus,
                )
              }
              className={selectClasses}>
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Paused">Paused</option>
            </select>
            <i className="fa-solid fa-chevron-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-[#94A3B8]"></i>
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead>
              <tr className="border-y border-[#EEF1F6] bg-[#F8FAFC] text-[10px] font-bold uppercase tracking-[.12em] text-[#64748B]">
                <th className="px-3 py-3">Report Name</th>
                <th className="px-3 py-3">Type</th>
                <th className="px-3 py-3">Frequency</th>
                <th className="px-3 py-3">Next Run</th>
                <th className="px-3 py-3">Delivery</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody id="scheduledReportsBody">
              {filteredSchedules.map((schedule) => (
                <tr
                  key={schedule.id}
                  className="border-b border-[#F1F5F9] text-sm transition hover:bg-[#F8FAFC]">
                  <td className="px-3 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                        <i className="fa-regular fa-calendar-check text-sm"></i>
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#111827]">
                          {schedule.name}
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#94A3B8]">
                          Recurring delivery
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-xs text-[#64748B]">
                    {reportPageTypeLabels[schedule.type]}
                  </td>
                  <td className="px-3 py-3.5">
                    <span className="inline-flex items-center text-xs font-medium text-[#475569]">
                      <i
                        className={`${frequencyIcons[schedule.frequency]} mr-1.5 text-[#94A3B8]`}></i>
                      {schedule.frequency}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 text-xs text-[#64748B]">
                    {schedule.nextRun}
                  </td>
                  <td className="px-3 py-3.5">
                    <span className="inline-flex items-center text-xs text-[#64748B]">
                      <i
                        className={`${deliveryIcons[schedule.delivery]} mr-1.5 text-[#94A3B8]`}></i>
                      {schedule.delivery}
                    </span>
                  </td>
                  <td className="px-3 py-3.5">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                        schedule.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}>
                      <span
                        className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                          schedule.status === "Active"
                            ? "bg-emerald-500"
                            : "bg-slate-400"
                        }`}></span>
                      {schedule.status}
                    </span>
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onToggle(schedule)}
                        title={
                          schedule.status === "Active"
                            ? "Pause schedule"
                            : "Resume schedule"
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] transition hover:bg-amber-50 hover:text-amber-600">
                        <i
                          className={`${
                            schedule.status === "Active"
                              ? "fa-solid fa-pause"
                              : "fa-solid fa-play"
                          } text-[10px]`}></i>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(schedule)}
                        title="Delete schedule"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] transition hover:bg-red-50 hover:text-red-600">
                        <i className="fa-regular fa-trash-can text-xs"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredSchedules.length === 0 && (
          <div
            id="scheduleEmptyState"
            className="flex flex-col items-center justify-center border-b border-[#F1F5F9] px-4 py-12 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1F5F9] text-[#94A3B8]">
              <i className="fa-solid fa-magnifying-glass text-lg"></i>
            </span>
            <h3 className="mt-3 text-sm font-bold text-[#111827]">
              No schedules found
            </h3>
            <p className="mt-1 max-w-xs text-xs leading-5 text-[#64748B]">
              Try adjusting your search or filters, or create a new recurring
              report.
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
                onClick={onOpenModal}
                className="rounded-lg bg-indigo-600 px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-indigo-700">
                Schedule New Report
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
