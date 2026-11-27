"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  categoryStateTotal,
  emptySearchTerm,
} from "@/data/admin/categoryStates";
import CategoryStateSectionHeading from "./CategoryStateSectionHeading";
import CategoryStateTableHeader from "./CategoryStateTableHeader";

export default function CategoryEmptySearchSection() {
  const router = useRouter();

  return (
    <section className="mb-16">
      <CategoryStateSectionHeading marker="2" title="Empty search results" />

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

          <div className="flex min-h-[390px] flex-col items-center justify-center px-2 py-10 text-center">
            <div className="mb-6 flex h-[82px] w-[82px] items-center justify-center rounded-full bg-[#eff1ff] text-[#4538d5]">
              <i className="fa-solid fa-magnifying-glass text-3xl"></i>
            </div>

            <h3 className="mb-3 text-xl font-bold">No categories found</h3>

            <p className="mb-6 max-w-[520px] text-sm leading-6 text-[#71809c] sm:text-base">
              We couldn&apos;t find any categories matching “{emptySearchTerm}”.
              Try a different keyword or clear your filters.
            </p>

            <div className="flex flex-wrap items-center justify-center">
              <button
                type="button"
                onClick={() => router.push("/admin/categories")}
                className="mx-1 mb-2 rounded-xl border border-[#e1e4eb] px-5 py-3 text-sm font-semibold transition hover:bg-gray-50">
                Clear search
              </button>

              <Link
                href="/category-modal"
                className="mx-1 mb-2 rounded-xl bg-[#4538d5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#3529bd]">
                <i className="fa-solid fa-plus mr-2"></i>
                Add Category
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-[#e1e4eb] px-4 py-5 text-sm text-[#71809c] sm:px-7">
          Showing 0 of {categoryStateTotal} categories
        </div>
      </div>
    </section>
  );
}
