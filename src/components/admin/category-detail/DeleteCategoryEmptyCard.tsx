"use client";

import { toast } from "sonner";
import { emptyDeleteCategoryName } from "@/data/admin/categoryDetail";
import CategoryDetailSectionHeading from "./CategoryDetailSectionHeading";

export default function DeleteCategoryEmptyCard() {
  return (
    <section className="mb-8">
      <CategoryDetailSectionHeading
        marker="a"
        markerClasses="bg-[#e52525]"
        title="Delete – no feedback assigned"
      />

      <div className="flex min-h-[300px] items-center justify-center rounded-2xl bg-[#383c53] p-4 shadow-sm sm:min-h-[360px] sm:p-6">
        <div className="w-full max-w-[490px] overflow-hidden rounded-2xl bg-white shadow-2xl">
          <div className="px-5 py-7 text-center sm:px-8">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#fff1f1]">
              <svg
                aria-hidden="true"
                className="h-7 w-7 text-[#e52525]"
                fill="currentColor"
                viewBox="0 0 24 24">
                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12ZM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4Z" />
              </svg>
            </div>

            <h3 className="text-lg font-bold sm:text-xl">
              Delete “{emptyDeleteCategoryName}”?
            </h3>

            <p className="mt-2 text-sm text-[#71809b] sm:text-base">
              This action cannot be undone.
            </p>
          </div>

          <div className="border-t border-[#e5e7eb] bg-[#f7f8fc] px-5 py-4 sm:px-7">
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => toast("Category deletion cancelled")}
                className="mt-2 w-full rounded-xl border border-[#e1e4eb] bg-white px-5 py-3 text-sm font-bold transition hover:bg-gray-100 sm:mt-0 sm:mr-2 sm:w-auto">
                Cancel
              </button>

              <button
                type="button"
                onClick={() =>
                  toast.success(`${emptyDeleteCategoryName} deleted successfully`)
                }
                className="w-full rounded-xl bg-[#e52525] px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 sm:w-auto">
                Delete Category
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
