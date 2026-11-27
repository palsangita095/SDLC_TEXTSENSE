"use client";

interface CreateContentBottomBarProps {
  onSaveDraft: () => void;
  onPublish: () => void;
}

export default function CreateContentBottomBar({
  onSaveDraft,
  onPublish,
}: CreateContentBottomBarProps) {
  return (
    <div className="mt-3 flex flex-wrap items-center justify-end rounded-xl border border-[#E2E5EC] bg-white px-4 py-4">
      <button
        type="button"
        onClick={onSaveDraft}
        className="mr-2 rounded-lg border border-[#E2E5EC] px-4 py-2 text-xs font-semibold text-[#475569] hover:bg-slate-50">
        Save Draft
      </button>

      <button
        type="button"
        onClick={onPublish}
        className="rounded-lg bg-[#4338CA] px-5 py-2 text-xs font-semibold text-white hover:bg-[#3730A3]">
        Publish Content
      </button>
    </div>
  );
}
