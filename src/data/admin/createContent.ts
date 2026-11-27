import type { ContentCategory } from "@/type/type/contentManagement.type";
import type { CreateContentFormValues } from "@/type/type/createContent.type";

export const createContentCategoryOptions: ContentCategory[] = [
  "AI & Analytics",
  "Feedback",
  "Best Practices",
  "Support",
  "Getting Started",
];

export const createContentDefaultValues: CreateContentFormValues = {
  title: "",
  slug: "",
  description: "",
  coverImage: "",
  type: "",
  category: "",
  author: "",
  tags: "",
  status: "Draft",
  publishDate: "",
  publishTime: "",
  scheduledPublishing: false,
  featured: false,
  displayOnWebsite: true,
  seoTitle: "",
  metaDescription: "",
  focusKeyword: "",
};

export const createContentMaxTitleLength = 100;

export const createContentMaxDescriptionLength = 250;

export const createContentMaxCoverImageBytes = 2 * 1024 * 1024;

export const createContentDefaultEditorHtml = `
  <h2 class="mb-3 text-xl font-bold">What is sentiment analysis?</h2>
  <p class="mb-5">
    Sentiment analysis is the process of identifying opinions and emotions from customer feedback.
    It helps businesses understand customer experiences.
  </p>
  <h2 class="mb-3 text-lg font-bold">How TEXTSENSE scores feedback</h2>
  <p class="mb-4">
    TEXTSENSE uses AI and NLP technology to analyze customer feedback and generate useful insights.
  </p>
  <ul class="mb-4 list-disc pl-6">
    <li>Positive sentiment detection</li>
    <li>Negative sentiment detection</li>
    <li>Keyword extraction</li>
    <li>Customer feedback classification</li>
  </ul>
  <blockquote class="border-l-4 border-indigo-500 pl-4 italic text-[#64748B]">
    Get valuable insights from customer feedback.
  </blockquote>
`.trim();
