"use client";

import { CONTENT_ROWS_PER_PAGE_OPTIONS } from "@/data/admin/contentManagement";

type PageItem = number | "gap";

interface ContentTableFooterProps {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

function buildPageItems(current: number, total: number): PageItem[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  let start = current - 1;
  let end = current + 1;

  if (current <= 2) {
    start = 1;
    end = 3;
  } else if (current >= total - 1) {
    start = total - 2;
    end = total;
  }

  const items: PageItem[] = [];

  if (start > 1) {
    items.push(1);
    if (start > 2) items.push("gap");
  }

  for (let pageNumber = start; pageNumber <= end; pageNumber += 1) {
    items.push(pageNumber);
  }

  if (end < total) {
    if (end < total - 1) items.push("gap");
    items.push(total);
  }

  return items;
}

const controlClasses =
  "flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-40";

const inactiveControlClasses =
  "border-[#E2E5EC] bg-white text-[#64748B] hover:bg-[#F8FAFC]";

const activeControlClasses =
  "border-[#4338CA] bg-[#4338CA] text-white shadow-sm hover:bg-[#3730A3]";

export default function ContentTableFooter({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: ContentTableFooterProps) {
  const safePage = Math.min(Math.max(page, 1), Math.max(totalPages, 1));
  const firstItem = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const lastItem = Math.min(safePage * pageSize, totalItems);
  const pageItems = buildPageItems(safePage, totalPages);

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E2E5EC] px-5 py-4 sm:flex-row">
      <p className="text-xs text-[#64748B]">
        Showing{" "}
        <span className="font-semibold text-[#111827]">{firstItem}</span> to{" "}
        <span className="font-semibold text-[#111827]">{lastItem}</span> of{" "}
        <span className="font-semibold text-[#111827]">{totalItems}</span>{" "}
        results
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-xs text-[#64748B]">
          Rows per page
          <select
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            aria-label="Rows per page"
            className="h-8 rounded-lg border border-[#E2E5EC] bg-white px-2 text-xs text-[#475569] outline-none transition focus:border-[#4338CA] focus:ring-2 focus:ring-indigo-100">
            {CONTENT_ROWS_PER_PAGE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => onPageChange(safePage - 1)}
            aria-label="Previous page"
            className={`${controlClasses} ${inactiveControlClasses}`}>
            <i className="fa-solid fa-chevron-left"></i>
          </button>

          {pageItems.map((item, index) =>
            typeof item === "number" ? (
              <button
                key={item}
                type="button"
                aria-label={`Page ${item}`}
                aria-current={item === safePage ? "page" : undefined}
                onClick={() => onPageChange(item)}
                className={`${controlClasses} ${
                  item === safePage
                    ? activeControlClasses
                    : inactiveControlClasses
                }`}>
                {item}
              </button>
            ) : (
              <span
                key={`gap-${index}`}
                aria-hidden="true"
                className="px-1 text-xs text-[#94A3B8]">
                ...
              </span>
            ),
          )}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(safePage + 1)}
            aria-label="Next page"
            className={`${controlClasses} ${inactiveControlClasses}`}>
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
