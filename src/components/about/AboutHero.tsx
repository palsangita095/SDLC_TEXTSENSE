const AboutHero = () => {
  return (
    <section className="relative pt-12 pb-16 bg-gradient-to-b from-indigo-50/40 via-white to-white overflow-hidden">
      <div className="absolute -top-20 left-1/2 -z-10 h-[450px] w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-200/30 to-blue-100/20 blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pt-2">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="w-full lg:w-1/2 lg:pr-8 mb-16 lg:mb-0">
              <div className="inline-flex max-w-full items-center bg-white shadow-sm border border-indigo-100 text-indigo-700 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-6 ring-4 ring-indigo-50/50 transition-all duration-300">
                <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full mr-2 shrink-0"></span>
                <span className="text-indigo-700 font-bold tracking-wider uppercase font-inter text-[11px]">
                  ABOUT TEXTSENSE
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-inter font-extrabold tracking-tight text-gray-900 leading-[1.15]">
                Every Customer Voice <br className="hidden sm:inline" />
                Holds an Insight. We <br className="hidden sm:inline" />
                Help You Find It.
              </h1>

              <p className="mt-6 text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl">
                TEXTSENSE transforms raw reviews, complaints, and suggestions
                into clear, actionable intelligence&mdash;using AI-powered
                sentiment analysis, keyword extraction, and feedback analytics
                built for modern teams.
              </p>

              <div className="mt-8 flex flex-wrap items-center">
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center rounded-xl bg-[#4338CA] px-6 py-3.5 text-sm font-inter font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:bg-indigo-800 hover:shadow-indigo-500/40 hover:-translate-y-0.5 mr-3 mb-3 sm:mb-0"
                >
                  Explore How It Works
                </a>

                <a
                  href="#analyze"
                  className="inline-flex items-center justify-center text-gray-800 hover:text-gray-900 font-semibold text-sm px-6 py-3.5 transition-all duration-300 border border-gray-200 bg-white/90 backdrop-blur-sm rounded-xl shadow-sm hover:bg-gray-50 hover:border-gray-300 mb-3 sm:mb-0"
                >
                  Analyze Feedback
                </a>
              </div>

              <div className="mt-8 flex items-center text-sm text-gray-500 font-medium">
                <span className="w-2 h-2 rounded-full bg-indigo-600 mr-2.5 shrink-0"></span>
                <span>
                  Understand sentiment. Discover patterns. Make better
                  decisions.
                </span>
              </div>
            </div>

            <div className="w-full lg:w-1/2 lg:pl-6">
              <div className="relative w-full max-w-[540px] mx-auto before:absolute before:-inset-4 before:bg-gradient-to-r before:from-indigo-100/80 before:to-blue-50/80 before:rounded-3xl before:blur-2xl before:opacity-80">
                <div className="relative bg-white/95 backdrop-blur-xl border border-gray-200/80 rounded-2xl p-6 shadow-lg text-gray-800 w-full sm:w-[86%] z-10">
                  <div className="flex items-center justify-between mb-5 pr-2 sm:pr-12">
                    <h3 className="text-sm sm:text-base font-bold text-gray-900 font-inter">
                      Sentiment Overview
                    </h3>

                    <div className="inline-flex items-center bg-indigo-50 border border-indigo-100 text-indigo-700 text-[11px] font-semibold px-2.5 py-1 rounded-full">
                      <svg
                        className="w-3.5 h-3.5 mr-1 text-indigo-600"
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
                      AI Confidence 96%
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                        <span className="flex items-center text-gray-700">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
                          Positive
                        </span>
                        <span className="text-gray-900 font-bold">84%</span>
                      </div>

                      <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-emerald-500 h-2 rounded-full"
                          style={{ width: "84%" }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                        <span className="flex items-center text-gray-700">
                          <span className="w-2 h-2 rounded-full bg-amber-400 mr-2"></span>
                          Neutral
                        </span>
                        <span className="text-gray-900 font-bold">10%</span>
                      </div>

                      <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-amber-400 h-2 rounded-full"
                          style={{ width: "10%" }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                        <span className="flex items-center text-gray-700">
                          <span className="w-2 h-2 rounded-full bg-rose-500 mr-2"></span>
                          Negative
                        </span>
                        <span className="text-gray-900 font-bold">6%</span>
                      </div>

                      <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-rose-500 h-2 rounded-full"
                          style={{ width: "6%" }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-gray-100 flex flex-wrap justify-end">
                    <span className="text-[10px] font-medium text-gray-500 bg-gray-50 px-2.5 py-1 rounded-md border border-gray-100 mr-1.5 mb-1.5">
                      Support
                    </span>
                    <span className="text-[10px] font-medium text-gray-500 bg-gray-50 px-2.5 py-1 rounded-md border border-gray-100 mb-1.5">
                      User Experience
                    </span>
                  </div>
                </div>

                <div className="relative sm:absolute sm:-top-4 sm:right-0 mt-4 sm:mt-0 bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-4 shadow-xl shadow-indigo-500/25 w-full sm:w-60 z-30">
                  <div className="flex items-start">
                    <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center mr-2.5 shrink-0 mt-0.5">
                      <svg
                        className="w-4 h-4 text-blue-100"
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
                      <p className="text-[11px] text-blue-100 leading-relaxed">
                        Support response time is a top driver of positive
                        sentiment.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative sm:w-[68%] bg-white/95 backdrop-blur-xl border border-gray-200/90 rounded-2xl p-4 sm:p-5 shadow-xl mt-4 sm:-mt-8 sm:ml-2 z-20">
                  <div className="flex items-center mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 mr-2"></span>
                    <span className="text-xs font-bold text-gray-900">
                      Customer Feedback
                    </span>
                  </div>

                  <p className="text-xs text-gray-600 italic leading-relaxed">
                    &ldquo;The onboarding was smooth and the dashboard is
                    incredibly intuitive.&rdquo;
                  </p>
                </div>

                <div className="relative z-10 mt-4 flex flex-col sm:flex-row sm:pl-4 sm:pr-2">
                  <div className="w-full sm:w-1/2 sm:mr-4 mb-4 sm:mb-0 bg-white/95 backdrop-blur-xl border border-gray-200/80 rounded-2xl p-5 shadow-lg flex items-center justify-center min-h-[155px]">
                    <svg className="w-28 h-28 -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx="18"
                        cy="18"
                        r="13.5"
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth={4.5}
                      ></circle>
                      <circle
                        cx="18"
                        cy="18"
                        r="13.5"
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth={4.5}
                        strokeDasharray="48 100"
                        strokeLinecap="butt"
                      ></circle>
                      <circle
                        cx="18"
                        cy="18"
                        r="13.5"
                        fill="none"
                        stroke="#60A5FA"
                        strokeWidth={4.5}
                        strokeDasharray="28 100"
                        strokeDashoffset="-48"
                        strokeLinecap="butt"
                      ></circle>
                    </svg>
                  </div>

                  <div className="w-full sm:w-1/2 bg-white/95 backdrop-blur-xl border border-gray-200/80 rounded-2xl p-5 shadow-lg flex flex-col justify-between min-h-[155px]">
                    <h4 className="text-xs font-bold text-gray-900 mb-2">
                      Sentiment Trend
                    </h4>

                    <div className="w-full">
                      <svg
                        className="w-full h-24 overflow-visible"
                        viewBox="0 0 180 80"
                      >
                        <line
                          x1="20"
                          y1="10"
                          x2="175"
                          y2="10"
                          stroke="#F3F4F6"
                          strokeWidth={1}
                        />
                        <line
                          x1="20"
                          y1="28"
                          x2="175"
                          y2="28"
                          stroke="#F3F4F6"
                          strokeWidth={1}
                        />
                        <line
                          x1="20"
                          y1="46"
                          x2="175"
                          y2="46"
                          stroke="#F3F4F6"
                          strokeWidth={1}
                        />
                        <line
                          x1="20"
                          y1="64"
                          x2="175"
                          y2="64"
                          stroke="#E5E7EB"
                          strokeWidth={1}
                        />

                        <text x="0" y="13" fontSize="7" fill="#9CA3AF">
                          80
                        </text>
                        <text x="0" y="31" fontSize="7" fill="#9CA3AF">
                          60
                        </text>
                        <text x="0" y="49" fontSize="7" fill="#9CA3AF">
                          40
                        </text>
                        <text x="0" y="67" fontSize="7" fill="#9CA3AF">
                          20
                        </text>

                        <defs>
                          <linearGradient
                            id="trendGrad"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#2563EB"
                              stopOpacity="0.18"
                            />
                            <stop
                              offset="100%"
                              stopColor="#2563EB"
                              stopOpacity="0.0"
                            />
                          </linearGradient>
                        </defs>

                        <path
                          d="M25,28 L60,26 L95,24 L130,22 L170,20 L170,64 L25,64 Z"
                          fill="url(#trendGrad)"
                        />

                        <path
                          d="M25,28 L60,26 L95,24 L130,22 L170,20"
                          fill="none"
                          stroke="#2563EB"
                          strokeWidth={2.2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        <text x="20" y="76" fontSize="7" fill="#9CA3AF">
                          Jan
                        </text>
                        <text x="53" y="76" fontSize="7" fill="#9CA3AF">
                          Feb
                        </text>
                        <text x="88" y="76" fontSize="7" fill="#9CA3AF">
                          Mar
                        </text>
                        <text x="123" y="76" fontSize="7" fill="#9CA3AF">
                          Apr
                        </text>
                        <text x="158" y="76" fontSize="7" fill="#9CA3AF">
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
      </div>
    </section>
  );
};

export default AboutHero;
