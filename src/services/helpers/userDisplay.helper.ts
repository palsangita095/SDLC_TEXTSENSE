import type { FeedbackSentiment, FeedbackStatus } from "@/type/type/admin.type";

const dateOnlyFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const timeOnlyFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});

const dateTimeFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

export function formatDisplayDate(value?: string | null): string {
  if (!value) return "—";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "—" : dateOnlyFormatter.format(parsed);
}

export function formatDisplayTime(value?: string | null): string {
  if (!value) return "—";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "—" : timeOnlyFormatter.format(parsed);
}

export function formatDisplayDateTime(value?: string | null): string {
  if (!value) return "—";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "—" : dateTimeFormatter.format(parsed);
}

export function normalizeSentiment(value: unknown): FeedbackSentiment {
  if (typeof value !== "string") return "Unknown";
  const cleaned = value.trim().toLowerCase();
  if (cleaned === "positive") return "Positive";
  if (cleaned === "neutral") return "Neutral";
  if (cleaned === "negative") return "Negative";
  return "Unknown";
}

const POSITIVE_TERMS = [
  "good",
  "great",
  "excellent",
  "awesome",
  "amazing",
  "love",
  "loved",
  "best",
  "happy",
  "helpful",
  "fast",
  "smooth",
  "nice",
  "wonderful",
  "fantastic",
  "satisfied",
  "perfect",
  "clean",
  "easy",
  "super",
  "impressive",
  "thank",
  "thanks",
  "resolved",
  "appreciate",
  "works well",
  "working well",
  "no issue",
  "no issues",
  "no problem",
];

const NEGATIVE_TERMS = [
  "bad",
  "poor",
  "worst",
  "terrible",
  "horrible",
  "awful",
  "hate",
  "hated",
  "slow",
  "broken",
  "not working",
  "doesn't work",
  "does not work",
  "not good",
  "not happy",
  "not helpful",
  "issue",
  "issues",
  "bug",
  "bugs",
  "error",
  "errors",
  "fail",
  "failed",
  "failing",
  "crash",
  "crashed",
  "useless",
  "disappointed",
  "frustrating",
  "problem",
  "problems",
  "lag",
  "laggy",
  "confusing",
  "difficult",
  "unhelpful",
  "rude",
  "delay",
  "delayed",
  "missing",
  "unable",
  "cannot",
  "can't",
  "stuck",
  "freeze",
];

export function analyzeFeedbackSentiment(
  text: string,
): "Positive" | "Neutral" | "Negative" {
  const normalized = ` ${text.toLowerCase().replace(/[^a-z0-9'\s]/g, " ")} `;
  let score = 0;

  for (const term of POSITIVE_TERMS) {
    if (normalized.includes(` ${term} `)) {
      score += 1;
    }
  }

  for (const term of NEGATIVE_TERMS) {
    if (normalized.includes(` ${term} `)) {
      score -= term.includes(" ") ? 2 : 1;
    }
  }

  if (score > 0) return "Positive";
  if (score < 0) return "Negative";
  return "Neutral";
}

export function normalizeConfidenceNumber(value: unknown): number | null {
  if (typeof value === "number" && !Number.isNaN(value) && Number.isFinite(value)) {
    const pct = value <= 1 && value > 0 ? value * 100 : value;
    return Math.max(0, Math.min(100, Math.round(pct)));
  }
  if (typeof value === "string" && value.trim()) {
    const numeric = Number.parseFloat(value.replace("%", "").trim());
    if (!Number.isNaN(numeric) && Number.isFinite(numeric)) {
      const pct = numeric <= 1 && numeric > 0 ? numeric * 100 : numeric;
      return Math.max(0, Math.min(100, Math.round(pct)));
    }
  }
  return null;
}

export function formatConfidenceDisplay(value: unknown): string {
  const num = normalizeConfidenceNumber(value);
  return num === null ? "—" : `${num}%`;
}

export function extractFeedbackSentimentAndConfidence(raw: unknown): {
  sentiment: FeedbackSentiment;
  confidence: string;
  confidenceValue: number | null;
  keywords: string[];
} {
  if (!raw || typeof raw !== "object") {
    return { sentiment: "Unknown", confidence: "—", confidenceValue: null, keywords: [] };
  }

  const record = raw as Record<string, unknown>;
  const nestedAnalysis =
    (record.analysis as Record<string, unknown> | undefined) ??
    (record.text_analysis as Record<string, unknown> | undefined) ??
    (record.result as Record<string, unknown> | undefined) ??
    (record.data as Record<string, unknown> | undefined);

  const rawSentiment =
    record.sentiment ??
    record.predicted_sentiment ??
    record.sentiment_label ??
    nestedAnalysis?.sentiment ??
    nestedAnalysis?.predicted_sentiment ??
    nestedAnalysis?.label;

  const rawConfidence =
    record.confidence ??
    record.confidence_score ??
    record.score ??
    nestedAnalysis?.confidence ??
    nestedAnalysis?.confidence_score ??
    nestedAnalysis?.score;

  const rawKeywords =
    record.keywords ?? nestedAnalysis?.keywords ?? record.extracted_keywords;

  const keywords = Array.isArray(rawKeywords)
    ? rawKeywords
        .map((item) =>
          typeof item === "string"
            ? item
            : item && typeof item === "object" && "term" in item
              ? String((item as { term?: unknown }).term ?? "")
              : "",
        )
        .filter(Boolean)
    : [];

  const confidenceValue = normalizeConfidenceNumber(rawConfidence);

  return {
    sentiment: normalizeSentiment(rawSentiment),
    confidence: confidenceValue === null ? "—" : `${confidenceValue}%`,
    confidenceValue,
    keywords,
  };
}

export function normalizeFeedbackStatus(status: unknown): FeedbackStatus {
  if (typeof status !== "string") return "PENDING";
  const upper = status.trim().toUpperCase();
  if (upper === "REVIEWED" || upper === "NEEDS_ATTENTION" || upper === "PENDING") {
    return upper;
  }
  return "PENDING";
}
