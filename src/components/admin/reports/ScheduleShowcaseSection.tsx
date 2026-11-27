"use client";

import { useState, type FormEvent } from "react";
import {
  feedbackCategoryOptions,
  generateReportTypeOptions,
  reportDateRangeOptions,
  scheduleDeliveryOptions,
  scheduleFrequencyOptions,
  sentimentFilterOptions,
} from "@/data/admin/reportPage";
import type {
  ReportPageType,
  ReportScheduleDelivery,
  ReportScheduleFrequency,
  ReportScheduleStatus,
} from "@/data/admin/reportPage";

export interface ShowcaseScheduleDraft {
  name: string;
  type: ReportPageType;
  dateRange: string;
  category: string;
  sentiment: string;
  frequency: ReportScheduleFrequency;
  startDate: string;
  delivery: ReportScheduleDelivery;
  email: string;
  status: ReportScheduleStatus;
  nextRun: string;
}

interface ScheduleShowcaseSectionProps {
  onCreate: (draft: ShowcaseScheduleDraft) => void;
}

const fieldClasses =
  "w-full rounded-xl border border-[#E2E5EC] bg-white px-3.5 py-2.5 text-sm text-[#334155] outline-none transition placeholder:text-[#94A3B8] focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

const deliveryIcons: Record<ReportScheduleDelivery, string> = {
  Email: "fa-regular fa-envelope",
  Slack: "fa-brands fa-slack",
  Both: "fa-solid fa-shuffle",
};

const sentimentStyles: Record<string, string> = {
  "All Sentiments": "bg-indigo-600 text-white border-indigo-600",
  Positive: "bg-emerald-600 text-white border-emerald-600",
  Neutral: "bg-slate-600 text-white border-slate-600",
  Negative: "bg-red-600 text-white border-red-600",
};

function formatDateLabel(value: string): string {
  const date = new Date(`${value}T12:00:00`);

  if (Number.isNaN(date.getTime())) return "Not scheduled";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const initialForm = {
  name: "",
  type: "sentiment" as ReportPageType,
  dateRange: "Last 30 Days",
  category: "All Categories",
  sentiment: "All Sentiments",
  frequency: "Weekly" as ReportScheduleFrequency,
  startDate: "2026-11-25",
  delivery: "Email" as ReportScheduleDelivery,
  email: "",
  status: "Active" as ReportScheduleStatus,
};

export default function ScheduleShowcaseSection({
  onCreate,
}: ScheduleShowcaseSectionProps) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [savedName, setSavedName] = useState("");
  const [savedAt, setSavedAt] = useState("");

  const updateForm = <Key extends keyof typeof form>(
    key: Key,
    value: (typeof form)[Key],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (error) setError("");
  };

  const handleReset = () => {
    setForm(initialForm);
    setError("");
    setSaved(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim()) {
      setError("Schedule name is required.");
      return;
    }

    if (form.delivery !== "Slack" && !form.email.trim()) {
      setError("Email address is required for email delivery.");
      return;
    }

    if (
      form.delivery !== "Slack" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    setSavedName(form.name.trim());
    setSavedAt(
      new Date().toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }),
    );
    setSaved(true);
    onCreate({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      nextRun: formatDateLabel(form.startDate),
    });
  };

  return (
    <section className="mb-6 rounded-2xl border border-[#E2E5EC] bg-[#F8FAFC] p-5 sm:p-6">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold text-[#111827]">
              Schedule New Report
            </h2>
            <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-indigo-700">
              Modal design
            </span>
          </div>
          <p className="mt-1 text-sm text-[#64748B]">
            Full scheduling form with validation, delivery options, and toast
            feedback.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-[#64748B] shadow-sm">
          <i className="fa-regular fa-window-maximize mr-1.5 text-indigo-500"></i>
          Preview
        </span>
      </div>

      <div className="mx-auto w-full max-w-3xl rounded-2xl border border-[#E2E5EC] bg-white shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-[#EEF1F6] p-5">
          <div>
            <h3 className="text-base font-bold text-[#111827]">
              Schedule Report
            </h3>
            <p className="mt-1 text-xs text-[#64748B]">
              Configure the report, cadence, and delivery details.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset schedule preview"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#94A3B8] transition hover:bg-[#F1F5F9] hover:text-[#475569]">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="showcaseScheduleName"
                className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Schedule Name
              </label>
              <input
                id="showcaseScheduleName"
                type="text"
                value={form.name}
                onChange={(event) => updateForm("name", event.target.value)}
                placeholder="e.g. Weekly Product Insights"
                maxLength={90}
                className={fieldClasses}
              />
            </div>

            <div>
              <label
                htmlFor="showcaseReportType"
                className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Report Type
              </label>
              <select
                id="showcaseReportType"
                value={form.type}
                onChange={(event) =>
                  updateForm("type", event.target.value as ReportPageType)
                }
                className={fieldClasses}>
                {generateReportTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="showcaseDateRange"
                className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Date Range
              </label>
              <select
                id="showcaseDateRange"
                value={form.dateRange}
                onChange={(event) =>
                  updateForm("dateRange", event.target.value)
                }
                className={fieldClasses}>
                {reportDateRangeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="showcaseCategory"
                className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Feedback Category
              </label>
              <select
                id="showcaseCategory"
                value={form.category}
                onChange={(event) =>
                  updateForm("category", event.target.value)
                }
                className={fieldClasses}>
                {feedbackCategoryOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="showcaseStartDate"
                className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Start Date
              </label>
              <input
                id="showcaseStartDate"
                type="date"
                value={form.startDate}
                onChange={(event) =>
                  updateForm("startDate", event.target.value)
                }
                className={fieldClasses}
              />
            </div>

            <div className="sm:col-span-2">
              <span className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Sentiment Filter
              </span>
              <div className="flex flex-wrap gap-1.5">
                {sentimentFilterOptions.map((option) => {
                  const isActive = form.sentiment === option;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => updateForm("sentiment", option)}
                      aria-pressed={isActive}
                      className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold transition ${
                        isActive
                          ? sentimentStyles[option]
                          : "border-[#E2E5EC] bg-white text-[#64748B] hover:bg-[#F8FAFC]"
                      }`}>
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sm:col-span-2">
              <span className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Frequency
              </span>
              <div className="grid grid-cols-3 gap-2">
                {scheduleFrequencyOptions.map((option) => {
                  const isActive = form.frequency === option;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => updateForm("frequency", option)}
                      aria-pressed={isActive}
                      className={`rounded-xl border px-3 py-2.5 text-left transition ${
                        isActive
                          ? "border-indigo-300 bg-indigo-50"
                          : "border-[#E2E5EC] bg-white hover:bg-[#F8FAFC]"
                      }`}>
                      <span
                        className={`block text-xs font-bold ${
                          isActive ? "text-indigo-700" : "text-[#475569]"
                        }`}>
                        {option}
                      </span>
                      <span className="mt-0.5 block text-[9px] text-[#94A3B8]">
                        {option === "Daily"
                          ? "Every day"
                          : option === "Weekly"
                            ? "Every week"
                            : "Once a month"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sm:col-span-2">
              <span className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Delivery Method
              </span>
              <div className="grid grid-cols-3 gap-2">
                {scheduleDeliveryOptions.map((option) => {
                  const isActive = form.delivery === option;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => updateForm("delivery", option)}
                      aria-pressed={isActive}
                      className={`flex items-center justify-center rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                        isActive
                          ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                          : "border-[#E2E5EC] bg-white text-[#64748B] hover:bg-[#F8FAFC]"
                      }`}>
                      <i className={`${deliveryIcons[option]} mr-2`}></i>
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="showcaseEmail"
                className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Email Address
              </label>
              <input
                id="showcaseEmail"
                type="email"
                value={form.email}
                onChange={(event) => updateForm("email", event.target.value)}
                placeholder="team@textsense.io"
                className={fieldClasses}
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EEF1F6] bg-[#F8FAFC] px-3.5 py-3">
              <div>
                <p className="text-xs font-semibold text-[#475569]">
                  Schedule status
                </p>
                <p className="mt-0.5 text-[10px] text-[#94A3B8]">
                  Pause to stop deliveries without deleting the schedule.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  updateForm(
                    "status",
                    form.status === "Active" ? "Paused" : "Active",
                  )
                }
                aria-pressed={form.status === "Active"}
                className={`relative h-6 w-11 rounded-full transition ${
                  form.status === "Active" ? "bg-emerald-500" : "bg-slate-300"
                }`}>
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
                    form.status === "Active" ? "left-[22px]" : "left-0.5"
                  }`}></span>
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50/60 px-3.5 py-3">
            <i className="fa-regular fa-clock text-indigo-500"></i>
            <p className="text-[11px] text-indigo-800">
              <span className="font-bold">Next run:</span>{" "}
              {formatDateLabel(form.startDate)}, 9:00 AM
            </p>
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
              onClick={handleReset}
              className="rounded-xl border border-[#E2E5EC] bg-white px-4 py-2.5 text-sm font-semibold text-[#64748B] transition hover:bg-[#F8FAFC]">
              Reset
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">
              <i className="fa-regular fa-calendar-plus mr-2"></i>
              Save Schedule
            </button>
          </div>
        </form>

        {saved && (
          <div className="border-t border-[#EEF1F6] p-4">
            <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                <i className="fa-solid fa-check text-[10px]"></i>
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-emerald-900">
                      Schedule created successfully
                    </p>
                    <p className="mt-1 text-[10px] leading-4 text-emerald-700">
                      {savedName} will be delivered{" "}
                      {form.frequency.toLowerCase()} starting{" "}
                      {formatDateLabel(form.startDate)}.
                    </p>
                    <p className="mt-1 text-[9px] text-emerald-600">
                      {savedAt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSaved(false)}
                    aria-label="Dismiss schedule toast"
                    className="text-emerald-500 transition hover:text-emerald-700">
                    <i className="fa-solid fa-xmark text-[10px]"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
