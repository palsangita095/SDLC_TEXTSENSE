"use client";

import InitialAvatar from "@/components/common/InitialAvatar";
import {
  getStatusBadgeClasses,
  sentimentBadgeClasses,
  type FeedbackItem,
} from "@/data/admin/feedbackManagement";
import { getFeedbackStatusLabel } from "@/services/helpers/admin.helper";
import type { FeedbackStatus } from "@/type/type/admin.type";

interface FeedbackDesktopTableProps {
  rows: FeedbackItem[];
  selectedIds: number[];
  allSelected: boolean;
  statusOptions: FeedbackStatus[];
  isStatusUpdating: boolean;
  updatingId?: number | null;
  onToggleRow: (id: number) => void;
  onToggleAll: () => void;
  onView: (row: FeedbackItem) => void;
  onStatusChange: (id: number, status: FeedbackStatus) => void;
  onDelete: (id: number) => void;
}

const checkboxClasses = "h-4 w-4 rounded border-gray-300 accent-blue-600";

export default function FeedbackDesktopTable({
  rows,
  selectedIds,
  allSelected,
  statusOptions,
  isStatusUpdating,
  updatingId = null,
  onToggleRow,
  onToggleAll,
  onView,
  onStatusChange,
  onDelete,
}: FeedbackDesktopTableProps) {
  return (
    <div className="hidden w-full overflow-x-auto lg:block">
      <table className="w-full min-w-[1050px] border-collapse text-left">
        <thead>
          <tr className="border-y border-gray-200 bg-gray-50 text-xs uppercase text-gray-500">
            <th className="px-4 py-4">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={onToggleAll}
                aria-label="Select all feedback"
                className={checkboxClasses}
              />
            </th>
            <th className="px-4 py-4">Customer</th>
            <th className="px-4 py-4">Feedback</th>
            <th className="px-4 py-4">Sentiment</th>
            <th className="px-4 py-4">Confidence</th>
            <th className="px-4 py-4">Date &amp; Time</th>
            <th className="px-4 py-4">Status</th>
            <th className="px-4 py-4 text-center">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {rows.map((row) => {
            const isRowUpdating = isStatusUpdating && updatingId === row.id;

            return (
              <tr key={row.id} className="transition hover:bg-gray-50">
                <td className="px-4 py-4">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(row.id)}
                    onChange={() => onToggleRow(row.id)}
                    aria-label={`Select feedback from ${row.customer}`}
                    className={checkboxClasses}
                  />
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center">
                    <InitialAvatar
                      name={row.customer}
                      sizeClass="h-9 w-9"
                      textClass="text-xs"
                      title={row.customer}
                    />
                    <div className="ml-3 min-w-0">
                      <span className="block whitespace-nowrap text-sm font-medium text-gray-800">
                        {row.customer}
                      </span>
                      {row.customerEmail && (
                        <span className="block truncate text-xs text-gray-400">
                          {row.customerEmail}
                        </span>
                      )}
                    </div>
                  </div>
                </td>

                <td className="max-w-xs px-4 py-4 text-sm text-gray-600">
                  <p className="truncate font-medium text-gray-800">{row.title}</p>
                  <p className="mt-1 truncate text-xs text-gray-500">{row.message}</p>
                  <p className="mt-1 truncate text-xs text-gray-400">
                    {row.categoryName} · {row.source}
                  </p>
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${sentimentBadgeClasses[row.sentiment]}`}>
                    {row.sentiment === "Unknown" ? "Not analyzed" : row.sentiment}
                  </span>
                </td>

                <td className="px-4 py-4 text-sm font-medium text-gray-700">
                  {row.confidence}
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-xs text-gray-600">
                  <p className="font-medium text-gray-700">{row.date}</p>
                  <p className="mt-0.5 text-gray-400">{row.time}</p>
                </td>

                <td className="px-4 py-4">
                  <div className="inline-flex items-center gap-2">
                    <select
                      value={row.status}
                      onChange={(event) =>
                        onStatusChange(row.id, event.target.value as FeedbackStatus)
                      }
                      disabled={isStatusUpdating}
                      aria-label={`Update status for ${row.customer}`}
                      className={`cursor-pointer whitespace-nowrap rounded-full border-0 px-3 py-1 text-xs font-medium outline-none disabled:cursor-not-allowed disabled:opacity-60 ${getStatusBadgeClasses(row.status)}`}>
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {getFeedbackStatusLabel(status)}
                        </option>
                      ))}
                    </select>
                    {isRowUpdating && (
                      <i
                        className="fa-solid fa-spinner fa-spin text-xs text-blue-600"
                        aria-hidden="true"></i>
                    )}
                  </div>
                </td>

                <td className="px-4 py-4 text-center">
                  <div className="flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => onView(row)}
                      className="cursor-pointer text-blue-600 transition hover:text-blue-800"
                      aria-label="View feedback">
                      <i className="fa-solid fa-eye"></i>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(row.id)}
                      className="cursor-pointer text-red-500 transition hover:text-red-700"
                      aria-label="Delete feedback">
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}

          {rows.length === 0 && (
            <tr>
              <td colSpan={8} className="px-4 py-12 text-center">
                <i className="fa-regular fa-folder-open mb-3 block text-3xl text-gray-400"></i>
                <p className="text-sm font-bold text-gray-700">No feedback found</p>
                <p className="mt-1 text-xs text-gray-400">
                  Try adjusting your search or filters.
                </p>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
