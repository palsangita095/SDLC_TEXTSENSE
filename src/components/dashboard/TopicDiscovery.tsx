"use client";

import { useMemo } from "react";
import { useDashboard } from "./dashboard-context";

export default function TopicDiscovery() {
  const { query, myFeedbacks, isLoadingFeedbacks } = useDashboard();

  const topics = useMemo(() => {
    const map = new Map<
      string,
      {
        id: string;
        title: string;
        count: number;
        positive: number;
        negative: number;
        sampleText: string;
      }
    >();

    myFeedbacks.forEach((fb) => {
      const terms = fb.keywords.length > 0 ? fb.keywords : [fb.categoryName];
      terms.forEach((term) => {
        const clean = term.trim();
        if (!clean) return;
        const key = clean.toLowerCase();
        const existing = map.get(key) ?? {
          id: key,
          title: clean,
          count: 0,
          positive: 0,
          negative: 0,
          sampleText: fb.title || fb.text,
        };
        existing.count += 1;
        if (fb.sentiment === "Positive") existing.positive += 1;
        if (fb.sentiment === "Negative") existing.negative += 1;
        map.set(key, existing);
      });
    });

    const list = Array.from(map.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
      .map((item) => {
        const isNegative = item.negative > item.positive;
        const isPositive = item.positive >= item.negative && item.positive > 0;
        const status = isNegative
          ? "Needs Attention"
          : isPositive
            ? "Positive Theme"
            : "Active Topic";
        const statusClasses = isNegative
          ? "text-rose-600"
          : isPositive
            ? "text-emerald-600"
            : "text-amber-600";
        const trendIcon = isNegative
          ? "fa-solid fa-triangle-exclamation"
          : isPositive
            ? "fa-solid fa-arrow-trend-up"
            : "fa-solid fa-circle-dot";
        return {
          id: item.id,
          title: item.title,
          status,
          statusClasses,
          trend: `${item.count} mention${item.count === 1 ? "" : "s"}`,
          trendIcon,
          description: item.sampleText,
        };
      });

    const search = query.trim().toLowerCase();
    if (!search) return list;

    return list.filter((topic) =>
      [topic.title, topic.description, topic.status, topic.trend]
        .join(" ")
        .toLowerCase()
        .includes(search),
    );
  }, [query, myFeedbacks]);

  return (
    <div className="mb-4 w-full px-2 xl:w-5/12">
      <div className="h-full rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6">
          <h3 className="text-base font-bold text-slate-900">Topic Discovery</h3>
          <p className="pt-1 text-xs text-slate-500">
            Popular topics from your feedback
          </p>
        </div>

        {isLoadingFeedbacks && myFeedbacks.length === 0 ? (
          <div className="rounded-xl bg-slate-50 px-4 py-8 text-center text-xs text-slate-400">
            Loading topics...
          </div>
        ) : topics.length === 0 ? (
          <div className="rounded-xl bg-slate-50 px-4 py-8 text-center">
            <p className="text-xs font-medium text-slate-500">
              {myFeedbacks.length === 0
                ? "No topics discovered yet. Submit feedback to generate insights."
                : "No topics match your search."}
            </p>
          </div>
        ) : (
          topics.map((topic, index) => (
            <div
              key={topic.id}
              className={
                index < topics.length - 1
                  ? "border-b border-slate-100 py-4 first:pt-0"
                  : "py-4"
              }>
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider ${topic.statusClasses}`}>
                  {topic.status}
                </span>

                <span className={`text-xs font-semibold ${topic.statusClasses}`}>
                  {topic.trendIcon && (
                    <i className={`${topic.trendIcon} mr-1`} aria-hidden="true"></i>
                  )}
                  {topic.trend}
                </span>
              </div>

              <h4 className="pt-2 text-sm font-bold text-slate-800">{topic.title}</h4>

              <p className="pt-1 text-xs leading-5 text-slate-500">
                {topic.description}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
