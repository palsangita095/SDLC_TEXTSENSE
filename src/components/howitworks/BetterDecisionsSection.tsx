const BetterDecisionsSection = () => {
  return (
    <section className="relative py-20 bg-gradient-to-b from-white via-indigo-50/20 to-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-inter font-extrabold tracking-tight text-gray-900 leading-[1.15]">
            Make Better Decisions With Better{" "}
            <br className="hidden sm:inline" />
            Understanding
          </h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap -mx-3 mb-6 items-stretch">
            <div className="w-full lg:w-7/12 px-3 mb-6 lg:mb-0 flex">
              <div className="w-full bg-white/95 border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between transition-all duration-300 hover:border-indigo-200 hover:shadow-indigo-500/10">
                <div className="flex items-start pr-0 sm:pr-4 mb-5 sm:mb-0">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mr-4">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 font-inter leading-snug mb-2">
                      Understand Customer{" "}
                      <br className="hidden sm:inline" /> Opinions
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-xs">
                      See exactly how customers feel about your product or service
                      across every channel, instantly.
                    </p>
                  </div>
                </div>

                <div className="shrink-0 self-start sm:self-center">
                  <span className="inline-flex items-center bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold px-3.5 py-1.5 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
                    84% Positive
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-5/12 px-3 flex">
              <div className="w-full bg-white/95 border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-center transition-all duration-300 hover:border-rose-200 hover:shadow-rose-500/10">
                <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center mb-4">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
                  </svg>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-gray-900 font-inter mb-2">
                  Identify Recurring Issues
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Catch repeated complaints early before they impact retention.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 items-stretch">
            <div className="w-full lg:w-5/12 px-3 mb-6 lg:mb-0 flex">
              <div className="w-full bg-white/95 border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between transition-all duration-300 hover:border-indigo-200 hover:shadow-indigo-500/10">
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.2"
                        d="M3 17l6-6 4 4 8-8m0 0h-5m5 0v5"
                      ></path>
                    </svg>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-gray-900 font-inter mb-2">
                    Discover Feedback Trends
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                    Track how sentiment shifts over time to see the impact of
                    changes.
                  </p>
                </div>

                <div className="pt-2">
                  <svg
                    className="w-full h-10 overflow-visible"
                    viewBox="0 0 260 36"
                  >
                    <path
                      d="M2,30 L55,28 L105,22 L155,16 L205,13 L258,7"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-7/12 px-3 flex">
              <div className="w-full bg-white/95 border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between transition-all duration-300 hover:border-indigo-200 hover:shadow-indigo-500/10">
                <div className="flex items-start pr-0 sm:pr-4 mb-5 sm:mb-0">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mr-4">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11 2v20c-5.07-.5-9-4.79-9-10s3.93-9.5 9-10zm2.03 0v8.99H22c-.47-4.74-4.24-8.52-8.97-8.99zm0 11.01V22c4.74-.47 8.5-4.25 8.97-8.99h-8.97z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 font-inter leading-snug mb-2">
                      Support Data-Informed{" "}
                      <br className="hidden sm:inline" /> Decisions
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-xs">
                      Act with confidence using insights backed by thousands of
                      real customer voices.
                    </p>
                  </div>
                </div>

                <div className="shrink-0 self-start sm:self-center">
                  <span className="inline-block bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-bold px-3.5 py-1.5 rounded-full">
                    124,582 Analyzed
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

export default BetterDecisionsSection;
