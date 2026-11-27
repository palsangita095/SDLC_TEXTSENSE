"use client";

import {
  contentAuthorOptions,
  contentCategoryOptions,
  contentSortOptions,
  contentStatusOptions,
  contentTypeOptions,
} from "@/data/admin/contentManagement";
import type {
  ContentCategory,
  ContentSort,
  ContentStatus,
  ContentType,
} from "@/type/type/contentManagement.type";

interface ContentFiltersProps {
  search: string;
  type: ContentType | "all";
  status: ContentStatus | "all";
  category: ContentCategory | "all";
  author: string;
  sort: ContentSort;
  onSearchChange: (value: string) => void;
  onTypeChange: (value: ContentType | "all") => void;
  onStatusChange: (value: ContentStatus | "all") => void;
  onCategoryChange: (value: ContentCategory | "all") => void;
  onAuthorChange: (value: string) => void;
  onSortChange: (value: ContentSort) => void;
  onReset: () => void;
}

const selectClasses =
  "h-10 w-full rounded-xl border border-[#E2E5EC] bg-white px-3 text-xs font-medium text-[#475569] outline-none transition focus:border-[#4338CA] focus:ring-2 focus:ring-indigo-100 2xl:w-auto 2xl:min-w-[132px]";

export default function ContentFilters({
  search,
  type,
  status,
  category,
  author,
  sort,
  onSearchChange,
  onTypeChange,
  onStatusChange,
  onCategoryChange,
  onAuthorChange,
  onSortChange,
  onReset,
}: ContentFiltersProps) {
  return (
    <div className="border-b border-[#E2E5EC] bg-[#F8FAFC] p-4 sm:p-5">
      <div className="flex flex-col gap-3 2xl:flex-row 2xl:items-center">
        <div className="relative min-w-0 flex-1">
          <i className="fa-solid fa-magnifying-glass pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#94A3B8]"></i>

          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search content by title, author, or keyword..."
            aria-label="Search content"
            className="h-10 w-full rounded-xl border border-[#E2E5EC] bg-white pl-9 pr-3 text-sm text-[#111827] outline-none transition placeholder:text-[#94A3B8] focus:border-[#4338CA] focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 2xl:flex 2xl:flex-wrap 2xl:justify-end">
          <select
            value={type}
            onChange={(event) =>
              onTypeChange(event.target.value as ContentType | "all")
            }
            aria-label="Filter content by type"
            className={selectClasses}>
            <option value="all">All Types</option>
            {contentTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(event) =>
              onStatusChange(event.target.value as ContentStatus | "all")
            }
            aria-label="Filter content by status"
            className={selectClasses}>
            <option value="all">All Status</option>
            {contentStatusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(event) =>
              onCategoryChange(event.target.value as ContentCategory | "all")
            }
            aria-label="Filter content by category"
            className={selectClasses}>
            <option value="all">All Categories</option>
            {contentCategoryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <select
            value={author}
            onChange={(event) => onAuthorChange(event.target.value)}
            aria-label="Filter content by author"
            className={selectClasses}>
            <option value="all">All Authors</option>
            {contentAuthorOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(event) =>
              onSortChange(event.target.value as ContentSort)
            }
            aria-label="Sort content"
            className={selectClasses}>
            {contentSortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onReset}
            className="flex h-10 items-center justify-center rounded-xl border border-[#E2E5EC] bg-white px-4 text-xs font-semibold text-[#64748B] transition hover:bg-slate-50 active:translate-y-px">
            <i className="fa-solid fa-rotate-left mr-2"></i>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
