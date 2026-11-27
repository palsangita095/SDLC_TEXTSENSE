"use client";

import {
  categorySortOptions,
  categoryStatusOptions,
  type CategorySort,
  type CategoryStatus,
} from "@/data/admin/categories";

interface CategoryFilterBarProps {
  search: string;
  status: CategoryStatus | "all";
  sort: CategorySort;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: CategoryStatus | "all") => void;
  onSortChange: (value: CategorySort) => void;
  onReset: () => void;
  onAdd: () => void;
}

const fieldClasses =
  "h-11 rounded-xl border border-[#E2E5EC] bg-white px-3 text-sm text-[#475569] outline-none transition focus:border-[#4338CA] focus:ring-2 focus:ring-indigo-100";

export default function CategoryFilterBar({
  search,
  status,
  sort,
  onSearchChange,
  onStatusChange,
  onSortChange,
  onReset,
  onAdd,
}: CategoryFilterBarProps) {
  return (
    <div className="border-y border-[#E2E5EC] bg-[#F7F8FC] p-4 sm:p-5">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <div className="relative min-w-0 flex-1">
          <i className="fa-solid fa-magnifying-glass pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xs text-[#94A3B8]"></i>

          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search categories by name or description..."
            aria-label="Search categories"
            className="h-11 w-full rounded-xl border border-[#E2E5EC] bg-white pl-10 pr-4 text-sm text-[#111827] outline-none transition placeholder:text-[#94A3B8] focus:border-[#4338CA] focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap xl:justify-end">
          <select
            value={status}
            onChange={(event) =>
              onStatusChange(event.target.value as CategoryStatus | "all")
            }
            aria-label="Filter categories by status"
            className={`${fieldClasses} sm:w-40`}>
            {categoryStatusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value as CategorySort)}
            aria-label="Sort categories"
            className={`${fieldClasses} sm:w-44`}>
            {categorySortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onReset}
            className="flex h-11 items-center justify-center rounded-xl border border-[#E2E5EC] bg-white px-4 text-xs font-semibold text-[#64748B] transition hover:bg-slate-50 active:translate-y-px">
            <i className="fa-solid fa-rotate-left mr-2"></i>
            Reset
          </button>

          <button
            type="button"
            onClick={onAdd}
            className="flex h-11 items-center justify-center rounded-xl bg-[#4338CA] px-5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#3730A3] active:translate-y-px">
            <i className="fa-solid fa-plus mr-2"></i>
            Add Category
          </button>
        </div>
      </div>
    </div>
  );
}
