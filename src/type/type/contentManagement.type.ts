export type ContentType = "Article" | "Help Guide" | "FAQ" | "Announcement";

export type ContentStatus = "Published" | "Draft" | "Scheduled" | "Archived";

export type ContentCategory =
  | "Getting Started"
  | "AI & Analytics"
  | "Feedback"
  | "Best Practices"
  | "Support";

export type ContentSort = "newest" | "oldest" | "az" | "za";

export interface ContentRecord {
  id: number;
  title: string;
  subtitle: string;
  type: ContentType;
  category: ContentCategory;
  author: string;
  authorAvatar?: string;
  authorInitials?: string;
  authorAvatarBg?: string;
  authorAvatarColor?: string;
  status: ContentStatus;
  lastUpdated: string;
  publishDate: string | null;
  content: string;
  needsReview?: boolean;
  slug?: string;
  tags?: string[];
  coverImage?: string;
  publishTime?: string;
  scheduledPublishing?: boolean;
  featured?: boolean;
  displayOnWebsite?: boolean;
  seoTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  contentHtml?: string;
}

export interface ContentFormInput {
  title: string;
  subtitle: string;
  type: ContentType;
  category: ContentCategory;
  author: string;
  status: ContentStatus;
  publishDate: string;
  content: string;
  slug?: string;
  tags?: string[];
  coverImage?: string;
  publishTime?: string;
  scheduledPublishing?: boolean;
  featured?: boolean;
  displayOnWebsite?: boolean;
  seoTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  contentHtml?: string;
}

export interface ContentStats {
  total: number;
  published: number;
  drafts: number;
  scheduled: number;
  publishedPercent: number;
  needsReview: number;
}

export interface AuthorDisplay {
  avatar?: string;
  initials: string;
  avatarBg: string;
  avatarColor: string;
}
