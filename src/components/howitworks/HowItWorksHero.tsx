const HowItWorksHero = () => {
  return (
    <section className="relative py-20 bg-gradient-to-b from-white via-indigo-50/20 to-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="w-full lg:w-5/12 mb-16 lg:mb-0 lg:pr-8">
            <div className="inline-flex items-center bg-indigo-50 border border-indigo-100 text-indigo-700 text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mr-2"></span>
              HOW IT WORKS
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-inter font-extrabold tracking-tight text-gray-900 mb-6 leading-[1.15]">
              From Customer <br className="hidden sm:inline" />
              Feedback to <br className="hidden sm:inline" />
              Actionable <br className="hidden sm:inline" />
              Intelligence
            </h1>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
              Discover how TEXTSENSE uses AI-powered text analytics to understand
              customer sentiment, identify important keywords and reveal
              meaningful patterns in feedback.
            </p>

            <div className="flex flex-wrap items-center">
              <a
                href="#analyze"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:bg-indigo-700 mr-3 mb-3 sm:mb-0"
              >
                Analyze Feedback
              </a>

              <a
                href="#explore"
                className="inline-flex items-center justify-center rounded-xl bg-white border border-gray-200 px-6 py-3.5 text-sm font-semibold text-gray-700 shadow-sm transition-all duration-300 hover:bg-gray-50 hover:border-gray-300 mb-3 sm:mb-0"
              >
                Explore the Process
              </a>
            </div>
          </div>

          <div className="w-full lg:w-7/12 lg:pl-6">
            <div className="relative w-full max-w-xl mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="w-full sm:w-[65%] bg-white/95 backdrop-blur-xl border border-gray-200/80 rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-gray-900">
                      Customer Feedback
                    </span>
                    <span className="text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mr-1.5 animate-pulse"></span>
                      AI Processing
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 italic leading-relaxed">
                    &ldquo;The support team responded quickly and solved my
                    issue. I&apos;m very satisfied with the service.&rdquo;
                  </p>
                </div>

                <div className="w-full sm:w-[32%] bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-4 shadow-xl">
                  <div className="flex items-center space-x-1.5 mb-1.5">
                    <svg
                      className="w-3.5 h-3.5 text-blue-200"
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
                    <span className="text-xs font-bold tracking-wide">
                      AI Insight
                    </span>
                  </div>
                  <p className="text-[10px] text-blue-100 leading-relaxed">
                    Support response time is a top driver of positive sentiment.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch gap-4">
                <div className="w-full sm:w-[62%] bg-white/95 backdrop-blur-xl border border-gray-200/80 rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-gray-900">
                      Analysis Result
                    </span>
                    <span className="text-xs font-bold text-emerald-600 flex items-center">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5"></span>{" "}
                      Positive 84%
                    </span>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-gray-500 mb-1">
                      <span>Confidence Score</span>
                      <span className="text-gray-900 font-bold">84%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-emerald-500 h-2 rounded-full"
                        style={{ width: "84%" }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    <span className="bg-gray-100 text-gray-600 text-[10px] font-semibold px-2 py-0.5 rounded">
                      Support
                    </span>
                    <span className="bg-gray-100 text-gray-600 text-[10px] font-semibold px-2 py-0.5 rounded">
                      Response
                    </span>
                    <span className="bg-gray-100 text-gray-600 text-[10px] font-semibold px-2 py-0.5 rounded">
                      Satisfied
                    </span>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                    <span>Service</span>
                    <span className="font-bold text-gray-900">
                      Customer Support
                    </span>
                  </div>
                </div>

                <div className="w-full sm:w-[38%] bg-white/95 backdrop-blur-xl border border-gray-200/80 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
                  <span className="text-xs font-bold text-gray-900 block mb-2">
                    Sentiment Trend
                  </span>

                  <div className="w-full">
                    <svg
                      className="w-full h-20 overflow-visible"
                      viewBox="0 0 140 60"
                    >
                      <line
                        x1="0"
                        y1="10"
                        x2="140"
                        y2="10"
                        stroke="#F3F4F6"
                        strokeWidth="1"
                      />
                      <line
                        x1="0"
                        y1="30"
                        x2="140"
                        y2="30"
                        stroke="#F3F4F6"
                        strokeWidth="1"
                      />
                      <line
                        x1="0"
                        y1="50"
                        x2="140"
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
                        d="M15,25 Q50,22 80,18 T130,15"
                        fill="none"
                        stroke="#2563EB"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />

                      <text x="12" y="58" fontSize="6" fill="#9CA3AF">
                        Jan
                      </text>
                      <text x="35" y="58" fontSize="6" fill="#9CA3AF">
                        Feb
                      </text>
                      <text x="60" y="58" fontSize="6" fill="#9CA3AF">
                        Mar
                      </text>
                      <text x="85" y="58" fontSize="6" fill="#9CA3AF">
                        Apr
                      </text>
                      <text x="110" y="58" fontSize="6" fill="#9CA3AF">
                        May
                      </text>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksHero;
