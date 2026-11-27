import Image from "next/image";
import Link from "next/link";

const FeaturedArticle = () => {
  return (
    <section className="bg-[#F7F8FC] py-16 sm:py-20 lg:py-24">
      <div className="article-container">
        <article className="group flex flex-col overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white shadow-[0_18px_50px_rgba(21,26,43,0.06)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(21,26,43,0.10)] lg:flex-row">
          <div className="relative h-[260px] w-full overflow-hidden bg-[#EEF2FF] sm:h-[350px] lg:h-auto lg:min-h-[500px] lg:w-[52%]">
            <Image
              src="/assets/images/home_page/article-img1.png"
              alt="Customer feedback dashboard"
              fill
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10142F]/30 via-transparent to-transparent"></div>
            <span className="absolute left-6 top-6 inline-flex items-center rounded-full bg-white/95 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4338CA] shadow-sm">
              Featured Insight
            </span>
          </div>

          <div className="flex w-full flex-col justify-center p-7 sm:p-10 lg:w-[48%] lg:p-14">
            <span className="mb-5 inline-flex w-fit items-center rounded-full bg-[#EEF2FF] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4338CA]">
              Customer Experience
            </span>

            <h2 className="font-manrope text-2xl font-bold leading-[1.15] text-[#151A2B] sm:text-3xl lg:text-[40px]">
              How Customer Feedback Reveals What Your Business Needs to Improve
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#64748B] sm:text-base">
              Learn how to sift through massive amounts of qualitative feedback
              to find the high-impact signals that drive meaningful product
              roadmaps.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#E2E8F0] pt-6">
              <Image
                src="/assets/images/auth/profile-1.jpg"
                alt="Elena Rodriguez"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-bold text-[#151A2B]">
                  Elena Rodriguez
                </p>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Oct 12, 2024 &bull; 8 min read
                </p>
              </div>
            </div>

            <Link
              href="#latest-insights"
              className="mt-8 inline-flex w-fit items-center rounded-xl bg-[#4338CA] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3730A3]"
            >
              Read Article
              <i className="fa-solid fa-arrow-right ml-2"></i>
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
};

export default FeaturedArticle;
