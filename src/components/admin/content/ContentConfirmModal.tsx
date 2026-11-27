"use client";

import ContentModalShell from "./ContentModalShell";

interface ContentConfirmModalProps {
  title: string;
  description: string;
  confirmLabel: string;
  icon: string;
  tone: "primary" | "danger";
  onClose: () => void;
  onConfirm: () => void;
}

export default function ContentConfirmModal({
  title,
  description,
  confirmLabel,
  icon,
  tone,
  onClose,
  onConfirm,
}: ContentConfirmModalProps) {
  const isDanger = tone === "danger";

  return (
    <ContentModalShell
      labelledBy="content-confirm-title"
      onClose={onClose}
      maxWidthClass="max-w-md">
      <div className="px-5 pb-6 pt-5 text-center sm:px-6 sm:pt-6">
        <div
          className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full text-xl ${
            isDanger
              ? "bg-red-50 text-red-600"
              : "bg-indigo-50 text-[#4338CA]"
          }`}>
          <i className={icon}></i>
        </div>

        <h2
          id="content-confirm-title"
          className="text-lg font-bold text-[#111827]">
          {title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#64748B]">
          {description}
        </p>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E2E5EC] px-4 py-2.5 text-xs font-semibold text-[#64748B] transition hover:bg-slate-50">
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className={`flex items-center justify-center rounded-xl px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition ${
              isDanger
                ? "bg-red-600 hover:bg-red-700"
                : "bg-[#4338CA] hover:bg-[#3730A3]"
            }`}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </ContentModalShell>
  );
}
