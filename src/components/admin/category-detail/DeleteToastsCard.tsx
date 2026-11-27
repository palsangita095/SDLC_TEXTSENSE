"use client";

import { useState } from "react";
import { toast } from "sonner";
import { feedbackDeleteCategory } from "@/data/admin/categoryDetail";
import CategoryDetailSectionHeading from "./CategoryDetailSectionHeading";

export default function DeleteToastsCard() {
  const [successVisible, setSuccessVisible] = useState(true);

  return (
    <section>
      <CategoryDetailSectionHeading
        marker="c"
        markerClasses="bg-[#16a34a]"
        title="Delete – success & error toasts"
      />

      <div className="rounded-2xl border border-[#e1e4eb] bg-white p-4 shadow-sm sm:p-6">
        {successVisible && (
          <div className="mb-3 flex items-start rounded-xl border border-[#16a34a] bg-[#f0fdf4] p-3 sm:p-4">
            <span className="mr-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#16a34a] text-sm font-bold text-white">
              ✓
            </span>

            <p className="min-w-0 flex-1 break-words text-sm font-semibold leading-6 text-[#159447]">
              Category deleted. {feedbackDeleteCategory.feedbackCount} feedback
              items moved to Uncategorized.
            </p>

            <button
              type="button"
              onClick={() => setSuccessVisible(false)}
              aria-label="Dismiss success message"
              className="ml-2 shrink-0 font-bold text-[#159447]">
              ×
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-start rounded-xl border border-[#ef2525] bg-[#fff1f1] p-3 sm:flex-nowrap sm:p-4">
          <span className="mr-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ef2525] text-sm font-bold text-white">
            !
          </span>

          <p className="min-w-0 flex-1 break-words text-sm font-semibold leading-6 text-[#ef2525]">
            Couldn&apos;t delete category. Please try again.
          </p>

          <button
            type="button"
            onClick={() => toast("Retrying category deletion...")}
            className="ml-9 mt-2 shrink-0 text-sm font-bold text-[#ef2525] underline sm:ml-2 sm:mt-0">
            Retry
          </button>
        </div>
      </div>
    </section>
  );
}
