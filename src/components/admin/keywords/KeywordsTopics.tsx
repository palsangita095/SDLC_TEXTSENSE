"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import API from "@/api/axios/axiosInstance";
import { endpoints } from "@/api/endpoints/endPoints";
import {
  getKeywordRangeLabel,
  getKeywordRangeTitle,
  getSentimentFilterLabel,
  type KeywordBarRow,
  type KeywordChartMode,
  type KeywordRange,
  type KeywordSentimentRow,
  type KeywordSummaryCard,
  type SentimentFilter,
  type TopicRange,
  type TopicSort,
} from "@/data/admin/keywords";
import { getErrorMessage } from "@/services/helpers/global.helper";
import { downloadCsv } from "@/lib/exportCsv";
import KeywordFilters from "./KeywordFilters";
import KeywordSummaryCards from "./KeywordSummaryCards";
import KeywordSentimentSection from "./KeywordSentimentSection";

function downloadJson(filename: string, payload: unknown): void {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export default function KeywordsTopics() {
  const [search, setSearch] = useState<string>("");
  const [range, setRange] = useState<TopicRange>("30");
  const [sentiment, setSentiment] = useState<SentimentFilter>("all");
  const [category, setCategory] = useState<string>("All Categories");
  const [sortBy, setSortBy] = useState<TopicSort>("Most Mentioned");

  const [keywordSearch, setKeywordSearch] = useState<string>("");
  const [keywordRange, setKeywordRange] = useState<KeywordRange>("30");
  const [keywordSentiment, setKeywordSentiment] = useState<SentimentFilter>("all");
  const [chartMode, setChartMode] = useState<KeywordChartMode>("frequency");

  const [liveKeywordBarRows, setLiveKeywordBarRows] = useState<KeywordBarRow[]>([]);
  const [liveSentimentRows, setLiveSentimentRows] = useState<KeywordSentimentRow[]>([]);
  const [liveSummaryCards, setLiveSummaryCards] = useState<KeywordSummaryCard[]>([]);
  const [liveTopics, setLiveTopics] = useState<
    {
      name: string;
      category: string;
      sentiment: "Positive" | "Neutral" | "Negative";
      mentions: number;
      change: number;
      changeLabel: string;
      relatedFeedback: number;
      recency: number;
    }[]
  >([]);
  const [isLoadingKeywords, setIsLoadingKeywords] = useState<boolean>(true);
  const [keywordsError, setKeywordsError] = useState<string | null>(null);

  const loadKeywordAnalytics = useCallback(async () => {
    setIsLoadingKeywords(true);
    setKeywordsError(null);
    try {
      const res = await API.get(endpoints.admin.analyticsKeywords);
      const raw = res.data;
      const kwPayload = raw?.keywords ?? raw;
      const topList = Array.isArray(kwPayload?.top_keywords)
        ? kwPayload.top_keywords
        : Array.isArray(kwPayload)
          ? kwPayload
          : [];
      const trendingList = Array.isArray(kwPayload?.trending_topics)
        ? kwPayload.trending_topics
        : topList;
      const emergingList = Array.isArray(kwPayload?.emerging_issues)
        ? kwPayload.emerging_issues
        : [];
      const totalKeywords = Number(kwPayload?.total_keywords ?? topList.length ?? 0);

      const maxFreq = topList.reduce(
        (m: number, item: Record<string, unknown>) =>
          Math.max(m, Number(item.frequency ?? item.count ?? item.mentions ?? 0)),
        0,
      );

      const getDominantSentiment = (item: Record<string, unknown>): "Positive" | "Neutral" | "Negative" => {
        const pct = item.sentiment_percentages as Record<string, number> | undefined;
        if (pct && typeof pct === "object") {
          const pos = Number(pct.positive ?? 0);
          const neu = Number(pct.neutral ?? 0);
          const neg = Number(pct.negative ?? 0);
          if (neg >= pos && neg >= neu && neg > 0) return "Negative";
          if (pos >= neu && pos >= neg && pos > 0) return "Positive";
          return "Neutral";
        }
        const rawSent = String(item.dominant_sentiment ?? item.sentiment ?? "Neutral").toLowerCase();
        if (rawSent === "negative") return "Negative";
        if (rawSent === "positive") return "Positive";
        return "Neutral";
      };

      const mappedBars: KeywordBarRow[] = topList.map((item: Record<string, unknown>, idx: number) => {
        const mentions = Number(item.frequency ?? item.count ?? item.mentions ?? 0);
        return {
          keyword: String(item.term ?? item.keyword ?? item.name ?? `Keyword ${idx + 1}`),
          mentions,
          growth: Math.round(Number(item.relevance ?? 0) * 100),
          dominant: getDominantSentiment(item),
          barWidth: maxFreq > 0 ? Math.max(8, Math.round((mentions / maxFreq) * 100)) : 0,
        };
      });

      const mappedSentiment: KeywordSentimentRow[] = topList.map((item: Record<string, unknown>, idx: number) => {
        const pct = (item.sentiment_percentages ?? {}) as Record<string, number>;
        const pos = Math.round(Number(pct.positive ?? 0));
        const neu = Math.round(Number(pct.neutral ?? 0));
        const neg = Math.round(Number(pct.negative ?? 0));
        return {
          keyword: String(item.term ?? item.keyword ?? item.name ?? `Keyword ${idx + 1}`),
          mentions: Number(item.frequency ?? item.count ?? item.mentions ?? 0),
          positive: pos,
          neutral: neu,
          negative: neg,
          dominant: getDominantSentiment(item),
        };
      });

      const mappedTopics = trendingList.map((item: Record<string, unknown>, idx: number) => {
        const mentions = Number(item.frequency ?? item.count ?? 0);
        const rel = Math.round(Number(item.relevance ?? 0) * 100);
        return {
          name: String(item.term ?? item.keyword ?? `Topic ${idx + 1}`),
          category: "Feedback Keyword",
          sentiment: getDominantSentiment(item),
          mentions,
          change: rel,
          changeLabel: `${rel}% relevance`,
          relatedFeedback: Number(item.feedback_count ?? mentions),
          recency: idx,
        };
      });

      const topKw = topList[0] as Record<string, unknown> | undefined;
      const topNegative = emergingList[0] as Record<string, unknown> | undefined;
      const cards: KeywordSummaryCard[] = [
        {
          id: "total-keywords",
          icon: "fa-solid fa-hashtag",
          iconClasses: "bg-indigo-50 text-indigo-600",
          badge: `${topList.length} top`,
          badgeClasses: "bg-indigo-50 text-indigo-600",
          value: String(totalKeywords),
          valueClasses: "text-3xl",
          label: "Tracked Keywords",
          caption: "Extracted from feedback",
        },
        {
          id: "most-mentioned",
          icon: "fa-solid fa-fire",
          iconClasses: "bg-amber-50 text-amber-600",
          badge: topKw ? `${Number(topKw.frequency ?? 0)} mentions` : "—",
          badgeClasses: "bg-amber-50 text-amber-600",
          value: topKw ? String(topKw.term ?? "—") : "—",
          valueClasses: "text-2xl truncate",
          label: "Top Keyword",
          caption: "Highest mention frequency",
        },
        {
          id: "trending-topics",
          icon: "fa-solid fa-arrow-trend-up",
          iconClasses: "bg-emerald-50 text-emerald-600",
          badge: "Active",
          badgeClasses: "bg-emerald-50 text-emerald-600",
          value: String(trendingList.length),
          valueClasses: "text-3xl",
          label: "Trending Topics",
          caption: "Recurring feedback themes",
        },
        {
          id: "emerging-issues",
          icon: "fa-solid fa-triangle-exclamation",
          iconClasses: "bg-rose-50 text-rose-600",
          badge: emergingList.length > 0 ? "Needs review" : "Clear",
          badgeClasses: emergingList.length > 0 ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600",
          value: String(emergingList.length),
          valueClasses: "text-3xl",
          label: "Emerging Issues",
          caption: topNegative ? `Top: ${String(topNegative.term ?? "")}` : "No >50% negative topics",
        },
      ];

      setLiveKeywordBarRows(mappedBars);
      setLiveSentimentRows(mappedSentiment);
      setLiveTopics(mappedTopics);
      setLiveSummaryCards(cards);
    } catch (err) {
      setKeywordsError(getErrorMessage(err));
    } finally {
      setIsLoadingKeywords(false);
    }
  }, []);

  useEffect(() => {
    void loadKeywordAnalytics();
  }, [loadKeywordAnalytics]);

  const keywordRangeLabel = getKeywordRangeLabel(keywordRange);

  const filteredTopics = useMemo(() => {
    const query = search.trim().toLowerCase();

    return liveTopics.filter((topic) => {
      const searchMatch =
        !query ||
        topic.name.toLowerCase().includes(query) ||
        topic.category.toLowerCase().includes(query);
      const sentimentMatch =
        sentiment === "all" || topic.sentiment.toLowerCase() === sentiment;
      const categoryMatch = category === "All Categories" || topic.category === category;

      return searchMatch && sentimentMatch && categoryMatch;
    });
  }, [liveTopics, search, sentiment, category]);

  const sortedTopics = useMemo(() => {
    const topics = [...filteredTopics];

    switch (sortBy) {
      case "Least Mentioned":
        return topics.sort((a, b) => a.mentions - b.mentions);
      case "Most Recent":
        return topics.sort((a, b) => a.recency - b.recency);
      case "Trending":
        return topics.sort((a, b) => b.change - a.change);
      default:
        return topics.sort((a, b) => b.mentions - a.mentions);
    }
  }, [filteredTopics, sortBy]);

  const keywordQuery = keywordSearch.trim().toLowerCase();

  const filteredBarRows = useMemo(
    () =>
      liveKeywordBarRows.filter((row) => {
        const searchMatch = !keywordQuery || row.keyword.toLowerCase().includes(keywordQuery);
        const sentimentMatch =
          keywordSentiment === "all" ||
          row.dominant.toLowerCase() === keywordSentiment;

        return searchMatch && sentimentMatch;
      }),
    [liveKeywordBarRows, keywordQuery, keywordSentiment],
  );

  const filteredSentimentRows = useMemo(
    () =>
      liveSentimentRows.filter((row) => {
        const searchMatch = !keywordQuery || row.keyword.toLowerCase().includes(keywordQuery);
        const sentimentMatch =
          keywordSentiment === "all" ||
          row.dominant.toLowerCase() === keywordSentiment;

        return searchMatch && sentimentMatch;
      }),
    [liveSentimentRows, keywordQuery, keywordSentiment],
  );

  const handleExport = (format: "csv" | "json") => {
    const generatedAt = new Date().toLocaleString("en-US");
    const rangeTitle = getKeywordRangeTitle(range);
    const keywordRangeTitle = getKeywordRangeTitle(keywordRange);

    const payload = {
      generatedAt,
      filters: {
        search: search || "None",
        range: rangeTitle,
        sentiment: getSentimentFilterLabel(sentiment),
        category,
        sortBy,
        keywordRange: keywordRangeTitle,
        keywordSearch: keywordSearch || "None",
        keywordSentiment: getSentimentFilterLabel(keywordSentiment),
      },
      trendingTopics: sortedTopics.map((topic) => ({
        topic: topic.name,
        category: topic.category,
        sentiment: topic.sentiment,
        mentions: topic.mentions,
        change: topic.changeLabel,
        relatedFeedback: topic.relatedFeedback,
      })),
      mostMentionedKeywords: filteredBarRows.map((row) => ({
        keyword: row.keyword,
        mentions: row.mentions,
        growth: `${row.growth}%`,
        dominantSentiment: row.dominant,
      })),
      keywordSentiment: filteredSentimentRows.map((row) => ({
        keyword: row.keyword,
        mentions: row.mentions,
        positive: `${row.positive}%`,
        neutral: `${row.neutral}%`,
        negative: `${row.negative}%`,
        dominantSentiment: row.dominant,
      })),
      summaryCards: liveSummaryCards.map((card) => ({
        label: card.label,
        value: card.valueLines ? card.valueLines.join(" ") : card.value,
        caption: card.caption,
      })),
    };

    if (format === "csv") {
      downloadCsv(`textsense-keywords-topics-${range}-days.csv`, [
        ["Keywords & Topics Report"],
        ["Trending Date Range", rangeTitle],
        ["Keyword Detail Date Range", keywordRangeTitle],
        ["Search", search || "None"],
        ["Sentiment Filter", getSentimentFilterLabel(sentiment)],
        ["Category", category],
        ["Sort By", sortBy],
        ["Keyword Search", keywordSearch || "None"],
        ["Keyword Sentiment Filter", getSentimentFilterLabel(keywordSentiment)],
        ["Generated At", generatedAt],
        [],
        ["Trending Topics"],
        ["Topic", "Category", "Sentiment", "Mentions", "Change", "Related Feedback"],
        ...sortedTopics.map((topic) => [
          topic.name,
          topic.category,
          topic.sentiment,
          topic.mentions,
          topic.changeLabel,
          topic.relatedFeedback,
        ]),
        [],
        ["Most Mentioned Keywords"],
        ["Keyword", "Mentions", "Growth", "Dominant Sentiment"],
        ...filteredBarRows.map((row) => [
          row.keyword,
          row.mentions,
          `${row.growth}%`,
          row.dominant,
        ]),
        [],
        ["Keyword Sentiment"],
        ["Keyword", "Mentions", "Positive %", "Neutral %", "Negative %", "Dominant"],
        ...filteredSentimentRows.map((row) => [
          row.keyword,
          row.mentions,
          row.positive,
          row.neutral,
          row.negative,
          row.dominant,
        ]),
      ]);
    } else {
      downloadJson(`textsense-keywords-topics-${range}-days.json`, payload);
    }

    toast.success(`Keywords report exported as ${format.toUpperCase()}.`);
  };

  return (
    <main className="min-w-0 bg-[#F7F8FC]">
      <section className="px-3 pb-8 pt-2 sm:px-7 sm:pt-3 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold leading-tight text-[#111827] sm:text-3xl">
            Keywords &amp; Topics
          </h1>
          <p className="mt-1 text-sm leading-6 text-slate-500 sm:text-base">
            Discover recurring themes and understand what customers are talking about.
          </p>
        </div>

        {keywordsError && (
          <div
            role="alert"
            className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <p>
              <i className="fa-solid fa-circle-exclamation mr-2"></i>
              {keywordsError}
            </p>
            <button
              type="button"
              onClick={() => void loadKeywordAnalytics()}
              className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700">
              Retry
            </button>
          </div>
        )}

        <KeywordSummaryCards cards={liveSummaryCards} isLoading={isLoadingKeywords} />

        <p className="mb-5 -mt-1 text-xs text-slate-400">
          {isLoadingKeywords ? "Loading keyword analytics..." : "Live keyword analytics from backend"}
        </p>

        <KeywordFilters
          search={search}
          onSearchChange={setSearch}
          range={range}
          onRangeChange={setRange}
          sentiment={sentiment}
          onSentimentChange={setSentiment}
          category={category}
          onCategoryChange={setCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onExport={handleExport}
        />
      </section>

      <KeywordSentimentSection
        search={keywordSearch}
        onSearchChange={setKeywordSearch}
        range={keywordRange}
        onRangeChange={setKeywordRange}
        sentiment={keywordSentiment}
        onSentimentChange={setKeywordSentiment}
        chartMode={chartMode}
        onChartModeChange={setChartMode}
        barRows={filteredBarRows}
        sentimentRows={filteredSentimentRows}
        rangeLabel={keywordRangeLabel}
      />
    </main>
  );
}
