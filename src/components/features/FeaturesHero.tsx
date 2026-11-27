import Link from "next/link";

const volumeBars = [
  { week: "W1", height: "h-[48px]", color: "bg-[#C7D2FE]" },
  { week: "W2", height: "h-[55px]", color: "bg-[#C7D2FE]" },
  { week: "W3", height: "h-[51px]", color: "bg-[#C7D2FE]" },
  { week: "W4", height: "h-[65px]", color: "bg-[#A5B4FC]" },
  { week: "W5", height: "h-[73px]", color: "bg-[#818CF8]" },
  { week: "W6", height: "h-[68px]", color: "bg-[#6366F1]" },
  { week: "W7", height: "h-[80px]", color: "bg-[#4F46E5]" },
  { week: "W8", height: "h-[88px]", color: "bg-[#4338CA]" },
];

const FeaturesHero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-white via-[#F8F9FF] to-[#C7D2FE] py-20 lg:py-[110px]">
      <div className="custom-container">
        <div className="flex flex-col items-center lg:flex-row">
          <div className="w-full lg:w-1/2 lg:pr-8">
            <div className="mb-8 inline-flex items-center rounded-full border border-[#DCE3FF] bg-[#EEF2FF] px-4 py-2 text-sm font-semibold text-[#4338CA]">
              <i className="fa-solid fa-circle-question mr-2"></i>
              AI-Powered Customer Intelligence
            </div>

            <h1 className="mb-7 text-[38px] leading-[1.15] font-bold tracking-[1px] text-[#151A35] sm:text-5xl xl:text-[60px]">
              Understand Every Customer Signal with{" "}
              <span className="bg-gradient-to-r from-[#4338CA] to-[#2563EB] bg-clip-text text-transparent">
                AI-Powered Insights
              </span>
            </h1>

            <p className="mb-10 max-w-[620px] text-base leading-8 text-[#52627C] sm:text-lg">
              TEXTSENSE analyzes customer feedback at scale, detects sentiment,
              identifies the keywords that matter and discovers the important
              themes hiding in thousands of comments.
            </p>

            <div className="mb-10 flex flex-col sm:flex-row">
              <Link
                href="/#analyze"
                className="mb-4 inline-flex items-center justify-center rounded-xl bg-[#4338CA] px-7 py-4 text-base font-semibold text-white shadow-[0_12px_25px_rgba(67,56,202,0.25)] transition duration-300 hover:bg-[#3730A3] sm:mb-0 sm:mr-4"
              >
                Analyze Feedback
                <i className="fa-solid fa-arrow-right ml-3"></i>
              </Link>

              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-xl border-2 border-[#4338CA] bg-white px-7 py-3.5 text-base font-semibold text-[#4338CA] transition duration-300 hover:bg-[#EEF2FF]"
              >
                Explore Platform
              </a>
            </div>

            <div className="flex flex-wrap items-center text-sm text-[#64748B]">
              <div className="mb-3 mr-6 inline-flex items-center">
                <i className="fa-solid fa-circle-check mr-2 text-[#2563EB]"></i>
                28 languages
              </div>

              <div className="mb-3 mr-6 inline-flex items-center">
                <i className="fa-solid fa-circle-check mr-2 text-[#2563EB]"></i>
                Results in seconds
              </div>

              <div className="mb-3 inline-flex items-center">
                <i className="fa-solid fa-circle-check mr-2 text-[#2563EB]"></i>
                No setup
              </div>
            </div>
          </div>

          <div className="relative mt-20 w-full lg:mt-0 lg:w-1/2 lg:pl-5">
            <div className="relative rounded-[28px] border border-[#EEF0FF] bg-white p-5 shadow-[0_20px_60px_rgba(67,56,202,0.12)] sm:p-7 lg:p-8">
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="mb-1 text-sm font-medium text-[#94A3B8]">
                    OVERVIEW
                  </p>

                  <h3 className="text-xl font-bold text-[#151A35] sm:text-2xl">
                    Customer Sentiment
                  </h3>
                </div>

                <span className="shrink-0 rounded-full bg-[#F1F5F9] px-3 py-2 text-xs font-medium text-[#475569] sm:px-4 sm:text-sm">
                  Last 30 days
                </span>
              </div>

              <div className="flex flex-col items-center sm:flex-row">
                <div
                  className="relative flex h-[180px] w-[180px] shrink-0 items-center justify-center rounded-full"
                  style={{
                    background:
                      "conic-gradient(#ffffff 0% 0.7%, #10b981 0.7% 67.3%, #ffffff 67.3% 68%, #f43f5e 68% 78.6%, #ffffff 78.6% 79.3%, #94a3b8 79.3% 99.3%, #ffffff 99.3% 100%)",
                  }}
                >
                  <div className="absolute inset-[24px] flex flex-col items-center justify-center rounded-full bg-white">
                    <h3 className="text-2xl font-bold text-[#151A35]">12.4k</h3>

                    <p className="text-xs text-[#94A3B8]">comments</p>
                  </div>
                </div>

                <div className="w-full sm:w-3/5 sm:pl-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center text-sm text-[#475569] sm:text-base">
                      <span className="mr-2 h-3 w-3 rounded-full bg-[#10B981]"></span>
                      Positive
                    </div>

                    <span className="font-bold text-[#151A35]">68%</span>
                  </div>

                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center text-sm text-[#475569] sm:text-base">
                      <span className="mr-2 h-3 w-3 rounded-full bg-[#94A3B8]"></span>
                      Neutral
                    </div>

                    <span className="font-bold text-[#151A35]">21%</span>
                  </div>

                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center text-sm text-[#475569] sm:text-base">
                      <span className="mr-2 h-3 w-3 rounded-full bg-[#F43F5E]"></span>
                      Negative
                    </div>

                    <span className="font-bold text-[#151A35]">11%</span>
                  </div>

                  <div className="flex flex-wrap">
                    <span className="mb-2 mr-2 rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#4338CA]">
                      #delivery
                    </span>

                    <span className="mb-2 mr-2 rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#4338CA]">
                      #support
                    </span>

                    <span className="mb-2 mr-2 rounded-full bg-[#FFF1F2] px-3 py-1 text-xs font-semibold text-[#F43F5E]">
                      #refund ↑
                    </span>

                    <span className="mb-2 rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#4338CA]">
                      #quality
                    </span>
                  </div>
                </div>
              </div>

              <div className="my-6 h-px w-full bg-[#E9EDF5]"></div>

              <div>
                <p className="mb-5 text-sm font-medium text-[#94A3B8]">
                  Feedback volume
                </p>

                <div className="flex h-[130px] items-end justify-between px-1">
                  {volumeBars.map((bar) => (
                    <div
                      key={bar.week}
                      className="flex h-full w-[12%] flex-col justify-end"
                    >
                      <div
                        className={`${bar.height} rounded-t-md ${bar.color}`}
                      ></div>
                      <span className="mt-2 text-center text-[10px] text-[#94A3B8]">
                        {bar.week}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-[#F8FAFC] p-4">
                <p className="text-xs leading-6 text-[#475569] sm:text-sm">
                  Customers frequently mention fast and the support team was
                  helpful in resolving their issues.
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#059669]">
                    Positive
                  </span>

                  <span className="text-sm font-bold text-[#151A35]">96%</span>
                </div>
              </div>
            </div>

            <div className="relative z-20 mt-4 w-full rounded-2xl border border-[#EEF0FF] bg-white p-4 shadow-[0_15px_35px_rgba(67,56,202,0.15)] lg:absolute lg:-bottom-7 lg:left-[-20px] lg:mt-0 lg:w-[215px]">
              <div className="mb-2 flex items-center text-sm text-[#64748B]">
                <i className="fa-solid fa-bullseye mr-2 text-[#4338CA]"></i>
                AI Confidence
              </div>

              <h3 className="mb-2 text-3xl font-bold text-[#151A35]">91%</h3>

              <div className="h-2 w-full overflow-hidden rounded-full bg-[#EEF2FF]">
                <div className="h-full w-[91%] rounded-full bg-gradient-to-r from-[#4338CA] to-[#2563EB]"></div>
              </div>
            </div>

            <div className="relative z-20 mt-3 w-full rounded-2xl bg-[#151A35] p-4 text-white shadow-xl lg:absolute lg:right-[-16px] lg:bottom-12 lg:mt-0 lg:w-[205px] lg:p-5">
              <p className="mb-1 text-sm text-[#CBD5E1]">Needs attention</p>

              <h3 className="mb-1 text-3xl font-bold">42</h3>

              <p className="text-xs font-medium text-[#FDA4AF] sm:text-sm">
                <i className="fa-solid fa-arrow-trend-up mr-1"></i>
                +14% this week
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesHero;
