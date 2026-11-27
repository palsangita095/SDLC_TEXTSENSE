import {
  extractFeedbackSentimentAndConfidence,
  formatDisplayDate,
  formatDisplayDateTime,
  formatDisplayTime,
  normalizeFeedbackStatus,
} from "@/services/helpers/userDisplay.helper";
import type {
  CachedFeedbackAnalysis,
  CategoryRecord,
  FeedbackRecord,
  FeedbackSentiment,
  FeedbackStatus,
} from "@/type/type/admin.type";
import type { User } from "@/type/type/auth.type";

export interface FeedbackItem {
  id: number;
  userId: number;
  customer: string;
  customerEmail: string;
  title: string;
  message: string;
  categoryId: number | null;
  categoryName: string;
  source: string;
  sentiment: FeedbackSentiment;
  confidence: string;
  confidenceValue: number | null;
  keywords: string[];
  date: string;
  time: string;
  dateTime: string;
  status: FeedbackStatus;
  createdAt: string;
}

export const sentimentBadgeClasses: Record<FeedbackSentiment, string> = {
  Positive: "bg-green-100 text-green-700",
  Neutral: "bg-yellow-100 text-yellow-700",
  Negative: "bg-red-100 text-red-700",
  Unknown: "bg-slate-100 text-slate-600",
};

export const statusBadgeClasses: Record<FeedbackStatus, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  REVIEWED: "bg-green-100 text-green-700",
  NEEDS_ATTENTION: "bg-red-100 text-red-700",
};

export function getStatusBadgeClasses(status: string): string {
  return (
    statusBadgeClasses[status as FeedbackStatus] ?? "bg-slate-100 text-slate-600"
  );
}

export const FEEDBACK_PAGE_SIZE = 8;

export function mapFeedbackRecord(
  record: FeedbackRecord,
  categories: Map<number, CategoryRecord>,
  currentUser?: User | null,
  cachedAnalysis?: CachedFeedbackAnalysis,
): FeedbackItem {
  const rawUser = record.user;
  const userObj =
    rawUser && typeof rawUser === "object" ? rawUser : null;
  const userId =
    typeof rawUser === "number"
      ? rawUser
      : Number(userObj?.id ?? 0);

  const isCurrentUser =
    currentUser !== null &&
    currentUser !== undefined &&
    userId > 0 &&
    String(userId) === String(currentUser.id);

  const inlineName =
    record.user_name?.trim() ||
    record.username?.trim() ||
    userObj?.name?.trim() ||
    userObj?.username?.trim();

  const customer =
    inlineName ||
    (isCurrentUser && (currentUser.name || currentUser.username)) ||
    (userId > 0 ? `User #${userId}` : "Customer");

  const customerEmail =
    record.user_email?.trim() ||
    userObj?.email?.trim() ||
    (isCurrentUser ? currentUser?.email ?? "" : "");

  const rawCategory = record.category;
  const categoryObj =
    rawCategory && typeof rawCategory === "object" ? rawCategory : null;
  const categoryId =
    typeof rawCategory === "number"
      ? rawCategory
      : typeof categoryObj?.id === "number"
        ? categoryObj.id
        : null;

  const categoryName =
    record.category_name?.trim() ||
    categoryObj?.name?.trim() ||
    (categoryId !== null ? categories.get(categoryId)?.name : undefined) ||
    (categoryId !== null ? `Category #${categoryId}` : "Uncategorized");

  const extracted = extractFeedbackSentimentAndConfidence(record);
  const sentiment =
    extracted.sentiment !== "Unknown"
      ? extracted.sentiment
      : cachedAnalysis?.sentiment ?? "Unknown";
  const confidenceValue =
    extracted.confidenceValue !== null
      ? extracted.confidenceValue
      : cachedAnalysis?.confidenceValue ?? null;
  const confidence =
    confidenceValue !== null
      ? `${confidenceValue}%`
      : extracted.confidence !== "—"
        ? extracted.confidence
        : cachedAnalysis?.confidence ?? "—";
  const keywords =
    extracted.keywords.length > 0
      ? extracted.keywords
      : cachedAnalysis?.keywords ?? [];

  return {
    id: record.id,
    userId,
    customer,
    customerEmail,
    title: record.title,
    message: record.text,
    categoryId,
    categoryName,
    source: record.source || "website",
    sentiment,
    confidence,
    confidenceValue,
    keywords,
    date: formatDisplayDate(record.created_at),
    time: formatDisplayTime(record.created_at),
    dateTime: formatDisplayDateTime(record.created_at),
    status: normalizeFeedbackStatus(record.status),
    createdAt: record.created_at,
  };
}
