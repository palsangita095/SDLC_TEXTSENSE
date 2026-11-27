import Link from "next/link";

const HowItWorksCta = () => {
  return (
    <section className="relative py-10 lg:py-20 bg-indigo-900 overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center relative py-8">
          <div className="hidden sm:block absolute -top-13 -left-6 lg:-left-16 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-2xl text-left transform -rotate-3 hover:rotate-0 transition-transform duration-300">
            <div className="flex items-center space-x-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-indigo-200">
                AI Insight
              </span>
            </div>
            <p className="text-xs text-white font-medium max-w-[160px]">
              Positive sentiment is up 12.4% this month.
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-inter font-extrabold tracking-tight text-white leading-[1.15] mb-6">
            Ready to Discover What Your Customers{" "}
            <br className="hidden sm:inline" />
            Are Really Saying?
          </h2>

          <p className="text-base sm:text-lg text-indigo-200 font-normal max-w-2xl mx-auto mb-10 leading-relaxed">
            Turn customer feedback into meaningful insights with TEXTSENSE.
          </p>

          <div className="flex flex-wrap items-center justify-center -mx-2">
            <div className="px-2 mb-3 sm:mb-0">
              <a
                href="#analyze"
                className="inline-flex items-center justify-center bg-white hover:bg-indigo-50 text-indigo-900 font-bold text-sm px-8 py-4 rounded-2xl shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Analyze Feedback
              </a>
            </div>

            <div className="px-2">
              <Link
                href="/"
                className="inline-flex items-center justify-center bg-transparent hover:bg-white/10 text-white border border-white/30 font-semibold text-sm px-8 py-4 rounded-2xl backdrop-blur-sm transition-all duration-300"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksCta;
