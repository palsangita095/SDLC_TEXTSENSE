import type {
  NotificationCategory,
  NotificationPreferences,
  NotificationRangeOption,
  NotificationRecord,
  NotificationSortOption,
  NotificationTabOption,
} from "@/type/type/notification.type";

interface NotificationCategoryPreset {
  icon: string;
  iconWrapClasses: string;
  badgeClasses: string;
  dotClasses: string;
  unreadBorderClasses: string;
  unreadBackgroundClasses: string;
}

export const notificationCategoryStyles: Record<
  NotificationCategory,
  NotificationCategoryPreset
> = {
  Feedback: {
    icon: "fa-regular fa-comment-dots",
    iconWrapClasses: "bg-[#EAF0FF] text-[#2563EB]",
    badgeClasses: "bg-[#EAF0FF] text-[#2563EB]",
    dotClasses: "bg-[#2563EB]",
    unreadBorderClasses: "border-[#C7D2FE]",
    unreadBackgroundClasses: "bg-[#F5F7FF]",
  },
  Alert: {
    icon: "fa-solid fa-triangle-exclamation",
    iconWrapClasses: "bg-[#FEF2F2] text-[#DC2626]",
    badgeClasses: "bg-[#FEF2F2] text-[#DC2626]",
    dotClasses: "bg-[#DC2626]",
    unreadBorderClasses: "border-[#FECACA]",
    unreadBackgroundClasses: "bg-[#FEF2F2]/60",
  },
  Reports: {
    icon: "fa-solid fa-chart-line",
    iconWrapClasses: "bg-[#ECFDF3] text-[#16A34A]",
    badgeClasses: "bg-[#ECFDF3] text-[#16A34A]",
    dotClasses: "bg-[#16A34A]",
    unreadBorderClasses: "border-[#BBF7D0]",
    unreadBackgroundClasses: "bg-[#F0FDF4]",
  },
  Users: {
    icon: "fa-solid fa-user-plus",
    iconWrapClasses: "bg-[#EFEDFF] text-[#4338CA]",
    badgeClasses: "bg-[#EFEDFF] text-[#4338CA]",
    dotClasses: "bg-[#4338CA]",
    unreadBorderClasses: "border-[#C7D2FE]",
    unreadBackgroundClasses: "bg-[#F5F7FF]",
  },
  System: {
    icon: "fa-solid fa-server",
    iconWrapClasses: "bg-[#FEF9C3] text-[#CA8A04]",
    badgeClasses: "bg-[#F1F5F9] text-[#475569]",
    dotClasses: "bg-[#CA8A04]",
    unreadBorderClasses: "border-[#FDE68A]",
    unreadBackgroundClasses: "bg-[#FFFBEB]",
  },
};

export const notificationCategoryOptions: NotificationCategory[] = [
  "Feedback",
  "Alert",
  "Reports",
  "Users",
  "System",
];

export const notificationCategoryPills: NotificationCategory[] = [
  "Feedback",
  "Reports",
  "Users",
  "System",
];

export const notificationTabOptions: NotificationTabOption[] = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "read", label: "Read" },
  { value: "important", label: "Important" },
  { value: "archived", label: "Archived" },
];

export const notificationRangeOptions: NotificationRangeOption[] = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "all", label: "All Time" },
];

export const notificationSortOptions: NotificationSortOption[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
];

export const defaultNotificationPreferences: NotificationPreferences = {
  email: true,
  push: true,
  critical: true,
  digest: false,
};

function minutesAgo(minutes: number): string {
  return new Date(Date.now() - minutes * 60000).toISOString();
}

function yesterdayAt(hour: number, minute = 0): string {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
}

function daysAgoAt(days: number, hour: number, minute = 0): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
}

export function createSeedNotifications(): NotificationRecord[] {
  return [
    {
      id: "notification-new-feedback",
      title: "New feedback submitted",
      message:
        "Sarah M. submitted new feedback about Customer Support response times.",
      category: "Feedback",
      createdAt: minutesAgo(2),
      isRead: false,
      isImportant: false,
      isArchived: false,
      isCritical: false,
      icon: "fa-regular fa-comment-dots",
    },
    {
      id: "notification-negative-spike",
      title: "Negative sentiment spike detected",
      message:
        "12 negative feedback items in the last 2 hours, mostly about Delivery.",
      category: "Alert",
      createdAt: minutesAgo(18),
      isRead: false,
      isImportant: true,
      isArchived: false,
      isCritical: true,
      icon: "fa-solid fa-triangle-exclamation",
    },
    {
      id: "notification-weekly-sentiment",
      title: "Weekly sentiment report generated",
      message:
        "Positive sentiment rose to 72.4% this week across all categories.",
      category: "Reports",
      createdAt: minutesAgo(60),
      isRead: true,
      isImportant: false,
      isArchived: false,
      isCritical: false,
      icon: "fa-solid fa-chart-line",
    },
    {
      id: "notification-monthly-report",
      title: "Scheduled monthly report completed",
      message: "The October monthly feedback summary is ready to download.",
      category: "Reports",
      createdAt: minutesAgo(120),
      isRead: true,
      isImportant: false,
      isArchived: false,
      isCritical: false,
      icon: "fa-regular fa-file-lines",
    },
    {
      id: "notification-new-user",
      title: "New user registered",
      message: "Daniel Lee joined the platform with an Analyst role.",
      category: "Users",
      createdAt: minutesAgo(180),
      isRead: true,
      isImportant: false,
      isArchived: false,
      isCritical: false,
      icon: "fa-solid fa-user-plus",
    },
    {
      id: "notification-api-latency",
      title: "System alert: API latency high",
      message:
        "Average API response time exceeded 850ms for the last 10 minutes.",
      category: "System",
      createdAt: minutesAgo(240),
      isRead: true,
      isImportant: false,
      isArchived: false,
      isCritical: false,
      icon: "fa-solid fa-server",
    },
    {
      id: "notification-keyword-trend",
      title: "Keyword trend report ready",
      message:
        '"Service" and "Support" remain the most mentioned keywords this month.',
      category: "Reports",
      createdAt: yesterdayAt(9),
      isRead: true,
      isImportant: false,
      isArchived: false,
      isCritical: false,
      icon: "fa-solid fa-hashtag",
    },
    {
      id: "notification-password-changed",
      title: "Password changed successfully",
      message: "Your account password was updated from a new device.",
      category: "System",
      createdAt: daysAgoAt(3, 10, 30),
      isRead: true,
      isImportant: false,
      isArchived: true,
      isCritical: false,
      icon: "fa-solid fa-shield-halved",
    },
    {
      id: "notification-export-complete",
      title: "Feedback export completed",
      message:
        "Your CSV export of 248 feedback records is ready in the report library.",
      category: "Reports",
      createdAt: daysAgoAt(12, 14, 10),
      isRead: true,
      isImportant: false,
      isArchived: true,
      isCritical: false,
      icon: "fa-solid fa-file-csv",
    },
  ];
}
