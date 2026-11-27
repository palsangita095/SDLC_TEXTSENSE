"use client";

import {
  feedbackTypeOptions,
  type FeedbackType,
} from "./submitFeedbackData";

interface FeedbackTypeSelectorProps {
  value: FeedbackType;
  onChange: (value: FeedbackType) => void;
}

export default function FeedbackTypeSelector({
  value,
  onChange,
}: FeedbackTypeSelectorProps) {
  return (
    <div>
      <p className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
        Feedback Type
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {feedbackTypeOptions.map((option) => {
          const active = option.value === value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={active}
              className={`relative flex items-start gap-3 rounded-xl border-2 p-4 text-left transition ${
                active
                  ? "border-indigo-600 bg-indigo-50/40"
                  : "border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-white"
              }`}>
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                  active
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-indigo-600 shadow-sm"
                }`}>
                <i
                  className={`${option.icon} text-base`}
                  aria-hidden="true"></i>
              </span>

              <span className="min-w-0">
                <span
                  className={`block text-sm font-semibold ${
                    active ? "text-indigo-700" : "text-slate-800"
                  }`}>
                  {option.value}
                </span>
                <span className="mt-1 block text-xs leading-5 text-slate-500">
                  {option.description}
                </span>
              </span>

              {active && (
                <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white">
                  <i
                    className="fa-solid fa-check text-[10px]"
                    aria-hidden="true"></i>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
