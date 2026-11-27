"use client";

import {
  contentTypeStyles,
  formatContentDate,
} from "@/data/admin/contentManagement";
import type { ContentRecord } from "@/type/type/contentManagement.type";
import ContentModalShell from "./ContentModalShell";

interface DeleteContentModalProps {
  record: ContentRecord;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteContentModal({
  record,
  onClose,
  onConfirm,
}: DeleteContentModalProps) {
  const typeStyle = contentTypeStyles[record.type];

  return (
    <ContentModalShell
      labelledBy="delete-content-title"
      onClose={onClose}
      maxWidthClass="max-w-md">
      <div className="px-5 pb-6 pt-5 text-center sm:px-6 sm:pt-6">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-xl text-red-600">
          <i className="fa-solid fa-triangle-exclamation"></i>
        </div>

        <h2
          id="delete-content-title"
          className="text-lg font-bold text-[#111827]">
          Delete this content?
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#64748B]">
          This action permanently removes the content item from the library and
          cannot be undone.
        </p>

        <div className="mt-4 rounded-xl border border-[#E2E5EC] bg-[#F7F8FC] px-4 py-3 text-left">
          <div className="flex items-start">
            <span
              aria-hidden="true"
              className={`mr-2.5 mt-0.5 text-sm ${typeStyle.iconText}`}>
              <i className={typeStyle.icon}></i>
            </span>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#111827]">
                {record.title}
              </p>
              <p className="mt-1 text-[11px] text-[#94A3B8]">
                {record.type} &middot; {record.category} &middot; Last updated{" "}
                {formatContentDate(record.lastUpdated)}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E2E5EC] px-4 py-2.5 text-xs font-semibold text-[#64748B] transition hover:bg-slate-50">
            Keep Content
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex items-center justify-center rounded-xl bg-red-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-red-700">
            <i className="fa-solid fa-trash-can mr-2"></i>
            Delete Content
          </button>
        </div>
      </div>
    </ContentModalShell>
  );
}
