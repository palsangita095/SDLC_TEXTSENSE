"use client";

interface ReportsPageHeaderProps {
  onExport: () => void;
}

export default function ReportsPageHeader({
  onExport,
}: ReportsPageHeaderProps) {
  return (
    <section className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="text-2xl font-bold text-[#111827] sm:text-3xl">
          Reports
        </h1>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-[#64748B]">
          Generate, schedule, and export feedback reports to share actionable
          insights with your team.
        </p>
      </div>

      <button
        id="exportDataBtn"
        type="button"
        onClick={onExport}
        className="inline-flex w-fit items-center rounded-xl border border-[#E2E5EC] bg-white px-4 py-2.5 text-sm font-semibold text-[#4338CA] shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50">
        <i className="fa-solid fa-download mr-2"></i>
        Export Data
      </button>
    </section>
  );
}
