"use client";

import { useState } from "react";
import { toast } from "sonner";

export default function ScheduleStatesSection() {
  const [successVisible, setSuccessVisible] = useState(true);
  const [deleteState, setDeleteState] = useState<
    "idle" | "deleted" | "cancelled"
  >("idle");
  const [loading, setLoading] = useState(false);

  const handleDelete = () => {
    setDeleteState("deleted");
    toast.success("Schedule deleted successfully");
  };

  const handleCancel = () => {
    setDeleteState("cancelled");
    toast.message("Schedule deletion cancelled");
  };

  const handleLoading = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1600);
  };

  return (
    <section className="mb-6">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-[#111827]">Schedule States</h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Feedback and confirmation patterns for scheduled report actions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4 shadow-sm">
          <div id="scheduleSuccessToast" className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
              <i className="fa-solid fa-check text-xs"></i>
            </span>

            <div className="min-w-0 flex-1">
              {successVisible ? (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold text-emerald-900">
                      Schedule Created
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccessVisible(false)}
                      aria-label="Dismiss success message"
                      className="text-emerald-500 transition hover:text-emerald-700">
                      <i className="fa-solid fa-xmark text-[10px]"></i>
                    </button>
                  </div>
                  <p className="mt-1 text-[10px] leading-4 text-emerald-700">
                    Weekly Sentiment Digest will run every Monday at 9:00 AM.
                  </p>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setSuccessVisible(true)}
                  className="text-[10px] font-semibold text-emerald-700 underline">
                  Show success toast
                </button>
              )}
            </div>
          </div>

          <p className="mt-3 text-[10px] font-medium text-emerald-600">
            Success feedback after creating a schedule.
          </p>
        </article>

        <article className="rounded-2xl border border-[#E2E5EC] bg-white p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500">
              <i className="fa-regular fa-trash-can text-xs"></i>
            </span>

            <div className="min-w-0 flex-1">
              {deleteState === "idle" ? (
                <>
                  <p className="text-xs font-bold text-[#111827]">
                    Delete Schedule?
                  </p>
                  <p className="mt-1 text-[10px] leading-4 text-[#64748B]">
                    This will permanently remove the schedule and stop future
                    deliveries.
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="rounded-lg border border-[#E2E5EC] bg-white px-3 py-1.5 text-[10px] font-semibold text-[#475569] transition hover:bg-[#F8FAFC]">
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleDelete}
                      className="rounded-lg bg-red-600 px-3 py-1.5 text-[10px] font-semibold text-white transition hover:bg-red-700">
                      Delete
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-xs font-bold text-[#111827]">
                    {deleteState === "deleted"
                      ? "Schedule deleted"
                      : "Deletion cancelled"}
                  </p>
                  <p className="mt-1 text-[10px] leading-4 text-[#64748B]">
                    {deleteState === "deleted"
                      ? "The schedule has been removed from your library."
                      : "The schedule is still active and unchanged."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setDeleteState("idle")}
                    className="mt-3 text-[10px] font-semibold text-indigo-600 underline">
                    Reset example
                  </button>
                </>
              )}
            </div>
          </div>
        </article>

        <article className="rounded-2xl border border-[#E2E5EC] bg-white p-4 shadow-sm">
          <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-[#E2E5EC] bg-[#F8FAFC] px-3 py-6 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#94A3B8] shadow-sm">
              <i className="fa-solid fa-magnifying-glass"></i>
            </span>
            <p className="mt-2 text-xs font-bold text-[#111827]">
              No schedules found
            </p>
            <p className="mt-1 text-[10px] leading-4 text-[#94A3B8]">
              Try adjusting your search or filters.
            </p>
            <button
              type="button"
              onClick={() => toast.message("Schedule filters cleared")}
              className="mt-3 text-[10px] font-semibold text-indigo-600 underline">
              Clear Filters
            </button>
          </div>
        </article>

        <article className="rounded-2xl border border-[#E2E5EC] bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#111827]">Loading</h3>
            <button
              type="button"
              onClick={handleLoading}
              disabled={loading}
              className="text-[10px] font-semibold text-indigo-600 underline disabled:cursor-wait disabled:opacity-60">
              {loading ? "Loading..." : "Show Loading"}
            </button>
          </div>

          <div className="space-y-2">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className={`flex items-center gap-2 rounded-lg border border-[#F1F5F9] p-2 ${
                  loading ? "animate-pulse" : ""
                }`}>
                <div className="h-7 w-7 rounded-lg bg-[#F1F5F9]"></div>
                <div className="flex-1 space-y-1.5">
                  <div className="h-1.5 w-3/4 rounded-full bg-[#E2E8F0]"></div>
                  <div className="h-1.5 w-1/2 rounded-full bg-[#F1F5F9]"></div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-3 text-[10px] text-[#94A3B8]">
            Skeleton rows while schedules load.
          </p>
        </article>
      </div>
    </section>
  );
}
