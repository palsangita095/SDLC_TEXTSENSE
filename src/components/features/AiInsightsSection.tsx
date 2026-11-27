const AiInsightsSection = () => {
  return (
    <section className="w-full bg-[#F7F8FC] py-16 sm:py-20 lg:py-[110px]">
      <div className="custom-container">
        <div className="flex flex-col items-center lg:flex-row">
          <div className="w-full min-w-0 lg:w-1/2 lg:pr-10">
            <p className="mb-4 text-xs font-bold tracking-[2px] text-[#4338CA] sm:text-sm">
              AI-POWERED INSIGHTS
            </p>

            <h2 className="mb-6 text-[30px] leading-[1.2] font-bold tracking-normal text-[#151A35] sm:text-4xl lg:text-[40px]">
              Know What Changed, Why It
              <br className="hidden lg:block" />
              Matters, and What to Do Next
            </h2>

            <p className="mb-9 max-w-[600px] text-base leading-8 text-[#52627C] sm:text-lg">
              Generate plain-language summaries that help teams understand
              customer issues and identify the next action.
            </p>

            <div>
              <div className="mb-5 flex items-center">
                <span className="mr-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4338CA]">
                  <i className="fa-solid fa-check text-xs"></i>
                </span>

                <p className="text-sm font-medium text-[#334155] sm:text-lg">
                  Plain-language summaries
                </p>
              </div>

              <div className="mb-5 flex items-center">
                <span className="mr-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4338CA]">
                  <i className="fa-solid fa-check text-xs"></i>
                </span>

                <p className="text-sm font-medium text-[#334155] sm:text-lg">
                  Theme and root-cause hints
                </p>
              </div>

              <div className="mb-5 flex items-center">
                <span className="mr-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4338CA]">
                  <i className="fa-solid fa-check text-xs"></i>
                </span>

                <p className="text-sm font-medium text-[#334155] sm:text-lg">
                  Weekly digest
                </p>
              </div>

              <div className="flex items-center">
                <span className="mr-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4338CA]">
                  <i className="fa-solid fa-check text-xs"></i>
                </span>

                <p className="text-sm font-medium text-[#334155] sm:text-lg">
                  Suggested team ownership
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 w-full min-w-0 lg:mt-0 lg:w-1/2 lg:pl-5">
            <div className="w-full rounded-[26px] bg-gradient-to-br from-[#11152F] to-[#26247C] p-5 text-white shadow-[0_20px_45px_rgba(30,27,75,0.20)] sm:p-7 lg:p-9">
              <div className="mb-7 flex flex-wrap items-center justify-between">
                <div className="mb-2 flex items-center sm:mb-0">
                  <i className="fa-solid fa-wand-magic-sparkles mr-3 text-base text-[#C7D2FE]"></i>

                  <span className="text-sm font-semibold text-[#CBD5F1] sm:text-base">
                    AI Insight · This week
                  </span>
                </div>

                <span className="rounded-full bg-[#3B3A82] px-4 py-2 text-xs font-medium text-white sm:text-sm">
                  Confidence 91%
                </span>
              </div>

              <h3 className="mb-7 text-xl leading-[1.35] font-bold text-white sm:text-2xl">
                Refund delays are now the top negative
                <br className="hidden xl:block" />
                theme, up 14% this week.
              </h3>

              <div className="mb-6 flex flex-col sm:flex-row">
                <div className="mb-4 min-w-0 flex-1 rounded-[20px] border border-white/10 bg-white/[0.07] p-4 sm:mb-0 sm:mr-4 sm:p-5">
                  <h4 className="mb-4 text-xs font-bold tracking-wide text-[#C7D2FE]">
                    ROOT-CAUSE HINTS
                  </h4>

                  <div className="mb-4 flex items-center">
                    <span className="mr-3 h-3 w-3 shrink-0 rounded-full border-[4px] border-[#FB8FA4]"></span>

                    <p className="text-xs leading-5 text-[#D5D9EA] sm:text-sm">
                      Manual approval backlog
                    </p>
                  </div>

                  <div className="mb-4 flex items-center">
                    <span className="mr-3 h-3 w-3 shrink-0 rounded-full border-[4px] border-[#FB8FA4]"></span>

                    <p className="text-xs leading-5 text-[#D5D9EA] sm:text-sm">
                      Payment gateway lag
                    </p>
                  </div>

                  <div className="flex items-center">
                    <span className="mr-3 h-3 w-3 shrink-0 rounded-full border-[4px] border-[#FB8FA4]"></span>

                    <p className="text-xs leading-5 text-[#D5D9EA] sm:text-sm">
                      No status updates sent
                    </p>
                  </div>
                </div>

                <div className="min-w-0 flex-1 rounded-[20px] border border-white/10 bg-white/[0.07] p-4 sm:p-5">
                  <h4 className="mb-4 text-xs font-bold tracking-wide text-[#C7D2FE]">
                    EVIDENCE
                  </h4>

                  <h3 className="mb-1 text-3xl font-bold text-white sm:text-4xl">
                    312
                  </h3>

                  <p className="mb-3 text-xs text-[#CBD5E1] sm:text-sm">
                    mentions of &quot;refund&quot;
                  </p>

                  <div className="h-[7px] w-full overflow-hidden rounded-full bg-[#41436F]">
                    <div className="h-full w-[74%] rounded-full bg-[#FB7185]"></div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col rounded-[20px] border border-white/10 bg-white/[0.10] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="mb-4 flex min-w-0 items-center sm:mb-0">
                  <span className="mr-3 flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[15px] bg-[#2563EB] text-xl text-white">
                    <i className="fa-solid fa-headset"></i>
                  </span>

                  <div className="min-w-0">
                    <p className="mb-1 text-xs text-[#C7D2FE] sm:text-sm">
                      Suggested Owner
                    </p>

                    <h4 className="text-base font-bold text-white sm:text-lg">
                      Service Ops
                    </h4>
                  </div>
                </div>

                <a
                  href="#"
                  className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#151A35] transition duration-300 hover:bg-[#E0E7FF] sm:ml-3"
                >
                  Assign action
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiInsightsSection;
