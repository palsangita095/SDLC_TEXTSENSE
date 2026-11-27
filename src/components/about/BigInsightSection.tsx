const BigInsightSection = () => {
  return (
    <section className="relative py-7 lg:py-20 bg-gradient-to-r from-[#10152F] to-[#4338CA] overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between relative">
          <div className="text-center max-w-3xl mx-auto w-full">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-inter font-extrabold tracking-tight text-white mb-6 leading-tight">
              Turn Customer Feedback Into Your Next Big Insight.
            </h2>

            <p className="text-base sm:text-lg text-indigo-100 mb-10 leading-relaxed font-medium">
              Discover what your customers are really saying and uncover the
              opportunities hidden inside every message.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#analyze"
                className="inline-flex items-center justify-center rounded-xl bg-white px-7 py-3.5 text-sm font-inter font-semibold text-indigo-900 shadow-xl transition-all duration-300 hover:bg-gray-100 hover:-translate-y-0.5"
              >
                Analyze Feedback
              </a>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-700/50 backdrop-blur-sm border border-indigo-400/50 px-7 py-3.5 text-sm font-inter font-semibold text-white transition-all duration-300 hover:bg-indigo-700 hover:border-indigo-300"
              >
                Explore How It Works
              </a>
            </div>
          </div>

          <div className="hidden lg:block absolute right-0 top-15 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl p-4 shadow-xl w-64 z-20">
            <div className="flex items-start">
              <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center mr-2.5 shrink-0 mt-0.5">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  ></path>
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-bold tracking-wide text-white mb-1">
                  AI Insight
                </h4>
                <p className="text-[11px] text-indigo-100 leading-relaxed">
                  Positive sentiment is up 12.4% this month.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BigInsightSection;
