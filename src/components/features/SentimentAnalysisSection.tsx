const SentimentAnalysisSection = () => {
  return (
    <section id="features" className="w-full bg-white py-16 lg:py-24">
      <div className="custom-container">
        <div className="flex flex-col items-center lg:flex-row">
          <div className="w-full rounded-[28px] bg-[#F1F5F9] p-5 shadow-[0_15px_35px_rgba(15,23,42,0.06)] sm:p-5 lg:w-1/2">
            <div className="rounded-[20px] border border-[#EEF0F5] bg-white p-4 sm:p-6">
              <div className="mb-6 flex flex-wrap items-center justify-between">
                <h3 className="text-lg font-bold text-[#151A35] sm:text-xl">
                  Sentiment Distribution
                </h3>

                <span className="mt-1 text-xs font-medium text-[#94A3B8] sm:mt-0 sm:text-sm">
                  12,408 analyzed
                </span>
              </div>

              <div className="flex flex-col items-center sm:flex-row">
                <div
                  className="relative mb-7 flex h-[180px] w-[180px] shrink-0 items-center justify-center rounded-full sm:mb-0"
                  style={{
                    background:
                      "conic-gradient(#10b981 0% 67.3%, #ffffff 67.3% 68%, #f43f5e 68% 78.6%, #ffffff 78.6% 79.3%, #94a3b8 79.3% 99.3%, #ffffff 99.3% 100%)",
                  }}
                >
                  <div className="absolute inset-[30px] flex flex-col items-center justify-center rounded-full bg-white">
                    <h3 className="text-3xl font-bold text-[#151A35]">68%</h3>

                    <p className="text-xs font-medium text-[#059669]">
                      Positive
                    </p>
                  </div>
                </div>

                <div className="w-full sm:pl-7">
                  <div className="mb-5">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-[#475569] sm:text-base">
                        Positive
                      </span>

                      <span className="font-bold text-[#151A35]">68%</span>
                    </div>

                    <div className="h-[9px] w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                      <div className="h-full w-[68%] rounded-full bg-[#10B981]"></div>
                    </div>
                  </div>

                  <div className="mb-5">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-[#475569] sm:text-base">
                        Neutral
                      </span>

                      <span className="font-bold text-[#151A35]">21%</span>
                    </div>

                    <div className="h-[9px] w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                      <div className="h-full w-[21%] rounded-full bg-[#94A3B8]"></div>
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-[#475569] sm:text-base">
                        Negative
                      </span>

                      <span className="font-bold text-[#151A35]">11%</span>
                    </div>

                    <div className="h-[9px] w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                      <div className="h-full w-[11%] rounded-full bg-[#F43F5E]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col items-start rounded-[18px] border border-[#EEF0F5] bg-white p-4 sm:flex-row sm:items-center">
              <span className="mb-3 shrink-0 rounded-full bg-[#ECFDF5] px-3 py-2 text-xs font-semibold text-[#059669] sm:mb-0">
                Positive
              </span>

              <p className="mb-3 w-full text-sm leading-6 text-[#334155] sm:mb-0 sm:ml-4 sm:flex-1">
                &quot;Checkout was effortless and my order arrived early.&quot;
              </p>

              <div className="flex w-full shrink-0 items-center sm:ml-4 sm:w-[150px]">
                <div className="h-[7px] flex-1 overflow-hidden rounded-full bg-[#F1F5F9]">
                  <div className="h-full w-[97%] rounded-full bg-[#10B981]"></div>
                </div>

                <span className="ml-3 text-sm font-bold text-[#151A35]">
                  97%
                </span>
              </div>
            </div>

            <div className="mt-3 flex flex-col items-start rounded-[18px] border border-[#EEF0F5] bg-white p-4 sm:flex-row sm:items-center">
              <span className="mb-3 shrink-0 rounded-full bg-[#FFF1F2] px-3 py-2 text-xs font-semibold text-[#F43F5E] sm:mb-0">
                Negative
              </span>

              <p className="mb-3 w-full text-sm leading-6 text-[#334155] sm:mb-0 sm:ml-4 sm:flex-1">
                &quot;Still waiting on my refund after two weeks.&quot;
              </p>

              <div className="flex w-full shrink-0 items-center sm:ml-4 sm:w-[150px]">
                <div className="h-[7px] flex-1 overflow-hidden rounded-full bg-[#F1F5F9]">
                  <div className="h-full w-[93%] rounded-full bg-[#F43F5E]"></div>
                </div>

                <span className="ml-3 text-sm font-bold text-[#151A35]">
                  93%
                </span>
              </div>
            </div>

            <div className="mt-3 flex flex-col items-start rounded-[18px] border border-[#FCD34D] bg-white p-4 sm:flex-row sm:items-center">
              <span className="mb-3 shrink-0 rounded-full bg-[#F1F5F9] px-3 py-2 text-xs font-semibold text-[#475569] sm:mb-0">
                Neutral
              </span>

              <p className="mb-3 w-full text-sm leading-6 text-[#334155] sm:mb-0 sm:ml-4 sm:flex-1">
                &quot;It&apos;s okay, I guess. Not what I expected.&quot;
              </p>

              <div className="flex w-full shrink-0 items-center sm:ml-4 sm:w-[150px]">
                <div className="h-[7px] flex-1 overflow-hidden rounded-full bg-[#F1F5F9]">
                  <div className="h-full w-[48%] rounded-full bg-[#FBBF24]"></div>
                </div>

                <span className="ml-3 text-sm font-bold text-[#D97706]">
                  48%
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center text-xs font-semibold text-[#D97706] sm:text-sm">
              <i className="fa-solid fa-flag mr-2"></i>
              Low confidence – flagged for review
            </div>
          </div>

          <div className="mt-12 w-full lg:mt-0 lg:w-1/2 lg:pl-[72px]">
            <p className="mb-4 text-xs font-bold tracking-[2px] text-[#4338CA] sm:text-sm">
              SENTIMENT ANALYSIS
            </p>

            <h2 className="mb-6 text-[30px] leading-[1.25] font-bold tracking-[-1px] text-[#151A35] sm:text-4xl lg:text-[40px]">
              Know How Customers Really Feel
            </h2>

            <p className="mb-9 max-w-[551px] text-base leading-8 text-[#52627C] sm:text-lg">
              Classify every customer comment into Positive, Neutral, or
              Negative sentiment with transparent confidence scores.
            </p>

            <div>
              <div className="mb-5 flex items-center">
                <span className="mr-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4338CA]">
                  <i className="fa-solid fa-check text-xs"></i>
                </span>

                <p className="text-sm font-medium text-[#334155] sm:text-lg">
                  Per-item confidence scoring
                </p>
              </div>

              <div className="mb-5 flex items-center">
                <span className="mr-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4338CA]">
                  <i className="fa-solid fa-check text-xs"></i>
                </span>

                <p className="text-sm font-medium text-[#334155] sm:text-lg">
                  Low-confidence auto-flagging
                </p>
              </div>

              <div className="flex items-center">
                <span className="mr-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4338CA]">
                  <i className="fa-solid fa-check text-xs"></i>
                </span>

                <p className="text-sm font-medium text-[#334155] sm:text-lg">
                  28 languages supported
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SentimentAnalysisSection;
