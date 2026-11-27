"use client";

import { createContext, useContext } from "react";
import type { FeedbackSignal, SignalSentiment } from "@/data/dashboard";
import type {
  CategoryRecord,
  FeedbackRecord,
  FeedbackSentiment,
  FeedbackStatus,
} from "@/type/type/admin.type";

export interface NewFeedbackSignal {
  source: string;
  message: string;
  sentiment: SignalSentiment;
  confidenceValue: number;
}

export interface UserFeedbackHistoryItem {
  id: number;
  title: string;
  text: string;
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

export interface UserNotificationRecord {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  isRead: boolean;
  isImportant: boolean;
  isArchived: boolean;
  isCritical: boolean;
}

export interface UserFeedbackSummary {
  total_feedback: number;
  pending_feedback: number;
  reviewed_feedback: number;
  needs_attention_feedback: number;
  total_analyzed: number;
  positive: number;
  neutral: number;
  negative: number;
}

export interface DashboardUserProfile {
  id: string;
  name: string;
  username: string;
  email: string;
  role: string;
  joinedAt?: string;
}

export interface DashboardContextValue {
  query: string;
  setQuery: (query: string) => void;
  signals: FeedbackSignal[];
  myFeedbacks: UserFeedbackHistoryItem[];
  rawFeedbacks: FeedbackRecord[];
  categories: CategoryRecord[];
  summary: UserFeedbackSummary;
  notifications: UserNotificationRecord[];
  unreadCount: number;
  profile: DashboardUserProfile;
  isLoadingFeedbacks: boolean;
  feedbackError: string | null;
  isLoadingNotifications: boolean;
  notificationsError: string | null;
  refreshDashboard: () => Promise<void>;
  refreshNotifications: () => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;
  toggleNotificationReadLocal: (id: string) => void;
  deleteNotification: (id: string) => Promise<void>;
  addSignal: (signal: NewFeedbackSignal) => void;
  openNotifications: () => void;
  logout: () => Promise<void>;
}

export const DashboardContext = createContext<DashboardContextValue | null>(null);

export function useDashboard() {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error("useDashboard must be used within a DashboardContext provider.");
  }

  return context;
}
