const volumeWeeks = [
  { week: "W1", height: "h-[48%]", color: "bg-[#C7D2FE]" },
  { week: "W2", height: "h-[55%]", color: "bg-[#C7D2FE]" },
  { week: "W3", height: "h-[52%]", color: "bg-[#C7D2FE]" },
  { week: "W4", height: "h-[67%]", color: "bg-[#A5B4FC]" },
  { week: "W5", height: "h-[76%]", color: "bg-[#818CF8]" },
  { week: "W6", height: "h-[70%]", color: "bg-[#6366F1]" },
  { week: "W7", height: "h-[86%]", color: "bg-[#4F46E5]" },
  { week: "W8", height: "h-[95%]", color: "bg-[#4338CA]" },
];

const attentionItems = [
  {
    label: "Negative · 93%",
    labelClass: "bg-[#FFF1F2] text-[#E11D48]",
    quote: "Still waiting on my refund after two weeks.",
  },
  {
    label: "Low confidence · 48%",
    labelClass: "bg-[#FFF7ED] text-[#D97706]",
    quote: "It's okay, I guess. Not what I expected.",
  },
  {
    label: "Negative · 89%",
    labelClass: "bg-[#FFF1F2] text-[#E11D48]",
    quote: "Support never replied to my ticket.",
  },
];

const PlatformPreviewSection = () => {
  return (
    <section className="w-full overflow-hidden bg-gradient-to-br from-[#11152F] via-[#211F67] to-[#171C55] py-16 sm:py-20 lg:py-[110px]">
      <div className="custom-container">
        <div className="mx-auto mb-12 max-w-[850px] text-center sm:mb-16">
          <p className="mb-4 text-xs font-bold tracking-[2px] text-[#A5B4FC] sm:text-sm">
            PLATFORM PREVIEW
          </p>

          <h2 className="text-[30px] leading-[1.2] font-bold tracking-[-1px] text-white sm:text-4xl lg:text-[40px]">
            Everything Connected in One Intelligence
            <br className="hidden sm:block" />
            Platform.
          </h2>
        </div>

        <div className="w-full overflow-hidden rounded-[20px] border border-white/10 bg-white shadow-[0_25px_60px_rgba(0,0,0,0.25)] sm:rounded-[26px]">
          <div className="flex h-[50px] items-center border-b border-[#E2E8F0] bg-[#F1F5F9] px-4 sm:px-6">
            <div className="mr-5 flex shrink-0 items-center">
              <span className="mr-2 h-3 w-3 rounded-full bg-[#FB7185]"></span>

              <span className="mr-2 h-3 w-3 rounded-full bg-[#FBBF24]"></span>

              <span className="h-3 w-3 rounded-full bg-[#34D399]"></span>
            </div>

            <div className="flex h-7 w-full max-w-[480px] items-center rounded-md bg-white px-3">
              <i className="fa-solid fa-lock mr-2 text-[11px] text-[#94A3B8]"></i>

              <span className="truncate text-xs text-[#94A3B8]">
                app.textsense.ai/dashboard
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row">
            <aside className="w-full bg-[#11152F] p-4 text-white sm:p-6 lg:w-[230px] lg:shrink-0">
              <div className="mb-5 flex items-center lg:mb-7">
                <span className="mr-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4338CA] text-white">
                  <i className="fa-solid fa-wave-square text-sm"></i>
                </span>

                <h3 className="text-sm font-bold tracking-wide text-white">
                  TEXTSENSE
                </h3>
              </div>

              <nav className="flex flex-wrap lg:block">
                <a
                  href="#"
                  className="mb-2 mr-2 flex items-center rounded-lg bg-[#4338CA] px-3 py-3 text-sm font-medium text-white lg:mr-0"
                >
                  <i className="fa-solid fa-chart-pie mr-2"></i>
                  Overview
                </a>

                <a
                  href="#"
                  className="mb-2 mr-2 flex items-center rounded-lg px-3 py-3 text-sm font-medium text-[#CBD5E1] transition hover:bg-white/10 lg:mr-0"
                >
                  <i className="fa-solid fa-face-smile mr-2"></i>
                  Sentiment
                </a>

                <a
                  href="#"
                  className="mb-2 mr-2 flex items-center rounded-lg px-3 py-3 text-sm font-medium text-[#CBD5E1] transition hover:bg-white/10 lg:mr-0"
                >
                  <i className="fa-solid fa-hashtag mr-2"></i>
                  Keywords
                </a>

                <a
                  href="#"
                  className="mb-2 mr-2 flex items-center rounded-lg px-3 py-3 text-sm font-medium text-[#CBD5E1] transition hover:bg-white/10 lg:mr-0"
                >
                  <i className="fa-solid fa-layer-group mr-2"></i>
                  Categories
                </a>

                <a
                  href="#"
                  className="mb-2 mr-2 flex items-center rounded-lg px-3 py-3 text-sm font-medium text-[#CBD5E1] transition hover:bg-white/10 lg:mr-0"
                >
                  <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
                  AI Insights
                </a>

                <a
                  href="#"
                  className="mb-2 mr-2 flex items-center rounded-lg px-3 py-3 text-sm font-medium text-[#CBD5E1] transition hover:bg-white/10 lg:mr-0"
                >
                  <i className="fa-solid fa-file-lines mr-2"></i>
                  Reports
                </a>
              </nav>
            </aside>

            <div className="min-w-0 flex-1 bg-[#F5F7FC] p-3 sm:p-5 lg:p-7">
              <div className="mb-6 flex flex-wrap items-center justify-between">
                <h3 className="mb-3 text-lg font-bold text-[#151A35] sm:mb-0 sm:text-xl">
                  Customer Intelligence Overview
                </h3>

                <button
                  type="button"
                  className="flex items-center rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#475569] sm:text-sm"
                >
                  Last 30 days
                  <i className="fa-solid fa-chevron-down ml-3 text-[10px]"></i>
                </button>
              </div>

              <div className="mb-5 flex flex-col lg:flex-row">
                <div className="mb-4 w-full rounded-[18px] border border-[#EEF0F5] bg-white p-4 sm:p-5 lg:mb-0 lg:mr-5 lg:w-[32%]">
                  <h4 className="mb-3 text-sm font-bold text-[#151A35] sm:text-base">
                    Sentiment
                  </h4>

                  <div className="flex justify-center py-2">
                    <div
                      className="relative flex h-[160px] w-[160px] items-center justify-center rounded-full"
                      style={{
                        background:
                          "conic-gradient(#10b981 0% 68%, #f43f5e 68% 79%, #94a3b8 79% 100%)",
                      }}
                    >
                      <div className="absolute h-[105px] w-[105px] rounded-full bg-white"></div>
                    </div>
                  </div>
                </div>

                <div className="w-full min-w-0 rounded-[18px] border border-[#EEF0F5] bg-white p-4 sm:p-5 lg:w-[68%]">
                  <h4 className="mb-4 text-sm font-bold text-[#151A35] sm:text-base">
                    Feedback volume
                  </h4>

                  <div className="flex h-[175px] items-end justify-between px-1 sm:px-3">
                    {volumeWeeks.map((bar) => (
                      <div
                        key={bar.week}
                        className="mx-1 flex h-full min-w-0 flex-1 flex-col justify-end"
                      >
                        <div
                          className={`${bar.height} rounded-t-[4px] ${bar.color}`}
                        ></div>

                        <span className="mt-1 text-center text-[9px] text-[#64748B] sm:text-xs">
                          {bar.week}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-5 flex flex-col lg:flex-row">
                <div className="mb-4 w-full min-w-0 rounded-[18px] border border-[#EEF0F5] bg-white p-4 sm:p-5 lg:mb-0 lg:mr-5 lg:w-1/3">
                  <h4 className="mb-4 text-sm font-bold text-[#151A35] sm:text-base">
                    Keyword ranking
                  </h4>

                  <div className="mb-4">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#151A35]">
                        Delivery
                      </span>

                      <span className="text-xs font-semibold text-[#151A35]">
                        1,842
                      </span>
                    </div>

                    <div className="h-[9px] w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                      <div className="h-full w-full rounded-full bg-[#4338CA]"></div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#151A35]">
                        Support
                      </span>

                      <span className="text-xs font-semibold text-[#151A35]">
                        1,610
                      </span>
                    </div>

                    <div className="h-[9px] w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                      <div className="h-full w-[87.4%] rounded-full bg-[#4338CA]"></div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#151A35]">
                        Quality
                      </span>

                      <span className="text-xs font-semibold text-[#151A35]">
                        1,288
                      </span>
                    </div>

                    <div className="h-[9px] w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                      <div className="h-full w-[69.9%] rounded-full bg-[#4338CA]"></div>
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#151A35]">
                        Price
                      </span>

                      <span className="text-xs font-semibold text-[#151A35]">
                        1,046
                      </span>
                    </div>

                    <div className="h-[9px] w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                      <div className="h-full w-[56.8%] rounded-full bg-[#4338CA]"></div>
                    </div>
                  </div>
                </div>

                <div className="mb-4 w-full min-w-0 rounded-[18px] border border-[#EEF0F5] bg-white p-4 sm:p-5 lg:mb-0 lg:mr-5 lg:w-1/3">
                  <h4 className="mb-4 text-sm font-bold text-[#151A35] sm:text-base">
                    Category performance
                  </h4>

                  <div className="mb-2 flex items-center">
                    <span className="w-[65px] shrink-0 pr-2 text-right text-[10px] text-[#64748B] sm:text-xs">
                      Shipping
                    </span>

                    <div className="h-[36px] flex-1 bg-[#E0E7FF]">
                      <div className="h-full w-[76%] bg-[#4338CA]"></div>
                    </div>
                  </div>

                  <div className="mb-2 flex items-center">
                    <span className="w-[65px] shrink-0 pr-2 text-right text-[10px] text-[#64748B] sm:text-xs">
                      Service
                    </span>

                    <div className="h-[36px] flex-1 bg-[#E0E7FF]">
                      <div className="h-full w-[64%] bg-[#4338CA]"></div>
                    </div>
                  </div>

                  <div className="mb-2 flex items-center">
                    <span className="w-[65px] shrink-0 pr-2 text-right text-[10px] text-[#64748B] sm:text-xs">
                      Product
                    </span>

                    <div className="h-[36px] flex-1 bg-[#E0E7FF]">
                      <div className="h-full w-[81%] bg-[#4338CA]"></div>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <span className="w-[65px] shrink-0 pr-2 text-right text-[10px] text-[#64748B] sm:text-xs">
                      Billing
                    </span>

                    <div className="h-[36px] flex-1 bg-[#E0E7FF]">
                      <div className="h-full w-[72%] bg-[#4338CA]"></div>
                    </div>
                  </div>
                </div>

                <div className="w-full min-w-0 rounded-[18px] bg-gradient-to-br from-[#171B52] to-[#4338CA] p-5 lg:w-1/3">
                  <div className="mb-4 flex items-center">
                    <i className="fa-solid fa-wand-magic-sparkles mr-2 text-sm text-[#C7D2FE]"></i>

                    <span className="text-xs font-semibold text-[#CBD5F1]">
                      AI INSIGHT
                    </span>
                  </div>

                  <h4 className="mb-5 text-lg leading-7 font-bold text-white sm:text-xl">
                    Refund delays are now the top negative theme, up 14%.
                  </h4>

                  <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white">
                    Owner: Service Ops
                  </span>
                </div>
              </div>

              <div className="rounded-[18px] border border-[#EEF0F5] bg-white p-4 sm:p-5">
                <h4 className="mb-4 text-sm font-bold text-[#151A35] sm:text-base">
                  Needs-attention queue
                </h4>

                <div className="flex flex-col sm:flex-row">
                  {attentionItems.map((item, index) => (
                    <div
                      key={item.quote}
                      className={`min-w-0 flex-1 rounded-[15px] border border-[#EEF0F5] bg-[#F5F7FC] p-3 ${
                        index < attentionItems.length - 1
                          ? "mb-3 sm:mb-0 sm:mr-3"
                          : ""
                      }`}
                    >
                      <span
                        className={`mb-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.labelClass}`}
                      >
                        {item.label}
                      </span>

                      <p className="text-xs leading-5 text-[#334155]">
                        &quot;{item.quote}&quot;
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformPreviewSection;
