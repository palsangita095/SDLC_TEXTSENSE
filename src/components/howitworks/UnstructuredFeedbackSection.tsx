const UnstructuredFeedbackSection = () => {
  return (
    <section className="relative py-7 lg:py-15 bg-gradient-to-b from-white via-indigo-50/20 to-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-inter font-extrabold tracking-tight text-gray-900 leading-[1.15]">
            Turn Unstructured Feedback Into Clear{" "}
            <br className="hidden sm:inline" />
            Business Insights
          </h2>
        </div>

        <div className="flex flex-wrap -mx-3 items-stretch">
          <div className="w-full lg:w-1/2 px-3 mb-8 lg:mb-0 flex">
            <div className="w-full bg-gray-50/90 border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200/60">
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-400 font-inter">
                    Before TEXTSENSE
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                </div>

                <div className="relative min-h-[260px] bg-white/60 border border-dashed border-gray-300 rounded-2xl p-6 mb-6 flex flex-col justify-center items-center text-center">
                  <div className="absolute top-6 left-6 bg-gray-200/80 text-gray-500 text-[11px] px-3 py-1.5 rounded-lg transform -rotate-3">
                    &quot;Slow to respond...&quot;
                  </div>

                  <div className="absolute top-12 right-8 bg-gray-200/80 text-gray-500 text-[11px] px-3 py-1.5 rounded-lg transform rotate-6">
                    &quot;Lost in translation?&quot;
                  </div>

                  <div className="absolute bottom-16 left-10 bg-gray-200/80 text-gray-500 text-[11px] px-3 py-1.5 rounded-lg transform rotate-2">
                    &quot;Price increased again?&quot;
                  </div>

                  <div className="absolute bottom-10 right-12 bg-gray-200/80 text-gray-500 text-[11px] px-3 py-1.5 rounded-lg transform -rotate-4">
                    &quot;App crashed on login!&quot;
                  </div>

                  <div className="max-w-xs z-10">
                    <svg
                      className="w-8 h-8 text-gray-400 mx-auto mb-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      ></path>
                    </svg>

                    <p className="text-xs sm:text-sm font-semibold text-gray-500">
                      Unstructured, scattered feedback. No sentiment overview. No
                      clear patterns.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200/60 text-center">
                <span className="text-xs font-medium text-gray-400">
                  Manual review &bull; Hours wasted &bull; Zero visibility
                </span>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 px-3 flex">
            <div className="w-full bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-indigo-500/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 font-inter">
                    With TEXTSENSE
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                </div>

                <div className="flex flex-wrap -mx-1.5 mb-6">
                  <div className="w-1/3 px-1.5">
                    <div className="h-full bg-gray-50 border border-gray-200/70 rounded-2xl p-3.5">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 block mb-0.5">
                        Total feedback
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-gray-900 block">
                        124,582
                      </span>
                    </div>
                  </div>

                  <div className="w-1/3 px-1.5">
                    <div className="h-full bg-gray-50 border border-gray-200/70 rounded-2xl p-3.5">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 block mb-0.5">
                        Positive
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-emerald-600 block">
                        84%
                      </span>
                    </div>
                  </div>

                  <div className="w-1/3 px-1.5">
                    <div className="h-full bg-gray-50 border border-gray-200/70 rounded-2xl p-3.5">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 block mb-0.5">
                        Negative
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-rose-600 block">
                        6%
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200/70 rounded-2xl p-4 mb-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-gray-900">
                      Sentiment Trend
                    </span>

                    <span className="text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                      +18.4%
                    </span>
                  </div>

                  <div className="w-full">
                    <svg
                      className="w-full h-24 overflow-visible"
                      viewBox="0 0 280 80"
                    >
                      <line
                        x1="0"
                        y1="10"
                        x2="280"
                        y2="10"
                        stroke="#F3F4F6"
                        strokeWidth="1"
                      />
                      <line
                        x1="0"
                        y1="30"
                        x2="280"
                        y2="30"
                        stroke="#F3F4F6"
                        strokeWidth="1"
                      />
                      <line
                        x1="0"
                        y1="50"
                        x2="280"
                        y2="50"
                        stroke="#E5E7EB"
                        strokeWidth="1"
                      />

                      <text x="0" y="8" fontSize="6" fill="#9CA3AF">
                        80
                      </text>
                      <text x="0" y="28" fontSize="6" fill="#9CA3AF">
                        50
                      </text>
                      <text x="0" y="48" fontSize="6" fill="#9CA3AF">
                        20
                      </text>

                      <path
                        d="M20,45 Q90,38 150,28 T260,18"
                        fill="none"
                        stroke="#2563EB"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />

                      <text x="18" y="72" fontSize="6" fill="#9CA3AF">
                        Jan
                      </text>
                      <text x="75" y="72" fontSize="6" fill="#9CA3AF">
                        Mar
                      </text>
                      <text x="135" y="72" fontSize="6" fill="#9CA3AF">
                        May
                      </text>
                      <text x="195" y="72" fontSize="6" fill="#9CA3AF">
                        Jul
                      </text>
                      <text x="250" y="72" fontSize="6" fill="#9CA3AF">
                        Sep
                      </text>
                    </svg>
                  </div>
                </div>

                <div className="flex flex-wrap items-center mb-4">
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-100 mr-2 mb-2">
                    Support
                  </span>

                  <span className="text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-lg mr-2 mb-2">
                    Pricing
                  </span>

                  <span className="text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-lg mb-2">
                    UX
                  </span>
                </div>
              </div>

              <div className="bg-indigo-900 text-white rounded-2xl p-3.5 shadow-md flex items-center">
                <div className="w-6 h-6 rounded-lg bg-white/15 flex items-center justify-center shrink-0 mr-2.5">
                  <svg
                    className="w-3.5 h-3.5 text-indigo-200"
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

                <p className="text-[11px] text-indigo-100 leading-snug">
                  Customers consistently praise fast support response times.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UnstructuredFeedbackSection;
