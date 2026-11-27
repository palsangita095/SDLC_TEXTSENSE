const FeedbackAnalyticsSection = () => {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="custom-container">
        <div className="flex flex-col items-center lg:flex-row">
          <div className="w-full min-w-0 rounded-[26px] bg-[#F5F7FC] p-4 shadow-[0_15px_35px_rgba(15,23,42,0.06)] sm:p-6 lg:w-1/2">
            <div className="mb-5 flex items-stretch">
              <div className="mr-3 min-w-0 flex-1 rounded-[18px] border border-[#EEF0F5] bg-white p-3 sm:mr-4 sm:p-5">
                <p className="mb-2 text-[10px] font-medium text-[#94A3B8] sm:text-sm">
                  Total feedback
                </p>

                <h3 className="mb-1 text-xl font-bold text-[#151A35] sm:text-[28px]">
                  12,408
                </h3>

                <p className="text-xs font-semibold text-[#059669] sm:text-sm">
                  +9.2%
                </p>
              </div>

              <div className="mr-3 min-w-0 flex-1 rounded-[18px] border border-[#EEF0F5] bg-white p-3 sm:mr-4 sm:p-5">
                <p className="mb-2 text-[10px] font-medium text-[#94A3B8] sm:text-sm">
                  Avg. sentiment
                </p>

                <h3 className="mb-1 text-xl font-bold text-[#151A35] sm:text-[28px]">
                  +0.57
                </h3>

                <p className="text-xs font-semibold text-[#059669] sm:text-sm">
                  +0.04
                </p>
              </div>

              <div className="min-w-0 flex-1 rounded-[18px] border border-[#EEF0F5] bg-white p-3 sm:p-5">
                <p className="mb-2 text-[10px] font-medium text-[#94A3B8] sm:text-sm">
                  Needs attention
                </p>

                <h3 className="mb-1 text-xl font-bold text-[#151A35] sm:text-[28px]">
                  42
                </h3>

                <p className="text-xs font-semibold text-[#F43F5E] sm:text-sm">
                  +14%
                </p>
              </div>
            </div>

            <div className="mb-5 rounded-[18px] border border-[#EEF0F5] bg-white p-4 sm:p-5">
              <div className="mb-5 flex flex-wrap items-center justify-between">
                <h3 className="text-base font-bold text-[#151A35] sm:text-xl">
                  Sentiment over time
                </h3>

                <div className="mt-2 flex items-center sm:mt-0">
                  <div className="mr-3 flex items-center">
                    <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[#10B981]"></span>
                    <span className="text-[10px] text-[#64748B] sm:text-sm">
                      Positive
                    </span>
                  </div>

                  <div className="flex items-center">
                    <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[#F43F5E]"></span>
                    <span className="text-[10px] text-[#64748B] sm:text-sm">
                      Negative
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full min-w-0">
                <svg
                  viewBox="0 0 540 190"
                  className="block h-auto w-full"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                >
                  <line
                    x1="42"
                    y1="25"
                    x2="530"
                    y2="25"
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />
                  <line
                    x1="42"
                    y1="72"
                    x2="530"
                    y2="72"
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />
                  <line
                    x1="42"
                    y1="119"
                    x2="530"
                    y2="119"
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />
                  <line
                    x1="42"
                    y1="166"
                    x2="530"
                    y2="166"
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />

                  <g fill="#94A3B8" fontSize="12" textAnchor="end">
                    <text x="36" y="29">
                      60%
                    </text>
                    <text x="36" y="76">
                      40%
                    </text>
                    <text x="36" y="123">
                      20%
                    </text>
                    <text x="36" y="170">
                      0%
                    </text>
                  </g>

                  <path
                    d="M42 20C75 17 95 14 112 15S160 19 182 16S225 9 252 9S300 8 322 6S375 3 392 4S445 7 462 6S510 6 530 6L530 166 L42 166 Z"
                    fill="#10B981"
                    opacity="0.08"
                  />

                  <path
                    d="M42 20C75 17 95 14 112 15S160 19 182 16S225 9 252 9S300 8 322 6S375 3 392 4S445 7 462 6S510 6 530 6"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  <path
                    d="M42 145C75 142 95 141 112 142S160 146 182 144S225 142 252 141S300 138 322 139S375 143 392 140S445 134 462 136S510 137 530 137"
                    fill="none"
                    stroke="#F43F5E"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  <g fill="#94A3B8" fontSize="12" textAnchor="middle">
                    <text x="42" y="180">
                      W1
                    </text>
                    <text x="112" y="180">
                      W2
                    </text>
                    <text x="182" y="180">
                      W3
                    </text>
                    <text x="252" y="180">
                      W4
                    </text>
                    <text x="322" y="180">
                      W5
                    </text>
                    <text x="392" y="180">
                      W6
                    </text>
                    <text x="462" y="180">
                      W7
                    </text>
                    <text x="530" y="180">
                      W8
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            <div className="rounded-[18px] border border-[#EEF0F5] bg-white p-4 sm:p-5">
              <h3 className="mb-6 text-base font-bold text-[#151A35] sm:text-xl">
                Category breakdown
              </h3>

              <div className="mb-2 flex items-center">
                <span className="w-[68px] shrink-0 pr-2 text-right text-[10px] text-[#64748B] sm:w-[70px] sm:text-sm">
                  Shipping
                </span>

                <div className="h-[32px] flex-1 overflow-hidden bg-[#E0E7FF]">
                  <div className="h-full w-[76%] bg-[#4338CA]"></div>
                </div>
              </div>

              <div className="mb-2 flex items-center">
                <span className="w-[68px] shrink-0 pr-2 text-right text-[10px] text-[#64748B] sm:w-[70px] sm:text-sm">
                  Service
                </span>

                <div className="h-[32px] flex-1 overflow-hidden bg-[#E0E7FF]">
                  <div className="h-full w-[64%] bg-[#4338CA]"></div>
                </div>
              </div>

              <div className="mb-2 flex items-center">
                <span className="w-[68px] shrink-0 pr-2 text-right text-[10px] text-[#64748B] sm:w-[70px] sm:text-sm">
                  Product
                </span>

                <div className="h-[32px] flex-1 overflow-hidden bg-[#E0E7FF]">
                  <div className="h-full w-[81%] bg-[#4338CA]"></div>
                </div>
              </div>

              <div className="flex items-center">
                <span className="w-[68px] shrink-0 pr-2 text-right text-[10px] text-[#64748B] sm:w-[70px] sm:text-sm">
                  Billing
                </span>

                <div className="h-[32px] flex-1 overflow-hidden bg-[#E0E7FF]">
                  <div className="h-full w-[72%] bg-[#4338CA]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 w-full min-w-0 lg:mt-0 lg:w-1/2 lg:pl-[72px]">
            <p className="mb-4 text-xs font-bold tracking-[2px] text-[#4338CA] sm:text-sm">
              CUSTOMER FEEDBACK ANALYTICS
            </p>

            <h2 className="mb-6 text-[30px] leading-[1.2] font-bold tracking-[-1px] text-[#151A35] sm:text-4xl lg:text-[40px]">
              Turn Feedback Into Clear
              <br className="hidden lg:block" />
              Business
              <br className="hidden lg:block" />
              Intelligence
            </h2>

            <p className="mb-9 max-w-[550px] text-base leading-8 text-[#52627C] sm:text-lg">
              Understand feedback volume, sentiment mix, category performance,
              <br className="hidden lg:block" />
              and items requiring attention.
            </p>

            <div>
              <div className="mb-5 flex items-center">
                <span className="mr-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4338CA]">
                  <i className="fa-solid fa-check text-xs"></i>
                </span>

                <p className="text-sm font-medium text-[#334155] sm:text-lg">
                  Sentiment over time
                </p>
              </div>

              <div className="mb-5 flex items-center">
                <span className="mr-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4338CA]">
                  <i className="fa-solid fa-check text-xs"></i>
                </span>

                <p className="text-sm font-medium text-[#334155] sm:text-lg">
                  Category breakdown
                </p>
              </div>

              <div className="flex items-center">
                <span className="mr-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4338CA]">
                  <i className="fa-solid fa-check text-xs"></i>
                </span>

                <p className="text-sm font-medium text-[#334155] sm:text-lg">
                  Needs-attention queue
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeedbackAnalyticsSection;
