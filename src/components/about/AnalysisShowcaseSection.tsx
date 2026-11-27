const AnalysisShowcaseSection = () => {
  return (
    <section
      id="analyze"
      className="py-10 relative bg-white overflow-hidden scroll-mt-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-inter font-extrabold tracking-tight text-gray-900 mb-4">
            See the Insights Behind Every
            <br className="hidden sm:inline" />
            Message.
          </h2>

          <p className="text-base sm:text-lg text-gray-600 font-medium">
            A real example of how TEXTSENSE reads and interprets customer
            feedback.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="relative bg-white border border-gray-200/80 rounded-3xl p-5 sm:p-10 shadow-2xl shadow-indigo-500/5">
            <div className="flex flex-col lg:flex-row items-stretch">
              <div className="w-full lg:w-[25%] lg:pr-6 pb-6 lg:pb-0 lg:border-r border-gray-100">
                <div className="mb-6">
                  <span className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Feedback Volume
                  </span>
                  <span className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                    124,582
                  </span>
                </div>

                <div className="mb-6">
                  <span className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                    Sentiment Distribution
                  </span>

                  <div className="w-20 h-20 relative flex items-center justify-center">
                    <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth={4.5}
                      ></circle>
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth={4.5}
                        strokeDasharray="65 100"
                        strokeLinecap="round"
                      ></circle>
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth={4.5}
                        strokeDasharray="20 100"
                        strokeDashoffset="-68"
                        strokeLinecap="round"
                      ></circle>
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#EF4444"
                        strokeWidth={4.5}
                        strokeDasharray="15 100"
                        strokeDashoffset="-90"
                        strokeLinecap="round"
                      ></circle>
                    </svg>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                    Top Keywords
                  </span>

                  <div className="flex flex-wrap">
                    <span className="bg-gray-100 text-gray-700 text-[11px] font-semibold px-2.5 py-1 rounded-md mr-1.5 mb-1.5">
                      Support
                    </span>
                    <span className="bg-gray-100 text-gray-700 text-[11px] font-semibold px-2.5 py-1 rounded-md mr-1.5 mb-1.5">
                      Delivery
                    </span>
                    <span className="bg-gray-100 text-gray-700 text-[11px] font-semibold px-2.5 py-1 rounded-md mb-1.5">
                      Pricing
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-[75%] lg:pl-6 pt-6 lg:pt-0">
                <div className="flex flex-wrap items-center justify-between mb-4 pb-3 border-b border-gray-100">
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 sm:mb-0">
                    Analysis Result
                  </span>

                  <span className="inline-flex items-center bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5"></span>
                    Sentiment: Positive
                  </span>
                </div>

                <div className="bg-gray-50/80 border border-gray-100 rounded-2xl p-5 mb-6">
                  <p className="text-base sm:text-lg text-gray-800 font-medium italic leading-relaxed">
                    &ldquo;The support team resolved my issue quickly, and the
                    service was excellent.&rdquo;
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row mb-6">
                  <div className="w-full sm:w-1/2 sm:pr-2 mb-4 sm:mb-0">
                    <div className="h-full bg-white border border-gray-200/70 rounded-2xl p-4 flex items-center shadow-sm">
                      <div className="w-14 h-14 relative flex items-center justify-center mr-4 shrink-0">
                        <svg
                          className="w-14 h-14 -rotate-90"
                          viewBox="0 0 36 36"
                        >
                          <circle
                            cx="18"
                            cy="18"
                            r="14"
                            fill="none"
                            stroke="#E5E7EB"
                            strokeWidth={4}
                          ></circle>
                          <circle
                            cx="18"
                            cy="18"
                            r="14"
                            fill="none"
                            stroke="#059669"
                            strokeWidth={4}
                            strokeDasharray="84 100"
                            strokeLinecap="round"
                          ></circle>
                        </svg>

                        <span className="absolute text-[10px] font-bold text-gray-700">
                          84%
                        </span>
                      </div>

                      <div>
                        <span className="block text-[11px] font-bold uppercase text-gray-400">
                          Confidence Score
                        </span>
                        <span className="text-xl font-extrabold text-gray-900">
                          84%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full sm:w-1/2 sm:pl-2">
                    <div className="h-full bg-white border border-gray-200/70 rounded-2xl p-4 flex flex-col justify-center shadow-sm">
                      <span className="block text-[11px] font-bold uppercase text-gray-400 mb-1">
                        Category
                      </span>
                      <span className="text-sm sm:text-base font-bold text-indigo-600 font-inter">
                        Customer Support
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <span className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">
                    Detected Keywords
                  </span>

                  <div className="flex flex-wrap">
                    <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-lg mr-2 mb-2">
                      Support
                    </span>
                    <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-lg mr-2 mb-2">
                      Resolved
                    </span>
                    <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-lg mb-2">
                      Service
                    </span>
                  </div>
                </div>

                <div className="bg-indigo-50/70 border border-indigo-100/80 rounded-xl p-3.5 flex items-center text-xs text-indigo-900 font-medium">
                  <svg
                    className="w-4 h-4 text-indigo-600 mr-2.5 shrink-0"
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

                  <span>
                    Fast issue resolution is a recurring positive signal in this
                    feedback.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnalysisShowcaseSection;
