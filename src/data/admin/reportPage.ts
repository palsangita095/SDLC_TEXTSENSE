export type ReportPageType =
  | "sentiment"
  | "feedback"
  | "category"
  | "keywords"
  | "comprehensive"
  | "users";

export type ReportPageFormat = "PDF" | "CSV" | "Excel";

export type ReportPageStatus = "Completed" | "Processing" | "Failed";

export type ReportScheduleFrequency = "Daily" | "Weekly" | "Monthly";

export type ReportScheduleDelivery = "Email" | "Slack" | "Both";

export type ReportScheduleStatus = "Active" | "Paused";

export type ReportChartRange = "7" | "30" | "90" | "custom";

export interface ReportPageRecord {
  id: string;
  name: string;
  type: ReportPageType;
  dateRange: string;
  generatedOn: string;
  format: ReportPageFormat;
  status: ReportPageStatus;
  size: string;
}

export interface ReportPageSchedule {
  id: string;
  name: string;
  type: ReportPageType;
  frequency: ReportScheduleFrequency;
  nextRun: string;
  delivery: ReportScheduleDelivery;
  status: ReportScheduleStatus;
}

export interface ReportPageStats {
  total: number;
  month: number;
  scheduled: number;
  ready: number;
}

export interface ReportSentimentSlice {
  label: "Positive" | "Neutral" | "Negative";
  count: number;
  percent: number;
  color: string;
}

export interface ReportVolumeSeries {
  labels: string[];
  values: number[];
}

export interface ReportTrendSeries {
  labels: string[];
  positive: number[];
  neutral: number[];
  negative: number[];
}

export interface ReportRangeData {
  key: "7" | "30" | "90";
  label: string;
  start: string;
  end: string;
  total: number;
  change: string;
  sentiment: ReportSentimentSlice[];
  volume: ReportVolumeSeries;
  trends: ReportTrendSeries;
}

export interface ReportTypeOption {
  value: ReportPageType;
  label: string;
}

export const reportPageTypeLabels: Record<ReportPageType, string> = {
  sentiment: "Sentiment Analysis",
  feedback: "Feedback Summary",
  category: "Category Performance",
  keywords: "Keywords & Topics",
  comprehensive: "Comprehensive Report",
  users: "User Feedback",
};

export const reportTypeOptions: ReportTypeOption[] = [
  { value: "sentiment", label: "Sentiment Analysis" },
  { value: "feedback", label: "Feedback Summary" },
  { value: "category", label: "Category Performance" },
  { value: "keywords", label: "Keywords & Topics" },
  { value: "comprehensive", label: "Comprehensive Report" },
  { value: "users", label: "User Feedback" },
];

export const generateReportTypeOptions: ReportTypeOption[] = [
  { value: "sentiment", label: "Sentiment Analysis" },
  { value: "feedback", label: "Feedback Summary" },
  { value: "keywords", label: "Keywords & Topics" },
  { value: "users", label: "User Feedback" },
];

export const reportFormatOptions: {
  value: ReportPageFormat;
  label: string;
  icon: string;
  iconClasses: string;
}[] = [
  {
    value: "PDF",
    label: "PDF",
    icon: "fa-regular fa-file-pdf",
    iconClasses: "text-red-500",
  },
  {
    value: "CSV",
    label: "CSV",
    icon: "fa-solid fa-file-csv",
    iconClasses: "text-blue-600",
  },
  {
    value: "Excel",
    label: "Excel",
    icon: "fa-regular fa-file-excel",
    iconClasses: "text-emerald-600",
  },
];

export const reportDateRangeOptions = [
  "Last 7 Days",
  "Last 30 Days",
  "Last 90 Days",
  "Last 12 Months",
];

export const feedbackCategoryOptions = [
  "All Categories",
  "Product",
  "Support",
  "UI/UX",
  "Pricing",
];

export const sentimentFilterOptions = [
  "All Sentiments",
  "Positive",
  "Neutral",
  "Negative",
];

export const scheduleFrequencyOptions: ReportScheduleFrequency[] = [
  "Daily",
  "Weekly",
  "Monthly",
];

export const scheduleDeliveryOptions: ReportScheduleDelivery[] = [
  "Email",
  "Slack",
  "Both",
];

export const initialReportPageStats: ReportPageStats = {
  total: 48,
  month: 12,
  scheduled: 6,
  ready: 8,
};

export const initialReports: ReportPageRecord[] = [
  {
    id: "report-weekly-sentiment",
    name: "Weekly Sentiment Summary",
    type: "sentiment",
    dateRange: "Last 7 Days",
    generatedOn: "Nov 21, 2026",
    format: "PDF",
    status: "Completed",
    size: "2.4 MB",
  },
  {
    id: "report-feedback-export",
    name: "Customer Feedback Export",
    type: "feedback",
    dateRange: "Last 30 Days",
    generatedOn: "Nov 20, 2026",
    format: "CSV",
    status: "Completed",
    size: "856 KB",
  },
  {
    id: "report-category-performance",
    name: "Category Performance Report",
    type: "category",
    dateRange: "Last 30 Days",
    generatedOn: "Nov 18, 2026",
    format: "Excel",
    status: "Completed",
    size: "1.2 MB",
  },
  {
    id: "report-keywords-topics",
    name: "Keywords & Topics Analysis",
    type: "keywords",
    dateRange: "Last 90 Days",
    generatedOn: "Nov 15, 2026",
    format: "PDF",
    status: "Processing",
    size: "—",
  },
  {
    id: "report-monthly-comprehensive",
    name: "Monthly Comprehensive Report",
    type: "comprehensive",
    dateRange: "Last 12 Months",
    generatedOn: "Nov 1, 2026",
    format: "PDF",
    status: "Failed",
    size: "—",
  },
];

export const initialSchedules: ReportPageSchedule[] = [
  {
    id: "schedule-weekly-leadership",
    name: "Weekly Leadership Digest",
    type: "sentiment",
    frequency: "Weekly",
    nextRun: "Nov 25, 2026",
    delivery: "Email",
    status: "Active",
  },
  {
    id: "schedule-monthly-sentiment",
    name: "Monthly Sentiment Review",
    type: "feedback",
    frequency: "Monthly",
    nextRun: "Dec 1, 2026",
    delivery: "Email",
    status: "Active",
  },
  {
    id: "schedule-daily-support",
    name: "Daily Support Pulse",
    type: "keywords",
    frequency: "Daily",
    nextRun: "Nov 23, 2026",
    delivery: "Slack",
    status: "Paused",
  },
  {
    id: "schedule-quarterly-review",
    name: "Quarterly Business Review",
    type: "comprehensive",
    frequency: "Monthly",
    nextRun: "Jan 1, 2027",
    delivery: "Email",
    status: "Active",
  },
];

export const reportRangeData: Record<"7" | "30" | "90", ReportRangeData> = {
  "7": {
    key: "7",
    label: "Last 7 days",
    start: "Nov 16, 2026",
    end: "Nov 22, 2026",
    total: 312,
    change: "+8.2%",
    sentiment: [
      { label: "Positive", count: 214, percent: 68.6, color: "#16A34A" },
      { label: "Neutral", count: 60, percent: 19.2, color: "#94A3B8" },
      { label: "Negative", count: 38, percent: 12.2, color: "#DC2626" },
    ],
    volume: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      values: [38, 44, 41, 52, 47, 45, 45],
    },
    trends: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      positive: [66.2, 68.1, 67.4, 69.3, 68.8, 69.7, 68.6],
      neutral: [20.4, 19.6, 19.8, 18.9, 19.1, 18.6, 19.2],
      negative: [13.4, 12.3, 12.8, 11.8, 12.1, 11.7, 12.2],
    },
  },
  "30": {
    key: "30",
    label: "Last 30 days",
    start: "Oct 24, 2026",
    end: "Nov 22, 2026",
    total: 1240,
    change: "+12.4%",
    sentiment: [
      { label: "Positive", count: 849, percent: 68.5, color: "#16A34A" },
      { label: "Neutral", count: 238, percent: 19.2, color: "#94A3B8" },
      { label: "Negative", count: 153, percent: 12.3, color: "#DC2626" },
    ],
    volume: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
      values: [214, 238, 226, 262, 300],
    },
    trends: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
      positive: [64.8, 66.2, 67.5, 68.1, 68.5],
      neutral: [21.2, 20.4, 19.8, 19.5, 19.2],
      negative: [14.0, 13.4, 12.7, 12.4, 12.3],
    },
  },
  "90": {
    key: "90",
    label: "Last 90 days",
    start: "Aug 24, 2026",
    end: "Nov 22, 2026",
    total: 3680,
    change: "+16.8%",
    sentiment: [
      { label: "Positive", count: 2520, percent: 68.5, color: "#16A34A" },
      { label: "Neutral", count: 708, percent: 19.2, color: "#94A3B8" },
      { label: "Negative", count: 452, percent: 12.3, color: "#DC2626" },
    ],
    volume: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"],
      values: [512, 548, 586, 604, 682, 748],
    },
    trends: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"],
      positive: [62.4, 63.8, 65.1, 66.4, 67.2, 68.5],
      neutral: [22.8, 22.1, 21.4, 20.7, 20.0, 19.2],
      negative: [14.8, 14.1, 13.5, 12.9, 12.8, 12.3],
    },
  },
};

export function buildCustomRangeData(start: string, end: string): ReportRangeData {
  const base = reportRangeData["30"];
  const startDate = new Date(`${start}T12:00:00`);
  const endDate = new Date(`${end}T12:00:00`);
  const isValid = !Number.isNaN(startDate.getTime()) && !Number.isNaN(endDate.getTime());

  return {
    ...base,
    key: "30",
    label: "Custom range",
    start: isValid
      ? startDate.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : base.start,
    end: isValid
      ? endDate.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : base.end,
  };
}

export const reportStatusStyles: Record<ReportPageStatus, string> = {
  Completed: "bg-emerald-50 text-emerald-700",
  Processing: "bg-amber-50 text-amber-700",
  Failed: "bg-red-50 text-red-700",
};

export const reportStatusDotStyles: Record<ReportPageStatus, string> = {
  Completed: "bg-emerald-500",
  Processing: "bg-amber-500",
  Failed: "bg-red-500",
};

export const reportFormatStyles: Record<ReportPageFormat, string> = {
  PDF: "text-red-500",
  CSV: "text-blue-600",
  Excel: "text-emerald-600",
};

export const reportFormatIcons: Record<ReportPageFormat, string> = {
  PDF: "fa-regular fa-file-pdf",
  CSV: "fa-solid fa-file-csv",
  Excel: "fa-regular fa-file-excel",
};
