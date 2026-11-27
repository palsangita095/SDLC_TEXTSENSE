const CustomerFeedbackMeaningful = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start justify-between">
          <div className="w-full lg:w-1/2 lg:pr-8 mb-10 lg:mb-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-inter font-extrabold tracking-tight text-gray-900 leading-[1.15]">
              Customer Feedback, <br />
              Made Meaningful.
            </h2>

            <div className="mt-8 flex items-end space-x-1.5 h-10">
              <span className="w-2.5 bg-indigo-500 rounded-t h-4"></span>
              <span className="w-2.5 bg-indigo-600 rounded-t h-7"></span>
              <span className="w-2.5 bg-indigo-400 rounded-t h-5"></span>
              <span className="w-2.5 bg-indigo-700 rounded-t h-10"></span>
              <span className="w-2.5 bg-blue-500 rounded-t h-6"></span>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Every day, businesses collect thousands of customer comments
              &mdash; reviews, complaints, support tickets, survey responses. On
              their own, they&rsquo;re just noise. TEXTSENSE turns that volume
              into structured intelligence: sentiment, keywords, categories and
              patterns you can act on immediately.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row pt-6 border-t border-gray-100">
              <div className="w-full sm:w-1/3 flex flex-col mb-6 sm:mb-0 sm:pr-4">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-3">
                  <svg
                    className="w-4 h-4"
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

                <h4 className="text-xs font-bold text-gray-900 tracking-wide">
                  Understand customer sentiment
                </h4>
              </div>

              <div className="w-full sm:w-1/3 flex flex-col mb-6 sm:mb-0 sm:pr-4">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-3">
                  <svg
                    className="w-4 h-4"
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

                <h4 className="text-xs font-bold text-gray-900 tracking-wide">
                  Discover recurring themes
                </h4>
              </div>

              <div className="w-full sm:w-1/3 flex flex-col">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-3">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    ></path>
                  </svg>
                </div>

                <h4 className="text-xs font-bold text-gray-900 tracking-wide">
                  Reveal actionable insights
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerFeedbackMeaningful;
