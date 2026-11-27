"use client";

import Link from "next/link";
import {
  sentimentBadgeStyles,
  sentimentDotClasses,
  statusBadgeStyles,
  type RecentSubmission,
} from "./submitFeedbackData";

interface RecentSubmissionsProps {
  submissions: RecentSubmission[];
  onView: (submission: RecentSubmission) => void;
}

export default function RecentSubmissions({
  submissions,
  onView,
}: RecentSubmissionsProps) {
  return (
    <section
      id="feedback-history"
      className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
        <div>
          <h4 className="text-base font-bold text-slate-900">
            Recent Submissions
          </h4>
          <p className="mt-1 text-sm text-slate-500">
            The latest feedback processed in your workspace.
          </p>
        </div>

        <Link
          href="/dashboard#feedback-history"
          className="inline-flex items-center self-start text-xs font-semibold text-indigo-600 transition hover:text-indigo-700 sm:self-auto">
          View all
          <i className="fa-solid fa-arrow-right ml-2" aria-hidden="true"></i>
        </Link>
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[720px] text-left">
          <thead>
            <tr className="border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <th className="px-6 py-3 font-bold">Submission</th>
              <th className="px-6 py-3 font-bold">Category</th>
              <th className="px-6 py-3 font-bold">Sentiment</th>
              <th className="px-6 py-3 font-bold">Date</th>
              <th className="px-6 py-3 font-bold">Status</th>
              <th className="px-6 py-3 text-right font-bold">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {submissions.map((submission) => (
              <tr
                key={submission.id}
                className="transition hover:bg-slate-50/70">
                <td className="px-6 py-4 text-sm font-bold text-slate-800">
                  {submission.id}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {submission.category}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${sentimentBadgeStyles[submission.sentiment]}`}>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${sentimentDotClasses[submission.sentiment]}`}></span>
                    {submission.sentiment}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {submission.date}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusBadgeStyles[submission.status]}`}>
                    {submission.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    type="button"
                    onClick={() => onView(submission)}
                    aria-label={`View ${submission.id}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-indigo-300 hover:text-indigo-600">
                    <i className="fa-regular fa-eye" aria-hidden="true"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="divide-y divide-slate-100 md:hidden">
        {submissions.map((submission) => (
          <li key={submission.id} className="px-5 py-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-800">
                  {submission.id}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {submission.category} &middot; {submission.date}
                </p>

                <div className="mt-2 flex flex-wrap gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${sentimentBadgeStyles[submission.sentiment]}`}>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${sentimentDotClasses[submission.sentiment]}`}></span>
                    {submission.sentiment}
                  </span>

                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusBadgeStyles[submission.status]}`}>
                    {submission.status}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onView(submission)}
                aria-label={`View ${submission.id}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-indigo-300 hover:text-indigo-600">
                <i className="fa-regular fa-eye" aria-hidden="true"></i>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
