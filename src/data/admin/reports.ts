import type { AdminAnalytics } from "@/type/type/admin.type";
import type {
  ReportFormat,
  ReportFormatOption,
  ReportRecord,
  ReportSectionOption,
  ReportStatus,
  ReportType,
  ReportTypeOption,
  ReportVolumeSeries,
  ScheduleFrequency,
  ScheduleStatus,
  ScheduledReport,
  VolumeRange,
} from "@/type/type/report.type";

export const reportTypeOptions: ReportTypeOption[] = [
  {
    value: "feedback-summary",
    label: "Feedback Summary",
    description: "Volume, status, and recent customer feedback.",
    icon: "fa-regular fa-comment-dots",
    iconClasses: "bg-blue-50 text-blue-600",
  },
  {
    value: "sentiment-analysis",
    label: "Sentiment Analysis",
    description: "Positive, neutral, and negative sentiment trends.",
    icon: "fa-regular fa-face-smile",
    iconClasses: "bg-emerald-50 text-emerald-600",
  },
  {
    value: "category-performance",
    label: "Category Performance",
    description: "Feedback distribution across categories.",
    icon: "fa-solid fa-layer-group",
    iconClasses: "bg-violet-50 text-violet-600",
  },
  {
    value: "keyword-insights",
    label: "Keyword Insights",
    description: "Top keywords, relevance, and emerging topics.",
    icon: "fa-solid fa-hashtag",
    iconClasses: "bg-amber-50 text-amber-600",
  },
];

export const reportFormatOptions: ReportFormatOption[] = [
  {
    value: "pdf",
    label: "PDF",
    extension: ".pdf",
    icon: "fa-regular fa-file-pdf",
    iconClasses: "text-red-500",
  },
  {
    value: "excel",
    label: "Excel",
    extension: ".xlsx",
    icon: "fa-regular fa-file-excel",
    iconClasses: "text-emerald-600",
  },
  {
    value: "csv",
    label: "CSV",
    extension: ".csv",
    icon: "fa-solid fa-file-csv",
    iconClasses: "text-blue-600",
  },
];

export const reportSectionOptions: ReportSectionOption[] = [
  {
    id: "overview",
    label: "Overview metrics",
    description: "Totals, coverage, and review status.",
  },
  {
    id: "sentiment",
    label: "Sentiment breakdown",
    description: "Distribution and sentiment percentages.",
  },
  {
    id: "categories",
    label: "Category performance",
    description: "Feedback volume by category.",
  },
  {
    id: "keywords",
    label: "Top keywords",
    description: "Most mentioned terms and relevance.",
  },
  {
    id: "feedback",
    label: "Recent feedback",
    description: "Latest feedback records and status.",
  },
  {
    id: "recommendations",
    label: "Recommendations",
    description: "Suggested actions based on the data.",
  },
];

export const defaultReportSections = [
  "overview",
  "sentiment",
  "categories",
  "keywords",
];

export const reportTypeLabels: Record<ReportType, string> = {
  "feedback-summary": "Feedback Summary",
  "sentiment-analysis": "Sentiment Analysis",
  "category-performance": "Category Performance",
  "keyword-insights": "Keyword Insights",
};

export const reportFormatLabels: Record<ReportFormat, string> = {
  pdf: "PDF",
  excel: "Excel",
  csv: "CSV",
};

export const reportStatusLabels: Record<ReportStatus, string> = {
  completed: "Completed",
  processing: "Processing",
  failed: "Failed",
};

export const scheduleFrequencyLabels: Record<ScheduleFrequency, string> = {
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
};

export const scheduleStatusLabels: Record<ScheduleStatus, string> = {
  active: "Active",
  paused: "Paused",
};

export const scheduleFrequencyOptions: {
  value: ScheduleFrequency;
  label: string;
  description: string;
}[] = [
  { value: "daily", label: "Daily", description: "Every day at the delivery time." },
  { value: "weekly", label: "Weekly", description: "Every week on the selected day." },
  { value: "monthly", label: "Monthly", description: "Once a month on the selected date." },
];

export const volumeRangeOptions: { value: VolumeRange; label: string }[] = [
  { value: "30", label: "Last 30 days" },
  { value: "90", label: "Last 90 days" },
  { value: "365", label: "Last 12 months" },
];

export const fallbackAnalytics: AdminAnalytics = {
  total_feedback: 1284,
  total_analyzed: 1109,
  pending_analysis: 175,
  sentiment_distribution: [
    { sentiment: "Positive", count: 742 },
    { sentiment: "Neutral", count: 223 },
    { sentiment: "Negative", count: 144 },
  ],
  category_distribution: [
    { category__name: "Product", count: 362 },
    { category__name: "Support", count: 287 },
    { category__name: "Billing", count: 214 },
    { category__name: "Technical", count: 192 },
    { category__name: "Service", count: 148 },
    { category__name: "Other", count: 81 },
  ],
  status_distribution: [
    { status: "REVIEWED", count: 884 },
    { status: "PENDING", count: 175 },
    { status: "NEEDS_ATTENTION", count: 225 },
  ],
  top_keywords: [
    { term: "dashboard", frequency: 148, relevance: 0.96 },
    { term: "support", frequency: 126, relevance: 0.91 },
    { term: "pricing", frequency: 104, relevance: 0.88 },
    { term: "login", frequency: 87, relevance: 0.84 },
    { term: "performance", frequency: 73, relevance: 0.79 },
    { term: "delivery", frequency: 61, relevance: 0.74 },
    { term: "billing", frequency: 54, relevance: 0.69 },
    { term: "onboarding", frequency: 47, relevance: 0.65 },
  ],
};

export const sampleVolumeSeries: Record<VolumeRange, ReportVolumeSeries> = {
  "30": {
    label: "Last 30 days",
    total: 1284,
    change: "+12.5%",
    isSample: true,
    points: [
      { label: "Week 1", value: 168 },
      { label: "Week 2", value: 214 },
      { label: "Week 3", value: 196 },
      { label: "Week 4", value: 241 },
      { label: "Week 5", value: 224 },
      { label: "Week 6", value: 241 },
    ],
  },
  "90": {
    label: "Last 90 days",
    total: 3540,
    change: "+8.4%",
    isSample: true,
    points: [
      { label: "Aug 1", value: 286 },
      { label: "Aug 15", value: 342 },
      { label: "Sep 1", value: 371 },
      { label: "Sep 15", value: 396 },
      { label: "Oct 1", value: 423 },
      { label: "Oct 30", value: 512 },
    ],
  },
  "365": {
    label: "Last 12 months",
    total: 15250,
    change: "+18.2%",
    isSample: true,
    points: [
      { label: "Jan", value: 1020 },
      { label: "Feb", value: 1084 },
      { label: "Mar", value: 1136 },
      { label: "Apr", value: 1078 },
      { label: "May", value: 1224 },
      { label: "Jun", value: 1290 },
      { label: "Jul", value: 1348 },
      { label: "Aug", value: 1312 },
      { label: "Sep", value: 1398 },
      { label: "Oct", value: 1446 },
      { label: "Nov", value: 1468 },
      { label: "Dec", value: 1446 },
    ],
  },
};

function toInputDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function shiftDays(days: number): Date {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date;
}

function shiftMonths(months: number): Date {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setMonth(date.getMonth() + months);
  return date;
}

function scheduleDate(hour: number, daysAhead: number): string {
  const date = shiftDays(daysAhead);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
}

export function createSeedReports(): ReportRecord[] {
  return [
    {
      id: "seed-weekly-feedback",
      name: "Weekly Feedback Summary",
      type: "feedback-summary",
      format: "pdf",
      status: "completed",
      rangeStart: toInputDate(shiftDays(-7)),
      rangeEnd: toInputDate(new Date()),
      generatedAt: scheduleDate(9, -1),
      size: "1.8 MB",
      sections: ["overview", "sentiment", "categories", "feedback"],
      owner: "Admin User",
    },
    {
      id: "seed-sentiment-analysis",
      name: "October Sentiment Analysis",
      type: "sentiment-analysis",
      format: "excel",
      status: "completed",
      rangeStart: toInputDate(shiftMonths(-1)),
      rangeEnd: toInputDate(shiftDays(-2)),
      generatedAt: scheduleDate(14, -3),
      size: "842 KB",
      sections: ["overview", "sentiment", "keywords"],
      owner: "Admin User",
    },
    {
      id: "seed-category-performance",
      name: "Category Performance Review",
      type: "category-performance",
      format: "pdf",
      status: "completed",
      rangeStart: toInputDate(shiftDays(-59)),
      rangeEnd: toInputDate(new Date()),
      generatedAt: scheduleDate(11, -5),
      size: "2.4 MB",
      sections: ["overview", "categories", "recommendations"],
      owner: "Admin User",
    },
    {
      id: "seed-keyword-insights",
      name: "Keyword Insights Report",
      type: "keyword-insights",
      format: "csv",
      status: "completed",
      rangeStart: toInputDate(shiftDays(-89)),
      rangeEnd: toInputDate(new Date()),
      generatedAt: scheduleDate(16, -8),
      size: "318 KB",
      sections: ["overview", "keywords", "feedback"],
      owner: "Admin User",
    },
    {
      id: "seed-q3-overview",
      name: "Q3 Feedback Overview",
      type: "feedback-summary",
      format: "excel",
      status: "completed",
      rangeStart: toInputDate(shiftDays(-120)),
      rangeEnd: toInputDate(shiftDays(-30)),
      generatedAt: scheduleDate(10, -14),
      size: "1.1 MB",
      sections: ["overview", "sentiment", "categories", "keywords"],
      owner: "Admin User",
    },
    {
      id: "seed-service-recovery",
      name: "Service Recovery Report",
      type: "category-performance",
      format: "pdf",
      status: "failed",
      rangeStart: toInputDate(shiftDays(-45)),
      rangeEnd: toInputDate(shiftDays(-15)),
      generatedAt: scheduleDate(13, -19),
      size: "—",
      sections: ["overview", "categories", "feedback"],
      owner: "Admin User",
    },
    {
      id: "seed-customer-voice",
      name: "Customer Voice Snapshot",
      type: "sentiment-analysis",
      format: "pdf",
      status: "completed",
      rangeStart: toInputDate(shiftDays(-30)),
      rangeEnd: toInputDate(new Date()),
      generatedAt: scheduleDate(8, -23),
      size: "1.6 MB",
      sections: ["overview", "sentiment", "keywords", "feedback"],
      owner: "Admin User",
    },
    {
      id: "seed-content-response",
      name: "Content Response Analysis",
      type: "keyword-insights",
      format: "csv",
      status: "completed",
      rangeStart: toInputDate(shiftDays(-60)),
      rangeEnd: toInputDate(shiftDays(-5)),
      generatedAt: scheduleDate(15, -27),
      size: "286 KB",
      sections: ["overview", "keywords"],
      owner: "Admin User",
    },
  ];
}

export function createSeedSchedules(): ScheduledReport[] {
  return [
    {
      id: "schedule-weekly-leadership",
      name: "Weekly Leadership Digest",
      type: "feedback-summary",
      format: "pdf",
      frequency: "weekly",
      recipients: "leadership@textsense.io",
      nextRun: scheduleDate(9, 2),
      status: "active",
      sections: ["overview", "sentiment", "categories", "feedback"],
    },
    {
      id: "schedule-monthly-sentiment",
      name: "Monthly Sentiment Review",
      type: "sentiment-analysis",
      format: "excel",
      frequency: "monthly",
      recipients: "insights@textsense.io, product@textsense.io",
      nextRun: scheduleDate(8, 9),
      status: "active",
      sections: ["overview", "sentiment", "keywords"],
    },
    {
      id: "schedule-daily-support",
      name: "Daily Support Pulse",
      type: "feedback-summary",
      format: "csv",
      frequency: "daily",
      recipients: "support@textsense.io",
      nextRun: scheduleDate(7, 1),
      status: "paused",
      sections: ["overview", "categories", "feedback"],
    },
  ];
}
