import type { Metadata } from "next";
import { Suspense } from "react";
import FeedbackManagement from "@/components/admin/feedback/FeedbackManagement";

export const metadata: Metadata = {
  title: "Feedback Management | TEXTSENSE",
};

interface FeedbackPageProps {
  searchParams: Promise<{ category?: string | string[] }>;
}

async function FeedbackPageContent({
  searchParams,
}: FeedbackPageProps) {
  const params = await searchParams;
  const category = Array.isArray(params.category)
    ? params.category[0]
    : params.category;

  return <FeedbackManagement initialSearch={category ?? ""} />;
}

export default function FeedbackPage({ searchParams }: FeedbackPageProps) {
  return (
    <main className="relative min-w-0 flex-1 overflow-x-hidden px-4 pb-8 sm:px-6 lg:px-8">
      <div className="relative z-10">
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center gap-3 text-sm text-slate-500">
              <i className="fa-solid fa-spinner fa-spin text-blue-600"></i>
              Loading feedback...
            </div>
          }>
          <FeedbackPageContent searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
