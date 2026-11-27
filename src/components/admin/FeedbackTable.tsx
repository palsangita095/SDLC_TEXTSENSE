"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  mapFeedbackRecord,
  sentimentBadgeClasses,
  statusBadgeClasses,
  type FeedbackItem,
} from "@/data/admin/feedbackManagement";
import { getFeedbackStatusLabel } from "@/services/helpers/admin.helper";
import { useAppDispatch, useAppSeletor } from "@/services/helpers/redux";
import { fetchFeedbackAnalysis } from "@/store/slices/admin.slice";
import FeedbackDetailsModal from "./FeedbackDetailsModal";

export default function FeedbackTable() {
  const dispatch = useAppDispatch();
  const feedbacks = useAppSeletor((state) => state.admin.feedbacks);
  const categories = useAppSeletor((state) => state.admin.categories);
  const feedbackAnalyses = useAppSeletor((state) => state.admin.feedbackAnalyses);
  const isFeedbackLoading = useAppSeletor((state) => state.admin.isFeedbackLoading);
  const currentUser = useAppSeletor((state) => state.auth.user);

  const [search, setSearch] = useState<string>("");
  const [sentiment, setSentiment] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");
  const [selectedRow, setSelectedRow] = useState<FeedbackItem | null>(null);
  const fetchedAnalysisIds = useRef<Set<number>>(new Set());

  const categoryMap = useMemo(
    () => new Map(categories.map((cat) => [cat.id, cat])),
    [categories],
  );

  const rows = useMemo(
    () =>
      feedbacks
        .slice(0, 20)
        .map((record) =>
          mapFeedbackRecord(
            record,
            categoryMap,
            currentUser,
            feedbackAnalyses[record.id],
          ),
        ),
    [feedbacks, categoryMap, currentUser, feedbackAnalyses],
  );

  useEffect(() => {
    rows.slice(0, 8).forEach((row) => {
      if (
        row.sentiment === "Unknown" &&
        !feedbackAnalyses[row.id] &&
        !fetchedAnalysisIds.current.has(row.id)
      ) {
        fetchedAnalysisIds.current.add(row.id);
        dispatch(fetchFeedbackAnalysis(row.id));
      }
    });
  }, [dispatch, rows, feedbackAnalyses]);

  const categoryOptions = useMemo(() => {
    const names = new Set<string>();
    categories.forEach((cat) => {
      if (cat.name?.trim()) names.add(cat.name.trim());
    });
    rows.forEach((row) => {
      if (row.categoryName && !row.categoryName.startsWith("Category #")) {
        names.add(row.categoryName);
      }
    });
    return Array.from(names).sort((a, b) => a.localeCompare(b));
  }, [categories, rows]);

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();

    return rows
      .filter((row) => {
        const rowText = [
          row.customer,
          row.title,
          row.message,
          row.categoryName,
          row.sentiment === "Unknown" ? "Not analyzed" : row.sentiment,
          row.confidence,
          row.dateTime,
          getFeedbackStatusLabel(row.status),
        ]
          .join(" ")
          .toLowerCase();

        const searchMatch = !query || rowText.includes(query);
        const sentimentMatch = sentiment === "all" || row.sentiment === sentiment;
        const categoryMatch = category === "all" || row.categoryName === category;

        return searchMatch && sentimentMatch && categoryMatch;
      })
      .slice(0, 6);
  }, [rows, search, sentiment, category]);

  return (
    <>
      <section
        id="feedback"
        className="mb-8 min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:shadow-md sm:p-6 lg:p-7">
        <div className="mb-6 flex flex-col items-start justify-between xl:flex-row xl:items-center">
          <h3 className="mb-4 text-lg font-semibold xl:mb-0">Recent Customer Feedback</h3>

          <div className="flex w-full flex-col sm:flex-row sm:flex-wrap sm:items-center xl:w-auto">
            <label className="relative mb-3 w-full sm:mr-3 sm:w-56">
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-indigo-500"
                placeholder="Search feedback..."
              />
            </label>

            <select
              value={sentiment}
              onChange={(event) => setSentiment(event.target.value)}
              className="mb-3 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm sm:mr-2 sm:w-auto">
              <option value="all">All Sentiments</option>
              <option value="Positive">Positive</option>
              <option value="Neutral">Neutral</option>
              <option value="Negative">Negative</option>
              <option value="Unknown">Not analyzed</option>
            </select>

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="mb-3 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm sm:mr-2 sm:w-auto">
              <option value="all">All Categories</option>
              {categoryOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>

            <Link
              href="/admin/feedback"
              className="mb-3 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800 sm:ml-2">
              View All
            </Link>
          </div>
        </div>

        {isFeedbackLoading && feedbacks.length === 0 ? (
          <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-100 bg-slate-50/50 py-12 text-sm text-slate-500">
            <i className="fa-solid fa-spinner fa-spin text-indigo-600"></i>
            Loading recent feedback...
          </div>
        ) : (
          <div className="w-full min-w-0 overflow-x-auto rounded-xl">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wide text-slate-500">
                  <th className="px-2 py-4">Feedback</th>
                  <th className="px-2 py-4">Category</th>
                  <th className="px-2 py-4">Sentiment</th>
                  <th className="px-2 py-4">Confidence</th>
                  <th className="px-2 py-4">Date &amp; Time</th>
                  <th className="px-2 py-4">Status</th>
                  <th className="px-2 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {filteredRows.map((row) => (
                  <tr key={row.id} className="transition hover:bg-slate-50/70">
                    <td className="max-w-[240px] px-2 py-4">
                      <p className="truncate font-semibold text-slate-800">{row.title}</p>
                      <p className="mt-0.5 truncate text-xs text-slate-500">{row.message}</p>
                    </td>
                    <td className="px-2 py-4 text-slate-600">{row.categoryName}</td>
                    <td className="px-2 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${sentimentBadgeClasses[row.sentiment]}`}>
                        {row.sentiment === "Unknown" ? "Not analyzed" : row.sentiment}
                      </span>
                    </td>
                    <td className="px-2 py-4 font-medium text-slate-700">{row.confidence}</td>
                    <td className="whitespace-nowrap px-2 py-4 text-xs text-slate-500">
                      {row.dateTime}
                    </td>
                    <td className="px-2 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${statusBadgeClasses[row.status]}`}>
                        {getFeedbackStatusLabel(row.status)}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-2 py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedRow(row)}
                        className="details-btn cursor-pointer font-semibold text-indigo-600 transition hover:text-indigo-800">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredRows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-500">
                      No feedback matches your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <FeedbackDetailsModal
        open={selectedRow !== null}
        row={selectedRow}
        onClose={() => setSelectedRow(null)}
      />
    </>
  );
}
