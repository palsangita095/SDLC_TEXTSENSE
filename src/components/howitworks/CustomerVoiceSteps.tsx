import type { ReactNode } from "react";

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
    title: "Submit Feedback",
    description:
      "Customers submit reviews, complaints and suggestions from any channel.",
    iconPath:
      "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",
    footer: (
      <div className="bg-gray-50/90 border border-gray-200/70 rounded-2xl p-3">
        <div className="bg-white border border-gray-200/80 rounded-lg px-2.5 py-2 text-[11px] text-gray-500 italic mb-2">
          &ldquo;Great product, fast delivery!&rdquo;
        </div>

        <div className="flex items-center justify-between text-[10px] text-gray-400 font-medium mb-2.5 px-0.5">
          <span>Review</span>
          <span>31/500</span>
        </div>

        <div className="w-full bg-indigo-600 text-white text-[11px] font-semibold text-center py-2 rounded-lg shadow-sm">
          Analyze Feedback
        </div>
      </div>
    ),
  },
  {
    number: "02",
    title: "AI Processes the Text",
    description: "AI language models process and structure every message.",
    iconPath:
      "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z",
    footer: (
      <div className="bg-gray-50/90 border border-gray-200/70 rounded-2xl p-3.5">
        <div className="flex flex-wrap items-center mb-3 text-[10px] font-medium text-gray-500">
          <span className="mr-1.5 mb-1">The</span>
          <span className="bg-indigo-100 text-indigo-700 font-semibold px-1.5 py-0.5 rounded mr-1.5 mb-1">
            support team
          </span>
          <span className="mr-1.5 mb-1">was</span>
          <span className="bg-emerald-100 text-emerald-700 font-semibold px-1.5 py-0.5 rounded mb-1">
            helpful
          </span>
        </div>

        <div className="flex items-center text-[11px] font-semibold text-gray-700 mb-2">
          <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse mr-2"></span>
          Processing text patterns...
        </div>

        <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-indigo-600 h-1.5 rounded-full"
            style={{ width: "78%" }}
          ></div>
        </div>
      </div>
    ),
  },
  {
    number: "03",
    title: "Discover Sentiment & Keywords",
    description:
      "Classify sentiment, extract keywords and categorize topics.",
    iconPath:
      "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z",
    footer: (
      <div className="bg-gray-50/90 border border-gray-200/70 rounded-2xl p-3.5">
        <div className="flex flex-wrap items-center mb-2.5">
          <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full mr-1.5 mb-1">
            Positive 84%
          </span>

          <span className="bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-semibold px-2 py-0.5 rounded-full mb-1">
            Neutral 16%
          </span>
        </div>

        <div className="flex flex-wrap items-center">
          <span className="bg-white border border-gray-200/80 text-gray-600 text-[10px] font-medium px-2 py-0.5 rounded-md mr-1.5 mb-1">
            Support
          </span>

          <span className="bg-white border border-gray-200/80 text-gray-600 text-[10px] font-medium px-2 py-0.5 rounded-md mr-1.5 mb-1">
            Quality
          </span>

          <span className="bg-white border border-gray-200/80 text-gray-600 text-[10px] font-medium px-2 py-0.5 rounded-md mb-1">
            Delivery
          </span>
        </div>
      </div>
    ),
  },
  {
    number: "04",
    title: "Explore Actionable Insights",
    description: "Spot trends and make confident, data-backed decisions.",
    iconPath: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
    footer: (
      <div className="bg-gray-50/90 border border-gray-200/70 rounded-2xl p-3.5">
        <div className="flex items-end justify-between h-10 mb-2 px-1">
          <div className="w-1/4 pr-1.5">
            <div className="w-full bg-indigo-700 rounded-t h-9"></div>
          </div>

          <div className="w-1/4 pr-1.5">
            <div className="w-full bg-indigo-600 rounded-t h-7"></div>
          </div>

          <div className="w-1/4 pr-1.5">
            <div className="w-full bg-indigo-400 rounded-t h-5"></div>
          </div>

          <div className="w-1/4">
            <div className="w-full bg-indigo-200 rounded-t h-3.5"></div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] text-gray-400 font-medium mb-2.5 px-1">
          <span className="w-1/4 truncate">Topics</span>
          <span className="w-1/4 truncate">Pricing</span>
          <span className="w-1/4 truncate">UX</span>
          <span className="w-1/4 truncate text-right">Speed</span>
        </div>

        <div className="flex items-center text-[11px] font-semibold text-indigo-600 pt-1.5 border-t border-gray-200/60">
          <svg
            className="w-3.5 h-3.5 mr-1 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
            ></path>
          </svg>
          <span>+12.4% this month</span>
        </div>
      </div>
    ),
  },
];

const CustomerVoiceSteps = () => {
  return (
    <section
      id="explore"
      className="relative py-20 bg-gradient-to-b from-white via-indigo-50/20 to-white overflow-hidden scroll-mt-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-inter font-extrabold tracking-tight text-gray-900 leading-[1.15]">
            A Smarter Way to Understand Every{" "}
            <br className="hidden sm:inline" />
            Customer Voice
          </h2>
        </div>

        <div className="flex flex-wrap -mx-3 items-stretch">
          {workflowSteps.map((step) => (
            <div
              key={step.number}
              className="w-full sm:w-1/2 lg:w-1/4 px-3 mb-6 flex"
            >
              <div className="w-full bg-white/95 border border-gray-200/80 rounded-3xl p-6 shadow-xl flex flex-col justify-between transition-all duration-300 hover:border-indigo-200 hover:shadow-indigo-500/10">
                <div>
                  <div className="flex flex-col items-center text-center mb-5">
                    <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/30 mb-3">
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
                          d={step.iconPath}
                        ></path>
                      </svg>
                    </div>
                    <span className="text-xs font-bold font-inter tracking-widest text-indigo-600">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-gray-900 font-inter text-center mb-2.5">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-center mb-6">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100">{step.footer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerVoiceSteps;
