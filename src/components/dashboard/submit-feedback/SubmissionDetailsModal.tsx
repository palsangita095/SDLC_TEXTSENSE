"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  sentimentBadgeStyles,
  sentimentDotClasses,
  statusBadgeStyles,
  type RecentSubmission,
} from "./submitFeedbackData";

interface SubmissionDetailsModalProps {
  submission: RecentSubmission | null;
  onClose: () => void;
}

export default function SubmissionDetailsModal({
  submission,
  onClose,
}: SubmissionDetailsModalProps) {
  useEffect(() => {
    if (!submission) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [submission, onClose]);

  if (!submission || typeof document === "undefined") return null;

  return createPortal(
    <div
      id="submissionDetailsModal"
      className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submissionDetailsTitle"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}>
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3
              id="submissionDetailsTitle"
              className="text-lg font-bold text-slate-900">
              Submission Details
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {submission.id}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100"
            aria-label="Close submission details">
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        <div className="grid gap-4 py-5 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Submission ID
            </p>
            <p className="mt-1.5 text-sm font-bold text-slate-800">
              {submission.id}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Date Submitted
            </p>
            <p className="mt-1.5 text-sm font-bold text-slate-800">
              {submission.date}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Category
            </p>
            <p className="mt-1.5 text-sm font-bold text-slate-800">
              {submission.category}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Status
            </p>
            <span
              className={`mt-1.5 inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusBadgeStyles[submission.status]}`}>
              {submission.status}
            </span>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 sm:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Sentiment
            </p>
            <span
              className={`mt-1.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${sentimentBadgeStyles[submission.sentiment]}`}>
              <span
                className={`h-1.5 w-1.5 rounded-full ${sentimentDotClasses[submission.sentiment]}`}></span>
              {submission.sentiment}
            </span>
          </div>
        </div>

        {submission.title && (
          <div className="mb-4">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Feedback Title
            </p>
            <p className="text-sm font-semibold text-slate-800">
              {submission.title}
            </p>
          </div>
        )}

        {submission.message && (
          <div className="mb-5">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Customer Message
            </p>
            <p className="rounded-xl bg-slate-50 p-4 text-sm leading-7 text-slate-600">
              {submission.message}
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
          Close
        </button>
      </div>
    </div>,
    document.body,
  );
}
