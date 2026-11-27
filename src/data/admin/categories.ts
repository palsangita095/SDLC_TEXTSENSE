import {
  categoryColorOptions,
  categoryIconOptions,
  type CategoryIconId,
} from "@/data/admin/categoryModal";
import type { CategoryRecord } from "@/type/type/admin.type";

export type CategoryStatus = "Active" | "Inactive";

export type CategorySort = "most-feedback" | "newest" | "name-asc";

export interface FeedbackCategory {
  id: number;
  name: string;
  description: string;
  icon: CategoryIconId;
  color: string;
  feedbackCount: number;
  needsReview: number;
  status: CategoryStatus;
  createdAt: string;
}

export interface CategoryFormInput {
  name: string;
  description: string;
  icon: CategoryIconId;
  color: string;
  status: CategoryStatus;
}

export const CATEGORY_PAGE_SIZE = 7;

export const categoryStatusOptions: {
  value: CategoryStatus | "all";
  label: string;
}[] = [
  { value: "all", label: "All Status" },
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
];

export const categorySortOptions: { value: CategorySort; label: string }[] = [
  { value: "most-feedback", label: "Most Feedback" },
  { value: "newest", label: "Newest First" },
  { value: "name-asc", label: "Name (A-Z)" },
];

const categoryAppearanceHints: {
  matches: string[];
  icon: CategoryIconId;
  color: string;
}[] = [
  { matches: ["support", "service", "help"], icon: "headset", color: "#2563EB" },
  { matches: ["quality", "product"], icon: "box", color: "#16A34A" },
  { matches: ["delivery", "shipping", "logistics"], icon: "truck-fast", color: "#CA8A04" },
  { matches: ["price", "pricing", "payment", "billing"], icon: "credit-card", color: "#9333EA" },
  { matches: ["website", "web", "app", "experience"], icon: "desktop", color: "#0D9488" },
  { matches: ["refund", "return"], icon: "rotate-left", color: "#DC2626" },
  { matches: ["feature", "request", "idea"], icon: "lightbulb", color: "#DB2777" },
  { matches: ["technical", "bug", "issue", "error"], icon: "bug", color: "#EA580C" },
  { matches: ["account", "access", "security", "login"], icon: "user-shield", color: "#4F46E5" },
  { matches: ["onboarding", "setup"], icon: "rocket", color: "#0891B2" },
  { matches: ["integration", "connector"], icon: "plug", color: "#7C3AED" },
];

function resolveCategoryAppearance(record: CategoryRecord): {
  icon: CategoryIconId;
  color: string;
} {
  const name = record.name.toLowerCase();
  const hint = categoryAppearanceHints.find((entry) =>
    entry.matches.some((match) => name.includes(match)),
  );

  if (hint) {
    return { icon: hint.icon, color: hint.color };
  }

  const index = Math.abs(record.id - 1) % categoryIconOptions.length;

  return {
    icon: categoryIconOptions[index].id,
    color: categoryColorOptions[index % categoryColorOptions.length].value,
  };
}

export function mapCategoryRecord(record: CategoryRecord): FeedbackCategory {
  const appearance = resolveCategoryAppearance(record);

  return {
    id: record.id,
    name: record.name,
    description: record.description ?? "",
    icon: appearance.icon,
    color: appearance.color,
    feedbackCount: record.feedback_count ?? 0,
    needsReview: record.needs_review_count ?? 0,
    status: record.active ? "Active" : "Inactive",
    createdAt: record.created_at.slice(0, 10),
  };
}

export const initialCategories: FeedbackCategory[] = [
  {
    id: 1,
    name: "Customer Support",
    description:
      "Questions, complaints, and support interactions with the customer success team.",
    icon: "headset",
    color: "#2563EB",
    feedbackCount: 142,
    needsReview: 12,
    status: "Active",
    createdAt: "2025-08-12",
  },
  {
    id: 2,
    name: "Product Quality",
    description:
      "Feedback about product reliability, performance, and overall quality.",
    icon: "box",
    color: "#16A34A",
    feedbackCount: 98,
    needsReview: 7,
    status: "Active",
    createdAt: "2025-09-03",
  },
  {
    id: 3,
    name: "Delivery & Shipping",
    description:
      "Shipping speed, tracking visibility, packaging, and delivery experience.",
    icon: "truck-fast",
    color: "#CA8A04",
    feedbackCount: 76,
    needsReview: 5,
    status: "Active",
    createdAt: "2025-09-21",
  },
  {
    id: 4,
    name: "Pricing & Payments",
    description:
      "Pricing clarity, invoices, payment methods, and billing issues.",
    icon: "credit-card",
    color: "#9333EA",
    feedbackCount: 64,
    needsReview: 4,
    status: "Active",
    createdAt: "2025-10-04",
  },
  {
    id: 5,
    name: "Website Experience",
    description:
      "Navigation, accessibility, and usability feedback across the website.",
    icon: "desktop",
    color: "#0D9488",
    feedbackCount: 55,
    needsReview: 6,
    status: "Active",
    createdAt: "2025-10-18",
  },
  {
    id: 6,
    name: "Refunds & Returns",
    description:
      "Return requests, refund timelines, and policy questions.",
    icon: "rotate-left",
    color: "#DC2626",
    feedbackCount: 41,
    needsReview: 3,
    status: "Inactive",
    createdAt: "2025-11-02",
  },
  {
    id: 7,
    name: "General Feedback",
    description:
      "Broad suggestions and comments that do not fit another category.",
    icon: "comment-dots",
    color: "#475569",
    feedbackCount: 23,
    needsReview: 2,
    status: "Active",
    createdAt: "2025-11-19",
  },
  {
    id: 8,
    name: "Feature Requests",
    description:
      "Ideas and requests for new capabilities or product improvements.",
    icon: "lightbulb",
    color: "#DB2777",
    feedbackCount: 37,
    needsReview: 4,
    status: "Active",
    createdAt: "2025-12-05",
  },
  {
    id: 9,
    name: "Technical Issues",
    description:
      "Bugs, errors, outages, and other technical problems.",
    icon: "bug",
    color: "#EA580C",
    feedbackCount: 29,
    needsReview: 3,
    status: "Active",
    createdAt: "2025-12-18",
  },
  {
    id: 10,
    name: "Account & Access",
    description:
      "Sign-in, permissions, profile settings, and account security.",
    icon: "user-shield",
    color: "#4F46E5",
    feedbackCount: 18,
    needsReview: 0,
    status: "Active",
    createdAt: "2026-01-09",
  },
  {
    id: 11,
    name: "Onboarding",
    description:
      "First-time setup, activation, and early product education.",
    icon: "rocket",
    color: "#0891B2",
    feedbackCount: 14,
    needsReview: 1,
    status: "Active",
    createdAt: "2026-01-27",
  },
  {
    id: 12,
    name: "Integrations",
    description:
      "Connectors, imports, exports, and third-party platform support.",
    icon: "plug",
    color: "#7C3AED",
    feedbackCount: 9,
    needsReview: 1,
    status: "Inactive",
    createdAt: "2026-02-11",
  },
];

const monthAbbreviations = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatCategoryDate(isoDate: string): string {
  const [year, month, day] = isoDate.slice(0, 10).split("-");
  if (!year || !month || !day) return isoDate;

  return `${monthAbbreviations[Number(month) - 1]} ${day}, ${year}`;
}

export function sortCategories(
  categories: FeedbackCategory[],
  sort: CategorySort,
): FeedbackCategory[] {
  return [...categories].sort((first, second) => {
    if (sort === "newest") {
      return second.createdAt.localeCompare(first.createdAt);
    }

    if (sort === "name-asc") {
      return first.name.localeCompare(second.name);
    }

    return second.feedbackCount - first.feedbackCount;
  });
}

export function buildCategory(
  input: CategoryFormInput,
  categories: FeedbackCategory[],
): FeedbackCategory {
  return {
    id: Math.max(0, ...categories.map((category) => category.id)) + 1,
    name: input.name.trim(),
    description: input.description.trim(),
    icon: input.icon,
    color: input.color,
    feedbackCount: 0,
    needsReview: 0,
    status: input.status,
    createdAt: new Date().toISOString().slice(0, 10),
  };
}
