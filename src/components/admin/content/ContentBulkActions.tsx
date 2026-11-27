"use client";

interface ContentBulkActionsProps {
  selectedCount: number;
  onPublish: () => void;
  onArchive: () => void;
  onDelete: () => void;
  onClear: () => void;
}

export default function ContentBulkActions({
  selectedCount,
  onPublish,
  onArchive,
  onDelete,
  onClear,
}: ContentBulkActionsProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E2E5EC] bg-[#EEF2FF] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <p className="text-xs font-semibold text-[#4338CA]">
        <i className="fa-solid fa-circle-check mr-2"></i>
        {selectedCount} {selectedCount === 1 ? "item" : "items"} selected
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onPublish}
          className="flex h-9 items-center rounded-lg bg-[#4338CA] px-3.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#3730A3]">
          <i className="fa-solid fa-upload mr-2"></i>
          Publish
        </button>

        <button
          type="button"
          onClick={onArchive}
          className="flex h-9 items-center rounded-lg border border-[#E2E5EC] bg-white px-3.5 text-xs font-semibold text-[#475569] transition hover:bg-slate-50">
          <i className="fa-solid fa-box-archive mr-2"></i>
          Archive
        </button>

        <button
          type="button"
          onClick={onDelete}
          className="flex h-9 items-center rounded-lg border border-red-200 bg-white px-3.5 text-xs font-semibold text-red-600 transition hover:bg-red-50">
          <i className="fa-solid fa-trash-can mr-2"></i>
          Delete
        </button>

        <button
          type="button"
          onClick={onClear}
          className="h-9 rounded-lg px-2 text-xs font-semibold text-[#64748B] transition hover:bg-white/70 hover:text-[#4338CA]">
          Clear
        </button>
      </div>
    </div>
  );
}
