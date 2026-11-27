import type {
  AnalyticsActivityRow,
  AnalyticsCategoryFilter,
  AnalyticsCategoryOption,
  AnalyticsDateOption,
  AnalyticsDateRange,
  AnalyticsSummary,
  EmergingTopic,
  FeedbackVolumePeriod,
  FeedbackVolumePoint,
  InsightItem,
  KeywordItem,
  SentimentBreakdownRow,
  SentimentTrendPeriod,
  SentimentTrendPoint,
} from "@/type/type/analyticsOverview.type";

export const analyticsNumberFormatter = new Intl.NumberFormat("en-US");

export const analyticsDateOptions: AnalyticsDateOption[] = [
  { value: "7", label: "Last 7 Days" },
  { value: "30", label: "Last 30 Days" },
  { value: "90", label: "Last 90 Days" },
  { value: "custom", label: "Custom" },
];

export const analyticsCategoryOptions: AnalyticsCategoryOption[] = [
  { value: "all", label: "All Categories" },
  { value: "Product", label: "Product" },
  { value: "Service", label: "Service" },
  { value: "Customer Support", label: "Customer Support" },
];

const summaryByRange: Record<Exclude<AnalyticsDateRange, "custom">, AnalyticsSummary> = {
  "7": {
    total: 5842,
    analyzed: 5842,
    pending: 0,
    positive: 4790,
    positivePercent: 82,
    neutral: 642,
    neutralPercent: 11,
    negative: 410,
    negativePercent: 7,
    confidence: 95,
    totalTrend: "+8.1%",
    positiveTrend: "+3.4%",
    neutralTrend: "0.0%",
    negativeTrend: "-1.2%",
    confidenceTrend: "+2.7%",
    sparklines: { total: [], positive: [], neutral: [], negative: [] },
  },
  "30": {
    total: 24892,
    analyzed: 24892,
    pending: 0,
    positive: 20909,
    positivePercent: 84,
    neutral: 2489,
    neutralPercent: 10,
    negative: 1494,
    negativePercent: 6,
    confidence: 96,
    totalTrend: "+12.5%",
    positiveTrend: "+5.2%",
    neutralTrend: "0.0%",
    negativeTrend: "-2.1%",
    confidenceTrend: "+3.4%",
    sparklines: { total: [], positive: [], neutral: [], negative: [] },
  },
  "90": {
    total: 74210,
    analyzed: 74210,
    pending: 0,
    positive: 63078,
    positivePercent: 85,
    neutral: 6679,
    neutralPercent: 9,
    negative: 4453,
    negativePercent: 6,
    confidence: 96,
    totalTrend: "+18.4%",
    positiveTrend: "+6.8%",
    neutralTrend: "0.0%",
    negativeTrend: "-3.4%",
    confidenceTrend: "+4.1%",
    sparklines: { total: [], positive: [], neutral: [], negative: [] },
  },
};

export function getAnalyticsSummary(range: AnalyticsDateRange): AnalyticsSummary {
  if (range === "custom") {
    return summaryByRange["30"];
  }

  return summaryByRange[range];
}

export function getAnalyticsRangeLabel(
  range: AnalyticsDateRange,
  customStart?: string,
  customEnd?: string,
): string {
  if (range === "custom") {
    return customStart && customEnd ? `${customStart} to ${customEnd}` : "Custom range";
  }

  return analyticsDateOptions.find((option) => option.value === range)?.label ?? "Last 30 Days";
}

export function getAnalyticsCategoryLabel(category: AnalyticsCategoryFilter): string {
  return (
    analyticsCategoryOptions.find((option) => option.value === category)?.label ?? "All Categories"
  );
}

export const analyticsSparklines = {
  total: [28, 34, 31, 42, 39, 48, 45, 56, 52, 63, 59, 72],
  positive: [58, 62, 60, 66, 64, 70, 68, 74, 72, 78, 76, 84],
  negative: [14, 13, 12, 12, 11, 10, 10, 9, 8, 8, 7, 6],
  confidence: [88, 90, 89, 91, 92, 91, 93, 94, 93, 95, 95, 96],
};

export const sentimentTrendSeries: Record<SentimentTrendPeriod, SentimentTrendPoint[]> = {
  week: [
    { label: "Mon", positive: 72, neutral: 19, negative: 9 },
    { label: "Tue", positive: 75, neutral: 17, negative: 8 },
    { label: "Wed", positive: 74, neutral: 18, negative: 8 },
    { label: "Thu", positive: 78, neutral: 15, negative: 7 },
    { label: "Fri", positive: 80, neutral: 14, negative: 6 },
    { label: "Sat", positive: 83, neutral: 11, negative: 6 },
    { label: "Sun", positive: 85, neutral: 10, negative: 5 },
  ],
  month: [
    { label: "Jun 1", positive: 68, neutral: 22, negative: 10 },
    { label: "Jun 5", positive: 72, neutral: 19, negative: 9 },
    { label: "Jun 9", positive: 70, neutral: 21, negative: 9 },
    { label: "Jun 13", positive: 76, neutral: 17, negative: 7 },
    { label: "Jun 17", positive: 74, neutral: 18, negative: 8 },
    { label: "Jun 21", positive: 80, neutral: 14, negative: 6 },
    { label: "Jun 25", positive: 82, neutral: 12, negative: 6 },
    { label: "Jun 28", positive: 85, neutral: 10, negative: 5 },
  ],
  year: [
    { label: "Jan", positive: 62, neutral: 26, negative: 12 },
    { label: "Feb", positive: 64, neutral: 25, negative: 11 },
    { label: "Mar", positive: 66, neutral: 24, negative: 10 },
    { label: "Apr", positive: 68, neutral: 23, negative: 9 },
    { label: "May", positive: 70, neutral: 21, negative: 9 },
    { label: "Jun", positive: 72, neutral: 20, negative: 8 },
    { label: "Jul", positive: 74, neutral: 18, negative: 8 },
    { label: "Aug", positive: 76, neutral: 17, negative: 7 },
    { label: "Sep", positive: 78, neutral: 15, negative: 7 },
    { label: "Oct", positive: 80, neutral: 14, negative: 6 },
    { label: "Nov", positive: 82, neutral: 12, negative: 6 },
    { label: "Dec", positive: 85, neutral: 10, negative: 5 },
  ],
};

export const feedbackVolumeSeries: Record<FeedbackVolumePeriod, FeedbackVolumePoint[]> = {
  daily: [
    { label: "Jun 1", current: 1520, previous: 1350 },
    { label: "Jun 2", current: 1610, previous: 1430 },
    { label: "Jun 3", current: 1700, previous: 1510 },
    { label: "Jun 4", current: 1660, previous: 1480 },
    { label: "Jun 5", current: 1780, previous: 1580 },
    { label: "Jun 6", current: 1740, previous: 1550 },
    { label: "Jun 7", current: 1860, previous: 1650 },
    { label: "Jun 8", current: 1810, previous: 1610 },
    { label: "Jun 9", current: 1930, previous: 1720 },
    { label: "Jun 10", current: 1880, previous: 1670 },
    { label: "Jun 11", current: 1990, previous: 1770 },
    { label: "Jun 12", current: 1940, previous: 1730 },
    { label: "Jun 13", current: 2070, previous: 1840 },
    { label: "Jun 14", current: 1402, previous: 1236 },
  ],
  weekly: [
    { label: "W1", current: 1720, previous: 1580 },
    { label: "W2", current: 1890, previous: 1710 },
    { label: "W3", current: 2040, previous: 1850 },
    { label: "W4", current: 1960, previous: 1780 },
    { label: "W5", current: 2180, previous: 1960 },
    { label: "W6", current: 2310, previous: 2040 },
    { label: "W7", current: 2080, previous: 1870 },
    { label: "W8", current: 2250, previous: 1990 },
    { label: "W9", current: 2420, previous: 2110 },
    { label: "W10", current: 2190, previous: 1950 },
    { label: "W11", current: 2360, previous: 2080 },
    { label: "W12", current: 1492, previous: 1206 },
  ],
  monthly: [
    { label: "Jan", current: 1800, previous: 1600 },
    { label: "Feb", current: 1900, previous: 1680 },
    { label: "Mar", current: 2000, previous: 1780 },
    { label: "Apr", current: 1950, previous: 1740 },
    { label: "May", current: 2100, previous: 1880 },
    { label: "Jun", current: 2050, previous: 1830 },
    { label: "Jul", current: 2200, previous: 1960 },
    { label: "Aug", current: 2150, previous: 1910 },
    { label: "Sep", current: 2300, previous: 2040 },
    { label: "Oct", current: 2250, previous: 2000 },
    { label: "Nov", current: 2400, previous: 2130 },
    { label: "Dec", current: 1792, previous: 1576 },
  ],
};

const baseKeywords: KeywordItem[] = [
  { label: "Support", value: 1842, percent: 100, barClass: "bg-[#493BD0]" },
  { label: "Delivery", value: 1610, percent: 87, barClass: "bg-[#493BD0]" },
  { label: "Quality", value: 1288, percent: 70, barClass: "bg-blue-600" },
  { label: "Pricing", value: 1046, percent: 57, barClass: "bg-blue-600" },
  { label: "User Experience", value: 924, percent: 50, barClass: "bg-indigo-300" },
];

export function getScaledKeywords(total: number): KeywordItem[] {
  const factor = total / 24892;

  return baseKeywords.map((keyword) => ({
    ...keyword,
    value: Math.round(keyword.value * factor),
  }));
}

export const emergingTopics: EmergingTopic[] = [
  {
    title: "Mobile Logout",
    change: "+140%",
    badge: "Emerging",
    tone: "danger",
    description: "Users on iOS report unexpected session timeouts when switching between apps.",
    icon: "fa-solid fa-arrow-trend-up",
  },
  {
    title: "Onboarding Flow",
    change: "+92%",
    badge: "Top Delight",
    tone: "success",
    description:
      "New users praise the guided tutorial and a much faster time to first value.",
    icon: "fa-solid fa-arrow-trend-up",
  },
  {
    title: "Payment Experience",
    change: "+68%",
    badge: "Watchlist",
    tone: "warning",
    description:
      "Checkout feels smoother overall, though some customers are confused by invoice formats.",
    icon: "fa-solid fa-arrow-trend-up",
  },
];

export const insightItems: InsightItem[] = [
  {
    tag: "Onboarding · Praise",
    confidence: 97,
    title: "Customers consistently praise the smooth onboarding experience.",
    metric: "+18%",
    metricLabel: "positive mentions",
    description:
      "Customers love the guided setup experience. Mentions of “easy onboarding” increased significantly this month.",
    action: "Highlight the guided tutorial in marketing and replicate it for new features.",
    tone: "success",
    icon: "fa-solid fa-heart",
  },
  {
    tag: "Mobile · Risk",
    confidence: 94,
    title: "Mobile session timeouts are becoming a growing concern.",
    metric: "+140%",
    metricLabel: "negative mentions",
    description:
      "Logout issues on mobile are driving frustration, with Android users reporting the highest impact.",
    action: "Extend mobile session duration and add silent token refresh.",
    tone: "danger",
    icon: "fa-solid fa-triangle-exclamation",
  },
  {
    tag: "Support · Correlation",
    confidence: 96,
    title: "Fast customer support is strongly linked to positive sentiment.",
    metric: "+9%",
    metricLabel: "stable upward trend",
    description:
      "Fast live chat responses correlate with higher satisfaction and stronger repeat feedback.",
    action: "Keep first-response time under 2 minutes and expand live chat hours.",
    tone: "info",
    icon: "fa-solid fa-link",
  },
];

export const sentimentBreakdownRows: SentimentBreakdownRow[] = [
  {
    category: "Customer Support",
    icon: "fa-solid fa-headset",
    iconClasses: "bg-indigo-50 text-indigo-600",
    positive: 91,
    neutral: 6,
    negative: 3,
    volume: 6420,
    share: 26,
  },
  {
    category: "Product Quality",
    icon: "fa-solid fa-box-open",
    iconClasses: "bg-blue-50 text-blue-600",
    positive: 86,
    neutral: 9,
    negative: 5,
    volume: 5310,
    share: 21,
  },
  {
    category: "Delivery",
    icon: "fa-solid fa-truck-fast",
    iconClasses: "bg-emerald-50 text-emerald-600",
    positive: 78,
    neutral: 13,
    negative: 9,
    volume: 4870,
    share: 20,
  },
  {
    category: "Pricing",
    icon: "fa-solid fa-tag",
    iconClasses: "bg-amber-50 text-amber-600",
    positive: 71,
    neutral: 17,
    negative: 12,
    volume: 3940,
    share: 16,
  },
  {
    category: "User Experience",
    icon: "fa-solid fa-wand-magic-sparkles",
    iconClasses: "bg-violet-50 text-violet-600",
    positive: 82,
    neutral: 11,
    negative: 7,
    volume: 4352,
    share: 17,
  },
];

export const analyticsActivityRows: AnalyticsActivityRow[] = [
  {
    id: "AN-20481",
    topic: "Mobile app logout issue",
    category: "Product",
    sentiment: "Negative",
    confidence: 91,
    date: "Jun 12, 2025",
    source: "Mobile App",
    summary:
      "Customers report being logged out unexpectedly after the latest mobile release, especially on Android devices.",
    keywords: ["logout", "mobile app", "session"],
    action: "Prioritize a mobile session fix and notify affected customers once resolved.",
  },
  {
    id: "AN-20480",
    topic: "Smooth onboarding experience",
    category: "Product",
    sentiment: "Positive",
    confidence: 97,
    date: "Jun 12, 2025",
    source: "Web App",
    summary:
      "New customers describe the guided onboarding flow as simple, clear and quick to complete.",
    keywords: ["onboarding", "setup", "guided flow"],
    action: "Keep the current onboarding sequence and feature it in acquisition campaigns.",
  },
  {
    id: "AN-20479",
    topic: "Delivery time expectations",
    category: "Service",
    sentiment: "Neutral",
    confidence: 88,
    date: "Jun 11, 2025",
    source: "Email",
    summary:
      "Customers want clearer delivery estimates and proactive updates when timelines change.",
    keywords: ["delivery", "timeline", "updates"],
    action: "Add clearer delivery estimates and automated status updates.",
  },
  {
    id: "AN-20478",
    topic: "Fast live chat support",
    category: "Customer Support",
    sentiment: "Positive",
    confidence: 96,
    date: "Jun 11, 2025",
    source: "Live Chat",
    summary:
      "Customers appreciate quick first responses and helpful resolutions from the support team.",
    keywords: ["live chat", "response time", "support"],
    action: "Maintain current response-time targets and share the support SLA publicly.",
  },
  {
    id: "AN-20477",
    topic: "Payment checkout confusion",
    category: "Product",
    sentiment: "Negative",
    confidence: 89,
    date: "Jun 10, 2025",
    source: "Web App",
    summary:
      "Users are unsure which payment method was selected during checkout and abandon the flow.",
    keywords: ["checkout", "payment", "confusion"],
    action: "Simplify payment selection and add a clear confirmation step before purchase.",
  },
  {
    id: "AN-20476",
    topic: "Pricing plan clarity",
    category: "Product",
    sentiment: "Neutral",
    confidence: 92,
    date: "Jun 10, 2025",
    source: "Survey",
    summary:
      "Customers understand the plans but want more detail about feature limits and upgrade paths.",
    keywords: ["pricing", "plans", "features"],
    action: "Add a feature comparison table and clarify upgrade limits on the pricing page.",
  },
];
