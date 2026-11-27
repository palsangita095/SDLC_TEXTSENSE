"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  reportTypeOptions,
  scheduleDeliveryOptions,
  scheduleFrequencyOptions,
} from "@/data/admin/reportPage";
import type {
  ReportPageType,
  ReportScheduleDelivery,
  ReportScheduleFrequency,
} from "@/data/admin/reportPage";

export interface ScheduleModalDraft {
  name: string;
  type: ReportPageType;
  frequency: ReportScheduleFrequency;
  delivery: ReportScheduleDelivery;
  nextRun: string;
}

interface ScheduleReportModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (draft: ScheduleModalDraft) => void;
}

const fieldClasses =
  "w-full rounded-xl border border-[#E2E5EC] bg-white px-3.5 py-2.5 text-sm text-[#334155] outline-none transition placeholder:text-[#94A3B8] focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

function getNextRunLabel(frequency: ReportScheduleFrequency): string {
  const date = new Date();
  date.setHours(9, 0, 0, 0);

  if (frequency === "Daily") {
    date.setDate(date.getDate() + 1);
  } else if (frequency === "Weekly") {
    date.setDate(date.getDate() + 7);
  } else {
    date.setDate(date.getDate() + 30);
  }

  return `${date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })}, 9:00 AM`;
}

export default function ScheduleReportModal({
  open,
  onClose,
  onSave,
}: ScheduleReportModalProps) {
  const [name, setName] = useState("");
  const [type, setType] = useState<ReportPageType>("sentiment");
  const [frequency, setFrequency] =
    useState<ReportScheduleFrequency>("Weekly");
  const [delivery, setDelivery] = useState<ReportScheduleDelivery>("Email");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, open]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("Schedule name is required.");
      return;
    }

    onSave({
      name: name.trim(),
      type,
      frequency,
      delivery,
      nextRun: getNextRunLabel(frequency).split(",")[0],
    });
  };

  return (
    <div
      id="scheduleModal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="scheduleModalTitle"
        className="w-full max-w-lg rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-2xl sm:p-6"
        onMouseDown={(event) => event.stopPropagation()}>
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <h2
              id="scheduleModalTitle"
              className="text-lg font-bold text-[#111827]">
              Schedule New Report
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Set up a recurring report delivery for your team.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close schedule modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#94A3B8] transition hover:bg-[#F1F5F9] hover:text-[#475569]">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="scheduleName"
                className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Schedule Name
              </label>
              <input
                id="scheduleName"
                type="text"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  if (error) setError("");
                }}
                placeholder="e.g. Weekly Leadership Digest"
                maxLength={90}
                className={fieldClasses}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="scheduleType"
                  className="mb-1.5 block text-xs font-semibold text-[#475569]">
                  Report Type
                </label>
                <select
                  id="scheduleType"
                  value={type}
                  onChange={(event) =>
                    setType(event.target.value as ReportPageType)
                  }
                  className={fieldClasses}>
                  {reportTypeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="scheduleFrequency"
                  className="mb-1.5 block text-xs font-semibold text-[#475569]">
                  Frequency
                </label>
                <select
                  id="scheduleFrequency"
                  value={frequency}
                  onChange={(event) =>
                    setFrequency(
                      event.target.value as ReportScheduleFrequency,
                    )
                  }
                  className={fieldClasses}>
                  {scheduleFrequencyOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="scheduleDelivery"
                className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Delivery Method
              </label>
              <select
                id="scheduleDelivery"
                value={delivery}
                onChange={(event) =>
                  setDelivery(event.target.value as ReportScheduleDelivery)
                }
                className={fieldClasses}>
                {scheduleDeliveryOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-indigo-100 bg-indigo-50/60 px-3.5 py-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-indigo-500">
                  Next run
                </p>
                <p className="mt-0.5 text-xs font-bold text-indigo-900">
                  {getNextRunLabel(frequency)}
                </p>
              </div>
              <i className="fa-regular fa-clock text-indigo-400"></i>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="mt-3 rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-600">
              <i className="fa-solid fa-circle-exclamation mr-1.5"></i>
              {error}
            </p>
          )}

          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E2E5EC] bg-white px-4 py-2.5 text-sm font-semibold text-[#64748B] transition hover:bg-[#F8FAFC]">
              Cancel
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">
              <i className="fa-regular fa-calendar-plus mr-2"></i>
              Create Schedule
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
