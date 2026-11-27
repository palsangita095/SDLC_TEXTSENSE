import type { Metadata } from "next";
import ArticleManagement from "@/components/admin/articles/ArticleManagement";

export const metadata: Metadata = {
  title: "Content & Articles | TEXTSENSE",
};

export default function ArticlesPage() {
  return (
    <main
      id="articles"
      className="container-full min-h-screen bg-[#F6F7FB] px-4 py-6 sm:px-5 lg:px-8">
      <ArticleManagement />
    </main>
  );
}
