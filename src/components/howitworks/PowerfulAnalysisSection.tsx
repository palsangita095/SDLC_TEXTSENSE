const PowerfulAnalysisSection = () => {
  return (
    <section className="relative py-7 lg:py-15 bg-gradient-to-b from-white via-indigo-50/20 to-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-inter font-extrabold tracking-tight text-gray-900 leading-[1.15] mb-3">
            Powerful Analysis. Simple Results.
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-medium">
            The core AI capabilities that make TEXTSENSE work.
          </p>
        </div>

        <div className="flex flex-wrap -mx-3 items-stretch">
          <div className="w-full lg:w-1/3 px-3 mb-6 lg:mb-0 flex">
            <div className="w-full bg-white/95 border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between transition-all duration-300 hover:border-indigo-200 hover:shadow-indigo-500/10">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/30 mb-6">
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
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    ></path>
                  </svg>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-gray-900 font-inter mb-3">
                  Text Understanding
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-8">
                  Prepares and processes submitted text so it can be accurately
                  interpreted by AI models.
                </p>
              </div>

              <div className="bg-gray-50/90 border border-gray-200/70 rounded-2xl p-4">
                <div className="flex items-center text-xs font-medium text-gray-700">
                  <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded-md font-semibold mr-2">
                    &ldquo;Quick
                  </span>
                  <span className="text-gray-500 mr-2">friendly</span>
                  <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-md font-semibold">
                    fast&rdquo;
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/3 px-3 mb-6 lg:mb-0 flex">
            <div className="w-full bg-white/95 border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between transition-all duration-300 hover:border-indigo-200 hover:shadow-indigo-500/10">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/30 mb-6">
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
                      d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-gray-900 font-inter mb-3">
                  Sentiment Classification
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-8">
                  Identifies whether feedback is positive, neutral or negative
                  with high confidence.
                </p>
              </div>

              <div className="bg-gray-50/90 border border-gray-200/70 rounded-2xl p-4">
                <div className="flex items-center space-x-2">
                  <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">
                    Positive
                  </span>
                  <span className="bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">
                    Neutral
                  </span>
                  <span className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-3 py-1 rounded-full">
                    Negative
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/3 px-3 flex">
            <div className="w-full bg-white/95 border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between transition-all duration-300 hover:border-indigo-200 hover:shadow-indigo-500/10">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/30 mb-6">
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
                      d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                    ></path>
                  </svg>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-gray-900 font-inter mb-3">
                  Keyword Extraction
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-8">
                  Highlights important, recurring terms that reveal what
                  customers truly care about.
                </p>
              </div>

              <div className="bg-gray-50/90 border border-gray-200/70 rounded-2xl p-4">
                <div className="flex items-center space-x-2">
                  <span className="bg-white border border-gray-200/80 text-gray-700 text-xs font-semibold px-3 py-1 rounded-lg">
                    Support
                  </span>
                  <span className="bg-white border border-gray-200/80 text-gray-700 text-xs font-semibold px-3 py-1 rounded-lg">
                    Delivery
                  </span>
                  <span className="bg-white border border-gray-200/80 text-gray-700 text-xs font-semibold px-3 py-1 rounded-lg">
                    Pricing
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

export default PowerfulAnalysisSection;
