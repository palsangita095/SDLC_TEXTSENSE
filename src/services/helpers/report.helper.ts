import {
  fallbackAnalytics,
  reportTypeLabels,
  sampleVolumeSeries,
} from "@/data/admin/reports";
import type {
  AdminAnalytics,
  FeedbackRecord,
  FeedbackStatus,
} from "@/type/type/admin.type";
import type {
  ReportDraft,
  ReportFormat,
  ReportMetric,
  ReportRecord,
  ReportSnapshot,
  ScheduledReport,
  VolumeRange,
} from "@/type/type/report.type";

const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const shortDateWithoutYearFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

const dateTimeFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

const monthFormatter = new Intl.DateTimeFormat("en-US", { month: "short" });

export const numberFormatter = new Intl.NumberFormat("en-US");

function safeDate(value: string | Date): Date | null {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatReportDate(value: string | Date): string {
  const date = safeDate(value);
  return date ? shortDateFormatter.format(date) : "—";
}

export function formatReportDateShort(value: string | Date): string {
  const date = safeDate(value);
  return date ? shortDateWithoutYearFormatter.format(date) : "—";
}

export function formatReportDateTime(value: string | Date): string {
  const date = safeDate(value);
  return date ? dateTimeFormatter.format(date) : "—";
}

export function formatDateRange(start: string, end: string): string {
  const startLabel = formatReportDateShort(start);
  const endLabel = formatReportDateShort(end);

  if (startLabel === "—" && endLabel === "—") return "All time";
  if (startLabel === "—") return endLabel;
  if (endLabel === "—") return startLabel;

  return `${startLabel} – ${endLabel}`;
}

export function formatRelativeTime(value: string | Date, nowMs: number): string {
  const date = safeDate(value);
  if (!date || nowMs <= 0) return "—";

  const difference = nowMs - date.getTime();
  const minutes = Math.round(difference / 60000);

  if (Math.abs(minutes) < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d ago`;

  return formatReportDate(date);
}

export function formatNextRun(value: string | Date, nowMs: number): string {
  const date = safeDate(value);
  if (!date || nowMs <= 0) return "Not scheduled";

  const difference = date.getTime() - nowMs;
  const days = Math.ceil(difference / 86400000);

  if (days < 0) return `${formatReportDateTime(date)} (overdue)`;
  if (days === 0) return `Today, ${date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;
  if (days === 1) return `Tomorrow, ${date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;

  return formatReportDateTime(date);
}

export function toDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(value: number): string {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + value);
  return toDateInputValue(date);
}

export function addMonths(value: number): string {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setMonth(date.getMonth() + value);
  return toDateInputValue(date);
}

export function resolveReportName(draft: ReportDraft): string {
  const explicitName = draft.name.trim();
  if (explicitName) return explicitName;

  return `${reportTypeLabels[draft.type]} · ${formatDateRange(
    draft.rangeStart,
    draft.rangeEnd,
  )}`;
}

export function createReportId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `report-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function createScheduleId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `schedule-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function getReportFileName(report: ReportRecord): string {
  const base = slugify(report.name) || "textsense-report";
  const range = [report.rangeStart, report.rangeEnd]
    .map((value) => value.replaceAll("-", ""))
    .filter(Boolean)
    .join("-");

  return `${base}${range ? `-${range}` : ""}.${getReportExtension(report.format)}`;
}

export function getReportExtension(format: ReportFormat): string {
  return format === "excel" ? "xlsx" : format;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "—";
  if (bytes < 1024) return `${bytes} B`;

  const units = ["KB", "MB", "GB"];
  let size = bytes / 1024;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex += 1;
  }

  return `${size.toFixed(size >= 10 ? 1 : 2)} ${units[unitIndex]}`;
}

export function getStatusCounts(
  analytics: AdminAnalytics | null,
): Record<FeedbackStatus, number> {
  const counts: Record<FeedbackStatus, number> = {
    PENDING: 0,
    REVIEWED: 0,
    NEEDS_ATTENTION: 0,
  };

  (analytics?.status_distribution ?? []).forEach((item) => {
    counts[item.status] = item.count;
  });

  return counts;
}

export function getReportSnapshot(analytics: AdminAnalytics | null): ReportSnapshot {
  const source = analytics ?? fallbackAnalytics;

  return {
    analytics: source,
    feedbackStatusCounts: getStatusCounts(source),
    isLive: analytics !== null,
  };
}

export function getSentimentTotals(analytics: AdminAnalytics) {
  const totals = { positive: 0, neutral: 0, negative: 0 };

  analytics.sentiment_distribution.forEach((item) => {
    const key = item.sentiment.toLowerCase();

    if (key === "positive") totals.positive = item.count;
    else if (key === "neutral") totals.neutral = item.count;
    else if (key === "negative") totals.negative = item.count;
  });

  const total = totals.positive + totals.neutral + totals.negative;

  return {
    ...totals,
    total,
    positivePercent: total === 0 ? 0 : Math.round((totals.positive / total) * 100),
    neutralPercent: total === 0 ? 0 : Math.round((totals.neutral / total) * 100),
    negativePercent: total === 0 ? 0 : Math.round((totals.negative / total) * 100),
  };
}

export function getPerformanceMetrics(snapshot: ReportSnapshot): ReportMetric[] {
  const { analytics } = snapshot;
  const sentiment = getSentimentTotals(analytics);
  const coverage =
    analytics.total_feedback === 0
      ? 0
      : Math.round((analytics.total_analyzed / analytics.total_feedback) * 100);
  const pending = snapshot.feedbackStatusCounts.PENDING;
  const pendingPercent =
    analytics.total_feedback === 0
      ? 0
      : Math.round((pending / analytics.total_feedback) * 100);

  return [
    {
      label: "Feedback Volume",
      value: numberFormatter.format(analytics.total_feedback),
      helper: `${numberFormatter.format(analytics.total_analyzed)} analyzed`,
      progress: coverage,
      icon: "fa-regular fa-comment-dots",
      iconClasses: "bg-blue-50 text-blue-600",
      barClasses: "bg-blue-600",
    },
    {
      label: "Positive Sentiment",
      value: `${sentiment.positivePercent}%`,
      helper: `${numberFormatter.format(sentiment.positive)} positive mentions`,
      progress: sentiment.positivePercent,
      icon: "fa-regular fa-face-smile",
      iconClasses: "bg-emerald-50 text-emerald-600",
      barClasses: "bg-emerald-500",
    },
    {
      label: "Analysis Coverage",
      value: `${coverage}%`,
      helper: `${numberFormatter.format(analytics.pending_analysis)} pending analysis`,
      progress: coverage,
      icon: "fa-solid fa-wand-magic-sparkles",
      iconClasses: "bg-violet-50 text-violet-600",
      barClasses: "bg-violet-600",
    },
    {
      label: "Pending Review",
      value: numberFormatter.format(pending),
      helper: `${pendingPercent}% of all feedback`,
      progress: pendingPercent,
      icon: "fa-solid fa-clock",
      iconClasses: "bg-amber-50 text-amber-600",
      barClasses: "bg-amber-500",
    },
  ];
}

function parseFeedbackDate(value: string): Date | null {
  return safeDate(value);
}

function buildBucketLabels(range: VolumeRange, start: Date, count: number): string[] {
  if (range === "365") {
    return Array.from({ length: count }, (_, index) => {
      const date = new Date(start);
      date.setMonth(start.getMonth() + index);
      return monthFormatter.format(date);
    });
  }

  if (range === "90") {
    return Array.from({ length: count }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index * 15);
      return shortDateWithoutYearFormatter.format(date);
    });
  }

  return Array.from({ length: count }, (_, index) => `Week ${index + 1}`);
}

export function buildVolumeSeries(
  feedbacks: FeedbackRecord[],
  range: VolumeRange,
  nowMs: number,
): {
  label: string;
  points: { label: string; value: number }[];
  total: number;
  change: string;
  isSample: boolean;
} {
  if (feedbacks.length < 6 || nowMs <= 0) {
    return sampleVolumeSeries[range];
  }

  const days = Number(range);
  const bucketCount = range === "365" ? 12 : 6;
  const end = new Date(nowMs);
  end.setHours(23, 59, 59, 999);
  const start = new Date(end);
  start.setDate(start.getDate() - days);
  start.setHours(0, 0, 0, 0);

  const bucketSize = (end.getTime() - start.getTime()) / bucketCount;
  const values = Array.from({ length: bucketCount }, () => 0);
  let parsedCount = 0;

  feedbacks.forEach((feedback) => {
    const date = parseFeedbackDate(feedback.created_at);
    if (!date || date < start || date > end) return;

    const bucket = Math.min(
      bucketCount - 1,
      Math.floor((date.getTime() - start.getTime()) / bucketSize),
    );

    values[bucket] += 1;
    parsedCount += 1;
  });

  if (parsedCount < 6) {
    return sampleVolumeSeries[range];
  }

  const total = values.reduce((sum, value) => sum + value, 0);
  const midpoint = Math.floor(values.length / 2);
  const firstHalf = values.slice(0, midpoint).reduce((sum, value) => sum + value, 0);
  const secondHalf = values.slice(midpoint).reduce((sum, value) => sum + value, 0);
  const change =
    firstHalf === 0
      ? "New activity"
      : `${secondHalf >= firstHalf ? "+" : ""}${Math.round(
          ((secondHalf - firstHalf) / firstHalf) * 100,
        )}%`;

  return {
    label: sampleVolumeSeries[range].label,
    points: buildBucketLabels(range, start, bucketCount).map((label, index) => ({
      label,
      value: values[index],
    })),
    total,
    change,
    isSample: false,
  };
}

export function getScheduleSummary(schedule: ScheduledReport): string {
  const recipients = schedule.recipients
    .split(",")
    .map((recipient) => recipient.trim())
    .filter(Boolean);

  if (recipients.length === 0) return "No recipients";
  if (recipients.length === 1) return recipients[0];
  return `${recipients[0]} +${recipients.length - 1}`;
}

export function isValidEmailList(value: string): boolean {
  const recipients = value
    .split(",")
    .map((recipient) => recipient.trim())
    .filter(Boolean);

  if (recipients.length === 0) return false;

  return recipients.every((recipient) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient),
  );
}

export function normalizeEmailList(value: string): string {
  return value
    .split(",")
    .map((recipient) => recipient.trim().toLowerCase())
    .filter(Boolean)
    .join(", ");
}

export function getNextRunFromFrequency(
  value: string,
  frequency: "daily" | "weekly" | "monthly",
): string {
  const date = safeDate(value) ?? new Date();
  date.setHours(9, 0, 0, 0);

  if (frequency === "daily" && date <= new Date()) {
    date.setDate(date.getDate() + 1);
  } else if (frequency === "weekly" && date <= new Date()) {
    date.setDate(date.getDate() + 7);
  } else if (frequency === "monthly" && date <= new Date()) {
    date.setMonth(date.getMonth() + 1);
  }

  return date.toISOString();
}
