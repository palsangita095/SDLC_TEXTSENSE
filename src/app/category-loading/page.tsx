import type { Metadata } from "next";
import CategoryStatesShowcase from "@/components/admin/category-states/CategoryStatesShowcase";

export const metadata: Metadata = {
  title: "Categories – Loading, Empty & Error States | TEXTSENSE",
};

export default function CategoryLoadingStatesPage() {
  return <CategoryStatesShowcase />;
}
