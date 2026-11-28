"use client";

import Link from "next/link";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import type {
  AnalyticsActivityRow,
  AnalyticsSentiment,
} from "@/type/type/analyticsOverview.type";

interface AnalyticsDetailModalProps {
  row: AnalyticsActivityRow;
  onClose: () => void;
}

const sentimentStyles: Record<AnalyticsSentiment, string> = {
  Positive: "bg-emerald-50 text-emerald-700",
  Neutral: "bg-amber-50 text-amber-700",
  Negative: "bg-rose-50 text-rose-700",
};

export default function AnalyticsDetailModal({
  row,
  onClose,
}: AnalyticsDetailModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const modalContent = (
    <div
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[999] flex items-center justify-center overflow-y-auto bg-[#0F172A]/60 p-4 backdrop-blur-[2px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="analytics-detail-title"
        className="relative my-auto w-full max-w-xl overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close analysis details"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600">
          <i className="fa-solid fa-xmark"></i>
        </button>

        <div className="border-b border-slate-100 bg-[#F7F8FC] px-5 py-4 pr-14 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF0FF] text-[#493BD0]">
              <i className="fa-solid fa-chart-line"></i>
            </span>

            <div>
              <h2 id="analytics-detail-title" className="text-base font-bold text-[#11162F]">
                Analysis Details
              </h2>
              <p className="mt-0.5 text-[11px] font-semibold text-[#493BD0]">{row.id}</p>
            </div>
          </div>
        </div>

        <div className="max-h-[calc(100vh-9rem)] overflow-y-auto p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-[#11162F]">{row.topic}</h3>
              <p className="mt-1 text-xs text-slate-500">{row.source}</p>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-[11px] font-bold ${sentimentStyles[row.sentiment]}`}>
              {row.sentiment}
            </span>
          </div>

          <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-100 p-3">
              <dt className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">
                Confidence
              </dt>
              <dd className="mt-1.5 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#493BD0]"
                    style={{ width: `${row.confidence}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-[#11162F]">{row.confidence}%</span>
              </dd>
            </div>

            <div className="rounded-xl border border-slate-100 p-3">
              <dt className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">
                Date
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#11162F]">{row.date}</dd>
            </div>

            <div className="rounded-xl border border-slate-100 p-3">
              <dt className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">
                Category
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#11162F]">{row.category}</dd>
            </div>

            <div className="rounded-xl border border-slate-100 p-3">
              <dt className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">
                Source
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-[#11162F]">{row.source}</dd>
            </div>
          </dl>

          <div className="mt-5">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">
              Analysis Summary
            </p>
            <p className="mt-2 rounded-xl bg-[#F7F8FC] px-4 py-3 text-sm leading-6 text-slate-600">
              {row.summary}
            </p>
          </div>

          <div className="mt-5">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">
              Keywords
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {row.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-[#D9D6FF] bg-[#F4F3FF] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#493BD0]">
              Recommended Action
            </p>
            <p className="mt-1.5 text-sm leading-6 text-[#312E81]">{row.action}</p>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-slate-100 p-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50">
            Close
          </button>

          <Link
            href="/admin/feedback"
            className="inline-flex items-center justify-center rounded-xl bg-[#493BD0] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#372BB5]">
            Open Feedback
            <i className="fa-solid fa-arrow-right ml-2"></i>
          </Link>
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined" ? createPortal(modalContent, document.body) : null;
}
