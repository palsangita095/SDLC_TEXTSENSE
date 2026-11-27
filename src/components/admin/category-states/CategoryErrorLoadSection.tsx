"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { errorRequestId } from "@/data/admin/categoryStates";
import CategoryStateSectionHeading from "./CategoryStateSectionHeading";
import CategoryStateTableHeader from "./CategoryStateTableHeader";

export default function CategoryErrorLoadSection() {
  const router = useRouter();

  return (
    <section>
      <CategoryStateSectionHeading marker="3" title="Error – failed to load" />

      <div className="overflow-hidden rounded-2xl border border-[#e1e4eb] bg-white shadow-sm">
        <div className="p-4 sm:p-7">
          <h3 className="text-lg font-bold">All categories</h3>

          <p className="mb-5 text-sm text-[#71809c]">
            Manage names, colors and availability for feedback tagging
          </p>

          <div className="overflow-x-auto">
            <div className="min-w-[850px]">
              <CategoryStateTableHeader />
            </div>
          </div>

          <div className="flex min-h-[410px] flex-col items-center justify-center px-2 py-10 text-center">
            <div className="mb-6 flex h-[82px] w-[82px] items-center justify-center rounded-full bg-[#fff0f0] text-[#e52d2d]">
              <i className="fa-solid fa-triangle-exclamation text-3xl"></i>
            </div>

            <h3 className="mb-3 text-xl font-bold">Couldn&apos;t load categories</h3>

            <p className="mb-6 max-w-[520px] text-sm leading-6 text-[#71809c] sm:text-base">
              Something went wrong while fetching your categories. Check your
              connection and try again.
            </p>

            <div className="mb-6 flex flex-wrap items-center justify-center">
              <button
                type="button"
                onClick={() => router.push("/admin/categories")}
                className="mx-1 mb-2 rounded-xl bg-[#4538d5] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3529bd]">
                Try again
              </button>

              <button
                type="button"
                onClick={() =>
                  toast.success(
                    "Support request sent. Our team will follow up shortly.",
                  )
                }
                className="mx-1 mb-2 rounded-xl border border-[#e1e4eb] px-5 py-3 text-sm font-semibold transition hover:bg-gray-50">
                Contact support
              </button>
            </div>

            <p className="text-sm text-[#94a3bc]">
              Error 503 · Request ID {errorRequestId}
            </p>
          </div>
        </div>

        <div className="border-t border-[#e1e4eb] px-4 py-5 text-sm text-[#71809c] sm:px-7">
          Unable to retrieve categories
        </div>
      </div>
    </section>
  );
}
