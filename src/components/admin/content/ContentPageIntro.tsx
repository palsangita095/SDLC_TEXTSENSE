"use client";

interface ContentPageIntroProps {
  onAdd: () => void;
}

export default function ContentPageIntro({ onAdd }: ContentPageIntroProps) {
  return (
    <section className="mb-5 flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E5EC] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#4338CA]">
          Content Library
        </p>

        <h1 className="mt-1 text-2xl font-bold text-[#111827]">
          Content &amp; Articles
        </h1>

        <p className="mt-1 text-sm text-[#64748B]">
          Create, organize, and publish articles, help guides, FAQs, and
          announcements.
        </p>
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="flex w-fit items-center rounded-xl bg-[#4338CA] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#3730A3] active:translate-y-px">
        <i className="fa-solid fa-plus mr-2"></i>
        New Content
      </button>
    </section>
  );
}
