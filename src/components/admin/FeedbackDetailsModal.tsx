"use client";

import { useEffect } from "react";
import {
  sentimentBadgeClasses,
  statusBadgeClasses,
  type FeedbackItem,
} from "@/data/admin/feedbackManagement";
import { getFeedbackStatusLabel } from "@/services/helpers/admin.helper";

interface FeedbackDetailsModalProps {
  open: boolean;
  row: FeedbackItem | null;
  onClose: () => void;
}

export default function FeedbackDetailsModal({ open, row, onClose }: FeedbackDetailsModalProps) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open || !row) return null;

  return (
    <div
      className="ui-modal-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-black/50 px-3 py-5 sm:px-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}>
      <div className="ui-modal-panel max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold">Feedback Details</h3>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg px-2 py-1 text-xl text-slate-500 hover:bg-slate-100"
            aria-label="Close modal">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase text-slate-400">Title</p>
            <p className="text-sm font-semibold text-slate-900">{row.title}</p>
          </div>

          <div>
            <p className="mb-1 text-xs font-semibold uppercase text-slate-400">Feedback</p>
            <p className="break-words rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-700">
              {row.message}
            </p>
          </div>

          <div className="flex flex-wrap justify-between gap-4 border-t border-slate-100 pt-4">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase text-slate-400">Sentiment</p>
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${sentimentBadgeClasses[row.sentiment]}`}>
                {row.sentiment === "Unknown" ? "Not analyzed" : row.sentiment}
              </span>
            </div>

            <div>
              <p className="mb-1 text-xs font-semibold uppercase text-slate-400">Confidence</p>
              <p className="text-sm font-semibold text-slate-800">{row.confidence}</p>
            </div>

            <div>
              <p className="mb-1 text-xs font-semibold uppercase text-slate-400">Status</p>
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusBadgeClasses[row.status]}`}>
                {getFeedbackStatusLabel(row.status)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-4 border-t border-slate-100 pt-4">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase text-slate-400">Category</p>
              <p className="text-sm font-semibold text-slate-800">{row.categoryName}</p>
            </div>

            <div>
              <p className="mb-1 text-xs font-semibold uppercase text-slate-400">Submitted</p>
              <p className="text-sm font-semibold text-slate-800">{row.dateTime}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700">
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
