"use client";

import type { MouseEvent } from "react";
import {
  formatCategoryDate,
  type FeedbackCategory,
} from "@/data/admin/categories";
import { categoryIconClasses } from "@/data/admin/categoryModal";

interface CategoryTableProps {
  rows: FeedbackCategory[];
  activeMenuId: number | null;
  onOpenMenu: (
    event: MouseEvent<HTMLButtonElement>,
    category: FeedbackCategory,
  ) => void;
}

const statusClasses = {
  Active: "bg-emerald-50 text-emerald-700",
  Inactive: "bg-slate-100 text-slate-600",
};

const statusDotClasses = {
  Active: "bg-emerald-500",
  Inactive: "bg-slate-400",
};

export default function CategoryTable({
  rows,
  activeMenuId,
  onOpenMenu,
}: CategoryTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[920px] border-collapse">
        <thead>
          <tr className="border-b border-[#E2E5EC] bg-white text-left">
            <th className="w-[25%] px-5 py-4 text-[11px] font-bold uppercase tracking-[.12em] text-[#64748B]">
              Category
            </th>
            <th className="w-[30%] px-5 py-4 text-[11px] font-bold uppercase tracking-[.12em] text-[#64748B]">
              Description
            </th>
            <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-[.12em] text-[#64748B]">
              Feedback
            </th>
            <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-[.12em] text-[#64748B]">
              Status
            </th>
            <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-[.12em] text-[#64748B]">
              Created
            </th>
            <th className="w-16 px-5 py-4 text-right text-[11px] font-bold uppercase tracking-[.12em] text-[#64748B]">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.map((category) => (
            <tr
              key={category.id}
              className="border-b border-[#EEF1F6] bg-white transition last:border-b-0 hover:bg-[#FAFBFF]">
              <td className="px-5 py-4">
                <div className="flex items-center">
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: `${category.color}14`,
                      color: category.color,
                    }}
                    className="mr-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                    <i className={categoryIconClasses[category.icon]}></i>
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#111827]">
                      {category.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                      CAT-{String(category.id).padStart(3, "0")}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-5 py-4">
                <p className="line-clamp-2 max-w-sm text-sm leading-6 text-[#64748B]">
                  {category.description}
                </p>
              </td>

              <td className="whitespace-nowrap px-5 py-4">
                <p className="text-sm font-bold text-[#111827]">
                  {category.feedbackCount.toLocaleString()}
                </p>
                <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                  {category.needsReview} needs review
                </p>
              </td>

              <td className="whitespace-nowrap px-5 py-4">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusClasses[category.status]}`}>
                  <span
                    className={`mr-1.5 h-1.5 w-1.5 rounded-full ${statusDotClasses[category.status]}`}></span>
                  {category.status}
                </span>
              </td>

              <td className="whitespace-nowrap px-5 py-4 text-sm text-[#64748B]">
                {formatCategoryDate(category.createdAt)}
              </td>

              <td className="px-5 py-4 text-right">
                <button
                  type="button"
                  onClick={(event) => onOpenMenu(event, category)}
                  aria-label={`Open actions for ${category.name}`}
                  aria-haspopup="menu"
                  aria-expanded={activeMenuId === category.id}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border text-[#64748B] transition hover:border-[#C7D2FE] hover:bg-indigo-50 hover:text-[#4338CA] ${
                    activeMenuId === category.id
                      ? "border-[#C7D2FE] bg-indigo-50 text-[#4338CA]"
                      : "border-transparent"
                  }`}>
                  <i className="fa-solid fa-ellipsis"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
