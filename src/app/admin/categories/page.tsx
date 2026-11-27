import type { Metadata } from "next";
import CategoryManagement from "@/components/admin/categories/CategoryManagement";

export const metadata: Metadata = {
  title: "Categories Management | TEXTSENSE",
};

export default function CategoriesPage() {
  return (
    <main id="categories" className="w-full p-4 sm:p-6 lg:p-8">
      <CategoryManagement />
    </main>
  );
}
