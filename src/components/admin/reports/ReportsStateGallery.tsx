"use client";

import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { ScheduleStatusBadge } from "./ReportBadges";

type GalleryTab = "chart" | "schedule" | "ui";

const tabs: { value: GalleryTab; label: string; icon: string }[] = [
  { value: "chart", label: "Chart states", icon: "fa-solid fa-chart-column" },
  {
    value: "schedule",
    label: "Schedule states",
    icon: "fa-regular fa-calendar-check",
  },
  { value: "ui", label: "UI states", icon: "fa-solid fa-layer-group" },
];

function StateCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: ReactNode;
}) {
  return (
    <article className="w-full px-2 pb-4 min-[480px]:w-1/2 xl:w-1/4">
      <div className="flex h-full min-h-[228px] flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h4 className="text-sm font-bold text-slate-800">{title}</h4>
          <i className={`${icon} text-slate-400`}></i>
        </div>
        <div className="flex flex-1 flex-col">{children}</div>
      </div>
    </article>
  );
}

function ChartGallery() {
  return (
    <div className="-mx-2 flex flex-wrap">
      <StateCard title="Loading Skeleton" icon="fa-solid fa-spinner">
        <div className="animate-pulse">
          <div className="mb-3 h-3 w-1/2 rounded-full bg-slate-100"></div>
          <div className="mb-2 h-2.5 w-3/4 rounded-full bg-slate-100"></div>
          <div className="mt-4 flex h-24 items-end gap-2">
            {[45, 72, 58, 88, 66, 94].map((height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-md bg-slate-100"
                style={{ height: `${height}%` }}></div>
            ))}
          </div>
        </div>
        <p className="mt-4 text-xs text-slate-400">Preparing chart data...</p>
      </StateCard>

      <StateCard title="Empty State" icon="fa-regular fa-chart-bar">
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-300">
            <i className="fa-regular fa-chart-bar text-xl"></i>
          </span>
          <p className="mt-3 text-sm font-semibold text-slate-700">
            No chart data
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Generate feedback to populate this chart.
          </p>
        </div>
      </StateCard>

      <StateCard title="Error State" icon="fa-solid fa-triangle-exclamation">
        <div className="mt-auto rounded-xl border border-red-100 bg-red-50 p-3">
          <p className="text-sm font-bold text-red-600">Chart unavailable</p>
          <p className="mt-1 text-xs leading-5 text-red-500">
            We could not load analytics for this period.
          </p>
          <button
            type="button"
            className="mt-3 rounded-lg bg-red-600 px-3 py-1.5 text-[10px] font-semibold text-white">
            Retry
          </button>
        </div>
      </StateCard>

      <StateCard title="Success State" icon="fa-solid fa-chart-line">
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <p className="text-2xl font-bold text-slate-800">+18.4%</p>
            <p className="mt-1 text-xs text-slate-400">
              This period vs previous period
            </p>
          </div>

          <svg
            viewBox="0 0 180 60"
            className="mt-4 h-16 w-full"
            aria-hidden="true">
            <polyline
              points="0,48 24,42 48,45 72,32 96,36 120,22 144,18 168,8 180,12"
              fill="none"
              stroke="#4338CA"
              strokeWidth="2.5"
            />
          </svg>
        </div>
      </StateCard>
    </div>
  );
}

function ScheduleGallery() {
  return (
    <div className="-mx-2 flex flex-wrap">
      <StateCard title="Active" icon="fa-regular fa-calendar-check">
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Weekly Leadership Digest
            </p>
            <p className="mt-1 text-xs text-slate-400">Every Monday · 9:00 AM</p>
          </div>
          <div className="rounded-xl bg-emerald-50 p-3">
            <ScheduleStatusBadge status="active" />
            <p className="mt-2 text-[11px] text-emerald-700">
              Next delivery in 2 days.
            </p>
          </div>
        </div>
      </StateCard>

      <StateCard title="Paused" icon="fa-solid fa-pause">
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Daily Support Pulse
            </p>
            <p className="mt-1 text-xs text-slate-400">Every day · 7:00 AM</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <ScheduleStatusBadge status="paused" />
            <p className="mt-2 text-[11px] text-slate-500">
              Resume to continue deliveries.
            </p>
          </div>
        </div>
      </StateCard>

      <StateCard title="Delivery Error" icon="fa-solid fa-triangle-exclamation">
        <div className="mt-auto rounded-xl border border-red-100 bg-red-50 p-3">
          <p className="text-sm font-bold text-red-600">Delivery failed</p>
          <p className="mt-1 text-xs leading-5 text-red-500">
            The recipient server rejected the report.
          </p>
          <button
            type="button"
            className="mt-3 rounded-lg bg-red-600 px-3 py-1.5 text-[10px] font-semibold text-white">
            Retry delivery
          </button>
        </div>
      </StateCard>

      <StateCard title="No Schedules" icon="fa-regular fa-calendar">
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-300">
            <i className="fa-regular fa-calendar text-xl"></i>
          </span>
          <p className="mt-3 text-sm font-semibold text-slate-700">
            Nothing scheduled
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Create a recurring delivery to get started.
          </p>
        </div>
      </StateCard>
    </div>
  );
}

function UiGallery() {
  return (
    <div className="-mx-2 flex flex-wrap">
      <StateCard title="Loading State" icon="fa-solid fa-spinner">
        <div className="animate-pulse">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="mb-3 flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-slate-100"></div>
              <div className="flex-1">
                <div className="mb-1.5 h-2 w-2/3 rounded-full bg-slate-100"></div>
                <div className="h-1.5 w-1/2 rounded-full bg-slate-100"></div>
              </div>
            </div>
          ))}
        </div>
      </StateCard>

      <StateCard title="Empty State" icon="fa-regular fa-folder-open">
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <i className="fa-regular fa-folder-open text-3xl text-slate-300"></i>
          <p className="mt-3 text-sm font-semibold text-slate-700">
            No reports found
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Generated reports will appear here.
          </p>
        </div>
      </StateCard>

      <StateCard title="Error State" icon="fa-solid fa-circle-exclamation">
        <div className="mt-auto rounded-xl border border-red-100 bg-red-50 p-3">
          <p className="text-sm font-bold text-red-600">
            Something went wrong
          </p>
          <p className="mt-1 text-xs leading-5 text-red-500">
            The export could not be created. Please try again.
          </p>
          <button
            type="button"
            className="mt-3 rounded-lg bg-red-600 px-3 py-1.5 text-[10px] font-semibold text-white">
            Try again
          </button>
        </div>
      </StateCard>

      <StateCard title="Toast Wrapper" icon="fa-regular fa-bell">
        <div className="mt-auto rounded-xl border border-emerald-100 bg-emerald-50 p-3">
          <p className="text-sm font-bold text-emerald-700">
            Report generated
          </p>
          <p className="mt-1 text-xs leading-5 text-emerald-600">
            Your PDF is ready and has been added to report history.
          </p>
          <button
            type="button"
            onClick={() => toast.success("Report generated successfully")}
            className="mt-3 rounded-lg bg-emerald-600 px-3 py-1.5 text-[10px] font-semibold text-white">
            Preview toast
          </button>
        </div>
      </StateCard>
    </div>
  );
}

export default function ReportsStateGallery() {
  const [tab, setTab] = useState<GalleryTab>("chart");

  return (
    <section className="mb-4">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Component States</h2>
          <p className="mt-1 text-sm text-slate-500">
            Reference states used across the reports workspace.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600">
          <i className="fa-solid fa-layer-group mr-1.5"></i>
          Design reference
        </span>
      </div>

      <div className="mb-4 flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1">
        {tabs.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setTab(item.value)}
            aria-pressed={tab === item.value}
            className={`flex items-center rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              tab === item.value
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
            }`}>
            <i className={`${item.icon} mr-2`}></i>
            {item.label}
          </button>
        ))}
      </div>

      {tab === "chart" && <ChartGallery />}
      {tab === "schedule" && <ScheduleGallery />}
      {tab === "ui" && <UiGallery />}
    </section>
  );
}
