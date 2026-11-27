"use client";

import InitialAvatar from "@/components/common/InitialAvatar";
import {
  getStatusBadgeClasses,
  sentimentBadgeClasses,
  type FeedbackItem,
} from "@/data/admin/feedbackManagement";
import { getFeedbackStatusLabel } from "@/services/helpers/admin.helper";
import type { FeedbackStatus } from "@/type/type/admin.type";

interface FeedbackMobileCardsProps {
  rows: FeedbackItem[];
  selectedIds: number[];
  statusOptions: FeedbackStatus[];
  isStatusUpdating: boolean;
  updatingId?: number | null;
  onToggleRow: (id: number) => void;
  onView: (row: FeedbackItem) => void;
  onStatusChange: (id: number, status: FeedbackStatus) => void;
  onDelete: (id: number) => void;
}

export default function FeedbackMobileCards({
  rows,
  selectedIds,
  statusOptions,
  isStatusUpdating,
  updatingId = null,
  onToggleRow,
  onView,
  onStatusChange,
  onDelete,
}: FeedbackMobileCardsProps) {
  return (
    <div className="block p-3 sm:p-4 lg:hidden">
      {rows.map((row) => {
        const isRowUpdating = isStatusUpdating && updatingId === row.id;

        return (
          <div key={row.id} className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center">
              <input
                type="checkbox"
                checked={selectedIds.includes(row.id)}
                onChange={() => onToggleRow(row.id)}
                aria-label={`Select feedback from ${row.customer}`}
                className="mr-3 h-4 w-4 rounded border-gray-300 accent-blue-600"
              />

              <InitialAvatar
                name={row.customer}
                sizeClass="h-11 w-11 mr-3"
                textClass="text-sm"
                title={row.customer}
              />

              <div className="min-w-0">
                <p className="truncate font-semibold text-gray-800">{row.customer}</p>
                <p className="text-xs text-gray-500">{row.categoryName}</p>
              </div>

              <div className="ml-auto flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onView(row)}
                  className="cursor-pointer text-blue-600"
                  aria-label="View feedback">
                  <i className="fa-solid fa-eye"></i>
                </button>

                <button
                  type="button"
                  onClick={() => onDelete(row.id)}
                  className="cursor-pointer text-red-500"
                  aria-label="Delete feedback">
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>

            <div className="mb-3 border-t border-gray-100 pt-3">
              <p className="text-sm font-medium text-gray-800">{row.title}</p>
              <p className="mt-1 text-sm text-gray-600">{row.message}</p>
            </div>

            <div className="border-t border-gray-100 pt-3 text-sm">
              <div className="mb-3 flex justify-between">
                <span className="text-gray-500">Sentiment</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${sentimentBadgeClasses[row.sentiment]}`}>
                  {row.sentiment === "Unknown" ? "Not analyzed" : row.sentiment}
                </span>
              </div>

              <div className="mb-3 flex justify-between">
                <span className="text-gray-500">Confidence</span>
                <span className="font-medium text-gray-700">{row.confidence}</span>
              </div>

              <div className="mb-3 flex justify-between">
                <span className="text-gray-500">Source</span>
                <span className="text-gray-700">{row.source}</span>
              </div>

              <div className="mb-3 flex justify-between">
                <span className="text-gray-500">Submitted</span>
                <span className="text-gray-700">{row.dateTime}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-500">Status</span>
                <div className="inline-flex items-center gap-2">
                  {isRowUpdating && (
                    <i
                      className="fa-solid fa-spinner fa-spin text-xs text-blue-600"
                      aria-hidden="true"></i>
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
            </div>
          </div>
        );
      })}

      {rows.length === 0 && (
        <div className="rounded-xl border border-gray-200 bg-white px-4 py-10 text-center">
          <i className="fa-regular fa-folder-open mb-3 block text-3xl text-gray-400"></i>
          <p className="text-sm font-bold text-gray-700">No feedback found</p>
          <p className="mt-1 text-xs text-gray-400">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
