"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import {
  categoryDetail,
  feedbackPageHref,
  sentimentBadgeClasses,
} from "@/data/admin/categoryDetail";

interface CategoryDetailCardProps {
  onDelete: () => void;
}

export default function CategoryDetailCard({
  onDelete,
}: CategoryDetailCardProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [categoryFilterVisible, setCategoryFilterVisible] = useState(true);

  const clearFilters = () => {
    setSearch("");
    setCategoryFilterVisible(false);
    toast.success("Feedback preview filters cleared");
  };

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-[#e1e4eb] bg-white shadow-sm">
        <div className="flex flex-wrap items-center border-b border-[#e5e7eb] px-5 py-6 sm:px-8">
          <div className="mb-2 mr-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#16a34a] bg-[#effdf4] sm:mb-0">
            <i className="fa-solid fa-circle-check text-2xl text-[#16a34a]"></i>
          </div>

          <div className="mb-2 min-w-0 flex-1 sm:mb-0">
            <div className="flex flex-wrap items-center">
              <h3 className="mr-3 text-xl font-bold sm:text-2xl">
                {categoryDetail.name}
              </h3>

              <span className="inline-flex items-center rounded-full bg-[#effcf3] px-3 py-1 text-xs font-bold text-[#159447]">
                <span className="mr-1.5 h-2 w-2 rounded-full bg-[#16a34a]"></span>
                {categoryDetail.status}
              </span>
            </div>

            <p className="mt-1 text-sm text-[#71809b] sm:text-base">
              {categoryDetail.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.push("/admin/categories")}
            aria-label="Close category detail"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e1e4eb] text-[16px] text-[#71809b] transition hover:bg-gray-100">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="px-5 py-7 sm:px-8">
          <div className="mb-7 flex flex-wrap items-center">
            <h2 className="mr-4 text-5xl font-bold sm:text-6xl">
              {categoryDetail.totalFeedback}
            </h2>

            <div>
              <p className="text-sm font-bold sm:text-base">
                Total feedback assigned
              </p>

              <p className="text-sm text-[#71809b]">Across all sources</p>
            </div>
          </div>

          <div className="mb-7">
            <h4 className="mb-4 text-sm font-bold">Sentiment breakdown</h4>

            <div className="mb-4 flex h-4 w-full overflow-hidden rounded-full">
              {categoryDetail.sentimentBreakdown.map((sentiment, index) => (
                <div
                  key={sentiment.label}
                  style={{ width: `${sentiment.percentage}%` }}
                  className={`h-full rounded-full ${
                    index < categoryDetail.sentimentBreakdown.length - 1
                      ? "mr-1"
                      : ""
                  }`}
                  aria-label={`${sentiment.label} ${sentiment.percentage}%`}>
                  <span
                    className="block h-full w-full rounded-full"
                    style={{ backgroundColor: sentiment.barColor }}></span>
                </div>
              ))}
            </div>

            <div className="-mx-1.5 flex flex-wrap">
              {categoryDetail.sentimentBreakdown.map((sentiment, index) => (
                <div
                  key={sentiment.label}
                  className={`w-full px-1.5 sm:w-1/3 ${
                    index === categoryDetail.sentimentBreakdown.length - 1
                      ? ""
                      : "mb-3 sm:mb-0"
                  }`}>
                  <div className="rounded-xl border border-[#e1e4eb] bg-[#f7f8fc] p-4">
                    <p className="mb-1 flex items-center text-sm font-semibold text-[#71809b]">
                      <span
                        className={`mr-2 h-2 w-2 rounded-full ${sentiment.dotClass}`}></span>
                      {sentiment.label}
                    </p>

                    <div className="flex items-baseline">
                      <span className="mr-2 text-3xl font-bold">
                        {sentiment.count}
                      </span>
                      <span
                        className={`text-sm font-bold ${sentiment.textClass}`}>
                        {sentiment.percentage}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between">
              <h4 className="text-sm font-bold">Recent feedback</h4>

              <span className="text-xs font-semibold text-[#4938d4] sm:text-sm">
                Showing 4 of {categoryDetail.totalFeedback}
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#e1e4eb]">
              {categoryDetail.recentFeedback.map((feedback, index) => (
                <div
                  key={feedback.id}
                  className={`flex flex-wrap items-center justify-between px-4 py-4 ${
                    index < categoryDetail.recentFeedback.length - 1
                      ? "border-b border-[#e1e4eb]"
                      : ""
                  }`}>
                  <div className="mb-2 min-w-0 flex-1 sm:mb-0">
                    <p className="break-words text-sm font-medium">
                      {feedback.message}
                    </p>

                    <p className="mt-1 text-xs text-[#71809b]">
                      {feedback.author} · {feedback.date}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${sentimentBadgeClasses[feedback.sentiment]}`}>
                    {feedback.sentiment}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#e1e4eb] bg-[#f7f8fc] px-5 py-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onDelete}
              className="mb-4 flex items-center self-start text-sm font-bold text-[#ef2525] transition hover:text-red-700 sm:mb-0">
              <i className="fa-regular fa-trash-can mr-2"></i>
              Delete category
            </button>

            <div className="flex flex-col sm:flex-row">
              <Link
                href="/category-modal"
                className="mb-2 w-full rounded-xl border border-[#e1e4eb] bg-white px-5 py-3 text-center text-sm font-bold transition hover:bg-gray-300 sm:mb-0 sm:mr-2 sm:w-auto">
                Edit Category
              </Link>

              <Link
                href={feedbackPageHref}
                className="w-full rounded-xl bg-[#4938d4] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#3929b7] sm:w-auto">
                View Related Feedback →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-4 inline-flex max-w-full flex-wrap items-center rounded-full border border-[#c9c5ff] bg-[#f0efff] px-3 py-2 text-xs font-semibold text-[#4938d4] sm:text-sm">
          <span className="mr-2 text-lg">↳</span>
          Opens Feedback Management with Category = Product Quality filter applied
        </div>

        <div className="rounded-xl border border-[#e1e4eb] bg-white p-4">
          <div className="flex flex-col sm:flex-row sm:items-center">
            <div className="mb-3 flex min-w-0 flex-1 items-center rounded-xl border border-[#e1e4eb] bg-[#f7f8fc] px-3 py-3 sm:mb-0 sm:mr-3">
              <span className="mr-2 text-[#94a3b8]">⌕</span>

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search feedback"
                aria-label="Search feedback preview"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#151b2b] outline-none placeholder:text-[#94a3b8]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between">
              {categoryFilterVisible ? (
                <span className="mb-2 inline-flex items-center rounded-full border border-[#4938d4] bg-[#f0efff] px-3 py-3 text-xs font-semibold text-[#4938d4] sm:mb-0 sm:mr-3 sm:text-sm">
                  Category: Product Quality
                  <button
                    type="button"
                    onClick={clearFilters}
                    aria-label="Remove category filter"
                    className="ml-2 text-base leading-none transition hover:text-[#3929b7]">
                    ×
                  </button>
                </span>
              ) : (
                <span className="mb-2 rounded-full bg-slate-100 px-3 py-3 text-xs font-semibold text-slate-500 sm:mb-0 sm:mr-3 sm:text-sm">
                  No category filter applied
                </span>
              )}

              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-bold text-[#4938d4] transition hover:text-[#3929b7]">
                Clear all
              </button>
            </div>
          </div>
        </div>

        <p className="mt-3 text-xs text-[#71809b]">
          Preview: Feedback Management filter bar
        </p>
      </div>
    </>
  );
}
