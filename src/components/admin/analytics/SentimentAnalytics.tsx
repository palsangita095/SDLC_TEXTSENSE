"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import API from "@/api/axios/axiosInstance";
import { endpoints } from "@/api/endpoints/endPoints";
import { downloadCsv } from "@/lib/exportCsv";
import { getErrorMessage } from "@/services/helpers/global.helper";
import { useAppDispatch, useAppSeletor } from "@/services/helpers/redux";
import {
  extractFeedbackSentimentAndConfidence,
  formatDisplayDateTime,
} from "@/services/helpers/userDisplay.helper";
import {
  fetchAdminAnalytics,
  fetchCategories,
  fetchFeedbackAnalysis,
  fetchFeedbacks,
} from "@/store/slices/admin.slice";
import type {
  AnalyticsActivityRow,
  AnalyticsDateRange,
  AnalyticsSentiment,
  AnalyticsSummary,
  AnalyticsUserActivity,
  FeedbackVolumePeriod,
  FeedbackVolumePoint,
  InsightItem,
  KeywordItem,
  SentimentBreakdownRow,
  SentimentTrendPeriod,
  SentimentTrendPoint,
} from "@/type/type/analyticsOverview.type";
import AnalyticsDetailModal from "./AnalyticsDetailModal";
import AnalyticsSummaryCards from "./AnalyticsSummaryCards";
import EmergingTopicsCard from "./EmergingTopicsCard";
import FeedbackVolumeAnalytics from "./FeedbackVolumeAnalytics";
import InsightsThatMatter from "./InsightsThatMatter";
import RecentAnalyticsActivity from "./RecentAnalyticsActivity";
import SentimentAnalysisSection from "./SentimentAnalysisSection";
import SentimentBreakdownTable from "./SentimentBreakdownTable";
import TopKeywordsCard from "./TopKeywordsCard";

const dateOptions: { value: AnalyticsDateRange; label: string }[] = [
  { value: "7", label: "Last 7 Days" },
  { value: "30", label: "Last 30 Days" },
  { value: "90", label: "Last 90 Days" },
  { value: "custom", label: "Custom" },
];

const barClasses = [
  "bg-[#493BD0]",
  "bg-indigo-500",
  "bg-blue-500",
  "bg-violet-500",
  "bg-sky-500",
];

const categoryIconPalette = [
  "bg-indigo-50 text-indigo-600",
  "bg-emerald-50 text-emerald-600",
  "bg-amber-50 text-amber-600",
  "bg-blue-50 text-blue-600",
  "bg-rose-50 text-rose-500",
];

function computeDateParams(
  range: AnalyticsDateRange,
  customStart: string,
  customEnd: string,
): { date_from?: string; date_to?: string } {
  if (range === "custom") {
    return {
      ...(customStart ? { date_from: customStart } : {}),
      ...(customEnd ? { date_to: customEnd } : {}),
    };
  }
  const days = Number(range);
  const end = new Date();
  const start = new Date(end.getTime() - days * 86400000);
  return {
    date_from: start.toISOString().slice(0, 10),
    date_to: end.toISOString().slice(0, 10),
  };
}

export default function SentimentAnalytics() {
  const dispatch = useAppDispatch();
  const analytics = useAppSeletor((state) => state.admin.analytics);
  const feedbacks = useAppSeletor((state) => state.admin.feedbacks);
  const categories = useAppSeletor((state) => state.admin.categories);
  const feedbackAnalyses = useAppSeletor((state) => state.admin.feedbackAnalyses);
  const isLoading = useAppSeletor((state) => state.admin.isLoading);
  const analyticsError = useAppSeletor((state) => state.admin.error);

  const [range, setRange] = useState<AnalyticsDateRange>("30");
  const [category, setCategory] = useState<string>("all");
  const [trendPeriod, setTrendPeriod] = useState<SentimentTrendPeriod>("month");
  const [volumePeriod, setVolumePeriod] = useState<FeedbackVolumePeriod>("weekly");
  const [selectedActivity, setSelectedActivity] = useState<AnalyticsActivityRow | null>(null);
  const [customOpen, setCustomOpen] = useState<boolean>(false);
  const [customStart, setCustomStart] = useState<string>("");
  const [customEnd, setCustomEnd] = useState<string>("");
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    const now = Date.now();
    setNowMs(now);
    setCustomStart(new Date(now - 30 * 86400000).toISOString().slice(0, 10));
    setCustomEnd(new Date(now).toISOString().slice(0, 10));
  }, []);

  const [userActivity, setUserActivity] = useState<AnalyticsUserActivity | null>(null);
  const [remoteKeywords, setRemoteKeywords] = useState<
    { term: string; frequency: number; relevance?: number }[]
  >([]);
  const [remoteError, setRemoteError] = useState<string | null>(null);
  const [isRefreshingExtras, setIsRefreshingExtras] = useState(false);

  const loadAllAnalytics = useCallback(
    async (dateRange: AnalyticsDateRange, start: string, end: string) => {
      const params = computeDateParams(dateRange, start, end);
      setIsRefreshingExtras(true);
      setRemoteError(null);

      dispatch(fetchAdminAnalytics(params));
      dispatch(fetchFeedbacks());
      dispatch(fetchCategories());

      const [usersRes, keywordsRes] = await Promise.allSettled([
        API.get(endpoints.admin.analyticsUsers, { params }),
        API.get(endpoints.admin.analyticsKeywords, { params }),
        API.get(endpoints.admin.analyticsFeedback, { params }),
        API.get(endpoints.admin.analyticsCategories, { params }),
      ]);

      if (usersRes.status === "fulfilled") {
        const uData = usersRes.value.data?.analytics ?? usersRes.value.data;
        if (uData && typeof uData === "object") {
          setUserActivity({
            total_users: Number(uData.total_users ?? 0),
            active_users: Number(uData.active_users ?? 0),
            new_users_this_month: Number(uData.new_users_this_month ?? 0),
            total_admins: Number(uData.total_admins ?? 0),
          });
        }
      }

      if (keywordsRes.status === "fulfilled") {
        const kData = keywordsRes.value.data;
        const list =
          kData?.top_keywords ??
          kData?.keywords ??
          kData?.analytics?.top_keywords ??
          (Array.isArray(kData) ? kData : []);
        if (Array.isArray(list)) {
          setRemoteKeywords(
            list.map((item: Record<string, unknown>) => ({
              term: String(item.term ?? item.keyword ?? item.name ?? ""),
              frequency: Number(item.frequency ?? item.count ?? item.mentions ?? 0),
              relevance:
                typeof item.relevance === "number" ? item.relevance : undefined,
            })),
          );
        }
      }

      if (
        usersRes.status === "rejected" &&
        keywordsRes.status === "rejected"
      ) {
        setRemoteError(getErrorMessage(usersRes.reason));
      }

      setIsRefreshingExtras(false);
    },
    [dispatch],
  );

  useEffect(() => {
    void loadAllAnalytics(range, customStart, customEnd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    feedbacks.slice(0, 12).forEach((fb) => {
      const inline = extractFeedbackSentimentAndConfidence(fb);
      if (inline.sentiment === "Unknown" && !feedbackAnalyses[fb.id]) {
        dispatch(fetchFeedbackAnalysis(fb.id));
      }
    });
  }, [dispatch, feedbacks, feedbackAnalyses]);

  const categoryMap = useMemo(
    () => new Map(categories.map((cat) => [cat.id, cat.name])),
    [categories],
  );

  const enrichedFeedbacks = useMemo(() => {
    return feedbacks.map((fb) => {
      const inline = extractFeedbackSentimentAndConfidence(fb);
      const cached = feedbackAnalyses[fb.id];
      const sentiment: AnalyticsSentiment =
        inline.sentiment !== "Unknown"
          ? inline.sentiment
          : cached?.sentiment && cached.sentiment !== "Unknown"
            ? cached.sentiment
            : "Neutral";
      const hasKnownSentiment =
        inline.sentiment !== "Unknown" ||
        (cached !== undefined && cached.sentiment !== "Unknown");
      const confidence =
        inline.confidenceValue ?? cached?.confidenceValue ?? 0;
      const keywords =
        inline.keywords.length > 0 ? inline.keywords : cached?.keywords ?? [];

      const rawCat = fb.category;
      const catId =
        typeof rawCat === "number"
          ? rawCat
          : rawCat && typeof rawCat === "object"
            ? rawCat.id
            : undefined;
      const categoryName =
        fb.category_name?.trim() ||
        (rawCat && typeof rawCat === "object" ? rawCat.name?.trim() : undefined) ||
        (catId !== undefined ? categoryMap.get(catId) : undefined) ||
        "Uncategorized";

      return {
        ...fb,
        resolvedSentiment: sentiment,
        hasKnownSentiment,
        resolvedConfidence: confidence,
        resolvedKeywords: keywords,
        resolvedCategory: categoryName,
      };
    });
  }, [feedbacks, feedbackAnalyses, categoryMap]);

  const filteredFeedbacks = useMemo(() => {
    if (category === "all") return enrichedFeedbacks;
    return enrichedFeedbacks.filter(
      (fb) => fb.resolvedCategory.toLowerCase() === category.toLowerCase(),
    );
  }, [enrichedFeedbacks, category]);

  const categoryOptions = useMemo(() => {
    const names = new Set<string>();
    categories.forEach((c) => {
      if (c.name?.trim()) names.add(c.name.trim());
    });
    (analytics?.category_distribution ?? []).forEach((item) => {
      if (item.category__name?.trim()) names.add(item.category__name.trim());
    });
    enrichedFeedbacks.forEach((fb) => {
      if (fb.resolvedCategory && fb.resolvedCategory !== "Uncategorized") {
        names.add(fb.resolvedCategory);
      }
    });
    return [
      { value: "all", label: "All Categories" },
      ...Array.from(names)
        .sort((a, b) => a.localeCompare(b))
        .map((name) => ({ value: name, label: name })),
    ];
  }, [categories, analytics, enrichedFeedbacks]);

  const summary = useMemo<AnalyticsSummary>(() => {
    const isAllCategories = category === "all";
    const total = isAllCategories
      ? analytics?.total_feedback ?? filteredFeedbacks.length
      : filteredFeedbacks.length;

    const analyzed = isAllCategories
      ? analytics?.total_analyzed ??
        filteredFeedbacks.filter((f) => f.hasKnownSentiment).length
      : filteredFeedbacks.filter((f) => f.hasKnownSentiment).length;

    const pending = isAllCategories
      ? analytics?.pending_analysis ?? Math.max(0, total - analyzed)
      : Math.max(0, total - analyzed);

    let positive = 0;
    let neutral = 0;
    let negative = 0;

    if (isAllCategories && analytics?.sentiment_distribution?.length) {
      analytics.sentiment_distribution.forEach((item) => {
        const key = item.sentiment?.toLowerCase();
        if (key === "positive") positive = item.count;
        else if (key === "neutral") neutral = item.count;
        else if (key === "negative") negative = item.count;
      });
    } else {
      filteredFeedbacks.forEach((f) => {
        if (!f.hasKnownSentiment) return;
        if (f.resolvedSentiment === "Positive") positive += 1;
        else if (f.resolvedSentiment === "Neutral") neutral += 1;
        else negative += 1;
      });
    }

    const divisor = positive + neutral + negative || analyzed || 0;
    const toPct = (n: number) => (divisor === 0 ? 0 : Math.round((n / divisor) * 100));

    const confValues = filteredFeedbacks
      .map((f) => f.resolvedConfidence)
      .filter((v) => v > 0);
    const confidence =
      confValues.length > 0
        ? Math.round(confValues.reduce((a, b) => a + b, 0) / confValues.length)
        : null;

    // Build 7-bucket sparklines from actual feedback timestamps
    const bucketMs = 24 * 60 * 60 * 1000 * 5;
    const totalSpark = Array(7).fill(0);
    const posSpark = Array(7).fill(0);
    const neuSpark = Array(7).fill(0);
    const negSpark = Array(7).fill(0);

    if (nowMs !== null) {
      filteredFeedbacks.forEach((f) => {
        const ts = new Date(f.created_at).getTime();
        if (Number.isNaN(ts)) return;
        const age = Math.max(0, nowMs - ts);
        const revIdx = Math.min(6, Math.floor(age / bucketMs));
        const idx = 6 - revIdx;
        totalSpark[idx] += 1;
        if (f.resolvedSentiment === "Positive") posSpark[idx] += 1;
        else if (f.resolvedSentiment === "Negative") negSpark[idx] += 1;
        else neuSpark[idx] += 1;
      });
    }

    const coveragePct = total > 0 ? Math.round((analyzed / total) * 100) : 0;

    return {
      total,
      analyzed,
      pending,
      positive,
      positivePercent: toPct(positive),
      neutral,
      neutralPercent: toPct(neutral),
      negative,
      negativePercent: toPct(negative),
      confidence,
      totalTrend: `${coveragePct}% analyzed`,
      positiveTrend: `${toPct(positive)}% share`,
      neutralTrend: `${toPct(neutral)}% share`,
      negativeTrend: `${toPct(negative)}% share`,
      confidenceTrend:
        confidence !== null ? `${confidence}% avg confidence` : "Live metrics",
      sparklines: {
        total: totalSpark,
        positive: posSpark,
        neutral: neuSpark,
        negative: negSpark,
      },
    };
  }, [analytics, category, filteredFeedbacks, nowMs]);

  const trendData = useMemo<SentimentTrendPoint[]>(() => {
    if (nowMs === null || filteredFeedbacks.length === 0) return [];

    const bucketCount = trendPeriod === "week" ? 7 : trendPeriod === "month" ? 6 : 6;
    const stepMs =
      trendPeriod === "week"
        ? 86400000
        : trendPeriod === "month"
          ? 5 * 86400000
          : 30 * 86400000;

    const startMs = nowMs - bucketCount * stepMs;

    const buckets = Array.from({ length: bucketCount }, (_, i) => {
      const d = new Date(startMs + i * stepMs);
      const label =
        trendPeriod === "year"
          ? d.toLocaleDateString("en-US", { month: "short" })
          : d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      return { label, pos: 0, neu: 0, neg: 0 };
    });

    filteredFeedbacks.forEach((fb) => {
      const ts = new Date(fb.created_at).getTime();
      if (Number.isNaN(ts)) return;
      const idx =
        ts < startMs
          ? 0
          : Math.min(bucketCount - 1, Math.floor((ts - startMs) / stepMs));
      if (fb.resolvedSentiment === "Positive") buckets[idx].pos += 1;
      else if (fb.resolvedSentiment === "Negative") buckets[idx].neg += 1;
      else buckets[idx].neu += 1;
    });

    return buckets.map((b) => {
      const sum = b.pos + b.neu + b.neg;
      if (sum === 0) return { label: b.label, positive: 0, neutral: 0, negative: 0 };
      return {
        label: b.label,
        positive: Math.round((b.pos / sum) * 100),
        neutral: Math.round((b.neu / sum) * 100),
        negative: Math.round((b.neg / sum) * 100),
      };
    });
  }, [filteredFeedbacks, trendPeriod, nowMs]);

  const volumeData = useMemo<FeedbackVolumePoint[]>(() => {
    if (nowMs === null || filteredFeedbacks.length === 0) return [];

    const count = volumePeriod === "daily" ? 7 : volumePeriod === "weekly" ? 6 : 6;
    const stepMs =
      volumePeriod === "daily"
        ? 86400000
        : volumePeriod === "weekly"
          ? 7 * 86400000
          : 30 * 86400000;
    const currentStart = nowMs - count * stepMs;
    const previousStart = currentStart - count * stepMs;

    const points = Array.from({ length: count }, (_, i) => {
      const d = new Date(currentStart + i * stepMs);
      const label =
        volumePeriod === "monthly"
          ? d.toLocaleDateString("en-US", { month: "short" })
          : d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      return { label, current: 0, previous: 0 };
    });

    filteredFeedbacks.forEach((fb) => {
      const ts = new Date(fb.created_at).getTime();
      if (Number.isNaN(ts)) return;
      if (ts >= currentStart) {
        const idx = Math.min(count - 1, Math.floor((ts - currentStart) / stepMs));
        points[idx].current += 1;
      } else if (ts >= previousStart) {
        const idx = Math.min(count - 1, Math.floor((ts - previousStart) / stepMs));
        points[idx].previous += 1;
      }
    });

    return points;
  }, [filteredFeedbacks, volumePeriod, nowMs]);

  const topKeywords = useMemo<KeywordItem[]>(() => {
    const sourceList =
      remoteKeywords.length > 0
        ? remoteKeywords
        : (analytics?.top_keywords ?? []).map((k) => ({
            term: k.term,
            frequency: k.frequency,
            relevance: k.relevance,
          }));

    const top = sourceList
      .filter((item) => item.term.trim())
      .sort((a, b) => b.frequency - a.frequency)
      .slice(0, 5);

    const maxFreq = top.reduce((m, item) => Math.max(m, item.frequency), 0);

    return top.map((item, idx) => ({
      label: item.term.charAt(0).toUpperCase() + item.term.slice(1),
      value: item.frequency,
      percent: maxFreq === 0 ? 0 : Math.max(6, Math.round((item.frequency / maxFreq) * 100)),
      relevance: item.relevance,
      barClass: barClasses[idx % barClasses.length],
    }));
  }, [remoteKeywords, analytics]);

  const breakdownRows = useMemo<SentimentBreakdownRow[]>(() => {
    const map = new Map<
      string,
      { pos: number; neu: number; neg: number; total: number }
    >();

    categories.forEach((cat) => {
      map.set(cat.name.trim(), { pos: 0, neu: 0, neg: 0, total: 0 });
    });

    (analytics?.category_distribution ?? []).forEach((item) => {
      const name = item.category__name?.trim() || "Uncategorized";
      if (!map.has(name)) {
        map.set(name, { pos: 0, neu: 0, neg: 0, total: item.count });
      } else {
        const existing = map.get(name)!;
        existing.total = Math.max(existing.total, item.count);
      }
    });

    enrichedFeedbacks.forEach((fb) => {
      const entry = map.get(fb.resolvedCategory) ?? {
        pos: 0,
        neu: 0,
        neg: 0,
        total: 0,
      };
      entry.total = Math.max(entry.total, entry.pos + entry.neu + entry.neg);
      if (fb.resolvedSentiment === "Positive") entry.pos += 1;
      else if (fb.resolvedSentiment === "Negative") entry.neg += 1;
      else entry.neu += 1;
      entry.total = Math.max(entry.total, entry.pos + entry.neu + entry.neg);
      map.set(fb.resolvedCategory, entry);
    });

    const grandTotal = Array.from(map.values()).reduce((acc, v) => acc + v.total, 0);

    return Array.from(map.entries())
      .sort((a, b) => b[1].total - a[1].total || a[0].localeCompare(b[0]))
      .map(([catName, counts], idx) => {
        const sentimentSum = counts.pos + counts.neu + counts.neg;
        const pos = sentimentSum > 0 ? Math.round((counts.pos / sentimentSum) * 100) : 0;
        const neu = sentimentSum > 0 ? Math.round((counts.neu / sentimentSum) * 100) : 0;
        const neg = sentimentSum > 0 ? Math.max(0, 100 - pos - neu) : 0;

        return {
          category: catName,
          icon: "fa-solid fa-layer-group",
          iconClasses: categoryIconPalette[idx % categoryIconPalette.length],
          positive: pos,
          neutral: neu,
          negative: neg,
          volume: counts.total,
          share: grandTotal > 0 ? Math.round((counts.total / grandTotal) * 100) : 0,
        };
      });
  }, [categories, analytics, enrichedFeedbacks]);

  const activityRows = useMemo<AnalyticsActivityRow[]>(() => {
    return filteredFeedbacks.slice(0, 10).map((fb) => ({
      id: `FB-${fb.id}`,
      topic: fb.title || "Customer Feedback",
      category: fb.resolvedCategory,
      sentiment: fb.resolvedSentiment,
      confidence: fb.resolvedConfidence,
      date: formatDisplayDateTime(fb.created_at),
      source: fb.source || "website",
      summary: fb.text,
      keywords:
        fb.resolvedKeywords.length > 0
          ? fb.resolvedKeywords
          : topKeywords.slice(0, 3).map((k) => k.label),
      action:
        fb.status === "NEEDS_ATTENTION"
          ? "Marked as Needs Attention — follow up with the customer."
          : fb.status === "PENDING"
            ? "Pending review in Feedback Management."
            : "Feedback has been reviewed.",
    }));
  }, [filteredFeedbacks, topKeywords]);

  const liveInsights = useMemo<InsightItem[]>(() => {
    const topCategory = breakdownRows[0];
    const topKw = topKeywords[0];
    return [
      {
        tag: "Positive Sentiment",
        confidence: summary.confidence,
        title: "Customer Satisfaction",
        metric: `${summary.positivePercent}%`,
        metricLabel: "of analyzed feedback",
        description: `${summary.positive} feedback entries were classified as positive across ${summary.analyzed} analyzed items.`,
        action:
          summary.positivePercent >= 50
            ? "Maintain current service quality and highlight winning themes."
            : "Investigate neutral and negative categories to lift overall sentiment.",
        tone: "success",
        icon: "fa-regular fa-face-smile",
      },
      {
        tag: "Attention Queue",
        confidence: null,
        title: "Pending & Negative",
        metric: `${summary.negative + summary.pending}`,
        metricLabel: "items to monitor",
        description: `${summary.negative} negative feedback items and ${summary.pending} items awaiting analysis.`,
        action: "Prioritize negative and pending entries in Feedback Management.",
        tone: "danger",
        icon: "fa-solid fa-triangle-exclamation",
      },
      {
        tag: "Leading Topic",
        confidence: null,
        title: "Top Focus Area",
        metric: topKw ? topKw.label : topCategory ? topCategory.category : "—",
        metricLabel: topKw
          ? `${topKw.value} mentions`
          : topCategory
            ? `${topCategory.volume} items`
            : "Awaiting data",
        description: topCategory
          ? `Highest feedback volume is in "${topCategory.category}" (${topCategory.share}% of total).`
          : "Collect more feedback to uncover category trends.",
        action: "Review category breakdown and keyword trends below.",
        tone: "info",
        icon: "fa-solid fa-hashtag",
      },
    ];
  }, [summary, breakdownRows, topKeywords]);

  const handleRangeSelect = (value: AnalyticsDateRange) => {
    if (value === "custom") {
      setCustomOpen(true);
      return;
    }

    setRange(value);
    setCustomOpen(false);
    void loadAllAnalytics(value, customStart, customEnd);
  };

  const handleApplyCustomRange = () => {
    if (!customStart || !customEnd) {
      toast.error("Select both a start and end date.");
      return;
    }

    if (customStart > customEnd) {
      toast.error("The start date must be before the end date.");
      return;
    }

    setRange("custom");
    setCustomOpen(false);
    void loadAllAnalytics("custom", customStart, customEnd);
    toast.success("Custom date range applied.");
  };

  const handleExportReport = () => {
    downloadCsv(`textsense-analytics-${range}.csv`, [
      ["TEXTSENSE Analytics Overview"],
      ["Category", category === "all" ? "All Categories" : category],
      ["Generated At", new Date().toLocaleString("en-US")],
      [],
      ["Metric", "Value"],
      ["Total Feedback", summary.total],
      ["Analyzed Feedback", summary.analyzed],
      ["Positive Feedback", `${summary.positive} (${summary.positivePercent}%)`],
      ["Neutral Feedback", `${summary.neutral} (${summary.neutralPercent}%)`],
      ["Negative Feedback", `${summary.negative} (${summary.negativePercent}%)`],
      [],
      ["Top Keywords", "Mentions", "Share"],
      ...topKeywords.map((keyword) => [keyword.label, keyword.value, `${keyword.percent}%`]),
      [],
      ["Feedback ID", "Topic", "Category", "Sentiment", "Confidence", "Submitted"],
      ...activityRows.map((row) => [
        row.id,
        row.topic,
        row.category,
        row.sentiment,
        row.confidence > 0 ? `${row.confidence}%` : "—",
        row.date,
      ]),
    ]);

    toast.success("Analytics report exported.");
  };

  const combinedError = analyticsError || remoteError;

  return (
    <main className="min-h-screen min-w-0 flex-1 overflow-x-hidden bg-[#F7F8FC] px-4 py-6 sm:px-5 lg:px-8">
      <div className="mx-auto w-full max-w-[1500px]">
        <section className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#11162F] sm:text-3xl">
              Analytics Overview
            </h1>
            <p className="mt-1.5 max-w-lg text-sm text-slate-500">
              Explore live customer sentiment, category distribution, trends, and user activity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <div className="inline-flex min-h-[42px] flex-wrap items-center rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
                {dateOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleRangeSelect(option.value)}
                    className={`cursor-pointer rounded-lg px-3 py-2 text-[11px] font-semibold transition ${
                      range === option.value || (option.value === "custom" && customOpen)
                        ? "bg-[#493BD0] text-white shadow-sm"
                        : "text-slate-500 hover:text-[#493BD0]"
                    }`}>
                    {option.label}
                  </button>
                ))}
              </div>

              {customOpen && (
                <div className="ui-dropdown-enter absolute right-0 top-full z-30 mt-2 w-72 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl">
                  <p className="text-xs font-bold text-[#11162F]">Custom date range</p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Choose the period you want to analyze.
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">
                      Start
                      <input
                        type="date"
                        value={customStart}
                        onChange={(event) => setCustomStart(event.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-600 outline-none focus:border-[#493BD0]"
                      />
                    </label>

                    <label className="text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">
                      End
                      <input
                        type="date"
                        value={customEnd}
                        onChange={(event) => setCustomEnd(event.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-600 outline-none focus:border-[#493BD0]"
                      />
                    </label>
                  </div>

                  <div className="mt-3 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setCustomOpen(false)}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-500 transition hover:bg-slate-50">
                      Cancel
                    </button>

                    <button
                      type="button"
                      onClick={handleApplyCustomRange}
                      className="rounded-lg bg-[#493BD0] px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-[#372BB5]">
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>

            <label className="relative">
              <span className="sr-only">Category</span>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-[42px] appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-4 pr-9 text-xs font-semibold text-slate-600 outline-none transition focus:border-[#493BD0]">
                {categoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <i className="fa-solid fa-chevron-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400"></i>
            </label>

            <button
              type="button"
              onClick={() => void loadAllAnalytics(range, customStart, customEnd)}
              disabled={isLoading || isRefreshingExtras}
              className="inline-flex h-[42px] cursor-pointer items-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 shadow-xs transition hover:border-[#493BD0] hover:text-[#493BD0] disabled:cursor-not-allowed disabled:opacity-60">
              <i
                className={`fa-solid fa-rotate mr-2 ${
                  isLoading || isRefreshingExtras ? "fa-spin" : ""
                }`}></i>
              Refresh
            </button>

            <button
              type="button"
              onClick={handleExportReport}
              className="inline-flex h-[42px] cursor-pointer items-center rounded-xl bg-[#493BD0] px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-[#372BB5] active:translate-y-px">
              <i className="fa-solid fa-download mr-2"></i>
              Export Report
            </button>
          </div>
        </section>

        {combinedError && (
          <div
            role="alert"
            className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <p>
              <i className="fa-solid fa-circle-exclamation mr-2"></i>
              {combinedError}
            </p>
            <button
              type="button"
              onClick={() => void loadAllAnalytics(range, customStart, customEnd)}
              className="cursor-pointer rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700">
              Retry
            </button>
          </div>
        )}

        <div className="space-y-5">
          <AnalyticsSummaryCards summary={summary} />

          <SentimentAnalysisSection
            summary={summary}
            trendData={trendData}
            period={trendPeriod}
            onPeriodChange={setTrendPeriod}
          />

          <FeedbackVolumeAnalytics
            period={volumePeriod}
            onPeriodChange={setVolumePeriod}
            data={volumeData}
            total={summary.total}
            trend={summary.totalTrend}
          />

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <TopKeywordsCard keywords={topKeywords} />
            <EmergingTopicsCard userActivity={userActivity} />
          </div>

          <InsightsThatMatter insights={liveInsights} />

          <SentimentBreakdownTable rows={breakdownRows} />

          <RecentAnalyticsActivity
            rows={activityRows}
            totalCount={filteredFeedbacks.length}
            onView={setSelectedActivity}
          />
        </div>
      </div>

      {selectedActivity && (
        <AnalyticsDetailModal
          row={selectedActivity}
          onClose={() => setSelectedActivity(null)}
        />
      )}
    </main>
  );
}
