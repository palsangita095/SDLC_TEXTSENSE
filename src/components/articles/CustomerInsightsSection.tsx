const insightCards = [
  {
    title: "Intent Discovery",
    description:
      'Automatically identifies "Upgrade request" vs "Support issue".',
    icon: "fa-solid fa-brain",
  },
  {
    title: "Multi-Language",
    description:
      "Sentiment analysis in 45+ languages with context awareness.",
    icon: "fa-solid fa-language",
  },
  {
    title: "Custom Taxonomy",
    description:
      "Industry-specific keyword extraction tailored to your niche.",
    icon: "fa-solid fa-tags",
  },
];

const CustomerInsightsSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#10142F] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#4338CA]/20 blur-3xl"></div>
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#60A5FA]/10 blur-3xl"></div>

      <div className="custom-container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#A5B4FC]">
            Customer Intelligence
          </span>

          <h2 className="font-manrope text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[46px]">
            From Customer Opinions to Meaningful Insights
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#8494B3] sm:text-base">
            Watch how raw text data transforms into strategic metrics in seconds
            with our advanced NLP processing pipeline.
          </p>
        </div>

        <div className="mt-12 rounded-[24px] border border-white/10 bg-white/[0.04] p-4 shadow-2xl backdrop-blur-sm sm:rounded-[30px] sm:p-6 lg:p-9">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[32%_68%]">
            <div className="rounded-[20px] border border-white/10 bg-[#151B38] p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">
                  Sentiment Distribution
                </h3>
                <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[10px] font-semibold text-[#8494B3]">
                  Live
                </span>
              </div>

              <div className="mt-8 flex justify-center">
                <div
                  className="relative flex h-[190px] w-[190px] items-center justify-center rounded-full"
                  style={{
                    background:
                      "conic-gradient(#34D399 0% 64.5%, #F87171 64.5% 80%, #94A3B8 80% 100%)",
                  }}
                >
                  <div className="flex h-[132px] w-[132px] flex-col items-center justify-center rounded-full bg-[#242A43]">
                    <span className="text-3xl font-bold text-white">84.2</span>
                    <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8494B3]">
                      Avg. Score
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center text-[#C1C7D4]">
                    <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[#34D399]"></span>
                    Positive
                  </span>
                  <span className="font-bold text-white">65%</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center text-[#C1C7D4]">
                    <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[#F87171]"></span>
                    Neutral
                  </span>
                  <span className="font-bold text-white">20%</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center text-[#C1C7D4]">
                    <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[#94A3B8]"></span>
                    Negative
                  </span>
                  <span className="font-bold text-white">15%</span>
                </div>
              </div>
            </div>

            <div className="rounded-[20px] border border-white/10 bg-[#151B38] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-white">
                    Customer Sentiment Trends
                  </h3>
                  <p className="mt-1 text-xs text-[#8494B3]">
                    Monthly comparison across channels
                  </p>
                </div>

                <div className="flex items-center gap-5 text-[11px] font-semibold text-[#C1C7D4]">
                  <span className="flex items-center">
                    <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[#5145E5]"></span>
                    Positive
                  </span>
                  <span className="flex items-center">
                    <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[#60A5FA]"></span>
                    Neutral
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 700 260"
                className="mt-7 h-[250px] w-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Customer sentiment trends chart"
              >
                <line
                  x1="62"
                  y1="30"
                  x2="660"
                  y2="30"
                  stroke="#2A3050"
                  strokeDasharray="4 4"
                />
                <line
                  x1="62"
                  y1="80"
                  x2="660"
                  y2="80"
                  stroke="#2A3050"
                  strokeDasharray="4 4"
                />
                <line
                  x1="62"
                  y1="130"
                  x2="660"
                  y2="130"
                  stroke="#2A3050"
                  strokeDasharray="4 4"
                />
                <line
                  x1="62"
                  y1="180"
                  x2="660"
                  y2="180"
                  stroke="#2A3050"
                  strokeDasharray="4 4"
                />
                <line
                  x1="62"
                  y1="230"
                  x2="660"
                  y2="230"
                  stroke="#2A3050"
                  strokeDasharray="4 4"
                />

                <text
                  x="18"
                  y="34"
                  fill="#6F7B99"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  30
                </text>
                <text
                  x="18"
                  y="84"
                  fill="#6F7B99"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  25
                </text>
                <text
                  x="18"
                  y="134"
                  fill="#6F7B99"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  20
                </text>
                <text
                  x="18"
                  y="184"
                  fill="#6F7B99"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  15
                </text>
                <text
                  x="18"
                  y="234"
                  fill="#6F7B99"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  10
                </text>

                <polyline
                  points="62,190 182,170 302,178 422,128 542,110 660,70"
                  stroke="#5145E5"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polyline
                  points="62,160 182,142 302,150 422,100 542,124 660,86"
                  stroke="#60A5FA"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <circle cx="660" cy="70" r="5" fill="#5145E5" />
                <circle cx="660" cy="86" r="5" fill="#60A5FA" />

                <text
                  x="62"
                  y="255"
                  fill="#6F7B99"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  Jan
                </text>
                <text
                  x="182"
                  y="255"
                  fill="#6F7B99"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  Feb
                </text>
                <text
                  x="302"
                  y="255"
                  fill="#6F7B99"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  Mar
                </text>
                <text
                  x="422"
                  y="255"
                  fill="#6F7B99"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  Apr
                </text>
                <text
                  x="542"
                  y="255"
                  fill="#6F7B99"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  May
                </text>
                <text
                  x="660"
                  y="255"
                  fill="#6F7B99"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  Jun
                </text>
              </svg>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {insightCards.map((card) => (
              <div
                key={card.title}
                className="rounded-[18px] border border-white/10 bg-[#151B38] p-5 transition duration-300 hover:border-[#4338CA]/50"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#4338CA]/20 text-[#A5B4FC]">
                  <i className={card.icon}></i>
                </div>
                <h4 className="text-sm font-bold text-white">{card.title}</h4>
                <p className="mt-2 text-xs leading-6 text-[#8494B3]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerInsightsSection;
