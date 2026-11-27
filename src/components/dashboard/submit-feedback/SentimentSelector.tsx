"use client";

import {
  sentimentOptions,
  type FeedbackSentiment,
} from "./submitFeedbackData";

interface SentimentSelectorProps {
  value: FeedbackSentiment;
  onChange: (value: FeedbackSentiment) => void;
}

export default function SentimentSelector({
  value,
  onChange,
}: SentimentSelectorProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
          2
        </span>

        <div>
          <h4 className="text-base font-bold text-slate-900">
            Customer Sentiment
          </h4>
          <p className="mt-1 text-sm text-slate-500">
            How does the customer feel about this experience?
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {sentimentOptions.map((option) => {
          const active = option.value === value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={active}
              className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left transition ${
                active
                  ? option.activeClasses
                  : "border-slate-200 bg-slate-50 hover:bg-white"
              }`}>
              <i
                className={`${option.icon} text-xl ${option.iconClasses}`}
                aria-hidden="true"></i>

              <span className="min-w-0">
                <span className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                  {option.value}

                  {active && (
                    <span
                      className={`h-2 w-2 rounded-full ${option.dotClasses}`}></span>
                  )}
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  {option.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <input
        type="hidden"
        id="sentiment"
        name="sentiment"
        value={value}
        readOnly
      />
    </section>
  );
}
