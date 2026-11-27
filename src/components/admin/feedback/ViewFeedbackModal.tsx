"use client";

import { useEffect, useState } from "react";
import InitialAvatar from "@/components/common/InitialAvatar";
import {
  getStatusBadgeClasses,
  sentimentBadgeClasses,
  type FeedbackItem,
} from "@/data/admin/feedbackManagement";
import { getFeedbackStatusLabel } from "@/services/helpers/admin.helper";
import { extractFeedbackSentimentAndConfidence } from "@/services/helpers/userDisplay.helper";
import { useAppDispatch } from "@/services/helpers/redux";
import { fetchFeedbackAnalysis } from "@/store/slices/admin.slice";
import type { FeedbackSentiment, FeedbackStatus } from "@/type/type/admin.type";

interface ViewFeedbackModalProps {
  open: boolean;
  row: FeedbackItem | null;
  statusOptions: FeedbackStatus[];
  isStatusUpdating: boolean;
  onStatusChange: (id: number, status: FeedbackStatus) => void;
  onClose: () => void;
}

export default function ViewFeedbackModal({
  open,
  row,
  statusOptions,
  isStatusUpdating,
  onStatusChange,
  onClose,
}: ViewFeedbackModalProps) {
  const dispatch = useAppDispatch();
  const [analysisResult, setAnalysisResult] = useState<{
    sentiment?: FeedbackSentiment;
    confidence?: string;
    keywords?: string[];
  } | null>(null);

  useEffect(() => {
    if (!open || !row?.id) return;
    let ignore = false;

    dispatch(fetchFeedbackAnalysis(row.id))
      .unwrap()
      .then((payload) => {
        if (!ignore) {
          const extracted = extractFeedbackSentimentAndConfidence(payload);
          setAnalysisResult({
            sentiment: extracted.sentiment,
            confidence: extracted.confidence,
            keywords: extracted.keywords,
          });
        }
      })
      .catch(() => {});

    return () => {
      ignore = true;
    };
  }, [dispatch, open, row?.id]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!row) return null;

  const displaySentiment =
    row.sentiment !== "Unknown"
      ? row.sentiment
      : analysisResult?.sentiment && analysisResult.sentiment !== "Unknown"
        ? analysisResult.sentiment
        : "Unknown";
  const displayConfidence =
    row.confidence !== "—"
      ? row.confidence
      : analysisResult?.confidence && analysisResult.confidence !== "—"
        ? analysisResult.confidence
        : "—";
  const displayKeywords =
    analysisResult?.keywords && analysisResult.keywords.length > 0
      ? analysisResult.keywords
      : row.keywords;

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

        <div className="mb-4 flex items-center">
          <InitialAvatar
            name={row.customer}
            sizeClass="h-12 w-12 mr-3"
            textClass="text-base"
            title={row.customer}
          />
          <div className="min-w-0">
            <p className="truncate font-semibold text-gray-800">{row.customer}</p>
            <p className="text-xs text-gray-500">
              {row.customerEmail || "Customer"}
            </p>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <p className="text-sm font-semibold text-gray-800">{row.title}</p>
          <p className="mt-2 text-sm leading-6 text-gray-600">{row.message}</p>
          <p className="mt-3 text-xs text-gray-400">
            {row.categoryName} · {row.source}
          </p>
        </div>

        <div className="mt-4 border-t border-gray-100 pt-4 text-sm">
          <div className="mb-3 flex justify-between">
            <span className="text-gray-500">Sentiment</span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${sentimentBadgeClasses[displaySentiment]}`}>
              {displaySentiment === "Unknown" ? "Not analyzed" : displaySentiment}
            </span>
          </div>

          <div className="mb-3 flex justify-between">
            <span className="text-gray-500">Confidence</span>
            <span className="font-medium text-gray-700">{displayConfidence}</span>
          </div>

          <div className="mb-3 flex justify-between">
            <span className="text-gray-500">Submitted</span>
            <span className="text-gray-700">{row.dateTime}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-500">Status</span>
            <div className="inline-flex items-center gap-2">
              {isStatusUpdating && (
                <i className="fa-solid fa-spinner fa-spin text-xs text-blue-600" aria-hidden="true"></i>
              )}
              <select
                value={row.status}
                onChange={(event) =>
                  onStatusChange(row.id, event.target.value as FeedbackStatus)
                }
                disabled={isStatusUpdating}
                aria-label={`Update status for ${row.customer}`}
                className={`cursor-pointer rounded-full border-0 px-3 py-1 text-xs font-medium outline-none disabled:cursor-not-allowed disabled:opacity-60 ${getStatusBadgeClasses(row.status)}`}>
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {getFeedbackStatusLabel(status)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {displayKeywords.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3">
              <span className="text-gray-500">Extracted Keywords</span>
              <div className="flex flex-wrap gap-1.5">
                {displayKeywords.map((kw, i) => (
                  <span key={`${kw}-${i}`} className="rounded bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
