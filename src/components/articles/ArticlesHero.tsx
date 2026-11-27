const ArticlesHero = () => {
  return (
    <section className="bg-white py-[74px]">
      <div className="article-container">
        <div className="flex flex-col items-center gap-16 lg:flex-row xl:gap-24">
          <div className="w-full lg:w-[46%]">
            <span className="mb-6 inline-flex items-center rounded-full border border-[#DCE3FF] bg-[#EEF2FF] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#4338CA]">
              <span className="mr-2 h-2 w-2 rounded-full bg-[#4338CA]"></span>
              TEXTSENSE INSIGHTS
            </span>

            <h1 className="font-manrope text-[38px] font-extrabold leading-[1.12] tracking-[-1.4px] text-[#151A2B] sm:text-[48px] lg:text-[58px]">
              Understand Your Customers.{" "}
              <br className="hidden sm:block" />
              <span className="text-[#4338CA]">Discover What Matters.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#64748B] sm:text-lg">
              Uncover the emotional truth behind every interaction. Our
              AI-driven engine processes thousands of data points to give you
              the clarity you need to scale your business.
            </p>

            <div className="mt-9 flex h-16 items-center rounded-[18px] border border-[#E2E8F0] bg-[#F8F9FC] px-5 shadow-sm transition focus-within:border-[#C7D2FE] focus-within:bg-white focus-within:shadow-[0_12px_35px_rgba(67,56,202,0.10)]">
              <i className="fa-solid fa-magnifying-glass mr-3 text-sm text-[#94A3B8]"></i>
              <input
                type="search"
                aria-label="Search insights"
                placeholder="Search insights, guides, and trends..."
                className="h-full w-full border-0 bg-transparent font-inter text-sm text-[#151A2B] outline-none placeholder:text-[#94A3B8]"
              />
              <span className="hidden rounded-xl bg-[#4338CA] px-4 py-2 text-xs font-bold text-white sm:inline-flex">
                Search
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="#latest-insights"
                className="rounded-full bg-[#4338CA] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#3730A3]"
              >
                Customer Experience
              </a>
              <a
                href="#latest-insights"
                className="rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#475569] transition hover:border-[#C7D2FE] hover:text-[#4338CA]"
              >
                Sentiment Analysis
              </a>
              <a
                href="#latest-insights"
                className="rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#475569] transition hover:border-[#C7D2FE] hover:text-[#4338CA]"
              >
                AI &amp; Analytics
              </a>
              <a
                href="#latest-insights"
                className="rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#475569] transition hover:border-[#C7D2FE] hover:text-[#4338CA]"
              >
                Feedback Intelligence
              </a>
            </div>
          </div>

          <div className="w-full lg:w-[49%]">
            <div className="relative rounded-[24px] border border-[#E2E8F0] bg-white p-4 shadow-[0_28px_80px_rgba(21,26,43,0.14)] transition duration-500 hover:-translate-y-1 sm:rounded-[28px] sm:p-5">
              <div className="rounded-[18px] bg-[#F8F9FC] p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B6B]"></span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFC107]"></span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#39D98A]"></span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#94A3B8]">
                    Live Analytics Preview
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-[#E8ECF4] bg-white p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#94A3B8]">
                      Overall Sentiment
                    </p>
                    <div className="mt-2 flex items-end gap-2">
                      <span className="text-2xl font-bold text-[#151A2B]">
                        84.2
                      </span>
                      <span className="mb-1 inline-flex items-center text-[11px] font-bold text-[#10B981]">
                        <i className="fa-solid fa-arrow-up mr-1"></i>
                        12.4%
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E8ECF4] bg-white p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#94A3B8]">
                      Processing Rate
                    </p>
                    <div className="mt-2 flex items-end gap-2">
                      <span className="text-2xl font-bold text-[#151A2B]">
                        12.4k
                      </span>
                      <span className="mb-1 text-[11px] font-semibold text-[#94A3B8]">
                        msg/hr
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-[#E8ECF4] bg-white p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#151A2B]">
                        Weekly Sentiment
                      </p>
                      <p className="text-[10px] text-[#94A3B8]">Last 7 days</p>
                    </div>
                    <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[10px] font-bold text-[#059669]">
                      +8.6%
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 650 205"
                    className="h-[150px] w-full"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Weekly sentiment trend"
                  >
                    <defs>
                      <linearGradient
                        id="sentimentArea"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#4338CA"
                          stopOpacity="0.18"
                        />
                        <stop
                          offset="100%"
                          stopColor="#4338CA"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>

                    <line
                      x1="54"
                      y1="28"
                      x2="620"
                      y2="28"
                      stroke="#EEF1F6"
                    />
                    <line
                      x1="54"
                      y1="78"
                      x2="620"
                      y2="78"
                      stroke="#EEF1F6"
                    />
                    <line
                      x1="54"
                      y1="128"
                      x2="620"
                      y2="128"
                      stroke="#EEF1F6"
                    />
                    <line
                      x1="54"
                      y1="178"
                      x2="620"
                      y2="178"
                      stroke="#E8ECF4"
                    />

                    <text
                      x="14"
                      y="32"
                      fill="#A3AEC2"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                    >
                      100
                    </text>
                    <text
                      x="22"
                      y="82"
                      fill="#A3AEC2"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                    >
                      50
                    </text>
                    <text
                      x="30"
                      y="182"
                      fill="#A3AEC2"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                    >
                      0
                    </text>

                    <path
                      d="M54 144 C92 136 112 118 150 124 C188 130 208 92 246 98 C284 104 304 70 342 76 C380 82 400 58 438 64 C476 70 496 42 534 50 C572 58 592 30 620 36 L620 178 L54 178 Z"
                      fill="url(#sentimentArea)"
                    />
                    <path
                      d="M54 144 C92 136 112 118 150 124 C188 130 208 92 246 98 C284 104 304 70 342 76 C380 82 400 58 438 64 C476 70 496 42 534 50 C572 58 592 30 620 36"
                      stroke="#4338CA"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="620" cy="36" r="5" fill="#4338CA" />
                    <circle
                      cx="620"
                      cy="36"
                      r="9"
                      fill="#4338CA"
                      fillOpacity="0.15"
                    />

                    <text
                      x="54"
                      y="198"
                      fill="#A3AEC2"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                    >
                      Mon
                    </text>
                    <text
                      x="148"
                      y="198"
                      fill="#A3AEC2"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                    >
                      Tue
                    </text>
                    <text
                      x="244"
                      y="198"
                      fill="#A3AEC2"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                    >
                      Wed
                    </text>
                    <text
                      x="340"
                      y="198"
                      fill="#A3AEC2"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                    >
                      Thu
                    </text>
                    <text
                      x="436"
                      y="198"
                      fill="#A3AEC2"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                    >
                      Fri
                    </text>
                    <text
                      x="532"
                      y="198"
                      fill="#A3AEC2"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                    >
                      Sat
                    </text>
                    <text
                      x="620"
                      y="198"
                      fill="#A3AEC2"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                    >
                      Sun
                    </text>
                  </svg>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#EEF2FF] px-3 py-1.5 text-[10px] font-bold text-[#4338CA]">
                    #FastLoading
                  </span>
                  <span className="rounded-full bg-[#FEF2F2] px-3 py-1.5 text-[10px] font-bold text-[#DC2626]">
                    #UXConfusion
                  </span>
                  <span className="rounded-full bg-[#ECFDF5] px-3 py-1.5 text-[10px] font-bold text-[#059669]">
                    #SupportExcellence
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#11152F] p-4 text-white">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#A5B4FC]">
                    <i className="fa-solid fa-bolt"></i>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A5B4FC]">
                      AI Insight
                    </p>
                    <p className="mt-1 text-xs font-semibold leading-5 text-white">
                      New positive trend detected
                    </p>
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

export default ArticlesHero;
