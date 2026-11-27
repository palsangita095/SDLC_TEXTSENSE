export type NotificationCategory =
  | "Feedback"
  | "Alert"
  | "Reports"
  | "Users"
  | "System";

export type NotificationTab =
  | "all"
  | "unread"
  | "read"
  | "important"
  | "archived";

export type NotificationRange = "7d" | "30d" | "all";

export type NotificationSort = "newest" | "oldest";

export type NotificationRowAction =
  | "toggle-read"
  | "toggle-important"
  | "archive"
  | "restore"
  | "delete";

export interface NotificationRecord {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  createdAt: string;
  isRead: boolean;
  isImportant: boolean;
  isArchived: boolean;
  isCritical: boolean;
  icon?: string;
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  critical: boolean;
  digest: boolean;
}

export interface NotificationStats {
  total: number;
  unread: number;
  newToday: number;
  critical: number;
  today: number;
  yesterday: number;
  readPercent: number;
  unreadPercent: number;
  criticalPercent: number;
  todayPercent: number;
}

export interface NotificationTabOption {
  value: NotificationTab;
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
