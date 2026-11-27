"use client";

import {
  reportTypeOptions,
  scheduleFrequencyLabels,
} from "@/data/admin/reports";
import useCurrentTime from "@/hooks/useCurrentTime";
import {
  formatNextRun,
  getScheduleSummary,
} from "@/services/helpers/report.helper";
import type { ScheduledReport } from "@/type/type/report.type";
import {
  ReportFormatBadge,
  ReportTypeBadge,
  ScheduleStatusBadge,
} from "./ReportBadges";

interface ScheduledReportsTableProps {
  schedules: ScheduledReport[];
  isHydrated: boolean;
  runningId: string | null;
  onAdd: () => void;
  onEdit: (schedule: ScheduledReport) => void;
  onToggle: (schedule: ScheduledReport) => void;
  onDelete: (schedule: ScheduledReport) => void;
  onRunNow: (schedule: ScheduledReport) => void;
}

function ScheduleIcon({ type }: { type: ScheduledReport["type"] }) {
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

export default function ScheduledReportsTable({
  schedules,
  isHydrated,
  runningId,
  onAdd,
  onEdit,
  onToggle,
  onDelete,
  onRunNow,
}: ScheduledReportsTableProps) {
  const activeCount = schedules.filter(
    (schedule) => schedule.status === "active",
  ).length;
  const nowMs = useCurrentTime();

  return (
    <section className="mb-6 rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">
              Scheduled Reports
            </h2>

            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
              {activeCount} active
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Recurring exports delivered automatically to your team.
          </p>
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="flex w-fit items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700">
          <i className="fa-regular fa-calendar-plus mr-2"></i>
          New Schedule
        </button>
      </div>

      {!isHydrated ? (
        <div className="space-y-3 p-5">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="flex animate-pulse items-center gap-3 rounded-xl border border-slate-100 p-3">
              <div className="h-9 w-9 rounded-xl bg-slate-100"></div>
              <div className="flex-1">
                <div className="mb-2 h-2.5 w-1/3 rounded-full bg-slate-100"></div>
                <div className="h-2 w-1/4 rounded-full bg-slate-100"></div>
              </div>
              <div className="h-7 w-20 rounded-lg bg-slate-100"></div>
            </div>
          ))}
        </div>
      ) : schedules.length === 0 ? (
        <div className="p-5">
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-5 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-xl text-slate-400 shadow-sm">
              <i className="fa-regular fa-calendar"></i>
            </div>

            <h3 className="mt-4 text-sm font-bold text-slate-800">
              No scheduled reports
            </h3>
            <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-500">
              Create a recurring schedule to deliver feedback reports without
              manual exports.
            </p>

            <button
              type="button"
              onClick={onAdd}
              className="mt-4 inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700">
              <i className="fa-regular fa-calendar-plus mr-2"></i>
              Schedule Report
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto md:block">
            <table className="min-w-full text-left">
              <thead className="border-b border-slate-100 bg-slate-50/60 text-[10px] uppercase tracking-wide text-slate-400">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Schedule
                  </th>
                  <th scope="col" className="px-3 py-3 font-semibold">
                    Frequency
                  </th>
                  <th scope="col" className="px-3 py-3 font-semibold">
                    Recipients
                  </th>
                  <th scope="col" className="px-3 py-3 font-semibold">
                    Next Run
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
                {schedules.map((schedule) => {
                  const isRunning = runningId === schedule.id;

                  return (
                    <tr
                      key={schedule.id}
                      className="transition hover:bg-slate-50/70">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <ScheduleIcon type={schedule.type} />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-slate-800">
                              {schedule.name}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-1">
                              <ReportTypeBadge type={schedule.type} />
                              <ReportFormatBadge format={schedule.format} />
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5">
                        <span className="rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">
                          {scheduleFrequencyLabels[schedule.frequency]}
                        </span>
                      </td>
                      <td className="max-w-[180px] px-3 py-3.5 text-[11px] text-slate-500">
                        <span className="block truncate">
                          {getScheduleSummary(schedule)}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-[11px] text-slate-500">
                        {formatNextRun(schedule.nextRun, nowMs)}
                      </td>
                      <td className="px-3 py-3.5">
                        <ScheduleStatusBadge status={schedule.status} />
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => onRunNow(schedule)}
                            disabled={isRunning}
                            aria-label={`Run ${schedule.name} now`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-wait disabled:opacity-50">
                            <i
                              className={`${
                                isRunning
                                  ? "fa-solid fa-spinner fa-spin"
                                  : "fa-solid fa-play"
                              }`}></i>
                          </button>

                          <button
                            type="button"
                            onClick={() => onEdit(schedule)}
                            aria-label={`Edit ${schedule.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
                            <i className="fa-solid fa-pen"></i>
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggle(schedule)}
                            aria-label={`${
                              schedule.status === "active" ? "Pause" : "Resume"
                            } ${schedule.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-amber-50 hover:text-amber-600">
                            <i
                              className={`${
                                schedule.status === "active"
                                  ? "fa-solid fa-pause"
                                  : "fa-solid fa-play"
                              }`}></i>
                          </button>

                          <button
                            type="button"
                            onClick={() => onDelete(schedule)}
                            aria-label={`Delete ${schedule.name}`}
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
            {schedules.map((schedule) => {
              const isRunning = runningId === schedule.id;

              return (
                <div key={schedule.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <ScheduleIcon type={schedule.type} />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {schedule.name}
                      </p>

                      <div className="mt-1 flex flex-wrap items-center gap-1">
                        <ScheduleStatusBadge status={schedule.status} />
                        <ReportFormatBadge format={schedule.format} />
                      </div>

                      <p className="mt-2 text-[11px] text-slate-500">
                        {scheduleFrequencyLabels[schedule.frequency]} ·{" "}
                        {formatNextRun(schedule.nextRun, nowMs)}
                      </p>
                      <p className="mt-0.5 truncate text-[10px] text-slate-400">
                        {getScheduleSummary(schedule)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-end gap-1 border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => onRunNow(schedule)}
                      disabled={isRunning}
                      aria-label={`Run ${schedule.name} now`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-wait disabled:opacity-50">
                      <i
                        className={`${
                          isRunning
                            ? "fa-solid fa-spinner fa-spin"
                            : "fa-solid fa-play"
                        }`}></i>
                    </button>

                    <button
                      type="button"
                      onClick={() => onEdit(schedule)}
                      aria-label={`Edit ${schedule.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
                      <i className="fa-solid fa-pen"></i>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggle(schedule)}
                      aria-label={`${
                        schedule.status === "active" ? "Pause" : "Resume"
                      } ${schedule.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-amber-50 hover:text-amber-600">
                      <i
                        className={`${
                          schedule.status === "active"
                            ? "fa-solid fa-pause"
                            : "fa-solid fa-play"
                        }`}></i>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(schedule)}
                      aria-label={`Delete ${schedule.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600">
                      <i className="fa-regular fa-trash-can"></i>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
