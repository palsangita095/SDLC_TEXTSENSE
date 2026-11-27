import Link from "next/link";

const FeaturesFinalCta = () => {
  return (
    <section className="w-full bg-white pt-0 pb-16 sm:pb-20 lg:pb-[110px]">
      <div className="custom-container">
        <div className="w-full rounded-[28px] bg-gradient-to-br from-[#11152F] via-[#20246F] to-[#4338CA] px-5 py-16 text-center sm:rounded-[36px] sm:px-10 sm:py-20 lg:rounded-[40px] lg:px-16 lg:py-[96px]">
          <h2 className="mx-auto mb-7 max-w-[950px] text-[30px] leading-[1.2] font-bold tracking-[-1px] text-white sm:text-4xl lg:text-[56px]">
            Turn Every Customer Comment Into
            <br className="hidden sm:block" />
            Your Next Smart Decision.
          </h2>

          <p className="mx-auto mb-11 max-w-[760px] text-sm leading-7 text-[#D8DCFF] sm:text-base lg:text-xl lg:leading-8">
            Start analysing feedback in minutes with powerful AI sentiment
            analysis and keyword intelligence.
          </p>

          <div className="mb-7 flex flex-col items-center justify-center min-[480px]:flex-row">
            <Link
              href="/#analyze"
              className="mb-4 inline-flex w-full items-center justify-center rounded-[15px] bg-white px-8 py-[18px] text-base font-bold text-[#4338CA] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EEF2FF] min-[480px]:mb-0 min-[480px]:mr-[18px] min-[480px]:w-auto"
            >
              Analyze Feedback
            </Link>

            <Link
              href="/howitworks"
              className="inline-flex w-full items-center justify-center rounded-[15px] border-2 border-[#A5A9E8] bg-transparent px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#4338CA] min-[480px]:w-auto"
            >
              How It Works
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center text-xs leading-6 text-[#D8DCFF] sm:text-sm">
            <i className="fa-regular fa-circle-question mr-2 text-sm"></i>
            <span>
              Free for your first 250 analyses. No credit card required.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesFinalCta;
