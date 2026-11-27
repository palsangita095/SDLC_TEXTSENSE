"use client";

import { useId, useState } from "react";
import { toast } from "sonner";
import {
  feedbackDeleteCategory,
  reassignCategoryOptions,
} from "@/data/admin/categoryDetail";
import CategoryDetailSectionHeading from "./CategoryDetailSectionHeading";

type DeleteOption = "reassign" | "uncategorized";

export default function DeleteCategoryWithFeedbackCard() {
  const [deleteOption, setDeleteOption] = useState<DeleteOption>("reassign");
  const [reassignTo, setReassignTo] = useState(reassignCategoryOptions[0]);
  const [confirmed, setConfirmed] = useState(false);

  const checkboxId = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const handleDelete = () => {
    if (!confirmed) return;

    const destination =
      deleteOption === "reassign" ? reassignTo : "Uncategorized";

    toast.success(
      `Category deleted. ${feedbackDeleteCategory.feedbackCount} feedback items moved to ${destination}.`,
    );
    setConfirmed(false);
  };

  const optionBaseClasses =
    "flex cursor-pointer items-start rounded-xl border p-3 transition sm:p-4";
  const selectedOptionClasses =
    "border-[#4938d4] bg-[#f0efff]";
  const idleOptionClasses =
    "border-[#e1e4eb] bg-white hover:border-[#c9c5ff]";

  return (
    <section id="delete-feedback-demo" className="mb-8 scroll-mt-6">
      <CategoryDetailSectionHeading
        marker="b"
        markerClasses="bg-[#c15b08]"
        title="Delete – feedback assigned"
      />

      <div className="flex items-center justify-center rounded-2xl bg-[#383c53] p-3 shadow-sm sm:p-5">
        <div className="w-full max-w-[510px] overflow-hidden rounded-2xl bg-white shadow-2xl">
          <div className="p-5 sm:p-7">
            <div className="mb-4 flex items-start">
              <div className="mr-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fff1f1]">
                <svg
                  aria-hidden="true"
                  className="h-6 w-6 text-[#e52525]"
                  fill="currentColor"
                  viewBox="0 0 24 24">
                  <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12ZM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4Z" />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-bold sm:text-xl">
                  Delete “{feedbackDeleteCategory.name}”?
                </h3>

                <p className="mt-1 text-sm text-[#71809b]">
                  Choose what happens to its feedback before deleting.
                </p>
              </div>
            </div>

            <div className="mb-4 flex items-start rounded-xl border border-[#e77b12] bg-[#fffbeb] p-3">
              <span className="mr-3 shrink-0 text-lg text-[#c15b08]">⚠</span>

              <p className="text-sm font-semibold leading-6 text-[#c15b08]">
                {feedbackDeleteCategory.feedbackCount} feedback items are
                assigned to this category
              </p>
            </div>

            <div
              className={`${optionBaseClasses} mb-4 ${
                deleteOption === "reassign"
                  ? selectedOptionClasses
                  : idleOptionClasses
              }`}>
              <label className="flex min-w-0 flex-1 cursor-pointer items-start">
                <input
                  type="radio"
                  name="deleteOption"
                  value="reassign"
                  checked={deleteOption === "reassign"}
                  onChange={() => setDeleteOption("reassign")}
                  className="mr-3 mt-0.5 h-5 w-5 shrink-0 accent-[#4938d4]"
                />

                <span className="text-sm font-bold">
                  Reassign to another category
                </span>
              </label>

              <div className="mt-3 sm:pl-8">
                <select
                  value={reassignTo}
                  onChange={(event) => setReassignTo(event.target.value)}
                  disabled={deleteOption !== "reassign"}
                  aria-label="Select a category to reassign feedback"
                  className="w-full min-w-0 rounded-xl border border-[#e1e4eb] bg-white px-3 py-3 text-sm outline-none transition focus:border-[#4938d4] disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400">
                  {reassignCategoryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label
              className={`${optionBaseClasses} mb-4 ${
                deleteOption === "uncategorized"
                  ? selectedOptionClasses
                  : idleOptionClasses
              }`}>
              <input
                type="radio"
                name="deleteOption"
                value="uncategorized"
                checked={deleteOption === "uncategorized"}
                onChange={() => setDeleteOption("uncategorized")}
                className="mr-3 mt-0.5 h-5 w-5 shrink-0 accent-[#4938d4]"
              />

              <span className="text-sm font-bold">Move to Uncategorized</span>
            </label>

            <label
              htmlFor={checkboxId}
              className="flex cursor-pointer items-start">
              <input
                id={checkboxId}
                type="checkbox"
                checked={confirmed}
                onChange={(event) => setConfirmed(event.target.checked)}
                className="mr-3 mt-0.5 h-5 w-5 shrink-0 accent-[#4938d4]"
              />

              <span className="text-sm leading-6">
                I understand this will affect{" "}
                {feedbackDeleteCategory.feedbackCount} feedback items{" "}
                <span className="font-bold text-red-500">*</span>
              </span>
            </label>
          </div>

          <div className="border-t border-[#e5e7eb] bg-[#f7f8fc] px-5 py-4 sm:px-7">
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => {
                  setConfirmed(false);
                  toast("Category deletion cancelled");
                }}
                className="mt-2 w-full rounded-xl border border-[#e1e4eb] bg-white px-5 py-3 text-sm font-bold transition hover:bg-gray-100 sm:mt-0 sm:mr-2 sm:w-auto">
                Cancel
              </button>

              <button
                type="button"
                id="deleteBtn"
                disabled={!confirmed}
                onClick={handleDelete}
                className={`w-full rounded-xl px-5 py-3 text-sm font-bold text-white transition sm:w-auto ${
                  confirmed
                    ? "bg-[#e52525] hover:bg-red-700"
                    : "cursor-not-allowed bg-[#fca5a5]"
                }`}>
                Delete Category
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
