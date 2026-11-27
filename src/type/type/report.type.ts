import type {
  AdminAnalytics,
  CategoryRecord,
  FeedbackRecord,
  FeedbackStatus,
} from "@/type/type/admin.type";

export type ReportType =
  | "feedback-summary"
  | "sentiment-analysis"
  | "category-performance"
  | "keyword-insights";

export type ReportFormat = "pdf" | "excel" | "csv";

export type ReportStatus = "completed" | "processing" | "failed";

export type ScheduleFrequency = "daily" | "weekly" | "monthly";

export type ScheduleStatus = "active" | "paused";

export type VolumeRange = "30" | "90" | "365";

export interface ReportTypeOption {
  value: ReportType;
  label: string;
  description: string;
  icon: string;
  iconClasses: string;
}

export interface ReportFormatOption {
  value: ReportFormat;
  label: string;
  extension: string;
  icon: string;
  iconClasses: string;
}

export interface ReportSectionOption {
  id: string;
  label: string;
  description: string;
}

export interface ReportRecord {
  id: string;
  name: string;
  type: ReportType;
  format: ReportFormat;
  status: ReportStatus;
  rangeStart: string;
  rangeEnd: string;
  generatedAt: string;
  size: string;
  sections: string[];
  owner: string;
}

export interface ScheduledReport {
  id: string;
  name: string;
  type: ReportType;
  format: ReportFormat;
  frequency: ScheduleFrequency;
  recipients: string;
  nextRun: string;
  status: ScheduleStatus;
  sections: string[];
}

export interface ReportDraft {
  name: string;
  type: ReportType;
  format: ReportFormat;
  rangeStart: string;
  rangeEnd: string;
  sections: string[];
}

export interface ScheduleDraft {
  name: string;
  type: ReportType;
  format: ReportFormat;
  frequency: ScheduleFrequency;
  recipients: string;
  nextRun: string;
  sections: string[];
}

export interface ReportSnapshot {
  analytics: AdminAnalytics;
  feedbackStatusCounts: Record<FeedbackStatus, number>;
  isLive: boolean;
}

export interface ReportExportInput {
  report: ReportRecord;
  snapshot: ReportSnapshot;
  feedbacks: FeedbackRecord[];
  categories: CategoryRecord[];
}

export interface ExportResult {
  filename: string;
  size: string;
}

export interface ReportVolumePoint {
  label: string;
  value: number;
}

export interface ReportVolumeSeries {
  label: string;
  points: ReportVolumePoint[];
  total: number;
  change: string;
  isSample: boolean;
}

export interface ReportMetric {
  label: string;
  value: string;
  helper: string;
  progress: number;
  icon: string;
  iconClasses: string;
  barClasses: string;
}
