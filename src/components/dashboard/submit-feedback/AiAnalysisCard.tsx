"use client";

import {
  aiThemeTags,
  sentimentPreviewDotClasses,
  type FeedbackSentiment,
} from "./submitFeedbackData";

interface AiAnalysisCardProps {
  sentiment: FeedbackSentiment;
  category: string;
  volume: number;
}

export default function AiAnalysisCard({
  sentiment,
  category,
  volume,
}: AiAnalysisCardProps) {
  return (
    <aside className="rounded-2xl bg-gradient-to-br from-[#11162F] via-[#1C2450] to-[#493BD0] p-5 text-white shadow-lg shadow-indigo-950/20 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
            <i
              className="fa-solid fa-wand-magic-sparkles text-sm text-indigo-200"
              aria-hidden="true"></i>
          </span>

          <div>
            <h4 className="text-sm font-bold">AI Analysis Preview</h4>
            <p className="text-[11px] text-indigo-200">Updates as you type</p>
          </div>
        </div>

        <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"></span>
          Live
        </span>
      </div>

      <div className="mt-5 rounded-xl bg-white/10 p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-indigo-200">
          Detected Sentiment
        </p>
        <p className="mt-1.5 flex items-center gap-2 text-lg font-extrabold">
          <span
            className={`h-2.5 w-2.5 rounded-full ${sentimentPreviewDotClasses[sentiment]}`}></span>
          {sentiment}
        </p>
      </div>

      <div className="mt-5">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-indigo-200">
          Key Themes
        </p>

        <div className="mt-2 flex flex-wrap gap-2">
          {aiThemeTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-indigo-100">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-indigo-200">Predicted Category</span>
          <span className="truncate font-semibold">{category}</span>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-indigo-200">Confidence</span>
            <span className="font-bold text-emerald-300">96%</span>
          </div>

          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-[96%] rounded-full bg-emerald-400"></div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-indigo-200">
            Today&apos;s Volume
          </p>
          <p className="mt-1 text-sm font-bold">{volume} submissions</p>
        </div>

        <i
          className="fa-solid fa-chart-simple text-lg text-indigo-200"
          aria-hidden="true"></i>
      </div>
    </aside>
  );
}
