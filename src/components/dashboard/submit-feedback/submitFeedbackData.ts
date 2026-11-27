export type FeedbackSentiment = "Positive" | "Neutral" | "Negative";
export type FeedbackType =
  | "Complaint"
  | "Suggestion"
  | "Review"
  | "General Feedback";
export type SubmissionStatus = "Processing" | "Analyzed" | "Under Review";

export interface FeedbackFormState {
  title: string;
  message: string;
  category: string;
  product: string;
  type: FeedbackType;
  source: string;
  orderNumber: string;
  sentiment: FeedbackSentiment;
  email: string;
  phone: string;
  attachment: File | null;
  terms: boolean;
}

export interface FeedbackFormErrors {
  title?: string;
  message?: string;
  email?: string;
  terms?: string;
  attachment?: string;
}

export interface FeedbackTypeOption {
  value: FeedbackType;
  icon: string;
  description: string;
}

export interface SentimentOption {
  value: FeedbackSentiment;
  icon: string;
  description: string;
  activeClasses: string;
  iconClasses: string;
  dotClasses: string;
}

export interface RecentSubmission {
  id: string;
  category: string;
  sentiment: FeedbackSentiment;
  date: string;
  status: SubmissionStatus;
  title?: string;
  message?: string;
}

export type UpdateFeedbackField = <K extends keyof FeedbackFormState>(
  field: K,
  value: FeedbackFormState[K],
) => void;

export const initialFeedbackForm: FeedbackFormState = {
  title: "",
  message: "",
  category: "Delivery",
  product: "Not specified",
  type: "Complaint",
  source: "Website",
  orderNumber: "",
  sentiment: "Negative",
  email: "",
  phone: "",
  attachment: null,
  terms: false,
};

export const feedbackCategories = [
  "Delivery",
  "Product Quality",
  "Customer Support",
  "Pricing",
  "User Experience",
  "Website Performance",
  "Other",
];

export const relatedProducts = [
  "Not specified",
  "Smart Watch Pro",
  "Wireless Headphones",
  "Mobile App",
  "Web Dashboard",
];

export const feedbackSources = [
  "Website",
  "Mobile App",
  "Email",
  "Social Media",
  "In-Store",
  "Phone",
];

export const feedbackTypeOptions: FeedbackTypeOption[] = [
  {
    value: "Complaint",
    icon: "fa-solid fa-circle-exclamation",
    description: "Report an issue or problem",
  },
  {
    value: "Suggestion",
    icon: "fa-solid fa-lightbulb",
    description: "Share an idea to improve",
  },
  {
    value: "Review",
    icon: "fa-solid fa-star",
    description: "Rate a recent experience",
  },
  {
    value: "General Feedback",
    icon: "fa-solid fa-comment-dots",
    description: "Anything else you want to share",
  },
];

export const sentimentOptions: SentimentOption[] = [
  {
    value: "Positive",
    icon: "fa-regular fa-face-smile",
    description: "Delighted or satisfied",
    activeClasses: "border-emerald-500 bg-emerald-50",
    iconClasses: "text-emerald-600",
    dotClasses: "bg-emerald-500",
  },
  {
    value: "Neutral",
    icon: "fa-regular fa-face-meh",
    description: "Mixed or indifferent",
    activeClasses: "border-amber-500 bg-amber-50",
    iconClasses: "text-amber-600",
    dotClasses: "bg-amber-500",
  },
  {
    value: "Negative",
    icon: "fa-regular fa-face-frown",
    description: "Frustrated or unhappy",
    activeClasses: "border-rose-500 bg-rose-50",
    iconClasses: "text-rose-600",
    dotClasses: "bg-rose-500",
  },
];

export const sentimentBadgeStyles: Record<FeedbackSentiment, string> = {
  Positive: "bg-emerald-50 text-emerald-700",
  Neutral: "bg-amber-50 text-amber-700",
  Negative: "bg-rose-50 text-rose-700",
};

export const sentimentDotClasses: Record<FeedbackSentiment, string> = {
  Positive: "bg-emerald-500",
  Neutral: "bg-amber-500",
  Negative: "bg-rose-500",
};

export const sentimentPreviewDotClasses: Record<FeedbackSentiment, string> = {
  Positive: "bg-emerald-400",
  Neutral: "bg-amber-400",
  Negative: "bg-rose-400",
};

export const statusBadgeStyles: Record<SubmissionStatus, string> = {
  Processing: "bg-amber-50 text-amber-700",
  Analyzed: "bg-emerald-50 text-emerald-700",
  "Under Review": "bg-sky-50 text-sky-700",
};

export const aiThemeTags = ["Delivery speed", "Packaging", "Support response"];

export const initialRecentSubmissions: RecentSubmission[] = [
  {
    id: "FB-24892",
    category: "Delivery",
    sentiment: "Negative",
    date: "Oct 24, 2024",
    status: "Processing",
  },
  {
    id: "FB-24871",
    category: "User Experience",
    sentiment: "Positive",
    date: "Oct 21, 2024",
    status: "Analyzed",
  },
  {
    id: "FB-24855",
    category: "Pricing",
    sentiment: "Neutral",
    date: "Oct 18, 2024",
    status: "Under Review",
  },
  {
    id: "FB-24830",
    category: "Customer Support",
    sentiment: "Positive",
    date: "Oct 15, 2024",
    status: "Analyzed",
  },
];
