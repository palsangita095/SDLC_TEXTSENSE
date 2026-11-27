import Image from "next/image";

const ContactHero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/60 py-10 sm:py-15 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center lg:flex-row">
          <div className="w-full lg:w-1/2 lg:pr-10">
            <div className="mb-6 inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-2">
              <span className="mr-2 h-2 w-2 rounded-full bg-blue-600"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                We&apos;re Here to Help
              </span>
            </div>

            <h1 className="max-w-xl text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Let&apos;s Turn Your Questions Into
              <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Insights.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
              Have questions about TEXTSENSE, need product support, or want to
              explore how AI-powered feedback intelligence can help your team?
              We&apos;d love to hear from you.
            </p>

            <div className="mt-8">
              <div className="mb-5 flex items-center">
                <div className="mr-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <i className="fa-regular fa-envelope text-lg"></i>
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-900">
                    support@textsense.ai
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="mr-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <i className="fa-regular fa-clock text-lg"></i>
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Replies within 24 business hours
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-16 w-full lg:mt-0 lg:w-1/2">
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-200/40 blur-3xl sm:h-96 sm:w-96"></div>

            <div className="relative mx-auto max-w-[480px] rounded-3xl border border-blue-100 bg-white p-4 shadow-2xl shadow-blue-900/10 sm:p-6">
              <div className="flex items-center rounded-2xl bg-gradient-to-r from-[#10152F] to-[#4338CA] px-4 py-4 text-white">
                <div className="mr-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                  <i className="fa-solid fa-robot text-lg"></i>
                </div>

                <div>
                  <h3 className="text-sm font-bold">
                    TEXTSENSE AI Assistant
                  </h3>
                  <p className="mt-1 text-xs text-blue-100">
                    <span className="mr-1 inline-block h-2 w-2 rounded-full bg-green-400"></span>
                    Online
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-start">
                <div className="mr-3">
                  <Image
                    src="/assets/images/modal_page/modal-logo.jpg"
                    alt="Admin avatar"
                    width={40}
                    height={40}
                    className="mr-3 h-10 w-10 rounded-full object-cover"
                  />
                </div>

                <div className="rounded-2xl rounded-tl-none bg-slate-100 px-4 py-3">
                  <p className="text-sm leading-6 text-slate-700">
                    Can TEXTSENSE analyze reviews in multiple languages?
                  </p>
                </div>
              </div>

              <div className="mt-5 flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-tr-none bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-4 text-white shadow-lg shadow-blue-600/20">
                  <p className="text-sm leading-6">
                    Yes! We detect sentiment, themes and intent across 40+
                    languages instantly.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600">
                    Sentiment Analysis
                  </span>
                  <span className="text-xs font-bold text-green-600">
                    Positive
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                </div>

                <div className="mt-2 text-right text-xs font-bold text-slate-500">
                  88% Confidence
                </div>
              </div>

              <div className="mt-5 flex items-center rounded-xl border border-slate-200 bg-white px-4 py-3">
                <span className="flex-1 text-sm text-slate-400">
                  Type your message...
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <i className="fa-solid fa-paper-plane text-sm"></i>
                </div>
              </div>
            </div>

            <div className="absolute -right-1 top-0 z-10 w-40 rounded-xl border border-slate-100 bg-white p-4 shadow-xl sm:-right-5 sm:w-48">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Customer
                </span>
                <span className="text-xs font-bold text-green-600">
                  Positive
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                &quot;Support was incredibly fast and helpful!&quot;
              </p>
            </div>

            <div className="absolute -right-1 bottom-28 z-10 w-40 rounded-xl border border-slate-100 bg-white p-4 shadow-xl sm:-right-6 sm:w-48">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Feedback
                </span>
                <span className="text-xs font-bold text-red-500">Negative</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                &quot;Checkout flow feels confusing.&quot;
              </p>
            </div>

            <div className="absolute -bottom-8 left-0 z-10 w-40 rounded-xl border border-slate-100 bg-white p-4 shadow-xl sm:-left-5 sm:w-48">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Review
                </span>
                <span className="text-xs font-bold text-amber-600">Neutral</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                &quot;Works fine, needs more exports.&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
