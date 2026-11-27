export type SentimentLabel = "Positive" | "Neutral" | "Negative";

export type FeedbackSentiment = SentimentLabel | "Unknown";

export type FeedbackStatus = "PENDING" | "REVIEWED" | "NEEDS_ATTENTION";

export interface FeedbackAnalysisSummary {
  sentiment?: string;
  predicted_sentiment?: string;
  label?: string;
  confidence?: number | string;
  confidence_score?: number | string;
  score?: number | string;
  keywords?: string[];
}

export interface FeedbackRecord {
  id: number;
  user: number | { id?: number; name?: string; username?: string; email?: string };
  user_name?: string;
  username?: string;
  user_email?: string;
  title: string;
  text: string;
  category: number | { id?: number; name?: string };
  category_name?: string;
  source: string;
  status: FeedbackStatus;
  sentiment?: string;
  predicted_sentiment?: string;
  confidence?: number | string;
  confidence_score?: number | string;
  keywords?: string[];
  analysis?: FeedbackAnalysisSummary;
  text_analysis?: FeedbackAnalysisSummary;
  created_at: string;
}

export interface FeedbackCreatePayload {
  title: string;
  text: string;
  category: number;
  source?: string;
  status?: FeedbackStatus;
}

export interface FeedbackUpdatePayload {
  status?: FeedbackStatus;
  title?: string;
  text?: string;
  category?: number;
  source?: string;
}

export interface CategoryRecord {
  id: number;
  name: string;
  description: string | null;
  active: boolean;
  feedback_count?: number;
  needs_review_count?: number;
  created_at: string;
  updated_at: string;
}

export interface CategoryListResponse {
  message: string;
  categories: CategoryRecord[];
}

export interface CategoryCreatePayload {
  name: string;
  description?: string;
  active?: boolean;
}

export type CategoryUpdatePayload = Partial<CategoryCreatePayload>;

export interface CategoryCreateResponse {
  message: string;
  category: CategoryRecord;
}

export interface SentimentDistributionItem {
  sentiment: SentimentLabel;
  count: number;
}

export interface CategoryDistributionItem {
  category__name: string | null;
  count: number;
}

export interface StatusDistributionItem {
  status: FeedbackStatus;
  count: number;
}

export interface TopKeywordItem {
  term: string;
  frequency: number;
  relevance: number;
}

export interface AdminAnalytics {
  total_feedback: number;
  total_analyzed: number;
  pending_analysis: number;
  sentiment_distribution: SentimentDistributionItem[];
  category_distribution: CategoryDistributionItem[];
  status_distribution: StatusDistributionItem[];
  top_keywords: TopKeywordItem[];
}

export interface AdminAnalyticsResponse {
  message: string;
  analytics: AdminAnalytics;
}

export interface AdminAnalyticsQuery {
  date_from?: string;
  date_to?: string;
}

export interface CachedFeedbackAnalysis {
  sentiment: FeedbackSentiment;
  confidence: string;
  confidenceValue: number | null;
  keywords: string[];
}

export interface AdminState {
  analytics: AdminAnalytics | null;
  isLoading: boolean;
  error: string | null;
  lastFetchedAt: string | null;
  feedbacks: FeedbackRecord[];
  feedbackAnalyses: Record<number, CachedFeedbackAnalysis>;
  categories: CategoryRecord[];
  selectedFeedback: FeedbackRecord | null;
  isFeedbackLoading: boolean;
  isFeedbackSubmitting: boolean;
  isFeedbackUpdating: boolean;
  isFeedbackDeleting: boolean;
  isFeedbackDetailLoading: boolean;
  feedbackDetailError: string | null;
  isCategoriesLoading: boolean;
  isCategorySubmitting: boolean;
  isCategoryDeleting: boolean;
  feedbackError: string | null;
  categoriesError: string | null;
  lastFeedbacksFetchedAt: string | null;
}

export interface SentimentCounts {
  total: number;
  positive: number;
  neutral: number;
  negative: number;
}

export interface SentimentPercentages {
  positive: number;
  neutral: number;
  negative: number;
}

export interface CategorySegment {
  name: string;
  count: number;
  percentage: number;
  width: number;
  colorClass: string;
  labelClasses: string;
}

export interface KeywordSegment {
  label: string;
  description: string;
  count: string;
  width: number;
}
