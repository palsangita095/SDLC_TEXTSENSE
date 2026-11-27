"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";

interface UiStatesSectionProps {
  onClearFilters: () => void;
  onGenerateClick: () => void;
}

const cardClasses =
  "flex h-full flex-col rounded-2xl border border-[#E2E5EC] bg-white p-4 shadow-sm";

export default function UiStatesSection({
  onClearFilters,
  onGenerateClick,
}: UiStatesSectionProps) {
  const [validationName, setValidationName] = useState("");
  const [validationError, setValidationError] = useState("");
  const [validationSuccess, setValidationSuccess] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [generationDone, setGenerationDone] = useState(false);
  const [successToastVisible, setSuccessToastVisible] = useState(true);
  const [retrying, setRetrying] = useState(false);
  const [retrySuccess, setRetrySuccess] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [deleteState, setDeleteState] = useState<
    "idle" | "deleted" | "cancelled"
  >("idle");
  const generationTimer = useRef<number | null>(null);
  const retryTimer = useRef<number | null>(null);
  const loadingTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (generationTimer.current) window.clearInterval(generationTimer.current);
      if (retryTimer.current) window.clearTimeout(retryTimer.current);
      if (loadingTimer.current) window.clearTimeout(loadingTimer.current);
    };
  }, []);

  const handleValidation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validationName.trim()) {
      setValidationError("Report name is required.");
      setValidationSuccess(false);
      return;
    }

    setValidationError("");
    setValidationSuccess(true);
    toast.success("Validation passed");
  };

  const startGeneration = () => {
    if (generating) return;

    setGenerating(true);
    setGenerationDone(false);
    setProgress(0);
    let current = 0;

    generationTimer.current = window.setInterval(() => {
      current += 10;
      setProgress(current);

      if (current >= 100) {
        if (generationTimer.current) {
          window.clearInterval(generationTimer.current);
          generationTimer.current = null;
        }
        setGenerating(false);
        setGenerationDone(true);
        toast.success("Report generated successfully");
      }
    }, 220);
  };

  const handleRetry = () => {
    setRetrying(true);
    setRetrySuccess(false);

    retryTimer.current = window.setTimeout(() => {
      setRetrying(false);
      setRetrySuccess(true);
      toast.success("Report retry succeeded");
    }, 1200);
  };

  const showTableLoading = () => {
    setTableLoading(true);

    if (loadingTimer.current) window.clearTimeout(loadingTimer.current);

    loadingTimer.current = window.setTimeout(() => {
      setTableLoading(false);
    }, 1600);
  };

  const handleDelete = () => {
    setDeleteState("deleted");
    toast.success("Report deleted successfully");
  };

  const handleCancelDelete = () => {
    setDeleteState("cancelled");
    toast.message("Report deletion cancelled");
  };

  const handleClearFilters = () => {
    onClearFilters();
    toast.message("Report filters cleared");
  };

  return (
    <section className="mb-6">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-[#111827]">UI States</h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Interactive examples of report page states and feedback.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className={cardClasses}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#111827]">
              Form Validation
            </h3>
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[9px] font-semibold text-red-600">
              Error
            </span>
          </div>

          <form onSubmit={handleValidation} className="flex flex-1 flex-col">
            <input
              type="text"
              value={validationName}
              onChange={(event) => {
                setValidationName(event.target.value);
                if (validationError) setValidationError("");
                if (validationSuccess) setValidationSuccess(false);
              }}
              placeholder="Report name"
              className={`w-full rounded-xl border px-3 py-2.5 text-xs outline-none transition ${
                validationError
                  ? "border-red-300 bg-red-50 text-red-700 focus:border-red-400"
                  : "border-[#E2E5EC] bg-white text-[#475569] focus:border-indigo-400"
              }`}
            />

            {validationError && (
              <p className="mt-1.5 text-[10px] font-medium text-red-600">
                <i className="fa-solid fa-circle-exclamation mr-1"></i>
                {validationError}
              </p>
            )}

            {validationSuccess && (
              <p className="mt-1.5 text-[10px] font-medium text-emerald-600">
                <i className="fa-solid fa-circle-check mr-1"></i>
                Looks good. Ready to generate.
              </p>
            )}

            <button
              id="uiValidateBtn"
              type="submit"
              className="mt-auto rounded-lg bg-indigo-600 px-3 py-2 text-[10px] font-semibold text-white transition hover:bg-indigo-700">
              Generate Report
            </button>
          </form>
        </article>

        <article className={cardClasses}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#111827]">Generating</h3>
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[9px] font-semibold text-indigo-600">
              Progress
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-center rounded-xl bg-[#F8FAFC] p-3">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#475569]">
              <span>{generationDone ? "Complete" : "Generating report"}</span>
              <span>{progress}%</span>
            </div>

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#E2E8F0]">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all duration-200"
                style={{ width: `${progress}%` }}></div>
            </div>

            <p className="mt-2 text-[10px] text-[#94A3B8]">
              {generationDone
                ? "Your report is ready."
                : "Preparing charts and data..."}
            </p>
          </div>

          <button
            id="startGeneration"
            type="button"
            onClick={startGeneration}
            disabled={generating}
            className="mt-3 rounded-lg bg-indigo-600 px-3 py-2 text-[10px] font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-60">
            {generating ? "Generating..." : "Start Generation"}
          </button>
        </article>

        <article className={cardClasses}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#111827]">
              Success Toast
            </h3>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-600">
              Success
            </span>
          </div>

          <div id="successToast" className="flex flex-1 items-center">
            {successToastVisible ? (
              <div className="flex w-full items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <i className="fa-solid fa-check text-[9px]"></i>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-1">
                    <p className="text-[11px] font-bold text-emerald-900">
                      Report generated
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccessToastVisible(false)}
                      aria-label="Dismiss success toast"
                      className="text-emerald-500 hover:text-emerald-700">
                      <i className="fa-solid fa-xmark text-[9px]"></i>
                    </button>
                  </div>
                  <p className="mt-0.5 text-[9px] leading-4 text-emerald-700">
                    Weekly sentiment report is ready.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById("recentReportsSection")
                        ?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }
                    className="mt-1 text-[9px] font-semibold text-emerald-700 underline">
                    View report
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSuccessToastVisible(true)}
                className="w-full rounded-xl border border-dashed border-emerald-200 bg-emerald-50/50 px-3 py-4 text-[10px] font-semibold text-emerald-700">
                Show success toast
              </button>
            )}
          </div>
        </article>

        <article className={cardClasses}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#111827]">
              Generation Error
            </h3>
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[9px] font-semibold text-red-600">
              Retry
            </span>
          </div>

          <div
            className={`flex flex-1 flex-col items-center justify-center rounded-xl border px-3 py-4 text-center ${
              retrySuccess
                ? "border-emerald-200 bg-emerald-50/60"
                : "border-red-100 bg-red-50/60"
            }`}>
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm ${
                retrySuccess ? "text-emerald-500" : "text-red-500"
              }`}>
              <i
                className={`${
                  retrySuccess
                    ? "fa-solid fa-circle-check"
                    : "fa-solid fa-triangle-exclamation"
                }`}></i>
            </span>
            <p
              className={`mt-2 text-[11px] font-bold ${
                retrySuccess ? "text-emerald-900" : "text-[#7F1D1D]"
              }`}>
              {retrySuccess ? "Retry successful" : "Generation failed"}
            </p>
            <p
              className={`mt-1 text-[9px] leading-4 ${
                retrySuccess ? "text-emerald-600" : "text-red-500"
              }`}>
              {retrySuccess
                ? "Your report is ready to download."
                : "We couldn't generate this report."}
            </p>

            <button
              id="retryGeneration"
              type="button"
              onClick={handleRetry}
              disabled={retrying}
              className="mt-2 inline-flex items-center rounded-lg bg-red-600 px-3 py-1.5 text-[9px] font-semibold text-white transition hover:bg-red-700 disabled:cursor-wait disabled:opacity-70">
              <i
                className={`mr-1 ${
                  retrying
                    ? "fa-solid fa-spinner fa-spin"
                    : "fa-solid fa-rotate-right"
                }`}></i>
              {retrying ? "Retrying..." : "Retry"}
            </button>
          </div>
        </article>

        <article className={cardClasses}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#111827]">
              Table Loading
            </h3>
            <button
              id="showSkeleton"
              type="button"
              onClick={showTableLoading}
              disabled={tableLoading}
              className="text-[9px] font-semibold text-indigo-600 underline disabled:cursor-wait disabled:opacity-60">
              {tableLoading ? "Loading..." : "Show Loading"}
            </button>
          </div>

          <div className="flex-1 space-y-2">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className={`flex items-center gap-2 rounded-lg border border-[#F1F5F9] p-2 ${
                  tableLoading ? "animate-pulse" : ""
                }`}>
                <div className="h-6 w-6 rounded-lg bg-[#F1F5F9]"></div>
                <div className="flex-1 space-y-1.5">
                  <div className="h-1.5 w-3/4 rounded-full bg-[#E2E8F0]"></div>
                  <div className="h-1.5 w-1/2 rounded-full bg-[#F1F5F9]"></div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-2 text-[9px] text-[#94A3B8]">
            Skeleton rows while reports load.
          </p>
        </article>

        <article className={cardClasses}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#111827]">
              Empty Search
            </h3>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-semibold text-slate-500">
              Empty
            </span>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[#E2E5EC] bg-[#F8FAFC] px-3 py-4 text-center">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#94A3B8] shadow-sm">
              <i className="fa-solid fa-magnifying-glass"></i>
            </span>
            <p className="mt-2 text-[11px] font-bold text-[#111827]">
              No reports found
            </p>
            <p className="mt-1 text-[9px] leading-4 text-[#94A3B8]">
              Try adjusting your search or filters.
            </p>
            <button
              id="clearReportFilters"
              type="button"
              onClick={handleClearFilters}
              className="mt-2 rounded-lg border border-[#E2E5EC] bg-white px-3 py-1.5 text-[9px] font-semibold text-[#475569] transition hover:bg-[#F8FAFC]">
              Clear Filters
            </button>
          </div>
        </article>

        <article className={cardClasses}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#111827]">
              No Reports Yet
            </h3>
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[9px] font-semibold text-indigo-600">
              First run
            </span>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[#E2E5EC] bg-[#F8FAFC] px-3 py-4 text-center">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-indigo-500 shadow-sm">
              <i className="fa-regular fa-file-lines"></i>
            </span>
            <p className="mt-2 text-[11px] font-bold text-[#111827]">
              No reports yet
            </p>
            <p className="mt-1 text-[9px] leading-4 text-[#94A3B8]">
              Generate your first report to see it here.
            </p>
            <button
              type="button"
              onClick={onGenerateClick}
              className="mt-2 rounded-lg bg-indigo-600 px-3 py-1.5 text-[9px] font-semibold text-white transition hover:bg-indigo-700">
              Generate Report
            </button>
          </div>
        </article>

        <article className={cardClasses}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#111827]">
              Delete Confirmation
            </h3>
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[9px] font-semibold text-red-600">
              Confirm
            </span>
          </div>

          <div
            id="deleteMessage"
            className="flex flex-1 flex-col items-center justify-center rounded-xl border border-[#E2E5EC] bg-[#F8FAFC] px-3 py-4 text-center">
            {deleteState === "idle" ? (
              <>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-red-500 shadow-sm">
                  <i className="fa-regular fa-trash-can"></i>
                </span>
                <p className="mt-2 text-[11px] font-bold text-[#111827]">
                  Delete this report?
                </p>
                <p className="mt-1 text-[9px] leading-4 text-[#94A3B8]">
                  This action cannot be undone.
                </p>

                <div className="mt-2 flex items-center gap-2">
                  <button
                    id="cancelDelete"
                    type="button"
                    onClick={handleCancelDelete}
                    className="rounded-lg border border-[#E2E5EC] bg-white px-3 py-1.5 text-[9px] font-semibold text-[#475569] transition hover:bg-[#F8FAFC]">
                    Cancel
                  </button>
                  <button
                    id="confirmDelete"
                    type="button"
                    onClick={handleDelete}
                    className="rounded-lg bg-red-600 px-3 py-1.5 text-[9px] font-semibold text-white transition hover:bg-red-700">
                    Delete
                  </button>
                </div>
              </>
            ) : (
              <>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
                  <i className="fa-solid fa-check"></i>
                </span>
                <p className="mt-2 text-[11px] font-bold text-[#111827]">
                  {deleteState === "deleted"
                    ? "Report deleted"
                    : "Deletion cancelled"}
                </p>
                <p className="mt-1 text-[9px] leading-4 text-[#94A3B8]">
                  {deleteState === "deleted"
                    ? "The report was removed from your library."
                    : "The report is still in your library."}
                </p>
                <button
                  type="button"
                  onClick={() => setDeleteState("idle")}
                  className="mt-2 text-[9px] font-semibold text-indigo-600 underline">
                  Reset example
                </button>
              </>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
