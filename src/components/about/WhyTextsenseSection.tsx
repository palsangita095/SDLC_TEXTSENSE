const WhyTextsenseSection = () => {
  return (
    <section className="py-7 lg:py-15 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-inter font-extrabold tracking-tight text-gray-900 mb-3">
            Why TEXTSENSE
          </h2>

          <p className="text-base sm:text-lg text-gray-600 font-medium">
            Purpose-built AI tools for understanding the customer voice.
          </p>
        </div>

        <div className="flex flex-wrap max-w-7xl mx-auto -mx-3">
          <div className="w-full sm:w-1/2 lg:w-1/4 px-3 mb-6">
            <div className="h-full bg-gray-50/70 border border-gray-200/80 rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:border-gray-300">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-6">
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
                      d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                </div>

                <h3 className="text-lg font-bold text-gray-900 font-inter mb-3 leading-snug">
                  AI-Powered Sentiment Analysis
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  Understand whether feedback is positive, neutral or negative
                  in real time.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-1/2 lg:w-1/4 px-3 mb-6">
            <div className="h-full bg-gray-50/70 border border-gray-200/80 rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:border-gray-300">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-6">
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
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    ></path>
                  </svg>
                </div>

                <h3 className="text-lg font-bold text-gray-900 font-inter mb-3 leading-snug">
                  Intelligent Keyword Discovery
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  Surface important words and recurring customer concerns
                  automatically.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-1/2 lg:w-1/4 px-3 mb-6">
            <div className="h-full bg-gray-50/70 border border-gray-200/80 rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:border-gray-300">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-6">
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
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    ></path>
                  </svg>
                </div>

                <h3 className="text-lg font-bold text-gray-900 font-inter mb-3 leading-snug">
                  Clear Feedback Analytics
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  Track sentiment, categories and trends across every piece of
                  feedback.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-1/2 lg:w-1/4 px-3 mb-6">
            <div className="h-full bg-gray-50/70 border border-gray-200/80 rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:border-gray-300">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-6">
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
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    ></path>
                  </svg>
                </div>

                <h3 className="text-lg font-bold text-gray-900 font-inter mb-3 leading-snug">
                  Actionable Business Insights
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  Get clear recommendations to improve customer experience
                  fast.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyTextsenseSection;
