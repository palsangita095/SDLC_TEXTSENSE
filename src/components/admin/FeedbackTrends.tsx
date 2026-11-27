"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import useChartDrawIn from "@/hooks/useChartDrawIn";
import { buildSmoothSvgPath } from "@/lib/svgChart";
import { extractFeedbackSentimentAndConfidence } from "@/services/helpers/userDisplay.helper";
import { useAppSeletor } from "@/services/helpers/redux";

type TrendWindow = 4 | 8;

export default function FeedbackTrends() {
  const chartRef = useRef<HTMLDivElement>(null);
  useChartDrawIn(chartRef);
  const [weeksCount, setWeeksCount] = useState<TrendWindow>(8);
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now());
  }, []);

  const feedbacks = useAppSeletor((state) => state.admin.feedbacks);
  const feedbackAnalyses = useAppSeletor((state) => state.admin.feedbackAnalyses);
  const isFeedbackLoading = useAppSeletor((state) => state.admin.isFeedbackLoading);

  const buckets = useMemo(() => {
    if (nowMs === null) {
      return Array.from({ length: weeksCount }, (_, idx) => ({
        label: `W${idx + 1}`,
        positive: 0,
        neutral: 0,
        negative: 0,
      }));
    }

    const weekMs = 7 * 24 * 60 * 60 * 1000;
    const endMs = nowMs;
    const startMs = endMs - weeksCount * weekMs;

    const list = Array.from({ length: weeksCount }, (_, idx) => {
      const bucketStart = new Date(startMs + idx * weekMs);
      return {
        label: bucketStart.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        positive: 0,
        neutral: 0,
        negative: 0,
      };
    });

    feedbacks.forEach((fb) => {
      const ts = new Date(fb.created_at).getTime();
      if (Number.isNaN(ts)) return;
      const offset = ts - startMs;
      const idx =
        offset < 0
          ? 0
          : Math.min(weeksCount - 1, Math.floor(offset / weekMs));

      const inline = extractFeedbackSentimentAndConfidence(fb);
      const cached = feedbackAnalyses[fb.id];
      const sentiment =
        inline.sentiment !== "Unknown"
          ? inline.sentiment
          : cached?.sentiment ?? "Neutral";

      if (sentiment === "Positive") list[idx].positive += 1;
      else if (sentiment === "Negative") list[idx].negative += 1;
      else list[idx].neutral += 1;
    });

    return list;
  }, [feedbacks, feedbackAnalyses, weeksCount, nowMs]);

  const maxCount = Math.max(
    4,
    ...buckets.flatMap((b) => [b.positive, b.neutral, b.negative]),
  );
  const step = Math.ceil(maxCount / 4);
  const yMax = step * 4;
  const yTicks = [0, step, step * 2, step * 3, yMax];

  const xFor = (idx: number) =>
    45 + (buckets.length <= 1 ? 275 : (idx / (buckets.length - 1)) * 555);
  const yFor = (val: number) => 210 - (val / yMax) * 180;

  const posPoints = buckets.map((b, i) => ({ x: xFor(i), y: yFor(b.positive) }));
  const neuPoints = buckets.map((b, i) => ({ x: xFor(i), y: yFor(b.neutral) }));
  const negPoints = buckets.map((b, i) => ({ x: xFor(i), y: yFor(b.negative) }));

  const posPath = buildSmoothSvgPath(posPoints);
  const neuPath = buildSmoothSvgPath(neuPoints);
  const negPath = buildSmoothSvgPath(negPoints);
  const posArea = `${posPath} L${posPoints[posPoints.length - 1].x} 210 L${posPoints[0].x} 210 Z`;

  return (
    <div ref={chartRef} className="w-full min-w-0 px-2 pb-4 xl:w-7/12">
      <article className="h-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:shadow-md sm:p-6 lg:p-7">
        <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-semibold">Feedback Trends</h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Sentiment distribution over recent weeks
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 text-xs">
            {([4, 8] as TrendWindow[]).map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWeeksCount(w)}
                className={`cursor-pointer rounded-md px-3 py-1.5 font-semibold transition ${
                  weeksCount === w
                    ? "bg-white text-indigo-600 shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}>
                Last {w} weeks
              </button>
            ))}
          </div>
        </div>

        {(nowMs === null || (isFeedbackLoading && feedbacks.length === 0)) ? (
          <div className="flex h-[220px] items-center justify-center gap-2 text-sm text-slate-400">
            <i className="fa-solid fa-spinner fa-spin text-indigo-500"></i>
            Loading trend data...
          </div>
        ) : feedbacks.length === 0 ? (
          <div className="flex h-[220px] flex-col items-center justify-center rounded-xl bg-slate-50 text-center text-sm text-slate-500">
            <i className="fa-solid fa-chart-line mb-2 text-2xl text-slate-300"></i>
            No feedback submissions recorded yet.
          </div>
        ) : (
          <div className="w-full min-w-0 overflow-x-auto">
            <svg
              key={weeksCount}
              viewBox="0 0 620 250"
              className="block h-auto w-full min-w-[500px] sm:min-w-0"
              role="img"
              aria-label="Feedback trends over recent weeks">
              <g stroke="#e8edf5">
                {yTicks.map((tick) => (
                  <line
                    key={tick}
                    x1="45"
                    y1={yFor(tick)}
                    x2="600"
                    y2={yFor(tick)}
                  />
                ))}
              </g>

              <g fill="#71829c" fontSize="11">
                {yTicks.map((tick) => (
                  <text key={tick} x="36" y={yFor(tick) + 4} textAnchor="end">
                    {tick}
                  </text>
                ))}
                {buckets.map((bucket, idx) => (
                  <text
                    key={`${bucket.label}-${idx}`}
                    x={xFor(idx)}
                    y="230"
                    textAnchor="middle">
                    {bucket.label}
                  </text>
                ))}
              </g>

              <path className="chart-fade" d={posArea} fill="#16a34a" opacity=".08" />

              <path
                className="chart-draw"
                pathLength={1}
                d={posPath}
                fill="none"
                stroke="#16a34a"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <path
                className="chart-draw"
                pathLength={1}
                d={neuPath}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <path
                className="chart-draw"
                pathLength={1}
                d={negPath}
                fill="none"
                stroke="#ef4444"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}

        <div className="mt-6 flex flex-wrap text-xs text-slate-500 sm:mt-8">
          <span className="mb-2 mr-4 flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#16a34a]"></span>
            Positive
          </span>
          <span className="mb-2 mr-4 flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]"></span>
            Neutral
          </span>
          <span className="mb-2 flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]"></span>
            Negative
          </span>
        </div>
      </article>
    </div>
  );
}
