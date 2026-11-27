const BeforeAfterSection = () => {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-inter font-extrabold tracking-tight text-gray-900 leading-tight">
            From Thousands of Comments to Clear,
            <br className="hidden sm:block" />
            Actionable Insights.
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch">
          <div className="w-full lg:w-1/2 lg:mr-6 mb-6 lg:mb-0 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7 shadow-sm">
            <h3 className="text-[11px] sm:text-xs font-extrabold tracking-[2px] text-gray-400 mb-8">
              BEFORE TEXTSENSE
            </h3>

            <div className="relative h-[300px] sm:h-[330px]">
              <div className="absolute left-0 top-2 w-[48%] sm:w-[42%] rounded-xl border border-gray-100 bg-gray-50/80 p-3 sm:p-4 shadow-sm">
                <p className="text-[10px] sm:text-xs text-gray-500 leading-relaxed">
                  &ldquo;Too slow to respond...&rdquo;
                </p>
              </div>

              <div className="absolute right-0 top-[85px] w-[48%] sm:w-[42%] rounded-xl border border-gray-100 bg-gray-50/80 p-3 sm:p-4 shadow-sm">
                <p className="text-[10px] sm:text-xs text-gray-500 leading-relaxed">
                  &ldquo;Loved the new update!&rdquo;
                </p>
              </div>

              <div className="absolute left-[8%] bottom-[95px] w-[48%] sm:w-[42%] rounded-xl border border-gray-100 bg-gray-50/80 p-3 sm:p-4 shadow-sm">
                <p className="text-[10px] sm:text-xs text-gray-500 leading-relaxed">
                  &ldquo;Price increased again.&rdquo;
                </p>
              </div>

              <div className="absolute right-[5%] bottom-[45px] w-[48%] sm:w-[42%] rounded-xl border border-gray-100 bg-gray-50/80 p-3 sm:p-4 shadow-sm">
                <p className="text-[10px] sm:text-xs text-gray-500 leading-relaxed">
                  &ldquo;App crashed on login.&rdquo;
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm font-medium text-gray-500 text-center sm:text-left leading-relaxed">
              Unstructured, scattered feedback. No sentiment overview. No clear
              patterns.
            </p>
          </div>

          <div className="w-full lg:w-1/2 rounded-2xl border border-gray-200 bg-[#F8FAFC] p-5 sm:p-7 shadow-sm">
            <h3 className="text-[11px] sm:text-xs font-extrabold tracking-[2px] text-indigo-600 mb-7">
              WITH TEXTSENSE
            </h3>

            <div className="flex flex-col sm:flex-row mb-5">
              <div className="w-full sm:w-1/3 sm:mr-3 mb-3 sm:mb-0 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <p className="text-[10px] sm:text-[11px] font-medium text-gray-500 mb-2">
                  Total Feedback
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                  124,582
                </h3>
              </div>

              <div className="w-full sm:w-1/3 sm:mr-3 mb-3 sm:mb-0 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <p className="text-[10px] sm:text-[11px] font-medium text-gray-500 mb-2">
                  Positive
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-emerald-600">
                  84%
                </h3>
              </div>

              <div className="w-full sm:w-1/3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <p className="text-[10px] sm:text-[11px] font-medium text-gray-500 mb-2">
                  Negative
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-red-600">
                  6%
                </h3>
              </div>
            </div>

            <div className="rounded-xl border border-gray-100 bg-white p-4 sm:p-5 shadow-sm mb-5">
              <h4 className="text-xs font-bold text-gray-900 mb-4">
                Sentiment Trend
              </h4>

              <div className="w-full">
                <svg
                  className="w-full h-auto"
                  viewBox="0 0 420 115"
                  preserveAspectRatio="none"
                >
                  <line
                    x1="30"
                    y1="15"
                    x2="410"
                    y2="15"
                    stroke="#F1F5F9"
                    strokeWidth={1}
                  />
                  <line
                    x1="30"
                    y1="40"
                    x2="410"
                    y2="40"
                    stroke="#F1F5F9"
                    strokeWidth={1}
                  />
                  <line
                    x1="30"
                    y1="65"
                    x2="410"
                    y2="65"
                    stroke="#F1F5F9"
                    strokeWidth={1}
                  />
                  <line
                    x1="30"
                    y1="90"
                    x2="410"
                    y2="90"
                    stroke="#E5E7EB"
                    strokeWidth={1}
                  />

                  <text x="0" y="18" fontSize="9" fill="#9CA3AF">
                    80
                  </text>
                  <text x="0" y="43" fontSize="9" fill="#9CA3AF">
                    70
                  </text>
                  <text x="0" y="68" fontSize="9" fill="#9CA3AF">
                    60
                  </text>

                  <defs>
                    <linearGradient
                      id="sentimentGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#4338CA"
                        stopOpacity="0.12"
                      />
                      <stop
                        offset="100%"
                        stopColor="#4338CA"
                        stopOpacity="0"
                      />
                    </linearGradient>
                  </defs>

                  <path
                    d="M30 78 L105 65 L180 53 L255 43 L330 30 L405 18 L405 90 L30 90 Z"
                    fill="url(#sentimentGradient)"
                  />

                  <path
                    d="M30 78 L105 65 L180 53 L255 43 L330 30 L405 18"
                    fill="none"
                    stroke="#3730A3"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <text x="25" y="108" fontSize="9" fill="#9CA3AF">
                    Jan
                  </text>
                  <text x="100" y="108" fontSize="9" fill="#9CA3AF">
                    Feb
                  </text>
                  <text x="175" y="108" fontSize="9" fill="#9CA3AF">
                    Mar
                  </text>
                  <text x="250" y="108" fontSize="9" fill="#9CA3AF">
                    Apr
                  </text>
                  <text x="325" y="108" fontSize="9" fill="#9CA3AF">
                    May
                  </text>
                  <text x="395" y="108" fontSize="9" fill="#9CA3AF">
                    Jun
                  </text>
                </svg>
              </div>
            </div>

            <div className="flex flex-wrap items-center mb-5">
              <span className="rounded-full bg-white border border-gray-100 px-4 py-2 text-[11px] font-semibold text-gray-600 mr-2 mb-2">
                Support
              </span>
              <span className="rounded-full bg-white border border-gray-100 px-4 py-2 text-[11px] font-semibold text-gray-600 mr-2 mb-2">
                Pricing
              </span>
              <span className="rounded-full bg-white border border-gray-100 px-4 py-2 text-[11px] font-semibold text-gray-600 mb-2">
                UX
              </span>
            </div>

            <div className="flex items-center rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 sm:px-4 py-4">
              <div className="w-6 h-6 shrink-0 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                <i className="fa-solid fa-circle-check text-indigo-600 text-xs"></i>
              </div>
              <p className="text-[10px] sm:text-xs font-medium text-gray-700 leading-relaxed">
                Customers consistently praise fast support response times.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;
