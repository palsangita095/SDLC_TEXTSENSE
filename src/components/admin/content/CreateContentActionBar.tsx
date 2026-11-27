"use client";

interface CreateContentActionBarProps {
  statusText: string;
  statusTone: string;
  onSaveDraft: () => void;
  onPreview: () => void;
  onSchedule: () => void;
  onPublish: () => void;
}

export default function CreateContentActionBar({
  statusText,
  statusTone,
  onSaveDraft,
  onPreview,
  onSchedule,
  onPublish,
}: CreateContentActionBarProps) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between rounded-xl border border-[#E2E5EC] bg-white px-4 py-4">
      <div className="text-xs font-medium text-[#64748B]">
        <i className={`fa-solid fa-circle mr-2 text-[8px] ${statusTone}`}></i>
        <span>{statusText}</span>
      </div>

      <div className="mt-3 flex flex-wrap items-center">
        <button
          type="button"
          onClick={onSaveDraft}
          className="mr-2 rounded-lg border border-[#E2E5EC] px-3 py-2 text-xs font-semibold text-[#475569] hover:bg-slate-50">
          <i className="fa-regular fa-floppy-disk mr-1"></i>
          Save as Draft
        </button>

        <button
          type="button"
          onClick={onPreview}
          className="mr-2 rounded-lg border border-[#E2E5EC] px-3 py-2 text-xs font-semibold text-[#475569] hover:bg-slate-50">
          <i className="fa-regular fa-eye mr-1"></i>
          Preview
        </button>

        <button
          type="button"
          onClick={onSchedule}
          className="mr-2 rounded-lg border border-[#E2E5EC] px-3 py-2 text-xs font-semibold text-[#4338CA] hover:bg-indigo-50">
          <i className="fa-regular fa-calendar mr-1"></i>
          Schedule
        </button>

        <button
          type="button"
          onClick={onPublish}
          className="rounded-lg bg-[#4338CA] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3730A3]">
          <i className="fa-solid fa-paper-plane mr-1"></i>
          Publish
        </button>
      </div>
    </div>
  );
}
