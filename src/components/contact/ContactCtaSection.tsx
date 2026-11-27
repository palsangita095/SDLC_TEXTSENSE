import Link from "next/link";

const ContactCtaSection = () => {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-950 py-15 sm:py-17">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/contact_page/section.png')",
        }}
      ></div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blue-950/65 via-indigo-900/55 to-blue-950/65"></div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-950/50 via-transparent to-blue-950/20"></div>

      <div className="pointer-events-none absolute bottom-0 left-6 hidden select-none items-end opacity-20 md:flex lg:left-12">
        <div className="mr-3 h-28 w-10 rounded-t-xl bg-indigo-300/40"></div>
        <div className="mr-3 h-44 w-10 rounded-t-xl bg-indigo-300/40"></div>
        <div className="h-36 w-10 rounded-t-xl bg-indigo-300/40"></div>
      </div>

      <div className="pointer-events-none absolute left-16 top-8 hidden select-none items-center text-indigo-200/50 sm:flex lg:left-32">
        <svg className="mr-6 h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"></path>
        </svg>

        <span className="h-2.5 w-2.5 rounded-full bg-indigo-200/40"></span>
      </div>

      <div className="pointer-events-none absolute bottom-0 right-6 hidden select-none items-end opacity-20 md:flex lg:right-12">
        <div className="mr-3 h-32 w-10 rounded-t-xl bg-indigo-300/40"></div>
        <div className="mr-3 h-48 w-10 rounded-t-xl bg-indigo-300/40"></div>
        <div className="h-24 w-10 rounded-t-xl bg-indigo-300/40"></div>
      </div>

      <div className="pointer-events-none absolute bottom-8 right-24 hidden select-none text-indigo-200/50 sm:block lg:right-40">
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"></path>
        </svg>
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-indigo-100 backdrop-blur-sm">
            TURN FEEDBACK INTO INSIGHTS
          </span>

          <h2 className="mb-4 font-inter text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl">
            Ready to Understand Your Customers Better?
          </h2>

          <p className="mx-auto mb-9 max-w-2xl text-sm font-normal leading-relaxed text-indigo-100/90 sm:text-base md:text-lg">
            Discover the insights hidden inside every customer message with
            TEXTSENSE.
          </p>

          <div className="flex flex-wrap items-center justify-center -mx-2">
            <div className="mb-3 px-2 sm:mb-0">
              <Link
                href="/#analyze"
                className="inline-flex items-center justify-center rounded-xl bg-white px-7 py-3.5 text-xs font-bold text-indigo-950 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-50 sm:text-sm"
              >
                Analyze Feedback
                <svg
                  className="ml-2 h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  ></path>
                </svg>
              </Link>
            </div>

            <div className="px-2">
              <Link
                href="/#how-it-works"
                className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-xs font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 sm:text-sm"
              >
                Explore How It Works
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCtaSection;
