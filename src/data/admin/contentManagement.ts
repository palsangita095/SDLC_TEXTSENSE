import type {
  AuthorDisplay,
  ContentCategory,
  ContentRecord,
  ContentSort,
  ContentStats,
  ContentStatus,
  ContentType,
} from "@/type/type/contentManagement.type";

export const CONTENT_PAGE_SIZE = 10;

export const CONTENT_ROWS_PER_PAGE_OPTIONS = [10, 20, 50];

export const contentTypeOptions: ContentType[] = [
  "Article",
  "Help Guide",
  "FAQ",
  "Announcement",
];

export const contentStatusOptions: ContentStatus[] = [
  "Published",
  "Draft",
  "Scheduled",
  "Archived",
];

export const contentCategoryOptions: ContentCategory[] = [
  "Getting Started",
  "AI & Analytics",
  "Feedback",
  "Best Practices",
  "Support",
];

export const contentAuthorOptions = [
  "Sarah Johnson",
  "Michael Chen",
  "Emily Davis",
  "David Wilson",
  "Priya Patel",
];

export const contentSortOptions: { value: ContentSort; label: string }[] = [
  { value: "newest", label: "Recently Updated" },
  { value: "oldest", label: "Oldest Updated" },
  { value: "az", label: "Title A-Z" },
  { value: "za", label: "Title Z-A" },
];

export const contentTypeStyles: Record<
  ContentType,
  { icon: string; iconText: string; labelText: string }
> = {
  Article: {
    icon: "fa-regular fa-file-lines",
    iconText: "text-[#6366F1]",
    labelText: "text-[#6366F1]",
  },
  "Help Guide": {
    icon: "fa-regular fa-file-lines",
    iconText: "text-[#0D9488]",
    labelText: "text-[#0D9488]",
  },
  FAQ: {
    icon: "fa-regular fa-file-lines",
    iconText: "text-[#D69A35]",
    labelText: "text-[#D69A35]",
  },
  Announcement: {
    icon: "fa-regular fa-file-lines",
    iconText: "text-[#E87979]",
    labelText: "text-[#DC6262]",
  },
};

export const contentStatusStyles: Record<ContentStatus, { text: string }> = {
  Published: { text: "text-[#16A34A]" },
  Draft: { text: "text-[#64748B]" },
  Scheduled: { text: "text-[#2563EB]" },
  Archived: { text: "text-[#64748B]" },
};

export const contentAuthorProfiles: Record<string, AuthorDisplay> = {
  "Sarah Johnson": {
    avatar: "/assets/images/auth/profile-1.jpg",
    initials: "SJ",
    avatarBg: "bg-[#FCE7F3]",
    avatarColor: "text-[#BE185D]",
  },
  "Michael Chen": {
    avatar: "/assets/images/auth/profile-2.jpg",
    initials: "MC",
    avatarBg: "bg-[#DBEAFE]",
    avatarColor: "text-[#2563EB]",
  },
  "Emily Davis": {
    avatar: "/assets/images/auth/profile-3.jpg",
    initials: "ED",
    avatarBg: "bg-[#DCFCE7]",
    avatarColor: "text-[#15803D]",
  },
  "David Wilson": {
    avatar: "/assets/images/auth/profile-1.jpg",
    initials: "DW",
    avatarBg: "bg-[#FEF3C7]",
    avatarColor: "text-[#B45309]",
  },
  "Priya Patel": {
    avatar: "/assets/images/auth/profile-2.jpg",
    initials: "PP",
    avatarBg: "bg-[#EDE9FE]",
    avatarColor: "text-[#6D28D9]",
  },
};

function getInitials(name: string): string {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

  return initials || "TS";
}

export function getAuthorDisplay(
  record: Pick<
    ContentRecord,
    "author" | "authorAvatar" | "authorInitials" | "authorAvatarBg" | "authorAvatarColor"
  >,
): AuthorDisplay {
  const profile: AuthorDisplay = contentAuthorProfiles[record.author] ?? {
    initials: getInitials(record.author),
    avatarBg: "bg-[#FCE7F3]",
    avatarColor: "text-[#BE185D]",
  };
  const hasCustomAvatar = Boolean(
    record.authorInitials ||
      record.authorAvatarBg ||
      record.authorAvatarColor,
  );

  return {
    avatar: record.authorAvatar ?? (hasCustomAvatar ? undefined : profile.avatar),
    initials: record.authorInitials ?? profile.initials,
    avatarBg: record.authorAvatarBg ?? profile.avatarBg,
    avatarColor: record.authorAvatarColor ?? profile.avatarColor,
  };
}

const contentDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  year: "numeric",
});

function parseContentDate(value: string): Date | null {
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (dateOnly) {
    const [, year, month, day] = dateOnly;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

export function slugifyContentTitle(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatContentDate(value: string | null | undefined): string {
  if (!value) return "-";

  const date = parseContentDate(value);

  return date ? contentDateFormatter.format(date) : "-";
}

export function toContentDateInput(value: string | null | undefined): string {
  if (!value) return "";

  return value.slice(0, 10);
}

export function todayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function sortContentRecords(
  records: ContentRecord[],
  sort: ContentSort,
): ContentRecord[] {
  const sorted = [...records];
  const time = (value: string) => parseContentDate(value)?.getTime() ?? 0;

  switch (sort) {
    case "oldest":
      return sorted.sort(
        (first, second) =>
          time(first.lastUpdated) - time(second.lastUpdated) ||
          first.id - second.id,
      );
    case "az":
      return sorted.sort((first, second) =>
        first.title.localeCompare(second.title),
      );
    case "za":
      return sorted.sort((first, second) =>
        second.title.localeCompare(first.title),
      );
    default:
      return sorted.sort(
        (first, second) =>
          time(second.lastUpdated) - time(first.lastUpdated) ||
          second.id - first.id,
      );
  }
}

export function getContentStats(records: ContentRecord[]): ContentStats {
  const active = records.filter((record) => record.status !== "Archived");
  const published = active.filter(
    (record) => record.status === "Published",
  ).length;
  const drafts = active.filter((record) => record.status === "Draft").length;
  const scheduled = active.filter(
    (record) => record.status === "Scheduled",
  ).length;
  const needsReview = records.filter(
    (record) => record.status === "Draft" && record.needsReview,
  ).length;

  return {
    total: active.length,
    published,
    drafts,
    scheduled,
    publishedPercent:
      active.length === 0 ? 0 : Math.round((published / active.length) * 100),
    needsReview,
  };
}

const subtitleByType: Record<ContentType, string> = {
  Article: "Insights and guidance for your team",
  "Help Guide": "Step-by-step guidance for your workspace",
  FAQ: "Quick answers to common questions",
  Announcement: "Product updates and announcements",
};

function defaultContent(title: string): string {
  return `${title} is part of the TEXTSENSE content library. Use this space to share guidance, product updates, and customer insights with your team.`;
}

interface SeedOptions {
  subtitle?: string;
  content?: string;
  needsReview?: boolean;
  authorAvatar?: string;
  authorInitials?: string;
  authorAvatarBg?: string;
  authorAvatarColor?: string;
}

function makeRecord(
  id: number,
  title: string,
  type: ContentType,
  category: ContentCategory,
  author: string,
  status: ContentStatus,
  lastUpdated: string,
  publishDate: string | null,
  options: SeedOptions = {},
): ContentRecord {
  return {
    id,
    title,
    subtitle: options.subtitle ?? subtitleByType[type],
    type,
    category,
    author,
    authorAvatar: options.authorAvatar,
    authorInitials: options.authorInitials,
    authorAvatarBg: options.authorAvatarBg,
    authorAvatarColor: options.authorAvatarColor,
    status,
    lastUpdated,
    publishDate,
    content: options.content ?? defaultContent(title),
    needsReview: options.needsReview ?? false,
  };
}

export const initialContentRecords: ContentRecord[] = [
  makeRecord(
    1,
    "Getting Started with TEXTSENSE",
    "Help Guide",
    "Getting Started",
    "Sarah Johnson",
    "Published",
    "2025-03-12",
    "2025-01-08",
    {
      subtitle: "Set up your workspace in minutes",
      authorAvatar: "/assets/images/auth/profile-1.jpg",
      content:
        "TEXTSENSE helps teams collect, organize, and understand customer feedback in one workspace. This guide walks through creating your account, connecting your first feedback source, and inviting teammates.",
    },
  ),
  makeRecord(
    2,
    "Understanding AI Sentiment Analysis",
    "Article",
    "AI & Analytics",
    "Michael Chen",
    "Published",
    "2025-03-10",
    "2025-01-22",
    {
      subtitle: "How scores and topics are calculated",
      authorAvatar: "/assets/images/auth/profile-2.jpg",
      content:
        "Sentiment analysis combines natural language processing with your feedback data to estimate whether a message is positive, neutral, or negative. This article explains how scores, confidence, and topics are produced.",
    },
  ),
  makeRecord(
    3,
    "How to Submit Customer Feedback",
    "Help Guide",
    "Feedback",
    "Emily Davis",
    "Published",
    "2025-03-08",
    "2025-02-03",
    {
      subtitle: "Step-by-step submission walkthrough",
      authorAvatar: "/assets/images/auth/profile-3.jpg",
      content:
        "Customers can share feedback from the dashboard, email, or a connected support channel. Follow these steps to submit feedback on behalf of a customer and confirm it was analyzed correctly.",
    },
  ),
  makeRecord(
    4,
    "Understanding Feedback Categories",
    "Article",
    "Feedback",
    "David Wilson",
    "Draft",
    "2025-03-06",
    null,
    {
      subtitle: "Organizing feedback with tags",
      authorAvatar: "/assets/images/auth/profile-1.jpg",
      content:
        "Categories keep feedback organized and make reporting easier. Learn how to create categories, apply tags, and move feedback between categories without losing history.",
    },
  ),
  makeRecord(
    5,
    "Improving Customer Experience with Feedback Insights",
    "Article",
    "Best Practices",
    "Priya Patel",
    "Scheduled",
    "2025-03-05",
    "2025-03-14",
    {
      subtitle: "Turning insights into action",
      authorAvatar: "/assets/images/auth/profile-2.jpg",
      content:
        "Feedback is most useful when it leads to action. This article explains how to review trends, prioritize themes, and share insights with the teams responsible for customer experience.",
    },
  ),
  makeRecord(
    6,
    "Frequently Asked Questions",
    "FAQ",
    "Support",
    "Sarah Johnson",
    "Published",
    "2025-03-02",
    "2024-12-15",
    {
      subtitle: "Quick answers to common questions",
      authorInitials: "SJ",
      authorAvatarBg: "bg-[#EDE9FE]",
      authorAvatarColor: "text-[#6D28D9]",
      content:
        "Find quick answers to the questions customers ask most often about setup, feedback collection, reporting, and account access.",
    },
  ),
  makeRecord(
    7,
    "Managing Customer Feedback Effectively",
    "Announcement",
    "Best Practices",
    "Michael Chen",
    "Archived",
    "2025-02-28",
    null,
    {
      subtitle: "Product updates and announcements",
      authorInitials: "MC",
      authorAvatarBg: "bg-[#DBEAFE]",
      authorAvatarColor: "text-[#2563EB]",
      content:
        "Keep customers informed about product changes, new features, and process improvements. This announcement template shows how to structure clear, useful updates.",
    },
  ),
  makeRecord(
    8,
    "Writing Effective Feedback Surveys",
    "Help Guide",
    "Best Practices",
    "Emily Davis",
    "Published",
    "2025-02-27",
    "2025-01-12",
  ),
  makeRecord(
    9,
    "Understanding Sentiment Scores",
    "Article",
    "AI & Analytics",
    "Michael Chen",
    "Published",
    "2025-02-26",
    "2025-01-18",
  ),
  makeRecord(
    10,
    "Setting Up Feedback Categories",
    "Help Guide",
    "Getting Started",
    "Sarah Johnson",
    "Published",
    "2025-02-25",
    "2025-01-20",
  ),
  makeRecord(
    11,
    "Building a Customer Feedback Loop",
    "Article",
    "Best Practices",
    "Priya Patel",
    "Published",
    "2025-02-24",
    "2025-01-22",
  ),
  makeRecord(
    12,
    "Exporting Feedback Reports",
    "Help Guide",
    "Support",
    "David Wilson",
    "Published",
    "2025-02-23",
    "2025-01-25",
  ),
  makeRecord(
    13,
    "Keyword Extraction Explained",
    "Article",
    "AI & Analytics",
    "Emily Davis",
    "Published",
    "2025-02-22",
    "2025-01-28",
  ),
  makeRecord(
    14,
    "Best Practices for Tagging Feedback",
    "Article",
    "Best Practices",
    "Sarah Johnson",
    "Published",
    "2025-02-21",
    "2025-02-01",
  ),
  makeRecord(
    15,
    "Creating Custom Dashboards",
    "Help Guide",
    "Getting Started",
    "Michael Chen",
    "Published",
    "2025-02-20",
    "2025-02-02",
  ),
  makeRecord(
    16,
    "Understanding Feedback Trends",
    "Article",
    "AI & Analytics",
    "Priya Patel",
    "Published",
    "2025-02-19",
    "2025-02-03",
  ),
  makeRecord(
    17,
    "Managing Support Inbox Alerts",
    "Help Guide",
    "Support",
    "David Wilson",
    "Published",
    "2025-02-18",
    "2025-02-04",
  ),
  makeRecord(
    18,
    "Writing Helpful Release Notes",
    "Announcement",
    "Best Practices",
    "Emily Davis",
    "Published",
    "2025-02-17",
    "2025-02-05",
  ),
  makeRecord(
    19,
    "How Sentiment Categories Work",
    "FAQ",
    "AI & Analytics",
    "Sarah Johnson",
    "Published",
    "2025-02-16",
    "2025-02-06",
  ),
  makeRecord(
    20,
    "Setting Notification Preferences",
    "Help Guide",
    "Getting Started",
    "Michael Chen",
    "Published",
    "2025-02-15",
    "2025-02-07",
  ),
  makeRecord(
    21,
    "Reviewing Negative Feedback",
    "Article",
    "Feedback",
    "Priya Patel",
    "Published",
    "2025-02-14",
    "2025-02-08",
  ),
  makeRecord(
    22,
    "Creating Saved Report Views",
    "Help Guide",
    "Support",
    "David Wilson",
    "Published",
    "2025-02-13",
    "2025-02-09",
  ),
  makeRecord(
    23,
    "Working with Topic Clusters",
    "Article",
    "AI & Analytics",
    "Emily Davis",
    "Published",
    "2025-02-12",
    "2025-02-10",
  ),
  makeRecord(
    24,
    "Product Update: Smarter Alerts",
    "Announcement",
    "Feedback",
    "Sarah Johnson",
    "Published",
    "2025-02-11",
    "2025-02-11",
  ),
  makeRecord(
    25,
    "Building a Feedback-Driven Roadmap",
    "Article",
    "Best Practices",
    "Michael Chen",
    "Published",
    "2025-02-10",
    "2025-02-12",
  ),
  makeRecord(
    26,
    "Answering Common Setup Questions",
    "FAQ",
    "Getting Started",
    "Priya Patel",
    "Published",
    "2025-02-09",
    "2025-02-13",
  ),
  makeRecord(
    27,
    "Segmenting Feedback by Source",
    "Help Guide",
    "Feedback",
    "David Wilson",
    "Published",
    "2025-02-08",
    "2025-02-14",
  ),
  makeRecord(
    28,
    "Planning Your First Feedback Campaign",
    "Article",
    "Getting Started",
    "Emily Davis",
    "Draft",
    "2025-02-07",
    null,
    { needsReview: true },
  ),
  makeRecord(
    29,
    "Using Feedback Tags Effectively",
    "Help Guide",
    "Best Practices",
    "Sarah Johnson",
    "Draft",
    "2025-02-06",
    null,
  ),
  makeRecord(
    30,
    "Customer Story: Better Insights",
    "Article",
    "Feedback",
    "Michael Chen",
    "Draft",
    "2025-02-05",
    null,
  ),
  makeRecord(
    31,
    "Quarterly Sentiment Review",
    "Article",
    "AI & Analytics",
    "Priya Patel",
    "Draft",
    "2025-02-04",
    null,
  ),
  makeRecord(
    32,
    "Support Workflow Updates",
    "Announcement",
    "Support",
    "David Wilson",
    "Draft",
    "2025-02-03",
    null,
  ),
  makeRecord(
    33,
    "Onboarding Checklist",
    "Help Guide",
    "Getting Started",
    "Emily Davis",
    "Draft",
    "2025-02-02",
    null,
  ),
  makeRecord(
    34,
    "Feedback Taxonomy Guide",
    "Article",
    "Best Practices",
    "Sarah Johnson",
    "Draft",
    "2025-02-01",
    null,
    { needsReview: true },
  ),
  makeRecord(
    35,
    "Upcoming: Sentiment Trends Webinar",
    "Announcement",
    "AI & Analytics",
    "Michael Chen",
    "Scheduled",
    "2025-01-31",
    "2025-03-18",
  ),
  makeRecord(
    36,
    "Upcoming: Customer Feedback Playbook",
    "Article",
    "Best Practices",
    "Priya Patel",
    "Scheduled",
    "2025-01-30",
    "2025-03-20",
  ),
  makeRecord(
    37,
    "Upcoming: Support Team AMA",
    "Announcement",
    "Support",
    "David Wilson",
    "Scheduled",
    "2025-01-29",
    "2025-03-24",
  ),
];
