import type { Metadata } from "next";
import CreateContentPage from "@/components/admin/content/CreateContentPage";

export const metadata: Metadata = {
  title: "Create New Content | TEXTSENSE",
};

export default function CreateArticlePage() {
  return (
    <main className="min-w-0 bg-[#F8FAFC] px-4 py-6 md:px-6 lg:px-8">
      <CreateContentPage />
    </main>
  );
}
