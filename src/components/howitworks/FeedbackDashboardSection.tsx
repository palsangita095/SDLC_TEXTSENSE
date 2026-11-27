const FeedbackDashboardSection = () => {
  return (
    <section className="relative py-20 bg-gradient-to-b from-white via-indigo-50/20 to-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-inter font-extrabold tracking-tight text-gray-900 leading-[1.15] mb-3">
            A Complete View of Your Customer Feedback
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-medium">
            Everything you need, in a single intelligent dashboard.
          </p>
        </div>

        <div className="max-w-6xl mx-auto bg-white/95 border border-gray-200/90 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-indigo-500/10">
          <div className="flex flex-wrap -mx-3 mb-8 pb-8 border-b border-gray-100">
            <div className="w-full sm:w-1/2 lg:w-1/4 px-3 mb-4 lg:mb-0">
              <div className="bg-gray-50/90 border border-gray-200/70 rounded-2xl p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                  Feedback Volume
                </span>
                <span className="text-2xl font-extrabold text-gray-900 block">
                  124,582
                </span>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/4 px-3 mb-4 lg:mb-0">
              <div className="bg-gray-50/90 border border-gray-200/70 rounded-2xl p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                  Positive
                </span>
                <span className="text-2xl font-extrabold text-emerald-600 block">
                  84%
                </span>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/4 px-3 mb-4 sm:mb-0">
              <div className="bg-gray-50/90 border border-gray-200/70 rounded-2xl p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                  Neutral
                </span>
                <span className="text-2xl font-extrabold text-amber-500 block">
                  10%
                </span>
              </div>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/4 px-3">
              <div className="bg-gray-50/90 border border-gray-200/70 rounded-2xl p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                  Negative
                </span>
                <span className="text-2xl font-extrabold text-rose-600 block">
                  6%
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 mb-8 pb-8 border-b border-gray-100 items-stretch">
            <div className="w-full lg:w-1/3 px-3 mb-6 lg:mb-0 flex">
              <div className="w-full bg-gray-50/70 border border-gray-200/70 rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 block mb-4">
                    Sentiment Distribution
                  </span>
                  <div className="flex items-center justify-center py-4">
                    <svg className="w-32 h-32 -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx="18"
                        cy="18"
                        r="13.5"
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="4.5"
                      ></circle>
                      <circle
                        cx="18"
                        cy="18"
                        r="13.5"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="4.5"
                        strokeDasharray="84 100"
                        strokeLinecap="butt"
                      ></circle>
                      <circle
                        cx="18"
                        cy="18"
                        r="13.5"
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="4.5"
                        strokeDasharray="10 100"
                        strokeDashoffset="-84"
                        strokeLinecap="butt"
                      ></circle>
                      <circle
                        cx="18"
                        cy="18"
                        r="13.5"
                        fill="none"
                        stroke="#EF4444"
                        strokeWidth="4.5"
                        strokeDasharray="6 100"
                        strokeDashoffset="-94"
                        strokeLinecap="butt"
                      ></circle>
                    </svg>
                  </div>
                </div>
                <div className="flex items-center justify-center space-x-4 text-[10px] font-semibold text-gray-600 pt-3">
                  <span className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5"></span>
                    Positive
                  </span>
                  <span className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-amber-500 mr-1.5"></span>
                    Neutral
                  </span>
                  <span className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-rose-500 mr-1.5"></span>
                    Negative
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/3 px-3 mb-6 lg:mb-0 flex">
              <div className="w-full bg-gray-50/70 border border-gray-200/70 rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 block mb-4">
                    Sentiment Trend Over Time
                  </span>
                  <div className="w-full py-2">
                    <svg
                      className="w-full h-32 overflow-visible"
                      viewBox="0 0 280 90"
                    >
                      <line
                        x1="0"
                        y1="15"
                        x2="280"
                        y2="15"
                        stroke="#E5E7EB"
                        strokeWidth="1"
                      />
                      <line
                        x1="0"
                        y1="45"
                        x2="280"
                        y2="45"
                        stroke="#E5E7EB"
                        strokeWidth="1"
                      />
                      <line
                        x1="0"
                        y1="75"
                        x2="280"
                        y2="75"
                        stroke="#E5E7EB"
                        strokeWidth="1"
                      />

                      <path
                        d="M10,40 Q90,32 150,25 T270,18"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M10,65 Q90,68 150,70 T270,72"
                        fill="none"
                        stroke="#EF4444"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />

                      <text x="10" y="87" fontSize="7" fill="#9CA3AF">
                        Jan
                      </text>
                      <text x="80" y="87" fontSize="7" fill="#9CA3AF">
                        Mar
                      </text>
                      <text x="145" y="87" fontSize="7" fill="#9CA3AF">
                        May
                      </text>
                      <text x="210" y="87" fontSize="7" fill="#9CA3AF">
                        Jul
                      </text>
                      <text x="255" y="87" fontSize="7" fill="#9CA3AF">
                        Sep
                      </text>
                    </svg>
                  </div>
                </div>
                <div className="flex items-center justify-center space-x-4 text-[10px] font-semibold text-gray-600 pt-3">
                  <span className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5"></span>
                    Positive
                  </span>
                  <span className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-rose-500 mr-1.5"></span>
                    Negative
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/3 px-3 flex">
              <div className="w-full bg-gray-50/70 border border-gray-200/70 rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 block mb-4">
                    Top Keywords
                  </span>
                  <div className="space-y-3 py-2">
                    <div>
                      <div className="flex justify-between text-[10px] font-semibold text-gray-600 mb-1">
                        <span>UX</span>
                        <span>42</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-indigo-600 h-3 rounded-full"
                          style={{ width: "45%" }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[10px] font-semibold text-gray-600 mb-1">
                        <span>Pricing</span>
                        <span>68</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-indigo-600 h-3 rounded-full"
                          style={{ width: "65%" }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[10px] font-semibold text-gray-600 mb-1">
                        <span>Delivery</span>
                        <span>85</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-indigo-600 h-3 rounded-full"
                          style={{ width: "80%" }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[10px] font-semibold text-gray-600 mb-1">
                        <span>Support</span>
                        <span>94</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-indigo-600 h-3 rounded-full"
                          style={{ width: "95%" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 mb-8 items-stretch">
            <div className="w-full lg:w-1/2 px-3 mb-6 lg:mb-0 flex">
              <div className="w-full bg-gray-50/70 border border-gray-200/70 rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 block mb-4">
                    Feedback Category Breakdown
                  </span>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1.5">
                        <span>Support</span>
                        <span>42%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-indigo-600 h-2 rounded-full"
                          style={{ width: "42%" }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1.5">
                        <span>Pricing</span>
                        <span>28%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-indigo-600 h-2 rounded-full"
                          style={{ width: "28%" }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1.5">
                        <span>Delivery</span>
                        <span>18%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-indigo-600 h-2 rounded-full"
                          style={{ width: "18%" }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1.5">
                        <span>UX</span>
                        <span>12%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-indigo-600 h-2 rounded-full"
                          style={{ width: "12%" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2 px-3 flex">
              <div className="w-full bg-gray-50/70 border border-gray-200/70 rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 block mb-4">
                    Recent Feedback
                  </span>
                  <div className="space-y-3">
                    <div className="bg-white border border-gray-200/80 rounded-xl p-3 flex items-center justify-between text-xs">
                      <span className="text-gray-800 font-medium truncate max-w-[180px] sm:max-w-xs">
                        &ldquo;The onboarding was smooth...&rdquo;
                      </span>
                      <div className="flex items-center space-x-3 shrink-0">
                        <span className="text-emerald-600 font-semibold">
                          Positive
                        </span>
                        <span className="text-gray-500">Support</span>
                        <span className="text-gray-400">Jun 12</span>
                      </div>
                    </div>
                    <div className="bg-white border border-gray-200/80 rounded-xl p-3 flex items-center justify-between text-xs">
                      <span className="text-gray-800 font-medium truncate max-w-[180px] sm:max-w-xs">
                        &ldquo;Delivery was late again...&rdquo;
                      </span>
                      <div className="flex items-center space-x-3 shrink-0">
                        <span className="text-rose-600 font-semibold">
                          Negative
                        </span>
                        <span className="text-gray-500">Delivery</span>
                        <span className="text-gray-400">Jun 11</span>
                      </div>
                    </div>
                    <div className="bg-white border border-gray-200/80 rounded-xl p-3 flex items-center justify-between text-xs">
                      <span className="text-gray-800 font-medium truncate max-w-[180px] sm:max-w-xs">
                        &ldquo;Pricing feels fair for value...&rdquo;
                      </span>
                      <div className="flex items-center space-x-3 shrink-0">
                        <span className="text-amber-500 font-semibold">
                          Neutral
                        </span>
                        <span className="text-gray-500">Pricing</span>
                        <span className="text-gray-400">Jun 10</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 items-stretch">
            <div className="w-full lg:w-1/2 px-3 mb-4 lg:mb-0">
              <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-3.5 flex items-center space-x-3">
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
                <p className="text-xs text-indigo-900 font-medium">
                  Customers consistently praise fast support response times.
                </p>
              </div>
            </div>

            <div className="w-full lg:w-1/2 px-3">
              <div className="bg-rose-50 border border-rose-100 rounded-2xl p-3.5 flex items-center space-x-3">
                <div className="w-6 h-6 rounded-lg bg-rose-600 text-white flex items-center justify-center shrink-0">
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
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    ></path>
                  </svg>
                </div>
                <p className="text-xs text-rose-900 font-medium">
                  Delivery delays are a recurring complaint theme this month.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeedbackDashboardSection;
