"use client";

import { useState, type FormEvent } from "react";
import {
  defaultReportSections,
  reportFormatOptions,
  reportSectionOptions,
  reportTypeOptions,
} from "@/data/admin/reports";
import useCurrentTime from "@/hooks/useCurrentTime";
import {
  addDays,
  addMonths,
  toDateInputValue,
} from "@/services/helpers/report.helper";
import type {
  ReportDraft,
  ReportFormat,
  ReportType,
} from "@/type/type/report.type";

interface GenerateReportCardProps {
  isGenerating: boolean;
  isLive: boolean;
  onGenerate: (draft: ReportDraft) => Promise<void>;
}

const fieldClasses =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

const emptyDraft: ReportDraft = {
  name: "",
  type: "feedback-summary",
  format: "pdf",
  rangeStart: "",
  rangeEnd: "",
  sections: defaultReportSections,
};

export default function GenerateReportCard({
  isGenerating,
  isLive,
  onGenerate,
}: GenerateReportCardProps) {
  const [draft, setDraft] = useState<ReportDraft>(emptyDraft);
  const [error, setError] = useState("");
  const nowMs = useCurrentTime();

  const defaultStart =
    nowMs > 0 ? toDateInputValue(new Date(nowMs - 29 * 86400000)) : "";
  const defaultEnd = nowMs > 0 ? toDateInputValue(new Date(nowMs)) : "";
  const rangeStart = draft.rangeStart || defaultStart;
  const rangeEnd = draft.rangeEnd || defaultEnd;

  const updateDraft = <Key extends keyof ReportDraft>(
    key: Key,
    value: ReportDraft[Key],
  ) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const toggleSection = (sectionId: string) => {
    setDraft((current) => ({
      ...current,
      sections: current.sections.includes(sectionId)
        ? current.sections.filter((item) => item !== sectionId)
        : [...current.sections, sectionId],
    }));
  };

  const applyQuickRange = (days: number) => {
    setDraft((current) => ({
      ...current,
      rangeStart: addDays(-(days - 1)),
      rangeEnd: addDays(0),
    }));
  };

  const applyYearRange = () => {
    setDraft((current) => ({
      ...current,
      rangeStart: addMonths(-12),
      rangeEnd: addDays(0),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!rangeStart || !rangeEnd) {
      setError("Please choose a date range.");
      return;
    }

    if (new Date(rangeStart) > new Date(rangeEnd)) {
      setError("The start date must be before the end date.");
      return;
    }

    if (draft.sections.length === 0) {
      setError("Select at least one section to include in the report.");
      return;
    }

    try {
      await onGenerate({
        ...draft,
        rangeStart,
        rangeEnd,
      });
    } catch (generateError) {
      setError(
        typeof generateError === "string"
          ? generateError
          : "Unable to generate the report. Please try again.",
      );
    }
  };

  return (
    <article className="mb-5 h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Generate Report</h2>
          <p className="mt-1 text-sm text-slate-500">
            Build a report from your latest feedback data.
          </p>
        </div>

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <i className="fa-solid fa-wand-magic-sparkles"></i>
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="report-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            Report name
          </label>
          <input
            id="report-name"
            type="text"
            value={draft.name}
            onChange={(event) => updateDraft("name", event.target.value)}
            placeholder="e.g. Weekly leadership digest"
            maxLength={90}
            className={fieldClasses}
          />
        </div>

        <div>
          <label
            htmlFor="report-type"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            Report type
          </label>
          <select
            id="report-type"
            value={draft.type}
            onChange={(event) =>
              updateDraft("type", event.target.value as ReportType)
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
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Date range
            </span>

            <div className="flex items-center gap-1">
              {[
                { label: "7D", days: 7 },
                { label: "30D", days: 30 },
                { label: "90D", days: 90 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyQuickRange(preset.days)}
                  className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-500 transition hover:bg-slate-200 hover:text-slate-700">
                  {preset.label}
                </button>
              ))}

              <button
                type="button"
                onClick={applyYearRange}
                className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-500 transition hover:bg-slate-200 hover:text-slate-700">
                12M
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              value={rangeStart}
              max={rangeEnd}
              onChange={(event) => updateDraft("rangeStart", event.target.value)}
              aria-label="Report start date"
              className={fieldClasses}
            />
            <input
              type="date"
              value={rangeEnd}
              min={rangeStart}
              onChange={(event) => updateDraft("rangeEnd", event.target.value)}
              aria-label="Report end date"
              className={fieldClasses}
            />
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            Output format
          </span>

          <div className="grid grid-cols-3 gap-2">
            {reportFormatOptions.map((option) => {
              const isActive = draft.format === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateDraft("format", option.value as ReportFormat)}
                  aria-pressed={isActive}
                  className={`flex items-center justify-center rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    isActive
                      ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                      : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50"
                  }`}>
                  <i className={`${option.icon} ${option.iconClasses} mr-2`}></i>
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            Include sections
          </span>

          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {reportSectionOptions.map((section) => {
              const isChecked = draft.sections.includes(section.id);

              return (
                <label
                  key={section.id}
                  className={`flex cursor-pointer items-start rounded-xl border p-2.5 transition ${
                    isChecked
                      ? "border-indigo-200 bg-indigo-50/70"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}>
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleSection(section.id)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-indigo-600"
                  />

                  <span className="ml-2 min-w-0">
                    <span className="block text-xs font-semibold text-slate-700">
                      {section.label}
                    </span>
                    <span className="mt-0.5 block text-[10px] leading-4 text-slate-400">
                      {section.description}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-3 text-xs leading-5 text-slate-500">
          <i
            className={`mr-1.5 ${
              isLive ? "fa-solid fa-circle-check text-emerald-500" : "fa-solid fa-circle-info text-amber-500"
            }`}></i>
          {isLive
            ? "Exports use the latest analytics and feedback loaded from the API."
            : "Live analytics are unavailable; exports use the report preview snapshot."}
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-600">
            <i className="fa-solid fa-circle-exclamation mr-1.5"></i>
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isGenerating}
          className="flex w-full items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-75">
          <i
            className={`mr-2 ${
              isGenerating ? "fa-solid fa-spinner fa-spin" : "fa-solid fa-download"
            }`}></i>
          {isGenerating ? "Generating report..." : "Generate & Download"}
        </button>
      </form>
    </article>
  );
}
