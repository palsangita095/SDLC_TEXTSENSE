"use client";

import {
  formatCategoryDate,
  type FeedbackCategory,
} from "@/data/admin/categories";
import { categoryIconClasses } from "@/data/admin/categoryModal";
import CategoryModalShell from "./CategoryModalShell";

interface CategoryViewModalProps {
  category: FeedbackCategory;
  onClose: () => void;
  onEdit: (category: FeedbackCategory) => void;
}

export default function CategoryViewModal({
  category,
  onClose,
  onEdit,
}: CategoryViewModalProps) {
  return (
    <CategoryModalShell
      labelledBy="category-view-title"
      onClose={onClose}
      maxWidthClass="max-w-md">
      <div className="p-5 sm:p-6">
        <div className="mb-5 border-b border-slate-100 pb-4 pr-10">
          <h2
            id="category-view-title"
            className="text-lg font-bold text-[#111827]">
            Category Details
          </h2>

          <p className="mt-1 text-xs text-[#64748B]">
            Review how this category is configured.
          </p>
        </div>

        <div className="flex items-center">
          <span
            aria-hidden="true"
            style={{
              backgroundColor: `${category.color}14`,
              color: category.color,
            }}
            className="mr-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-xl">
            <i className={categoryIconClasses[category.icon]}></i>
          </span>

          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-[#111827]">
              {category.name}
            </h3>

            <span
              className={`mt-1 inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                category.status === "Active"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-slate-100 text-slate-600"
              }`}>
              <span
                className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                  category.status === "Active"
                    ? "bg-emerald-500"
                    : "bg-slate-400"
                }`}></span>
              {category.status}
            </span>
          </div>
        </div>

        <p className="mt-5 rounded-xl bg-[#F7F8FC] px-4 py-3 text-sm leading-6 text-[#64748B]">
          {category.description || "No description has been added yet."}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#E2E5EC] p-3">
            <dt className="text-[11px] font-semibold uppercase tracking-[.1em] text-[#94A3B8]">
              Feedback
            </dt>
            <dd className="mt-1 text-lg font-bold text-[#111827]">
              {category.feedbackCount.toLocaleString()}
            </dd>
          </div>

          <div className="rounded-xl border border-[#E2E5EC] p-3">
            <dt className="text-[11px] font-semibold uppercase tracking-[.1em] text-[#94A3B8]">
              Needs Review
            </dt>
            <dd className="mt-1 text-lg font-bold text-[#111827]">
              {category.needsReview.toLocaleString()}
            </dd>
          </div>

          <div className="col-span-2 rounded-xl border border-[#E2E5EC] p-3">
            <dt className="text-[11px] font-semibold uppercase tracking-[.1em] text-[#94A3B8]">
              Created
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#111827]">
              {formatCategoryDate(category.createdAt)}
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E2E5EC] px-4 py-2.5 text-xs font-semibold text-[#64748B] transition hover:bg-slate-50">
            Close
          </button>

          <button
            type="button"
            onClick={() => onEdit(category)}
            className="flex items-center justify-center rounded-xl bg-[#4338CA] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#3730A3]">
            <i className="fa-solid fa-pen mr-2"></i>
            Edit Category
          </button>
        </div>
      </div>
    </CategoryModalShell>
  );
}
