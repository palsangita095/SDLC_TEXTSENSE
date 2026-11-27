"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { getFeedbackStatusLabel } from "@/services/helpers/admin.helper";
import { useDashboard, type UserFeedbackHistoryItem } from "../dashboard-context";

const PAGE_SIZE = 8;

const sentimentBadgeMap: Record<string, string> = {
  Positive: "bg-emerald-50 text-emerald-700",
  Neutral: "bg-amber-50 text-amber-700",
  Negative: "bg-rose-50 text-rose-700",
  Unknown: "bg-slate-100 text-slate-600",
};

const statusBadgeMap: Record<string, string> = {
  NEW: "bg-indigo-50 text-indigo-700",
  PENDING: "bg-amber-50 text-amber-700",
  REVIEWED: "bg-emerald-50 text-emerald-700",
  RESOLVED: "bg-emerald-50 text-emerald-700",
  NEEDS_ATTENTION: "bg-rose-50 text-rose-700",
};

export default function FeedbackHistoryPage() {
  const {
    myFeedbacks,
    categories,
    isLoadingFeedbacks,
    feedbackError,
    refreshDashboard,
    query: globalQuery,
  } = useDashboard();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sentimentFilter, setSentimentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [page, setPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState<UserFeedbackHistoryItem | null>(
    null,
  );

  const categoryOptions = useMemo(() => {
    const names = new Set<string>();
    categories.forEach((c) => {
      if (c.name?.trim()) names.add(c.name.trim());
    });
    myFeedbacks.forEach((f) => {
      if (f.categoryName?.trim()) names.add(f.categoryName.trim());
    });
    return Array.from(names).sort((a, b) => a.localeCompare(b));
  }, [categories, myFeedbacks]);

  const effectiveSearch = (search || globalQuery).trim().toLowerCase();

  const filteredFeedbacks = useMemo(() => {
    const list = myFeedbacks.filter((item) => {
      const text = [
        item.title,
        item.text,
        item.categoryName,
        item.source,
        item.sentiment,
        item.status,
        ...item.keywords,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = !effectiveSearch || text.includes(effectiveSearch);
      const matchesCategory =
        categoryFilter === "all" || item.categoryName === categoryFilter;
      const matchesSentiment =
        sentimentFilter === "all" || item.sentiment === sentimentFilter;
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;

      return (
        matchesSearch && matchesCategory && matchesSentiment && matchesStatus
      );
    });

    return [...list].sort((a, b) => {
      const timeA = new Date(a.createdAt).getTime() || 0;
      const timeB = new Date(b.createdAt).getTime() || 0;
      return sortOrder === "newest" ? timeB - timeA : timeA - timeB;
    });
  }, [
    myFeedbacks,
    effectiveSearch,
    categoryFilter,
    sentimentFilter,
    statusFilter,
    sortOrder,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredFeedbacks.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filteredFeedbacks.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const handleResetFilters = () => {
    setSearch("");
    setCategoryFilter("all");
    setSentimentFilter("all");
    setStatusFilter("all");
    setSortOrder("newest");
    setPage(1);
  };

  return (
    <main>
      <div id="feedback-history-page" className="px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
        <div className="container mx-auto w-full max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-600">
                History
              </p>
              <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Feedback History
              </h3>
              <p className="pt-2 text-sm leading-6 text-slate-500">
                Review all feedback you have submitted along with AI sentiment
                analysis and status updates.
              </p>
            </div>

            <Link
              href="/dashboard/submit-feedback"
              className="inline-flex items-center justify-center self-start rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 sm:self-auto">
              <i className="fa-solid fa-plus mr-2" aria-hidden="true"></i>
              Submit New Feedback
            </Link>
          </div>

          {feedbackError && (
            <div
              role="alert"
              className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
              <p>
                <i className="fa-solid fa-circle-exclamation mr-2" aria-hidden="true"></i>
                {feedbackError}
              </p>
              <button
                type="button"
                onClick={() => void refreshDashboard()}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-700">
                Retry
              </button>
            </div>
          )}

          <div className="mb-6 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <div className="relative lg:col-span-2">
                <i
                  className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400"
                  aria-hidden="true"></i>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search title, message, or keyword..."
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs outline-none transition focus:border-[#493BD0] focus:bg-white sm:text-sm"
                />
              </div>

              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setPage(1);
                }}
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-700 outline-none focus:border-[#493BD0] sm:text-sm">
                <option value="all">All Categories</option>
                {categoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by sentiment"
                value={sentimentFilter}
                onChange={(e) => {
                  setSentimentFilter(e.target.value);
                  setPage(1);
                }}
                className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-700 outline-none focus:border-[#493BD0] sm:text-sm">
                <option value="all">All Sentiments</option>
                <option value="Positive">Positive</option>
                <option value="Neutral">Neutral</option>
                <option value="Negative">Negative</option>
                <option value="Unknown">Not analyzed</option>
              </select>

              <div className="flex gap-2">
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setPage(1);
                  }}
                  className="h-10 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-700 outline-none focus:border-[#493BD0] sm:text-sm">
                  <option value="all">All Statuses</option>
                  <option value="NEW">New</option>
                  <option value="PENDING">Pending</option>
                  <option value="REVIEWED">Reviewed</option>
                  <option value="RESOLVED">Resolved</option>
                  <option value="NEEDS_ATTENTION">Needs Attention</option>
                </select>

                <select
                  aria-label="Sort by date"
                  value={sortOrder}
                  onChange={(e) => {
                    setSortOrder(e.target.value as "newest" | "oldest");
                    setPage(1);
                  }}
                  className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-700 outline-none focus:border-[#493BD0] sm:text-sm">
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                </select>
              </div>
            </div>
          </div>

          <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            {isLoadingFeedbacks && myFeedbacks.length === 0 ? (
              <div className="px-4 py-14 text-center text-sm text-slate-400">
                <i className="fa-solid fa-spinner fa-spin mr-2 text-indigo-600" aria-hidden="true"></i>
                Loading your feedback history...
              </div>
            ) : pageRows.length === 0 ? (
              <div className="px-4 py-14 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <i className="fa-regular fa-comment-dots text-lg" aria-hidden="true"></i>
                </span>
                <p className="mt-4 text-sm font-semibold text-slate-700">
                  {myFeedbacks.length === 0
                    ? "You haven't submitted any feedback yet"
                    : "No feedback matches your filters"}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {myFeedbacks.length === 0
                    ? "Submit your first feedback to track its sentiment analysis and status."
                    : "Try clearing or adjusting your search and filter criteria."}
                </p>
                {myFeedbacks.length > 0 && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="mt-4 inline-flex cursor-pointer items-center rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700">
                    Reset Filters
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className="block divide-y divide-slate-100 md:hidden">
                  {pageRows.map((item) => (
                    <div key={item.id} className="p-4">
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-400">
                            {item.categoryName} · {item.dateTime}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                            sentimentBadgeMap[item.sentiment] ?? sentimentBadgeMap.Unknown
                          }`}>
                          {item.sentiment === "Unknown" ? "Not analyzed" : item.sentiment}
                        </span>
                      </div>

                      <p className="mb-3 line-clamp-2 text-xs leading-5 text-slate-600">
                        {item.text}
                      </p>

                      <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                            statusBadgeMap[item.status] ?? "bg-slate-100 text-slate-600"
                          }`}>
                          {getFeedbackStatusLabel(item.status)}
                        </span>

                        <button
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          className="cursor-pointer text-xs font-semibold text-indigo-600 hover:text-indigo-800">
                          View Details
                          <i className="fa-solid fa-arrow-right ml-1" aria-hidden="true"></i>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full min-w-[780px] text-left">
                    <thead>
                      <tr className="bg-slate-50/80 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        <th className="px-6 py-4">Feedback</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Sentiment</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Action</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100 text-xs">
                      {pageRows.map((item) => (
                        <tr key={item.id} className="transition hover:bg-slate-50/70">
                          <td className="max-w-xs px-6 py-4">
                            <p className="truncate font-bold text-slate-800">
                              {item.title}
                            </p>
                            <p className="mt-1 truncate text-slate-500">
                              {item.text}
                            </p>
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-700">
                            {item.categoryName}
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                            {item.dateTime}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 font-semibold ${
                                sentimentBadgeMap[item.sentiment] ?? sentimentBadgeMap.Unknown
                              }`}>
                              {item.sentiment === "Unknown"
                                ? "Not analyzed"
                                : item.sentiment}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 font-semibold ${
                                statusBadgeMap[item.status] ?? "bg-slate-100 text-slate-600"
                              }`}>
                              {getFeedbackStatusLabel(item.status)}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <button
                              type="button"
                              onClick={() => setSelectedItem(item)}
                              className="cursor-pointer font-semibold text-indigo-600 hover:text-indigo-800">
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            <div className="flex flex-wrap items-center justify-between border-t border-slate-100 px-4 py-4 sm:px-6">
              <p className="text-xs text-slate-500">
                Showing {pageRows.length} of {filteredFeedbacks.length} feedback records
              </p>

              <div className="mt-3 flex items-center sm:mt-0">
                <button
                  type="button"
                  onClick={() => setPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage <= 1}
                  className="mr-2 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 disabled:cursor-not-allowed"
                  aria-label="Previous page">
                  <i className="fa-solid fa-chevron-left text-[10px]" aria-hidden="true"></i>
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                      pageNum === 1 ? "" : "ml-2"
                    } ${
                      pageNum === currentPage
                        ? "bg-indigo-600 text-xs font-bold text-white"
                        : "border border-slate-200 text-xs text-slate-600 hover:bg-slate-50"
                    }`}>
                    {pageNum}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage >= totalPages}
                  className="ml-2 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 disabled:cursor-not-allowed"
                  aria-label="Next page">
                  <i className="fa-solid fa-chevron-right text-[10px]" aria-hidden="true"></i>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {selectedItem && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="history-detail-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedItem(null);
          }}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 id="history-detail-title" className="text-lg font-bold text-slate-900">
                {selectedItem.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label="Close details">
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            </div>

            <div className="space-y-4 py-5">
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                  {selectedItem.categoryName}
                </span>
                <span
                  className={`rounded-full px-3 py-1 font-semibold ${
                    sentimentBadgeMap[selectedItem.sentiment] ?? sentimentBadgeMap.Unknown
                  }`}>
                  {selectedItem.sentiment === "Unknown"
                    ? "Not analyzed"
                    : selectedItem.sentiment}
                </span>
                <span
                  className={`rounded-full px-3 py-1 font-semibold ${
                    statusBadgeMap[selectedItem.status] ?? "bg-slate-100 text-slate-600"
                  }`}>
                  {getFeedbackStatusLabel(selectedItem.status)}
                </span>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                {selectedItem.text}
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-slate-100 p-3">
                  <p className="text-slate-400">Submitted</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {selectedItem.dateTime}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 p-3">
                  <p className="text-slate-400">Confidence</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {selectedItem.confidence}
                  </p>
                </div>
              </div>

              {selectedItem.keywords.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Keywords
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedItem.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="w-full cursor-pointer rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
