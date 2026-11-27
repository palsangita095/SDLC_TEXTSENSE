"use client";

import ShowcaseNavbar from "@/components/admin/modal/ShowcaseNavbar";
import CategoryDetailCard from "./CategoryDetailCard";
import CategoryDetailSectionHeading from "./CategoryDetailSectionHeading";
import DeleteCategoryEmptyCard from "./DeleteCategoryEmptyCard";
import DeleteCategoryWithFeedbackCard from "./DeleteCategoryWithFeedbackCard";
import DeleteToastsCard from "./DeleteToastsCard";

export default function CategoryDetailShowcase() {
  const focusDeleteFlow = () => {
    document
      .getElementById("delete-feedback-demo")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="font-inter min-h-screen bg-[#f7f8fc] text-[#151b2b]">
      <ShowcaseNavbar />

      <main className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <header className="mb-8">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[2px] text-[#4338CA]">
            TEXTSENSE · CATEGORIES
          </p>

          <h1 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
            Category Detail &amp; Delete Confirmation
          </h1>

          <p className="mt-2 text-sm text-[#71809b] sm:text-base">
            Category insight panel and the delete flows for empty and in-use
            categories.
          </p>
        </header>

        <section className="-mx-3 flex flex-wrap">
          <section className="mb-8 w-full px-3 lg:mb-0 lg:w-3/5">
            <CategoryDetailSectionHeading
              marker="1"
              markerClasses="bg-[#4938d4]"
              title="Category Detail"
            />

            <CategoryDetailCard onDelete={focusDeleteFlow} />
          </section>

          <section className="w-full px-3 lg:w-2/5">
            <DeleteCategoryEmptyCard />
            <DeleteCategoryWithFeedbackCard />
            <DeleteToastsCard />
          </section>
        </section>
      </main>
    </div>
  );
}
