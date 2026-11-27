"use client";

import type { FeedbackCategory } from "@/data/admin/categories";
import CategoryModalShell from "./CategoryModalShell";

interface DeleteCategoryModalProps {
  category: FeedbackCategory;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteCategoryModal({
  category,
  onClose,
  onConfirm,
}: DeleteCategoryModalProps) {
  return (
    <CategoryModalShell
      labelledBy="delete-category-title"
      onClose={onClose}
      maxWidthClass="max-w-md">
      <div className="px-5 pb-6 pt-5 text-center sm:px-6 sm:pt-6">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-xl text-red-600">
          <i className="fa-solid fa-triangle-exclamation"></i>
        </div>

        <h2
          id="delete-category-title"
          className="text-lg font-bold text-[#111827]">
          Delete this category?
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#64748B]">
          This action permanently removes the category. Existing feedback will
          become uncategorized and this cannot be undone.
        </p>

        <div className="mt-4 rounded-xl border border-[#E2E5EC] bg-[#F7F8FC] px-4 py-3 text-left">
          <p className="text-sm font-semibold text-[#111827]">
            {category.name}
          </p>
          <p className="mt-1 text-[11px] text-[#94A3B8]">
            {category.feedbackCount.toLocaleString()} feedback items in this
            category
          </p>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E2E5EC] px-4 py-2.5 text-xs font-semibold text-[#64748B] transition hover:bg-slate-50">
            Keep Category
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex items-center justify-center rounded-xl bg-red-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-red-700">
            <i className="fa-solid fa-trash-can mr-2"></i>
            Delete Category
          </button>
        </div>
      </div>
    </CategoryModalShell>
  );
}
