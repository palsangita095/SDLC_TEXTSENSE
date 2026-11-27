"use client";

import Image from "next/image";
import {
  contentTypeStyles,
  formatContentDate,
  getAuthorDisplay,
} from "@/data/admin/contentManagement";
import type {
  ContentRecord,
  ContentStatus,
} from "@/type/type/contentManagement.type";
import ContentModalShell from "./ContentModalShell";

interface ContentViewModalProps {
  record: ContentRecord;
  onClose: () => void;
  onEdit: (record: ContentRecord) => void;
}

const statusBadgeClasses: Record<ContentStatus, string> = {
  Published: "bg-emerald-50 text-emerald-700",
  Draft: "bg-slate-100 text-slate-600",
  Scheduled: "bg-blue-50 text-blue-700",
  Archived: "bg-slate-100 text-slate-600",
};

const statusDotClasses: Record<ContentStatus, string> = {
  Published: "bg-emerald-500",
  Draft: "bg-slate-400",
  Scheduled: "bg-blue-500",
  Archived: "bg-slate-400",
};

export default function ContentViewModal({
  record,
  onClose,
  onEdit,
}: ContentViewModalProps) {
  const typeStyle = contentTypeStyles[record.type];
  const author = getAuthorDisplay(record);

  return (
    <ContentModalShell
      labelledBy="content-view-title"
      onClose={onClose}
      maxWidthClass="max-w-2xl">
      <div className="max-h-[calc(100vh-2rem)] overflow-y-auto p-5 sm:p-6">
        <div className="mb-5 border-b border-slate-100 pb-4 pr-10">
          <h2
            id="content-view-title"
            className="text-lg font-bold text-[#111827]">
            Content Details
          </h2>

          <p className="mt-1 text-xs text-[#64748B]">
            Review this content item and its publishing details.
          </p>
        </div>

        <div className="flex items-start">
          <span
            aria-hidden="true"
            className={`mr-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#EEF1F6] bg-[#F8FAFC] text-xl ${typeStyle.iconText}`}>
            <i className={typeStyle.icon}></i>
          </span>

          <div className="min-w-0">
            <h3 className="text-base font-bold text-[#111827]">
              {record.title}
            </h3>

            <p className="mt-1 text-sm text-[#64748B]">{record.subtitle}</p>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusBadgeClasses[record.status]}`}>
                <span
                  className={`mr-1.5 h-1.5 w-1.5 rounded-full ${statusDotClasses[record.status]}`}></span>
                {record.status}
              </span>

              <span
                className={`inline-flex items-center rounded-full border border-[#E2E5EC] bg-white px-2.5 py-1 text-[11px] font-semibold ${typeStyle.labelText}`}>
                {record.type}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center rounded-xl border border-[#E2E5EC] bg-[#F8FAFC] px-4 py-3">
          {author.avatar ? (
            <Image
              src={author.avatar}
              alt={record.author}
              width={36}
              height={36}
              className="mr-3 h-9 w-9 rounded-full object-cover"
            />
          ) : (
            <span
              className={`mr-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${author.avatarBg} ${author.avatarColor}`}>
              {author.initials}
            </span>
          )}

          <div>
            <p className="text-sm font-semibold text-[#111827]">
              {record.author}
            </p>
            <p className="text-[11px] text-[#94A3B8]">Author</p>
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#E2E5EC] p-3">
            <dt className="text-[11px] font-semibold uppercase tracking-[.1em] text-[#94A3B8]">
              Category
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#111827]">
              {record.category}
            </dd>
          </div>

          <div className="rounded-xl border border-[#E2E5EC] p-3">
            <dt className="text-[11px] font-semibold uppercase tracking-[.1em] text-[#94A3B8]">
              Publish Date
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#111827]">
              {formatContentDate(record.publishDate)}
            </dd>
          </div>

          <div className="rounded-xl border border-[#E2E5EC] p-3">
            <dt className="text-[11px] font-semibold uppercase tracking-[.1em] text-[#94A3B8]">
              Last Updated
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#111827]">
              {formatContentDate(record.lastUpdated)}
            </dd>
          </div>

          <div className="rounded-xl border border-[#E2E5EC] p-3">
            <dt className="text-[11px] font-semibold uppercase tracking-[.1em] text-[#94A3B8]">
              Review Status
            </dt>
            <dd
              className={`mt-1 text-sm font-semibold ${
                record.needsReview ? "text-amber-600" : "text-[#16A34A]"
              }`}>
              {record.needsReview ? "Needs review" : "Up to date"}
            </dd>
          </div>
        </dl>

        <div className="mt-5">
          <p className="text-[11px] font-semibold uppercase tracking-[.1em] text-[#94A3B8]">
            Content
          </p>

          <p className="mt-2 whitespace-pre-line rounded-xl bg-[#F7F8FC] px-4 py-3 text-sm leading-6 text-[#64748B]">
            {record.content || "No content has been added yet."}
          </p>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E2E5EC] px-4 py-2.5 text-xs font-semibold text-[#64748B] transition hover:bg-slate-50">
            Close
          </button>

          <button
            type="button"
            onClick={() => onEdit(record)}
            className="flex items-center justify-center rounded-xl bg-[#4338CA] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#3730A3]">
            <i className="fa-solid fa-pen mr-2"></i>
            Edit Content
          </button>
        </div>
      </div>
    </ContentModalShell>
  );
}
