"use client";

import { useState } from "react";

const categories = ["All", "Product", "Service", "Billing"] as const;

type Category = (typeof categories)[number];

const keywords: {
  rank: number;
  name: string;
  trend: string;
  trendClass: string;
  trendIcon: string;
  count: string;
  width: string;
  category: Exclude<Category, "All">;
}[] = [
  {
    rank: 1,
    name: "Delivery",
    trend: "+8%",
    trendClass: "text-[#059669]",
    trendIcon: "fa-arrow-trend-up",
    count: "1,842",
    width: "w-full",
    category: "Product",
  },
  {
    rank: 2,
    name: "Support",
    trend: "+3%",
    trendClass: "text-[#059669]",
    trendIcon: "fa-arrow-trend-up",
    count: "1,610",
    width: "w-[87.4%]",
    category: "Service",
  },
  {
    rank: 3,
    name: "Quality",
    trend: "0%",
    trendClass: "text-[#94A3B8]",
    trendIcon: "fa-minus",
    count: "1,288",
    width: "w-[69.9%]",
    category: "Product",
  },
  {
    rank: 4,
    name: "Price",
    trend: "-5%",
    trendClass: "text-[#F43F5E]",
    trendIcon: "fa-arrow-trend-down",
    count: "1,046",
    width: "w-[56.8%]",
    category: "Billing",
  },
];

const KeywordInsightsSection = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const visibleKeywords =
    activeCategory === "All"
      ? keywords
      : keywords.filter((keyword) => keyword.category === activeCategory);

  return (
    <section className="w-full bg-[#F7F8FC] py-16 sm:py-20 lg:py-[112px]">
      <div className="custom-container">
        <div className="flex flex-col items-center lg:flex-row">
          <div className="w-full lg:w-1/2 lg:pr-12">
            <p className="mb-4 text-xs font-bold tracking-[2px] text-[#4338CA] sm:text-sm">
              KEYWORD INSIGHTS
            </p>

            <h2 className="mb-6 max-w-[547px] text-[30px] leading-[1.2] font-bold tracking-[1px] text-[#151A35] sm:text-4xl lg:text-[40px]">
              Discover What Customers Talk About
            </h2>

            <p className="mb-9 max-w-[590px] text-base leading-8 text-[#52627C] sm:text-lg">
              Identify important words and phrases ranked by frequency and
              relevance to reveal emerging customer concerns.
            </p>

            <div>
              <div className="mb-5 flex items-center">
                <span className="mr-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4338CA]">
                  <i className="fa-solid fa-check text-xs"></i>
                </span>

                <p className="text-sm font-medium text-[#334155] sm:text-lg">
                  Frequency and relevance ranking
                </p>
              </div>

              <div className="mb-5 flex items-center">
                <span className="mr-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4338CA]">
                  <i className="fa-solid fa-check text-xs"></i>
                </span>

                <p className="text-sm font-medium text-[#334155] sm:text-lg">
                  Trending term detection
                </p>
              </div>

              <div className="flex items-center">
                <span className="mr-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4338CA]">
                  <i className="fa-solid fa-check text-xs"></i>
                </span>

                <p className="text-sm font-medium text-[#334155] sm:text-lg">
                  Keywords by category
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 w-full min-w-0 lg:mt-0 lg:w-1/2 lg:pl-5">
            <div className="w-full rounded-[26px] border border-[#EEF0FF] bg-white p-5 shadow-[0_20px_45px_rgba(15,23,42,0.08)] sm:p-7 lg:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between">
                <h3 className="text-xl font-bold text-[#151A35] sm:text-2xl">
                  Top Keywords
                </h3>

                <span className="mt-2 text-xs font-medium text-[#94A3B8] sm:mt-0 sm:text-sm">
                  Ranked by frequency
                </span>
              </div>

              <div className="mb-7 flex flex-wrap items-center">
                {categories.map((category) => {
                  const isActive = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`mb-2 mr-2 cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        isActive
                          ? "bg-[#4338CA] text-white"
                          : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E0E7FF]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {visibleKeywords.map((keyword, index) => (
                <div
                  key={keyword.name}
                  className={
                    index === visibleKeywords.length - 1 ? "mb-7" : "mb-6"
                  }
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between">
                    <div className="flex min-w-0 flex-wrap items-center">
                      <span className="mr-2 text-sm font-bold text-[#151A35] sm:text-base">
                        {keyword.rank}. {keyword.name}
                      </span>

                      <span
                        className={`text-xs font-bold sm:text-sm ${keyword.trendClass}`}
                      >
                        <i
                          className={`fa-solid ${keyword.trendIcon}`}
                          aria-hidden="true"
                        ></i>{" "}
                        {keyword.trend}
                      </span>
                    </div>

                    <span className="ml-2 text-sm font-bold text-[#151A35] sm:text-base">
                      {keyword.count}
                    </span>
                  </div>

                  <div className="h-[14px] w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r from-[#4338CA] to-[#2563EB] ${keyword.width}`}
                    ></div>
                  </div>
                </div>
              ))}

              <div className="mb-6 h-px w-full bg-[#E9EDF5]"></div>

              <div className="flex flex-wrap items-center">
                <span className="mb-2 mr-3 text-sm font-semibold text-[#94A3B8]">
                  Emerging:
                </span>

                <span className="mb-2 mr-2 rounded-full bg-[#FFF1F2] px-3 py-2 text-xs font-semibold text-[#F43F5E]">
                  refund delay ↑
                </span>

                <span className="mb-2 mr-2 rounded-full bg-[#ECFDF5] px-3 py-2 text-xs font-semibold text-[#059669]">
                  fast shipping ↑
                </span>

                <span className="mb-2 rounded-full bg-[#EEF2FF] px-3 py-2 text-xs font-semibold text-[#4338CA]">
                  mobile app ↑
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeywordInsightsSection;
