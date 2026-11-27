const MissionVisionSection = () => {
  return (
    <section className="py-7 lg:py-15 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row max-w-6xl mx-auto">
          <div className="w-full lg:w-1/2 lg:pr-4 mb-6 lg:mb-0">
            <div className="h-full bg-gray-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative z-10">
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-indigo-400 mb-4">
                  OUR MISSION
                </span>

                <h3 className="text-2xl sm:text-3xl font-inter font-extrabold tracking-tight text-white mb-6 leading-snug">
                  Help businesses turn feedback into clear, useful, actionable
                  insights.
                </h3>
              </div>

              <p className="relative z-10 text-sm sm:text-base text-gray-300 leading-relaxed font-medium">
                We believe every piece of customer feedback carries value. Our
                mission is to make that value visible, measurable and easy to
                act on &mdash; for every team that touches the customer.
              </p>
            </div>
          </div>

          <div className="w-full lg:w-1/2 lg:pl-4">
            <div className="h-full bg-white border border-gray-200/80 rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col justify-between relative overflow-hidden">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-indigo-600 mb-4">
                  OUR VISION
                </span>

                <h3 className="text-2xl sm:text-3xl font-inter font-extrabold tracking-tight text-gray-900 mb-6 leading-snug">
                  Make feedback intelligence accessible for every
                  customer-focused team.
                </h3>
              </div>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium">
                We envision a world where no comment goes unheard &mdash; where
                it gives every business the clarity to understand their
                customers at scale, without the noise.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionSection;
