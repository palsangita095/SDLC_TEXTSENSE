const signalCards = [
  {
    title: "Sentiment Analysis",
    description:
      "Go beyond positive and negative. Understand subtle emotions like frustration, urgency, and delight across 45+ languages.",
    icon: "fa-regular fa-face-smile",
  },
  {
    title: "Keyword & Topic Discovery",
    description:
      'Automatically cluster thousands of reviews into actionable themes like "Pricing," "Mobile UX," or "Support Latency."',
    icon: "fa-solid fa-magnifying-glass-chart",
  },
  {
    title: "Experience Analytics",
    description:
      "Measure the impact of experience on your bottom line. Connect feedback trends directly to retention and growth KPIs.",
    icon: "fa-solid fa-chart-line",
  },
];

const SignalsSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#4338CA] py-16 sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/5 blur-3xl"></div>
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#818CF8]/20 blur-3xl"></div>

      <div className="article-container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E0E7FF]">
            Intelligence Layers
          </span>

          <h2 className="font-manrope text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[46px]">
            Explore the Signals Behind Customer Feedback
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#D7DBFF] sm:text-base">
            Master the different layers of feedback analysis to gain a complete
            360-degree view of your customer journey.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <article className="group relative flex min-h-[405px] flex-col overflow-hidden rounded-[30px] border border-white/20 bg-white/[0.09] p-8 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:bg-white/[0.13]">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-xl text-white">
              <i className={signalCards[0].icon}></i>
            </div>

            <h3 className="font-manrope text-xl font-bold text-white">
              {signalCards[0].title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#D7DBFF]">
              {signalCards[0].description}
            </p>

            <div className="mt-auto pt-8">
              <svg
                viewBox="0 0 360 110"
                className="h-[110px] w-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Sentiment signal trend"
              >
                <defs>
                  <linearGradient
                    id="signalArea"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#A5B4FC"
                      stopOpacity="0.4"
                    />
                    <stop
                      offset="100%"
                      stopColor="#A5B4FC"
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>
                <path
                  d="M10 82 C50 78 65 60 100 66 C135 72 150 40 190 48 C230 56 245 24 285 32 C320 39 335 18 350 22 L350 100 L10 100 Z"
                  fill="url(#signalArea)"
                />
                <path
                  d="M10 82 C50 78 65 60 100 66 C135 72 150 40 190 48 C230 56 245 24 285 32 C320 39 335 18 350 22"
                  stroke="#C7D2FE"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="350" cy="22" r="4" fill="#E0E7FF" />
              </svg>
            </div>
          </article>

          <article className="group relative flex min-h-[405px] flex-col overflow-hidden rounded-[30px] border border-white/20 bg-white/[0.09] p-8 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:bg-white/[0.13]">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-xl text-white">
              <i className={signalCards[1].icon}></i>
            </div>

            <h3 className="font-manrope text-xl font-bold text-white">
              {signalCards[1].title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#D7DBFF]">
              {signalCards[1].description}
            </p>

            <div className="mt-auto flex flex-wrap gap-2 pt-8">
              <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white">
                #Billing
              </span>
              <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white">
                #MobileUI
              </span>
              <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white">
                #Checkout
              </span>
              <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white">
                #Onboarding
              </span>
            </div>
          </article>

          <article className="group relative flex min-h-[405px] flex-col overflow-hidden rounded-[30px] border border-white/20 bg-white/[0.09] p-8 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:bg-white/[0.13]">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-xl text-white">
              <i className={signalCards[2].icon}></i>
            </div>

            <h3 className="font-manrope text-xl font-bold text-white">
              {signalCards[2].title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#D7DBFF]">
              {signalCards[2].description}
            </p>

            <div className="mt-auto pt-8">
              <div className="flex h-[110px] items-end gap-3">
                {[45, 62, 54, 78, 70, 92, 86].map((height, index) => (
                  <div
                    key={index}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-[#818CF8] to-[#E0E7FF]"
                    style={{ height: `${height}%` }}
                  ></div>
                ))}
              </div>
              <div className="mt-3 flex justify-between text-[10px] font-semibold text-[#C7D2FE]">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default SignalsSection;
