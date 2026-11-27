import Link from "next/link";

const ArticlesCtaSection = () => {
  return (
    <section className="bg-white pb-16 sm:pb-20 lg:pb-24">
      <div className="article-container">
        <div className="relative flex min-h-[480px] items-center justify-center overflow-hidden rounded-[32px] bg-[#101832] px-6 py-16 text-center sm:min-h-[540px] sm:rounded-[42px] sm:px-10 sm:py-20 lg:min-h-[628px] lg:rounded-[56px] lg:px-16 lg:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(67,56,202,0.45),transparent_55%)]"></div>
          <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#4338CA]/25 blur-3xl"></div>
          <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#60A5FA]/10 blur-3xl"></div>

          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
            viewBox="0 0 1200 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M80 420 L210 300 L360 360 L500 210 L650 280 L790 150 L950 220 L1120 90"
              stroke="#4F46E5"
              strokeWidth="1.5"
            />
            <path
              d="M50 180 L190 120 L340 200 L470 100 L620 170 L760 80 L920 140 L1110 40"
              stroke="#6366F1"
              strokeWidth="1.5"
            />
            <path
              d="M120 520 L260 450 L420 500 L560 390 L720 440 L880 330 L1040 390 L1160 280"
              stroke="#818CF8"
              strokeWidth="1.5"
            />
            <path
              d="M210 300 L190 120 M360 360 L340 200 M500 210 L470 100 M650 280 L620 170 M790 150 L760 80 M950 220 L920 140 M1120 90 L1110 40"
              stroke="#4338CA"
              strokeWidth="1"
              strokeDasharray="5 7"
            />

            {[
              [80, 420],
              [210, 300],
              [360, 360],
              [500, 210],
              [650, 280],
              [790, 150],
              [950, 220],
              [1120, 90],
              [50, 180],
              [190, 120],
              [340, 200],
              [470, 100],
              [620, 170],
              [760, 80],
              [920, 140],
              [1110, 40],
              [120, 520],
              [260, 450],
              [420, 500],
              [560, 390],
              [720, 440],
              [880, 330],
              [1040, 390],
              [1160, 280],
            ].map(([cx, cy], index) => (
              <circle
                key={index}
                cx={cx}
                cy={cy}
                r={index % 3 === 0 ? 4 : 3}
                fill={index % 2 === 0 ? "#A5B4FC" : "#60A5FA"}
              />
            ))}
          </svg>

          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="mb-6 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#C7D2FE] backdrop-blur-sm">
              Start Today
            </span>

            <h2 className="font-manrope text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[54px]">
              Ready to Turn Feedback Into Better Decisions?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#9AA9C4] sm:text-base lg:text-lg">
              Join the world&apos;s most innovative enterprises using TextSense
              to understand every voice, at scale.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 min-[480px]:flex-row">
              <Link
                href="/#analyze"
                className="inline-flex w-full items-center justify-center rounded-xl bg-[#4338CA] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#4338CA]/30 transition hover:-translate-y-0.5 hover:bg-[#3730A3] min-[480px]:w-auto"
              >
                Analyze Feedback
                <i className="fa-solid fa-arrow-right ml-2"></i>
              </Link>

              <Link
                href="/howitworks"
                className="inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10 min-[480px]:w-auto"
              >
                How It Works
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArticlesCtaSection;
