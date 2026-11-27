export type AnalyticsDateRange = "7" | "30" | "90" | "custom";

export type AnalyticsCategoryFilter = string;

export type SentimentTrendPeriod = "week" | "month" | "year";

export type FeedbackVolumePeriod = "daily" | "weekly" | "monthly";

export type AnalyticsSentiment = "Positive" | "Neutral" | "Negative";

export interface AnalyticsSummary {
  total: number;
  analyzed: number;
  pending: number;
  positive: number;
  positivePercent: number;
  neutral: number;
  neutralPercent: number;
  negative: number;
  negativePercent: number;
  confidence: number | null;
  totalTrend: string;
  positiveTrend: string;
  neutralTrend: string;
  negativeTrend: string;
  confidenceTrend: string;
  sparklines: {
    total: number[];
    positive: number[];
    neutral: number[];
    negative: number[];
  };
}

export interface AnalyticsDateOption {
  value: AnalyticsDateRange;
  label: string;
}

export interface AnalyticsCategoryOption {
  value: string;
  label: string;
}

export interface SentimentTrendPoint {
  label: string;
  positive: number;
  neutral: number;
  negative: number;
}

export interface FeedbackVolumePoint {
  label: string;
  current: number;
  previous: number;
}

export interface KeywordItem {
  label: string;
  value: number;
  percent: number;
  relevance?: number;
  barClass: string;
}

export interface EmergingTopic {
  title: string;
  change: string;
  badge: string;
  tone: "danger" | "success" | "warning";
  description: string;
  icon: string;
}

export interface InsightItem {
  tag: string;
  confidence: number | null;
  title: string;
  metric: string;
  metricLabel: string;
  description: string;
  action: string;
  tone: "success" | "danger" | "info";
  icon: string;
}

export interface SentimentBreakdownRow {
  category: string;
  icon: string;
  iconClasses: string;
  positive: number;
  neutral: number;
  negative: number;
  volume: number;
  share: number;
}

export interface AnalyticsActivityRow {
  id: string;
  topic: string;
  category: string;
  sentiment: AnalyticsSentiment;
  confidence: number;
  date: string;
  source: string;
  summary: string;
  keywords: string[];
  action: string;
}

export interface AnalyticsUserActivity {
  total_users: number;
  active_users: number;
  new_users_this_month: number;
  total_admins: number;
}
