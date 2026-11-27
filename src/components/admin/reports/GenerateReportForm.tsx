"use client";

import { useState, type FormEvent } from "react";
import {
  feedbackCategoryOptions,
  generateReportTypeOptions,
  reportDateRangeOptions,
  reportFormatOptions,
  sentimentFilterOptions,
} from "@/data/admin/reportPage";
import type { ReportPageFormat, ReportPageType } from "@/data/admin/reportPage";

export interface GenerateReportDraft {
  name: string;
  type: ReportPageType;
  dateRange: string;
  category: string;
  sentiment: string;
  format: ReportPageFormat;
}

interface GenerateReportFormProps {
  onGenerate: (draft: GenerateReportDraft) => Promise<void>;
}

const fieldClasses =
  "w-full rounded-xl border border-[#E2E5EC] bg-white px-3.5 py-2.5 text-sm text-[#334155] outline-none transition placeholder:text-[#94A3B8] focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

const initialDraft: GenerateReportDraft = {
  name: "",
  type: "sentiment",
  dateRange: "Last 30 Days",
  category: "All Categories",
  sentiment: "All Sentiments",
  format: "PDF",
};

export default function GenerateReportForm({
  onGenerate,
}: GenerateReportFormProps) {
  const [draft, setDraft] = useState<GenerateReportDraft>(initialDraft);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateDraft = <Key extends keyof GenerateReportDraft>(
    key: Key,
    value: GenerateReportDraft[Key],
  ) => {
    setDraft((current) => ({ ...current, [key]: value }));
    if (error) setError("");
  };

  const handleReset = () => {
    setDraft(initialDraft);
    setError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!draft.name.trim()) {
      setError("Report name is required.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await onGenerate({ ...draft, name: draft.name.trim() });
      setDraft(initialDraft);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to generate the report. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <article className="h-full rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#111827]">Generate a Report</h2>
          <p className="mt-1 text-sm leading-6 text-[#64748B]">
            Configure a report from the latest feedback intelligence.
          </p>
        </div>

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <i className="fa-solid fa-wand-magic-sparkles"></i>
        </span>
      </div>

      <form id="generateReportForm" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="reportName"
              className="mb-1.5 block text-xs font-semibold text-[#475569]">
              Report Name
            </label>
            <input
              id="reportName"
              type="text"
              value={draft.name}
              onChange={(event) => updateDraft("name", event.target.value)}
              placeholder="e.g. Weekly Leadership Digest"
              maxLength={90}
              className={fieldClasses}
            />
          </div>

          <div>
            <label
              htmlFor="reportType"
              className="mb-1.5 block text-xs font-semibold text-[#475569]">
              Report Type
            </label>
            <select
              id="reportType"
              value={draft.type}
              onChange={(event) =>
                updateDraft("type", event.target.value as ReportPageType)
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
              htmlFor="reportDateRange"
              className="mb-1.5 block text-xs font-semibold text-[#475569]">
              Date Range
            </label>
            <select
              id="reportDateRange"
              value={draft.dateRange}
              onChange={(event) => updateDraft("dateRange", event.target.value)}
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
              htmlFor="feedbackCategory"
              className="mb-1.5 block text-xs font-semibold text-[#475569]">
              Feedback Category
            </label>
            <select
              id="feedbackCategory"
              value={draft.category}
              onChange={(event) => updateDraft("category", event.target.value)}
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
              htmlFor="sentimentFilter"
              className="mb-1.5 block text-xs font-semibold text-[#475569]">
              Sentiment Filter
            </label>
            <select
              id="sentimentFilter"
              value={draft.sentiment}
              onChange={(event) => updateDraft("sentiment", event.target.value)}
              className={fieldClasses}>
              {sentimentFilterOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <span className="mb-1.5 block text-xs font-semibold text-[#475569]">
              Output Format
            </span>

            <div className="grid grid-cols-3 gap-2">
              {reportFormatOptions.map((option) => {
                const isActive = draft.format === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => updateDraft("format", option.value)}
                    aria-pressed={isActive}
                    className={`flex items-center justify-center rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                      isActive
                        ? "border-indigo-300 bg-indigo-50 text-indigo-700 shadow-sm"
                        : "border-[#E2E5EC] bg-white text-[#64748B] hover:border-slate-300 hover:bg-[#F8FAFC]"
                    }`}>
                    <i className={`${option.icon} ${option.iconClasses} mr-2`}></i>
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-[#EEF1F6] bg-[#F8FAFC] px-3.5 py-3 text-[11px] leading-5 text-[#64748B]">
          <i className="fa-solid fa-circle-info mr-1.5 text-indigo-500"></i>
          Your report will use the latest feedback data and be downloaded in the
          selected format.
        </div>

        {error && (
          <p
            role="alert"
            className="mt-3 rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-600">
            <i className="fa-solid fa-circle-exclamation mr-1.5"></i>
            {error}
          </p>
        )}

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={handleReset}
            disabled={isSubmitting}
            className="rounded-xl border border-[#E2E5EC] bg-white px-4 py-2.5 text-sm font-semibold text-[#64748B] transition hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-60">
            Reset
          </button>

          <button
            id="generateReportBtn"
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-70">
            <i
              className={`mr-2 ${
                isSubmitting
                  ? "fa-solid fa-spinner fa-spin"
                  : "fa-solid fa-file-circle-plus"
              }`}></i>
            {isSubmitting ? "Generating..." : "Generate Report"}
          </button>
        </div>
      </form>
    </article>
  );
}
