import type {
  ContentCategory,
  ContentType,
} from "@/type/type/contentManagement.type";

export type CreateContentStatus = "Draft" | "Published" | "Scheduled";

export interface CreateContentFormValues {
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  type: ContentType | "";
  category: ContentCategory | "";
  author: string;
  tags: string;
  status: CreateContentStatus;
  publishDate: string;
  publishTime: string;
  scheduledPublishing: boolean;
  featured: boolean;
  displayOnWebsite: boolean;
  seoTitle: string;
  metaDescription: string;
  focusKeyword: string;
}

export type CreateContentErrorField =
  | "title"
  | "type"
  | "category"
  | "author"
  | "content"
  | "publishDate"
  | "publishTime";

export type CreateContentErrors = Partial<
  Record<CreateContentErrorField, string>
>;

export type CreateContentProgressState =
  | "inProgress"
  | "draft"
  | "scheduled"
  | "published";
