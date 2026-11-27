export type NotificationFilter =
  | "all"
  | "unread"
  | "read"
  | "important"
  | "archived";

export type NotificationType = "alert" | "insight" | "account";
export type NotificationRange = "7d" | "24h" | "30d";
export type NotificationSort = "newest" | "oldest";
export type NotificationAction =
  | "toggle-read"
  | "toggle-important"
  | "archive"
  | "restore"
  | "delete";

export interface NotificationItem {
  id: number;
  title: string;
  description: string;
  type: NotificationType;
  isRead: boolean;
  isImportant: boolean;
  isArchived: boolean;
  isCritical: boolean;
  isTrending: boolean;
  createdAt: string;
  timeLabel: string;
  categoryLabel: string;
  categoryClasses: string;
  icon: string;
  iconClasses: string;
  highlightBorder: boolean;
}

export interface NotificationStatsValues {
  total: number;
  unread: number;
  important: number;
  today: number;
}

export interface NotificationSettings {
  feedbackAlerts: boolean;
  aiInsights: boolean;
  accountUpdates: boolean;
}

export interface NotificationFilterOption {
  value: NotificationFilter;
  label: string;
}

export interface NotificationTypeOption {
  value: NotificationType | "all";
  label: string;
}

export interface NotificationRangeOption {
  value: NotificationRange;
  label: string;
}

export interface NotificationSortOption {
  value: NotificationSort;
  label: string;
}

export const NOTIFICATIONS_PER_PAGE = 5;
export const NOTIFICATION_REFERENCE_NOW = new Date(
  "2026-11-21T19:14:00",
).getTime();

export const notificationFilterOptions: NotificationFilterOption[] = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "read", label: "Read" },
  { value: "important", label: "Important" },
  { value: "archived", label: "Archived" },
];

export const notificationTypeOptions: NotificationTypeOption[] = [
  { value: "all", label: "Type: All" },
  { value: "alert", label: "Type: Alerts" },
  { value: "insight", label: "Type: AI Insights" },
  { value: "account", label: "Type: Account" },
];

export const notificationRangeOptions: NotificationRangeOption[] = [
  { value: "7d", label: "Last 7 days" },
  { value: "24h", label: "Last 24 hours" },
  { value: "30d", label: "Last 30 days" },
];

export const notificationSortOptions: NotificationSortOption[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 1,
    title: "Negative Sentiment Spike Detected",
    description:
      "12 negative feedback items detected in the last 2 hours, mainly related to delivery delays.",
    type: "alert",
    isRead: false,
    isImportant: true,
    isArchived: false,
    isCritical: true,
    isTrending: false,
    createdAt: "2026-11-21T19:04:00",
    timeLabel: "10 minutes ago · Today, 10:42 AM",
    categoryLabel: "AI Insight",
    categoryClasses: "bg-indigo-50 text-indigo-600",
    icon: "fa-solid fa-triangle-exclamation",
    iconClasses: "bg-rose-50 text-rose-500",
    highlightBorder: true,
  },
  {
    id: 2,
    title: "Positive Feedback Increased",
    description: "Customer satisfaction improved by 12.5% this week.",
    type: "insight",
    isRead: false,
    isImportant: false,
    isArchived: false,
    isCritical: false,
    isTrending: false,
    createdAt: "2026-11-21T18:14:00",
    timeLabel: "1 hour ago",
    categoryLabel: "Sentiment Analysis",
    categoryClasses: "bg-emerald-50 text-emerald-700",
    icon: "fa-solid fa-arrow-trend-up",
    iconClasses: "bg-emerald-50 text-emerald-600",
    highlightBorder: false,
  },
  {
    id: 3,
    title: "New Customer Feedback Received",
    description:
      "A new customer review has been submitted about the onboarding experience.",
    type: "insight",
    isRead: true,
    isImportant: false,
    isArchived: false,
    isCritical: false,
    isTrending: false,
    createdAt: "2026-11-21T16:14:00",
    timeLabel: "3 hours ago",
    categoryLabel: "Feedback",
    categoryClasses: "bg-slate-100 text-slate-600",
    icon: "fa-regular fa-comment-dots",
    iconClasses: "bg-blue-50 text-blue-600",
    highlightBorder: false,
  },
  {
    id: 4,
    title: "Emerging Topic Identified",
    description: "Mobile session timeout complaints increased by 140%.",
    type: "insight",
    isRead: false,
    isImportant: true,
    isArchived: false,
    isCritical: false,
    isTrending: true,
    createdAt: "2026-11-20T16:30:00",
    timeLabel: "Yesterday, 4:30 PM",
    categoryLabel: "AI Insight",
    categoryClasses: "bg-indigo-50 text-indigo-600",
    icon: "fa-solid fa-wand-magic-sparkles",
    iconClasses: "bg-violet-50 text-violet-600",
    highlightBorder: false,
  },
  {
    id: 5,
    title: "Monthly Analytics Report Ready",
    description:
      "Your latest customer feedback analytics report is ready to view.",
    type: "account",
    isRead: true,
    isImportant: false,
    isArchived: false,
    isCritical: false,
    isTrending: false,
    createdAt: "2026-11-20T09:00:00",
    timeLabel: "Yesterday, 9:00 AM",
    categoryLabel: "Report",
    categoryClasses: "bg-slate-100 text-slate-600",
    icon: "fa-regular fa-file-lines",
    iconClasses: "bg-slate-100 text-slate-600",
    highlightBorder: false,
  },
];

export const initialNotificationSettings: NotificationSettings = {
  feedbackAlerts: true,
  aiInsights: true,
  accountUpdates: true,
};

export function isSameDay(iso: string, referenceMs: number): boolean {
  const date = new Date(iso);
  const reference = new Date(referenceMs);

  return (
    date.getFullYear() === reference.getFullYear() &&
    date.getMonth() === reference.getMonth() &&
    date.getDate() === reference.getDate()
  );
}

export function isWithinNotificationRange(
  iso: string,
  range: NotificationRange,
  referenceMs: number,
): boolean {
  const time = new Date(iso).getTime();

  if (Number.isNaN(time)) return false;

  const day = 24 * 60 * 60 * 1000;
  const windowMs = range === "24h" ? day : range === "7d" ? 7 * day : 30 * day;

  return time <= referenceMs && time >= referenceMs - windowMs;
}
