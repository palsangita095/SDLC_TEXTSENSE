export type FeedbackSentiment = "Positive" | "Neutral" | "Negative";

export interface SentimentBreakdown {
  label: FeedbackSentiment;
  count: number;
  percentage: number;
  barColor: string;
  textClass: string;
  badgeClass: string;
  dotClass: string;
}

export interface CategoryRecentFeedback {
  id: number;
  message: string;
  author: string;
  date: string;
  sentiment: FeedbackSentiment;
}

export interface CategoryDetailData {
  name: string;
  description: string;
  status: "Active" | "Inactive";
  totalFeedback: number;
  sentimentBreakdown: SentimentBreakdown[];
  recentFeedback: CategoryRecentFeedback[];
}

export const categoryDetail: CategoryDetailData = {
  name: "Product Quality",
  description: "Product performance and quality feedback",
  status: "Active",
  totalFeedback: 98,
  sentimentBreakdown: [
    {
      label: "Positive",
      count: 54,
      percentage: 55,
      barColor: "#16a34a",
      textClass: "text-[#159447]",
      badgeClass: "bg-[#effcf3] text-[#159447]",
      dotClass: "bg-[#16a34a]",
    },
    {
      label: "Neutral",
      count: 26,
      percentage: 27,
      barColor: "#94a3b8",
      textClass: "text-[#71809b]",
      badgeClass: "bg-[#f5f6fa] text-[#71809b]",
      dotClass: "bg-[#94a3b8]",
    },
    {
      label: "Negative",
      count: 18,
      percentage: 18,
      barColor: "#ef2525",
      textClass: "text-[#ef2525]",
      badgeClass: "bg-[#fff0f0] text-[#ef2525]",
      dotClass: "bg-[#ef2525]",
    },
  ],
  recentFeedback: [
    {
      id: 1,
      message: "The new dashboard feels fast and reliable.",
      author: "Sarah Mitchell",
      date: "Jun 12, 2025",
      sentiment: "Positive",
    },
    {
      id: 2,
      message: "Export times out on large date ranges.",
      author: "Daniel Ortiz",
      date: "Jun 10, 2025",
      sentiment: "Negative",
    },
    {
      id: 3,
      message: "Packaging could be improved.",
      author: "Priya Nair",
      date: "Jun 08, 2025",
      sentiment: "Neutral",
    },
    {
      id: 4,
      message: "Great build quality overall.",
      author: "Tom Becker",
      date: "Jun 05, 2025",
      sentiment: "Positive",
    },
  ],
};

export const emptyDeleteCategoryName = "General Feedback";

export const feedbackDeleteCategory = {
  name: categoryDetail.name,
  feedbackCount: categoryDetail.totalFeedback,
};

export const reassignCategoryOptions = [
  "Customer Support",
  "Delivery Experience",
  "Pricing",
  "General Feedback",
];

export const feedbackPageHref = `/admin/feedback?category=${encodeURIComponent(
  categoryDetail.name,
)}`;

export const sentimentBadgeClasses: Record<FeedbackSentiment, string> = {
  Positive: "bg-[#effcf3] text-[#159447]",
  Neutral: "bg-[#f5f6fa] text-[#71809b]",
  Negative: "bg-[#fff0f0] text-[#ef2525]",
};
