import type { Metadata } from "next";
import CategoryDetailShowcase from "@/components/admin/category-detail/CategoryDetailShowcase";

export const metadata: Metadata = {
  title: "Category Detail & Delete Confirmation | TEXTSENSE",
};

export default function CategoryDetailPage() {
  return <CategoryDetailShowcase />;
}
