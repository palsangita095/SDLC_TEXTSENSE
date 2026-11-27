const SingleMessageSection = () => {
  return (
    <section
      id="analyze"
      className="relative py-7 lg:py-15 bg-gradient-to-b from-white via-indigo-50/20 to-white overflow-hidden scroll-mt-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-inter font-extrabold tracking-tight text-gray-900 leading-[1.15] mb-3">
            See How a Single Message Becomes an Insight
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-medium">
            A real example of how TEXTSENSE reads and interprets customer
            feedback.
          </p>
        </div>

        <div className="flex flex-wrap -mx-3 items-stretch max-w-5xl mx-auto">
          <div className="w-full lg:w-4/12 px-3 mb-6 lg:mb-0 flex flex-col justify-between">
            <div className="w-full bg-white/95 border border-gray-200/80 rounded-2xl p-5 shadow-lg mb-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                Feedback Volume
              </span>
              <span className="text-xl sm:text-2xl font-extrabold text-gray-900 block">
                124,582
              </span>
            </div>

            <div className="w-full bg-white/95 border border-gray-200/80 rounded-2xl p-5 shadow-lg mb-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-3">
                Sentiment Distribution
              </span>
              <div className="flex items-center justify-center relative py-2">
                <svg className="w-28 h-28 -rotate-90" viewBox="0 0 36 36">
                  <circle
                    cx="18"
                    cy="18"
                    r="13.5"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="4"
                  ></circle>
                  <circle
                    cx="18"
                    cy="18"
                    r="13.5"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="4"
                    strokeDasharray="75 100"
                    strokeLinecap="butt"
                  ></circle>
                  <circle
                    cx="18"
                    cy="18"
                    r="13.5"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="4"
                    strokeDasharray="15 100"
                    strokeDashoffset="-75"
                    strokeLinecap="butt"
                  ></circle>
                  <circle
                    cx="18"
                    cy="18"
                    r="13.5"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="4"
                    strokeDasharray="10 100"
                    strokeDashoffset="-90"
                    strokeLinecap="butt"
                  ></circle>
                </svg>
              </div>
            </div>

            <div className="w-full bg-white/95 border border-gray-200/80 rounded-2xl p-4 shadow-lg">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                Top Keywords
              </span>
              <div className="flex items-center justify-between text-[11px] font-semibold text-gray-600 bg-gray-50 px-3 py-2 rounded-xl border border-gray-100">
                <span>Support</span>
                <span>Delivery</span>
                <span>Pricing</span>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-8/12 px-3 flex">
            <div className="w-full bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-indigo-500/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400 font-inter">
                    ANALYSIS RESULT
                  </span>
                </div>

                <div className="bg-gray-50/90 border border-gray-200/70 rounded-2xl p-5 mb-6">
                  <p className="text-sm sm:text-base text-gray-800 leading-relaxed font-medium">
                    &ldquo;The{" "}
                    <span className="bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-semibold">
                      support
                    </span>{" "}
                    team{" "}
                    <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-semibold">
                      responded
                    </span>{" "}
                    quickly and solved my issue. I&apos;m very{" "}
                    <span className="bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-semibold">
                      satisfied
                    </span>{" "}
                    with the{" "}
                    <span className="bg-gray-200 text-gray-800 px-1.5 py-0.5 rounded font-semibold">
                      service
                    </span>
                    .&rdquo;
                  </p>
                </div>

                <div className="flex items-center mb-6 pb-6 border-b border-gray-100">
                  <div className="relative w-14 h-14 flex items-center justify-center mr-4">
                    <svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="3.5"
                      ></circle>
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="3.5"
                        strokeDasharray="84 100"
                        strokeLinecap="round"
                      ></circle>
                    </svg>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-0.5">
                      Confidence Score
                    </span>
                    <span className="text-2xl font-extrabold text-gray-900">
                      84%
                    </span>
                  </div>
                </div>

                <div className="mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2.5">
                    Detected Keywords
                  </span>
                  <div className="flex flex-wrap items-center">
                    <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-gray-200 mr-2 mb-2">
                      Support
                    </span>
                    <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-gray-200 mr-2 mb-2">
                      Response
                    </span>
                    <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-gray-200 mb-2">
                      Satisfied
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200/80 rounded-2xl p-4 flex items-center space-x-3">
                <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    ></path>
                  </svg>
                </div>
                <p className="text-xs text-gray-700 font-medium leading-relaxed">
                  Fast response times and effective issue resolution are positive
                  signals in this feedback.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SingleMessageSection;
