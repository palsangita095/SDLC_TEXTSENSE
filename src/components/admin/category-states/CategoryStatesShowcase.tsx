import ShowcaseNavbar from "@/components/admin/modal/ShowcaseNavbar";
import CategoryEmptySearchSection from "./CategoryEmptySearchSection";
import CategoryErrorLoadSection from "./CategoryErrorLoadSection";
import CategoryLoadingSkeletonSection from "./CategoryLoadingSkeletonSection";

export default function CategoryStatesShowcase() {
  return (
    <div className="font-inter min-h-screen bg-[#f6f7fc] text-[#151b2b]">
      <ShowcaseNavbar />

      <main className="mx-auto w-full max-w-[1300px] px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <section className="mb-14 text-center sm:mb-16">
          <div className="mb-3 flex items-center justify-center">
            <div className="mr-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#4538d5] text-white">
              <i className="fa-solid fa-wand-magic-sparkles"></i>
            </div>

            <span className="text-sm font-extrabold sm:text-base">TEXTSENSE</span>
          </div>

          <h1 className="mb-3 text-2xl font-extrabold sm:text-3xl md:text-4xl">
            Categories – Loading, Empty &amp; Error States
          </h1>

          <p className="text-sm text-[#71809c] sm:text-base">
            Three system states for the Categories Management table
          </p>
        </section>

        <CategoryLoadingSkeletonSection />
        <CategoryEmptySearchSection />
        <CategoryErrorLoadSection />
      </main>
    </div>
  );
}
