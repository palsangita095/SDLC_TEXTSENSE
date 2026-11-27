"use client";

import type { ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

type WorkflowStep = {
  number: string;
  title: string;
  description: string;
  iconPath: string;
  footer: ReactNode;
};

const workflowSteps: WorkflowStep[] = [
  {
    number: "01",
    title: "Collect Feedback",
    description:
      "Customers submit reviews, complaints and suggestions from any channel.",
    iconPath:
      "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",
    footer: (
      <span className="text-[11px] text-gray-500 italic bg-gray-50 px-3 py-2 rounded-xl block border border-gray-100 text-center">
        &ldquo;Great product, fast delivery&rdquo;
      </span>
    ),
  },
  {
    number: "02",
    title: "Analyze Text",
    description:
      "AI language models process and structure every message.",
    iconPath:
      "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    footer: (
      <div className="flex items-center justify-center text-[11px] text-gray-600 font-medium bg-gray-50 px-3 py-2 rounded-xl border border-gray-100">
        <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse mr-2"></span>
        Processing text patterns...
      </div>
    ),
  },
  {
    number: "03",
    title: "Discover Sentiment",
    description:
      "Classify sentiment, extract keywords and categorize topics.",
    iconPath:
      "M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11",
    footer: (
      <div className="flex items-center justify-center text-[11px] font-semibold text-gray-700 bg-gray-50 px-3 py-2 rounded-xl border border-gray-100">
        <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
        Positive 84%
      </div>
    ),
  },
  {
    number: "04",
    title: "Understand Insights",
    description:
      "Spot trends and make confident, data-backed decisions.",
    iconPath: "M13 10V3L4 14h7v7l9-11h-7z",
    footer: (
      <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-3 py-2 rounded-xl block border border-indigo-100 text-center">
        +12.4% this month
      </span>
    ),
  },
];

const HowItWorksSection = () => {
  return (
    <section
      id="how-it-works"
      className="py-12 lg:py-20 bg-gradient-to-b from-white via-indigo-50/20 to-white overflow-hidden scroll-mt-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-3xl text-center md:text-left mx-auto md:mx-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-inter font-extrabold tracking-tight text-gray-900 leading-[1.15]">
              How TEXTSENSE Turns Feedback Into
              <br className="hidden sm:inline" />
              Intelligence
            </h2>
          </div>

          <div className="flex items-center justify-center md:justify-end mt-6 md:mt-0 shrink-0">
            <button
              type="button"
              aria-label="Previous slide"
              className="how-prev-btn w-11 h-11 rounded-full border border-gray-300 bg-white shadow-sm flex items-center justify-center text-gray-700 cursor-pointer transition-all duration-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 mr-3"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                ></path>
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className="how-next-btn w-11 h-11 rounded-full border border-gray-300 bg-white shadow-sm flex items-center justify-center text-gray-700 cursor-pointer transition-all duration-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
            </button>
          </div>
        </div>

        <Swiper
          className="howItWorksSwiper !py-4"
          modules={[Navigation, Pagination]}
          slidesPerView={1}
          slidesPerGroup={1}
          spaceBetween={24}
          speed={600}
          grabCursor={true}
          navigation={{
            nextEl: ".how-next-btn",
            prevEl: ".how-prev-btn",
          }}
          pagination={{
            el: ".about-how-pagination",
            clickable: true,
          }}
          breakpoints={{
            640: { slidesPerView: 2, slidesPerGroup: 1, spaceBetween: 24 },
            1024: { slidesPerView: 3, slidesPerGroup: 1, spaceBetween: 24 },
          }}
        >
            {workflowSteps.map((step) => (
              <SwiperSlide key={step.number} className="!h-auto flex">
                <div className="step-card w-full min-h-[330px] flex flex-col justify-between bg-white/95 border border-gray-200/80 rounded-3xl p-6 sm:p-7 shadow-lg transition-all duration-300">
                  <div>
                    <div className="flex flex-col items-center text-center mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/30 mb-3">
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d={step.iconPath}
                          ></path>
                        </svg>
                      </div>
                      <span className="text-xs font-bold font-inter tracking-widest text-indigo-600">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-gray-900 font-inter text-center mb-3">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-center mb-6">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    {step.footer}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

        <div className="about-how-pagination flex justify-center items-center mt-8"></div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
