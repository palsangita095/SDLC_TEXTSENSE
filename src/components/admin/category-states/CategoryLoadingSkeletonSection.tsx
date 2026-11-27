import { categorySkeletonRows } from "@/data/admin/categoryStates";
import CategoryStateSectionHeading from "./CategoryStateSectionHeading";
import CategoryStateTableHeader from "./CategoryStateTableHeader";

export default function CategoryLoadingSkeletonSection() {
  return (
    <section className="mb-16">
      <CategoryStateSectionHeading marker="1" title="Loading – skeleton" />

      <div className="-mx-2 mb-4 flex flex-wrap">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="mb-4 w-full px-2 sm:w-1/2 xl:mb-0 xl:w-1/4">
            <div className="flex h-[100px] items-center rounded-2xl border border-[#e1e4eb] bg-white p-5 shadow-sm">
              <div className="skeleton mr-4 h-12 w-12 shrink-0 rounded-xl bg-gray-200"></div>

              <div className="flex-1">
                <div className="skeleton mb-2 h-3.5 w-28 max-w-full rounded-full bg-gray-200"></div>
                <div className="skeleton h-6 w-14 rounded-full bg-gray-200"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        aria-busy="true"
        className="rounded-2xl border border-[#e1e4eb] bg-white p-4 shadow-sm sm:p-7">
        <span className="sr-only">Loading categories...</span>

        <div className="mb-5">
          <div className="skeleton mb-2 h-5 w-40 rounded-md bg-gray-200"></div>
          <div className="skeleton h-3 w-64 max-w-full rounded-md bg-gray-200"></div>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[850px]">
            <CategoryStateTableHeader />

            {categorySkeletonRows.map((row, index) => (
              <div
                key={index}
                className={`flex items-center border-b border-gray-200 px-3 py-4 ${
                  index === categorySkeletonRows.length - 1 ? "border-b-0" : ""
                }`}>
                <div className="w-[20%]">
                  <div
                    className={`skeleton h-4 rounded-full bg-gray-200 ${row.nameWidthClass}`}></div>
                </div>

                <div className="w-[25%]">
                  <div
                    className={`skeleton h-4 rounded-full bg-gray-200 ${row.descriptionWidthClass}`}></div>
                </div>

                <div className="flex w-[14%] items-center">
                  <div className="skeleton mr-3 h-10 w-10 rounded-xl bg-gray-200"></div>
                  <div className="skeleton h-3 w-3 rounded-full bg-gray-200"></div>
                </div>

                <div className="w-[12%]">
                  <div className="skeleton h-6 w-14 rounded-full bg-gray-200"></div>
                </div>

                <div className="w-[11%]">
                  <div className="skeleton h-6 w-20 rounded-full bg-gray-200"></div>
                </div>

                <div className="w-[13%]">
                  <div className="skeleton h-3.5 w-24 rounded-full bg-gray-200"></div>
                </div>

                <div className="flex w-[5%] justify-end">
                  <div className="skeleton h-9 w-9 rounded-xl bg-gray-200"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
